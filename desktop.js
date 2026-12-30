/* ==========================================================================
   A computer (1024px and up): the sidebar holds every way to get around, and each
   screen is one page in columns, edge to edge, with lines between them and no boxes.
   One kind of line is used everywhere: when, a bar of the course's colour, what, how long.
   The styles are in desktop.css.
   Loads before ui.js, which boots the app; nothing here runs until then.
   ========================================================================== */

const deskMq = window.matchMedia('(min-width: 1024px)');
deskMq.addEventListener('change', () => { if (!onPaper) render(true); });

/* ---------- The sidebar ---------- */

// What students call them. A course the dashboard adds shows its own name.
const COURSE_CALLED = {
  'GEN G119': 'Marketing', 'MTH G102': 'Maths', 'EMC G101': 'Dynamics',
  'MDP G111': 'Drafting', 'MDP G121': 'Materials', 'EPE G113': 'Electrical'
};
const shortName = (code) => COURSE_CALLED[code] || courseOf(code).name;

// Only when something changed, and the keyboard keeps its place
function drawIn(el, html) {
  if (!el || el.drawn === html) return;
  const stops = () => [...el.querySelectorAll('button, a')];
  const at = stops().indexOf(document.activeElement);
  el.innerHTML = el.drawn = html;
  if (at >= 0 && stops()[at]) stops()[at].focus({ preventScroll: true });
}

function renderSidebar() {
  const now = new Date();
  drawIn(document.getElementById('sbCourses'), studyOrder().map((code) => {
    const c = courseOf(code);
    const f = courseFinal(code);
    const over = f && f.to <= now;
    const on = activeView === 'course' && selectedCourse === code;
    return `
      <button type="button" class="sb-item ${on ? 'active' : ''} ${over ? 'is-over' : ''}" style="--c:${c.hex}" data-course="${escHtml(code)}"
        title="${escHtml(`${c.name} · ${code}`)}" aria-label="${escHtml(`${c.name}, ${code}${over ? ', exam done' : ''}`)}" ${on ? 'aria-current="page"' : ''}>
        <i class="sb-dot"></i><span>${escHtml(shortName(code))}</span>${over ? `<span class="sb-when">${icon('check')}</span>` : ''}</button>`;
  }).join(''));

  const go = (ic, title, onclick, on) => `<button type="button" class="sb-item ${on ? 'active' : ''}" onclick="${onclick}" ${on ? 'aria-current="page"' : ''}>${icon(ic)}<span>${title}</span></button>`;
  const link = (ic, title, url) => `<a class="sb-item" ${linkAttrs(url)}>${icon(ic)}<span>${title}</span>${icon('out', 'sb-out')}</a>`;
  drawIn(document.getElementById('sbLibrary'), [
    go('target', 'Test bank', "openMarketingQuizArenaModal(null, 'all')"),
    go('sparkle', 'SolidWorks', 'openCad()', activeView === 'cad'),
    `<a class="sb-item" href="midterms.html">${icon('cap')}<span>Midterms</span></a>`,
    link('folder', 'Batch 30 drive', MAIN_SEMESTER_DRIVE),
    link('archive', 'Batch 29 archive', ARCHIVE_BATCH29_DRIVE),
    canInstallApp() ? go('phone', 'Install the app', 'installApp()') : ''
  ].join(''));

  const slot = document.getElementById('sbDynamics');
  drawIn(slot, dynSlotItems().map(([k, label]) => `<option value="${k}">${label}</option>`).join(''));
  slot.value = selectedDynamicsSlot || 'none';
  document.getElementById('sbSection').textContent = `Section ${activeGroup.slice(-2)}`;
}

// The settings open over the button, and close on a click elsewhere or on Esc
function openSettings(open) {
  const box = document.getElementById('sbSettings');
  const btn = document.getElementById('sbSet');
  if (box.hidden === !open) return;
  box.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  if (open) box.querySelector('select').focus({ preventScroll: true });
  else if (box.contains(document.activeElement)) btn.focus({ preventScroll: true });
}

/* ---------- What a screen can do, at the end of its title ---------- */

function renderTools() {
  const tool = (ic, title, onclick) => `<button type="button" class="ph-tool" onclick="${onclick}">${icon(ic)}<span>${title}</span></button>`;
  const tools = {
    week: () => tool('calendarPlus', 'Add to calendar', 'exportToCalendar()') + tool('printer', 'Print', 'printTimetable()'),
    finals: () => tool('calendarPlus', 'Add to calendar', 'exportFinalsToCalendar()') + tool('link', 'Share', 'shareFinals(this)'),
    course: () => tool('link', 'Share', 'shareCourse(this)'),
    tasks: () => tool('calendar', 'Calendar', 'openMonthCalendarModal()')
  }[activeView === 'quiz-guide' ? 'tasks' : activeView];
  const list = weekMode === 'list';
  const look = activeView === 'week' && phoneWeekMq.matches   // a phone: the timetable, or one list per day
    ? `<button type="button" class="round-btn" onclick="setWeekMode('${list ? 'grid' : 'list'}')" aria-label="${list ? 'Show as a timetable' : 'Show as a list'}">${icon(list ? 'grid' : 'list')}</button>` : '';
  drawIn(document.getElementById('phTools'), !deskMq.matches ? look : tools ? tools() : '');
}

