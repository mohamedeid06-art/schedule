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
    finals: () => tool('calendarPlus', 'Add to calendar', 'exportFinalsToCalendar()') + tool('link', 'Share', 'shareFinals(this)')
  }[activeView];
  drawIn(document.getElementById('phTools'), deskMq.matches && tools ? tools() : '');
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

/* ---------- A course: a cover in its colour picks what the rest of the window shows ---------- */

// Besides the weeks there is one more page, "about": the tips, the grades and the quizzes
const ABOUT = ['tips', 'grades', 'tasks'];
const aboutOpen = () => courseOpen.has('about') || !courseWeeks(selectedCourse).length;
const openWeek = () => courseWeeks(selectedCourse).find((g) => courseOpen.has(g.week)) || currentWeek(selectedCourse);

// The tile behind a week's number, and black or white on it: a dark colour goes a bit darker, so white reads well
function tileColours(hex) {
  const [r, g, b] = (hex.match(/\w\w/g) || []).map((x) => (parseInt(x, 16) / 255) ** 2.2);
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.25 ? `--tile:${hex};--on:#000` : `--tile:color-mix(in srgb, ${hex} 84%, #000);--on:#fff`;
}

function coverTopHtml(code) {
  const c = courseOf(code);
  const p = courseProgress(code);
  const f = courseFinal(code);
  const now = new Date();
  const over = !!f && f.to <= now;
  const w = f && !over ? finalsWhen(f, now) : null;
  const plan = planLineFor(code);
  const staff = /staff/i.test(c.instructor || '') ? '' : c.instructor;
  return `
    <div class="cv-top" id="cxHero">
      <div class="cv-id"><span>${escHtml(code)}</span><button type="button" class="cv-share" onclick="shareCourse(this)">${icon('link')}<span>Share</span></button></div>
      <h1>${escHtml(c.name)}</h1>
      ${staff ? `<p class="cv-staff">${escHtml(staff)}</p>` : ''}
      ${w ? `
        <div class="cv-when"><b>${w.big}</b><span>${w.live ? `${w.unit}<small>Exam now, until ${fxClock(f.to)}</small>` : `${w.unit} to the final<small>${fxDate(f.from)} · ${fxRange(f)}</small>`}</span></div>
        ${f.room ? `<button type="button" class="cv-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span>${escHtml(f.room)}</span></button>` : ''}` : over ? `
        <div class="cv-when is-over">${icon('check')}<span>Exam done<small>It was on ${fxDate(f.from)}</small></span></div>` : ''}
      ${p.total && !over ? `
        <div class="cv-bar" role="progressbar" aria-label="Weeks done" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p.pct}%"></i></div>
        <p class="cv-pace">${p.done} of ${p.total} done${plan ? ` · ${plan}` : ''}</p>` : ''}
    </div>`;
}

function coverNavHtml(code) {
  const weeks = courseWeeks(code);
  const about = aboutOpen();
  const open = about ? null : openWeek();
  const drive = courseFiles(code).pop();
  const line = (ic, title, end) => `${icon(ic)}<span>${title}</span>${end}`;
  return `
    <nav class="cv-nav" id="cvNav" aria-label="${escHtml(courseOf(code).name)}">
      ${weeks.length ? `<div class="cv-weeks">${weeks.map((g) => {
        const n = weekCount(g);
        return `
        <button type="button" class="cv-i ${n.total && n.done === n.total ? 'is-done' : ''}" data-wk="${escHtml(g.week)}" data-cv-week ${g === open ? 'aria-current="true"' : ''}>
          <span class="cx-n" aria-hidden="true"><b>${weekNum(g.week) || '·'}</b>${icon('check')}</span>
          <span class="cv-t" dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</span>
          <em class="cx-wc">${n.done}/${n.total}</em>
        </button>`;
      }).join('')}</div>` : ''}
      <div class="cv-links">
        <a class="cv-i" ${linkAttrs(drive.url)}>${line('folder', drive.label === 'Course folder' ? 'Course drive' : drive.label, icon('out', 'cv-out'))}</a>
        ${courseTools(code).filter((t) => t.onclick).map((t) => `<button type="button" class="cv-i" onclick="${escHtml(t.onclick)}">${line(t.icon, t.title, icon('chevron', 'cv-out'))}</button>`).join('')}
        <button type="button" class="cv-i" data-cv="about" ${about ? 'aria-current="true"' : ''}>${line('clipboard', 'Tips and grades', '')}</button>
      </div>
    </nav>`;
}

// "Summary" says enough on a button, unless two of them would say the same
function shortLabels(links) {
  const short = (l) => l.icon === 'pencil' && /sheet|شيت/i.test(l.label) ? 'Sheet'
    : /\b(?:assignment|part|reference|test bank)\b|أساي?من|المرجع/i.test(l.label) ? l.label
    : /solution|solved|(?:^|\s)(?:ال)?حل(?:\s|$)/i.test(l.label) ? 'Solution'
    : /summary|ملخص/i.test(l.label) ? 'Summary' : l.label;
  const all = links.map(short);
  return links.map((l, i) => ({ ...l, label: all.filter((s) => s === all[i]).length > 1 ? l.label : all[i] }));
}

