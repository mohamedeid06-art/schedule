/* ==========================================================================
   The one window that opens on top of a screen: a sheet from the bottom on a
   phone, a card in the middle on a computer. Notices, the exam calendar, the
   course roadmaps, a class, a room and the install steps all show in it.
   The phone's back button closes it (see the layers in ui.js).
   Loads after course.js and before ui.js; nothing here runs until it is opened.
   ========================================================================== */

let winFrom = null;   // what had the focus before, to give it back

const winEl = () => document.getElementById('win');
const winBody = () => document.querySelector('#win .win-body');

// name: which window it is. title and sub are plain text, html is the body.
function openWindow({ name, title, sub = '', html }) {
  const win = winEl();
  triggerHaptic('light');
  if (!win.classList.contains('open')) winFrom = document.activeElement;
  win.dataset.win = name;
  win.querySelector('.win-head').innerHTML = `
    <div class="win-t"><h2 id="winTitle" dir="auto">${escHtml(title)}</h2>${sub ? `<p dir="auto">${escHtml(sub)}</p>` : ''}</div>
    <button type="button" class="win-x" data-go="close" aria-label="Close">${icon('x')}</button>`;
  winBody().innerHTML = html;
  winBody().scrollTop = 0;
  win.inert = false;
  win.offsetWidth;   // so that the very first one slides in too
  win.classList.add('open');
  document.querySelector('.app-shell').inert = true;
  document.documentElement.classList.add('has-win');
  win.querySelector('.win-card').focus({ preventScroll: true });
}

function closeWindow() {
  const win = winEl();
  if (!win.classList.contains('open')) return;
  win.classList.remove('open');
  win.inert = true;
  document.querySelector('.app-shell').inert = false;
  document.documentElement.classList.remove('has-win');
  if (winFrom && winFrom.isConnected && winFrom !== document.body) winFrom.focus({ preventScroll: true });
  winFrom = null;
}

// Once, at start-up: watchHistory in ui.js
function buildWindow() {
  const win = document.createElement('div');
  win.id = 'win';
  win.inert = true;
  win.innerHTML = `
    <div class="win-card" role="dialog" aria-modal="true" aria-labelledby="winTitle" tabindex="-1">
      <div class="win-head"></div>
      <div class="win-body"></div>
    </div>`;
  document.body.append(win);
  win.addEventListener('click', (e) => { if (e.target === win || e.target.closest('[data-go="close"]')) closeWindow(); });
  // The page behind does not scroll
  win.addEventListener('wheel', (e) => { if (!e.target.closest('.win-body')) e.preventDefault(); }, { passive: false });
  dragToClose(win.querySelector('.win-card'), win.querySelector('.win-head'));
  return win;
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !winEl() || !winEl().classList.contains('open') || document.querySelector('#marketingQuiz2Modal, #vault, #search')) return;
  e.preventDefault();
  closeWindow();
});

// On a phone, pulling the top of the sheet down closes it
function dragToClose(card, head) {
  let from = null;
  const phone = matchMedia('(max-width: 699px)');
  const pulled = (e) => Math.max(0, e.changedTouches[0].clientY - from);
  head.addEventListener('touchstart', (e) => { from = phone.matches && e.touches.length === 1 && !e.target.closest('button') ? e.touches[0].clientY : null; }, { passive: true });
  head.addEventListener('touchmove', (e) => {
    if (from === null) return;
    card.style.transition = 'none';
    card.style.transform = `translateY(${pulled(e)}px)`;
  }, { passive: true });
  const end = (e) => {
    if (from === null) return;
    const far = e.type === 'touchend' && pulled(e) > 90;
    from = null;
    card.style.transition = card.style.transform = '';
    if (far) closeWindow();
  };
  head.addEventListener('touchend', end);
  head.addEventListener('touchcancel', end);
}

/* ---------- Notices ---------- */

// Only the last two weeks can be news. Older notices stay, folded, and light no dot.
const NOTICE_NEWS_DAYS = 14;
const noticeDate = (n) => { const d = new Date(n.date || ''); return isNaN(d) ? null : d; };
const isNews = (n) => { const d = noticeDate(n); return !!d && fxDayGap(d, new Date()) <= NOTICE_NEWS_DAYS; };
const noticeText = (s) => plainTitle(String(s || '').replace(/[\s—–-]*[[(]?\s*منتهي(?:\s*\/\s*Expired)?\s*[\])]?/g, ''));

