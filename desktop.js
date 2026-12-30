/* ==========================================================================
   A computer (1024px and up): the sidebar holds every way to get around, and the
   screens have two or three columns. The styles are in desktop.css.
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
  if (el.drawn === html) return;
  const stops = () => [...el.querySelectorAll('button, a')];
  const at = stops().indexOf(document.activeElement);
  el.innerHTML = el.drawn = html;
  if (at >= 0 && stops()[at]) stops()[at].focus({ preventScroll: true });
}

function renderSidebar() {
  const now = new Date();
  const season = ['soon', 'exams'].includes(finalsState(now).phase);
  drawIn(document.getElementById('sbCourses'), studyOrder().map((code) => {
    const c = courseOf(code);
    const f = season ? courseFinal(code) : null;
    const days = f ? fxDayGap(now, f.from) : null;
    const over = f && f.to <= now;
    const end = !f ? '' : over ? icon('check') : days <= 0 ? 'today' : `${days}d`;
    const says = !f ? '' : over ? ', exam done' : days <= 0 ? ', final today' : `, final in ${days} ${days === 1 ? 'day' : 'days'}`;
    const on = activeView === 'course' && selectedCourse === code;
    return `
      <button type="button" class="sb-item ${on ? 'active' : ''} ${over ? 'is-over' : ''}" style="--c:${c.hex}" data-course="${escHtml(code)}"
        title="${escHtml(`${c.name} · ${code}`)}" aria-label="${escHtml(`${c.name}, ${code}${says}`)}" ${on ? 'aria-current="page"' : ''}>
        <i class="sb-dot"></i><span>${escHtml(shortName(code))}</span><span class="sb-when">${end}</span></button>`;
  }).join(''));

  const go = (ic, title, onclick, on) => `<button type="button" class="sb-item ${on ? 'active' : ''}" onclick="${onclick}" ${on ? 'aria-current="page"' : ''}>${icon(ic)}<span>${title}</span></button>`;
  const link = (ic, title, url) => `<a class="sb-item" ${linkAttrs(url)}>${icon(ic)}<span>${title}</span>${icon('out', 'sb-out')}</a>`;
  drawIn(document.getElementById('sbLibrary'), [
    go('sparkle', 'SolidWorks', 'openCad()', activeView === 'cad'),
    go('target', 'Test bank', "openMarketingQuizArenaModal(null, 'all')"),
    `<a class="sb-item" href="midterms.html">${icon('cap')}<span>Midterms</span></a>`,
    link('folder', 'Batch 30 drive', MAIN_SEMESTER_DRIVE),
    link('archive', 'Batch 29 archive', ARCHIVE_BATCH29_DRIVE),
    canInstallApp() ? go('phone', 'Install the app', 'installApp()') : ''
  ].join(''));

  const slot = document.getElementById('sbDynamics');
  drawIn(slot, dynSlotItems().map(([k, label]) => `<option value="${k}">${label}</option>`).join(''));
  slot.value = selectedDynamicsSlot || 'none';
}

/* ---------- What a screen can do, at the end of its title ---------- */

function renderTools() {
  const tool = (ic, title, onclick) => `<button type="button" class="ph-tool" onclick="${onclick}">${icon(ic)}<span>${title}</span></button>`;
  const tools = {
    week: () => tool('calendarPlus', 'Add to calendar', 'exportToCalendar()') + tool('printer', 'Print', 'printTimetable()'),
    finals: () => tool('calendarPlus', 'Add to calendar', 'exportFinalsToCalendar()') + tool('link', 'Share', 'shareFinals(this)'),
    course: () => tool('link', 'Share', 'shareCourse(this)')
  }[activeView];
  const list = weekMode === 'list';
  const look = activeView === 'week' && phoneWeekMq.matches   // a phone: the timetable, or one list per day
    ? `<button type="button" class="round-btn" onclick="setWeekMode('${list ? 'grid' : 'list'}')" aria-label="${list ? 'Show as a timetable' : 'Show as a list'}">${icon(list ? 'grid' : 'list')}</button>` : '';
  drawIn(document.getElementById('phTools'), !deskMq.matches ? look : tools ? tools() : '');
}

/* ---------- The column beside Today and Tasks ---------- */

