"""
Vivid Windows - commission ledger
=================================================================
Serves the commission dashboard at /commissions, inside the same app that
serves /crm, behind the same Google sign-in.

Two things this module is careful about:

1. The browser is only ever sent data the signed-in person may see. A rep's
   page receives that rep's deals and nothing else, so there is nothing extra
   to find in devtools. The one figure computed from other people's deals -
   the recruiting bonus - is worked out here and sent as finished lines.

2. It cannot take the CRM dashboard down. Everything below is wrapped; if the
   dataset is missing or Odoo is unreachable, /commissions returns 503 and the
   rest of the service carries on. See `_FAILED`.

Storage is Odoo: every hold, release, adjustment, change order and pay-run
freeze is a row in x_commission_event, written through the existing
api/odoo.py client, plus a log note in the chatter. No new credentials - it
reuses ODOO_USER / ODOO_PASSWORD, already set on this service.

Python stdlib only.
"""

import json
import os
import re
import time
import traceback
from datetime import datetime, timezone, timedelta

import odoo   # the existing client: call_kw() handles auth, retries, XML-RPC

# ── where things live ────────────────────────────────────────────
_HERE      = os.path.dirname(os.path.abspath(__file__))
_ROOT      = os.path.dirname(_HERE)
PAGE_FILE   = os.environ.get("COMMISSIONS_PAGE",   os.path.join(_ROOT, "commissions.html"))
DATA_FILE   = os.environ.get("COMMISSIONS_DATA",   os.path.join(_HERE, "commissions_data.json"))
PEOPLE_FILE = os.environ.get("COMMISSIONS_PEOPLE", os.path.join(_HERE, "commissions_people.json"))

EVENT_MODEL = os.environ.get("ODOO_EVENT_MODEL", "x_commission_event")
JOURNAL_ID  = int(os.environ.get("ODOO_JOURNAL_ID") or 0) or None
NOTE_ON_EMPLOYEE = os.environ.get("ODOO_NOTE_EMPLOYEE", "") == "1"

# Access. By default only the people named in commissions_people.json can open
# the ledger at all. Set COMMISSIONS_REPS=1 to also let each rep open their own
# statement (their own deals and their own pay, nothing about anyone else).
REPS_ENABLED = os.environ.get("COMMISSIONS_REPS", "") == "1"

# ── plan constants, kept in step with the page ───────────────────
RATES   = {"closer": 0.09, "canvasser": 0.05, "hourly": 0.01}
# The recruiting bonus is hidden from the ledger (Dec 2026): reps are not sent
# their recruiting lines and the page leaves it out of every run and total.
# Set True here and SHOW_RECRUIT in commissions-src/part2.js to bring it back.
SHOW_RECRUIT = False
_REC_NOTE = ", both levels of recruiting bonus and the " if SHOW_RECRUIT else " and the "

RECRUIT = {"l1": {"self": 0.015, "closer": 0.0075, "setter": 0.0075},
           "l2": {"self": 0.005, "closer": 0.0025, "setter": 0.0025}}
CUTOFF  = "2026-01-01"

KINDS = ["hold", "release", "hold.settle", "hold.reopen", "hold.reason",
         "adjustment", "adjustment.remove",
         "adjustment.move",
         "changeorder.apply", "changeorder.decline", "changeorder.undo", "changeorder.settle",
         "run.freeze",
         "deal.adder",
         "plan.schedule", "plan.cancel"]
# a settled leg names the run payroll paid it in, or this when it predates the ledger
SETTLED_PRE = "pre"
HOLD_REASONS = ["Customer financing not approved", "Awaiting signed change order",
                "Job cancelled - chargeback pending", "Rep eligibility under review",
                "Contract value in dispute", "Install on hold", "Other"]
ADJ_KINDS = ["Bonus", "Manual commission", "Reimbursement",
             "Chargeback", "Deduction", "Advance repayment"]
# Deducting a Vivid Adder leaves the contract value alone. One event carries
# both halves: what commission is worked out from, and the adder balance.
ADDER_REASONS = ["Adder was not sold", "Adder was priced into the contract",
                 "Entered on the deal in error", "Customer removed it",
                 "Duplicated on another deal", "Other"]
ADDER_MAX = 20          # more adders than any deal has ever carried

CACHE_TTL = 60          # how long an event read is reused
STALE_TTL = 600         # how long a cached read survives an Odoo outage

# ── startup: never raise out of this module ──────────────────────
_FAILED = None          # set to a reason string if the ledger cannot run
DATA    = None
PEOPLE  = None

def _check_page():
    """Refuse to serve the standalone build.

    There are two versions of commissions.html: the one that fetches
    /commissions/data (what belongs here), and a standalone prototype with the
    whole dataset compiled into it. They look identical in a browser. Serving
    the wrong one would hand every rep the entire company's pay and nothing
    would appear to be wrong - so check, once, at startup.
    """
    if not os.path.exists(PAGE_FILE):
        raise FileNotFoundError(f"{PAGE_FILE} is missing")
    with open(PAGE_FILE, "r", encoding="utf-8", errors="replace") as f:
        head = f.read()
    # keys that only ever appear in the dataset, never in the page's own markup
    if '"canvComm":' in head or '"baseImplied":' in head or 'const D = {"' in head:
        raise ValueError(
            f"{os.path.basename(PAGE_FILE)} has the dataset compiled into it - that is the "
            "standalone prototype, and serving it would send every rep the whole company's "
            "pay. Use the build that fetches /commissions/data.")
    if "/commissions/data" not in head:
        raise ValueError(
            f"{os.path.basename(PAGE_FILE)} never calls /commissions/data, so it is not the "
            "server-backed build.")


def _load():
    global DATA, PEOPLE, _FAILED
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            DATA = json.load(f)
        with open(PEOPLE_FILE, "r", encoding="utf-8") as f:
            PEOPLE = json.load(f)
        if not isinstance(DATA.get("deals"), list) or not isinstance(DATA.get("employees"), list):
            raise ValueError("the dataset is not shaped like a ledger export")
        _check_page()
        PEOPLE = {k.lower(): v for k, v in PEOPLE.items() if isinstance(v, dict)}
        _FAILED = None
    except Exception as e:
        _FAILED = f"{type(e).__name__}: {e}"
        print(f"[commissions] NOT AVAILABLE: {_FAILED}")
        print("[commissions] /commissions will return 503. The rest of this service is unaffected.")

_load()


# ═════════════════════════════════════════════════════════════════
#  Live deals from Odoo
#
#  Additive on purpose. Everything the workbook covers keeps its recorded paid
#  amounts, so the reconciled runs cannot move; Odoo only carries the ledger
#  forward from where the export stopped. A deal arriving this way has no paid
#  amount, so the page calculates it on the contract value until its run
#  freezes - see paidBasis() in commissions-src/part2.js.
# ═════════════════════════════════════════════════════════════════

LIVE_DEALS = os.environ.get("COMMISSIONS_LIVE_DEALS", "") == "1"
DEALS_TTL  = int(os.environ.get("COMMISSIONS_DEALS_TTL") or 300)
_deals_cache, _deals_at, _deals_stale = None, 0.0, False

LEAD_FIELDS = ["name", "date_deadline", "x_studio_contract_value",
               "x_studio_closer_text_1", "x_studio_canvasser_text",
               "x_studio_vivid_adder", "x_studio_windowdoor_count",
               "team_id", "stage_id"]


def _workbook_last_close():
    last = ""
    for d in DATA.get("deals") or []:
        c = d.get("close") or ""
        if d.get("status") == "Won" and c > last:
            last = c
    return last


def _rel(v):
    return v[1] if isinstance(v, list) and len(v) > 1 else ""


def _map_lead(r, tags):
    closer = (r.get("x_studio_closer_text_1") or "").strip()
    canv = (r.get("x_studio_canvasser_text") or "").strip()
    return {
        "opp": r.get("name") or "",
        "close": r.get("date_deadline") or "",
        "value": float(r.get("x_studio_contract_value") or 0),
        "closer": closer,
        "canvasser": canv,
        "canvTag": tags.get(canv, "#N/A"),
        "adder": int(r.get("x_studio_vivid_adder") or 0),
        "units": int(r.get("x_studio_windowdoor_count") or 0),
        "team": _rel(r.get("team_id")),
        "stage": _rel(r.get("stage_id")),
        "status": "Won",
        "selfGen": bool(closer) and closer == canv,
        "lost": False,
        # never paid, so no recorded basis - the page uses the contract value
        "canvComm": None, "closerComm": None,
        "notes": None, "paid": None,
        "live": True,
        # the CRM record itself, so the page can link straight to it
        "odooId": r.get("id"),
    }


