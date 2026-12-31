// mecha30 Worker: serves the student site (mecha30.com) from static assets,
// the course teams' dashboard (admin.mecha30.com), and the API behind it.

const COURSE_CODES = ['GEN G119', 'MTH G102', 'EMC G101', 'MDP G111', 'MDP G121', 'EPE G113'];
// Where the student site keeps each collection (globals declared in data.js),
// and how the dashboard's items are put back into it.
//   array:  items in position order    object: keyed by item id
//   urlmap: keyed by item id, value is data.url
//   keep:   if there are no items, leave data.js as it is (structural data)
const SITE_GLOBALS = {
  guides: ['DEFAULT_WEEKLY_GUIDES', 'array'],
  quizzes: ['MASTER_QUIZZES', 'array'],
  assignments: ['COURSE_STATIC_ASSIGNMENTS', 'array'],
  finals: ['FINAL_EXAMS', 'array', 'keep'],
  announcements: ['DEFAULT_NOTIFICATIONS', 'array'],
  links: ['COURSE_CUSTOM_LINKS', 'object'],
  capsules: ['COURSE_CAPSULES', 'object'],
  drive: ['DRIVE_DATA', 'object'],
  sessions: ['SESSIONS', 'array', 'keep'],
  dynslots: ['MONDAY_DYNAMICS_SLOTS', 'object', 'keep'],
  dynroadmap: ['dynamicsRoadmap', 'array', 'keep'],
  theexams: ['DYNAMICS_THE_EXAMS', 'array', 'keep'],
  matroadmap: ['MATERIALS_ROADMAP_STEPS', 'array', 'keep'],
  cad: ['SOLIDWORKS_HUB_DATA', 'array', 'keep'],
  questions: [null, 'questions', 'keep'],
  banners: ['SITE_BANNERS', 'array'],
  courses: ['COURSES', 'object', 'keep'],
  rooms: ['ROOM_INFO', 'object', 'keep'],
  buildings: ['BUILDING_MAP_URLS', 'urlmap', 'keep'],
  settings: [null, 'settings', 'keep'],
  // Study guides live only in the dashboard: teams copy them to WhatsApp, the site never loads them.
  studyguides: [null, 'private']
};
const COLLECTIONS = Object.keys(SITE_GLOBALS);
// Collections that belong to one course no matter what's inside them.
const FIXED_COURSE = { dynslots: 'EMC G101', dynroadmap: 'EMC G101', theexams: 'EMC G101', matroadmap: 'MDP G121', cad: 'MDP G111', questions: 'GEN G119' };
// Site-wide collections: no course, so only the admin edits them.
const GENERAL = ['announcements', 'banners', 'courses', 'rooms', 'buildings', 'settings'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const GROUPS = ['ALL', 'ME1-01', 'ME1-02', 'ME1-03', 'ME1-04', 'SEC'];

const SESSION_COOKIE = 'm30s';
const SESSION_DAYS = 30;
const RESET_HOURS = 48;
const PBKDF2_ITERATIONS = 100000;
const MAX_ITEM_BYTES = 64 * 1024;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const adminHost = isAdminHost(url.hostname, env);
    try {
      if (SITE_SCRIPTS[url.pathname]) return await siteScript(request, env, ctx, url);
      if (url.pathname === '/api/vault' || url.pathname.startsWith('/api/vault/')) return await vault(request, env, url);
      if (url.pathname.startsWith('/api/')) {
        if (!adminHost) return json({ error: 'not_found' }, 404);
        return await api(request, env, url);
      }
      if (adminHost) return await adminAsset(request, env, url);
      if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
        return Response.redirect('https://' + (env.ADMIN_HOST || 'admin.mecha30.com') + '/', 301);
      }
      const asset = await env.ASSETS.fetch(request);
      const file = new Response(asset.body, asset);
      file.headers.set('X-Site-Version', siteVersion(env));
      if (url.pathname.startsWith('/fonts/') && file.status === 200) {   // a font file never changes: a new one gets a new name
        file.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      }
      return file;
    } catch (err) {
      if (err instanceof HttpError) return json({ error: err.code, message: err.message }, err.status);
      console.error(err && err.stack || err);
      return json({ error: 'server_error', message: 'حصلت مشكلة في السيرفر. جرّب تاني بعد شوية.' }, 500);
    }
  }
};

function isAdminHost(hostname, env) {
  return hostname === (env.ADMIN_HOST || 'admin.mecha30.com') || hostname.startsWith('admin.');
}

// A deploy reaches Cloudflare's servers one after the other, so for a minute some answer
// with the old files. Every answer says which deploy it is from, and sw.js never mixes two.
const siteVersion = (env) => (env.VERSION && env.VERSION.id) || 'local';

// ---------------------------------------------------------------- responses

class HttpError extends Error {
  constructor(status, code, message) { super(message || code); this.status = status; this.code = code; }
}
const fail = (status, code, message) => { throw new HttpError(status, code, message); };

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  });
}

const ADMIN_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
  'Cache-Control': 'no-cache'
};

async function adminAsset(request, env, url) {
  let path = url.pathname;
  // The SPA lives in /admin/. Asking for /admin/ (not /admin/index.html)
  // avoids the assets layer's index.html -> folder redirect.
  if (path === '/' || path === '/index.html' || !/\.[a-z0-9]+$/i.test(path)) path = '/';
  const target = new URL('/admin' + path, url.origin);
  const res = await env.ASSETS.fetch(new Request(target, request));
  if (res.status === 404) return new Response('Not found', { status: 404 });
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(ADMIN_HEADERS)) out.headers.set(k, v);
  return out;
}

// ---------------------------------------------------------------- student site content

async function contentRev(env) {
  const row = await env.DB.prepare("SELECT value FROM meta WHERE key = 'content_rev'").first();
  return row ? row.value : '0';
}

// What the pages load from the dashboard's content. The question bank is most of
// the bytes and only a test needs it, so it has a file of its own.
const SITE_SCRIPTS = {
  '/api/content.js': COLLECTIONS.filter((c) => c !== 'questions' && SITE_GLOBALS[c][1] !== 'private'),
  '/api/questions.js': ['questions']
};

