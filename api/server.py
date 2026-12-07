"""
Vivid API Server
Run: python server.py
Endpoints:
  GET  /                              → health check
  GET  /api/test                      → verify Terros API connection
  GET  /api/workflow                  → workflow info + action map
  GET  /api/users                     → all reps
  GET  /api/weekly?start=YYYY-MM-DD&end=YYYY-MM-DD       → Terros weekly report
  GET  /api/kpi?start=YYYY-MM-DD&end=YYYY-MM-DD          → raw KPI data (debug)
  GET  /api/odoo/report?start=YYYY-MM-DD&end=YYYY-MM-DD  → Odoo CRM revenue report
  POST /api/raw/<path>                → raw proxy to Terros (for browser dashboard)

Python standard library only — no pip installs needed.
"""
import http.server
import json
import urllib.parse
import urllib.request
import urllib.error
import sys
import os
import hmac
import hashlib
import secrets
import base64
import time
from datetime import datetime, timezone, timedelta

# Put the api/ folder on the path so we can import terros.py and odoo.py
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import terros
import odoo
import leaderboard

# The commission ledger. Imported defensively: it runs in this same process, so
# nothing in it is allowed to stop the CRM dashboard from starting.
try:
    import commissions
except Exception as _e:
    commissions = None
    print(f"[commissions] could not be imported: {_e}")
    print("[commissions] /commissions is unavailable. The rest of this service is unaffected.")

PORT          = int(os.environ.get("PORT", 8000))  # Render sets PORT automatically
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")
ROOT_DIR      = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # terros-dashboard/
HTML_FILE        = os.path.join(ROOT_DIR, "index.html")
CRM_HTML_FILE    = os.path.join(ROOT_DIR, "vivid-crm-dashboard.html")
TERROS_HTML_FILE = os.path.join(ROOT_DIR, "vivid-terros-dashboard.html")
LEADERBOARD_HTML_FILE = os.path.join(ROOT_DIR, "leaderboard.html")
HOME = "/leaderboard"   # where a sign-in, "/", and "already signed in" land; /crm stays reachable by URL
TAHITI_HTML_FILE = os.path.join(ROOT_DIR, "tahiti.html")
ONBOARDING_HTML_FILE = os.path.join(ROOT_DIR, "onboarding.html")
LOGIN_FILE       = os.path.join(ROOT_DIR, "login.html")
ICONS_DIR        = os.path.join(ROOT_DIR, "icons")
# The Vivid V, served without sign-in: browsers ask for these before anyone logs in.
ICON_FILES = {
    "/favicon.ico":                     ("favicon.ico",          "image/x-icon"),
    "/favicon.svg":                     ("favicon.svg",          "image/svg+xml"),
    "/favicon-32.png":                  ("favicon-32.png",       "image/png"),
    "/apple-touch-icon.png":            ("apple-touch-icon.png", "image/png"),
    "/apple-touch-icon-precomposed.png":("apple-touch-icon.png", "image/png"),
    "/icons/icon-192.png":              ("icon-192.png",         "image/png"),
    "/icons/icon-512.png":              ("icon-512.png",         "image/png"),
}
PLAYBOOK_FILE    = os.path.join(ROOT_DIR, "playbook.json")

# ── Google OAuth ──────────────────────────────────────────────
GOOGLE_CLIENT_ID     = os.environ.get("GOOGLE_CLIENT_ID", "")
GOOGLE_CLIENT_SECRET = os.environ.get("GOOGLE_CLIENT_SECRET", "")
# SESSION_SECRET: generate a stable random key if not set (restarts will invalidate sessions)
SESSION_SECRET       = os.environ.get("SESSION_SECRET", secrets.token_hex(32)).encode()
ALLOWED_DOMAIN       = "vividwindows.com"
SESSION_HOURS        = 8
AUTH_ENABLED         = bool(GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET)

# In-memory CSRF state store  {state_token: expire_timestamp}
_oauth_states: dict = {}

def _redirect_uri(host: str) -> str:
    if "localhost" in host or "127.0.0.1" in host:
        return f"http://{host}/oauth/callback"
    return "https://vivid-dashboard.onrender.com/oauth/callback"