CANCELLED_REASON = os.environ.get("ODOO_CANCELLED_REASON", "Customer Cancelled")
# The CRM stage that means the job is parked and its commission should wait.
HOLD_STAGE = os.environ.get("ODOO_HOLD_STAGE", "Hold Production")
CRM_HOLD_REASON = "Install on hold"
# A job parked on Hold Production with the deposit still to collect is waiting
# on the customer's financing, and the hold should say so. The CRM keeps that
# as an open activity on the lead; a done activity is deleted, so any that is
# there is still open.
FINANCING_REASON = "Customer financing not approved"
DEPOSIT_ACTIVITY = os.environ.get("ODOO_DEPOSIT_ACTIVITY", "Collect Deposit")
CRM_ACTOR = "Odoo"


def _friday_on_or_after(iso):
    d = datetime.strptime(iso, "%Y-%m-%d")
    return (d + timedelta(days=(4 - d.weekday()) % 7)).strftime("%Y-%m-%d")


def _run_of(close):
    """A run pays the Friday on or after ten days from the closing date - the
    same gap the dashboard works to."""
    d = datetime.strptime(close, "%Y-%m-%d") + timedelta(days=10)
    return _friday_on_or_after(d.strftime("%Y-%m-%d"))


def _last_payday():
    d = datetime.strptime(_today(), "%Y-%m-%d")
    return (d - timedelta(days=(d.weekday() - 4) % 7)).strftime("%Y-%m-%d")


def _key(opp, close):
    return (opp or "") + "|" + (close or "")


def _fetch_odoo():
    """One pass over the CRM for everything that can change after a deal is sold.

    Three things come back:

      new       - won deals closing after the workbook stops, as before
      state     - the contract value, Vivid Adder count and record id Odoo
                  holds *now* for every deal in scope, so a value edited months later surfaces
                  as a change order rather than going unnoticed, and an adder
                  added or taken back after the export reaches the balance it
                  belongs to instead of dying in the frozen workbook
      cancelled - deals that have since been cancelled

    A cancellation in this CRM is not a stage. The lead is moved back to Leads,
    archived, and given a lost reason - so it stops being a won deal and would
    otherwise drop out of the ledger silently, taking the commission, both
    recruiting levels and the override with it, none of which were ever clawed
    back. Reading the lost reason is what turns that silence into a queue."""
    tags = {e["name"]: (e.get("tags") or "") for e in employees_now() if e.get("name")}
    after = _workbook_last_close()
    # A lead joins the ledger as a live deal when it closed after the workbook
    # stops - or when the workbook simply does not have it. A deal entered in
    # Odoo the day after the export but dated inside its window used to fall
    # between the two: not in the workbook, not "after", paying nobody.
    book = {_key(d["opp"], d["close"]) for d in (DATA.get("deals") or [])
            if d.get("opp") and d.get("close")}
    fields = LEAD_FIELDS + ["lost_reason_id"]
    ctx = {"active_test": False}

    won = odoo.call_kw("crm.lead", "search_read",
                       [[["stage_id.is_won", "=", True], ["date_deadline", ">=", CUTOFF]]],
                       {"fields": fields, "order": "date_deadline asc",
                        "limit": 5000, "context": ctx})
    lost = odoo.call_kw("crm.lead", "search_read",
                        [[["lost_reason_id.name", "=", CANCELLED_REASON],
                          ["date_deadline", ">=", CUTOFF]]],
                        {"fields": fields, "order": "date_deadline asc",
                         "limit": 5000, "context": ctx})

    state, new = {}, []
    for r in won:
        if not (r.get("name") and r.get("date_deadline")):
            continue
        key = _key(r["name"], r["date_deadline"])
        state[key] = {
            "value": float(r.get("x_studio_contract_value") or 0), "cancelled": False,
            "stage": _rel(r.get("stage_id")),
            "adder": int(r.get("x_studio_vivid_adder") or 0),
            "id": r.get("id")}
        if r["date_deadline"] > after or key not in book:
            new.append(_map_lead(r, tags))
    for r in lost:
        if not (r.get("name") and r.get("date_deadline")):
            continue
        k = _key(r["name"], r["date_deadline"])
        state[k] = {"value": float(r.get("x_studio_contract_value") or 0), "cancelled": True,
                    "stage": _rel(r.get("stage_id")),
                    "adder": int(r.get("x_studio_vivid_adder") or 0),
                    "id": r.get("id")}
        if r["date_deadline"] > after or k not in book:
            # it closed after the workbook and has since cancelled: put it back in
            # the ledger marked as such, or there is nothing to claw back against.
            # One the workbook never had and that was never paid comes through
            # as a cancelled deal worth nothing, which is what it is.
            d = _map_lead(r, tags)
            d["cancelled"] = True
            new.append(d)
    return new, state


def live_deals():
    """(new deals, current Odoo state), cached together."""
    global _deals_cache, _deals_at, _deals_stale
    if not LIVE_DEALS or _FAILED:
        return [], {}
    now = time.time()
    if _deals_cache is not None and now - _deals_at < DEALS_TTL:
        return _deals_cache
    try:
        new, state = _fetch_odoo()
        _deals_cache, _deals_at, _deals_stale = (new, state), now, False
        cancelled = sum(1 for v in state.values() if v["cancelled"])
        print(f"[commissions] Odoo: {len(new)} deals the workbook does not have, "
              f"{len(state)} contract values, {cancelled} cancelled")
        return _deals_cache
    except Exception as e:
        if _deals_cache is not None:
            _deals_stale = True
            print(f"[commissions] Odoo unreachable, serving cached deals: {e}")
            return _deals_cache
        print(f"[commissions] live deals unavailable, serving the workbook alone: {e}")
        return [], {}


# ── the roster ──────────────────────────────────────────────────
# The workbook's employee sheet was an export of Odoo's Employees app, Sales
# department only, taken the day the workbook froze. Anyone hired since is a
# stranger to the ledger: their deals show "Unlisted", their setter leg falls
# through to the default rate, no recruiting bonus flows up from them, and
# they cannot sign in. So the roster is read the same way the deals are - from
# Odoo, on every request, with the workbook as the fallback when Odoo is out.
EMP_FIELDS = ["name", "active", "x_studio_start_date", "work_phone",
              "x_studio_referred_by_level_1", "x_studio_referred_by_level_2",
              "department_id", "job_title", "x_studio_region", "parent_id",
              "category_ids"]
SALES_DEPT = os.environ.get("ODOO_SALES_DEPT", "Sales")
_emp_cache, _emp_at = None, 0.0
_emp_source = "workbook"      # what the last request worked from, for the page to say


def _clean(v):
    """Odoo pads a few titles with a non-breaking space; the workbook did not."""
    if not v or not isinstance(v, str):
        return None
    return re.sub(r"\s+", " ", v.replace("\xa0", " ")).strip() or None


def _fetch_employees():
    """The Sales roster as the workbook shaped it, straight from Odoo.

    Every column the workbook carried lives on hr.employee: the two referral
    levels behind the recruiting bonus are Studio fields there, the team is
    the Region field, the manager is the parent, and the tags are the
    employee categories joined in id order - which is the order the export
    wrote them in, and the order the rate lookup matches on."""
    ctx = {"active_test": False}
    cats = odoo.call_kw("hr.employee.category", "search_read", [[]],
                        {"fields": ["id", "name"], "order": "id asc", "context": ctx})
    cname = {c["id"]: _clean(c.get("name")) for c in cats}
    rows = odoo.call_kw("hr.employee", "search_read", [[]],
                        {"fields": EMP_FIELDS, "order": "id asc", "limit": 5000,
                         "context": ctx})
    known = {e["name"] for e in (DATA.get("employees") or []) if e.get("name")}
    out = []
    for r in rows:
        name = _clean(r.get("name"))
        if not name:
            continue
        dept = _rel(r.get("department_id")) or None
        # the workbook was the Sales department; ops and installers stay out,
        # but nobody the workbook already knows is ever dropped
        if dept != SALES_DEPT and name not in known:
            continue
        ids = sorted(r.get("category_ids") or [])
        out.append({
            "name": name,
            "active": bool(r.get("active")),
            "start": r.get("x_studio_start_date") or None,
            "phone": _clean(r.get("work_phone")),
            "ref1": _clean(_rel(r.get("x_studio_referred_by_level_1"))),
            "ref2": _clean(_rel(r.get("x_studio_referred_by_level_2"))),
            "dept": dept,
            "job": _clean(r.get("job_title")),
            "team": _clean(r.get("x_studio_region")),
            "manager": _clean(_rel(r.get("parent_id"))),
            "tags": ", ".join(cname[i] for i in ids if cname.get(i)) or None,
            "odooId": r.get("id"),
        })
    return out


