/* the page is embedded, so make sure a viewport meta exists before anything lays out */
(function () {
  if (document.querySelector('meta[name="viewport"]')) return;
  const m = document.createElement('meta');
  m.name = 'viewport';
  m.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
  document.head.appendChild(m);
})();

const LOGO = '<svg viewBox="0 0 1128 396" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vivid Windows"><g transform="translate(0,396) scale(0.1,-0.1)" fill="currentColor"><path d="M1152 3488 c-20 -20 -14 -57 17 -101 16 -23 32 -58 36 -77 7 -35 16 -57 71 -175 16 -33 38 -87 50 -120 35 -97 75 -189 91 -206 7 -9 16 -34 20 -55 3 -22 27 -84 53 -139 26 -55 55 -125 63 -155 9 -30 28 -70 42 -89 14 -19 25 -41 25 -48 0 -21 57 -170 96 -250 42 -86 65 -95 85 -35 6 20 20 48 30 61 11 13 24 42 29 65 6 22 21 64 34 91 60 126 86 186 86 198 0 6 14 39 30 72 16 33 30 66 30 74 0 8 11 33 24 55 13 23 29 60 35 84 7 23 23 58 36 78 13 19 27 49 30 67 8 37 44 126 86 212 42 87 89 201 89 217 0 7 14 33 30 57 33 49 38 91 14 115 -14 14 -84 16 -618 16 -455 0 -605 -3 -614 -12z"/><path d="M3125 3482 c-41 -26 -51 -40 -65 -92 -6 -25 -23 -64 -36 -87 -13 -23 -24 -48 -24 -56 0 -8 -13 -38 -29 -68 -15 -30 -31 -70 -35 -90 -4 -21 -15 -48 -25 -60 -19 -25 -65 -129 -83 -189 -5 -19 -23 -59 -39 -89 -16 -29 -29 -60 -29 -68 0 -8 -9 -32 -21 -55 -11 -22 -26 -59 -33 -82 -7 -22 -25 -59 -39 -80 -15 -21 -27 -45 -27 -54 0 -14 -49 -131 -96 -227 -13 -28 -24 -59 -24 -69 0 -10 -11 -39 -24 -65 -52 -98 -96 -198 -96 -217 0 -10 -10 -35 -21 -54 -28 -45 -77 -161 -94 -222 -7 -27 -24 -61 -38 -77 -13 -16 -28 -46 -31 -66 -4 -20 -18 -57 -32 -82 -13 -25 -24 -54 -24 -63 0 -10 -11 -34 -25 -54 -30 -44 -31 -62 -6 -76 29 -15 1072 -14 1106 2 14 6 25 14 25 17 0 3 0 523 1 1155 0 975 -2 1152 -14 1163 -24 24 -88 27 -122 5z"/><path d="M3974 3486 c-19 -14 -19 -39 -22 -1162 -2 -1018 -1 -1150 13 -1171 l15 -23 573 0 c432 0 576 3 585 12 17 17 15 42 -8 70 -10 14 -22 44 -26 67 -4 23 -17 58 -30 77 -26 37 -77 161 -88 210 -4 17 -18 47 -32 65 -13 19 -31 56 -39 83 -16 53 -36 98 -91 211 -19 39 -34 78 -34 89 0 10 -9 35 -19 55 -30 56 -88 193 -95 225 -4 17 -15 41 -25 55 -10 14 -26 50 -35 78 -10 29 -21 55 -26 58 -5 3 -16 31 -25 62 -9 32 -25 69 -36 84 -18 25 -55 117 -84 207 -8 24 -26 57 -40 74 -14 16 -25 39 -25 51 0 12 -11 45 -23 72 -13 28 -27 64 -31 80 -4 17 -18 46 -31 66 -13 20 -30 60 -39 89 -9 29 -20 58 -26 65 -6 7 -19 37 -29 66 -24 74 -62 99 -146 99 -37 0 -69 -6 -81 -14z"/><path d="M4940 3480 c-26 -26 -25 -42 3 -77 13 -15 33 -55 45 -88 50 -144 65 -181 82 -200 10 -11 24 -43 29 -70 6 -28 19 -68 30 -90 51 -105 81 -175 99 -225 25 -70 60 -155 82 -200 10 -19 23 -54 29 -78 7 -23 22 -59 34 -79 12 -21 29 -58 38 -83 50 -136 68 -180 95 -230 35 -65 57 -74 72 -30 6 17 20 43 31 58 11 15 28 52 39 82 57 157 71 191 90 215 11 14 24 40 28 58 8 40 55 156 89 221 14 27 25 59 25 70 0 12 10 37 21 56 24 39 72 148 100 229 10 30 23 59 29 66 14 17 69 152 85 207 7 27 25 62 39 79 33 39 36 103 7 119 -13 6 -222 10 -610 10 -578 0 -591 0 -611 -20z"/><path d="M6903 3481 c-38 -24 -49 -42 -63 -107 -6 -27 -17 -56 -25 -64 -16 -18 -70 -143 -92 -215 -9 -27 -26 -64 -39 -81 -13 -17 -24 -37 -24 -45 0 -8 -11 -38 -25 -67 -13 -28 -27 -68 -31 -86 -3 -19 -17 -50 -30 -68 -14 -18 -29 -51 -35 -73 -11 -40 -35 -98 -90 -210 -16 -33 -29 -66 -29 -74 0 -13 -37 -95 -86 -192 -13 -25 -28 -67 -34 -94 -6 -26 -21 -61 -35 -76 -13 -16 -26 -43 -30 -61 -4 -18 -15 -46 -25 -63 -10 -16 -23 -50 -30 -75 -6 -25 -20 -57 -31 -72 -18 -26 -55 -116 -85 -208 -8 -24 -25 -60 -38 -80 -13 -19 -27 -51 -31 -70 -4 -19 -18 -55 -31 -80 -13 -25 -24 -52 -24 -60 0 -9 -11 -31 -25 -50 -29 -40 -30 -44 -9 -64 14 -14 78 -16 557 -16 475 0 545 2 565 16 l22 15 0 1148 c0 1120 0 1148 -19 1165 -30 27 -90 31 -128 7z"/><path d="M7754 3486 c-19 -14 -19 -39 -22 -1162 -2 -1018 -1 -1150 13 -1171 15 -23 16 -23 235 -23 215 0 219 0 234 22 14 20 16 147 16 1165 0 1130 0 1143 -20 1163 -19 19 -33 20 -228 20 -164 0 -212 -3 -228 -14z"/><path d="M9973 3490 c-44 -18 -26 -48 38 -69 77 -25 183 -86 314 -180 75 -54 235 -236 235 -267 0 -7 12 -26 26 -43 24 -29 46 -80 96 -223 11 -32 24 -58 29 -58 25 0 29 56 29 429 l0 390 -22 15 c-19 14 -71 16 -373 15 -192 0 -360 -4 -372 -9z"/><path d="M366 3424 c-3 -9 -6 -521 -6 -1138 0 -1075 1 -1124 18 -1139 17 -15 66 -17 494 -17 547 0 519 -5 474 83 -14 29 -26 61 -26 72 0 11 -10 36 -21 55 -23 37 -70 145 -96 220 -9 25 -22 53 -31 62 -13 16 -36 73 -86 213 -11 34 -31 74 -43 89 -13 16 -23 38 -23 50 0 12 -9 39 -20 61 -11 21 -25 54 -31 73 -6 19 -24 59 -40 89 -16 30 -29 62 -29 70 0 14 -32 88 -91 208 -16 33 -29 69 -29 80 0 11 -10 36 -22 55 -28 45 -64 129 -89 205 -10 33 -27 71 -38 86 -11 14 -25 46 -31 70 -7 24 -23 64 -36 89 -13 25 -24 51 -24 58 0 7 -14 39 -30 70 -17 31 -44 95 -62 142 -17 47 -36 91 -41 98 -13 17 -34 15 -41 -4z"/><path d="M8942 2983 l-23 -18 0 -644 c0 -567 2 -646 16 -667 l15 -24 230 0 c201 0 235 2 277 19 26 10 78 23 116 29 105 17 183 59 290 160 16 15 35 39 43 55 8 15 19 27 24 27 5 0 25 33 44 73 51 104 69 255 51 429 -19 177 -55 257 -168 369 -98 97 -162 136 -246 150 -32 5 -80 19 -107 31 -45 21 -67 23 -294 26 -227 4 -247 3 -268 -15z"/><path d="M10695 1958 c-84 -246 -162 -377 -297 -503 -101 -94 -146 -127 -223 -166 -40 -19 -84 -45 -99 -57 -16 -12 -44 -24 -65 -28 -43 -8 -91 -31 -91 -44 0 -26 53 -30 414 -30 327 0 377 2 390 16 14 13 16 64 16 404 0 214 -3 395 -6 404 -7 19 -33 21 -39 4z"/><path d="M5227 522 c-15 -16 -17 -50 -17 -270 l0 -252 159 0 c148 0 159 1 164 19 2 11 27 30 53 43 33 15 60 39 84 73 34 48 35 50 32 140 -2 86 -4 92 -40 144 -27 40 -53 63 -97 87 -59 33 -62 33 -191 34 -114 0 -133 -2 -147 -18z m328 -97 c31 -27 60 -56 66 -66 5 -10 9 -50 9 -90 l0 -73 -55 -53 c-30 -30 -65 -57 -78 -62 -12 -4 -60 -7 -107 -7 -111 1 -110 0 -110 210 0 201 -4 195 125 191 l94 -2 56 -48z"/><path d="M6175 526 c-48 -21 -89 -61 -135 -131 -40 -62 -42 -68 -38 -127 4 -61 11 -77 72 -164 8 -12 35 -31 60 -43 32 -15 46 -27 46 -41 0 -19 7 -20 109 -20 99 0 109 2 114 19 2 11 23 29 45 40 83 43 108 96 106 236 -1 90 -14 123 -66 171 -67 63 -97 74 -194 74 -51 -1 -102 -6 -119 -14z m236 -90 c59 -53 73 -81 73 -146 0 -98 -10 -123 -65 -170 -48 -40 -56 -43 -123 -48 -68 -4 -73 -3 -110 27 -21 17 -43 31 -48 31 -13 0 -44 78 -52 132 -9 59 18 117 77 168 51 45 54 45 136 45 65 0 70 -2 112 -39z"/><path d="M7999 509 c-24 -17 -50 -38 -56 -47 -13 -16 -18 -98 -7 -126 11 -28 136 -94 192 -102 43 -5 58 -13 87 -46 38 -41 38 -51 -5 -96 -18 -19 -31 -22 -104 -22 -68 0 -88 4 -109 20 -14 11 -32 20 -41 20 -22 0 -20 -37 3 -49 10 -6 22 -22 25 -36 6 -25 6 -25 126 -25 98 0 120 3 120 14 0 8 23 37 50 64 53 53 60 73 33 112 -52 79 -124 120 -209 120 -25 0 -39 8 -63 37 -39 47 -39 63 -1 103 l30 32 93 -3 c89 -4 92 -3 95 18 5 32 -30 43 -132 43 -77 0 -86 -2 -127 -31z"/><path d="M2816 517 c-16 -12 -16 -17 4 -87 12 -41 32 -112 44 -158 13 -46 33 -93 44 -105 14 -14 25 -48 33 -95 l12 -72 47 0 47 0 10 74 c7 46 19 84 32 102 12 16 29 58 39 94 13 50 23 68 44 80 24 13 29 13 42 0 9 -8 20 -46 25 -84 5 -37 17 -76 25 -85 9 -10 24 -54 33 -99 l17 -82 46 0 46 0 12 59 c7 32 21 70 33 85 11 14 27 58 35 98 8 40 22 83 30 96 8 13 19 47 25 75 5 29 12 64 15 80 6 25 4 27 -24 27 -38 0 -47 -15 -56 -91 -5 -36 -16 -69 -31 -89 -13 -18 -27 -47 -30 -64 -4 -17 -11 -46 -17 -64 -9 -30 -13 -33 -36 -27 -42 10 -50 23 -57 83 -3 31 -20 87 -36 123 -16 36 -29 75 -29 87 0 46 -61 69 -93 34 -9 -9 -21 -40 -27 -67 -6 -27 -18 -57 -27 -67 -22 -24 -42 -87 -43 -134 0 -47 -14 -64 -52 -64 -33 0 -44 20 -54 102 -3 29 -17 69 -29 88 -13 19 -26 51 -30 70 -11 59 -16 70 -34 80 -13 6 -24 5 -35 -3z"/><path d="M3912 518 c-9 -9 -12 -82 -12 -265 l0 -253 35 0 35 0 0 246 c0 150 -4 253 -10 265 -12 22 -30 25 -48 7z"/><path d="M4372 513 c-5 -10 -10 -129 -11 -266 l-2 -247 40 0 41 0 2 88 c2 48 3 121 4 162 0 97 1 100 20 100 16 0 41 -27 114 -124 25 -33 55 -72 68 -86 57 -66 92 -113 92 -126 0 -9 12 -14 35 -14 l35 0 0 248 c0 200 -3 252 -14 268 -12 15 -18 17 -33 8 -16 -10 -18 -29 -21 -167 -2 -144 -4 -157 -22 -167 -17 -9 -23 -6 -37 18 -22 35 -93 126 -153 195 -25 29 -56 69 -68 90 -19 29 -30 37 -52 37 -18 0 -33 -7 -38 -17z"/><path d="M6854 515 c-6 -14 8 -56 58 -180 11 -27 29 -87 39 -132 10 -45 26 -94 35 -108 9 -14 20 -40 23 -58 6 -28 11 -32 44 -35 29 -3 38 1 43 15 3 10 14 36 24 58 28 60 71 204 77 258 12 99 57 66 100 -72 15 -47 39 -110 55 -140 15 -29 28 -61 28 -71 0 -39 11 -50 50 -50 22 0 41 4 44 8 2 4 12 46 22 92 10 51 26 97 40 115 12 17 27 56 33 89 6 32 16 65 22 72 6 7 16 35 23 61 16 60 6 96 -26 91 -17 -2 -25 -14 -33 -48 -7 -25 -21 -61 -33 -80 -11 -19 -25 -61 -31 -94 -12 -64 -57 -146 -81 -146 -11 0 -18 18 -26 69 -7 41 -20 82 -34 101 -12 17 -28 59 -36 93 -20 82 -37 107 -74 107 -22 0 -33 -6 -39 -22 -5 -13 -18 -48 -31 -78 -12 -30 -26 -75 -30 -100 -8 -45 -62 -154 -82 -166 -17 -11 -28 10 -38 70 -5 31 -18 68 -30 83 -11 14 -20 34 -20 44 0 46 -24 124 -46 146 -26 26 -62 30 -70 8z"/></g></svg>';
/* ====================== engine (verified against the workbooks) ====================== */
const EMP = D.employees;
/* The recruiting bonus (level 1, level 2 and the special 2%) is hidden from the
   ledger for everyone: it is not added to any run, total, statement or export,
   and change orders do not true it up. The arithmetic is kept - set this to true
   (and SHOW_RECRUIT in api/commissions.py) to bring it back. */
const SHOW_RECRUIT = false;
const ifRec = (on, off) => SHOW_RECRUIT ? on : off;
const byName = new Map(EMP.map(e => [e.name, e]));
const RATES = { closer: .09, canvasser: .05, hourly: .01, override: .04 };
const RECRUIT = { l1: { self: .015, closer: .0075, setter: .0075 }, l2: { self: .005, closer: .0025, setter: .0025 } };
/* ---- commission plans, effective by closing date ---------------------------
   A plan change is announced ahead of time and starts on a date. Every deal is
   priced by the plan in force the day it closed, so a change never reaches back
   and re-prices work a rep has already done, and never disturbs a run that has
   already been paid. A scheduled plan can be cancelled right up until it
   starts; after that it is history like everything else here. */
const PLANS = [];                     /* scheduled plans, ascending by .from */
function planFor(close) {
  for (let i = PLANS.length - 1; i >= 0; i--) {
    if (close && close >= PLANS[i].from) return PLANS[i];
  }
  return { from: null, current: true, rates: S.rates, recruit: S.recruit, summer: SUMMER };
}
const planQueue = () => PLANS.filter(p => p.from > TODAY_D);
const planLive = () => PLANS.filter(p => p.from <= TODAY_D);
function addPlan(p) {
  PLANS.push(p);
  PLANS.sort((a, b) => a.from.localeCompare(b.from));
}
function dropPlan(from) {
  const i = PLANS.findIndex(p => p.from === from);
  if (i >= 0) PLANS.splice(i, 1);
}

const fmt = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt0 = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const fmtK = n => Math.abs(n) >= 1000 ? (n < 0 ? '-$' : '$') + (Math.abs(n) / 1000).toFixed(Math.abs(n) >= 10000 ? 0 : 1) + 'k' : fmt0(n);
const pct = n => (n * 100).toFixed(n * 100 % 1 ? 2 : 0) + '%';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dshort = s => { if (!s) return '&mdash;'; const p = s.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; };
const dlong = s => { if (!s) return ''; const p = s.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]) + ' Pay Period'; };
const dtiny = s => { if (!s) return '&mdash;'; const p = s.split('-'); return (+p[1]) + '/' + (+p[2]); };
const monLabel = k => MON[+k.slice(5, 7) - 1] + ' ' + k.slice(0, 4);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const initials = n => (n || '?').split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const AV = ['#FF8B73', '#FFC45C', '#00BDA4', '#B179F4', '#545CFF', '#FF6F91', '#48C6B5', '#9D5AE0', '#F79A5B'];
const avColor = n => AV[[...(n || '')].reduce((a, c) => a + c.charCodeAt(0), 0) % AV.length];
const avatar = (n, lg) => `<span class="avatar${lg ? ' lg' : ''}" style="background:${avColor(n)}">${esc(initials(n))}</span>`;
const who2 = n => `<span class="who">${avatar(n)}<span>${esc(n)}</span></span>`;

/* pay run = first Friday on or after close + 10 days.
   Verified: reproduces the real 8/14 (22 deals) and 8/21 (19 deals) batches exactly. */
function payRunOf(close) {
  const dt = new Date(close + 'T00:00:00Z');
  dt.setUTCDate(dt.getUTCDate() + 10);
  while (dt.getUTCDay() !== 5) dt.setUTCDate(dt.getUTCDate() + 1);
  return dt.toISOString().slice(0, 10);
}
const ADMINS = ['Abipsha Joshi', 'Biss Larsen'];   /* full rights, back office */
const VIEWERS = ['Brock Morrison'];   /* read everything, change nothing */
/* When the page is served by the app, the server says who is signed in and has
   already cut the payload down to what they may see. With no session this is the
   standalone prototype and the viewing-as picker stands in for signing in. */
const SESSION = (D && typeof D.session === 'object' && D.session) ? D.session : null;
const LIVE = !!SESSION;
if (SESSION) {
  if (SESSION.role === 'admin' && ADMINS.indexOf(SESSION.name) < 0) ADMINS.push(SESSION.name);
  if (SESSION.role === 'viewer' && VIEWERS.indexOf(SESSION.name) < 0) VIEWERS.push(SESSION.name);
}
let ADMIN_NOW = SESSION && SESSION.role === 'admin' ? SESSION.name : ADMINS[0];
const DAYSHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dayOf = s2 => DAYSHORT[new Date(s2 + 'T00:00:00Z').getUTCDay()];
const dday = s2 => s2 ? dayOf(s2) + ' ' + dshort(s2) : '&mdash;';
/* a payday covers the seven close dates ending ten days before it */
function runWindow(runDate) {
  const to = new Date(runDate + 'T00:00:00Z');
  to.setUTCDate(to.getUTCDate() - 10);
  const from = new Date(to);
  from.setUTCDate(from.getUTCDate() - 6);
  return { from: from.toISOString().slice(0, 10), to: to.toISOString().slice(0, 10) };
}
function windowLabel(runDate) {
  const w = runWindow(runDate);
  return dayOf(w.from) + ' ' + dshort(w.from).replace(', ' + w.from.slice(0, 4), '')
    + ' - ' + dayOf(w.to) + ' ' + dshort(w.to);
}
/* A run freezes ahead of its Friday payday. Nothing can be edited after the freeze;
   anything entered later rolls into the next open run. */
const TZ = 'America/Denver';           /* the whole business runs on Mountain Time */
/* "Now" is the real now, read in Mountain Time rather than the browser's zone -
   a rep opening this in California must not see a different run open than the
   back office does. */
function mtParts(fmt) {
  try { return new Intl.DateTimeFormat('en-CA', Object.assign({ timeZone: TZ }, fmt)).format(new Date()); }
  catch (e) { return null; }
}
const NOW_D = mtParts({ year: 'numeric', month: '2-digit', day: '2-digit' })
  || new Date().toISOString().slice(0, 10);
const NOW_T = mtParts({ hour: '2-digit', minute: '2-digit', hour12: false })
  || new Date().toISOString().slice(11, 16);
const TODAY_D = NOW_D;
const FREEZE_DAYS = 1, FREEZE_TIME = '08:00';   /* Thursday 8am ahead of a Friday payday */
const FROZEN = new Set();              /* runs frozen early by hand */
const FROZEN_AT = new Map();
/* bonus run -> the cancelled deals left out of its summer weekly bonus count when
   it froze. A run frozen before this was recorded went out counting them. */
const SUMMER_OUT = new Map();
const SUMMER_CX_FROM = Date.parse('2026-11-12T00:00:00Z');           /* run -> the moment it was frozen by hand (ms) */
/* MDT or MST for a given date, so the freeze lands at the right instant either side of DST */
function tzAbbr(dateISO) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'short' })
      .formatToParts(new Date(dateISO + 'T18:00:00Z'));
    return (parts.find(p => p.type === 'timeZoneName') || {}).value || 'MT';
  } catch (e) { return 'MT'; }
}
const tzOffset = dateISO => tzAbbr(dateISO) === 'MST' ? 7 : 6;
function mtInstant(dateISO, hhmm) {
  return new Date(dateISO + 'T' + hhmm + ':00Z').getTime() + tzOffset(dateISO) * 36e5;
}
const NOW_MS = mtInstant(NOW_D, NOW_T);
function freezeDateOf(runDate, days) {
  const dt = new Date(runDate + 'T00:00:00Z');
  dt.setUTCDate(dt.getUTCDate() - days);
  return dt.toISOString().slice(0, 10);
}
function freezeDate(runDate) { return freezeDateOf(runDate, S.freezeDays); }
const freezeMs = runDate => mtInstant(freezeDate(runDate), S.freezeTime);

/* ---- the run calendar ------------------------------------------------------
   Paydays are Fridays. What has paid, what is frozen and what is still open all
   follow from the real date, so the ledger cannot go on offering a run that
   went out a fortnight ago. */
function fridayOnOrBefore(iso) {
  const dt = new Date(iso + 'T00:00:00Z');
  while (dt.getUTCDay() !== 5) dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}
function fridayAfter(iso) {
  const dt = new Date(iso + 'T00:00:00Z');
  do { dt.setUTCDate(dt.getUTCDate() + 1); } while (dt.getUTCDay() !== 5);
  return dt.toISOString().slice(0, 10);
}
const LAST_PAID = fridayOnOrBefore(TODAY_D);
/* the next Friday that has not yet reached its freeze - on a Thursday morning
   after 8am that is already the week after, which is the point of the rule */
const OPEN_RUN = (() => {
  let r = fridayAfter(TODAY_D);
  for (let i = 0; i < 8; i++) {
    if (NOW_MS < mtInstant(freezeDateOf(r, FREEZE_DAYS), FREEZE_TIME)) break;
    r = fridayAfter(r);
  }
  return r;
})();
function runStatus(d) {
  if (d <= TODAY_D) return 'paid';
  if (FROZEN.has(d) || NOW_MS >= freezeMs(d)) return 'frozen';
  return 'open';
}
const isApproved = d => runStatus(d) !== 'open';   /* locked for editing */
const DAYNAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function freezeLabel(runDate) {
  const fd = freezeDate(runDate);
  const hh = +S.freezeTime.slice(0, 2), mm = S.freezeTime.slice(3);
  const t = (hh % 12 || 12) + ':' + mm + ' ' + (hh < 12 ? 'AM' : 'PM');
  return DAYNAME[new Date(fd + 'T12:00:00Z').getUTCDay()] + ' ' + dshort(fd) + ', ' + t + ' ' + tzAbbr(fd);
}
function untilFreeze(runDate) {
  const ms = freezeMs(runDate) - NOW_MS;
  if (ms <= 0) return null;
  const h = Math.round(ms / 36e5);
  return h >= 48 ? Math.round(h / 24) + ' days' : h + ' hour' + (h === 1 ? '' : 's');
}

const CUTOFF = '2026-01-01';   /* the dashboard covers deals closing 2026 onward */
const DEALS = D.deals.filter(d => d.close && d.close >= CUTOFF).map((d, i) => {
  const o = Object.assign({ id: i }, d);
  o.won = d.status === 'Won';
  o.run = d.close ? payRunOf(d.close) : null;
  o.month = d.close ? d.close.slice(0, 7) : null;
  o.hourly = d.canvTag === 'Setter, Hourly';
  o.baseImplied = d.canvComm ? +(d.canvComm / RATES.canvasser).toFixed(2)
    : d.closerComm ? +(d.closerComm / RATES.closer).toFixed(2) : 0;
  o.canvPay = 0; o.closerPay = 0; o.total = 0;
  o.variance = o.won && d.value && o.baseImplied ? +(d.value - o.baseImplied).toFixed(2) : 0;
  o.flagged = o.won && Math.abs(o.variance) > 15;
  o.cancelled = !!d.cancelled;          /* job cancelled after it was sold */
  o.unknownRep = d.canvTag === '#N/A' || !byName.has(d.canvasser) || !byName.has(d.closer);
  o.state = o.won ? (o.run <= LAST_PAID ? 'paid' : (o.run === OPEN_RUN ? 'open' : 'next')) : 'lost';
  return o;
});
/* ---- Vivid Adder ----------------------------------------------------------
   Odoo carries a VIVID Adder count on a won deal. It is not commission: it
   accrues to whoever closed the deal, is totalled per calendar quarter, and
   pays as an adjustment line in the first bonus run two quarters later. The
   line is generated from the deals rather than entered by hand, so a quarter
   whose payday has already passed carries its line in that run, paid. Same
   2026-onward scope as everything else on the dashboard. */
const ADDER_RATE = 500;               /* what one VIVID Adder is worth */
/* ---- deducting an adder ----------------------------------------------------
   An adder that should not have been on the deal comes off here, not in Odoo.
   The contract value is what the customer signed and stays as it is. What
   moves is the figure commission is worked out from, and the adder balance,
   together, out of one event. Every level of commission and override, the
   change orders queue, the quarterly adder line and every export read those
   two, so nothing has to be remembered separately or entered twice.
   Read before the change orders are worked out, for the same reason a freeze
   is: a deduction changes what a deal is worth. */
const ADDER_OFF = new Map();          /* deal key -> {count, at, by, reason} */
/* "closer|quarter" -> the count the run that paid that quarter froze on */
const ADDER_PIN = new Map();
const adderOff = d => { const r = ADDER_OFF.get(dealKey(d)); return r ? r.count : 0; };
/* Never more than the deal carried, and never less than nothing. Odoo allows a
   negative count - it is how an adder credited on one deal is taken back on
   another - and a deduction against one of those would otherwise read as
   adding $500 to what commission pays on. */
const adderCut = d => Math.max(0, Math.min(adderOff(d), +d.adder || 0));
/* what is left standing, which keeps the sign a negative count was entered with */
/* A cancelled job earns no adder. It comes off on the same decision as the
   commission: a deal that was never paid on has nothing to decide, so it is
   gone at once; one that was paid keeps it until the cancellation is clawed
   back, and gets it back if that is undone. "Leave it" leaves it. */
function cancelledOut(d) {
  if (!d.cancelled) return false;
  const co = CO.get(d.id);
  return !co || co.state === 'applied' || co.state === 'settled';
}
/* settled outside the ledger: whatever was clawed back then included the adder */
const settledOut = d => d.cancelled && CO.has(d.id) && CO.get(d.id).state === 'settled';
const adderOn = d => cancelledOut(d) ? 0 : (+d.adder || 0) - adderCut(d);
const adderCutAmt = d => adderCut(d) * ADDER_RATE;
/* The figure every commission, override and bonus is worked out from: the
   contract value with any deducted adders taken off it, and nothing at all
   once a job is cancelled. Wherever the ledger used to read the contract
   value straight off the deal, it reads this. */
function commValue(d) {
  if (d.cancelled) return 0;
  return Math.max(0, +((+d.value || 0) - adderCutAmt(d)).toFixed(2));
}
function adderDeals(person) {
  return DEALS.filter(d => d.won && d.closer === person && (+d.adder || 0) !== 0)
    .slice().sort((a, b) => (b.close || '').localeCompare(a.close || ''));
}
/* the field is a count of adders; each one is worth a fixed dollar amount,
   and the balance is kept per calendar quarter of the closing date */
function quarterOf(iso) { return iso ? iso.slice(0, 4) + '-Q' + (Math.floor((+iso.slice(5, 7) - 1) / 3) + 1) : null; }
function qLabel(q) { return q ? q.slice(5) + ' ' + q.slice(0, 4) : '&mdash;'; }
function windowOf(q) { const w = qWindow(q); return dshort(w.from) + ' - ' + dshort(w.to); }
/* a quarter's adder balance pays two quarters later, on the first Friday after
   the 10th of that quarter's first month. Q1 pays in July, Q2 in October, and so on. */
function adderPayQuarter(q) {
  let y = +q.slice(0, 4), n = +q.slice(6) - 1 + 2;
  if (n > 3) { y += 1; n -= 4; }
  return y + '-Q' + (n + 1);
}
/* first Friday after the 10th - when the 10th is itself a Friday it pays the following
   Friday, the same rule the recruiting and override runs use */
function adderPayday(q) {
  const pq = adderPayQuarter(q);
  return bonusPayday(+pq.slice(0, 4), (+pq.slice(6) - 1) * 3 + 1);
}
const adderPaid = q => adderPayday(q) <= TODAY_D;
function qWindow(q) {
  const y = +q.slice(0, 4), n = +q.slice(6) - 1;
  const from = new Date(Date.UTC(y, n * 3, 1)), to = new Date(Date.UTC(y, n * 3 + 3, 0));
  return { from: from.toISOString().slice(0, 10), to: to.toISOString().slice(0, 10) };
}
/* every quarter that has a closed deal in scope, newest first */
const QUARTERS = [...new Set(DEALS.filter(d => d.won && d.close).map(d => quarterOf(d.close)))]
  .sort().reverse();
const THIS_Q = quarterOf(NOW_D);
function adderCount(person, q) {
  return adderDeals(person).filter(d => !q || quarterOf(d.close) === q)
    .reduce((a, d) => a + adderOn(d), 0);
}
function adderBalance(person, q) { return adderCount(person, q) * S.adderRate; }
/* one row per quarter for one closer */
function adderByQuarter(person) {
  const m = new Map();
  adderDeals(person).forEach(d => {
    const q = quarterOf(d.close);
    if (!m.has(q)) m.set(q, { q: q, count: 0, deals: [] });
    const e = m.get(q); e.count += adderOn(d); e.deals.push(d);
  });
  return [...m.values()].sort((a, b) => b.q.localeCompare(a.q))
    .map(e => Object.assign(e, { amount: e.count * S.adderRate }));
}
/* one adjustment line per closer per quarter, landing in that quarter's payday
   run. Generated, not entered: nobody has to remember to add it, and a quarter
   that has already been paid shows the line sitting in the run that paid it. */
function adderAdjustments() {
  const m = new Map();
  DEALS.forEach(d => {
    if (!d.won || !d.closer || !d.close) return;
    const had = +d.adder || 0, n = adderOn(d);
    const q = quarterOf(d.close), k = d.closer + '|' + q;
    /* a quarter with nothing left and nothing already paid has no line at all */
    if (!had && !ADDER_PIN.has(k)) return;
    if (!m.has(k)) m.set(k, { who: d.closer, q: q, count: 0, deals: 0, cut: 0, settled: 0 });
    const e = m.get(k);
    e.count += n; e.cut += adderCut(d); if (had) e.deals += 1;
    if (settledOut(d)) e.settled += Math.max(0, had - adderCut(d));
  });
  const out = [];
  [...m.values()].sort((a, b) => a.q.localeCompare(b.q) || a.who.localeCompare(b.who))
    .forEach(e => {
      const k = e.who + '|' + e.q;
      /* what the run that paid this quarter froze on, if it has been paid */
      const pinned = ADDER_PIN.has(k) ? ADDER_PIN.get(k) : null;
      const paid = pinned == null ? e.count : pinned;
      if (paid) out.push({
        id: 'a' + (adjSeq++), who: e.who, kind: 'Vivid Adder', auto: true, adderLine: 1, q: e.q,
        pin: k, count: paid,
        label: 'Vivid Adder - ' + qLabel(e.q),
        note: (paid < 0 ? adders(-paid) + ' taken back at ' + fmt0(ADDER_RATE)
                        : adders(paid) + ' at ' + fmt0(ADDER_RATE))
          + ' on ' + e.deals + ' deal' + (e.deals === 1 ? '' : 's') + ' closed ' + windowOf(e.q),
        amount: paid * ADDER_RATE, run: adderPayday(e.q)
      });
      /* An adder deducted after its quarter had already been paid. The run that
         paid it keeps the figure it went out with; the difference is recovered
         in the next open bonus run, the same way a change order trues up
         commission rather than restating a payroll that has gone. */
      const diff = pinned == null ? 0 : e.count - (pinned - e.settled);
      if (diff) out.push({
        id: 'a' + (adjSeq++), who: e.who, kind: 'Vivid Adder', auto: true, adderLine: 1, q: e.q,
        label: 'Vivid Adder correction - ' + qLabel(e.q),
        note: adders(Math.abs(diff)) + ' came off after the ' + qLabel(e.q) + ' balance was paid on '
          + dshort(adderPayday(e.q)) + ', recovered here',
        amount: diff * ADDER_RATE, run: nextBonusRun()
      });
    });
  return out;
}
/* The adder lines are generated from the deals, not entered, so they are
   rebuilt whenever what they are generated from moves: a deduction, or the
   counts a freeze pins. Called once the events have been read, and again after
   anything that writes one. */
function refreshAdderLines() {
  for (let i = ADJ.length - 1; i >= 0; i--) if (ADJ[i].adderLine) ADJ.splice(i, 1);
  adderAdjustments().forEach(a => { a.key = adjKeyOf(a); ADJ.push(a); });
}
const closedAny = person => DEALS.some(d => d.won && d.closer === person);
function adderLeaders(q) {
  const m = new Map();
  DEALS.forEach(d => {
    if (!d.won || !d.closer || !adderOn(d)) return;
    if (q && quarterOf(d.close) !== q) return;
    if (!m.has(d.closer)) m.set(d.closer, { name: d.closer, count: 0, deals: 0, byQ: {} });
    const e = m.get(d.closer); e.count += adderOn(d); e.deals++;
    const k = quarterOf(d.close); e.byQ[k] = (e.byQ[k] || 0) + adderOn(d);
  });
  return [...m.values()].map(x => Object.assign(x, { amount: x.count * S.adderRate }))
    .sort((a, b) => b.amount - a.amount);
}
const adders = n => n + ' adder' + (n === 1 ? '' : 's');
function recompute() {
  DEALS.forEach(o => {
    if (!o.won) { o.canvPay = o.closerPay = o.total = 0; return; }
    const base = comBase(o);
    const R = planFor(o.close).rates;          /* the plan in force when it closed */
    o.canvPay = +(base * (o.hourly ? R.hourly : R.canvasser)).toFixed(2);
    o.closerPay = +(base * R.closer).toFixed(2);
    o.total = +(o.canvPay + o.closerPay).toFixed(2);
  });
  RUNS.forEach(r => { r.total = r.deals.reduce((s, d) => s + d.total, 0); });
}
const RUNS = (() => {
  const m = new Map();
  DEALS.filter(d => d.won && d.run).forEach(d => {
    if (!m.has(d.run)) m.set(d.run, { date: d.run, deals: [], total: 0, value: 0 });
    const r = m.get(d.run); r.deals.push(d); r.value += d.value;
  });
  return [...m.values()].sort((a, b) => b.date.localeCompare(a.date))
    .map(r => (r.state = r.date <= LAST_PAID ? 'paid' : (r.date === OPEN_RUN ? 'open' : 'next'), r));
})();
const RUNDATES = RUNS.map(r => r.date);
const MONTHS = [...new Set(DEALS.filter(d => d.won && d.month).map(d => d.month))].sort().reverse();

