/* ==========================================================================
   Search: one box for everything on the site. Lectures, sheets, videos, files,
   rooms, courses, exams and settings, in Arabic or English, with small typos.
   Opened by any ".js-find" button, "/" or Ctrl/Cmd + K.
   The list is built from the same content the screens use, each time it opens.
   Loads after saved.js and before ui.js; nothing here runs until it is opened.
   ========================================================================== */

/* ---------- Words: one spelling for what gets typed in many ways ---------- */

const plainWords = (s) => String(s || '').toLowerCase()
  .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660)
  .normalize('NFKD').replace(/[\p{M}\u0640'’]/gu, '')   // أ إ آ ؤ ئ lose the hamza here
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const splitWords = (s) => plainWords(s).match(/[\p{L}\p{N}]+/gu) || [];
const bareWord = (w) => w.replace(/^(?:[وفبلك]?ال|لل)(?=.{2})/, '');   // الكهربا، بالكهربا، للكهربا

// Words that mean the same thing on this site
const SAME_WORDS = [
  'lecture lectures lec lecs slides slide محاضره محاضرات سلايد سلايدز سلايدات',
  'sheet sheets شيت شيتات',
  'assignment assignments اسايمنت اسايمنتات اسينمنت اساينمنت واجب واجبات',
  'week weeks wk اسبوع اسابيع ويك',
  'chapter chapters ch شابتر شباتر تشابتر فصل باب',
  'quiz quizzes كويز كويزات',
  'building bldg مبني مباني',
  'hall room قاعه قاعات مدرج مدرجات اوضه',
  'solution solutions solved answers حل حلول محلول محلوله اجابات',
  'video videos playlist playlists youtube فيديو فيديوهات بلاي ليست بلايليست يوتيوب شرح',
  'recording record تسجيل ريكورد',
  'section sections tutorial tutorials tut سكشن سيكشن سكاشن',
  'exam exams امتحان امتحانات اختبار',
  'final finals فاينل فاينال نهايي',
  'midterm midterms mid ميدترم ميد ميدات',
  'past previous old قديم قديمه سابق سابقه فاتت',
  'summary summaries ملخص ملخصات تلخيص',
  'notes note نوتس نوت',
  'reference book مرجع كتاب',
  'grades grade marks درجات درجه',
  'tips tip نصايح نصيحه',
  'folder folders drive files file فولدر درايف ملفات ملف',
  'group whatsapp facebook جروب واتساب فيسبوك',
  'test تيست', 'bank بنك بانك', 'questions question mcq سوال اسيله مسايل problems problem',
  'simulator practice تدريب محاكي براكتيس',
  'power باور قدره', 'circuit circuits دايره دواير سيركت', 'current تيار', 'voltage volt جهد فولت',
  'thevenin ثيفينين تيفينين سيفينين ثفنن', 'norton نورتون', 'nodal نودال', 'mesh ميش', 'superposition سوبربوزيشن',
  'kirchhoff kirchhoffs كيرشوف كرشوف', 'ohm ohms اوم', 'phase فاز', 'transformation ترانسفورميشن',
  'integral integrals integration تكامل تكاملات انتجريشن', 'double دابل ثنايي', 'triple تريبل ثلاثي', 'polar بولار قطبي',
  'matrix matrices مصفوفه مصفوفات ماتريكس', 'vector vectors متجه متجهات فيكتور', 'linear خطي لينير لينيار', 'algebra جبر',
  'kinematics كينماتيكا كينماتكس', 'velocity سرعه فيلوستي', 'acceleration عجله تسارع اكسلريشن', 'rolling رولينج رولنج',
  'moi inertia عزم قصور', 'crystal كريستال بلوره بلورات', 'defects defect عيوب ديفكتس', 'atomic atom ذره ذري اتوميك', 'bonding روابط بوندنج',
  'marketing ماركتنج ماركتينج تسويق', 'assembly تجميع تجميعه اسمبلي', 'drafting drawing رسم رسومات درافتنج', 'shortcut shortcuts اختصار اختصارات شورتكات',
  'solidworks solid cad سوليد سوليدوركس كاد sw',
  'lucy لوسي', 'samir سمير', 'ahmed احمد', 'essam عصام', 'nabila نبيله', 'tamer تامر', 'ehab ايهاب', 'mamdouh ممدوح', 'abdelnaby عبدالنبي', 'ammar عمار', 'yasser ياسر', 'maher ماهر'
].map((line) => line.split(' '));
const SAME = new Map(SAME_WORDS.flatMap((list) => list.map((w) => [w, '@' + list[0]])));
const EXAMS = ['@final', '@midterm', '@quiz'];   // what "امتحانات" can also mean

// "شيت 3", "ch5", "المحاضرة التانية": a kind and its number are one thing
const NUMBERED = new Set(['@lecture', '@sheet', '@assignment', '@week', '@chapter', '@quiz', '@building', '@hall']);
const COUNTING = new Map([
  'اول اولي واحد one first', 'تاني تانيه ثاني ثانيه اتنين اثنين two second', 'تالت تالته ثالث ثالثه تلاته ثلاثه three third',
  'رابع رابعه اربعه four fourth', 'خامس خامسه خمسه five fifth', 'سادس سادسه سته six sixth', 'سابع سابعه سبعه seven seventh',
  'تامن ثامن تامنه ثامنه تمانيه ثمانيه eight', 'تاسع تاسعه تسعه nine', 'عاشر عاشره عشره ten'
].flatMap((line, i) => line.split(' ').map((w) => [w, String(i + 1)])));

// These may be typed, but nothing has to contain them
const FILLER = new Set('في من علي عن ع و يا د م دكتور دكتوره مهندس بشمهندس بتاع بتاعت بتاعه ده دي عايز عايزه عاوز فين امتي ازاي ايه هات كل the of for in to and a an my where when is dr eng'.split(' '));

// A text as the terms it is found by: { term: its word, or "@sheet#3" for a numbered one }
function readTerms(text) {
  const words = splitWords(String(text || '').replace(/(\p{L}+)\.?\s*(\d+)\s*&\s*(\d+)/gu, '$1 $2 $1 $3')).flatMap((w) => {
    const m = /^(\p{L}+)(\d+)$/u.exec(w);
    return m && NUMBERED.has(SAME.get(m[1]) || (m[1] === 'w' ? '@week' : '')) ? [m[1] === 'w' ? 'week' : m[1], m[2]] : [w];
  });
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const w = bareWord(words[i]);
    const next = words[i + 1] === undefined ? '' : bareWord(words[i + 1]);
    const kind = SAME.get(words[i]) || SAME.get(w);
    const nextKind = SAME.get(next);
    const n = /^\d+$/.test(next) ? next : COUNTING.get(next);
    if (NUMBERED.has(kind) && n) { out.push({ word: words[i], num: next, pair: `${kind}#${Number(n)}` }); i++; }
    else if (COUNTING.has(w) && NUMBERED.has(nextKind)) { out.push({ word: next, num: w, pair: `${nextKind}#${COUNTING.get(w)}` }); i++; }
    else out.push({ word: words[i] });
  }
  return out;
}

/* ---------- What can be found ---------- */

const COURSE_WORDS = {
  'EPE G113': 'كهربا كهرباء كهربيه الكتريكال electric electronics الكترونيات',
  'EMC G101': 'ديناميكا ديناميك ديناميكس داينمكس dynamics',
  'MTH G102': 'ماث ماس math maths رياضه رياضيات جبر',
  'MDP G111': 'رسم سوليد سوليدوركس solidworks cad كاد درافتنج drawing drafting',
  'MDP G121': 'ماتيريال ماتيريالز ماتريال مواد materials خامات',
  'GEN G119': 'ماركتنج ماركتينج تسويق رياده اعمال'
};
const courseWords = (code) => `${code} ${courseOf(code).name} ${COURSE_WORDS[code] || ''}`;   // everything of a course is found by these
const COURSE_SHORT = { 'EPE G113': 'كهربا', 'EMC G101': 'ديناميكا', 'MTH G102': 'ماث', 'MDP G111': 'رسم', 'MDP G121': 'ماتيريال', 'GEN G119': 'ماركتنج' };
const BUILDING_WORDS = { 1: 'اعدادي', 3: 'عماره حاسبات', 7: 'الصاوي', 14: 'ميكانيكا تصميم', 17: 'ميكانيكا باور', 19: 'سيارات' };
const FACULTY_MAP = 'https://maps.google.com/?q=Faculty+of+Engineering+Cairo+University';

// The groups, in the order they come when two match as well as each other
const FIND_GROUPS = {
  course: ['Courses', 0.8], exam: ['Quizzes and finals', 0.6], lecture: ['Lectures', 0.5], sheet: ['Sheets', 0.5],
  tool: ['Practice and tools', 0.4], video: ['Videos', 0.2], file: ['Files and links', 0.3], class: ['Classes', 0.3],
  room: ['Rooms and buildings', 0.5], cad: ['SolidWorks shortcuts', 0.2], about: ['Tips and grades', 0], notice: ['Notices', -1], app: ['In the app', 0.3]
};

// Each one: { kind, icon, color, title, sub, url or run, code, week,
// also: more words it is found by, alias: the same but as good as its title, lines: long text,
// own: only when asked for by its own name, step: a lecture or a sheet, past: how far down it goes }
function everythingToFind() {
  const list = [];
  const files = new Map();   // the same file is linked from more than one place: one result, found by all its names
  const add = (e) => { list.push(e); return e; };
  const addFile = (e) => {
    const id = e.code + linkId(e.url);
    const seen = files.get(id);
    if (seen) { seen.also = `${seen.also || ''} ${e.title}`; return; }
    files.set(id, add(e));
  };
  const opens = (url) => /^https?:/i.test(url || '');   // the rest are buttons that open the test bank

  studyOrder().forEach((code) => {
    const c = courseOf(code);
    const f = courseFinal(code);
    const base = { code, color: c.hex };
    add({ ...base, kind: 'course', icon: 'study', title: c.name, sub: [code, f && f.to > new Date() && `Final ${fxDate(f.from)}`].filter(Boolean).join(' · '), alias: `${courseWords(code)} ${c.instructor || ''}`, run: () => openCourse(code) });

    courseWeeks(code).forEach((g) => {
      const topic = topicOf(g.lectures);
      const about = `${g.week} ${topic}`;
      const week = g.week;
      weekSteps(g).forEach((s) => {
        const main = s.links.find((l) => opens(l.url));
        const lecture = s.key === 'lecture';
        const numbered = readTerms(g.lectures).some((t) => (t.pair || '').startsWith('@lecture'));
        const step = add({ ...base, kind: s.key, step: true, week, icon: lecture ? 'slides' : 'pencil', title: s.title, url: main && main.url,
          sub: `${code} · ${main ? main.label : 'Open the week'}`,
          lines: textLines(s.note),
          also: [about, s.kind, main && main.label, lecture && g.lectures, lecture && !numbered && `lecture ${weekNum(week)}`].filter(Boolean).join(' ') });
        if (main) files.set(code + linkId(main.url), step);
        s.links.filter((l) => l !== main && opens(l.url)).forEach((l) => addFile({
          ...base, kind: s.key, own: true, week, icon: l.icon === 'link' ? 'doc' : l.icon, title: l.label, sub: `${code} · ${s.title}`, url: l.url, also: about }));
      });
      [...(g.summaries || []), { url: g.summary_url, title: g.summary_title || 'Summary' }].filter((l) => opens(l.url)).forEach((l) => addFile({
        ...base, kind: 'file', week, icon: 'book', title: plainTitle(l.title), sub: [code, topic].filter(Boolean).join(' · '), url: l.url, also: about }));
      [...(g.lecture_videos || []), ...(g.playlists || [])].filter((v) => opens(v.url)).forEach((v) => add({
        ...base, kind: 'video', week, icon: 'play', title: plainTitle(v.title), sub: [code, topic].filter(Boolean).join(' · '), url: v.url, also: `${about} video ${v.note || ''}` }));
      if (g.tool && opens(g.tool.url || g.tool.link)) add({ ...base, kind: 'tool', icon: 'grid', title: plainTitle(g.tool.title), sub: code, url: g.tool.url || g.tool.link, also: `${about} ${g.tool.desc || g.tool.description || ''}` });
    });

    const x = courseLinks(code);
    courseFiles(code).filter((l) => linkId(l.url) !== linkId(MAIN_SEMESTER_DRIVE)).forEach((l) => add({
      ...base, kind: 'file', icon: l.icon, title: l.label, sub: `${code} · Google Drive`, url: l.url,
      also: l.label === 'Past exams' ? 'folder امتحانات قديمه سنين فاتت previous old' : 'folder' }));
    x.files.forEach((l) => addFile({ ...base, kind: 'file', icon: 'doc', title: plainTitle(l.title || l.label), sub: code, url: l.url, also: '' }));
    x.videos.forEach((l) => add({ ...base, kind: 'video', icon: 'play', title: plainTitle(l.title || l.label), sub: code, url: l.url, also: 'video', whole: true }));
    x.social.forEach((l) => addFile({ ...base, kind: 'file', icon: 'users', title: plainTitle(l.title || l.label), sub: code, url: l.url, also: '' }));
    if (x.grading.length) add({ ...base, kind: 'about', icon: 'clipboard', title: 'Grades', sub: `${code} · How the marks are split`, also: 'توزيع تقسيم', lines: x.grading, run: () => openCourse(code, 'grades') });
    if (x.tips.length) add({ ...base, kind: 'about', icon: 'sparkle', title: 'Tips from the batch', sub: code, lines: x.tips, run: () => openCourse(code, 'tips') });

    if (f) add({ ...base, kind: 'exam', icon: 'exam', title: `${c.name} final`, sub: `${f.to <= new Date() ? 'Was ' : ''}${fxDate(f.from)} · ${fxRange(f)}`, alias: `${courseWords(code)} exam`, also: 'ميعاد معاد', past: f.to <= new Date() ? 0.4 : 0, run: () => openCourse(code) });
    realTasks().filter((t) => t.code === code).forEach((t) => {
      const due = taskDue(t);
      add({ ...base, kind: 'exam', icon: 'tasks', title: plainTitle(t.title), sub: `${code}${due ? ` · ${taskIsOver(t) ? 'Was' : 'Due'} ${fxDate(due)}` : ''}`, also: t.type, lines: textLines(t.desc), past: taskIsOver(t) ? 0.4 : 0, run: () => openTask(t.id) });
    });
  });

  const dyn = { code: 'EMC G101', color: courseOf('EMC G101').hex }, mat = { code: 'MDP G121', color: courseOf('MDP G121').hex };
  const gen = { code: 'GEN G119', color: '#FF2D55' }, cad = { code: 'MDP G111', color: '#34C759' };
  const roadmap = 'course roadmap syllabus منهج خطه المنهج';
  add({ ...dyn, kind: 'tool', icon: 'list', title: 'Dynamics roadmap', sub: 'EMC G101 · المنهج أسبوع بأسبوع', also: roadmap, lines: DYNAMICS_ROADMAP_STEPS.map((s) => `Week ${s.week} · ${s.title} · ${s.topic}`), run: () => openDynamicsRoadmapModal() });
  add({ ...mat, kind: 'tool', icon: 'list', title: 'Materials roadmap', sub: 'MDP G121 · المنهج أسبوع بأسبوع', also: roadmap, lines: MATERIALS_ROADMAP_STEPS.map((s) => [`Week ${s.week}`, s.lecture, s.tut, s.lab].filter(Boolean).join(' · ')), run: () => openMaterialsRoadmapModal() });

  const bank = 'mcq questions quiz simulator';
  add({ ...gen, kind: 'tool', icon: 'target', title: 'Test bank', sub: 'GEN G119 · كل الأسئلة بالشرح، وامتحان تجريبي', also: `${bank} final exam`, run: () => openMarketingQuizArenaModal(null, 'all') });
  Object.entries(window.TEST_BANK_CHAPTERS || {}).forEach(([n, name]) => add({
    ...gen, kind: 'tool', icon: 'target', title: `Test bank · Chapter ${n}`, sub: `GEN G119 · ${name}`, also: `${bank} ${name}`, run: () => openMarketingQuizArenaModal(null, Number(n)) }));

  add({ ...cad, kind: 'tool', icon: 'sparkle', title: 'SolidWorks hub', sub: 'MDP G111 · الشيتات والفيديوهات والاختصارات', run: () => setView('cad') });
  SOLIDWORKS_HUB_DATA.forEach((s) => {
    const name = `${s.sheetNum}: ${s.title}`;
    const also = `${name} ${s.tagline || ''}`;
    const open = () => { cadActiveFilter = s.id; setView('cad'); };
    add({ ...cad, kind: 'sheet', step: true, icon: 'sparkle', title: name, sub: 'MDP G111 · SolidWorks hub', also, run: open });
    (s.pdfs || []).forEach((l) => addFile({ ...cad, kind: 'sheet', own: true, icon: 'pencil', title: plainTitle(l.title), sub: `MDP G111 · ${name}`, url: l.url, also }));
    (s.videos || []).forEach((l) => add({ ...cad, kind: 'video', icon: 'play', title: plainTitle(l.title), sub: `MDP G111 · ${name}`, url: l.url, also: `${also} video` }));
  });
  SW_STREAM_DATA.forEach((s) => add({ ...cad, kind: 'cad', icon: 'zap', title: s.name, sub: `${s.key} · ${s.desc}`, also: `shortcut ${s.cmd} ${s.key} ${s.desc}`, run: () => openCadShortcut(s) }));

  // Classes, while there are any
  if (!teachingEnded(new Date())) {
    getActiveEffectiveSessions().forEach((s) => {
      const c = courseOf(s.code);
      add({ kind: 'class', code: s.code, color: c.hex, icon: 'week', title: `${c.name} · ${s.type}`, sub: [s.day, `${TIME_STARTS[s.start]} – ${TIME_ENDS[s.start + s.span - 1]}`, s.room].filter(Boolean).join(' · '),
        also: 'class timetable جدول ميعاد', run: () => { setView('day'); selectDay(s.day); } });
    });
  }

  // Rooms: some are written in more than one way
  const rooms = new Map();
  Object.entries(ROOM_INFO).forEach(([name, r]) => {
    const id = `${r.bldg}|${r.floor}|${r.hall}`;
    if (rooms.has(id)) { rooms.get(id).also += ` ${name}`; return; }
    rooms.set(id, add({ kind: 'room', icon: 'pin', color: '#FF3B30', title: name, sub: `Building ${r.bldg} · ${r.floor} · ${r.hall}`, url: BUILDING_MAP_URLS[r.bldg] || FACULTY_MAP, also: `${splitWords(name).map((w) => `room ${w}`).join(' ')} ${r.name} map خريطه مكان ${BUILDING_WORDS[r.bldg] || ''}` }));
  });
  Object.entries(BUILDING_MAP_URLS).forEach(([n, url]) => {
    const r = Object.values(ROOM_INFO).find((x) => String(x.bldg) === n);
    add({ kind: 'room', icon: 'pin', color: '#FF3B30', title: `Building ${n}`, sub: (r && (/\((.+)\)/.exec(r.name) || [])[1]) || 'On the map', url, also: `map خريطه مكان ${BUILDING_WORDS[n] || ''}`, whole: true });
  });

  NOTIFICATIONS.forEach((n) => add({ kind: 'notice', icon: 'bell', color: '#FF9500', title: noticeText(n.title), sub: [n.date, noticeText(n.tag)].filter(Boolean).join(' · '), also: `notice اعلان اشعار ${n.tag || ''}`, lines: textLines(n.body).map(plainTitle), past: isNews(n) ? 0 : 3, run: () => openNotice(n.id) }));

  const app = (icon, color, title, sub, also, to) => add({ kind: 'app', icon, color, title, sub, also, ...(typeof to === 'string' ? { url: to } : { run: to }) });
  app('today', '#FF9500', 'Today', 'خطة النهارده', 'home plan الرييسيه النهارده خطه مذاكره', () => setView('day'));
  app('week', '#0A84FF', 'Week', 'جدول المحاضرات', 'timetable schedule classes جدول محاضرات اسبوعي', () => setView('week'));
  app('exam', '#FF3B30', 'Finals timetable', 'مواعيد الفاينل', 'schedule exam exams جدول امتحانات مواعيد', () => setView('finals'));
  app('tasks', '#5856D6', 'Tasks', 'الكويزات والتسليمات', 'quizzes assignments deadlines تاسكات مهام تسليمات ديدلاين', () => setView('tasks'));
  app('calendar', '#FF3B30', 'Exam calendar', 'كل الكويزات والامتحانات في الشهر', 'month تقويم نتيجه شهر كالندر', () => openMonthCalendarModal());
  app('calendarPlus', '#0A84FF', 'Add to my calendar', 'Google / Apple Calendar', 'export ics تقويم كالندر موبايل', () => exportToCalendar());
  app('printer', '#8E8E93', 'Print timetable', 'A4', 'pdf طباعه اطبع جدول', () => printTimetable());
  app('bell', '#FF9500', 'Notices', 'إعلانات الدفعة', 'notifications alerts اشعارات اعلانات', () => openNotifModal());
  app('moon', '#5856D6', 'Dark mode', 'الوضع الليلي', 'theme appearance light night ليلي نهاري غامق دارك لايت مود مظهر', () => setView('more'));
  app('users', '#34C759', 'My section', 'تغيير السكشن', 'section change group settings سكشن اعدادات', () => setView('more'));
  app('folder', '#0A84FF', 'Batch 30 drive', 'كل ملفات الترم', 'folder files درايف الدفعه', MAIN_SEMESTER_DRIVE);
  app('archive', '#8E8E93', 'Batch 29 archive', 'ملفات السنة اللي فاتت', 'drive folder files old previous past exams درايف ارشيف قديمه سنين فاتت', ARCHIVE_BATCH29_DRIVE);
  app('cap', '#5856D6', 'Midterms hub', 'كل حاجة عن الميدترم', 'midterm exam', 'midterms.html');
  return list;
}

function openCadShortcut(s) {
  cadActiveSearchQuery = s.cmd.toLowerCase();
  activeInspectedCmd = s;
  setView('cad');
  const box = document.getElementById('cadDrawerContent');
  if (box && box.style.display === 'none') toggleCadShortcutsDrawer();
  if (box) box.parentElement.scrollIntoView({ block: 'start' });
}

function openNotice(id) {
  openNotifModal();
  const el = [...document.querySelectorAll('#notifList [data-notice]')].find((d) => d.dataset.notice === String(id));
  if (el) { el.open = true; el.scrollIntoView({ block: 'nearest' }); }
}

/* ---------- Finding ---------- */

const IN_TITLE = 1, IN_ALSO = 0.5, IN_LINES = 0.22;
const readBefore = new Map();   // text → its terms, so opening again is quick
let findIndex = null;   // { list, terms: term → Map(entry → how well), words: every word in it }

function buildFindIndex() {
  const list = everythingToFind();
  const terms = new Map();
  const put = (term, i, w) => {
    let at = terms.get(term);
    if (!at) terms.set(term, at = new Map());
    if ((at.get(i) || 0) < w) at.set(i, w);
  };
  const read = (text) => [...new Set(readTerms(text).flatMap(({ word, num, pair }) => [pair, ...[word, num].filter(Boolean).flatMap((x) => {
    const bare = bareWord(x);
    return [x, bare, SAME.get(x) || SAME.get(bare)];
  })]).filter(Boolean))];
  const putText = (text, i, w) => {
    if (!text) return;
    if (!readBefore.has(text)) readBefore.set(text, read(text));
    readBefore.get(text).forEach((t) => put(t, i, w === IN_ALSO && t.includes('#') ? 0.8 : w));
  };
  const order = studyOrder();
  list.forEach((e, i) => {
    putText(e.title, i, IN_TITLE);
    if (e.alias) putText(e.alias, i, IN_TITLE);
    putText(e.sub, i, IN_ALSO);
    putText(e.also, i, IN_ALSO);
    if (e.code && !e.alias) putText(courseWords(e.code), i, IN_ALSO);
    (e.lines || []).forEach((l) => putText(l, i, IN_LINES));
    const place = order.indexOf(e.code);
    e.rank = FIND_GROUPS[e.kind][1] + (place < 0 ? 0 : (6 - place) * 0.05) + (e.whole ? 0.15 : 0) - (e.past || 0) - weekNum(e.week) * 0.004
      + (activeView === 'course' && e.code === selectedCourse ? 0.6 : 0);
  });
  findIndex = { list, terms, words: [...terms.keys()].filter((t) => t[0] !== '@') };
}

// Letters to change to get from what was typed to (the start of) a word
function typosBetween(typed, word, most) {
  if (typed[0] !== word[0]) return 9;
  let prev = [...Array(word.length + 1).keys()], older = [];
  for (let i = 1; i <= typed.length; i++) {
    const row = [i];
    for (let j = 1; j <= word.length; j++) {
      const same = typed[i - 1] === word[j - 1];
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && typed[i - 1] === word[j - 2] && typed[i - 2] === word[j - 1]) row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    if (Math.min(...row) > most) return 9;
    older = prev; prev = row;
  }
  return Math.min(...prev.slice(Math.max(0, typed.length - 1)));
}

// The terms one typed word stands for, and how surely: Map(term → 0..1)
function termsFor(typed) {
  const out = new Map();
  const put = (t, q) => { if ((out.get(t) || 0) < q) out.set(t, q); };
  const bare = bareWord(typed);
  const forms = [...new Set([typed, bare, /^[a-z]{4,}s$/.test(typed) ? typed.slice(0, -1) : typed])];
  const { words } = findIndex;
  const look = (test) => {
    forms.forEach((f) => {
      words.forEach((w) => { const q = test(f, w); if (q) put(w, q); });
      SAME.forEach((same, w) => { const q = test(f, w); if (q) put(same, q * 0.9); });
    });
  };
  look((f, w) => {
    if (w === f) return 1;
    if (/^\d{1,2}$/.test(f) || !w.startsWith(f)) return 0;   // 3 is not the start of 3103
    return 0.55 + 0.35 * (f.length / w.length);
  });
  if (out.has('@exam')) EXAMS.forEach((t) => put(t, 0.5));
  if (!out.size && bare.length >= 3) look((f, w) => (f.length >= 3 && w.includes(f) ? 0.4 : 0));
  if (!out.size && bare.length >= 4 && !/\d/.test(bare)) {
    const most = bare.length >= 6 ? 2 : 1;
    look((f, w) => { if (w.length < 4) return 0; const d = typosBetween(f, w, most); return d <= most ? 0.5 - 0.1 * d : 0; });
  }
  return out;
}

// { results: [entry…], hits: the terms to mark, close: true when nothing had every word }
function findAll(query) {
  if (!findIndex) buildFindIndex();
  const { list, terms } = findIndex;
  const asks = [];
  readTerms(query).forEach(({ word, num, pair }) => {
    const kind = pair && pair.split('#')[0], n = pair && pair.split('#')[1];
    // Lecture 4 may be what week 4 calls "Linear Algebra Lec. 1"
    const orWeek = { '@lecture': ['lecture', 'video', 'file'], '@sheet': ['sheet'] }[kind];
    const known = pair && [...(terms.get(pair) || new Map()).values()].some((w) => w >= IN_ALSO);
    if (known) asks.push({ terms: new Map([[pair, 1], ...(orWeek ? [[`@week#${n}`, 0.35]] : [])]), orWeek });
    else [word, num].filter(Boolean).forEach((w) => asks.push({ terms: termsFor(w), extra: FILLER.has(w) || FILLER.has(bareWord(w)) }));
  });
  if (asks.every((a) => a.extra)) asks.forEach((a) => { a.extra = false; });
  const must = asks.filter((a) => !a.extra);
  if (!must.length) return { results: [], hits: new Set() };

  const found = new Map();   // entry → { score, had: how many of the words, own }
  [...must, ...asks.filter((a) => a.extra)].forEach((a) => {
    const best = new Map();
    a.terms.forEach((q, term) => (terms.get(term) || []).forEach((w, i) => {
      if (a.orWeek && term.startsWith('@week') && !a.orWeek.includes(list[i].kind)) return;
      if (w === IN_LINES && term.includes('#') && list[i].step) return;   // sheet 4's note that mentions sheet 3
      const was = best.get(i);
      if (!was || was.s < q * w) best.set(i, { s: q * w, title: w === IN_TITLE });
    }));
    best.forEach(({ s, title }, i) => {
      const f = found.get(i) || (a.extra ? null : { score: 0, had: 0, own: false, all: true });
      if (!f) return;
      f.score += s * 10;
      if (a.extra) return;
      f.had++; f.own = f.own || title; f.all = f.all && title;
      found.set(i, f);
    });
  });
  // A solution or a recording comes up when it is asked for by its own name
  let hit = [...found].filter(([i, f]) => !list[i].own || f.own);
  const most = Math.max(0, ...hit.map(([, f]) => f.had));
  hit = hit.filter(([, f]) => f.had === most);
  if (most * 2 < must.length) hit = [];
  const close = most < must.length;
  const scored = hit.map(([i, f]) => ({ e: list[i], i, score: f.score + list[i].rank + (f.all ? 2 : 0) }))
    .sort((a, b) => b.score - a.score || a.i - b.i);

  // The same video is on many weeks, and a file can be in two lists: the best one is enough
  const seen = new Set();
  const results = scored.filter(({ e }) => {
    if (!e.url || e.kind === 'room') return true;
    const id = (e.code || '') + linkId(e.url);
    if (seen.has(id) && !e.step) return false;
    seen.add(id);
    return true;
  });
  const hits = new Set(asks.flatMap((a) => [...a.terms.keys()]));
  return { results: close ? results.slice(0, 8) : results, hits, close };
}

/* ---------- The screen ---------- */

const FIND_RECENT = 'cufe_recent_finds';
const FIRST_FEW = 4;
let findShown = [];          // the entries on screen, by their row number
// Once the app has settled, read everything once, so the first search is quick too
function warmSearch() {
  const read = () => { if (!findIndex && !isBusy()) { buildFindIndex(); findIndex = null; } };
  if (window.requestIdleCallback) requestIdleCallback(read, { timeout: 8000 }); else setTimeout(read, 4000);
}

let findOpenGroups = new Set();
let findFrom = null;         // what had the focus before

const recentFinds = () => { try { return JSON.parse(localStorage.getItem(FIND_RECENT)) || []; } catch (e) { return []; } };
function rememberFind(q) {
  if (!q) return;
  localStorage.setItem(FIND_RECENT, JSON.stringify([q, ...recentFinds().filter((x) => x !== q)].slice(0, 6)));
}

// The words of a text: [{ at, text, hit: it is one of those that matched }]
const wordsBefore = new Map();   // text → its words and what each one is found by
function wordsOf(text, hits) {
  let parts = wordsBefore.get(text);
  if (!parts) {
    parts = [...text.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\p{M}\u0640]*/gu)].map((m) => ({ at: m.index, text: m[0] }));
    parts.forEach((p, i) => {
      const w = splitWords(p.text)[0] || '';
      const next = parts[i + 1];
      p.by = [w, bareWord(w), SAME.get(w), SAME.get(bareWord(w)), ...readTerms(p.text).map((t) => t.pair)].filter(Boolean);
      p.pair = ((next && readTerms(`${p.text} ${next.text}`)[0]) || {}).pair;   // "Sheet" with the 3 after it
    });
    wordsBefore.set(text, parts);
  }
  return parts.map((p, i) => ({ at: p.at, text: p.text,
    hit: p.by.some((t) => hits.has(t)) || hits.has(p.pair) || (i > 0 && !!parts[i - 1].pair && hits.has(parts[i - 1].pair)) }));
}