def live_employees():
    """The Odoo roster, cached on the same clock as the deals. Empty when Odoo
    cannot be reached and nothing is cached, and the workbook stands alone."""
    global _emp_cache, _emp_at, _emp_source
    if not LIVE_DEALS or _FAILED:
        _emp_source = "workbook"
        return []
    now = time.time()
    if _emp_cache is not None and now - _emp_at < DEALS_TTL:
        _emp_source = "odoo"
        return _emp_cache
    try:
        rows = _fetch_employees()
        _emp_cache, _emp_at, _emp_source = rows, now, "odoo"
        known = {e["name"] for e in (DATA.get("employees") or [])}
        fresh = [e["name"] for e in rows if e["name"] not in known]
        print(f"[commissions] Odoo roster: {len(rows)} in Sales"
              + (f", new since the workbook: {', '.join(fresh)}" if fresh else ""))
        return rows
    except Exception as e:
        if _emp_cache is not None:
            _emp_source = "odoo"
            print(f"[commissions] Odoo unreachable, serving the cached roster: {e}")
            return _emp_cache
        _emp_source = "workbook"
        print(f"[commissions] roster unavailable, serving the workbook alone: {e}")
        return []


def employees_now():
    """The roster the ledger works from: Odoo's version of everyone the
    workbook listed, in the workbook's order, then anyone Odoo has added
    since. A workbook row with no record in Odoo is kept as it was."""
    live = live_employees()
    book = DATA.get("employees") or []
    if not live:
        return book
    by = {e["name"]: e for e in live}
    out, seen = [], set()
    for e in book:
        n = e.get("name")
        if n in seen:
            continue
        seen.add(n)
        out.append(by.get(n, e))
    for e in live:
        if e["name"] not in seen:
            seen.add(e["name"])
            out.append(e)
    return out


def deals_now():
    """Every deal the ledger should consider: the workbook refreshed against
    what Odoo says today, plus anything closed since."""
    new, state = live_deals()
    if not state:
        return (DATA.get("deals") or []) + new
    out = []
    for d in DATA.get("deals") or []:
        st = state.get(_key(d.get("opp"), d.get("close")))
        if st:
            d = dict(d)
            d["value"] = st["value"]          # what the contract is worth now
            # the stage moves after a deal is sold - a job parked on Hold
            # Production today was In Production when the workbook was exported
            if st.get("stage"):
                d["stage"] = st["stage"]
            # The adder count moves after a deal is sold too - a change order
            # takes one back, a missed one gets added. It is a live CRM field,
            # not a fact about the week the deal closed, so the workbook's copy
            # goes stale the moment anyone edits it. A quarter already paid is
            # pinned to what it paid further down, so this can only move money
            # in a quarter still ahead.
            if "adder" in st:
                d["adder"] = st["adder"]
            if st.get("id"):
                d["odooId"] = st["id"]
            if st["cancelled"]:
                d["cancelled"] = True
        out.append(d)
    return out + new



# ═════════════════════════════════════════════════════════════════
#  Odoo storage
# ═════════════════════════════════════════════════════════════════

_events_cache = None
_events_at    = 0.0
_events_stale = False
_lead_cache   = {}
_emp_cache    = {}
_schema_ready = False
_has_name     = False   # Studio adds a mandatory x_name (Description) to a new model


def _odoo_now():
    return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")


def _from_odoo(s):
    if not s:
        return None
    try:
        return datetime.strptime(str(s), "%Y-%m-%d %H:%M:%S").replace(
            tzinfo=timezone.utc).isoformat().replace("+00:00", "Z")
    except Exception:
        return str(s)


def ensure_schema():
    """Create the seven fields this module needs, if they are not there.

    Clicking these into Studio one at a time is slow and easy to get subtly
    wrong; a mistyped technical name fails at the worst possible moment, on
    somebody's pay. Running this again is harmless.

    x_kind is a Char rather than a Selection on purpose: a Selection rejects
    any value not on its list, so adding an event kind later would need an Odoo
    change before the code could ship, and a half-finished list silently
    refuses to record a hold. The valid kinds are enforced in `_validate`.
    """
    global _schema_ready
    if _schema_ready:
        return
    want = [
        ("x_kind",    "Kind",        "char",     None),
        ("x_lead",    "Opportunity", "many2one", "crm.lead"),
        ("x_person",  "Person",      "char",     None),
        ("x_payload", "Detail",      "text",     None),
        ("x_actor",   "Entered by",  "char",     None),
        ("x_at",      "When",        "datetime", None),
        ("x_run",     "Pay run",     "char",     None),
    ]
    model = odoo.call_kw("ir.model", "search_read",
                         [[["model", "=", EVENT_MODEL]]], {"fields": ["id"], "limit": 1})
    if not model:
        raise RuntimeError(
            f"No model named {EVENT_MODEL} in Odoo. Create it in Studio, or set "
            f"ODOO_EVENT_MODEL to the technical name of the one you made.")
    model_id = model[0]["id"]

    have = odoo.call_kw("ir.model.fields", "search_read",
                        [[["model", "=", EVENT_MODEL],
                          ["name", "in", [w[0] for w in want] + ["x_name"]]]],
                        {"fields": ["name", "ttype", "state"]})
    by_name = {f["name"]: f for f in have}

    # Studio puts a mandatory Char called x_name ("Description") on every model
    # it creates. Leaving it unset makes Odoo refuse the create outright, which
    # is a write failure at the worst moment - somebody putting a hold on a
    # deal. If it is there, every event gets a readable one-line description.
    global _has_name
    _has_name = "x_name" in by_name

    # An empty model can be corrected in place; one with events in it cannot,
    # because dropping a column would take real pay history with it.
    rows = odoo.call_kw(EVENT_MODEL, "search_count", [[]], {})
    empty = rows == 0

    made, fixed, wrong = [], [], []
    for name, label, ttype, relation in want:
        existing = by_name.get(name)
        if existing:
            if existing["ttype"] == ttype:
                continue
            if empty and existing.get("state") == "manual":
                odoo.call_kw("ir.model.fields", "unlink", [[existing["id"]]], {})
                fixed.append(f"{name} (was {existing['ttype']})")
            else:
                wrong.append(f"{name} is {existing['ttype']} in Odoo, expected {ttype}")
                continue
        vals = {"model_id": model_id, "model": EVENT_MODEL, "name": name,
                "field_description": label, "ttype": ttype, "state": "manual", "store": True}
        if relation:
            vals["relation"] = relation
        odoo.call_kw("ir.model.fields", "create", [vals], {})
        made.append(name)

    if fixed:
        print(f"[commissions] replaced on {EVENT_MODEL} (model was empty): {', '.join(fixed)}")
    if made:
        print(f"[commissions] created on {EVENT_MODEL}: {', '.join(made)}")
    if wrong:
        raise RuntimeError(
            "These fields exist in Odoo with the wrong type: " + "; ".join(wrong)
            + f". The model already holds {rows} event{'' if rows == 1 else 's'}, so nothing "
            "was changed - dropping a column would take pay history with it. Sort it out in "
            "Odoo by hand, then restart.")
    _schema_ready = True
    jid = journal_id()
    print(f"[commissions] Odoo store ready: {EVENT_MODEL}"
          + (f", journal record {jid}" if jid else ", no journal record"))


def _find_lead(opp, close):
    """Match an opportunity by name, preferring one whose closing date agrees.

    Where it cannot tell two apart it returns None and the caller skips the log
    note rather than writing on the wrong customer's record. This whole step
    disappears once deals come from the Odoo API instead of the workbook.
    """
    key = f"{opp}|{close}"
    if key in _lead_cache:
        return _lead_cache[key]
    name = (opp or "").strip()
    hits = odoo.call_kw("crm.lead", "search_read", [[["name", "=", name]]],
                        {"fields": ["id", "date_deadline"], "limit": 10})
    if not hits:
        hits = odoo.call_kw("crm.lead", "search_read",
                            [[["name", "ilike", " ".join(name.split())]]],
                            {"fields": ["id", "date_deadline"], "limit": 10})
    found = None
    if len(hits) == 1:
        found = hits[0]["id"]
    elif len(hits) > 1:
        same = [h for h in hits if h.get("date_deadline") == close]
        found = same[0]["id"] if len(same) == 1 else None
    _lead_cache[key] = found
    return found


def _find_employee(name):
    if name in _emp_cache:
        return _emp_cache[name]
    hits = odoo.call_kw("hr.employee", "search_read", [[["name", "=", name]]],
                        {"fields": ["id"], "limit": 2})
    got = hits[0]["id"] if len(hits) == 1 else None
    _emp_cache[name] = got
    return got


def _esc(s):
    return (str("" if s is None else s).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))



def _today():
    return datetime.now(timezone.utc).date().isoformat()


def _pct(v):
    try:
        return f"{float(v) * 100:g}%"
    except (TypeError, ValueError):
        return "?"


def _money(n):
    try:
        n = float(n)
    except Exception:
        n = 0.0
    return ("-$" if n < 0 else "$") + f"{abs(n):,.2f}"


