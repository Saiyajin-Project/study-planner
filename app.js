/* Equivalency Study Planner — runs fully offline from this folder.
   Progress is saved in this browser (localStorage). Use Settings > Backup to export it. */
(function () {
'use strict';

// ---------- utilities ----------
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + Math.round(n)); return iso(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const today = () => iso(new Date());
const fmtDate = s => s ? parse(s).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) : '';
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- data: library units -> curriculum items ----------
const LIB = window.STUDY_LIBRARY || { units: [], generated: '', fileCount: 0 };
const UNIT = Object.fromEntries(LIB.units.map(u => [u.id, u]));
const CUR = window.CURRICULUM || { chapters: [], references: [] };
const TRACKS = ['Surgery', 'Obstetrics & Gynaecology'];
const CHAPTERS = [];      // {id, track, title, items:[item]}
const ITEMS = [];         // study items in curriculum order (excluding references)
const REFS = [];          // reference items (not scheduled)
const ITEM = {};          // id -> item
const UNIT_ITEM = {};     // unit id -> item id
function makeItem(def, ch, isRef) {
  const units = def.u.filter(id => UNIT[id]);
  if (!units.length) return null;
  const files = units.flatMap(id => UNIT[id].files.map(f => Object.assign({ unit: id }, f)));
  const theory = units.filter(id => UNIT[id].kind === 'theory').length;
  const it = { id: 'i:' + units[0], t: def.t, units, files, ch: ch ? ch.id : 'ref', chTitle: ch ? ch.title : 'Reference', track: ch ? ch.track : '', kind: isRef ? 'ref' : theory ? 'theory' : 'practical', extra: units.length - 1 };
  ITEM[it.id] = it; units.forEach(u => { UNIT_ITEM[u] = it.id; });
  return it;
}
for (const c of CUR.chapters) {
  const ch = { id: c.id, track: c.track, title: c.title, items: [] };
  for (const d of c.items) { const it = makeItem(d, ch, false); if (it) { ch.items.push(it); ITEMS.push(it); } }
  if (ch.items.length) CHAPTERS.push(ch);
}
for (const d of CUR.references || []) { const it = makeItem(d, null, true); if (it) REFS.push(it); }
// files that are new / not yet placed in the curriculum go into a "New files" chapter per track
for (const tr of TRACKS) {
  const loose = LIB.units.filter(u => !UNIT_ITEM[u.id] && (tr === 'Surgery' ? u.subject === 'Surgery' : u.subject !== 'Surgery'));
  if (!loose.length) continue;
  const ch = { id: 'new-' + tr, track: tr, title: 'New files (not yet placed in a chapter)', items: [] };
  for (const u of loose) { const it = makeItem({ t: u.title, u: [u.id] }, ch, u.kind === 'qbank'); if (it) (it.kind === 'ref' ? REFS : (ch.items.push(it), ITEMS)).push(it); }
  if (ch.items.length) CHAPTERS.push(ch);
}
const CHAPTER = Object.fromEntries(CHAPTERS.map(c => [c.id, c]));
const CONTENT = {};       // unit id -> content pack
const TIPS = window.STUDY_TIPS || [];

// ---------- state ----------
const KEY = 'iqeq_planner_v1';
const DEFAULTS = {
  v: 2,
  settings: {
    examDate: '', startDate: today(),
    weekday: [120, 120, 120, 120, 120, 180, 180],
    unitMin: { theory: 50, practical: 30, qbank: 45 },
    reviewMin: 12, mcqPerDay: 15, newCardsPerDay: 30, order: 'alternate',
    disabledSubjects: [], theme: 'auto', zoom: 1, readFont: 'serif', readWidth: 44
  },
  units: {}, cards: {}, mcq: {}, days: {}, notes: {}, skip: {}, read: {}
};
let S;
function normalise() {
  S.settings = Object.assign({}, DEFAULTS.settings, S.settings || {});
  for (const k of ['units', 'cards', 'mcq', 'days', 'notes', 'skip', 'read']) S[k] = S[k] || {};
  if (S.settings.order === 'mixed') S.settings.order = 'alternate';
  if (S.settings.order === 'subject') S.settings.order = 'Surgery';
  S.settings.disabledSubjects = S.settings.disabledSubjects.filter(x => TRACKS.includes(x));
  // migrate progress stored per file (v1) to per study item (v2)
  for (const k of ['units', 'skip', 'notes']) for (const key of Object.keys(S[k])) {
    if (key.startsWith('i:')) continue;
    const iid = UNIT_ITEM[key];
    if (iid && !(iid in S[k])) S[k][iid] = S[k][key];
    delete S[k][key];
  }
  for (const rec of Object.values(S.days)) {
    if (!rec.plan) continue;
    rec.plan.tasks = rec.plan.tasks.filter(t => !t.id || ITEM[t.id] || UNIT_ITEM[t.id]).map(t => {
      if (t.id && !ITEM[t.id]) { const iid = UNIT_ITEM[t.id], nk = t.type + ':' + iid; if (rec.done[t.k]) { rec.done[nk] = 1; delete rec.done[t.k]; } return Object.assign(t, { id: iid, k: nk }); }
      return t;
    });
  }
  S.v = 2;
}
// The installed app runs from the local server (http://127.0.0.1:47822). Progress saved by the old file:// window
// is handed over once through the server, and the old window then switches to the installed app.
const APP_URL = 'http://127.0.0.1:47822/index.html';
// Installed Windows program (StudyPlanner.exe, WebView2): version, patch folder and update commands
const NATIVE = window.STUDY_NATIVE || null;
function nativeCmd(cmd) { try { window.chrome.webview.postMessage({ cmd }); } catch (e) { toast('Only available in the installed program'); } }
if (NATIVE && window.chrome && window.chrome.webview) window.chrome.webview.addEventListener('message', e => {
  const d = e.data || {}; if (d.msg) { toast(d.msg); const el = document.getElementById('updMsg'); if (el) el.textContent = d.msg; }
});
const LOCAL_SERVER = location.host === '127.0.0.1:47822';
// ---------- PC <-> tablet progress sync (the PC helper is the hub) ----------
// The tablet app injects window.STUDY_SYNC = 'http://<PC-ip>:47822'. On the PC the app is served by
// the helper, so same-origin works. A Settings field (localStorage iqeq_sync_url) overrides either.
// Other devices need the PC's secret key as the address path: http://<PC-ip>:47822/<key>
const SYNC_BASE = (function () {
  try {
    const u = localStorage.getItem('iqeq_sync_url');
    if (u) { const k = /^https?:\/\/[^\/]+(\/.+)$/.exec(String(window.STUDY_SYNC || '')), b = String(u).replace(/\/+$/, '');
      return /^https?:\/\/[^\/]+$/.test(b) && k ? b + k[1].replace(/\/+$/, '') : b; }
  } catch (e) {}
  try { if (window.STUDY_SYNC) return String(window.STUDY_SYNC).replace(/\/+$/, ''); } catch (e) {}
  if (/:47822$/.test(location.host)) return location.origin;
  return '';
})();
// USB cable: the PC helper forwards this port from the tablet (key required as well); tried before Wi-Fi
const USB_BASE = (function () { const k = /^https?:\/\/[^\/]+(\/.+)$/.exec(SYNC_BASE); return window.STUDY_SYNC && k ? 'http://127.0.0.1:47824' + k[1] : ''; })();
async function exchange(body, ms) {
  let err;
  for (const base of [USB_BASE, SYNC_BASE].filter(Boolean)) {
    let c, t;
    try {
      if (!await isMyPC(base, Math.min(ms, 2500))) throw new Error('not my PC');
      c = new AbortController(); t = setTimeout(() => c.abort(), ms);
      const r = await fetch(base + '/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: c.signal });
      if (!r.ok) throw new Error('sync ' + r.status);
      const j = await r.json(); const ct = cloudToken(base).catch(() => {}); if (BG) await ct; return j;
    } catch (e) { err = e; } finally { clearTimeout(t); }
  }
  throw err;
}
// ---------- encrypted cloud sync (tablet app): works away from home and with the PC off ----------
const CLOUD = window.STUDY_CLOUD || null;        // { key, repo, api } injected into the tablet app only
const BG = !!window.STUDY_BG || /[?&]bg=1/.test(location.search);
const b64 = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(String(s).replace(/\s/g, '')), c => c.charCodeAt(0));
const utf = s => new TextEncoder().encode(s);
async function aesKey() { return crypto.subtle.importKey('raw', unb64(CLOUD.key), 'AES-GCM', false, ['encrypt', 'decrypt']); }
async function sealTxt(txt, who) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: utf(who) }, await aesKey(), utf(txt))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return b64(o); }
async function unsealTxt(s, who) { const d = unb64(s); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12), additionalData: utf(who) }, await aesKey(), d.subarray(12))); }
async function timed(url, opt, ms) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(url, Object.assign({ signal: c.signal, cache: 'no-store' }, opt)); return { status: r.status, ok: r.ok, body: await r.text() }; } finally { clearTimeout(t); } }
// is this address really my PC? (nothing is sent to other networks' devices)
async function isMyPC(base, ms) {
  if (!CLOUD) return true;
  const n = b64(crypto.getRandomValues(new Uint8Array(18))).replace(/[^a-z0-9]/gi, '');
  const r = await timed(base.replace(/^(https?:\/\/[^\/]+).*/, '$1') + '/hello?n=' + n, {}, ms);
  if (!r.ok) return false;
  const k = await crypto.subtle.importKey('raw', unb64(CLOUD.key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const want = [...new Uint8Array(await crypto.subtle.sign('HMAC', k, utf('hello:' + n)))].map(x => x.toString(16).padStart(2, '0')).join('');
  return JSON.parse(r.body).proof === want;
}
let cloudTok = '', cloudTokAt = 0, cloudSha = '', cloudSent = '', cloudBusy = null, cloudAt = 0;
try { cloudTok = localStorage.getItem('iqeq_cloud') || ''; cloudSent = localStorage.getItem('iqeq_cloud_sent') || ''; } catch (e) {}
async function cloudToken(base) {           // the token comes from the PC (encrypted), once and after it is renewed
  if (!CLOUD || Date.now() - cloudTokAt < 600000) return;
  const r = await timed(base + '/cloud', {}, 4000); if (!r.ok) return;
  const j = JSON.parse(r.body); cloudTokAt = Date.now();
  if (!j.t) { cloudTokAt = 0; return; }
  const t = await unsealTxt(j.t, 'token');
  if (t !== cloudTok) { cloudTok = t; localStorage.setItem('iqeq_cloud', t); if (!BG) cloudSync(15000); }
}
function ghFile(name) { return (CLOUD.api || 'https://api.github.com') + '/repos/' + CLOUD.repo + '/contents/' + name; }
async function ghGet(name, ms) {
  const r = await timed(ghFile(name), { headers: { Authorization: 'Bearer ' + cloudTok, Accept: 'application/vnd.github+json' } }, ms);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('cloud ' + r.status);
  const j = JSON.parse(r.body); return { text: atob(j.content.replace(/\s/g, '')), sha: j.sha };
}
function cloudSync(ms, quiet) {
  if (!CLOUD || !cloudTok) return Promise.resolve(false);
  return cloudBusy || (cloudBusy = cloudOnce(ms, quiet).catch(e => { console.warn('cloud', e); return false; }).then(r => { cloudBusy = null; return r; }));
}
async function cloudOnce(ms, quiet) {
  const f = await ghGet('pc.enc', ms);
  if (f) {
    const theirs = JSON.parse(await unsealTxt(f.text, 'pc'));
    const mine = JSON.parse(localStorage.getItem(KEY) || 'null');      // read and merge in one go: nothing can be ticked in between
    const m = mergeProgress(mine, theirs);
    if (quiet) { S = m; normalise(); localStorage.setItem(KEY, JSON.stringify(S)); } else applyMerged(m);
  }
  const body = localStorage.getItem(KEY) || '';
  const h = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', utf(body))));
  if (body && h !== cloudSent && !quiet || body && BG && h !== cloudSent) {
    if (!cloudSha) { const c = await ghGet('tablet.enc', ms); cloudSha = c ? c.sha : ''; }
    const r = await timed(ghFile('tablet.enc'), { method: 'PUT', headers: { Authorization: 'Bearer ' + cloudTok, Accept: 'application/vnd.github+json' }, body: JSON.stringify(Object.assign({ message: 'sync', content: btoa(await sealTxt(body, 'tablet')) }, cloudSha ? { sha: cloudSha } : {})) }, ms);
    if (!r.ok) { cloudSha = ''; throw new Error('cloud put ' + r.status); }
    cloudSha = JSON.parse(r.body).content.sha; cloudSent = h; try { localStorage.setItem('iqeq_cloud_sent', h); } catch (e) {}
  }
  cloudAt = Date.now(); syncOk(); return true;
}
function syncOk() { syncOkAt = Date.now(); syncWhy = ''; try { localStorage.setItem('iqeq_sync_ok', syncOkAt); } catch (e) {} setSyncStat('ok'); syncBanner(); }
// called by the tablet's background job (app closed or in the background)
window.studySyncAll = async function () { let a = false, b = false; try { if (BG) { const m = await exchange(localStorage.getItem(KEY) || '{}', 6000); S = m; normalise(); localStorage.setItem(KEY, JSON.stringify(S)); a = true; syncOk(); } else await syncNow(); } catch (e) {} b = await cloudSync(20000, BG); if (window.StudyBg) StudyBg.done(!!(a || b)); };
// same rules as merge_progress in eye_sync.py (cross-checked by tests)
function mergeUnit(nv, ov) {
  const days = {};
  for (const src of [nv, ov]) {
    const own = {};
    for (const [d, r] of src.hist || []) (own[d] = own[d] || []).push(r);
    for (const d of Object.keys(own)) if (own[d].length > (days[d] || []).length) days[d] = own[d];
  }
  const h = [];
  for (const d of Object.keys(days).sort()) for (let r of days[d]) {
    if (r === 'study' && h.length) { if (d === h[h.length - 1][0]) continue; r = 'good'; }
    h.push([d, r]);
  }
  for (const src of [nv, ov]) if (JSON.stringify(h) === JSON.stringify(src.hist || [])) return src;
  if (!h.length) return nv;
  let step = 0, next = null;
  for (const [d, r] of h) {
    let ivl = 0;
    if (r === 'study' || r === 'again') step = 0;
    else if (r === 'good') step = Math.min(step + 1, STEPS.length - 1);
    else if (r === 'easy') step = Math.min(step + 2, STEPS.length - 1);
    else if (r === 'hard') ivl = Math.max(1, Math.floor(STEPS[step] * 0.6 + 0.5));
    next = addDays(d, ivl || STEPS[step]);
  }
  return Object.assign({}, nv, { st: 'done', studied: h[0][0], step, next, hist: h });
}
function tidyPlan(rec, date, units, reviewMin) {
  if (!rec.plan) return;
  const done = rec.done = rec.done || {}, out = [], seen = new Set();
  for (let t of rec.plan.tasks || []) {
    const h = (units[t.id] || {}).hist || [];
    if (t.type === 'new' && h.length && h[0][0] < date) {
      const ticked = done[t.k] || h.slice(1).some(x => x[0] === date); delete done[t.k];
      if (!ticked) continue;
      t = Object.assign({}, t, { k: 'rev:' + t.id, type: 'rev', min: reviewMin, late: 0, carried: false }); done[t.k] = 1;
    } else if (t.type === 'new' && h.length && h[0][0] === date) done[t.k] = 1;
    else if (t.type === 'rev' && h.some(x => x[0] === date && x[1] !== 'study')) done[t.k] = 1;
    if (!seen.has(t.k)) { seen.add(t.k); out.push(t); }
  }
  rec.plan.tasks = out;
}
function mergeProgress(a, b) {
  const obj = x => x && typeof x === 'object' && !Array.isArray(x), ts = x => +x._ts || 0;
  if (!obj(a)) return obj(b) ? b : {};
  if (!obj(b)) return a;
  const cp = x => JSON.parse(JSON.stringify(x)), bn = ts(b) >= ts(a), r = cp(bn ? b : a), old = cp(bn ? a : b);
  if (!obj(r.settings)) r.settings = old.settings || {};
  const gt = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] > y[i]; return true; };
  const card = (x, y) => { const key = c => [c.last || '', c.lapses || 0, c.reps || 0], w = Object.assign({}, gt(key(x), key(y)) ? x : y), f = [x, y].map(c => c.firstSeen).filter(Boolean).sort(); if (f.length) w.firstSeen = f[0]; return w; };
  const mcq = (x, y) => gt([x.last || '', x.n || 0], [y.last || '', y.n || 0]) ? x : y;
  for (const k of ['units', 'cards', 'mcq', 'notes', 'skip', 'read']) {
    const rm = obj(r[k]) ? r[k] : {}, om = obj(old[k]) ? old[k] : {};
    for (const key of Object.keys(om)) {
      const ov = om[key], nv = rm[key], both = obj(nv) && obj(ov);
      if (!(key in rm)) rm[key] = ov;
      else if (k === 'cards' && both) rm[key] = card(nv, ov);
      else if (k === 'units' && both) rm[key] = mergeUnit(nv, ov);
      else if (k === 'mcq' && both) rm[key] = mcq(nv, ov);
      else if (k === 'notes') rm[key] = String(nv).length >= String(ov).length ? nv : ov;
      else if (k === 'read' && both) rm[key] = Object.assign({}, ov, nv);
      else if (k === 'skip' || k === 'read') rm[key] = nv || ov;
    }
    r[k] = rm;
  }
  const rd = obj(r.days) ? r.days : {}, od = obj(old.days) ? old.days : {}, rmin = r.settings.reviewMin || 12;
  for (const date of Object.keys(od)) {
    const o = od[date], n = rd[date];
    if (!obj(n)) { rd[date] = o; continue; }
    if (!obj(o)) continue;
    const nd = obj(n.done) ? n.done : {};
    for (const k of Object.keys(o.done || {})) if (o.done[k] && !(k in nd)) nd[k] = o.done[k];
    n.done = nd;
    if (!n.plan) n.plan = o.plan === undefined ? null : o.plan;
    else if (o.plan) { const have = new Set(n.plan.tasks.map(t => t.k)); n.plan.tasks = n.plan.tasks.concat(o.plan.tasks.filter(t => !have.has(t.k) && nd[t.k])); }
    if (!('cap' in n) && 'cap' in o) n.cap = o.cap;
  }
  for (const date of Object.keys(rd).sort().slice(-2)) if (obj(rd[date])) tidyPlan(rd[date], date, r.units, rmin);
  r.days = rd; r._ts = Math.max(ts(a), ts(b));
  return r;
}
let syncStat = 'idle', syncPushT = 0, syncBusy = false, discovering = false, lastDiscover = 0;
function setSyncStat(s) {
  syncStat = s;
  const el = document.getElementById('syncDot');
  if (el) {
    el.style.background = ({ ok: '#3aae57', syncing: '#e0a62e', offline: '#c05b5b', idle: '#bbb' })[s] || '#bbb';
    el.title = 'Sync with PC: ' + (({ ok: 'up to date', syncing: 'syncing…', offline: 'PC not reachable', idle: 'off' })[s] || s);
  }
}
function scheduleSync() { if (!SYNC_BASE) return; clearTimeout(syncPushT); syncPushT = setTimeout(syncNow, 1200); }
async function syncNow() {
  if (!SYNC_BASE || syncBusy) return;
  syncBusy = true; setSyncStat('syncing');
  try {
    const sent = localStorage.getItem(KEY) || '{}', m = await exchange(sent, 12000);
    if (localStorage.getItem(KEY) !== null && localStorage.getItem(KEY) !== sent) scheduleSync();   // something was ticked meanwhile: send it first, don't overwrite it
    else applyMerged(m);
    setSyncStat('ok');
    syncOkAt = Date.now(); syncWhy = ''; try { localStorage.setItem('iqeq_sync_ok', syncOkAt); } catch (e) {}
  } catch (e) {
    if (CLOUD && cloudTok && (Date.now() - cloudAt < 100000 || await cloudSync(15000))) { setSyncStat('ok'); return; }
    setSyncStat('offline'); syncReason();
    if (!CLOUD && window.STUDY_SYNC && Date.now() - lastDiscover > 90000) { lastDiscover = Date.now(); discoverPC(); }
  }
  finally { syncBusy = false; syncBanner(); }
}
// The tablet must never fall behind silently: say when it last synced and why it can't
let syncOkAt = 0, syncWhy = '';
try { syncOkAt = +localStorage.getItem('iqeq_sync_ok') || 0; } catch (e) {}
async function syncReason() {
  syncWhy = '';
  if (!/^https?:/.test(SYNC_BASE)) return;
  try { const c = new AbortController(); setTimeout(() => c.abort(), 2500); const r = await fetch(SYNC_BASE.replace(/^(https?:\/\/[^\/]+).*/, '$1') + '/hello', { signal: c.signal }); if (r.ok) syncWhy = 'refused'; } catch (e) {}
  syncBanner();
}
function syncBannerHtml() {
  if (!SYNC_BASE || LOCAL_SERVER || syncStat !== 'offline') return '';
  const when = syncOkAt ? new Date(syncOkAt).toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'never';
  return syncWhy === 'refused'
    ? `<div class="banner warn">⚠ <b>Your PC refused to sync</b> (last synced: ${when}). Connect the tablet to the PC by USB and run “Update tablet app.cmd”. Your work here is saved and will be merged.</div>`
    : `<div class="banner ${Date.now() - syncOkAt > 12 * 3600e3 ? 'warn' : 'info'}">Not connected to the PC. Last synced: <b>${when}</b>. Tasks finished on the PC after that are not shown here yet. Your work is saved and will be merged automatically when there is a connection; a lecture you study twice counts as a revision.</div>`;
}
function syncBanner() { const el = document.getElementById('syncBanner'); if (el) el.innerHTML = syncBannerHtml(); }
// If the PC's address changed (e.g. the router handed it a new IP), scan the Wi-Fi subnet for it.
async function discoverPC() {
  if (discovering) return;
  const base = SYNC_BASE || (function () { try { return window.STUDY_SYNC || ''; } catch (e) { return ''; } })();
  const m = String(base).match(/^(https?:\/\/)(\d+\.\d+\.\d+)\.(\d+):(\d+)(\/.*)?$/);
  if (!m) return;
  discovering = true; setSyncStat('syncing');
  const proto = m[1], sub = m[2], port = m[4], key = m[5] || '';
  const test = i => new Promise(res => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 700);
    fetch(`${proto}${sub}.${i}:${port}/hello`, { signal: c.signal })
      .then(r => r.ok ? r.json() : null)
      .then(async j => { clearTimeout(t); res(j && j.app && await isMyPC(`${proto}${sub}.${i}:${port}`, 2500) ? `${proto}${sub}.${i}:${port}${key}` : null); })
      .catch(() => { clearTimeout(t); res(null); });
  });
  try {
    for (let start = 1; start <= 254 && discovering; start += 32) {
      const batch = [];
      for (let i = start; i < start + 32 && i <= 254; i++) batch.push(test(i));
      const found = (await Promise.all(batch)).find(Boolean);
      if (found) {
        if (found !== SYNC_BASE) { try { localStorage.setItem('iqeq_sync_url', found); } catch (e) {} location.reload(); }
        return;
      }
    }
  } finally { discovering = false; }
}
function applyMerged(m) {
  if (!m || typeof m !== 'object') return;
  if (JSON.stringify(m) === localStorage.getItem(KEY) && JSON.stringify(S) === localStorage.getItem(KEY)) return;     // nothing changed
  const ae = document.activeElement;                               // don't stomp a field being edited
  const editing = ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && (ae.type === 'text' || ae.type === 'number')));
  const t = today(), open = s => ((s && s.days && s.days[t] && s.days[t].plan || {}).tasks || []).filter(x => !(s.days[t].done || {})[x.k]).map(x => x.k);
  const before = open(S), had = !!(S.days[t] && S.days[t].plan);
  S = m; normalise();
  // today's plan was made without knowing the other device's work: make it again, finished tasks stay
  const now = new Set(open(S)), dt = S.days[t] && S.days[t].done || {};
  if (had && before.some(k => k.startsWith('new:') && !now.has(k) && !dt[k])) { todayPlan(true); scheduleSync(); }
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (!editing && typeof render === 'function' && typeof view !== 'undefined') render();
}
async function initialSync() {
  if (!SYNC_BASE) return;
  const blank = s => !s || (!Object.keys(s.days || {}).length && !Object.keys(s.cards || {}).length && !Object.keys(s.mcq || {}).length);
  try {
    if (blank(S)) {                                                // fresh device: adopt the PC's progress wholesale
      const r = await fetch(SYNC_BASE + '/progress');
      if (r.ok) { const srv = await r.json(); if (!blank(srv)) { S = srv; normalise(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (typeof render === 'function') render(); } }
    }
  } catch (e) {}
  syncNow();
  setInterval(syncNow, 15000);
  if (CLOUD) { cloudSync(15000); setInterval(() => cloudSync(15000), 60000); window.addEventListener('online', () => cloudSync(15000)); }
  window.addEventListener('focus', syncNow);
  window.addEventListener('online', syncNow);
}
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { S = null; }
  const blank = s => !s || (!Object.keys(s.days || {}).length && !Object.keys(s.cards || {}).length && !Object.keys(s.mcq || {}).length);
  if (blank(S) && LOCAL_SERVER) {
    try { const x = new XMLHttpRequest(); x.open('GET', LOCAL_SERVER ? '/handoff' : 'http://127.0.0.1:47822/handoff', false); x.send(); if (x.status === 200) { const h = JSON.parse(x.responseText); if (!blank(h)) { S = h; localStorage.setItem(KEY, JSON.stringify(S)); } } } catch (e) {}
  }
  if (!S) S = JSON.parse(JSON.stringify(DEFAULTS));
  normalise();
  if (location.protocol === 'file:') moveToApp();
}
function moveToApp() {
  const ctl = new AbortController(); setTimeout(() => ctl.abort(), 1500);
  fetch('http://127.0.0.1:47822/hello', { signal: ctl.signal }).then(r => r.json()).then(j => {
    if (!j || !j.app) return;
    location.replace(APP_URL);   // the helper no longer accepts data from file:// pages
  }).catch(() => {});
}
let handoffT = 0, cloudT = 0;
function save(auto) {
  if (!auto || !S._ts) S._ts = Date.now();                                    // sync tiebreak: whichever device changed last
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save progress in this browser. Export a backup in Settings.'); }
  if (typeof eyeSoon === 'function') eyeSoon();
  // browser version: keep a copy with the local helper so the installed program can take over the latest progress
  if (LOCAL_SERVER) { clearTimeout(handoffT); handoffT = setTimeout(() => fetch('/handoff', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: localStorage.getItem(KEY) }).catch(() => {}), 3000); }
  if (CLOUD && !auto) { clearTimeout(cloudT); cloudT = setTimeout(() => cloudSync(15000), 10000); }
  scheduleSync();                                         // push to the PC and pull any changes back
}
if (LOCAL_SERVER) setTimeout(() => fetch('/ping').then(r => r.json()).then(j => { if (j.native) toast('Study Planner is installed as a program now — open it from the Start menu or desktop icon. This browser page is no longer needed.'); }).catch(() => {}), 2500);