let railView = '';
function renderRail() {
  const rail = document.getElementById('rail');
  const view = deskMq.matches && ['day', 'tasks'].includes(activeView) ? activeView : '';
  if (view === 'tasks') {
    if (railView !== view) startCalendar();
    drawIn(rail, `<section><h3 class="grp-h">Calendar</h3><div id="railCal">${calendarHtml()}</div></section>`);
  } else drawIn(rail, view ? todayRailHtml() : '');
  railView = view;
  rail.hidden = !view;
  document.body.classList.toggle('has-rail', !!view);
}

function todayRailHtml() {
  const now = new Date();
  const st = finalsState(now);
  const due = realTasks().filter((t) => !taskIsOver(t)).sort(sortByDeadline);
  const ahead = st.list.filter((f) => f.to > now);
  const card = (title, note, rows) => `<section><h3 class="grp-h">${title}${note ? `<span>${note}</span>` : ''}</h3><ol class="grp-card fx-mini">${rows}</ol></section>`;

  const exams = ahead.length && fxDayGap(now, ahead[0].from) <= 30 ? card('Exams', st.done ? `${st.done} of ${st.list.length} done` : '', ahead.map((f) => {
    const before = st.list[st.list.indexOf(f) - 1];
    const free = before ? fxStudyDays(before, f) : null;
    const p = courseProgress(f.code);
    return `
      <li style="--c:${courseOf(f.code).hex}">
        <button type="button" data-course="${escHtml(f.code)}">
          ${fxDateBlock(f.from)}
          <span class="row-t"><span>${escHtml(shortName(f.code))}</span><small>${fxClock(f.from)}${free === null ? '' : ` · <span class="${free <= 1 ? 'fx-tight' : ''}">${fxDaysText(free)}</span>`}</small></span>
          ${p.total ? `<span class="cx-ring" role="img" aria-label="${p.done} of ${p.total} done">${ringHtml(p.pct, 40)}<b>${p.done}/${p.total}</b></span>` : ''}
        </button>
      </li>`;
  }).join('')) : '';
  const tasks = due.length ? card('Due', '', due.slice(0, 6).map(taskRowHtml).join(''))
    : finalsTakeover() ? '' : `<section><h3 class="grp-h">Due</h3><div class="grp-card"><p class="pl-msg" dir="rtl">مفيش كويزات ولا تسليمات جاية.</p></div></section>`;
  const news = unreadNotices().slice(0, 3);
  const notices = news.length ? card('New notices', '', news.map((n) => `
      <li><button type="button" onclick="openNotice('${escHtml(n.id)}')"><span class="row-t"><span dir="auto">${escHtml(noticeText(n.title))}</span><small>${escHtml([n.date, noticeText(n.tag)].filter(Boolean).join(' · '))}</small></span><span class="row-end">${icon('chevron', 'chev')}</span></button></li>`).join('')) : '';
  return notices + (finalsTakeover() ? exams + tasks + (st.next ? courseFilesHtml(st.next.code) : '') : tasks + exams);
}

/* ---------- Today: the next exam's course, or this week's work while classes are on ---------- */

function courseTipsHtml(code) {
  const { tips } = courseLinks(code);
  return tips.length ? `
    <section><h3 class="grp-h">${escHtml(shortName(code))} tips from the batch</h3>
      <div class="grp-card pad cx-tips">${linesHtml(tips)}<button type="button" class="cx-more" data-more>Read all</button></div>
    </section>` : '';
}

function courseFilesHtml(code) {
  const x = courseLinks(code);
  const to = (ic, title, sub, focus) => rowHtml({ icon: ic, color: 'var(--accent)', title, sub, onclick: `openCourse('${escHtml(code)}', '${focus}')` });
  return `
    <section><h3 class="grp-h">${escHtml(shortName(code))} files</h3>
      <div class="grp-card">
        ${courseFiles(code).map((l) => linkRow({ url: l.url, title: l.label, sub: 'Google Drive' }, l.icon, 'var(--accent)')).join('')}
        ${x.files.length ? to('link', 'All links', plural(x.files.length, 'file and link').replace('file and links', 'files and links'), 'links') : ''}
        ${x.videos.length ? to('play', 'Video playlists', plural(x.videos.length, 'playlist'), 'videos') : ''}
        ${x.grading.length ? to('clipboard', 'Grades', x.hours || 'How the marks are split', 'grades') : ''}
      </div>
    </section>`;
}