let adjSeq = 0;
const ADJ = D.adjustments.map(a => ({
  id: 'a' + (adjSeq++), who: a.closer || a.setter,
  kind: a.amount < 0 ? 'Deduction' : 'Manual commission',
  label: (a.first ? a.first + ' ' : '') + a.last,
  note: a.notes || (a.type ? a.type + ' at ' + pct(a.pct) + ' of ' + fmt0(a.value) : ''),
  amount: a.amount, run: a.paid
})).concat([
  /* The Teema McIntosh chargeback (Blake Holmes, -$412.50) that used to sit here
     was settled outside the ledger (Dec 2026) and removed. A line written here
     rides in whatever run is open each week, so a one-off adjustment belongs in
     the page's Adjustments form, which pins it to a single run.
     The self-gen bonus (10 or more self-generated units in one run, $500) is
     switched off for now. If it comes back, add it as an adjustment event
     through the page rather than a line here, so it lands on one run only. */
]);   /* the Vivid Adder lines are added by refreshAdderLines, once the events have been read */
const ADJ_KINDS = [['Bonus', 1], ['Manual commission', 1], ['Reimbursement', 1],
  ['Chargeback', -1], ['Deduction', -1], ['Advance repayment', -1]];
const adjSign = k => (ADJ_KINDS.find(x => x[0] === k) || ['', 1])[1];

function runLines(run) {
  const m = new Map();
  const touch = n => { if (!m.has(n)) m.set(n, { name: n, setter: 0, closer: 0, adj: 0, deals: 0 }); return m.get(n); };
  run.deals.forEach(d => {
    if (d.canvPay) { const r = touch(d.canvasser); r.setter += d.canvPay; r.deals++; }
    if (d.closerPay) { const r = touch(d.closer); r.closer += d.closerPay; if (d.closer !== d.canvasser) r.deals++; }
  });
  ADJ.filter(a => a.run === run.date).forEach(a => { touch(a.who).adj += a.amount; });
  return [...m.values()].map(r => (r.total = r.setter + r.closer + r.adj, r)).sort((a, b) => b.total - a.total);
}

/* ---- leadership: three tiers, each on its own override plan ---- */
const TIERS = [
  { key: 'manager', name: 'Team Manager', rate: .04, note: 'Runs the region day to day' },
  { key: 'director', name: 'Director', rate: .04, note: 'Owns several regions' },
  { key: 'vp', name: 'VP', rate: .04, note: 'Owns the whole sales org' }
];
const tierOf = k => TIERS.find(t => t.key === k) || TIERS[0];
const REGIONS = [...new Set(D.regional.map(r => r.region)
  .concat(DEALS.filter(d => d.won && d.team).map(d => d.team)))].sort();
/* A seat is a timeline, not a single name. Reassigning it changes who earns from the
   next open bonus month onward - months already paid keep whoever held the seat then. */
const FIRST_MONTH = MONTHS[MONTHS.length - 1];
const SEATS = [];
REGIONS.forEach(region => {
  const reg = D.regional.find(r => r.region === region);
  const dir = D.director.find(r => r.region === region);
  SEATS.push({ tier: 'manager', region, history: [{ from: FIRST_MONTH, person: reg ? reg.mgr : null }] });
  SEATS.push({ tier: 'director', region, history: [{ from: FIRST_MONTH, person: dir ? dir.mgr : null }] });
  SEATS.push({ tier: 'vp', region, history: [{ from: FIRST_MONTH, person: null }] });
});
const seatOf = (tier, region) => SEATS.find(x => x.tier === tier && x.region === region);
function seatPerson(tier, region, month) {
  const s = seatOf(tier, region);
  if (!s) return null;
  let p = null;
  s.history.forEach(h => { if (h.from <= month) p = h.person; });
  return p;
}
/* the earliest month whose bonus run has not been frozen yet */
function effectiveMonth() {
  const asc = MONTHS.slice().sort();
  return asc.find(m => { const bd = BONUS_OF.get(m); return !bd || !isApproved(bd); }) || asc[asc.length - 1];
}
function setSeat(tier, region, person) {
  const s = seatOf(tier, region);
  if (!s) return;
  const from = effectiveMonth();
  const hit = s.history.find(h => h.from === from);
  if (hit) hit.person = person || null;
  else { s.history.push({ from, person: person || null }); s.history.sort((a, b) => a.from.localeCompare(b.from)); }
  /* a leading empty entry is noise */
  while (s.history.length > 1 && !s.history[0].person && s.history[0].from === FIRST_MONTH
    && s.history[1].from === FIRST_MONTH) s.history.shift();
}
const regionRevenue = (month, region) =>
  DEALS.filter(d => d.won && d.month === month && d.team === region).reduce((a, d) => a + comBase(d), 0);

function overrideRows(month) {
  const rows = [];
  SEATS.forEach(seat => {
    const person = seatPerson(seat.tier, seat.region, month);
    if (!person) return;
    const t = tierOf(seat.tier);
    const v = regionRevenue(month, seat.region);
    if (!v) return;
    rows.push({ tier: t.name, tierKey: t.key, region: seat.region, mgr: person,
      revenue: v, rate: t.rate, amount: +(v * t.rate).toFixed(2) });
  });
  return rows.sort((a, b) => b.amount - a.amount);
}
function overrideByPerson(month) {
  const m = new Map();
  overrideRows(month).forEach(r => {
    if (!m.has(r.mgr)) m.set(r.mgr, { name: r.mgr, amount: 0, parts: [] });
    const p = m.get(r.mgr); p.amount += r.amount; p.parts.push(r);
  });
  return [...m.values()].sort((a, b) => b.amount - a.amount);
}

function recruitRun(month, strict) {
  if (strict === undefined) strict = true;
  const pool = DEALS.filter(d => d.won && (strict ? d.month === month
    : d.close && +d.close.slice(5, 7) === +month.slice(5, 7)));
  const self = new Map(), cl = new Map(), st = new Map();
  const bump = (m, k, v) => m.set(k, (m.get(k) || 0) + v);
  /* rated per deal, not per person, so a plan that changed mid-month prices each
     deal by the plan in force the day it closed */
  const a1m = new Map(), a2m = new Map();
  pool.forEach(d => {
    const v = comBase(d), R = planFor(d.close).recruit;
    if (d.selfGen) { bump(self, d.closer, v); bump(a1m, d.closer, v * R.l1.self); bump(a2m, d.closer, v * R.l2.self); }
    else {
      bump(cl, d.closer, v); bump(a1m, d.closer, v * R.l1.closer); bump(a2m, d.closer, v * R.l2.closer);
      bump(st, d.canvasser, v); bump(a1m, d.canvasser, v * R.l1.setter); bump(a2m, d.canvasser, v * R.l2.setter);
    }
  });
  const out = new Map();
  const cell = to => { if (!out.has(to)) out.set(to, { name: to, l1: 0, l2: 0, special: 0, lines: [] }); return out.get(to); };
  EMP.forEach(e => {
    const s = self.get(e.name) || 0, c = cl.get(e.name) || 0, t = st.get(e.name) || 0;
    if (!s && !c && !t) return;
    const a1 = a1m.get(e.name) || 0;
    const a2 = a2m.get(e.name) || 0;
    if (e.ref1 && a1) { const r = cell(e.ref1); r.l1 += a1; r.lines.push({ from: e.name, lvl: 'l1', amt: a1 }); }
    if (e.ref2 && a2) { const r = cell(e.ref2); r.l2 += a2; r.lines.push({ from: e.name, lvl: 'l2', amt: a2 }); }
  });
  const sp = D.mavryckPlan;
  sp.members.forEach(n => {
    const v = (self.get(n) || 0) + (cl.get(n) || 0) + (st.get(n) || 0);
    if (!v) return;
    const r = cell(sp.owner); r.special += v * sp.rate;
    r.lines.push({ from: n, lvl: 'special', amt: v * sp.rate });
  });
  return [...out.values()].map(r => (r.total = r.l1 + r.l2 + r.special, r)).sort((a, b) => b.total - a.total);
}
function recruitTotal(m, strict) {
  return (PRE_RECRUIT ? preRecruit(m) : recruitRun(m, strict)).reduce((s, r) => s + r.total, 0);
}
/* a scoped payload carries finished recruiting lines instead of other people's
   deals, so the browser can show the bonus without seeing what earned it */
const PRE_RECRUIT = !!(D.recruitLines && D.recruitLines.length);
function preRecruit(month) {
  const m = new Map();
  (D.recruitLines || []).forEach(l => {
    if (l.month !== month) return;
    if (!m.has(l.to)) m.set(l.to, { name: l.to, l1: 0, l2: 0, special: 0, total: 0, lines: [] });
    const r = m.get(l.to);
    r[l.lvl === 'l1' ? 'l1' : l.lvl === 'l2' ? 'l2' : 'special'] += l.amt;
    r.total += l.amt;
    r.lines.push({ from: l.from, lvl: l.lvl, amt: l.amt });
  });
  return [...m.values()].sort((a, b) => b.total - a.total);
}

const CHILD1 = new Map(), CHILD2 = new Map();
EMP.forEach(e => {
  if (e.ref1) { if (!CHILD1.has(e.ref1)) CHILD1.set(e.ref1, []); CHILD1.get(e.ref1).push(e.name); }
  if (e.ref2) { if (!CHILD2.has(e.ref2)) CHILD2.set(e.ref2, []); CHILD2.get(e.ref2).push(e.name); }
});

function history(name, months) {
  return months.map(m => {
    let v = 0;
    DEALS.forEach(d => {
      if (!d.won || d.month !== m) return;
      if (d.canvasser === name) v += d.canvPay;
      if (d.closer === name) v += d.closerPay;
    });
    return { k: m, v };
  });
}
function planSplit(name, month) {
  let setter = 0, closer = 0;
  DEALS.forEach(d => {
    if (!d.won || d.month !== month) return;
    if (d.canvasser === name) setter += d.canvPay;
    if (d.closer === name) closer += d.closerPay;
  });
  const rec = SHOW_RECRUIT ? recruitRun(month, S.strictYear).find(r => r.name === name) : null;
  const ov = overrideByPerson(month).find(r => r.name === name);
  const adj = ADJ.filter(a => a.who === name && a.run && a.run.slice(0, 7) === month).reduce((s, a) => s + a.amount, 0);
  return [
    { label: 'Setter commission', value: setter, color: 'var(--c1)', rate: pct(S.rates.canvasser) },
    { label: 'Closer commission', value: closer, color: 'var(--c2)', rate: pct(S.rates.closer) },
    { label: 'Recruiting bonus', value: rec ? rec.total : 0, color: 'var(--c4)', rate: 'Level 1 + 2' },
    { label: 'Manager override', value: ov ? ov.amount : 0, color: 'var(--c5)', rate: 'By tier' },
    { label: 'Adjustments', value: adj, color: 'var(--c3)', rate: 'Manual' }
  ].filter(x => SHOW_RECRUIT || x.label !== 'Recruiting bonus');
}

/* ---- bonuses land in the second Friday run of the following month.
   Grounded in the workbook: July 2026 recruiting bonus and override both paid 8/14/2026. ---- */
function bonusPayday(y, m) {          /* first Friday after the 10th of month m */
  const d = new Date(Date.UTC(y, m - 1, 11));
  while (d.getUTCDay() !== 5) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
const BONUS_RUN = new Map();          /* payday -> the month it pays for */
const BONUS_OF = new Map();           /* month -> its payday */
MONTHS.forEach(m => {
  const y = +m.slice(0, 4), mm = +m.slice(5, 7);
  const pay = bonusPayday(mm === 12 ? y + 1 : y, mm === 12 ? 1 : mm + 1);
  BONUS_RUN.set(pay, m); BONUS_OF.set(m, pay);
});
[...BONUS_RUN.keys()].forEach(d => {
  if (!RUNS.some(r => r.date === d)) RUNS.push({ date: d, deals: [], total: 0, value: 0, state: d <= LAST_PAID ? 'paid' : 'next' });
});
/* a Vivid Adder quarter can land on a payday no other run uses - the run still
   has to exist, or the money would have nowhere to be paid from. Taken from the
   quarters themselves rather than from the lines, which are generated later,
   once the events that move them have been read. */
[...new Set(QUARTERS.map(q => adderPayday(q)))].forEach(d => {
  if (!RUNS.some(r => r.date === d)) RUNS.push({ date: d, deals: [], total: 0, value: 0, state: d <= LAST_PAID ? 'paid' : 'next' });
});
/* The calendar has to run ahead of the deals. Runs are built from deals that
   have closed, so the week nothing has closed in yet would have no run at all -
   and a chargeback entered today would have nowhere to land. Carry the Fridays
   forward from the rule instead. */
(() => {
  let d = LAST_PAID;
  for (let i = 0; i < 12; i++) {
    d = fridayAfter(d);
    if (!RUNS.some(r => r.date === d))
      RUNS.push({ date: d, deals: [], total: 0, value: 0, state: 'next' });
  }
})();
RUNS.sort((a, b) => b.date.localeCompare(a.date));
const RUNDATES2 = RUNS.map(r => r.date);


/* ---- change orders: the contract value moved after commission was paid on it ---- */
const CO = new Map();                 /* deal id -> {delta, state, commRun, bonusRun, note} */
/* The moment a run stopped taking changes: its scheduled freeze, or earlier if
   somebody froze it by hand. */
function frozenAtMs(r) { const m = FROZEN_AT.get(r), s = freezeMs(r); return m != null && m < s ? m : s; }
/* The first run, from 'from' on, that was still open at moment 'ms'. A release
   or a change order belongs to the run that was open WHEN it happened, and stays
   there: working it out again from today moved it into every new run. */
function runOpenAt(ms, from) {
  if (ms == null || isNaN(ms)) return null;
  let r = from && /^\d{4}-\d{2}-\d{2}$/.test(from) ? from : fridayAfter(new Date(ms).toISOString().slice(0, 10));
  for (let i = 0; i < 520 && ms >= frozenAtMs(r); i++) r = fridayAfter(r);
  return r;
}
/* a run with no deals of its own is not on the calendar yet; money routed there
   goes to the next run that is, so it can never fall between two sheets */
function onCalendar(r) { return r ? (RUNDATES2.slice().sort().find(x => x >= r) || r) : r; }
function bonusRunOpenAt(ms) {
  return [...BONUS_RUN.keys()].sort().find(r => ms < frozenAtMs(r)) || nextBonusRun();
}
function firstOpenRun() { return RUNDATES2.slice().reverse().find(d => !isApproved(d)) || OPEN_RUN; }
function nextBonusRun() { return [...BONUS_RUN.keys()].sort().find(d => !isApproved(d)) || firstOpenRun(); }
/* ---- what a deal is calculated on -----------------------------------------
   Three sources, in order of authority:
     1. the workbook's paid amounts, for anything paid before this existed
     2. the figure captured when the deal's run froze
     3. for a deal nobody has paid yet, whatever the contract is worth today
   A basis stops moving the moment its run freezes. That is what lets a later
   edit in Odoo surface as a change order instead of quietly restating what
   already went out - and it is why a deal arriving fresh from the CRM pays on
   its real contract value rather than on nothing. */
const CAPTURED = new Map();           /* deal key -> basis captured at freeze */
function paidBasis(d) {
  if (d.baseImplied) return d.baseImplied;
  const c = CAPTURED.get(dealKey(d));
  if (c != null) return c;
  return commValue(d);        /* cancelled before payday, or an adder deducted: less to pay */
}
/* true once the basis is settled and can no longer follow the contract value */
const basisFixed = d => !!d.baseImplied || CAPTURED.has(dealKey(d));
/* the value every plan should calculate on: what was paid, unless a change order has been applied */
function comBase(d) {
  const co = CO.get(d.id);
  if (co && (co.state === 'applied' || co.state === 'settled')) return commValue(d);
  return paidBasis(d);
}
/* Applied, declined, or settled. Settled means the difference was already
   paid or recovered some other way - in an earlier cycle, or outside the books
   before this ledger existed. The deal is then treated exactly as if the change
   order had been applied, except that no true-up is written into any run: that
   money has already moved, and writing it again would move it twice. */
function applyCO(id, state, run, ms) {
  const co = CO.get(id); if (!co) return;
  const d = DEALS[id];
  co.state = state;
  co.settledRun = state === 'settled' ? (run || SETTLED_PRE) : null;
  if (state === 'settled') {
    co.commRun = null; co.bonusRun = null; co.summerRun = null;
    co.at = TODAY_D; co.by = ADMIN_NOW;
  } else if (state === 'applied') {
    /* if the run that paid it had already frozen when the change order was
       applied, the difference is trued up in the run that was open at that
       moment - and stays there, rather than following whatever run is open today */
    const at = ms != null && !isNaN(ms) ? ms : Date.now();
    co.appliedMs = at;
    co.commRun = at >= frozenAtMs(d.run) ? onCalendar(runOpenAt(at, d.run)) : null;
    const bd = BONUS_OF.get(d.month);
    co.bonusRun = bd && at >= frozenAtMs(bd) ? bonusRunOpenAt(at) : null;
    /* the summer bonus belongs to the month its week started in, which is not
       always the month the deal closed in - so it is routed on its own run */
    const sd = summerRateFor(d) ? summerPayRun(weekStart(d.close).slice(0, 7)) : null;
    co.summerRun = sd && at >= frozenAtMs(sd) ? bonusRunOpenAt(at) : null;
    co.at = TODAY_D; co.by = ADMIN_NOW;
  } else {
    co.commRun = null; co.bonusRun = null; co.summerRun = null;
    /* declining is a decision and gets a name against it; reopening clears that */
    if (state === 'declined') { co.at = TODAY_D; co.by = ADMIN_NOW; }
    else { co.at = null; co.by = null; }
  }
}
/* A change order is the gap between what a deal was paid on and what the
   contract says now. It can only exist once the basis is settled - while a deal
   is still following the live contract value there is nothing to true up. Run
   after the freeze events have been read, so captured deals are included. */
function seedCOs() {
  /* a change order that has already been applied or deliberately not applied
     keeps that decision when the queue is rebuilt - rebuilding is how a
     deduction or a freeze reaches it, and neither is a reason to re-ask */
  const was = new Map(CO);
  CO.clear();
  DEALS.forEach(d => {
    if (!d.won) return;
    const fixed = basisFixed(d);
    /* a cancelled job is worth nothing now - the same arithmetic as any other
       contract change, just all the way down */
    const now = commValue(d);
    const delta = fixed && (d.value || d.cancelled) ? +(now - paidBasis(d)).toFixed(2) : 0;
    d.variance = delta;
    d.flagged = Math.abs(delta) > 15;
    if (!fixed || Math.abs(delta) < 15) return;
    const cut = adderCutAmt(d);
    CO.set(d.id, { delta, state: 'pending', at: TODAY_D, commRun: null, bonusRun: null,
      summerRun: null, cancelled: !!d.cancelled, cut: cut,
      note: d.cancelled ? 'Job cancelled after commission had been paid'
        : cut && Math.abs(delta + cut) < 0.01
          ? adders(adderCut(d)) + ' deducted after commission was paid'
        : cut ? 'Vivid Adder deducted, and the contract value moved, after commission was paid'
        : delta > 0 ? 'Contract value increased after commission was paid'
                    : 'Contract value reduced after commission was paid' });
    const w = was.get(d.id);
    if (w && w.state !== 'pending') Object.assign(CO.get(d.id),
      { state: w.state, commRun: w.commRun, bonusRun: w.bonusRun, summerRun: w.summerRun,
        settledRun: w.settledRun || null, at: w.at, by: w.by });
  });
}
const coPending = () => [...CO.entries()].filter(x => x[1].state === 'pending')
  .map(x => ({ d: DEALS[x[0]], co: x[1] })).sort((a, b) => Math.abs(b.co.delta) - Math.abs(a.co.delta));
/* looked at and deliberately not paid on - out of the queue, still on the record */
const coDeclined = () => [...CO.entries()].filter(x => x[1].state === 'declined')
  .map(x => ({ d: DEALS[x[0]], co: x[1] })).sort((a, b) => Math.abs(b.co.delta) - Math.abs(a.co.delta));
const coSettled = () => [...CO.entries()].filter(x => x[1].state === 'settled')
  .map(x => ({ d: DEALS[x[0]], co: x[1] })).sort((a, b) => Math.abs(b.co.delta) - Math.abs(a.co.delta));
const coApplied = () => [...CO.entries()].filter(x => x[1].state === 'applied')
  .map(x => ({ d: DEALS[x[0]], co: x[1] }));
/* what one change order is worth, leg by leg */
function coEffect(d) {
  const co = CO.get(d.id); if (!co) return null;
  return coEffectOf(d, co.delta);
}
/* the same arithmetic for a difference that has not happened yet - what
   deducting an adder would move, before anybody commits to it */
function coEffectOf(d, D_) {
  const P = planFor(d.close);
  const sRate = d.hourly ? P.rates.hourly : P.rates.canvasser;
  const out = { setter: 0, closer: 0, recruit: [], override: [], delta: D_ };
  if (d.canvPay || d.canvasser) out.setter = D_ * sRate;
  if (d.closer) out.closer = D_ * P.rates.closer;
  /* a cancelled job claws back only the legs that were paid: one held until the
     cancellation never went out, so there is nothing of it to take back */
  if (cancelledUnpaid(d, 'setter')) out.setter = 0;
  if (cancelledUnpaid(d, 'closer')) out.closer = 0;
  const legs = d.selfGen ? [[d.closer, 'self']] : [[d.closer, 'closer'], [d.canvasser, 'setter']];
  legs.forEach(l => {
    const e = byName.get(l[0]); if (!e) return;
    if (e.ref1) out.recruit.push({ to: e.ref1, on: l[0], lvl: 'L1', amt: D_ * P.recruit.l1[l[1]] });
    if (e.ref2) out.recruit.push({ to: e.ref2, on: l[0], lvl: 'L2', amt: D_ * P.recruit.l2[l[1]] });
  });
  const sp = D.mavryckPlan;
  legs.forEach(l => { if (sp.members.indexOf(l[0]) >= 0)
    out.recruit.push({ to: sp.owner, on: l[0], lvl: '2%', amt: D_ * sp.rate }); });
  if (!SHOW_RECRUIT) out.recruit = [];
  SEATS.forEach(seat => {
    if (seat.region !== d.team) return;
    const person = seatPerson(seat.tier, seat.region, d.month);
    if (person) out.override.push({ to: person, region: seat.region, tier: tierOf(seat.tier).name,
      amt: D_ * tierOf(seat.tier).rate });
  });
  /* the setter's summer weekly bonus comes off the same basis, so it moves with
     everything else rather than quietly restating a month that has been paid */
  const sr = summerRateFor(d);
  if (sr) out.summer = { to: d.canvasser, rate: sr, amt: D_ * sr };
  /* every adder still standing on a cancelled job comes off with it */
  const standing = (+d.adder || 0) - adderCut(d);
  if (d.cancelled && standing > 0 && d.closer) {
    const q = quarterOf(d.close);
    out.adder = { to: d.closer, count: standing, amt: -standing * ADDER_RATE, q: q,
      paid: ADDER_PIN.has(d.closer + '|' + q) || adderPaid(q), payday: adderPayday(q) };
  }
  out.total = out.setter + out.closer + out.recruit.reduce((s2, r) => s2 + r.amt, 0)
    + out.override.reduce((s2, r) => s2 + r.amt, 0) + (out.summer ? out.summer.amt : 0)
    + (out.adder ? out.adder.amt : 0);
  return out;
}

/* ---- summer weekly bonus: setters who close 2+ deals in a Mon-Sun week ---- */
const SUMMER = { on: true, start: '2026-07-01', end: '', tier2: .02, tier3: .04 };
function weekStart(iso) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());               /* back to Sunday */
  return d.toISOString().slice(0, 10);
}
const weekEnd = wk => { const d = new Date(wk + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 6);
  return d.toISOString().slice(0, 10); };
const weekLabel = wk => dtiny(wk) + ' - ' + dtiny(weekEnd(wk));
function summerDeals() {
  return DEALS.filter(d => d.won && d.close && SUMMER.on && d.close >= SUMMER.start
    && (!SUMMER.end || d.close <= SUMMER.end) && d.canvasser && summerCounted(d));
}
/* A cancelled job is not a sale, so it does not count toward a setter's 2- or
   3-deal week while that month's bonus is still to be paid. A month already paid
   keeps the count it went out with: the deals recorded as left out when its run
   froze stay out, and one cancelled since still counts there - what it lifted is
   recovered with its cancellation. Runs frozen before this rule counted every
   cancelled job. */
function summerCounted(d) {
  if (!d.cancelled) return true;
  const pay = summerPayRun(weekStart(d.close).slice(0, 7));
  if (!pay || !isApproved(pay)) return false;
  const out = SUMMER_OUT.get(pay);
  if (out) return !out.has(dealKey(d));
  return frozenAtMs(pay) < SUMMER_CX_FROM;
}
/* every setter's weeks; a week belongs to the month its Sunday falls in */
function summerWeeks(filterMonth) {
  const m = new Map();
  summerDeals().forEach(d => {
    const wk = weekStart(d.close);
    if (filterMonth && wk.slice(0, 7) !== filterMonth) return;
    if (!m.has(d.canvasser)) m.set(d.canvasser, new Map());
    const w = m.get(d.canvasser);
    if (!w.has(wk)) w.set(wk, { week: wk, deals: [], value: 0, base: 0 });
    /* the same rule commission follows: a month whose bonus run has gone out
       keeps the figures it went out with, and only an open one moves */
    const pay = summerPayRun(wk.slice(0, 7));
    const e = w.get(wk); e.deals.push(d);
    e.value += pay ? basisForRun(d, pay) : comBase(d);
    e.base += pay ? legAmtFor(d, 'setter', pay) : d.canvPay;
  });
  const out = [];
  m.forEach((weeks, name) => {
    const list = [...weeks.values()].map(w => {
      w.count = w.deals.length;
      const SU = planFor(w.week).summer;       /* the plan in force that week */
      w.rate = w.count >= 3 ? SU.tier3 : w.count === 2 ? SU.tier2 : 0;
      w.amount = +(w.value * w.rate).toFixed(2);
      w.qualifying = w.count >= 2;
      w.baseRate = w.value ? w.base / w.value : 0;
      w.effective = w.baseRate + w.rate;
      return w;
    }).sort((a, b) => b.week.localeCompare(a.week));
    out.push({ name, weeks: list,
      base: list.filter(w => w.qualifying).reduce((a, w) => a + w.base, 0),
      qualifying: list.filter(w => w.qualifying).length,
      deals: list.reduce((a, w) => a + w.count, 0),
      total: list.reduce((a, w) => a + w.amount, 0) });
  });
  return out.filter(r => r.total > 0 || !filterMonth)
    .sort((a, b) => b.qualifying - a.qualifying || b.deals - a.deals || b.total - a.total);
}
/* The tier one deal's week earns, if that week qualifies. A change order moves
   the summer bonus too - it is worked out from the same basis as the setter
   commission - and this is what says by how much. */
function summerRateFor(d) {
  if (!d.won || !d.canvasser || !d.close || !summerCounted(d)) return 0;
  if (!SUMMER.on || d.close < SUMMER.start || (SUMMER.end && d.close > SUMMER.end)) return 0;
  const wk = weekStart(d.close);
  const n = summerDeals().filter(x => x.canvasser === d.canvasser && weekStart(x.close) === wk).length;
  const SU = planFor(wk).summer;
  return n >= 3 ? SU.tier3 : n === 2 ? SU.tier2 : 0;
}
/* a month's summer bonus is payable in the following month's bonus run, always */
function summerPayRun(month) { return BONUS_OF.get(month) || null; }
function summerMonthsFor(date) {
  return MONTHS.filter(m => m >= SUMMER.start.slice(0, 7) && summerPayRun(m) === date);
}

/* one sheet per run: commission + bonuses + adjustments, per person */
/* ---- commission holds: an admin can withhold either leg of a deal ---- */
const ADDER_REASONS = ['Adder was not sold', 'Adder was priced into the contract',
  'Entered on the deal in error', 'Customer removed it', 'Duplicated on another deal', 'Other'];
const HOLD_REASONS = ['Customer financing not approved', 'Awaiting signed change order',
  'Job cancelled - chargeback pending', 'Rep eligibility under review',
  'Contract value in dispute', 'Install on hold', 'Other'];
/* deal id -> {setter, closer, reason, at}. A leg is 'held', 'released' or
   'settled'. Settled means payroll already paid it outside this ledger: it is
   never routed into a run again, and h.setterPaid / h.closerPaid record which
   run it was paid in, or 'pre' for money paid before the ledger started. */
const HOLDS = new Map();
const SETTLED_PRE = 'pre';
const legPaidRun = (d, leg) => { const h = HOLDS.get(d.id); return (h && h[leg + 'Paid']) || null; };
function legState(d, leg) { const h = HOLDS.get(d.id); return (h && h[leg]) || 'pay'; }
/* A job cancelled while a leg was still on hold. That leg was never paid - the
   hold kept it out of its run - so there is nothing to claw back and nothing to
   release: releasing would pay commission on a job that no longer exists. It
   leaves the hold list and is shown as cancelled before payday instead. */
function cancelledUnpaid(d, leg) {
  return !!(d && d.cancelled && legState(d, leg) === 'held' && holdAppliesTo(d.id, d.run));
}
/* the contract value a cancelled-before-payday leg would have been paid on */
function wouldHavePaid(d, leg) {
  const c = CAPTURED.get(dealKey(d));
  const base = c != null ? c : (+d.value || 0);
  const R = planFor(d.close).rates;
  return +(base * (leg === 'setter' ? (d.hourly ? R.hourly : R.canvasser) : R.closer)).toFixed(2);
}
function legAmt(d, leg) { return leg === 'setter' ? d.canvPay : d.closerPay; }
function legWho(d, leg) { return leg === 'setter' ? d.canvasser : d.closer; }
/* What one run pays for one leg. A run that has frozen pays what it was paid
   on; only an open run follows the current contract value. Without this,
   applying a change order restates the run that already went out *and* pays the
   difference in the next one - the same money twice, and history rewritten. */
function basisForRun(d, runDate) {
  if (!isApproved(runDate)) return comBase(d);
  if (d.baseImplied) return d.baseImplied;
  const c = CAPTURED.get(dealKey(d));
  return c == null ? comBase(d) : c;
}
function legAmtFor(d, leg, runDate) {
  const R = planFor(d.close).rates;
  const rate = leg === 'setter' ? (d.hourly ? R.hourly : R.canvasser) : R.closer;
  return +(basisForRun(d, runDate) * rate).toFixed(2);
}
/* A released leg pays in its own run if that run was still open when it was
   released, otherwise in the first run that was open at that moment - never in a
   run that had already frozen, and never moving on afterwards. (It used to go to
   whatever run was open today, and only once its own run had PAID, so a release
   between a freeze and payday landed in the frozen run.)
   A settled leg was paid outside the ledger and is never routed into a run. */
function legRun(d, leg) {
  const st = legState(d, leg);
  if (st === 'settled') return null;
  if (st !== 'released') return d.run;
  const h = HOLDS.get(d.id) || {};
  return onCalendar(runOpenAt(h[leg + 'RelMs'] != null ? h[leg + 'RelMs'] : Date.now(), d.run)) || d.run;
}
/* A hold only bears on a run that was still open when the hold was placed.
   Holding a leg today cannot rewrite what a run paid out weeks ago: that money
   has gone, the run is a record of it, and clawing it back is an adjustment.
   Holds carried in the dataset have no placement date and are treated as having
   always been there, which is what reconciling against the workbook expects. */
function holdAppliesTo(id, runDate) {
  const h = HOLDS.get(id);
  if (!h || h.seeded || !h.at) return true;
  return h.at <= freezeDate(runDate);
}
function setHold(id, leg, state, reason, by, at, paidRun, ms) {
  const h = HOLDS.get(id) || { setter: null, closer: null, reason: '', at: at || TODAY_D, by: by || ADMIN_NOW };
  h[leg] = state;
  h.by = by || ADMIN_NOW;
  /* h.at is the date the hold was PLACED, and holdAppliesTo reads it to decide
     which runs the hold ever bore on. Nothing that happens afterwards may move
     it. Releasing used to: a leg held on 1 September and released on the 16th
     then looked as though the hold had been placed on the 16th, so the run that
     had already gone out without it was treated as having paid it - and the
     release paid it again in the open run. Only placing a hold sets the date;
     releasing and settling carry their own. */
  if (at && state === 'held') h.at = at;
  if (state === 'released') { h.releasedAt = at || TODAY_D; h.releasedBy = by || ADMIN_NOW;
    h[leg + 'RelMs'] = ms != null && !isNaN(ms) ? ms : Date.now(); }
  else delete h[leg + 'RelMs'];
  if (reason) h.reason = reason;
  /* the run a settled leg was paid in travels with the leg, not the deal */
  if (state === 'settled') {
    h[leg + 'Paid'] = paidRun || SETTLED_PRE;
    h[leg + 'PaidAt'] = at || TODAY_D;
  } else { delete h[leg + 'Paid']; delete h[leg + 'PaidAt']; }
  if (!h.setter && !h.closer) HOLDS.delete(id); else HOLDS.set(id, h);
}
/* a snapshot of one deal's hold, so a refused save can be put back */
function holdSnapshot(id) {
  const h = HOLDS.get(id);
  return h ? Object.assign({}, h) : null;
}
function holdRestore(id, snap) { if (snap) HOLDS.set(id, snap); else HOLDS.delete(id); }
function allHolds() {
  const out = [];
  HOLDS.forEach((h, id) => ['setter', 'closer'].forEach(leg => {
    if (h[leg] === 'held' && !cancelledUnpaid(DEALS[id], leg))
      out.push({ d: DEALS[id], leg, amt: legAmt(DEALS[id], leg), reason: h.reason, at: h.at });
  }));
  return out.sort((a, b) => b.amt - a.amt);
}
/* held legs whose job was cancelled before they were ever paid */
function allCancelledUnpaid() {
  const out = [];
  HOLDS.forEach((h, id) => ['setter', 'closer'].forEach(leg => {
    const d = DEALS[id];
    if (cancelledUnpaid(d, leg)) out.push({ d, leg, amt: wouldHavePaid(d, leg), reason: h.reason, at: h.at });
  }));
  return out.sort((a, b) => (b.d.close || '').localeCompare(a.d.close || '') || b.amt - a.amt);
}
/* legs an admin has marked as paid outside the ledger */
function allSettled() {
  const out = [];
  HOLDS.forEach((h, id) => ['setter', 'closer'].forEach(leg => {
    if (h[leg] === 'settled') out.push({ d: DEALS[id], leg, amt: legAmt(DEALS[id], leg),
      reason: h.reason, at: h[leg + 'PaidAt'] || h.at, by: h.by, run: h[leg + 'Paid'] || SETTLED_PRE });
  }));
  return out.sort((a, b) => b.amt - a.amt);
}
const settledLabel = run => run === SETTLED_PRE ? 'before the ledger started' : 'the ' + dshort(run) + ' run';
/* a hold the CRM placed carries Odoo as its actor rather than a person */
const CRM_ACTOR = 'Odoo';
const byLabel = by => by === CRM_ACTOR ? 'by the CRM' : 'by ' + esc(by);
/* Legs the CRM held whose job has since moved off Hold Production. The server
   works out which those are; releasing stays a decision somebody makes, so a
   stage corrected in Odoo never pays anybody on its own. */
