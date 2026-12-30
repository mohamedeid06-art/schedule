/* ==========================================================================
   ME1 · Batch 30 — app shell (2026 restructure)
   Five places: Today · Week · Study · Tasks · More.
   Loads after app.js, finals.js and course.js, and boots the app at the end of this file.
   ========================================================================== */

const ICONS = {
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  week: '<rect x="3" y="4" width="18" height="17" rx="3.5"/><path d="M16 2.5v3M8 2.5v3M3 9.5h18M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01"/>',
  study: '<path d="M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2z"/><path d="M22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7z"/>',
  tasks: '<path d="m3.5 6.5 1.8 1.8L8.8 5M3.5 13.5l1.8 1.8 3.5-3.3M3.5 20h5M12.5 6.5H21M12.5 13.5H21M12.5 20H21"/>',
  more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  theme: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="3.5"/><path d="M16 2.5v3M8 2.5v3M3 9.5h18"/>',
  calendarPlus: '<rect x="3" y="4" width="18" height="17" rx="3.5"/><path d="M16 2.5v3M8 2.5v3M3 9.5h18M12 13v5M9.5 15.5h5"/>',
  printer: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="3.5"/><path d="M11 18h2"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  doc: '<path d="M14 2.5H7a2.5 2.5 0 0 0-2.5 2.5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V8z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h5"/>',
  mic: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5"/>',
  pencil: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="m15 5 4 4"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  out: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  folder: '<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h3.6l2 2.5h7.4A2.5 2.5 0 0 1 21 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1.2"/><path d="M16 4h1.5A2.5 2.5 0 0 1 20 6.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-13A2.5 2.5 0 0 1 6.5 4H8M8.5 12h7M8.5 16h5"/>',
  slides: '<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><path d="M12 17v4M8 21h8"/>',
  exam: '<path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2.5"/>',
  archive: '<rect x="2.5" y="3.5" width="19" height="5" rx="1.5"/><path d="M4.5 8.5v10A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5v-10M10 12.5h4"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  grid: '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M3 9h18M9 9v12M15 9v12"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  offline: '<path d="M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2-1.5M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8a15 15 0 0 0-11.3-3.8M12 20h.01"/>'
};