// The newest lecture and sheet of every course, to tick as they are studied
function weekWork() {
  const week = calculateActualAcademicWeek();
  return Object.keys(COURSES).flatMap((code) => {
    const g = courseWeeks(code).filter((w) => weekNum(w.week) <= week).pop();
    return g ? weekSteps(g).map((step) => ({ code, g, step, key: step.key, done: stepDone(g, step.key) })) : [];
  });
}
function weekWorkHtml() {
  const all = weekWork();
  return all.length ? `
    <section class="pl pl-week" id="weekWork">
      <h3 class="grp-h">Newest in every course<span>${all.filter((x) => x.done).length}/${all.length}</span></h3>
      <div class="grp-card"><ul class="pl-list">${all.map((x) => planRowHtml(x, true)).join('')}</ul></div>
    </section>` : '';
}
function updateWeekWork() {
  const box = document.getElementById('weekWork');
  if (!box) return;
  const all = weekWork();
  all.forEach((x) => {
    const b = box.querySelector(`[data-tick="${x.key}"][data-week="${CSS.escape(x.g.week)}"][data-code="${CSS.escape(x.code)}"]`);
    if (!b) return;
    b.classList.toggle('is-on', x.done);
    b.setAttribute('aria-checked', String(x.done));
    b.closest('.pl-row').classList.toggle('is-done', x.done);
  });
  box.querySelector('.grp-h > span').textContent = `${all.filter((x) => x.done).length}/${all.length}`;
}

/* ---------- Study: every course with its weeks ---------- */

function studyWideHtml() {
  const now = new Date();
  return `<div class="sw">${studyOrder().map((code) => {
    const c = courseOf(code);
    const p = courseProgress(code);
    const f = courseFinal(code);
    const over = f && f.to <= now;
    const days = f && !over ? fxDayGap(now, f.from) : null;
    const when = over ? 'Exam done' : days === null || days > 60 ? '' : days <= 0 ? 'Final today' : days === 1 ? 'Final tomorrow' : `Final in ${days} days`;
    const weeks = courseWeeks(code).map((g) => {
      const n = weekCount(g);
      return `
        <li class="${n.total && n.done === n.total ? 'is-done' : ''}"><button type="button" data-course="${escHtml(code)}" data-focus="${escHtml(g.week)}">
          <span class="cx-n" aria-hidden="true"><b>${weekNum(g.week) || '·'}</b>${icon('check')}</span>
          <span class="sw-t" dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</span><span class="cx-wc">${n.done}/${n.total}</span></button></li>`;
    }).join('');
    return `
      <section class="grp-card sw-c ${over ? 'is-over' : ''}" style="--c:${c.hex}">
        <button type="button" class="sw-h" data-course="${escHtml(code)}">
          <span class="cx-ct"><b>${escHtml(c.name)}</b><small>${[code, when].filter(Boolean).join(' · ')}</small></span>
          ${over ? `<span class="cx-overic">${icon('check')}</span>` : p.total ? `<span class="cx-ring" role="img" aria-label="${p.done} of ${p.total} done">${ringHtml(p.pct, 44)}<b>${p.done}/${p.total}</b></span>` : ''}
        </button>
        ${weeks ? `<ol>${weeks}</ol>` : '<p class="pl-msg" dir="rtl">لسه مفيش أسابيع مضافة.</p>'}
      </section>`;
  }).join('')}</div>`;
}

/* ---------- Finals: every day from the first exam to the last, then a line per exam ---------- */