function crmReady() {
  const out = [];
  (D.crmReady || []).forEach(x => {
    const d = DEALS.find(y => y.opp === x.opp && y.close === x.close);
    if (!d) return;
    (x.legs || []).forEach(leg => {
      if (legState(d, leg) !== 'held' || cancelledUnpaid(d, leg)) return;
      out.push({ d: d, leg: leg, amt: legAmt(d, leg), stage: x.stage });
    });
  });
  return out.sort((a, b) => b.amt - a.amt);
}
/* Only runs that have already frozen can be chosen: naming the open run would
   just be a release, and that button is right beside this one. */
const settleRuns = () => RUNDATES2.filter(r => isApproved(r)).slice().sort().reverse().slice(0, 16);
function settleRunPicker(id) {
  return `<select class="pick" id="${id}" aria-label="Payroll cycle it was paid in">
    ${settleRuns().map(r => `<option value="${r}">${dshort(r)} run</option>`).join('')}
    <option value="${SETTLED_PRE}">Before the ledger started</option></select>`;
}
/* Holds are records in the dataset, matched to a deal by opportunity and closing
   date rather than by position, so a scoped payload holds exactly the same legs
   the full dataset does. */
(D.holds || []).forEach(h => {
  const d = DEALS.find(x => x.opp === h.opp && x.close === h.close);
  if (!d) return;                       /* the deal is outside this person's scope */
  (h.legs || []).forEach(leg => setHold(d.id, leg, 'held', h.reason));
  const rec = HOLDS.get(d.id);
  if (rec) rec.seeded = true;      /* has always been held; not placed on a date */
});

/* ===========================================================================
   Saving what an admin does
   ---------------------------------------------------------------------------
   Holds, releases, adjustments, change orders and freezing a run are not edits
   to state in this tab: each is an event posted to the server and stored. The
   screen applies the change straight away so it feels immediate, then confirms.
   If the server refuses - not an admin, run already frozen, deal not in the
   ledger - the change is rolled back and the reason is shown. The server is the
   authority; this page is a view of it.
   =========================================================================== */
function dealKey(d) { return d.opp + '|' + d.close; }
const DEAL_BY_KEY = new Map(DEALS.map(d => [dealKey(d), d]));
let SAVING = 0;

function toast(msg, bad) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast'; el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className = 'toast on' + (bad ? ' bad' : '');
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.className = 'toast'; }, bad ? 6000 : 2600);
}

/* post one event. `undo` puts the screen back if the server says no. */
function save(kind, target, payload, undo) {
  if (!LIVE) return Promise.resolve(null);      /* standalone prototype: nothing to save to */
  SAVING++;
  return fetch('/commissions/events', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind: kind, target: target, payload: payload || {} })
  })
    .then(r => r.json().catch(() => ({})).then(b => {
      if (!r.ok) throw new Error(b.error || ('Refused (' + r.status + ')'));
      return b.event;
    }))
    .catch(e => {
      if (undo) undo();
      toast(e.message === 'Failed to fetch'
        ? 'No connection - that change was not saved.' : e.message, true);
      render();
      return null;
    })
    .then(v => { SAVING--; return v; });
}

/* replay the stored events over the seeded state, oldest first */
function applyEvents(events) {
  (events || []).forEach(e => {
    const p = e.payload || {};
    if (e.kind === 'run.freeze' || e.kind === 'deal.adder') return;   /* read in the first pass */
    if (e.kind === 'adjustment') {
      ADJ.push({ id: 'e' + e.id, who: e.target, kind: p.type, label: p.note || p.type,
        note: 'Added ' + dshort(String(e.at).slice(0, 10)) + ' by ' + e.actor,
        amount: adjSign(p.type) * Math.abs(+p.amount || 0), run: p.run });
      return;
    }
    if (e.kind === 'adjustment.remove') {
      const i = ADJ.findIndex(a => a.id === 'e' + e.target);
      if (i >= 0) ADJ.splice(i, 1);
      return;
    }
    /* moved to a later run: the entry keeps its identity and its history, it
       just lands in a different cycle. Replaying in order means the last move
       wins, and moving it back is another move rather than an undo. */
    if (e.kind === 'adjustment.move') {
      const a = ADJ.find(x => x.id === 'e' + e.target || x.key === e.target);
      if (a && p.run) {
        a.movedFrom = a.movedFrom || a.run;
        a.run = p.run;
        a.movedBy = e.actor;
        a.movedAt = String(e.at).slice(0, 10);
      }
      return;
    }
    if (e.kind === 'plan.schedule') {
      if (p.rates && p.recruit && p.summer && e.target) {
        dropPlan(e.target);                    /* a re-schedule replaces the old one */
        addPlan({ from: e.target, rates: p.rates, recruit: p.recruit, summer: p.summer,
          note: p.note || '', by: e.actor, at: String(e.at).slice(0, 10) });
      }
      return;
    }
    if (e.kind === 'plan.cancel') { dropPlan(e.target); return; }
    const d = DEAL_BY_KEY.get(e.target);
    if (!d) return;                              /* outside this person's scope */
    if (e.kind === 'hold') setHold(d.id, p.leg, 'held', p.reason, e.actor, String(e.at).slice(0, 10));
    if (e.kind === 'release') setHold(d.id, p.leg, 'released', '', e.actor, String(e.at).slice(0, 10), null, Date.parse(e.at));
    if (e.kind === 'hold.settle') setHold(d.id, p.leg, 'settled', p.reason, e.actor,
      String(e.at).slice(0, 10), p.run || SETTLED_PRE);
    /* reopening restores the hold; the date it was first placed still stands */
    if (e.kind === 'hold.reopen') setHold(d.id, p.leg, 'held', p.reason, e.actor, null);
    /* Correcting the reason on a hold that is already in place. Its own event
       kind rather than another hold: replaying a hold would re-date it, and the
       date a hold was placed is what decides which runs it ever bore on. */
    if (e.kind === 'hold.reason') {
      const rec = HOLDS.get(d.id);
      if (rec && p.reason) { rec.reason = p.reason; rec.reasonBy = e.actor;
        rec.reasonAt = String(e.at).slice(0, 10); }
    }
    if (e.kind === 'changeorder.apply') applyCO(d.id, 'applied', null, Date.parse(e.at));
    if (e.kind === 'changeorder.settle') applyCO(d.id, 'settled', p.run || SETTLED_PRE);
    if (e.kind === 'changeorder.decline') applyCO(d.id, 'declined');
    if (e.kind === 'changeorder.undo') applyCO(d.id, 'pending');
  });
}
/* Freezes and adder deductions are read first: between them they settle what
   every deal is worth for commission, and a change order cannot be worked out
   before that is known. Replayed in order, so the last deduction on a deal is
   the one that stands and putting an adder back is another event rather than
   an undo. */
function captureFreezes(events) {
  (events || []).forEach(e => {
    if (e.kind === 'deal.adder') {
      const p = e.payload || {}, n = Math.abs(+p.count || 0);
      if (!n) ADDER_OFF.delete(e.target);
      else ADDER_OFF.set(e.target, { count: n, reason: p.reason || '',
        at: String(e.at).slice(0, 10), by: e.actor });
      return;
    }
    if (e.kind !== 'run.freeze') return;
    FROZEN.add(e.target);
    const fms = Date.parse(e.at);
    if (!isNaN(fms) && !FROZEN_AT.has(e.target)) FROZEN_AT.set(e.target, fms);
    const b = (e.payload || {}).basis;
    if (b && typeof b === 'object') {
      Object.keys(b).forEach(k => { if (!CAPTURED.has(k)) CAPTURED.set(k, +b[k]); });
    }
    /* what each closer's quarterly adder balance was when the run that paid it
       froze. Without this a deduction months later would quietly restate a
       quarter that has already gone out. */
    const so = (e.payload || {}).summerOut;
    if (Array.isArray(so) && !SUMMER_OUT.has(e.target)) SUMMER_OUT.set(e.target, new Set(so));
    const ad = (e.payload || {}).adders;
    if (ad && typeof ad === 'object') {
      Object.keys(ad).forEach(k => { if (!ADDER_PIN.has(k)) ADDER_PIN.set(k, +ad[k]); });
    }
  });
}
/* An adjustment entered in the dashboard is an event and is addressed by its
   event id. One that came in with the dataset has no event, so it is addressed
   by what it IS - who, the run it arrived in, the amount and the reason - the
   same way a seeded hold is matched by opportunity and closing date rather than
   by its position in a list. The key is fixed here, before any move is replayed,
   so moving an entry twice cannot make it unfindable. */
function adjKeyOf(a) {
  return 'k:' + [a.who, a.run, a.amount, a.kind, a.label]
    .join('~').replace(/[\r\n]+/g, ' ').slice(0, 180);
}
const adjKey = a => String(a.id).charAt(0) === 'e' ? String(a.id).slice(1) : a.key;
ADJ.forEach(a => { if (!a.key) a.key = adjKeyOf(a); });

/* Odoo was unreachable and these came from cache. Say so plainly rather than
   letting someone freeze a run against holds that may have moved since. */
if (D.eventsStale) {
  addEventListener('DOMContentLoaded', () => {});
  setTimeout(() => {
    if (!view.querySelector('.note.stalewarn')) {
      view.insertAdjacentHTML('afterbegin', '<div class="note crit stalewarn">'
        + '<span class="tag">Odoo not responding</span> Holds, adjustments and change orders are '
        + 'showing as they were the last time Odoo answered. Anything entered in the meantime is '
        + 'not here yet, and new changes cannot be saved. Reload in a minute.</div>');
    }
  }, 0);
}

function runSheet(date) {
  const run = RUNS.find(r => r.date === date) || { date, deals: [] };
  const bm = BONUS_RUN.get(date);
  const m = new Map();
  const touch = n => {
    if (!m.has(n)) m.set(n, { name: n, setter: 0, closer: 0, recruit: 0, override: 0, adj: 0,
      released: 0, heldBack: 0, outside: 0, co: 0, summer: 0, deals: [], bonusLines: [], holds: [],
      outsideLines: [], coLines: [], summerLines: [], legLines: [] });
    return m.get(n);
  };
  const consider = run.deals.slice();
  HOLDS.forEach((h, id) => { const d = DEALS[id]; if (d && consider.indexOf(d) < 0) consider.push(d); });
  const held = [];
  consider.forEach(d => ['setter', 'closer'].forEach(leg => {
    const amt = legAmtFor(d, leg, date);
    if (!amt) return;
    /* a hold placed after this run froze leaves it exactly as it paid */
    const applies = holdAppliesTo(d.id, date);
    const st = applies ? legState(d, leg) : 'pay';
    if (st === 'held') {
      if (d.run === date) {
        const r = touch(legWho(d, leg));
        r.heldBack += amt; r.holds.push({ d, leg, amt });
        held.push({ d, leg, amt, who: legWho(d, leg), reason: (HOLDS.get(d.id) || {}).reason });
      }
      return;
    }
    /* Paid outside the ledger. It is reported against the run it was paid in but
       never added to that run's total: a frozen run keeps the figures it went out
       with, and this money never passed through the ledger to begin with. */
    if (st === 'settled') {
      if (legPaidRun(d, leg) === date) {
        const r = touch(legWho(d, leg));
        r.outside += amt;
        r.outsideLines.push({ d, leg, amt, by: (HOLDS.get(d.id) || {}).by });
      }
      return;
    }
    if ((applies ? legRun(d, leg) : d.run) !== date) return;
    const r = touch(legWho(d, leg));
    if (leg === 'setter') r.setter += amt; else r.closer += amt;
    if (st === 'released') r.released += amt;
    /* the exact line that was paid, captured where it is paid rather than
       worked out again later from the deal - a held or settled leg never
       reaches here, so the export cannot disagree with the run */
    r.legLines.push({ d: d, leg: leg, amt: amt, basis: basisForRun(d, date), released: st === 'released' });
    if (r.deals.indexOf(d) < 0) r.deals.push(d);
  }));
  if (bm) {
    if (SHOW_RECRUIT) (PRE_RECRUIT ? preRecruit(bm) : recruitRun(bm, S.strictYear)).forEach(x => {
      const r = touch(x.name); r.recruit += x.total;
      x.lines.forEach(l => r.bonusLines.push(l));
    });
    overrideByPerson(bm).forEach(x => { touch(x.name).override += x.amount; });
  }
  /* summer weekly bonus for every month that pays in this run */
  summerMonthsFor(date).forEach(m => {
    summerWeeks(m).forEach(x => {
      if (!x.total) return;
      const r = touch(x.name); r.summer += x.total;
      x.weeks.filter(w => w.qualifying).forEach(w =>
        r.summerLines.push({ month: m, week: w.week, count: w.count, value: w.value, rate: w.rate,
          amt: w.amount, base: w.base, baseRate: w.baseRate, effective: w.effective,
          dealIds: w.deals.map(d => d.id) }));
    });
  });
  /* change orders on runs that already went out are trued up here */
  coApplied().forEach(x => {
    const eff = coEffect(x.d); if (!eff) return;
    if (x.co.commRun === date) {
      if (eff.setter) { const r = touch(x.d.canvasser); r.co += eff.setter;
        r.coLines.push({ d: x.d, what: 'Setter commission', amt: eff.setter }); }
      if (eff.closer) { const r = touch(x.d.closer); r.co += eff.closer;
        r.coLines.push({ d: x.d, what: 'Closer commission', amt: eff.closer }); }
    }
    if (x.co.bonusRun === date) {
      eff.recruit.forEach(l => { const r = touch(l.to); r.co += l.amt;
        r.coLines.push({ d: x.d, what: 'Recruiting ' + l.lvl + ' on ' + l.on, amt: l.amt }); });
      eff.override.forEach(l => { const r = touch(l.to); r.co += l.amt;
        r.coLines.push({ d: x.d, what: 'Override ' + l.region, amt: l.amt }); });
    }
    if (x.co.summerRun === date && eff.summer) {
      const r = touch(eff.summer.to); r.co += eff.summer.amt;
      r.coLines.push({ d: x.d, what: 'Summer weekly bonus', amt: eff.summer.amt });
    }
  });
  ADJ.filter(a => a.run === date).forEach(a => { touch(a.who).adj += a.amount; });
  const rows = [...m.values()].map(r => {
    r.commission = r.setter + r.closer;
    r.bonus = r.recruit + r.override + r.summer;
    r.total = r.commission + r.bonus + r.adj + r.co;
    return r;
  }).filter(r => Math.abs(r.total) > 0.004 || r.heldBack > 0.004 || r.outside > 0.004)
    .sort((a, b) => b.total - a.total);
  return { date, bonusMonth: bm, deals: run.deals, rows,
    state: runStatus(date), held,
    withheld: held.reduce((s, h) => s + h.amt, 0),
    outside: rows.reduce((s, r) => s + r.outside, 0),
    total: rows.reduce((s, r) => s + r.total, 0) };
}
const sheetCache = new Map();
function sheet(date) { if (!sheetCache.has(date)) sheetCache.set(date, runSheet(date)); return sheetCache.get(date); }

/* --- the tabs for one run ------------------------------------------------- */
const H = t => ({ t: t, b: true });
const legName = leg => leg === 'setter' ? 'Setter' : 'Closer';
/* On a self-generated deal the same person set it and closed it, so two lines
   describing one job read as two jobs on their statement. They become a single
   line carrying both legs, with the split kept in the note - payroll still
   needs to see how the figure was reached, it just should not look like two
   sales. Only legs that actually paid are merged: if one of them is on hold,
   the line stands alone and says which leg it is. */
function mergeSelfGen(lines) {
  const out = [], seen = new Map();
  lines.forEach(l => {
    if (!l.d.selfGen) { out.push(l); return; }
    const k = l.d.id + '|' + l.kind;
    const first = seen.get(k);
    if (!first) { seen.set(k, l); out.push(l); return; }
    /* snapshot the first leg before it is rewritten, or the note ends up
       describing the merged line instead of the two legs that made it */
    if (!first.legs) first.legs = [{ what: first.what, amt: first.amt }];
    first.legs.push({ what: l.what, amt: l.amt });
    first.amt += l.amt;
    first.what = 'Self-gen';
    const extra = [first.extraNote, l.note].filter(Boolean).join(' \u00b7 ');
    first.note = 'Set and closed by the same person \u00b7 '
      + first.legs.map(x => x.what.toLowerCase() + ' ' + fmt(x.amt)).join(' + ')
      + (extra ? ' \u00b7 ' + extra : '');
  });
  return out;
}
/* every line of money that traces to a single account, for one person */
function accountLines(r, date) {
  const out = [];
  r.legLines.forEach(l => out.push({ kind: 'Commission', d: l.d, what: legName(l.leg),
    basis: l.basis, amt: l.amt, note: l.released ? 'Released from an earlier run' : '',
    extraNote: l.released ? 'Released from an earlier run' : '' }));
  r.coLines.forEach(l => { const cx = (CO.get(l.d.id) || {}).cancelled;
    out.push({ kind: cx ? 'Cancellation' : 'Change order', d: l.d, what: l.what,
    basis: comBase(l.d), amt: l.amt, note: cx ? 'Job cancelled after it was paid: clawed back' : 'Contract value moved after it was paid' }); });
  r.summerLines.forEach(l => l.dealIds.forEach(id => {
    const d = DEALS[id];
    out.push({ kind: 'Summer bonus', d: d, what: 'Setter, +' + pct(l.rate),
      basis: comBase(d), amt: comBase(d) * l.rate,
      note: l.count + ' deals set in the week of ' + dshort(l.week) });
  }));
  /* oldest first: a statement reads as the week happened, and the run's own
     closing window runs the same way */
  return mergeSelfGen(out)
    .sort((a, b) => (a.d.close || '').localeCompare(b.d.close || '') || b.amt - a.amt);
}
const ACC_HEAD = ['Account', 'Team', 'Closed', 'Earned as', 'Contract value', 'Paid on', 'Amount', 'Note'];
/* Commission being withheld. Not payable, and deliberately not folded into any
   total - but the first question a rep asks when their cheque is light, so the
   accounts it is sitting on belong in the file payroll is holding. */
const HELD_HEAD = ['Account', 'Team', 'Closed', 'Leg', 'Reason', 'Held since', 'Placed by',
  'Would have paid in', 'Withheld'];
function heldLines(name) {
  return allHolds()
    .filter(h => !name || legWho(h.d, h.leg) === name)
    .filter(h => scopeName(legWho(h.d, h.leg)))
    .map(h => {
      const rec = HOLDS.get(h.d.id) || {};
      return { d: h.d, leg: h.leg, amt: h.amt, who: legWho(h.d, h.leg),
        reason: h.reason || 'No reason given',
        at: rec.seeded || !rec.at ? '' : rec.at,
        by: rec.seeded ? 'Carried in from the workbook' : (rec.by === CRM_ACTOR ? 'The CRM' : rec.by || '') };
    });
}
const heldRow = h => [h.d.opp, h.d.team || '', h.d.close || '',
  legName(h.leg), h.reason, h.at || '', h.by || '', dshort(h.d.run), money(h.amt)];
const HELD_W = [40, 16, 12, 10, 30, 12, 26, 18, 13];
const accRow = l => [l.d.opp, l.d.team || '', l.d.close || '', l.kind + ' - ' + l.what,
  money(l.d.value), money(l.basis), money(l.amt), l.note || ''];
const ACC_W = [40, 16, 12, 26, 15, 15, 13, 40];

function runBook(date) {
  const sh = sheet(date);
  const sheets = [];

  /* 1. what payroll pays */
  const sum = [['Pay run', 'Person', 'Team', 'Role', 'Setter commission', 'Closer commission',
    'Commission', 'Recruiting', 'Override', 'Summer bonus', 'Bonuses', 'Change orders',
    'Adjustments', 'Total', 'Held back (not paid)', 'Paid outside the ledger (not paid)'].map(H)];
  if (!SHOW_RECRUIT) sum[0].splice(7, 1);
  sh.rows.forEach(r => {
    const e = byName.get(r.name) || {};
    const row = [date, r.name, e.team || '', e.job || '',
      money(r.setter), money(r.closer), money(r.commission),
      money(r.recruit), money(r.override), money(r.summer), money(r.bonus),
      money(r.co), money(r.adj), money(r.total), money(r.heldBack), money(r.outside)];
    if (!SHOW_RECRUIT) row.splice(7, 1);
    sum.push(row);
  });
  sheets.push({ name: 'Summary', rows: sum,
    widths: [11, 24, 16, 24, 15, 15, 13, 12, 12, 13, 12, 13, 13, 13, 16, 20] });

  /* 2. every account, everyone - the tab you sort and filter */
  const acc = [['Person'].concat(ACC_HEAD).map(H)];
  sh.rows.forEach(r => accountLines(r, date).forEach(l => acc.push([r.name].concat(accRow(l)))));
  sheets.push({ name: 'Accounts', rows: acc, widths: [24].concat(ACC_W) });

  /* 3. money that does not trace to one account. Recruiting (when shown) is a share of what
        a recruit produced across all their deals, and the override a share of a
        whole region - neither splits per account without inventing a figure, so
        each is shown against the source it actually came from. */
  const bon = [['Person', 'Bonus', 'Source', 'Amount'].map(H)];
  sh.rows.forEach(r => {
    r.bonusLines.slice().sort((a, b) => b.amt - a.amt).forEach(l => bon.push([r.name,
      l.lvl === 'l1' ? 'Recruiting level 1' : l.lvl === 'l2' ? 'Recruiting level 2' : 'Recruiting special 2%',
      'Production of ' + l.from, money(l.amt)]));
    if (r.override) bon.push([r.name, 'Override',
      'Region production' + (sh.bonusMonth ? ' for ' + monLabel(sh.bonusMonth) : ''), money(r.override)]);
  });
  if (bon.length > 1) sheets.push({ name: 'Bonuses', rows: bon, widths: [24, 24, 42, 13] });

  /* 4. adjustments, with the reason that shows on the statement */
  const adj = [['Person', 'Type', 'Reason', 'Amount'].map(H)];
  ADJ.filter(a => a.run === date).forEach(a => adj.push([a.who, a.kind,
    a.label + (a.note ? ' - ' + a.note : '') + (a.movedFrom ? ' (moved from the ' + dshort(a.movedFrom) + ' run)' : ''),
    money(a.amount)]));
  if (adj.length > 1) sheets.push({ name: 'Adjustments', rows: adj, widths: [24, 22, 60, 13] });

  /* 5. what is being withheld, and on which accounts */
  const held = heldLines(null);
  if (held.length) {
    const rows = [[H('Withheld commission'), H(dshort(date) + ' run')],
      ['Every leg on hold across the ledger, not only this run. None of it is payable, and none of it '
       + 'is counted in any total in this workbook.'],
      [],
      ['Person'].concat(HELD_HEAD).map(H)];
    held.slice().sort((a, b) => a.who.localeCompare(b.who) || b.amt - a.amt)
      .forEach(h => rows.push([h.who].concat(heldRow(h))));
    rows.push([]);
    rows.push([H('Withheld in total'), '', '', '', '', '', '', '', H('Not payable'),
      money(held.reduce((a, h) => a + h.amt, 0))]);
    sheets.push({ name: 'Withheld', rows: rows, widths: [24].concat(HELD_W) });
  }

  /* 6. one tab per person - the page you can hand to the rep it belongs to */
  sh.rows.forEach(r => {
    const lines = accountLines(r, date);
    if (!lines.length && !heldLines(r.name).length) return;
    const rows = [[H(r.name), H(dshort(date) + ' run')], []];
    rows.push(ACC_HEAD.map(H));
    lines.forEach(l => rows.push(accRow(l)));
    rows.push([]);
    rows.push([H('Accounts'), '', '', '', '', H('Total'), money(lines.reduce((a, l) => a + l.amt, 0))]);
    if (r.bonus) rows.push(['Bonuses (not tied to one account)', '', '', '', '', '', money(r.bonus)]);
    if (r.adj) rows.push(['Adjustments', '', '', '', '', '', money(r.adj)]);
    rows.push([H('Paid this run'), '', '', '', '', '', money(r.total)]);
    if (r.heldBack) rows.push(['Held back - not paid', '', '', '', '', '', money(r.heldBack)]);
    if (r.outside) rows.push(['Paid outside the ledger - not paid here', '', '', '', '', '', money(r.outside)]);
    /* the accounts behind that held-back figure, named rather than left as a total */
    const mine = heldLines(r.name);
    if (mine.length) {
      rows.push([]);
      rows.push([H('Withheld - which accounts')]);
      rows.push(HELD_HEAD.map(H));
      mine.slice().sort((a, b) => b.amt - a.amt).forEach(h => rows.push(heldRow(h)));
      rows.push(['', '', '', '', '', '', '', 'Withheld in total',
        money(mine.reduce((a, h) => a + h.amt, 0))]);
    }
    sheets.push({ name: r.name, rows: rows, widths: ACC_W });
  });
  return sheets;
}
/* ---- the payroll export ----------------------------------------------------
   One model, two files. runBook() builds the run as a list of sections; a
   section is a title, a header row and its rows. CSV is what payroll imports -
   flat, one row per person, nothing clever. HTML is what people read: every
   section, including the accounts each figure came from, and a page per person
   you can hand over. Both are written here, so neither depends on a library
   loaded from somebody else's server.                                      */
/* a cell is text, a number, or money. Money is rounded to the cent on the way
   in, not merely displayed to two places: somebody is paid from this, so every
   figure has to be an amount that can actually be paid. Each person's total
   matches their statement exactly; a run total can therefore sit a cent or two
   from the dashboard's, which adds the unrounded figures and rounds once. */
const num = v => ({ n: +v || 0 });
const money = v => ({ n: Math.round((+v || 0) * 100) / 100, money: true });
const cellText = c => c == null ? '' : (typeof c === 'object' ? ('n' in c ? c.n : c.t) : c);
const cellNum = c => c && typeof c === 'object' && 'n' in c;