// sw.js asks for this on every visit and reads the headers: X-Content-Rev moves with
// every edit in the dashboard, X-Site-Version with every deploy. 304 = nothing new.
async function siteScript(request, env, ctx, url) {
  const rev = await contentRev(env);
  const version = siteVersion(env);
  const etag = `"${rev}-${version.slice(0, 13)}"`;
  const headers = {
    'Content-Type': 'application/javascript; charset=utf-8',
    'Cache-Control': 'public, max-age=0, must-revalidate',
    ETag: etag,
    'X-Content-Rev': rev,
    'X-Site-Version': version,
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*'
  };
  // Cloudflare compresses the answer, which turns the tag into W/"…" on its way back.
  const known = (request.headers.get('If-None-Match') || '').split(',').map((t) => t.trim().replace(/^W\//, ''));
  if (known.includes(etag)) return new Response(null, { status: 304, headers });
  if (rev === '0') return new Response('/* no dashboard content yet: the page uses defaults.js */\n', { headers });

  // The same rev is the same file for everyone, so it is built from the database once.
  const key = new Request(`${url.origin}${url.pathname}?built=${encodeURIComponent(rev + '-' + version)}`);
  const built = await caches.default.match(key);
  if (built) return new Response(built.body, { headers });
  const body = await buildSiteScript(env, SITE_SCRIPTS[url.pathname], rev);
  ctx.waitUntil(caches.default.put(key, new Response(body, { headers: { 'Content-Type': headers['Content-Type'], 'Cache-Control': 'public, max-age=604800' } })));
  return new Response(body, { headers });
}

async function buildSiteScript(env, collections, rev) {
  const { results } = await env.DB.prepare(
    `SELECT collection, id, data FROM items WHERE deleted = 0 AND collection IN (${collections.map(() => '?').join()}) ORDER BY collection, position, id`
  ).bind(...collections).all();
  const out = {};
  const counts = {};
  for (const c of collections) {
    out[c] = ['object', 'urlmap', 'settings'].includes(SITE_GLOBALS[c][1]) ? {} : [];
  }
  for (const r of results) {
    const data = JSON.parse(r.data);
    counts[r.collection] = (counts[r.collection] || 0) + 1;
    const kind = SITE_GLOBALS[r.collection][1];
    if (Array.isArray(out[r.collection])) out[r.collection].push(data);
    else out[r.collection][r.id] = kind === 'urlmap' ? data.url : data;
  }
  const apply = (c) => {
    const [name, kind, keep] = SITE_GLOBALS[c];
    if (keep && !counts[c]) return '';
    let code;
    if (kind === 'array') code = `if (typeof ${name} !== "undefined") arr(${name}, d.${c});`;
    else if (kind === 'object' || kind === 'urlmap') code = `if (typeof ${name} !== "undefined") obj(${name}, d.${c});`;
    else if (kind === 'questions') {
      code = 'var ch = {1: [], 2: [], 3: [], 4: [], 5: [], 6: []}; d.questions.forEach(function (q) { (ch[q.chapter] = ch[q.chapter] || []).push(q); });' +
        ' [1, 2, 3, 4, 5, 6].forEach(function (n) { window["marketingQuiz" + n + "Questions"] = ch[n]; });' +
        ' window.marketingMidtermQuestions = [].concat(ch[1], ch[2], ch[3], ch[4]);';
    } else if (kind === 'settings') {
      code = 'var s = d.settings.site || {};' +
        ' if (s.academicStart && typeof ACADEMIC_YEAR_START !== "undefined") { var p = String(s.academicStart).split("-"); ACADEMIC_YEAR_START.setTime(new Date(+p[0], p[1] - 1, +p[2]).getTime()); }' +
        ' if (s.mainDrive && typeof MAIN_SEMESTER_DRIVE !== "undefined") MAIN_SEMESTER_DRIVE = s.mainDrive;' +
        ' if (s.teachingEnd && typeof TEACHING_END !== "undefined") TEACHING_END = s.teachingEnd;';
    }
    return `  try { ${code} } catch (e) { console.warn("mecha30: ${c} not applied", e); }\n`;
  };
  return '/* mecha30 content from the course teams\' dashboard, rev ' + rev + ' */\n' +
    '(function () {\n' +
    '  var d = ' + JSON.stringify(out).replace(/</g, '\\u003c') + ';\n' +
    '  function arr(a, v) { if (!Array.isArray(a)) return; a.length = 0; Array.prototype.push.apply(a, v); }\n' +
    '  function obj(o, v) { if (!o || typeof o !== "object") return; Object.keys(o).forEach(function (k) { delete o[k]; }); Object.assign(o, v); }\n' +
    collections.map(apply).join('') +
    (collections.includes('questions') ? '' : '  window.MECHA30_CONTENT_REV = ' + JSON.stringify(rev) + ';\n') +
    '})();\n';
}

// ---------------------------------------------------------------- the study group's page
// vault.js opens it from the test bank. Its questions, its PDF and the password
// hash are rows of the vault table (see migrations/0007), never files here.

const VAULT_DAYS = 60;

// Long values are split into name:000, name:001, … to stay under D1's statement size.
async function vaultParts(env, name) {
  const { results } = await env.DB.prepare('SELECT value FROM vault WHERE key >= ? AND key < ? ORDER BY key')
    .bind(name + ':', name + ';').all();
  return results.map((r) => r.value).join('');
}

// A pass is "<expiry>.<signature>", signed with the password hash, so a new password locks everyone out.
async function vaultSignature(secret, expires) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode('vault:' + expires)));
}
async function vaultPassOk(secret, token) {
  const [expires, signature] = String(token || '').split('.');
  if (!(Number(expires) > Date.now()) || !signature) return false;
  return safeEqual(signature, await vaultSignature(secret, expires));
}

async function vault(request, env, url) {
  const row = await env.DB.prepare("SELECT value FROM vault WHERE key = 'auth'").first();
  if (!row) fail(404, 'not_found', 'الصفحة لسه مش جاهزة.');
  const { salt, hash } = JSON.parse(row.value);

  if (request.method === 'GET' && url.pathname === '/api/vault/ch6.pdf') {
    if (!(await vaultPassOk(hash, url.searchParams.get('t')))) fail(401, 'locked', 'سجّل الدخول تاني وبعدين نزّل الملف.');
    const b64 = await vaultParts(env, 'pdf');
    if (!b64) fail(404, 'not_found', 'الملف لسه مترفعش.');
    const text = atob(b64);
    const bytes = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
    return new Response(bytes, { headers: {
      'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="marketing-ch6-summary.pdf"',
      'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex'
    } });
  }

  if (request.method !== 'POST' || url.pathname !== '/api/vault') fail(404, 'not_found');
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) fail(403, 'bad_origin');
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) fail(415, 'json_only');
  const body = await readJson(request);

  let token = String(body.token || '');
  if (typeof body.password === 'string') {
    const who = 'v:' + (request.headers.get('CF-Connecting-IP') || 'local');
    if (await tooManyAttempts(env, who)) fail(429, 'slow_down', 'محاولات كتير غلط. استنى ربع ساعة وجرّب تاني.');
    if (!safeEqual(await sha256(salt + ':' + body.password.trim().toLowerCase()), hash)) {
      await noteFailure(env, who);
      fail(401, 'bad_password', 'كلمة السر غلط.');
    }
    const expires = Date.now() + VAULT_DAYS * 864e5;
    token = expires + '.' + (await vaultSignature(hash, expires));
  } else if (!(await vaultPassOk(hash, token))) {
    fail(401, 'locked', 'اكتب كلمة السر تاني.');
  }
  return json({ token, content: JSON.parse((await vaultParts(env, 'content')) || 'null') });
}