/* ---------- One kind of line: when, a bar of the course's colour, what, how long ---------- */

const agDate = (d) => `<span class="ag-when"><b>${d.getDate()}</b><small>${fxPart(d, { weekday: 'short' })}</small></span>`;
const daysTo = (now, d) => { const n = fxDayGap(now, d); return n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : `${n} days`; };
const sideHtml = (title, note, rows) => `<section><h3 class="grp-h">${title}${note ? `<span>${note}</span>` : ''}</h3><ol class="ag">${rows}</ol></section>`;

function agRowHtml({ color, when, title, sub, end, attrs, cls }) {
  return `
    <li class="${cls || ''}" style="--c:${color}">
      <button type="button" ${attrs}>${when}<i class="ag-bar"></i>
        <span class="ag-t"><b dir="auto">${escHtml(title)}</b><small>${sub}</small></span>${end || ''}</button>
    </li>`;
}

function taskLineHtml(t, on) {
  const d = taskDue(t);
  const over = taskIsOver(t);
  const days = d && !over ? fxDayGap(new Date(), d) : null;
  return agRowHtml({
    color: courseOf(t.code).hex,
    when: d ? agDate(d) : '<span class="ag-when"></span>',
    title: plainTitle(t.title),
    sub: [shortName(t.code), taskKind(t), over && d ? fxPart(d, { month: 'short' }) : d ? fxClock(d) : ''].filter(Boolean).map(escHtml).join(' · '),
    end: days === null ? (t.isDone ? icon('check') : '') : `<em class="${days <= 2 ? 'is-soon' : ''}">${daysTo(new Date(), d)}</em>`,
    attrs: `data-task-open="${escHtml(t.id)}"${on === undefined ? '' : ` aria-current="${on}"`}`,
    cls: over ? 'is-past' : ''
  });
}

/* ---------- The column at the side of Today, Finals and SolidWorks ---------- */

function renderRail() {
  const rail = document.getElementById('rail');
  const side = deskMq.matches && { day: todayRailHtml, finals: finalsRailHtml, cad: cadLabHtml }[activeView];
  drawIn(rail, side ? side() : '');
  rail.hidden = !rail.drawn;
  document.body.classList.toggle('has-rail', !!rail.drawn);
}

function todayRailHtml() {
  const now = new Date();
  const st = finalsState();
  const due = realTasks().filter((t) => !taskIsOver(t)).sort(sortByDeadline);
  const over = finalsTakeover();

  // The next exam is over the plan; these come after it
  const ahead = st.list.filter((f) => f.to > now && !(f === st.next && ['soon', 'exams'].includes(st.phase)));
  const exams = ahead.length && fxDayGap(now, ahead[0].from) <= 30 ? sideHtml(st.next === ahead[0] ? 'Exams' : `After ${escHtml(shortName(st.next.code))}`, '', ahead.map((f) => {
    const free = st.list.indexOf(f) ? fxStudyDays(st.list[st.list.indexOf(f) - 1], f) : null;
    return agRowHtml({
      color: courseOf(f.code).hex, when: agDate(f.from), title: shortName(f.code), sub: `${fxPart(f.from, { month: 'short' })} · ${fxClock(f.from)}`,
      end: free === null ? '' : `<em class="${free <= 1 ? 'is-tight' : ''}">${fxDaysText(free)}</em>`, attrs: `data-course="${escHtml(f.code)}"`
    });
  }).join('')) : '';
  const tasks = due.length ? sideHtml('Due', '', due.slice(0, 6).map((t) => taskLineHtml(t)).join(''))
    : over ? '' : '<section><h3 class="grp-h">Due</h3><p class="pl-msg" dir="rtl">مفيش كويزات ولا تسليمات جاية.</p></section>';
  const news = unreadNotices().slice(0, 3);
  const notices = news.length ? `
    <section><h3 class="grp-h">New notices</h3><ul class="nn">${news.map((n) => `
      <li><button type="button" onclick="openNotice('${escHtml(n.id)}')"><b dir="auto">${escHtml(noticeText(n.title))}</b><small>${escHtml([n.date, noticeText(n.tag)].filter(Boolean).join(' · '))}</small></button></li>`).join('')}</ul></section>` : '';
  return notices + (over ? tasks + exams + (st.next ? courseFilesHtml(st.next.code) : '') : tasks + exams);
}

