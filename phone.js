/* ==========================================================================
   A phone, and anything under 1024px: every screen arranged to fit one hand and
   one look. The computer's arrangement is in desktop.js; the styles are in phone.css.
   Loads before ui.js, which boots the app; nothing here runs until then.
   ========================================================================== */

/* ---------- Pieces ---------- */

const phDays = (now, d) => { const n = fxDayGap(now, d); return n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : `${n} days`; };
const phRing = (p, size) => `<span class="cx-ring" role="img" aria-label="${p.done} of ${p.total} done">${ringHtml(p.pct, size)}<b>${p.done}/${p.total}</b></span>`;

/* ---------- Today ---------- */

// The next exam on one line, and straight to the parts of its course
function phoneExamHtml(st) {
  const f = st.next;
  const w = finalsWhen(f);
  const p = courseProgress(f.code);
  const x = courseLinks(f.code);
  const today = w.live || fxDayGap(new Date(), f.from) <= 0;   // too late to count lectures
  const code = escHtml(f.code);
  const go = (ic, text, focus) => `<button type="button" data-course="${code}" data-focus="${focus}">${icon(ic)}<span>${text}</span></button>`;
  const ways = [   // the first four it has, three beside a long hall name
    f.room && `<button type="button" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span>${escHtml(f.room)}</span></button>`,
    courseWeeks(f.code).length && go('list', 'Weeks', 'weeks'),
    canPractise(f) && `<button type="button" onclick="openMarketingQuizArenaModal(null, 'all')">${icon('target')}<span>Practice</span></button>`,
    go('folder', 'Files', 'files'),
    x.tips.length && go('sparkle', 'Tips', 'tips'),
    x.grading.length && go('clipboard', 'Grades', 'grades')
  ].filter(Boolean).slice(0, f.room && f.room.length > 9 ? 3 : 4).join('');
  return `
    <article class="px" style="--c:${courseOf(f.code).hex}">
      <button type="button" class="px-main" data-course="${code}">
        <span class="px-big"><b>${w.big}</b><small>${w.unit}</small></span>
        <span class="px-t">
          <small class="${w.live ? 'is-live' : ''}">${w.live ? 'Exam now' : today ? 'Exam today' : 'Next exam'}</small>
          <b>${escHtml(shortName(f.code))}</b>
          <span>${fxDate(f.from)} · ${fxClock(f.from)}${f.marks ? `<span class="is-extra"> · ${escHtml(f.marks)} marks</span>` : ''}</span>
        </span>
        ${p.total && !today ? phRing(p, 44) : icon('chevron', 'chev')}
      </button>
      ${w.live ? `<div class="now-bar" role="progressbar" aria-label="Exam time" aria-valuenow="${w.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${w.pct}%"></i></div>` : ''}
      <div class="px-go">${ways}</div>
    </article>`;
}

// The exams after it, side by side
function phoneAheadHtml(st) {
  const ahead = st.list.slice(st.list.indexOf(st.next) + 1);
  return ahead.length ? `
    <div class="pa" role="group" aria-label="The exams after it">${ahead.map((f) => {
      const p = courseProgress(f.code);
      return `
        <button type="button" style="--c:${courseOf(f.code).hex}" data-course="${escHtml(f.code)}" aria-label="${escHtml(`${courseOf(f.code).name}, ${fxDate(f.from)}, ${p.done} of ${p.total} done`)}">
          <small>${fxPart(f.from, { weekday: 'short' })} ${f.from.getDate()}</small>
          <b>${escHtml(shortName(f.code))}</b>
          <i><i style="width:${p.pct}%"></i></i>
        </button>`;
    }).join('')}</div>` : '';
}