// Those words in bold. A line with room for some letters only begins near the first of them.
function markWords(text, hits, room) {
  text = String(text || '');
  let parts = wordsOf(text, hits), at = 0, out = '';
  const first = parts.findIndex((p) => p.hit);
  if (room && first > 0 && parts[first].at + parts[first].text.length > room) {
    let from = first;
    const end = parts[first].at + parts[first].text.length;
    while (from > 0 && end - parts[from - 1].at <= room - 2) from--;
    at = parts[from].at;
    parts = parts.slice(from);
    out = '…';
  }
  parts.forEach((p) => {
    out += escHtml(text.slice(at, p.at)) + (p.hit ? `<mark>${escHtml(p.text)}</mark>` : escHtml(p.text));
    at = p.at + p.text.length;
  });
  return out + escHtml(text.slice(at));
}

// The line of a long text that has what was asked for
function lineWith(e, hits) {
  if (!e.lines || !hits.size) return '';
  let best = '', most = 0;
  e.lines.forEach((l) => {
    const n = wordsOf(l, hits).filter((p) => p.hit).length;
    if (n > most) { most = n; best = l; }
  });
  return best && [e.code, plainTitle(best)].filter(Boolean).join(' · ');   // the course, then the line
}

function findRowHtml(e, hits) {
  const n = findShown.push(e) - 1;
  const inTitle = wordsOf(e.title, hits).some((p) => p.hit);
  const [, code = '', sub] = /^([A-Z]{3} G\d{3} · )?(.*)$/s.exec((inTitle ? '' : lineWith(e, hits)) || e.sub);
  const room = inTitle ? 0 : Math.floor((Math.min(window.innerWidth, 660) - 164) / 6.8) - code.length;   // letters that fit on the line
  const inside = `
    <span class="row-ic" style="--ic:${e.color}">${icon(e.icon)}</span>
    <span class="row-t"><span dir="auto">${markWords(e.title, hits)}</span><small><span class="sr-code">${markWords(code, hits)}</span><span class="sr-sub" dir="auto">${markWords(sub, hits, room)}</span></small></span>`;
  const week = e.week && e.url ? `<button type="button" class="sr-week" data-week-of="${n}" aria-label="${escHtml(`${e.week} of ${courseOf(e.code).name}`)}">${escHtml(e.week.replace(/^Week 0*/i, 'Wk '))}</button>` : '';
  const end = week ? '' : `<span class="row-end">${icon(/^https?:/i.test(e.url || '') ? 'out' : 'chevron', e.url ? '' : 'chev')}</span>`;
  return `<li>${e.url
    ? `<a class="row" data-find="${n}" ${linkAttrs(e.url)}>${inside}${end}</a>`
    : `<button type="button" class="row" data-find="${n}">${inside}${end}</button>`}${week}</li>`;
}