function courseFilesHtml(code) {
  const x = courseLinks(code);
  const to = (ic, title, sub, focus) => rowHtml({ icon: ic, color: 'var(--accent)', title, sub, onclick: `openCourse('${escHtml(code)}', '${focus}')` });
  return `
    <section><h3 class="grp-h">${escHtml(shortName(code))} files</h3>
      <div class="grp-card">
        ${courseFiles(code).map((l) => linkRow({ url: l.url, title: l.label }, l.icon, 'var(--accent)')).join('')}
        ${x.files.length ? to('link', 'All links', `${x.files.length}`, 'links') : ''}
        ${x.videos.length ? to('play', 'Video playlists', `${x.videos.length}`, 'videos') : ''}
        ${x.tips.length ? to('sparkle', 'Tips from the batch', '', 'tips') : ''}
      </div>
    </section>`;
}

/* ---------- Today: a band for the one thing that matters now ---------- */

function bandHtml(st) {
  const band = ({ color, live, big, unit, kicker, title, line, pct, end }) => `
    <div class="bd" style="--c:${color || 'var(--accent)'}">
      ${big === undefined ? '' : `<div class="bd-big"><b>${big}</b><span>${unit}</span></div>`}
      <div class="bd-t"><small class="${live ? 'is-live' : ''}">${kicker}</small><h2>${title}</h2>${line ? `<p>${line}</p>` : ''}</div>
      ${end ? `<div class="bd-end">${end}</div>` : ''}
      ${pct === undefined ? '' : `<div class="now-bar" role="progressbar" aria-label="Time" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`}
    </div>`;
  const room = (name) => (name ? `<button type="button" class="bt" data-room="${escHtml(name)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span>${escHtml(name)}</span></button>` : '');

  if (st.phase === 'done') return band({ kicker: 'Finals', title: `All ${st.list.length} exams are done`, line: 'Enjoy the break. You earned it.' });
  if (['soon', 'exams'].includes(st.phase)) {
    const f = st.next;
    const w = finalsWhen(f);
    const p = courseProgress(f.code);
    const today = w.live || fxDayGap(new Date(), f.from) <= 0;   // too late to count lectures
    return band({
      color: courseOf(f.code).hex, live: w.live, big: w.big, unit: w.unit, pct: w.live ? w.pct : undefined,
      kicker: w.live ? 'Exam now' : today ? 'Exam today' : 'Next exam', title: escHtml(courseOf(f.code).name),
      line: `${fxDate(f.from)} · ${fxRange(f)}${f.marks ? ` · ${escHtml(f.marks)} marks` : ''}`,
      end: `${p.total && !today ? progressHtml(p) : ''}${room(f.room)}
        ${canPractise(f) ? `<button type="button" class="bt" onclick="openMarketingQuizArenaModal(null, 'all')">${icon('target')}<span>Practice</span></button>` : ''}
        <button type="button" class="bt is-main" data-course="${escHtml(f.code)}">${icon('study')}<span>${today ? 'Course page' : p.done ? 'Continue' : 'Start studying'}</span></button>`
    });
  }

  const now = getTodayState();
  if (now.kind === 'live' || now.kind === 'next') {
    const { s } = now;
    const live = now.kind === 'live';
    const w = live ? { n: now.left, u: 'min left' } : fmtWait(now.wait);
    return band({
      color: courseOf(s.code).hex, live, big: w.n, unit: w.u, pct: live ? now.pct : undefined, kicker: live ? 'Live now' : 'Up next',
      title: escHtml(courseOf(s.code).name), line: `${classTime(s)} · ${escHtml(classKind(s))}`,
      end: `${room(s.room)}<button type="button" class="bt" data-course="${escHtml(s.code)}">${icon('study')}<span>Course page</span></button>`
    });
  }
  const [kicker, title, line] = {
    pre: ['Summer', `${now.days} days to go`, 'The term starts on 19 September.'],
    weekend: ['Weekend', 'No classes today', 'The week starts on Sunday.'],
    free: ['Free day', 'Nothing on today', 'No classes for your section.'],
    done: ['Done', 'Classes are over for today', '']
  }[now.kind];
  const n = now.next;
  return band({
    kicker, title,
    line: n ? `Next: ${n.inDays === 1 ? 'tomorrow' : n.day.full} at ${TIME_STARTS[n.s.start]}, ${escHtml(courseOf(n.s.code).name)}${n.s.room ? `, ${escHtml(n.s.room)}` : ''}` : line
  });
}

const progressHtml = (p) => `<div class="pg" role="progressbar" aria-label="Done" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><span>${p.done} of ${p.total} done</span><i><i style="width:${p.pct}%"></i></i></div>`;

/* ---------- Today while classes are on ---------- */

