/* mecha30 service worker: the site opens from the copy saved on this device, with
   or without a network, and then asks the server one small question: anything new?

   - New content (an edit in the dashboard) is saved, and the open page shows it.
   - A new version of the site (a deploy) is saved whole, and shows the next time
     the app is opened or comes back to the front.

   index.html is the list of files to save, so there is nothing to keep in step
   here. The page's half of this is saved.js. */
const SAVED = 'cufe-site-1';
const PAGE = '/';
const CONTENT = '/api/content.js';
const QUESTIONS = '/api/questions.js';
const VERSION = '/saved-version';          // not a real address: the deploy the saved copy came from
const LATER = [QUESTIONS, '/crystal-tool']; // useful with no network, but not worth making anyone wait
const ASK_AGAIN = 10000;

/* ---------- saving ---------- */

// The files a page names itself: scripts, styles, the icon and the manifest.
// defaults.js is named without quotes, because only a page with no content needs it.
const filesIn = (html) => [...new Set([...html.matchAll(/\s(?:src|href)="(?!https?:|\/\/|data:)([^"#]+\.(?:js|css|svg|json)(?:\?[^"]*)?)"/g)]
  .map((m) => new URL(m[1], location.origin + PAGE).href).filter((u) => !u.startsWith(location.origin + '/api/')))];

async function fresh(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok || res.redirected) throw new Error(`${url}: ${res.status}`);
  return res;
}

// All or nothing: the page goes in last, once every file it names has arrived, all from
// the same deploy. In the minute a deploy takes, a server can still answer with the old
// files: nothing is saved then, and the next visit tries again.
async function saveSite(version) {
  const cache = await caches.open(SAVED);
  const ofThisDeploy = async (url) => {
    const res = await fresh(url);
    if (res.headers.get('X-Site-Version') !== version) throw new Error(`${url}: from another deploy`);
    return res;
  };
  const page = await ofThisDeploy(PAGE);
  const files = filesIn(await page.clone().text());
  if (!files.length) throw new Error('not our page');   // a Wi-Fi sign-in page, for one
  const got = await Promise.all(files.map(ofThisDeploy));
  await Promise.all(files.map((url, i) => cache.put(url, got[i])));
  await cache.put(PAGE, page);
  await cache.put(VERSION, new Response(version));
  for (const { url } of await cache.keys()) {
    if (/\.(js|css|svg|json)$/.test(new URL(url).pathname) && !new URL(url).pathname.startsWith('/api/') && !files.includes(url)) await cache.delete(url);
  }
}

// The questions change with the content, so an older set goes; saveLater() brings the new one.
async function saveContent(cache, res) {
  const old = await cache.match(CONTENT);
  if (!old || old.headers.get('X-Content-Rev') !== res.headers.get('X-Content-Rev')) await cache.delete(QUESTIONS);
  await cache.put(CONTENT, res);
}

async function savedVersion(cache) {
  const v = await cache.match(VERSION);
  return v ? v.text() : '';
}

/* ---------- anything new? ---------- */

let offline = false;
const tell = async (news) => (await self.clients.matchAll({ type: 'window' })).forEach((c) => c.postMessage(news));

async function ask() {
  const cache = await caches.open(SAVED);
  const saved = await cache.match(CONTENT);
  let res;
  try {
    res = await fetch(CONTENT, { cache: 'no-store', headers: saved ? { 'If-None-Match': saved.headers.get('ETag') || '' } : {} });
  } catch (e) {
    offline = true;
    await tell({ offline });
    throw e;
  }
  offline = false;
  await tell({ offline });
  if (res.status === 200) {
    await saveContent(cache, res.clone());
    await tell({ content: res.headers.get('X-Content-Rev') });
  } else if (res.status !== 304) return;
  const version = res.headers.get('X-Site-Version');
  if (version && version !== await savedVersion(cache)) {
    await saveSite(version);
    await tell({ site: true });
  }
}

// One question at a time. Opening the site always asks; its page, a moment later, shares the answer.
let asking = null;
let asked = 0;
function askOnce(opening) {
  if (!asking && (opening || Date.now() - asked > ASK_AGAIN)) {
    asking = ask().then(() => { asked = Date.now(); }, () => { asked = 0; }).then(() => { asking = null; });
  }
  return asking || Promise.resolve();
}

async function saveLater() {
  if (navigator.connection && navigator.connection.saveData) return;
  const cache = await caches.open(SAVED);
  await Promise.all(LATER.map(async (url) => {
    if (!(await cache.match(url))) await fresh(url).then((res) => cache.put(url, res)).catch(() => {});
  }));
}

/* ---------- life cycle ---------- */

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const content = await fresh(CONTENT);
    await saveSite(content.headers.get('X-Site-Version') || '');
    await saveContent(await caches.open(SAVED), content);
    await self.skipWaiting();
  })());
});

// The worker before this one can still write to its copy while it is being replaced.
const dropOldCopies = async () => Promise.all((await caches.keys()).filter((n) => n !== SAVED).map((n) => caches.delete(n)));

self.addEventListener('activate', (e) => {
  e.waitUntil(dropOldCopies().then(() => self.clients.claim()));
});

// The page says which content it is showing, once it is ready to listen, and hears
// how things stand: with no network, that first question can fail before it is.
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'anything-new') return;
  e.waitUntil((async () => {
    await askOnce();
    const saved = await (await caches.open(SAVED)).match(CONTENT);
    if (e.source) e.source.postMessage({ offline, content: saved && saved.headers.get('X-Content-Rev') });
    await dropOldCopies();
    await saveLater();
  })());
});

/* ---------- answering the page ---------- */

const keep = async (request, res) => {
  if (res.status === 200 && !res.redirected) await (await caches.open(SAVED)).put(request, res);
};

async function savedFirst(e, request, options) {
  const hit = await (await caches.open(SAVED)).match(request, options);
  if (hit) return hit;
  const res = await fetch(request);
  e.waitUntil(keep(request, res.clone()));
  return res;
}

// The other pages (midterms, the tour…) come from the network, or as last seen without one.
async function networkFirst(e, request) {
  try {
    const res = await fetch(request);
    e.waitUntil(keep(request, res.clone()));
    return res;
  } catch (err) {
    const cache = await caches.open(SAVED);
    const { pathname } = new URL(request.url);
    const hit = await cache.match(request, { ignoreSearch: true }) || await cache.match(pathname.replace(/\.html$/, ''))
      || (request.mode === 'navigate' && await cache.match(PAGE));
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  // The study group's page is behind a password: never keep a copy of it.
  if (url.pathname.startsWith('/api/vault')) return;

  if (request.mode === 'navigate' && (url.pathname === PAGE || url.pathname === '/index.html')) {
    e.respondWith(savedFirst(e, PAGE));
    e.waitUntil(askOnce(true));   // from here and not from the page, so a broken page can still be replaced
  } else if (url.pathname === CONTENT || url.pathname === QUESTIONS) {
    e.respondWith(savedFirst(e, url.pathname));
  } else if (url.pathname.startsWith('/fonts/') || /\.(js|css|svg|json)$/.test(url.pathname)) {
    e.respondWith(savedFirst(e, request));
  } else {
    e.respondWith(networkFirst(e, request));
  }
});