/* --- CSV: the summary alone, because an importer wants one table --------- */
function csvCell(v) {
  const t = String(v == null ? '' : v);
  return /[",\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
}
function runCsv(date) {
  const sum = runBook(date).find(s => s.name === 'Summary');
  const rows = sum.rows.map(r => r.map(c => {
    const v = cellText(c);
    return csvCell(cellNum(c) ? (+v).toFixed(2) : v);
  }).join(','));
  /* a byte order mark so Excel opens it as UTF-8 rather than mangling a name */
  return '\uFEFF' + rows.join('\r\n') + '\r\n';
}

/* --- HTML: the run as a document -----------------------------------------
   Not the spreadsheet rendered in a browser. A sixteen-column matrix is the
   right shape for the workbook and the wrong shape for a page: it can only be
   read by scrolling sideways, which is no way to read anything. So the report
   carries few columns and spends them well - a person, what they earned it on,
   what it came to - and the full split lives on that person's own section and
   in the export payroll imports. Nothing here scrolls horizontally, at any
   width, by construction rather than by luck.                             */
const PAY_CSS = `
:root{--paper:#FCFCFD;--surface:#F5F6FA;--sunken:#EDEFF5;--ink:#14161F;--soft:#4A4F63;
--faint:#7B8098;--rule:#E3E5ED;--rule-soft:#EDEFF4;--crit:#A5352A;--good:#1C7355;
--accent:#4B4ACF;
--display:'Familjen Grotesk','Helvetica Neue',Arial,sans-serif;
--body:'Newsreader',Georgia,'Times New Roman',serif;
--mono:'JetBrains Mono',ui-monospace,'SF Mono',Menlo,monospace}
@media (prefers-color-scheme:dark){:root{--paper:#101218;--surface:#191C24;--sunken:#1F222C;
--ink:#E9EAEF;--soft:#A8ADC0;--faint:#767C92;--rule:#2A2E3A;--rule-soft:#22252F;
--crit:#E28A7C;--good:#6FBF9B;--accent:#9C9BF0}}
*{box-sizing:border-box}
html,body{max-width:100%;overflow-x:hidden}
body{background:var(--paper);color:var(--ink);font-family:var(--body);font-size:16px;
line-height:1.5;margin:0;-webkit-font-smoothing:antialiased}
.wrap{max-width:900px;margin:0 auto;padding:44px 20px 80px;display:flex;
flex-direction:column;gap:34px}
.eyebrow{font-family:var(--mono);font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;
color:var(--faint);margin:0 0 12px}
h1{font-family:var(--display);font-weight:700;font-size:clamp(28px,5vw,42px);line-height:1.05;
letter-spacing:-.02em;margin:0 0 12px;text-wrap:balance}
.standfirst{font-size:17.5px;color:var(--soft);margin:0;max-width:62ch}
h2{font-family:var(--display);font-weight:600;font-size:22px;letter-spacing:-.015em;
margin:0 0 6px;padding-top:22px;border-top:2px solid var(--ink)}
.note{font-size:15px;color:var(--soft);margin:0 0 18px;max-width:70ch}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1px;
background:var(--rule);border:1px solid var(--rule)}
.fig{background:var(--paper);padding:16px 18px}
.fig .k{display:block;font-family:var(--mono);font-size:10px;letter-spacing:.1em;
text-transform:uppercase;color:var(--faint);margin-bottom:7px}
.fig b{font-family:var(--mono);font-size:23px;font-weight:700;font-variant-numeric:tabular-nums;
display:block;letter-spacing:-.02em;overflow-wrap:anywhere}
.nav{display:flex;flex-wrap:wrap;gap:8px}
.nav a{font-family:var(--mono);font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;
text-decoration:none;color:var(--soft);border:1px solid var(--rule);padding:7px 12px}
.nav a:hover{color:var(--ink);border-color:var(--faint)}
table{border-collapse:collapse;width:100%;font-size:15px;table-layout:auto}
th{font-family:var(--display);font-weight:600;font-size:10px;letter-spacing:.07em;
text-transform:uppercase;text-align:left;color:var(--faint);
border-bottom:1.5px solid var(--rule);padding:0 14px 8px 0;vertical-align:bottom}
td{border-bottom:1px solid var(--rule-soft);padding:11px 14px 11px 0;vertical-align:top;
overflow-wrap:anywhere}
th:last-child,td:last-child{padding-right:0}
th.n,td.n{text-align:right;font-family:var(--mono);font-variant-numeric:tabular-nums;
white-space:nowrap}
td .v{display:block}
td .sub{display:block;font-family:var(--mono);font-size:11px;color:var(--faint);
margin-top:3px;letter-spacing:.02em}
td.neg{color:var(--crit)}
td.zero{color:var(--faint)}
tr.total td{border-top:1.5px solid var(--rule);border-bottom:none;font-weight:700;
padding-top:12px}
.person{border:1px solid var(--rule);background:var(--surface);padding:18px 20px;
display:flex;flex-direction:column;gap:12px;break-inside:avoid}
.people{display:flex;flex-direction:column;gap:14px}
.phead{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}
.person h3{font-family:var(--display);font-weight:600;font-size:17px;margin:0}
.person .who{font-family:var(--mono);font-size:11px;color:var(--faint);margin:4px 0 0}
.paid{font-family:var(--mono);font-size:19px;font-weight:700;font-variant-numeric:tabular-nums}
.flag{font-family:var(--mono);font-size:11px;color:var(--crit)}
.foot{border-top:1px solid var(--rule);padding-top:16px;font-family:var(--mono);
font-size:11px;color:var(--faint);line-height:1.8}
.empty{color:var(--faint);font-size:15px;margin:0}
@media(max-width:620px){
  .wrap{padding:28px 16px 56px}
  .person{padding:14px}
  table,tbody,tr,td{display:block;width:100%}
  thead{display:none}
  tr{border-bottom:1px solid var(--rule);padding:10px 0}
  tr:last-child{border-bottom:none}
  td{border:none;padding:3px 0;display:flex;align-items:baseline;gap:14px}
  td:before{content:attr(data-l);font-family:var(--display);font-size:10px;
    letter-spacing:.07em;text-transform:uppercase;color:var(--faint);
    flex:0 0 8.5em;padding-top:2px}
  td .v{flex:1 1 auto;min-width:0;text-align:right}
  td.zero{display:none}
  td:empty{display:none}
  tr.total td{border-top:none}
  tr.total td:first-child .v{text-align:right}
}
@media print{body{background:#fff}.person{break-inside:avoid}h2{break-after:avoid}
  .nav{display:none}}`;

/* a cell: plain text, text with a quieter second line, or money */
const T = (t, sub) => ({ t: t, sub: sub || '' });
const M = v => ({ m: +v || 0 });
const isM = c => c && typeof c === 'object' && 'm' in c;

function cellHtml(c) {
  if (isM(c)) {
    const zero = Math.abs(c.m) < 0.005;
    return { cls: 'n' + (zero ? ' zero' : (c.m < -0.004 ? ' neg' : '')),
      html: `<span class="v">${zero ? '&mdash;' : fmt(c.m)}</span>` };
  }
  const o = typeof c === 'object' ? c : { t: c, sub: '' };
  return { cls: '', html: `<span class="v">${esc(o.t == null ? '' : o.t)}`
    + (o.sub ? `<span class="sub">${esc(o.sub)}</span>` : '') + '</span>' };
}
/* head: [{t, n}] - n marks a money column so the label right-aligns with it */
function table(head, rows, total) {
  if (!rows.length) return '';
  const row = (cells, cls) => '<tr' + (cls ? ` class="${cls}"` : '') + '>'
    + cells.map((c, i) => {
      const r = cellHtml(c);
      return `<td class="${r.cls}" data-l="${esc(head[i] ? head[i].t : '')}">${r.html}</td>`;
    }).join('') + '</tr>';
  return `<table>
    <thead><tr>${head.map(h => `<th class="${h.n ? 'n' : ''}">${esc(h.t)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => row(r)).join('')}${total ? row(total, 'total') : ''}</tbody>
  </table>`;
}

function runHtml(date) {
  const sh = sheet(date);
  const rows = sh.rows;
  const withheld = heldLines(null);
  const withheldTotal = withheld.reduce((a, h) => a + h.amt, 0);
  const sum = k => rows.reduce((a, r) => a + r[k], 0);

  /* --- what each person is paid, in four columns rather than sixteen --- */
  const summary = table(
    [{ t: 'Person' }, { t: 'Commission', n: true }, { t: 'Bonuses', n: true },
     { t: 'Adjustments', n: true }, { t: 'Total', n: true }],
    rows.map(r => {
      const e = byName.get(r.name) || {};
      const flags = [r.heldBack ? fmt0(r.heldBack) + ' held back' : '',
        r.outside ? fmt0(r.outside) + ' paid outside' : ''].filter(Boolean).join(' \u00b7 ');
      return [T(r.name, [e.team, flags].filter(Boolean).join(' \u00b7 ')),
        M(r.commission), M(r.bonus + r.summer * 0), M(r.adj + r.co), M(r.total)];
    }),
    [T(rows.length + (rows.length === 1 ? ' person' : ' people')),
     M(sum('commission')), M(sum('bonus')), M(sum('adj') + sum('co')), M(sum('total'))]);

  /* --- every account, everyone --- */
  const accRows = [];
  rows.forEach(r => accountLines(r, date).forEach(l => accRows.push([
    T(r.name), T(l.d.opp, [l.d.team, dshort(l.d.close)].filter(Boolean).join(' \u00b7 ')),
    T(l.kind === 'Commission' ? l.what : l.kind + ' \u00b7 ' + l.what, l.note || ''),
    M(l.amt)])));
  const accounts = table(
    [{ t: 'Person' }, { t: 'Account' }, { t: 'Earned as' }, { t: 'Amount', n: true }],
    accRows, [T('All accounts'), T(''), T(''), M(accRows.reduce((a, x) => a + x[3].m, 0))]);

  /* --- bonuses, which do not trace to one account --- */
  const bonRows = [];
  rows.forEach(r => {
    r.bonusLines.slice().sort((a, b) => b.amt - a.amt).forEach(l => bonRows.push([
      T(r.name), T(l.lvl === 'l1' ? 'Recruiting level 1' : l.lvl === 'l2' ? 'Recruiting level 2'
        : 'Recruiting special 2%', 'on the production of ' + l.from), M(l.amt)]));
    if (r.override) bonRows.push([T(r.name), T('Override',
      'region production' + (sh.bonusMonth ? ' for ' + monLabel(sh.bonusMonth) : '')), M(r.override)]);
    if (r.summer) bonRows.push([T(r.name), T('Summer bonus', 'weeks with two or more set'), M(r.summer)]);
  });
  const bonuses = table([{ t: 'Person' }, { t: 'Bonus' }, { t: 'Amount', n: true }],
    bonRows, bonRows.length ? [T('All bonuses'), T(''), M(bonRows.reduce((a, x) => a + x[2].m, 0))] : null);

  /* --- adjustments --- */
  const adjRows = ADJ.filter(a => a.run === date && scopeName(a.who)).map(a => [
    T(a.who), T(a.kind, [a.label, a.note, a.movedFrom ? 'moved from the ' + dshort(a.movedFrom) + ' run' : '']
      .filter(Boolean).join(' \u00b7 ')), M(a.amount)]);
  const adjustments = table([{ t: 'Person' }, { t: 'Adjustment' }, { t: 'Amount', n: true }],
    adjRows, adjRows.length ? [T('Net'), T(''), M(adjRows.reduce((a, x) => a + x[2].m, 0))] : null);

  /* --- withheld --- */
  const heldRows = withheld.slice().sort((a, b) => a.who.localeCompare(b.who) || b.amt - a.amt)
    .map(h => [T(h.who), T(h.d.opp, [h.d.team, dshort(h.d.close)].filter(Boolean).join(' \u00b7 ')),
      T(legName(h.leg) + ' \u00b7 ' + h.reason,
        [h.by, h.at ? 'since ' + dshort(h.at) : '', 'would have paid in the ' + dshort(h.d.run) + ' run']
          .filter(Boolean).join(' \u00b7 ')), M(h.amt)]);
  const withheldTable = table(
    [{ t: 'Person' }, { t: 'Account' }, { t: 'Why' }, { t: 'Withheld', n: true }],
    heldRows, heldRows.length ? [T('Withheld in total'), T(''), T(''), M(withheldTotal)] : null);

  /* --- one section per person --- */
  const personCard = r => {
    const lines = accountLines(r, date);
    const mine = heldLines(r.name);
    const e = byName.get(r.name) || {};
    if (!lines.length && !mine.length && !r.total) return '';
    const extra = [];
    if (r.bonus) extra.push([T('Bonuses', ifRec('recruiting, override and summer', 'override and summer')), M(r.bonus)]);
    if (r.adj || r.co) extra.push([T('Adjustments and change orders'), M(r.adj + r.co)]);
    return `<article class="person">
      <div class="phead">
        <div><h3>${esc(r.name)}</h3>
          <p class="who">${esc([e.team, e.job].filter(Boolean).join(' \u00b7 ') || 'Not in the employee list')}</p></div>
        <div style="text-align:right">
          <div class="paid">${fmt(r.total)}</div>
          ${r.heldBack ? `<div class="flag">${fmt0(r.heldBack)} held back</div>` : ''}
          ${r.outside ? `<div class="flag">${fmt0(r.outside)} paid outside the ledger</div>` : ''}</div>
      </div>
      ${lines.length ? table([{ t: 'Account' }, { t: 'Earned as' }, { t: 'Amount', n: true }],
        lines.map(l => [T(l.d.opp, [l.d.team, dshort(l.d.close)].filter(Boolean).join(' \u00b7 ')),
          T(l.kind === 'Commission' ? l.what : l.kind + ' \u00b7 ' + l.what, l.note || ''), M(l.amt)]),
        extra.length ? null : [T('Paid this run'), T(''), M(r.total)]) : ''}
      ${extra.length ? table([{ t: '' }, { t: '' }, { t: '', n: true }],
        [[T('Commission on accounts above'), T(''), M(r.commission)]].concat(
          extra.map(x => [x[0], T(''), x[1]])),
        [T('Paid this run'), T(''), M(r.total)]) : ''}
      ${mine.length ? `<p class="note" style="margin:6px 0 0">Withheld &mdash; not paid, and not in the figure above.</p>
        ${table([{ t: 'Account' }, { t: 'Why' }, { t: 'Withheld', n: true }],
          mine.slice().sort((a, b) => b.amt - a.amt).map(h => [
            T(h.d.opp, [h.d.team, dshort(h.d.close)].filter(Boolean).join(' \u00b7 ')),
            T(legName(h.leg) + ' \u00b7 ' + h.reason,
              [h.by, 'would have paid in the ' + dshort(h.d.run) + ' run'].filter(Boolean).join(' \u00b7 ')),
            M(h.amt)]),
          [T('Withheld in total'), T(''), M(mine.reduce((a, h) => a + h.amt, 0))])}` : ''}
    </article>`;
  };

  const sections = [
    { id: 'summary', title: 'Summary', body: summary,
      note: 'What each person is paid this run. The full split by rate is in the CSV and the workbook.' },
    { id: 'bonuses', title: 'Bonuses', body: bonuses,
      note: ifRec('Recruiting is a share of what a recruit produced across all their deals, and the override a share of a whole region, so neither traces to one account.',
        'The override is a share of a whole region, so it does not trace to one account.') },
    { id: 'adjustments', title: 'Adjustments', body: adjustments,
      note: 'Money that is not commission, with the reason that shows on the rep&rsquo;s statement.' },
    { id: 'each-person', title: 'Each person',
      body: `<div class="people">${rows.map(personCard).join('')}</div>`,
      note: 'One section per person, ready to hand over.' },
    { id: 'accounts', title: 'Accounts', body: accounts,
      note: 'Every account each person earned on. A deal they both set and closed is one line, marked self-gen, with the split underneath.' },
    { id: 'withheld', title: 'Withheld', body: withheldTable,
      note: 'Every leg on hold across the ledger, not only this run. None of it is payable, and none of it is counted in any figure above.' }
  ].filter(s => s.body && s.body.indexOf('<t') >= 0 || s.id === 'each-person');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Payroll &middot; ${dshort(date)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500&family=JetBrains+Mono:wght@400;500;700&display=swap">
<style>${PAY_CSS}</style></head><body><div class="wrap">
<header>
  <p class="eyebrow">Vivid Windows &middot; Commission ledger</p>
  <h1>Payroll &middot; ${dshort(date)} run</h1>
  <p class="standfirst">${runStatus(date) === 'open'
    ? 'This run is still open and can change until it freezes on ' + freezeLabel(date) + '.'
    : 'This run is ' + (runStatus(date) === 'paid' ? 'paid' : 'frozen') + ' and will not change.'}
    Covers deals closing ${windowLabel(date)}.</p>
</header>
<section><div class="figs">
  <div class="fig"><span class="k">Payable</span><b>${fmt(sh.total)}</b></div>
  <div class="fig"><span class="k">People</span><b>${rows.length}</b></div>
  <div class="fig"><span class="k">Deals</span><b>${sh.deals.length}</b></div>
  ${withheldTotal ? `<div class="fig"><span class="k">Withheld</span>
    <b style="color:var(--crit)">${fmt(withheldTotal)}</b></div>` : ''}
</div></section>
<nav class="nav">${sections.map(s => `<a href="#s-${s.id}">${esc(s.title)}</a>`).join('')}</nav>
${sections.map(s => `<section id="s-${s.id}"><h2>${esc(s.title)}</h2>
  ${s.note ? `<p class="note">${s.note}</p>` : ''}${s.body}</section>`).join('')}
<p class="foot">
  Generated ${dshort(TODAY_D)} from the commission ledger &middot; ${rows.length} people,
  ${fmt(sh.total)} payable.<br>
  Rates are those in force on each deal&rsquo;s closing date. Figures match the dashboard person by person.
</p>
</div></body></html>`;
}

/* --- Excel: the same sections, one tab each ------------------------------
   Written here rather than by a library: this is a file people are paid from,
   and it should not depend on a script loaded from somebody else's server. An
   xlsx is a ZIP of XML, and the ZIP is written uncompressed - larger on disk,
   far less code to be wrong. The per-person tabs are the point: a tab named
   after a rep is the page you hand to that rep.                          */

/* --- ZIP ------------------------------------------------------------------ */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c;
  }
  return t;
})();
function crc32(bytes) {
  let c = -1;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
const utf8 = s => new TextEncoder().encode(s);
function zip(files) {
  const chunks = [], central = [];
  let offset = 0;
  const u16 = v => [v & 0xFF, (v >>> 8) & 0xFF];
  const u32 = v => [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF, (v >>> 24) & 0xFF];
  files.forEach(f => {
    const name = utf8(f.name), body = f.data, sum = crc32(body);
    const local = [].concat([0x50, 0x4B, 0x03, 0x04], u16(20), u16(0), u16(0), u16(0), u16(0),
      u32(sum), u32(body.length), u32(body.length), u16(name.length), u16(0));
    chunks.push(new Uint8Array(local), name, body);
    central.push([].concat([0x50, 0x4B, 0x01, 0x02], u16(20), u16(20), u16(0), u16(0), u16(0), u16(0),
      u32(sum), u32(body.length), u32(body.length), u16(name.length),
      u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset), [...name]));
    offset += local.length + name.length + body.length;
  });
  const dir = [].concat(...central);
  const end = [].concat([0x50, 0x4B, 0x05, 0x06], u16(0), u16(0), u16(files.length), u16(files.length),
    u32(dir.length), u32(offset), u16(0));
  chunks.push(new Uint8Array(dir), new Uint8Array(end));
  let total = 0;
  chunks.forEach(c => { total += c.length; });
  const out = new Uint8Array(total);
  let at = 0;
  chunks.forEach(c => { out.set(c, at); at += c.length; });
  return out;
}

/* --- SpreadsheetML -------------------------------------------------------- */
const xmlEsc = v => String(v == null ? '' : v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/\x00-\x08\x0B\x0C\x0E-\x1F/g, '');
function colRef(i) {
  let s = '', n = i + 1;
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; }
  return s;
}
function sheetXml(rows, widths) {
  const body = rows.map((cells, r) => {
    const tds = cells.map((c, i) => {
      const ref = colRef(i) + (r + 1);
      if (c == null || c === '') return '';
      if (typeof c === 'object' && 'n' in c) {
        return '<c r="' + ref + '" s="' + (c.money ? 2 : 0) + '"><v>' + c.n + '</v></c>';
      }
      const bold = typeof c === 'object' && c.b;
      const text = typeof c === 'object' ? c.t : c;
      return '<c r="' + ref + '" s="' + (bold ? 1 : 0) + '" t="inlineStr"><is><t xml:space="preserve">'
        + xmlEsc(text) + '</t></is></c>';
    }).join('');
    return '<row r="' + (r + 1) + '">' + tds + '</row>';
  }).join('');
  const cols = widths && widths.length
    ? '<cols>' + widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1)
      + '" width="' + w + '" customWidth="1"/>').join('') + '</cols>' : '';
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
    + (rows.length ? '<sheetViews><sheetView workbookViewId="0">'
        + '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>'
        + '</sheetView></sheetViews>' : '')
    + cols + '<sheetData>' + body + '</sheetData></worksheet>';
}
const STYLES_XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
  + '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts>'
  + '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>'
  + '<font><b/><sz val="11"/><name val="Calibri"/></font></fonts>'
  + '<fills count="2"><fill><patternFill patternType="none"/></fill>'
  + '<fill><patternFill patternType="gray125"/></fill></fills>'
  + '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
  + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
  + '<cellXfs count="3">'
  + '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
  + '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>'
  + '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
  + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
  + '</styleSheet>';
/* Excel refuses : \ / ? * [ ] in a tab name, caps it at 31 characters, and will
   not open a workbook with two tabs of the same name */
function tabName(raw, taken) {
  let t = String(raw || 'Sheet').replace(/[:\\\/?*\[\]]/g, ' ').trim().slice(0, 31) || 'Sheet';
  if (taken.has(t.toLowerCase())) {
    let i = 2, base = t;
    do { const suffix = ' (' + i++ + ')'; t = base.slice(0, 31 - suffix.length) + suffix; }
    while (taken.has(t.toLowerCase()));
  }
  taken.add(t.toLowerCase());
  return t;
}
function xlsx(sheets) {
  const taken = new Set();
  const named = sheets.map(s => Object.assign({}, s, { name: tabName(s.name, taken) }));
  const files = [
    { name: '[Content_Types].xml', data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
      + '<Default Extension="xml" ContentType="application/xml"/>'
      + '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
      + '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
      + named.map((s, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1)
        + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')
      + '</Types>') },
    { name: '_rels/.rels', data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
      + '</Relationships>') },
    { name: 'xl/workbook.xml', data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
      + ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'
      + named.map((s, i) => '<sheet name="' + xmlEsc(s.name) + '" sheetId="' + (i + 1)
        + '" r:id="rId' + (i + 1) + '"/>').join('')
      + '</sheets></workbook>') },
    { name: 'xl/_rels/workbook.xml.rels', data: utf8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + named.map((s, i) => '<Relationship Id="rId' + (i + 1)
        + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'
        + (i + 1) + '.xml"/>').join('')
      + '<Relationship Id="rId' + (named.length + 1)
      + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
      + '</Relationships>') },
    { name: 'xl/styles.xml', data: utf8(STYLES_XML) }
  ];
  named.forEach((s, i) => files.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml',
    data: utf8(sheetXml(s.rows, s.widths)) }));
  return zip(files);
}

function download(name, text, type) {
  const blob = new Blob([text], { type: type });
  if (window.navigator && window.navigator.msSaveBlob) return window.navigator.msSaveBlob(blob, name);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 250);
}
const exportCsv = date => download('vivid-commissions-' + date + '.csv', runCsv(date),
  'text/csv;charset=utf-8;');
const exportHtml = date => download('vivid-commissions-' + date + '.html', runHtml(date),
  'text/html;charset=utf-8');
function exportXlsx(date) {
  const name = 'vivid-commissions-' + date + '.xlsx';
  const blob = new Blob([xlsx(runBook(date))],
    { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  if (window.navigator && window.navigator.msSaveBlob) return window.navigator.msSaveBlob(blob, name);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 250);
}



/* ---- data checks ---- */
let _q = null;
function checks() {
  if (_q) return _q;
  const q = [];
  const pend = coPending();
  q.push({
    sev: 'crit', title: 'Change orders that were never paid on',
    what: pend.length + ' won deals carry a contract value that moved after the commission was paid, worth '
      + fmt(pend.reduce((a2, x) => a2 + x.co.delta, 0)) + ' of contract value in total. In the workbook nothing '
      + 'recalculates, so the setter, the closer, ' + ifRec('both recruiters ', '') + 'and the two override seats were all paid on the old '
      + 'number. Applying them here pays or claws back only the difference. Open Pay runs to work the queue.',
    n: pend.length, rows: pend.map(x => x.d)
  });
  if (SHOW_RECRUIT) q.push({
    sev: 'crit', title: 'Recruiting bonus formula filters month but not year',
    what: 'The SUMIFS matches MONTH() and never YEAR(). Two July 2025 deals sitting in that tab were swept into the '
      + 'July 2026 run and overpaid it by ' + fmt(657.71) + '. That tab holds only 14 months of deals; run the same '
      + 'formula across the full history and the July error grows to ' + fmt(13449.02) + ', because all 37 July 2025 '
      + 'deals qualify. This dashboard matches on month and year, so it cannot repeat the mistake.',
    n: 2, rows: []
  });
  const unk = DEALS.filter(d => d.won && d.unknownRep);
  const roster = D.roster || {};
  q.push({
    sev: 'warn', title: 'Rep on the deal is not in the employee list',
    what: unk.length + ' won deals name a setter or closer the employee lookup cannot resolve, so their plan falls '
      + 'through to the default rate instead of the hourly one. '
      + (roster.source === 'odoo'
        ? 'The list is read from Odoo\u2019s Employees app (' + roster.count + ' in Sales), so a name here is either '
          + 'spelt differently on the deal than on the employee, or the person is not in the Sales department.'
        : roster.source === 'workbook'
        ? 'The list is the workbook\u2019s because Odoo could not be reached for the roster \u2014 anyone hired '
          + 'since the export will show here until it can be.'
        : ''),
    n: unk.length, rows: unk
  });
  if (roster.source === 'workbook') q.push({
    sev: 'warn', title: 'Employee list is the workbook\u2019s, not Odoo\u2019s',
    what: 'The roster could not be read from Odoo on this load, so the ledger is working from the list exported with '
      + 'the workbook. New hires, tag changes and re-hires since then are not reflected. Reload once Odoo is back.',
    n: 1, rows: []
  });
  q.push({
    sev: 'warn', title: 'Payout history is not retained',
    what: 'The master sheet keeps a Commission Paid Date only for the most recent run, so '
      + (DEALS.filter(d => d.won && d.run <= LAST_PAID).length - 19) + ' previously paid deals carry no record of when '
      + 'they were paid. The runs here are rebuilt from close dates using a rule that reproduces both known runs exactly.',
    n: DEALS.filter(d => d.won && d.run <= LAST_PAID).length - 19, rows: []
  });
  const m = new Map(); DEALS.forEach(d => { const k = d.opp.toLowerCase().trim(); m.set(k, (m.get(k) || 0) + 1); });
  const dup = [...m.entries()].filter(x => x[1] > 1);
  if (dup.length) q.push({
    sev: 'warn', title: 'Duplicate opportunity names',
    what: dup.length + ' opportunity names appear more than once. Every lookup in the workbook matches on name alone, '
      + 'so a duplicate pays the wrong person or pays twice.',
    n: dup.length, rows: []
  });
  _q = q; return q;
}

/* ====================== state ====================== */
const MANAGERS = [];   /* filled after SEATS exist */
function buildManagers() {
  const seatHolders = SEATS.map(x => x.history.map(h => h.person)).flat().filter(Boolean);
  const withReports = EMP.map(e => e.manager).filter(Boolean);
  [...new Set(withReports.concat(seatHolders))].filter(n => byName.has(n)).sort()
    .forEach(n => { if (MANAGERS.indexOf(n) < 0) MANAGERS.push(n); });
}
const NAV_KEYS = { admin: ['runs', 'deals', 'people', 'plans'], viewer: ['runs', 'deals', 'people', 'plans'],
  manager: ['runs', 'deals', 'people'], rep: ['runs', 'deals'] };
const S = {
  role: 'admin', admin: ADMIN_NOW, viewer: VIEWERS[0], actor: 'Carl Crosland', rep: 'Kerrigan Simpson',
  view: 'runs', focus: null, dealFocus: null,
  run: OPEN_RUN, q: '', dealFilter: 'all', strictYear: true,
  freezeDays: FREEZE_DAYS, freezeTime: FREEZE_TIME,   /* Thursday 8am ahead of a Friday payday */
  adderRate: ADDER_RATE,                   /* what one VIVID Adder is worth */
  planOpen: false, planFrom: '', planError: '',   /* scheduling a plan change */
  adderQ: null,                            /* which quarter's balance is on screen */
  rates: Object.assign({}, RATES),
  recruit: JSON.parse(JSON.stringify(RECRUIT))
};
buildManagers();
if (SESSION) {
  S.role = SESSION.role === 'admin' ? 'admin'
    : SESSION.role === 'viewer' ? 'viewer'
    : SESSION.role === 'manager' ? 'manager' : 'rep';
  if (S.role === 'admin') S.admin = SESSION.name;
  if (S.role === 'viewer') S.viewer = SESSION.name;
  if (S.role === 'manager') S.actor = SESSION.name;
  if (S.role === 'rep') S.rep = SESSION.name;
  const okViews = NAV_KEYS[S.role] || [];
  if (okViews.indexOf(S.view) < 0) S.view = okViews[0] || 'runs';
}

/* ---- replay -------------------------------------------------------------
   Everything an admin has ever done is read here, in order, over the seeded
   state. It runs after the settings above because applying a change order asks
   which runs have already gone out, and that answer depends on the freeze rule
   held in S. Replaying earlier used to fail on exactly that. */
captureFreezes(D.events);
seedCOs();
applyEvents(D.events);
refreshAdderLines();
const me = () => S.role === 'rep' ? S.rep : S.role === 'manager' ? S.actor
  : S.role === 'viewer' ? S.viewer : S.admin;
const signedIn = () => S.role === 'admin' ? S.admin : me();
/* admins and read-only viewers both see the whole company */
const seesAll = () => S.role === 'admin' || S.role === 'viewer';
const canEditAll = () => S.role === 'admin';
const directReports = m => EMP.filter(e => e.manager === m).map(e => e.name);
/* every region where this person holds a seat, at any tier */
function seatRegions(person) {
  const m = effectiveMonth();
  return [...new Set(SEATS.filter(x => seatPerson(x.tier, x.region, m) === person).map(x => x.region))];
}
function seatTitles(person) {
  const m = effectiveMonth();
  return SEATS.filter(x => seatPerson(x.tier, x.region, m) === person)
    .map(x => ({ tier: tierOf(x.tier).name, region: x.region }));
}
/* what a leader can see: their own regions, their direct reports, and themselves */
function visibleTo(person) {
  const m = effectiveMonth();
  const regions = new Set(seatRegions(person));
  const tiers = new Set(seatTitles(person).map(t => t.tier));
  /* a region nobody holds a seat in rolls up to any Director or VP */
  if (tiers.has('Director') || tiers.has('VP')) {
    REGIONS.forEach(r => {
      if (!SEATS.some(x => x.region === r && seatPerson(x.tier, x.region, m))) regions.add(r);
    });
  }
  /* a VP holds the whole company, whichever region the seat sits in */
  if (tiers.has('VP')) REGIONS.forEach(r => regions.add(r));
  const names = new Set(directReports(person).concat([person]));
  return { regions, names, tiers, all: REGIONS.every(r => regions.has(r)) };
}
function inScope(d) {
  if (seesAll()) return true;
  if (S.role === 'rep') return d.canvasser === S.rep || d.closer === S.rep;
  const v = visibleTo(S.actor);
  if (d.team && v.regions.has(d.team)) return true;
  return v.names.has(d.canvasser) || v.names.has(d.closer);
}
function scopeName(n) {
  if (seesAll()) return true;
  if (S.role === 'rep') return n === S.rep;
  const v = visibleTo(S.actor);
  if (v.names.has(n)) return true;
  const e = byName.get(n);
  return !!(e && e.team && v.regions.has(e.team));
}
const teamOf = directReports;   /* kept for the People list */

/* ====================== charts ====================== */
function roundTop(x, y, w, h, r) {
  if (h <= 0) return '';
  r = Math.min(r, w / 2, h);
  return `M${x},${y + h}L${x},${y + r}Q${x},${y} ${x + r},${y}L${x + w - r},${y}Q${x + w},${y} ${x + w},${y + r}L${x + w},${y + h}Z`;
}
function barChart(data, opts) {
  opts = opts || {};
  const W = 360, H = 128, PB = 20, PT = 16, PR = 78;
  const max = Math.max(1, ...data.map(d => d.v));
  const avg = data.reduce((s, d) => s + d.v, 0) / (data.length || 1);
  const plotW = W - PR - 8, band = plotW / Math.max(data.length, 1), bw = Math.min(13, band * .56);
  const y = v => PT + (H - PT - PB) * (1 - v / max);
  let hi = opts.highlight != null ? data.findIndex(d => d.k === opts.highlight) : -1;
  if (hi < 0) hi = data.length - 1;
  const bars = data.map((d, i) => {
    const x = 4 + band * i + (band - bw) / 2, yy = y(d.v), h = (H - PB) - yy;
    return `<path d="${roundTop(x, yy, bw, d.v > 0 ? Math.max(h, 3) : 0, 4)}" fill="${i === hi ? 'var(--c2)' : 'var(--faint)'}"></path>
      <rect x="${4 + band * i}" y="${PT}" width="${band}" height="${H - PB - PT}" fill="transparent"
        data-tip="${dshort(d.k)}: ${fmt(d.v)}"></rect>`;
  }).join('');
  const ay = y(avg);
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 16}" role="img"
      aria-label="Payable by run. Selected ${fmt(data[hi] ? data[hi].v : 0)}, average ${fmt(avg)}.">
    <line x1="4" y1="${H - PB}" x2="${W - PR}" y2="${H - PB}" stroke="var(--line)" stroke-width="1"/>
    <line x1="4" y1="${ay}" x2="${W - PR}" y2="${ay}" stroke="var(--line-2)" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="${W - PR + 10}" y="${ay - 3}" font-size="13" font-weight="700" fill="var(--num)">${fmtK(avg)}</text>
    <text x="${W - PR + 10}" y="${ay + 12}" font-size="10.5" fill="var(--muted)">Average</text>
    ${bars}
    ${data.map((d, i) => `<text x="${4 + band * i + band / 2}" y="${H - 4}" font-size="10.5"
      fill="${i === hi ? 'var(--ink-2)' : 'var(--muted-2)'}" font-weight="${i === hi ? '700' : '400'}"
      text-anchor="middle">${+d.k.slice(8)}</text>`).join('')}
  </svg>`;
}
function donut(parts, total) {
  const live = parts.filter(p => Math.abs(p.value) > 0.005)
    .map(p => ({ label: p.label, value: Math.abs(p.value), color: p.color }));
  const sum = live.reduce((s, p) => s + p.value, 0) || 1;
  const R = 54, C = 2 * Math.PI * R, GAP = live.length > 1 ? 3 : 0;
  let off = 0;
  const arcs = live.map(p => {
    const len = Math.max(C * (p.value / sum) - GAP, 1);
    const el = `<circle cx="70" cy="70" r="${R}" fill="none" stroke="${p.color}" stroke-width="17"
      stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}"
      data-tip="${p.label}: ${fmt(p.value)} (${(p.value / sum * 100).toFixed(0)}%)"></circle>`;
    off += C * (p.value / sum); return el;
  }).join('');
  return `<svg class="chart" viewBox="0 0 140 140" style="max-width:170px;margin:0 auto" role="img"
      aria-label="Split. ${live.map(p => p.label.replace(/&[a-z]+;/g, ' ') + ' ' + fmt0(p.value)).join(', ')}.">
    <g transform="rotate(-90 70 70)">${live.length ? arcs
      : `<circle cx="70" cy="70" r="${R}" fill="none" stroke="var(--neutral-wash)" stroke-width="17"></circle>`}</g>
    <text x="70" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="var(--num)" letter-spacing="-.5">${fmtK(total)}</text>
    <text x="70" y="84" text-anchor="middle" font-size="10.5" fill="var(--muted)">total</text>
  </svg>`;
}
function legend(parts) {
  const live = parts.filter(p => Math.abs(p.value) > 0.005);
  if (live.length < 2) return '';
  return `<div class="legend">${live.map(p =>
    `<span><i style="background:${p.color}"></i>${p.label} <b style="color:var(--num)">${fmt0(p.value)}</b></span>`).join('')}</div>`;
}
function attainment(value, target, label) {
  const p = target > 0 ? value / target : 0;
  return `<div style="margin-top:4px">
    <div style="display:flex;justify-content:space-between;gap:12px;font-size:12px;color:var(--muted);margin-bottom:6px">
      <span>${label}</span><b style="color:${p >= 1 ? 'var(--good)' : 'var(--ink-2)'}">${(p * 100).toFixed(0)}%</b></div>
    <div class="bar" style="height:8px"><i style="width:${Math.max(Math.min(p, 1) * 100, 0)}%;background:${p >= 1 ? 'var(--c2)' : 'var(--c1)'}"></i></div></div>`;
}
function deltaTag(cur, prev) {
  if (!prev) return '';
  const d = (cur - prev) / Math.abs(prev);
  if (Math.abs(d) > 3) return '';
  return `<span class="delta ${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '&#9650;' : '&#9660;'} ${(d * 100).toFixed(1)}%</span>`;
}