function classRowWideHtml(s) {
  const c = courseOf(s.code);
  const note = classNote(s);
  const says = s.cancelled ? plainTitle(s.cancelNotice) : note ? note.title || note.lines[0] : '';
  return `
    <div class="wk-row ${s.cancelled ? 'is-cancelled' : ''} ${isOnNow(s) ? 'is-live' : ''} ${isOverToday(s) ? 'is-over' : ''}" style="--c:${c.hex}">
      <button type="button" class="wk-main" onclick="${classClick(s)}">
        <span class="wk-time"><b>${TIME_STARTS[s.start]}</b><small>${TIME_ENDS[s.start + s.span - 1]}</small></span>
        <span class="wk-bar" aria-hidden="true"></span>
        <span class="wk-text">
          <span class="wk-name">${escHtml(c.name)}${classTags(s)}</span>
          <span class="wk-code">${escHtml(classKind(s))}${says ? ` · <span dir="auto">${escHtml(says)}</span>` : ''}</span>
        </span>
      </button>
      ${s.room ? `<button type="button" class="wk-room" onclick="showRoomDetails('${escHtml(s.room)}')" aria-label="Room ${escHtml(s.room)}">${icon('pin')}${escHtml(s.room)}</button>` : ''}
    </div>`;
}

// The newest lecture and sheet of every course, to tick as they are studied: a line per course
function weekWork() {
  const week = calculateActualAcademicWeek();
  return Object.keys(COURSES).flatMap((code) => {
    const g = courseWeeks(code).filter((w) => weekNum(w.week) <= week).pop();
    return g ? [{ code, g, steps: weekSteps(g) }] : [];
  });
}
function weekWorkCount() {
  const all = weekWork().flatMap(({ g, steps }) => steps.map((s) => stepDone(g, s.key)));
  return `${all.filter(Boolean).length}/${all.length}`;
}
const weekWorkTitle = () => `<h3 class="grp-h">Newest in every course<span>${weekWorkCount()}</span></h3>`;
function weekWorkHtml() {
  const all = weekWork();
  if (!deskMq.matches) return phoneWorkHtml(all);
  return all.length ? `
    <section class="nw" id="weekWork">
      ${weekWorkTitle()}
      <ul>${all.map(({ code, g, steps }) => `
        <li style="--c:${courseOf(code).hex}">
          <button type="button" class="nw-c" data-course="${escHtml(code)}" data-focus="${escHtml(g.week)}"><i class="ag-bar"></i><span><b>${escHtml(shortName(code))}</b><small>Week ${weekNum(g.week)}</small></span></button>
          ${steps.map((s) => `<div class="nw-s ${stepDone(g, s.key) ? 'is-done' : ''}">${tickHtml(g, s.key, `${shortName(code)} ${s.kind} done`)}${stepLinkHtml(code, s)}</div>`).join('')}
        </li>`).join('')}</ul>
    </section>` : '';
}
function updateWeekWork() {
  const box = document.getElementById('weekWork');
  if (!box) return;
  box.querySelectorAll('[data-tick]').forEach((b) => {
    const on = stepDone({ week: b.dataset.week, code: b.dataset.code }, b.dataset.tick);
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-checked', String(on));
    b.parentElement.classList.toggle('is-done', on);   // its line, on a phone too
  });
  box.querySelector('.grp-h > span').textContent = weekWorkCount();
}

// The step's name, and its first file one click away
const stepLinkHtml = (code, s) => {
  const text = `<small>${s.kind}</small><span dir="auto">${escHtml(s.title)}</span>`;
  return s.main ? `<a ${linkAttrs(s.main.url)}>${text}</a>` : `<button type="button" data-course="${escHtml(code)}">${text}</button>`;
};

/* ---------- Today once classes are over: the plan, then the days up to the exam ---------- */

function planRowWideHtml(it, many) {
  const { g, step } = it;
  const more = step.links.length - 2;
  const open = `data-course="${escHtml(it.code)}" data-focus="${escHtml(g.week)}"`;
  return `
    <li class="pl-row ${it.done ? 'is-done' : ''}" style="--c:${courseOf(it.code).hex}">
      ${tickHtml(g, it.key, `Week ${weekNum(g.week)} ${step.kind} done`)}
      <button type="button" class="pl-main" ${open}>
        <b>${many ? `<i class="pl-code">${escHtml(shortName(it.code))}</i>` : ''}Week ${weekNum(g.week)} ${step.kind.toLowerCase()}</b>
        <span dir="auto">${escHtml(step.title)}</span>
      </button>
      <span class="pl-links">${step.links.slice(0, 2).map((l) => `<a class="bt" ${linkAttrs(l.url)}>${icon(l.icon)}<span dir="auto">${escHtml(shortLabel(l))}</span></a>`).join('')}${more > 0 ? `<button type="button" class="bt" ${open} aria-label="${more} more in week ${weekNum(g.week)}">+${more}</button>` : ''}</span>
    </li>`;
}