def _make_session_cookie(email: str, name: str) -> str:
    exp     = int(time.time()) + SESSION_HOURS * 3600
    payload = base64.urlsafe_b64encode(
        json.dumps({"e": email, "n": name, "x": exp}).encode()
    ).decode().rstrip("=")
    sig = hmac.new(SESSION_SECRET, payload.encode(), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"

def _verify_session_cookie(raw: str):
    """Return session dict or None."""
    try:
        payload, sig = raw.rsplit(".", 1)
        expected = hmac.new(SESSION_SECRET, payload.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return None
        padding = 4 - len(payload) % 4
        data = json.loads(base64.urlsafe_b64decode(payload + "=" * padding).decode())
        if data.get("x", 0) < time.time():
            return None
        return data
    except Exception:
        return None

def _get_session(headers):
    for part in headers.get("Cookie", "").split(";"):
        k, _, v = part.strip().partition("=")
        if k == "vw_session":
            return _verify_session_cookie(v)
    return None

def _clean_states():
    now = time.time()
    for s in [k for k, v in _oauth_states.items() if v < now]:
        del _oauth_states[s]

# ── Playbook helpers ─────────────────────────────────────────
import threading as _threading
_playbook_lock = _threading.Lock()

def _read_playbook():
    if not os.path.exists(PLAYBOOK_FILE):
        return {"videos": [], "faqs": [], "admins": []}
    with open(PLAYBOOK_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def _write_playbook(data):
    with open(PLAYBOOK_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def _is_playbook_admin(session):
    if not session:
        return False
    pb = _read_playbook()
    return session.get("e", "").lower() in [a.lower() for a in pb.get("admins", [])]

# Terros uses Central Daylight Time (CDT = UTC-5) for all date boundaries.
# Confirmed: stats URL start=1780290000000 = Jun 1, 2026 00:00 CDT exactly.
TERROS_TZ = timezone(timedelta(hours=-5))


def date_to_ms(date_str: str, end_of_day=False) -> int:
    """Convert YYYY-MM-DD to milliseconds in Terros's timezone (CDT = UTC-5)."""
    dt = datetime.strptime(date_str, "%Y-%m-%d").replace(tzinfo=TERROS_TZ)
    if end_of_day:
        dt = dt + timedelta(days=1) - timedelta(milliseconds=1)
    return int(dt.timestamp() * 1000)


def current_week_range():
    """Return (start_ms, end_ms) for Mon–Sun of the current week in CDT."""
    today = datetime.now(tz=TERROS_TZ)
    monday = (today - timedelta(days=today.weekday())).replace(
        hour=0, minute=0, second=0, microsecond=0)
    sunday = monday + timedelta(days=6, hours=23, minutes=59, seconds=59, milliseconds=999)
    return int(monday.timestamp() * 1000), int(sunday.timestamp() * 1000)


class Handler(http.server.BaseHTTPRequestHandler):

    # ── Auth helpers ─────────────────────────────────────────────

    def _redirect(self, location: str, clear_session: bool = False):
        self.send_response(302)
        self._cors_headers()
        if clear_session:
            self.send_header("Set-Cookie", "vw_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax")
        self.send_header("Location", location)
        self.end_headers()

    def _require_auth(self):
        """Return session dict if authenticated. If not, redirect to /login and return None."""
        if not AUTH_ENABLED:
            return {"e": "dev@vividwindows.com", "n": "Dev Mode"}
        session = _get_session(self.headers)
        if session:
            return session
        self._redirect("/login")
        return None

    # ── Gemini AI ask ─────────────────────────────────────────────
    def _ask_ai(self, question: str, start: str, end: str) -> str:
        if not GROQ_API_KEY:
            return "Groq API key not configured. Add GROQ_API_KEY to your environment variables."
        try:
            deals_data = odoo.get_deals_list(start, end)
            deals = deals_data.get("deals", [])
            total_rev = deals_data.get("total_rev", 0)

            # Build compact text context
            # Sort by value desc so the most significant deals come first if truncated
            deals_sorted = sorted(deals, key=lambda d: d.get("rev", 0), reverse=True)
            MAX_DEALS = 150
            truncated = len(deals_sorted) > MAX_DEALS
            deals_for_prompt = deals_sorted[:MAX_DEALS]

            system_msg = (
                "You are a helpful sales analytics assistant for Vivid Windows & Doors. "
                "Answer questions about the CRM deals data provided. "
                "Be concise, specific, and use dollar amounts and rep names directly from the data. "
                "If asked to rank or list, show the top results with numbers. "
                "Do not make up data not present in the context."
            )

            data_lines = [
                f"Date range: {start} to {end}",
                f"Total closed deals: {len(deals)}",
                f"Total revenue: ${total_rev:,.0f}",
            ]
            if truncated:
                data_lines.append(f"Note: Showing top {MAX_DEALS} deals by value (out of {len(deals)} total).")
            data_lines.append("")
            data_lines.append("Deal | Closer | Setter | Office | Close Date | Value | Self-Gen")
            for d in deals_for_prompt:
                setter = d.get("setter") or ""
                closer = d.get("closer") or ""
                sg = "Yes" if setter and closer and setter == closer else "No"
                date = (d.get("date_closed") or d.get("date_deadline") or "")[:10]
                name = (d.get("name") or "")[:40]
                data_lines.append(
                    f"{name} | {closer} | {setter} | {d.get('office','')} | {date} | ${d.get('rev',0):,.0f} | {sg}"
                )
            user_msg = "\n".join(data_lines) + f"\n\nQuestion: {question}"
            payload = json.dumps({
                "model": "llama-3.3-70b-versatile",
                "messages": [
                    {"role": "system", "content": system_msg},
                    {"role": "user",   "content": user_msg},
                ],
                "temperature": 0.1,
                "max_tokens": 600,
            }).encode()
            req = urllib.request.Request(
                "https://api.groq.com/openai/v1/chat/completions",
                data=payload, method="POST",
                headers={
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + GROQ_API_KEY,
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                }
            )
            with urllib.request.urlopen(req, timeout=30) as r:
                result = json.loads(r.read())
            text = result["choices"][0]["message"]["content"].strip()
            print(f"  [groq] answer length: {len(text)}")
            return text if text else "No answer returned."
        except urllib.error.HTTPError as e:
            body = e.read().decode()
            print(f"  [groq] HTTP {e.code}: {body}")
            return f"Groq API error ({e.code}): {body[:200]}"
        except Exception as e:
            import traceback; traceback.print_exc()
            return f"Error: {e}"

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path   = parsed.path.rstrip("/") or "/"
        qs     = urllib.parse.parse_qs(parsed.query)

        try:
            # ── Auth routes (public) ──────────────────────────────
            if path == "/login":
                if not AUTH_ENABLED:
                    self._redirect(HOME); return
                # Already logged in?
                if _get_session(self.headers):
                    self._redirect(HOME); return
                # Serve the login page
                if os.path.exists(LOGIN_FILE):
                    with open(LOGIN_FILE, "rb") as f:
                        content = f.read()
                    self.send_response(200)
                    self.send_header("Content-Type", "text/html; charset=utf-8")
                    self.send_header("Content-Length", str(len(content)))
                    self.end_headers()
                    self.wfile.write(content)
                else:
                    self._json({"error": "login.html not found"}, status=500)
                return

            if path == "/logout":
                self._redirect("/login", clear_session=True); return

            if path == "/oauth/callback":
                _clean_states()
                code  = (qs.get("code")  or [None])[0]
                state = (qs.get("state") or [None])[0]
                error = (qs.get("error") or [None])[0]

                if error:
                    self._json({"error": f"Google returned: {error}"}, status=403); return
                if not code or not state:
                    self._json({"error": "Missing code or state"}, status=400); return
                if state not in _oauth_states or _oauth_states[state] < time.time():
                    self._json({"error": "Invalid or expired state. Please try again.", "retry": "/login"}, status=403); return
                del _oauth_states[state]

                host = self.headers.get("Host", "localhost:8000")
                ruri = _redirect_uri(host)

                # Exchange code for tokens
                token_data = urllib.parse.urlencode({
                    "code": code, "client_id": GOOGLE_CLIENT_ID,
                    "client_secret": GOOGLE_CLIENT_SECRET,
                    "redirect_uri": ruri, "grant_type": "authorization_code",
                }).encode()
                try:
                    with urllib.request.urlopen(
                        urllib.request.Request(
                            "https://oauth2.googleapis.com/token",
                            data=token_data,
                            headers={"Content-Type": "application/x-www-form-urlencoded"},
                        ), timeout=10
                    ) as r:
                        tokens = json.loads(r.read())
                except urllib.error.HTTPError as e:
                    self._json({"error": "Token exchange failed", "detail": e.read().decode()}, status=502); return

                access_token = tokens.get("access_token")
                if not access_token:
                    self._json({"error": "No access token in response"}, status=502); return

                # Fetch user info
                try:
                    req = urllib.request.Request(
                        "https://www.googleapis.com/oauth2/v2/userinfo",
                        headers={"Authorization": f"Bearer {access_token}"},
                    )
                    with urllib.request.urlopen(req, timeout=10) as r:
                        user = json.loads(r.read())
                except Exception as e:
                    self._json({"error": f"Userinfo failed: {e}"}, status=502); return

                email = (user.get("email") or "").lower()
                if not email.endswith(f"@{ALLOWED_DOMAIN}"):
                    self._json({
                        "error": f"Access restricted to @{ALLOWED_DOMAIN} accounts.",
                        "email": email,
                    }, status=403); return

                name   = user.get("name", email.split("@")[0])
                cookie = _make_session_cookie(email, name)

                self.send_response(302)
                self._cors_headers()
                self.send_header(
                    "Set-Cookie",
                    f"vw_session={cookie}; Path=/; Max-Age={SESSION_HOURS * 3600}; HttpOnly; SameSite=Lax"
                )
                self.send_header("Location", HOME)
                self.end_headers()
                return

            # ── Google auth initiation (redirect to Google) ───────
            if path == "/oauth/start":
                if not AUTH_ENABLED:
                    self._redirect(HOME); return
                host  = self.headers.get("Host", "localhost:8000")
                state = secrets.token_urlsafe(24)
                _oauth_states[state] = time.time() + 600  # 10 min
                params = urllib.parse.urlencode({
                    "client_id":     GOOGLE_CLIENT_ID,
                    "redirect_uri":  _redirect_uri(host),
                    "response_type": "code",
                    "scope":         "openid email profile",
                    "hd":            ALLOWED_DOMAIN,
                    "state":         state,
                    "prompt":        "select_account",
                })
                self._redirect(f"https://accounts.google.com/o/oauth2/v2/auth?{params}")
                return

            # ── Favicons (always public) ──────────────────────────
            if path in ICON_FILES:
                name, ctype = ICON_FILES[path]
                fp = os.path.join(ICONS_DIR, name)
                if not os.path.exists(fp):
                    self.send_response(404); self.end_headers(); return
                with open(fp, "rb") as f: content = f.read()
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", str(len(content)))
                self.send_header("Cache-Control", "public, max-age=86400")
                self.end_headers(); self.wfile.write(content)
                return

            # ── Health (always public) ────────────────────────────
            if path == "/health" or path == "/api" or path == "/api/":
                self._json({"status": "ok", "message": "Vivid Terros API is running"})

            # ── All other routes require auth ─────────────────────
            else:
                if not self._require_auth(): return

                if path == "/api/debug-odoo":
                    import urllib.request as _ur
                    try:
                        with _ur.urlopen("https://api.ipify.org?format=json", timeout=5) as r:
                            outbound_ip = json.loads(r.read()).get("ip", "unknown")
                    except Exception as ip_err:
                        outbound_ip = f"error: {ip_err}"
                    import xmlrpc.client as _xrc
                    xmlrpc_result = None; xmlrpc_error = None
                    try:
                        common = _xrc.ServerProxy(f"{odoo.ODOO_URL}/xmlrpc/2/common")
                        uid = common.authenticate(odoo.ODOO_DB, odoo.ODOO_USER, odoo.ODOO_PASS, {})
                        xmlrpc_result = {"uid": uid, "success": bool(uid)}
                    except Exception as e:
                        xmlrpc_error = str(e)
                    pw = odoo.ODOO_PASS
                    pw_masked = pw[:4] + ("*" * (len(pw) - 4)) if len(pw) > 4 else "****"
                    self._json({
                        "outbound_ip": outbound_ip, "odoo_url": odoo.ODOO_URL,
                        "odoo_db": odoo.ODOO_DB, "odoo_user": odoo.ODOO_USER,
                        "password_len": len(pw), "password_preview": pw_masked,
                        "xmlrpc_result": xmlrpc_result, "xmlrpc_error": xmlrpc_error,
                    })

                elif path == "/api/debug-activity":
                    wf = terros.get_workflow()
                    raw = terros._post("/activity/list", {"workflowId": wf["workflowId"], "limit": 5, "offset": 0})
                    actions = raw.get("actions", raw.get("activities", raw.get("data", [])))
                    sample = actions[:3] if actions else []
                    self._json({
                        "topLevelKeys": list(raw.keys()), "recordCount": len(actions),
                        "sampleRecords": sample, "firstKeys": list(sample[0].keys()) if sample else [],
                    })

                elif path == "/api/test":
                    wf = terros.get_workflow()
                    self._json({"status": "ok", "workflowId": wf.get("workflowId"),
                                "name": wf.get("name"), "actions": len(wf.get("actions", []))})

                elif path == "/api/workflow":
                    wf = terros.get_workflow(); am = terros.get_action_map()
                    self._json({"workflow": wf, "actionMap": am})

                elif path == "/api/users":
                    users = terros.get_users()
                    self._json({"count": len(users), "users": users})

                elif path == "/api/weekly":
                    start_s = (qs.get("start") or [None])[0]
                    end_s   = (qs.get("end")   or [None])[0]
                    force   = (qs.get("force")  or [None])[0] == "1"
                    if start_s and end_s:
                        start_ms = date_to_ms(start_s); end_ms = date_to_ms(end_s, end_of_day=True)
                    else:
                        start_ms, end_ms = current_week_range()
                    self._json(terros.build_weekly_report(start_ms, end_ms, force=force))

                elif path == "/api/kpi":
                    start_s = (qs.get("start") or [None])[0]
                    end_s   = (qs.get("end")   or [None])[0]
                    if start_s and end_s:
                        start_ms = date_to_ms(start_s); end_ms = date_to_ms(end_s, end_of_day=True)
                    else:
                        start_ms, end_ms = current_week_range()
                    self._json(terros.get_kpi_report(start_ms, end_ms))

                elif path == "/api/odoo/deals":
                    today = datetime.now(tz=timezone.utc)
                    start_s = (qs.get("start") or [today.strftime("%Y-%m-01")])[0]
                    end_s   = (qs.get("end")   or [today.strftime("%Y-%m-%d")])[0]
                    force   = (qs.get("force")  or [None])[0] == "1"
                    self._json(odoo.get_deals_list(start_s, end_s, force=force))

                elif path == "/api/odoo/onboarding":
                    force = (qs.get("force") or [None])[0] == "1"
                    self._json(odoo.get_onboarding(force=force))

                elif path == "/api/roster":
                    # name, Odoo region (Northern California merged into Southern Utah) and role:
                    # the Tahiti Tracker uses the region as each rep's main office for the team bonus
                    self._json({"roster": [{"name": r["name"], "team": r["team"], "role": r["role"], "active": r["active"]}
                                           for r in leaderboard.roster()]})

                elif path == "/api/leaderboard":
                    today = datetime.now(tz=timezone.utc)
                    start_s = (qs.get("start") or [today.strftime("%Y-%m-01")])[0]
                    end_s   = (qs.get("end")   or [today.strftime("%Y-%m-%d")])[0]
                    force   = (qs.get("force")  or [None])[0] == "1"
                    part    = (qs.get("part")   or ["deals"])[0]          # "deals" (fast) or "terros" (slow)
                    self._json(leaderboard.build(start_s, end_s, force=force, part=part))

                elif path == "/api/odoo/report":
                    today = datetime.now(tz=timezone.utc)
                    start_s = (qs.get("start") or [today.strftime("%Y-%m-01")])[0]
                    end_s   = (qs.get("end")   or [today.strftime("%Y-%m-%d")])[0]
                    force   = (qs.get("force")  or [None])[0] == "1"
                    self._json(odoo.build_report(start_s, end_s, force=force))

                elif path == "/api/ask":
                    question = (qs.get("q") or [""])[0].strip()
                    if not question:
                        self._json({"error": "Missing ?q= parameter"}, status=400); return
                    today = datetime.now(tz=timezone.utc)
                    start_s = (qs.get("start") or [today.strftime("%Y-%m-01")])[0]
                    end_s   = (qs.get("end")   or [today.strftime("%Y-%m-%d")])[0]
                    answer = self._ask_ai(question, start_s, end_s)
                    self._json({"question": question, "answer": answer, "start": start_s, "end": end_s})

                elif path == "/api/me":
                    session = _get_session(self.headers) or {"e": "dev@vividwindows.com", "n": "Dev Mode"}
                    self._json({"email": session.get("e"), "name": session.get("n"), "isAdmin": _is_playbook_admin(session)})

                elif path == "/api/playbook":
                    self._json(_read_playbook())

                elif commissions and commissions.handles(path):
                    commissions.handle_get(self, path, _get_session(self.headers))

                elif path == "/crm":
                    if os.path.exists(CRM_HTML_FILE):
                        with open(CRM_HTML_FILE, "rb") as f: content = f.read()
                        self.send_response(200)
                        self.send_header("Content-Type", "text/html; charset=utf-8")
                        self.send_header("Content-Length", str(len(content)))
                        self.end_headers(); self.wfile.write(content)
                    else:
                        self._json({"error": "CRM dashboard HTML not found"}, status=404)

                elif path == "/leaderboard":
                    if os.path.exists(LEADERBOARD_HTML_FILE):
                        with open(LEADERBOARD_HTML_FILE, "rb") as f: content = f.read()
                        self.send_response(200)
                        self.send_header("Content-Type", "text/html; charset=utf-8")
                        self.send_header("Content-Length", str(len(content)))
                        self.end_headers(); self.wfile.write(content)
                    else:
                        self._json({"error": "leaderboard.html not found"}, status=404)

                elif path == "/road-to-tahiti":
                    self.send_response(302)
                    self.send_header("Location", "/tahiti#rtt")
                    self.end_headers()

                elif path == "/tahiti":
                    if os.path.exists(TAHITI_HTML_FILE):
                        with open(TAHITI_HTML_FILE, "rb") as f: content = f.read()
                        self.send_response(200)
                        self.send_header("Content-Type", "text/html; charset=utf-8")
                        self.send_header("Content-Length", str(len(content)))
                        self.end_headers(); self.wfile.write(content)
                    else:
                        self._json({"error": "tahiti.html not found"}, status=404)

                elif path == "/onboarding":
                    if os.path.exists(ONBOARDING_HTML_FILE):
                        with open(ONBOARDING_HTML_FILE, "rb") as f: content = f.read()
                        self.send_response(200)
                        self.send_header("Content-Type", "text/html; charset=utf-8")
                        self.send_header("Content-Length", str(len(content)))
                        self.end_headers(); self.wfile.write(content)
                    else:
                        self._json({"error": "onboarding.html not found"}, status=404)

                elif path == "/terros":
                    if os.path.exists(TERROS_HTML_FILE):
                        with open(TERROS_HTML_FILE, "rb") as f: content = f.read()
                        self.send_response(200)
                        self.send_header("Content-Type", "text/html; charset=utf-8")
                        self.send_header("Content-Length", str(len(content)))
                        self.end_headers(); self.wfile.write(content)
                    else:
                        self._json({"error": "Terros dashboard HTML not found"}, status=404)

                elif path == "/" or path == "" or path == "/dashboard":
                    self._redirect(HOME)

                else:
                    self._json({"error": "Not found"}, status=404)

        except Exception as e:
            import traceback
            traceback.print_exc()
            self._json({"error": str(e)}, status=500)

    def _read_body(self):
        length = int(self.headers.get("Content-Length", 0))
        return json.loads(self.rfile.read(length)) if length else {}

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path   = parsed.path

        try:
            # ── Raw Terros proxy ──────────────────────────────────
            if path.startswith("/api/raw/"):
                terros_path = "/" + path[len("/api/raw/"):]
                length = int(self.headers.get("Content-Length", 0))
                body   = self.rfile.read(length)
                req = urllib.request.Request(
                    terros.API_BASE + terros_path, data=body, method="POST",
                    headers={"Content-Type": "application/json", "Authorization": f"ApiKey {terros.API_KEY}"},
                )
                try:
                    with urllib.request.urlopen(req, timeout=30) as r:
                        self._raw(r.read(), 200)
                except urllib.error.HTTPError as e:
                    self._raw(e.read(), e.code)

            # ── Playbook CRUD (admin only) ────────────────────────
            elif path in ("/api/playbook/video", "/api/playbook/faq", "/api/playbook/admin"):
                session = _get_session(self.headers) or ({"e": "dev@vividwindows.com"} if not AUTH_ENABLED else None)
                if not _is_playbook_admin(session):
                    self._json({"error": "Admin only"}, status=403); return
                body = self._read_body()
                with _playbook_lock:
                    pb = _read_playbook()
                    if path == "/api/playbook/video":
                        body["id"] = "v" + str(int(time.time() * 1000))
                        body.setdefault("status", "live")
                        pb["videos"].append(body)
                    elif path == "/api/playbook/faq":
                        body["id"] = "f" + str(int(time.time() * 1000))
                        body.setdefault("relatedVideoIds", [])
                        pb["faqs"].append(body)
                    elif path == "/api/playbook/admin":
                        email = (body.get("email") or "").lower()
                        if email and email not in [a.lower() for a in pb["admins"]]:
                            pb["admins"].append(email)
                    _write_playbook(pb)
                self._json({"ok": True, "data": pb})

            elif commissions and path.rstrip("/") == "/commissions/events":
                commissions.handle_post(self, path, self._read_body(), _get_session(self.headers))

            else:
                self._json({"error": "Not found"}, status=404)

        except Exception as e:
            import traceback; traceback.print_exc()
            self._json({"error": str(e)}, status=500)

    def do_PUT(self):
        parsed = urllib.parse.urlparse(self.path)
        path   = parsed.path
        try:
            session = _get_session(self.headers) or ({"e": "dev@vividwindows.com"} if not AUTH_ENABLED else None)
            if not _is_playbook_admin(session):
                self._json({"error": "Admin only"}, status=403); return
            body = self._read_body()
            with _playbook_lock:
                pb = _read_playbook()
                if path.startswith("/api/playbook/video/"):
                    vid_id = path.split("/")[-1]
                    pb["videos"] = [dict(v, **body) if v["id"] == vid_id else v for v in pb["videos"]]
                elif path.startswith("/api/playbook/faq/"):
                    faq_id = path.split("/")[-1]
                    pb["faqs"] = [dict(f, **body) if f["id"] == faq_id else f for f in pb["faqs"]]
                _write_playbook(pb)
            self._json({"ok": True, "data": pb})
        except Exception as e:
            self._json({"error": str(e)}, status=500)

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        path   = parsed.path
        try:
            session = _get_session(self.headers) or ({"e": "dev@vividwindows.com"} if not AUTH_ENABLED else None)
            if not _is_playbook_admin(session):
                self._json({"error": "Admin only"}, status=403); return
            with _playbook_lock:
                pb = _read_playbook()
                if path.startswith("/api/playbook/video/"):
                    vid_id = path.split("/")[-1]
                    pb["videos"] = [v for v in pb["videos"] if v["id"] != vid_id]
                elif path.startswith("/api/playbook/faq/"):
                    faq_id = path.split("/")[-1]
                    pb["faqs"] = [f for f in pb["faqs"] if f["id"] != faq_id]
                elif path.startswith("/api/playbook/admin/"):
                    email = urllib.parse.unquote(path.split("/")[-1]).lower()
                    pb["admins"] = [a for a in pb["admins"] if a.lower() != email]
                _write_playbook(pb)
            self._json({"ok": True, "data": pb})
        except Exception as e:
            self._json({"error": str(e)}, status=500)

    def do_HEAD(self):
        """HEAD /health — used by uptime monitors (UptimeRobot, etc.)"""
        self.send_response(200)
        self._cors_headers()
        self.send_header("Content-Type", "application/json")
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors_headers()
        self.end_headers()

    # ── helpers ──────────────────────────────────────────────────────────────

    def _json(self, data: dict, status: int = 200):
        payload = json.dumps(data, indent=2, default=str).encode()
        self.send_response(status)
        self._cors_headers()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _raw(self, payload: bytes, status: int):
        self.send_response(status)
        self._cors_headers()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _cors_headers(self):
        self.send_header("Access-Control-Allow-Origin",  "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")

    def log_message(self, fmt, *args):
        print(f"  {fmt % args}")


WARM_EVERY_MIN = 10        # minutes between background refreshes during the day
WARM_ACTIVE = (8 * 60, 23 * 60 + 30)   # background refresh from 8:00 AM to 11:30 PM Mountain time (minutes after midnight)


def _mountain_now():
    try:
        from zoneinfo import ZoneInfo
        return datetime.now(ZoneInfo("America/Denver"))
    except Exception:
        return datetime.now(timezone(timedelta(hours=-7)))


def _warm_cache():
    """Pre-warm the Odoo cache and the Leader Board on startup, then every
    WARM_EVERY_MIN minutes from 8 AM to 11:30 PM Mountain time (WARM_ACTIVE). Overnight
    the refresh pauses: each refresh pulls the month's Terros activity, and
    running it every 2 minutes around the clock pushed the service over
    Render's memory limit (Nov 16, 2026). A visitor overnight still gets the
    last copy at once, and their visit refreshes it in the background."""
    import threading
    def _run():
        first = True
        while True:
            mt = _mountain_now()
            minute = mt.hour * 60 + mt.minute
            quiet = not (WARM_ACTIVE[0] <= minute < WARM_ACTIVE[1])
            if first or not quiet:
                try:
                    today = datetime.now(tz=timezone.utc)
                    start = today.strftime("%Y-%m-01")
                    end   = today.strftime("%Y-%m-%d")
                    print(f"  [cache] warming Odoo deals cache ({start} → {end})…")
                    odoo.get_deals_list(start, end, force=True)
                    print(f"  [cache] warm complete")
                    print(f"  [cache] warming the Leader Board…")
                    leaderboard.warm()
                    print(f"  [cache] Leader Board warm complete")
                except Exception as e:
                    print(f"  [cache] warm failed: {e}")
            first = False
            time.sleep(WARM_EVERY_MIN * 60)
    t = threading.Thread(target=_run, daemon=True)
    t.start()


if __name__ == "__main__":
    print()
    print("  Vivid Dashboard Server")
    print(f"  Terros Dashboard  →  http://localhost:{PORT}/")
    print(f"  CRM Dashboard     →  http://localhost:{PORT}/crm")
    print(f"  Leader Board      →  http://localhost:{PORT}/leaderboard")
    print(f"  Tahiti tracker    →  http://localhost:{PORT}/tahiti")
    print(f"  Onboarding        →  http://localhost:{PORT}/onboarding")
    print()
    print("  API Endpoints:")
    print(f"    GET  http://localhost:{PORT}/api/weekly?start=2026-06-09&end=2026-06-15")
    print(f"    GET  http://localhost:{PORT}/api/odoo/report?start=2026-07-01&end=2026-07-10")
    print()
    print("  Press Ctrl+C to stop.")
    print()

    _warm_cache()  # start background cache warmer

    try:
        import webbrowser
        webbrowser.open(f"http://localhost:{PORT}/")
    except Exception:
        pass


    try:
        bind_host = "0.0.0.0"  # required for cloud platforms (Render, Railway, etc.)
        with http.server.ThreadingHTTPServer((bind_host, PORT), Handler) as s:
            s.serve_forever()
    except KeyboardInterrupt:
        print("\n  Stopped.")
        sys.exit(0)
    except OSError as e:
        print(f"\n  ERROR: {e}")
        print(f"  (Port {PORT} already in use?)")
        input("\n  Press Enter to exit...")
        sys.exit(1)