// ---------- scheduling: lecture revision (expanding intervals) ----------
const STEPS = [1, 3, 7, 14, 30, 60, 120];
function markStudied(id, date) {
  const d = date || today(), was = S.units[id];
  // studied again on a later day = a revision, never a fresh start
  if (was && was.hist && was.hist.length && was.studied < d) { if (!was.hist.some(h => h[0] === d)) reviewUnit(id, 'good'); return; }
  S.units[id] = { st: 'done', studied: d, step: 0, next: addDays(d, STEPS[0]), hist: [[d, 'study']] };
  delete S.skip[id];
}
function reviewUnit(id, rating) {
  const u = S.units[id]; if (!u) return;
  const d = today();
  if (rating === 'again') u.step = 0;
  else if (rating === 'good') u.step = Math.min(u.step + 1, STEPS.length - 1);
  else if (rating === 'easy') u.step = Math.min(u.step + 2, STEPS.length - 1);
  let ivl = STEPS[u.step];
  if (rating === 'hard') ivl = Math.max(1, Math.round(STEPS[u.step] * 0.6));
  u.next = addDays(d, ivl); u.hist.push([d, rating]);
}

// ---------- content helpers ----------
// a pack can cover several files; cards/MCQs are keyed to the pack's first unit so they never duplicate
const canon = uid => (CONTENT[uid] ? CONTENT[uid].units[0] : uid);
const uniqCanon = uids => [...new Set(uids.filter(id => CONTENT[id]).map(canon))];
const itemUnits = ids => ids.flatMap(iid => ITEM[iid] ? ITEM[iid].units : []);
const itemPacks = it => uniqCanon(it.units).map(k => CONTENT[k]);
function cardIds(uid) { const k = canon(uid), c = CONTENT[k]; return c && c.flashcards ? c.flashcards.map((_, i) => k + ':f' + i) : []; }
function gradeCard(cid, q) {
  const c = S.cards[cid] || { ease: 2.5, ivl: 0, reps: 0, lapses: 0 };
  if (q === 1) { c.reps = 0; c.lapses++; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2); }
  else {
    c.reps++;
    if (c.reps === 1) c.ivl = q === 4 ? 3 : 1;
    else if (c.reps === 2) c.ivl = q === 2 ? 3 : 6;
    else c.ivl = Math.round(c.ivl * (q === 2 ? 1.2 : q === 4 ? c.ease * 1.3 : c.ease));
    c.ease = Math.max(1.3, c.ease + (q === 2 ? -0.15 : q === 4 ? 0.15 : 0));
  }
  c.due = addDays(today(), c.ivl); c.last = today();
  S.cards[cid] = c;
}
function studiedIds() { return Object.keys(S.units).filter(id => S.units[id].st === 'done' && ITEM[id]); }
function dueCards(limitNew) {
  const t = today(), due = [], fresh = [];
  for (const uid of uniqCanon(itemUnits(studiedIds()))) for (const cid of cardIds(uid)) {
    const c = S.cards[cid];
    if (!c) fresh.push(cid); else if (!c.due || c.due <= t) due.push(cid);
  }
  const introducedToday = Object.values(S.cards).filter(c => c.firstSeen === t).length;
  const room = Math.max(0, (limitNew == null ? S.settings.newCardsPerDay : limitNew) - introducedToday);
  return { due, fresh: fresh.slice(0, room), totalFresh: fresh.length };
}
function allMcqs(unitIds, pastOnly) {
  const out = [];
  if (!pastOnly) for (const uid of uniqCanon(unitIds)) { const c = CONTENT[uid]; if (c && c.mcqs) c.mcqs.forEach((q, i) => out.push({ id: uid + ':q' + i, uid, q })); }
  // past exam MCQs of the same lectures (answer + per-option explanation required)
  const iids = new Set(unitIds.map(u => UNIT_ITEM[u]).filter(Boolean));
  for (const iid of iids) for (const p of PQ_ITEM[iid] || []) if (p.t === 'mcq' && p.o && p.a != null && p.rep) out.push(pastMcq(p));
  return out;
}