// The class that is on, or the next one
function phoneNowHtml(st) {
  if (st.kind === 'live' || st.kind === 'next') {
    const { s } = st;
    const live = st.kind === 'live';
    const w = live ? { n: st.left, u: 'min left' } : fmtWait(st.wait);
    return `
      <article class="px" style="--c:${courseOf(s.code).hex}">
        <div class="px-main">
          <button type="button" class="px-t" onclick="${classClick(s)}">
            <small class="${live ? 'is-live' : ''}">${live ? 'Live now' : 'Up next'}</small>
            <b>${escHtml(shortName(s.code))}</b>
            <span>${classTime(s)} · ${escHtml(classKind(s))}</span>
          </button>
          ${s.room ? `<button type="button" class="px-room" onclick="showRoomDetails('${escHtml(s.room)}')" aria-label="Room ${escHtml(s.room)}">${icon('pin')}<span>${escHtml(s.room)}</span></button>` : ''}
          <span class="px-big"><b>${w.n}</b><small>${w.u}</small></span>
        </div>
        ${live ? `<div class="now-bar" role="progressbar" aria-label="Class time" aria-valuenow="${st.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${st.pct}%"></i></div>` : ''}
      </article>`;
  }
  const [title, sub] = {
    pre: [`${st.days} days to go`, 'The term starts on 19 September.'],
    weekend: ['No classes today', 'The week starts on Sunday.'],
    free: ['Nothing on today', 'No classes for your section.'],
    done: ['Classes are over for today', '']
  }[st.kind];
  const n = st.next;
  return `
    <article class="px is-quiet">
      <div class="px-main"><span class="px-t"><b>${title}</b>
        <span>${n ? `${n.inDays === 1 ? 'Tomorrow' : n.day.full} ${TIME_STARTS[n.s.start]} · ${escHtml(shortName(n.s.code))}` : sub}</span></span></div>
    </article>`;
}

// The nearest quiz or assignment, on one line. Nothing due takes no room.
function phoneDueHtml() {
  const t = nextTask();
  if (!t) return '';
  const cd = getExactCountdown(t);
  return `
    <button type="button" class="pd ${cd.isUrgent ? 'is-urgent' : ''}" style="--c:${courseOf(t.code).hex}" data-task-open="${escHtml(t.id)}">
      <i></i><span dir="auto">${escHtml(plainTitle(t.title))}</span><b>${escHtml(cd.text.trim().split(' ').slice(0, 2).join(' '))}</b>${icon('chevron', 'chev')}
    </button>`;
}

// The newest lecture and sheet of every course, a line for each
function phoneWorkHtml(all) {
  return all.length ? `
    <section class="pl pl-week" id="weekWork">
      ${weekWorkTitle()}
      <div class="grp-card"><ul class="pl-list">${all.flatMap(({ code, g, steps }) => steps.map((step) => planRowHtml({ code, g, step, key: step.key, done: stepDone(g, step.key) }, true))).join('')}</ul></div>
    </section>` : '';
}

function phoneDeckHtml(finals) {
  if (finals.phase === 'done') return finalsDoneHtml(finals);
  if (finals.phase === 'exams') return phoneExamHtml(finals) + phoneAheadHtml(finals);
  if (finals.phase === 'soon') return phoneExamHtml(finals) + phoneDueHtml();
  return phoneNowHtml(getTodayState()) + phoneDueHtml();
}

/* ---------- Finals: every exam on one screen ---------- */

function phoneFinalsHtml(st) {
  const now = new Date();
  const tool = (ic, title, onclick) => `<button type="button" onclick="${onclick}">${icon(ic)}<span>${title}</span></button>`;
  return `
    <ol class="grp-card pf">${st.list.map((f, i) => {
      const done = f.to <= now;
      const live = !done && now >= f.from;
      const next = !done && st.next && st.next.id === f.id;
      const free = i && !done ? fxStudyDays(st.list[i - 1], f) : null;
      const p = courseProgress(f.code);
      return `
      <li class="${done ? 'is-done' : ''} ${next ? 'is-next' : ''}" id="fx-${escHtml(f.id)}" style="--c:${courseOf(f.code).hex}">
        ${fxDateBlock(f.from)}
        <div class="pf-t">
          <button type="button" class="fx-open" onclick="openCourse('${escHtml(f.code)}')" aria-label="${escHtml(`${courseOf(f.code).name}, ${fxDate(f.from)}`)}">${escHtml(shortName(f.code))}${live ? '<em class="is-live">Now</em>' : next ? `<em>${phDays(now, f.from)}</em>` : ''}</button>
          <small>${fxClock(f.from)}<span class="is-extra"> – ${fxClock(f.to)}</span>${free === null ? '' : ` · <span class="${free <= 1 ? 'fx-tight' : ''}">${fxDaysText(free)}</span>`}</small>
          ${f.room ? `<button type="button" class="fx-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}${escHtml(f.room)}</button>` : ''}
          ${f.note ? `<small dir="auto">${escHtml(f.note)}</small>` : ''}
        </div>
        ${done ? `<span class="cx-overic">${icon('check')}</span>` : p.total ? phRing(p, 40) : ''}
      </li>`;
    }).join('')}</ol>
    <div class="pb">${tool('calendarPlus', 'Add to calendar', 'exportFinalsToCalendar()')}${tool('link', 'Share', 'shareFinals(this)')}</div>
    <p class="grp-note">«Study days» يعني الأيام الفاضية قبل الامتحان.</p>`;
}