// ---------------------------------------------------------------- crypto helpers

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const randomToken = () => {
  const b = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function hashPassword(password, saltHex) {
  const salt = saltHex ? Uint8Array.from(saltHex.match(/../g).map((h) => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITERATIONS }, key, 256);
  return { hash: hex(bits), salt: hex(salt) };
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

// ---------------------------------------------------------------- API

async function api(request, env, url) {
  const method = request.method;
  const parts = url.pathname.replace(/^\/api\//, '').split('/').filter(Boolean).map(decodeURIComponent);

  if (method !== 'GET' && method !== 'HEAD') {
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) fail(403, 'bad_origin');
    if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) fail(415, 'json_only');
  }
  const body = method === 'POST' || method === 'PUT' ? await readJson(request) : null;
  const device = /Mobi|Android|iPhone|iPad/i.test(request.headers.get('User-Agent') || '') ? 'phone' : 'laptop';
  const c = { env, request, url, body, device };

  // routes that don't need a session
  if (method === 'POST' && parts[0] === 'signup') return signup(c);
  if (method === 'POST' && parts[0] === 'login') return login(c);
  if (method === 'POST' && parts[0] === 'reset' && parts[1] === 'complete') return completeReset(c);
  if (method === 'GET' && parts[0] === 'reset' && parts[1] === 'check') return checkReset(c);
  if (method === 'GET' && parts[0] === 'setup') return json({ needsAdmin: !(await adminExists(env)) });

  c.me = await currentMember(c);
  if (method === 'POST' && parts[0] === 'logout') return logout(c);
  if (!c.me) fail(401, 'signed_out', 'سجّل دخول الأول.');
  if (method === 'GET' && parts[0] === 'me') return json(await meView(c));
  if (method === 'POST' && parts[0] === 'memberships' && parts[1] === 'request') return requestMembership(c);
  if (method === 'POST' && parts[0] === 'password') return changePassword(c);

  if (!c.me.isAdmin && !c.me.activeCourses.length) fail(403, 'pending', 'حسابك لسه مستني موافقة ليدر التيم.');

  if (method === 'GET' && parts[0] === 'content') return listContent(c);
  if (method === 'POST' && parts[0] === 'check-link') return checkLink(c);
  if (parts[0] === 'items' && parts.length === 3) {
    if (method === 'PUT') return saveItem(c, parts[1], parts[2]);
    if (method === 'DELETE') return deleteItem(c, parts[1], parts[2]);
  }
  if (method === 'GET' && parts[0] === 'history' && parts.length === 1) return listHistory(c);
  if (method === 'POST' && parts[0] === 'history' && parts[2] === 'restore') return restoreFromHistory(c, Number(parts[1]));
  if (method === 'GET' && parts[0] === 'members') return listMembers(c);
  if (method === 'POST' && parts[0] === 'members' && parts[2] === 'teams') return decideMembership(c, Number(parts[1]), parts[3]);
  if (method === 'POST' && parts[0] === 'members' && parts[2] === 'reset') return createReset(c, Number(parts[1]));
  if (method === 'POST' && parts[0] === 'members' && parts[2] === 'disable') return setDisabled(c, Number(parts[1]));
  fail(404, 'not_found');
}

// ---------------------------------------------------------------- does a link open for students?

const PAGE_TITLE = /<meta[^>]+property="og:title"[^>]+content="([^"]{1,300})"|<title[^>]*>([^<]{1,300})<\/title>/i;
const unescapeHtml = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// What an answer says about a link. `state`: ok, private (asks for an account), missing,
// or unknown when the other side didn't give a clear answer: never shown as a problem.
function linkState(status, finalUrl, body) {
  const host = (() => { try { return new URL(finalUrl).hostname; } catch { return ''; } })();
  if (host === 'accounts.google.com') return { state: 'private' };
  if (status === 404 || status === 410) return { state: 'missing' };
  if (/(^|\.)google\.com$/.test(host) && (status === 401 || status === 403)) return { state: 'private' };
  if (status < 200 || status >= 300) return { state: 'unknown' };
  const m = PAGE_TITLE.exec(body || '');
  const title = m ? unescapeHtml(m[1] || m[2]).replace(/\s+-\s+Google (?:Drive|Docs|Sheets|Slides|Forms)\s*$/i, '').trim() : '';
  if (/^(?:Sign in|Google Drive: Sign-in)/i.test(title)) return { state: 'private' };
  return { state: 'ok', title: title.slice(0, 160) };
}

async function readStart(res, max) {
  if (!res.body) return '';
  const reader = res.body.getReader();
  const text = new TextDecoder();
  let out = '';
  while (out.length < max) {
    const { done, value } = await reader.read();
    if (done) break;
    out += text.decode(value, { stream: true });
  }
  reader.cancel().catch(() => {});
  return out;
}

async function checkLink(c) {
  let u;
  try { u = new URL(String((c.body || {}).url || '').trim()); } catch { return json({ state: 'bad' }); }
  // Only public web pages: no other schemes, ports, bare IPs or this site itself
  if (u.protocol !== 'https:' || u.port || u.username || !/\.[a-z]{2,}$/i.test(u.hostname) || /(^|\.)mecha30\.com$/.test(u.hostname)) return json({ state: 'unknown' });
  const video = /(^|\.)(?:youtube\.com|youtu\.be)$/.test(u.hostname);
  const target = video ? 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(u.href) : u.href;
  try {
    const res = await fetch(target, { redirect: 'follow', signal: AbortSignal.timeout(7000), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; link check)', 'Accept-Language': 'en' } });
    const body = await readStart(res, 60000);
    if (video) {
      if (res.ok) { let t = ''; try { t = JSON.parse(body).title || ''; } catch { /* a title is a bonus */ } return json({ state: 'ok', title: String(t).slice(0, 160) }); }
      return json({ state: res.status === 401 || res.status === 403 ? 'private' : res.status === 400 || res.status === 404 ? 'missing' : 'unknown' });
    }
    return json(linkState(res.status, res.url || u.href, body));
  } catch { return json({ state: 'unknown' }); }
}

async function readJson(request) {
  const text = await request.text();
  if (text.length > 256 * 1024) fail(413, 'too_large', 'المحتوى كبير جداً.');
  if (!text) return {};
  try { return JSON.parse(text); } catch { fail(400, 'bad_json'); }
}

// ---------------------------------------------------------------- sessions & accounts

function getCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(/;\s*/)) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i) === name) return part.slice(i + 1);
  }
  return null;
}