def _when(iso):
    try:
        dt = datetime.strptime(iso.replace("Z", ""), "%Y-%m-%dT%H:%M:%S")
        dt = dt.replace(tzinfo=timezone.utc)
        # Mountain Time, without pulling in a tz library
        mt = dt - timedelta(hours=6 if 3 <= dt.month <= 10 else 7)
        return mt.strftime("%b %-d, %Y, %-I:%M %p") + " MT"
    except Exception:
        return str(iso)


def _plain(s):
    """Strip anything that could be read as markup and flatten whitespace.

    The note is plain prose now, so there is nothing to escape into: an
    ampersand in an opportunity name should read as an ampersand, not as
    &amp;. Angle brackets are the only characters worth removing, because a
    reader that does interpret the body as HTML would swallow whatever
    followed one."""
    t = str("" if s is None else s).replace("<", "(").replace(">", ")")
    return " ".join(t.split())


def _day(iso):
    """A pay run is a date somebody reads, not a key they parse."""
    try:
        return datetime.strptime(str(iso)[:10], "%Y-%m-%d").strftime("%b %-d, %Y")
    except (TypeError, ValueError):
        return _plain(iso)


def _note_for(ev):
    """One short paragraph of plain English, for somebody reading the
    opportunity in Odoo who has never opened the dashboard.

    Written as sentences rather than marked-up lines. The chatter here renders
    the body as text, so tags arrived as tags - a note that reads
    "The (b)closer(/b) commission..." is worse than no note. Sentences read
    correctly whether the reader shows the line breaks or runs them together."""
    p = ev.get("payload") or {}
    leg = "setter" if p.get("leg") == "setter" else "closer"
    k = ev["kind"]
    reason = _plain(p.get("reason"))

    if k == "hold":
        lines = ["Commission held.",
                 f"The {leg} commission on this deal is being withheld and will not be paid "
                 "until someone releases it."]
        if reason:
            lines.append(f"The reason given is: {reason.lower()}.")
    elif k == "release":
        lines = ["Commission released.",
                 f"The {leg} commission on this deal is no longer withheld. It will be paid in "
                 "the next pay run that has not yet been frozen."]
        if ev.get("actor") == CRM_ACTOR:
            lines.append("The job has moved off Hold Production, so the hold the CRM placed "
                         "when it was parked has been lifted.")
    elif k == "hold.settle":
        run = p.get("run")
        when = ("before this ledger started" if run in (None, "", SETTLED_PRE)
                else f"in the {_day(run)} pay run")
        lines = ["Commission paid outside the ledger.",
                 f"The {leg} commission on this deal was being withheld here, but payroll had "
                 f"already paid it {when}.",
                 "It is recorded against that run so it does not look missing, it is not added "
                 "to that run's total, and it will not be paid again."]
    elif k == "hold.reason":
        lines = ["Hold reason corrected.",
                 "The commission on this deal is still held, on the same legs and from the same "
                 "date as before. Only the reason has changed.",
                 f"It now reads: {reason.lower()}." if reason else ""]
    elif k == "hold.reopen":
        lines = ["Put back on hold.",
                 f"The {leg} commission had been marked as paid outside the ledger, and that has "
                 "been undone. It is withheld again until someone releases it or records that "
                 "payroll paid it."]
    elif k == "changeorder.apply":
        lines = ["Change order applied.",
                 "The contract value on this deal changed after commission had already been paid "
                 "on the old figure.",
                 f"The setter and closer commission{_REC_NOTE}"
                 "manager override have been worked out again, and only the difference is being "
                 "paid or taken back. Pay runs that have already gone out are untouched."]
    elif k == "changeorder.decline":
        lines = ["Change order reviewed and not applied.",
                 "The contract value on this deal changed after commission had already been paid, "
                 "and the difference was looked at and deliberately left alone.",
                 "Nobody is paid or charged for it. It can be put back in the queue later."]
    elif k == "changeorder.settle":
        run = p.get("run")
        when = ("before this ledger started" if run in (None, "", SETTLED_PRE)
                else f"in the {_day(run)} pay run")
        lines = ["Change order already applied.",
                 "The contract value on this deal changed after commission had been paid, and "
                 f"the difference was already paid or recovered {when}, outside this ledger.",
                 "Commission is now worked out on the new value. Nothing is paid or taken back "
                 "again for it."]
    elif k == "changeorder.undo":
        lines = ["Change order reversed.",
                 "Commission on this deal goes back to what the original contract value paid."]
    elif k == "adjustment.move":
        lines = ["Adjustment moved to a later pay run.",
                 f"It will now be paid in the {_day(p.get('run'))} run.",
                 "Nothing else about it changed - the amount, the reason and the person it is "
                 "for are the same - and no run that has already been paid is affected."]
    elif k == "adjustment":
        amount = _money(p.get("amount"))
        where = f" in the {_day(p.get('run'))} pay run" if p.get("run") else ""
        lines = ["Commission adjustment.",
                 f"{_plain(p.get('type'))} of {amount} for {_plain(ev.get('target'))}{where}."]
        if p.get("note"):
            lines.append(f"Note: {_plain(p['note'])}")
    elif k == "adjustment.remove":
        lines = ["Adjustment removed.",
                 "An adjustment entered earlier was taken off before the pay run was frozen, so "
                 "nothing was paid on it."]
    elif k == "deal.adder":
        n = int(p.get("count") or 0)
        if n:
            word = "one Vivid Adder" if n == 1 else f"{n} Vivid Adders"
            lines = ["Vivid Adder deducted.",
                     f"The contract value on this job is unchanged - it is what the customer "
                     f"signed. What has changed is the figure commission is worked out from, "
                     f"which is now {word} lower.",
                     f"The setter and closer commission{_REC_NOTE}"
                     "manager override all follow from that one figure, so none of them has to "
                     "be worked out separately. The closer's quarterly Vivid Adder payment drops "
                     "by the same amount.",
                     "If this job had already been paid on, the difference is waiting in the "
                     "change orders queue rather than changing a pay run that has gone out."]
            if reason:
                lines.append(f"The reason given is: {reason.lower()}.")
        else:
            lines = ["Vivid Adder put back.",
                     "A Vivid Adder that had been deducted from this job has been restored. "
                     "Commission is worked out on the full contract value again, and the "
                     "quarterly Vivid Adder payment goes back up."]
    elif k == "plan.schedule":
        r = p.get("rates") or {}
        lines = ["Commission plan scheduled.",
                 f"From {_day(ev.get('target'))}: closer {_pct(r.get('closer'))}, setter "
                 f"{_pct(r.get('canvasser'))}, hourly setter {_pct(r.get('hourly'))}.",
                 "Deals closing on or after that date are paid at these rates. Anything already "
                 "closed keeps the rates it was sold under."]
        if p.get("note"):
            lines.append(_plain(p["note"]))
    elif k == "plan.cancel":
        lines = ["Scheduled plan change cancelled.",
                 f"The plan that was due to start on {_day(ev.get('target'))} will not take "
                 "effect. Nothing had been paid at those rates."]
    elif k == "run.freeze":
        lines = ["Pay run frozen.",
                 f"The {_day(ev.get('target'))} run was frozen for payroll. Rates, contract "
                 "values, holds and adjustments are recorded as they stood at that moment.",
                 "Anything entered from now on rolls into the next open run."]
    else:
        lines = ["Commission ledger.", _plain(k)]

    who = _plain(ev.get("actor"))
    when = _plain(_when(ev.get("at")))
    if who == CRM_ACTOR:
        lines.append(f"Recorded automatically on {when}, from this job's stage in the CRM.")
    elif who:
        lines.append(f"Recorded by {who} on {when}, in the commission dashboard.")
    else:
        lines.append(f"Recorded on {when}, in the commission dashboard.")
    return "\n".join(x for x in lines if x)


_journal_id, _journal_looked = None, False


def journal_id():
    """The record that adjustments and pay-run freezes post their notes to.

    ODOO_JOURNAL_ID names it outright. Failing that, look for the one record in
    the model that is not an event: every event this module writes sets x_kind,
    so the journal record is the one without it. Configuration a person has to
    remember, whose absence shows up as nothing happening, is worse than a
    lookup that says what it found."""
    global _journal_id, _journal_looked
    if JOURNAL_ID:
        return JOURNAL_ID
    if _journal_looked:
        return _journal_id
    _journal_looked = True
    try:
        rows = odoo.call_kw(EVENT_MODEL, "search_read", [[["x_kind", "in", [False, ""]]]],
                            {"fields": ["id", "x_name"], "order": "id asc", "limit": 3})
        if len(rows) == 1:
            _journal_id = rows[0]["id"]
            print(f"[commissions] journal record: {EVENT_MODEL} id {_journal_id}"
                  f" ({rows[0].get('x_name') or 'unnamed'})")
        elif not rows:
            print(f"[commissions] no journal record in {EVENT_MODEL}. Adjustment and pay-run"
                  " notes will not be posted - the events themselves still save. Create one"
                  " record with a Description and no Kind, or set ODOO_JOURNAL_ID.")
        else:
            print(f"[commissions] several records in {EVENT_MODEL} have no Kind, so the journal"
                  " record is ambiguous. Set ODOO_JOURNAL_ID to the one you want.")
    except Exception as e:
        print(f"[commissions] could not look up the journal record: {e}")
    return _journal_id