// "ملخص المحاضرة الأولى (Summary of Lec 1)" is too long for a button in a row: what kind of file it is
function shortLabel(l) {
  const s = l.label;
  if (s.length <= 12) return s;
  return /ملخص|summar/i.test(s) ? 'Summary' : /حل|solution|solved|answer/i.test(s) ? 'Solution' : /فيديو|video|youtube|بلاي/i.test(s) ? 'Video' : /assign|أسايمنت|اسايمنت/i.test(s) ? 'Assignment' : /sheet|شيت/i.test(s) ? 'Sheet' : /slides|سلايد/i.test(s) ? 'Slides' : /reference|مرجع/i.test(s) ? 'Reference' : 'File';
}

// Steps of one day, a week at a time: "Week 4", or "Week 4 sheet" when it is only that.
// The course is named when it is not the one those days are for.
function dayStepsHtml(items, cls, code) {
  const weeks = [];
  items.forEach((it) => {
    const last = weeks[weeks.length - 1];
    if (last && last.code === it.code && last.week === it.week) last.keys.push(it.key); else weeks.push({ code: it.code, week: it.week, keys: [it.key], done: it.done });
  });
  return weeks.map((w) => `<button type="button" class="${cls} ${w.done ? 'is-done' : ''}" style="--c:${courseOf(w.code).hex}" data-course="${escHtml(w.code)}" data-focus="${escHtml(w.week)}"
      aria-label="${escHtml(`${shortName(w.code)} week ${weekNum(w.week)}`)}"><i></i><span>${w.code === code ? 'Week' : `${escHtml(shortName(w.code))} week`} ${weekNum(w.week)}${w.keys.length > 1 ? '' : ` ${w.keys[0]}`}</span></button>`).join('');
}

function nextDaysHtml() {
  const days = planAhead().slice(0, 7);
  if (!days.length) return '';
  const forExam = (d) => (examsAhead(d).find((f) => f.from > d) || {}).code;
  return `
    <section class="nd">
      <h3 class="grp-h">Next days</h3>
      <ol class="ag">${days.map((d) => (d.exam ? agRowHtml({
        color: courseOf(d.exam.code).hex, when: agDate(d.date), title: `${courseOf(d.exam.code).name} final`, sub: `${fxRange(d.exam)}${d.exam.room ? ` · ${escHtml(d.exam.room)}` : ''}`,
        attrs: `data-course="${escHtml(d.exam.code)}"`, cls: 'is-exam'
      }) : `
        <li style="--c:${d.items.length ? courseOf(d.items[0].code).hex : 'var(--fill-2)'}"><div>${agDate(d.date)}<i class="ag-bar"></i>
          <span class="ag-t">${d.items.length ? `<span class="nd-s">${dayStepsHtml(d.items, 'nd-w', forExam(d.date))}</span>` : '<small>Nothing new. Go over what you have done.</small>'}</span></div></li>`)).join('')}</ol>
    </section>`;
}

/* ---------- Study: every course with its weeks, in columns ---------- */

function studyWideHtml() {
  const now = new Date();
  return `<div class="sw">${studyOrder().map((code) => {
    const p = courseProgress(code);
    const f = courseFinal(code);
    const over = f && f.to <= now;
    const days = f && !over ? fxDayGap(now, f.from) : null;
    const when = over ? 'Exam done' : days === null || days > 60 ? '' : days <= 0 ? 'Final today' : days === 1 ? 'Final tomorrow' : `Final in ${days} days`;
    const weeks = courseWeeks(code).map((g) => {
      const keys = weekKeys(g);
      return `
        <li><button type="button" data-course="${escHtml(code)}" data-focus="${escHtml(g.week)}">
          <span class="sw-n">${weekNum(g.week) || '·'}</span>
          <span class="sw-t" dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</span>
          <span class="sw-d" role="img" aria-label="${weekCount(g).done} of ${keys.length} done">${keys.map((k) => `<i class="${stepDone(g, k) ? 'is-on' : ''}"></i>`).join('')}</span></button></li>`;
    }).join('');
    return `
      <section class="sw-c ${over ? 'is-over' : ''}" style="--c:${courseOf(code).hex}">
        <button type="button" class="sw-h" data-course="${escHtml(code)}">
          <i class="ag-bar"></i><span><b>${escHtml(courseOf(code).name)}</b><small>${[code, when].filter(Boolean).join(' · ')}</small></span>
          ${p.total ? `<em>${p.done} of ${p.total}</em>` : ''}
        </button>
        ${weeks ? `<ol>${weeks}</ol>` : '<p class="pl-msg" dir="rtl">لسه مفيش أسابيع مضافة.</p>'}
      </section>`;
  }).join('')}</div>`;
}

/* ---------- Finals: the weeks of the exams as a calendar, with what to study on each day ---------- */