function sessionCookie(token, maxAge) {
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

async function currentMember(c) {
  const token = getCookie(c.request, SESSION_COOKIE);
  if (!token) return null;
  const th = await sha256(token);
  const row = await c.env.DB.prepare(
    'SELECT m.id, m.name, m.email, m.is_admin, m.disabled, s.expires_at FROM sessions s JOIN members m ON m.id = s.member_id WHERE s.token_hash = ?'
  ).bind(th).first();
  if (!row || row.disabled || row.expires_at < Date.now()) return null;
  const { results } = await c.env.DB.prepare('SELECT course, role, status FROM memberships WHERE member_id = ?').bind(row.id).all();
  const teams = results;
  return {
    id: row.id, name: row.name, email: row.email, isAdmin: !!row.is_admin, teams, tokenHash: th,
    activeCourses: teams.filter((t) => t.status === 'active').map((t) => t.course),
    leadCourses: teams.filter((t) => t.status === 'active' && t.role === 'leader').map((t) => t.course)
  };
}

const canEdit = (me, course) => me.isAdmin || (course !== null && me.activeCourses.includes(course));
const canManage = (me, course) => me.isAdmin || me.leadCourses.includes(course);
const visibleCourses = (me) => (me.isAdmin ? COURSE_CODES : me.activeCourses);

async function meView(c) {
  const me = c.me;
  const manage = me.isAdmin ? COURSE_CODES : me.leadCourses;
  let pending = 0;
  if (manage.length) {
    const row = await c.env.DB.prepare(
      `SELECT COUNT(*) AS n FROM memberships p JOIN members m ON m.id = p.member_id WHERE p.status = 'pending' AND m.disabled = 0 AND p.course IN (${manage.map(() => '?').join(',')})`
    ).bind(...manage).first();
    pending = row ? row.n : 0;
  }
  return {
    member: { id: me.id, name: me.name, email: me.email, isAdmin: me.isAdmin },
    teams: me.teams, pendingRequests: pending, courses: COURSE_CODES
  };
}

async function adminExists(env) {
  const row = await env.DB.prepare('SELECT 1 AS x FROM members WHERE is_admin = 1 AND disabled = 0 LIMIT 1').first();
  return !!row;
}

function checkPassword(p) {
  if (typeof p !== 'string' || p.length < 8) fail(400, 'weak_password', 'الباسورد لازم يكون 8 حروف على الأقل.');
  if (p.length > 200) fail(400, 'weak_password', 'الباسورد طويل جداً.');
}

async function startSession(c, memberId) {
  const token = randomToken();
  const now = Date.now();
  await c.env.DB.prepare('INSERT INTO sessions (token_hash, member_id, created_at, expires_at, device) VALUES (?, ?, ?, ?, ?)')
    .bind(await sha256(token), memberId, now, now + SESSION_DAYS * 864e5, c.device).run();
  await c.env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run();
  return sessionCookie(token, SESSION_DAYS * 86400);
}

async function signup(c) {
  const b = c.body || {};
  const name = String(b.name || '').trim().replace(/\s+/g, ' ');
  const email = String(b.email || '').trim().toLowerCase();
  const courses = Array.isArray(b.courses) ? [...new Set(b.courses)].filter((x) => COURSE_CODES.includes(x)) : [];
  if (name.length < 2 || name.length > 60) fail(400, 'bad_name', 'اكتب اسمك بالكامل.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) fail(400, 'bad_email', 'الإيميل مش مظبوط.');
  checkPassword(b.password);

  let isAdmin = 0;
  if (b.setupCode) {
    if (!c.env.SETUP_CODE || !safeEqual(String(b.setupCode), c.env.SETUP_CODE) || (await adminExists(c.env))) {
      fail(403, 'bad_setup_code', 'كود الإعداد مش صح أو اتستخدم قبل كده.');
    }
    isAdmin = 1;
  } else if (!courses.length) fail(400, 'no_team', 'اختار تيم واحد على الأقل.');

  const exists = await c.env.DB.prepare('SELECT 1 AS x FROM members WHERE email = ?').bind(email).first();
  if (exists) fail(409, 'email_taken', 'فيه حساب بالإيميل ده. سجّل دخول، ولو ناسي الباسورد كلّم الأدمن.');

  const { hash, salt } = await hashPassword(b.password);
  const now = Date.now();
  const res = await c.env.DB.prepare('INSERT INTO members (name, email, pass_hash, pass_salt, is_admin, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(name, email, hash, salt, isAdmin, now).run();
  const id = res.meta.last_row_id;
  const stmts = courses.map((course) =>
    c.env.DB.prepare("INSERT INTO memberships (member_id, course, role, status, requested_at) VALUES (?, ?, 'editor', 'pending', ?)").bind(id, course, now));
  stmts.push(historyStmt(c, { collection: 'members', item_id: String(id), course: null, action: isAdmin ? 'admin' : 'signup',
    title: name, before: null, after: { courses }, member: { id, name } }));
  await c.env.DB.batch(stmts);
  return json({ ok: true, admin: !!isAdmin }, 201, { 'Set-Cookie': await startSession(c, id) });
}

async function tooManyAttempts(env, key) {
  const row = await env.DB.prepare('SELECT count, window_start FROM attempts WHERE key = ?').bind(key).first();
  return row && row.window_start > Date.now() - 15 * 60e3 && row.count >= 8;
}
async function noteFailure(env, key) {
  const now = Date.now();
  await env.DB.prepare(
    'INSERT INTO attempts (key, count, window_start) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = CASE WHEN window_start < ? THEN 1 ELSE count + 1 END, window_start = CASE WHEN window_start < ? THEN ? ELSE window_start END'
  ).bind(key, now, now - 15 * 60e3, now - 15 * 60e3, now).run();
}

async function login(c) {
  const email = String((c.body || {}).email || '').trim().toLowerCase();
  const password = String((c.body || {}).password || '');
  const ip = c.request.headers.get('CF-Connecting-IP') || 'local';
  const keys = ['e:' + email, 'i:' + ip];
  for (const k of keys) if (await tooManyAttempts(c.env, k)) fail(429, 'slow_down', 'محاولات كتير غلط. استنى ربع ساعة وجرّب تاني.');
  const m = await c.env.DB.prepare('SELECT id, pass_hash, pass_salt, disabled FROM members WHERE email = ?').bind(email).first();
  const ok = m && !m.disabled && safeEqual((await hashPassword(password, m.pass_salt)).hash, m.pass_hash);
  if (!ok) {
    for (const k of keys) await noteFailure(c.env, k);
    fail(401, 'bad_login', 'الإيميل أو الباسورد غلط.');
  }
  await c.env.DB.prepare('DELETE FROM attempts WHERE key = ?').bind('e:' + email).run();
  return json({ ok: true }, 200, { 'Set-Cookie': await startSession(c, m.id) });
}

async function logout(c) {
  if (c.me) await c.env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(c.me.tokenHash).run();
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie('', 0) });
}

async function requestMembership(c) {
  const course = String((c.body || {}).course || '');
  if (!COURSE_CODES.includes(course)) fail(400, 'bad_course');
  if (c.me.teams.some((t) => t.course === course)) fail(409, 'already', 'إنت طالب أو في التيم ده بالفعل.');
  await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO memberships (member_id, course, role, status, requested_at) VALUES (?, ?, 'editor', 'pending', ?)").bind(c.me.id, course, Date.now()),
    historyStmt(c, { collection: 'members', item_id: String(c.me.id), course, action: 'request', title: c.me.name, before: null, after: { course } })
  ]);
  return json({ ok: true });
}