def _post_note(ev, lead_id):
    """Best effort. A failed note never fails the write - the record is what
    the ledger reads back; the note is only for people reading Odoo."""
    body = _note_for(ev)
    kw = {"body": body, "message_type": "comment", "subtype_xmlid": "mail.mt_note"}
    if lead_id:
        return odoo.call_kw("crm.lead", "message_post", [[lead_id]], kw)
    if NOTE_ON_EMPLOYEE and ev["kind"] == "adjustment" and ev.get("target"):
        emp = _find_employee(ev["target"])
        if emp:
            return odoo.call_kw("hr.employee", "message_post", [[emp]], kw)
    jid = journal_id()
    if jid:
        return odoo.call_kw(EVENT_MODEL, "message_post", [[jid]], kw)
    print(f"[commissions] no journal record, so no note was posted for {ev.get('kind')}"
          f" {ev.get('target')}. The event itself saved.")
    return None


DEAL_KINDS = ("hold", "release", "hold.settle", "hold.reopen", "hold.reason",
              "changeorder.apply", "changeorder.decline", "changeorder.undo",
              "changeorder.settle", "deal.adder")


def _event_label(kind, target, payload, is_deal):
    """A one-line description for the Odoo record - this is what somebody
    scrolling the Commission Event list actually reads."""
    p = payload or {}
    if is_deal:
        who = str(target or "").split("|")[0]
    elif kind == "run.freeze":
        who = str(target or "")
    else:
        who = str(target or "")
    bits = [kind]
    if p.get("leg"):
        bits.append(str(p["leg"]))
    if who:
        bits.append("- " + who)
    if p.get("amount") is not None:
        try:
            bits.append("{:+,.2f}".format(float(p["amount"])))
        except (TypeError, ValueError):
            pass
    return " ".join(bits)[:250]


def append_event(kind, target, payload, actor, actor_email):
    ensure_schema()
    at = _odoo_now()
    p = dict(payload or {})
    p["_actorEmail"] = actor_email or ""

    lead_id = None
    is_deal = kind in DEAL_KINDS
    if is_deal:
        p["_target"] = target
        parts = str(target or "").split("|")
        lead_id = _find_lead(parts[0], parts[1] if len(parts) > 1 else None)

    vals = {
        "x_kind": kind,
        "x_lead": lead_id or False,
        "x_person": False if (is_deal or kind == "run.freeze") else (target or False),
        "x_payload": json.dumps(p),
        "x_actor": actor,
        "x_at": at,
        "x_run": (payload or {}).get("run") or (target if kind == "run.freeze" else False),
    }
    if _has_name:
        vals["x_name"] = _event_label(kind, target, payload, is_deal)
    new_id = odoo.call_kw(EVENT_MODEL, "create", [vals], {})

    global _events_cache
    _events_cache = None

    stored = {"id": int(new_id), "kind": kind, "target": target, "payload": payload or {},
              "actor": actor, "actorEmail": actor_email, "at": _from_odoo(at)}
    try:
        _post_note(stored, lead_id)
    except Exception as e:
        print(f"[commissions] event {new_id} saved, but the Odoo log note failed: {e}")
    if is_deal and not lead_id:
        print(f"[commissions] event {new_id} saved, but no single Odoo opportunity matched "
              f"\"{str(target).split('|')[0]}\" - no note was posted.")
    return stored


def _shape(r):
    try:
        payload = json.loads(r.get("x_payload") or "{}")
    except Exception:
        payload = {}
    if r.get("x_kind") == "run.freeze":
        target = r.get("x_run")
    else:
        target = r.get("x_person") or payload.get("_target") or (
            r["x_lead"][1] if r.get("x_lead") else None)
    return {"id": int(r["id"]), "kind": r.get("x_kind"), "target": target,
            "payload": payload, "actor": r.get("x_actor"),
            "actorEmail": payload.get("_actorEmail", ""), "at": _from_odoo(r.get("x_at"))}


def all_events():
    """Read every event. Cached for a minute so a busy admin page is not
    hammering Odoo; during an outage the last good read is served for ten
    minutes and flagged, rather than showing an empty ledger."""
    global _events_cache, _events_at, _events_stale
    now = time.time()
    if _events_cache is not None and now - _events_at < CACHE_TTL:
        return _events_cache
    try:
        ensure_schema()
        rows = odoo.call_kw(EVENT_MODEL, "search_read", [[]],
                            {"fields": ["id", "x_kind", "x_lead", "x_person",
                                        "x_payload", "x_actor", "x_at", "x_run"],
                             "order": "id asc", "limit": 5000})
        _events_cache = [_shape(r) for r in rows]
        _events_at = now
        _events_stale = False
        return _events_cache
    except Exception as e:
        if _events_cache is not None and now - _events_at < STALE_TTL:
            _events_stale = True
            print(f"[commissions] Odoo unreachable, serving cached events: {e}")
            return _events_cache
        raise


# ═════════════════════════════════════════════════════════════════
#  Who sees what
# ═════════════════════════════════════════════════════════════════

def build_scope(person, role):
    if role in ("admin", "viewer"):
        return {"all": True, "regions": [], "names": [], "role": role}

    regions, names, seats = set(), {person}, []
    all_regions, held = [], {}
    for key in ("regional", "director", "vp"):
        for r in DATA.get(key) or []:
            if r.get("region") not in all_regions:
                all_regions.append(r.get("region"))
            if r.get("mgr"):
                held[r["region"]] = True

    def claim(key, tier):
        for r in DATA.get(key) or []:
            if r.get("mgr") == person:
                if tier not in seats:
                    seats.append(tier)
                regions.add(r["region"])

    claim("regional", "manager")
    claim("director", "director")
    claim("vp", "vp")

    # a region nobody holds a seat in rolls up to any Director or VP
    if "director" in seats or "vp" in seats:
        for r in all_regions:
            if not held.get(r):
                regions.add(r)
    if "vp" in seats:
        regions.update(all_regions)

    for e in employees_now():
        if e.get("manager") == person:
            names.add(e["name"])

    every = bool(all_regions) and all(r in regions for r in all_regions)
    return {"all": every, "regions": sorted(regions), "names": sorted(names),
            "role": "manager" if seats else "rep", "seats": seats}


def recruit_lines_for(names):
    """The recruiting bonus is the one number on a rep's statement computed
    from OTHER people's deals. Rather than ship those deals to the browser,
    work it out here and send only the finished lines. Deal values never leave
    the server."""
    want = set(names)
    by_month = {}
    for d in deals_now():
        if d.get("status") != "Won" or not d.get("close") or d["close"] < CUTOFF:
            continue
        by_month.setdefault(d["close"][:7], []).append(d)

    out = []
    sp = DATA.get("mavryckPlan") or {}
    for month, pool in by_month.items():
        selfg, closed, set_ = {}, {}, {}

        def bump(m, k, v):
            if k:
                m[k] = m.get(k, 0.0) + v

        for d in pool:
            base = (d["canvComm"] / RATES["canvasser"] if d.get("canvComm")
                    else d["closerComm"] / RATES["closer"] if d.get("closerComm")
                    else d.get("value") or 0)
            if d.get("selfGen"):
                bump(selfg, d.get("closer"), base)
            else:
                bump(closed, d.get("closer"), base)
                bump(set_, d.get("canvasser"), base)

        for e in employees_now():
            s = selfg.get(e["name"], 0.0)
            c = closed.get(e["name"], 0.0)
            t = set_.get(e["name"], 0.0)
            if not (s or c or t):
                continue
            a1 = s * RECRUIT["l1"]["self"] + c * RECRUIT["l1"]["closer"] + t * RECRUIT["l1"]["setter"]
            a2 = s * RECRUIT["l2"]["self"] + c * RECRUIT["l2"]["closer"] + t * RECRUIT["l2"]["setter"]
            if e.get("ref1") and a1 and e["ref1"] in want:
                out.append({"month": month, "to": e["ref1"], "from": e["name"], "lvl": "l1", "amt": a1})
            if e.get("ref2") and a2 and e["ref2"] in want:
                out.append({"month": month, "to": e["ref2"], "from": e["name"], "lvl": "l2", "amt": a2})

        if sp.get("owner") in want:
            for n in sp.get("members") or []:
                v = selfg.get(n, 0.0) + closed.get(n, 0.0) + set_.get(n, 0.0)
                if v:
                    out.append({"month": month, "to": sp["owner"], "from": n,
                                "lvl": "special", "amt": v * sp["rate"]})
    return out