/* ---------- Study: the six courses, then everything else, as tiles ---------- */

function phoneStudyHtml() {
  const now = new Date();
  const tile = (ic, title, color, open) => `<${open.href ? `a ${linkAttrs(open.href)}` : open.page ? `a href="${open.page}"` : `button type="button" onclick="${open.run}"`} style="--ic:${color}"><i>${icon(ic)}</i><span>${title}</span></${open.run ? 'button' : 'a'}>`;
  return `
    <button type="button" class="find-field js-find">${icon('search')}<span>Lectures, sheets, rooms</span></button>
    <div class="ps">${studyOrder().map((code) => {
      const p = courseProgress(code);
      const f = courseFinal(code);
      const over = f && f.to <= now;
      const days = f && !over ? fxDayGap(now, f.from) : null;
      const when = over ? 'Exam done' : days === null || days > 60 ? code : days <= 0 ? 'Final today' : days === 1 ? 'Final tomorrow' : `Final in ${days} days`;
      return `
        <button type="button" class="ps-c ${over ? 'is-over' : ''}" style="--c:${courseOf(code).hex}" data-course="${escHtml(code)}" aria-label="${escHtml(`${courseOf(code).name}, ${when}`)}">
          <span class="ps-top"><span class="cx-mark" aria-hidden="true">${escHtml(code.split(' ')[0])}</span>${over ? `<span class="cx-overic">${icon('check')}</span>` : p.total ? phRing(p, 40) : ''}</span>
          <b>${escHtml(shortName(code))}</b><small>${when}</small>
        </button>`;
    }).join('')}</div>
    <nav class="pt" aria-label="Everything else">
      ${tile('sparkle', 'SolidWorks', '#34C759', { run: 'openCad()' })}
      ${tile('target', 'Test bank', '#FF2D55', { run: "openMarketingQuizArenaModal(null, 'all')" })}
      ${tile('cap', 'Midterms', '#5856D6', { page: 'midterms.html' })}
      ${tile('folder', 'Batch 30', '#0A84FF', { href: MAIN_SEMESTER_DRIVE })}
      ${tile('archive', 'Batch 29', '#8E8E93', { href: ARCHIVE_BATCH29_DRIVE })}
    </nav>`;
}

/* ---------- The course page: a card, then one part at a time ---------- */

let courseTab = '';   // the part on show
const COURSE_PARTS = { tips: 'tips', links: 'files', videos: 'files', files: 'files', grades: 'about', tasks: 'about', about: 'about' };   // a week, or anything else: the weeks