// Signed-in member changes their own password. Other devices are signed out.
async function changePassword(c) {
  const b = c.body || {};
  const key = 'p:' + c.me.id;
  if (await tooManyAttempts(c.env, key)) fail(429, 'slow_down', 'محاولات كتير غلط. استنى ربع ساعة وجرّب تاني.');
  const m = await c.env.DB.prepare('SELECT pass_hash, pass_salt FROM members WHERE id = ?').bind(c.me.id).first();
  if (!m || !safeEqual((await hashPassword(String(b.current || ''), m.pass_salt)).hash, m.pass_hash)) {
    await noteFailure(c.env, key);
    fail(400, 'bad_password', 'الباسورد الحالي غلط.');
  }
  checkPassword(b.password);
  const { hash, salt } = await hashPassword(b.password);
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE members SET pass_hash = ?, pass_salt = ? WHERE id = ?').bind(hash, salt, c.me.id),
    c.env.DB.prepare('DELETE FROM sessions WHERE member_id = ? AND token_hash != ?').bind(c.me.id, c.me.tokenHash),
    c.env.DB.prepare('DELETE FROM attempts WHERE key = ?').bind(key)
  ]);
  return json({ ok: true });
}

// ---------------------------------------------------------------- password reset (link made by an admin)

async function createReset(c, memberId) {
  if (!c.me.isAdmin) fail(403, 'admin_only', 'الأدمن بس اللي يقدر يعمل لينك تغيير باسورد.');
  const m = await c.env.DB.prepare('SELECT id, name FROM members WHERE id = ?').bind(memberId).first();
  if (!m) fail(404, 'not_found');
  const token = randomToken();
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE resets SET used = 1 WHERE member_id = ? AND used = 0').bind(m.id),
    c.env.DB.prepare('INSERT INTO resets (token_hash, member_id, created_by, expires_at) VALUES (?, ?, ?, ?)')
      .bind(await sha256(token), m.id, c.me.id, Date.now() + RESET_HOURS * 36e5),
    historyStmt(c, { collection: 'members', item_id: String(m.id), course: null, action: 'reset', title: m.name, before: null, after: null })
  ]);
  return json({ link: `${c.url.origin}/#reset=${token}`, hours: RESET_HOURS });
}

async function findReset(env, token) {
  if (!token) return null;
  const row = await env.DB.prepare(
    'SELECT r.token_hash, r.member_id, r.expires_at, r.used, m.name FROM resets r JOIN members m ON m.id = r.member_id WHERE r.token_hash = ?'
  ).bind(await sha256(token)).first();
  return row && !row.used && row.expires_at > Date.now() ? row : null;
}

async function checkReset(c) {
  const r = await findReset(c.env, c.url.searchParams.get('token'));
  return json(r ? { ok: true, name: r.name } : { ok: false });
}

async function completeReset(c) {
  const r = await findReset(c.env, String((c.body || {}).token || ''));
  if (!r) fail(400, 'bad_link', 'اللينك ده انتهى أو اتستخدم. اطلب لينك جديد من الأدمن.');
  checkPassword(c.body.password);
  const { hash, salt } = await hashPassword(c.body.password);
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE members SET pass_hash = ?, pass_salt = ? WHERE id = ?').bind(hash, salt, r.member_id),
    c.env.DB.prepare('UPDATE resets SET used = 1 WHERE token_hash = ?').bind(r.token_hash),
    c.env.DB.prepare('DELETE FROM sessions WHERE member_id = ?').bind(r.member_id)
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': await startSession(c, r.member_id) });
}

// ---------------------------------------------------------------- content items

function historyStmt(c, h) {
  const m = h.member || c.me;
  return c.env.DB.prepare(
    'INSERT INTO history (collection, item_id, course, action, title, before, after, member_id, member_name, device, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).bind(h.collection, h.item_id, h.course, h.action, h.title || null,
    h.before == null ? null : JSON.stringify(h.before), h.after == null ? null : JSON.stringify(h.after),
    m ? m.id : null, m ? m.name : null, c.device, Date.now());
}
const bumpRev = (c) => c.env.DB.prepare("UPDATE meta SET value = CAST(CAST(value AS INTEGER) + 1 AS TEXT) WHERE key = 'content_rev'");

function itemTitle(collection, id, data) {
  if (collection === 'guides') return `${data.week || ''} · ${data.lectures || ''}`.slice(0, 140);
  if (collection === 'sessions' || collection === 'dynslots') return `${data.type || ''} · ${data.day || ''} · ${data.group || ''}`;
  if (collection === 'dynroadmap' || collection === 'matroadmap') return `Week ${data.week} · ${data.title || data.lecture || ''}`.slice(0, 140);
  if (collection === 'theexams') return `THE ${data.no} · ${data.name || ''}`;
  if (collection === 'finals') return `فاينال ${data.code} · ${String(data.start || '').replace('T', ' ')}`;
  if (collection === 'cad') return `${data.sheetNum || ''} · ${data.title || ''}`;
  if (collection === 'questions') return `Ch ${data.chapter} · ${String(data.question || '').slice(0, 90)}`;
  if (collection === 'courses') return `${id} · ${data.name || ''}`;
  if (collection === 'rooms') return `${id} · ${data.hall || ''}`;
  if (collection === 'buildings') return `مبنى ${id}`;
  if (collection === 'settings') return 'إعدادات الموقع';
  if (collection === 'links') return data.title || 'اللينكات';
  if (collection === 'capsules') return 'معلومات المادة';
  if (collection === 'drive') return 'لينكات الدرايف';
  return String(data.title || id).slice(0, 140);
}