function unreadNotices() {
  const read = JSON.parse(localStorage.getItem('cufe_read_notifs') || '[]');
  return NOTIFICATIONS.filter((n) => isNews(n) && !read.includes(n.id));
}

function updateNoticeDots() {
  const news = unreadNotices().length > 0;
  document.querySelectorAll('.js-notif-dot').forEach((dot) => { dot.hidden = !news; });
}

function noticeHtml(n, open) {
  const seen = new Set();
  const buttons = (n.actions || []).filter((a) => {
    // "Details" and "study guide" of one quiz are the same page now
    const id = a.action ? a.action.replace(/^openQuizPrep(?:aration)?Guide|^openOfficialExamModal|^openQuizGuide/, 'openTask') : a.url;
    return id && !seen.has(id) && seen.add(id);
  }).map((a) => (a.action
    ? `<button type="button" class="cx-chip" onclick="${escHtml(`closeWindow(); ${a.action};`)}"><span dir="auto">${escHtml(plainTitle(a.label))}</span></button>`
    : `<a class="cx-chip" ${linkAttrs(a.url)}><span dir="auto">${escHtml(plainTitle(a.label))}</span>${icon('out')}</a>`)).join('');
  return `
    <details class="nt" data-notice="${escHtml(n.id)}" ${open ? 'open' : ''}>
      <summary><span class="nt-t"><b dir="auto">${escHtml(noticeText(n.title))}</b><small>${[n.date, noticeText(n.tag)].filter(Boolean).map(escHtml).join(' · ')}</small></span>${icon('chevron', 'chev')}</summary>
      <div class="nt-b">${textLines(n.body).map((l) => `<p dir="${dirOf(l)}">${escHtml(plainTitle(l))}</p>`).join('')}${buttons ? `<div class="cx-chips">${buttons}</div>` : ''}</div>
    </details>`;
}

function openNotifModal() {
  const sorted = [...NOTIFICATIONS].sort((a, b) => (noticeDate(b) || 0) - (noticeDate(a) || 0));
  const recent = sorted.filter(isNews), older = sorted.filter((n) => !isNews(n));
  openWindow({
    name: 'notices', title: 'Notices',
    html: `
      ${recent.length ? `<div class="grp-card">${recent.map((n) => noticeHtml(n, true)).join('')}</div>` : '<p class="win-none" dir="rtl">مفيش إعلانات جديدة.</p>'}
      ${older.length ? `<h3 class="grp-h">Older</h3><div class="grp-card">${older.map((n) => noticeHtml(n, false)).join('')}</div>` : ''}`
  });
  localStorage.setItem('cufe_read_notifs', JSON.stringify(NOTIFICATIONS.map((n) => n.id)));
  updateNoticeDots();
  if (activeView === 'more') renderMoreScreen();
}

function openNotice(id) {
  openNotifModal();
  const el = [...winBody().querySelectorAll('[data-notice]')].find((d) => d.dataset.notice === String(id));
  if (el) { el.open = true; el.scrollIntoView({ block: 'nearest' }); }
}

/* ---------- Exam calendar ---------- */

let calMonth = null;   // the first of the month on show
let calDay = 0;        // one day picked in it, or 0 for the whole month

function calendarEvents() {
  const tasks = getAllCombinedTasks().map((t) => ({ at: taskDue(t), code: t.code, id: t.id, title: t.isFinal ? `${courseOf(t.code).name} final` : plainTitle(t.title), kind: t.isFinal ? 'Final exam' : taskKind(t) }));
  const ids = new Set(tasks.map((t) => t.id));
  const sheet = ASSESSMENTS.filter((a) => (a.group === 'ALL' || a.group === activeGroup) && !ids.has(a.id))
    .map((a) => ({ at: getParsedDateObj(a.date), code: a.code, title: plainTitle(a.title), kind: plainTitle(a.type) || 'Task' }));
  return [...tasks, ...sheet].filter((e) => e.at && !isNaN(e.at)).sort((a, b) => a.at - b.at);
}

const sameMonth = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

// The month of the next date, so it never opens on an empty one
function startCalendar() {
  const today = fxDayStart(new Date());
  const next = calendarEvents().find((e) => e.at >= today);
  const show = next ? next.at : today;
  calMonth = new Date(show.getFullYear(), show.getMonth(), 1);
  calDay = 0;
}

// It is in its window, or beside Tasks on a wide screen
const calendarBox = () => (document.querySelector('#win.open[data-win="calendar"]') ? winBody() : document.getElementById('railCal'));

function openMonthCalendarModal() {
  startCalendar();
  openWindow({ name: 'calendar', title: 'Exam calendar', sub: 'كل الكويزات والتسليمات والامتحانات', html: calendarHtml() });
}