function findGroupHtml(kind, rows, hits) {
  const name = FIND_GROUPS[kind][0];
  const all = findOpenGroups.has(kind) || rows.length <= FIRST_FEW + 1;
  return `
    <section class="sr-group">
      <h3 class="grp-h">${name}</h3>
      <div class="grp-card">
        <ul>${(all ? rows : rows.slice(0, FIRST_FEW)).map((r) => findRowHtml(r.e, hits)).join('')}</ul>
        ${all ? '' : `<button type="button" class="sr-more" data-more-of="${kind}">Show all ${rows.length}</button>`}
      </div>
    </section>`;
}

const findChip = (q, ic) => `<button type="button" class="cx-chip" data-ask="${escHtml(q)}">${icon(ic)}<span dir="auto">${escHtml(q)}</span></button>`;

function findStartHtml() {
  const recent = recentFinds();
  const now = new Date();
  const next = studyOrder().find((code) => { const f = courseFinal(code); return f && f.to > now; }) || studyOrder()[0];
  const name = COURSE_SHORT[next] || next;
  const tries = [`${name} شيت`, `فيديو ${name}`, `فاينل ${name}`, 'مبنى 14'].filter((q) => !recent.includes(q) && findAll(q).results.length);
  return `
    ${recent.length ? `<section class="sr-start"><h3 class="grp-h">Recent<button type="button" class="sr-forget" data-forget>Clear</button></h3><div class="cx-chips">${recent.map((q) => findChip(q, 'clock')).join('')}</div></section>` : ''}
    <section class="sr-start"><h3 class="grp-h">Try</h3><div class="cx-chips">${tries.map((q) => findChip(q, 'search')).join('')}</div>
      <p class="grp-note">اكتب بالعربي أو بالإنجليزي: اسم الدرس، المادة ورقم الشيت، اسم المعيد، أو رقم القاعة.</p></section>`;
}