def _leg_state(events, key):
    """Replay the hold events for one deal and return {leg: state}. The last
    event for a leg wins, which is the same rule the dashboard replays by."""
    out = {}
    for e in events:
        if e.get("target") != key:
            continue
        k = e.get("kind")
        leg = (e.get("payload") or {}).get("leg")
        if leg not in ("setter", "closer"):
            continue
        if k == "hold":
            out[leg] = "held"
        elif k == "release":
            out[leg] = "released"
        elif k == "hold.settle":
            out[leg] = "settled"
        elif k == "hold.reopen":
            out[leg] = "held"
    return out


def _deposit_pending(lead_ids):
    """Lead ids that still have an open activity to collect the deposit."""
    ids = [i for i in lead_ids if i]
    if not ids:
        return set()
    try:
        rows = odoo.call_kw("mail.activity", "search_read",
                            [[["res_model", "=", "crm.lead"], ["res_id", "in", ids]]],
                            {"fields": ["res_id", "summary", "activity_type_id"], "limit": 2000})
    except Exception as e:
        print(f"[commissions] could not read lead activities: {e}")
        return set()
    want = DEPOSIT_ACTIVITY.lower()
    out = set()
    for r in rows:
        text = ((r.get("summary") or "") + " " + (_rel(r.get("activity_type_id")) or "")).lower()
        if want in text:
            out.add(r.get("res_id"))
    return out


def _leg_last(events, key):
    """For each leg, the last hold-type event that set its state: {leg: (state, actor)}.
    What decides whether the CRM may act on a leg is who acted on it last."""
    out = {}
    for e in events:
        if e.get("target") != key:
            continue
        k, leg = e.get("kind"), (e.get("payload") or {}).get("leg")
        if leg not in ("setter", "closer"):
            continue
        st = {"hold": "held", "hold.reopen": "held", "release": "released",
              "hold.settle": "settled"}.get(k)
        if st:
            out[leg] = (st, e.get("actor"))
    return out


def _crm_reason_now(events, key):
    """The reason currently on a deal's hold and who set it last, replaying the
    same way the page does: a hold or reopen carries one, a hold.reason
    corrects it in place."""
    reason, actor = None, None
    for e in events:
        if e.get("target") != key:
            continue
        k, p = e.get("kind"), e.get("payload") or {}
        if k in ("hold", "hold.reopen", "hold.reason") and p.get("reason"):
            reason, actor = p["reason"], e.get("actor")
    return reason, actor


def sync_crm_holds(deals, events):
    """Park the commission on a job the CRM has put on Hold Production.

    Written as a real hold event rather than kept as a derived flag. If it were
    only derived, a leg held before its run froze would be missing from that run
    with nothing to say why, and when the hold lifted its own run would be in
    the past - so the money would never be paid at all and nothing would show it
    had gone. As an event it behaves like any hand-placed hold: it is dated, it
    has a name against it, releasing it pays into the next open run, and the
    Commission Event list answers "why was this short" without this dashboard.

    Only legs whose run has not yet been paid are held. Holding a leg that has
    already gone out recovers nothing - the run keeps the figures it went out
    with - and the honest instrument there is a chargeback, so a hold would be
    noise on the list and an invitation to think the money was coming back.

    Idempotent: a leg already held, released or settled is left exactly as it
    is, so a page reload never writes a second event, and a deliberate release
    is never undone by the stage still sitting on Hold Production."""
    if not LIVE_DEALS or _FAILED:
        return 0
    paid_through = _last_payday()
    parked = [d for d in deals if (d.get("stage") or "") == HOLD_STAGE and not d.get("cancelled")]
    waiting = _deposit_pending([d.get("odooId") for d in parked])
    written = 0
    for d in parked:
        close, opp = d.get("close"), d.get("opp")
        if not (close and opp) or close < CUTOFF:
            continue
        if _run_of(close) <= paid_through:
            continue                      # already paid; a hold cannot reach it
        key = _key(opp, close)
        reason = FINANCING_REASON if d.get("odooId") in waiting else CRM_HOLD_REASON
        state = _leg_state(events, key)
        last = _leg_last(events, key)
        # Both legs, always: the job is parked, so neither the setter nor the
        # closer is paid on it until it moves. A leg somebody has released or
        # settled by hand is left alone; one the CRM itself released, because
        # the job moved on and has now come back, is held again.
        for leg, who in (("setter", d.get("canvasser")), ("closer", d.get("closer"))):
            if not who:
                continue
            st, by = last.get(leg, (None, None))
            if st and not (st == "released" and by == CRM_ACTOR):
                continue
            try:
                append_event("hold", key, {"leg": leg, "reason": reason}, CRM_ACTOR, "")
                written += 1
            except Exception as e:
                print(f"[commissions] could not hold {key} {leg}: {e}")
                return written
        # The reason follows the CRM while the CRM is the one who set it: the
        # deposit gets collected, or the activity appears later, and the hold
        # list should say what is true now. A reason a person chose stands.
        if any(st == "held" for st in state.values()):
            have, who_set = _crm_reason_now(events, key)
            if have and have != reason and who_set == CRM_ACTOR:
                try:
                    append_event("hold.reason", key, {"reason": reason}, CRM_ACTOR, "")
                    written += 1
                except Exception as e:
                    print(f"[commissions] could not correct the reason on {key}: {e}")
                    return written
    # And the other direction. The hold went on because of the stage, so it
    # comes off when the stage moves on - for a hold the CRM placed and nobody
    # has touched since. A hold a person placed, or a CRM hold whose reason a
    # person corrected, is theirs to release. The release lands in the next
    # open run, never in one that has gone out, so the worst a stage slip can
    # do is a week's delay.
    released = 0
    for d in deals:
        if (d.get("stage") or "") == HOLD_STAGE or d.get("cancelled"):
            continue
        close, opp = d.get("close"), d.get("opp")
        if not (close and opp) or close < CUTOFF:
            continue
        key = _key(opp, close)
        last = _leg_last(events, key)
        held = [leg for leg, (st, by) in last.items() if st == "held" and by == CRM_ACTOR]
        if not held:
            continue
        _, reason_by = _crm_reason_now(events, key)
        if reason_by and reason_by != CRM_ACTOR:
            continue                      # a person took this hold over
        for leg in held:
            try:
                append_event("release", key, {"leg": leg}, CRM_ACTOR, "")
                released += 1
            except Exception as e:
                print(f"[commissions] could not release {key} {leg}: {e}")
                break
    if written or released:
        global _events_cache
        _events_cache = None               # the page must see what was just written
        if written:
            print(f"[commissions] {HOLD_STAGE}: {written} leg(s) held automatically")
        if released:
            print(f"[commissions] {HOLD_STAGE}: {released} leg(s) released, the job moved on")
    return written + released


def crm_hold_ready(deals, events):
    """Legs the CRM put on hold whose job has since moved on but which the
    CRM will not release itself - because a person corrected the reason and
    so took the hold over. Surfaced for that person to decide."""
    by_key = {}
    for d in deals:
        if d.get("close") and d.get("opp"):
            by_key[_key(d["opp"], d["close"])] = d
    out = []
    for key, d in by_key.items():
        if (d.get("stage") or "") == HOLD_STAGE or d.get("cancelled"):
            continue
        state = _leg_state(events, key)
        legs = [leg for leg, st in state.items() if st == "held"]
        if not legs:
            continue
        held_by_crm = any(e.get("target") == key and e.get("kind") == "hold"
                          and e.get("actor") == CRM_ACTOR for e in events)
        if held_by_crm:
            out.append({"opp": d["opp"], "close": d["close"], "stage": d.get("stage") or "",
                        "legs": sorted(legs)})
    return out