function finalsWideHtml(st) {
  const now = new Date();
  const first = fxDayStart(st.list[0].from);
  const start = new Date(first.getFullYear(), first.getMonth(), first.getDate() - first.getDay());   // that week's Sunday
  const weeks = Math.floor(fxDayGap(start, st.list[st.list.length - 1].from) / 7) + 1;
  const steps = {};
  if (finalsTakeover()) {
    const plan = !st.list.some((f) => f.to > now && fxDayGap(planNow(), f.from) <= 0) && todaysPlan();   // nothing new before an exam
    if (plan) steps[planDayKey(planNow())] = plan.items;
    planAhead().forEach((d) => { steps[planDayKey(d.date)] = d.items; });
  }
  let run = '';   // the exam the days before are for
  const cells = Array.from({ length: weeks * 7 }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const f = st.list.find((x) => fxDayGap(x.from, d) === 0);
    const before = f || d < first ? null : st.list.find((x) => x.from > d);
    const past = f ? f.to <= now : fxDayGap(now, d) < 0;
    const opens = before && (run !== before.id);   // the first day of it says how many there are
    run = before ? before.id : '';
    const free = opens ? fxStudyDays(st.list[st.list.indexOf(before) - 1], before) : 0;
    const items = steps[planDayKey(d)] || [];
    const cls = [f && 'has-exam', before && 'is-study', opens && 'is-first', fxDayGap(now, d) === 0 && 'is-today', past && 'is-past', !f && !before && 'is-out'].filter(Boolean).join(' ');
    const date = `<span class="fc-n"><b>${d.getDate()}</b>${i === 0 || d.getDate() === 1 ? ` ${fxPart(d, { month: 'short' })}` : ''}</span>`;
    return `
      <li class="${cls}" ${f || before ? `style="--c:${courseOf((f || before).code).hex}"` : ''}>
        ${date}
        ${f ? `<button type="button" class="fc-x" data-course="${escHtml(f.code)}" aria-label="${escHtml(`${courseOf(f.code).name} final, ${fxDate(f.from)}, ${fxRange(f)}`)}"><b>${escHtml(shortName(f.code))}</b><span>${fxRange(f)}</span>${f.room ? `<span>${escHtml(f.room)}</span>` : ''}</button>` : ''}
        ${before ? `<span class="fc-run">${opens ? `<span>${free === 1 ? '1 study day' : `${free} days for ${escHtml(shortName(before.code))}`}</span>` : ''}</span>` : ''}
        ${items.length ? `<span class="fc-steps">${dayStepsHtml(items, 'fc-s', before && before.code)}</span>` : ''}
      </li>`;
  }).join('');
  return `
    <div class="fc" style="--weeks:${weeks}">
      <div class="fc-head" aria-hidden="true">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<span>${d}</span>`).join('')}</div>
      <ol class="fc-grid" aria-label="The days of the exams">${cells}</ol>
    </div>`;
}

function finalsRailHtml() {
  const now = new Date();
  const st = finalsState(now);
  if (!st.list.length) return '';
  return `
    <section><h3 class="grp-h">Exams<span>${st.done} of ${st.list.length} done</span></h3>
      <ol class="ag is-exams">${st.list.map((f, i) => {
        const p = courseProgress(f.code);
        const done = f.to <= now;
        const live = !done && now >= f.from;
        const free = i && !done ? fxStudyDays(st.list[i - 1], f) : null;
        return `
        <li class="${done ? 'is-past' : ''} ${st.next && st.next.id === f.id ? 'is-next' : ''}" id="fx-${escHtml(f.id)}" style="--c:${courseOf(f.code).hex}">
          <div>${agDate(f.from)}<i class="ag-bar"></i>
            <span class="ag-t">
              <button type="button" class="fx-open" data-course="${escHtml(f.code)}">${escHtml(courseOf(f.code).name)}</button>
              <small>${escHtml(f.code)}${f.marks ? ` · ${escHtml(f.marks)} marks` : ''}</small>
              <small>${fxRange(f)}${free === null ? '' : ` · <span class="${free <= 1 ? 'is-tight' : ''}">${fxDaysText(free)}</span>`}</small>
              ${f.room ? `<button type="button" class="fx-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}${escHtml(f.room)}</button>` : ''}
              ${f.note ? `<small dir="auto">${escHtml(f.note)}</small>` : ''}
              ${p.total && !done ? progressHtml(p) : ''}
            </span>
            ${done ? icon('check') : `<em class="${live ? 'is-live' : ''}">${live ? 'Now' : daysTo(now, f.from)}</em>`}</div>
        </li>`;
      }).join('')}</ol>
    </section>`;
}

/* ---------- A course: a bar with its exam and its parts, then one part at a time ---------- */

const courseParts = (code) => {
  const x = courseLinks(code);
  return [courseWeeks(code).length && ['weeks', 'Weeks'], ['files', x.videos.length ? 'Files and videos' : 'Files'], ['about', x.tips.length ? 'Tips and grades' : 'Grades']].filter(Boolean);
};

function courseTopHtml(code) {
  const now = new Date();
  const p = courseProgress(code);
  const f = courseFinal(code);
  const over = f && f.to <= now;
  const w = f && !over ? finalsWhen(f, now) : null;
  const when = !f ? '' : over ? 'Exam done' : w.live ? 'Exam now' : fxDayGap(now, f.from) <= 0 ? 'Final today' : fxDayGap(now, f.from) === 1 ? 'Final tomorrow' : `Final in ${w.big} days`;
  return `
    <div class="ct" id="cxHero">
      <div class="ct-tabs" role="tablist" aria-label="Parts of the course">${courseParts(code).map(([k, title]) => `
        <button type="button" role="tab" aria-selected="${k === courseTab}" ${k === courseTab ? '' : 'tabindex="-1"'} data-part-tab="${k}" onclick="setCourseTab('${k}')">${title}</button>`).join('')}</div>
      <div class="ct-facts">
        ${f ? `<span><b>${when}</b> ${fxDate(f.from)} · ${fxRange(f)}</span>` : ''}
        ${f && f.room && !over ? `<button type="button" class="fx-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}${escHtml(f.room)}</button>` : ''}
        ${p.total ? progressHtml(p) : ''}
      </div>
    </div>`;
}

function courseWideHtml(code) {
  const weeks = courseWeeks(code);
  const x = courseLinks(code);
  const parts = courseParts(code).map(([k]) => k);
  if (courseTab === 'tips') courseTab = 'about';   // on a phone they are two parts
  if (!parts.includes(courseTab)) courseTab = parts[0];
  const part = (id, title, rows, cls) => (rows ? `<section class="cf-s ${cls || ''}" id="cx-${id}"><h3 class="grp-h">${title}</h3><div class="grp-card">${rows}</div></section>` : '');
  const body = {
    weeks: () => weeksWideHtml(weeks),
    files: () => `
      <div class="cf">
        <div>${part('files', 'Drive', courseFiles(code).map((l) => linkRow({ url: l.url, title: l.label }, l.icon, 'var(--accent)')).join('') + x.social.map((l) => linkRow(l, 'users', '#34C759')).join(''))}
          ${part('tools', 'Practice and tools', courseTools(code))}</div>
        ${part('links', 'Links', x.files.map((l) => linkRow(l, 'doc', '#8E8E93')).join(''), x.files.length > 10 ? 'is-long' : '')}
        ${part('videos', 'Videos', x.videos.map((l) => linkRow(l, 'play', '#FF3B30')).join(''))}
      </div>`,
    about: () => `
      <div class="cf is-text">
        ${part('tips', 'Tips from the batch', x.tips.length ? linesHtml(x.tips) : '')}
        <div>${part('grades', `Grades${x.hours ? `<span>${escHtml(x.hours)}</span>` : ''}`, x.grading.length ? linesHtml(x.grading) : '')}
          ${part('tasks', 'Quizzes and assignments', courseTasks(code).length ? `<ol class="ag">${courseTasks(code).map((t) => taskLineHtml(t)).join('')}</ol>` : '')}</div>
      </div>`
  };
  return `<div class="co" style="--c:${courseOf(code).hex}">${courseTopHtml(code)}<div class="co-body" data-part="${courseTab}">${body[courseTab]()}</div></div>`;
}

/* ---------- The weeks: down the side, the one picked beside them ---------- */

function weeksWideHtml(weeks) {
  const open = weeks.find((g) => courseOpen.has(g.week)) || weeks[0];
  courseOpen = new Set([...courseOpen].filter((k) => !weeks.some((g) => g.week === k)));   // one at a time
  courseOpen.add(open.week);
  const w = weekParts(open);
  return `
    <div class="wv sp">
      <div class="wv-list sp-list" role="tablist" aria-orientation="vertical" aria-label="Weeks">${weeks.map((g) => {
        const n = weekCount(g);
        const on = g === open;
        return `
        <button type="button" role="tab" aria-selected="${on}" ${on ? '' : 'tabindex="-1"'} aria-controls="wvBody" class="wv-wk ${n.total && n.done === n.total ? 'is-done' : ''}" data-wk="${escHtml(g.week)}" data-wv>
          <span class="cx-n" aria-hidden="true"><b>${weekNum(g.week) || '·'}</b>${icon('check')}</span>
          <span class="cx-wt"><span dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</span></span>
          <span class="cx-wc">${n.done}/${n.total}</span>
        </button>`;
      }).join('')}
        <p class="grp-note">الأسابيع اللي اتضافت لحد Week ${Math.max(...weeks.map((g) => weekNum(g.week)))}. راجع على منهج الدكتور إن مفيش حاجة ناقصة.</p>
      </div>
      <div class="wv-body sp-body" id="wvBody" role="tabpanel" aria-label="${escHtml(weekName(open))}" data-wk="${escHtml(open.week)}">
        <h2 class="wv-t"><small>${escHtml(weekName(open))}</small><span dir="auto">${escHtml(topicOf(open.lectures) || plainTitle(open.sheet) || weekName(open))}</span></h2>
        <div class="wv-cols ${w.videos ? '' : 'is-one'}"><div>${w.steps}${w.reads}</div>${w.videos || w.notes ? `<div>${w.notes}${w.videos}</div>` : ''}</div>
      </div>
    </div>`;
}

function pickWeek(week, focus) {
  const weeks = courseWeeks(selectedCourse);
  weeks.forEach((g) => courseOpen.delete(g.week));
  courseOpen.add(week);
  const box = document.querySelector('.wv');
  const scroll = box.querySelector('.wv-list').scrollTop;
  box.outerHTML = weeksWideHtml(weeks);
  const list = document.querySelector('.wv-list');
  list.scrollTop = scroll;
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (focus) list.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  const week = e.target.closest('[data-wv]');
  if (week) pickWeek(week.dataset.wk, true);
});
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest && e.target.closest('[data-wv]');
  if (!tab || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const all = [...tab.parentElement.children];
  const to = { ArrowDown: all.indexOf(tab) + 1, ArrowUp: all.indexOf(tab) - 1, Home: 0, End: all.length - 1 }[e.key];
  if (all[to]) pickWeek(all[to].dataset.wk, true);
});
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest && e.target.closest('[data-part-tab]');
  if (!tab || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const to = tab[e.key === 'ArrowRight' ? 'nextElementSibling' : 'previousElementSibling'];
  if (!to) return;
  setCourseTab(to.dataset.partTab);
  document.querySelector(`[data-part-tab="${courseTab}"]`).focus({ preventScroll: true });
});

/* ---------- Tasks: the list down the side, the one picked beside it ---------- */

function taskTopHtml(t) {
  const d = taskDue(t);
  const p = getQuizProgressById(t.id);
  const over = taskIsOver(t);
  const missed = t.countdown && t.countdown.isPassed;
  const { name, topic } = taskName(t);
  const kind = taskKind(t);
  return `
    <div class="td-top" id="tkHero">
      <h2 class="wv-t"><small>${escHtml([courseOf(t.code).name, kind].join(' · '))}</small><span dir="auto">${escHtml(topic && !name.includes(topic) ? `${name}: ${topic}` : name)}</span></h2>
      <div class="ct-facts">
        ${d ? `<span><b>${t.isDone ? 'Done' : missed ? 'Over' : daysTo(new Date(), d)}</b> ${fxDate(d)} · ${fxClock(d)}</span>` : ''}
        ${t.room ? `<button type="button" class="fx-room" data-room="${escHtml(t.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span dir="auto">${escHtml(t.room)}</span></button>` : ''}
        ${p.total && !over ? progressHtml(p) : ''}
        ${over ? (t.isDone && !missed ? `<button type="button" class="bt" data-task-finish="${escHtml(t.id)}">Not done after all</button>` : '')
          : `<button type="button" class="bt is-main" data-task-finish="${escHtml(t.id)}">${icon('check')}<span>${/assignment|take-home/i.test(t.type || '') ? 'I handed it in' : 'I’m done with it'}</span></button>`}
      </div>
    </div>`;
}

function renderTasksWide(t) {
  const box = document.getElementById('viewContainer');
  const { coming, past } = taskLists();
  const parts = t ? taskParts(t) : [];
  const know = t ? taskKnowHtml(t) : '';
  const row = (x) => taskLineHtml(x, !!t && x.id === t.id);
  const old = box.querySelector('.sp-list');
  const scroll = old ? old.scrollTop : 0;
  box.innerHTML = `
    <div class="sp td" style="--c:${t ? courseOf(t.code).hex : 'var(--accent)'}">
      <div class="sp-list">
        <h3 class="grp-h">Coming up</h3>
        ${coming.length ? `<ol class="ag">${coming.map(row).join('')}</ol>` : `<p class="tk-none">${icon('check')}Nothing due</p>`}
        ${past.length ? `<h3 class="grp-h">Past<span>${past.length}</span></h3><ol class="ag">${past.map(row).join('')}</ol>` : ''}
      </div>
      <div class="sp-body">${t ? `
        ${taskTopHtml(t)}
        <div class="wv-cols ${parts.length ? '' : 'is-one'}">
          ${parts.length ? `<div class="tk-list">${taskPartsHtml(t, parts)}</div>` : ''}
          <div>${know ? `<section><h3 class="grp-h">Good to know</h3><ul class="cx-notes">${know}</ul></section>` : ''}
            <section><h3 class="grp-h">Files</h3><div class="grp-card">${taskFilesHtml(t, parts)}</div></section></div>
        </div>` : '<div class="tk-clear"><b>Not here any more</b></div>'}
      </div>
    </div>`;
  box.querySelector('.sp-list').scrollTop = scroll;
}

/* ---------- Settings ---------- */

document.getElementById('sbSet').addEventListener('click', () => openSettings(document.getElementById('sbSettings').hidden));
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.sb-foot')) openSettings(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openSettings(false); });
document.getElementById('sbDynamics').addEventListener('change', (e) => setDynamicsSlot(e.target.value));