function finalsWideHtml(st) {
  const now = new Date();
  const first = fxDayStart(st.list[0].from);
  const count = fxDayGap(first, st.list[st.list.length - 1].from) + 1;
  const days = Array.from({ length: count }, (_, i) => {
    const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i);
    const f = st.list.find((x) => fxDayGap(x.from, d) === 0);
    const cls = [f && 'has-exam', fxDayGap(now, d) === 0 && 'is-today', (f ? f.to <= now : fxDayGap(now, d) < 0) && 'is-past'].filter(Boolean).join(' ');
    const date = `<small>${fxPart(d, { weekday: 'short' })}</small><b>${d.getDate()}</b>`;
    return f
      ? `<li class="${cls}" style="--c:${courseOf(f.code).hex}"><button type="button" data-course="${escHtml(f.code)}" aria-label="${escHtml(`${courseOf(f.code).name}, ${fxDate(f.from)}`)}">${date}<em>${escHtml(shortName(f.code))}</em></button></li>`
      : `<li class="${cls}">${date}</li>`;
  }).join('');

  // A day with an exam is wider: it has the course's name
  const cols = Array.from({ length: count }, (_, i) => (st.list.some((x) => fxDayGap(first, x.from) === i) ? 'minmax(0, 1.75fr)' : 'minmax(0, 1fr)')).join(' ');

  const rows = st.list.map((f, i) => {
    const c = courseOf(f.code);
    const p = courseProgress(f.code);
    const done = f.to <= now;
    const next = !done && st.next && st.next.id === f.id;
    const w = done ? null : finalsWhen(f, now);
    const free = i ? fxStudyDays(st.list[i - 1], f) : null;
    return `
      <li class="ft-row ${done ? 'is-done' : ''} ${next ? 'is-next' : ''}" id="fx-${escHtml(f.id)}" style="--c:${c.hex}">
        ${fxDateBlock(f.from)}
        <span class="ft-name"><button type="button" class="fx-open" data-course="${escHtml(f.code)}">${escHtml(c.name)}</button><small>${escHtml(f.code)}${f.note ? ` · <span dir="auto">${escHtml(f.note)}</span>` : ''}</small></span>
        <span class="ft-time"><b>${fxRange(f)}</b>${f.room ? `<button type="button" class="fx-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}${escHtml(f.room)}</button>` : `<small>${f.marks ? `${escHtml(f.marks)} marks` : ''}</small>`}</span>
        <span class="ft-free ${free !== null && free <= 1 ? 'fx-tight' : ''}">${free === null ? '' : `${fxDaysText(free)} before`}</span>
        <span class="ft-prog">${p.total && !done ? `<i><i style="width:${p.pct}%"></i></i><small>${p.done} of ${p.total} revised</small>` : ''}</span>
        <span class="ft-when">${done ? `${icon('check')}Done` : w.live ? '<em class="fx-tag is-live">Now</em>' : `<b>${w.big}</b> ${w.unit}`}</span>
      </li>`;
  }).join('');

  return `
    <ol class="fs" style="grid-template-columns:${cols}" aria-label="The exam days">${days}</ol>
    <ol class="ft" style="--rows:${st.list.length}">${rows}</ol>`;
}

/* ---------- A course: its weeks down the side, the one picked beside them ---------- */

function weeksWideHtml(weeks) {
  const open = weeks.find((g) => courseOpen.has(g.week)) || weeks[0];
  courseOpen = new Set([...courseOpen].filter((k) => !weeks.some((g) => g.week === k)));   // one at a time
  courseOpen.add(open.week);
  return `
    <div class="wv">
      <div class="wv-list" role="tablist" aria-orientation="vertical" aria-label="Weeks">${weeks.map((g) => {
        const n = weekCount(g);
        const on = g === open;
        return `
        <button type="button" role="tab" aria-selected="${on}" ${on ? '' : 'tabindex="-1"'} aria-controls="wvBody" class="wv-wk ${n.total && n.done === n.total ? 'is-done' : ''}" data-wk="${escHtml(g.week)}" data-wv>
          <span class="cx-n" aria-hidden="true"><b>${weekNum(g.week) || '·'}</b>${icon('check')}</span>
          <span class="cx-wt"><span dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</span></span>
          <span class="cx-wc">${n.done}/${n.total}</span>
        </button>`;
      }).join('')}</div>
      <div class="wv-body" id="wvBody" role="tabpanel" aria-label="${escHtml(weekName(open))}" data-wk="${escHtml(open.week)}">
        <h4 class="wv-t"><span dir="auto">${escHtml(topicOf(open.lectures) || plainTitle(open.sheet) || weekName(open))}</span><small>${escHtml(weekName(open))}</small></h4>
        ${weekBodyHtml(open)}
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
document.getElementById('sbDynamics').addEventListener('change', (e) => setDynamicsSlot(e.target.value));