// ---------- Past exam questions (data/qbank) ----------
// Each source file: QBANK.add({ src, file, label, year, qs: [{ n, p, y, t, it, ask, q, o, a, x, k, m, fix, ref }] })
//  t: mcq | essay | short | oral | osce | case   it: unit id of the lecture   ask: comma list of ASK keys
//  o/a/x: options, answer index, explanation per option   k: key point   m: model answer (html)   fix: note where the source key/answer is outdated or wrong
const PQ = [], PQ_ITEM = {}, PQ_SRC = [], PQ_DUP = [], PQ_ANS = {};
const QTYPE = { mcq: 'MCQ', essay: 'Essay', short: 'Short note', oral: 'Oral', osce: 'OSCE', case: 'Case' };
const ASK = { def: 'Definition', cls: 'Classification', cause: 'Causes & risk factors', path: 'Pathology', cf: 'Clinical features', inv: 'Investigations & diagnosis', ddx: 'Differential diagnosis', mx: 'Management', comp: 'Complications', anat: 'Anatomy & physiology', num: 'Numbers & facts', proc: 'Procedure & technique', prog: 'Prognosis' };
const STOP = new Set('the and for are all following except true false which regarding about with from that this these those most least not one can may has have was were will what when where who how its than then into over under also only both each other such more less your you patient patients case answer correct statement statements best likely regard concerning following:'.split(' '));
function toks(s) { return [...new Set(strip(s).toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g, ' ').split(' ').filter(w => w.length > 2 && !STOP.has(w)).map(w => w.length > 4 ? w.replace(/(es|s)$/, '') : w))]; }
function jacc(a, b) { if (!a.length || !b.length) return 0; const B = new Set(b); let n = 0; for (const w of a) if (B.has(w)) n++; return n / (a.length + b.length - n); }
function addQbank(f) {
  PQ_SRC.push({ src: f.src, file: f.file, label: f.label || f.file, year: f.year || '', n: f.qs.length });
  f.qs.forEach((q, i) => {
    // { dup: 'src#n' } = the same question as one already in the bank (only source/page/year recorded)
    if (q.dup) { PQ_DUP.push({ q, f, i }); return; }
    const iid = UNIT_ITEM[q.it] || (ITEM['i:' + q.it] ? 'i:' + q.it : null);
    const p = Object.assign({}, q, { id: 'pq:' + f.src + ':' + i, idx: i, src: f.src, label: f.label || f.file, file: f.file, year: q.y || f.year || '', iid, asks: (q.ask || '').split(',').map(s => s.trim()).filter(Boolean) });
    p.tk = toks(p.q + ' ' + (p.o ? p.o.join(' ') : ''));
    PQ.push(p); if (iid) (PQ_ITEM[iid] = PQ_ITEM[iid] || []).push(p);
  });
}
// group the same question asked in different exams/files (per lecture), so repeats are counted once with all years
function clusterPast() {
  // model answers written separately (data/qbank/ans-*.js): fill questions that have none
  // explicit duplicates first: copy the target question, keep this source's page/year
  const key = {}; PQ.forEach(p => key[p.src + '#' + p.n] = p);
  // an answer may be '=src#n' (reuse the model answer of that question)
  const ansOf = (a, d = 0) => a && a[0] === '=' && d < 4 ? ansOf((key[a.slice(1)] || {}).m || PQ_ANS[a.slice(1)], d + 1) : a;
  PQ.forEach(p => { if (!p.m) { const a = ansOf(PQ_ANS[p.src + '#' + p.n]); if (a && a[0] !== '=') p.m = a; } });
  for (const { q, f, i } of PQ_DUP) {
    const t = key[q.dup]; if (!t) continue;
    const p = Object.assign({}, t, { id: 'pq:' + f.src + ':' + i, idx: i, src: f.src, label: f.label || f.file, file: f.file, year: q.y || f.year || '', p: q.p, n: q.n, explicitDup: true });
    PQ.push(p); PQ_ITEM[p.iid].push(p);
  }
  for (const list of Object.values(PQ_ITEM)) {
    list.sort((a, b) => a.src.localeCompare(b.src) || a.idx - b.idx); // deterministic: files load in any order
    const reps = [];
    for (const p of list) {
      let best = null, bs = 0;
      if (p.explicitDup) { const r = reps.find(r => r.q === p.q && r.t === p.t); if (r) { r.dups.push(p); p.rep = false; p.of = r; continue; } }
      for (const r of reps) { if ((r.t === 'mcq') !== (p.t === 'mcq')) continue; const s = jacc(r.tk, p.tk); if (s > bs) { bs = s; best = r; } }
      if (best && bs >= (p.t === 'mcq' ? 0.55 : 0.5)) { best.dups.push(p); p.rep = false; p.of = best; if (!best.m && p.m) { best.m = p.m; if (p.fix && !best.fix) best.fix = p.fix; } }
      else { p.rep = true; p.dups = []; reps.push(p); }
    }
    for (const r of reps) { r.times = 1 + r.dups.length; r.years = [...new Set([r.year].concat(r.dups.map(d => d.year)).filter(Boolean))].sort(); }
  }
}
function pastMcq(p) { return { id: p.id, uid: ITEM[p.iid] ? ITEM[p.iid].units[0] : p.it, past: p, q: { q: p.q, options: p.o, answer: p.a, explain: p.x || [], point: (p.k || '') + (p.fix ? `${p.k ? '<br>' : ''}<span class="tag late">⚠ Updated</span> ${p.fix}` : ''), ref: (p.ref ? p.ref + ' · ' : '') + 'Past exam: ' + p.label + (p.year ? ' (' + p.year + ')' : '') + (p.p ? ', p.' + p.p : '') } }; }
function pastFor(iid) { return (PQ_ITEM[iid] || []).filter(p => p.rep); }
function pastCount(iid) { return (PQ_ITEM[iid] || []).length; }
// link each past question to the lecture section it tests (IDF-weighted word overlap)
function linkSections(it, secs) {
  const list = PQ_ITEM[it.id]; if (!list || !secs.length || list._linked === secs.length) return;
  const st = secs.map(s => toks(s.h + ' ' + s.html)), df = {};
  st.forEach(t => t.forEach(w => df[w] = (df[w] || 0) + 1));
  const idf = w => Math.log(1 + secs.length / (df[w] || secs.length));
  for (const p of list) {
    const words = toks(p.q + ' ' + (p.o && p.a != null ? p.o[p.a] : '') + ' ' + (p.k || ''));
    let best = -1, bs = 0, second = 0;
    st.forEach((t, i) => { const T = new Set(t); let s = 0; for (const w of words) if (T.has(w)) s += idf(w); if (s > bs) { second = bs; bs = s; best = i; } else if (s > second) second = s; });
    p.sec = bs >= 1.2 && bs > second * 1.08 ? best : -1;
  }
  list._linked = secs.length;
}
function mcqPriority(item) {
  const r = S.mcq[item.id];
  if (!r) return 2;
  if (!r.lastOk) return 3;
  return r.ok / r.n < 0.7 ? 1.5 : Math.min(1, diffDays(r.last, today()) / 30);
}

// ---------- study sequence: chapter by chapter ----------
function activeItems() { const off = new Set(S.settings.disabledSubjects); return ITEMS.filter(it => !off.has(it.track) && !S.skip[it.id]); }
function chapterOrder() {
  const off = new Set(S.settings.disabledSubjects);
  const chs = CHAPTERS.filter(c => !off.has(c.track));
  const o = S.settings.order;
  if (o !== 'alternate') return chs.slice().sort((a, b) => (a.track === o ? 0 : 1) - (b.track === o ? 0 : 1));
  // alternate tracks, in proportion to their size, so both finish at about the same time
  const by = {}; chs.forEach(c => (by[c.track] = by[c.track] || []).push(c));
  const out = [];
  for (const list of Object.values(by)) list.forEach((c, i) => out.push({ c, pos: (i + 0.5) / list.length }));
  return out.sort((a, b) => a.pos - b.pos).map(x => x.c);
}
function sequence() {
  const ok = new Set(activeItems().map(i => i.id));
  return chapterOrder().flatMap(c => c.items.filter(it => ok.has(it.id) && !S.units[it.id]));
}
function itemMinutes(it) {
  const st = S.settings.unitMin;
  return it.kind === 'theory' ? Math.min(100, st.theory + 15 * it.extra) : Math.min(60, st.practical + 10 * it.extra);
}
function currentChapter() { const s = sequence(); return s.length ? CHAPTER[s[0].ch] : null; }
function capacity(date) {
  const d = S.days[date];
  if (d && d.cap != null) return d.cap;
  return S.settings.weekday[parse(date).getDay()];
}
// pick the new lectures for a day: stay in the current chapter; only start the next chapter if at least two of its lectures fit
function pickNew(seq, startIdx, left, cap) {
  const picked = []; let i = startIdx;
  while (i < seq.length) {
    const it = seq[i], m = itemMinutes(it);
    if (picked.length && it.ch !== picked[picked.length - 1].ch) {
      const next2 = seq.slice(i, i + 2).filter(x => x.ch === it.ch).reduce((a, x) => a + itemMinutes(x), 0);
      if (left < next2 * 0.9) break;
    }
    if (left >= m * 0.75 || (!picked.length && cap >= 60 && left >= 25)) { picked.push(it); left -= m; i++; }
    else break;
  }
  return { picked, next: i, left };
}
function buildPlan(date) {
  const cap = capacity(date), tasks = [];
  let used = 0;
  const due = studiedIds().map(id => ({ id, u: S.units[id] })).filter(x => x.u.next <= date).sort((a, b) => a.u.next.localeCompare(b.u.next));
  const revBudget = cap === 0 ? 0 : Math.max(S.settings.reviewMin, cap * 0.4);
  let revUsed = 0;
  for (const x of due) {
    if (revUsed + S.settings.reviewMin > revBudget && revUsed > 0) break;
    tasks.push({ k: 'rev:' + x.id, type: 'rev', id: x.id, min: S.settings.reviewMin, late: diffDays(x.u.next, date) });
    revUsed += S.settings.reviewMin;
  }
  used += revUsed;
  const fc = dueCards(), nCards = fc.due.length + fc.fresh.length;
  if (nCards && cap > 0) { const m = Math.min(Math.ceil(nCards * 0.4), Math.round(cap * 0.2)); tasks.push({ k: 'cards', type: 'cards', n: nCards, min: m }); used += m; }
  const pool = allMcqs(itemUnits(studiedIds()));
  if (pool.length && cap > 0) { const n = Math.min(pool.length, S.settings.mcqPerDay, Math.max(5, Math.floor(cap * 0.15 / 1.5))); tasks.push({ k: 'mcq', type: 'mcq', n, min: Math.round(n * 1.5) }); used += Math.round(n * 1.5); }
  if (cap > 0) pickNew(sequence(), 0, cap - used, cap).picked.forEach(it => tasks.push({ k: 'new:' + it.id, type: 'new', id: it.id, min: itemMinutes(it) }));
  return { cap, tasks, built: new Date().toISOString(), remainingDue: Math.max(0, due.length - tasks.filter(t => t.type === 'rev').length) };
}
function dayRec(date) { return (S.days[date] = S.days[date] || { done: {} }); }
function todayPlan(force) {
  const t = today(), d = dayRec(t);
  if (!d.plan || force) {
    const kept = d.plan ? d.plan.tasks.filter(x => d.done[x.k]) : [];
    const np = buildPlan(t);
    np.tasks = kept.concat(np.tasks.filter(x => !kept.some(k => k.k === x.k)));
    d.plan = np; carryNote(d); save(!force);
  }
  return d;
}
function carryNote(d) {
  const t = today(), carried = new Set();
  for (const [date, rec] of Object.entries(S.days)) {
    if (date >= t || !rec.plan) continue;
    for (const task of rec.plan.tasks) if (!rec.done[task.k] && (task.type === 'new' || task.type === 'rev')) carried.add(task.k);
  }
  d.plan.tasks.forEach(task => { task.carried = carried.has(task.k); });
}
function missedSummary() {
  const t = today(); let missedDays = 0, missedTasks = 0;
  for (const [date, rec] of Object.entries(S.days)) {
    if (date >= t || !rec.plan) continue;
    const open = rec.plan.tasks.filter(x => !rec.done[x.k]).length;
    if (open) { missedDays++; missedTasks += open; }
  }
  return { missedDays, missedTasks };
}
function completeTask(task, on) {
  const d = dayRec(today());
  if (on) d.done[task.k] = 1; else delete d.done[task.k];
  if (task.type === 'new') { if (on) markStudied(task.id); else if (S.units[task.id] && S.units[task.id].hist.length === 1) delete S.units[task.id]; }
  save();
}
// ---------- Eye sync: today's tasks are mirrored into the Eye app's task list (bridge: eye-sync\eye_sync.py) ----------
const EYE_URL = 'http://127.0.0.1:47822/sync';
let eyeState = null, eyeBusy = false, eyeTimer = null;
function eyeTitle(x) {
  const n = id => (ITEM[id] || ITEM[UNIT_ITEM[id]] || {}).t || '(removed lecture)';
  return x.type === 'new' ? '📖 Study: ' + n(x.id) : x.type === 'rev' ? '🔁 Revise: ' + n(x.id)
    : x.type === 'cards' ? `🃏 Flashcards (${x.n} cards)` : x.type === 'mcq' ? `✅ MCQs (${x.n} questions)` : x.k;
}
// Eye sync only on your own computer (old file:// window or the local helper) — never from the public website
const ON_MY_PC = location.protocol === 'file:' || LOCAL_SERVER;
async function eyeSync() {
  if (!ON_MY_PC || eyeBusy || !S) return; eyeBusy = true;
  try {
    const t = today(), d = S.days[t];
    if (!d || !d.plan) return;
    const body = { date: t, tasks: d.plan.tasks.map(x => ({ k: x.k, title: eyeTitle(x), min: x.min, done: !!d.done[x.k] })) };
    const r = await fetch(EYE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const res = await r.json();
    if (!res.ok) throw new Error(res.error);
    let changed = 0;
    for (const [keys, on] of [[res.done, true], [res.undone, false]]) for (const k of keys || []) {
      const task = d.plan.tasks.find(x => x.k === k);
      if (!task || !!d.done[k] === on) continue;
      if (task.type === 'rev' && on) reviewUnit(task.id, 'good');
      completeTask(task, on); changed++;
    }
    const was = eyeState; eyeState = 'ok';
    if (changed) toast(`${changed} task(s) updated from Eye`);
    if ((changed || was !== 'ok') && view === 'today') render();
  } catch (e) {
    const was = eyeState; eyeState = 'off';
    if (was !== 'off' && view === 'today') render();
  } finally { eyeBusy = false; }
}
function eyeSoon() { clearTimeout(eyeTimer); eyeTimer = setTimeout(eyeSync, 800); }
function eyeBadge() {
  return eyeState === 'ok' ? '<span title="Today\'s tasks also appear in the Eye app (category Study). Ticking them in either app ticks both.">🔗 Synced with Eye</span>'
    : eyeState === 'off' ? '<span title="Start it with eye-sync\\Start Eye Sync.cmd in the Study App folder">⚠ Eye sync is not running</span>' : '';
}
function forecast() {
  const remainMin = sequence().reduce((a, it) => a + itemMinutes(it), 0);
  const ex = S.settings.examDate;
  let t = today(), mins = 0, finish = null;
  for (let i = 0; i < 730; i++) {
    mins += capacity(t) * 0.55;
    if (mins >= remainMin && !finish) { finish = t; if (!ex) break; }
    t = addDays(t, 1);
    if (ex && t > ex && finish) break;
  }
  let neededPerDay = null;
  if (ex) { const left = Math.max(1, diffDays(today(), ex) - 14); neededPerDay = Math.ceil(remainMin / 0.55 / left); }
  return { remainMin, finish, neededPerDay };
}

// ---------- rendering ----------
const VIEWS = { today: 'Today', plan: 'Schedule', library: 'Curriculum', cards: 'Flashcards', mcq: 'MCQs', exam: 'Past exams', search: 'Search', tips: 'Study tips', settings: 'Settings' };
const ICONS = { today: '☀️', plan: '🗓️', library: '📚', cards: '🃏', mcq: '✅', exam: '🎯', search: '🔎', tips: '💡', settings: '⚙️' };
const THEMES = [['auto', '🌓', 'Match system'], ['light', '☀️', 'Light'], ['sepia', '📜', 'Sepia'], ['dark', '🌙', 'Dark']];
let view = 'today', arg = null, focusMode = false;
// ---------- Back: every page change is a history step, so the Back button, Alt+Left, the mouse back
// button and the tablet's back key all return to the previous page (same tab, scroll and session) ----------
let hist = { i: 0, key: '' }, navDepth = 0, skipPop = false;
const histMem = {};                                       // scroll position and open sections of each step
const HIST_RUN = Date.now();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function snap() {
  const s = view === 'cards' ? cardSession : view === 'mcq' ? quiz : null;
  return { run: HIST_RUN, v: view, a: typeof arg === 'string' ? arg : null, tab: view === 'unit' ? unitTab : null, sid: s ? s.sid : null };
}
const snapKey = s => [s.v, s.a, s.sid].join('|');
function remember() { histMem[hist.i] = { y: scrollY, open: [...document.querySelectorAll('#main details')].map(d => d.open) }; }
function histSync(push) {
  const s = snap(), k = snapKey(s);
  if (push && hist.key && k !== hist.key) { hist = { i: hist.i + 1, key: k, tab: s.tab }; s.i = hist.i; history.pushState(s, ''); renderToolbar(); }
  else if (k !== hist.key || s.tab !== hist.tab) { hist.key = k; hist.tab = s.tab; s.i = hist.i; history.replaceState(s, ''); }
}
function go(v, a) {
  remember(); navDepth++;
  try { view = v; arg = a == null ? null : a; if (v !== 'unit') focusMode = false; render(); }
  finally { navDepth--; }
  histSync(true); window.scrollTo(0, 0);
}
window.addEventListener('popstate', e => {
  if (skipPop) { skipPop = false; return; }
  const s = e.state; if (!s || !S) return;
  const box = document.getElementById('figbox');
  if (box && box.classList.contains('on')) {              // Back with a picture open just closes the picture
    box.querySelector('.fb-x').click();
    if (s.run === HIST_RUN && s.i < hist.i) { skipPop = true; history.go(hist.i - s.i); return; }
  }
  if (s.run === HIST_RUN) remember();
  const known = s.run === HIST_RUN, mem = known ? histMem[s.i] : null;
  focusMode = false; view = VIEWS[s.v] || s.v === 'unit' ? s.v : 'today'; arg = s.a;
  if (s.v === 'cards') cardSession = (known && sessions[s.sid]) || null;
  if (s.v === 'mcq') { if (quiz) lastQuiz = quiz; quiz = (known && sessions[s.sid]) || null; }
  if (s.v === 'unit') unitTabNext = s.tab;
  hist = { i: known ? s.i : 0, key: snapKey(s), tab: s.tab };
  render();
  if (mem) document.querySelectorAll('#main details').forEach((d, i) => { if (mem.open[i] != null) d.open = mem.open[i]; });
  window.scrollTo(0, mem ? mem.y : 0);
});
function applyLook() {
  const st = S.settings, root = document.documentElement;
  if (st.theme === 'auto') root.removeAttribute('data-theme'); else root.dataset.theme = st.theme;
  root.style.setProperty('--zoom', st.zoom);
  root.style.setProperty('--readw', st.readWidth + 'rem');
  document.body.classList.toggle('focus', focusMode);
  // window title bar / caption buttons take the colour of the current theme instead of a fixed teal block
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
  if (bg) document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', bg));
}
if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (S && S.settings.theme === 'auto') applyLook(); });
function setZoom(z) { S.settings.zoom = Math.round(Math.min(1.8, Math.max(0.8, z)) * 100) / 100; save(); applyLook(); renderToolbar(); }
function renderToolbar() {
  const st = S.settings, th = THEMES.find(t => t[0] === st.theme) || THEMES[0];
  $('#toolbar').innerHTML = `
    ${hist.i > 0 ? `<div class="grp backgrp"><button id="goback" title="Back to the previous page (Alt + ←)" aria-label="Back"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back</span></button></div>` : ''}
    <div class="grp" title="Text size"><button id="zm" aria-label="Smaller text">A−</button><span class="zv">${Math.round(st.zoom * 100)}%</span><button id="zp" aria-label="Larger text" style="font-size:1.05rem">A+</button></div>
    <div class="grp"><button id="th" title="Theme: ${th[2]} (click to change)">${th[1]} <span class="tl">${th[2]}</span></button></div>
    ${SYNC_BASE ? `<div class="grp" title="Sync with PC"><span id="syncDot" style="display:inline-block;width:11px;height:11px;border-radius:50%;background:#bbb;margin:0 3px;vertical-align:middle"></span></div>` : ''}
    ${view === 'unit' ? `<div class="grp"><button id="fm" title="Focus mode hides the menu">${focusMode ? '↩ <span class="tl">Exit focus</span>' : '🎯 <span class="tl">Focus</span>'}</button></div>` : ''}`;
  if ($('#goback')) $('#goback').onclick = () => history.back();
  $('#zm').onclick = () => setZoom(st.zoom - 0.1);
  $('#zp').onclick = () => setZoom(st.zoom + 0.1);
  $('#th').onclick = () => { const i = THEMES.findIndex(t => t[0] === st.theme); st.theme = THEMES[(i + 1) % THEMES.length][0]; save(); applyLook(); renderToolbar(); };
  if ($('#fm')) $('#fm').onclick = () => { focusMode = !focusMode; applyLook(); renderToolbar(); };
  setSyncStat(syncStat);
}
document.addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || !S) return;
  if (e.key === '=' || e.key === '+') { e.preventDefault(); setZoom(S.settings.zoom + 0.1); }
  else if (e.key === '-') { e.preventDefault(); setZoom(S.settings.zoom - 0.1); }
  else if (e.key === '0') { e.preventDefault(); setZoom(1); }
});
window.addEventListener('scroll', () => {
  const p = $('#progress'); if (!p) return;
  if (view !== 'unit' || !document.querySelector('.reader')) { p.style.width = 0; return; }
  const h = document.documentElement.scrollHeight - innerHeight;
  p.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%';
}, { passive: true });
function renderNav() {
  const fc = dueCards(), d = S.days[today()];
  const n = { today: d && d.plan ? d.plan.tasks.filter(t => !d.done[t.k]).length : '', cards: fc.due.length + fc.fresh.length || '', library: ITEMS.length };
  $('#nav').querySelectorAll('button').forEach(b => b.remove());
  for (const [k, label] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.className = 'nav' + (view === k || (k === 'library' && view === 'unit') ? ' active' : '');
    b.title = label;
    b.innerHTML = `<span class="ic">${ICONS[k]}</span><span class="lbl">${label}</span>${n[k] !== undefined && n[k] !== '' ? `<span class="pill${k === 'library' ? ' soft' : ''}">${n[k]}</span>` : ''}`;
    b.onclick = () => go(k);
    $('#nav').appendChild(b);
  }
}
function render() {
  applyLook();
  renderNav();
  renderToolbar();
  const p = $('#progress'); if (p) p.style.width = 0;
  ({ today: vToday, plan: vPlan, library: vLibrary, unit: vUnit, cards: vCards, mcq: vMcq, exam: vExam, search: vSearch, tips: vTips, settings: vSettings }[view] || vToday)($('#main'));
  if (!navDepth) histSync(false);
}
function itemName(id) { const it = ITEM[id] || ITEM[UNIT_ITEM[id]]; return it ? esc(it.t) : '(removed lecture)'; }
function itemMeta(id) { const it = ITEM[id]; return it ? `<bdi>${esc(it.chTitle)}</bdi>` : ''; }
function chapterProgress(ch) { const done = ch.items.filter(it => S.units[it.id]).length; return { done, total: ch.items.length }; }