function paintFinds() {
  const box = document.getElementById('srBody');
  const input = document.getElementById('srInput');
  if (!box || !input) return;
  const q = input.value.trim();
  document.querySelector('.sr-clear').hidden = !input.value;
  const say = document.getElementById('srSay');
  findShown = [];
  if (!splitWords(q).length) { box.innerHTML = findStartHtml(); say.textContent = ''; return; }

  const { results, hits, close } = findAll(q);
  const groups = new Map();
  results.forEach((r) => groups.set(r.e.kind, [...(groups.get(r.e.kind) || []), r]));   // already best first, so the groups are too
  say.textContent = results.length ? `${results.length} results` : 'No results';
  const drive = `<div class="grp-card">${linkRow({ url: MAIN_SEMESTER_DRIVE, title: 'Batch 30 drive', sub: 'كل ملفات الترم' }, 'folder', '#0A84FF')}</div>`;
  box.innerHTML = results.length ? `
    ${close ? `<p class="sr-close">مفيش حاجة فيها كل الكلام ده. ده أقرب حاجة:</p>` : ''}
    ${[...groups].map(([kind, rows]) => findGroupHtml(kind, rows, hits)).join('')}` : `
    <div class="sr-none">
      <b dir="rtl">مفيش نتيجة لـ «<bdi>${escHtml(q)}</bdi>»</b>
      <p>جرّب كلمة أقل، أو اسم الدرس بالإنجليزي. البحث في أسامي الحاجات اللي على الموقع، مش جوه ملفات الـ PDF.</p>
      ${drive}
    </div>`;
}