def scope_data(person, scope):
    if scope["all"] and scope["role"] != "manager":
        payload = dict(DATA)
        payload["deals"] = deals_now()          # admins and viewers see the live feed too
        payload["employees"] = employees_now()  # and the live roster, not the workbook's
        payload["roster"] = {"source": _emp_source, "count": len(payload["employees"])}
        payload["session"] = None
        return payload

    regions, names = set(scope["regions"]), set(scope["names"])

    def visible(d):
        if d.get("team") and d["team"] in regions:
            return True
        return d.get("canvasser") in names or d.get("closer") in names

    deals = [d for d in deals_now() if visible(d)]

    keep = set(names)
    for d in deals:
        keep.add(d.get("canvasser"))
        keep.add(d.get("closer"))
    roster = employees_now()
    for e in roster:
        if e.get("ref1") in names or e.get("ref2") in names:
            keep.add(e["name"])                       # their recruits
        if e["name"] in names and e.get("manager"):
            keep.add(e["manager"])

    employees = []
    for e in roster:
        if e["name"] not in keep:
            continue
        if e["name"] in names or scope["role"] == "manager":
            employees.append(e)
        else:
            # a rep sees a recruit's name and team, never their pay plan detail
            employees.append({"name": e["name"], "active": e.get("active"),
                              "team": e.get("team"), "start": e.get("start")})

    keys = {f"{d['opp']}|{d['close']}" for d in deals}
    return {
        "rates": DATA.get("rates"), "regional": DATA.get("regional"),
        "director": DATA.get("director"), "vp": DATA.get("vp"),
        "frozenAt": DATA.get("frozenAt"), "mavryckPlan": DATA.get("mavryckPlan"),
        "deals": deals,
        "holds": [h for h in (DATA.get("holds") or [])
                  if f"{h.get('opp')}|{h.get('close')}" in keys],
        "employees": employees,
        "roster": {"source": _emp_source, "count": len(roster)},
        "recruiters": DATA.get("recruiters") if scope["role"] == "manager" else [],
        "adjustments": [a for a in (DATA.get("adjustments") or []) if a.get("who") in names],
        "recruitLines": recruit_lines_for(scope["names"]) if SHOW_RECRUIT else [],
    }


def events_for(events, deals, scope):
    """An event is visible to whoever can already see the thing it touches."""
    if scope["all"] and scope["role"] != "manager":
        return events
    keys = {f"{d['opp']}|{d['close']}" for d in deals}
    names = set(scope["names"])
    out = []
    for e in events:
        k = e["kind"]
        if k == "run.freeze":
            out.append(e)                       # everyone sees a frozen run
        elif k == "adjustment":
            if e.get("target") in names:
                out.append(e)
        elif k == "adjustment.remove":
            out.append(e)                       # an id and nothing else
        elif e.get("target") in keys:
            out.append(e)
    return out


def identify(session):
    """Map the signed-in Google account to someone on the roster."""
    email = str((session or {}).get("e") or "").lower().strip()
    if not email:
        return None
    listed = PEOPLE.get(email)
    if listed and listed.get("name"):
        return {"email": email, "name": listed["name"], "role": listed.get("role")}
    if not REPS_ENABLED:
        return None          # locked to the allowlist above
    # not listed: match the local part against the roster, so a new rep works
    # without an edit here. Own statement only.
    guess = email.split("@")[0].replace(".", " ").replace("_", " ").replace("-", " ").lower()
    for e in employees_now():
        if e["name"].lower() == guess:
            return {"email": email, "name": e["name"], "role": None}
    return None


# ═════════════════════════════════════════════════════════════════
#  Write validation - the browser sends an intent, this decides
#  whether it is a thing that can happen at all
# ═════════════════════════════════════════════════════════════════

def _deal_by_key(key):
    parts = str(key or "").split("|")
    if len(parts) < 2:
        return None
    for d in deals_now():
        if d.get("opp") == parts[0] and d.get("close") == parts[1]:
            return d
    return None


def _validate(kind, target, p):
    p = p or {}
    if kind == "hold.reason":
        # the reason belongs to the hold, not to one leg of it
        if not _deal_by_key(target):
            return "That deal is not in the ledger."
        if p.get("reason") not in HOLD_REASONS:
            return "Unknown hold reason."
        return None
    if kind in ("hold", "release", "hold.settle", "hold.reopen"):
        if not _deal_by_key(target):
            return "That deal is not in the ledger."
        if p.get("leg") not in ("setter", "closer"):
            return "A hold is on the setter or the closer leg."
        if kind in ("hold", "hold.reopen") and p.get("reason") and p["reason"] not in HOLD_REASONS:
            return "Unknown hold reason."
        if kind == "hold.settle":
            # Run dates are not in the dataset - the ledger derives them from the
            # deals - so the shape is checked here: a payday is a Friday, and one
            # that has not arrived yet cannot have paid anything.
            run = p.get("run")
            if run != SETTLED_PRE:
                if not _is_date(run):
                    return "Name the payroll cycle it was paid in."
                try:
                    if datetime.strptime(run, "%Y-%m-%d").weekday() != 4:
                        return "Pay runs fall on a Friday."
                except ValueError:
                    return "Name the payroll cycle it was paid in."
                if run > _today():
                    return "A run that has not happened yet cannot have paid it."
                if run < CUTOFF:
                    return "That is before the ledger starts."
        return None
    if kind in ("changeorder.apply", "changeorder.decline", "changeorder.undo"):
        if not _deal_by_key(target):
            return "That deal is not in the ledger."
        return None
    if kind == "changeorder.settle":
        # the difference was paid or recovered in an earlier cycle, or before
        # the ledger: the same shape check a settled hold gets
        if not _deal_by_key(target):
            return "That deal is not in the ledger."
        run = p.get("run")
        if run != SETTLED_PRE:
            if not _is_date(run):
                return "Name the payroll cycle it was applied in."
            try:
                if datetime.strptime(run, "%Y-%m-%d").weekday() != 4:
                    return "Pay runs fall on a Friday."
            except ValueError:
                return "Name the payroll cycle it was applied in."
            if run > _today():
                return "A run that has not happened yet cannot have applied it."
            if run < CUTOFF:
                return "That is before the ledger starts."
        return None
    if kind == "deal.adder":
        # count 0 puts a deducted adder back, so zero is a valid instruction
        deal = _deal_by_key(target)
        if not deal:
            return "That deal is not in the ledger."
        try:
            n = int(p.get("count"))
        except (TypeError, ValueError):
            return "How many adders are coming off?"
        if n < 0 or n > ADDER_MAX:
            return "That is not a number of adders."
        if n and n > int(deal.get("adder") or 0):
            return "This deal does not carry that many adders."
        if n and p.get("reason") and p["reason"] not in ADDER_REASONS:
            return "Unknown reason."
        return None
    if kind == "adjustment":
        if not target or not any(e["name"] == target for e in employees_now()):
            return "That person is not on the roster."
        if p.get("type") not in ADJ_KINDS:
            return "Unknown adjustment type."
        try:
            amt = float(p.get("amount"))
        except Exception:
            return "An adjustment needs an amount."
        if not amt:
            return "An adjustment needs an amount."
        if abs(amt) > 100000:
            return "That amount looks wrong. Enter it under $100,000."
        if not _is_date(p.get("run")):
            return "An adjustment needs a pay run."
        return None
    if kind == "adjustment.remove":
        return None if str(target or "").isdigit() else "Which adjustment?"
    if kind == "adjustment.move":
        # An adjustment entered here is addressed by its event id. One that came
        # in with the dataset has no event, so it is addressed by what it is:
        # "k:" then who, the run it arrived in, the amount and the reason.
        t = str(target or "")
        if not (t.isdigit() or (t.startswith("k:") and 2 < len(t) <= 200)):
            return "Which adjustment?"
        # A run that has already gone out cannot be given new money, so the only
        # direction an adjustment moves is forward, onto a payday still ahead.
        run = p.get("run")
        if not _is_date(run):
            return "Which run should it move to?"
        try:
            if datetime.strptime(run, "%Y-%m-%d").weekday() != 4:
                return "Pay runs fall on a Friday."
        except ValueError:
            return "Which run should it move to?"
        if run <= _today():
            return "An adjustment can only move to a run that has not been paid."
        return None
    if kind == "run.freeze":
        return None if _is_date(target) else "Which run?"
    if kind in ("plan.schedule", "plan.cancel"):
        if not _is_date(target):
            return "A plan change needs the date it starts."
        # a plan may only ever start in the future: deals have already closed
        # under the current one and their rates cannot be moved underneath them
        if target <= _today():
            return "A plan has to start in the future."
        if kind == "plan.cancel":
            return None
        rates = p.get("rates")
        if not isinstance(rates, dict):
            return "A plan change needs its rates."
        for k in ("closer", "canvasser", "hourly"):
            try:
                v = float(rates[k])
            except (KeyError, TypeError, ValueError):
                return f"The {k} rate is missing or not a number."
            if not 0 <= v <= 1:
                return "Rates are a fraction of contract value, between 0 and 1."
        return None
    return "Unknown action."


def _is_date(s):
    s = str(s or "")
    return len(s) == 10 and s[4] == "-" and s[7] == "-" and s.replace("-", "").isdigit()