// --- Today
function vToday(m) {
  const t = today(), d = todayPlan(), p = d.plan;
  const done = p.tasks.filter(x => d.done[x.k]).length;
  const ms = missedSummary(), fc = forecast(), cc = currentChapter(), fcn = dueCards();
  let banners = '';
  if (!S.settings.examDate) banners += `<div class="banner info">Add your exam date in <a href="#" data-go="settings">Settings</a> so the planner can check your pace.</div>`;
  if (p.tasks.some(x => x.carried)) banners += `<div class="banner warn">Some tasks from earlier days were not finished. They have been moved into today's plan (marked <span class="tag late">carried over</span>), so nothing gets lost.</div>`;
  if (p.remainingDue) banners += `<div class="banner warn">${p.remainingDue} more revision(s) are due but didn't fit in today's time. They stay first in line for tomorrow.</div>`;
  if (fc.neededPerDay && fc.neededPerDay > avgCap() * 1.1) banners += `<div class="banner warn">To finish the first pass two weeks before your exam you need about <b>${fc.neededPerDay} min/day</b>, but your schedule averages ${avgCap()} min/day. Add time on some days in Settings, or skip low-priority items in the Curriculum.</div>`;
  const ccp = cc ? chapterProgress(cc) : null;
  m.innerHTML = `
  <div class="hero"><div class="eyebrow">${fmtDate(t)}</div>
    <h1 style="margin-top:.3rem">${(h => h < 5 ? 'Late night study 🌙' : h < 12 ? 'Good morning ☀️' : h < 17 ? 'Good afternoon 🌤️' : 'Good evening 🌆')(new Date().getHours())}</h1>
    <div class="muted">${done === p.tasks.length && p.tasks.length ? 'Everything for today is done. Well done! 🎉' : p.cap === 0 ? 'Rest day. Recharge, and come back tomorrow.' : `You have <b>${p.tasks.length - done}</b> task(s) left today, about ${p.tasks.filter(x => !d.done[x.k]).reduce((a, x) => a + x.min, 0)} minutes.`}</div>
    <div class="bar" style="margin-top:.8rem"><i style="width:${p.tasks.length ? done / p.tasks.length * 100 : 0}%"></i></div></div>
  <div id="syncBanner">${syncBannerHtml()}</div>
  ${banners}
  ${cc ? `<div class="card"><div class="row" style="justify-content:space-between"><div><span class="small muted">Current chapter · <bdi>${esc(cc.track)}</bdi></span><div style="font-size:17px;font-weight:600" dir="auto">${esc(cc.title)}</div></div>
    <a href="#" data-go="library" class="small">See full curriculum →</a></div>
    <div class="bar" style="margin-top:8px"><i style="width:${Math.round(ccp.done / ccp.total * 100)}%"></i></div><div class="small muted" style="margin-top:4px">${ccp.done} of ${ccp.total} lectures in this chapter done</div></div>` : ''}
  <div class="card">
    <div class="row" style="justify-content:space-between">
      <div><b>How much time do you study per day?</b><div class="small muted">${capOnlyToday ? 'Changes <b>today only</b> (a one-off day).' : 'Changes <b>every day from today on</b>; the plan and the finish date update.'} Different hours per weekday: <a href="#" data-go="settings">Settings</a>.</div></div>
      <div class="row">
        ${[0, 60, 120, 180, 240, 360].map(v => `<button class="btn small ${p.cap === v ? 'primary' : ''}" data-cap="${v}">${v === 0 ? 'Not studying' : v / 60 + 'h'}</button>`).join('')}
        <input type="number" id="capIn" min="0" max="900" step="15" value="${p.cap}" style="width:80px"> <span class="small muted">min</span>
        <label class="small"><input type="checkbox" id="capOnly" ${capOnlyToday ? 'checked' : ''}> only today</label>
      </div>
    </div>
  </div>
  <div class="grid g4">
    <div class="card stat"><div class="ic">✅</div><div><div class="n">${done}/${p.tasks.length}</div><div class="l">today's tasks done</div></div></div>
    <div class="card stat"><div class="ic">📚</div><div><div class="n">${studiedIds().length}</div><div class="l">of ${ITEMS.length} lectures studied</div></div></div>
    <div class="card stat"><div class="ic">🃏</div><div><div class="n">${fcn.due.length + fcn.fresh.length}</div><div class="l">flashcards for today</div></div></div>
    <div class="card stat"><div class="ic">🏁</div><div><div class="n" style="font-size:1.1rem">${fc.finish ? fmtDate(fc.finish) : '—'}</div><div class="l">first pass finishes</div></div></div>
  </div>
  <div class="card">
    <h2 style="margin-top:0">Today's tasks</h2>
    ${p.cap === 0 ? `<p class="muted">Rest day. Nothing is required. Doing your due flashcards (5–10 min) keeps your memory fresh, but it's optional. Tomorrow's plan will absorb anything that's due.</p>` : ''}
    <div id="tasks">${p.tasks.map(taskRow).join('') || (p.cap ? '<p class="muted">All lectures are studied and nothing is due. Do a mixed MCQ session.</p>' : '')}</div>
    <div class="small muted" style="margin-top:10px">Planned ≈ ${p.tasks.reduce((a, x) => a + x.min, 0)} min of ${p.cap} min. <a href="#" id="rebuild">Rebuild plan</a> ${eyeBadge() ? ' · ' + eyeBadge() : ''}</div>
  </div>
  ${!Object.keys(CONTENT).length ? `<div class="banner info">Flashcards and MCQs appear for each lecture once its content pack has been generated and checked.</div>` : ''}
  ${ms.missedDays ? `<p class="small muted">History: ${ms.missedTasks} task(s) on ${ms.missedDays} past day(s) were not completed and have been rescheduled automatically.</p>` : ''}`;
  m.querySelectorAll('[data-cap]').forEach(b => b.onclick = () => setCap(+b.dataset.cap));
  $('#capIn').onchange = e => setCap(Math.max(0, +e.target.value || 0));
  $('#capOnly').onchange = e => { capOnlyToday = e.target.checked; render(); };
  $('#rebuild').onclick = e => { e.preventDefault(); todayPlan(true); render(); toast('Plan rebuilt'); };
  bindTaskRows(m, p.tasks); bindGo(m);
}
function avgCap() { return Math.round(S.settings.weekday.reduce((a, b) => a + b, 0) / 7); }
// Today-page study time: by default it becomes the time for every day from today on (weekly schedule + any
// per-day changes from today onward are overwritten, not deleted, so a PC/tablet merge cannot bring old values back);
// with "only today" ticked it is a one-off change for today.
let capOnlyToday = false;
function setCap(v) {
  const t = today();
  dayRec(t).cap = v;
  if (!capOnlyToday) {
    S.settings.weekday = S.settings.weekday.map(() => v);
    for (const [date, rec] of Object.entries(S.days)) if (date > t && rec && 'cap' in rec) rec.cap = v;
    toast(v ? `Study time set to ${v} min for every day` : 'Set to not studying for every day');
  }
  todayPlan(true); save(); render();
}
function fileBtn(it) { return it && it.files[0] && it.files[0].uri ?` <a class="btn small" href="${esc(it.files[0].uri)}" target="_blank">Open file${it.files.length > 1 ? 's (' + it.files.length + ')' : ''}</a>` : ''; }
function taskRow(x) {
  const d = S.days[today()], done = !!d.done[x.k];
  let title = '', meta = '', act = '';
  if (x.type === 'new') {
    const it = ITEM[x.id];
    title = `<span class="tag new">New</span> <b dir="auto">${itemName(x.id)}</b>`;
    meta = itemMeta(x.id) + ` · ~${x.min} min` + (it && it.files.length > 1 ? ` · ${it.files.length} files` : '') + (pastCount(x.id) ? ` · <span class="tag late">🎯 ${pastCount(x.id)} past exam Qs</span>` : '');
    act = `<button class="btn small" data-open="${x.id}">Open lecture</button>${pastCount(x.id) ? ` <button class="btn small ghost" data-openexam="${x.id}">🎯 What was asked</button>` : ''}`;
  } else if (x.type === 'rev') {
    title = `<span class="tag rev">Revise</span> <b dir="auto">${itemName(x.id)}</b>`;
    meta = itemMeta(x.id) + ` · ~${x.min} min` + (x.late > 0 ? ` · <span class="tag late">${x.late} day(s) overdue</span>` : '');
    act = done ? '' : `<span class="small muted">How well did you remember it?</span> ${['again', 'hard', 'good', 'easy'].map(r => `<button class="btn small" data-rate="${r}" data-id="${x.id}">${r[0].toUpperCase() + r.slice(1)}</button>`).join(' ')} <button class="btn small ghost" data-open="${x.id}">Open</button>`;
  } else if (x.type === 'cards') {
    title = `<b>Flashcards</b> · ${x.n} card(s)`; meta = `~${x.min} min`;
    act = `<button class="btn small primary" data-goto="cards">Start</button>`;
  } else if (x.type === 'mcq') {
    title = `<b>MCQs</b> · ${x.n} questions from lectures you've studied`; meta = `~${x.min} min · weak and wrong-answered questions come first`;
    act = `<button class="btn small primary" data-goto="mcq">Start</button>`;
  }
  return `<div class="task ${done ? 'done' : ''}"><input type="checkbox" data-k="${esc(x.k)}" ${done ? 'checked' : ''} title="Mark done">
    <div class="t">${title}${x.carried ? ' <span class="tag late">carried over</span>' : ''}<div class="small muted">${meta}</div><div class="row" style="margin-top:6px">${act}</div></div></div>`;
}
function bindTaskRows(m, tasks) {
  m.querySelectorAll('.task input[type=checkbox]').forEach(cb => cb.onchange = () => {
    const task = tasks.find(t => t.k === cb.dataset.k);
    if (task.type === 'rev' && cb.checked) reviewUnit(task.id, 'good');
    completeTask(task, cb.checked); render();
  });
  m.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => {
    const task = tasks.find(t => t.k === 'rev:' + b.dataset.id);
    reviewUnit(b.dataset.id, b.dataset.rate); completeTask(task, true);
    toast('Next revision: ' + fmtDate(S.units[b.dataset.id].next)); render();
  });
  m.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go('unit', b.dataset.open));
  m.querySelectorAll('[data-openexam]').forEach(b => b.onclick = () => { unitTabNext = 'exam'; go('unit', b.dataset.openexam); });
  m.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => go(b.dataset.goto, { fromToday: true }));
}
function bindGo(m) { m.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); go(a.dataset.go); }); }

// --- Schedule (4-week forecast + history)
function vPlan(m) {
  const t = today(), seq = sequence();
  let si = 0;
  const revDue = {};
  for (const id of studiedIds()) { const n = S.units[id].next < t ? t : S.units[id].next; (revDue[n] = revDue[n] || []).push(id); }
  const cells = [];
  const todays = todayPlan().plan.tasks.filter(x => x.type === 'new').map(x => ITEM[x.id]).filter(Boolean);
  si = seq.findIndex(it => !todays.includes(it)); if (si < 0) si = seq.length;
  for (let i = 0; i < 28; i++) {
    const dte = addDays(t, i), cap = capacity(dte), revs = (revDue[dte] || []).length;
    let news = todays;
    if (i > 0) { const r = cap > 0 ? pickNew(seq, si, cap * 0.6 - revs * S.settings.reviewMin, cap) : { picked: [], next: si }; news = r.picked; si = r.next; }
    const chs = [...new Set(news.map(it => it.ch))].map(c => CHAPTER[c] ? CHAPTER[c].title : '');
    cells.push(`<div class="d ${i === 0 ? 'today' : ''} ${cap === 0 ? 'rest' : ''}"><b>${fmtDate(dte)}</b>
      <span class="muted">${cap ? Math.round(cap / 6) / 10 + 'h' : 'rest'}</span><br>
      ${revs ? `<span class="tag rev">${revs} revise</span>` : ''}${chs.map(c => `<div class="small" style="color:var(--accent)" dir="auto">${esc(c)}</div>`).join('')}
      ${news.map(it => `<div dir="auto" title="${esc(it.t)}">• ${esc(it.t.slice(0, 30))}</div>`).join('')}
      ${S.settings.examDate === dte ? '<span class="tag bad">EXAM</span>' : ''}</div>`);
  }
  const hist = Object.entries(S.days).filter(([d, r]) => d < t && r.plan).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 21);
  m.innerHTML = `<h1>Schedule</h1><p class="sub">The next 4 weeks as things stand now, chapter by chapter. It updates by itself when you finish, miss, or change study time on a day.</p>
  <div class="card"><div class="row"><b>Change one day:</b><input type="date" id="dDate" value="${addDays(t, 1)}"><input type="number" id="dMin" min="0" step="15" placeholder="minutes" style="width:110px"><button class="btn" id="dSet">Set</button><button class="btn ghost" id="dClr">Use weekday default</button></div>
  <div class="small muted" style="margin-top:6px">Example: on a work day set 120; on a day off set 0. Lectures shift to other days automatically.</div></div>
  <div class="cal">${cells.join('')}</div>
  <h2>Past days</h2><div class="card">${hist.length ? hist.map(([d, r]) => { const n = r.plan.tasks.length, k = r.plan.tasks.filter(x => r.done[x.k]).length; return `<div class="row" style="justify-content:space-between;padding:4px 0"><span>${fmtDate(d)}</span><span class="tag ${k === n ? 'rev' : 'late'}">${k}/${n} done</span></div>`; }).join('') : '<p class="muted">No history yet.</p>'}</div>`;
  $('#dSet').onclick = () => { const d = $('#dDate').value; if (!d) return; dayRec(d).cap = Math.max(0, +$('#dMin').value || 0); if (d === t) todayPlan(true); save(); render(); toast('Day updated'); };
  $('#dClr').onclick = () => { const d = $('#dDate').value; if (S.days[d]) delete S.days[d].cap; if (d === t) todayPlan(true); save(); render(); };
}