const canPoint = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

function openSearch() {
  const input = document.getElementById('srInput');
  if (input) { input.focus(); input.select(); return; }
  if (layerCount()) return;   // a pop-up or an exam is open
  triggerHaptic('light');
  findFrom = document.activeElement;
  findOpenGroups = new Set();
  findIndex = null;
  const el = document.createElement('div');
  el.id = 'search';
  el.className = 'sr';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Search');
  el.innerHTML = `
    <div class="sr-box">
      <form class="sr-head" role="search">
        <label class="sr-field">${icon('search')}
          <input id="srInput" type="search" dir="auto" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Search" placeholder="Lectures, sheets, rooms">
          <button type="button" class="sr-clear" aria-label="Clear" hidden>${icon('x')}</button>
        </label>
        <button type="button" class="sr-cancel" data-go="close">Cancel</button>
      </form>
      <p class="sr-say" id="srSay" role="status"></p>
      <div class="sr-body" id="srBody"></div>
    </div>`;
  document.body.appendChild(el);
  document.querySelector('.app-shell').inert = true;
  document.documentElement.classList.add('is-finding');
  el.addEventListener('input', () => { findOpenGroups = new Set(); paintFinds(); document.getElementById('srBody').scrollTop = 0; });
  el.addEventListener('click', onFindClick);
  el.addEventListener('keydown', onFindKey);
  el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); goToFirstFind(); });
  // The page behind does not scroll
  el.addEventListener('wheel', (e) => {
    const body = document.getElementById('srBody');
    if (!body.contains(e.target) || body.scrollHeight <= body.clientHeight) e.preventDefault();
  }, { passive: false });
  // Scrolling the results puts the phone's keyboard away
  document.getElementById('srBody').addEventListener('touchmove', () => { if (document.activeElement.id === 'srInput') document.activeElement.blur(); }, { passive: true });
  if (window.visualViewport) { fitSearch(); visualViewport.addEventListener('resize', fitSearch); }
  document.getElementById('srInput').focus();   // in the same tap, or iPhones keep the keyboard down
  requestAnimationFrame(() => setTimeout(paintFinds));   // reading everything takes a moment on an old phone
}