function icon(name, cls) {
  return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

function hydrateIcons(root) {
  (root || document).querySelectorAll("i[data-icon]").forEach(el => {
    el.outerHTML = icon(el.getAttribute("data-icon"));
  });
}

/* --------------------------------------------------------------------------
   Page head (large title) — one per tab
   -------------------------------------------------------------------------- */
function greetingWord() {
  const h = new Date().getHours();
  if (h < 5) return "Late night grind";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function renderPageHead(tab) {
  const eyebrow = document.getElementById("phEyebrow");
  const title = document.getElementById("phTitle");
  const mini = document.getElementById("miniTitle");
  const chip = document.getElementById("phSection");
  if (!eyebrow || !title) return;

  const now = new Date();
  const sec = "Section " + activeGroup.slice(-2);
  const takeover = finalsTakeover();
  let e = "", t = "";
  if (tab === "today") {
    const weekday = takeover || window.innerWidth >= 700 ? 'long' : 'short';   // the section button is next to it on a phone
    e = `${now.toLocaleDateString('en-US', { weekday })} · ${now.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })} · ${takeover ? 'Finals' : 'Week ' + currentDisplayWeek}`;
    t = greetingWord();
  } else if (activeView === "finals") {
    const list = finalsList();
    const day = (f) => `${f.from.getDate()} ${f.from.toLocaleDateString('en-US', { month: 'short' })}`;
    e = list.length ? `${list.length} exams · ${day(list[0])} – ${day(list[list.length - 1])}` : "Exam timetable";
    t = "Finals";
  } else if (tab === "week") {
    e = `${takeover ? 'Classes are over' : 'Week ' + currentDisplayWeek} · ${sec}`;
    t = "Week";
  } else if (activeView === "course") {
    const c = courseOf(selectedCourse);
    const staff = COURSES[selectedCourse].instructor || "";
    e = [selectedCourse, /staff/i.test(staff) ? "" : staff].filter(Boolean).join(" · ");
    t = c.name;
  } else if (activeView === "cad") {
    e = "MDP G111";
    t = "SolidWorks hub";
  } else if (tab === "study") {
    e = `${Object.keys(COURSES).length} courses`;
    t = "Study";
  } else if (activeView === "quiz-guide") {
    const q = realTasks().find(x => x.id === activeQuizGuideId);
    e = q ? `${q.code} · ${courseOf(q.code).name}` : "";
    t = q ? taskName(q).name : "Tasks";
  } else if (tab === "tasks") {
    const open = realTasks().filter(x => !taskIsOver(x)).length;
    e = open ? `${open} coming up` : "Quizzes and assignments";
    t = "Tasks";
  } else {
    e = "ME1 · Batch 30";
    t = "More";
  }
  eyebrow.textContent = e;
  title.textContent = t;
  if (mini) mini.textContent = tab === "today" ? "Today" : activeView === "course" ? selectedCourse : t;
  document.body.classList.toggle("has-back", !!VIEW_PARENT[activeView]);
  document.body.dataset.screen = activeView;
  if (VIEW_PARENT[activeView]) {
    const label = screenName((history.state || {}).from || VIEW_PARENT[activeView]);
    document.querySelectorAll(".js-back").forEach(b => {
      b.setAttribute("aria-label", "Back to " + label);
      const text = b.querySelector("span");
      if (text) text.textContent = label;
    });
  }
  if (chip) chip.style.display = ((tab === "today" && !takeover) || (tab === "week" && activeView !== "finals")) ? "" : "none";
  document.querySelectorAll(".js-section-select").forEach(sel => { sel.value = activeGroup; });
}

/* --------------------------------------------------------------------------
   Today deck: right now · day progress · next deadline
   -------------------------------------------------------------------------- */
function sessionWindow(s) {
  return { start: parseMinutes(TIME_STARTS[s.start]), end: parseMinutes(TIME_ENDS[s.start + s.span - 1]) };
}

function firstSessionAfter(dayIdx, sessions) {
  for (let i = 1; i <= 7; i++) {
    const idx = (dayIdx + i) % 7;
    if (idx > 4) continue;
    const list = sessions.filter(s => s.day === DAYS[idx].full).sort((a, b) => a.start - b.start);
    if (list.length) return { s: list[0], day: DAYS[idx], inDays: i };
  }
  return null;
}

function getTodayState() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const todayZero = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startZero = new Date(ACADEMIC_YEAR_START.getFullYear(), ACADEMIC_YEAR_START.getMonth(), ACADEMIC_YEAR_START.getDate());
  const daysToStart = Math.round((startZero - todayZero) / 86400000);
  const all = getActiveEffectiveSessions().filter(s => !s.cancelled);
  const d = now.getDay();

  if (daysToStart > 0) return { kind: "pre", days: daysToStart, total: 0, done: 0 };
  if (d > 4) return { kind: "weekend", next: firstSessionAfter(d, all), total: 0, done: 0 };

  const today = all.filter(s => s.day === DAYS[d].full).sort((a, b) => a.start - b.start);
  const done = today.filter(s => sessionWindow(s).end <= mins).length;
  if (!today.length) return { kind: "free", next: firstSessionAfter(d, all), total: 0, done: 0 };

  for (const s of today) {
    const w = sessionWindow(s);
    if (mins >= w.start && mins < w.end) {
      return { kind: "live", s, w, left: w.end - mins, pct: Math.round(((mins - w.start) / (w.end - w.start)) * 100), total: today.length, done };
    }
    if (mins < w.start) return { kind: "next", s, w, wait: w.start - mins, total: today.length, done };
  }
  return { kind: "done", next: firstSessionAfter(d, all), total: today.length, done };
}

function fmtWait(m) {
  if (m < 60) return { n: m, u: m === 1 ? "min" : "min" };
  const h = Math.floor(m / 60), r = m % 60;
  return { n: r ? `${h}h ${r}` : `${h}`, u: r ? "min" : (h === 1 ? "hour" : "hours") };
}

function courseOf(code) {
  return COURSES[code] || { name: code, hex: "#0071E3" };
}

function nowCardHtml(st) {
  const sessionBody = (s, pill, big, bigUnit, extra) => {
    const c = courseOf(s.code);
    const w = sessionWindow(s);
    return `
      <article class="now-card" style="--c:${c.hex || '#0071E3'}">
        <div class="now-glow" aria-hidden="true"></div>
        <div class="now-top">
          ${pill}
          <span class="now-time">${TIME_STARTS[s.start]} – ${TIME_ENDS[s.start + s.span - 1]}</span>
        </div>
        <div class="now-main">
          <div class="now-text">
            <div class="now-code">${escHtml(s.code)} · ${escHtml(s.isDynSec ? 'Tutorial' : (s.type || (s.group === 'ALL' ? 'Lecture' : 'Section')))}</div>
            <h2 class="now-name">${escHtml(c.name)}</h2>
          </div>
          <div class="now-big"><b>${big}</b><span>${bigUnit}</span></div>
        </div>
        ${extra || ''}
        <div class="now-actions">
          <button class="now-room" onclick="showRoomDetails('${escHtml(s.room)}')">${icon('pin')}<span>${escHtml(s.room || 'TBA')}</span></button>
          <button class="now-ghost" onclick="openCourse('${escHtml(s.code)}')">Course page</button>
        </div>
      </article>`;
  };
  const quiet = (kicker, title, sub, next) => `
      <article class="now-card is-quiet">
        <div class="now-glow" aria-hidden="true"></div>
        <div class="now-top"><span class="now-pill">${kicker}</span></div>
        <div class="now-main">
          <div class="now-text">
            <h2 class="now-name">${title}</h2>
            <p class="now-sub">${sub}</p>
          </div>
        </div>
        ${next ? `<div class="now-next" style="--c:${courseOf(next.s.code).hex}">
            <span class="now-next-dot"></span>
            <span>${next.inDays === 1 ? 'Tomorrow' : next.day.full} · <b>${TIME_STARTS[next.s.start]}</b> · ${escHtml(next.s.code)} — ${escHtml(courseOf(next.s.code).name)}</span>
          </div>` : ''}
      </article>`;

  if (st.kind === "live") {
    return sessionBody(st.s, `<span class="now-pill is-live"><i class="pulse"></i>Live now</span>`, st.left, "min left",
      `<div class="now-bar" role="progressbar" aria-valuenow="${st.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${st.pct}%"></i></div>`);
  }
  if (st.kind === "next") {
    const w = fmtWait(st.wait);
    return sessionBody(st.s, `<span class="now-pill">Up next</span>`, w.n, w.u);
  }
  if (st.kind === "pre") return quiet("Summer", `${st.days} days to go`, "The term starts on 19 September. Rest up.", null);
  if (st.kind === "weekend") return quiet("Weekend", "No classes today", "Recharge — the week starts Sunday.", st.next);
  if (st.kind === "free") return quiet("Free day", "Nothing on today", "No classes for your section today.", st.next);
  return quiet("Done", "That’s a wrap", st.total === 1 ? "Today's only class is over." : `All ${st.total} classes are over for today.`, st.next);
}

function ringHtml(pct, size) {
  const r = (size - 7) / 2, c = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/>
  </svg>`;
}

function progressCardHtml(st) {
  let pct = 0, big = "", sub = "";
  if (st.kind === "pre" || st.kind === "weekend" || st.kind === "free") {
    pct = 0; big = "0"; sub = "classes today";
  } else {
    pct = Math.round((st.done / st.total) * 100);
    if (st.kind === "live") pct = Math.round(((st.done + st.pct / 100) / st.total) * 100);
    big = `${st.done}<small>/${st.total}</small>`;
    sub = st.kind === "done" ? "all done" : "classes done";
  }
  return `
    <article class="deck-card prog-card">
      <div class="deck-kicker">Your day</div>
      <div class="prog-row">
        <div class="ring-wrap">${ringHtml(pct, 52)}<span class="ring-pct">${pct}%</span></div>
        <div class="prog-num"><b>${big}</b><span>${sub}</span></div>
      </div>
    </article>`;
}

function nextTask() {
  const heroShowsExam = ['soon', 'exams'].includes(finalsState().phase);
  return getAllCombinedTasks()
    .filter(t => !t.isDone && !t.countdown?.isPassed && (t.dueDate || t.deadline) && !(t.isFinal && heroShowsExam))
    .sort(sortByDeadline)[0] || null;
}

function deadlineCardHtml() {
  const t = nextTask();
  if (!t) {
    return `
      <article class="deck-card due-card is-clear">
        <div class="deck-kicker">Next deadline</div>
        <div class="due-clear">${icon('check')}<span>Nothing due. Enjoy it.</span></div>
      </article>`;
  }
  const c = courseOf(t.code);
  const cd = getExactCountdown(t);
  const parts = cd.text.trim().split(' ');
  const lead = parts.slice(0, 2).join(' ');
  const quiz = isQuizTask(t);
  return `
    <button class="deck-card due-card ${cd.isUrgent ? 'is-urgent' : ''}" style="--c:${c.hex}" data-task-open="${escHtml(t.id)}">
      <div class="deck-kicker">Next ${t.isFinal ? 'exam' : quiz ? 'quiz' : 'deadline'}</div>
      <div class="due-count" data-due="${escHtml(t.dueDate || t.deadline || '')}">${escHtml(lead)}</div>
      <div class="due-title"><span class="due-code">${escHtml(t.code || '')}</span>${escHtml(t.title || '')}</div>
    </button>`;
}

function renderTodayDeck() {
  const deck = document.getElementById("todayDeck");
  if (!deck) return;
  const finals = finalsState();
  if (['soon', 'exams', 'done'].includes(finals.phase)) {
    deck.innerHTML = finalsDeckHtml(finals);
    if (finalsTakeover()) drawPlan();
    return;
  }
  const st = getTodayState();
  deck.innerHTML = nowCardHtml(st) + `<div class="deck-side">${progressCardHtml(st)}${deadlineCardHtml()}</div>`;
}

/* --------------------------------------------------------------------------
   Classes. A class is one row in a list (Today, and Week's list) or one block
   in the timetable. Tapping it anywhere opens its window (windows.js).
   -------------------------------------------------------------------------- */
const classClick = (s) => `openSessionNoticeModal('${s.day}', ${s.start}, '${escHtml(s.code)}')`;
const byTime = (a, b) => a.start - b.start || b.span - a.span;
const minutesNow = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
function isOnNow(s) {
  if (onPaper) return false;
  const w = sessionWindow(s), m = minutesNow();
  return s.day === classDayToday() && !s.cancelled && m >= w.start && m < w.end;
}
const isOverToday = (s) => s.day === classDayToday() && sessionWindow(s).end <= minutesNow();

function classTags(s) {
  const tag = (cls, text) => `<span class="wk-tag ${cls}">${text}</span>`;
  if (s.cancelled) return tag('is-red', 'Cancelled');
  return [
    isOnNow(s) && tag('is-live', 'Now'),
    s.quizBadge && isSessionBadgeVisible(s, 'quiz') && tag('is-orange', 'Quiz'),
    s.attendance && tag('', 'Attendance')
  ].filter(Boolean).join('');
}

// withNote: Today's list also shows how the course team's note starts
function weekRowHtml(s, withNote) {
  const c = courseOf(s.code);
  const note = classNote(s);
  const says = s.cancelled ? plainTitle(s.cancelNotice) : note ? note.title || note.lines[0] : '';
  return `
    <div class="wk-row ${s.cancelled ? 'is-cancelled' : ''} ${highlightedCourse && highlightedCourse !== s.code ? 'is-dim' : ''} ${isOnNow(s) ? 'is-live' : ''} ${withNote && isOverToday(s) ? 'is-over' : ''}" style="--c:${c.hex}">
      <button type="button" class="wk-main" onclick="${classClick(s)}">
        <span class="wk-time"><b>${TIME_STARTS[s.start]}</b><small>${TIME_ENDS[s.start + s.span - 1]}</small></span>
        <span class="wk-bar" aria-hidden="true"></span>
        <span class="wk-text">
          <span class="wk-code">${escHtml(s.code)} · ${escHtml(classKind(s))}${classTags(s)}${note && !withNote ? `<span class="wk-tag is-blue">${icon('bell')}</span>` : ''}</span>
          <span class="wk-name">${escHtml(c.name)}</span>
          ${withNote && says ? `<span class="wk-note" dir="auto">${escHtml(says)}</span>` : ''}
        </span>
      </button>
      ${s.room ? `<button type="button" class="wk-room" onclick="showRoomDetails('${escHtml(s.room)}')" aria-label="Room ${escHtml(s.room)}">${escHtml(s.room)}</button>` : ''}
    </div>`;
}

/* Today: the classes of the day picked, the breaks between them, and where the day is now */
function renderDailyAgenda() {
  if (finalsTakeover()) return renderFinalsToday();
  const list = getActiveEffectiveSessions().filter(s => s.day === activeDay).sort(byTime);
  const final = finalOnDay(activeDay);
  const mins = minutesNow();
  let end = null;
  const rows = list.map(s => {
    const w = sessionWindow(s);
    const free = end === null ? 0 : w.start - end;
    const wait = fmtWait(free);
    const between = [
      free >= 30 ? `<div class="wk-gap">${icon('coffee')}<span>Free for ${wait.n} ${wait.u}</span></div>` : '',
      activeDay === classDayToday() && end !== null && mins >= end && mins < w.start ? '<div class="wk-now" role="separator" aria-label="Now"></div>' : ''
    ].join('');
    end = Math.max(end || 0, w.end);
    return between + weekRowHtml(s, true);
  }).join('');
  document.getElementById("viewContainer").innerHTML = `
    ${final ? finalDayBannerHtml(final) : ''}
    <div class="grp-card wk-today" id="swipeArea">${rows || `<div class="wk-empty">No classes on ${activeDay}</div>`}</div>`;
  swipeDays(document.getElementById("swipeArea"));
}

/* Week: a timetable, or on a phone one list per day if the student prefers it */
const phoneWeekMq = window.matchMedia("(max-width: 699px)");
let weekMode = localStorage.getItem("cufe_week_mode") === "list" ? "list" : "grid";
function renderWeek() {
  if (weekMode === "list" && phoneWeekMq.matches && !onPaper) renderWeekList(); else renderWeekTable();
}
phoneWeekMq.addEventListener("change", () => { if (activeView === "week") renderWeek(); });
function setWeekMode(m) {
  triggerHaptic("light");
  weekMode = m === "list" ? "list" : "grid";
  localStorage.setItem("cufe_week_mode", weekMode);
  renderWeek();
}
function weekModeSeg() {
  return `<div class="wk-mode">${segHtml([["grid", icon("grid") + "Timetable"], ["list", icon("list") + "List"]], weekMode, "setWeekMode")}</div>`;
}

function layoutLanes(list) {
  // Side-by-side lanes for sessions that overlap in time
  const out = [];
  let cluster = [], clusterEnd = -1;
  const flush = () => {
    const lanes = [];
    cluster.forEach(s => {
      let i = lanes.findIndex(end => end <= s.start);
      if (i < 0) { i = lanes.length; lanes.push(0); }
      lanes[i] = s.start + s.span;
      out.push({ s, lane: i });
    });
    out.slice(-cluster.length).forEach(o => { o.lanes = lanes.length; });
    cluster = []; clusterEnd = -1;
  };
  list.forEach(s => {
    if (cluster.length && s.start >= clusterEnd) flush();
    cluster.push(s); clusterEnd = Math.max(clusterEnd, s.start + s.span);
  });
  if (cluster.length) flush();
  return out;
}

// Five day columns, hours down the side. The height of an hour is --row, in the styles.
function renderWeekTable() {
  const all = getActiveEffectiveSessions();
  const sunday = getSundayOfActiveWeek();
  const rows = Math.min(TIME_STARTS.length, Math.max(6, ...all.map(s => s.start + s.span)));
  const mins = minutesNow();
  const now = onPaper ? '' : classDayToday();   // a printed week has no today
  const hourLabel = i => { const h = 8 + i; return `${h > 12 ? h - 12 : h}<small>${h >= 12 ? "PM" : "AM"}</small>`; };

  const dated = !teachingEnded(new Date());   // after the last class it is a plan, not this week
  const head = DAYS.map(d => {
    const date = new Date(sunday); date.setDate(sunday.getDate() + d.dayIdx);
    return `<span class="tt-day ${d.full === now ? "is-today" : ""}"><small>${d.short}</small>${dated ? `<b>${date.getDate()}</b>` : ''}</span>`;
  }).join("");

  const cols = DAYS.map(d => {
    const today = d.full === now;
    const past = isDayInPast(d.dayIdx) && !showPastDays;
    const blocks = layoutLanes(all.filter(s => s.day === d.full).sort(byTime)).map(({ s, lane, lanes }) => {
      const c = courseOf(s.code);
      const [pre, ...rest] = String(s.code).split(" ");
      const flags = [
        s.quizBadge && !s.cancelled && isSessionBadgeVisible(s, "quiz") ? '<i class="tt-dot is-quiz"></i>' : "",
        classNote(s) ? '<i class="tt-dot is-note"></i>' : ""
      ].join("");
      const cls = [
        s.group === "ALL" ? "is-lec" : "is-sec", s.cancelled && "is-cancelled", isOnNow(s) && "is-live", s.span === 1 && "is-short", lanes > 1 && "is-narrow",
        highlightedCourse && highlightedCourse !== s.code && "is-dim"
      ].filter(Boolean).join(" ");
      return `
        <button type="button" class="tt-block ${cls}" style="--c:${c.hex};--at:${s.start};--span:${s.span};--lane:${lane};--lanes:${lanes}" onclick="${classClick(s)}"
          aria-label="${escHtml(`${s.code} ${c.name}, ${classKind(s)}, ${s.day} ${classTime(s)}${s.room ? `, room ${s.room}` : ""}${s.cancelled ? ", cancelled" : ""}`)}">
          ${flags ? `<span class="tt-flags">${flags}</span>` : ""}
          <span class="tt-code"><b>${escHtml(pre)}</b> <span class="tt-num">${escHtml(rest.join(" "))}</span></span>
          <span class="tt-name">${escHtml(c.name)}</span>
          <span class="tt-kind">${s.isDynSec ? "Tut" : s.group === "ALL" ? "Lec" : "Sec"}</span>
          <span class="tt-more">${escHtml(classKind(s))}${classTags(s)}</span>
          ${s.room ? `<small class="tt-room">${escHtml(s.room)}</small>` : ""}
        </button>`;
    }).join("");
    const nowLine = today && mins >= 480 && mins < 480 + rows * 60 ? `<span class="tt-now" style="--at:${(mins - 480) / 60}"></span>` : "";
    return `<div class="tt-col ${today ? "is-today" : ""} ${past ? "is-past" : ""}">${blocks}${nowLine}</div>`;
  }).join("");

  document.getElementById("viewContainer").innerHTML = `
    ${weekModeSeg()}
    <div class="tt" style="--rows:${rows}">
      <div class="tt-head"><span class="tt-corner"></span>${head}</div>
      <div class="tt-body">
        <div class="tt-times">${Array.from({ length: rows }, (_, i) => `<span>${hourLabel(i)}</span>`).join("")}</div>
        ${cols}
      </div>
    </div>`;
}

function renderWeekList() {
  const all = getActiveEffectiveSessions();
  const sunday = getSundayOfActiveWeek();
  document.getElementById("viewContainer").innerHTML = weekModeSeg() + `<div class="wk-list">${DAYS.map(d => {
    const list = all.filter(s => s.day === d.full).sort(byTime);
    const date = new Date(sunday); date.setDate(sunday.getDate() + d.dayIdx);
    const isToday = d.full === classDayToday();
    return `
      <section class="wk-day ${isDayInPast(d.dayIdx) ? 'is-past' : ''}">
        <h3 class="wk-h"><span>${d.full}</span>${teachingEnded(new Date()) ? '' : `<small>${date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</small>`}${isToday ? '<em>Today</em>' : ''}</h3>
        <div class="grp-card">${list.length ? list.map(s => weekRowHtml(s)).join('') : '<div class="wk-empty">No classes</div>'}</div>
      </section>`;
  }).join('')}</div>`;
}

/* Under the timetable on a computer: pick one course out of it */
function renderLegend() {
  const legend = document.getElementById("legend");
  legend.hidden = activeView !== "week";
  legend.innerHTML = legend.hidden ? '' : Object.entries(COURSES).map(([code, c]) => `
    <button type="button" aria-pressed="${highlightedCourse === code}" onclick="toggleHighlight('${escHtml(code)}')" style="--c:${c.hex}"><i></i><b>${escHtml(code)}</b> ${escHtml(c.name)}</button>`).join('');
}

/* The Monday Dynamics section: a class some students go to, at one of two times */
const dynSlotItems = () => [['none', 'None'], ...Object.entries(MONDAY_DYNAMICS_SLOTS).map(([k, s]) => [k, `${TIME_STARTS[s.start].replace(/^0/, '')} · ${escHtml(s.room)}`])];
function setDynamicsSlot(k) {
  triggerHaptic("light");
  selectedDynamicsSlot = k === 'none' ? null : k;
  if (selectedDynamicsSlot) localStorage.setItem("cufe_dyn_slot", k); else localStorage.removeItem("cufe_dyn_slot");
  render(true);
}
function renderDynamicsPicker() {
  const box = document.getElementById("dynPicker");
  box.hidden = !(activeView === 'week' || (activeView === 'day' && activeDay === 'Monday' && !finalsTakeover()));
  box.innerHTML = box.hidden ? '' : `<span>Monday Dynamics section</span>${segHtml(dynSlotItems(), selectedDynamicsSlot || 'none', 'setDynamicsSlot')}`;
}

/* --------------------------------------------------------------------------
   More: settings and tools as a grouped list
   -------------------------------------------------------------------------- */
function rowHtml(o) {
  const tag = o.href ? 'a' : 'button';
  const attrs = o.href ? `href="${o.href}"` : `type="button" onclick="${o.onclick}"`;
  return `
    <${tag} class="row" ${attrs}>
      <span class="row-ic" style="--ic:${o.color}">${icon(o.icon)}</span>
      <span class="row-t"><span>${o.title}</span>${o.sub ? `<small>${o.sub}</small>` : ''}</span>
      <span class="row-end">${o.end || ''}${icon('chevron', 'chev')}</span>
    </${tag}>`;
}

function segHtml(items, current, fn) {
  return `<div class="seg seg-full" role="radiogroup">${items.map(([v, label]) => `
    <button role="radio" aria-checked="${v === current}" class="${v === current ? 'active' : ''}" onclick="${fn}('${v}')">${label}</button>`).join('')}</div>`;
}

function renderMoreScreen() {
  const container = document.getElementById("viewContainer");
  if (!container) return;
  const unread = unreadNotices().length;

  container.innerHTML = `
    <div class="more-wrap">
     <div class="more-col">
      <section class="grp">
        <h3 class="grp-h">Your section</h3>
        <div class="grp-card pad">
          ${segHtml([['ME1-01', '01'], ['ME1-02', '02'], ['ME1-03', '03'], ['ME1-04', '04']], activeGroup, 'setSection')}
          <p class="grp-note">الجدول والمهام والمواعيد كلها بتتظبط على سكشنك.</p>
        </div>
      </section>

      <section class="grp">
        <h3 class="grp-h">Monday Dynamics section</h3>
        <div class="grp-card pad">
          ${segHtml(dynSlotItems(), selectedDynamicsSlot || 'none', 'setDynamicsSlot')}
          <p class="grp-note">لو بتحضر سكشن الديناميكا التبادلي يوم الاتنين، اختار ميعادك.</p>
        </div>
      </section>

      <section class="grp">
        <h3 class="grp-h">Appearance</h3>
        <div class="grp-card pad">
          ${segHtml([['light', 'Light'], ['dark', 'Dark'], ['auto', 'Auto']], getThemePref(), 'setThemePref')}
        </div>
      </section>

     </div>
     <div class="more-col">
      <section class="grp">
        <h3 class="grp-h">Stay on top</h3>
        <div class="grp-card">
          ${rowHtml({ icon: 'bell', color: '#FF9500', title: 'Notices', sub: 'إعلانات الدفعة', onclick: 'openNotifModal()', end: unread ? `<span class="row-badge">${unread}</span>` : '' })}
          ${rowHtml({ icon: 'calendar', color: '#FF3B30', title: 'Exam calendar', sub: 'كل الكويزات والامتحانات في الشهر', onclick: 'openMonthCalendarModal()' })}
          ${rowHtml({ icon: 'calendarPlus', color: '#0A84FF', title: 'Add to my calendar', sub: 'Google / Apple Calendar (.ics)', onclick: 'exportToCalendar()' })}
          ${rowHtml({ icon: 'printer', color: '#8E8E93', title: 'Print timetable', sub: 'A4', onclick: 'printTimetable()' })}
        </div>
      </section>

      <section class="grp">
        <h3 class="grp-h">App</h3>
        <div class="grp-card">
          ${canInstallApp() ? rowHtml({ icon: 'phone', color: '#34C759', title: 'Install the app', sub: 'على الشاشة الرئيسية زي أي أبلكيشن', onclick: 'installApp()' }) : ''}
          ${rowHtml({ icon: 'play', color: '#AF52DE', title: 'Quick tour', sub: 'جولة سريعة في الموقع', href: 'promo.html' })}
          ${rowHtml({ icon: 'cap', color: '#5856D6', title: 'Midterms hub', sub: 'كل حاجة عن الميدترم', href: 'midterms.html' })}
        </div>
      </section>

     </div>
      <p class="more-foot">ME1 · Batch 30<br>Cairo University · Faculty of Engineering</p>
    </div>`;
}

/* --------------------------------------------------------------------------
   Back: the link over the title, and the phone's own back button.
   Whatever is open on top (a pop-up, the test bank, the study group's page)
   gets a history entry of its own, so going back closes it first.
   -------------------------------------------------------------------------- */
// Screens that are opened from another one, and where back goes when they were opened directly
const VIEW_PARENT = { course: 'study', cad: 'study', 'quiz-guide': 'tasks' };

function screenName(key) {
  const names = { day: 'Today', week: 'Week', finals: 'Finals', study: 'Study', tasks: 'Tasks', more: 'More', cad: 'SolidWorks' };
  if (key === 'quiz-guide') { const t = realTasks().find(x => x.id === activeQuizGuideId); return t ? taskName(t).name : 'Tasks'; }
  return names[key] || key;
}

function goBack() {
  if ((history.state || {}).from) history.back();
  else setView(VIEW_PARENT[activeView] || 'day');
}

const LAYERS = '#win.open, #search, #vault, #marketingQuiz2Modal, #vaultGate';
const layerCount = () => document.querySelectorAll(LAYERS).length;

// Close the one on top the way its own button does, so an exam can still ask first
function closeTopLayer() {
  const el = document.querySelector('#vaultGate') || document.querySelector('#marketingQuiz2Modal')
    || document.querySelector('#vault') || [...document.querySelectorAll(LAYERS)].pop();
  if (!el) return;
  const inner = el.querySelector('[data-act="mapclose"], [data-go="home"]');   // a sheet inside it closes first
  if (inner) inner.click();
  else if (el.id === 'marketingQuiz2Modal') window.closeMarketingQuiz2Modal();
  else {
    el.querySelector('.v-gate-cancel, [data-go="close"]').click();
  }
}

// A link inside the window goes to another screen
function closeLayers() { closeWindow(); }

// Keep the history entry in step with what is open
function syncLayers() {
  const st = history.state || {};
  const open = layerCount();
  if (open > (st.layer || 0)) {
    history.replaceState({ ...st, y: window.scrollY }, '');
    history.pushState({ ...st, layer: open }, '');
  }
  else if (open < (st.layer || 0)) history.back();
}

function onHistoryMove() {
  const st = history.state || {};
  const want = st.layer || 0;
  if (layerCount() > want) closeTopLayer();
  if (layerCount() !== want) return syncLayers();   // it stayed open, or it was closed long ago
  const was = shownScreen + activeQuizGuideId;
  activeView = readHash();
  const now = (activeView === 'course' ? selectedCourse : activeView) + activeQuizGuideId;
  if (now === was && !courseFocus) return;
  render();
  window.scrollTo({ top: st.y || 0, behavior: 'instant' });
}

function watchHistory() {
  // A reload closes whatever was open
  if ((history.state || {}).layer) history.replaceState({ ...history.state, layer: 0 }, '');
  window.addEventListener('popstate', onHistoryMove);
  const seen = new MutationObserver(syncLayers);
  seen.observe(document.body, { childList: true });
  seen.observe(buildWindow(), { attributes: true, attributeFilter: ['class'] });
}

/* --------------------------------------------------------------------------
   Navigation wiring
   -------------------------------------------------------------------------- */
function wireShell() {
  hydrateIcons();
  if (/Mac/i.test(navigator.platform)) document.getElementById("sbKeys").textContent = "⌘K";

  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nav = btn.getAttribute("data-nav");
      const sidebar = btn.classList.contains("sb-item");
      const here = sidebar && activeView === 'finals' ? 'finals' : (VIEW_TAB[activeView] || 'today');
      if (here === nav && !VIEW_PARENT[activeView]) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      // Once classes are over, the phone's Week tab opens on the finals
      if (nav === 'week' && !sidebar && finalsTakeover()) return setView('finals');
      setView(nav === 'today' ? 'day' : nav);
    });
  });

  document.querySelectorAll("[data-week]").forEach(btn => {
    btn.addEventListener("click", () => setView(btn.getAttribute("data-week")));
  });

  document.querySelectorAll(".js-back").forEach(btn => btn.addEventListener("click", goBack));

  // The compact title bar shows once the large title scrolls away (phone)
  const title = document.getElementById("phTitle");
  if (title && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      document.body.classList.toggle("is-scrolled", !e.isIntersecting);
    }, { rootMargin: "-56px 0px 0px 0px" }).observe(title);
  }
}

wireShell();
bootApp();
setTimeout(warmSearch, 2500);