// --- Curriculum (library)
let libFilter = '';
function vLibrary(m) {
  const q = libFilter.toLowerCase(), cc = currentChapter();
  const match = it => !q || (it.t + ' ' + it.chTitle + ' ' + it.files.map(f => f.name).join(' ')).toLowerCase().includes(q);
  const order = chapterOrder(), off = new Set(S.settings.disabledSubjects);
  const offChs = CHAPTERS.filter(c => off.has(c.track));
  const chCard = (c, n) => {
    const its = c.items.filter(match); if (!its.length) return '';
    const p = chapterProgress(c), isCur = cc && cc.id === c.id;
    return `<div class="card" ${isCur ? 'style="border-color:var(--accent)"' : ''}><details ${q || isCur ? 'open' : ''}><summary>
      <span class="row" style="justify-content:space-between;display:inline-flex;width:calc(100% - 20px)"><span dir="auto">${n ? `<span class="muted">${n}.</span> ` : ''}${esc(c.title)} ${isCur ? '<span class="tag new">current</span>' : ''}</span>
      <span class="small muted">${(n => n ? `<span class="tag late">🎯 ${n}</span>` : '')(c.items.reduce((a, it) => a + pastCount(it.id), 0))}<bdi>${esc(c.track)}</bdi> · ${p.done}/${p.total}</span></span></summary>
      <div class="bar" style="margin:6px 0"><i style="width:${Math.round(p.done / p.total * 100)}%"></i></div>
      ${its.map(itemLine).join('')}</details></div>`;
  };
  const refs = REFS.filter(match);
  m.innerHTML = `<h1>Curriculum</h1><p class="sub">${ITEMS.length} lectures in ${CHAPTERS.length} chapters, studied in this order (${S.settings.order === 'alternate' ? 'alternating Surgery and Ob/Gyn chapter by chapter' : esc(S.settings.order) + ' first'}; change in Settings). Every item gathers all files on that topic: lecture, notes and practical notes. ${LIB.fileCount} files, last scanned ${esc(LIB.generated)}.</p>
    <input type="search" id="lf" placeholder="Filter lectures or file names…" value="${esc(libFilter)}"><div style="height:12px"></div>
    ${order.map((c, i) => chCard(c, i + 1)).join('')}
    ${offChs.length ? `<h2>Excluded subjects</h2>${offChs.map(c => chCard(c, 0)).join('')}` : ''}
    ${refs.length ? `<h2>Reference books (not scheduled)</h2><div class="card">${refs.map(itemLine).join('')}</div>` : ''}`;
  $('#lf').oninput = e => { libFilter = e.target.value; const pos = e.target.selectionStart; vLibrary(m); const i = $('#lf'); i.focus(); i.setSelectionRange(pos, pos); };
  m.querySelectorAll('[data-unit]').forEach(el => el.onclick = () => go('unit', el.dataset.unit));
}
function itemLine(it) {
  const st = S.units[it.id], packs = itemPacks(it);
  const nC = packs.reduce((a, c) => a + (c.flashcards || []).length, 0), nQ = packs.reduce((a, c) => a + (c.mcqs || []).length, 0);
  const tag = it.kind === 'ref' ? '<span class="tag">reference</span>' : S.skip[it.id] ? '<span class="tag">skipped</span>' : st ? `<span class="tag rev">studied · next ${fmtDate(st.next)}</span>` : '<span class="tag">not started</span>';
  return `<div class="unit" data-unit="${it.id}"><span class="nm" dir="auto">${esc(it.t)} ${it.kind === 'practical' ? '<span class="tag">practical</span>' : ''}${it.files.length > 1 ? ` <span class="small muted">${it.files.length} files</span>` : ''}</span>
    <span class="row" style="flex-shrink:0">${pastCount(it.id) ? `<span class="tag late" title="past exam questions">🎯 ${pastCount(it.id)}</span>` : ''}${packs.length ? `<span class="tag new">${nC} cards · ${nQ} MCQs</span>` : ''}${tag}</span></div>`;
}