function weekHeadHtml(g) {
  const weeks = courseWeeks(g.code);
  const n = weekCount(g);
  const f = courseFinal(g.code);
  const next = courseProgress(g.code).next;
  const after = weeks[weeks.indexOf(g) + 1];
  const upNext = next && next.g === g && !(f && f.to <= new Date());
  return `
    <header class="cv-h" id="cvHead">
      <span class="cv-n" aria-hidden="true">${weekNum(g.week) || '·'}</span>
      <div><small>${upNext ? 'Next up · ' : ''}${escHtml(weekName(g))}</small><h2 dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</h2></div>
      ${n.total && n.done === n.total && after ? `<button type="button" class="cv-next" data-cv-week data-wk="${escHtml(after.week)}">${escHtml(weekName(after).split(' · ')[0])}${icon('chevron')}</button>` : ''}
    </header>`;
}

function updateWeekHead() {
  const head = document.getElementById('cvHead');
  if (head) head.outerHTML = weekHeadHtml(openWeek());
}

function weekWideHtml(g) {
  const reads = weekReads(g);
  const videos = [
    ...(g.lecture_videos || []).map((v) => ({ ...v, tick: '' })),
    ...(g.playlists || []).map((v, i) => ({ ...v, tick: tickHtml(g, 'v' + i, 'Watched') }))
  ];
  const chips = (links, main) => `<div class="cx-chips">${shortLabels(links).map((l, i) => `<a class="cx-chip ${main && i === 0 ? 'is-main' : ''}" ${linkAttrs(l.url)} title="${escHtml(links[i].label)}">${icon(l.icon)}<span dir="auto">${escHtml(l.label)}</span></a>`).join('')}</div>`;
  const note = (t) => `<p class="cx-note" dir="${dirOf(t)}">${escHtml(plainTitle(t))}</p>`;
  const steps = weekSteps(g).map((s) => `
    <div class="cx-step ${stepDone(g, s.key) ? 'is-done' : ''}" data-step="${s.key}">
      ${tickHtml(g, s.key, `${s.kind} done`)}
      <div class="cx-sb">
        <b>${s.kind}</b>
        ${s.key === 'sheet' ? `<p class="cx-title" dir="auto">${escHtml(s.title)}</p>` : ''}
        ${s.links.length ? chips(s.links, true) : ''}
        ${s.note ? note(s.note) : ''}
      </div>
    </div>`).join('');
  const side = videos.length ? `
    <h3>Videos</h3>
    ${g.practice ? note(g.practice) : ''}
    <div class="cx-vids">${videos.map((v) => `
      <div class="cx-vrow">
        <a class="cx-vid" ${linkAttrs(v.url)}>${icon('play')}<span dir="auto">${escHtml(plainTitle(v.title))}${v.note ? `<small dir="auto">${escHtml(plainTitle(v.note))}</small>` : ''}</span></a>
        ${v.tick}
      </div>`).join('')}</div>` : g.practice ? `<h3>Practice</h3>${note(g.practice)}` : '';
  return `
    <article class="cv-card cv-week" data-wk="${escHtml(g.week)}">
      ${weekHeadHtml(g)}
      ${weekNotesHtml(g)}
      <div class="cv-two ${side ? '' : 'is-flat'}">
        <div class="cv-steps">${steps}${reads.length ? `<div class="cv-reads"><h3>Summaries</h3>${chips(reads)}</div>` : ''}</div>
        ${side ? `<div class="cv-vids">${side}</div>` : ''}
      </div>
    </article>`;
}

// What the course has that no week does: a book, a form, a whole playlist
function courseExtras(code) {
  const x = courseLinks(code);
  const inWeeks = courseWeeks(code).flatMap((g) => [...weekSteps(g).flatMap((s) => s.links), ...weekReads(g), ...(g.lecture_videos || []), ...(g.playlists || [])]);
  const files = courseFiles(code);
  const as = (list, ic) => list.map((l) => ({ url: l.url, title: plainTitle(l.title || l.label), icon: l.icon || ic }));
  return uniqueLinks([
    ...as(files.slice(0, -1), 'folder'), ...as(courseTools(code).filter((t) => t.url), 'grid'),
    ...as(x.files, 'doc'), ...as(x.videos, 'play'), ...as(x.social, 'users')
  ], new Set([files[files.length - 1], ...inWeeks].map((l) => linkId(l.url))));
}

function tipsWideHtml(tips) {
  const rtl = tips.filter((t) => dirOf(t) === 'rtl').length * 2 >= tips.length;
  return `<div class="cv-card cv-tips" dir="${rtl ? 'rtl' : 'ltr'}">${linesHtml(tips)}</div>`;
}

