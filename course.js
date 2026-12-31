/* ==========================================================================
   Study: the list of courses (#study) and one page per course
   (#course/epe-g113, or #course/epe-g113/week-6 for one of its weeks).
   A course page holds everything about it: the final, the weeks to tick off,
   practice, files, videos, tips and past quizzes.
   Loads after finals.js and before ui.js; nothing here runs until the app boots.
   ========================================================================== */

let selectedCourse = null;    // the course on screen
let courseFocus = '';         // what to bring into view once it renders: "Week 6", "links", "tips"
let courseOpen = new Set();   // the week and list panels left open, so a re-render keeps them

const courseSlug = (code) => String(code).toLowerCase().replace(/[^a-z0-9]+/g, '-');
const courseFromSlug = (slug) => Object.keys(COURSES).find((c) => courseSlug(c) === slug) || null;

// Titles come from the teams with an emoji in front; the page has its own icons
const plainTitle = (s) => String(s || '').replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '').trim();
// "Study Guide for Lecture 3: Circuit Analysis" → "Circuit Analysis"
const topicOf = (s) => plainTitle(s)
  .replace(/^(?:study|weekly) guide for lecture [\d\s&]+[:|]\s*/i, '')
  .replace(/^lecture\s+\d+\s*:\s*/i, '');
const weekName = (g) => plainTitle(g.week_label || g.week).replace(/\bweek\s*0*(\d+)/i, 'Week $1').replace(/\s*•\s*/g, ' · ');
const textLines = (s) => String(s || '').split('\n').map((l) => l.replace(/^\s*[•\-]\s*/, '').trim()).filter(Boolean);
// Which way a sentence runs: an Arabic one often starts with an English name, so the first letter doesn't tell.
// Two long English names can outweigh an Arabic sentence in letters, so more Arabic words is enough too.
const dirOf = (text) => {
  const count = (re) => (String(text).match(re) || []).length;
  return count(/[\u0620-\u064a]/g) * 1.5 > count(/[a-z]/gi) || count(/[\u0620-\u064a]+/g) > count(/[a-z]+/gi) ? 'rtl' : 'ltr';
};
const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