function moveCalendar(by) {
  calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + by, 1);
  calDay = 0;
  const box = calendarBox();
  box.innerHTML = calendarHtml();
  box.querySelector(`[data-cal="${by}"]`).focus({ preventScroll: true });
}

function pickCalendarDay(day) {
  calDay = calDay === day ? 0 : day;
  const box = calendarBox();
  box.innerHTML = calendarHtml();
  box.querySelector(`[data-cal-day="${day}"]`).focus({ preventScroll: true });
}

function calendarHtml() {
  const now = new Date();
  const today = fxDayStart(now);
  const events = calendarEvents().filter((e) => sameMonth(e.at, calMonth));
  const count = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: count }, (_, i) => {
    const day = i + 1;
    const mine = events.filter((e) => e.at.getDate() === day);
    const cls = sameMonth(now, calMonth) && now.getDate() === day ? 'is-today' : '';
    const first = day === 1 ? ` style="grid-column-start:${calMonth.getDay() + 1}"` : '';
    if (!mine.length) return `<span class="cal-d ${cls}"${first}><b>${day}</b></span>`;
    const dots = [...new Set(mine.map((e) => courseOf(e.code).hex))].map((c) => `<i style="--c:${c}"></i>`).join('');
    return `<button type="button" class="cal-d has-it ${cls}" data-cal-day="${day}" aria-pressed="${calDay === day}"
      aria-label="${fxPart(calMonth, { month: 'long' })} ${day}: ${escHtml(mine.map((e) => e.title).join(', '))}"${first}><b>${day}</b><span>${dots}</span></button>`;
  }).join('');
  const shown = events.filter((e) => !calDay || e.at.getDate() === calDay);
  const rows = shown.map((e) => `
    <li class="${e.at < today ? 'is-done' : ''}" style="--c:${courseOf(e.code).hex}">
      <button type="button" ${e.id ? `data-task-open="${escHtml(e.id)}"` : `data-course="${escHtml(e.code)}"`}>
        ${fxDateBlock(e.at)}
        <span class="row-t"><span dir="auto">${escHtml(e.title)}</span><small>${[e.code, e.kind, fxClock(e.at) === '00:00' ? '' : fxClock(e.at)].filter(Boolean).map(escHtml).join(' · ')}</small></span>
        <span class="row-end">${icon('chevron', 'chev')}</span>
      </button>
    </li>`).join('');
  return `
    <div class="grp-card cal">
      <div class="cal-head">
        <button type="button" data-cal="-1" aria-label="Month before">${icon('back')}</button>
        <h3 aria-live="polite">${fxPart(calMonth, { month: 'long', year: 'numeric' })}</h3>
        <button type="button" data-cal="1" aria-label="Month after">${icon('chevron')}</button>
      </div>
      <div class="cal-grid">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<small>${d}</small>`).join('')}${cells}</div>
    </div>
    ${rows ? `<ol class="grp-card fx-mini">${rows}</ol>` : '<p class="win-none" dir="rtl">مفيش كويزات ولا امتحانات في الشهر ده.</p>'}`;
}

/* ---------- Course roadmap: the plan of the term, week by week ---------- */

function roadmapWeeks(code) {
  return code === 'EMC G101'
    ? DYNAMICS_ROADMAP_STEPS.map((s) => ({ week: s.week, date: s.date, title: s.title, topic: s.topic, exam: s.badge, parts: [['Slides', s.slides], ['Take-home', s.the]] }))
    : MATERIALS_ROADMAP_STEPS.map((s) => ({ week: s.week, date: s.date, title: s.lecture, topic: '', exam: s.isMidterm ? 'Midterm' : '', parts: s.isMidterm ? [] : [['Tutorial', s.tut], ['Lab', s.lab]] }));
}

function openRoadmap(code) {
  const over = teachingEnded(new Date());
  const current = calculateActualAcademicWeek();
  const onSite = new Set(courseWeeks(code).map((g) => weekNum(g.week)));
  const say = (v) => (/^[\s—–-]*$/.test(String(v || '')) ? '' : plainTitle(v).replace(/^Slides\s+/i, '').replace(/\s*\((?:Tut|Lab)\)\s*$/i, ''));
  const rows = roadmapWeeks(code).map((w) => {
    const state = w.week < current ? 'is-done' : w.week === current ? 'is-now' : '';
    const parts = w.parts.map(([k, v]) => [k, say(v)]).filter(([k, v]) => v && v !== k && v !== w.title);
    const inner = `
      <span class="rm-n" aria-hidden="true">${w.week < current ? icon('check') : w.week}</span>
      <span class="rm-t">
        <small>Week ${w.week} · ${escHtml(w.date)}${state === 'is-now' ? '<em>This week</em>' : ''}${w.exam ? `<em class="is-exam">${escHtml(plainTitle(w.exam))}</em>` : ''}</small>
        <b dir="auto">${escHtml(plainTitle(w.title))}</b>
        ${w.topic ? `<span dir="auto">${escHtml(plainTitle(w.topic))}</span>` : ''}
        ${parts.length ? `<span class="rm-p">${parts.map(([k, v]) => `<span><i>${k}</i> <bdi>${escHtml(v)}</bdi></span>`).join('')}</span>` : ''}
      </span>`;
    return `<li class="${state}">${onSite.has(w.week)
      ? `<button type="button" onclick="openCourse('${escHtml(code)}', 'Week ${w.week}')">${inner}${icon('chevron', 'chev')}</button>`
      : `<div>${inner}</div>`}</li>`;
  }).join('');
  openWindow({
    name: 'roadmap', title: 'Course roadmap', sub: `${courseOf(code).name} · ${over ? 'Classes are over' : `Week ${current}`}`,
    html: `
      <ol class="grp-card rm" style="--c:${courseOf(code).hex}">${rows}</ol>
      ${code === 'EMC G101' ? `<div class="grp-card">${linkRow({ url: `https://docs.google.com/spreadsheets/d/${DYNAMICS_MASTER_SHEET_ID}/edit#gid=807310814`, title: 'Lecture plan', sub: 'جدول المحاضرات على Google Sheets' }, 'grid', '#34C759')}</div>` : ''}`
  });
  const now = winBody().querySelector('.is-now');
  if (now) winBody().scrollTop = Math.max(0, now.offsetTop - 90);
}
function openDynamicsRoadmapModal() { openRoadmap('EMC G101'); }
function openMaterialsRoadmapModal() { openRoadmap('MDP G121'); }