// "40 درجة فاينال" is a number and what it is for
function gradesWideHtml(lines) {
  const parts = lines.map((l) => /^(\d+)\s*درج(?:ة|ات)\s+(.+)$/.exec(plainTitle(l)));
  if (!parts.every(Boolean)) return `<div class="cv-card cv-pad">${linesHtml(lines)}</div>`;
  const most = Math.max(...parts.map((m) => +m[1]));
  return `<ul class="cv-card cv-marks" dir="rtl">${parts.map((m) => `<li><b>${m[1]}</b><span>${escHtml(m[2])}<i style="width:${Math.round(m[1] / most * 100)}%"></i></span></li>`).join('')}</ul>`;
}

function coursePageHtml(code) {
  const x = courseLinks(code);
  const weeks = courseWeeks(code);
  const about = aboutOpen();
  const extras = about && weeks.length ? [] : courseExtras(code);
  const tasks = about ? courseTasks(code) : [];
  const part = (id, title, body) => `<section class="cv-sec" id="cx-${id}"><h2 class="cv-st">${title}</h2>${body}</section>`;
  return `
    ${about ? '' : weekWideHtml(openWeek())}
    ${extras.length ? part('links', 'More for this course', `<div class="cv-tiles">${extras.map((l) => `
      <a class="cv-tile" ${linkAttrs(l.url)} title="${escHtml(l.title)}">${icon(l.icon)}<span dir="auto">${escHtml(l.title)}</span></a>`).join('')}</div>`) : ''}
    ${x.tips.length ? part('tips', 'Tips from the batch', tipsWideHtml(x.tips)) : ''}
    ${about ? `<div class="cv-pair">
      ${x.grading.length ? part('grades', `Grades${x.hours ? `<small>${escHtml(x.hours)}</small>` : ''}`, gradesWideHtml(x.grading)) : ''}
      ${tasks.length ? part('tasks', 'Quizzes and assignments', `<div class="cv-card">${courseTaskRows(tasks)}</div>`) : ''}
    </div>` : ''}
    ${weeks.length ? about ? '' : `<p class="grp-note">${weeksSoFar(weeks)}</p>` : '<p class="grp-note">No weeks added yet</p>'}`;
}

function renderCourseWide(box, code) {
  const focus = courseFocus;
  courseFocus = '';
  const c = courseOf(code);
  const week = courseWeeks(code).find((g) => g.week === focus);
  if (week) keepOpen(focus);
  else if (ABOUT.includes(focus)) courseOpen.add('about');
  else if (focus) courseOpen.delete('about');
  if (courseWeeks(code).length) courseOpen.add(openWeek().week);   // the same week stays on show once it is ticked
  box.innerHTML = `
    <div class="cv" style="--c:${c.hex};${tileColours(c.hex)}">
      <div class="cv-side">${coverTopHtml(code)}${coverNavHtml(code)}</div>
      <div class="cv-main" id="cvMain">${coursePageHtml(code)}</div>
    </div>`;
  showPicked();
  const part = !week && focus && document.getElementById('cx-' + (focus === 'videos' ? 'links' : focus));
  if (part) requestAnimationFrame(() => part.scrollIntoView({ block: 'nearest' }));
}

// One thing on show at a time: a week, or the page of tips and grades
function keepOpen(id) {
  if (id !== 'about') courseWeeks(selectedCourse).forEach((g) => courseOpen.delete(g.week));
  courseOpen.delete('about');
  courseOpen.add(id);
}

// With many weeks the list scrolls on its own: keep the one picked in sight
function showPicked() {
  const on = document.querySelector('.cv-weeks [aria-current]');
  if (on) on.scrollIntoView({ block: 'nearest' });
}

function pickFromCover(id) {
  keepOpen(id);
  const list = document.querySelector('.cv-weeks');
  const scroll = list ? list.scrollTop : 0;
  document.getElementById('cvNav').outerHTML = coverNavHtml(selectedCourse);
  document.getElementById('cvMain').innerHTML = coursePageHtml(selectedCourse);
  if (list) document.querySelector('.cv-weeks').scrollTop = scroll;
  window.scrollTo({ top: 0, behavior: 'instant' });
  showPicked();
  document.querySelector('.cv-nav [aria-current]').focus({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-cv-week], [data-cv]');
  if (pick) pickFromCover(pick.dataset.cv || pick.dataset.wk);
});
document.addEventListener('keydown', (e) => {
  const at = e.target.closest && e.target.closest('.cv-weeks [data-cv-week]');
  if (!at || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const all = [...at.parentElement.children];
  const to = { ArrowDown: all.indexOf(at) + 1, ArrowUp: all.indexOf(at) - 1, Home: 0, End: all.length - 1 }[e.key];
  if (all[to]) pickFromCover(all[to].dataset.wk);
});
document.getElementById('sbDynamics').addEventListener('change', (e) => setDynamicsSlot(e.target.value));