// --- Single lecture (study item)
let unitTab = 'read', unitTabFor = null, unitTabNext = null, examFilter = {};
function pastCard(p, secs, showLect) {
  const yrs = p.years || [p.year];
  const asks = p.asks.map(a => `<span class="tag">${esc(ASK[a] || a)}</span>`).join('');
  const sec = p.sec >= 0 && secs && secs[p.sec] ? `<a href="#" class="small" data-gosec="${p.sec}">📖 ${esc(secs[p.sec].h.replace(/^\d+\.\s*/, ''))}</a>` : '';
  const srcs = [p].concat(p.dups || []).map(d => `${esc(d.label)}${d.year ? ' ' + esc(d.year) : ''}${d.p ? ', p.' + d.p : ''}`);
  let ans = '';
  if (p.t === 'mcq' && p.o) {
    ans = `<ol class="pq-o" type="A">${p.o.map(o => `<li dir="auto">${o}</li>`).join('')}</ol>` + (p.a != null ? `<details class="pq-a"><summary>Show answer & explanation</summary>
      ${p.o.map((o, i) => { const ok = Array.isArray(p.a) ? p.a.includes(i) : i === p.a; return `<div class="pq-x ${ok ? 'right' : ''}"><b>${String.fromCharCode(65 + i)}${ok ? (Array.isArray(p.a) ? ' ✓ True' : ' ✓ Correct') : Array.isArray(p.a) ? ' ✗ False' : ''}.</b> ${(p.x || [])[i] || ''}</div>`; }).join('')}
      ${p.k ? `<div class="banner info" style="margin-top:8px"><b>Key point:</b> ${p.k}</div>` : ''}${p.fix ? `<div class="banner warn" style="margin-top:8px"><b>⚠ Old answer key corrected:</b> ${p.fix}</div>` : ''}${p.ref ? `<div class="ref">📚 ${esc(p.ref)}</div>` : ''}</details>` : '<div class="small muted">Answer being checked.</div>');
  } else if (p.m) {
    ans = `<details class="pq-a"><summary>Show model answer</summary><div class="pq-m" dir="auto">${p.m}</div>${p.fix ? `<div class="banner warn" style="margin-top:8px"><b>⚠ Updated:</b> ${p.fix}</div>` : ''}${p.ref ? `<div class="ref">📚 ${esc(p.ref)}</div>` : ''}</details>`;
  }
  return `<div class="pq ${p.times > 1 ? 'hot' : ''}"><div class="pq-h"><span class="tag new">${QTYPE[p.t] || p.t}</span>${p.times > 1 ? `<span class="tag late">🔥 asked ${p.times}×</span>` : ''}${yrs.filter(Boolean).map(y => `<span class="tag rev">${esc(y)}</span>`).join('')}${asks}</div>
    ${showLect && ITEM[p.iid] ? `<div class="small"><a href="#" data-golect="${p.iid}" dir="auto">${esc(ITEM[p.iid].t)}</a></div>` : ''}
    <div class="qstem" dir="auto">${p.q}</div>${ans}
    <div class="ref" dir="auto">${sec ? sec + ' · ' : ''}Source: ${srcs.join(' · ')}</div></div>`;
}
function examTab(it, secs, past) {
  const all = PQ_ITEM[it.id] || [], f = examFilter;
  const cnt = (arr, key) => arr.reduce((o, p) => { for (const k of [].concat(key(p))) o[k] = (o[k] || 0) + 1; return o; }, {});
  const byType = cnt(all, p => p.t), byAsk = cnt(all, p => p.asks), years = [...new Set(all.map(p => p.year).filter(Boolean))].sort();
  const secHits = secs.map((s, i) => ({ i, h: s.h.replace(/^\d+\.\s*/, ''), n: past.filter(p => p.sec === i).reduce((a, p) => a + p.times, 0) })).filter(x => x.n).sort((a, b) => b.n - a.n);
  const maxS = Math.max(1, ...secHits.map(x => x.n));
  let list = past.filter(p => (!f.type || p.t === f.type) && (!f.ask || p.asks.includes(f.ask)) && (f.sec == null || p.sec === f.sec));
  list.sort((a, b) => b.times - a.times || String(b.years.slice(-1)).localeCompare(String(a.years.slice(-1))));
  const nM = past.filter(p => p.t === 'mcq' && p.a != null).length;
  const chip = (k, v, label, n) => `<button class="btn small ${f[k] === v ? 'primary' : ''}" data-ef="${k}:${v}">${label} <span class="muted">${n}</span></button>`;
  const repeated = past.filter(p => p.times > 1).length;
  return `<div style="max-width:calc(var(--readw) + 6rem);margin:0 auto">
    <div class="callout key"><div class="ic">🎯</div><div><b>This lecture came up ${all.length} time${all.length > 1 ? 's' : ''} in past exams</b> (${Object.entries(byType).map(([t, n]) => n + ' ' + (QTYPE[t] || t)).join(', ')})${years.length ? `, years ${years.join(', ')}` : ''}.
      ${repeated ? ` <b>${repeated}</b> question${repeated > 1 ? 's were' : ' was'} asked more than once (🔥); they're shown first.` : ''} Answers are checked against current guidelines; old answer keys are flagged ⚠.</div></div>
    ${secHits.length ? `<div class="card"><h3 style="margin-top:0">🔥 Hot spots in this lecture</h3>${secHits.map(x => `<div class="heatrow" data-ef="sec:${x.i}"><span dir="auto">${esc(x.h)}</span><div class="bar"><i style="width:${x.n / maxS * 100}%"></i></div><b>${x.n}</b></div>`).join('')}</div>` : ''}
    <div class="card"><div class="row"><b class="small">Type</b>${chip('type', '', 'All', all.length)}${Object.entries(byType).map(([t, n]) => chip('type', t, QTYPE[t] || t, n)).join('')}</div>
      ${Object.keys(byAsk).length ? `<div class="row" style="margin-top:.5rem"><b class="small">Asked about</b>${chip('ask', '', 'Anything', all.length)}${Object.entries(byAsk).sort((a, b) => b[1] - a[1]).map(([a, n]) => chip('ask', a, ASK[a] || a, n)).join('')}</div>` : ''}
      ${f.sec != null && secs[f.sec] ? `<div class="row" style="margin-top:.5rem"><span class="small">Section: <b dir="auto">${esc(secs[f.sec].h)}</b></span><button class="btn small" data-ef="sec:">✕ clear</button></div>` : ''}
      ${nM ? `<div class="row" style="margin-top:.7rem"><button class="btn primary" id="pqm">✅ Practise the ${nM} past MCQs</button></div>` : ''}</div>
    ${list.map(p => pastCard(p, secs)).join('') || '<p class="muted">No questions match this filter.</p>'}</div>`;
}
function bindExam(m, it, secs, past) {
  m.querySelectorAll('[data-ef]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.ef.split(':'); if (k === 'sec') examFilter.sec = v === '' ? null : +v; else examFilter[k] = v || null; if (examFilter[k] === undefined) delete examFilter[k]; render(); });
  m.querySelectorAll('[data-gosec]').forEach(a => a.onclick = e => { e.preventDefault(); unitTab = 'read'; render(); const s = $('#sec' + a.dataset.gosec); if (s) s.scrollIntoView({ block: 'start' }); });
  m.querySelectorAll('[data-golect]').forEach(a => a.onclick = e => { e.preventDefault(); unitTabNext = 'exam'; go('unit', a.dataset.golect); });
  if ($('#pqm')) $('#pqm').onclick = () => { startQuiz(past.filter(p => p.t === 'mcq' && p.a != null).map(pastMcq), it.t + ' · past exams', false); go('mcq'); };
}
// ---------- illustrations (data/figs/figs.js: window.FIGS = { unitId: [{ f, cap, art, artist, lic, url }] }) ----------
function figsFor(it) {
  const seen = new Set(), out = [];
  for (const u of it.units || []) for (const f of (window.FIGS || {})[u] || []) { const k = f.url || f.f; if (!seen.has(k)) { seen.add(k); out.push(Object.assign({ src: 'data/figs/' + u + '/' + f.f }, f)); } }
  return out;
}
// put each picture under the reader section it matches best (by words of caption/article vs section); max 2 per section
function placeFigs(figs, secs) {
  const per = secs.map(() => []);
  if (!secs.length) return per;
  const st = secs.map(s => toks(s.h + ' ' + s.h + ' ' + strip(s.html)));
  const norm = h => strip(h).toLowerCase().replace(/^\d+\.\s*/, '').trim();
  for (const f of figs) {
    // hand-picked pictures name their section explicitly
    if (f.sec) { const k = norm(f.sec), i = secs.findIndex(s => norm(s.h).startsWith(k) || k.startsWith(norm(s.h))); if (i >= 0) { per[i].push(f); continue } }
    const ft = toks((f.cap || '') + ' ' + (f.art || '') + ' ' + (f.art || ''));
    let best = -1, bs = 0;
    st.forEach((t, i) => { const B = new Set(t); let n = 0; for (const w of ft) if (B.has(w)) n++; const s = n / Math.sqrt(ft.length + 1); if (s > bs && per[i].length < 2) { bs = s; best = i; } });
    if (best >= 0 && bs >= 0.6) per[best].push(f);
  }
  return per;
}
function figHtml(f, small) {
  return `<figure class="fig ${small ? 'sm' : ''}"><button class="figimg" data-fig="${esc(f.src)}" title="Enlarge"><img loading="lazy" src="${esc(f.src)}" alt="${esc(f.cap || f.art)}"></button>
    <figcaption><span dir="auto">${esc(f.cap || f.art)}</span><span class="credit">${esc(f.art)}${f.artist ? ' · ' + esc(f.artist) : ''} · ${esc(f.lic)}</span></figcaption></figure>`;
}
function bindFigs(m, figs) {
  const list = figs.map(f => f.src);
  m.querySelectorAll('[data-fig]').forEach(b => b.onclick = () => openFig(figs, list.indexOf(b.dataset.fig)));
}
function openFig(figs, i) {
  if (i < 0) return;
  let box = document.getElementById('figbox');
  if (!box) { box = document.createElement('div'); box.id = 'figbox'; document.body.appendChild(box); }
  const show = () => {
    const f = figs[i];
    box.innerHTML = `<div class="fb-in"><button class="fb-x" title="Close (Esc)">✕</button>
      ${figs.length > 1 ? '<button class="fb-nav fb-p" title="Previous">‹</button><button class="fb-nav fb-n" title="Next">›</button>' : ''}
      <img src="${esc(f.src)}" alt=""><div class="fb-cap"><b dir="auto">${esc(f.cap || f.art)}</b>
      <div class="small muted">${i + 1} / ${figs.length} · From the Wikipedia article “${esc(f.art)}”${f.artist ? ' · Author: ' + esc(f.artist) : ''} · Licence: ${esc(f.lic)}${f.url ? ` · <a href="${esc(f.url)}" target="_blank" rel="noopener">source</a>` : ''}</div></div></div>`;
    box.querySelector('.fb-x').onclick = close;
    const p = box.querySelector('.fb-p'), n = box.querySelector('.fb-n');
    if (p) p.onclick = e => { e.stopPropagation(); i = (i + figs.length - 1) % figs.length; show(); };
    if (n) n.onclick = e => { e.stopPropagation(); i = (i + 1) % figs.length; show(); };
  };
  const close = () => { box.classList.remove('on'); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') { i = (i + 1) % figs.length; show(); } else if (e.key === 'ArrowLeft') { i = (i + figs.length - 1) % figs.length; show(); } };
  box.onclick = e => { if (e.target === box) close(); };
  document.addEventListener('keydown', key);
  show(); box.classList.add('on');
}
function vUnit(m) {
  const it = ITEM[arg] || ITEM[UNIT_ITEM[arg]] || REFS.find(r => r.id === arg); if (!it) return go('library');
  if (unitTabFor !== it.id) { unitTab = 'read'; unitTabFor = it.id; examFilter = {}; }
  if (unitTabNext) { unitTab = unitTabNext; unitTabNext = null; }
  const st = S.units[it.id], packs = itemPacks(it);
  const nC = packs.reduce((a, c) => a + (c.flashcards || []).length, 0), nQ = packs.reduce((a, c) => a + (c.mcqs || []).length, 0);
  // lecture sections: full rewritten lecture, or the checked summary laid out as sections
  const secs = packs.flatMap(c => c.lecture ? c.lecture.map(s => ({ h: s.h, html: s.html }))
    : (c.summary || []).map(s => ({ h: s.h, html: `<ul>${s.points.map(p => `<li>${p}</li>`).join('')}</ul>` })));
  linkSections(it, secs);
  const figs = figsFor(it), secFigs = placeFigs(figs, secs);
  const past = pastFor(it.id), nPast = pastCount(it.id);
  const secHits = secs.map((_, i) => past.filter(p => p.sec === i).reduce((a, p) => a + p.times, 0));
  const guide = [...new Set(packs.flatMap(c => c.guidelines || []))];
  const words = secs.map(s => strip(s.html)).join(' ').split(/\s+/).length;
  const readMin = Math.max(3, Math.round(words / 180));
  const rd = S.read[it.id] || {}, nRead = secs.filter((_, i) => rd[i]).length;
  const cleanH = h => esc(h.replace(/^\d+\.\s*/, ''));
  const upd = packs.flatMap(c => c.updates || []);
  const keyPts = packs.flatMap(c => c.lecture ? (c.summary || []) : []);
  const status = it.kind === 'ref' ? '<span class="chip">📘 Reference book</span>'
    : st ? `<span class="chip">✅ Studied ${fmtDate(st.studied)}</span><span class="chip">🔁 Next revision ${fmtDate(st.next)}</span>`
    : S.skip[it.id] ? '<span class="chip">⏭ Skipped</span>' : '<span class="chip">🆕 Not studied yet</span>';
  const tabs = [['read', '📖 Read'], ['key', '⭐ Key points'], ['chg', `✨ What changed${upd.length ? ' (' + upd.length + ')' : ''}`], ['files', '📁 Files & notes']]
    .filter(t => packs.length || t[0] === 'files');
  if (nPast) tabs.splice(packs.length ? 3 : 0, 0, ['exam', `🎯 Past exams (${nPast})`]);
  if (figs.length) tabs.splice(packs.length ? 1 : 0, 0, ['figs', `🖼 Illustrations (${figs.length})`]);
  if (!packs.length && unitTab === 'read') unitTab = figs.length ? 'figs' : 'files';
  if (!packs.length && !['exam', 'figs', 'files'].includes(unitTab)) unitTab = 'files';
  if (unitTab === 'figs' && !figs.length) unitTab = packs.length ? 'read' : 'files';
  if (unitTab === 'exam' && !nPast) unitTab = packs.length ? 'read' : 'files';
  const actions = it.kind === 'ref' ? '' : `<div class="row" style="margin-top:.9rem">
      ${st ? `<button class="btn" id="unstudy">↩ Mark not studied</button>` : `<button class="btn primary" id="study">✔ Mark studied today</button>`}
      ${nC ? `<button class="btn" id="uc">🃏 Flashcards (${nC})</button>` : ''}${nQ ? `<button class="btn" id="uq">✅ MCQs (${nQ})</button>` : ''}
      <button class="btn ghost small" id="skip">${S.skip[it.id] ? 'Put back in plan' : 'Skip this lecture'}</button></div>`;
  let body = '';
  if (unitTab === 'read') {
    body = `<div class="reader-wrap"><div>
      <div class="callout good"><div class="ic">🌿</div><div><b>Study from this page instead of the old PDF.</b> It follows the current guidelines${guide.length ? ': ' + guide.map(g => `<span class="tag rev">${esc(g)}</span>`).join(' ') : ''}. Look for <span class="tag new">✨ NEW</span> where it differs from your lecture. Tick each section when you've read it.</div></div>
      <div class="reader ${S.settings.readFont === 'sans' ? 'sans' : ''}">${secs.map((s, i) => `<section class="rsec ${rd[i] ? 'read' : ''}" id="sec${i}">
        <div class="rh"><div class="num">${rd[i] ? '✓' : i + 1}</div><h3 dir="auto">${cleanH(s.h)}</h3>${secHits[i] ? `<button class="exam-badge" data-exsec="${i}" title="Past exam questions on this section">🎯 asked ${secHits[i]}×</button>` : ''}</div>${s.html}
        ${secFigs[i].length ? `<div class="figrow">${secFigs[i].map(f => figHtml(f, true)).join('')}</div>` : ''}
        <div class="readbtn"><button class="btn small ${rd[i] ? '' : 'primary'}" data-rd="${i}">${rd[i] ? '✓ Read, undo' : 'Mark section as read'}</button></div></section>`).join('')}</div>
      ${nRead === secs.length && secs.length && !st && it.kind !== 'ref' ? `<div class="callout good"><div class="ic">🎉</div><div><b>You've read every section.</b> Mark the lecture as studied to schedule its first revision, then try the flashcards.<div class="row" style="margin-top:.6rem"><button class="btn primary" id="study2">✔ Mark studied today</button></div></div></div>` : ''}
      </div>
      <aside class="toc"><b>Contents · ${nRead}/${secs.length} read</b><div class="bar" style="margin:.5rem 0 .6rem"><i style="width:${secs.length ? nRead / secs.length * 100 : 0}%"></i></div>
        ${secs.map((s, i) => `<a href="#sec${i}" data-toc="${i}" class="${rd[i] ? 'done' : ''}"><span class="ck">${rd[i] ? '✓' : '○'}</span><span>${cleanH(s.h)}</span>${secHits[i] ? `<span class="heat" title="asked ${secHits[i]}× in past exams">🎯${secHits[i]}</span>` : ''}</a>`).join('')}
        ${nPast ? `<div class="small muted" style="margin-top:.6rem">🎯 = how often that section came up in past exams. <a href="#" data-tabgo="exam">See all ${nPast} →</a></div>` : ''}</aside></div>`;
  } else if (unitTab === 'exam') {
    body = examTab(it, secs, past);
  } else if (unitTab === 'figs') {
    body = `<div style="max-width:62rem;margin:0 auto">
      <div class="callout good"><div class="ic">🖼</div><div><b>Pictures for this lecture</b>: real clinical photos, X-rays and labelled diagrams from Wikipedia/Wikimedia Commons (free licences, saved in the app so they work offline). Tap a picture to enlarge it.</div></div>
      ${[...new Set(figs.map(f => f.sec || ''))].map(g => `${g ? `<h3 class="figsec" dir="auto">${esc(g.replace(/^\d+\.\s*/, ''))}</h3>` : ''}<div class="figgrid">${figs.filter(f => (f.sec || '') === g).map(f => figHtml(f)).join('')}</div>`).join('')}</div>`;
  } else if (unitTab === 'key') {
    const kp = keyPts.length ? keyPts : packs.flatMap(c => c.summary || []);
    body = `<div style="max-width:var(--readw);margin:0 auto">
      <div class="callout key"><div class="ic">⭐</div><div>The must-know facts for quick revision. Read them again the day before the exam.</div></div>
      ${kp.map(s => `<div class="kp"><h3>${esc(s.h)}</h3><ul class="hy">${s.points.map(p => `<li>${p}</li>`).join('')}</ul></div>`).join('')}
      <div class="row" style="justify-content:center;margin-top:1rem">${nC ? `<button class="btn primary" id="uc2">🃏 Practise flashcards</button>` : ''}${nQ ? `<button class="btn primary" id="uq2">✅ Try the MCQs</button>` : ''}</div></div>`;
  } else if (unitTab === 'chg') {
    body = `<div style="max-width:var(--readw);margin:0 auto">
      <div class="callout chg"><div class="ic">✨</div><div>Where your original lecture is outdated, wrong or missing something important, and what the current guidelines say instead.</div></div>
      ${upd.length ? upd.map(x => `<div class="chg-item"><div style="font-size:1.2rem">🔄</div><div>${x.text}<div class="ref">📚 ${esc(x.ref)}</div></div></div>`).join('') : '<p class="muted">No changes recorded.</p>'}</div>`;
  } else {
    body = `<div class="card"><h3 style="margin-top:0">📁 Files for this topic</h3><div class="small muted">Your original lecture first, then notes and practical notes on the same topic.</div>${it.files.map(f => `<div class="row" style="justify-content:space-between;padding:.4rem 0;border-top:1px dashed var(--line)"><span dir="auto">${esc(f.name)} <span class="small muted"><bdi>${esc(UNIT[f.unit].subject)}${UNIT[f.unit].section ? ' / ' + esc(UNIT[f.unit].section) : ''}</bdi> · ${f.mb} MB</span></span>${f.uri ? `<a class="btn small" href="${esc(f.uri)}" target="_blank">Open</a>` : '<span class="small muted">PDF not included in the online version</span>'}</div>`).join('')}</div>
      <div class="card"><h3 style="margin-top:0">📝 My notes</h3><textarea id="note" dir="auto" placeholder="Your own notes and mnemonics for this lecture…">${esc(S.notes[it.id] || '')}</textarea></div>
      ${packs.length ? `<div class="card"><h3 style="margin-top:0">📚 References used</h3><ul class="hy small">${[...new Set(packs.flatMap(c => c.sources || []))].map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`
        : it.kind !== 'ref' ? `<div class="banner info">No content pack yet for this lecture. It's still in your plan and revision schedule; the updated lecture, flashcards and MCQs are added as packs are generated.</div>` : ''}`;
  }
  m.innerHTML = `<p style="margin:.2rem 0 .8rem"><a href="#" id="back">← Curriculum</a></p>
  <div class="hero"><div class="eyebrow"><bdi>${esc(it.track || 'Reference')}</bdi> · <bdi>${esc(it.chTitle)}</bdi></div>
    <h1 dir="auto" style="margin-top:.3rem">${esc(it.t)}</h1>
    <div class="chips">${status}${packs.length ? `<span class="chip">⏱ ≈ ${readMin} min read</span><span class="chip">📖 ${secs.length} sections</span>` : ''}${figs.length ? `<a href="#" class="chip" data-tabgo="figs">🖼 ${figs.length} pictures</a>` : ''}${guide.length ? `<span class="chip">🩺 ${esc(guide[0])}${guide.length > 1 ? ' +' + (guide.length - 1) : ''}</span>` : ''}${nPast ? `<a href="#" class="chip hotchip" data-tabgo="exam">🎯 ${nPast} past exam question${nPast > 1 ? 's' : ''}</a>` : ''}</div>
    ${actions}</div>
  <div class="tabs">${tabs.map(t => `<button data-tab="${t[0]}" class="${unitTab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>
  ${body}`;
  m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { unitTab = b.dataset.tab; render(); });
  bindFigs(m, figs);
  m.querySelectorAll('[data-tabgo]').forEach(b => b.onclick = e => { e.preventDefault(); unitTab = b.dataset.tabgo; render(); window.scrollTo(0, 0); });
  m.querySelectorAll('[data-exsec]').forEach(b => b.onclick = () => { examFilter = { sec: +b.dataset.exsec }; unitTab = 'exam'; render(); window.scrollTo(0, 0); });
  bindExam(m, it, secs, past);
  m.querySelectorAll('[data-rd]').forEach(b => b.onclick = () => {
    const i = +b.dataset.rd, r = S.read[it.id] = S.read[it.id] || {};
    if (r[i]) delete r[i]; else r[i] = 1;
    save(); const y = scrollY; render(); scrollTo(0, y);
    if (r[i] && $('#sec' + (i + 1))) $('#sec' + (i + 1)).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  m.querySelectorAll('[data-toc]').forEach(a => a.onclick = e => { e.preventDefault(); $('#sec' + a.dataset.toc).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  if ($('#study2')) $('#study2').onclick = () => $('#study').click();
  if ($('#uc2')) $('#uc2').onclick = () => go('cards', { item: it.id });
  if ($('#uq2')) $('#uq2').onclick = () => go('mcq', { item: it.id });
  $('#back').onclick = e => { e.preventDefault(); go('library'); };
  if ($('#study')) $('#study').onclick = () => { markStudied(it.id); const d = S.days[today()]; if (d && d.plan && d.plan.tasks.some(t => t.k === 'new:' + it.id)) d.done['new:' + it.id] = 1; save(); render(); toast('First revision: ' + fmtDate(S.units[it.id].next)); };
  if ($('#unstudy')) $('#unstudy').onclick = () => { delete S.units[it.id]; const d = S.days[today()]; if (d) delete d.done['new:' + it.id]; save(); render(); };
  if ($('#skip')) $('#skip').onclick = () => { if (S.skip[it.id]) delete S.skip[it.id]; else S.skip[it.id] = 1; const d = S.days[today()]; if (d) d.plan = null; save(); render(); };
  if ($('#note')) $('#note').oninput = e => { S.notes[it.id] = e.target.value; save(); };
  if ($('#uc')) $('#uc').onclick = () => go('cards', { item: it.id });
  if ($('#uq')) $('#uq').onclick = () => go('mcq', { item: it.id });
}

// --- Flashcards
let cardSession = null;
function vCards(m) {
  if (!cardSession || (arg && arg.item)) {
    let list, label, item = null;
    if (arg && arg.item) { item = arg.item; list = uniqCanon(ITEM[item].units).flatMap(cardIds); label = ITEM[item].t; }
    else { const fc = dueCards(); list = shuffle(fc.due).concat(fc.fresh); label = 'Due today'; }
    cardSession = keepSession({ list, i: 0, show: false, label, item, graded: [], base: list.length, stats: { 1: 0, 2: 0, 3: 0, 4: 0 } });
    arg = null;
  }
  const s = cardSession, RATE = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' };
  if (!s.list.length) {
    m.innerHTML = `<h1>Flashcards</h1><div class="card"><p>${Object.keys(CONTENT).length ? 'No cards are due right now. Cards come from lectures you have marked as studied.' : 'No flashcards yet: they come with each lecture\'s content pack.'}</p>
      <p class="muted small">Browse by lecture: open a lecture in the Curriculum and choose Flashcards.</p></div>`; cardSession = null; return;
  }
  const at = i => { s.i = i; s.show = false; render(); };
  const doneN = s.list.filter((_, i) => s.graded[i]).length;
  const strip = numStrip(s.list.map((_, i) => ({ cls: s.graded[i] ? 'r' + s.graded[i] : '', tip: (i >= s.base ? 'Repeat card ' : 'Card ') + (i + 1) + (s.graded[i] ? ' · ' + RATE[s.graded[i]] : ' · not rated yet') })), s.i, `${doneN} of ${s.list.length} rated`,
    [['r1', 'Again'], ['r2', 'Hard'], ['r3', 'Good'], ['r4', 'Easy']]);
  if (s.i >= s.list.length) {
    m.innerHTML = `<h1>Flashcards</h1><div class="card"><h2 style="margin-top:0">Session complete</h2><p>${s.list.length} cards · Again ${s.stats[1]} · Hard ${s.stats[2]} · Good ${s.stats[3]} · Easy ${s.stats[4]}</p>
      <p class="small muted">Click any number to read that card again.</p>
      <button class="btn primary" id="again">New session</button> <button class="btn" id="home">Back to Today</button></div>${strip}`;
    const d = S.days[today()]; if (d && d.plan && d.plan.tasks.some(t => t.k === 'cards') && !s.item) { d.done.cards = 1; save(); }
    $('#again').onclick = () => { cardSession = null; go('cards'); }; $('#home').onclick = () => { go('today'); cardSession = null; };
    bindStrip(m, at); document.onkeydown = null;
    return;
  }
  const cid = s.list[s.i], uid = cid.split(':')[0], fi = +cid.split(':f')[1];
  const card = CONTENT[uid].flashcards[fi], rec = S.cards[cid], rated = s.graded[s.i], shown = s.show || !!rated;
  const open = s.list.findIndex((_, i) => !s.graded[i]), last = s.i === s.list.length - 1;
  m.innerHTML = `<h1>Flashcards</h1><p class="sub" dir="auto">${esc(s.label)} · card ${s.i + 1} of ${s.list.length} ${rec ? '' : '<span class="tag new">new</span>'}${s.i >= s.base ? '<span class="tag late">↻ repeat</span>' : ''}</p>
  ${strip}
  <div class="card flash ${rated ? 'seen' : ''}" id="fc" style="max-width:var(--readw);margin:0 auto 1rem"><div dir="auto">${card.q}</div>${shown ? `<div class="a" dir="auto">${card.a}${card.ref ? `<div class="ref">${esc(card.ref)}</div>` : ''}</div>` : '<div class="small muted" style="margin-top:18px">Think of the answer, then click or press Space</div>'}</div>
  <div class="row rates">${rated ? `<span class="rated r${rated}">You rated this card <b>${RATE[rated]}</b></span>`
    : shown ? [[1, 'Again', 'bad'], [2, 'Hard', ''], [3, 'Good', 'ok'], [4, 'Easy', 'primary']].map(([q, l, c]) => `<button class="btn ${c}" data-q="${q}">${l} <span class="small">(${q})</span></button>`).join('') : '<button class="btn primary" id="flip">Show answer</button>'}</div>
  ${stepRow(s.i > 0, !last || open < 0, last && open < 0 ? 'Finish' : 'Next', rated && open >= 0 ? `Continue at ${open + 1}` : '')}
  <p class="small muted" style="text-align:center">Lecture: <a href="#" id="lect" dir="auto">${itemName(uid)}</a></p>`;
  const flip = () => { s.show = true; render(); };
  bindStrip(m, at); bindSteps(m, s.i, at, open);
  $('#fc').onclick = () => { if (!shown) flip(); };
  if ($('#flip')) $('#flip').onclick = flip;
  m.querySelectorAll('[data-q]').forEach(b => b.onclick = () => grade(+b.dataset.q));
  $('#lect').onclick = e => { e.preventDefault(); go('unit', UNIT_ITEM[uid]); };
  function grade(q) {
    if (s.graded[s.i]) return;                            // rereading never counts twice
    const isNew = !S.cards[cid]; gradeCard(cid, q); if (isNew) S.cards[cid].firstSeen = today();
    s.graded[s.i] = q; s.stats[q]++; if (q === 1) s.list.push(cid);
    s.i = nextOpen(s.list, s.i, i => s.graded[i]); s.show = false; save(); render();
  }
  document.onkeydown = e => {
    if (view !== 'cards' || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); if (!shown) flip(); }
    else if (e.key === 'ArrowLeft' && s.i > 0) at(s.i - 1);
    else if (e.key === 'ArrowRight' && (!last || open < 0)) at(s.i + 1);
    else if (shown && !rated && /^[1-4]$/.test(e.key)) grade(+e.key);
  };
}

// --- number strip + previous/next, shared by flashcards and MCQs
let sidN = 0;
const sessions = {};                                      // kept so Back can return to a session exactly where it was
function keepSession(s) { s.sid = ++sidN; sessions[s.sid] = s; return s; }
function nextOpen(list, from, isDone) {                   // next unanswered after `from`, else the first one, else the end screen
  for (let i = from + 1; i < list.length; i++) if (!isDone(i)) return i;
  for (let i = 0; i < list.length; i++) if (!isDone(i)) return i;
  return list.length;
}
function numStrip(cells, cur, info, legend) {
  const n = cells.filter(c => c.cls).length;
  return `<div class="numbox"><div class="numhead"><b>${info}</b><span class="numleg">${legend.map(([c, l]) => `<span><i class="${c}"></i>${l}</span>`).join('')}</span></div>
    <div class="bar numbar"><i style="width:${cells.length ? n / cells.length * 100 : 0}%"></i></div>
    <div class="nums" role="group" aria-label="Go to number">${cells.map((c, i) => `<button class="num ${c.cls}${i === cur ? ' cur' : ''}" data-num="${i}" title="${c.tip}" aria-label="${c.tip}"${i === cur ? ' aria-current="true"' : ''}>${i + 1}</button>`).join('')}</div></div>`;
}
function bindStrip(m, at) {
  const box = m.querySelector('.nums'), c = m.querySelector('.num.cur');
  if (box && c) box.scrollTop = c.offsetTop - box.offsetTop - box.clientHeight / 2 + c.offsetHeight / 2;
  m.querySelectorAll('[data-num]').forEach(b => b.onclick = () => at(+b.dataset.num));
}
function stepRow(prev, next, nextLabel, resume) {
  return `<div class="steps"><button class="btn step" id="prevq" ${prev ? '' : 'disabled'}>‹ Previous</button>${resume ? `<button class="btn primary step" id="resume">${resume}</button>` : ''}<button class="btn step" id="nextq" ${next ? '' : 'disabled'}>${nextLabel} ›</button></div>`;
}
function bindSteps(m, i, at, open) {
  m.querySelector('#prevq').onclick = () => at(i - 1);
  m.querySelector('#nextq').onclick = () => at(i + 1);
  const r = m.querySelector('#resume'); if (r) r.onclick = () => at(open);
}

// --- MCQs
let quiz = null, lastQuiz = null;
function vMcq(m) {
  if (arg && arg.item) { startQuiz(allMcqs(ITEM[arg.item].units), ITEM[arg.item].t, false); arg = null; }
  else if (arg && arg.fromToday) { arg = null; const p = todayPlan().plan.tasks.find(t => t.type === 'mcq'); startQuiz(pickDaily(p ? p.n : S.settings.mcqPerDay), "Today's MCQs", true); }
  if (!quiz) return mcqHome(m);
  const z = quiz, isDone = i => z.ans[i] != null, nAns = z.list.filter((_, i) => isDone(i)).length;
  const at = i => { z.i = i; render(); };
  const strip = numStrip(z.list.map((_, i) => ({ cls: isDone(i) ? (z.ok[i] ? 'right' : 'wrong') : '', tip: 'Question ' + (i + 1) + (isDone(i) ? (z.ok[i] ? ' · correct' : ' · wrong') : ' · not answered yet') })), z.i, `${nAns} of ${z.list.length} answered`,
    [['right', 'Correct'], ['wrong', 'Wrong']]);
  if (z.i >= z.list.length) {
    const pct = nAns ? Math.round(z.right / nAns * 100) : 0;
    const bad = z.list.map((x, i) => [i, x]).filter(([i]) => isDone(i) && !z.ok[i]);
    m.innerHTML = `<h1>MCQs</h1><div class="card"><h2 style="margin-top:0">${z.right}/${nAns} correct (${pct}%)</h2>
      ${bad.length ? `<p>Questions you got wrong come back first in future sessions. Click one to recheck it:</p>${bad.map(([i, x]) => `<div class="hit wrongq" data-num="${i}"><span class="num wrong">${i + 1}</span><span dir="auto">${esc(x.q.q.replace(/<[^>]+>/g, '').slice(0, 120))}</span></div>`).join('')}` : nAns ? '<p>All correct.</p>' : '<p>No questions answered.</p>'}
      <p class="small muted">Click any number below to see that question again.</p>
      <button class="btn primary" id="mh">More questions</button> <button class="btn" id="home">Back to Today</button></div>${strip}`;
    bindStrip(m, at); document.onkeydown = null;
    if (z.daily) { const d = S.days[today()]; if (d) { d.done.mcq = 1; save(); } }
    $('#mh').onclick = () => { quiz = null; go('mcq'); }; $('#home').onclick = () => { go('today'); quiz = null; };
    return;
  }
  const it = z.list[z.i], q = it.q, ans = z.ans[z.i] == null ? null : z.ans[z.i], order = z.order[z.i];
  const multi = Array.isArray(q.answer), isRight = oi => multi ? q.answer.includes(oi) : oi === q.answer;
  const chosen = oi => ans != null && (multi ? ans.includes(oi) : ans === oi);
  const sel = z.sels[z.i] = z.sels[z.i] || [], open = z.list.findIndex((_, i) => !isDone(i)), last = z.i === z.list.length - 1;
  m.innerHTML = `<h1>MCQs</h1><p class="sub" dir="auto">${esc(z.label)} · question ${z.i + 1} of ${z.list.length} · score ${z.right}/${nAns} ${it.past ? `<span class="tag late">🎯 Past exam${it.past.year ? ' ' + esc(it.past.year) : ''}${it.past.times > 1 ? ' · asked ' + it.past.times + '×' : ''}</span>` : ''}</p>
  ${strip}
  <div class="card" style="max-width:var(--readw);margin:0 auto .9rem"><div class="qstem" dir="auto">${q.q}</div>
  ${multi ? `<div class="banner info small" style="margin:.4rem 0">More than one answer can be correct: select <b>all</b> the right options, then press <b>Check answer</b>.</div>` : ''}
  ${order.map((oi, pos) => {
    let cls = '', why = '';
    if (ans != null) { if (isRight(oi)) cls = 'right'; else if (chosen(oi)) cls = 'wrong'; const ex = q.explain ? q.explain[oi] || '' : '', verdict = isRight(oi) ? (multi ? 'True.' : 'Correct.') : (multi ? 'False.' : 'Incorrect.');
      why = `<div class="why">${multi && /^(true|false)\b/i.test(ex) ? '' : `<b>${verdict}</b> `}${ex}</div>`; }
    else if (multi && sel.includes(oi)) cls = 'sel';
    return `<button class="opt ${cls}" data-o="${oi}" ${ans != null ? 'disabled' : ''} dir="auto">${multi ? (ans != null ? (chosen(oi) ? '☑ ' : '☐ ') : sel.includes(oi) ? '☑ ' : '☐ ') : ''}${String.fromCharCode(65 + pos)}. ${q.options[oi]}${why}</button>`;
  }).join('')}
  ${multi && ans == null ? `<div class="row" style="margin-top:10px"><button class="btn primary" id="chk" ${sel.length ? '' : 'disabled'}>Check answer</button></div>` : ''}
  ${ans != null ? `${q.point ? `<div class="banner info" style="margin-top:10px"><b>Key point:</b> ${q.point}</div>` : ''}<div class="ref">Source: ${esc(q.ref || '')} · Lecture: <a href="#" id="lect">${itemName(it.uid)}</a></div>` : '<p class="small muted">Pick an answer to see the explanation for every option.</p>'}
  </div>
  ${stepRow(z.i > 0, !last || open < 0, last && open < 0 ? 'Finish' : 'Next', ans != null && open >= 0 && nextOpen(z.list, z.i, isDone) !== z.i + 1 ? `Continue at ${nextOpen(z.list, z.i, isDone) + 1}` : '')}
  <p style="text-align:center"><a href="#" id="quit">End session</a></p>`;
  bindStrip(m, at); bindSteps(m, z.i, at, nextOpen(z.list, z.i, isDone));
  const submit = a => {
    if (z.ans[z.i] != null) return;                       // rechecking never counts twice
    z.ans[z.i] = a;
    const ok = multi ? a.length === q.answer.length && a.every(x => q.answer.includes(x)) : a === q.answer, r = S.mcq[it.id] || { n: 0, ok: 0 };
    r.n++; if (ok) r.ok++; r.last = today(); r.lastOk = ok; S.mcq[it.id] = r;
    z.ok[z.i] = ok; if (ok) z.right++;
    save(); render();
  };
  m.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    const oi = +b.dataset.o;
    if (!multi) return submit(oi);
    z.sels[z.i] = sel.includes(oi) ? sel.filter(x => x !== oi) : sel.concat(oi); render();
  });
  if ($('#chk')) $('#chk').onclick = () => submit(sel.slice());
  $('#quit').onclick = e => { e.preventDefault(); z.i = z.list.length; render(); };
  if ($('#lect')) $('#lect').onclick = e => { e.preventDefault(); go('unit', UNIT_ITEM[it.uid]); };
  document.onkeydown = e => {
    if (view !== 'mcq' || !quiz || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowLeft' && z.i > 0) at(z.i - 1);
    else if (e.key === 'ArrowRight' && (!last || open < 0)) at(z.i + 1);
  };
}
function pickDaily(n) { return allMcqs(itemUnits(studiedIds())).map(x => ({ x, p: mcqPriority(x) + Math.random() * 0.5 })).sort((a, b) => b.p - a.p).slice(0, n).map(o => o.x); }
function startQuiz(list, label, daily) {
  quiz = keepSession({ list: daily ? list : shuffle(list), i: 0, right: 0, ans: [], ok: [], sels: [], label, daily });
  // keep the original order when options refer to each other ("all of the above", "both A and B"…)
  quiz.order = quiz.list.map(it => { const idx = it.q.options.map((_, i) => i); return it.q.options.some(o => /\b(all|none|both) of the|above|both [a-e] and|[a-e] and [a-e]\b/i.test(strip(o))) ? idx : shuffle(idx); });
}
function mcqHome(m) {
  const studied = allMcqs(itemUnits(studiedIds())), all = allMcqs(Object.keys(CONTENT).concat(Object.keys(PQ_ITEM).flatMap(i => ITEM[i] ? ITEM[i].units : [])));
  const pastAll = all.filter(x => x.past), pastStudied = studied.filter(x => x.past);
  const wrong = all.filter(x => S.mcq[x.id] && !S.mcq[x.id].lastOk);
  const chs = CHAPTERS.filter(c => c.items.some(it => uniqCanon(it.units).length || (PQ_ITEM[it.id] || []).some(p => p.t === 'mcq')));
  const attempted = Object.values(S.mcq), acc = attempted.length ? Math.round(attempted.reduce((a, r) => a + r.ok, 0) / attempted.reduce((a, r) => a + r.n, 0) * 100) : null;
  m.innerHTML = `<h1>MCQs</h1><p class="sub">${all.length} questions available (${pastAll.length} from past exams) · ${attempted.length} attempted${acc != null ? ` · overall accuracy ${acc}%` : ''}. The answer and an explanation for every option appear only after you choose.</p>
  ${lastQuiz && lastQuiz.i < lastQuiz.list.length ? `<div class="card row" style="justify-content:space-between"><span><b>Continue your session</b><span class="small muted" style="display:block" dir="auto">${esc(lastQuiz.label)} · question ${lastQuiz.i + 1} of ${lastQuiz.list.length}</span></span><button class="btn primary" id="cont">Continue</button></div>` : ''}
  <div class="grid g2">
    <div class="card" style="border-color:var(--warn)"><b>🎯 Past exam MCQs</b><p class="small muted">Real questions from previous equivalency exams, answers checked against current guidelines. Most-repeated first.</p>
      <div class="row"><button class="btn primary" id="ps" ${pastStudied.length ? '' : 'disabled'}>Studied lectures (${pastStudied.length})</button><button class="btn" id="pa" ${pastAll.length ? '' : 'disabled'}>All (${pastAll.length})</button></div></div>
    <div class="card"><b>Daily set</b><p class="small muted">Weak and wrong-answered questions from studied lectures first.</p><button class="btn primary" id="d" ${studied.length ? '' : 'disabled'}>Start (${Math.min(studied.length, S.settings.mcqPerDay)})</button></div>
    <div class="card"><b>Retry mistakes</b><p class="small muted">Questions whose last answer was wrong.</p><button class="btn" id="w" ${wrong.length ? '' : 'disabled'}>Start (${wrong.length})</button></div>
    <div class="card"><b>Exam simulation</b><p class="small muted">Random mix from all lectures with questions.</p><div class="row"><input type="number" id="en" value="50" min="5" style="width:80px"><button class="btn" id="e" ${all.length ? '' : 'disabled'}>Start</button></div></div>
    <div class="card"><b>By chapter</b><div class="row" style="margin-top:6px">${chs.map(c => `<button class="btn small" data-c="${c.id}" dir="auto">${esc(c.title)}</button>`).join('') || '<span class="muted small">No question packs yet.</span>'}</div></div>
  </div>`;
  if ($('#cont')) $('#cont').onclick = () => { quiz = lastQuiz; go('mcq'); };
  $('#d').onclick = () => { startQuiz(pickDaily(S.settings.mcqPerDay), 'Daily set', true); go('mcq'); };
  $('#w').onclick = () => { startQuiz(wrong, 'Retry mistakes', false); go('mcq'); };
  const hotFirst = l => shuffle(l).sort((a, b) => (b.past.times || 1) - (a.past.times || 1));
  $('#ps').onclick = () => { startQuiz(hotFirst(pastStudied), 'Past exams · studied lectures', true); quiz.daily = false; go('mcq'); };
  $('#pa').onclick = () => { startQuiz(hotFirst(pastAll), 'Past exams · all', true); quiz.daily = false; go('mcq'); };
  $('#e').onclick = () => { startQuiz(shuffle(all).slice(0, +$('#en').value || 50), 'Exam simulation', false); go('mcq'); };
  m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = CHAPTER[b.dataset.c]; startQuiz(allMcqs(c.items.flatMap(it => it.units)), c.title, false); go('mcq'); });
}

// --- Search
let searchQ = '';
function strip(s) { return String(s || '').replace(/<[^>]+>/g, ''); }
function buildIndex() {
  const idx = [];
  for (const it of ITEMS.concat(REFS)) idx.push({ kind: it.kind === 'ref' ? 'Reference' : 'Lecture', text: it.t + ' ' + it.chTitle + ' ' + it.files.map(f => f.name).join(' '), title: it.t, sub: esc(it.chTitle), go: ['unit', it.id] });
  for (const [uid, c] of Object.entries(CONTENT)) {
    if (canon(uid) !== uid) continue;
    const iid = UNIT_ITEM[uid], nm = itemName(uid);
    (c.summary || []).forEach(s => s.points.forEach(p => idx.push({ kind: 'Summary', text: s.h + ' ' + strip(p), title: strip(p), sub: nm + ' › ' + esc(s.h), go: ['unit', iid] })));
    (c.updates || []).forEach(x => idx.push({ kind: 'Guideline update', text: strip(x.text) + ' ' + x.ref, title: strip(x.text), sub: nm, go: ['unit', iid] }));
    (c.flashcards || []).forEach(f => idx.push({ kind: 'Flashcard', text: strip(f.q) + ' ' + strip(f.a), title: strip(f.q) + ' — ' + strip(f.a), sub: nm, go: ['cards', { item: iid }] }));
    (c.mcqs || []).forEach(q => idx.push({ kind: 'MCQ', text: strip(q.q) + ' ' + q.options.join(' ') + ' ' + (q.explain || []).map(strip).join(' '), title: strip(q.q), sub: nm, go: ['mcq', { item: iid }] }));
  }
  for (const p of PQ) if (p.rep !== false) idx.push({ kind: 'Past exam ' + (QTYPE[p.t] || ''), text: strip(p.q) + ' ' + (p.o || []).join(' ') + ' ' + strip(p.m || '') + ' ' + p.label + ' ' + p.year, title: strip(p.q), sub: (p.iid ? itemName(p.iid) : 'Not yet linked') + ' · ' + esc(p.label) + (p.year ? ' ' + esc(p.year) : ''), go: p.iid ? ['unit', p.iid, 'exam'] : ['exam'] });
  for (const [iid, n] of Object.entries(S.notes)) if (n && ITEM[iid]) idx.push({ kind: 'My note', text: n, title: n.slice(0, 160), sub: itemName(iid), go: ['unit', iid] });
  TIPS.forEach(t => idx.push({ kind: 'Tip', text: t.title + ' ' + strip(t.body), title: t.title, sub: 'Study tips', go: ['tips'] }));
  return idx;
}
function vSearch(m) {
  m.innerHTML = `<h1>Search</h1><p class="sub">Searches lecture names, file names, summaries, guideline updates, flashcards, MCQs (including explanations), your notes and tips, instantly.</p>
  <input type="search" id="q" placeholder="e.g. Rh immunoglobulin, Parkland, Glasgow, pre-eclampsia…" value="${esc(searchQ)}" autofocus>
  <div class="row small" style="margin:10px 0" id="ext"></div><div class="card" id="res"></div>`;
  const idx = buildIndex();
  const run = () => {
    const q = searchQ.trim().toLowerCase(), terms = q.split(/\s+/).filter(Boolean);
    $('#ext').innerHTML = q ? `<span class="muted">Look it up in trusted sources:</span> ${[['NICE', 'https://www.nice.org.uk/search?q='], ['RCOG', 'https://www.rcog.org.uk/search?q='], ['WHO', 'https://www.who.int/home/search-results?indexCatalogue=genericsearchindex1&searchQuery='], ['StatPearls (NCBI)', 'https://www.ncbi.nlm.nih.gov/books/NBK430685/?term='], ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/?term=']].map(([n, u]) => `<a href="${u}${encodeURIComponent(searchQ.trim())}" target="_blank" rel="noopener">${n}</a>`).join(' · ')}` : '';
    if (!terms.length) { $('#res').innerHTML = '<p class="muted">Type to search.</p>'; return; }
    const hits = idx.filter(x => { const t = x.text.toLowerCase(); return terms.every(w => t.includes(w)); }).slice(0, 80);
    const hl = s => { let h = esc(s); for (const w of terms) h = h.replace(new RegExp('(' + esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); return h; };
    $('#res').innerHTML = hits.length ? hits.map((x, i) => `<div class="hit" data-i="${i}"><span class="tag">${x.kind}</span> <span dir="auto">${hl(x.title.slice(0, 220))}</span><div class="small muted" dir="auto">${x.sub}</div></div>`).join('') : '<p class="muted">No matches in your library yet. Try the trusted-source links above.</p>';
    $('#res').querySelectorAll('.hit').forEach(el => el.onclick = () => { const g = hits[+el.dataset.i].go; if (g[2]) unitTabNext = g[2]; go(g[0], g[1]); });
  };
  $('#q').oninput = e => { searchQ = e.target.value; run(); };
  run(); $('#q').focus();
}

// --- Past exams overview
let exView = 'map';
function vExam(m) {
  const reps = PQ.filter(p => p.rep !== false && p.iid), loose = PQ.filter(p => !p.iid);
  const byType = PQ.reduce((o, p) => (o[p.t] = (o[p.t] || 0) + 1, o), {});
  const chs = chapterOrder().concat(CHAPTERS.filter(c => !chapterOrder().includes(c))).map(c => ({ c, n: c.items.reduce((a, it) => a + pastCount(it.id), 0) })).filter(x => x.n);
  const maxC = Math.max(1, ...chs.map(x => x.n));
  const hot = reps.filter(p => p.times > 1).sort((a, b) => b.times - a.times).slice(0, 40);
  const tabs = [['map', '🗺️ By chapter'], ['hot', `🔥 Most repeated (${reps.filter(p => p.times > 1).length})`], ['src', `📄 Sources (${PQ_SRC.length})`]];
  let body = '';
  if (!PQ.length) body = `<div class="card"><p>No past exam questions loaded yet.</p></div>`;
  else if (exView === 'map') body = chs.map(({ c, n }) => `<div class="card"><details><summary><span class="row" style="justify-content:space-between;display:inline-flex;width:calc(100% - 20px)"><span dir="auto">${esc(c.title)}</span><span class="small muted"><bdi>${esc(c.track)}</bdi> · <b>${n}</b></span></span></summary>
      ${c.items.filter(it => pastCount(it.id)).sort((a, b) => pastCount(b.id) - pastCount(a.id)).map(it => `<div class="heatrow" data-exit="${it.id}"><span dir="auto">${esc(it.t)}</span><div class="bar"><i style="width:${pastCount(it.id) / Math.max(...c.items.map(x => pastCount(x.id))) * 100}%"></i></div><b>${pastCount(it.id)}</b></div>`).join('')}</details>
      <div class="bar" style="margin-top:6px"><i style="width:${n / maxC * 100}%"></i></div></div>`).join('');
  else if (exView === 'hot') body = hot.map(p => pastCard(p, null, true)).join('') || '<p class="muted">No repeated questions found yet.</p>';
  else body = `<div class="card">${PQ_SRC.map(s => `<div class="row" style="justify-content:space-between;padding:.35rem 0;border-top:1px dashed var(--line)"><span dir="auto">${esc(s.label)} <span class="small muted" dir="auto">${esc(s.file)}</span></span><span class="small">${esc(s.year)} · <b>${s.n}</b> questions</span></div>`).join('')}</div>`;
  m.innerHTML = `<h1>🎯 Past exams</h1><p class="sub">${PQ.length} questions from ${PQ_SRC.length} past-exam files (${Object.entries(byType).map(([t, n]) => n + ' ' + (QTYPE[t] || t)).join(', ')}), each linked to the lecture it tests. The same question asked again in another year is counted as a repeat (🔥). ${loose.length ? loose.length + ' not linked to a lecture yet.' : ''}</p>
    <div class="tabs">${tabs.map(t => `<button data-exv="${t[0]}" class="${exView === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>${body}`;
  m.querySelectorAll('[data-exv]').forEach(b => b.onclick = () => { exView = b.dataset.exv; render(); });
  m.querySelectorAll('[data-exit]').forEach(b => b.onclick = () => { unitTabNext = 'exam'; go('unit', b.dataset.exit); });
  m.querySelectorAll('[data-golect]').forEach(a => a.onclick = e => { e.preventDefault(); unitTabNext = 'exam'; go('unit', a.dataset.golect); });
}

// --- Tips
function vTips(m) {
  const cats = [...new Set(TIPS.map(t => t.cat))];
  m.innerHTML = `<h1>Study & memory tips</h1><p class="sub">Techniques with solid research behind them, and how this planner applies them.</p>
  ${cats.map(c => `<h2>${esc(c)}</h2>${TIPS.filter(t => t.cat === c).map(t => `<div class="card"><b>${esc(t.title)}</b><div style="margin-top:6px">${t.body}</div>${t.ref ? `<div class="ref">${esc(t.ref)}</div>` : ''}</div>`).join('')}`).join('')}`;
}

// --- Settings
function vSettings(m) {
  const st = S.settings;
  m.innerHTML = `<h1>Settings</h1>
  <div class="card"><h2 style="margin-top:0">Exam & study order</h2>
    <div class="row"><label>Exam date <input type="date" id="ex" value="${esc(st.examDate)}"></label>
    <label>Order <select id="ord">
      <option value="alternate" ${st.order === 'alternate' ? 'selected' : ''}>Alternate Surgery and Ob/Gyn, chapter by chapter</option>
      <option value="Surgery" ${st.order === 'Surgery' ? 'selected' : ''}>All Surgery first, then Ob/Gyn</option>
      <option value="Obstetrics & Gynaecology" ${st.order === 'Obstetrics & Gynaecology' ? 'selected' : ''}>All Ob/Gyn first, then Surgery</option></select></label></div>
    <p class="small muted">Inside each subject the chapters follow the standard textbook order. Each day stays in one chapter; a new chapter is only started on the same day if at least two of its lectures fit.</p></div>
  <div class="card"><h2 style="margin-top:0">Normal study time per weekday (minutes)</h2>
    <div class="row">${DOW.map((d, i) => `<label class="small">${d}<br><input type="number" min="0" step="15" data-wd="${i}" value="${st.weekday[i]}" style="width:78px"></label>`).join('')}</div>
    <p class="small muted">Work day: 120 or less. Day off from studying: 0. You can still change any single day on the Today or Schedule page.</p></div>
  <div class="card"><h2 style="margin-top:0">Workload</h2><div class="row">
    <label class="small">Minutes per lecture<br><input type="number" id="ut" value="${st.unitMin.theory}" style="width:90px"></label>
    <label class="small">per practical item<br><input type="number" id="up" value="${st.unitMin.practical}" style="width:90px"></label>
    <label class="small">per revision<br><input type="number" id="rm" value="${st.reviewMin}" style="width:90px"></label>
    <label class="small">MCQs per day<br><input type="number" id="mq" value="${st.mcqPerDay}" style="width:90px"></label>
    <label class="small">New flashcards per day<br><input type="number" id="nc" value="${st.newCardsPerDay}" style="width:90px"></label></div>
    <p class="small muted">Topics with extra note files get a little more time automatically (+15 min per extra file).</p></div>
  <div class="card"><h2 style="margin-top:0">Subjects in the plan</h2>${TRACKS.map(s => `<label class="row"><input type="checkbox" data-subj="${esc(s)}" ${st.disabledSubjects.includes(s) ? '' : 'checked'}> ${esc(s)} <span class="small muted">(${ITEMS.filter(it => it.track === s).length} lectures)</span></label>`).join('')}</div>
  <div class="card"><h2 style="margin-top:0">Already studied lectures</h2><p class="small muted">If you have already studied some lectures, open them in the Curriculum and press "Mark studied today" so they go straight into the revision schedule.</p></div>
  <div class="card"><h2 style="margin-top:0">🎨 Appearance & reading comfort</h2>
    <div class="grid g2">
      <label>Theme<br><select id="thSel">${THEMES.map(t => `<option value="${t[0]}" ${st.theme === t[0] ? 'selected' : ''}>${t[1]} ${t[2]}</option>`).join('')}</select></label>
      <label>Text size: <b id="zLbl">${Math.round(st.zoom * 100)}%</b><br><input type="range" id="zRange" min="0.8" max="1.8" step="0.05" value="${st.zoom}" style="width:100%"></label>
      <label>Lecture font<br><select id="rfSel"><option value="serif" ${st.readFont === 'serif' ? 'selected' : ''}>Book style (serif), easier for long reading</option><option value="sans" ${st.readFont === 'sans' ? 'selected' : ''}>Clean (sans-serif)</option></select></label>
      <label>Line width: <b id="rwLbl">${st.readWidth}</b><br><input type="range" id="rwRange" min="34" max="60" step="2" value="${st.readWidth}" style="width:100%"></label>
    </div>
    <p class="small muted" style="margin-bottom:0">Shortcuts: <span class="kbd">Ctrl</span> + <span class="kbd">+</span> / <span class="kbd">−</span> to change text size, <span class="kbd">Ctrl</span> + <span class="kbd">0</span> to reset. The A− / A+ buttons at the top do the same.</p></div>
  <div class="card"><h2 style="margin-top:0">Backup</h2><p class="small muted">Progress is stored in this app. Export a backup now and then.</p>
    <div class="row"><button class="btn" id="exp">Export backup</button><label class="btn">Import backup<input type="file" id="imp" accept=".json" class="hide"></label><button class="btn bad" id="rst">Reset all progress</button></div></div>
  <div class="card"><h2 style="margin-top:0">Sync with PC</h2>
    <p class="small muted">This tablet and your PC share the same progress through the PC helper (same Wi‑Fi, PC on). Tick a task on either one and the other follows within a few seconds. If your PC's address ever changes, set it here.</p>
    <label>PC address<br><input type="text" id="syncUrl" dir="ltr" placeholder="http://PC-address:47822/key" value="${esc(localStorage.getItem('iqeq_sync_url') || '')}" style="width:100%"></label>
    <div class="row" style="margin-top:8px"><button class="btn" id="syncSave">Save &amp; reconnect</button><button class="btn" id="syncFind">Find my PC</button><span class="small muted" id="syncMsg">${SYNC_BASE ? 'Syncing with <span dir="ltr">' + esc(SYNC_BASE.replace(/^(https?:\/\/[^\/]+)\/.*/, '$1')) + '</span>' : 'Not syncing'}</span></div></div>
  ${NATIVE ? `<div class="card"><h2 style="margin-top:0">Program &amp; updates</h2>
    <p class="small muted">Study Planner version <b>${esc(NATIVE.version)}</b>. Update patches (.sppatch) are installed automatically from <span dir="ltr" class="kbd">${esc(NATIVE.patchFolder || '—')}</span> when the program starts. You can also double-click a patch file, or choose one here.</p>
    <div class="row"><button class="btn" id="updChk">Check for updates now</button><button class="btn" id="updPick">Install a patch file…</button></div>
    <p class="small muted" id="updMsg" style="margin-bottom:0">${esc(NATIVE.lastUpdate || '')}</p></div>` : ''}`;
  $('#thSel').onchange = e => { st.theme = e.target.value; save(); applyLook(); renderToolbar(); };
  $('#zRange').oninput = e => { setZoom(+e.target.value); $('#zLbl').textContent = Math.round(st.zoom * 100) + '%'; };
  $('#rfSel').onchange = e => { st.readFont = e.target.value; save(); };
  $('#rwRange').oninput = e => { st.readWidth = +e.target.value; $('#rwLbl').textContent = st.readWidth; save(); applyLook(); };
  const re = () => { const d = S.days[today()]; if (d && d.plan) { const kept = d.plan.tasks.filter(x => d.done[x.k]); d.plan = null; todayPlan(); d.plan.tasks = kept.concat(d.plan.tasks.filter(x => !kept.some(k => k.k === x.k))); } save(); };
  $('#ex').onchange = e => { st.examDate = e.target.value; re(); };
  $('#ord').onchange = e => { st.order = e.target.value; re(); toast('Study order changed. Today\'s plan was rebuilt'); };
  m.querySelectorAll('[data-wd]').forEach(i => i.onchange = () => { st.weekday[+i.dataset.wd] = Math.max(0, +i.value || 0); re(); });
  [['ut', v => st.unitMin.theory = v], ['up', v => st.unitMin.practical = st.unitMin.qbank = v], ['rm', v => st.reviewMin = v], ['mq', v => st.mcqPerDay = v], ['nc', v => st.newCardsPerDay = v]]
    .forEach(([id, f]) => $('#' + id).onchange = e => { f(Math.max(1, +e.target.value || 1)); re(); });
  m.querySelectorAll('[data-subj]').forEach(c => c.onchange = () => { const s = c.dataset.subj; st.disabledSubjects = st.disabledSubjects.filter(x => x !== s); if (!c.checked) st.disabledSubjects.push(s); re(); });
  if (NATIVE) { $('#updChk').onclick = () => nativeCmd('check'); $('#updPick').onclick = () => nativeCmd('pick'); }
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' })); a.download = 'study-progress-' + today() + '.json'; a.click(); };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!o.settings) throw 0; S = o; normalise(); save(); toast('Backup restored'); render(); } catch (x) { toast('That file is not a valid backup'); } }); };
  $('#rst').onclick = () => { if (confirm('Delete ALL progress (studied lectures, flashcard history, MCQ history, notes)? Export a backup first if unsure.')) { S = JSON.parse(JSON.stringify(DEFAULTS)); save(); render(); } };
  if ($('#syncSave')) $('#syncSave').onclick = () => { const v = $('#syncUrl').value.trim().replace(/\/+$/, ''); try { if (v) localStorage.setItem('iqeq_sync_url', v); else localStorage.removeItem('iqeq_sync_url'); } catch (e) {} $('#syncMsg').textContent = 'Reconnecting…'; setTimeout(() => location.reload(), 500); };
  if ($('#syncFind')) $('#syncFind').onclick = () => { $('#syncMsg').textContent = 'Searching your Wi‑Fi for the PC…'; if (typeof discoverPC === 'function') discoverPC(); };
}

// ---------- boot: load content packs, then render ----------
window.STUDY_CONTENT = { add(pack) { for (const id of pack.units) CONTENT[id] = pack; } };
window.QBANK = { add: f => { try { addQbank(f); } catch (e) { console.error('qbank', f && f.src, e); } }, answers: a => Object.assign(PQ_ANS, a) };
load();
const files = (window.CONTENT_FILES || []).map(f => 'data/content/' + f).concat((window.QBANK_FILES || []).map(f => 'data/qbank/' + f));
if (BG) files.length = 0;      // background sync needs no lecture content
let pending = files.length;
const done = () => { if (--pending <= 0) start(); };
async function start() {
  if (BG) { await window.studySyncAll(); return; }
  clusterPast();
  // get the other device's work before today's plan is made
  if (SYNC_BASE && (Object.keys(S.days).length)) { try { const m = await exchange(JSON.stringify(S), 2500); if (m && m.days) { S = m; normalise(); localStorage.setItem(KEY, JSON.stringify(S)); } } catch (e) { await cloudSync(5000, true); } }
  window.STUDY_DEBUG = { PQ, PQ_ITEM, PQ_DUP, ITEM, CONTENT };
  const d = S.days[today()];
  // plans built before the curriculum existed (v1) or before content loaded are rebuilt once, keeping finished tasks
  if (d && d.plan && (!d.plan.curriculum || (!d.plan.contentAware && Object.keys(CONTENT).length))) todayPlan(true);
  todayPlan(); S.days[today()].plan.contentAware = !!Object.keys(CONTENT).length; S.days[today()].plan.curriculum = 1; save(true);   // automatic: must not count as a change newer than the other device's
  render();
  initialSync();
  eyeSync();
  setInterval(() => { if (S.days[today()] && S.days[today()].plan) eyeSync(); else { todayPlan(); if (view === 'today') render(); } }, 20000);
  window.addEventListener('focus', eyeSync);
  // the background job may have fetched new work while this page was frozen
  if (CLOUD) document.addEventListener('visibilitychange', () => { if (document.hidden) return; try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && JSON.stringify(x) !== JSON.stringify(S)) applyMerged(mergeProgress(S, x)); } catch (e) {} syncNow(); cloudSync(15000); });
}
if (!pending) start();
else files.forEach(f => { const s = document.createElement('script'); s.src = f; s.onload = done; s.onerror = done; document.head.appendChild(s); });

// ---------- install as its own app (Edge/Chrome) ----------
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); installEvt = e;
  if (document.getElementById('installApp')) return;
  const b = document.createElement('button');
  b.id = 'installApp'; b.textContent = '⬇ Install Study Planner as an app';
  b.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:9999;padding:12px 18px;border:0;border-radius:14px;background:var(--accent);color:var(--on-accent);font:700 15px var(--ui);box-shadow:var(--shadow-lg);cursor:pointer';
  b.onclick = () => { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; b.remove(); }); };
  document.body.appendChild(b);
});
window.addEventListener('appinstalled', () => { const b = document.getElementById('installApp'); if (b) b.remove(); toast('Installed. Open "Study Planner" from the Start menu or the desktop.'); });
})();