// The same Drive file or folder is linked with different endings
function linkId(url) {
  const u = String(url || '');
  const m = /\/(?:folders|d)\/([-\w]{15,})/.exec(u);
  return m ? m[1] + ((/[#&?]gid=(\d+)/.exec(u) || [])[1] || '') : u.replace(/[?&](?:usp|si|feature)=[^&#]*/g, '');
}

function uniqueLinks(list, seen = new Set()) {
  return (list || []).filter((l) => {
    const id = l && l.url ? linkId(l.url) : '';
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

const linkAttrs = (url) => `href="${escHtml(url)}"${/^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : ''}`;

/* ---------- Progress ----------
   Kept per week in guideProgress (app.js): { lecture, sheet, videos: [index] }.
   The lecture and the sheet of each week are what counts. Videos can be ticked
   but don't count: they are different people explaining the same lecture. */

// A week entered twice shows once, as the later one
function courseWeeks(code) {
  const seen = new Set();
  return getSubjectGuides(code).reverse().filter((g) => {
    const id = [g.lectures, g.sheet, g.slides_url].join('|');
    return seen.has(id) ? false : seen.add(id);
  }).reverse();
}

const weekTicks = (g) => guideProgress[`${g.week}|${g.code}`] || {};

function stepDone(g, key) {
  const t = weekTicks(g);
  return key[0] === 'v' ? (t.videos || []).includes(Number(key.slice(1))) : !!t[key];
}

const weekKeys = (g) => [g.lectures && 'lecture', g.sheet && 'sheet'].filter(Boolean);

function courseProgress(code) {
  let done = 0, total = 0, next = null;
  courseWeeks(code).forEach((g) => weekKeys(g).forEach((key) => {
    total++;
    if (stepDone(g, key)) done++;
    else if (!next) next = { g, key };
  }));
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0, next };
}

function toggleCourseStep(code, week, key) {
  triggerHaptic('light');
  const id = `${week}|${code}`;
  const t = guideProgress[id] = { lecture: false, sheet: false, practice: false, review: false, videos: [], ...guideProgress[id] };
  if (key[0] === 'v') {
    const i = Number(key.slice(1));
    t.videos = t.videos.includes(i) ? t.videos.filter((x) => x !== i) : [...t.videos, i];
  } else {
    t[key] = !t[key];
  }
  localStorage.setItem('cufe_guide_progress', JSON.stringify(guideProgress));
  updateCourseTicks();
  refreshPlan();
  const p = courseProgress(code);
  if (key[0] !== 'v' && t[key] && p.total && p.done === p.total && typeof confetti === 'function') {
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.55 }, zIndex: 10050 });
  }
}

function setWeekDone(g) {
  const id = `${g.week}|${g.code}`;
  guideProgress[id] = { practice: false, review: false, videos: [], ...guideProgress[id], lecture: true, sheet: true };
  localStorage.setItem('cufe_guide_progress', JSON.stringify(guideProgress));
}

// The finals used to have a revision list with ticks of its own. Move them, once,
// to the week each one belongs to.
function moveOldRevisionTicks() {
  if (localStorage.getItem('cufe_ticks_merged_v1')) return;
  finalsList().forEach((f) => {
    const old = quizChecklistState[f.id];
    if (!old) return;
    getSubjectGuides(f.code).forEach((g) => {
      const wk = String(g.week || '').replace(/\s+/g, '');
      const videos = (g.playlists || []).map((_, i) => i).filter((i) => old[`vid-${wk}-${i}`]);
      const t = weekTicks(g);
      const lecture = !!(t.lecture || old[`lec-${wk}`]);
      const sheet = !!(t.sheet || old[`sht-${wk}`]);
      if (!lecture && !sheet && !videos.length) return;
      guideProgress[`${g.week}|${g.code}`] = { practice: false, review: false, ...t, lecture, sheet, videos: [...new Set([...(t.videos || []), ...videos])] };
    });
  });
  localStorage.setItem('cufe_guide_progress', JSON.stringify(guideProgress));
  localStorage.setItem('cufe_ticks_merged_v1', '1');
}

/* ---------- What a course has ---------- */

function weekSteps(g) {
  const extra = (list) => (list || []).map((p) => ({ url: p.url, label: plainTitle(p.text), icon: 'link' }));
  const step = (key, kind, title, note, links) => {
    const own = uniqueLinks(links);
    return { key, kind, title, note, links: own, main: own[0] };
  };
  return [
    g.lectures && step('lecture', 'Lecture', topicOf(g.lectures), g.slides_note, [
      { url: g.slides_url, label: 'Slides', icon: 'slides' },
      { url: g.recordings_url, label: 'Recording', icon: 'mic' },
      { url: g.attendance_notes_url, label: 'Class notes', icon: 'pencil' },
      ...extra(g.lecture_extra_pills)
    ]),
    g.sheet && step('sheet', 'Sheet', plainTitle(g.sheet), g.sheet_note, [
      { url: g.sheet_url, label: plainTitle(g.sheet_label) || 'Sheet', icon: 'pencil' },
      { url: g.solution_url, label: plainTitle(g.solution_label) || 'Solution', icon: 'check' },
      { url: g.reference_url, label: 'Reference', icon: 'book' },
      ...extra(g.sheet_extra_pills)
    ])
  ].filter(Boolean);
}

// Slides, Sheets and Past exams only when the course has its own: most of them
// were set to the whole batch drive, which is not what the button says.
function courseFiles(code) {
  const d = (typeof DRIVE_DATA !== 'undefined' && DRIVE_DATA[code]) || {};
  const all = linkId(MAIN_SEMESTER_DRIVE);
  const own = (url) => url && linkId(url) !== all;
  const folder = own(d.folder) ? [{ url: d.folder, label: 'Course folder', icon: 'folder' }] : [{ url: MAIN_SEMESTER_DRIVE, label: 'Batch drive', icon: 'folder' }];
  const rest = [{ url: d.lectures, label: 'Slides', icon: 'slides' }, { url: d.sheets, label: 'Sheets', icon: 'pencil' }, { url: d.exams, label: 'Past exams', icon: 'exam' }];
  return [...uniqueLinks(rest.filter((l) => own(l.url)), new Set(folder.map((l) => linkId(l.url)))), ...folder];
}

function courseLinks(code) {
  const custom = (typeof COURSE_CUSTOM_LINKS !== 'undefined' && COURSE_CUSTOM_LINKS[code]) || {};
  const cap = (typeof COURSE_CAPSULES !== 'undefined' && COURSE_CAPSULES[code]) || {};
  const real = (l) => l && l.url && !/^javascript:/i.test(l.url);   // those open the test bank, which has a row of its own
  const seen = new Set(courseFiles(code).map((l) => linkId(l.url)));
  return {
    files: uniqueLinks([...(custom.sheets || []), ...(cap.links || [])].filter(real), seen),
    videos: uniqueLinks([...(custom.videos || []), ...(cap.playlists || [])].filter(real)),
    social: uniqueLinks((custom.social || []).filter(real)),
    grading: textLines(cap.grading),
    tips: textLines(cap.tips),
    hours: cap.hours || ''
  };
}

const courseFinal = (code) => finalsList().find((f) => f.code === code) || null;

/* ---------- The course page: top card ---------- */

function courseHeroHtml(code, still) {
  const c = courseOf(code);
  const p = courseProgress(code);
  const f = courseFinal(code);
  const now = new Date();
  const over = !!f && f.to <= now;
  const w = f && !over ? finalsWhen(f, now) : null;
  const days = w ? fxDayGap(now, f.from) : null;
  const pill = !f ? 'This term' : over ? 'Exam done' : w.live ? 'Exam now' : days <= 0 ? 'Final today' : days === 1 ? 'Final tomorrow' : 'Final';
  const files = courseFiles(code);
  const exams = files.find((l) => l.label === 'Past exams');

  let kicker = '', title = '', actions = '';
  if (over) {
    title = 'This one is behind you';
  } else if (p.next) {
    const { g, key } = p.next;
    const s = weekSteps(g).find((x) => x.key === key);
    kicker = `Next · ${weekName(g).split(' · ')[0]} ${s.kind.toLowerCase()}`;
    title = s.title;
    actions = `
      ${s.main ? `<a class="now-room now-cta" ${linkAttrs(s.main.url)}>${icon(s.main.icon)}<span>Open ${{ slides: 'slides', mic: 'recording', check: 'solution' }[s.main.icon] || s.kind.toLowerCase()}</span></a>` : ''}
      <button type="button" class="now-ghost" data-tick="${key}" data-week="${escHtml(g.week)}" data-code="${escHtml(code)}">${icon('check')}<span>Mark done</span></button>`;
  } else if (p.total) {
    kicker = 'Nothing left to tick';
    title = 'Every week here is done';
    actions = exams ? `<a class="now-room now-cta" ${linkAttrs(exams.url)}>${icon('exam')}<span>Past exams</span></a>` : '';
  } else {
    title = 'No weeks added yet';
    actions = `<a class="now-room now-cta" ${linkAttrs(files[files.length - 1].url)}>${icon('folder')}<span>${files[files.length - 1].label}</span></a>`;
  }
  const plan = planLineFor(code);

  return `
    <article class="now-card fx-hero cx-hero ${still ? 'is-still' : ''} ${over ? 'is-over' : ''}" id="cxHero" style="--c:${c.hex}">
      <div class="now-top">
        <span class="now-pill ${w && w.live ? 'is-live' : ''}">${w && w.live ? '<i class="pulse"></i>' : ''}${pill}</span>
        ${f ? `<span class="now-time">${fxDate(f.from)} · ${fxRange(f)}</span>` : ''}
      </div>
      <div class="now-main">
        <div class="now-text">
          ${kicker ? `<div class="now-code">${escHtml(kicker)}</div>` : ''}
          <h2 class="now-name" dir="auto">${escHtml(title)}</h2>
        </div>
        ${w ? `<div class="now-big"><b>${w.big}</b><span>${w.unit}</span></div>` : ''}
      </div>
      ${p.total && !over ? `
        <div class="now-bar" role="progressbar" aria-label="Weeks done" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p.pct}%"></i></div>
        <p class="cx-pace">${p.done} of ${p.total} done${plan ? ` · ${plan}` : ''}</p>` : ''}
      ${actions || (f && f.room && !over) ? `<div class="now-actions">${actions}${f && f.room && !over ? `<button type="button" class="now-ghost" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span>${escHtml(f.room)}</span></button>` : ''}</div>` : ''}
    </article>`;
}

/* ---------- The course page: weeks ---------- */

function tickHtml(g, key, label) {
  const on = stepDone(g, key);
  return `<button type="button" class="cx-tick ${on ? 'is-on' : ''}" role="checkbox" aria-checked="${on}" aria-label="${escHtml(label)}" data-tick="${key}" data-week="${escHtml(g.week)}" data-code="${escHtml(g.code)}"><i>${icon('check')}</i></button>`;
}

// What to know before starting a week, and what to read besides its slides
function weekNotesHtml(g) {
  const m = g.minutes || {};
  const notes = [
    m.covered && ['Covered', m.covered], m.remaining && ['Not yet', m.remaining], m.the && ['THE', m.the],
    g.status_note && ['', g.status_note],
    ...(g.important_notes || []).map((n) => ['', n])
  ].filter(Boolean);
  return notes.length ? `<ul class="cx-notes cx-how">${notes.map(([k, t]) => `<li dir="${dirOf(t)}">${k ? `<b>${k}:</b> ` : ''}${escHtml(plainTitle(t))}</li>`).join('')}</ul>` : '';
}

const weekReads = (g) => uniqueLinks([...(g.summaries || []), { url: g.summary_url, title: g.summary_title || 'Summary' }],
  new Set(weekSteps(g).flatMap((s) => s.links.map((l) => linkId(l.url))))).map((r) => ({ url: r.url, label: plainTitle(r.title), icon: 'book' }));

const chipHtml = (l, main) => `<a class="cx-chip ${main ? 'is-main' : ''}" ${linkAttrs(l.url)}>${icon(l.icon)}<span dir="auto">${escHtml(l.label)}</span></a>`;

function weekBodyHtml(g) {
  const steps = weekSteps(g).map((s) => `
    <div class="cx-step ${stepDone(g, s.key) ? 'is-done' : ''}" data-step="${s.key}">
      ${tickHtml(g, s.key, `${s.kind} done`)}
      <div class="cx-sb">
        <b>${s.kind}</b>
        ${s.key === 'sheet' ? `<p class="cx-title" dir="auto">${escHtml(s.title)}</p>` : ''}
        ${s.links.length ? `<div class="cx-chips">${s.links.map((l, i) => chipHtml(l, i === 0)).join('')}</div>` : ''}
        ${s.note ? `<p class="cx-note" dir="${dirOf(s.note)}">${escHtml(plainTitle(s.note))}</p>` : ''}
        ${s.key === 'lecture' && (g.lecture_videos || []).length ? `<div class="cx-vids">${g.lecture_videos.map((v) => `
          <a class="cx-vid" ${linkAttrs(v.url)}>${icon('play')}<span dir="auto">${escHtml(plainTitle(v.title))}</span></a>`).join('')}</div>` : ''}
      </div>
    </div>`).join('');

  const videos = (g.playlists || []).length ? `
    <div class="cx-part">
      <h4>Videos</h4>
      ${g.practice ? `<p class="cx-note" dir="${dirOf(g.practice)}">${escHtml(plainTitle(g.practice))}</p>` : ''}
      <div class="cx-vids">${g.playlists.map((v, i) => `
        <div class="cx-vrow">
          <a class="cx-vid" ${linkAttrs(v.url)}>${icon('play')}<span dir="auto">${escHtml(plainTitle(v.title))}${v.note ? `<small dir="auto">${escHtml(plainTitle(v.note))}</small>` : ''}</span></a>
          ${tickHtml(g, 'v' + i, 'Watched')}
        </div>`).join('')}</div>
    </div>` : g.practice ? `<div class="cx-part"><h4>Practice</h4><p class="cx-note" dir="${dirOf(g.practice)}">${escHtml(plainTitle(g.practice))}</p></div>` : '';

  const reads = weekReads(g);

  return `
    ${weekNotesHtml(g)}
    ${steps}
    ${reads.length ? `<div class="cx-part"><h4>Summaries</h4><div class="cx-chips">${reads.map((r) => chipHtml(r)).join('')}</div></div>` : ''}
    ${videos}`;
}

const weekCount = (g) => { const keys = weekKeys(g); return { done: keys.filter((k) => stepDone(g, k)).length, total: keys.length }; };

function weekHtml(g) {
  const n = weekCount(g);
  const num = weekNum(g.week);
  return `
    <li class="cx-wk ${n.total && n.done === n.total ? 'is-done' : ''}" data-wk="${escHtml(g.week)}">
      <details data-panel="${escHtml(g.week)}" ${courseOpen.has(g.week) ? 'open' : ''}>
        <summary>
          <span class="cx-n" aria-hidden="true"><b>${num || '·'}</b>${icon('check')}</span>
          <span class="cx-wt"><span dir="auto">${escHtml(topicOf(g.lectures) || plainTitle(g.sheet) || weekName(g))}</span><small>${escHtml(weekName(g))}</small></span>
          <span class="cx-wc">${n.done}/${n.total}</span>
          ${icon('chevron', 'chev')}
        </summary>
        <div class="cx-wb">${weekBodyHtml(g)}</div>
      </details>
    </li>`;
}

/* ---------- The course page: everything else ---------- */

function linkRow(l, ic, color) {
  return `
    <a class="row" ${linkAttrs(l.url)}>
      <span class="row-ic" style="--ic:${color}">${icon(ic)}</span>
      <span class="row-t"><span dir="auto">${escHtml(plainTitle(l.title || l.label))}</span>${l.sub ? `<small dir="auto">${escHtml(l.sub)}</small>` : ''}</span>
      <span class="row-end">${icon('out')}</span>
    </a>`;
}

function panelHtml(id, ic, color, title, sub, body) {
  return `
    <details class="cx-panel" id="cx-${id}" data-panel="${id}" ${courseOpen.has(id) ? 'open' : ''}>
      <summary class="row">
        <span class="row-ic" style="--ic:${color}">${icon(ic)}</span>
        <span class="row-t"><span>${title}</span><small>${sub}</small></span>
        <span class="row-end">${icon('chevron', 'chev')}</span>
      </summary>
      <div class="cx-pb">${body}</div>
    </details>`;
}

const linesHtml = (lines) => `<ul class="cx-notes">${lines.map((l) => `<li dir="${dirOf(l)}">${escHtml(plainTitle(l))}</li>`).join('')}</ul>`;

function courseTools(code) {
  const tools = [];
  if (code === 'GEN G119') {
    tools.push({ icon: 'target', color: '#FF2D55', title: 'Test bank', sub: 'كل الأسئلة بالشرح، وامتحان تجريبي', onclick: "openMarketingQuizArenaModal(null, 'all')" });
  }
  if (code === 'MDP G111') tools.push({ icon: 'sparkle', color: '#34C759', title: 'SolidWorks hub', sub: 'رسومات الشيتات والفيديوهات والاختصارات', onclick: 'openCad()' });
  courseWeeks(code).filter((g) => g.tool).forEach((g) => tools.push({ icon: 'grid', color: '#5856D6', title: g.tool.title, sub: g.tool.desc || g.tool.description, url: g.tool.url || g.tool.link }));
  if (code === 'EMC G101' || code === 'MDP G121') tools.push({ icon: 'list', color: '#5856D6', title: 'Course roadmap', sub: 'المنهج أسبوع بأسبوع', onclick: `openRoadmap('${code}')` });
  return tools;
}

const courseTasks = (code) => getAllCombinedTasks().filter((t) => t.code === code && !t.isFinal)
  .sort((a, b) => new Date(b.dueDate || b.deadline || 0) - new Date(a.dueDate || a.deadline || 0));

function courseTaskRows(tasks) {
  return tasks.map((t) => {
    const due = new Date(t.dueDate || t.deadline);
    return `
      <button type="button" class="row" data-task-open="${escHtml(t.id)}">
        <span class="row-t"><span dir="auto">${escHtml(plainTitle(t.title))}</span><small>${t.isPassed ? 'Was' : 'Due'} ${isNaN(due) ? '' : fxDate(due)}</small></span>
        <span class="row-end">${icon('chevron', 'chev')}</span>
      </button>`;
  }).join('');
}

const weeksSoFar = (weeks) => `الأسابيع اللي اتضافت على الموقع لحد Week ${Math.max(...weeks.map((g) => weekNum(g.week)))}. راجع على منهج الدكتور إن مفيش حاجة ناقصة.`;

// The week to start with: what is left to study, or this week while classes are on
function currentWeek(code) {
  const weeks = courseWeeks(code);
  const next = courseProgress(code).next;
  return (finalsTakeover() ? next && next.g : weeks.filter((g) => weekNum(g.week) <= calculateActualAcademicWeek()).pop()) || weeks[0];
}

// Long tips fold to a few lines
function foldTips(box) {
  const tips = box.querySelector('.cx-tips');
  if (!tips || tips.classList.contains('is-open')) return;
  const list = tips.querySelector('.cx-notes');
  tips.classList.toggle('is-open', list.scrollHeight <= list.clientHeight + 40);
}

function renderCourseScreen() {
  const box = document.getElementById('viewContainer');
  const code = selectedCourse;
  if (!box || !COURSES[code]) return;
  const c = courseOf(code);
  const weeks = courseWeeks(code);
  const x = courseLinks(code);
  const f = courseFinal(code);
  if (deskMq.matches) { renderCourseWide(box, code); return; }

  if (courseFocus) {
    courseOpen.add(String(courseFocus));
  } else if (!courseOpen.size && weeks.length && !(f && f.to <= new Date())) {
    courseOpen.add(currentWeek(code).week);
  }

  const tools = courseTools(code);
  const tasks = courseTasks(code);
  box.innerHTML = `
    <div class="cx" style="--c:${c.hex}">
      <div class="cx-main">
        <div class="cx-a">${courseHeroHtml(code)}</div>
        ${weeks.length ? `
          <section class="cx-c" id="cx-weeks">
            <h3 class="grp-h">Weeks</h3>
            <ol class="cx-weeks">${weeks.map(weekHtml).join('')}</ol>
            <p class="grp-note">${weeksSoFar(weeks)}</p>
          </section>` : ''}
      </div>
      <div class="cx-side">
        ${x.tips.length ? `
          <section class="cx-b" id="cx-tips">
            <h3 class="grp-h">Tips from the batch</h3>
            <div class="grp-card pad cx-tips ${courseOpen.has('tips') ? 'is-open' : ''}">
              ${linesHtml(x.tips)}
              <button type="button" class="cx-more" data-more>Read all</button>
            </div>
          </section>` : ''}
        ${tools.length ? `<section class="cx-d"><h3 class="grp-h">Practice and tools</h3><div class="grp-card">${tools.map((t) => t.url ? linkRow(t, t.icon, t.color) : rowHtml(t)).join('')}</div></section>` : ''}
        <section class="cx-d">
          <h3 class="grp-h">Files and videos</h3>
          <div class="grp-card">
            ${courseFiles(code).map((l) => linkRow({ url: l.url, title: l.label, sub: 'Google Drive' }, l.icon, 'var(--accent)')).join('')}
            ${x.files.length ? panelHtml('links', 'link', '#AF52DE', 'All links', plural(x.files.length, 'file and link').replace('file and links', 'files and links'), x.files.map((l) => linkRow(l, 'doc', '#8E8E93')).join('')) : ''}
            ${x.videos.length ? panelHtml('videos', 'play', '#FF3B30', 'Video playlists', plural(x.videos.length, 'playlist'), x.videos.map((l) => linkRow(l, 'play', '#FF3B30')).join('')) : ''}
            ${x.social.map((l) => linkRow(l, 'users', '#34C759')).join('')}
          </div>
        </section>
        <section class="cx-d">
          <h3 class="grp-h">About the course</h3>
          <div class="grp-card">
            ${x.grading.length ? panelHtml('grades', 'clipboard', '#5856D6', 'Grades', x.hours || 'How the marks are split', linesHtml(x.grading)) : ''}
            ${tasks.length ? panelHtml('tasks', 'tasks', '#FF9500', 'Quizzes and assignments', plural(tasks.length, 'item'), courseTaskRows(tasks)) : ''}
            ${rowHtml({ icon: 'link', color: '#8E8E93', title: 'Share this page', sub: 'ابعتها على جروب الواتساب', onclick: 'shareCourse(this)' })}
          </div>
        </section>
      </div>
    </div>`;

  foldTips(box);
  const focus = courseFocus;
  courseFocus = '';
  if (focus) {
    const el = [...box.querySelectorAll('[data-panel]')].find((d) => d.dataset.panel === focus) || document.getElementById('cx-' + focus);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  }
}

// After a tick: only the ticks, the counts and the top card change, so nothing jumps
function updateCourseTicks() {
  const code = selectedCourse;
  if (activeView !== 'course' || !COURSES[code]) return;
  const box = document.getElementById('viewContainer');
  courseWeeks(code).forEach((g) => {
    const n = weekCount(g);
    box.querySelectorAll(`[data-wk="${CSS.escape(g.week)}"]`).forEach((el) => {   // on a wide screen, its line and its page
      el.querySelectorAll('.cx-tick').forEach((b) => {
        const on = stepDone(g, b.dataset.tick);
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-checked', String(on));
        const step = b.closest('.cx-step');
        if (step) step.classList.toggle('is-done', on);
      });
      el.classList.toggle('is-done', n.total > 0 && n.done === n.total);
      const count = el.querySelector('.cx-wc');
      if (count) count.textContent = `${n.done}/${n.total}`;
    });
  });
  const hero = document.getElementById('cxHero');
  if (hero) hero.outerHTML = deskMq.matches ? coverTopHtml(code) : courseHeroHtml(code, true);
  if (deskMq.matches) updateWeekHead();
}

/* ---------- The list of courses ---------- */

function studyOrder() {
  const codes = Object.keys(COURSES);
  const st = finalsState();
  if (!['soon', 'exams'].includes(st.phase)) return codes;
  const now = new Date();
  const at = (code) => {
    const f = st.list.find((e) => e.code === code);
    return !f ? Infinity : f.to <= now ? 1e15 + f.from.getTime() : f.from.getTime();   // exams still to come first
  };
  return codes.sort((a, b) => at(a) - at(b));
}

function renderStudyScreen() {
  const box = document.getElementById('viewContainer');
  if (!box) return;
  if (deskMq.matches) { box.innerHTML = studyWideHtml(); return; }
  const now = new Date();
  box.innerHTML = `
    <button type="button" class="find-field js-find">${icon('search')}<span>Lectures, sheets, rooms</span></button>
    <div class="cx-list">${studyOrder().map((code) => {
      const c = courseOf(code);
      const p = courseProgress(code);
      const f = courseFinal(code);
      const over = f && f.to <= now;
      const days = f && !over ? fxDayGap(now, f.from) : null;
      const when = over ? 'Exam done' : days === null ? '' : days > 60 ? '' : days <= 0 ? 'Final today' : days === 1 ? 'Final tomorrow' : `Final in ${days} days`;
      return `
        <button type="button" class="cx-course ${over ? 'is-over' : ''}" style="--c:${c.hex}" data-course="${escHtml(code)}">
          <span class="cx-mark" aria-hidden="true">${escHtml(code.split(' ')[0])}</span>
          <span class="cx-ct"><b>${escHtml(c.name)}</b><small>${[code, when].filter(Boolean).join(' · ')}</small></span>
          ${over ? `<span class="cx-overic">${icon('check')}</span>` : p.total ? `<span class="cx-ring" role="img" aria-label="${p.done} of ${p.total} done">${ringHtml(p.pct, 44)}<b>${p.done}/${p.total}</b></span>` : ''}
        </button>`;
    }).join('')}</div>
    <section class="grp cx-also">
      <h3 class="grp-h">Everything else</h3>
      <div class="grp-card">
        ${rowHtml({ icon: 'sparkle', color: '#34C759', title: 'SolidWorks hub', sub: 'شيتات الرسم وفيديوهاتها', onclick: 'openCad()' })}
        ${linkRow({ url: MAIN_SEMESTER_DRIVE, title: 'Batch 30 drive', sub: 'كل ملفات الترم' }, 'folder', '#0A84FF')}
        ${linkRow({ url: ARCHIVE_BATCH29_DRIVE, title: 'Batch 29 archive', sub: 'ملفات السنة اللي فاتت' }, 'archive', '#8E8E93')}
      </div>
    </section>`;
}

/* ---------- SolidWorks hub (#cad): the sheets of MDP G111 ---------- */

const SW_STREAM_DATA = [
  { key: 'A', name: 'قوس مماس فوري (Tangent Arc)', cmd: 'Tangent Arc', desc: 'وأنت بترسم Line، اضغط A هيقلب القلم لقوس مماس على طول بدون ما تخرج من الأمر.' },
  { key: 'Ctrl+8', name: 'الرؤية في وشك (Normal To)', cmd: 'Normal To', desc: 'يخلي السطح المختار عمودي ومباشر أمام عينك للرسم.' },
  { key: 'Shift', name: 'أقصى بُعد لدائرة (Max Distance)', cmd: 'Max Dimension', desc: 'علق إيدك على Shift وكليك على محيط الدائرتين، هيقيس أبعد نقطة فوراً بدون خطوط سنتر.' },
  { key: 'F', name: 'الموديل تاه في الشاشة؟ (Zoom Fit)', cmd: 'Zoom to Fit', desc: 'يجيب الموديل كامل في نص الشاشة بضغطة واحدة.' },
  { key: 'Alt+Drag', name: 'تجميع ذكي (Smart Mate)', cmd: 'Smart Mate', desc: 'في التجميع: اسحب حافة دائرية لمسمار أو جلبة مع Alt وارميها في الثقب لعمل قيدين معاً.' },
  { key: 'S', name: 'شريط الأوامر السريع (Shortcut Bar)', cmd: 'Shortcut Bar', desc: 'يفتح قائمة أوامر سريعة تحت مكان الماوس مباشرة.' },
  { key: 'Tab', name: 'إخفاء قطعة في التجميع', cmd: 'Hide Component', desc: 'حط الماوس على القطعة ودوس Tab تخفيها في ثانية.' },
  { key: 'Ctrl+Drag', name: 'نسخ سريع (Duplicate)', cmd: 'Copy Component', desc: 'اسحب البارت مع Ctrl يعمل منه نسخة ثانية فوراً.' },
  { key: 'Ctrl+7', name: 'المنظور الأيزومتري (Isometric)', cmd: 'Isometric View', desc: 'يرجع زاوية الرؤية للوضع القياسي 3D.' },
  { key: 'D', name: 'زرار الصح والإلغاء تحت الماوس', cmd: 'Confirmation Corner', desc: 'يجيب علامة الصح الخضراء والـ Cancel لمكان الماوس مباشرة.' },
  { key: 'Ctrl+Q', name: 'تحديث جبري للشجرة (Force Rebuild)', cmd: 'Force Rebuild', desc: 'إعادة قراءة وحساب كافة أسطر الشجرة بالكامل لحل أخطاء التحديث الغريبة.' },
  { key: 'E', name: 'تحديد الحواف فقط (Filter Edges)', cmd: 'Filter Edges', desc: 'يقفل التحديد على الحواف لتجنب اختيار الأسطح بالخطأ أثناء عمل Fillet.' }
];
const SW_SHORTCUTS_PDF = 'https://drive.google.com/file/d/1L3sQoOHH1M2o57PDNMIqmAp0c1gEEOrD/view?usp=drivesdk';

let cadFocus = '';         // the sheet or the shortcut to bring into view
let screenWakeLock = null;

function openCad(focus) {
  closeLayers();
  cadFocus = focus || '';
  if (cadFocus.startsWith('key-')) courseOpen.add('shortcuts');
  setView('cad');
}

function renderCadScreen() {
  const box = document.getElementById('viewContainer');
  const c = courseOf('MDP G111');
  if (deskMq.matches) courseOpen.add('shortcuts');   // there is room for them
  const sheets = SOLIDWORKS_HUB_DATA.map((s) => `
    <section id="cad-${escHtml(s.id)}">
      <h3 class="grp-h">${escHtml(s.sheetNum)} · ${escHtml(plainTitle(s.title))}</h3>
      <div class="grp-card">
        ${s.tagline ? `<p class="cad-about" dir="auto">${escHtml(plainTitle(s.tagline))}</p>` : ''}
        ${(s.pdfs || []).map((l) => linkRow({ ...l, sub: 'Drawing' }, 'pencil', c.hex)).join('')}
        ${(s.videos || []).map((l) => linkRow({ ...l, sub: l.isSpecial ? 'Exam tips' : 'Video' }, 'play', l.isSpecial ? '#FF9500' : '#FF3B30')).join('')}
      </div>
    </section>`).join('');
  const keys = SW_STREAM_DATA.map((k, i) => `
    <div class="cad-key" id="key-${i}"><kbd>${escHtml(k.key)}</kbd><span><b>${escHtml(k.cmd)}</b><small dir="rtl">${escHtml(k.desc)}</small></span></div>`).join('');
  box.innerHTML = `
    <div class="cx cad" style="--c:${c.hex}">
      <div class="cx-main">${sheets}</div>
      <div class="cx-side">
        <section>
          <h3 class="grp-h">In the lab</h3>
          <div class="grp-card">
            ${'wakeLock' in navigator ? `<button type="button" class="row" role="switch" aria-checked="${!!screenWakeLock}" id="cadAwake" onclick="toggleScreenWakeLock()">
              <span class="row-ic" style="--ic:#FF9500">${icon('today')}</span>
              <span class="row-t"><span>Keep the screen on</span><small>عشان الرسمة متطفيش وانت شغّال عليها</small></span>
              <i class="cad-sw" aria-hidden="true"></i>
            </button>` : ''}
            ${panelHtml('shortcuts', 'zap', '#5856D6', 'Shortcuts', `${SW_STREAM_DATA.length} keys that save time`, keys)}
            ${linkRow({ url: SW_SHORTCUTS_PDF, title: 'Shortcuts summary', sub: 'PDF على درايف الدفعة' }, 'doc', '#0A84FF')}
            ${rowHtml({ icon: 'study', color: c.hex, title: 'Course page', sub: 'المحاضرات والأسابيع والملفات', onclick: "openCourse('MDP G111')" })}
          </div>
        </section>
      </div>
    </div>`;
  const el = cadFocus && document.getElementById(cadFocus);
  cadFocus = '';
  if (el) requestAnimationFrame(() => {
    el.scrollIntoView({ block: el.matches('.cad-key') ? 'center' : 'start' });
    if (el.matches('.cad-key')) el.classList.add('is-hit');
  });
}

async function toggleScreenWakeLock() {
  triggerHaptic('light');
  const show = () => {
    const row = document.getElementById('cadAwake');
    if (row) row.setAttribute('aria-checked', String(!!screenWakeLock));
    return row;
  };
  if (screenWakeLock) { await screenWakeLock.release(); return; }
  try {
    screenWakeLock = await navigator.wakeLock.request('screen');
    screenWakeLock.addEventListener('release', () => { screenWakeLock = null; show(); });
    show();
  } catch (e) {
    const row = show();
    if (row) row.querySelector('small').textContent = 'المتصفح رفض. ممكن البطارية على وضع التوفير.';
  }
}

/* ---------- Getting there ---------- */

function openCourse(code, focus) {
  if (!COURSES[code]) return setView('study');
  closeLayers();
  if (selectedCourse !== code) courseOpen = new Set();
  selectedCourse = code;
  courseFocus = focus || '';
  if (!focus) courseOpen.delete('about');   // back to its weeks
  setView('course');
}

// Names the dashboard's notices and older links still call
function openGuideWeek(week = null, code = null) { openCourse(code || selectedCourse, week); }
function openCourseLinksModal(code) { openCourse(code, 'links'); }
function openCourseCapsule(code) { openCourse(code); }

async function shareCourse(btn) {
  const url = `https://mecha30.com/#course/${courseSlug(selectedCourse)}`;
  await shareText(`${courseOf(selectedCourse).name} (${selectedCourse})\n${url}`, btn);
}

document.addEventListener('click', (e) => {
  const tick = e.target.closest('[data-tick]');
  if (tick) { toggleCourseStep(tick.dataset.code, tick.dataset.week, tick.dataset.tick); return; }
  const course = e.target.closest('[data-course]');
  if (course) { openCourse(course.dataset.course, course.dataset.focus); return; }
  const more = e.target.closest('[data-more]');
  if (more) { if (activeView === 'course') courseOpen.add('tips'); more.parentElement.classList.add('is-open'); }
});

// Remember which panels are open ("toggle" does not bubble)
document.addEventListener('toggle', (e) => {
  const id = e.target.dataset && e.target.dataset.panel;
  if (!id || !['course', 'cad'].includes(activeView)) return;
  if (e.target.open) courseOpen.add(id); else courseOpen.delete(id);
}, true);