/* ====================== chrome ====================== */
const NAV = {
  admin: [['runs', 'Pay runs'], ['deals', 'Deals'], ['people', 'People'], ['plans', 'Plans']],
  viewer: [['runs', 'Pay runs'], ['deals', 'Deals'], ['people', 'People'], ['plans', 'Plans']],
  manager: [['runs', 'Pay runs'], ['deals', 'Deals'], ['people', 'Reps']],
  rep: [['runs', 'My pay'], ['deals', 'My deals']]
};
/* signed in with no one else to look at: show who they are, not a picker */
function renderNavFixed() {
  const title = S.role === 'admin' ? 'Full admin'
    : S.role === 'viewer' ? 'Read-only'
    : S.role === 'manager'
      ? (seatTitles(SESSION.name).map(t => t.tier).filter((v, i, a) => a.indexOf(v) === i).join(' + ') || 'Manager')
      : 'My commissions';
  topnav.innerHTML = `
  <div class="logo">${LOGO}</div>
  <div class="navlinks">
    ${NAV[S.role].map(([k, t]) => `<button class="navlink" data-nav="${k}"${k === 'runs' ? ' data-reload="1"' : ''}
      aria-current="${S.view === k && !S.focus && S.dealFocus == null}">${t}</button>`).join('')}
  </div>
  <div class="navright">
    <span class="viewas"><span>${esc(title)}</span><b style="color:var(--ink-strong)">${esc(SESSION.name)}</b></span>
    <button class="iconbtn" data-act="theme" aria-label="Toggle light or dark theme" title="Toggle theme">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"
        fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.6a6.4 6.4 0 0 1 0 12.8Z" fill="currentColor"/></svg>
    </button>
    ${avatar(SESSION.name, true)}
  </div>`;
}
function renderNav() {
  /* Signed in through the app: identity comes from the session and cannot be
     switched. An admin who wants a rep's statement opens them from People.
     The picker below exists only in the standalone prototype. */
  if (LIVE) return renderNavFixed();
  const opts = `<optgroup label="Admin &middot; full rights">${ADMINS.map(n =>
      `<option value="admin:${esc(n)}" ${S.role === 'admin' && S.admin === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>
    <optgroup label="Read-only &middot; everything">${VIEWERS.map(n =>
      `<option value="viewer:${esc(n)}" ${S.role === 'viewer' && S.viewer === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>
    <optgroup label="Manager">${MANAGERS.map(m => `<option value="manager:${esc(m)}" ${S.role === 'manager' && S.actor === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</optgroup>
    <optgroup label="Rep">${EMP.filter(e => e.active).map(e => `<option value="rep:${esc(e.name)}" ${S.role === 'rep' && S.rep === e.name ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</optgroup>`;
  topnav.innerHTML = `
  <div class="logo">${LOGO}</div>
  <div class="navlinks">
    ${NAV[S.role].map(([k, t]) => `<button class="navlink" data-nav="${k}"${k === 'runs' ? ' data-reload="1"' : ''}
      aria-current="${S.view === k && !S.focus && S.dealFocus == null}">${t}</button>`).join('')}
  </div>
  <div class="navright">
    <label class="viewas"><span>Viewing as</span>
      <select class="pick" id="viewAs" aria-label="Viewing as">${opts}</select></label>
    <button class="iconbtn" data-act="theme" aria-label="Toggle light or dark theme" title="Toggle theme">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"
        fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.6a6.4 6.4 0 0 1 0 12.8Z" fill="currentColor"/></svg>
    </button>
    ${avatar(signedIn(), true)}
  </div>`;
}
function stepper(cur, label) {
  const i = RUNDATES2.indexOf(cur);
  return `${label ? `<span class="ctxlabel">${label}</span>` : ''}<span class="divider"></span>
  <div class="stepper">
    <button class="step" data-step="${i + 1}" ${i >= RUNDATES2.length - 1 ? 'disabled' : ''} aria-label="Previous run">&#8249;</button>
    <span class="period">${dshort(cur)}</span>
    <button class="step" data-step="${i - 1}" ${i <= 0 ? 'disabled' : ''} aria-label="Next run">&#8250;</button>
  </div>`;
}
/* the CRM record a deal reads from - the same link the sales dashboard uses */
const ODOO_BASE = 'https://myvivid.odoo.com';
const odooLink = d => d && d.odooId ? ODOO_BASE + '/odoo/crm/' + d.odooId : '';
const odooBtn = d => odooLink(d)
  ? `<a class="btn ghost" href="${odooLink(d)}" target="_blank" rel="noopener" style="white-space:nowrap">Open in Odoo <span aria-hidden="true" style="opacity:.6">&#8599;</span></a>`
  : '';

function renderContext() {
  if (S.dealFocus != null) {
    const d = DEALS[S.dealFocus];
    context.innerHTML = `<button class="back" data-act="unfocus" aria-label="Back">&#8592;</button>
      <h1 style="font-size:21px">${esc(d.opp)}</h1>
      <span class="divider"></span><span class="ctxlabel">${esc(d.team || 'Deal')}</span>
      <div class="ctxright">${odooBtn(d) || '<span class="ctxlabel" style="opacity:.6">No CRM record linked</span>'}</div>`;
    return;
  }
  if (S.focus) {
    context.innerHTML = `${S.role === 'rep' ? '' : '<button class="back" data-act="unfocus" aria-label="Back">&#8592;</button>'}
      ${avatar(S.focus, true)}<h1 style="font-size:22px">${esc(S.focus)}</h1>
      <span class="divider"></span>${stepper(S.run, 'Pay run')}`;
    return;
  }
  const titles = { runs: S.role === 'rep' ? 'My pay' : 'Pay runs', deals: S.role === 'rep' ? 'My deals' : 'Deals',
    people: S.role === 'manager' ? 'My team' : 'People', plans: 'Plans and rates', checks: 'Data checks' };
  const roPill = S.role === 'viewer'
    ? `<span class="ctxlabel">${esc(S.viewer)} &middot; read-only &middot; all regions</span>` : '';
  const scopeNote = S.role === 'manager' ? (() => {
    const t = seatTitles(S.actor), v = visibleTo(S.actor);
    const heads = EMP.filter(e => e.active && scopeName(e.name)).length;
    const who = t.length ? [...new Set(t.map(x => x.tier))].join(' + ') : 'Direct reports';
    return `<span class="ctxlabel">${esc(S.actor)} &middot; ${who} &middot;
      ${v.all ? 'all regions' : [...v.regions].map(esc).join(', ')} &middot; ${heads} reps</span>`;
  })() : '';
  context.innerHTML = `<h1>${titles[S.view] || ''}</h1>${scopeNote}${roPill}
    ${S.view === 'runs' ? stepper(S.run, 'Pay run') : ''}
    ${S.view === 'checks' ? '<button class="btn ghost" data-nav="runs" style="margin-left:auto">Back to pay runs</button>' : ''}`;
}

/* ====================== views ====================== */
const V = {};

V.runs = () => {
  const sh = sheet(S.run);
  const rows = sh.rows.filter(r => scopeName(r.name))
    .filter(r => !S.q || r.name.toLowerCase().includes(S.q.toLowerCase()));
  const total = rows.reduce((s, r) => s + r.total, 0);
  const pi = RUNDATES2.indexOf(S.run);
  const prevDate = RUNDATES2[pi + 1];
  const prevTotal = prevDate ? sheet(prevDate).rows.filter(r => scopeName(r.name)).reduce((s, r) => s + r.total, 0) : 0;
  const trend = RUNDATES2.slice(Math.max(pi - 5, 0), pi + 7).reverse()
    .map(d => ({ k: d, v: sheet(d).rows.filter(r => scopeName(r.name)).reduce((s, x) => s + x.total, 0) }));
  const comm = rows.reduce((s, r) => s + r.commission, 0);
  const bon = rows.reduce((s, r) => s + r.bonus, 0);
  const co = rows.reduce((s, r) => s + r.co, 0);
  const adj = rows.reduce((s, r) => s + r.adj, 0);

  return `
  <div class="row three">
    <div class="card pad"><div class="metric"><span class="mlabel">Total payable</span>
      <span class="mval">${fmt0(total)}${deltaTag(total, prevTotal)}</span>
      <span class="mlabel">${rows.length} people &middot; ${sh.deals.length} deal${sh.deals.length === 1 ? '' : 's'} closing ${windowLabel(S.run)}</span>
      ${sh.bonusMonth ? `<span class="mlabel">Bonuses for the month of ${monLabel(sh.bonusMonth)}</span>` : ''}</div></div>
    <div class="card pad"><div class="metric" style="gap:0">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
        <span class="mlabel">Pay period</span>
        <span class="pill ${sh.state === 'paid' ? 'good' : sh.state === 'open' ? 'warn' : 'info'}">${sh.state === 'paid' ? 'Paid' : sh.state === 'open' ? 'Open' : 'Frozen'}</span></div>
      <div class="when"><span>Covers</span><b>${windowLabel(S.run)}</b></div>
      <div class="when"><span>Freezes</span><b>${freezeLabel(S.run)}</b></div>
      <div class="when pay"><span>Pays</span><b>${dday(S.run)}</b></div>
      ${sh.bonusMonth ? `<div class="when"><span>Bonuses</span><b>${monLabel(sh.bonusMonth)}</b></div>` : ''}
      ${S.role === 'admin' && sh.state === 'open' ? `<button class="btn" data-act="approve" style="margin-top:14px;align-self:flex-start">Freeze this run</button>`
        : sh.state === 'open' && untilFreeze(S.run) ? `<span class="mlabel" style="margin-top:10px">Freezes in ${untilFreeze(S.run)}</span>` : ''}
    </div></div>
    <div class="card"><div class="cbody" style="padding:16px 20px 8px">${barChart(trend, { highlight: S.run })}</div></div>
  </div>

  ${seesAll() ? reviewStrip(sh) : ''}

  <div class="card">
    <div class="chead"><h2>${sh.state === 'paid' ? 'Paid' : 'Payable'} to ${rows.length} ${rows.length === 1 ? 'person' : 'people'}</h2>
      ${S.role === 'manager' && visibleTo(S.actor).all ? '<span class="pill info">All regions</span>' : ''}
      <div class="spacer"></div>
      <input class="search" id="dealQ" placeholder="Search by name" value="${esc(S.q)}">
      ${seesAll() ? `<button class="btn ghost" data-act="exportcsv">Export CSV</button>
        <button class="btn ghost" data-act="exportxlsx">Export Excel</button>
        <button class="btn ghost" data-act="exporthtml">Export report</button>` : ''}</div>
    <div class="scroll"><table>
      <thead><tr><th class="idx">#</th><th>Person</th><th>Team</th>
        <th class="r">Commission</th><th class="r">Bonuses</th><th class="r">Change orders</th>
        <th class="r">Adjustments</th><th class="r">Total</th></tr></thead>
      <tbody>${rows.map((r, i) => {
        const e = byName.get(r.name);
        return `<tr class="clickable" data-focus="${esc(r.name)}" tabindex="0">
        <td class="idx">${i + 1}</td>
        <td><span class="who">${avatar(r.name)}<a href="#" data-focus="${esc(r.name)}">${esc(r.name)}</a></span>
          ${r.heldBack ? `<div class="sub" style="color:var(--crit)">${fmt0(r.heldBack)} held back</div>` : ''}
          ${r.outside ? `<div class="sub">${fmt0(r.outside)} paid outside the ledger</div>` : ''}</td>
        <td class="muted">${e ? esc(e.team || '&mdash;') : '&mdash;'}
          ${e && e.tags === 'Setter, Hourly' ? '<div class="sub">Hourly &middot; 1%</div>' : ''}</td>
        <td class="n r">${r.commission ? fmt(r.commission) : '<span class="dash">--</span>'}</td>
        <td class="n r">${r.bonus ? fmt(r.bonus) : '<span class="dash">--</span>'}</td>
        <td class="n r">${r.co ? `<b style="color:${r.co < 0 ? 'var(--crit)' : 'var(--c4)'}">${fmt(r.co)}</b>` : '<span class="dash">--</span>'}</td>
        <td class="n r">${r.adj ? `<b style="color:${r.adj < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt(r.adj)}</b>` : '<span class="dash">--</span>'}</td>
        <td class="n r"><b>${fmt(r.total)}</b></td></tr>`;
      }).join('') || '<tr><td colspan="8" class="muted">Nothing payable in this run.</td></tr>'}</tbody>
      ${rows.length ? `<tfoot><tr><td colspan="3">${rows.length} ${rows.length === 1 ? 'person' : 'people'}</td>
        <td class="r">${fmt(comm)}</td><td class="r">${fmt(bon)}</td>
        <td class="r">${fmt(co)}</td><td class="r">${fmt(adj)}</td>
        <td class="r">${fmt(total)}</td></tr>
        ${sh.outside ? `<tr><td colspan="7" class="muted">Paid outside the ledger &mdash; recorded against this run, not included in the total above</td>
        <td class="r muted">${fmt(sh.outside)}</td></tr>` : ''}</tfoot>` : ''}
    </table></div></div>`;
};

/* ---- one strip for everything that needs a decision before the freeze ---- */
function reviewStrip(sh) {
  const holds = allHolds().filter(h => scopeName(legWho(h.d, h.leg)));
  const settled = allSettled().filter(h => scopeName(legWho(h.d, h.leg)));
  const ready = crmReady().filter(h => scopeName(legWho(h.d, h.leg)));
  const cxHeld = allCancelledUnpaid().filter(h => scopeName(legWho(h.d, h.leg)));
  const adjs = ADJ.filter(a => a.run === sh.date);
  const cos = coPending();
  const crit = checks().filter(c => c.sev === 'crit').length;
  const summerMonths = summerMonthsFor(sh.date);
  const tabs = [
    { k: 'co', label: 'Change orders', n: cos.length, tone: cos.length ? 'warn' : 'good' },
    { k: 'holds', label: 'On hold', n: holds.length, tone: holds.length ? 'crit' : 'good' },
    ready.length ? { k: 'crm', label: 'Ready to release', n: ready.length, tone: 'warn' } : null,
    settled.length ? { k: 'settled', label: 'Paid outside', n: settled.length, tone: 'plain' } : null,
    cxHeld.length ? { k: 'cxheld', label: 'Cancelled before payday', n: cxHeld.length, tone: 'plain' } : null,
    { k: 'adj', label: 'Adjustments', n: adjs.length, tone: 'plain' },
    summerMonths.length ? { k: 'summer', label: 'Summer bonus', n: null, tone: 'info' } : null,
    { k: 'checks', label: 'Data checks', n: crit, tone: crit ? 'crit' : 'good' }
  ].filter(Boolean);
  const open = S.panel;
  const body = open === 'co' ? coCard() : open === 'holds' ? holdsCard(holds)
    : open === 'crm' ? crmReadyCard(ready)
    : open === 'settled' ? settledCard(settled)
    : open === 'cxheld' ? cancelledUnpaidCard(cxHeld)
    : open === 'adj' ? adjCard(sh.date, null) : open === 'summer' ? summerCard(sh)
    : open === 'checks' ? checksCard() : '';
  return `<div class="card" style="margin-bottom:20px">
    <div class="chead" style="padding:14px 20px">
      <span class="mlabel">${sh.state === 'open' ? 'Settle before ' + freezeLabel(sh.date) : 'This run is locked'}</span>
      <div class="spacer"></div>
      <div class="tabs">${tabs.map(t => `<button class="tabbtn" data-panel="${t.k}" aria-pressed="${open === t.k}">
        ${t.label}${t.n === null ? '' : ` <span class="pill ${t.tone}">${t.n}</span>`}</button>`).join('')}
        ${open ? '<button class="tabbtn" data-panel="">Close</button>' : ''}</div>
    </div>
    ${body ? `<div class="panelbody">${body}</div>` : ''}
  </div>`;
}
function holdsCard(holds) {
  return `<div class="scroll"><table>
    <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Person</th><th>Leg</th><th>Reason</th>
      <th>Would have paid</th><th class="r">Withheld</th>${canEditAll() ? '<th></th>' : ''}</tr></thead>
    <tbody>${holds.map((h, i) => `<tr>
      <td class="idx">${i + 1}</td>
      <td><a href="#" data-deal="${h.d.id}">${esc(h.d.opp)}</a></td>
      <td>${who2(legWho(h.d, h.leg))}</td>
      <td><span class="pill plain">${h.leg === 'setter' ? 'Setter' : 'Closer'}</span></td>
      <td class="muted">${esc(h.reason || 'No reason given')}${(HOLDS.get(h.d.id) || {}).by === CRM_ACTOR
        ? '<div class="sub">Placed by the CRM &middot; job on Hold Production</div>' : ''}</td>
      <td class="n muted">${dshort(h.d.run)}</td>
      <td class="n r"><b style="color:var(--crit)">${fmt(h.amt)}</b></td>
      ${canEditAll() ? `<td class="r" style="white-space:nowrap">
        <button class="btn ghost" data-release="${h.d.id}:${h.leg}">Release</button>
        ${settleRunPicker('settleRun:' + h.d.id + ':' + h.leg)}
        <button class="btn ghost" data-settle="${h.d.id}:${h.leg}:row">Already paid</button></td>` : ''}</tr>`).join('')
    || `<tr><td colspan="${canEditAll() ? 8 : 7}" class="muted">Nothing withheld. Open a deal to hold a leg.</td></tr>`}</tbody>
  </table></div>`;
}
/* jobs cancelled while their commission was on hold: for the record only */
function cancelledUnpaidCard(list) {
  return `<p class="hint" style="margin:0 0 14px">These jobs were <b>cancelled while their commission was on hold</b>,
    so it was never paid. There is nothing to release and nothing to claw back; they are listed here for the record
    and are not part of any run.</p>
    <div class="scroll"><table>
    <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Person</th><th>Leg</th><th>Held since</th>
      <th>Was due in</th><th class="r">Would have paid</th></tr></thead>
    <tbody>${list.map((h, i) => `<tr>
      <td class="idx">${i + 1}</td>
      <td><a href="#" data-deal="${h.d.id}">${esc(h.d.opp)}</a> <span class="pill crit">Cancelled</span></td>
      <td>${who2(legWho(h.d, h.leg))}</td>
      <td><span class="pill plain">${h.leg === 'setter' ? 'Setter' : 'Closer'}</span></td>
      <td class="muted">${h.at ? dshort(h.at) : '&mdash;'}</td>
      <td class="n muted">${dshort(h.d.run)}</td>
      <td class="n r muted">${fmt(h.amt)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="6">Not paid, nothing to recover</td>
      <td class="r">${fmt(0)}</td></tr></tfoot>
  </table></div>`;
}
/* legs payroll paid some other way: shown for the record, never paid again */
function settledCard(list) {
  return `<div class="scroll"><table>
    <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Person</th><th>Leg</th><th>Paid in</th>
      <th>Recorded</th><th class="r">Amount</th>${canEditAll() ? '<th></th>' : ''}</tr></thead>
    <tbody>${list.map((h, i) => `<tr>
      <td class="idx">${i + 1}</td>
      <td><a href="#" data-deal="${h.d.id}">${esc(h.d.opp)}</a></td>
      <td>${who2(legWho(h.d, h.leg))}</td>
      <td><span class="pill plain">${h.leg === 'setter' ? 'Setter' : 'Closer'}</span></td>
      <td class="muted">${h.run === SETTLED_PRE ? 'Before the ledger' : dshort(h.run) + ' run'}</td>
      <td class="muted">${h.at ? dshort(h.at) : '&mdash;'}${h.by ? ' &middot; ' + esc(h.by) : ''}</td>
      <td class="n r">${fmt(h.amt)}</td>
      ${canEditAll() ? `<td class="r"><button class="btn ghost" data-reopen="${h.d.id}:${h.leg}">Reopen</button></td>` : ''}</tr>`).join('')
    || `<tr><td colspan="${canEditAll() ? 8 : 7}" class="muted">Nothing marked as paid outside the ledger.</td></tr>`}</tbody>
    ${list.length ? `<tfoot><tr><td colspan="6">Paid outside the ledger</td>
      <td class="r">${fmt(list.reduce((a, h) => a + h.amt, 0))}</td>${canEditAll() ? '<td></td>' : ''}</tr></tfoot>` : ''}
  </table></div>`;
}
/* the queue of CRM holds whose job has moved on */
function crmReadyCard(list) {
  return `<p class="hint" style="margin:0 0 14px">The CRM put these on hold because the job was parked on
    <b>Hold Production</b>, and Odoo now has them somewhere else. A hold the CRM placed comes off by itself when
    the job moves on &mdash; these did not, because somebody changed the reason and so took the hold over. They
    are yours to release. Releasing pays it in the deal's own run where that run is still to come, and in the
    <b>${firstOpenRun() ? dshort(firstOpenRun()) : 'next open'}</b> run where its own run has already gone out
    &mdash; never back into a run that has already been paid.</p>
    <div class="scroll"><table>
    <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Person</th><th>Leg</th><th>Odoo now says</th>
      <th>Would have paid</th><th class="r">Amount</th>${canEditAll() ? '<th></th>' : ''}</tr></thead>
    <tbody>${list.map((h, i) => `<tr>
      <td class="idx">${i + 1}</td>
      <td><a href="#" data-deal="${h.d.id}">${esc(h.d.opp)}</a></td>
      <td>${who2(legWho(h.d, h.leg))}</td>
      <td><span class="pill plain">${h.leg === 'setter' ? 'Setter' : 'Closer'}</span></td>
      <td><span class="pill good">${esc(h.stage || 'moved on')}</span></td>
      <td class="n muted">${dshort(h.d.run)}</td>
      <td class="n r"><b>${fmt(h.amt)}</b></td>
      ${canEditAll() ? `<td class="r"><button class="btn" data-release="${h.d.id}:${h.leg}">Release</button></td>` : ''}</tr>`).join('')
    || `<tr><td colspan="${canEditAll() ? 8 : 7}" class="muted">Nothing waiting.</td></tr>`}</tbody>
    ${list.length ? `<tfoot><tr><td colspan="6">Ready to release</td>
      <td class="r">${fmt(list.reduce((a, h) => a + h.amt, 0))}</td>${canEditAll() ? '<td></td>' : ''}</tr></tfoot>` : ''}
  </table></div>`;
}
function checksCard() {
  return `<div style="display:flex;flex-direction:column;gap:14px">
    ${checks().map(q => `<div>
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:4px">
        <h3 style="font-size:15px">${q.title}</h3>
        <span class="pill ${q.sev === 'crit' ? 'crit' : 'warn'}">${q.n}</span></div>
      <p style="margin:0;max-width:84ch;color:var(--ink-2);font-size:13.5px">${q.what}</p></div>`).join('')}
    <div><button class="btn ghost" data-nav="checks">Open the affected deals</button></div>
  </div>`;
}

/* ---- one person, one run ---- */
V.person = () => {
  const name = S.focus || me();
  const e = byName.get(name);
  const sh = sheet(S.run);
  const r = sh.rows.find(x => x.name === name) || { name, setter: 0, closer: 0, recruit: 0, override: 0,
    adj: 0, co: 0, summer: 0, commission: 0, bonus: 0, total: 0, heldBack: 0, released: 0, outside: 0,
    deals: [], bonusLines: [], holds: [], outsideLines: [], coLines: [], summerLines: [], legLines: [] };
  const pi = RUNDATES2.indexOf(S.run);
  const trend = RUNDATES2.slice(Math.max(pi - 5, 0), pi + 7).reverse().map(d => {
    const row = sheet(d).rows.find(x => x.name === name);
    return { k: d, v: row ? row.total : 0 };
  });
  const avg = trend.reduce((s, t) => s + t.v, 0) / (trend.length || 1);
  const prev = trend[trend.findIndex(t => t.k === S.run) - 1];
  const earn = d => (d.canvasser === name ? d.canvPay : 0) + (d.closer === name ? d.closerPay : 0);
  const adjs = ADJ.filter(a => a.who === name && a.run === S.run);
  const addQs = adderByQuarter(name), isCloser = closedAny(name);
  const addQ = addQs.some(x => x.q === S.adderQ) ? S.adderQ : (addQs[0] ? addQs[0].q : THIS_Q);
  const addRow = addQs.find(x => x.q === addQ) || { q: addQ, count: 0, deals: [], amount: 0 };
  const addD = addRow.deals, addN = addRow.count, addBal = addRow.amount;
  const addAll = addQs.reduce((a, x) => a + x.amount, 0);
  const lines = [
    ['Setter commission', pct(e && e.tags === 'Setter, Hourly' ? S.rates.hourly : S.rates.canvasser), r.setter],
    ['Closer commission', pct(S.rates.closer), r.closer],
    ['Recruiting bonus', sh.bonusMonth ? monLabel(sh.bonusMonth) : '&mdash;', r.recruit],
    ['Summer weekly bonus', r.summerLines.length + ' week' + (r.summerLines.length === 1 ? '' : 's'), r.summer],
    ['Manager override', sh.bonusMonth ? monLabel(sh.bonusMonth) : '&mdash;', r.override],
    ['Change orders', r.coLines.length + ' line' + (r.coLines.length === 1 ? '' : 's'), r.co],
    ['Adjustments', 'Manual', r.adj]
  ].filter(l => Math.abs(l[2]) > 0.004);

  const tabs = [
    { k: 'deals', label: 'Deals', n: r.deals.length },
    r.bonusLines.length ? { k: 'recruit', label: 'Recruiting', n: r.bonusLines.length } : null,
    r.summerLines.length ? { k: 'summer', label: 'Summer bonus',
      n: r.summerLines.reduce((a, l) => a + l.dealIds.length, 0) } : null,
    r.coLines.length ? { k: 'co', label: 'Change orders', n: r.coLines.length } : null,
    r.holds.length ? { k: 'holds', label: 'Held back', n: r.holds.length } : null,
    r.outsideLines.length ? { k: 'outside', label: 'Paid outside', n: r.outsideLines.length } : null,
    { k: 'adj', label: 'Adjustments', n: adjs.length }
  ].filter(Boolean);
  const open = tabs.some(t => t.k === S.ptab) ? S.ptab : 'deals';

  const panels = {
    deals: `<div class="scroll"><table>
      <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Role</th><th>Closed</th>
        <th class="r">Contract</th><th class="r">Rate</th><th class="r">Earned</th></tr></thead>
      <tbody>${r.deals.map((d, i) => `<tr class="clickable" data-deal="${d.id}" tabindex="0">
        <td class="idx">${i + 1}</td><td>${esc(d.opp)}</td>
        <td>${d.selfGen && d.closer === name ? '<span class="pill info">Self-gen</span>'
          : d.closer === name ? 'Closer' : d.hourly ? '<span class="pill plain">Setter, hourly</span>' : 'Setter'}</td>
        <td class="n muted">${dday(d.close)}</td>
        <td class="n r">${fmt0(d.value)}</td>
        <td class="n r muted">${d.selfGen && d.closer === name ? pct(S.rates.closer + (d.hourly ? S.rates.hourly : S.rates.canvasser))
          : d.closer === name ? pct(S.rates.closer) : pct(d.hourly ? S.rates.hourly : S.rates.canvasser)}</td>
        <td class="n r"><b>${fmt(earn(d))}</b></td></tr>`).join('')
      || '<tr><td colspan="7" class="muted">No deals pay in this run.</td></tr>'}</tbody>
      ${r.deals.length ? `<tfoot><tr><td colspan="6">Deal commission</td>
        <td class="r">${fmt(r.commission)}</td></tr></tfoot>` : ''}</table></div>`,

    recruit: `<div class="scroll"><table>
      <thead><tr><th>Recruit</th><th>Level</th><th>Team</th><th class="r">Bonus</th></tr></thead>
      <tbody>${r.bonusLines.slice().sort((a, b) => b.amt - a.amt).map(l => {
        const re = byName.get(l.from) || {};
        return `<tr><td>${who2(l.from)}</td>
        <td><span class="pill ${l.lvl === 'l1' ? 'info' : l.lvl === 'special' ? 'warn' : 'plain'}">${l.lvl === 'l1' ? 'Level 1' : l.lvl === 'l2' ? 'Level 2' : 'Special 2%'}</span></td>
        <td class="muted">${esc(re.team || '&mdash;')}</td>
        <td class="n r"><b>${fmt(l.amt)}</b></td></tr>`; }).join('')}</tbody>
      <tfoot><tr><td colspan="3">Recruiting bonus</td><td class="r">${fmt(r.recruit)}</td></tr></tfoot></table></div>`,

    summer: `<div class="scroll"><table>
      <thead><tr><th>Opportunity</th><th>Closed</th><th>Qualifying week</th><th class="r">Contract value</th>
        <th class="r">Base already paid</th><th class="r">Bonus tier</th><th class="r">Extra earned</th></tr></thead>
      <tbody>${r.summerLines.flatMap(l => l.dealIds.map(id => {
        const d = DEALS[id], v = comBase(d);
        return `<tr class="clickable" data-deal="${id}" tabindex="0">
          <td>${esc(d.opp)}</td>
          <td class="n muted">${dshort(d.close)}</td>
          <td class="muted">${weekLabel(l.week)}<div class="sub">${l.count} deals set that week</div></td>
          <td class="n r">${fmt0(v)}</td>
          <td class="n r muted">${fmt(d.canvPay)} at ${pct(l.baseRate)}</td>
          <td class="n r"><span class="pill ${l.count >= 3 ? 'warn' : 'good'}">+${pct(l.rate)}</span></td>
          <td class="n r"><b>${fmt(v * l.rate)}</b></td></tr>`;
      })).join('')}</tbody>
      <tfoot><tr><td colspan="6">${r.summerLines.reduce((a, l) => a + l.dealIds.length, 0)} deals
        across ${r.summerLines.length} qualifying week${r.summerLines.length === 1 ? '' : 's'}</td>
        <td class="r">${fmt(r.summer)}</td></tr></tfoot></table></div>`,

    co: `<div class="scroll"><table>
      <thead><tr><th>Opportunity</th><th>What changed</th><th class="r">Amount</th></tr></thead>
      <tbody>${r.coLines.map(l => `<tr class="clickable" data-deal="${l.d.id}" tabindex="0">
        <td>${esc(l.d.opp)}${(CO.get(l.d.id) || {}).cancelled ? ' <span class="pill crit">Cancelled</span>' : ''}<div class="sub">${(CO.get(l.d.id) || {}).cancelled ? 'cancelled, clawed back ' : 'value moved '}${fmt0((CO.get(l.d.id) || {}).delta || 0)}</div></td>
        <td class="muted">${l.what}</td>
        <td class="n r"><b style="color:${l.amt < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt(l.amt)}</b></td></tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="2">Change orders and cancellations, true-up</td><td class="r">${fmt(r.co)}</td></tr></tfoot></table></div>`,

    holds: `<div class="scroll"><table>
      <thead><tr><th>Opportunity</th><th>Leg</th><th>Reason</th><th class="r">Not paid</th></tr></thead>
      <tbody>${r.holds.map(x => `<tr class="clickable" data-deal="${x.d.id}" tabindex="0">
        <td>${esc(x.d.opp)}</td>
        <td><span class="pill plain">${x.leg === 'setter' ? 'Setter' : 'Closer'}</span></td>
        <td class="muted">${esc((HOLDS.get(x.d.id) || {}).reason || 'No reason given')}</td>
        <td class="n r"><b style="color:var(--crit)">${fmt(x.amt)}</b></td></tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="3">Held back</td><td class="r">${fmt(r.heldBack)}</td></tr></tfoot></table></div>`,

    outside: `<p class="hint" style="margin:0 0 14px">These legs were held here but paid through payroll some other
      way. They are shown against the cycle they went out in so nothing looks missing, and they are not added to the
      run total above &mdash; that money never passed through this ledger.</p>
      <div class="scroll"><table>
      <thead><tr><th>Opportunity</th><th>Leg</th><th>Recorded by</th><th class="r">Paid elsewhere</th></tr></thead>
      <tbody>${r.outsideLines.map(x => `<tr class="clickable" data-deal="${x.d.id}" tabindex="0">
        <td>${esc(x.d.opp)}</td>
        <td><span class="pill plain">${x.leg === 'setter' ? 'Setter' : 'Closer'}</span></td>
        <td class="muted">${esc(x.by || '&mdash;')}</td>
        <td class="n r">${fmt(x.amt)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="3">Paid outside the ledger</td><td class="r">${fmt(r.outside)}</td></tr></tfoot></table></div>`,

    adder: `<div class="seg" style="margin-bottom:16px">${addQs.map(x =>
        `<button data-adderq="${x.q}" aria-pressed="${x.q === addQ}">${qLabel(x.q)}
          <span class="pill plain">${fmt0(x.amount)}</span></button>`).join('')}</div>
      <div class="scroll"><table>
      <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Team</th><th>Closed</th>
        <th class="r">Contract</th><th class="r">Adders</th><th class="r">Value</th>
        <th class="r">Quarter to date</th></tr></thead>
      <tbody>${(() => { let run = addBal;
        return addD.slice().sort((a, b) => (b.close || '').localeCompare(a.close || ''))
          .map((d, i) => { const n = adderOn(d), at = run; run -= n * S.adderRate;
          return `<tr class="clickable" data-deal="${d.id}" tabindex="0">
            <td class="idx">${i + 1}</td><td>${esc(d.opp)}
              ${adderCut(d) ? '<div class="sub">' + adderCut(d) + ' deducted of ' + (+d.adder || 0) + '</div>'
                : n < 0 ? '<div class="sub">negative count in Odoo &mdash; taken back</div>' : ''}</td>
            <td class="muted">${esc(d.team || '&mdash;')}</td>
            <td class="n muted">${dday(d.close)}</td>
            <td class="n r">${fmt0(d.value)}</td>
            <td class="n r"><b>${n}</b></td>
            <td class="n r"><b style="color:${n < 0 ? 'var(--crit)' : 'var(--c2)'}">${fmt0(n * S.adderRate)}</b></td>
            <td class="n r muted">${fmt0(at)}</td></tr>`; }).join(''); })()
        || '<tr><td colspan="8" class="muted">No adders closed in this quarter.</td></tr>'}</tbody>
      <tfoot><tr><td colspan="4">${qLabel(addQ)} &middot; ${windowOf(addQ)}</td>
        <td class="r" data-label="">${addD.length} deal${addD.length === 1 ? '' : 's'}</td>
        <td class="r">${addN}</td><td class="r">${fmt0(addBal)}</td>
        <td class="r">${fmt0(addBal)}</td></tr></tfoot></table></div>
      ${addQs.length > 1 ? `<div class="grouplabel" style="margin-top:22px">Every quarter</div>
        <div class="scroll"><table>
        <thead><tr><th>Quarter</th><th>Closings covered</th><th class="r">Deals</th>
          <th class="r">Adders</th><th class="r">Amount</th><th>Paid in the run of</th></tr></thead>
        <tbody>${addQs.map(x => `<tr class="clickable" data-adderq="${x.q}" tabindex="0">
          <td><b>${qLabel(x.q)}</b>${x.q === THIS_Q ? ' <span class="pill info">Current</span>' : ''}</td>
          <td class="muted">${windowOf(x.q)}</td>
          <td class="n r muted">${x.deals.length}</td>
          <td class="n r">${x.count}</td>
          <td class="n r"><b style="color:${x.amount < 0 ? 'var(--crit)' : 'var(--c2)'}">${fmt0(x.amount)}</b></td>
          <td class="n">${dday(adderPayday(x.q))}
            <div class="sub">${adderPaid(x.q) ? 'paid &middot; on that run&rsquo;s adjustments'
              : 'scheduled &middot; ' + qLabel(adderPayQuarter(x.q))}</div></td>
          </tr>`).join('')}</tbody>
        <tfoot><tr><td colspan="3">All quarters</td>
          <td class="r">${addQs.reduce((a, x) => a + x.count, 0)}</td>
          <td class="r">${fmt0(addAll)}</td><td></td></tr></tfoot></table></div>` : ''}`,

    adj: adjCard(S.run, name)
  };

  return `
  <div class="row two split">
    <div class="card"><div class="hero">
      <div class="mval">${fmt(r.total)}</div>
      ${deltaTag(r.total, prev ? prev.v : 0) ? `<div style="margin-top:6px">${deltaTag(r.total, prev ? prev.v : 0)}</div>` : ''}
      <div class="mlabel">Deals closing ${windowLabel(S.run)}</div>
      ${sh.bonusMonth ? `<div class="mlabel" style="margin-top:2px">Bonuses for the month of ${monLabel(sh.bonusMonth)}</div>` : ''}
      <div class="mlabel" style="margin-top:6px">${e ? [e.job, e.team].filter(Boolean).map(esc).join(' &middot; ') : 'Not in the employee list'}</div>
      ${r.heldBack ? `<div style="margin-top:10px"><span class="pill crit">${fmt0(r.heldBack)} held back</span></div>` : ''}
      ${r.released ? `<div style="margin-top:10px"><span class="pill info">${fmt0(r.released)} released from an earlier run</span></div>` : ''}
      ${r.outside ? `<div style="margin-top:10px"><span class="pill plain">${fmt0(r.outside)} paid outside the ledger</span></div>` : ''}
      ${isCloser && addQs.length ? (() => { const cur = addQs.find(x => x.q === THIS_Q);
          return `<div style="margin-top:14px"><a class="pill plain" href="#addercard" data-adderq="${cur ? cur.q : addQs[0].q}"
          style="cursor:pointer">Vivid Adder &middot; ${cur ? fmt0(cur.amount) + ' building for ' + qLabel(cur.q)
            : fmt0(addAll) + ' across ' + addQs.length + ' quarters'} &darr;</a></div>`; })() : ''}
      <div style="max-width:250px;margin:22px auto 0">${attainment(r.total, avg, 'Against their recent average')}</div>
    </div></div>
    <div class="card"><div class="chead"><h2>How it adds up</h2></div>
      <div class="cbody"><table><tbody>
        ${lines.map(l => `<tr><td>${l[0]}</td><td class="n r muted">${l[1]}</td>
          <td class="n r"><b>${fmt(l[2])}</b></td></tr>`).join('')
        || '<tr><td colspan="3" class="muted">Nothing payable in this run.</td></tr>'}
      </tbody><tfoot><tr><td colspan="2">Total</td><td class="r">${fmt(r.total)}</td></tr></tfoot></table>
      <div style="margin-top:18px">${barChart(trend, { highlight: S.run })}</div>
      <div class="mlabel" style="text-align:center">Their last ${trend.length} runs</div>
      </div></div>
  </div>

  <div class="card">
    <div class="chead" style="padding:14px 20px">
      <div class="tabs">${tabs.map(t => `<button class="tabbtn" data-ptab="${t.k}" aria-pressed="${open === t.k}">
        ${t.label} <span class="pill plain">${t.n}</span></button>`).join('')}</div>
    </div>
    <div class="panelbody">${panels[open] || panels.deals}</div>
  </div>

  ${isCloser && addQs.length ? (() => { const pd = adderPayday(addQ), here = pd === S.run, paid = adderPaid(addQ);
    return `<div class="card" id="addercard">
    <div class="chead"><div><h2>Vivid Adder Log</h2>
      <div class="sub" style="margin-top:3px;max-width:600px">A quarterly balance, not part of any one week &mdash; ${fmt0(S.adderRate)} an adder,
        totalled by the quarter the deal closed in, paid two quarters later as one line on that run&rsquo;s adjustments</div></div>
      <div class="spacer"></div>
      <div style="margin-left:auto;text-align:right"><div class="sub">${qLabel(addQ)} &middot; ${windowOf(addQ)}</div>
        <div style="margin-top:4px"><span class="pill ${here ? 'info' : paid ? 'good' : 'warn'}">${paid ? 'Paid' : here ? 'In this run' : 'Pays'} &middot; ${dday(pd)}</span></div></div>
    </div>
    <div class="cbody">${panels.adder}</div>
  </div>`; })() : ''}`;
};

/* ---- deals ---- */
V.deals = () => {
  let list = DEALS.filter(inScope);
  if (S.dealFilter === 'won') list = list.filter(d => d.won);
  if (S.dealFilter === 'lost') list = list.filter(d => !d.won);
  if (S.dealFilter === 'flagged') list = list.filter(d => d.flagged || d.unknownRep);
  if (S.dealFilter === 'selfgen') list = list.filter(d => d.selfGen && d.won);
  if (S.dealFilter === 'hold') list = list.filter(d => HOLDS.has(d.id));
  if (S.dealFilter === 'co') list = list.filter(d => CO.has(d.id));
  if (S.q) { const q = S.q.toLowerCase(); list = list.filter(d => (d.opp + d.canvasser + d.closer + (d.team || '')).toLowerCase().includes(q)); }
  list = list.slice().sort((a, b) => (b.close || '').localeCompare(a.close || ''));
  const won = list.filter(d => d.won), val = won.reduce((s, d) => s + d.value, 0), com = won.reduce((s, d) => s + d.total, 0);
  const attn = won.filter(d => d.flagged || d.unknownRep).length;
  return `
  <div class="row four">
    <div class="card pad"><div class="metric"><span class="mlabel">Deals</span><span class="mval">${list.length}</span>
      <span class="mlabel">${won.length} won &middot; ${list.length - won.length} lost</span></div></div>
    <div class="card pad"><div class="metric"><span class="mlabel">Contract value</span><span class="mval">${fmtK(val)}</span>
      <span class="mlabel">won deals only</span></div></div>
    <div class="card pad"><div class="metric"><span class="mlabel">Commission</span><span class="mval">${fmtK(com)}</span>
      <span class="mlabel">${(com / (val || 1) * 100).toFixed(2)}% of contract value</span></div></div>
    <div class="card pad"><div class="metric"><span class="mlabel">Need a look</span>
      <span class="mval ${attn ? 'link' : ''}">${attn}</span>
      <span class="mlabel">value changed, or rep not on the list</span></div></div>
  </div>
  <div class="card">
    <div class="chead"><h2>Deals</h2><span class="pill plain">2026 onward</span><div class="spacer"></div>
      <input class="search" id="dealQ" placeholder="Search opportunity or rep" value="${esc(S.q)}">
      <div class="seg">${[['all', 'All'], ['won', 'Won'], ['lost', 'Lost'], ['selfgen', 'Self-gen'], ['co', 'Change orders'], ['hold', 'On hold']]
        .map(x => `<button data-df="${x[0]}" aria-pressed="${S.dealFilter === x[0]}">${x[1]}</button>`).join('')}</div></div>
    <div class="scroll"><table><thead><tr><th class="idx">#</th><th>Opportunity</th><th>Team</th><th>Closed</th>
      <th>Setter</th><th>Closer</th><th class="r">Contract</th><th class="r">Setter $</th>
      <th class="r">Closer $</th><th>Pays in</th></tr></thead>
    <tbody>${list.slice(0, 200).map((d, i) => `<tr class="clickable" data-deal="${d.id}" tabindex="0">
      <td class="idx">${i + 1}</td>
      <td>${esc(d.opp)}${d.selfGen ? ' <span class="pill info">Self-gen</span>' : ''}
        ${d.cancelled ? ' <span class="pill crit">Cancelled</span>' : d.flagged ? ' <span class="pill crit">Variance</span>' : ''}${d.unknownRep ? ' <span class="pill warn">Unlisted</span>' : ''}
        ${HOLDS.has(d.id) ? (cancelledUnpaid(d, 'setter') || cancelledUnpaid(d, 'closer')
          ? ' <span class="pill plain">Cancelled before payday</span>'
          : legState(d, 'setter') === 'held' || legState(d, 'closer') === 'held'
          ? ' <span class="pill crit">On hold</span>'
          : legState(d, 'setter') === 'settled' || legState(d, 'closer') === 'settled'
          ? ' <span class="pill plain">Paid outside</span>' : '') : ''}
        ${CO.has(d.id) ? ` <span class="pill ${CO.get(d.id).state === 'applied' ? 'info' : 'warn'}">${CO.get(d.id).cancelled ? (CO.get(d.id).state === 'applied' || CO.get(d.id).state === 'settled' ? 'Clawed back ' : 'Claw back ') : 'Change order '}${fmt0(CO.get(d.id).delta)}</span>` : ''}</td>
      <td class="muted">${esc(d.team || '&mdash;')}</td><td class="n muted">${dday(d.close)}</td>
      <td>${who2(d.canvasser)}${d.hourly ? ' <span class="pill plain">1%</span>' : ''}</td>
      <td>${who2(d.closer)}</td>
      <td class="n r">${fmt0(d.value)}</td>
      <td class="n r">${d.canvPay ? fmt(d.canvPay) : '<span class="dash">--</span>'}</td>
      <td class="n r">${d.closerPay ? fmt(d.closerPay) : '<span class="dash">--</span>'}</td>
      <td class="n muted">${d.won ? dday(d.run) : '<span class="pill plain">Lost</span>'}</td></tr>`).join('')}
    </tbody>${list.length > 200 ? `<tfoot><tr><td colspan="10">Showing 200 of ${list.length}</td></tr></tfoot>` : ''}</table></div></div>`;
};

/* ---- people ---- */
V.people = () => {
  let list = S.role === 'manager' ? EMP.filter(e => scopeName(e.name)) : EMP;
  if (S.q) { const q = S.q.toLowerCase(); list = list.filter(e => (e.name + (e.team || '') + (e.tags || '') + (e.manager || '')).toLowerCase().includes(q)); }
  const ytd = new Map();
  DEALS.filter(d => d.won && d.close >= '2026-01-01').forEach(d => {
    ytd.set(d.canvasser, (ytd.get(d.canvasser) || 0) + d.canvPay);
    ytd.set(d.closer, (ytd.get(d.closer) || 0) + d.closerPay);
  });
  const top = Math.max(1, ...[...ytd.values()]);
  const addQ = QUARTERS.includes(S.adderQ) ? S.adderQ : THIS_Q;
  const addM = new Map(adderLeaders(addQ).map(x => [x.name, x]));
  return `${summerLeaderboard()}<div class="card"><div class="chead"><h2>${S.role === 'manager'
      ? (visibleTo(S.actor).all ? 'All reps' : 'My reps') : 'People'}</h2>
    <span class="pill good">${list.filter(e => e.active).length} active</span>
    <span class="pill plain">${list.filter(e => !e.active).length} inactive</span>
    <div class="spacer"></div>
    <input class="search" id="peopleQ" placeholder="Search name, team or plan" value="${esc(S.q)}">
    ${S.role === 'admin' ? '<button class="btn" data-act="newuser">Add person</button>' : ''}</div>
    <div class="scroll"><table><thead><tr><th class="idx">#</th><th>Name</th><th>Plan</th><th>Team</th>
      <th>Manager</th><th>Recruited by</th><th class="r">2026 commission</th><th></th>
      <th class="r">Vivid Adder<div class="sub">${qLabel(addQ)}</div></th><th>Status</th></tr></thead>
      <tbody>${list.slice(0, 200).map((e, i) => `<tr class="clickable" data-focus="${esc(e.name)}" tabindex="0">
        <td class="idx">${i + 1}</td>
        <td>${who2(e.name)}<div class="sub">since ${dshort(e.start)}</div></td>
        <td>${(e.tags || '').split(',').filter(Boolean).map(t => `<span class="pill plain">${esc(t.trim())}</span>`).join(' ') || '<span class="dash">--</span>'}</td>
        <td class="muted">${esc(e.team || '&mdash;')}</td>
        <td class="muted">${esc(e.manager || '&mdash;')}</td>
        <td class="muted">${esc(e.ref1 || '&mdash;')}${e.ref2 ? `<div class="sub">L2 ${esc(e.ref2)}</div>` : ''}</td>
        <td class="n r">${ytd.get(e.name) ? fmt0(ytd.get(e.name)) : '<span class="dash">--</span>'}</td>
        <td style="width:80px"><div class="bar"><i style="width:${Math.round((ytd.get(e.name) || 0) / top * 100)}%"></i></div></td>
        <td class="n r">${addM.has(e.name) ? '<b style="color:var(--c2)">' + fmt0(addM.get(e.name).amount)
          + '</b><div class="sub">' + adders(addM.get(e.name).count) + '</div>' : '<span class="dash">--</span>'}</td>
        <td>${e.active ? '<span class="pill good">Active</span>' : '<span class="pill plain">Inactive</span>'}</td></tr>`).join('')}</tbody>
      ${list.length > 200 ? `<tfoot><tr><td colspan="10">Showing 200 of ${list.length}</td></tr></tfoot>` : ''}
    </table></div></div>`;
};

/* ---- plans ---- */
/* ---- scheduling a plan change ------------------------------------------- */
function planRow(p, canCancel) {
  const future = p.from > TODAY_D;
  return `<tr>
    <td><b>${dshort(p.from)}</b><div class="sub">${dayOf(p.from)}</div></td>
    <td>${future ? '<span class="pill warn">Scheduled</span>' : '<span class="pill info">In force</span>'}</td>
    <td class="n r">${pct(p.rates.closer)}</td>
    <td class="n r">${pct(p.rates.canvasser)}</td>
    <td class="n r">${pct(p.rates.hourly)}</td>
    <td class="n r muted">${pct(p.summer.tier2)} / ${pct(p.summer.tier3)}</td>
    <td class="muted">${esc(p.note || '&mdash;')}<div class="sub">${esc(p.by || '')}${p.at ? ' &middot; ' + dshort(p.at) : ''}</div></td>
    ${canCancel ? `<td class="r">${future ? `<button class="btn ghost" data-planq="drop:${p.from}">Cancel</button>`
      : '<span class="muted">Started</span>'}</td>` : ''}</tr>`;
}
function planCard() {
  const q = planQueue(), live = planLive(), admin = canEditAll();
  const rows = live.concat(q);
  const tomorrow = (() => { const d = new Date(TODAY_D + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); })();
  return `<div class="card" style="margin-bottom:20px">
    <div class="chead"><h2>Plan changes</h2>
      ${q.length ? `<span class="pill warn">${q.length} scheduled</span>` : '<span class="pill good">Nothing scheduled</span>'}
      ${live.length ? `<span class="pill info">${live.length} in force</span>` : ''}
      <div class="spacer"></div>
      ${admin && !S.planOpen ? '<button class="btn" data-act="planopen">Schedule a change</button>' : ''}</div>
    <div class="cbody" style="padding-top:0">
      <p class="hint" style="margin:0 0 14px">The rates below this card are a working copy. Change them, then
      schedule the whole set from a date. <b>Every deal closing on or after that date is paid at the new rates, and
      everything already closed keeps the rates it was sold under</b> &mdash; so a change can be announced in advance
      without disturbing anything in flight, and no run that has already been paid can move.</p>
      ${admin && S.planOpen ? `<div style="padding:0 0 4px"><div class="adjform">
        <label>Effective from<input id="planFrom" type="date" min="${tomorrow}" value="${S.planFrom || ''}"></label>
        <label>What changed<input id="planNote" type="text" placeholder="Shows in the plan history and on the record"></label>
        <div class="actions">
          <button class="btn" data-act="plansave">Schedule the rates below</button>
          <button class="btn ghost" data-act="planclose">Cancel</button></div>
      </div>${S.planError ? `<div class="err">${esc(S.planError)}</div>` : ''}
      <p class="hint" style="margin:12px 0 0">The date has to be in the future. A plan cannot start today or
      earlier, because deals have already closed under the current one.</p></div>` : ''}
      ${rows.length ? `<div class="scroll"><table>
        <thead><tr><th>Starts</th><th>Status</th><th class="r">Closer</th><th class="r">Setter</th>
          <th class="r">Hourly</th><th class="r">Summer 2 / 3</th><th>Note</th>${admin ? '<th></th>' : ''}</tr></thead>
        <tbody>${rows.map(p => planRow(p, admin)).join('')}</tbody>
      </table></div>` : '<p class="muted" style="margin:0">No plan change has been scheduled. Everything is paid at the rates below.</p>'}
    </div></div>`;
}

V.plans = () => `
  ${planCard()}
  <p class="hint">Every rate the system uses lives here instead of inside a formula. Change one and every screen
  recalculates immediately, so this doubles as a way to price a change before committing to it. Nothing here is
  saved until you schedule it from a date above.</p>
  <div class="row two">
    <div class="card pad"><h2>Commission</h2>
      <div class="rate"><div class="rl"><b>Closer</b><div class="sub">Of contract value, on every won deal</div></div>
        <input type="number" step="0.25" value="${(S.rates.closer * 100).toFixed(2)}" data-rate="closer" aria-label="Closer rate"><span class="unit">%</span></div>
      <div class="rate"><div class="rl"><b>Setter</b><div class="sub">Commission-only setters</div></div>
        <input type="number" step="0.25" value="${(S.rates.canvasser * 100).toFixed(2)}" data-rate="canvasser" aria-label="Setter rate"><span class="unit">%</span></div>
      <div class="rate"><div class="rl"><b>Setter on hourly</b>
        <div class="sub">Tagged <b>Setter, Hourly</b>. Anyone tagged <b>Hourly-2-Commission</b> earns the full setter rate.</div></div>
        <input type="number" step="0.25" value="${(S.rates.hourly * 100).toFixed(2)}" data-rate="hourly" aria-label="Hourly setter rate"><span class="unit">%</span></div>
      <div class="rate"><div class="rl"><b>Self-generated</b><div class="sub">Same person sets and closes, so they earn both legs</div></div>
        <span class="pill info">${pct(S.rates.canvasser + S.rates.closer)}</span></div>
      <div class="rate"><div class="rl"><b>Manager override</b>
        <div class="sub">Three tiers, each on its own rate. Set the seats and rates in Leadership below.</div></div>
        <span class="pill info">${TIERS.map(t => pct(t.rate)).join(' / ')}</span></div>
    </div>
    ${SHOW_RECRUIT ? `<div class="card pad"><h2>Recruiting bonus</h2>
      <div class="grouplabel">Level 1 &middot; people they recruited</div>
      ${[['self', 'Recruit closed their own deal'], ['closer', 'Recruit closed it'], ['setter', 'Recruit set it']]
        .map(x => `<div class="rate"><div class="rl"><b>${x[1]}</b></div>
        <input type="number" step="0.05" value="${(S.recruit.l1[x[0]] * 100).toFixed(2)}" data-rec="l1.${x[0]}" aria-label="Level 1 ${x[0]}"><span class="unit">%</span></div>`).join('')}
      <div class="grouplabel">Level 2 &middot; their recruits&rsquo; recruits</div>
      ${[['self', 'Recruit closed their own deal'], ['closer', 'Recruit closed it'], ['setter', 'Recruit set it']]
        .map(x => `<div class="rate"><div class="rl"><b>${x[1]}</b></div>
        <input type="number" step="0.05" value="${(S.recruit.l2[x[0]] * 100).toFixed(2)}" data-rec="l2.${x[0]}" aria-label="Level 2 ${x[0]}"><span class="unit">%</span></div>`).join('')}
    </div>` : ''}
    <div class="card pad"><h2>Summer weekly bonus</h2>
      <p class="hint" style="margin:6px 0 10px">Setters only. A Sun-Sat week counts when they have two or more
      closed deals in it. The tier rate is added <b>on top of</b> the setter commission already paid on those deals,
      on the same contract value, and lands in the following month&rsquo;s bonus run.</p>
      <div class="rate"><div class="rl"><b>Programme running</b>
        <div class="sub">Weeks are attributed to the month their Sunday falls in</div></div>
        <select class="pick" id="summerOn" aria-label="Summer bonus on" style="min-width:110px">
          <option value="1" ${SUMMER.on ? 'selected' : ''}>On</option>
          <option value="0" ${SUMMER.on ? '' : 'selected'}>Off</option></select></div>
      <div class="rate"><div class="rl"><b>Starts</b><div class="sub">Deals closing on or after this date</div></div>
        <input type="date" id="summerStart" value="${SUMMER.start}" aria-label="Start date"
          style="background:var(--card);border:1px solid var(--line-2);border-radius:4px;padding:8px 10px"></div>
      <div class="rate"><div class="rl"><b>Ends</b><div class="sub">Leave empty to keep running</div></div>
        <input type="date" id="summerEnd" value="${SUMMER.end}" aria-label="End date"
          style="background:var(--card);border:1px solid var(--line-2);border-radius:4px;padding:8px 10px"></div>
      <div class="rate"><div class="rl"><b>2 deals in a week</b>
        <div class="sub">On top of the base setter rate, so ${pct(S.rates.canvasser + SUMMER.tier2)} in all</div></div>
        <input type="number" step="0.5" value="${(SUMMER.tier2 * 100).toFixed(2)}" data-summer="tier2" aria-label="Two deal rate"><span class="unit">%</span></div>
      <div class="rate"><div class="rl"><b>3 or more deals</b>
        <div class="sub">On top of the base setter rate, so ${pct(S.rates.canvasser + SUMMER.tier3)} in all</div></div>
        <input type="number" step="0.5" value="${(SUMMER.tier3 * 100).toFixed(2)}" data-summer="tier3" aria-label="Three deal rate"><span class="unit">%</span></div>
      <div class="rate"><div class="rl"><b>Qualifying so far</b>
        <div class="sub">Setters with at least one qualifying week since ${dshort(SUMMER.start)}</div></div>
        <b>${summerWeeks(null).filter(r => r.qualifying > 0).length}</b></div>
    </div>
    <div class="card pad"><h2>Other bonuses</h2>
      ${SHOW_RECRUIT ? `<div class="rate"><div class="rl"><b>${esc(D.mavryckPlan.owner)} &mdash; ${pct(D.mavryckPlan.rate)} on named recruits</b>
        <div class="sub">On top of the standard level 1 and 2 bonus, limited to ${D.mavryckPlan.members.map(esc).join(', ')}.</div></div>
        <span class="pill warn">${pct(D.mavryckPlan.rate)}</span></div>` : ''}
      <div class="rate"><div class="rl"><b>Contests and bonuses</b>
        <div class="sub">Added to a person for a specific run, with a reason that shows on their statement</div></div>
        <button class="btn ghost" data-act="newadj">Add</button></div>
      <div class="rate"><div class="rl"><b>Chargebacks</b>
        <div class="sub">A cancellation after the 3-day ROC window claws the commission back</div></div>
        <button class="btn ghost" data-act="newadj">Add</button></div>
      <div class="rate"><div class="rl"><b>Open adjustments</b>
        <div class="sub">${ADJ.filter(a => !a.approved).length} waiting on approval</div></div>
        <button class="btn ghost" data-nav="runs">See runs</button></div>
    </div>

    <div class="card pad"><h2>Pay calendar</h2>
      <div class="rate"><div class="rl"><b>Commission runs</b><div class="sub">Weekly</div></div><span class="pill info">Every Friday</span></div>
      <div class="rate"><div class="rl"><b>Holdback</b>
        <div class="sub">A deal pays on the first Friday at least 10 days after it closes, so each run covers
        a Wednesday-to-Tuesday week of closings</div></div>
        <b>10 days</b></div>
      <div class="rate"><div class="rl"><b>Next pay date</b>
        <div class="sub">${firstOpenRun() ? 'Covers ' + windowLabel(firstOpenRun()) : 'Every run is frozen'}</div></div>
        <b>${firstOpenRun() ? dday(firstOpenRun()) : '&mdash;'}</b></div>
      <div class="rate"><div class="rl"><b>${ifRec('Recruiting and override', 'Override')}</b>
        <div class="sub">A month&rsquo;s bonuses pay on the first Friday after the 10th of the next month</div></div>
        <span class="pill info">Monthly</span></div>
      <div class="rate"><div class="rl"><b>Freeze</b>
        <div class="sub">How long before the Friday payday the run locks. Nothing can be edited after this.</div></div>
        <select class="pick" id="freezeDays" aria-label="Freeze day" style="min-width:130px">
          <option value="1" ${S.freezeDays === 1 ? 'selected' : ''}>Thursday</option>
          <option value="2" ${S.freezeDays === 2 ? 'selected' : ''}>Wednesday</option>
        </select>
        <select class="pick" id="freezeTime" aria-label="Freeze time" style="min-width:110px">
          ${['06:00', '07:00', '08:00', '09:00', '17:00', '20:00', '22:00'].map(t => {
            const hh = +t.slice(0, 2);
            return `<option value="${t}" ${S.freezeTime === t ? 'selected' : ''}>${(hh % 12 || 12)}:00 ${hh < 12 ? 'AM' : 'PM'}</option>`;
          }).join('')}</select></div>
      <div class="rate"><div class="rl"><b>Time zone</b>
        <div class="sub">Every freeze and payday is Mountain Time, shifting with daylight saving on its own</div></div>
        <b>${tzAbbr(TODAY_D)}</b></div>
      <div class="rate"><div class="rl"><b>Next freeze</b>
        <div class="sub">${firstOpenRun() ? 'For the ' + dshort(firstOpenRun()) + ' payday' : 'Every run is frozen'}</div></div>
        <b>${firstOpenRun() ? freezeLabel(firstOpenRun()) : '&mdash;'}</b></div>
      <div class="rate"><div class="rl"><b>After the freeze</b>
        <div class="sub">Late change orders, holds and adjustments roll into the next open run</div></div>
        <span class="pill info">Roll forward</span></div>
      <div class="rate"><div class="rl"><b>Change orders</b>
        <div class="sub">Only the difference is paid: commission in the next open run, ${ifRec('recruiting and override', 'override')} in the next bonus run</div></div>
        <span class="pill info">True-up</span></div>
    </div>
  </div>
  ${adderCard()}
  ${leadershipCard()}
  ${adminCard()}`;

/* ---- Vivid Adder balances ---- */
function adderCard() {
  const q = QUARTERS.includes(S.adderQ) ? S.adderQ : THIS_Q;
  const rows = adderLeaders(q);
  const count = rows.reduce((a, x) => a + x.count, 0);
  const total = count * S.adderRate;
  const deals = DEALS.filter(d => d.won && (+d.adder || 0) !== 0 && quarterOf(d.close) === q).length;
  const qTot = QUARTERS.map(k => {
    const n = DEALS.filter(d => d.won && quarterOf(d.close) === k)
      .reduce((a, d) => a + (+d.adder || 0), 0);
    return { q: k, count: n, amount: n * S.adderRate };
  });
  const grand = qTot.reduce((a, x) => a + x.amount, 0);
  return `<div class="card" style="margin-top:20px">
    <div class="chead"><h2>Vivid Adder</h2>
      <span class="pill info">${count} adders</span>
      <span class="pill good">${fmt0(total)} in ${qLabel(q)}</span>
      <span class="pill ${adderPaid(q) ? 'good' : 'info'}">${adderPaid(q) ? 'Paid' : 'Pays'} ${dshort(adderPayday(q))}</span>
      <div class="spacer"></div>
      <span class="mlabel">A count from Odoo &middot; not commission</span></div>
    <div class="cbody">
    <p class="hint" style="margin:0 0 18px">Odoo carries a <b>VIVID Adder</b> count on some won deals &mdash;
    a number of adders, not a dollar figure. Each one is worth a fixed amount and accrues to whoever closed the
    deal. Balances are kept <b>per calendar quarter</b> of the closing date, so each quarter starts from zero,
    and a quarter pays out <b>two quarters later</b> &mdash; on the first Friday after the 10th of that
    quarter's first month. Q1 pays in July, Q2 in October, Q3 the following January, Q4 the following April.
    It is not commission: no percentage applies to it, it is not tied to the weekly commission run, and it is
    not in any payable total.</p>
    <div class="seg" style="margin-bottom:18px">${QUARTERS.map(k =>
      `<button data-adderq="${k}" aria-pressed="${k === q}">${qLabel(k)}</button>`).join('')}</div>
    <div class="row two split"><div>
    <div class="rate"><div class="rl"><b>Worth per adder</b>
      <div class="sub">Change this and every balance recalculates</div></div>
      <span class="unit">$</span>
      <input type="number" step="25" min="0" value="${S.adderRate}" data-adderrate="1" aria-label="Value of one adder"></div>
    <div class="rate"><div class="rl"><b>Adders in ${qLabel(q)}</b>
      <div class="sub">${windowOf(q)} &middot; ${deals} won deal${deals === 1 ? '' : 's'} carried one</div></div>
      <b>${count}</b></div>
    <div class="rate"><div class="rl"><b>Closers with a balance</b>
      <div class="sub">this quarter</div></div>
      <b>${rows.length}</b></div>
    <div class="rate"><div class="rl"><b>${qLabel(q)} balance</b>
      <div class="sub">${count} &times; ${fmt0(S.adderRate)}</div></div>
      <b class="n" style="color:var(--c2)">${fmt0(total)}</b></div>
    <div class="grouplabel">Every quarter</div>
    ${qTot.map(x => `<div class="rate"><div class="rl"><b>${qLabel(x.q)}</b>
      <div class="sub">${windowOf(x.q)}${x.q === THIS_Q ? ' &middot; current' : ''}</div>
      <div class="sub">${adderPaid(x.q) ? 'paid' : 'pays'} ${dday(adderPayday(x.q))}</div></div>
      <span class="mlabel">${x.count} adders</span>
      <b class="n">${fmt0(x.amount)}</b></div>`).join('')}
    <div class="rate"><div class="rl"><b>All quarters</b>
      <div class="sub">Every won deal since 1 Jan 2026</div></div>
      <b class="n">${fmt0(grand)}</b></div>
    </div><div>
    <div class="grouplabel">Balances &middot; ${qLabel(q)}</div>
    <p class="hint" style="margin:0 0 12px">Closings ${windowOf(q)}.
      ${adderPaid(q) ? 'Paid out' : 'Pays out'} <b>${dday(adderPayday(q))}</b>,
      in ${qLabel(adderPayQuarter(q))}.</p>
    <div class="scroll"><table>
      <thead><tr><th>Closer</th><th>Team</th><th class="r">Deals</th><th class="r">Adders</th>
        <th class="r">Balance</th></tr></thead>
      <tbody>${rows.map(x => { const e = byName.get(x.name) || {};
        return `<tr class="clickable" data-focus="${esc(x.name)}" tabindex="0">
          <td>${who2(x.name)}</td><td class="muted">${esc(e.team || '&mdash;')}</td>
          <td class="n r muted">${x.deals}</td>
          <td class="n r">${x.count}</td>
          <td class="n r"><b style="color:${x.amount < 0 ? 'var(--crit)' : 'var(--c2)'}">${fmt0(x.amount)}</b></td></tr>`; }).join('')
      || `<tr><td colspan="5" class="muted">No adders on deals closing in ${qLabel(q)}.</td></tr>`}</tbody>
      <tfoot><tr><td colspan="3">All closers</td><td class="r">${count}</td>
        <td class="r">${fmt0(total)}</td></tr></tfoot>
    </table></div>
    </div></div>
  </div></div>`;
}

function adminCard() {
  const can = ['Change every rate and plan', 'Assign leadership seats', 'Freeze a run for payroll',
    'Hold, release and settle commission', 'Enter, move and remove adjustments', 'Apply change orders',
    'Release what the CRM held',
    'Add and edit people', 'See every rep in every region'];
  return `<div class="card" style="margin-top:20px">
    <div class="chead"><h2>Who has access</h2>
      <span class="pill info">${ADMINS.length} full admins</span>
      <span class="pill">${VIEWERS.length} read-only</span>
      <div class="spacer"></div>
      <span class="mlabel">Back office &middot; not on the sales roster</span></div>
    <div class="cbody">
      <p class="hint" style="margin:0 0 18px">Full rights are held by two accounts. Three more accounts see the
      whole ledger and can change nothing. Everyone else sees the dashboard through a leadership seat or as
      themselves &mdash; managers over their regions, reps only their own pay. Anything that moves money records
      who did it.</p>
      <div class="grouplabel">Full admin &middot; can change money</div>
      <div class="row two" style="margin-bottom:20px">
        ${ADMINS.map(n => `<div class="card pad" style="box-shadow:none">
          <div class="who" style="gap:12px">${avatar(n, true)}
            <div><b style="color:var(--ink-strong);font-size:15px">${esc(n)}</b>
              <div class="sub">Full admin${S.role === 'admin' && n === S.admin ? ' &middot; signed in' : ''}</div></div></div>
        </div>`).join('')}
      </div>
      <div class="grouplabel">Read-only &middot; sees everything, changes nothing</div>
      <div class="row three" style="margin-bottom:20px">
        ${VIEWERS.map(n => `<div class="card pad" style="box-shadow:none">
          <div class="who" style="gap:12px">${avatar(n, true)}
            <div><b style="color:var(--ink-strong);font-size:15px">${esc(n)}</b>
              <div class="sub">Read-only${S.role === 'viewer' && n === S.viewer ? ' &middot; signed in' : ''}</div></div></div>
        </div>`).join('')}
      </div>
      <div class="grouplabel">What each account can do</div>
      <div class="scroll"><table>
        <thead><tr><th>Ability</th><th class="r">Full admin</th><th class="r">Read-only</th></tr></thead>
        <tbody>${can.map(c => `<tr><td>${c}</td>
          <td class="r"><span class="pill good">Yes</span></td>
          <td class="r">${/^See every rep/.test(c) ? '<span class="pill good">Yes</span>'
            : '<span class="pill">View only</span>'}</td></tr>`).join('')}
          <tr><td>Export a run to CSV, Excel or a report</td>
            <td class="r"><span class="pill good">Yes</span></td>
            <td class="r"><span class="pill good">Yes</span></td></tr>
        </tbody></table></div>
    </div></div>`;
}

function leadershipCard() {
  const month = effectiveMonth();
  const admin = S.role === 'admin';
  const staff = EMP.filter(e => e.active).map(e => e.name).sort();
  const rowsFor = overrideRows(month);
  const cost = k => rowsFor.filter(r => r.tierKey === k).reduce((a, r) => a + r.amount, 0);
  const picker = (tier, region) => {
    const seat = seatOf(tier, region);
    const now = seatPerson(tier, region, month);
    const past = seat && seat.history.filter(h => h.person && h.person !== now);
    const trail = past && past.length
      ? `<div class="sub">was ${past.map(h => esc(h.person)).join(', ')}</div>` : '';
    if (!admin) return (now ? who2(now) : '<span class="dash">--</span>') + trail;
    return `<select class="pick" data-seat="${tier}:${esc(region)}" aria-label="${tier} for ${esc(region)}"
        style="min-width:148px">
      <option value="">Unassigned</option>
      ${staff.map(n => `<option ${now === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
    </select>${trail}`;
  };
  return `<div class="card" style="margin-top:20px">
    <div class="chead"><h2>Leadership and override plans</h2>
      <div class="spacer"></div><span class="mlabel">Cost shown for ${monLabel(month)}</span></div>
    <div class="cbody">
      <p class="hint" style="margin:0 0 18px">Each tier earns its own percentage of its region&rsquo;s won revenue,
      for the month a deal closed. One person can hold more than one seat and earns on each &mdash; the Team Manager
      and the Director can be the same person or two different people, per region. Leave a seat unassigned and nothing
      is paid for it. <b>A change takes effect from ${monLabel(month)}</b>, the earliest month whose bonus run has not
      frozen; months already paid keep whoever held the seat then.</p>
      <div class="row three" style="margin-bottom:22px">
        ${TIERS.map(t => `<div class="card pad" style="box-shadow:none">
          <div class="metric"><span class="mlabel">${t.name}</span>
            <div style="display:flex;align-items:baseline;gap:10px">
              <input type="number" step="0.25" min="0" value="${(t.rate * 100).toFixed(2)}"
                data-tier="${t.key}" aria-label="${t.name} rate" ${admin ? '' : 'disabled'}
                style="width:86px;text-align:right;background:var(--card);border:1px solid var(--line-2);
                border-radius:4px;padding:8px 10px;font-weight:600">
              <span class="mlabel">% of won revenue</span></div>
            <span class="mlabel">${t.note}</span>
            <span class="mlabel">${REGIONS.filter(r => seatPerson(t.key, r, month)).length} of ${REGIONS.length} seats
              &middot; ${fmt0(cost(t.key))} in ${monLabel(month)}</span>
          </div></div>`).join('')}
      </div>
      <div class="scroll"><table>
        <thead><tr><th>Region</th>${TIERS.map(t => `<th>${t.name} &middot; ${pct(t.rate)}</th>`).join('')}
          <th class="r">${monLabel(month)} revenue</th><th class="r">Override cost</th></tr></thead>
        <tbody>${REGIONS.map(region => {
          const rev = regionRevenue(month, region);
          const c = rowsFor.filter(r => r.region === region).reduce((a, r) => a + r.amount, 0);
          return `<tr><td class="name">${esc(region)}</td>
            ${TIERS.map(t => `<td>${picker(t.key, region)}</td>`).join('')}
            <td class="n r muted">${fmt0(rev)}</td>
            <td class="n r">${c ? `<b>${fmt(c)}</b>` : '<span class="dash">--</span>'}</td></tr>`;
        }).join('')}</tbody>
        <tfoot><tr><td colspan="${TIERS.length + 1}">Total for ${monLabel(month)}</td>
          <td class="n r">${fmt0(REGIONS.reduce((a, r) => a + regionRevenue(month, r), 0))}</td>
          <td class="r">${fmt(rowsFor.reduce((a, r) => a + r.amount, 0))}</td></tr></tfoot>
      </table></div>
      <div class="grouplabel">Who earns what</div>
      <div class="scroll"><table><thead><tr><th>Person</th><th>Seats held</th>
        <th class="r">${monLabel(month)} override</th></tr></thead>
        <tbody>${overrideByPerson(month).map(p => `<tr class="clickable" data-focus="${esc(p.name)}" tabindex="0">
          <td>${who2(p.name)}</td>
          <td class="muted">${p.parts.map(x => esc(x.tier) + ' &middot; ' + esc(x.region) + ' at ' + pct(x.rate)).join('<br>')}</td>
          <td class="n r"><b>${fmt(p.amount)}</b></td></tr>`).join('')
        || '<tr><td colspan="3" class="muted">No seats assigned yet.</td></tr>'}</tbody>
      </table></div>
    </div></div>`;
}

/* ---- checks ---- */
V.checks = () => `
  <p class="hint">Found by recomputing your workbook rather than reading it. The first two changed what people
  were actually paid.</p>
  ${checks().map(q => `<div class="card" style="margin-bottom:20px">
    <div class="chead"><h2>${q.title}</h2>
      <span class="pill ${q.sev === 'crit' ? 'crit' : 'warn'}">${q.n} affected</span></div>
    <div class="cbody"><p style="margin:0 0 18px;max-width:84ch;color:var(--ink-2)">${q.what}</p>
    ${q.rows && q.rows.length ? `<div class="scroll"><table><thead><tr><th>Opportunity</th><th>Closed</th>
      <th>Setter</th><th>Closer</th><th class="r">Contract</th><th class="r">Paid on</th><th class="r">Gap</th></tr></thead>
      <tbody>${q.rows.slice(0, 6).map(d => `<tr class="clickable" data-deal="${d.id}" tabindex="0"><td>${esc(d.opp)}</td>
        <td class="n muted">${dtiny(d.close)}</td><td>${esc(d.canvasser)}</td><td>${esc(d.closer)}</td>
        <td class="n r">${fmt0(d.value)}</td><td class="n r muted">${fmt0(d.baseImplied)}</td>
        <td class="n r"><b style="color:${d.variance < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt0(d.variance)}</b></td></tr>`).join('')}</tbody>
      ${q.rows.length > 6 ? `<tfoot><tr><td colspan="7">Showing 6 of ${q.rows.length}</td></tr></tfoot>` : ''}</table></div>` : ''}
    </div></div>`).join('')}`;

/* ---- one deal ---- */
function dealPanel(id) {
  const d = DEALS[id];
  const rows = [
    ['Status', d.cancelled ? '<span class="pill crit">Cancelled</span>' + (CO.has(d.id) ? ' <span class="sub" style="display:inline">'
        + ({ applied: 'clawed back', settled: 'clawed back outside the ledger', declined: 'left as paid', pending: 'claw-back waiting in the queue' }[CO.get(d.id).state] || '') + '</span>' : '')
      : d.won ? '<span class="pill good">Won</span>' : '<span class="pill crit">Lost</span>'],
    ['Sales team', esc(d.team || '&mdash;')], ['Stage', esc(d.stage || '&mdash;')],
    ['In Odoo', odooLink(d)
      ? `<a href="${odooLink(d)}" target="_blank" rel="noopener">Lead #${d.odooId} <span aria-hidden="true" style="opacity:.6">&#8599;</span></a>
         <div class="sub">the CRM record this deal reads from &mdash; contract value, stage and adder come from there</div>`
      : `<span class="muted">No CRM record matched</span>
         <div class="sub">the CRM has no won lead by this name and closing date &mdash; usually renamed in Odoo since the export</div>`],
    ['Closed', dday(d.close)],
    ['Commission pays', dday(d.run) + ' <span class="pill ' + (d.state === 'paid' ? 'good' : d.state === 'open' ? 'warn' : 'plain') + '">'
      + (d.state === 'paid' ? 'Paid' : d.state === 'open' ? 'Open' : 'Scheduled') + '</span>'
      + '<div class="sub">that run covers ' + windowLabel(d.run) + ', and freezes ' + freezeLabel(d.run) + '</div>'],
    ['Bonuses pay', d.month && BONUS_OF.get(d.month)
      ? dday(BONUS_OF.get(d.month)) + '<div class="sub">' + monLabel(d.month)
        + ifRec(' recruiting, override and summer bonus', ' override and summer bonus') + '</div>' : '&mdash;'],
    ['Contract value', fmt(d.value)],
    ['Units', d.units + ' windows / doors' + ((+d.adder || 0) ? ' &middot; ' + adders(adderOn(d))
      + (adderCut(d) ? ' &middot; ' + adderCut(d) + ' deducted' : '') : '')],
    ['Setter', who2(d.canvasser) + (d.hourly ? ' <span class="pill plain">Hourly &middot; 1%</span>' : '')],
    ['Closer', who2(d.closer) + (d.selfGen ? ' <span class="pill info">Self-gen</span>' : '')]
  ];
  return `<div class="row two">
    <div class="card pad"><h2 style="margin-bottom:16px">Deal</h2>
      <table>${rows.map(r => `<tr><td class="muted" style="width:150px;border:0;padding:9px 0">${r[0]}</td>
        <td style="border:0;padding:9px 0">${r[1]}</td></tr>`).join('')}</table></div>
    <div class="card pad"><h2 style="margin-bottom:16px">Commission on this deal</h2>
      <table><tbody>
        <tr><td>Setter${d.hourly ? ' &middot; hourly' : ''}</td>
          <td class="n r muted">${pct(d.hourly ? S.rates.hourly : S.rates.canvasser)}</td>
          <td class="n r">${fmt(d.canvPay)}</td></tr>
        <tr><td>Closer</td><td class="n r muted">${pct(S.rates.closer)}</td><td class="n r">${fmt(d.closerPay)}</td></tr>
      </tbody><tfoot><tr><td colspan="2">Total</td><td class="r">${fmt(d.total)}</td></tr></tfoot></table>
      ${d.flagged ? `<div class="note" style="margin:22px 0 0"><span class="tag">Value changed after it was paid</span>
        Commission was worked out on a contract value of <b>${fmt(d.baseImplied)}</b>, but the deal now
        ${d.cancelled ? 'is cancelled and worth <b>' + fmt(0) + '</b>' : 'reads <b>' + fmt(commValue(d)) + '</b>'} &mdash; a gap of ${fmt(d.variance)}. Nobody was paid on the difference.</div>` : ''}
      ${d.notes ? `<div class="grouplabel">Notes</div><p style="margin:0">${esc(d.notes)}</p>` : ''}
    </div></div>
  ${CO.has(d.id) ? coDealCard(d) : ''}
  ${d.won && d.closer && ((+d.adder || 0) || adderCut(d)) ? dealAdderCard(d) : ''}
  ${d.won && (d.canvPay || d.closerPay || cancelledUnpaid(d, 'setter') || cancelledUnpaid(d, 'closer')) ? holdCard(d) : ''}`;
}

function coDealCard(d) {
  const co = CO.get(d.id), e = coEffect(d), admin = S.role === 'admin';
  const bon = e.total - e.setter - e.closer;
  const row = (what, who, amt) => `<tr><td>${what}</td><td class="muted">${esc(who)}</td>
    <td class="n r"><b style="color:${amt < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt(amt)}</b></td></tr>`;
  return `<div class="card pad" style="margin-top:20px">
    <h2>${co.cancelled ? 'Cancellation' : 'Change order'}</h2>
    <p class="hint" style="margin:6px 0 16px">${co.cancelled ? '' : co.cut && Math.abs(co.delta + co.cut) < 0.01
      ? adders(adderCut(d)) + ' was deducted after this deal was paid on. The contract value is unchanged at '
        + fmt0(d.value) + ' &mdash; what moved is the figure commission is worked out from.'
      : co.cut ? 'A Vivid Adder was deducted, and the contract value moved, after this deal was paid on.'
      : 'The contract value moved after this deal was paid on.'}
    ${co.cancelled ? '<b>This job was cancelled after commission had already gone out.</b> Clawing it back reverses '
      + 'the setter and closer commission' + ifRec(', both levels of recruiting bonus and', ' and') + ' the override, in the next open run. '
      : ''}${co.state === 'applied' ? 'It has been applied, so only the difference is paid out.'
      : co.state === 'settled' ? 'It was <b>already applied outside this ledger</b>' + (co.settledRun ? ' &mdash; in ' + settledLabel(co.settledRun) : '')
        + (co.by ? ', recorded by ' + esc(co.by) : '') + (co.at ? ' on ' + dshort(co.at) : '')
        + '. The deal is treated as paid on the new value, and nothing is trued up again. Undo puts it back in the queue.'
      : co.state === 'declined' ? 'It was reviewed and deliberately not applied' + (co.by ? ' by ' + esc(co.by) : '')
        + (co.at ? ' on ' + dshort(co.at) : '') + ', so the difference does not move. Reopening puts it back in the queue.'
      : 'Nothing has been paid on the difference yet.'}</p>
    <div class="metricgrid" style="margin-bottom:20px">
      <div class="metric"><span class="mlabel">Paid on</span><span class="mval xs">${fmt0(d.baseImplied)}</span></div>
      <div class="metric"><span class="mlabel">${adderCut(d) ? 'Pays on now' : 'Contract value now'}</span>
        <span class="mval xs">${fmt0(commValue(d))}</span>
        ${adderCut(d) ? `<span class="sub">contract ${fmt0(d.value)} less ${adders(adderCut(d))}</span>` : ''}</div>
      <div class="metric"><span class="mlabel">Change</span>
        <span class="mval xs" style="color:${co.delta < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt0(co.delta)}</span></div>
      <div class="metric"><span class="mlabel">Status</span>
        <span style="margin-top:8px"><span class="pill ${co.state === 'applied' ? 'info' : co.state === 'settled' ? 'good' : co.state === 'declined' ? 'plain' : 'warn'}">${co.state === 'applied' ? 'Applied' : co.state === 'settled' ? 'Applied outside' : co.state === 'declined' ? 'Not applied' : 'Waiting'}</span></span></div>
    </div>
    <div class="scroll"><table><thead><tr><th>What it changes</th><th>Who</th><th class="r">Amount</th></tr></thead>
      <tbody>
        ${e.setter ? row('Setter commission at ' + pct(d.hourly ? S.rates.hourly : S.rates.canvasser), d.canvasser, e.setter) : ''}
        ${e.closer ? row('Closer commission at ' + pct(S.rates.closer), d.closer, e.closer) : ''}
        ${e.recruit.map(l => row('Recruiting ' + l.lvl + ' on ' + esc(l.on), l.to, l.amt)).join('')}
        ${e.override.map(l => row('Override &middot; ' + esc(l.tier) + ', ' + esc(l.region), l.to, l.amt)).join('')}
        ${e.summer ? row('Summer weekly bonus at ' + pct(e.summer.rate), e.summer.to, e.summer.amt) : ''}
        ${e.adder ? row('Vivid Adder &times;' + e.adder.count + ' &middot; ' + qLabel(e.adder.q), e.adder.to, e.adder.amt) : ''}
      </tbody>
      <tfoot><tr><td colspan="2">Total effect &middot; ${fmt(e.setter + e.closer)} commission, ${fmt(bon - (e.adder ? e.adder.amt : 0))} bonuses${e.adder ? ', ' + fmt(e.adder.amt) + ' adder' : ''}</td>
        <td class="r">${fmt(e.total)}</td></tr></tfoot></table></div>
    ${co.state === 'applied' ? `<p class="hint" style="margin:16px 0 0">Commission
      ${co.commRun ? 'trues up in the ' + dshort(co.commRun) + ' run' : 'is folded into the ' + dshort(d.run) + ' run, which has not gone out yet'}.
      Bonuses ${co.bonusRun ? 'true up in the ' + dshort(co.bonusRun) + ' bonus run'
        : BONUS_OF.get(d.month) ? 'are folded into the ' + dshort(BONUS_OF.get(d.month)) + ' bonus run, which has not gone out yet' : 'are unaffected'}.
      ${e.summer ? 'The summer weekly bonus ' + (co.summerRun ? 'trues up in the ' + dshort(co.summerRun) + ' bonus run.'
        : 'is folded into the bonus run for that week, which has not gone out yet.') : ''}
      ${e.adder ? 'The ' + adders(e.adder.count) + ' ' + (e.adder.paid
        ? 'had already been paid with the ' + qLabel(e.adder.q) + ' balance, so ' + fmt0(-e.adder.amt) + ' is recovered in the next open bonus run.'
        : 'simply ' + (e.adder.count === 1 ? 'comes' : 'come') + ' off the ' + qLabel(e.adder.q) + ' balance before it pays on ' + dshort(e.adder.payday) + '.') : ''}</p>` : ''}
    ${admin ? `<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;align-items:center">
      ${co.state === 'applied' || co.state === 'settled' ? `<button class="btn ghost" data-co="undo:${d.id}">Undo</button>`
        : co.state === 'declined' ? `<button class="btn ghost" data-co="undo:${d.id}">Reopen</button>`
        : `<button class="btn" data-co="apply:${d.id}">${co.cancelled ? 'Claw back' : 'Apply change order'}</button>
           <button class="btn ghost" data-co="decline:${d.id}">${co.cancelled ? 'Leave it' : 'Do not apply'}</button>
           <span style="flex:1 1 100%;display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px">
             <button class="btn ghost" data-co="settle:${d.id}">Already applied</button>
             <span class="sub">in</span> ${settleRunPicker('coSettleRun:' + d.id)}
             <span class="sub">&mdash; the difference was paid or recovered then, so nothing is trued up again</span></span>`}</div>` : ''}
  </div>`;
}


/* ---- summer weekly bonus, on the run and as an office leaderboard ---- */
function summerCard(sh) {
  const months = summerMonthsFor(sh.date);
  if (!SUMMER.on) return '';
  const inRun = months.length;
  const rows = [];
  months.forEach(m => summerWeeks(m).forEach(x => { if (x.total) rows.push(Object.assign({ month: m }, x)); }));
  const mine = rows.filter(r => scopeName(r.name));
  const total = mine.reduce((a, r) => a + r.total, 0);

  /* program-wide leaderboard, grouped by office */
  const all = summerWeeks(null).filter(r => r.qualifying > 0 && scopeName(r.name));
  const offices = [...new Set(all.map(r => (byName.get(r.name) || {}).team || 'Unassigned'))].sort();
  return `<div class="card">
    <div class="chead"><h2>Summer weekly bonus</h2>
      ${inRun ? `<span class="pill info">${fmt0(total)} in this run</span>` : '<span class="pill plain">Not in this run</span>'}
      <div class="spacer"></div>
      <span class="mlabel">2 deals in a Sun-Sat week adds ${pct(SUMMER.tier2)} &middot; 3 or more adds ${pct(SUMMER.tier3)}</span></div>
    <div class="cbody" style="padding-top:0">
      <p class="hint" style="margin:0 0 16px">Setters only, on the deals they set. A week counts when the setter has
      two or more closed deals in it, Sunday to Saturday. The bonus is that week&rsquo;s contract value at the tier rate,
      <b>on top of the setter commission they were already paid</b> &mdash; so a three-deal week is
      ${pct(S.rates.canvasser)} plus ${pct(SUMMER.tier3)}, ${pct(S.rates.canvasser + SUMMER.tier3)} in all.
      Weeks with one deal or none pay nothing. Self-generated deals still count as a set.
      A month&rsquo;s weeks are payable in the following month&rsquo;s bonus run &mdash; ${monLabel(months[0] || MONTHS[0])}
      pays ${months.length ? dshort(sh.date) : 'in its own run'}.</p>
      ${inRun ? `<div class="scroll"><table>
        <thead><tr><th class="idx">#</th><th>Setter</th><th>Office</th><th>Month</th>
          <th class="r">Qualifying weeks</th><th class="r">Deals earning</th><th class="r">Bonus</th><th></th></tr></thead>
        <tbody>${mine.map((r, i) => { const e = byName.get(r.name) || {}; return `<tr class="clickable"
          data-setter="${esc(r.name + '|' + r.month)}" tabindex="0">
          <td class="idx">${i + 1}</td><td>${who2(r.name)}</td>
          <td class="muted">${esc(e.team || '&mdash;')}</td>
          <td class="muted">${monLabel(r.month)}</td>
          <td class="n r">${r.qualifying}</td><td class="n r">${r.deals}</td>
          <td class="n r"><b>${fmt(r.total)}</b></td>
          <td class="r muted">${S.openSetter === r.name + '|' + r.month ? 'hide' : 'weeks'}</td></tr>
          ${S.openSetter === r.name + '|' + r.month ? `<tr><td></td><td colspan="7" style="background:var(--card-2)">
            <table style="margin:6px 0"><thead><tr><th>Opportunity</th><th>Closed</th><th>Qualifying week</th>
              <th class="r">Contract value</th><th class="r">Base paid</th><th class="r">Bonus tier</th>
              <th class="r">Extra earned</th></tr></thead>
            <tbody>${r.weeks.filter(w => w.qualifying).flatMap(w => w.deals.map(d => `<tr class="clickable"
              data-deal="${d.id}" tabindex="0">
              <td>${esc(d.opp)}</td>
              <td class="n muted">${dshort(d.close)}</td>
              <td class="muted">${weekLabel(w.week)}<div class="sub">${w.count} deals set that week</div></td>
              <td class="n r">${fmt0(comBase(d))}</td>
              <td class="n r muted">${fmt(d.canvPay)} at ${pct(w.baseRate)}</td>
              <td class="n r"><span class="pill ${w.count >= 3 ? 'warn' : 'good'}">+${pct(w.rate)}</span></td>
              <td class="n r"><b>${fmt(comBase(d) * w.rate)}</b></td></tr>`)).join('')}</tbody>
            <tfoot><tr><td colspan="6">${r.deals} deals across ${r.qualifying} qualifying weeks</td>
              <td class="r">${fmt(r.total)}</td></tr></tfoot></table></td></tr>` : ''}`;
        }).join('')}</tbody>
        <tfoot><tr><td colspan="6">${mine.length} setter${mine.length === 1 ? '' : 's'}</td>
          <td class="r">${fmt(total)}</td><td></td></tr></tfoot></table></div>`
      : `<p class="muted" style="margin:0 0 8px">This run carries no summer bonus. It pays with the monthly bonuses
         &mdash; next in the ${nextBonusRun() ? dshort(nextBonusRun()) : 'next'} run.</p>`}

    </div></div>`;
}

function summerLeaderboard() {
  const all = summerWeeks(null).filter(r => r.qualifying > 0 && scopeName(r.name));
  const offices = [...new Set(all.map(r => (byName.get(r.name) || {}).team || 'Unassigned'))].sort();
  if (!SUMMER.on || !all.length) return '';
  return `<div class="card" style="margin-bottom:20px">
    <div class="chead"><h2>Summer bonus leaderboard</h2>
      <span class="pill info">${all.length} qualifying</span>
      <div class="spacer"></div>
      <span class="mlabel">Since ${dshort(SUMMER.start)} &middot; ranked by qualifying weeks</span></div>
    <div class="cbody"><div class="row three" style="margin-bottom:0">
      ${offices.map(off => {
        const list = all.filter(r => ((byName.get(r.name) || {}).team || 'Unassigned') === off);
        return `<div class="card pad" style="box-shadow:none">
          <div class="mlabel" style="margin-bottom:4px">${esc(off)}</div>
          <div class="mval xs" style="margin-bottom:10px">${list.length}
            <span class="mlabel" style="font-size:12px">qualifying</span></div>
          ${list.slice(0, 8).map(r => `<div class="trow" style="padding:6px 0">
            ${who2(r.name)}<span class="lvl">${r.qualifying} wk</span>
            <span class="amt">${fmt0(r.total)}</span></div>`).join('')}
          ${list.length > 8 ? `<div class="sub">and ${list.length - 8} more</div>` : ''}
        </div>`;
      }).join('')}
    </div></div></div>`;
}

/* ---- what has to be settled before Thursday ---- */
function freezeCard(sh) {
  const next = firstOpenRun();
  if (sh.state !== 'open') {
    return `<div class="note ${sh.state === 'paid' ? 'good' : ''}">
      <span class="tag">${sh.state === 'paid' ? 'Paid ' + dshort(sh.date) : 'Frozen ' + freezeLabel(sh.date)}</span>
      This run is locked${sh.state === 'frozen' ? ' and pays ' + dshort(sh.date) : ''}. Change orders, holds and
      adjustments entered now go into the <b>${next ? dshort(next) : 'next'}</b> run instead &mdash; nothing here
      can be rewritten after the freeze.</div>`;
  }
  const pend = coPending().length;
  const holds = allHolds().length;
  const adjs = ADJ.filter(a => a.run === sh.date).length;
  const left = untilFreeze(sh.date);
  const item = (label, n, ok, action) => `<div class="rate"><div class="rl">
      <b>${label}</b><div class="sub">${ok}</div></div>
    <span class="pill ${n ? 'warn' : 'good'}">${n || 'Clear'}</span>
    ${n && action ? `<button class="btn ghost" data-nav="${action}">Open</button>` : ''}</div>`;
  return `<div class="card pad" style="border-left:3px solid var(--warn)">
    <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap">
      <h2>Before the freeze</h2>
      <span class="pill warn">${left ? 'Freezes in ' + left : 'Freezes now'}</span>
      <span class="mlabel">${freezeLabel(sh.date)}, ahead of the ${dshort(sh.date)} payday</span>
      <div style="flex:1"></div>
      <button class="btn" data-act="approve">Freeze now</button></div>
    <p class="hint" style="margin:10px 0 6px">Everything below still moves this run&rsquo;s numbers. After the freeze
    it cannot &mdash; late entries roll to the next run and show up there as a true-up.</p>
    ${item('Change orders waiting', pend, pend ? 'Applying them moves commission into this run' : 'Nothing waiting')}
    ${item('Commission on hold', holds, holds ? fmt0(allHolds().reduce((a, h) => a + h.amt, 0)) + ' withheld across every run' : 'Nothing withheld')}
    ${item('Adjustments entered', adjs, adjs ? fmt0(ADJ.filter(a => a.run === sh.date).reduce((a, x) => a + x.amount, 0)) + ' net in this run' : 'None entered')}
    <div class="rate"><div class="rl"><b>Deals in this run</b>
      <div class="sub">Closed 10 or more days before ${dshort(sh.date)}</div></div>
    <span class="pill good">${sh.deals.length}</span></div>
    ${sh.bonusMonth ? `<div class="rate"><div class="rl"><b>${monLabel(sh.bonusMonth)} ${ifRec('recruiting and override', 'override and summer bonus')}</b>
      <div class="sub">This run carries the monthly bonuses</div></div>
      <span class="pill info">${fmt0(sh.rows.reduce((a, r) => a + r.bonus, 0))}</span></div>` : ''}
  </div>`;
}

/* ---- change orders waiting to be applied ---- */
function coCard() {
  const wr = canEditAll();   /* read-only viewers get the table, not the buttons */
  const pend = coPending(), app = coApplied(), dec = coDeclined(), stl = coSettled();
  const net = pend.reduce((a, x) => a + (coEffect(x.d) || { total: 0 }).total, 0);
  const show = S.coAll ? pend : pend.slice(0, 8);
  return `<div class="card">
    <div class="chead"><h2>Change orders</h2>
      ${pend.length ? `<span class="pill warn">${pend.length} waiting</span>` : '<span class="pill good">Queue clear</span>'}
      ${app.length ? `<span class="pill info">${app.length} applied</span>` : ''}
      ${dec.length ? `<span class="pill plain">${dec.length} not applied</span>` : ''}
      <div class="spacer"></div>
      <span class="mlabel">Commission pays in the next open run &middot; bonuses in the next bonus run</span></div>
    <div class="cbody" style="padding-top:0">
      <p class="hint" style="margin:0 0 16px">A change order moves the contract value up or down after the deal was
      already paid on. Applying it recalculates the setter and closer commission${ifRec(', the level 1 and 2 recruiting bonus on both reps, and', ' and')}
      the regional and VP override &mdash; and pays or claws back only the difference, so runs that
      already went out are never rewritten. <b>A cancelled job is the same thing taken to zero</b>: everything paid on
      it comes back, which is why those rows say Claw back rather than Apply.</p>
      ${pend.length ? `<div class="scroll"><table>
        <thead><tr><th class="idx">#</th><th>Opportunity</th><th>Team</th><th class="r">Paid on</th>
          <th class="r">Now</th><th class="r">Change</th><th class="r">Commission</th><th class="r">Bonuses</th>
          <th class="r">Total effect</th>${wr ? '<th></th>' : ''}</tr></thead>
        <tbody>${show.map((x, i) => { const e = coEffect(x.d); const bon = e.total - e.setter - e.closer - (e.adder ? e.adder.amt : 0);
          return `<tr class="clickable" data-deal="${x.d.id}" tabindex="0">
          <td class="idx">${i + 1}</td>
          <td>${esc(x.d.opp)}${x.co.cancelled ? ' <span class="pill crit">Cancelled</span>' : ''}
            <div class="sub">closed ${dshort(x.d.close)}</div></td>
          <td class="muted">${esc(x.d.team || '&mdash;')}</td>
          <td class="n r muted">${fmt0(x.d.baseImplied)}</td>
          <td class="n r">${fmt0(x.d.value)}</td>
          <td class="n r"><b style="color:${x.co.delta < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt0(x.co.delta)}</b></td>
          <td class="n r">${fmt(e.setter + e.closer)}</td>
          <td class="n r">${fmt(bon)}</td>
          <td class="n r"><b style="color:${e.total < 0 ? 'var(--crit)' : 'var(--c4)'}">${fmt(e.total)}</b></td>
          ${wr ? `<td class="r" style="white-space:nowrap"><button class="btn" data-co="apply:${x.d.id}">${x.co.cancelled ? 'Claw back' : 'Apply'}</button>
            <button class="btn ghost" data-co="decline:${x.d.id}">${x.co.cancelled ? 'Leave it' : 'Do not apply'}</button>
            <div style="margin-top:6px;display:flex;gap:6px;align-items:center;white-space:nowrap"><button class="btn ghost" data-co="settle:${x.d.id}">Already applied</button>${settleRunPicker('coSettleRun:' + x.d.id)}</div></td>` : ''}</tr>`; }).join('')}</tbody>
        <tfoot><tr><td colspan="8">${pend.length} waiting${pend.length > show.length ? ' &middot; showing ' + show.length : ''}</td>
          <td class="r">${fmt(net)}</td>
          <td class="r"${wr ? '' : ' colspan="2"'}>${pend.length > 8 ? `<button class="btn ghost" data-co="${S.coAll ? 'less' : 'all'}">${S.coAll ? 'Show less' : 'Show all'}</button>` : ''}</td></tr></tfoot>
      </table></div>` : '<p class="muted" style="margin:0">Nothing waiting.</p>'}
      ${app.length ? `<div class="grouplabel">Applied</div><div class="scroll"><table>
        <thead><tr><th>Opportunity</th><th class="r">Change</th><th>Commission pays</th><th>Bonuses pay</th>
          <th class="r">Total effect</th>${wr ? '<th></th>' : ''}</tr></thead>
        <tbody>${app.map(x => { const e = coEffect(x.d); return `<tr class="clickable" data-deal="${x.d.id}" tabindex="0">
          <td>${esc(x.d.opp)}${x.co.cancelled ? ' <span class="pill crit">Cancelled</span>' : ''}</td>
          <td class="n r"><b style="color:${x.co.delta < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt0(x.co.delta)}</b></td>
          <td class="n muted">${x.co.commRun ? dshort(x.co.commRun) : 'folded into ' + dshort(x.d.run)}</td>
          <td class="n muted">${x.co.bonusRun ? dshort(x.co.bonusRun) : (BONUS_OF.get(x.d.month) ? 'folded into ' + dshort(BONUS_OF.get(x.d.month)) : '&mdash;')}</td>
          <td class="n r"><b style="color:var(--c4)">${fmt(e.total)}</b></td>
          ${wr ? `<td class="r"><button class="btn ghost" data-co="undo:${x.d.id}">Undo</button></td>` : ''}</tr>`; }).join('')}</tbody>
      </table></div>` : ''}
      ${stl.length ? `<div class="grouplabel">Applied outside the ledger</div>
      <p class="hint" style="margin:0 0 12px">The difference was already paid or recovered &mdash; in an earlier cycle,
      or before this ledger existed. The deal is treated as paid on the new value, and nothing is trued up again.
      Undo puts it back in the queue.</p>
      <div class="scroll"><table>
        <thead><tr><th>Opportunity</th><th class="r">Paid on</th><th class="r">Now</th><th class="r">Change</th>
          <th class="r">Effect</th><th>Applied in</th><th>Recorded</th>${wr ? '<th></th>' : ''}</tr></thead>
        <tbody>${stl.map(x => { const e = coEffect(x.d); return `<tr class="clickable" data-deal="${x.d.id}" tabindex="0">
          <td>${esc(x.d.opp)}${x.co.cancelled ? ' <span class="pill crit">Cancelled</span>' : ''}<div class="sub">closed ${dshort(x.d.close)}</div></td>
          <td class="n r muted">${fmt0(x.d.baseImplied)}</td>
          <td class="n r muted">${fmt0(commValue(x.d))}</td>
          <td class="n r"><b style="color:${x.co.delta < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt0(x.co.delta)}</b></td>
          <td class="n r muted">${fmt(e.total)}</td>
          <td class="n muted">${settledLabel(x.co.settledRun || SETTLED_PRE)}</td>
          <td class="n muted">${x.co.at ? dshort(x.co.at) : '&mdash;'}${x.co.by ? '<div class="sub">' + esc(x.co.by) + '</div>' : ''}</td>
          ${wr ? `<td class="r"><button class="btn ghost" data-co="undo:${x.d.id}">Undo</button></td>` : ''}</tr>`; }).join('')}</tbody>
      </table></div>` : ''}
      ${dec.length ? `<div class="grouplabel">Not applied</div>
      <p class="hint" style="margin:0 0 12px">Looked at and deliberately not paid on. The contract value still
      differs from what the deal was paid on &mdash; the decision was that the difference does not move.
      Reopening puts it back in the queue.</p>
      <div class="scroll"><table>
        <thead><tr><th>Opportunity</th><th class="r">Paid on</th><th class="r">Now</th><th class="r">Change</th>
          <th class="r">Effect declined</th><th>Decided</th>${wr ? '<th></th>' : ''}</tr></thead>
        <tbody>${dec.map(x => { const e = coEffect(x.d); return `<tr class="clickable" data-deal="${x.d.id}" tabindex="0">
          <td>${esc(x.d.opp)}<div class="sub">closed ${dshort(x.d.close)}</div></td>
          <td class="n r muted">${fmt0(x.d.baseImplied)}</td>
          <td class="n r muted">${fmt0(x.d.value)}</td>
          <td class="n r"><b style="color:${x.co.delta < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt0(x.co.delta)}</b></td>
          <td class="n r muted">${fmt(e.total)}</td>
          <td class="n muted">${x.co.at ? dshort(x.co.at) : '&mdash;'}${x.co.by ? '<div class="sub">' + esc(x.co.by) + '</div>' : ''}</td>
          ${wr ? `<td class="r"><button class="btn ghost" data-co="undo:${x.d.id}">Reopen</button></td>` : ''}</tr>`; }).join('')}</tbody>
      </table></div>` : ''}
    </div></div>`;
}

/* Runs an adjustment can be moved into: later than the one it sits in, and not
   yet frozen. Moving it into a frozen run would restate a payroll that has gone. */
const laterRuns = from => RUNDATES2.filter(r => r > from && !isApproved(r)).slice().sort().slice(0, 10);
/* ---- adjustments: enter money for one rep before the run is approved ---- */
function adjCard(runDate, lockedPerson) {
  const list = ADJ.filter(a => a.run === runDate && (!lockedPerson || a.who === lockedPerson))
    .filter(a => seesAll() || a.who === me());
  const locked = isApproved(runDate);
  const target = locked ? firstOpenRun() : runDate;   /* late entries roll forward */
  const canEdit = S.role === 'admin' && !!target;
  const people = [...new Set(EMP.filter(e => e.active).map(e => e.name)
    .concat(sheet(runDate).rows.map(r => r.name)))].sort();
  const open = S.addAdj === (lockedPerson || runDate);
  return `<div class="card">
    <div class="chead"><h2>Adjustments${lockedPerson ? '' : ' in this run'}</h2>
      ${list.length ? `<span class="pill ${list.reduce((s2, a) => s2 + a.amount, 0) < 0 ? 'crit' : 'good'}">${fmt0(list.reduce((s2, a) => s2 + a.amount, 0))} net</span>` : ''}
      ${locked ? `<span class="pill plain">${runStatus(runDate) === 'paid' ? 'Paid' : 'Frozen'} &middot; locked</span>` : ''}
      <div class="spacer"></div>
      ${canEdit && !open ? `<button class="btn" data-act="adjopen:${esc(lockedPerson || runDate)}">Add adjustment${locked ? ' to ' + dshort(target) : ''}</button>` : ''}</div>
    ${canEdit && open ? `<div style="padding:0 24px 4px"><div class="adjform">
        ${lockedPerson ? `<label>Rep<input value="${esc(lockedPerson)}" disabled></label>`
          : `<label>Rep<select id="adjPerson">${people.map(n => `<option>${esc(n)}</option>`).join('')}</select></label>`}
        <label>Type<select id="adjKind">${ADJ_KINDS.map(k => `<option>${k[0]}</option>`).join('')}</select></label>
        <label>Amount<input id="adjAmount" type="number" min="0" step="0.01" placeholder="0.00"></label>
        <label>Reason<input id="adjNote" type="text" placeholder="Shows on their statement"></label>
        <div class="actions">
          <button class="btn" data-act="adjsave:${esc(lockedPerson || runDate)}">Add to ${dshort(target)}</button>
          <button class="btn ghost" data-act="adjcancel">Cancel</button></div>
      </div>${S.adjError ? `<div class="err">${esc(S.adjError)}</div>` : ''}
      <p class="hint" style="margin:12px 0 0">A chargeback, deduction or advance repayment goes in as a negative.
      An entry that should wait can be moved to a later run instead of being removed and re-entered, which keeps its reason and its history.
      ${locked ? `The ${dshort(runDate)} run is already frozen, so this lands in the <b>${dshort(target)}</b> run.`
        : `This lands in the ${dshort(runDate)} run and can be changed until it freezes on ${freezeLabel(runDate)}.`}</p></div>` : ''}
    <div class="scroll"><table>
      <thead><tr><th class="idx">#</th>${lockedPerson ? '' : '<th>Rep</th>'}<th>Type</th><th>Reason</th>
        <th class="r">Amount</th>${canEdit && !locked ? '<th></th>' : ''}</tr></thead>
      <tbody>${list.map((a, i) => `<tr>
        <td class="idx">${i + 1}</td>
        ${lockedPerson ? '' : `<td>${who2(a.who)}</td>`}
        <td><span class="pill ${a.amount < 0 ? 'crit' : 'good'}">${esc(a.kind)}</span></td>
        <td>${esc(a.label)}${a.note ? `<div class="sub">${esc(a.note)}</div>` : ''}
          ${a.movedFrom ? `<div class="sub">Moved from the ${dshort(a.movedFrom)} run${a.movedBy ? ' by ' + esc(a.movedBy) : ''}${a.movedAt ? ' on ' + dshort(a.movedAt) : ''}</div>` : ''}</td>
        <td class="n r"><b style="color:${a.amount < 0 ? 'var(--crit)' : 'var(--good)'}">${fmt(a.amount)}</b></td>
        ${canEdit && !locked ? (a.auto
          ? '<td class="r"><span class="muted" title="Generated from the deals that carried the adder">Automatic</span></td>'
          : `<td class="r" style="white-space:nowrap">
              ${laterRuns(a.run).length ? `<button class="btn ghost" data-adjmove="${a.id}">Move to</button>
              <select class="pick" id="adjMove:${esc(a.id)}" aria-label="Move to a later run">
                ${laterRuns(a.run).map(r => `<option value="${r}">${dshort(r)} run</option>`).join('')}</select>` : ''}
              <button class="btn ghost" data-adjdel="${a.id}" style="margin-left:14px">Remove</button></td>`) : ''}</tr>`).join('')
      || `<tr><td colspan="${(lockedPerson ? 4 : 5) + (canEdit && !locked ? 1 : 0)}" class="muted">No adjustments in this run${canEdit ? '. Add one above.' : '.'}</td></tr>`}</tbody>
      ${list.length ? `<tfoot><tr><td colspan="${lockedPerson ? 3 : 4}">Net</td>
        <td class="r">${fmt(list.reduce((s2, a) => s2 + a.amount, 0))}</td>${canEdit && !locked ? '<td></td>' : ''}</tr></tfoot>` : ''}
    </table></div></div>`;
}

/* ---- hold controls for one deal ---- */
/* A cancelled job's adder card: nothing to deduct, and the adder's fate is
   tied to the cancellation's. */
function cancelledAdderCard(d, had, off, on) {
  const q = quarterOf(d.close), payday = adderPayday(q), one = ADDER_RATE;
  const co = CO.get(d.id), st = co ? co.state : null;
  const paid = ADDER_PIN.has(d.closer + '|' + q) || adderPaid(q);
  const standing = had - off;
  const gone = on === 0 && standing > 0;
  return `<div class="card pad" style="margin-top:20px">
    <h2>Vivid Adder</h2>
    <p class="hint" style="margin:6px 0 16px">This job was <b>cancelled</b>. A cancelled job earns no adder
    ${standing > 0 ? '&mdash; the ' + adders(standing) + ' sold with it ' + (gone ? 'has been taken off' : 'comes off') + ' '
      + esc(d.closer) + '&rsquo;s ' + qLabel(q) + ' balance'
      + (!co ? ', because nothing was ever paid on this deal.'
        : st === 'applied' ? ' with the claw-back above' + (paid ? ', and ' + fmt0(standing * one) + ' is recovered in the next open bonus run.' : ', before that balance pays on ' + dshort(payday) + '.')
        : st === 'settled' ? ' with the claw-back, which was applied outside this ledger &mdash; so nothing is recovered here again.'
        : st === 'declined' ? ' only if the cancellation is clawed back. It was reviewed and left as paid, so the adder stands with the commission.'
        : ' when the cancellation is clawed back &mdash; that decision is waiting in the change order above.')
      : '.'}</p>
    <div class="metricgrid">
      <div class="metric"><span class="mlabel">Contract value</span><span class="mval xs">${fmt0(d.value)}</span>
        <span class="sub">as sold &middot; cancelled</span></div>
      <div class="metric"><span class="mlabel">Commission pays on</span><span class="mval xs">${fmt0(commValue(d))}</span>
        <span class="sub">cancelled</span></div>
      <div class="metric"><span class="mlabel">Adders standing</span><span class="mval xs">${on}</span>
        <span class="sub">of ${had} sold</span></div>
      <div class="metric"><span class="mlabel">Adder balance</span><span class="mval xs">${fmt0(on * one)}</span>
        <span class="sub">to ${esc(d.closer)}, ${qLabel(q)}</span></div>
    </div>
  </div>`;
}

/* ---- taking a Vivid Adder off a deal --------------------------------------
   The contract value is left exactly as the customer signed it. One event
   lowers what commission is worked out from and the adder balance together,
   and everything else - the six levels, the queue, the quarterly line, the
   exports - follows from those two on its own. */
function dealAdderCard(d) {
  const had = +d.adder || 0, off = adderCut(d), on = adderOn(d);
  const rec = ADDER_OFF.get(dealKey(d));
  const admin = S.role === 'admin';
  if (d.cancelled) return cancelledAdderCard(d, had, off, on);
  const q = quarterOf(d.close), payday = adderPayday(q);
  const pinned = ADDER_PIN.has(d.closer + '|' + q);
  const one = ADDER_RATE, fixed = basisFixed(d);
  const eff = off ? null : coEffectOf(d, -one);        /* what deducting one would move */
  const effTotal = eff ? eff.total : 0;
  const pick = had > 1
    ? `<select class="pick" id="adderN" aria-label="How many adders to deduct">
         ${Array.from({ length: had }, (x, i) => i + 1).map(n =>
           `<option value="${n}">${adders(n)}</option>`).join('')}</select>`
    : `<input type="hidden" id="adderN" value="1">`;
  return `<div class="card pad" style="margin-top:20px">
    <h2>Vivid Adder</h2>
    <p class="hint" style="margin:6px 0 16px">${had < 0
      ? 'This deal carries a <b>negative</b> Vivid Adder count of ' + had + ', entered in Odoo. It takes '
        + fmt0(Math.abs(had) * one) + ' <b>off</b> ' + esc(d.closer) + '&rsquo;s ' + qLabel(q)
        + ' balance rather than adding to it &mdash; which is how an adder credited on one deal is taken back '
        + 'on another. There is nothing here to deduct; correcting it means correcting the count in Odoo.'
      : had === 0
      ? 'No Vivid Adder on this deal.'
      : adders(had) + ' on this deal, worth ' + fmt0(one) + ' each to '
        + esc(d.closer) + ', payable ' + (adderPaid(q) ? 'in the ' + dshort(payday) + ' bonus run' : 'on ' + dshort(payday))
        + ' with the rest of the ' + qLabel(q) + ' balance. Deducting one here leaves the contract value at <b>'
        + fmt0(d.value) + '</b> &mdash; what the customer signed &mdash; and takes ' + fmt0(one)
        + ' off both the figure commission is worked out from and the adder balance, out of one event.'}</p>
    <div class="metricgrid" style="margin-bottom:20px">
      <div class="metric"><span class="mlabel">Contract value</span><span class="mval xs">${fmt0(d.value)}</span>
        <span class="sub">unchanged</span></div>
      <div class="metric"><span class="mlabel">Commission pays on</span>
        <span class="mval xs"${off ? ' style="color:var(--c2)"' : ''}>${fmt0(commValue(d))}</span>
        <span class="sub">${off ? adders(off) + ' deducted' : 'nothing deducted'}</span></div>
      <div class="metric"><span class="mlabel">Adders standing</span><span class="mval xs">${on}</span>
        <span class="sub">of ${had} sold</span></div>
      <div class="metric"><span class="mlabel">Adder balance</span>
        <span class="mval xs">${fmt0(on * one)}</span>
        <span class="sub">to ${esc(d.closer)}, ${qLabel(q)}</span></div>
    </div>
    ${off ? `<div class="note" style="margin:0 0 16px"><span class="tag">Deducted</span>
      ${adders(off)} taken off${rec && rec.by ? ' by ' + esc(rec.by) : ''}${rec && rec.at ? ' on ' + dshort(rec.at) : ''}${rec && rec.reason ? ' &middot; ' + esc(rec.reason) : ''}.
      Commission is worked out on ${fmt0(commValue(d))}, and the ${qLabel(q)} balance is ${fmt0(on * one)}.
      ${pinned ? 'The ' + qLabel(q) + ' balance had already been paid, so that run keeps the figure it went out with and '
        + fmt0(off * one) + ' is recovered in the next open bonus run.'
        : 'The ' + qLabel(q) + ' balance has not been paid yet, so it simply pays ' + fmt0(off * one) + ' less.'}</div>`
      : had <= 0 ? '' : `<div class="note" style="margin:0 0 16px"><span class="tag">What it would move</span>
      ${fixed ? 'This deal has already been paid on, so deducting an adder raises a change order of '
          + fmt(effTotal) + ' with every level worked out and named &mdash; setter, closer, '
          + ifRec('both levels of recruiting and ', '') + 'the override &mdash; for you to apply or decline.'
        : 'This deal has not been paid yet, so there is nothing to true up: the '
          + dshort(d.run) + ' run simply pays on ' + fmt0(commValue(d) - one) + ' the first time.'}
      ${adderPaid(q) ? 'The ' + qLabel(q) + ' adder balance has already been paid, so the '
          + fmt0(one) + ' comes back in the next open bonus run.'
        : 'The ' + qLabel(q) + ' adder balance has not been paid yet, so it simply pays ' + fmt0(one) + ' less.'}</div>`}
    ${admin && (had > 0 || off) ? `<div class="rate"${off ? '' : ' style="border-bottom:1px solid var(--line-2)"'}>
      <div class="rl"><b>${off ? 'Deducted' : 'Deduct'}</b>
        <div class="sub">${off ? 'Putting it back reverses all of it, the same way round' : 'How many of the ' + adders(had) + ' on this deal come off'}</div></div>
      ${off ? '' : pick}
      ${off ? `<button class="btn ghost" data-adder="back:${d.id}">Put it back</button>`
        : `<button class="btn" data-adder="cut:${d.id}">Deduct</button>`}
    </div>
    ${off ? '' : `<div class="rate">
      <div class="rl"><b>Reason</b><div class="sub">Shows on the deal, on the change order and in the CRM note</div></div>
      <select class="pick" id="adderReason" aria-label="Why the adder is being deducted">
        ${ADDER_REASONS.map(r => `<option>${esc(r)}</option>`).join('')}</select>
    </div>`}` : ''}
  </div>`;
}

function holdCard(d) {
  const h = HOLDS.get(d.id) || {};
  const admin = S.role === 'admin';
  const cx = ['setter', 'closer'].filter(k => cancelledUnpaid(d, k));
  /* the whole card is the note when nothing else on the deal is payable; a leg
     that was paid keeps its normal row (its claw-back is the change order) */
  const rest = ['setter', 'closer'].filter(k => cx.indexOf(k) < 0 && legAmt(d, k));
  if (cx.length && !rest.length) return `<div class="card pad" style="margin-top:20px">
    <h2 style="margin:0">Commission hold</h2>
    <p class="hint" style="margin:6px 0 8px">This job was <b>cancelled while its commission was on hold</b>, so the
    ${cx.length === 2 ? 'setter&rsquo;s and closer&rsquo;s legs were' : cx[0] + '&rsquo;s leg was'} never paid.
    There is nothing to release and nothing to claw back${CO.has(d.id) ? ' for ' + (cx.length === 2 ? 'them' : 'it')
      + ' &mdash; the claw-back below covers only what did go out' : ''}.</p>
    ${cx.map(k => `<div class="rate"><div class="rl"><b>${k === 'setter' ? 'Setter' : 'Closer'} &mdash; ${esc(legWho(d, k))}</b>
      <div class="sub">On hold${h.at && !h.seeded ? ' since ' + dshort(h.at) : ''}${h.reason ? ' &middot; ' + esc(h.reason) : ''}
        &middot; was due in the ${dshort(d.run)} run</div></div>
      <b class="n muted">${fmt(wouldHavePaid(d, k))}</b>
      <span class="pill plain">Cancelled before payday</span></div>`).join('')}
  </div>`;
  const leg = (name, key) => {
    const st = legState(d, key), amt = legAmt(d, key), person = legWho(d, key);
    if (!amt) return '';
    return `<div class="rate"><div class="rl">
        <b>${name} &mdash; ${esc(person)}</b>
        <div class="sub">${st === 'held' ? 'Withheld from every run' + (h.seeded || !h.at ? '' : ' since ' + dshort(h.at)) + (h.by && !h.seeded ? ' ' + byLabel(h.by) : '') + (h.reason ? ' &middot; ' + esc(h.reason) : '')
          : st === 'settled' ? 'Paid outside the ledger in ' + settledLabel(legPaidRun(d, key))
            + (h.by ? ' &middot; recorded by ' + esc(h.by) : '')
            + (h[key + 'PaidAt'] ? ' on ' + dshort(h[key + 'PaidAt']) : '')
          : st === 'released' ? 'Released' + (h.releasedAt ? ' ' + dshort(h.releasedAt) : '')
            + (h.releasedBy ? ' ' + byLabel(h.releasedBy) : '')
            + ' &mdash; pays in the ' + dshort(legRun(d, key)) + ' run'
          : (d.run <= LAST_PAID ? 'Paid in the ' : 'Pays in the ') + dshort(d.run) + ' run'}</div></div>
      <b class="n" style="${st === 'held' ? 'color:var(--crit)' : ''}">${fmt(amt)}</b>
      <span class="pill ${st === 'held' ? 'crit' : st === 'released' ? 'info' : st === 'settled' ? 'plain' : 'good'}">${st === 'held' ? 'On hold' : st === 'released' ? 'Released' : st === 'settled' ? 'Paid outside' : 'Payable'}</span>
      ${admin && firstOpenRun() ? (st === 'held'
        ? `<button class="btn ghost" data-release="${d.id}:${key}">Release</button>
           <button class="btn ghost" data-settle="${d.id}:${key}:card">Already paid</button>`
        : st === 'settled'
        ? `<button class="btn ghost" data-reopen="${d.id}:${key}">Reopen</button>`
        : `<button class="btn ghost" data-hold="${d.id}:${key}">Hold this leg only</button>`) : ''}</div>`;
  };
  /* the whole deal is the unit: a hold takes both legs, a release lets go of whatever is held */
  const holdable = ['setter', 'closer'].filter(k => legAmt(d, k) && legState(d, k) === 'pay');
  const heldLegs = ['setter', 'closer'].filter(k => legState(d, k) === 'held');
  const whole = !admin || !firstOpenRun() ? '' : heldLegs.length
    ? `<button class="btn" data-release="${d.id}:${heldLegs.length === 2 ? 'both' : heldLegs[0]}">Release
        ${heldLegs.length === 2 ? 'both legs' : 'the ' + heldLegs[0]}</button>`
    : holdable.length
    ? `<button class="btn" data-hold="${d.id}:${holdable.length === 2 ? 'both' : holdable[0]}">Hold commission
        ${holdable.length === 2 ? '&mdash; both legs' : '&mdash; ' + holdable[0] + ' only payable'}</button>` : '';
  return `<div class="card pad" style="margin-top:20px">
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><h2 style="margin:0">Commission hold</h2>
      <div style="margin-left:auto">${whole}</div></div>
    <p class="hint" style="margin:6px 0 8px">A hold takes the whole deal out of every pay run &mdash; the setter&rsquo;s leg
    and the closer&rsquo;s together &mdash; and flags both as not paid. One leg can still be held on its own from its row
    below. Releasing pays in the next open run rather than back-dating into a run that has frozen. A hold placed after the freeze takes effect from the
    ${firstOpenRun() ? dshort(firstOpenRun()) : 'next'} run. If payroll already paid a held leg some other way,
    mark it <b>Already paid</b> against the cycle it went out in: it is then reported against that run but never
    paid again, and the run's own total is left exactly as it was.</p>
    ${admin && d.run <= LAST_PAID ? `<div class="note" style="margin:0 0 14px">
      <span class="tag">Already paid</span> This deal paid in the <b>${dshort(d.run)}</b> run, so a hold placed now
      cannot take that money back &mdash; the run keeps the figures it went out with, and holding only stops the leg
      being paid again. To recover it, enter a <b>chargeback</b> against that rep in the
      ${firstOpenRun() ? dshort(firstOpenRun()) : 'next open'} run.</div>` : ''}
    ${admin ? `<div class="rate" style="border-bottom:1px solid var(--line-2)">
      <div class="rl"><b>Reason</b><div class="sub">Shows on the hold list and on their statement</div></div>
      <select class="pick" id="holdReason" aria-label="Hold reason">
        ${HOLD_REASONS.map(r => `<option ${h.reason === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>
      ${h.setter === 'held' || h.closer === 'held'
        ? `<button class="btn ghost" data-act="holdreason:${d.id}">Save reason</button>` : ''}
    </div>
    ${admin && (h.setter === 'held' || h.closer === 'held') ? `<p class="hint" style="margin:0 0 8px">
      The reason shows on the hold list and on that person's statement. Changing it here and pressing
      <b>Save reason</b> corrects it without moving the date the hold was placed, so nothing about which
      runs it applies to changes.${h.reasonBy ? ' Last corrected by ' + esc(h.reasonBy)
        + (h.reasonAt ? ' on ' + dshort(h.reasonAt) : '') + '.' : ''}</p>` : ''}` : ''}
    ${admin && (h.setter === 'held' || h.closer === 'held') && settleRuns().length ? `<div class="rate" style="border-bottom:1px solid var(--line-2)">
      <div class="rl"><b>Already paid in</b><div class="sub">The payroll cycle a held leg went out in, if it was paid outside the ledger</div></div>
      ${settleRunPicker('settleRun')}
    </div>` : ''}
    ${leg('Setter commission', 'setter')}
    ${leg('Closer commission', 'closer')}
  </div>`;
}

/* ====================== wiring ====================== */
/* on a phone each row becomes a stacked card, so every cell needs its column name */
function labelTables() {
  view.querySelectorAll('table').forEach(t => {
    const ths = [...t.querySelectorAll('thead th')].map(th => th.textContent.replace(/\s+/g, ' ').trim());
    if (!ths.length) return;
    t.classList.add('stacked');
    t.querySelectorAll('tbody tr').forEach(tr => {
      const tds = [...tr.children];
      if (tds.length === 1 && tds[0].hasAttribute('colspan')) return;
      let lead = -1;
      tds.forEach((td, i) => {
        const label = ths[i] || '';
        td.setAttribute('data-label', /^[#\s]*$/.test(label) ? '' : label);
        if (lead < 0 && !td.classList.contains('idx') && td.textContent.trim()) lead = i;
      });
      if (lead >= 0) tds[lead].classList.add('lead');
    });
    /* a footer stacks the same way, unless it is one label and one figure */
    t.querySelectorAll('tfoot tr').forEach(tr => {
      const tds = [...tr.children].filter(td => td.textContent.trim() || td.children.length);
      tr.classList.add(tds.length <= 2 ? 'pair' : 'multi');
      let i = 0;
      [...tr.children].forEach(td => {
        const span = +td.getAttribute('colspan') || 1;
        const label = span > 1 ? '' : (ths[i] || '');
        /* a cell that names itself ("3 deals") keeps the label it was given */
        if (!td.hasAttribute('data-label')) td.setAttribute('data-label', /^[#\s]*$/.test(label) ? '' : label);
        i += span;
      });
    });
  });
}

/* one gate for everything that writes: only a full admin gets live controls */
function lockControls() {
  if (canEditAll()) return;
  view.querySelectorAll('input,select,textarea').forEach(el => {
    if (el.classList.contains('search')) return;
    el.disabled = true;
    el.setAttribute('aria-disabled', 'true');
    el.title = 'Read-only access';
  });
}
function render() {
  recompute(); sheetCache.clear();
  renderNav(); renderContext();
  if (S.dealFocus != null) view.innerHTML = dealPanel(S.dealFocus);
  else if (S.focus) view.innerHTML = V.person();
  else if (S.role === 'rep' && S.view === 'runs') { S.focus = S.rep; renderContext(); view.innerHTML = V.person(); }
  else view.innerHTML = (V[S.view] || V.runs)();
  labelTables(); lockControls();
  window.scrollTo({ top: 0 });
}
document.addEventListener('click', ev => {
  const t = ev.target.closest ? ev.target.closest('[data-nav],[data-reload],[data-df],[data-focus],[data-deal],[data-act],[data-step],[data-hold],[data-release],[data-settle],[data-reopen],[data-adjdel],[data-adjmove],[data-co],[data-setter],[data-panel],[data-ptab],[data-adderq],[data-adder]') : null;
  if (!t) return;
  if (ev.target.closest('a[target="_blank"]')) return;   /* an outside link opens as a link */
  /* a picker or a box inside a clickable row is used in place: the row must not
     swallow the click (that opened the deal and blocked the run picker) */
  if (t.dataset.deal && ev.target.closest('select, option, input, textarea, label')) return;
  ev.preventDefault();
  if (t.dataset.nav) {
    /* Pay runs in the menu is also "start again": a full load, so the deals come
       back from Odoo as they stand now rather than as this page read them when
       it opened. Every other way back to the runs - the link on a data check, a
       button on a deal - stays in the page, because nothing there is stale.
       A write still in flight is never interrupted: the click falls through to
       an ordinary switch and the reload is one more click away. */
    if (t.dataset.reload && !SAVING) { location.href = location.pathname; return; }
    S.focus = null; S.dealFocus = null; S.view = t.dataset.nav; S.q = ''; return render();
  }
  if (t.dataset.step) {
    const n = +t.dataset.step;
    if (n < 0 || n >= RUNDATES2.length) return;
    S.run = RUNDATES2[n]; return render();
  }
  if (t.dataset.df) { S.dealFilter = t.dataset.df; return render(); }
  if (t.dataset.ptab) { S.ptab = t.dataset.ptab; S.addAdj = null; return render(); }
  if (t.dataset.adderq) { S.adderQ = t.dataset.adderq; render();
    const c = document.getElementById('addercard'); if (c) c.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
  if (t.dataset.panel !== undefined) {
    S.panel = S.panel === t.dataset.panel || !t.dataset.panel ? null : t.dataset.panel;
    S.addAdj = null;
    return render();
  }
  if (t.dataset.setter) {
    S.openSetter = S.openSetter === t.dataset.setter ? null : t.dataset.setter;
    return render();
  }
  if (t.dataset.co) {
    const v = t.dataset.co;
    if (v === 'all') { S.coAll = true; return render(); }
    if (v === 'less') { S.coAll = false; return render(); }
    if (S.role !== 'admin') return;
    const p = v.split(':');
    const id = +p[1], d = DEALS[id];
    if (!d) return;
    const before = CO.get(id) ? Object.assign({}, CO.get(id)) : null;
    const state = p[0] === 'apply' ? 'applied' : p[0] === 'decline' ? 'declined'
      : p[0] === 'settle' ? 'settled' : 'pending';
    const kind = p[0] === 'apply' ? 'changeorder.apply' : p[0] === 'decline' ? 'changeorder.decline'
      : p[0] === 'settle' ? 'changeorder.settle' : 'changeorder.undo';
    const sel = document.getElementById('coSettleRun:' + id);
    const run = state === 'settled' ? ((sel && sel.value) || SETTLED_PRE) : null;
    applyCO(id, state, run); refreshAdderLines();
    render();
    save(kind, dealKey(d), run ? { run: run } : {}, () => { if (before) CO.set(id, before); refreshAdderLines(); });
    return;
  }
  /* Deducting a Vivid Adder, or putting one back. One event carries both
     halves: what commission is worked out from, and the adder balance. */
  if (t.dataset.adder) {
    if (S.role !== 'admin') return toast('Only a full admin can deduct an adder.', true);
    const p = t.dataset.adder.split(':');
    const id = +p[1], d = DEALS[id];
    if (!d || !d.won || !d.closer) return toast('This deal has no closer to hold an adder against.', true);
    if (d.cancelled) return toast('This job is cancelled: its adder comes off with the claw-back, not here.', true);
    if (!LIVE) return toast('Nothing is saved in the standalone preview.', true);
    const k = dealKey(d);
    const was = ADDER_OFF.has(k) ? Object.assign({}, ADDER_OFF.get(k)) : null;
    let count = 0, reason = '';
    if (p[0] === 'cut') {
      const sel = document.getElementById('adderN');
      count = Math.min(Math.max(1, +(sel && sel.value) || 1), +d.adder || 0);
      if (!count) return toast('This deal carries no adder to deduct.', true);
      const rs = document.getElementById('adderReason');
      reason = (rs && rs.value) || ADDER_REASONS[0];
      ADDER_OFF.set(k, { count: count, reason: reason, at: TODAY_D, by: ADMIN_NOW });
    } else {
      if (!was) return render();
      ADDER_OFF.delete(k);
    }
    seedCOs(); refreshAdderLines();
    render();
    save('deal.adder', k, { count: count, reason: reason }, () => {
      if (was) ADDER_OFF.set(k, was); else ADDER_OFF.delete(k);
      seedCOs(); refreshAdderLines();
    });
    return;
  }
  if (t.dataset.adjmove) {
    if (S.role !== 'admin') return;
    const a = ADJ.find(x => x.id === t.dataset.adjmove);
    if (!a || isApproved(a.run) || a.auto) return render();
    const sel = document.getElementById('adjMove:' + a.id);
    const to = sel ? sel.value : '';
    if (!to || to <= a.run || isApproved(to)) return render();
    const was = { run: a.run, movedFrom: a.movedFrom, movedBy: a.movedBy, movedAt: a.movedAt };
    a.movedFrom = a.movedFrom || a.run;
    a.run = to; a.movedBy = ADMIN_NOW; a.movedAt = TODAY_D;
    render();
    save('adjustment.move', adjKey(a), { run: to },
      () => { a.run = was.run; a.movedFrom = was.movedFrom; a.movedBy = was.movedBy; a.movedAt = was.movedAt; });
    return;
  }
  if (t.dataset.adjdel) {
    if (S.role !== 'admin') return;
    const i = ADJ.findIndex(a => a.id === t.dataset.adjdel);
    if (i < 0 || isApproved(ADJ[i].run)) return render();
    const gone = ADJ[i], at = i;
    ADJ.splice(i, 1);
    render();
    /* only a saved adjustment has an event to remove; a seeded one is dataset */
    if (String(gone.id).charAt(0) === 'e') {
      save('adjustment.remove', String(gone.id).slice(1), {}, () => ADJ.splice(at, 0, gone));
    }
    return;
  }
  const act = t.dataset.act || '';
  if (act === 'exportcsv' || act === 'exportxlsx' || act === 'exporthtml') {
    if (!seesAll()) return;
    if (act === 'exportcsv') exportCsv(S.run);
    else if (act === 'exportxlsx') exportXlsx(S.run);
    else exportHtml(S.run);
    return;
  }
  if (act.indexOf('holdreason:') === 0) {
    if (S.role !== 'admin') return;
    const id = +act.slice(11), d = DEALS[id], rec = HOLDS.get(id);
    if (!d || !rec || (rec.setter !== 'held' && rec.closer !== 'held')) return render();
    const sel = document.getElementById('holdReason');
    const reason = sel ? sel.value : '';
    if (!reason || reason === rec.reason) return render();
    const was = { reason: rec.reason, by: rec.reasonBy, at: rec.reasonAt };
    rec.reason = reason; rec.reasonBy = ADMIN_NOW; rec.reasonAt = TODAY_D;
    render();
    save('hold.reason', dealKey(d), { reason: reason }, () => {
      const x = HOLDS.get(id);
      if (x) { x.reason = was.reason; x.reasonBy = was.by; x.reasonAt = was.at; }
    });
    return;
  }
  if (act.indexOf('adjopen:') === 0) { S.addAdj = act.slice(8); S.adjError = null; return render(); }
  if (act === 'adjcancel') { S.addAdj = null; S.adjError = null; return render(); }
  if (act.indexOf('adjsave:') === 0) {
    if (S.role !== 'admin') return;
    const key = act.slice(8);
    let runDate = RUNDATES2.indexOf(key) >= 0 ? key : S.run;
    if (isApproved(runDate)) runDate = firstOpenRun();
    const locked = RUNDATES2.indexOf(key) >= 0 ? null : key;
    const sel = document.getElementById('adjPerson');
    const person = locked || (sel && sel.value);
    const kind = (document.getElementById('adjKind') || {}).value || ADJ_KINDS[0][0];
    const amt = Math.abs(parseFloat((document.getElementById('adjAmount') || {}).value) || 0);
    const note = (((document.getElementById('adjNote') || {}).value) || '').trim();
    if (!person) { S.adjError = 'Pick a rep.'; return render(); }
    if (!amt) { S.adjError = 'Enter an amount greater than zero.'; return render(); }
    if (!runDate || isApproved(runDate)) { S.adjError = 'Every run is frozen. Nothing can be added right now.'; return render(); }
    const row = { id: 'a' + (adjSeq++), who: person, kind, label: note || kind,
      note: 'Added ' + dshort(D.frozenAt) + ' by ' + ADMIN_NOW, amount: adjSign(kind) * amt, run: runDate };
    ADJ.push(row);
    S.addAdj = null; S.adjError = null;
    render();
    save('adjustment', person, { type: kind, amount: amt, run: runDate, note: note },
      () => { const i = ADJ.indexOf(row); if (i >= 0) ADJ.splice(i, 1); })
      .then(ev => {
        if (!ev) return;
        row.id = 'e' + ev.id;                       /* so it can be removed later */
        row.note = 'Added ' + dshort(String(ev.at).slice(0, 10)) + ' by ' + ev.actor;
        toast('Adjustment saved');
        render();
      });
    return;
  }
  /* marking a held leg as paid outside the ledger, and putting it back */
  if (t.dataset.settle || t.dataset.reopen) {
    if (S.role !== 'admin' || !firstOpenRun()) return;
    const p = (t.dataset.settle || t.dataset.reopen).split(':');
    const id = +p[0], d = DEALS[id];
    if (!d) return;
    const settling = !!t.dataset.settle;
    const h = HOLDS.get(id) || {};
    const reason = h.reason || '';
    let run = SETTLED_PRE;
    if (settling) {
      const sel = document.getElementById(p[2] === 'row' ? 'settleRun:' + id + ':' + p[1] : 'settleRun');
      run = sel ? sel.value : SETTLED_PRE;
    }
    const snap = holdSnapshot(id);
    const legs = p[1] === 'both' ? ['setter', 'closer'] : [p[1]];
    legs.forEach(leg => settling
      ? setHold(id, leg, 'settled', reason, ADMIN_NOW, TODAY_D, run)
      : setHold(id, leg, 'held', reason, ADMIN_NOW, null));
    render();
    const undo = () => holdRestore(id, snap);
    legs.forEach(leg => save(settling ? 'hold.settle' : 'hold.reopen', dealKey(d),
      settling ? { leg: leg, run: run, reason: reason } : { leg: leg, reason: reason }, undo));
    return;
  }
  if (t.dataset.hold || t.dataset.release) {
    if (S.role !== 'admin' || !firstOpenRun()) return;
    const p = (t.dataset.hold || t.dataset.release).split(':');
    const id = +p[0], state = t.dataset.hold ? 'held' : 'released';
    const sel = document.getElementById('holdReason');
    const reason = sel ? sel.value : '';
    const d = DEALS[id];
    if (!d) return;
    const snap = holdSnapshot(id);
    const legs = p[1] === 'both' ? ['setter', 'closer'] : [p[1]];
    if (state === 'released' && legs.some(leg => cancelledUnpaid(d, leg)))
      return toast('This job was cancelled while on hold: nothing was paid, so there is nothing to release.', true);
    legs.forEach(leg => setHold(id, leg, state, reason));
    render();
    const undo = () => holdRestore(id, snap);
    legs.forEach(leg => save(state === 'held' ? 'hold' : 'release', dealKey(d),
      { leg: leg, reason: reason }, undo));
    return;
  }
  if (t.dataset.focus) { S.dealFocus = null; S.focus = t.dataset.focus; return render(); }
  if (t.dataset.deal) { S.dealFocus = +t.dataset.deal; return render(); }
  if (t.dataset.act === 'unfocus') {
    S.dealFocus = null;
    if (S.role === 'rep') { S.focus = S.rep; S.view = 'runs'; } else S.focus = null;
    return render();
  }
  if (t.dataset.act === 'theme') {
    const cur = document.documentElement.dataset.theme;
    const dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'light' : 'dark';
    return;
  }
  if (act === 'planopen') { S.planOpen = true; S.planError = ''; return render(); }
  if (act === 'planclose') { S.planOpen = false; S.planError = ''; return render(); }
  if (act === 'plansave') {
    if (S.role !== 'admin') return;
    const from = (document.getElementById('planFrom') || {}).value || '';
    const note = ((document.getElementById('planNote') || {}).value || '').trim();
    S.planFrom = from;
    if (!from) { S.planError = 'Pick the date the new plan starts.'; return render(); }
    if (from <= TODAY_D) {
      S.planError = 'A plan has to start in the future. Deals have already closed under the current one, '
        + 'and their rates cannot move.';
      return render();
    }
    const snap = {
      from: from,
      rates: Object.assign({}, S.rates),
      recruit: JSON.parse(JSON.stringify(S.recruit)),
      summer: { on: SUMMER.on, start: SUMMER.start, end: SUMMER.end, tier2: SUMMER.tier2, tier3: SUMMER.tier3 },
      note: note, by: ADMIN_NOW, at: TODAY_D
    };
    const had = PLANS.find(p => p.from === from);
    dropPlan(from); addPlan(snap);
    S.planOpen = false; S.planError = ''; S.planFrom = '';
    render();
    save('plan.schedule', from, { rates: snap.rates, recruit: snap.recruit, summer: snap.summer, note: note },
      () => { dropPlan(from); if (had) addPlan(had); });
    return;
  }
  if (act === 'approve') {
    if (S.role !== 'admin') return;
    const run = S.run;
    /* Capture what every deal in this run is being paid on, before anything can
       move. From here the run is a record, and a later edit in Odoo shows up as
       a change order rather than restating what went out. */
    const basis = {};
    sheet(run).rows.forEach(r => r.deals.forEach(d => {
      const k = dealKey(d);
      if (!CAPTURED.has(k)) basis[k] = paidBasis(d);
    }));
    /* and, if this run carries a quarter's Vivid Adder balance, what that
       balance stands at. An adder deducted afterwards then recovers itself in
       the next open bonus run instead of restating this one. */
    const adderPins = {};
    ADJ.forEach(a => { if (a.pin && a.run === run && !ADDER_PIN.has(a.pin)) adderPins[a.pin] = a.count; });
    /* and which cancelled jobs the summer weekly bonus in this run left out, so
       the count it paid on stays the count it paid on */
    const sm = summerMonthsFor(run);
    const summerOut = DEALS.filter(d => d.won && d.cancelled && d.canvasser && d.close
      && sm.indexOf(weekStart(d.close).slice(0, 7)) >= 0).map(dealKey);
    FROZEN.add(run); FROZEN_AT.set(run, Date.now()); S.addAdj = null;
    if (!SUMMER_OUT.has(run)) SUMMER_OUT.set(run, new Set(summerOut));
    Object.keys(basis).forEach(k => CAPTURED.set(k, basis[k]));
    Object.keys(adderPins).forEach(k => ADDER_PIN.set(k, adderPins[k]));
    seedCOs(); refreshAdderLines();
    save('run.freeze', run, { basis: basis, adders: adderPins, summerOut: summerOut }, () => {
      FROZEN.delete(run); FROZEN_AT.delete(run); SUMMER_OUT.delete(run);
      Object.keys(basis).forEach(k => CAPTURED.delete(k));
      Object.keys(adderPins).forEach(k => ADDER_PIN.delete(k));
      seedCOs(); refreshAdderLines();
    });
    const next = firstOpenRun();
    render();
    view.insertAdjacentHTML('afterbegin', `<div class="note good"><span class="tag">Run frozen</span>
      The ${dshort(S.run)} run is locked ahead of Friday. Rates, contract values, holds and adjustments are captured
      as they stand and can no longer be edited. Anything entered from here rolls into the
      ${next && next !== S.run ? dshort(next) : 'next'} run.</div>`);
    return;
  }
  const msg = {
    approveX: 'Approving locks the run. Rates, contract values and adjustments are captured as paid, a payroll file is generated, and the run becomes read-only. A later edit to a contract value then shows up as a variance instead of quietly changing what was paid.',
    exportcsv: 'One row per person for the payroll system to import: commission, bonuses, change orders and adjustments broken out, with held back and paid outside shown separately. Total is the only column payroll pays.',
    exportxlsx: 'The whole run as an Excel workbook: a summary, every account each person earned on, bonuses, adjustments, what is being withheld, and a tab per person you can hand to them.',
    exporthtml: 'The whole run as a page you can read, print or send on: the summary, every account each person earned on, bonuses, adjustments, what is being withheld, and a section per person you can hand to them.',
    newadj: 'Opens a short form: who it is for, what kind (spiff, chargeback, manual commission, deduction), the amount, the run it lands in, and a reason that shows on their statement.',
    newuser: 'Opens the new-person form: plan, team, manager, and who recruited them at level 1 and level 2.'
  }[t.dataset.act];
  if (msg) {
    view.insertAdjacentHTML('afterbegin', `<div class="note"><span class="tag">Prototype</span>${msg}</div>`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches && e.target.matches('tr.clickable')) e.target.click();
  if (e.key === 'Escape' && (S.focus || S.dealFocus != null) && S.role !== 'rep') { S.focus = null; S.dealFocus = null; render(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'viewAs') {
    if (LIVE) return;
    const p = t.value.split(':');
    S.role = p[0]; S.focus = null; S.dealFocus = null; S.q = '';
    if (p[0] === 'admin' && p[1]) { S.admin = p[1]; ADMIN_NOW = p[1]; }
    if (p[0] === 'viewer' && p[1]) S.viewer = p[1];
    if (p[0] === 'manager') S.actor = p[1];
    if (p[0] === 'rep') S.rep = p[1];
    const ok = NAV[S.role].map(i => i[0]);
    if (!ok.includes(S.view)) S.view = ok[0];
    return render();
  }
  if (!canEditAll()) return;          /* every branch below writes; viewers stop here */
  if (t.dataset.seat) {
    const p = t.dataset.seat.split(':');
    setSeat(p[0], p.slice(1).join(':'), t.value || null);
    return render();
  }
  if (t.id === 'summerOn') { SUMMER.on = t.value === '1'; return render(); }
  if (t.id === 'summerStart') { SUMMER.start = t.value; return render(); }
  if (t.id === 'summerEnd') { SUMMER.end = t.value; return render(); }
  if (t.dataset.summer) { SUMMER[t.dataset.summer] = (+t.value || 0) / 100; return render(); }
  if (t.dataset.tier) {
    if (S.role !== 'admin') return;
    tierOf(t.dataset.tier).rate = (+t.value || 0) / 100;
    return render();
  }
  if (t.id === 'freezeDays') { S.freezeDays = +t.value; return render(); }
  if (t.id === 'freezeTime') { S.freezeTime = t.value; return render(); }
  if (t.dataset.adderrate) { S.adderRate = Math.max(0, +t.value || 0); return render(); }
  if (t.dataset.planq) {
    if (S.role !== 'admin') return;
    const from = t.dataset.planq.split(':')[1];
    const gone = PLANS.find(p => p.from === from);
    if (!gone || from <= TODAY_D) return;
    dropPlan(from);
    render();
    save('plan.cancel', from, {}, () => addPlan(gone));
    return;
  }
  if (t.dataset.rate) { S.rates[t.dataset.rate] = (+t.value || 0) / 100; return render(); }
  if (t.dataset.rec) { const p = t.dataset.rec.split('.'); S.recruit[p[0]][p[1]] = (+t.value || 0) / 100; return render(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'dealQ' || e.target.id === 'peopleQ') {
    const id = e.target.id, pos = e.target.selectionStart;
    S.q = e.target.value;
    view.innerHTML = S.focus ? V.person() : V[S.view]();
    labelTables();
    const f = document.getElementById(id);
    if (f) { f.focus(); try { f.setSelectionRange(pos, pos); } catch (err) { } }
  }
});
document.addEventListener('mousemove', e => {
  const m = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
  if (m) {
    tip.innerHTML = m.getAttribute('data-tip');
    tip.classList.add('on');
    tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 12) + 'px';
    tip.style.top = Math.max(e.clientY - 36, 8) + 'px';
  } else tip.classList.remove('on');
});
render();