function setCourseTab(tab) {
  triggerHaptic('light');
  courseTab = tab;
  if (deskMq.matches) { renderCourseScreen(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
  // From half way down a long part, the next one starts at its top, with the tabs still in place
  const at = window.scrollY;
  const top = document.getElementById('cxHero').getBoundingClientRect().bottom + at - document.getElementById('pageHead').offsetHeight;
  renderCourseScreen();
  window.scrollTo({ top: Math.min(at, Math.max(0, top)), behavior: 'instant' });
}

function phoneCourseCardHtml(code, still) {
  const p = courseProgress(code);
  const f = courseFinal(code);
  const now = new Date();
  const over = !!f && f.to <= now;
  const w = f && !over ? finalsWhen(f, now) : null;
  const line = over ? `The exam was on ${fxDate(f.from)}` : f ? `${fxDate(f.from)} · ${fxRange(f)}` : p.total ? `${p.done} of ${p.total} done` : 'No weeks added yet';
  const title = over ? 'This one is behind you' : w ? (w.live ? 'Exam now' : fxDayGap(now, f.from) <= 0 ? 'Final today' : `Final in ${w.big} ${w.unit}`) : 'This term';
  let step = '';
  if (!over && p.next) {
    const { g, key } = p.next;
    const s = weekSteps(g).find((x) => x.key === key);
    step = `
      <div class="px-step">
        ${tickHtml(g, key, `${weekName(g).split(' · ')[0]} ${s.kind} done`)}
        <span class="pl-t"><b>${escHtml(weekName(g).split(' · ')[0])} · ${s.kind}</b><small dir="auto">${escHtml(s.title)}</small></span>
        ${s.main ? `<a class="px-open" ${linkAttrs(s.main.url)}>${icon(s.main.icon)}<span>${{ slides: 'Slides', mic: 'Listen', check: 'Solution' }[s.main.icon] || 'Open'}</span></a>` : ''}
      </div>`;
  } else if (!over && p.total) {
    const exams = courseFiles(code).find((l) => l.label === 'Past exams');
    step = `<div class="px-step is-all">${icon('check')}<span class="pl-t"><b>Every week here is done</b></span>${exams ? `<a class="px-open" ${linkAttrs(exams.url)}>${icon('exam')}<span>Past exams</span></a>` : ''}</div>`;
  }
  return `
    <article class="px pc-card ${still ? 'is-still' : ''} ${over ? 'is-over' : ''}" id="cxHero" style="--c:${courseOf(code).hex}">
      <div class="px-main">
        <span class="px-t"><b>${title}</b><span>${line}</span></span>
        ${p.total ? phRing(p, 44) : ''}
      </div>
      ${f && f.room && !over ? `<div class="px-go"><button type="button" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span>${escHtml(f.room)}</span></button></div>` : ''}
      ${step}
    </article>`;
}

function phoneCourseHtml(code) {
  const c = courseOf(code);
  const weeks = courseWeeks(code);
  const x = courseLinks(code);
  const tools = courseTools(code);
  const tasks = courseTasks(code);
  const staff = COURSES[code].instructor || '';
  const has = [weeks.length && ['weeks', 'Weeks'], ['files', 'Files'], x.tips.length && ['tips', 'Tips'], ['about', 'About']].filter(Boolean);
  if (!has.some(([k]) => k === courseTab)) courseTab = has[0][0];
  const part = (id, title, rows) => (rows ? `<section class="pc-part" id="cx-${id}">${title ? `<h3 class="grp-h">${title}</h3>` : ''}<div class="grp-card">${rows}</div></section>` : '');

  const parts = {
    weeks: () => `
      <ol class="cx-weeks">${weeks.map(weekHtml).join('')}</ol>
      <p class="grp-note">الأسابيع اللي اتضافت على الموقع لحد Week ${Math.max(...weeks.map((g) => weekNum(g.week)))}. راجع على منهج الدكتور إن مفيش حاجة ناقصة.</p>`,
    files: () => part('tools', '', tools)
      + part('files', '', courseFiles(code).map((l) => linkRow({ url: l.url, title: l.label }, l.icon, 'var(--accent)')).join('') + x.social.map((l) => linkRow(l, 'users', '#34C759')).join(''))
      + part('links', 'Links', x.files.map((l) => linkRow(l, 'doc', '#8E8E93')).join(''))
      + part('videos', 'Videos', x.videos.map((l) => linkRow(l, 'play', '#FF3B30')).join('')),
    tips: () => `<section class="pc-part" id="cx-tips"><div class="grp-card pad cx-tips is-open">${linesHtml(x.tips)}</div></section>`,
    about: () => `
      <section class="pc-part"><div class="grp-card pc-who"><b>${escHtml(c.name)}</b><span>${escHtml([code, staff, x.hours].filter(Boolean).join(' · '))}</span></div></section>`
      + part('grades', 'Grades', x.grading.length ? `<div class="pc-lines">${linesHtml(x.grading)}</div>` : '')
      + part('tasks', 'Quizzes and assignments', tasks.map(courseTaskRow).join(''))
      + part('share', '', rowHtml({ icon: 'link', color: '#8E8E93', title: 'Share this page', onclick: 'shareCourse(this)' }))
  };
  return `
    <div class="cx pc" style="--c:${c.hex}">
      ${phoneCourseCardHtml(code)}
      <div class="pc-tabs">${segHtml(has, courseTab, 'setCourseTab')}</div>
      <div class="pc-body" data-part="${courseTab}">${parts[courseTab]()}</div>
    </div>`;
}

/* ---------- SolidWorks: one sheet at a time ---------- */

let cadTab = '';
function setCadTab(tab) { triggerHaptic('light'); cadTab = tab; renderCadScreen(); window.scrollTo({ top: 0, behavior: 'instant' }); }

function phoneCadHtml(focus) {
  const sheets = SOLIDWORKS_HUB_DATA;
  if (focus) cadTab = focus.startsWith('key-') ? 'lab' : focus.replace(/^cad-/, '');
  const at = sheets.find((s) => s.id === cadTab);
  if (!at && cadTab !== 'lab') { cadTab = sheets.length ? sheets[0].id : 'lab'; return phoneCadHtml(); }
  return `
    <div class="cx cad" style="--c:${courseOf('MDP G111').hex}">
      <div class="pc-tabs">${segHtml([...sheets.map((s) => [s.id, escHtml(s.sheetNum)]), ['lab', 'Lab']], cadTab, 'setCadTab')}</div>
      ${at ? cadSheetHtml(at) : cadLabHtml()}
    </div>`;
}