def _sanitise(kind, p):
    p = p or {}
    cut = lambda v, n=200: None if v is None else str(v)[:n]
    if kind == "hold":
        return {"leg": cut(p.get("leg"), 10), "reason": cut(p.get("reason"), 120)}
    if kind == "release":
        return {"leg": cut(p.get("leg"), 10)}
    if kind == "hold.settle":
        run = cut(p.get("run"), 10)
        return {"leg": cut(p.get("leg"), 10), "run": run or SETTLED_PRE,
                "reason": cut(p.get("reason"), 120)}
    if kind == "hold.reopen":
        return {"leg": cut(p.get("leg"), 10), "reason": cut(p.get("reason"), 120)}
    if kind == "hold.reason":
        return {"reason": cut(p.get("reason"), 120)}
    if kind == "changeorder.settle":
        return {"run": cut(p.get("run"), 10) or SETTLED_PRE}
    if kind == "adjustment.move":
        return {"run": cut(p.get("run"), 10)}
    if kind == "deal.adder":
        return {"count": int(p.get("count") or 0), "reason": cut(p.get("reason"), 120)}
    if kind == "adjustment":
        return {"type": cut(p.get("type"), 40), "amount": float(p.get("amount")),
                "run": cut(p.get("run"), 10), "note": cut(p.get("note"), 300)}
    if kind == "plan.schedule":
        def frac(v):
            try:
                return round(min(max(float(v), 0.0), 1.0), 6)
            except (TypeError, ValueError):
                return 0.0
        r = p.get("rates") or {}
        rc = p.get("recruit") or {}
        su = p.get("summer") or {}
        lvl = lambda d: {k: frac((d or {}).get(k)) for k in ("self", "closer", "setter")}
        return {
            "rates": {k: frac(r.get(k)) for k in ("closer", "canvasser", "hourly", "override")},
            "recruit": {"l1": lvl(rc.get("l1")), "l2": lvl(rc.get("l2"))},
            "summer": {"on": bool(su.get("on")), "start": cut(su.get("start"), 10),
                       "end": cut(su.get("end"), 10), "tier2": frac(su.get("tier2")),
                       "tier3": frac(su.get("tier3"))},
            "note": cut(p.get("note"), 300),
        }
    if kind == "run.freeze":
        # What each deal in the run was paid on, captured at the moment it froze.
        # This is what makes the run a record rather than a live recalculation,
        # so it is kept - bounded, and coerced to numbers.
        b = p.get("basis")
        if not isinstance(b, dict):
            return {}
        out = {}
        for k, v in list(b.items())[:600]:
            try:
                out[str(k)[:200]] = round(float(v), 2)
            except (TypeError, ValueError):
                continue
        # and each closer's Vivid Adder balance for the quarter this run pays,
        # so an adder deducted later recovers itself in a run still ahead
        # instead of restating one that has already gone out
        adders = {}
        a = p.get("adders")
        if isinstance(a, dict):
            for k, v in list(a.items())[:400]:
                try:
                    adders[str(k)[:200]] = int(v)
                except (TypeError, ValueError):
                    continue
        # and which cancelled jobs the summer weekly bonus in this run left out of
        # each setter's deal count, so a paid month keeps the count it paid on
        summer_out = []
        so = p.get("summerOut")
        if isinstance(so, list):
            summer_out = [str(k)[:200] for k in so[:600] if isinstance(k, str)]
        return {"basis": out, "adders": adders, "summerOut": summer_out}
    return {}


# ═════════════════════════════════════════════════════════════════
#  HTTP - called from server.py
# ═════════════════════════════════════════════════════════════════

_DENY_PAGE = """<!doctype html><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vivid Windows - Commissions</title><style>
body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#F7F9FA;
font:15px/1.6 "Plus Jakarta Sans",-apple-system,Segoe UI,sans-serif;color:#2B363B}}
.b{{max-width:440px;padding:34px;background:#fff;border:1px solid #E4E8EB;border-radius:10px;
text-align:center}} h1{{margin:0 0 10px;font-size:19px;color:#172024}} p{{margin:0;color:#777D80}}
code{{background:#EFF2F4;padding:2px 6px;border-radius:4px;color:#2B363B}}
</style><div class="b"><h1>{title}</h1><p>{body}</p></div>"""


def _html(handler, markup, status=200):
    payload = markup.encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "text/html; charset=utf-8")
    handler.send_header("Content-Length", str(len(payload)))
    handler.end_headers()
    handler.wfile.write(payload)


def _unavailable(handler, why, as_json=False):
    if as_json:
        handler._json({"error": f"The commission ledger is not running: {why}"}, status=503)
    else:
        _html(handler, _DENY_PAGE.format(
            title="The commission ledger is not running",
            body="It could not start, so it has taken itself out of service rather than risk "
                 "showing anyone the wrong pay. Everything else on this site is unaffected."
                 f"<br><br>Send this to Abipsha: <code>{_esc(why)}</code>"), status=503)


def handles(path):
    return path == "/commissions" or path.startswith("/commissions/") or path == "/commissions.html"


def handle_get(handler, path, session):
    """Return True if this module answered the request."""
    if not handles(path):
        return False

    if path == "/commissions.html":
        handler._redirect("/commissions")
        return True

    if _FAILED:
        _unavailable(handler, _FAILED, as_json=path != "/commissions")
        return True

    who = identify(session)
    if not who:
        email = _esc((session or {}).get("e") or "unknown")
        if path == "/commissions":
            _html(handler, _DENY_PAGE.format(
                title="No commission record for this account",
                body=(f"You are signed in as <code>{email}</code>. The commission ledger "
                      "is currently open to a limited group.<br><br>Ask Abipsha or Biss "
                      "if you need access.")
                     if not REPS_ENABLED else
                     (f"You are signed in as <code>{email}</code>, but that account is not "
                      "matched to anyone on the sales roster.<br><br>Ask Abipsha or Biss to add you.")),
                status=403)
        else:
            handler._json({"error": "No commission record for this account."}, status=403)
        return True

    if path == "/commissions":
        if not os.path.exists(PAGE_FILE):
            handler._json({"error": "commissions.html not found"}, status=500)
            return True
        with open(PAGE_FILE, "rb") as f:
            content = f.read()
        handler.send_response(200)
        handler.send_header("Content-Type", "text/html; charset=utf-8")
        handler.send_header("Content-Length", str(len(content)))
        handler.end_headers()
        handler.wfile.write(content)
        return True

    if path == "/commissions/data":
        scope = build_scope(who["name"], who["role"])
        payload = scope_data(who["name"], scope)
        payload["session"] = {
            "name": who["name"], "email": who["email"],
            "role": who["role"] or scope["role"],
            "all": bool(scope["all"]) or who["role"] in ("admin", "viewer"),
            "regions": scope["regions"],
            "canEdit": who["role"] == "admin",
        }
        try:
            events = all_events()
            # a job parked in the CRM has its commission held before the run
            # freezes, not after somebody notices. Admins only: this writes, and
            # a read-only viewer opening the page should never write anything.
            if who["role"] == "admin" and not _events_stale and not _deals_stale:
                try:
                    if sync_crm_holds(payload["deals"], events):
                        events = all_events()
                except Exception as e:
                    print(f"[commissions] CRM hold sync skipped: {e}")
            payload["crmReady"] = crm_hold_ready(payload["deals"], events)
            payload["events"] = events_for(events, payload["deals"], scope)
            if _events_stale:
                payload["eventsStale"] = True
            if _deals_stale:
                payload["dealsStale"] = True
        except Exception as e:
            handler._json({"error": "Odoo is not responding right now, so the ledger history "
                                    f"could not be read. Nothing is lost - try again in a minute. ({e})"},
                          status=503)
            return True
        handler._json(payload)
        return True

    if path == "/commissions/events/pending":
        if who["role"] != "admin":
            handler._json({"error": "Admins only."}, status=403)
        else:
            handler._json({"events": []})   # Odoo is the store; there is no outbox
        return True

    handler._json({"error": "Not found"}, status=404)
    return True


def handle_post(handler, path, body, session):
    """Return True if this module answered the request.

    The page hides edit controls from anyone who is not an admin, but that is
    cosmetic - anyone can POST directly. Every check that matters is here.
    """
    if path.rstrip("/") != "/commissions/events":
        return False

    if _FAILED:
        _unavailable(handler, _FAILED, as_json=True)
        return True

    who = identify(session)
    if not who:
        handler._json({"error": "No commission record for this account."}, status=403)
        return True
    if who["role"] != "admin":
        handler._json({"error": "Only a full admin can change what is paid."}, status=403)
        return True

    body = body or {}
    kind = str(body.get("kind") or "")
    if kind not in KINDS:
        handler._json({"error": f"Unknown action: {kind}"}, status=400)
        return True

    target = body.get("target")
    target = None if target is None else str(target)[:200]
    bad = _validate(kind, target, body.get("payload"))
    if bad:
        handler._json({"error": bad}, status=400)
        return True

    try:
        row = append_event(kind, target, _sanitise(kind, body.get("payload")),
                           who["name"], who["email"])
        handler._json({"event": row}, status=201)
    except Exception as e:
        traceback.print_exc()
        handler._json({"error": "Odoo is not responding, so that was not saved. Nothing was "
                                f"changed - try again in a minute. ({e})"}, status=503)
    return True