function courseOf(collection, id, data) {
  if (GENERAL.includes(collection)) return null;
  if (FIXED_COURSE[collection]) return FIXED_COURSE[collection];
  if (collection === 'links' || collection === 'drive') return id;
  return data.code;
}

const URL_KEY = /(^url$|_url$|Url$|^link$|^slides$|^pdf$|^sol$|^examSheet$|^mainDrive$)/;
const OK_URL = /^(https?:\/\/[^\s<>"]+|[a-z0-9-]+\.html(#[\w-]*)?|javascript:open[A-Za-z0-9]+Modal\(\))$/;
// Announcement buttons run their `action` on the student site, so only two
// shapes are allowed: one of the site's open…() functions with plain arguments,
// or window.open of an https link in a new tab.
const ARG = "\\s*(?:'[^'\\\\<>`]{0,80}'|\\d{1,4})\\s*";
const OK_ACTION = new RegExp(`^(?:open[A-Za-z0-9]{1,40}\\((?:${ARG}(?:,${ARG}){0,3})?\\)|window\\.open\\('https:\\/\\/[^'\\\\\\s<>\`]+', ?'_blank'\\))$`);

// Rejects HTML anywhere and unsafe links, so nothing typed in the dashboard can
// run as code on the student site.
function checkData(collection, value, path = '') {
  if (typeof value === 'string') {
    if (/<[a-zA-Z!\/?]/.test(value)) fail(400, 'html', `الخانة ${path || ''} فيها كود HTML. اكتبها نص عادي.`);
    const key = path.split('.').pop().replace(/\[\d+\]$/, '');
    const isUrlField = (URL_KEY.test(key) && !(collection === 'dynroadmap' && key === 'slides')) || collection === 'drive';
    if (isUrlField && value && !OK_URL.test(value.trim())) fail(400, 'bad_url', `اللينك في ${path} لازم يبدأ بـ https://`);
    if (key === 'action' && value && !OK_ACTION.test(value.trim())) fail(400, 'bad_action', `الأكشن في ${path} مش مسموح. استخدم لينك بدل منه.`);
    return;
  }
  if (Array.isArray(value)) return value.forEach((v, i) => checkData(collection, v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) checkData(collection, v, path ? `${path}.${k}` : k);
  }
}

function validateItem(collection, id, data) {
  if (!COLLECTIONS.includes(collection)) fail(404, 'bad_collection');
  const keyed = ['rooms', 'buildings', 'courses'].includes(collection);
  const idOk = keyed
    ? id.length <= 80 && id.trim() === id && /^[^\u0000-\u001f\u007f/\\?#%]+$/.test(id)
    : /^[A-Za-z0-9][A-Za-z0-9 _.-]{0,79}$/.test(id);
  if (!idOk) fail(400, 'bad_id', 'المعرّف مش مظبوط.');
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail(400, 'bad_data');
  if (JSON.stringify(data).length > MAX_ITEM_BYTES) fail(413, 'too_large', 'المحتوى ده كبير جداً.');
  const course = courseOf(collection, id, data);
  if (!GENERAL.includes(collection) && !COURSE_CODES.includes(course)) fail(400, 'bad_course', 'اختار المادة.');
  if (collection === 'capsules' && id !== data.code) fail(400, 'bad_id');
  if (collection === 'guides') {
    if (!/^Week \d{1,2}$/.test(data.week || '')) fail(400, 'bad_week', 'الأسبوع لازم يبقى بالشكل ده: Week 5');
    if (!String(data.lectures || '').trim()) fail(400, 'required', 'اكتب اسم المحاضرة.');
  }
  if (['quizzes', 'assignments', 'announcements', 'banners', 'cad', 'studyguides'].includes(collection) && !String(data.title || '').trim()) {
    fail(400, 'required', 'اكتب العنوان.');
  }
  const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  if (collection === 'sessions' || collection === 'dynslots') {
    if (!DAYS.includes(data.day)) fail(400, 'bad_day', 'اختار اليوم.');
    if (!int(data.start, 0, 8) || !int(data.span, 1, 9) || data.start + data.span > 9) fail(400, 'bad_time', 'الميعاد مش مظبوط: المحاضرة لازم تخلص قبل 5 العصر.');
    if (!GROUPS.includes(data.group)) fail(400, 'bad_group', 'اختار السكشن.');
    if (!String(data.type || '').trim()) fail(400, 'required', 'اكتب النوع (Lecture / Tutorial).');
  }
  if (collection === 'questions') {
    if (!int(data.chapter, 1, 6)) fail(400, 'bad_chapter', 'اختار الشابتر (1 لـ 6).');
    if (!String(data.question || '').trim()) fail(400, 'required', 'اكتب السؤال.');
    if (!Array.isArray(data.options) || data.options.length < 2 || data.options.some((o) => typeof o !== 'string' || !o.trim())) fail(400, 'bad_options', 'لازم اختيارين على الأقل ومفيش اختيار فاضي.');
    if (!int(data.answer, 0, data.options.length - 1)) fail(400, 'bad_answer', 'اختار الإجابة الصح.');
    if (data.explanation !== undefined && (typeof data.explanation !== 'string' || data.explanation.length > 1000)) fail(400, 'bad_explanation', 'الشرح أطول من 1000 حرف. اختصره.');
    if (data.slide !== undefined && !int(data.slide, 0, 999)) fail(400, 'bad_slide', 'صفحة السلايدات تبقى رقم بس.');
  }
  if ((collection === 'dynroadmap' || collection === 'matroadmap') && !int(data.week, 1, 20)) fail(400, 'bad_week', 'اختار الأسبوع.');
  if (collection === 'theexams' && !int(data.no, 1, 50)) fail(400, 'bad_no', 'اكتب رقم الـ THE.');
  if (collection === 'finals') {
    const when = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
    if (![data.start, data.end].every((v) => when.test(v || '') && !Number.isNaN(Date.parse(v)))) fail(400, 'bad_date', 'اختار يوم الامتحان وميعاد بدايته ونهايته.');
    if (data.end <= data.start || data.end.slice(0, 10) !== data.start.slice(0, 10)) fail(400, 'bad_time', 'ميعاد النهاية لازم يبقى بعد البداية في نفس اليوم.');
    if (data.marks && !/^\d{1,3}$/.test(String(data.marks))) fail(400, 'bad_marks', 'الدرجة تبقى رقم بس.');
  }
  if (collection === 'buildings' && !/^https:\/\//.test(String(data.url || ''))) fail(400, 'bad_url', 'حط لينك جوجل ماب للمبنى.');
  if (collection === 'settings') {
    if (id !== 'site') fail(400, 'bad_id');
    if (data.academicStart && !/^\d{4}-\d{2}-\d{2}$/.test(data.academicStart)) fail(400, 'bad_date', 'تاريخ بداية الترم مش مظبوط.');
    if (data.teachingEnd && !/^\d{4}-\d{2}-\d{2}$/.test(data.teachingEnd)) fail(400, 'bad_date', 'تاريخ آخر يوم محاضرات مش مظبوط.');
  }
  if (collection === 'banners' && (data.style || '') && !['festive', 'task', 'dynamics'].includes(data.style)) fail(400, 'bad_style', 'اختار شكل البنر.');
  checkData(collection, data);
  return course;
}

async function listContent(c) {
  const { results } = await c.env.DB.prepare(
    'SELECT i.collection, i.id, i.course, i.position, i.data, i.deleted, i.updated_at, m.name AS updated_by_name FROM items i LEFT JOIN members m ON m.id = i.updated_by WHERE i.deleted = 0 ORDER BY i.collection, i.position, i.id'
  ).all();
  return json({
    rev: await contentRev(c.env),
    items: results.map((r) => ({ collection: r.collection, id: r.id, course: r.course, position: r.position,
      data: JSON.parse(r.data), updatedAt: r.updated_at, updatedBy: r.updated_by_name || null,
      canEdit: canEdit(c.me, r.course) }))
  });
}

async function getItem(env, collection, id) {
  const row = await env.DB.prepare('SELECT * FROM items WHERE collection = ? AND id = ?').bind(collection, id).first();
  return row ? { ...row, data: JSON.parse(row.data) } : null;
}

async function saveItem(c, collection, id) {
  const b = c.body || {};
  const course = validateItem(collection, id, b.data);
  if (!canEdit(c.me, course)) fail(403, 'forbidden', collection === 'announcements' ? 'الإعلانات للأدمن بس.' : 'إنت مش في تيم المادة دي، فتقدر تشوفها بس.');
  const old = await getItem(c.env, collection, id);
  if (old && !old.deleted) {
    if (!canEdit(c.me, old.course)) fail(403, 'forbidden');
    if (b.baseUpdatedAt != null && Number(b.baseUpdatedAt) !== old.updated_at) {
      return json({ error: 'conflict', message: 'حد تاني عدّل الحاجة دي وإنت بتعدّل. اتحمّلت آخر نسخة.', item: { data: old.data, updatedAt: old.updated_at } }, 409);
    }
    if (b.create) fail(409, 'exists', collection === 'guides' ? 'الأسبوع ده موجود بالفعل للمادة دي.' : 'فيه حاجة بنفس المعرّف ده.');
    if (JSON.stringify(old.data) === JSON.stringify(b.data)) return json({ ok: true, unchanged: true, updatedAt: old.updated_at });
  }
  const now = Date.now();
  let position = old ? old.position : null;
  if (position === null) {
    // The site shows announcements newest first, so a new one goes on top;
    // everything else is appended.
    const top = collection === 'announcements';
    const row = await c.env.DB.prepare(`SELECT ${top ? 'MIN' : 'MAX'}(position) AS p FROM items WHERE collection = ?`).bind(collection).first();
    const edge = row && row.p !== null ? row.p : 0;
    position = top ? edge - 1 : edge + 1;
  }
  const action = !old || old.deleted ? 'create' : 'update';
  await c.env.DB.batch([
    c.env.DB.prepare(
      'INSERT INTO items (collection, id, course, position, data, deleted, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, 0, ?, ?) ON CONFLICT(collection, id) DO UPDATE SET course = excluded.course, data = excluded.data, deleted = 0, updated_at = excluded.updated_at, updated_by = excluded.updated_by'
    ).bind(collection, id, course, position, JSON.stringify(b.data), now, c.me.id),
    historyStmt(c, { collection, item_id: id, course, action, title: itemTitle(collection, id, b.data),
      before: old && !old.deleted ? old.data : null, after: b.data }),
    bumpRev(c)
  ]);
  return json({ ok: true, action, updatedAt: now });
}

async function deleteItem(c, collection, id) {
  if (!COLLECTIONS.includes(collection)) fail(404, 'bad_collection');
  const old = await getItem(c.env, collection, id);
  if (!old || old.deleted) fail(404, 'not_found');
  if (!canEdit(c.me, old.course)) fail(403, 'forbidden', 'إنت مش في تيم المادة دي.');
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE items SET deleted = 1, updated_at = ?, updated_by = ? WHERE collection = ? AND id = ?').bind(Date.now(), c.me.id, collection, id),
    historyStmt(c, { collection, item_id: id, course: old.course, action: 'delete', title: itemTitle(collection, id, old.data), before: old.data, after: null }),
    bumpRev(c)
  ]);
  return json({ ok: true });
}

async function listHistory(c) {
  const p = c.url.searchParams;
  const courses = visibleCourses(c.me);
  const where = [];
  const args = [];
  if (c.me.isAdmin) {
    // everything
  } else {
    where.push(`(course IN (${courses.map(() => '?').join(',')}) OR (collection = 'members' AND item_id = ?))`);
    args.push(...courses, String(c.me.id));
  }
  if (p.get('course')) { where.push('course = ?'); args.push(p.get('course')); }
  if (p.get('collection')) { where.push('collection = ?'); args.push(p.get('collection')); }
  if (p.get('item')) { where.push('item_id = ?'); args.push(p.get('item')); }
  if (p.get('action')) { where.push('action = ?'); args.push(p.get('action')); }
  if (p.get('before')) { where.push('id < ?'); args.push(Number(p.get('before'))); }
  const limit = Math.min(Number(p.get('limit')) || 50, 200);
  const sql = `SELECT * FROM history ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY id DESC LIMIT ${limit}`;
  const { results } = await c.env.DB.prepare(sql).bind(...args).all();
  return json({
    entries: results.map((h) => ({ ...h, before: h.before ? JSON.parse(h.before) : null, after: h.after ? JSON.parse(h.after) : null,
      canRestore: h.collection !== 'members' && canEdit(c.me, h.course) }))
  });
}

async function restoreFromHistory(c, hid) {
  const h = await c.env.DB.prepare('SELECT * FROM history WHERE id = ?').bind(hid).first();
  if (!h || h.collection === 'members') fail(404, 'not_found');
  if (!canEdit(c.me, h.course)) fail(403, 'forbidden', 'إنت مش في تيم المادة دي.');
  const target = h.before ? JSON.parse(h.before) : null;
  const old = await getItem(c.env, h.collection, h.item_id);
  const current = old && !old.deleted ? old.data : null;
  if (target && courseOf(h.collection, h.item_id, target) !== h.course && !canEdit(c.me, courseOf(h.collection, h.item_id, target))) fail(403, 'forbidden');
  const now = Date.now();
  const stmts = [];
  if (target) {
    let position = old ? old.position : null;
    if (position === null) {
      const row = await c.env.DB.prepare('SELECT MAX(position) AS p FROM items WHERE collection = ?').bind(h.collection).first();
      position = (row && row.p !== null ? row.p : -1) + 1;
    }
    stmts.push(c.env.DB.prepare(
      'INSERT INTO items (collection, id, course, position, data, deleted, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, 0, ?, ?) ON CONFLICT(collection, id) DO UPDATE SET course = excluded.course, data = excluded.data, deleted = 0, updated_at = excluded.updated_at, updated_by = excluded.updated_by'
    ).bind(h.collection, h.item_id, courseOf(h.collection, h.item_id, target), position, JSON.stringify(target), now, c.me.id));
  } else if (current) {
    stmts.push(c.env.DB.prepare('UPDATE items SET deleted = 1, updated_at = ?, updated_by = ? WHERE collection = ? AND id = ?').bind(now, c.me.id, h.collection, h.item_id));
  } else {
    return json({ ok: true, unchanged: true });
  }
  stmts.push(historyStmt(c, { collection: h.collection, item_id: h.item_id, course: h.course, action: 'restore',
    title: (h.title || h.item_id) + ` — رجوع لما قبل التعديل #${h.id}`, before: current, after: target }));
  stmts.push(bumpRev(c));
  await c.env.DB.batch(stmts);
  return json({ ok: true });
}

// ---------------------------------------------------------------- members & teams

async function listMembers(c) {
  const me = c.me;
  const { results: ms } = await c.env.DB.prepare(
    'SELECT p.member_id, p.course, p.role, p.status, p.requested_at, m.name, m.email, m.is_admin, m.disabled, m.created_at FROM memberships p JOIN members m ON m.id = p.member_id ORDER BY p.requested_at'
  ).all();
  const { results: admins } = await c.env.DB.prepare('SELECT id, name, email, disabled, created_at FROM members WHERE is_admin = 1').all();
  const { results: last } = await c.env.DB.prepare(
    "SELECT member_id, MAX(at) AS at FROM history WHERE collection != 'members' GROUP BY member_id"
  ).all();
  const lastAt = Object.fromEntries(last.map((r) => [r.member_id, r.at]));
  const mine = new Set(visibleCourses(me));
  const people = new Map();
  const person = (id, r) => {
    if (!people.has(id)) people.set(id, { id, name: r.name, email: me.isAdmin || mine.size ? r.email : undefined,
      isAdmin: !!r.is_admin, disabled: !!r.disabled, createdAt: r.created_at, lastEditAt: lastAt[id] || null, teams: [] });
    return people.get(id);
  };
  for (const r of ms) {
    if (!me.isAdmin && !mine.has(r.course)) continue;
    if (r.status === 'pending' && !canManage(me, r.course)) continue;
    person(r.member_id, r).teams.push({ course: r.course, role: r.role, status: r.status, requestedAt: r.requested_at, canManage: canManage(me, r.course) });
  }
  if (me.isAdmin) for (const a of admins) person(a.id, { ...a, is_admin: 1 });
  return json({ members: [...people.values()], isAdmin: me.isAdmin });
}

async function decideMembership(c, memberId, course) {
  const action = String((c.body || {}).action || '');
  if (!COURSE_CODES.includes(course)) fail(400, 'bad_course');
  if (!canManage(c.me, course)) fail(403, 'forbidden', 'ليدر التيم أو الأدمن بس.');
  const row = await c.env.DB.prepare(
    'SELECT p.*, m.name FROM memberships p JOIN members m ON m.id = p.member_id WHERE p.member_id = ? AND p.course = ?'
  ).bind(memberId, course).first();
  if (!row) fail(404, 'not_found');
  const now = Date.now();
  const before = { role: row.role, status: row.status };
  let stmt;
  let after;
  if (action === 'approve') {
    if (row.status !== 'pending') return json({ ok: true, unchanged: true });
    stmt = c.env.DB.prepare("UPDATE memberships SET status = 'active', decided_at = ?, decided_by = ? WHERE member_id = ? AND course = ?").bind(now, c.me.id, memberId, course);
    after = { role: row.role, status: 'active' };
  } else if (action === 'decline' || action === 'remove') {
    if (row.role === 'leader' && !c.me.isAdmin) fail(403, 'forbidden', 'الأدمن بس اللي يشيل ليدر.');
    if (memberId === c.me.id && !c.me.isAdmin) fail(400, 'self', 'مينفعش تشيل نفسك.');
    stmt = c.env.DB.prepare('DELETE FROM memberships WHERE member_id = ? AND course = ?').bind(memberId, course);
    after = null;
  } else if (action === 'leader' || action === 'editor') {
    if (!c.me.isAdmin) fail(403, 'forbidden', 'الأدمن بس اللي يحدد الليدر.');
    stmt = c.env.DB.prepare("UPDATE memberships SET role = ?, status = 'active', decided_at = ?, decided_by = ? WHERE member_id = ? AND course = ?").bind(action, now, c.me.id, memberId, course);
    after = { role: action, status: 'active' };
  } else fail(400, 'bad_action');
  await c.env.DB.batch([
    stmt,
    historyStmt(c, { collection: 'members', item_id: String(memberId), course, action: action === 'leader' || action === 'editor' ? 'role' : action,
      title: row.name, before, after })
  ]);
  return json({ ok: true });
}

async function setDisabled(c, memberId) {
  if (!c.me.isAdmin) fail(403, 'forbidden');
  if (memberId === c.me.id) fail(400, 'self', 'مينفعش تقفل حسابك.');
  const m = await c.env.DB.prepare('SELECT id, name, disabled FROM members WHERE id = ?').bind(memberId).first();
  if (!m) fail(404, 'not_found');
  const disabled = (c.body || {}).disabled ? 1 : 0;
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE members SET disabled = ? WHERE id = ?').bind(disabled, memberId),
    c.env.DB.prepare('DELETE FROM sessions WHERE member_id = ?').bind(disabled ? memberId : -1),
    historyStmt(c, { collection: 'members', item_id: String(memberId), course: null, action: disabled ? 'disable' : 'enable', title: m.name, before: null, after: null })
  ]);
  return json({ ok: true });
}