// Above the phone's keyboard, not under it
function fitSearch() {
  const el = document.getElementById('search');
  if (el) el.style.setProperty('--sr-h', `${Math.round(visualViewport.height)}px`);
}

function closeSearch() {
  const el = document.getElementById('search');
  if (!el) return;
  if (window.visualViewport) visualViewport.removeEventListener('resize', fitSearch);
  el.remove();
  document.querySelector('.app-shell').inert = false;
  document.documentElement.classList.remove('is-finding');
  findIndex = null;
  if (findFrom && findFrom.isConnected && findFrom !== document.body) findFrom.focus({ preventScroll: true });
  findFrom = null;
}

function askFor(q) {
  const input = document.getElementById('srInput');
  input.value = q;
  findOpenGroups = new Set();
  if (canPoint()) input.focus();
  paintFinds();
}

function onFindClick(e) {
  const at = (sel) => e.target.closest(sel);
  const q = document.getElementById('srInput').value.trim();
  if (e.target.id === 'search' || at('[data-go="close"]')) return closeSearch();
  if (at('.sr-clear')) { askFor(''); document.getElementById('srInput').focus(); return; }
  if (at('[data-ask]')) return askFor(at('[data-ask]').dataset.ask);
  if (at('[data-forget]')) { localStorage.removeItem(FIND_RECENT); return paintFinds(); }
  if (at('[data-more-of]')) {
    const kind = at('[data-more-of]').dataset.moreOf;
    const before = findShown.filter((x) => x.kind === kind).length;
    findOpenGroups.add(kind);
    paintFinds();
    const rows = [...document.querySelectorAll('#srBody [data-find]')].filter((r) => findShown[r.dataset.find].kind === kind);
    if (rows[before] && canPoint()) rows[before].focus({ preventScroll: true });
    return;
  }
  const week = at('[data-week-of]'), row = at('[data-find]');
  if (week) {
    const x = findShown[week.dataset.weekOf];
    rememberFind(q); closeSearch(); openCourse(x.code, x.week);
  } else if (row) {
    const x = findShown[row.dataset.find];
    rememberFind(q);
    if (x.url) return;   // a link: it opens on its own, and the results stay for the way back
    closeSearch();
    if (x.run) x.run(); else openCourse(x.code, x.week);
  }
}

function goToFirstFind() {
  const first = document.querySelector('#srBody [data-find]');
  if (canPoint() && first) first.click();
  else document.getElementById('srInput').blur();   // the phone's search key only puts the keyboard away
}

function onFindKey(e) {
  e.stopPropagation();
  if (e.key === 'Escape') { e.preventDefault(); closeSearch(); return; }
  const input = document.getElementById('srInput');
  const rows = [...document.querySelectorAll('#srBody .row, #srBody .sr-more')];
  const i = rows.indexOf(document.activeElement.closest('.row, .sr-more'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!rows.length) return;
    e.preventDefault();
    const to = i + (e.key === 'ArrowDown' ? 1 : -1);
    if (to < 0) input.focus(); else (rows[to] || rows[rows.length - 1]).focus();
  } else if (document.activeElement !== input && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    input.focus();   // typing goes on from any row
  }
}

document.addEventListener('click', (e) => { if (e.target.closest('.js-find')) openSearch(); });
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName);
  // By where the key is, so an Arabic keyboard works too
  if ((e.code === 'KeyK' && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) || (e.code === 'Slash' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey)) {
    if (layerCount() && !document.getElementById('search')) return;
    e.preventDefault();
    openSearch();
  }
});
