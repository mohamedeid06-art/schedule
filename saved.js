/* ==========================================================================
   The saved copy, page side. sw.js opens the site from this device, then asks
   the server what is new and tells this file:
   - new content: put on the screen quietly, once no pop-up or test is open
   - a new version of the site: shown when the student comes back to the app
   - no network: one line under the title says this is the saved copy
   Also the Google Sheets the class still edits: their last answer is kept, so
   the first screen already has it.
   ========================================================================== */

const NEWS_EVERY = 5 * 60000;    // coming back to the app asks again after this long
const AWAY = 60000;              // a shorter look at another app never reloads the page

let askedAt = 0;
let hiddenAt = 0;
let siteUpdated = false;
let noNetwork = false;

const isBusy = () => layerCount() > 0 || /^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName);

// Draw the same screen again without moving anything under the reader's eyes.
function renderQuietly() {
  const y = window.scrollY;
  render(true);
  window.scrollTo({ top: y, behavior: 'instant' });
}

/* ---------- Google Sheets ---------- */

const SHEETS_STORE = 'cufe_sheets';
const SHEET_URLS = { quizzes: QUIZZES_CSV_URL, alerts: ALERTS_CSV_URL, buildings: BUILDINGS_CSV_URL };
let sheets = {};
try { sheets = JSON.parse(localStorage.getItem(SHEETS_STORE)) || {}; } catch (e) {}

function applySheets() {
  ASSESSMENTS = parseCSV(sheets.quizzes || '');
  const own = new Set(DEFAULT_NOTIFICATIONS.map((n) => n.id));
  NOTIFICATIONS = [...DEFAULT_NOTIFICATIONS, ...parseCSV(sheets.alerts || '').filter((n) => !own.has(n.id))];
  parseCSV(sheets.buildings || '').forEach((row) => {
    const num = parseInt(row.bldg || row.building);
    const url = row.url || row.maps_link || row.link;
    if (num && url) BUILDING_MAP_URLS[num] = url;
  });
}

async function syncFromGoogleSheets() {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 8000);
  const got = await Promise.all(Object.entries(SHEET_URLS).map(async ([name, url]) => {
    try {
      const res = await fetch(url, { signal: stop.signal });
      return res.ok ? [name, await res.text()] : null;
    } catch (e) { return null; }
  }));
  clearTimeout(timer);
  const changed = got.filter((g) => g && g[1] !== sheets[g[0]]);
  if (!changed.length) return;
  sheets = { ...sheets, ...Object.fromEntries(changed) };
  try { localStorage.setItem(SHEETS_STORE, JSON.stringify(sheets)); } catch (e) {}
  showContent();
}

/* ---------- content ---------- */

// Everything the app copied out of the content, and the screen itself.
function showContent() {
  if (isBusy()) { setTimeout(showContent, 3000); return; }
  WEEKLY_GUIDE_DATA = [...DEFAULT_WEEKLY_GUIDES];
  applySheets();
  renderSiteBanners();
  initNotifications();
  renderQuietly();
}

let taking = '';
function takeContent(rev) {
  if (rev === window.MECHA30_CONTENT_REV || rev === taking) return;
  taking = rev;
  const script = document.createElement('script');   // the same file the page started with, now with the new content
  script.src = '/api/content.js?rev=' + encodeURIComponent(rev);
  script.onload = () => { taking = ''; script.remove(); showContent(); };
  script.onerror = () => { taking = ''; script.remove(); };
  document.head.appendChild(script);
}

/* ---------- sw.js ---------- */

function showNetwork() {
  const note = document.getElementById('offNote');
  if (note) note.hidden = navigator.onLine !== false && !noNetwork;
}

function askForNews() {
  const sw = 'serviceWorker' in navigator && navigator.serviceWorker.controller;
  if (!sw) return;
  askedAt = Date.now();
  sw.postMessage({ type: 'anything-new', rev: window.MECHA30_CONTENT_REV || '' });
}

function watchForNews() {
  showNetwork();
  window.addEventListener('offline', showNetwork);
  window.addEventListener('online', () => { noNetwork = false; showNetwork(); askForNews(); syncFromGoogleSheets(); });
  setInterval(() => { if (noNetwork && document.visibilityState === 'visible') askForNews(); }, 30000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') { hiddenAt = Date.now(); return; }
    newDayReload();
    if (siteUpdated && Date.now() - hiddenAt > AWAY && !isBusy()) { location.reload(); return; }
    if (Date.now() - askedAt > NEWS_EVERY) { askForNews(); syncFromGoogleSheets(); }
  });

  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('message', ({ data }) => {
    if (!data) return;
    if (data.offline !== undefined) { noNetwork = data.offline; showNetwork(); }
    if (data.content) takeContent(data.content);
    if (data.site) siteUpdated = true;
  });
  navigator.serviceWorker.addEventListener('controllerchange', askForNews);
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(askForNews).catch(() => {});
  });
}