/* ---------- A room ---------- */

const FACULTY_MAP = 'https://maps.google.com/?q=Faculty+of+Engineering+Cairo+University';
const roomMap = (room) => BUILDING_MAP_URLS[(ROOM_INFO[room] || {}).bldg] || FACULTY_MAP;
function roomPlace(room) {
  const r = ROOM_INFO[room];
  return r ? { building: r.name, inside: [r.floor, r.hall].filter(Boolean).join(' · ') } : { building: 'Faculty of Engineering', inside: 'Giza campus' };
}

function showRoomDetails(room) {
  if (!room) return;
  const p = roomPlace(room);
  openWindow({
    name: 'room', title: /^[\d(]/.test(room) ? `Room ${room}` : room,
    html: `
      <div class="grp-card">
        <div class="row is-plain"><span class="row-ic" style="--ic:#FF3B30">${icon('pin')}</span><span class="row-t"><span>${escHtml(p.inside)}</span><small>${escHtml(p.building)}</small></span></div>
        ${linkRow({ url: roomMap(room), title: 'Open in Google Maps', sub: 'مكان المبنى على الخريطة' }, 'target', '#0A84FF')}
      </div>`
  });
}

/* ---------- A class ---------- */

// What the course team wrote on a class in the dashboard. Notes about a quiz go once it is over.
function classNote(s) {
  if (s.cancelled) return null;
  const d = s.noticeData || {};
  const taskFor = (id) => (id ? realTasks().find((t) => t.id === id) : null);
  const over = (id) => { const t = taskFor(id); return !!t && taskIsOver(t); };
  const split = (text) => textLines(text).flatMap((l) => l.split(/\s+•\s+/)).map(plainTitle).filter(Boolean);
  const quiz = d.taskId || s.quizTaskId;
  const full = [d.slots, ...split(d.requirements)].filter(Boolean);
  if ((d.title || full.length) && !over(quiz)) return { title: plainTitle(d.title), lines: full, links: (d.links || []).filter((l) => l && l.url), task: taskFor(quiz) };
  const short = over(s.quizTaskId) ? [] : split(s.note);
  return short.length ? { title: '', lines: short, links: [], task: null } : null;
}

const classKind = (s) => (s.isDynSec ? 'Tutorial' : s.type || (s.group === 'ALL' ? 'Lecture' : 'Section'));
const classTime = (s) => `${TIME_STARTS[s.start]} – ${TIME_ENDS[s.start + s.span - 1]}`;

function openClass(s) {
  const c = courseOf(s.code);
  const note = classNote(s);
  const p = roomPlace(s.room);
  const quiz = s.quizBadge && isSessionBadgeVisible(s, 'quiz');
  openWindow({
    name: 'class', title: c.name, sub: `${s.code} · ${classKind(s)}`,
    html: `
      ${s.cancelled ? `<div class="grp-card pad win-off"><b>Cancelled</b>${s.cancelNotice ? `<p dir="auto">${escHtml(plainTitle(s.cancelNotice))}</p>` : ''}</div>` : ''}
      <div class="grp-card" style="--c:${c.hex}">
        <div class="row is-plain"><span class="row-ic" style="--ic:${c.hex}">${icon('clock')}</span><span class="row-t"><span>${escHtml(s.day)}, ${classTime(s)}</span>${quiz || s.attendance ? `<small>${[quiz && 'Quiz', s.attendance && 'Attendance is taken'].filter(Boolean).join(' · ')}</small>` : ''}</span></div>
        ${s.room ? `<a class="row" ${linkAttrs(roomMap(s.room))}><span class="row-ic" style="--ic:#FF3B30">${icon('pin')}</span><span class="row-t"><span dir="auto">${/^[\d(]/.test(s.room) ? 'Room ' : ''}${escHtml(s.room)}</span><small>${escHtml(`${p.building} · ${p.inside}`)}</small></span><span class="row-end">Map ${icon('out')}</span></a>` : ''}
      </div>
      ${note ? `
        <h3 class="grp-h">From the course team</h3>
        <div class="grp-card pad win-note" style="--c:${c.hex}">
          ${note.title ? `<b dir="${dirOf(note.title)}">${escHtml(note.title)}</b>` : ''}
          ${linesHtml(note.lines)}
          ${note.links.length || note.task ? `<div class="cx-chips">
            ${note.task ? `<button type="button" class="cx-chip is-main" data-task-open="${escHtml(note.task.id)}">${icon('exam')}<span dir="auto">${escHtml(taskName(note.task).name)}</span></button>` : ''}
            ${uniqueLinks(note.links).map((l) => `<a class="cx-chip" ${linkAttrs(l.url)}><span dir="auto">${escHtml(plainTitle(l.label))}</span>${icon('out')}</a>`).join('')}</div>` : ''}
        </div>` : ''}
      <div class="grp-card">
        ${rowHtml({ icon: 'study', color: c.hex, title: 'Course page', sub: 'المحاضرات والشيتات والفيديوهات', onclick: `openCourse('${escHtml(s.code)}')` })}
        ${s.code === 'MDP G111' ? rowHtml({ icon: 'sparkle', color: '#34C759', title: 'SolidWorks hub', sub: 'شيتات الرسم وفيديوهاتها', onclick: 'openCad()' }) : ''}
      </div>`
  });
}

// By place in the timetable: the class cards, and the name older notices call
function openSessionNoticeModal(day, start, code) {
  const dayName = typeof day === 'number' ? (DAYS[day] || {}).full : day;
  const here = (s) => s.day === dayName && s.code === code && s.start <= Number(start) && s.start + s.span > Number(start);
  const s = getActiveEffectiveSessions().find(here) || SESSIONS.find(here);
  if (s) openClass(s); else openCourse(code);
}

/* ---------- Install ---------- */

function openIosInstallModal() {
  const steps = [
    'دوس على زرار المشاركة <bdi><b>Share</b></bdi> في شريط Safari.',
    'انزل في القايمة واختار <bdi><b>Add to Home Screen</b></bdi>.',
    'دوس <bdi><b>Add</b></bdi> فوق على اليمين.'
  ];
  openWindow({
    name: 'install', title: 'Install the app', sub: 'على الآيفون، من Safari',
    html: `<ol class="grp-card win-steps" dir="rtl">${steps.map((t) => `<li><span>${t}</span></li>`).join('')}</ol>`
  });
}

/* ---------- Clicks inside the window, and names the dashboard's notices can call ---------- */

document.addEventListener('click', (e) => {
  const month = e.target.closest('[data-cal]'), day = e.target.closest('[data-cal-day]');
  if (month) moveCalendar(Number(month.dataset.cal));
  else if (day) pickCalendarDay(Number(day.dataset.calDay));
});

function closeNotifModal() { closeWindow(); }
function closeMonthCalendarModal() { closeWindow(); }
function closeSessionNoticeModal() { closeWindow(); }
function closeIosInstallModal() { closeWindow(); }
