// mecha30 — لوحة تحكم التيمات (admin.mecha30.com)
// Vanilla JS, no build step. Everything user-typed goes into the DOM as text,
// never as HTML.
'use strict';

(function () {
  // ------------------------------------------------------------------ constants

  const ACADEMIC_YEAR_START = new Date(2026, 8, 19); // same as data.js on the student site
  const SITE_URL = 'https://mecha30.com';

  const P = {
    brand: 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4',
    home: 'M3 11l9-8 9 8M5 10v10h14V10',
    homeFill: 'M12 3.2l8.5 7.2V20.5h-5.5v-6h-6v6H3.5V10.4z',
    clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    people: 'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
    userplus: 'M15 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M8.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 8v6M22 11h-6',
    user: 'M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    dyn: 'M12 12m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 12l5-3',
    mat: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
    math: 'M5 6h14M5 12h14M5 18h9M17 16l4 4M21 16l-4 4',
    elec: 'M13 2L4 14h7l-1 8 9-12h-7z',
    gen: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    cad: 'M4 20h16M6 16l10-10 2 2-10 10H6z',
    exam: 'M9 12l2 2 4-4.5M6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    fwd: 'M15 6l-6 6 6 6',
    back: 'M9 6l6 6-6 6',
    down: 'M6 9l6 6 6-6',
    up: 'M6 15l6-6 6 6',
    x: 'M6 6l12 12M18 6L6 18',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    plus: 'M12 5v14M5 12h14',
    play: 'M8 5v14l11-7z',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    file: 'M14 3H6v18h12V7zM14 3v4h4',
    quiz: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    megaphone: 'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12',
    phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
    laptop: 'M4 6h16v10H4zM2 19h20',
    restore: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    logout: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11',
    alert: 'M12 8v5M12 16.5v.5M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    edit: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
    lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    cal: 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M8 14h2M14 14h2M8 17h2',
    key: 'M14.5 4a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM10.6 13.4L3 21M6 18l2 2M8 16l2 2',
    hourglass: 'M6 3h12M6 21h12M7 3v4l5 5-5 5v4M17 3v4l-5 5 5 5v4',
    sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
    auto: 'M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',
    tasks: 'M4 6l1.5 1.5L8 5M4 13l1.5 1.5L8 12M4 20l1.5 1.5L8 19M12 6.5h8M12 13.5h8M12 20h8',
    folder: 'M3 6h6l2 2h10v11H3z',
    tip: 'M8 4h8v3H8zM6 5.5H4.5V21h15V5.5H18M8 12h8M8 16h5',
    clip: 'M9 4h6v3H9zM9 5.5H6V21h12V5.5h-3',
    slides: 'M3 5h18v11H3zM12 16v4M8.5 20h7',
    mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21',
    circle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5v7l5.5-3.5z',
    chat: 'M4 5h16v11H10l-4 4v-4H4z',
    undo: 'M8 5L3.5 9.5 8 14M4 9.5h10a6 6 0 0 1 0 12h-3',
    grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
    more: 'M4 7h16M4 12h16M4 17h16',
    enter: 'M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4',
    gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'
  };

  // The names students see in the site's sidebar. The colour and the full name follow «بيانات المواد» once it loads.
  const COURSE_LIST = [
    { code: 'EPE G113', name: 'Electrical', color: '#FB923C', icon: 'elec' },
    { code: 'EMC G101', name: 'Dynamics', color: '#8B5CF6', icon: 'dyn' },
    { code: 'MTH G102', name: 'Maths', color: '#38BDF8', icon: 'math' },
    { code: 'MDP G111', name: 'Drafting', color: '#10B981', icon: 'cad' },
    { code: 'MDP G121', name: 'Materials', color: '#F59E0B', icon: 'mat' },
    { code: 'GEN G119', name: 'Marketing', color: '#06B6D4', icon: 'gen' }
  ];
  const COURSES = Object.fromEntries(COURSE_LIST.map((c) => [c.code, c]));
  const slugOf = (code) => code.toLowerCase().replace(/\s+/g, '-');
  const codeFromSlug = (s) => (COURSE_LIST.find((c) => slugOf(c.code) === s) || {}).code;

  const COLLECTIONS = {
    guides: { label: 'الدليل الأسبوعي', short: 'الأسابيع', one: 'أسبوع', icon: 'book' },
    quizzes: { label: 'الكويزات والامتحانات', short: 'الكويزات', one: 'كويز', icon: 'quiz' },
    assignments: { label: 'الأسايمنتات', short: 'الأسايمنتات', one: 'أسايمنت', icon: 'file' },
    links: { label: 'اللينكات', short: 'اللينكات', one: 'اللينكات', icon: 'link', single: true },
    capsules: { label: 'معلومات المادة', short: 'المعلومات', one: 'معلومات المادة', icon: 'grid', single: true },
    drive: { label: 'الدرايف', short: 'الدرايف', one: 'لينكات الدرايف', icon: 'external', single: true },
    announcements: { label: 'الإعلانات', short: 'الإعلانات', one: 'إعلان', icon: 'megaphone' },
    sessions: { label: 'مواعيد الجدول', short: 'المواعيد', one: 'ميعاد', icon: 'cal' },
    finals: { label: 'جدول الفاينال', short: 'الفاينال', one: 'امتحان', icon: 'exam' },
    dynslots: { label: 'سكاشن يوم الإتنين', short: 'سكاشن الإتنين', one: 'سكشن', icon: 'clock' },
    dynroadmap: { label: 'خطة Dynamics أسبوع بأسبوع', short: 'الخطة', one: 'أسبوع', icon: 'grid' },
    matroadmap: { label: 'خطة Materials أسبوع بأسبوع', short: 'الخطة', one: 'أسبوع', icon: 'grid' },
    theexams: { label: 'الـ Take-home exams', short: 'THE', one: 'THE', icon: 'file' },
    cad: { label: 'شيتات SolidWorks', short: 'SolidWorks', one: 'شيت', icon: 'cad' },
    questions: { label: 'بنك الأسئلة', short: 'بنك الأسئلة', one: 'سؤال', icon: 'quiz' },
    banners: { label: 'البنرات', short: 'البنرات', one: 'بنر', icon: 'flag' },
    courses: { label: 'بيانات المواد', short: 'المواد', one: 'مادة', icon: 'book', keyed: { label: 'كود المادة', hint: 'زي ما مكتوب في الجدول، مثلاً MTH G102', dir: 'ltr' } },
    rooms: { label: 'القاعات والمدرجات', short: 'القاعات', one: 'قاعة', icon: 'pin', keyed: { label: 'اسم القاعة في الجدول', hint: 'لازم يبقى نفس الاسم المكتوب في خانة "القاعة" في المواعيد', dir: 'auto' } },
    buildings: { label: 'لوكيشن المباني', short: 'المباني', one: 'مبنى', icon: 'pin', keyed: { label: 'رقم المبنى', hint: 'نفس رقم المبنى في بيانات القاعات', dir: 'ltr' } },
    settings: { label: 'إعدادات الموقع', short: 'الإعدادات', one: 'الإعدادات', icon: 'gear', single: true },
    studyguides: { label: 'رسايل الواتساب', short: 'رسايل الواتساب', one: 'رسالة', icon: 'chat' }
  };
  // What each course can hold. The week, the tasks, the files, the drive and the tips have pages of
  // their own; the rest are plain lists.
  const BASE_TABS = ['guides', 'studyguides', 'sessions', 'quizzes', 'assignments', 'links', 'capsules', 'drive'];
  const EXTRA_TABS = { 'EMC G101': ['theexams', 'dynslots', 'dynroadmap'], 'MDP G121': ['matroadmap'], 'MDP G111': ['cad'], 'GEN G119': ['questions'] };
  const courseTabs = (code) => BASE_TABS.concat(EXTRA_TABS[code] || []);
  const PAGE_OF = { guides: 'week', quizzes: 'tasks', assignments: 'tasks', theexams: 'tasks', links: 'files', capsules: 'tips', drive: 'drive' };
  const SITE_PAGE = { banners: 'news', announcements: 'news', rooms: 'places', buildings: 'places', settings: 'term', courses: 'term' };
  const NAV_NAME = {
    guides: 'الأسابيع', quizzes: 'الكويزات والامتحانات', assignments: 'الأسايمنتات', theexams: 'الـ Take-Home Exams', dynslots: 'سكاشن الإتنين', sessions: 'المواعيد',
    dynroadmap: 'خطة الترم', matroadmap: 'خطة الترم', cad: 'شيتات SolidWorks', questions: 'بنك الأسئلة', links: 'اللينكات', drive: 'درايف المادة', capsules: 'معلومات المادة',
    studyguides: 'رسايل الواتساب',
    banners: 'البنرات', announcements: 'الإعلانات', rooms: 'القاعات', buildings: 'المباني', courses: 'بيانات المواد', settings: 'الترم'
  };
  const NAV_ICON = {
    guides: 'book', quizzes: 'tasks', assignments: 'file', theexams: 'file', dynslots: 'clock', dynroadmap: 'grid', matroadmap: 'grid', cad: 'cad', questions: 'quiz', sessions: 'cal',
    links: 'link', drive: 'folder', capsules: 'tip', studyguides: 'chat', banners: 'flag', announcements: 'megaphone', rooms: 'pin', buildings: 'pin', courses: 'book', settings: 'gear', finals: 'exam'
  };
  const phoneQuery = window.matchMedia('(max-width: 760px)');
  const isPhone = () => phoneQuery.matches;
  phoneQuery.addEventListener('change', () => { if (S.me) render(); });
  const FIXED_COURSE = { dynslots: 'EMC G101', dynroadmap: 'EMC G101', theexams: 'EMC G101', matroadmap: 'MDP G121', cad: 'MDP G111', questions: 'GEN G119' };
  const SECTION_NOTES = {
    sessions: 'كل محاضرة أو سكشن في جدول الطلبة. غيّر اليوم أو الساعة أو القاعة وهيتغيّر عند الكل.',
    dynslots: 'سكاشن Dynamics يوم الإتنين اللي بتتبدّل بين الـ Slots.',
    banners: 'البنرات اللي بتلف فوق في الصفحة الرئيسية. حدد يظهر من إمتى لإمتى أو سيبها فاضية يفضل ظاهر.',
    settings: 'أول يوم في Week 1 بيحدد رقم الأسبوع في كل الموقع. وبعد آخر يوم محاضرات، صفحة Today بتعرض الفاينال بدل المحاضرات.',
    rooms: 'لما الطالب يدوس على قاعة في الجدول بيشوف هي في أنهي مبنى وأنهي دور.',
    buildings: 'لينك الخريطة اللي بيفتح لما الطالب يدوس على المبنى.',
    courses: 'اسم كل مادة ولونها ودكتورها زي ما بيظهروا في الجدول.',
    studyguides: 'اكتب الرسالة هنا وانسخها للواتساب. مش بتظهر على الموقع، بس بتتحفظ لتيمك.',
    questions: 'أسئلة الـ Practice اللي الطلبة بيحلّوها على الموقع، مقسمة على الشابترات.'
  };
  const SINGLE_ID = (coll, code) => (coll === 'settings' ? 'site' : code);

  // timetable vocabulary (same as DAYS / SLOTS on the student site)
  const DAY_LIST = [['Saturday', 'السبت'], ['Sunday', 'الأحد'], ['Monday', 'الإتنين'], ['Tuesday', 'التلات'], ['Wednesday', 'الأربع'], ['Thursday', 'الخميس']];
  const DAY_AR = Object.fromEntries(DAY_LIST.concat([['Friday', 'الجمعة']]));
  const SLOT_HOURS = [8, 9, 10, 11, 12, 1, 2, 3, 4];
  const slotRange = (start, span) => {
    const a = SLOT_HOURS[start], b = SLOT_HOURS[Math.min(8, (start || 0) + Math.max(1, span || 1) - 1)];
    return a == null ? '' : `${a}:00 – ${b}:50`;
  };
  const GROUP_LIST = [['ALL', 'الدفعة كلها'], ['ME1-01', 'ME1-01'], ['ME1-02', 'ME1-02'], ['ME1-03', 'ME1-03'], ['ME1-04', 'ME1-04'], ['SEC', 'سكشن Dynamics (SEC)']];
  const CHOICES = {
    day: DAY_LIST,
    start: SLOT_HOURS.map((x, i) => [i, `${x}:00`]),
    span: [1, 2, 3, 4, 5, 6].map((n) => [n, n === 1 ? 'ساعة واحدة (50 دقيقة)' : `${n} ساعات ورا بعض`]),
    group: GROUP_LIST
  };
  const CHOICES_BY_COLL = {
    sessions: CHOICES, dynslots: CHOICES,
    dynroadmap: { status: [['completed', 'خلص ✓'], ['upcoming', 'لسه']] },
    questions: { chapter: [[1, 'Chapter 1'], [2, 'Chapter 2'], [3, 'Chapter 3'], [4, 'Chapter 4'], [5, 'Chapter 5'], [6, 'Chapter 6']], type: [['mcq', 'اختيار من متعدد'], ['tf', 'صح وغلط']] },
    banners: { style: [['festive', 'أخضر · احتفال أو خبر حلو'], ['task', 'برتقالي · مهمة أو تنبيه'], ['dynamics', 'بنفسجي · Dynamics']] }
  };

  // Arabic labels for the fields used across the student site's data.
  const LABELS = {
    week: 'الأسبوع', code: 'المادة', id: 'المعرّف', lectures: 'المحاضرات', week_label: 'عنوان الأسبوع',
    status_badge: 'شارة الحالة', status_note: 'ملاحظة الحالة', slides_url: 'لينك السلايدات', slides_note: 'ملاحظة السلايدات',
    sheet: 'اسم الشيت', sheet_label: 'زرار الشيت', sheet_url: 'لينك الشيت', sheet_note: 'ملاحظة الشيت',
    solution_url: 'لينك الحل', solution_label: 'زرار الحل', practice: 'التدريب', playlists: 'فيديوهات الشرح',
    summaries: 'الملخصات', important_notes: 'ملاحظات مهمة', summary_title: 'عنوان الملخص', summary_url: 'لينك الملخص',
    lecture_extra_pills: 'أزرار زيادة للمحاضرة', sheet_extra_pills: 'أزرار زيادة للشيت', lecture_videos: 'فيديوهات المحاضرة الرسمية',
    minutes: 'ملخص اللي حصل في المحاضرة', the: 'الـ Take-home', covered: 'اللي اتشرح', remaining: 'اللي فاضل',
    tool: 'أداة تفاعلية', reference_url: 'لينك المرجع', recordings_url: 'لينك التسجيلات', attendance_notes_url: 'نوتس الحضور',
    title: 'العنوان', url: 'اللينك', note: 'ملاحظة', ico: 'أيقونة', text: 'النص', isSolution: 'ده حل؟', desc: 'الوصف',
    description: 'الوصف', badge: 'شارة', link: 'اللينك', type: 'النوع', instructor: 'الدكتور', dateDisplay: 'التاريخ زي ما يظهر',
    countdownBadge: 'شارة العد', date: 'التاريخ', start: 'يظهر من', deadline: 'الميعاد', dueDate: 'آخر ميعاد', room: 'المكان',
    accent: 'اللون', accentName: 'اسم اللون', submissionUrl: 'لينك التسليم', instructions: 'التعليمات', slides: 'لينك السلايدات',
    pdf: 'لينك الملف', sol: 'لينك الحل', formula: 'القوانين', content: 'المحتوى', solutionUrl: 'لينك الحل', duration: 'المدة',
    marks: 'الدرجات', officialLinks: 'لينكات رسمية', icon: 'أيقونة', deadlinesByGroup: 'المواعيد حسب السكشن', day: 'اليوم',
    folderUrl: 'لينك الفولدر', tag: 'التاج', body: 'النص', actions: 'الأزرار', label: 'كلام الزرار', action: 'أكشن',
    sheets: 'الملفات والشيتات', social: 'السوشيال', videos: 'الفيديوهات', sheetsTitle: 'عنوان قسم الملفات',
    name: 'اسم المادة', hours: 'الساعات', grading: 'توزيع الدرجات', tips: 'نصايح', links: 'اللينكات',
    folder: 'فولدر المادة', exams: 'الامتحانات',
    span: 'المدة', group: 'لمين', topic: 'الموضوع', status: 'الحالة', lecture: 'المحاضرة', tut: 'التوتوريال', lab: 'اللاب',
    no: 'رقم الـ THE', examSheet: 'لينك الشيت', sheetNum: 'رقم الشيت', tagline: 'سطر تحت العنوان', color: 'اللون', pdfs: 'الرسومات (PDF)',
    question: 'السؤال', options: 'الاختيارات', answer: 'الإجابة الصح', pageRef: 'رقم الصفحة في الكتاب', chapter: 'الشابتر',
    explanation: 'الشرح (يظهر للطالب لما يغلط)', slide: 'صفحة السلايدات',
    button: 'كلام الزرار', end: 'يختفي من', style: 'اللون', hidden: 'مخفي من الموقع', hex: 'لون المادة', bldg: 'رقم المبنى',
    floor: 'الدور', hall: 'اسم القاعة زي ما يظهر', academicStart: 'أول يوم في Week 1', teachingEnd: 'آخر يوم محاضرات', mainDrive: 'لينك درايف الترم',
    quizBadge: 'شارة الكويز على المحاضرة', quizTaskId: 'الكويز المرتبط', hasNotice: 'فيه تنبيه على المحاضرة', noticeData: 'تفاصيل التنبيه',
    slots: 'الميعاد والمكان', requirements: 'المطلوب', taskId: 'الكويز المرتبط', isDynSec: 'سكشن Dynamics'
  };
  const LABELS_BY_COLL = {
    drive: { lectures: 'المحاضرات', sheets: 'الشيتات' },
    quizzes: { lectures: 'محاضرات الكويز', sheets: 'شيتات الكويز', practice: 'تدريب' },
    capsules: { playlists: 'بلاي ليستس' },
    sessions: { start: 'الساعة', type: 'النوع', room: 'القاعة' },
    dynslots: { start: 'الساعة', type: 'النوع', room: 'القاعة' },
    finals: { start: 'بداية الامتحان', end: 'نهاية الامتحان', room: 'مكان الامتحان', marks: 'الدرجة', note: 'ملاحظة للطلبة' },
    dynroadmap: { week: 'الأسبوع', date: 'التاريخ', title: 'العنوان', slides: 'السلايدات' },
    matroadmap: { week: 'الأسبوع', date: 'التاريخ' },
    theexams: { name: 'الاسم', start: 'يبدأ', deadline: 'آخر ميعاد تسليم' },
    cad: { videos: 'فيديوهات الشرح', badge: 'الشارة' },
    banners: { icon: 'إيموجي', title: 'العنوان', text: 'النص', url: 'لينك الزرار', start: 'يظهر من' },
    courses: { name: 'اسم المادة كامل', color: 'لون CSS (متقدم)' },
    rooms: { name: 'اسم المبنى' },
    buildings: { url: 'لينك Google Maps' },
    studyguides: { title: 'العنوان', slides: 'Lecture slides', reference: 'Reference', sheet: 'الشيت', refQuestions: 'Reference questions', playlists: 'Playlists',
      closing: 'السطر الختامي', closingEmoji: 'إيموجي بعده', name: 'الاسم', note: 'ملاحظة (اختياري)', url: 'اللينك' }
  };

  const LAYOUT = {
    guides: [
      { title: 'الأسبوع', keys: ['week', 'week_label', 'status_badge', 'status_note'] },
      { title: 'المحاضرة', keys: ['lectures', 'slides_url', 'slides_note', 'recordings_url', 'attendance_notes_url', 'lecture_videos', 'lecture_extra_pills', 'minutes'] },
      { title: 'الشيت والحل', keys: ['sheet', 'sheet_label', 'sheet_url', 'sheet_note', 'solution_url', 'solution_label', 'practice', 'reference_url', 'sheet_extra_pills'] },
      { title: 'الشرح والملخصات', keys: ['playlists', 'summary_title', 'summary_url', 'summaries', 'tool'] },
      { title: 'ملاحظات', keys: ['important_notes'] }
    ],
    quizzes: [
      { title: 'الأساسيات', keys: ['title', 'type', 'instructor', 'content', 'marks', 'duration'] },
      { title: 'الميعاد والمكان', keys: ['date', 'dateDisplay', 'countdownBadge', 'start', 'deadline', 'dueDate', 'room', 'deadlinesByGroup'] },
      { title: 'الحل والتسليم', keys: ['solutionUrl', 'submissionUrl'] },
      { title: 'المذاكرة', keys: ['lectures', 'sheets', 'practice', 'formula', 'officialLinks', 'instructions'] },
      { title: 'الشكل', keys: ['accent', 'accentName'] }
    ],
    assignments: [
      { title: 'الأساسيات', keys: ['title', 'type', 'desc', 'note'] },
      { title: 'المواعيد', keys: ['day', 'start', 'deadline', 'dueDate', 'deadlinesByGroup'] },
      { title: 'اللينكات', keys: ['folderUrl', 'solutionUrl'] }
    ],
    announcements: [
      { title: 'الإعلان', keys: ['title', 'tag', 'date', 'body'] },
      { title: 'الأزرار', keys: ['actions'] }
    ],
    links: [
      { title: 'العنوان', keys: ['title', 'desc', 'sheetsTitle'] },
      { title: '', keys: ['sheets', 'videos', 'social'] }
    ],
    capsules: [
      { title: 'المادة', keys: ['name', 'hours', 'grading', 'tips'] },
      { title: '', keys: ['links', 'playlists'] }
    ],
    drive: [{ title: 'فولدرات الدرايف', keys: ['folder', 'lectures', 'sheets', 'exams'] }],
    sessions: [{ title: 'الميعاد', keys: ['day', 'start', 'span', 'group'] }, { title: 'التفاصيل', keys: ['type', 'room'] }],
    dynslots: [{ title: 'الميعاد', keys: ['day', 'start', 'span'] }, { title: 'التفاصيل', keys: ['type', 'room'] }],
    dynroadmap: [{ title: 'الأسبوع', keys: ['week', 'date', 'status'] }, { title: 'اتشرح إيه', keys: ['title', 'topic', 'slides'] }],
    matroadmap: [{ title: 'الأسبوع', keys: ['week', 'date'] }, { title: 'الجدول', keys: ['lecture', 'tut', 'lab'] }],
    theexams: [{ title: 'الـ THE', keys: ['no', 'name', 'examSheet'] }, { title: 'المواعيد', keys: ['start', 'deadline'] }],
    cad: [{ title: 'الشيت', keys: ['sheetNum', 'title', 'tagline', 'badge', 'color'] }, { title: '', keys: ['pdfs', 'videos'] }],
    questions: [{ title: 'السؤال', keys: ['chapter', 'type', 'question'] }, { title: '', keys: ['options'] }, { title: 'الإجابة', keys: ['answer', 'explanation', 'slide', 'pageRef'] }],
    banners: [{ title: 'البنر', keys: ['icon', 'title', 'text', 'style'] }, { title: 'الزرار', keys: ['button', 'url'] }, { title: 'يظهر إمتى', keys: ['start', 'end', 'hidden'] }],
    courses: [{ title: 'المادة', keys: ['name', 'instructor', 'hex', 'color'] }],
    rooms: [{ title: 'القاعة', keys: ['hall', 'bldg', 'floor', 'name'] }],
    buildings: [{ title: 'المكان', keys: ['url'] }],
    settings: [{ title: 'الترم', keys: ['academicStart', 'teachingEnd'] }, { title: 'الدرايف', keys: ['mainDrive'] }],
    studyguides: [{ title: 'العنوان', keys: ['title'] }, { title: '', keys: ['slides', 'reference', 'sheet', 'refQuestions', 'playlists'] }, { title: 'الختام', keys: ['closing', 'closingEmoji'] }]
  };
  const HIDDEN_KEYS = { guides: ['code'], quizzes: ['id', 'code'], assignments: ['id', 'code'], announcements: ['id'], capsules: ['code'],
    sessions: ['code'], finals: ['id', 'code'], studyguides: ['code'], dynslots: ['code', 'isDynSec', 'group'], questions: ['id'], cad: ['id'] };
  const REQUIRED = { guides: ['week', 'lectures'], quizzes: ['title'], assignments: ['title'], announcements: ['title'], banners: ['title'], cad: ['title'], studyguides: ['title'], questions: ['question'], sessions: ['type'], dynslots: ['type'] };
  const LONG_KEYS = ['lectures', 'body', 'desc', 'tips', 'grading', 'content', 'note', 'status_note', 'sheet_note', 'slides_note', 'covered', 'remaining', 'the', 'description', 'practice', 'explanation'];
  const DATE_KEYS = ['start', 'deadline', 'dueDate', 'end'];
  const DAY_KEYS = ['academicStart', 'teachingEnd'];
  const ARRAY_TEMPLATES = {
    'guides.playlists': { title: '', url: '' }, 'guides.summaries': { title: '', url: '' }, 'guides.lecture_videos': { title: '', url: '' },
    'guides.lecture_extra_pills': { ico: '📄', text: '', url: '' }, 'guides.sheet_extra_pills': { ico: '📄', text: '', url: '' },
    'guides.important_notes': '', 'quizzes.instructions': '', 'quizzes.lectures': { id: '', title: '', slides: '' },
    'quizzes.sheets': { id: '', title: '', pdf: '', sol: '' }, 'quizzes.practice': { id: '', title: '', url: '' },
    'quizzes.formula': { id: '', title: '' }, 'quizzes.officialLinks': { title: '', url: '', icon: '🔗' },
    'announcements.actions': { label: '', url: '' },
    'questions.options': '', 'studyguides.playlists': { name: '', note: '', url: '' }, 'cad.pdfs': { title: '', url: '' }, 'cad.videos': { title: '', url: '' }
  };
  const BLANK_ITEMS = {
    guides: { week: '', code: '', lectures: '', slides_url: '', sheet: '', sheet_url: '', solution_url: '', practice: '', playlists: [], summaries: [], important_notes: [], summary_title: '', summary_url: '' },
    quizzes: { id: '', code: '', title: '', type: 'Quiz', instructor: '', dateDisplay: '', countdownBadge: '', start: '', deadline: '', room: '', submissionUrl: '', instructions: [], lectures: [], sheets: [], practice: [], formula: [] },
    assignments: { id: '', code: '', title: '', type: 'Assignment', day: '', start: '', deadline: '', folderUrl: '', solutionUrl: '', desc: '', note: '' },
    announcements: { id: '', date: '', tag: '', title: '', body: '', actions: [] },
    links: { title: '', desc: '', sheetsTitle: '', sheets: [], videos: [], social: [] },
    capsules: { code: '', name: '', hours: '', grading: '', tips: '', links: [], playlists: [] },
    drive: { folder: '', lectures: '', sheets: '', exams: '' },
    sessions: { day: 'Sunday', start: 0, span: 2, group: 'ALL', code: '', type: 'Lecture', room: '' },
    finals: { id: '', code: '', start: '', end: '', room: '', marks: '', note: '' },
    dynslots: { day: 'Monday', start: 0, span: 3, group: 'SEC', isDynSec: true, code: 'EMC G101', type: 'Tutorial', room: '' },
    dynroadmap: { week: 1, date: '', title: '', topic: '', slides: '', status: 'upcoming' },
    matroadmap: { week: 1, date: '', lecture: '', tut: '', lab: '' },
    theexams: { no: 1, name: '', start: '', deadline: '', examSheet: '' },
    cad: { id: '', sheetNum: '', title: '', tagline: '', badge: '', color: '#10b981', pdfs: [], videos: [] },
    questions: { id: 0, chapter: 1, type: 'mcq', question: '', options: ['', '', '', ''], answer: 0, explanation: '', slide: 0, pageRef: 0 },
    banners: { icon: '📢', title: '', text: '', button: '', url: '', style: 'festive', start: '', end: '', hidden: false },
    courses: { name: '', instructor: '', hex: '#0284C7', color: '' },
    rooms: { hall: '', bldg: 0, floor: '', name: '' },
    buildings: { url: '' },
    settings: { academicStart: '', teachingEnd: '', mainDrive: '' },
    studyguides: { code: '', title: 'Study Guide for lecture ', slides: { url: '', note: '' }, reference: { note: '', url: '' },
      sheet: { name: 'AC Sheet', note: '', url: '' }, refQuestions: { note: '', url: '' }, playlists: [], closing: 'Best wishes', closingEmoji: '♥️' }
  };

  const URL_KEY = /(^url$|_url$|Url$|^link$|^slides$|^pdf$|^sol$|^examSheet$|^mainDrive$)/;
  const OK_URL = /^(https?:\/\/[^\s<>"]+|[a-z0-9-]+\.html(#[\w-]*)?|javascript:open[A-Za-z0-9]+Modal\(\))$/;

  const VERBS = {
    create: 'أضاف', update: 'عدّل', delete: 'مسح', restore: 'رجّع',
    signup: 'عمل حساب جديد', admin: 'عمل حساب الأدمن', approve: 'وافق على انضمام', decline: 'رفض طلب', remove: 'شال من التيم',
    role: 'غيّر دور', reset: 'عمل لينك باسورد جديد لـ', disable: 'قفل حساب', enable: 'فتح حساب', request: 'طلب ينضم لتيم'
  };

  // ------------------------------------------------------------------ state

  const S = {
    me: null, teams: [], courses: [], pendingRequests: 0,
    items: [], rev: '0', loadedAt: 0,
    drafts: new Map(),       // "collection/id" -> { data, baseUpdatedAt, isNew, collection, course }
    route: { name: 'home' },
    open: null,              // the one editor that is open on the page
    review: false            // the list of what's about to be published
  };

  // ------------------------------------------------------------------ DOM helpers

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'style' && typeof v === 'object') { for (const [sk, sv] of Object.entries(v)) { if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv; } }
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === 'value') el.value = v;
        else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'required') el[k] = !!v;
        else el.setAttribute(k, v === true ? '' : String(v));
      }
    }
    append(el, kids);
    return el;
  }
  function append(el, kids) {
    for (const k of kids) {
      if (k == null || k === false) continue;
      if (Array.isArray(k)) append(el, k);
      else el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return el;
  }
  const NS = 'http://www.w3.org/2000/svg';
  function icon(name, cls) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'icon' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', P[name] || name);
    if (name === 'homeFill' || name === 'play') { p.setAttribute('fill', 'currentColor'); p.setAttribute('stroke', 'none'); }
    s.appendChild(p);
    return s;
  }
  const ltr = (text, tag) => h(tag || 'bdi', { dir: 'ltr' }, text);
  const sr = (text) => h('span', { class: 'sr' }, text);
  const $ = (sel, root) => (root || document).querySelector(sel);

  function swatch(code, size) {
    const c = COURSES[code] || { color: '#8E8E93', icon: 'megaphone' };
    return h('span', { class: 'swatch' + (size ? ' ' + size : ''), style: { background: c.color } }, icon(c.icon));
  }
  const codeChip = (code) => (COURSES[code] ? h('span', { class: 'code-chip cov', style: { '--c': COURSES[code].color } }, courseName(code)) : null);
  function avatar(name, cls) {
    const colors = COURSE_LIST.map((c) => c.color).concat(['#0071E3', '#FF2D55']);
    let n = 0;
    for (const ch of String(name || '?')) n = (n * 31 + ch.codePointAt(0)) >>> 0;
    return h('span', { class: 'avatar' + (cls ? ' ' + cls : ''), style: { background: colors[n % colors.length] }, 'aria-hidden': 'true' },
      (String(name || '؟').trim()[0] || '؟').toUpperCase());
  }

  // ------------------------------------------------------------------ formatting

  const AR_DAYS = ['الأحد', 'الإتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function academicWeek(d) {
    const now = d || new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const from = settingsOf().academicStart;
    const diff = Math.round((today - (from ? new Date(from + 'T00:00') : ACADEMIC_YEAR_START)) / 864e5);
    return diff < 0 ? 1 : Math.floor(diff / 7) + 1;
  }
  function todayLine() {
    const d = new Date();
    return `${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MONTHS[d.getMonth()]}`;
  }
  function clockTime(d) {
    let hh = d.getHours();
    const mm = String(d.getMinutes()).padStart(2, '0');
    const pm = hh >= 12;
    hh = hh % 12 || 12;
    return `${hh}:${mm} ${pm ? 'م' : 'ص'}`;
  }
  function when(ms) {
    if (!ms) return '';
    const d = new Date(ms);
    const diff = (Date.now() - ms) / 1000;
    if (diff < 60) return 'دلوقتي';
    if (diff < 3600) { const m = Math.round(diff / 60); return m === 1 ? 'من دقيقة' : m === 2 ? 'من دقيقتين' : `من ${m} دقايق`; }
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (ms >= startToday) return clockTime(d);
    if (ms >= startToday - 864e5) return 'امبارح ' + clockTime(d);
    return `${d.getDate()} ${AR_MONTHS[d.getMonth()]}` + (d.getFullYear() !== now.getFullYear() ? ' ' + d.getFullYear() : '');
  }
  function plural(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return `${n} ${few}`;
    return `${n} ${many}`;
  }
  const weekNum = (w) => { const m = /(\d+)/.exec(w || ''); return m ? Number(m[1]) : 0; };
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function labelFor(coll, key) {
    return (LABELS_BY_COLL[coll] && LABELS_BY_COLL[coll][key]) || LABELS[key] || key;
  }
  const nameNode = (code) => h('bdi', null, courseName(code));
  function courseName(code) {
    return code ? (COURSES[code] ? COURSES[code].name : code) : 'كل الدفعة';
  }
  function fullCourseName(code) {
    const cap = S.items.find((i) => i.collection === 'capsules' && i.id === code);
    return (cap && cap.data.name) || courseName(code);
  }

  // ------------------------------------------------------------------ theme (auto / light / dark)

  const THEME_KEY = 'm30-theme';
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  function getTheme() { try { return localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { return 'light'; } }
  const isDark = () => { const t = getTheme(); return t === 'dark' || (t === 'auto' && darkQuery.matches); };
  function applyTheme(t) {
    try { if (t === 'light') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, t); } catch (e) { /* private mode */ }
    document.documentElement.setAttribute('data-theme', t);
    syncThemeColor();
  }
  function syncThemeColor() {
    const color = isDark() ? '#141518' : '#F5F5F7';
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', color));
    document.querySelectorAll('.theme-btn').forEach((b) => {
      b.replaceChildren(icon(isDark() ? 'sun' : 'moon'));
      b.setAttribute('aria-label', isDark() ? 'خلّيه فاتح' : 'خلّيه غامق');
      b.title = b.getAttribute('aria-label');
    });
    const t = getTheme();
    document.querySelectorAll('.seg-lg [data-theme-value]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.themeValue === t)));
  }
  darkQuery.addEventListener('change', () => { if (getTheme() === 'auto') syncThemeColor(); });
  const themeButton = () => h('button', { type: 'button', class: 'icon-btn theme-btn', onClick: () => applyTheme(isDark() ? 'light' : 'dark') });

  // ------------------------------------------------------------------ API

  async function api(method, path, body) {
    const opts = { method, credentials: 'same-origin', headers: {} };
    // The server takes writes as JSON only, a DELETE with no body included
    if (method !== 'GET') opts.headers['Content-Type'] = 'application/json';
    if (body !== undefined) opts.body = JSON.stringify(body);
    let res;
    try { res = await fetch('/api/' + path, opts); } catch (e) {
      throw Object.assign(new Error('مفيش اتصال بالإنترنت. اتأكد من النت وجرّب تاني.'), { code: 'offline' });
    }
    let data = {};
    try { data = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) {
      const err = new Error(data.message || 'حصلت مشكلة. جرّب تاني.');
      err.status = res.status; err.code = data.error; err.data = data;
      if (res.status === 401 && path !== 'me' && path !== 'login') { setTimeout(() => boot(), 0); }
      throw err;
    }
    return data;
  }

  // ------------------------------------------------------------------ toasts & dialogs

  function toast(msg, opts) {
    const o = opts || {};
    const host = $('#toast');
    const btn = o.action ? h('button', { type: 'button', onClick: () => { remove(); o.onAction(); } }, o.action) : null;
    const el = h('div', { class: 'toast' + (o.error ? ' error' : '') + (btn ? ' has-action' : ''), role: o.error ? 'alert' : 'status' }, h('span', null, msg), btn);
    host.replaceChildren(el);
    const t = setTimeout(remove, o.ms || (btn ? 6500 : 3500));
    function remove() { clearTimeout(t); el.remove(); }
    return remove;
  }

  function dialog(build) {
    return new Promise((resolve) => {
      const host = $('#dialog-host');
      const prev = document.activeElement;
      let done = false;
      const close = (v) => {
        if (done) return; done = true;
        scrim.remove();
        document.removeEventListener('keydown', onKey, true);
        if (prev && prev.focus) prev.focus();
        resolve(v);
      };
      const said = $('#toast .toast:not(.error)');
      if (said) said.remove();
      const box = build(close);
      const scrim = h('div', { class: 'scrim', onClick: (e) => { if (e.target === scrim) close(null); } }, box);
      function onKey(e) {
        if (host.lastElementChild !== scrim) return;     // another one is open on top of it
        if (e.key === 'Escape') { e.preventDefault(); close(null); }
        if (e.key === 'Tab') {
          const f = [...box.querySelectorAll('button, input, select, textarea, a[href]')].filter((x) => !x.disabled);
          if (!f.length) return;
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      document.addEventListener('keydown', onKey, true);
      host.appendChild(scrim);
      const af = box.querySelector('[data-autofocus]') || box.querySelector('button');
      if (af) af.focus();
    });
  }

  function confirmDialog(o) {
    return dialog((close) => h('div', { class: 'dialog', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'dlg-t', 'aria-describedby': 'dlg-d' },
      h('h2', { id: 'dlg-t' }, o.title),
      h('p', { id: 'dlg-d' }, o.text),
      h('div', { class: 'stack' },
        h('button', { type: 'button', class: 'btn ' + (o.danger ? 'danger' : ''), onClick: () => close(true) }, o.confirm),
        h('button', { type: 'button', class: 'btn plain', 'data-autofocus': '', onClick: () => close(false) }, o.cancel || 'رجوع'))
    )).then(Boolean);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); toast('اتنسخ ✓'); }
    catch (e) {
      const ta = h('textarea', { style: { position: 'fixed', opacity: '0' } }, text);
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('اتنسخ ✓'); } catch (e2) { toast('مقدرتش أنسخ. انسخه بإيدك.', { error: true }); }
      ta.remove();
    }
  }

  // ------------------------------------------------------------------ permissions & data access

  const isAdmin = () => !!(S.me && S.me.isAdmin);
  const activeCourses = () => S.teams.filter((t) => t.status === 'active').map((t) => t.course);
  const leadCourses = () => S.teams.filter((t) => t.status === 'active' && t.role === 'leader').map((t) => t.course);
  const canEditCourse = (code) => isAdmin() || (code != null && activeCourses().includes(code));
  const myCourses = () => (isAdmin() ? COURSE_LIST.map((c) => c.code) : COURSE_LIST.map((c) => c.code).filter((c) => activeCourses().includes(c)));
  const otherCourses = () => COURSE_LIST.map((c) => c.code).filter((c) => !myCourses().includes(c));
  const itemsOf = (coll, course) => S.items.filter((i) => i.collection === coll && (course === undefined || i.course === course));
  const findItem = (coll, id) => S.items.find((i) => i.collection === coll && i.id === id);
  const draftKey = (coll, id) => coll + '/' + id;
  const anyDirty = () => [...S.drafts.values()].some((d) => d.dirty);

  const DAY_ORDER = DAY_LIST.map((d) => d[0]);
  function sortItems(coll, list) {
    const by = (f) => list.slice().sort((a, b) => f(a.data || {}, b.data || {}) || a.position - b.position);
    if (coll === 'guides') return by((a, b) => weekNum(a.week) - weekNum(b.week));
    if (coll === 'sessions' || coll === 'dynslots') return by((a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) || a.start - b.start || String(a.group).localeCompare(String(b.group)));
    if (coll === 'dynroadmap' || coll === 'matroadmap') return by((a, b) => a.week - b.week);
    if (coll === 'theexams') return by((a, b) => a.no - b.no);
    if (coll === 'finals') return by((a, b) => String(a.start).localeCompare(String(b.start)));
    if (coll === 'questions') return by((a, b) => a.chapter - b.chapter || a.id - b.id);
    if (COLLECTIONS[coll].keyed) return list.slice().sort((a, b) => String(a.id).localeCompare(String(b.id), 'en', { numeric: true }));
    return list.slice().sort((a, b) => a.position - b.position);
  }
  function itemLabel(coll, item, full) {
    const d = item.data || {};
    if (coll === 'guides') return d.week || 'أسبوع جديد';
    if (COLLECTIONS[coll].single) return COLLECTIONS[coll].label;
    if (coll === 'sessions' || coll === 'dynslots') return `${DAY_AR[d.day] || d.day || '?'} ${SLOT_HOURS[d.start] != null ? SLOT_HOURS[d.start] + ':00' : ''}${coll === 'sessions' && d.group && d.group !== 'ALL' ? ' · ' + d.group : ''}`;
    if (coll === 'dynroadmap' || coll === 'matroadmap') return 'Week ' + (d.week || '?');
    if (coll === 'finals') return d.start ? 'فاينال ' + examDay(d.start) : 'امتحان جديد';
    if (coll === 'theexams') return `THE ${d.no || '?'}${d.name ? ' · ' + d.name : ''}`;
    if (coll === 'questions') return `Ch${d.chapter || '?'} · Q${d.id || '?'}`;
    if (coll === 'cad') return d.sheetNum || d.title || 'شيت';
    if (coll === 'courses') return item.id + (d.name ? ' · ' + d.name : '');
    if (coll === 'rooms') return String(item.id);
    if (coll === 'buildings') return 'مبنى ' + item.id;
    const t = String(d.title || 'من غير عنوان');
    return t.length > 34 && !full ? t.slice(0, 32) + '…' : t;
  }

  async function loadContent() {
    const r = await api('GET', 'content');
    S.items = r.items;
    S.rev = r.rev;
    S.loadedAt = Date.now();
    syncCourses();
  }
  // The colours come from «بيانات المواد», so changing one there changes it here too
  function syncCourses() {
    for (const it of itemsOf('courses')) if (COURSES[it.id] && /^#[0-9a-f]{6}$/i.test(it.data.hex || '')) COURSES[it.id].color = it.data.hex;
  }
  async function loadMe() {
    const r = await api('GET', 'me');
    S.me = r.member; S.teams = r.teams; S.courses = r.courses; S.pendingRequests = r.pendingRequests;
    return r;
  }

  // ------------------------------------------------------------------ routing

  // '#/c/epe-g113/quizzes/epe-quiz-1' is one item; its page is where that kind of item lives (PAGE_OF).
  function parseRoute() {
    const raw = location.hash.replace(/^#/, '');
    if (raw.startsWith('reset=')) return { name: 'reset', token: raw.slice(6) };
    const [a, b, c, d] = raw.replace(/^\//, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (!a) return { name: 'home' };
    if (a === 'login' || a === 'signup') return { name: a };
    if (a === 'c') {
      const code = codeFromSlug(b);
      if (!code) return { name: 'courses' };
      if (c === 'finals') return { name: 'finals' };
      if (c === 'tasks' || c === 'files' || c === 'tips') return { name: 'course', code, page: c, coll: { tasks: 'quizzes', files: 'links', tips: 'capsules' }[c], id: null };
      const coll = courseTabs(code).includes(c) ? c : 'guides';
      return { name: 'course', code, page: PAGE_OF[coll] || 'list', coll, id: d || null };
    }
    if (a === 'g') return { name: SITE_PAGE[b] || 'home', coll: b, id: c || null };
    if (a === 'announcements') return { name: 'news', coll: a, id: b || null };
    if (a === 'schedule') return { name: 'schedule', code: codeFromSlug(b) || null };
    if (a === 'me' || a === 'settings') return { name: 'settings' };
    if (['finals', 'tasks', 'news', 'places', 'term', 'activity', 'members', 'courses', 'more'].includes(a)) return { name: a, id: null };
    return { name: 'home' };
  }
  const go = (hash) => { if (location.hash !== hash) location.hash = hash; else render(); };
  const courseHash = (code, coll, id) => code
    ? `#/c/${slugOf(code)}/${coll || 'guides'}${id ? '/' + encodeURIComponent(id) : ''}`
    : `#/g/${coll || 'banners'}${id ? '/' + encodeURIComponent(id) : ''}`;
  // Same address, no new step in the browser's history
  const replaceHash = (hash) => { history.replaceState(null, '', hash); render(); };

  window.addEventListener('hashchange', () => { render(); });
  window.addEventListener('pagehide', () => keepDrafts(true));
  window.addEventListener('beforeunload', (e) => {
    if (!anyDirty()) return;
    keepDrafts(true);
    if (!S.kept) { e.preventDefault(); e.returnValue = ''; }   // this browser can't keep them, so ask before leaving
  });
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible' || !S.me || anyDirty() || Date.now() - S.loadedAt < 60e3) return;
    try { await Promise.all([loadMe(), loadContent()]); if (!document.activeElement || !document.activeElement.matches('input, textarea, select')) render(); } catch (e) { /* stay on what we have */ }
  });
  document.addEventListener('keydown', (e) => {
    if (!S.me || !(e.metaKey || e.ctrlKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'k') { e.preventDefault(); openSearch(); }
    if (k === 's') { e.preventDefault(); if (dirtyDrafts().length) publish(); }
  });

  // ------------------------------------------------------------------ boot

  async function boot() {
    const app = $('#app');
    const route = parseRoute();
    if (route.name === 'reset') { app.setAttribute('aria-busy', 'false'); return renderReset(route.token); }
    try {
      await loadMe();
    } catch (e) {
      S.me = null;
      app.setAttribute('aria-busy', 'false');
      if (e.code === 'offline') return renderOffline();
      let needsAdmin = false;
      try { needsAdmin = (await api('GET', 'setup')).needsAdmin; } catch (e2) { /* ignore */ }
      return renderAuth(route.name === 'signup' || needsAdmin ? 'signup' : 'login', needsAdmin);
    }
    if (!isAdmin() && !activeCourses().length) { app.setAttribute('aria-busy', 'false'); return renderPending(); }
    try { await loadContent(); } catch (e) {
      if (e.code === 'pending') return renderPending();
      return renderOffline(e.message);
    }
    app.setAttribute('aria-busy', 'false');
    if (route.name === 'login' || route.name === 'signup') history.replaceState(null, '', '#/');
    const back = S.drafts.size ? 0 : restoreDrafts();
    render();
    if (back) toast('رجّعنا تغييراتك اللي ماتنشرتش');
  }

  function renderOffline(msg) {
    $('#app').replaceChildren(h('div', { class: 'auth' }, h('div', { class: 'auth-card' },
      h('div', { class: 'auth-head' },
        h('div', { class: 'auth-logo', style: { background: '#8E8E93', boxShadow: 'none' } }, icon('alert')),
        h('h1', null, 'مش قادرين نوصل للسيرفر'),
        h('p', { class: 'auth-sub' }, msg || 'اتأكد من النت وجرّب تاني.')),
      h('button', { type: 'button', class: 'btn lg block', onClick: () => boot() }, 'جرّب تاني'))));
  }

  // ------------------------------------------------------------------ auth screens

  function authShell(title, sub, body, foot) {
    return h('div', { class: 'auth' }, h('main', { id: 'main', class: 'auth-card', tabindex: '-1' },
      h('div', { class: 'auth-head' },
        h('div', { class: 'auth-logo' }, '30'),
        h('h1', null, title),
        sub ? h('p', { class: 'auth-sub' }, sub) : null),
      body, foot ? h('div', { class: 'auth-foot' }, foot) : null));
  }
  function textField(o) {
    const id = 'f-' + o.name;
    return h('div', { class: 'field' },
      h('label', { for: id }, o.label),
      h('input', { id, name: o.name, type: o.type || 'text', autocomplete: o.autocomplete, required: o.required, placeholder: o.placeholder,
        dir: o.dir, inputmode: o.inputmode, minlength: o.minlength, value: o.value || '' }));
  }
  function errorNote(id) {
    return h('p', { id, class: 'group-note error', role: 'alert', hidden: true });
  }
  function showError(el, msg) {
    el.replaceChildren(icon('alert', 'icon-sm'), h('span', null, msg));
    el.hidden = false;
  }
  function busyButton(btn, busy, label) {
    btn.disabled = busy;
    btn.setAttribute('aria-busy', busy ? 'true' : 'false');
    btn.replaceChildren(...(busy ? [h('span', { class: 'spinner', 'aria-hidden': 'true' })] : []), label);
  }

  function renderAuth(mode, needsAdmin) {
    const app = $('#app');
    if (mode === 'login') {
      const err = errorNote('login-err');
      const btn = h('button', { type: 'submit', class: 'btn lg block' }, 'دخول');
      const form = h('form', { novalidate: true, onSubmit: async (e) => {
        e.preventDefault();
        err.hidden = true;
        const f = new FormData(form);
        if (!f.get('email') || !f.get('password')) return showError(err, 'اكتب الإيميل والباسورد.');
        busyButton(btn, true, 'بيدخل…');
        try {
          await api('POST', 'login', { email: f.get('email'), password: f.get('password') });
          history.replaceState(null, '', '#/');
          boot();
        } catch (ex) { busyButton(btn, false, 'دخول'); showError(err, ex.message); }
      } },
      h('div', { class: 'group' },
        h('div', { class: 'group-box' },
          textField({ name: 'email', label: 'الإيميل', type: 'email', autocomplete: 'email', dir: 'ltr', inputmode: 'email', required: true, placeholder: 'name@example.com' }),
          textField({ name: 'password', label: 'الباسورد', type: 'password', autocomplete: 'current-password', dir: 'ltr', required: true })),
        err),
      btn,
      h('p', { class: 'group-note', style: { textAlign: 'center' } }, 'ناسي الباسورد؟ كلّم الأدمن يبعتلك لينك تغيّره بيه.'));
      app.replaceChildren(authShell('دخول لوحة التيمات', 'لتيمات مواد Mechanical Batch 30', form,
        ['أول مرة؟ ', h('button', { type: 'button', onClick: () => { history.replaceState(null, '', '#/signup'); renderAuth('signup', needsAdmin); } }, 'اعمل حساب')]));
      $('#f-email').focus();
      return;
    }

    // sign-up
    const picked = new Set();
    const err = errorNote('signup-err');
    const teamErr = errorNote('team-err');
    const chips = h('div', { class: 'chips', role: 'group', 'aria-labelledby': 'teams-t' },
      COURSE_LIST.map((c) => {
        const chip = h('button', { type: 'button', class: 'chip', role: 'checkbox', 'aria-checked': 'false', onClick: () => {
          if (picked.has(c.code)) picked.delete(c.code); else picked.add(c.code);
          chip.setAttribute('aria-checked', String(picked.has(c.code)));
          teamErr.hidden = true;
        } }, h('span', { class: 'dot', style: { background: c.color } }), c.name, h('span', { class: 'check' }, icon('check', 'icon-sm')));
        return chip;
      }));
    const btn = h('button', { type: 'submit', class: 'btn lg block' }, needsAdmin ? 'اعمل حساب الأدمن' : 'ابعت طلب الانضمام');
    const form = h('form', { novalidate: true, onSubmit: async (e) => {
      e.preventDefault();
      err.hidden = true; teamErr.hidden = true;
      const f = new FormData(form);
      const body = { name: String(f.get('name') || '').trim(), email: String(f.get('email') || '').trim(), password: String(f.get('password') || ''), courses: [...picked] };
      if (needsAdmin) body.setupCode = String(f.get('setup') || '').trim();
      if (body.name.length < 2) return showError(err, 'اكتب اسمك بالكامل — هيظهر جنب كل تعديل تعمله.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return showError(err, 'الإيميل مش مظبوط.');
      if (body.password.length < 8) return showError(err, 'الباسورد لازم يكون 8 حروف على الأقل.');
      if (!needsAdmin && !picked.size) return showError(teamErr, 'اختار تيم واحد على الأقل.');
      if (needsAdmin && !body.setupCode) return showError(err, 'اكتب كود الإعداد.');
      busyButton(btn, true, 'بيعمل الحساب…');
      try {
        await api('POST', 'signup', body);
        history.replaceState(null, '', '#/');
        boot();
      } catch (ex) { busyButton(btn, false, needsAdmin ? 'اعمل حساب الأدمن' : 'ابعت طلب الانضمام'); showError(err, ex.message); }
    } },
    h('div', { class: 'group' },
      h('div', { class: 'group-box' },
        textField({ name: 'name', label: 'الاسم', autocomplete: 'name', required: true, placeholder: 'اسمك بالكامل' }),
        textField({ name: 'email', label: 'الإيميل', type: 'email', autocomplete: 'email', dir: 'ltr', inputmode: 'email', required: true, placeholder: 'name@example.com' }),
        textField({ name: 'password', label: 'الباسورد', type: 'password', autocomplete: 'new-password', dir: 'ltr', required: true, minlength: 8, placeholder: '\u200F8 حروف على الأقل' }),
        needsAdmin ? textField({ name: 'setup', label: 'كود الإعداد', autocomplete: 'off', dir: 'ltr', required: true }) : null),
      h('p', { class: 'group-note' }, 'اسمك هيظهر جنب كل تعديل تعمله في السجل.'),
      err),
    needsAdmin ? h('p', { class: 'group-note' }, 'ده أول حساب في اللوحة، فهيبقى الأدمن. كود الإعداد موجود في إعدادات Cloudflare.') :
      h('div', { class: 'group' },
        h('h2', { class: 'group-title', id: 'teams-t' }, 'إنت في تيم أنهي مادة؟ تقدر تختار أكتر من واحدة'),
        chips, teamErr,
        h('p', { class: 'group-note' }, 'ليدر التيم أو الأدمن هيوافق على طلبك، وبعدها تقدر تعدّل.')),
    btn);
    app.replaceChildren(authShell(needsAdmin ? 'إعداد لوحة التيمات' : 'حساب جديد', needsAdmin ? 'اعمل حساب الأدمن الأول' : 'انضم لتيم مادتك علشان تعدّل الماتيريال', form,
      needsAdmin ? null : ['عندك حساب؟ ', h('button', { type: 'button', onClick: () => { history.replaceState(null, '', '#/login'); renderAuth('login'); } }, 'سجّل دخول')]));
    $('#f-name').focus();
  }

  async function renderReset(token) {
    const app = $('#app');
    app.replaceChildren(h('div', { class: 'boot', role: 'status' }, h('span', { class: 'spinner' }), 'بيتأكد من اللينك…'));
    let check = { ok: false };
    try { check = await api('GET', 'reset/check?token=' + encodeURIComponent(token)); } catch (e) { /* treat as invalid */ }
    if (!check.ok) {
      app.replaceChildren(authShell('اللينك ده مش شغال', 'يا إما انتهى (بيفضل 48 ساعة بس) يا إما اتستخدم قبل كده. اطلب لينك جديد من الأدمن.',
        h('button', { type: 'button', class: 'btn lg block', onClick: () => { location.hash = '#/login'; boot(); } }, 'روح لصفحة الدخول')));
      return;
    }
    const err = errorNote('reset-err');
    const btn = h('button', { type: 'submit', class: 'btn lg block' }, 'احفظ الباسورد وادخل');
    const form = h('form', { novalidate: true, onSubmit: async (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const p1 = String(f.get('password') || ''), p2 = String(f.get('password2') || '');
      if (p1.length < 8) return showError(err, 'الباسورد لازم يكون 8 حروف على الأقل.');
      if (p1 !== p2) return showError(err, 'الباسوردين مش زي بعض.');
      busyButton(btn, true, 'بيحفظ…');
      try {
        await api('POST', 'reset/complete', { token, password: p1 });
        history.replaceState(null, '', '#/');
        toast('اتغيّر الباسورد ✓');
        boot();
      } catch (ex) { busyButton(btn, false, 'احفظ الباسورد وادخل'); showError(err, ex.message); }
    } },
    h('div', { class: 'group' },
      h('div', { class: 'group-box' },
        textField({ name: 'password', label: 'باسورد جديد', type: 'password', autocomplete: 'new-password', dir: 'ltr', required: true, placeholder: '\u200F8 حروف على الأقل' }),
        textField({ name: 'password2', label: 'تاني', type: 'password', autocomplete: 'new-password', dir: 'ltr', required: true })),
      err),
    btn);
    app.replaceChildren(authShell('باسورد جديد', `أهلاً ${check.name} — اختار باسورد جديد لحسابك.`, form));
    $('#f-password').focus();
  }

  function teamStatusList() {
    return h('div', { class: 'group-box' }, S.teams.length ? S.teams.map((t) => h('div', { class: 'field' },
      swatch(t.course), h('span', { class: 'readonly', style: { color: 'var(--ink)' } }, courseName(t.course), ' ', h('span', { class: 'muted' }, ltr(t.course))),
      t.status === 'pending' ? h('span', { class: 'pill warn' }, 'مستني الموافقة') : h('span', { class: 'pill ok' }, t.role === 'leader' ? 'ليدر' : 'عضو')
    )) : h('div', { class: 'array-empty' }, 'مش في أي تيم لسه.'));
  }
  function requestTeamGroup(after) {
    const free = COURSE_LIST.filter((c) => !S.teams.some((t) => t.course === c.code));
    if (!free.length) return null;
    return h('div', { class: 'group' },
      h('h2', { class: 'group-title' }, 'اطلب تنضم لتيم تاني'),
      h('div', { class: 'chips' }, free.map((c) => h('button', { type: 'button', class: 'chip add', onClick: async (e) => {
        const b = e.currentTarget;
        b.disabled = true;
        try { await api('POST', 'memberships/request', { course: c.code }); await loadMe(); toast(`اتبعت طلبك لتيم ${c.name}`); after(); }
        catch (ex) { toast(ex.message, { error: true }); b.disabled = false; }
      } }, icon('plus', 'icon-sm'), c.name))));
  }
  async function logout() {
    if (anyDirty() && !(await confirmDialog({ title: 'تخرج من غير ما تنشر؟', text: 'فيه تغييرات مانشرتهاش هتضيع.', confirm: 'اخرج', danger: true }))) return;
    try { await api('POST', 'logout', {}); } catch (e) { /* ignore */ }
    S.me = null; S.drafts.clear(); S.items = []; S.open = null; S.lastPage = null;
    try { localStorage.removeItem(KEEP); } catch (e) { /* private mode */ }
    history.replaceState(null, '', '#/login');
    boot();
  }

  function renderPending() {
    const app = $('#app');
    const body = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '22px' } },
      h('div', { class: 'group' }, h('h2', { class: 'group-title' }, 'التيمات اللي طلبتها'), teamStatusList()),
      requestTeamGroup(renderPending),
      h('button', { type: 'button', class: 'btn lg block', onClick: async (e) => {
        busyButton(e.currentTarget, true, 'بيشوف…');
        await boot();
      } }, 'شوف لو اتوافق عليك'),
      h('button', { type: 'button', class: 'btn plain block', onClick: logout }, 'خروج'));
    app.replaceChildren(authShell('طلبك مستني الموافقة', `أهلاً ${S.me.name}. ليدر التيم أو الأدمن لازم يوافق الأول، وبعدها هتقدر تعدّل ماتيريال مادتك.`, body));
  }

  // ------------------------------------------------------------------ app shell

  function render() {
    if (!S.me) return boot();
    const route = parseRoute();
    if (route.name === 'reset') return renderReset(route.token);
    if (route.name === 'login' || route.name === 'signup') { history.replaceState(null, '', '#/'); route.name = 'home'; }
    if (['places', 'term'].includes(route.name) && !isAdmin()) route.name = 'home';
    if (route.name === 'news' && !isAdmin() && !itemsOf('announcements').length) route.name = 'home';
    if ((route.name === 'courses' || route.name === 'more') && !isPhone()) route.name = 'home';
    const key = [route.name, route.code, route.page, route.page === 'week' || route.page === 'list' ? route.coll : ''].join('|');
    const samePage = S.lastPage === key;
    const scroll = samePage ? window.scrollY : 0;
    const coverAt = $('.cover') ? $('.cover').scrollTop : 0;
    S.route = route;
    S.lastPage = key;
    if (S.openOn !== location.hash) { S.open = null; S.openOn = location.hash; }
    const views = { home: viewHome, courses: viewCourses, more: viewMore, course: viewCourse, schedule: viewSchedule, finals: viewFinals, tasks: viewAllTasks,
      news: viewNews, places: viewPlaces, term: viewTerm, activity: viewActivity, members: viewMembers, settings: viewSettings };
    const main = h('main', { id: 'main', class: 'main at-' + route.name, tabindex: '-1' });
    const cover = route.name === 'course' ? courseCover(route) : null;
    $('#app').replaceChildren(h('div', { class: 'shell' + (cover ? ' has-cover' : '') }, sidebar(route), cover, main, tabbar(route)),
      h('datalist', { id: 'rooms' }, itemsOf('rooms').map((r) => h('option', { value: r.id }))));
    views[route.name](main, route);
    main.append(publishBar());
    if (cover && samePage) cover.scrollTop = coverAt;
    syncThemeColor();
    window.scrollTo(0, scroll);
    if (S.wantField) focusWanted();
  }

  function roleLine() {
    if (isAdmin()) return 'الأدمن';
    const lead = leadCourses();
    if (lead.length) return 'ليدر تيم ' + lead.map(courseName).join(' و');
    const act = activeCourses();
    return act.length ? 'تيم ' + act.map(courseName).join(' و') : 'مستني الموافقة';
  }

  const mark = () => h('span', { class: 'mark', 'aria-hidden': 'true' }, '30');
  const dot = (code) => h('i', { class: 'dot', style: { background: (COURSES[code] || {}).color || '#8E8E93' } });
  const cover$ = (code) => ({ '--c': (COURSES[code] || { color: '#8E8E93' }).color });

  function sidebar(route) {
    const item = (href, label, ic, on, extra) => h('a', { href, 'aria-current': on ? 'page' : null }, icon(ic), h('span', { class: 'grow ellipsis' }, label), extra || null);
    const count = (n) => (n ? h('em', null, String(n)) : null);
    const course = (code) => h('a', { href: courseHash(code), 'aria-current': route.name === 'course' && route.code === code ? 'page' : null },
      dot(code), h('span', { class: 'grow ellipsis', dir: 'ltr' }, courseName(code)), canEditCourse(code) ? count(itemsOf('guides', code).length) : icon('eye', 'icon-sm'), canEditCourse(code) ? null : sr(' مشاهدة بس'));
    const left = upcomingFinals().length;
    return h('aside', { class: 'side', 'aria-label': 'القائمة' },
      h('div', { class: 'brand' }, mark(), h('div', null, h('b', null, 'mecha30'), h('small', null, 'لوحة التيمات')), themeButton()),
      h('button', { type: 'button', class: 'find', onClick: () => openSearch() }, icon('search'), 'دوّر على أي حاجة', h('kbd', { dir: 'ltr' }, /Mac|iP/.test(navigator.platform || '') ? '⌘ K' : 'Ctrl K')),
      h('nav', { class: 'nav', 'aria-label': 'الأساسي' },
        item('#/', 'الرئيسية', 'home', route.name === 'home'),
        item('#/schedule', 'الجدول الأسبوعي', 'cal', route.name === 'schedule'),
        item('#/finals', 'الفاينال', 'exam', route.name === 'finals', count(left)),
        item('#/tasks', 'الكويزات والأسايمنت', 'tasks', route.name === 'tasks'),
        isAdmin() ? item('#/news', 'الإعلانات والبنرات', 'megaphone', route.name === 'news')
          : itemsOf('announcements').length ? item('#/news', 'الإعلانات', 'megaphone', route.name === 'news') : null),
      h('nav', { class: 'nav', 'aria-label': 'المواد' }, h('h6', null, isAdmin() ? 'المواد' : 'موادك'), myCourses().map(course)),
      otherCourses().length ? h('nav', { class: 'nav quiet', 'aria-label': 'مواد تانية' }, h('h6', null, 'مواد تانية · مشاهدة بس'), otherCourses().map(course)) : null,
      h('nav', { class: 'nav', 'aria-label': 'الموقع والفريق' }, h('h6', null, isAdmin() ? 'الموقع والفريق' : 'الفريق'),
        isAdmin() ? item('#/places', 'القاعات والمباني', 'pin', route.name === 'places') : null,
        isAdmin() ? item('#/term', 'الترم وبيانات المواد', 'gear', route.name === 'term') : null,
        item('#/members', 'الأعضاء', 'people', route.name === 'members', S.pendingRequests ? h('em', { class: 'hot' }, String(S.pendingRequests), sr(' طلبات انضمام مستنية')) : null),
        item('#/activity', 'سجل التعديلات', 'clock', route.name === 'activity')),
      h('a', { class: 'me', href: '#/settings', 'aria-current': route.name === 'settings' ? 'page' : null, 'aria-label': 'حسابك والإعدادات: ' + S.me.name },
        avatar(S.me.name), h('span', { class: 'who' }, h('b', { class: 'ellipsis' }, S.me.name), h('small', { class: 'ellipsis' }, roleLine()))));
  }

  // The phone's own way around: four places under the thumb, and search on top of the first
  function tabbar(route) {
    const tab = (href, label, ic, on, badge) => h('a', { href, 'aria-current': on ? 'page' : null }, icon(ic), h('span', null, label),
      badge ? h('span', { class: 'badge' }, String(badge), sr(' طلبات مستنية')) : null);
    return h('nav', { class: 'tabbar', 'aria-label': 'التنقل' },
      tab('#/', 'الرئيسية', 'home', route.name === 'home'),
      tab('#/courses', 'المواد', 'book', route.name === 'courses' || route.name === 'course'),
      tab('#/schedule', 'الجدول', 'cal', route.name === 'schedule'),
      tab('#/more', 'المزيد', 'more', !['home', 'courses', 'course', 'schedule'].includes(route.name), S.pendingRequests));
  }

  // Every page starts with this: a name, one line about it, and its buttons
  function pageHead(o) {
    return h('header', { class: 'head' },
      o.back && isPhone() ? h('a', { class: 'icon-btn back', href: o.back, 'aria-label': 'رجوع' }, icon('back')) : null,
      h('div', { class: 'head-t' }, h('h1', { dir: o.dir || null }, o.title), o.sub ? h('p', null, o.sub) : null),
      o.actions ? h('div', { class: 'head-a' }, o.actions) : null);
  }
  const page = (main, ...kids) => { const box = h('div', { class: 'page' }, kids); main.append(box); return box; };

  // ------------------------------------------------------------------ what's typed and not published yet

  // Every edit goes to a draft first. Drafts can be open on several things at once; one bar publishes them all.
  const newId = (code) => 'new@' + (code || '');
  const dirtyDrafts = () => [...S.drafts.values()].filter((d) => d.dirty);
  const draftOf = (it) => S.drafts.get(draftKey(it.collection, it.id));
  const dataOf = (it) => (draftOf(it) || it).data;

  function getDraft(coll, item) {
    const key = draftKey(coll, item.id);
    let d = S.drafts.get(key);
    if (!d || (!d.dirty && d.baseUpdatedAt !== item.updatedAt)) {
      d = { collection: coll, id: item.id, course: item.course, data: clone(item.data), original: clone(item.data), baseUpdatedAt: item.updatedAt, isNew: false, dirty: false };
      S.drafts.set(key, d);
    }
    return d;
  }
  const keysOf = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])];
  // A row that was added and left blank is not a change
  function touch(d) {
    const was = d.dirty, a = tidyData(d), b = tidyData({ collection: d.collection, data: d.original, original: d.original });
    d.dirty = keysOf(a, b).some((k) => !same(a[k], b[k])) || !!(d.isNew && d.newKey);
    if (was !== d.dirty) document.querySelectorAll(`[data-d="${CSS.escape(draftKey(d.collection, d.id))}"]`).forEach((el) => el.classList.toggle('dirty', d.dirty));
    syncBar();
    keepDrafts();
  }

  // Kept on this device, so closing the tab or a phone that runs out of memory loses nothing
  const KEEP = 'm30-drafts';
  let keepTimer = 0;
  S.kept = true;
  function keepDrafts(now) {
    clearTimeout(keepTimer);
    if (!now) { keepTimer = setTimeout(() => keepDrafts(true), 400); return; }
    if (!S.me) return;
    try {
      const list = dirtyDrafts();
      if (list.length) localStorage.setItem(KEEP, JSON.stringify({ by: S.me.id, list })); else localStorage.removeItem(KEEP);
      S.kept = true;
    } catch (e) { S.kept = false; }
  }
  function restoreDrafts() {
    let k = null;
    try { k = JSON.parse(localStorage.getItem(KEEP) || 'null'); } catch (e) { /* nothing kept */ }
    if (!k || k.by !== S.me.id || !Array.isArray(k.list)) return 0;
    let n = 0;
    for (const d of k.list) {
      if (!d || !COLLECTIONS[d.collection] || !d.data) continue;
      if (!(d.course ? canEditCourse(d.course) : isAdmin()) || (!d.isNew && !findItem(d.collection, d.id))) continue;
      d.dirty = true;
      S.drafts.set(draftKey(d.collection, d.id), d);
      n++;
    }
    return n;
  }

  const draftTitle = (d) => {
    const on = d.course ? courseName(d.course) + ' · ' : '';
    if (d.collection === 'finals') return 'فاينال ' + courseName(d.course);
    if (d.isNew) return on + (d.collection === 'guides' && d.data.week ? d.data.week : COLLECTIONS[d.collection].one + ' جديد');
    return on + itemLabel(d.collection, findItem(d.collection, d.id) || d);
  };
  const draftHash = (d) => (d.collection === 'finals' ? '#/finals' : courseHash(d.course, d.collection, COLLECTIONS[d.collection].single ? null : d.isNew ? 'new' : d.id));
  // The names of what changed, for the bar: "لينك الحل · فيديوهات الشرح"
  function changedKeys(d) {
    const a = tidyData(d), b = tidyData({ collection: d.collection, data: d.original, original: d.original });
    return keysOf(a, b).filter((k) => !same(a[k], b[k]) && !(HIDDEN_KEYS[d.collection] || []).includes(k));
  }

  let bar = null;
  function publishBar() { bar = h('div', { class: 'pub', role: 'region', 'aria-label': 'تغييرات لسه ماتنشرتش', hidden: true }); syncBar(); return bar; }
  const onlyRooms = (d) => !d.isNew && ['finals', 'quizzes', 'assignments'].includes(d.collection) && changedKeys(d).every((k) => k === 'room');

  function syncBar() {
    const list = dirtyDrafts();
    const pub = $('#pub-rooms');
    if (pub) { pub.disabled = S.busy || !list.some(onlyRooms); }
    if (!bar) return;
    // Home has its own button for the halls typed there
    bar.hidden = !list.length || (!!pub && list.every(onlyRooms) && !S.review);
    if (bar.hidden) return;
    const n = list.reduce((s, d) => s + (d.isNew ? 1 : Math.max(1, changedKeys(d).length)), 0);
    const what = list.length === 1 && !list[0].isNew ? changedKeys(list[0]).map((k) => labelFor(list[0].collection, k)).join(' · ') : list.map(draftTitle).join('، ');
    const priv = list.every((d) => d.collection === 'studyguides');
    bar.replaceChildren(...(S.review ? [reviewList(list)] : []),
      h('div', { class: 'pub-row' },
        h('button', { type: 'button', class: 'pub-t', 'aria-expanded': String(!!S.review), onClick: () => { S.review = !S.review; syncBar(); } },
          h('b', null, n === 1 ? 'تغيير واحد لسه ماتنشرش' : `${plural(n, '', 'تغييرين', 'تغييرات', 'تغيير')} لسه ماتنشروش`), h('span', { class: 'ellipsis', dir: 'auto' }, what), icon(S.review ? 'down' : 'up', 'icon-sm')),
        h('button', { type: 'button', class: 'btn quiet', disabled: S.busy, onClick: () => discard(list) }, icon('undo', 'icon-sm'), 'رجّع'),
        h('button', { type: 'button', id: 'save-btn', class: 'btn white', disabled: S.busy, 'aria-busy': S.busy ? 'true' : null, onClick: () => publish() },
          S.busy ? h('span', { class: 'spinner', 'aria-hidden': 'true' }) : null, S.busy ? 'بينشر…' : priv ? 'احفظ' : 'انشر للطلبة')));
  }
  function reviewList(list) {
    return h('div', { class: 'pub-list' }, list.map((d) => h('div', { class: 'pub-item' },
      h('div', { class: 'pub-h' }, h('a', { href: draftHash(d), onClick: () => { S.review = false; } }, h('bdi', null, draftTitle(d))),
        h('button', { type: 'button', class: 'btn quiet s', onClick: () => discard([d]) }, 'رجّع دي')),
      d.isNew ? null : diffView({ collection: d.collection, before: d.original, after: d.data }))));
  }

  function discard(list) {
    const kept = list.map((d) => ({ d, data: d.data, newKey: d.newKey }));
    list.forEach((d) => { S.drafts.delete(draftKey(d.collection, d.id)); });
    keepDrafts(true);
    if (!dirtyDrafts().length) S.review = false;
    render();
    toast('رجعت زي ما كانت', { action: 'هات تغييراتي', onAction: () => {
      kept.forEach(({ d }) => S.drafts.set(draftKey(d.collection, d.id), d));
      keepDrafts(true);
      render();
    } });
  }

  // ------------------------------------------------------------------ publishing

  // An editor that wasn't filled leaves nothing behind: no empty link, no key the site never had
  function tidyData(draft) {
    const out = clone(draft.data);
    const blank = (x) => x === '' || x == null || (typeof x === 'object' && !Array.isArray(x) && Object.entries(x).every(([k, v]) => ['id', 'ico', 'icon', 'isSolution'].includes(k) || v === '' || v == null));
    for (const k of Object.keys(out)) {
      if (Array.isArray(out[k]) && !(draft.collection === 'questions' && k === 'options')) out[k] = out[k].filter((x) => !blank(x));
      if (!(k in draft.original) && (out[k] === '' || (Array.isArray(out[k]) && !out[k].length) || (out[k] && typeof out[k] === 'object' && !Array.isArray(out[k]) && blank(out[k])))) delete out[k];
    }
    if (typeof out.room === 'string') out.room = out.room.trim();
    return out;
  }

  async function putDraft(d) {
    const { collection: coll } = d;
    if (d.isNew && coll === 'questions') d.data.id = itemsOf('questions').filter((q) => q.data.chapter === d.data.chapter).reduce((m, q) => Math.max(m, Number(q.data.id) || 0), 0) + 1;
    if (d.isNew && coll === 'cad') {
      d.data.id = 'sheet-' + (slugify(d.data.sheetNum || '') || Date.now().toString(36)).replace(/^sheet-/, '');
      if (findItem('cad', d.data.id)) d.data.id += '-' + Date.now().toString(36);
    }
    const id = d.isNew ? newIdFor(coll, d) : d.id;
    if (d.isNew && ['quizzes', 'assignments', 'announcements'].includes(coll)) d.data.id = id;
    const data = tidyData(d);
    const r = await api('PUT', `items/${coll}/${encodeURIComponent(id)}`, { data, baseUpdatedAt: d.isNew ? null : d.baseUpdatedAt, create: d.isNew });
    let it = findItem(coll, id);
    if (!it) {
      const pos = itemsOf(coll).map((x) => x.position);
      it = { collection: coll, id, course: d.course == null ? null : FIXED_COURSE[coll] || d.course, position: coll === 'announcements' ? Math.min(0, ...pos) - 1 : Math.max(0, ...pos) + 1, canEdit: true };
      S.items.push(it);
    }
    Object.assign(it, { data: clone(data), updatedAt: r.updatedAt || Date.now(), updatedBy: r.unchanged ? it.updatedBy : S.me.name });
    S.drafts.delete(draftKey(coll, d.id));
    if (coll === 'courses') syncCourses();
    return it;
  }

  async function publish(only) {
    const list = only || dirtyDrafts();
    if (!list.length || S.busy) return;
    for (const d of list) {
      const problem = validateDraft(d.collection, d, sortItems(d.collection, d.course == null ? itemsOf(d.collection) : itemsOf(d.collection, d.course)));
      if (problem) {
        toast(list.length > 1 ? `${draftTitle(d)}: ${problem.msg}` : problem.msg, { error: true, ms: 6000 });
        S.wantField = problem.field;
        S.review = false;
        go(draftHash(d));
        return;
      }
    }
    S.busy = true;
    syncBar();
    let done = 0, failed = null;
    const news = {};
    for (const d of list) {
      const was = d.id;
      try {
        const it = await putDraft(d);
        if (d.isNew) news[draftKey(d.collection, was)] = it;
        done++;
      } catch (e) {
        if (e.code === 'conflict' && e.data && e.data.item) {
          const choice = await conflictDialog(d);
          if (choice === 'mine') { d.baseUpdatedAt = e.data.item.updatedAt; try { await putDraft(d); done++; } catch (e2) { failed = e2; } } else if (choice === 'theirs') {
            Object.assign(findItem(d.collection, d.id), { data: clone(e.data.item.data), updatedAt: e.data.item.updatedAt });
            S.drafts.delete(draftKey(d.collection, d.id));
          } else failed = { message: '' };
        } else failed = Object.assign(e, { on: d });
        if (failed) break;
      }
    }
    S.busy = false;
    if (!failed) S.open = null;
    S.loadedAt = Date.now();
    if (!dirtyDrafts().length) S.review = false;
    keepDrafts(true);
    if (failed) {
      if (failed.message) toast(list.length > 1 ? `${draftTitle(failed.on || list[done])}: ${failed.message}` : failed.message, { error: true, ms: 7000 });
      const m = /(?:الخانة|اللينك في|الأكشن في) ([\w.[\]]+)/.exec(failed.message || '');
      S.wantField = m ? m[1] : null;
    } else if (done) {
      toast(list.every((d) => d.collection === 'studyguides') ? 'اتحفظت ✓ دوس «انسخها» وابعتها' : done === 1 ? 'اتنشر ✓ الطلبة شايفينه دلوقتي' : `اتنشروا ✓ الـ ${done} عند الطلبة دلوقتي`);
    }
    const r = S.route;
    const born = r.name && r.id && isNewId(r.id) ? news[draftKey(r.coll, newId(r.code))] : null;
    if (born) replaceHash(courseHash(r.code || null, r.coll, born.id)); else render();
  }

  // The field a problem is about, if the page shows it
  function focusWanted() {
    const f = S.wantField;
    S.wantField = null;
    if (!f) return;
    const find = () => document.querySelector(`[data-path="${CSS.escape(f)}"]`) || document.querySelector(`[data-path^="${CSS.escape(f.split(/[.[]/)[0])}"]`);
    const show = (el) => {
      el.focus();
      const box = el.closest('.fl, .field');
      if (box) box.classList.add('invalid');
      el.scrollIntoView({ block: 'center' });
    };
    // The page may still be opening the editor that holds it; if none does, it's in the list of all fields
    setTimeout(() => {
      const el = find(), all = $('details.all');
      if (el) return show(el);
      if (all) { all.open = true; setTimeout(() => { const x = find(); if (x) show(x); }, 60); }
    }, 60);
  }

  const conflictDialog = (d) => dialog((close) => h('div', { class: 'dialog', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'cf-t' },
    h('h2', { id: 'cf-t' }, 'حد تاني عدّل ', h('bdi', null, draftTitle(d))),
    h('p', null, 'فيه حد من التيم نشر تعديل عليها وإنت بتعدّل. تحب تعمل إيه؟'),
    h('div', { class: 'stack' },
      h('button', { type: 'button', class: 'btn', 'data-autofocus': '', onClick: () => close('theirs') }, 'هات نسختهم وسيب تعديلاتي'),
      h('button', { type: 'button', class: 'btn danger', onClick: () => close('mine') }, 'انشر نسختي فوق بتاعتهم'),
      h('button', { type: 'button', class: 'btn plain', onClick: () => close(null) }, 'رجوع'))));

  async function removeItem(coll, id, name) {
    const ok = await confirmDialog({ title: `تمسح ${name}؟`, text: coll === 'studyguides' ? 'تقدر ترجّعها من السجل بعدين.' : 'هيختفي من الموقع عند الطلبة فوراً. تقدر ترجّعه من السجل بعدين.', confirm: 'امسح', danger: true });
    if (!ok) return;
    const it = findItem(coll, id);
    try {
      await api('DELETE', `items/${coll}/${encodeURIComponent(id)}`);
      S.items = S.items.filter((x) => x !== it);
      S.drafts.delete(draftKey(coll, id));
      keepDrafts(true);
      if (S.route.id === id) go(courseHash(it.course, coll)); else render();
      toast(`اتمسح ${name}`, { action: 'تراجع', onAction: async () => {
        try {
          const r = await api('PUT', `items/${coll}/${encodeURIComponent(it.id)}`, { data: it.data, create: true });
          S.items.push(Object.assign(it, { updatedAt: r.updatedAt, updatedBy: S.me.name }));
          render();
          toast('رجع ✓');
        } catch (e) { toast(e.message, { error: true }); }
      } });
    } catch (e) { toast(e.message, { error: true }); }
  }

  // ------------------------------------------------------------------ dates people say

  const settingsOf = () => (findItem('settings', 'site') || { data: {} }).data;
  const teachingOver = () => { const end = settingsOf().teachingEnd; return !!end && new Date(end + 'T23:59') < new Date(); };
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const daysTo = (iso) => Math.round((midnight(new Date(String(iso).length === 10 ? iso + 'T00:00' : iso)) - midnight(new Date())) / 864e5);
  const dayUnit = (n) => (n >= 3 && n <= 10 ? 'أيام' : 'يوم');
  function dayWords(n) {
    if (n === 0) return 'النهارده';
    if (n === 1) return 'بكرة';
    if (n === 2) return 'بعد بكرة';
    if (n === -1) return 'امبارح';
    return n > 0 ? `بعد ${n} ${dayUnit(n)}` : `من ${plural(-n, 'يوم', 'يومين', 'أيام', 'يوم')}`;
  }
  // When a quiz or an assignment is due, the way the site reads it
  const dueOf = (d) => {
    const g = d.deadlinesByGroup && Object.values(d.deadlinesByGroup).filter(Boolean).sort();
    return (g && g.length ? g[g.length - 1] : '') || d.dueDate || d.deadline || d.date || d.start || '';
  };
  const WORK = /assign|take|home|project|report|أسا|اسا|تسليم/i;
  const isWork = (coll, d) => coll === 'assignments' || coll === 'theexams' || WORK.test(d.type || '');
  // The site shows an assignment that is also in the quizzes once, as the quiz
  const tasksOf = (code) => itemsOf('quizzes', code).concat(itemsOf('assignments', code).filter((a) => !findItem('quizzes', a.id)));

  // ------------------------------------------------------------------ home

  function roomInput(it, coll) {
    const d = dataOf(it), lock = !canEditCourse(it.course);
    return h('label', { class: 'in room' }, icon('pin'), sr('مكان ' + (coll === 'finals' ? 'فاينال ' : '') + courseName(it.course)),
      h('input', { value: d.room || '', placeholder: lock ? 'لسه من غير مكان' : coll === 'finals' ? 'اكتب المكان' : 'اكتب القاعة', list: 'rooms', dir: 'auto', autocomplete: 'off', enterkeyhint: 'done', disabled: lock,
        onInput: (e) => { const dr = getDraft(coll, it); dr.data.room = e.target.value; touch(dr); },
        onKeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); const mine = dirtyDrafts().filter(onlyRooms); if (mine.length) publish(mine); } } }));
  }

  // One exam as the coloured card students see it: how long is left, when, and where
  function ticket(it, big) {
    const coll = it.collection, d = dataOf(it), code = it.course, at = coll === 'finals' ? d.start : dueOf(d);
    const n = daysTo(at), done = Date.parse(coll === 'finals' ? d.end : at) < Date.now();
    const edit = coll === 'finals'
      ? h('button', { type: 'button', class: 'tk-e', 'aria-label': (canEditCourse(code) ? 'عدّل' : 'شوف') + ' ميعاد فاينال ' + courseName(code), onClick: () => finalSheet(it) }, icon(canEditCourse(code) ? 'edit' : 'eye'))
      : h('a', { class: 'tk-e', href: courseHash(code, coll, it.id), 'aria-label': 'افتح ' + itemLabel(coll, it) }, icon('edit'));
    return h('article', { class: 'tk cov' + (big ? ' big' : '') + (done ? ' done' : ''), style: cover$(code) },
      h('div', { class: 'r' }, ltr(code, 'b'), edit),
      h('h2', null, h('bdi', null, courseName(code))),
      done ? h('div', { class: 'n word' }, h('strong', null, 'خلص')) : n < 2 ? h('div', { class: 'n word' }, h('strong', null, dayWords(n))) : h('div', { class: 'n' }, h('strong', null, String(n)), h('span', null, dayUnit(n))),
      h('p', null, examDay(at), h('br'), coll === 'finals' ? ltr(examTimes(d)) : h('bdi', { class: 'tk-q' }, d.title || '')),
      coll === 'finals' || !isWork(coll, d) ? roomInput(it, coll) : null);
  }

  function homeTickets() {
    const mine = new Set(myCourses());
    const finals = upcomingFinals().filter((f) => mine.has(f.course) && daysTo(f.data.start) <= 45);
    const quizzes = [...mine].flatMap((c) => tasksOf(c)).filter((q) => { const t = Date.parse(dueOf(q.data)); return t && t > Date.now() && daysTo(dueOf(q.data)) <= 14; });
    const at = (it) => Date.parse(it.collection === 'finals' ? it.data.start : dueOf(it.data));
    return finals.concat(quizzes).sort((a, b) => at(a) - at(b)).slice(0, 5);
  }

  function viewHome(main) {
    const tickets = homeTickets(), first = tickets[0];
    const teaching = !teachingOver(), week = academicWeek();
    const noRoom = tickets.filter((t) => canEditCourse(t.course) && !String(t.data.room || '').trim() && (t.collection === 'finals' || !isWork(t.collection, t.data)));
    const late = teaching ? myCourses().filter((c) => !itemsOf('guides', c).some((g) => weekNum(g.data.week) >= week)) : [];
    const title = first ? [first.collection === 'finals' ? 'فاينال ' : '', h('bdi', null, first.collection === 'finals' ? courseName(first.course) : `${courseName(first.course)}: ${itemLabel(first.collection, first)}`), ' ', dayWords(daysTo(first.collection === 'finals' ? first.data.start : dueOf(first.data)))]
      : teaching ? ['الأسبوع ', String(week)] : 'مفيش امتحانات جاية';
    const sub = [todayLine(), noRoom.length ? ` · ${plural(noRoom.length, 'امتحان واحد', 'امتحانين', 'امتحانات', 'امتحان')} من غير مكان. ${isPhone() ? '' : 'اكتب المكان هنا وانشره مرة واحدة.'}` : '',
      late.length ? ` · ${plural(late.length, 'مادة واحدة', 'مادتين', 'مواد', 'مادة')} من غير أسبوع ${week}` : ''];
    const rooms = tickets.some((t) => canEditCourse(t.course));
    page(main,
      pageHead({ title, sub, actions: isPhone()
        ? [h('button', { type: 'button', class: 'icon-btn lg', 'aria-label': 'دوّر على أي حاجة', onClick: () => openSearch() }, icon('search')), h('a', { class: 'm-me', href: '#/settings', 'aria-label': 'حسابك والإعدادات' }, avatar(S.me.name))]
        : rooms ? h('button', { type: 'button', id: 'pub-rooms', class: 'btn', disabled: true, onClick: () => publish(dirtyDrafts().filter(onlyRooms)) }, icon('check'), 'انشر الأماكن') : null }),
      tickets.length ? h('section', { class: 'tix n' + tickets.length, 'aria-label': 'الامتحانات الجاية' }, tickets.map((t, i) => ticket(t, !i))) : null,
      h('div', { class: 'two' },
        h('section', { 'aria-labelledby': 'h-courses' }, h('h3', { id: 'h-courses' }, isAdmin() ? 'المواد' : 'موادك', h('small', null, 'دوس على أي أسبوع عشان تعدّله')),
          h('div', { class: 'card' }, courseRows(teaching ? week : 0))),
        teamCard()));
  }

  function courseRows(now) {
    const codes = myCourses();
    const last = (c) => itemsOf('guides', c).reduce((m, g) => Math.max(m, weekNum(g.data.week)), 0);
    const cols = Math.max(7, now, ...codes.map(last));
    return codes.map((code) => {
      const weeks = new Map(itemsOf('guides', code).map((g) => [weekNum(g.data.week), g]));
      const n = tasksOf(code).length, l = fileCount(code);
      const few = codes.length <= 3 && !isPhone(), to = (p, ic, label, num) => h('a', { class: 'ch', href: courseHash(code, p) }, icon(ic), h('span', null, label), num ? h('em', null, String(num)) : null);
      return h('div', { class: 'cr' + (few ? ' few' : ''), style: cover$(code) }, h('i', { class: 'bar' }),
        h('a', { class: 'nm', href: courseHash(code) }, h('bdi', null, courseName(code))),
        h('div', { class: 'wk' }, Array.from({ length: cols }, (_, i) => {
          const g = weeks.get(i + 1), dirty = g && draftOf(g) && draftOf(g).dirty;
          return h('a', { class: (g ? 'cov on' : '') + (i + 1 === now ? ' now' : '') + (dirty ? ' dirty' : ''), href: courseHash(code, 'guides', g ? g.id : 'new-' + (i + 1)), title: g ? shortTopic(g.data.lectures) : null,
            'data-d': g ? draftKey('guides', g.id) : null, 'aria-label': g ? `أسبوع ${i + 1}: ${shortTopic(g.data.lectures)}` : `ضيف أسبوع ${i + 1}` }, String(i + 1));
        }), h('a', { class: 'add', href: courseHash(code, 'guides', 'new'), 'aria-label': `أسبوع جديد في ${courseName(code)}` }, icon('plus'))),
        few ? h('div', { class: 'chs' }, to('tasks', 'tasks', 'الكويزات والأسايمنت', n), to('files', 'link', 'الملفات والفيديوهات', l), to('drive', 'folder', 'درايف المادة'), to('tips', 'tip', 'النصايح وتوزيع الدرجات'), to('studyguides', 'chat', 'رسايل الواتساب'))
          : [h('a', { class: 'mut sm', href: courseHash(code, 'tasks') }, n ? `${n} كويز وأسايمنت` : 'مفيش كويزات'),
            h('a', { class: 'mut sm last', href: courseHash(code, 'files') }, `${l} لينك`)]);
    });
  }

  function teamCard() {
    const box = h('div', { class: 'card fd' }, h('div', { class: 'rq' }, h('span', { class: 'spinner' })));
    const row = (name, sub, end) => h('div', { class: 'rq' }, avatar(name), h('div', null, h('b', { class: 'ellipsis' }, h('bdi', null, name || 'حد')), h('small', { class: 'mut' }, sub)), end);
    (async () => {
      const manager = isAdmin() || leadCourses().length;
      const [hist, mem] = await Promise.all([api('GET', 'history?limit=30').catch((e) => ({ error: e.message, entries: [] })), manager && S.pendingRequests ? api('GET', 'members').catch(() => null) : null]);
      const asks = mem ? pendingOf(mem.members) : [];
      const edits = hist.entries.filter((e) => e.collection !== 'members').slice(0, Math.max(3, (myCourses().length === 1 ? 3 : 6) - asks.length));
      box.replaceChildren(...asks.map(({ p, t }) => {
        const r = row(p.name, ['عايز ينضم لتيم ', nameNode(t.course)], [
          h('button', { type: 'button', class: 'btn s', onClick: () => decide(p, t, 'approve') }, 'وافق'),
          h('button', { type: 'button', class: 'btn s quiet', onClick: () => decide(p, t, 'decline') }, 'ارفض')]);
        r.classList.add('ask');
        return r;
      }), ...edits.map((e) => row(e.member_name, describe(e), h('time', { class: 'mut', datetime: new Date(e.at).toISOString() }, when(e.at)))),
      ...(edits.length || asks.length ? [] : [h('div', { class: 'rq' }, h('span', { class: 'mut' }, hist.error || 'لسه محدش عدّل حاجة.'))]));
    })();
    return h('section', { 'aria-labelledby': 'h-team' }, h('h3', { id: 'h-team' }, 'الفريق', h('a', { href: '#/activity' }, 'السجل كامل')), box);
  }

  function describe(e) {
    const verb = VERBS[e.action] || e.action;
    const t = (x) => h('bdi', null, x || '');
    const course = e.course ? nameNode(e.course) : null;
    if (e.collection === 'members') {
      if (e.action === 'signup' || e.action === 'admin') return verb;
      if (e.action === 'request') return [verb, ' ', course];
      if (e.action === 'role') return [verb, ' ', t(e.title), ' في ', course, ' لـ ', e.after && e.after.role === 'leader' ? 'ليدر' : 'عضو'];
      if (e.action === 'remove') return [verb, ' ', t(e.title), ' من تيم ', course];
      if (e.action === 'approve' || e.action === 'decline') return [verb, ' ', t(e.title), ' في تيم ', course];
      return [verb, ' ', t(e.title)];
    }
    if (e.collection === 'finals') return [verb, ' فاينال ', course];
    if (COLLECTIONS[e.collection] && COLLECTIONS[e.collection].single) return [verb, ' ', COLLECTIONS[e.collection].label, course ? [' في ', course] : ''];
    const title = e.collection === 'guides' ? (e.title || '').split(' · ')[0] : (e.title || e.item_id);
    return [verb, ' ', t(title), course ? [' في ', course] : ''];
  }

  // ------------------------------------------------------------------ the phone's list pages

  function viewCourses(main) {
    const card = (code) => {
      const f = finalOf(code), n = f && daysTo(f.data.start), weeks = itemsOf('guides', code).length;
      return h('a', { class: 'cc cov', href: courseHash(code), style: cover$(code) },
        h('div', null, ltr(code, 'small'), h('b', null, h('bdi', null, courseName(code))), h('span', null, canEditCourse(code) ? plural(weeks, 'أسبوع واحد', 'أسبوعين', 'أسابيع', 'أسبوع') : 'مشاهدة بس')),
        f && Date.parse(f.data.end) > Date.now() ? h('div', { class: 'cc-n' }, h('strong', null, n < 2 ? dayWords(n) : String(n)), h('span', null, n < 2 ? 'الفاينال' : dayUnit(n))) : f ? h('span', { class: 'cc-done' }, 'الفاينال خلص') : null);
    };
    page(main, pageHead({ title: 'المواد' }), h('div', { class: 'ccs' }, myCourses().map(card)),
      otherCourses().length ? h('section', null, h('h3', null, 'مواد تانية · مشاهدة بس'), h('div', { class: 'ccs' }, otherCourses().map(card))) : null);
  }

  function viewMore(main) {
    const row = (href, label, ic, sub, badge) => h('a', { class: 'mr', href }, icon(ic), h('span', null, h('b', null, label), sub ? h('small', { class: 'mut' }, sub) : null), badge ? h('span', { class: 'badge' }, String(badge)) : null, icon('fwd', 'icon-sm'));
    const news = isAdmin() || itemsOf('announcements').length;
    page(main, pageHead({ title: 'المزيد' }),
      h('div', { class: 'card' }, row('#/finals', 'الفاينال', 'exam', 'المواعيد وأماكن اللجان'), row('#/tasks', 'الكويزات والأسايمنت', 'tasks', 'كل المواد'), news ? row('#/news', isAdmin() ? 'الإعلانات والبنرات' : 'الإعلانات', 'megaphone') : null),
      h('div', { class: 'card' }, isAdmin() ? row('#/places', 'القاعات والمباني', 'pin') : null, isAdmin() ? row('#/term', 'الترم وبيانات المواد', 'gear') : null,
        row('#/members', 'الأعضاء', 'people', null, S.pendingRequests), row('#/activity', 'سجل التعديلات', 'clock')),
      h('div', { class: 'card' }, h('a', { class: 'mr', href: '#/settings' }, avatar(S.me.name), h('span', null, h('b', null, S.me.name), h('small', { class: 'mut' }, 'حسابك والمظهر والباسورد')), icon('fwd', 'icon-sm')),
        h('a', { class: 'mr', href: SITE_URL, target: '_blank', rel: 'noopener' }, icon('globe'), h('span', null, h('b', null, 'افتح موقع الطلبة')), icon('external', 'icon-sm'))));
  }

  // ------------------------------------------------------------------ parts every editor is made of

  // A label over its control
  function fl(label, control, extra) {
    const input = control.matches('input, textarea, select') ? control : control.querySelector('input, textarea, select');
    if (input && !input.id) input.id = 'i' + (fl.n = (fl.n || 0) + 1);
    return h('div', { class: 'fl' }, h('label', { for: input ? input.id : null }, label), h('div', { class: 'fl-c' }, control, extra || null));
  }
  // `o.obj[o.key]` as a line of text or a box that grows with it. Every change goes to the draft at once.
  function textIn(o) {
    const v = o.obj[o.key] == null ? '' : String(o.obj[o.key]);
    const long = o.long || v.length > 70 || v.includes('\n');
    const el = h(long ? 'textarea' : 'input', { class: 'inp', rows: long ? '1' : null, dir: o.dir || 'auto', type: long ? null : o.type || 'text', inputmode: o.inputmode, placeholder: o.placeholder || '', autocomplete: 'off', list: o.list, 'data-path': o.path || null, disabled: o.disabled,
      onInput: (e) => { if (long) autoGrow(e.target); o.obj[o.key] = e.target.value; clearBad(e.target); o.done(e.target.value); } });
    el.value = v;
    if (long) requestAnimationFrame(() => autoGrow(el));
    return el;
  }
  const clearBad = (el) => { const b = el.closest('.fl, .field'); if (b) b.classList.remove('invalid'); };
  function selectIn(options, value, onPick, more) {
    return h('span', { class: 'pick' }, h('select', Object.assign({ class: 'inp', onChange: (e) => onPick(e.target.value) }, more), options.map(([v, l]) => h('option', { value: String(v), selected: String(v) === String(value) }, l))), icon('down', 'icon-sm'));
  }

  const httpLink = (s) => /^https?:\/\/[^\s<>"]+$/.test(s || '');
  function tidyUrl(s) {
    let x = String(s || '').trim();
    const m = /https?:\/\/[^\s<>"]+/.exec(x);
    if (m && /\s/.test(x)) x = m[0];     // a link pasted with words around it
    if (x && !/^[a-z]+:/i.test(x) && /^[\w-]+(\.[\w-]+)+(\/|$|\?)/.test(x)) x = 'https://' + x;
    return x;
  }

  // Asks the server whether a link opens for anyone, once per link
  const checked = new Map();
  function checkLink(url) {
    if (!checked.has(url)) checked.set(url, api('POST', 'check-link', { url }).catch(() => { checked.delete(url); return { state: 'unknown' }; }));
    return checked.get(url);
  }
  const LINK_SAYS = {
    ok: ['اللينك شغال', 'check'], private: ['اللينك مقفول. خليه «Anyone with the link» من الدرايف', 'lock'], missing: ['اللينك ده اتمسح أو غلط', 'alert'],
    unknown: ['مقدرناش نتأكد منه. افتحه وشوفه بنفسك', 'external'], bad: ['لازم يبدأ بـ https://', 'alert']
  };
  function linkSays(state, title) {
    const [t, ic] = LINK_SAYS[state];
    return h('span', { class: 'lk-s ' + state }, icon(ic, 'icon-sm'), h('span', null, t, title ? [' · ', h('bdi', { class: 'mut' }, title)] : ''));
  }

  function urlIn(o) {
    const says = h('div', { class: 'lk-says', 'aria-live': 'polite' });
    let turn = 0;
    const look = async (fresh) => {
      const url = String(o.obj[o.key] || '').trim(), mine = ++turn;
      if (!url) return says.replaceChildren();
      if (!OK_URL.test(url)) return says.replaceChildren(linkSays('bad'));
      if (!httpLink(url)) return says.replaceChildren();
      says.replaceChildren(h('span', { class: 'lk-s' }, h('span', { class: 'spinner' }), 'بيتأكد من اللينك…'));
      const r = await checkLink(url);
      if (mine !== turn) return;
      if (!fresh && r.state === 'unknown') return says.replaceChildren();     // nothing to say about a link nobody touched
      says.replaceChildren(linkSays(r.state, r.title));
      if (fresh && r.title && o.onTitle) o.onTitle(r.title);
    };
    let timer = 0;
    const input = h('input', { class: 'inp', type: 'url', inputmode: 'url', dir: 'ltr', value: o.obj[o.key] || '', placeholder: 'الصق اللينك هنا', autocomplete: 'off', spellcheck: 'false', 'data-path': o.path || null, disabled: o.disabled,
      onInput: (e) => { o.obj[o.key] = tidyUrl(e.target.value); clearBad(e.target); o.done(o.obj[o.key]); says.replaceChildren(); clearTimeout(timer); timer = setTimeout(() => look(true), 700); },
      onBlur: (e) => { if (e.target.value !== (o.obj[o.key] || '')) e.target.value = o.obj[o.key] || ''; } });
    if (o.obj[o.key] && !o.quiet) look(false);
    const box = h('div', { class: 'url' }, input, says);
    box.input = input;
    return box;
  }
  const openLink = (get) => h('a', { class: 'btn s quiet', target: '_blank', rel: 'noopener', href: httpLink(get()) ? get() : null, onClick: (e) => { const u = get(); if (!httpLink(u)) { e.preventDefault(); toast('مفيش لينك يتفتح', { error: true }); } else e.currentTarget.href = u; } }, icon('external', 'icon-sm'), 'افتحه');

  // Rows that move: drag the handle, or the arrow keys on it. `move(from, to)` changes the list itself.
  function grip(name) { return h('button', { type: 'button', class: 'grip', 'aria-label': `غيّر مكان ${name || 'ده'}: اسحب، أو استخدم الأسهم`, title: 'اسحب عشان تغيّر الترتيب' }, icon('grip')); }
  function sortable(list, move) {
    const rows = () => [...list.children].filter((x) => x.querySelector(':scope > .grip'));
    list.addEventListener('keydown', (e) => {
      const g = e.target.closest('.grip');
      if (!g || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const all = rows(), i = all.indexOf(g.parentElement), to = i + (e.key === 'ArrowUp' ? -1 : 1);
      if (to < 0 || to >= all.length) return;
      const at = list.dataset.list;
      move(i, to);
      requestAnimationFrame(() => { const l = at && document.querySelector(`[data-list="${CSS.escape(at)}"]`); const next = l && l.querySelectorAll(':scope > * > .grip')[to]; if (next) next.focus(); });
    });
    list.addEventListener('pointerdown', (e) => {
      const g = e.target.closest('.grip');
      if (!g || e.button) return;
      e.preventDefault();
      const row = g.parentElement, from = rows().indexOf(row);
      let y0 = e.clientY;
      g.setPointerCapture(e.pointerId);
      row.classList.add('drag');
      const onMove = (ev) => {
        row.style.transform = `translateY(${ev.clientY - y0}px)`;
        const all = rows(), i = all.indexOf(row), box = row.getBoundingClientRect(), mid = box.top + box.height / 2;
        const prev = all[i - 1], next = all[i + 1];
        const swap = (el, before) => {
          const was = row.offsetTop;
          list.insertBefore(row, before ? el : el.nextSibling);
          y0 += row.offsetTop - was;
          row.style.transform = `translateY(${ev.clientY - y0}px)`;
          g.setPointerCapture(ev.pointerId);
        };
        if (prev) { const b = prev.getBoundingClientRect(); if (mid < b.top + b.height / 2) return swap(prev, true); }
        if (next) { const b = next.getBoundingClientRect(); if (mid > b.top + b.height / 2) return swap(next, false); }
      };
      const up = () => {
        g.removeEventListener('pointermove', onMove);
        g.removeEventListener('pointerup', up);
        g.removeEventListener('pointercancel', up);
        row.classList.remove('drag');
        row.style.transform = '';
        const to = rows().indexOf(row);
        if (to !== from) move(from, to);
      };
      g.addEventListener('pointermove', onMove);
      g.addEventListener('pointerup', up);
      g.addEventListener('pointercancel', up);
    });
    return list;
  }
  const moveIn = (arr, from, to) => { const [x] = arr.splice(from, 1); arr.splice(to, 0, x); };

  // The editor of one thing: under what was clicked on a computer, a sheet from the bottom on a phone.
  // `build(close)` gives its fields; closing draws the page again.
  function editors(redraw, scope) {
    const all = new Map();
    const id = (key) => scope + ':' + key;
    const close = () => { S.open = null; redraw(); };
    const show = (key) => {
      if (!isPhone()) {
        S.open = S.open === id(key) ? null : id(key);
        redraw();
        const box = document.querySelector('.pop');
        if (box) { const f = box.querySelector('input, textarea, select'); if (f) { f.focus({ preventScroll: true }); if (f.setSelectionRange && f.value.length > 60) f.setSelectionRange(0, 0); } box.scrollIntoView({ block: 'nearest' }); }
        return;
      }
      const e = all.get(key);
      if (!e) return;
      dialog((done) => h('div', { class: 'dialog up', role: 'dialog', 'aria-modal': 'true', 'aria-label': e.title }, h('div', { class: 'up-h' }, h('b', null, e.title), h('button', { type: 'button', class: 'btn s', onClick: () => done() }, 'تمام')), h('div', { class: 'pop' }, e.build(done, true)))).then(redraw);
    };
    return {
      show,
      is: (key) => S.open === id(key) && !isPhone(),
      // Names an editor, and returns it when it is the open one
      add(key, title, build) {
        all.set(key, { title, build });
        return S.open === id(key) && !isPhone() ? h('div', { class: 'pop', role: 'group', 'aria-label': title, onKeydown: (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } } }, build(close, false)) : null;
      },
      foot: (done, phone, ...more) => h('div', { class: 'acts' }, phone ? null : h('button', { type: 'button', class: 'btn s', onClick: () => done() }, 'تمام'), more)
    };
  }
  const delBtn = (label, onClick) => h('button', { type: 'button', class: 'del', onClick }, label);

  // Everything the thing holds, field by field, for what the page above doesn't show
  function allFields(draft, onEdit, o) {
    const coll = draft.collection, opts = o || {};
    const host = h('fieldset', { class: 'form-host', disabled: !opts.editable });
    const ctx = { editable: opts.editable, changed: () => { touch(draft); onEdit && onEdit(); }, rebuild: () => { const y = window.scrollY; fill(); ctx.changed(); window.scrollTo(0, y); } };
    const fill = () => { host.replaceChildren(...buildForm(coll, draft, ctx), ...(opts.mid ? [opts.mid()] : []), ...(opts.editable ? [advancedJson(draft, () => ctx.rebuild())] : [])); };
    if (opts.flat) { fill(); return host; }
    const det = h('details', { class: 'all', onToggle: () => { S.allOpen = det.open ? draftKey(coll, draft.id) : null; if (det.open) fill(); else host.replaceChildren(); } },
      h('summary', null, icon('grid', 'icon-sm'), opts.label || 'كل الخانات', h('span', { class: 'mut' }, 'أي حاجة مش ظاهرة فوق')), host);
    det.refill = () => { if (det.open) fill(); };
    if (S.allOpen === draftKey(coll, draft.id)) det.open = true;
    return det;
  }

  function advancedJson(draft, apply) {
    const coll = draft.collection;
    const ta = h('textarea', { spellcheck: 'false', 'aria-label': 'البيانات كـ JSON' });
    const err = errorNote('json-err');
    const det = h('details', { class: 'advanced', onToggle: (e) => { e.stopPropagation(); if (det.open) { ta.value = JSON.stringify(draft.data, null, 2); err.hidden = true; } } },
      h('summary', null, 'متقدم · عدّل البيانات كـ JSON'), ta, err,
      h('div', { class: 'bar' }, h('button', { type: 'button', class: 'btn s quiet', onClick: () => {
        let v;
        try { v = JSON.parse(ta.value); } catch (e) { return showError(err, 'الـ JSON فيه غلطة: ' + e.message); }
        if (!v || typeof v !== 'object' || Array.isArray(v)) return showError(err, 'لازم يبقى object.');
        if (coll !== 'announcements' && 'code' in draft.data && v.code !== draft.data.code) return showError(err, 'مينفعش تغيّر المادة من هنا.');
        draft.data = v;
        apply();
        toast('اتطبّق. راجع وانشر');
      } }, 'طبّق')));
    return det;
  }

  // "Study Guide for Lecture 6 & 7: AC Power" → "AC Power": the way the site shows a title
  const plainTitle = (s) => String(s || '').replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '').trim();
  const shortTopic = (s) => plainTitle(s).replace(/^(?:study|weekly) guide for lecture [\d\s&]+[:|]\s*/i, '').replace(/^lecture\s+\d+\s*:\s*/i, '');
  const weekLine = (g) => plainTitle(g.week_label || g.week).replace(/\bweek\s*0*(\d+)/i, 'Week $1').replace(/\s*•\s*/g, ' · ');
  const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  const isTube = (u) => /(?:youtu\.be|youtube\.com)\//i.test(u || '');

  // ------------------------------------------------------------------ a course: its cover, and the pages behind it

  const finalOf = (code) => { const all = sortItems('finals', itemsOf('finals', code)); return all.find((f) => Date.parse(f.data.end) > Date.now()) || all[all.length - 1] || null; };
  const isNewId = (id) => /^new(-\d+)?$/.test(id || '');
  const siteOf = (code, week) => `${SITE_URL}/#course/${slugOf(code)}${week ? '/' + slugify(week) : ''}`;
  const viewOnly = () => h('p', { class: 'ro' }, icon('eye', 'icon-sm'), 'مشاهدة بس. إنت مش في تيم المادة دي.');
  const listOf = (coll, code, key) => (findItem(coll, code) ? dataOf(findItem(coll, code))[key] : (S.drafts.get(draftKey(coll, code)) || { data: {} }).data[key]) || [];
  const fileCount = (code) => ['sheets', 'videos', 'social'].reduce((n, k) => n + listOf('links', code, k).length, 0) + ['links', 'playlists'].reduce((n, k) => n + listOf('capsules', code, k).length, 0);

  function courseCover(route) {
    const code = route.code, editable = canEditCourse(code);
    if (isPhone() && route.page !== 'week') return null;     // there the pages have a title of their own, with a way back
    const f = finalOf(code), n = f && daysTo(f.data.start), over = f && Date.parse(f.data.end) < Date.now();
    const weeks = sortItems('guides', itemsOf('guides', code));
    const fresh = S.drafts.get(draftKey('guides', newId(code)));
    const cur = route.page !== 'week' ? null : isNewId(route.id) ? 'new' : (findItem('guides', route.id) || weeks[weeks.length - 1] || {}).id;
    const wk = (href, tile, label, on, cls, id) => h('a', { class: cls || '', href, 'data-d': draftKey('guides', id || newId(code)), 'aria-current': on ? 'page' : null }, h('i', null, tile), label);
    const link = (href, ic, label, num, on) => h('a', { href, 'aria-current': on ? 'page' : null }, icon(ic), h('span', null, label), num ? h('em', null, String(num)) : null);
    const list = (coll) => link(courseHash(code, coll), NAV_ICON[coll], NAV_NAME[coll], itemsOf(coll, code).length, route.coll === coll && route.page === 'list');
    return h('aside', { class: 'cover cov', style: cover$(code), 'aria-label': 'غلاف المادة' },
      h('div', { class: 'cov-top' },
        h('div', { class: 'r' }, h('a', isPhone() ? { class: 'cov-back', href: '#/courses', 'aria-label': 'كل المواد' } : { class: 'cov-back', href: '#/', 'aria-label': 'الرئيسية' }, icon('back')), ltr(code, 'b'), h('a', { href: siteOf(code), target: '_blank', rel: 'noopener' }, icon('eye'), 'في الموقع')),
        h('h1', null, h('bdi', null, isPhone() ? courseName(code) : fullCourseName(code))),
        f ? h('div', { class: 'n' + (over || n < 2 ? ' word' : '') }, h('strong', null, over ? 'خلص' : n < 2 ? dayWords(n) : String(n)), h('span', null, over ? 'الفاينال' : n < 2 ? 'الفاينال' : `${dayUnit(n)} للفاينال`, h('small', null, examDay(f.data.start), over ? '' : [' · ', ltr(examTimes(f.data))]))) : null,
        f && !over ? roomInput(f, 'finals') : null),
      h('nav', { class: 'ws', 'aria-label': 'الأسابيع' }, weeks.map((g) => {
        const d = dataOf(g), dr = draftOf(g);
        return wk(courseHash(code, 'guides', g.id), String(weekNum(d.week) || '?'), h('span', { class: 'ws-t', dir: 'auto' }, shortTopic(d.lectures) || 'من غير عنوان'), cur === g.id, dr && dr.dirty ? 'dirty' : '', g.id);
      }),
      editable ? wk(courseHash(code, 'guides', 'new'), fresh && fresh.dirty ? String(weekNum(fresh.data.week)) : icon('plus'), h('span', { class: 'ws-t' }, fresh && fresh.dirty ? (shortTopic(fresh.data.lectures) || 'أسبوع لسه ماتنشرش') : 'أسبوع جديد'), cur === 'new', fresh && fresh.dirty ? 'dirty' : 'add') : null),
      h('nav', { class: 'lk', 'aria-label': 'باقي المادة' },
        link(courseHash(code, 'tasks'), 'tasks', 'الكويزات والأسايمنت', tasksOf(code).length, route.page === 'tasks'),
        link(courseHash(code, 'files'), 'link', 'الملفات والفيديوهات', fileCount(code), route.page === 'files'),
        link(courseHash(code, 'drive'), 'folder', 'درايف المادة', 0, route.page === 'drive'),
        link(courseHash(code, 'tips'), 'tip', 'النصايح وتوزيع الدرجات', 0, route.page === 'tips'),
        (EXTRA_TABS[code] || []).filter((c) => c !== 'theexams').map(list),
        list('studyguides'),
        link('#/schedule/' + slugOf(code), 'cal', 'مواعيدها في الجدول', itemsOf('sessions', code).length)));
  }

  function viewCourse(main, route) {
    main.style.setProperty('--c', COURSES[route.code].color);
    ({ week: weekPage, tasks: tasksPage, files: filesPage, drive: drivePage, tips: tipsPage, list: listPage })[route.page](main, route);
  }
  const backTo = (code) => courseHash(code);

  // ------------------------------------------------------------------ a link that sits in a list: its name, its link, where it goes

  const SHAPE = {
    pill: { get: (x) => ({ name: x.text, note: '' }), make: (o) => ({ ico: '📄', text: o.name + (o.note ? ` (${o.note})` : ''), url: o.url }), name: 'text' },
    title: { get: (x) => ({ name: x.title, note: x.note }), make: (o) => Object.assign({ title: o.name, url: o.url }, o.note ? { note: o.note } : null), name: 'title' }
  };
  const WEEK_LISTS = {
    lecture_extra_pills: ['مع المحاضرة', 'pill'], sheet_extra_pills: ['مع الشيت', 'pill'], playlists: ['فيديو شرح', 'title'], lecture_videos: ['فيديو المحاضرة نفسها', 'title'], summaries: ['ملخص', 'title']
  };

  // ------------------------------------------------------------------ one week, edited where it shows

  function weekPage(main, route) {
    const code = route.code, editable = canEditCourse(code);
    const weeks = sortItems('guides', itemsOf('guides', code));
    let draft = null;
    if (isNewId(route.id)) {
      if (!editable) return replaceHash(courseHash(code));
      draft = S.drafts.get(draftKey('guides', newId(code))) || newDraft('guides', code);
      const want = Number(route.id.split('-')[1]);
      if (want && !draft.dirty) draft.data.week = draft.original.week = 'Week ' + want;
    } else {
      const it = weeks.find((g) => g.id === route.id) || weeks[weeks.length - 1];
      if (it) draft = getDraft('guides', it);
    }
    if (!draft) {
      page(main, h('div', { class: 'card empty' }, icon('book'), h('b', null, 'لسه مفيش أسابيع'), editable ? h('a', { class: 'btn', href: courseHash(code, 'guides', 'new') }, icon('plus'), 'ضيف أول أسبوع') : h('span', null, 'هتظهر هنا أول ما تيم المادة يضيفها.')));
      return;
    }

    const item = draft.isNew ? null : findItem('guides', draft.id);
    const redraw = () => {
      if (!S.open) pruneBlank(draft.data);
      touch(draft);
      const y = window.scrollY, next = build();
      card.replaceWith(next);
      card = next;
      if (all) all.refill();
      window.scrollTo(0, y);
    };
    const ed = editors(redraw, draftKey('guides', draft.id));
    // Typing changes the name on the page too
    const edit = (label) => () => { touch(draft); const s = label && card.querySelector('.ch.sel > span, .v.sel b'); if (s) s.textContent = label(); };
    const lists = Object.keys(WEEK_LISTS);

    function chip(key, ic, label, url, cls) {
      if (!editable) return httpLink(url) ? h('a', { class: 'ch ' + (cls || ''), href: url, target: '_blank', rel: 'noopener' }, icon(ic), h('span', { dir: 'auto' }, label)) : h('span', { class: 'ch off' }, icon(ic), h('span', { dir: 'auto' }, label));
      return h('button', { type: 'button', class: 'ch ' + (cls || '') + (ed.is(key) ? ' sel' : ''), 'aria-expanded': String(ed.is(key)), onClick: () => ed.show(key) }, icon(ic), h('span', { dir: 'auto' }, label));
    }
    const ghost = (label, onClick, key) => (editable ? h('button', { type: 'button', class: 'ch add' + (key && ed.is(key) ? ' sel' : ''), onClick }, icon('plus'), h('span', null, label)) : null);

    // A link with a field of its own in the week
    function own(key, label, ic, o) {
      const d = draft.data, name = () => (o.nameKey && plainTitle(d[o.nameKey])) || label, has = !!String(d[key] || '').trim();
      const pop = ed.add(key, label, (close, phone) => [
        o.nameKey ? fl('الاسم', textIn({ obj: d, key: o.nameKey, path: o.nameKey, placeholder: label, done: edit(name) })) : null,
        fl('اللينك', urlIn({ obj: d, key, path: key, done: edit(name) })),
        o.noteKey ? fl('ملاحظة', textIn({ obj: d, key: o.noteKey, path: o.noteKey, long: true, placeholder: 'اختياري. مثلاً: من سلايد 20', done: edit() })) : null,
        ed.foot(close, phone, openLink(() => d[key]), has ? delBtn('امسح', () => { d[key] = ''; if (o.nameKey) d[o.nameKey] = ''; close(); }) : null)]);
      return { chip: has ? chip(key, ic, name(), d[key], o.main ? 't' : '') : ghost(label, () => ed.show(key), key), has, pop };
    }
    // A link in one of the week's lists
    function inList(list, i) {
      const d = draft.data, x = d[list][i], shape = SHAPE[WEEK_LISTS[list][1]], key = `${list}.${i}`;
      const name = () => plainTitle(x[shape.name]) || 'من غير اسم';
      return ed.add(key, 'لينك', (close, phone) => {
        const nameIn = textIn({ obj: x, key: shape.name, path: `${list}[${i}].${shape.name}`, placeholder: 'اللي يظهر للطلبة', done: edit(name) });
        return [fl('الاسم', nameIn),
          fl('اللينك', urlIn({ obj: x, key: 'url', path: `${list}[${i}].url`, done: edit(name), onTitle: (t) => { if (!x[shape.name]) { x[shape.name] = nameIn.value = t; edit(name)(); } } })),
          list === 'playlists' ? fl('ملاحظة', textIn({ obj: x, key: 'note', path: `${list}[${i}].note`, long: true, placeholder: 'اختياري. مثلاً: الفيديوهات 14 و15', done: edit(name) })) : null,
          fl('مكانه', selectIn(lists.map((l) => [l, WEEK_LISTS[l][0]]), list, (to) => {
            const o = Object.assign({ url: x.url }, shape.get(x)), into = SHAPE[WEEK_LISTS[to][1]];
            d[list].splice(i, 1);
            d[to] = (d[to] || []).concat([into.make({ name: o.name || '', url: o.url || '', note: o.note || '' })]);
            if (phone) return close();
            S.open = null;
            ed.show(`${to}.${d[to].length - 1}`);
          })),
          ed.foot(close, phone, openLink(() => x.url), delBtn('امسح', () => { d[list].splice(i, 1); close(); }))];
      });
    }
    const addTo = (list) => () => {
      const d = draft.data;
      d[list] = (d[list] || []).concat([SHAPE[WEEK_LISTS[list][1]].make({ name: '', url: '' })]);
      if (isPhone()) { redrawKeep(); ed.show(`${list}.${d[list].length - 1}`); } else { S.open = null; ed.show(`${list}.${d[list].length - 1}`); }
    };
    const redrawKeep = () => { S.open = '-'; redraw(); S.open = null; };

    function notes() {
      const d = draft.data, m = d.minutes || {};
      const lines = [['', m.covered], ['لسه فاضل: ', m.remaining], ['Take-home: ', m.the], ['', d.status_note]].filter((x) => String(x[1] || '').trim()).concat((d.important_notes || []).filter((x) => String(x).trim()).map((x) => ['', x]));
      const pop = ed.add('notes', 'الملاحظات', (close, phone) => {
        const min = { covered: '', remaining: '', the: '', ...m };
        const put = () => { if (d.minutes || min.covered || min.remaining || min.the) { d.minutes = { ...(d.minutes || {}) }; ['covered', 'remaining', 'the'].forEach((k) => { if (min[k] || k in (draft.original.minutes || {}) || k !== 'the') d.minutes[k] = min[k]; }); } touch(draft); };
        return [fl('اتشرح إيه', textIn({ obj: min, key: 'covered', path: 'minutes.covered', long: true, placeholder: 'إيه اللي خلص في المحاضرة', done: put })),
          fl('لسه فاضل', textIn({ obj: min, key: 'remaining', path: 'minutes.remaining', long: true, placeholder: 'اختياري', done: put })),
          code === 'EMC G101' || m.the ? fl('Take-home', textIn({ obj: min, key: 'the', path: 'minutes.the', long: true, placeholder: 'اختياري', done: put })) : null,
          'status_note' in d ? fl('الحالة', textIn({ obj: d, key: 'status_note', path: 'status_note', long: true, done: edit() })) : null,
          fl('ملاحظات', linesIn(d, 'important_notes', edit(), 'ملاحظة')),
          ed.foot(close, phone)];
      });
      if (pop) return pop;
      if (!lines.length) return editable ? h('div', { class: 'how-add' }, ghost('ملاحظة للطلبة', () => ed.show('notes'))) : null;
      return h('div', { class: 'how' }, h('div', null, lines.map(([b, t]) => h('p', { dir: 'auto' }, b ? h('b', null, b) : null, t))), editable ? h('button', { type: 'button', class: 'ed', 'aria-label': 'عدّل الملاحظات', onClick: () => ed.show('notes') }, icon('edit')) : null);
    }

    function video(list, i) {
      const x = draft.data[list][i], key = `${list}.${i}`, on = ed.is(key), name = plainTitle(x.title) || 'من غير اسم';
      const body = [h('span', { class: 'pl' + (isTube(x.url) ? '' : ' dr') }, icon(isTube(x.url) ? 'circle' : 'folder')), h('span', { class: 'v-t' }, h('b', { dir: 'auto' }, name), list === 'lecture_videos' ? h('small', { class: 'mut' }, 'المحاضرة نفسها') : null, x.note ? h('small', { class: 'mut', dir: 'auto' }, plainTitle(x.note)) : null)];
      return [h('div', { class: 'v' + (on ? ' sel' : '') }, editable ? grip(name) : null,
        editable ? h('button', { type: 'button', class: 'v-b', 'aria-expanded': String(on), onClick: () => ed.show(key) }, body, icon('edit', 'pe')) : h('a', { class: 'v-b', href: httpLink(x.url) ? x.url : null, target: '_blank', rel: 'noopener' }, body)), inList(list, i)];
    }
    const videoList = (list) => {
      const arr = draft.data[list] || [];
      if (!arr.length) return null;
      const box = h('div', { class: 'vs', 'data-list': list }, arr.map((x, i) => video(list, i)));
      return editable ? sortable(box, (a, b) => { moveIn(arr, a, b); S.open = null; redraw(); }) : box;
    };

    function textSpot(key, title, label, keys) {
      const d = draft.data, text = keys.map(([k]) => plainTitle(d[k])).filter(Boolean);
      const pop = ed.add(key, title, (close, phone) => [keys.map(([k, l, p]) => fl(l, textIn({ obj: d, key: k, path: k, long: true, placeholder: p || '', done: edit() }))), ed.foot(close, phone)]);
      if (pop) return pop;
      if (!text.length) return ghost(label, () => ed.show(key));
      return editable ? h('button', { type: 'button', class: 'ln', onClick: () => ed.show(key) }, h('span', null, text.map((t) => h('span', { dir: 'auto' }, t))), icon('edit', 'pe')) : h('p', { class: 'ln' }, h('span', null, text.map((t) => h('span', { dir: 'auto' }, t))));
    }

    function build() {
      const d = draft.data, c = [];
      const arr = (k) => d[k] || [];
      const head = ed.add('head', 'عنوان الأسبوع', (close, phone) => [
        fl('الأسبوع', selectIn(Array.from({ length: 20 }, (_, i) => ['Week ' + (i + 1), 'أسبوع ' + (i + 1)]), d.week, (v) => { d.week = v; touch(draft); }, { 'data-path': 'week' })),
        fl('المحاضرة', textIn({ obj: d, key: 'lectures', path: 'lectures', long: true, placeholder: 'اسم المحاضرة زي ما الطلبة يشوفوه', done: edit() })),
        fl('السطر الصغير', textIn({ obj: d, key: 'week_label', path: 'week_label', placeholder: `${d.week} · Lec 6 & 7`, done: edit() })),
        ed.foot(close, phone)]);
      const topic = shortTopic(d.lectures);
      c.push(h('div', { class: 'wk-h' }, h('i', { class: 'tl' }, String(weekNum(d.week) || '?')),
        editable ? h('button', { type: 'button', class: 'wk-t', 'aria-expanded': String(ed.is('head')), onClick: () => ed.show('head') }, h('small', null, h('bdi', null, weekLine(d))), h('span', { class: 'h2' + (topic ? '' : ' none') }, h('bdi', null, topic || 'اكتب اسم المحاضرة')))
          : h('div', { class: 'wk-t' }, h('small', null, h('bdi', null, weekLine(d))), h('h2', { class: 'h2' }, h('bdi', null, topic))),
        editable ? h('button', { type: 'button', class: 'ed', 'aria-label': 'عدّل العنوان', onClick: () => ed.show('head') }, icon('edit')) : null), head, notes());

      const lec = [own('slides_url', 'السلايدات', 'slides', { main: true, noteKey: 'slides_note' }), own('recordings_url', 'التسجيل', 'mic', {}), own('attendance_notes_url', 'نوتس المحاضرة', 'edit', {})];
      const sh = [own('sheet_url', 'الشيت', 'file', { main: true, nameKey: 'sheet_label' }), own('solution_url', 'الحل', 'check', { nameKey: 'solution_label' }), own('reference_url', 'المرجع', 'book', {})];
      const pills = (list, ic) => arr(list).map((x, i) => ({ chip: chip(`${list}.${i}`, x.isSolution ? 'check' : ic, plainTitle(x.text || x.title) || 'من غير اسم', x.url), pop: inList(list, i), has: true }));
      const group = (own_, extra, add) => { const every = own_.concat(extra); return [h('div', { class: 'chs' }, every.filter((x) => x.has).map((x) => x.chip), every.filter((x) => !x.has).map((x) => x.chip), add), every.map((x) => x.pop)]; };
      const anySheet = sh.some((x) => x.has) || arr('sheet_extra_pills').length;
      const sum = own('summary_url', 'ملخص', 'file', { nameKey: 'summary_title' });
      const sums = pills('summaries', 'file').concat(sum.has ? [sum] : []);
      c.push(h('div', { class: 'g2' },
        h('div', null,
          h('div', { class: 'sh' }, h('h4', null, 'المحاضرة')), d.slides_note ? h('p', { class: 'ln' }, h('span', { dir: 'auto' }, plainTitle(d.slides_note))) : null,
          group(lec, pills('lecture_extra_pills', 'link'), ghost('لينك', addTo('lecture_extra_pills'))),
          h('div', { class: 'sh' }, h('h4', null, 'الشيت')), textSpot('sheet', 'الشيت', 'اسم الشيت', [['sheet', 'اسم الشيت', 'مثلاً: AC Sheet (كله ما عدا 3-Phase)'], ['sheet_note', 'ملاحظة', 'اختياري']]),
          anySheet && !String(d.sheet || '').trim() ? h('p', { class: 'warn' }, icon('alert', 'icon-sm'), 'اكتب اسم الشيت، من غيره القسم ده مش هيظهر للطلبة.') : null,
          group(sh, pills('sheet_extra_pills', 'folder'), ghost('لينك', addTo('sheet_extra_pills'))),
          sums.length || editable ? [h('div', { class: 'sh' }, h('h4', null, 'الملخصات')), h('div', { class: 'chs' }, sums.map((x) => x.chip), ghost('ملخص', addTo('summaries'))), sums.map((x) => x.pop)] : null),
        h('div', null,
          h('div', { class: 'sh' }, h('h4', null, 'الفيديوهات'), editable ? h('button', { type: 'button', class: 'ad', onClick: addTo('playlists') }, icon('plus', 'icon-sm'), 'فيديو') : null),
          videoList('lecture_videos'), videoList('playlists'),
          !arr('lecture_videos').length && !arr('playlists').length ? h('p', { class: 'mut none' }, 'لسه مفيش فيديوهات للأسبوع ده.') : null,
          d.practice || editable ? h('div', { class: 'pr' }, d.practice ? h('div', { class: 'sh' }, h('h4', null, 'التدريب')) : null, textSpot('practice', 'التدريب', 'يحلّوا إيه', [['practice', 'التدريب', 'مثلاً: حل شيت 5 من 1 لـ 17']])) : null)));
      return h('section', { class: 'card wkc' }, c);
    }

    let card = build();
    const all = editable ? allFields(draft, () => { const next = build(); card.replaceWith(next); card = next; }, { editable }) : null;
    page(main,
      editable ? pasteCard(code, draft) : viewOnly(), card,
      h('div', { class: 'foot' },
        h('span', { class: 'mut' }, draft.isNew ? 'أسبوع جديد، لسه محدش شايفه.' : item && item.updatedBy ? ['آخر تعديل ', h('bdi', null, item.updatedBy), ' · ', when(item.updatedAt)] : ''),
        h('button', { type: 'button', class: 'btn s quiet', onClick: () => messageDialog(draft.data) }, icon('chat', 'icon-sm'), 'رسالة الواتساب'),
        draft.isNew ? null : h('a', { class: 'btn s quiet', href: siteOf(code, draft.data.week), target: '_blank', rel: 'noopener' }, icon('external', 'icon-sm'), 'شوفه في الموقع'),
        editable && !draft.isNew ? delBtn('امسح الأسبوع', () => removeItem('guides', draft.id, draft.data.week.replace('Week', 'أسبوع'))) : null),
      all);

    const want = S.wantField;
    if (want && editable) {
      const m = /^(\w+)\[(\d+)\]/.exec(want);
      const key = ['week', 'lectures', 'week_label'].includes(want) ? 'head' : /^(minutes|important_notes|status_note)/.test(want) ? 'notes' : m && WEEK_LISTS[m[1]] ? `${m[1]}.${m[2]}` : /_url$/.test(want) ? want : null;
      if (key) { S.open = null; setTimeout(() => ed.show(key), 0); }
    }
  }

  // Empty rows that an editor left behind
  function pruneBlank(d) {
    for (const k of ['lecture_extra_pills', 'sheet_extra_pills', 'playlists', 'lecture_videos', 'summaries', 'important_notes', 'lectures', 'sheets', 'practice', 'formula', 'instructions', 'videos', 'social', 'links']) {
      if (Array.isArray(d[k])) d[k] = d[k].filter((x) => (typeof x === 'string' ? x.trim() : x && Object.entries(x).some(([a, v]) => !['id', 'ico', 'icon', 'isSolution'].includes(a) && v)));
    }
  }

  // Several short texts, each in a box of its own
  function linesIn(obj, key, done, one) {
    const box = h('div', { class: 'lines', 'data-list': key });
    const draw = (focus) => {
      const arr = obj[key] || [];
      box.replaceChildren(...arr.map((x, i) => h('div', { class: 'li' }, grip(one + ' ' + (i + 1)), textIn({ obj: arr, key: i, path: `${key}[${i}]`, long: true, done }),
        h('button', { type: 'button', class: 'icon-btn', 'aria-label': `شيل ${one} ${i + 1}`, onClick: () => { arr.splice(i, 1); done(); draw(); } }, icon('x', 'icon-sm')))),
      h('button', { type: 'button', class: 'ad', onClick: () => { obj[key] = (obj[key] || []).concat(['']); draw(true); } }, icon('plus', 'icon-sm'), one));
      if (focus) { const all = box.querySelectorAll('textarea'); all[all.length - 1].focus(); }
    };
    sortable(box, (a, b) => { moveIn(obj[key], a, b); done(); draw(); });
    draw();
    return box;
  }

  // The week as a WhatsApp message
  function weekMessage(d) {
    const L = [], clean = (x) => plainTitle(x);
    const add = (label, url, note) => { if (!String(url || '').trim()) return; L.push(`*${label}*:`); if (clean(note)) L.push(`(${clean(note).replace(/^\((.*)\)$/s, '$1')})`); L.push(String(url).trim(), ''); };
    L.push(`*${clean(d.lectures) || d.week}*`, '');
    add('Lecture slides', d.slides_url, d.slides_note);
    add('Recording', d.recordings_url);
    add('Lecture notes', d.attendance_notes_url);
    (d.lecture_extra_pills || []).forEach((x) => add(clean(x.text), x.url));
    add(clean(d.sheet) || clean(d.sheet_label) || 'Sheet', d.sheet_url, d.sheet_note);
    add(clean(d.solution_label) || 'Solution', d.solution_url);
    add('Reference', d.reference_url);
    (d.sheet_extra_pills || []).forEach((x) => add(clean(x.text), x.url));
    (d.summaries || []).forEach((x) => add(clean(x.title), x.url));
    add(clean(d.summary_title) || 'Summary', d.summary_url);
    const vids = (d.lecture_videos || []).concat(d.playlists || []).filter((x) => x.url);
    if (vids.length) { L.push('*Videos*:', ''); vids.forEach((x) => L.push(`•${clean(x.title)}${clean(x.note) ? ` (${clean(x.note)})` : ''}`, x.url, '')); }
    while (L.length && L[L.length - 1] === '') L.pop();
    return L.join('\n');
  }
  function messageDialog(d) {
    const text = weekMessage(d);
    return dialog((close) => h('div', { class: 'dialog wide up', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'wm-t' },
      h('div', { class: 'up-h' }, h('b', { id: 'wm-t' }, 'رسالة الأسبوع للواتساب'), h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'اقفل', onClick: () => close() }, icon('x'))),
      h('div', { class: 'wa' }, whatsappBubble(text)),
      h('div', { class: 'acts' }, h('button', { type: 'button', class: 'btn', 'data-autofocus': '', onClick: async () => { await copyText(text); close(); } }, icon('copy', 'icon-sm'), 'انسخها'))));
  }

  // ------------------------------------------------------------------ quizzes, assignments and take-home exams

  const localIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const timeOf = (iso) => { const m = /T(\d{2}:\d{2})/.exec(iso || ''); return m ? m[1] : ''; };
  const dayName = (iso) => new Date(iso + 'T00:00').toLocaleDateString('en-US', { weekday: 'long' });
  const plainTime = (hm) => (hm ? clockTime(new Date('2026-01-01T' + hm)) : '');

  function whenLine(coll, d) {
    const due = dueOf(d);
    if (!due) return 'من غير ميعاد';
    if (isWork(coll, d)) return 'يتسلم قبل ' + plainTime(timeOf(due));
    const a = timeOf(d.start) || timeOf(due), b = timeOf(d.deadline);
    return plainTime(a) + (b && b !== a ? ' – ' + plainTime(b) : '');
  }

  function dateTile(iso) {
    const d = iso ? new Date(iso.length === 10 ? iso + 'T00:00' : iso) : null;
    return h('span', { class: 'dt' }, d && !Number.isNaN(+d) ? [h('i', null, AR_DAYS[d.getDay()]), h('b', null, String(d.getDate())), h('i', null, AR_MONTHS[d.getMonth()])] : h('b', null, '؟'));
  }

  // A row that opens where it stands. `body()` is only built for the open one.
  // «a · b · c» where every part keeps its own direction, so a time after an English name stays in order
  const dotted = (text) => String(text).split(' · ').flatMap((x, i) => [i ? ' · ' : null, h('bdi', null, x)]);
  function openRow(o) {
    return h('div', { class: 'or' + (o.open ? ' open' : '') + (o.dim ? ' dim' : '') + (o.dirty ? ' dirty' : ''), id: o.open ? 'open-row' : null, 'data-d': o.id || null, style: o.code ? cover$(o.code) : null, 'data-q': o.q || null },
      h('a', { class: 'or-h', href: o.open ? o.closeHref : o.href, 'aria-expanded': String(!!o.open) }, o.lead || null,
        h('span', { class: 'or-t' }, h('b', { dir: 'auto' }, o.title), o.sub ? h('small', { class: 'mut' }, dotted(o.sub)) : null), o.end || null, icon(o.open ? 'up' : 'down', 'icon-sm')),
      o.open ? h('div', { class: 'or-b' }, o.body()) : null);
  }
  const showOpen = () => requestAnimationFrame(() => { const r = $('#open-row'); if (r && S.shownRow !== location.hash) { S.shownRow = location.hash; const top = r.getBoundingClientRect().top; if (top < 0 || top > innerHeight * 0.55) window.scrollBy(0, top - 90); } });

  function taskRow(it, route, o) {
    const coll = it.collection, d = dataOf(it), due = dueOf(d), t = Date.parse(due), n = due ? daysTo(due) : null, dr = draftOf(it);
    const open = !!route && route.id === it.id && route.coll === coll;
    const name = coll === 'theexams' ? `Take-Home ${d.no || ''}${d.name ? ' · ' + d.name : ''}` : plainTitle(d.title) || 'من غير عنوان';
    return openRow({ open, id: draftKey(coll, it.id), code: it.course, dirty: dr && dr.dirty, dim: t && t < Date.now(), href: courseHash(it.course, coll, it.id), closeHref: courseHash(it.course, 'tasks'), lead: dateTile(due), title: h('bdi', null, name),
      sub: [o && o.course ? courseName(it.course) : null, whenLine(coll, d), d.room, o && o.course ? null : d.type].filter(Boolean).join(' · '),
      end: n == null || t < Date.now() ? null : h('span', { class: 'pill' + (n <= 3 ? ' hot' : '') }, dayWords(n)),
      body: () => taskEditor(getDraft(coll, it)) });
  }
  const byDue = (a, b) => (Date.parse(dueOf(b.data)) || 0) - (Date.parse(dueOf(a.data)) || 0);

  function taskGroups(items, route, o) {
    const ahead = items.filter((i) => Date.parse(dueOf(i.data)) > Date.now()).sort((a, b) => byDue(b, a));
    const past = items.filter((i) => !ahead.includes(i)).sort(byDue);
    const group = (title, list) => (list.length ? h('section', null, h('h3', null, title, h('small', null, String(list.length))), h('div', { class: 'card ors' }, list.map((i) => taskRow(i, route, o)))) : null);
    return [group('جاي', ahead), group('فات', past)];
  }

  function tasksPage(main, route) {
    const code = route.code, editable = canEditCourse(code);
    const items = tasksOf(code).concat(itemsOf('theexams', code));
    // An assignment that lives in both lists opens from either address
    if (route.coll === 'assignments' && route.id && !isNewId(route.id) && findItem('assignments', route.id) && !items.includes(findItem('assignments', route.id))) items.push(findItem('assignments', route.id));
    const fresh = editable && isNewId(route.id) ? S.drafts.get(draftKey(route.coll, newId(code))) || newDraft(route.coll, code) : null;
    const add = (coll, label) => h('a', { class: 'btn quiet', href: courseHash(code, coll, 'new') }, icon('plus'), label);
    page(main,
      pageHead({ back: backTo(code), title: 'الكويزات والأسايمنت', sub: [h('bdi', null, courseName(code)), items.length ? ` · ${items.length}` : ''],
        actions: editable ? [add('quizzes', 'كويز'), add('assignments', 'أسايمنت'), code === 'EMC G101' ? add('theexams', 'Take-Home') : null] : null }),
      editable ? null : viewOnly(),
      fresh ? h('div', { class: 'card ors' }, openRow({ open: true, code, closeHref: courseHash(code, 'tasks'), lead: dateTile(dueOf(fresh.data)), title: COLLECTIONS[route.coll].one + ' جديد', sub: 'لسه ماتنشرش', body: () => taskEditor(fresh) })) : null,
      items.length || fresh ? taskGroups(items, route) : h('div', { class: 'card empty' }, icon('tasks'), h('b', null, 'مفيش كويزات ولا أسايمنت لسه')));
    showOpen();
  }

  function viewAllTasks(main) {
    const items = COURSE_LIST.flatMap((c) => tasksOf(c.code).concat(itemsOf('theexams', c.code))).filter((i) => canEditCourse(i.course) || !myCourses().length);
    page(main, pageHead({ title: 'الكويزات والأسايمنت', sub: isAdmin() ? 'كل المواد. الجديد بيتضاف من صفحة المادة.' : 'كل موادك. الجديد بيتضاف من صفحة المادة.',
      actions: isPhone() ? null : myCourses().length ? selectIn([['', '+ ضيف كويز في…']].concat(myCourses().map((c) => [c, courseName(c)])), '', (c) => { if (c) go(courseHash(c, 'quizzes', 'new')); }, { 'aria-label': 'ضيف كويز في مادة' }) : null }),
      items.length ? taskGroups(items, null, { course: true }) : h('div', { class: 'card empty' }, icon('tasks'), h('b', null, 'مفيش كويزات ولا أسايمنت لسه')));
  }

  // One date for the whole thing: the site reads it from four fields, and they are filled together
  function timeFields(draft, redraw) {
    const d = draft.data, coll = draft.collection, done = () => touch(draft);
    const day = (v, on, path) => h('input', { class: 'inp', type: 'date', dir: 'ltr', value: v, 'data-path': path, onInput: (e) => on(e.target.value) });
    const time = (v, on) => h('input', { class: 'inp', type: 'time', dir: 'ltr', value: v, onInput: (e) => on(e.target.value) });
    if (!isWork(coll, d)) {
      const t = { day: String(d.date || d.start || dueOf(d)).slice(0, 10), from: timeOf(d.start) || timeOf(dueOf(d)), to: timeOf(d.deadline) };
      const put = (k) => (v) => {
        t[k] = v;
        if (!t.day) { ['date', 'start', 'deadline', 'dueDate'].forEach((x) => { if (x in d) d[x] = ''; }); return done(); }
        d.date = t.day;
        d.start = d.dueDate = `${t.day}T${t.from || '08:00'}:00`;
        d.deadline = `${t.day}T${t.to && t.to > (t.from || '08:00') ? t.to : t.from || '08:00'}:00`;
        const x = new Date(t.day + 'T00:00');
        if ('dateDisplay' in d) d.dateDisplay = `${examDay(t.day)} ${x.getFullYear()}`;
        if ('countdownBadge' in d) d.countdownBadge = examDay(t.day);
        done();
      };
      return h('div', { class: 'fg t3' }, fl('اليوم', day(t.day, put('day'), 'date')), fl('من', time(t.from, put('from'))), fl('لحد', time(t.to, put('to'))));
    }
    const groups = GROUP_LIST.map((g) => g[0]).filter((g) => /^ME1/.test(g));
    const each = !!d.deadlinesByGroup && Object.values(d.deadlinesByGroup).some(Boolean);
    const after = (last) => {
      if ('deadline' in d || !d.deadlinesByGroup) d.deadline = last;
      if ('dueDate' in d) d.dueDate = last;
      if ('date' in d && last) d.date = last.slice(0, 10);
      if ('day' in d && last) d.day = dayName(last.slice(0, 10));
      if ('dateDisplay' in d && last) d.dateDisplay = `${examDay(last)} (${plainTime(timeOf(last))})`;
      if ('countdownBadge' in d && last) d.countdownBadge = examDay(last);
      done();
    };
    const pair = (iso, on) => { const t = { day: iso.slice(0, 10), at: timeOf(iso) || '23:59' }; const go_ = () => on(t.day ? `${t.day}T${t.at || '23:59'}:00` : ''); return h('span', { class: 'pair' }, day(t.day, (v) => { t.day = v; go_(); }, 'deadline'), time(iso ? t.at : '', (v) => { t.at = v; go_(); })); };
    const setAll = (v) => { if ('dueDate' in d || coll === 'quizzes') { if (coll !== 'theexams') d.dueDate = v; } if (d.deadlinesByGroup) groups.forEach((g) => { d.deadlinesByGroup[g] = v; }); after(v); };
    const toggle = coll === 'theexams' ? null : h('button', { type: 'button', class: 'ad', onClick: () => {
      const last = dueOf(d);
      if (each) { d.dueDate = last; delete d.deadlinesByGroup; } else { d.deadlinesByGroup = Object.fromEntries(groups.map((g) => [g, (d.deadlinesByGroup || {})[g] || last])); delete d.dueDate; }
      after(last);
      redraw();
    } }, each ? 'ميعاد واحد للكل' : 'لكل سكشن ميعاد');
    return h('div', { class: 'fg' },
      each ? groups.map((g) => fl(ltr(g), pair((d.deadlinesByGroup || {})[g] || '', (v) => { d.deadlinesByGroup[g] = v; after(Object.values(d.deadlinesByGroup).filter(Boolean).sort().pop() || ''); }))) : fl('يتسلم قبل', pair(dueOf(d), setAll)),
      coll === 'theexams' ? fl('نزل يوم', pair(d.start || '', (v) => { d.start = v; done(); })) : null, toggle ? h('div', { class: 'fl' }, h('span'), toggle) : null);
  }

  // Lists of links inside a quiz: what each entry holds
  const TASK_LISTS = {
    lectures: { title: 'محاضرات الكويز', one: 'محاضرة', ic: 'slides', urls: [['slides', 'اللينك']] },
    sheets: { title: 'الشيتات', one: 'شيت', ic: 'file', urls: [['pdf', 'الشيت'], ['sol', 'الحل']] },
    practice: { title: 'تدريب وفيديوهات', one: 'لينك', ic: 'link', urls: [['url', 'اللينك']] },
    formula: { title: 'القوانين والأفكار', one: 'قانون', ic: 'tip', urls: [['url', 'لينك (اختياري)']] }
  };

  function taskEditor(draft) {
    const coll = draft.collection, code = draft.course, editable = canEditCourse(code);
    const redraw = () => { if (!S.open) pruneBlank(draft.data); touch(draft); const next = build(); box.replaceWith(next); box = next; all.refill(); };
    const ed = editors(redraw, draftKey(coll, draft.id));
    const d = () => draft.data, done = () => touch(draft);
    const text = (key, label, o) => fl(label, textIn(Object.assign({ obj: d(), key, path: key, done, disabled: !editable }, o)));
    const url = (key, label) => fl(label, urlIn({ obj: d(), key, path: key, done, disabled: !editable }));

    function links(key) {
      const L = TASK_LISTS[key], arr = d()[key] || [];
      if (!editable && !arr.length) return null;
      const pops = arr.map((x, i) => ed.add(`${key}.${i}`, L.one, (close, phone) => {
        const name = () => plainTitle(x.title) || 'من غير اسم';
        const nameIn = textIn({ obj: x, key: 'title', path: `${key}[${i}].title`, placeholder: 'اللي يظهر للطلبة', done: () => { done(); const s = box.querySelector('.ch.sel > span'); if (s) s.textContent = name(); } });
        return [fl('الاسم', nameIn), L.urls.map(([k, l]) => fl(l, urlIn({ obj: x, key: k, path: `${key}[${i}].${k}`, done, onTitle: (t) => { if (!x.title) { x.title = nameIn.value = t; done(); } } }))),
          ed.foot(close, phone, openLink(() => x[L.urls[0][0]]), delBtn('امسح', () => { arr.splice(i, 1); close(); }))];
      }));
      return h('div', { class: 'lg' }, h('div', { class: 'sh' }, h('h4', null, L.title)), h('div', { class: 'chs' }, arr.map((x, i) => {
        const u = x[L.urls[0][0]], label = h('span', { dir: 'auto' }, plainTitle(x.title) || 'من غير اسم');
        return editable ? h('button', { type: 'button', class: 'ch' + (ed.is(`${key}.${i}`) ? ' sel' : ''), 'aria-expanded': String(ed.is(`${key}.${i}`)), onClick: () => ed.show(`${key}.${i}`) }, icon(L.ic), label)
          : h('a', { class: 'ch', href: httpLink(u) ? u : null, target: '_blank', rel: 'noopener' }, icon(L.ic), label);
      }), editable ? h('button', { type: 'button', class: 'ch add', onClick: () => {
        const x = { id: `${key}-${Date.now().toString(36)}`, title: '' };
        L.urls.forEach(([k]) => { if (key !== 'formula') x[k] = ''; });
        d()[key] = arr.concat([x]);
        S.open = '-'; redraw(); S.open = null; ed.show(`${key}.${arr.length}`);
      } }, icon('plus'), h('span', null, L.one)) : null), pops);
    }

    function build() {
      const types = h('datalist', { id: 'task-types' }, ['Quiz', 'Midterm', 'Assignment', 'Take-Home Exam', 'Project'].map((t) => h('option', { value: t })));
      const time = editable ? timeFields(draft, redraw) : h('p', null, dueOf(d()) ? examDay(dueOf(d())) + ' · ' + whenLine(coll, d()) : 'من غير ميعاد');
      const kids = coll === 'theexams' ? [
        h('div', { class: 'fg' }, fl('الرقم', h('input', { class: 'inp', type: 'number', min: '1', dir: 'ltr', value: String(d().no || 1), 'data-path': 'no', disabled: !editable, onInput: (e) => { d().no = Number(e.target.value); done(); } })), text('name', 'الموديل', { placeholder: 'مثلاً: P200' })), time, url('examSheet', 'ورقة الأسئلة')]
        : coll === 'assignments' ? [types, h('div', { class: 'fg' }, text('title', 'العنوان'), text('type', 'النوع', { list: 'task-types' })), time, text('desc', 'المطلوب', { long: true, placeholder: 'كل سطر بيظهر نقطة' }), text('note', 'ملاحظة', { long: true, placeholder: 'اختياري' }),
          h('div', { class: 'fg' }, url('folderUrl', 'لينك الأسايمنت'), url('solutionUrl', 'لينك الحل'))]
          : [types, h('div', { class: 'fg' }, text('title', 'العنوان'), fl('النوع', h('input', { class: 'inp', dir: 'auto', list: 'task-types', value: d().type || '', 'data-path': 'type', disabled: !editable, onInput: (e) => { d().type = e.target.value; done(); }, onChange: () => redraw() }))), time,
            h('div', { class: 'fg' }, fl(isWork(coll, d()) ? 'التسليم فين' : 'المكان', textIn({ obj: d(), key: 'room', path: 'room', list: 'rooms', done, disabled: !editable })), text('content', 'داخل فيه إيه', { long: true, placeholder: 'مثلاً: Chapter 1 + 2' })),
            Object.keys(TASK_LISTS).map(links),
            h('div', { class: 'lg' }, h('div', { class: 'sh' }, h('h4', null, 'لازم يعرفوا')), editable ? linesIn(d(), 'instructions', done, 'نقطة') : h('ul', null, (d().instructions || []).map((x) => h('li', { dir: 'auto' }, x)))),
            h('div', { class: 'fg' }, url('submissionUrl', 'لينك الفولدر'), url('solutionUrl', 'لينك الحل'))];
      return h('div', { class: 'te' }, kids);
    }
    let box = build();
    const all = allFields(draft, null, { editable });
    const twin = coll === 'quizzes' && findItem('assignments', draft.id);
    return [box, editable ? all : null,
      twin ? h('p', { class: 'mut tw' }, 'نفس الأسايمنت متسجل كمان في قايمة الأسايمنتات القديمة. ', h('a', { href: courseHash(code, 'assignments', draft.id) }, 'افتح النسخة التانية')) : null,
      h('div', { class: 'foot' }, metaLine(draft), coll === 'quizzes' && !draft.isNew ? h('a', { class: 'btn s quiet', href: `${SITE_URL}/#quiz/${encodeURIComponent(draft.id)}`, target: '_blank', rel: 'noopener' }, icon('external', 'icon-sm'), 'شوفه في الموقع') : null, rowEnd(draft, editable))];
  }

  const metaLine = (draft) => { const it = draft.isNew ? null : findItem(draft.collection, draft.id); return h('span', { class: 'mut' }, draft.isNew ? 'جديد، لسه محدش شايفه.' : it && it.updatedBy ? ['آخر تعديل ', h('bdi', null, it.updatedBy), ' · ', when(it.updatedAt)] : ''); };
  function rowEnd(draft, editable) {
    const coll = draft.collection;
    if (!editable) return null;
    if (draft.isNew) return delBtn('سيبها', () => { S.drafts.delete(draftKey(coll, draft.id)); keepDrafts(true); go(S.route.name === 'course' ? courseHash(draft.course, PAGE_OF[coll] === 'tasks' ? 'tasks' : coll) : '#/' + SITE_PAGE[coll]); });
    return [['banners', 'questions', 'sessions', 'quizzes', 'rooms'].includes(coll) ? h('button', { type: 'button', class: 'btn s quiet', onClick: () => {
      const copy = newDraft(coll, draft.course);
      copy.data = clone(draft.data);
      if (coll === 'banners' || coll === 'quizzes') copy.data.title = (copy.data.title || '') + ' (نسخة)';
      touch(copy);
      go(courseHash(draft.course, coll, 'new'));
    } }, icon('copy', 'icon-sm'), 'اعمل نسخة') : null,
    delBtn('امسح', () => removeItem(coll, draft.id, `«${itemLabel(coll, findItem(coll, draft.id) || draft)}»`))];
  }

  // ------------------------------------------------------------------ files and videos

  const FILE_GROUPS = [
    ['الملفات', 'folder', 'ملف', [['links', 'sheets'], ['capsules', 'links']]],
    ['الفيديوهات', 'circle', 'فيديو', [['links', 'videos'], ['capsules', 'playlists']]],
    ['الجروبات والسوشيال', 'people', 'لينك', [['links', 'social']]]
  ];
  const oneOf = (coll, code) => { const it = findItem(coll, code); return it ? getDraft(coll, it) : S.drafts.get(draftKey(coll, code)) || (canEditCourse(code) ? newDraft(coll, code) : { collection: coll, id: code, data: {}, original: {} }); };

  function filesPage(main, route) {
    const code = route.code, editable = canEditCourse(code);
    const by = { links: oneOf('links', code), capsules: oneOf('capsules', code) };
    const states = new Map();
    const redraw = () => { if (!S.open) Object.values(by).forEach((x) => pruneBlank(x.data)); Object.values(by).forEach(touch); const next = build(); box.replaceWith(next); box = next; };
    const ed = editors(redraw, 'files/' + code);

    function build() {
      const seen = new Map();
      FILE_GROUPS.forEach((g) => g[3].forEach(([c, k]) => (by[c].data[k] || []).forEach((x) => { const id = window.M30Paste.linkId(x.url); if (x.url) seen.set(id, (seen.get(id) || 0) + 1); })));
      const row = (coll, key, x, i, ic) => {
        const k = `${coll}.${key}.${i}`, on = ed.is(k), name = plainTitle(x.title) || 'من غير اسم', d = by[coll], st = states.get(x.url);
        const inner = [h('span', { class: 'pl' + (isTube(x.url) ? '' : ' dr') }, icon(isTube(x.url) ? 'circle' : ic === 'circle' ? 'folder' : ic)), h('span', { class: 'v-t' }, h('b', { dir: 'auto' }, name), h('small', { class: 'mut', dir: 'ltr' }, hostOf(x.url) || x.url || 'من غير لينك'))];
        const tag = [st && st !== 'ok' ? h('span', { class: 'pill ' + (st === 'unknown' ? '' : 'bad') }, { private: 'مقفول', missing: 'اتمسح', unknown: 'مش متأكدين', bad: 'غلط' }[st]) : st === 'ok' ? h('span', { class: 'pill ok' }, 'شغال') : null,
          x.url && seen.get(window.M30Paste.linkId(x.url)) > 1 ? h('span', { class: 'pill', title: 'نفس اللينك متضاف أكتر من مرة، والطلبة بيشوفوه مرة واحدة' }, 'مكرر') : null];
        return [h('div', { class: 'v' + (on ? ' sel' : '') }, editable ? grip(name) : null,
          editable ? h('button', { type: 'button', class: 'v-b', 'aria-expanded': String(on), onClick: () => ed.show(k) }, inner, tag, icon('edit', 'pe')) : h('a', { class: 'v-b', href: httpLink(x.url) ? x.url : null, target: '_blank', rel: 'noopener' }, inner, tag)),
        ed.add(k, name, (close, phone) => {
          const upd = () => { touch(d); const s = box.querySelector('.v.sel b'); if (s) s.textContent = plainTitle(x.title) || 'من غير اسم'; };
          const nameIn = textIn({ obj: x, key: 'title', path: `${key}[${i}].title`, placeholder: 'اللي يظهر للطلبة', done: upd });
          return [fl('الاسم', nameIn), fl('اللينك', urlIn({ obj: x, key: 'url', path: `${key}[${i}].url`, done: upd, onTitle: (t) => { if (!x.title) { x.title = nameIn.value = t; upd(); } } })),
            fl('مكانه', selectIn(FILE_GROUPS.map((g, n) => [n, g[0]]), FILE_GROUPS.findIndex((g) => g[3].some(([c, q]) => c === coll && q === key)), (n) => {
              const [toC, toK] = FILE_GROUPS[n][3][0];
              d.data[key].splice(i, 1);
              by[toC].data[toK] = (by[toC].data[toK] || []).concat([x]);
              close();
            })),
            ed.foot(close, phone, openLink(() => x.url), delBtn('امسح', () => { d.data[key].splice(i, 1); close(); }))];
        })];
      };
      return h('div', { class: 'fp' }, FILE_GROUPS.map(([title, ic, one, parts]) => {
        const total = parts.reduce((n, [c, k]) => n + (by[c].data[k] || []).length, 0);
        const [c0, k0] = parts[0];
        return h('section', null, h('h3', null, title, h('small', null, String(total)), editable ? h('button', { type: 'button', class: 'ad', onClick: () => {
          const arr = by[c0].data[k0] = (by[c0].data[k0] || []).concat([{ title: '', url: '' }]);
          S.open = '-'; redraw(); S.open = null; ed.show(`${c0}.${k0}.${arr.length - 1}`);
        } }, icon('plus', 'icon-sm'), one) : null),
        h('div', { class: 'card fl-list' }, total ? parts.map(([c, k]) => {
          const arr = by[c].data[k] || [];
          if (!arr.length) return null;
          const el = h('div', { class: 'vs', 'data-list': `${c}.${k}` }, arr.map((x, i) => row(c, k, x, i, ic)));
          return editable ? sortable(el, (a, b) => { moveIn(arr, a, b); S.open = null; redraw(); }) : el;
        }) : h('p', { class: 'mut none' }, 'فاضي.')));
      }));
    }
    let box = build();
    const btn = h('button', { type: 'button', class: 'btn quiet', onClick: async () => {
      const urls = [...new Set(FILE_GROUPS.flatMap((g) => g[3].flatMap(([c, k]) => (by[c].data[k] || []).map((x) => x.url))).filter(httpLink))];
      let done = 0;
      btn.disabled = true;
      const work = async () => { while (urls.length) { const u = urls.shift(); const r = await checkLink(u); states.set(u, r.state); btn.replaceChildren(h('span', { class: 'spinner' }), `بيفحص ${++done}…`); } };
      await Promise.all([work(), work(), work(), work()]);
      btn.disabled = false;
      btn.replaceChildren(icon('check'), 'افحص كل اللينكات');
      const broken = [...states.values()].filter((s) => s === 'private' || s === 'missing').length, unsure = [...states.values()].filter((s) => s === 'unknown').length;
      if (box.isConnected) redraw();
      toast(broken ? `${plural(broken, 'لينك واحد', 'لينكين', 'لينكات', 'لينك')} مش بيفتح للطلبة` : unsure === done ? 'مقدرناش نتأكد من اللينكات دلوقتي. جرّب بعد شوية' : unsure ? `${done - unsure} شغالين، و${unsure} مقدرناش نتأكد منهم` : `الـ ${done} شغالين ✓`, { ms: 6000, error: !!broken });
    } }, icon('check'), 'افحص كل اللينكات');
    page(main, pageHead({ back: backTo(code), title: 'الملفات والفيديوهات', sub: h('bdi', null, courseName(code)), actions: editable ? btn : null }), editable ? null : viewOnly(), box);
  }

  // ------------------------------------------------------------------ the course's Drive, and its tips and marks

  function drivePage(main, route) {
    const code = route.code, editable = canEditCourse(code), draft = oneOf('drive', code), d = draft.data;
    const same_ = window.M30Paste.linkId, term = settingsOf().mainDrive;
    const row = (key, label, ic, hint) => {
      const note = d[key] && term && same_(d[key]) === same_(term) ? h('small', { class: 'mut' }, 'ده درايف الترم نفسه، فمش بيتكرر عند الطلبة.') : null;
      return h('div', { class: 'dv' }, icon(ic), h('div', null, h('b', null, label), hint ? h('small', { class: 'mut' }, hint) : null, note), h('div', { class: 'dv-u' }, urlIn({ obj: d, key, path: key, done: () => touch(draft), disabled: !editable }), openLink(() => d[key])));
    };
    page(main, pageHead({ back: backTo(code), title: 'درايف المادة', sub: h('bdi', null, courseName(code)) }), editable ? null : viewOnly(),
      h('div', { class: 'card' }, row('folder', 'فولدر المادة', 'folder', 'الأساسي اللي الطلبة بيفتحوه'), row('lectures', 'المحاضرات', 'slides'), row('sheets', 'الشيتات', 'file'), row('exams', 'امتحانات سنين فاتت', 'exam')));
  }

  function tipsPage(main, route) {
    const code = route.code, editable = canEditCourse(code), cap = oneOf('capsules', code), links = oneOf('links', code);
    const box = (draft, key, label, o) => fl(label, textIn(Object.assign({ obj: draft.data, key, path: key, done: () => touch(draft), disabled: !editable }, o)));
    page(main, pageHead({ back: backTo(code), title: 'النصايح وتوزيع الدرجات', sub: h('bdi', null, courseName(code)) }), editable ? null : viewOnly(),
      h('div', { class: 'card pad' }, box(cap, 'grading', 'توزيع الدرجات', { long: true, placeholder: 'مثلاً: 60 فاينال · 20 ميد · 20 أعمال سنة' }), box(cap, 'tips', 'النصايح', { long: true, placeholder: 'كل سطر نصيحة' }), box(cap, 'hours', 'الساعات')),
      h('div', { class: 'card pad' }, box(cap, 'name', 'اسم المادة كامل'), box(links, 'title', 'عنوان صفحة اللينكات'), box(links, 'desc', 'سطر تحته', { long: true }), box(links, 'sheetsTitle', 'اسم قسم الملفات')),
      editable ? allFields(cap, null, { editable, label: 'كل خانات المعلومات' }) : null);
  }

  // ------------------------------------------------------------------ plain lists: every row opens into its fields

  function itemSub(coll, it) {
    const d = dataOf(it) || {};
    switch (coll) {
      case 'sessions': return `${slotRange(d.start, d.span)} · ${[d.type, d.room, d.group === 'ALL' ? '' : d.group].filter(Boolean).join(' · ')}`;
      case 'dynslots': return `${slotRange(d.start, d.span)} · ${[d.type, d.room].filter(Boolean).join(' · ')}`;
      case 'dynroadmap': return [d.date, d.title].filter(Boolean).join(' · ');
      case 'matroadmap': return [d.date, d.lecture].filter(Boolean).join(' · ');
      case 'cad': return [d.title, plural((d.videos || []).length, 'فيديو واحد', 'فيديوهين', 'فيديوهات', 'فيديو')].filter(Boolean).join(' · ');
      case 'questions': return `الإجابة: ${(d.options || [])[d.answer] || '؟'}`;
      case 'banners': return d.hidden ? 'مخفي' : d.end && Date.parse(d.end) < Date.now() ? 'خلص ميعاده' : d.start && Date.parse(d.start) > Date.now() ? 'هيظهر ' + examDay(d.start) : 'ظاهر للطلبة';
      case 'announcements': return [d.date, d.tag].filter(Boolean).join(' · ');
      case 'courses': return d.instructor || '';
      case 'rooms': return [d.hall, d.floor].filter(Boolean).join(' · ');
      case 'studyguides': return [d.slides && d.slides.url ? 'سلايدات' : '', d.sheet && d.sheet.url ? d.sheet.name || 'شيت' : '', (d.playlists || []).length ? (d.playlists || []).length + ' بلاي ليست' : ''].filter(Boolean).join(' · ') || 'لسه فاضية';
      default: return '';
    }
  }

  function itemEditor(draft) {
    const coll = draft.collection, editable = draft.course == null ? isAdmin() : canEditCourse(draft.course);
    const keyed = COLLECTIONS[coll].keyed;
    const wa = coll === 'studyguides' ? h('div', { class: 'wa' }) : null;
    const say = () => { if (wa) wa.replaceChildren(whatsappBubble(studyGuideText(draft.data) || 'لسه فاضية')); };
    say();
    const form = allFields(draft, say, { editable, flat: true, mid: coll === 'announcements' ? () => actionRows(draft, editable) : null });
    return [keyed && draft.isNew ? h('div', { class: 'te' }, fl(keyed.label, h('input', { class: 'inp', 'data-path': '__key', dir: keyed.dir, value: draft.newKey || '', autocomplete: 'off', onInput: (e) => { draft.newKey = e.target.value; clearBad(e.target); touch(draft); } }), h('small', { class: 'mut' }, keyed.hint))) : null,
      wa ? h('div', { class: 'wa-two' }, form, h('div', null, wa, h('button', { type: 'button', class: 'btn s', onClick: () => copyText(studyGuideText(draft.data)) }, icon('copy', 'icon-sm'), 'انسخها للواتساب'))) : form,
      h('div', { class: 'foot' }, metaLine(draft), rowEnd(draft, editable))];
  }

  // One collection as a card of rows. `code` null is the site's own (banners, rooms…)
  function listCard(coll, code, route, o) {
    const opts = o || {}, editable = code == null ? isAdmin() : canEditCourse(code);
    const back = code ? courseHash(code, coll) : '#/' + SITE_PAGE[coll];
    let list = sortItems(coll, code == null ? itemsOf(coll) : itemsOf(coll, code));
    if (opts.only) list = list.filter(opts.only);
    const fresh = !opts.only && editable && route.coll === coll && isNewId(route.id) ? S.drafts.get(draftKey(coll, newId(code))) || newDraft(coll, code) : null;
    const row = (it) => {
      const open = route.coll === coll && route.id === it.id, dr = draftOf(it), sub = itemSub(coll, it);
      const title = coll === 'questions' ? dataOf(it).question : plainTitle(itemLabel(coll, { id: it.id, data: dataOf(it) }, true));
      return openRow({ open, id: draftKey(coll, it.id), code, dirty: dr && dr.dirty, href: courseHash(code, coll, it.id), closeHref: back, title: h('bdi', null, title), sub, lead: opts.lead ? opts.lead(it) : null, end: opts.end ? opts.end(it) : null,
        q: (title + ' ' + sub).toLowerCase(), body: () => itemEditor(getDraft(coll, it)) });
    };
    return h('div', { class: 'card ors' },
      fresh ? openRow({ open: true, code, closeHref: back, title: COLLECTIONS[coll].one + ' جديد', sub: 'لسه ماتنشرش', body: () => itemEditor(fresh) }) : null,
      list.map(row), !list.length && !fresh ? h('p', { class: 'none mut' }, opts.empty || `مفيش ${NAV_NAME[coll]} لسه.`) : null);
  }
  const newBtn = (coll, code, label) => h('a', { class: 'btn quiet', href: courseHash(code, coll, 'new') }, icon('plus'), label || COLLECTIONS[coll].one + ' جديد');
  function filterBox(label) {
    const none = h('p', { class: 'none mut', hidden: true }, 'مفيش نتايج.');
    const input = h('label', { class: 'find-in' }, icon('search', 'icon-sm'), h('input', { type: 'search', placeholder: 'دوّر…', 'aria-label': label, dir: 'auto', onInput: (e) => {
      const words = e.target.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      document.querySelectorAll('.or[data-q]').forEach((r) => { const ok = words.every((w) => r.dataset.q.includes(w)); r.hidden = !ok; if (ok) shown++; });
      none.hidden = shown > 0 || !words.length;
    } }));
    return [input, none];
  }

  function listPage(main, route) {
    const { code, coll } = route, editable = canEditCourse(code), note = SECTION_NOTES[coll];
    const kids = [];
    if (coll === 'questions') {
      const open = findItem('questions', route.id), fresh = S.drafts.get(draftKey('questions', newId(code)));
      const now = S.chapter = open ? open.data.chapter : S.chapter || 1;
      if (isNewId(route.id) && !fresh) newDraft('questions', code).data.chapter = now;
      const [find, none] = filterBox('دوّر في أسئلة الشابتر');
      kids.push(h('div', { class: 'bar-q' }, h('div', { class: 'chs' }, [1, 2, 3, 4, 5, 6].map((n) => h('button', { type: 'button', class: 'ch' + (n === now ? ' on' : ''), 'aria-pressed': String(n === now), onClick: () => { S.chapter = n; go(courseHash(code, coll)); } }, 'Chapter ' + n, h('em', null, String(itemsOf('questions', code).filter((q) => q.data.chapter === n).length))))), find),
        isNewId(route.id) ? listCard(coll, code, route, { empty: '' }) : null);
      if (isNewId(route.id)) kids[1].querySelectorAll('.or:not(.open)').forEach((r) => r.remove());
      else kids.push(listCard(coll, code, route, { only: (q) => q.data.chapter === now, lead: (q) => h('span', { class: 'qn' }, String(q.data.id)) }), none);
    } else if (coll === 'studyguides' && editable && !itemsOf(coll, code).length && !isNewId(route.id)) {
      kids.push(h('div', { class: 'card empty' }, icon('chat'), h('b', null, 'لسه مفيش رسايل'), h('span', null, 'حط لينكات المحاضرة والشيت، والرسالة بتتكتب بشكلها على الواتساب وتنسخها بضغطة.'), newBtn(coll, code, 'اكتب أول رسالة')));
    } else kids.push(listCard(coll, code, route));
    page(main, pageHead({ back: backTo(code), title: NAV_NAME[coll], sub: [h('bdi', null, courseName(code)), note ? ' · ' + note : ''], actions: editable ? newBtn(coll, code) : null }), editable ? null : viewOnly(), kids);
    showOpen();
  }

  function viewNews(main, route) {
    const mine = isAdmin(), r = Object.assign({ coll: null }, route);
    const sec = (coll, title, sub, o) => h('section', null, h('h3', null, title, sub ? h('small', null, sub) : null, mine ? h('a', { class: 'ad', href: courseHash(null, coll, 'new') }, icon('plus', 'icon-sm'), COLLECTIONS[coll].one) : null), listCard(coll, null, r, o));
    page(main, pageHead({ back: '#/more', title: mine ? 'الإعلانات والبنرات' : 'الإعلانات' }),
      mine ? sec('banners', 'البنر', 'بيلف فوق في الصفحة الرئيسية', { empty: 'مفيش بنر ظاهر دلوقتي.', lead: (b) => h('span', { class: 'emo' }, dataOf(b).icon || '📢') }) : null,
      sec('announcements', 'الإعلانات', 'الأحدث فوق'));
    showOpen();
  }

  function viewPlaces(main, route) {
    const r = Object.assign({ coll: null }, route);
    const rooms = itemsOf('rooms'), of = (b) => rooms.filter((x) => String(x.data.bldg) === String(b));
    const buildings = sortItems('buildings', itemsOf('buildings'));
    const lost = rooms.filter((x) => !buildings.some((b) => String(b.id) === String(x.data.bldg)));
    const fresh = (coll) => (r.coll === coll && isNewId(r.id) ? openCard(coll) : null);
    const openCard = (coll) => { const c = listCard(coll, null, r); c.querySelectorAll('.or:not(.open)').forEach((x) => x.remove()); return c; };
    page(main, pageHead({ back: '#/more', title: 'القاعات والمباني', sub: 'لما الطالب يدوس على قاعة في جدوله، بيشوف المبنى والدور واللوكيشن من هنا.', actions: [newBtn('rooms', null), newBtn('buildings', null)] }),
      fresh('rooms'), fresh('buildings'),
      h('div', { class: 'cols' }, buildings.map((b) => {
        const list = of(b.id), name = (list[0] && dataOf(list[0]).name) || '', open = r.coll === 'buildings' && r.id === b.id;
        return h('section', { class: 'bl' }, h('h3', null, 'مبنى ' + b.id, name ? h('small', null, h('bdi', null, name.replace(/^Building\s*\d+\s*/i, '').replace(/^\((.*)\)$/, '$1'))) : null, h('a', { class: 'ad', href: open ? '#/places' : courseHash(null, 'buildings', b.id) }, icon('pin', 'icon-sm'), 'اللوكيشن')),
          open ? h('div', { class: 'card ors' }, openRow({ open: true, closeHref: '#/places', title: 'لوكيشن مبنى ' + b.id, body: () => itemEditor(getDraft('buildings', b)) })) : null,
          listCard('rooms', null, r, { only: (x) => list.includes(x), empty: 'مفيش قاعات متسجلة هنا.' }));
      }), lost.length ? h('section', { class: 'bl' }, h('h3', null, 'من غير مبنى'), listCard('rooms', null, r, { only: (x) => lost.includes(x) })) : null));
    showOpen();
  }

  function viewTerm(main, route) {
    const it = findItem('settings', 'site'), draft = it ? getDraft('settings', it) : S.drafts.get(draftKey('settings', 'site')) || newDraft('settings', null), d = draft.data, done = () => touch(draft);
    const day = (key, label, hint) => fl(label, h('input', { class: 'inp', type: 'date', dir: 'ltr', value: String(d[key] || '').slice(0, 10), 'data-path': key, onInput: (e) => { d[key] = e.target.value; done(); } }), h('small', { class: 'mut' }, hint));
    page(main, pageHead({ back: '#/more', title: 'الترم وبيانات المواد' }),
      h('section', null, h('h3', null, 'الترم'), h('div', { class: 'card pad' }, h('div', { class: 'fg' }, day('academicStart', 'أول يوم في أسبوع 1', 'بيحدد رقم الأسبوع في كل الموقع'), day('teachingEnd', 'آخر يوم محاضرات', 'بعده صفحة Today بتعرض الفاينال')), fl('درايف الترم', urlIn({ obj: d, key: 'mainDrive', path: 'mainDrive', done })))),
      h('section', null, h('h3', null, 'المواد', h('small', null, 'الاسم والدكتور واللون زي ما بيظهروا عند الطلبة')), listCard('courses', null, Object.assign({ coll: null }, route), { lead: (c) => h('span', { class: 'sw', style: { background: dataOf(c).hex || '#8E8E93' } }) })));
    showOpen();
  }

  // ------------------------------------------------------------------ new things, and what must be right before publishing

  function blankLike(v) {
    if (Array.isArray(v)) return [];
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blankLike(x)]));
    if (typeof v === 'boolean') return false;
    if (typeof v === 'number') return 0;
    return '';
  }

  function newDraft(coll, code) {
    const existing = sortItems(coll, itemsOf(coll, code === null ? undefined : code));
    let data = clone(BLANK_ITEMS[coll]);
    const maxOf = (k) => existing.reduce((m, it) => Math.max(m, Number(it.data[k]) || 0), 0);
    if (coll === 'dynroadmap' || coll === 'matroadmap') data.week = maxOf('week') + 1;
    if (coll === 'theexams') data.no = maxOf('no') + 1;
    if (coll === 'cad') data.sheetNum = 'Sheet ' + (existing.length + 1);
    if (coll === 'questions') {
      const last = existing[existing.length - 1];
      data.chapter = last ? last.data.chapter : 1;
    }
    if (coll === 'studyguides' && existing.length) {
      const last = existing[existing.length - 1].data;
      if (last.sheet && last.sheet.name) data.sheet.name = last.sheet.name;
      data.playlists = (last.playlists || []).map((x) => ({ name: x.name || '', note: '', url: x.url || '' }));
      if (last.closing) { data.closing = last.closing; data.closingEmoji = last.closingEmoji || ''; }
    }
    if (coll === 'sessions') {
      const last = existing[existing.length - 1];
      if (last) Object.assign(data, { type: last.data.type, room: last.data.room, span: last.data.span });
    }
    if (coll === 'guides') {
      const last = existing[existing.length - 1];
      if (last) data = Object.assign(blankLike(last.data), { playlists: [], summaries: [], important_notes: [] });
      data.week = 'Week ' + ((last ? weekNum(last.data.week) : 0) + 1);
    }
    if (coll === 'quizzes' || coll === 'assignments') {
      const last = existing.filter((x) => x.data.instructor).pop();
      if (last && coll === 'quizzes') data.instructor = last.data.instructor;
    }
    if ('code' in data || coll === 'guides' || coll === 'quizzes' || coll === 'assignments' || coll === 'capsules') data.code = code;
    if (coll === 'quizzes' && COURSES[code]) data.accent = COURSES[code].color;
    if (coll === 'announcements') {
      const d = new Date();
      data.date = `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })} ${d.getFullYear()}`;
    }
    const id = COLLECTIONS[coll].single ? SINGLE_ID(coll, code) : newId(code);
    const key = draftKey(coll, id);
    const draft = { collection: coll, id, course: code, data, original: clone(data), baseUpdatedAt: null, isNew: true, dirty: false };
    S.drafts.set(key, draft);
    return draft;
  }

  function newIdFor(coll, d) {
    const base = d.data.code ? slugify(d.data.code) : 'notif';
    const stamp = Date.now().toString(36);
    if (coll === 'guides') return `${base}-${slugify(d.data.week)}`;
    if (COLLECTIONS[coll].single) return SINGLE_ID(coll, d.course);
    if (COLLECTIONS[coll].keyed) return String(d.newKey || '').trim();
    const free = (id) => (findItem(coll, id) ? `${id}-${stamp}` : id);
    if (coll === 'dynroadmap' || coll === 'matroadmap') return free('week-' + d.data.week);
    if (coll === 'theexams') return free('the-' + d.data.no);
    if (coll === 'cad') return d.data.id;
    if (coll === 'questions') return free(`ch${d.data.chapter}-q${d.data.id}`);
    if (coll === 'dynslots') return String(itemsOf('dynslots').reduce((m, it) => Math.max(m, Number(it.id) || 0), 0) + 1);
    if (coll === 'sessions') return `${base}-${slugify(d.data.group)}-${stamp}`;
    if (coll === 'banners') return 'banner-' + stamp;
    if (coll === 'studyguides') return `${base}-sg-${stamp}`;
    const kind = coll === 'quizzes' ? (/exam|mid|final/i.test(d.data.type || '') ? 'exam' : 'quiz') : coll === 'assignments' ? 'assign' : 'notif';
    return `${coll === 'announcements' ? 'notif' : base + '-' + kind}-${Date.now().toString(36)}`;
  }

  function validateDraft(coll, draft, list) {
    const d = draft.data;
    if (coll === 'guides') {
      if (!/^Week \d{1,2}$/.test(d.week || '')) return { msg: 'اختار الأسبوع.', field: 'week' };
      if (!String(d.lectures || '').trim()) return { msg: 'اكتب اسم المحاضرة، من غيره الطلبة مش هيعرفوا الأسبوع ده عن إيه.', field: 'lectures' };
      const dup = list.find((g) => g.data.week === d.week && g.id !== draft.id);
      if (dup) return { msg: `${d.week} موجود بالفعل للمادة دي. افتحه وعدّل فيه.`, field: 'week' };
    }
    if ((REQUIRED[coll] || []).includes('title') && !String(d.title || '').trim()) return { msg: 'اكتب العنوان.', field: 'title' };
    if (COLLECTIONS[coll].keyed && draft.isNew) {
      const k = String(draft.newKey || '').trim();
      if (!k) return { msg: `اكتب ${COLLECTIONS[coll].keyed.label}.`, field: '__key' };
      if (/[/\\?#%]/.test(k) || k.length > 80) return { msg: 'الاسم فيه رموز مينفعش تتكتب (/ ? # %).', field: '__key' };
      if (findItem(coll, k)) return { msg: `"${k}" موجود بالفعل. افتحه من فوق وعدّل فيه.`, field: '__key' };
    }
    if (coll === 'sessions' || coll === 'dynslots') {
      if (d.start + d.span > 9) return { msg: `الميعاد ده بيعدّي آخر الجدول (4:50). قلّل المدة أو بدّري الساعة.`, field: 'span' };
      if (!String(d.type || '').trim()) return { msg: 'اكتب النوع (Lecture أو Tutorial…).', field: 'type' };
      const clash = list.find((x) => x.id !== draft.id && x.data.day === d.day && x.data.group === d.group && x.data.start < d.start + d.span && d.start < x.data.start + x.data.span);
      if (clash && coll === 'sessions') return { msg: `فيه ميعاد تاني لنفس المجموعة في نفس الوقت (${itemLabel(coll, clash)}).`, field: 'start' };
    }
    if ((coll === 'dynroadmap' || coll === 'matroadmap') && list.find((x) => x.id !== draft.id && Number(x.data.week) === Number(d.week))) return { msg: `Week ${d.week} موجود بالفعل.`, field: 'week' };
    if (coll === 'theexams' && list.find((x) => x.id !== draft.id && Number(x.data.no) === Number(d.no))) return { msg: `THE ${d.no} موجود بالفعل.`, field: 'no' };
    if (coll === 'questions') {
      if (!String(d.question || '').trim()) return { msg: 'اكتب السؤال.', field: 'question' };
      const opts = (d.options || []).filter((o) => String(o).trim());
      if (opts.length < 2) return { msg: 'لازم اختيارين على الأقل.', field: 'options' };
      if (!(d.answer >= 0 && d.answer < (d.options || []).length) || !String(d.options[d.answer] || '').trim()) return { msg: 'اختار الإجابة الصح.', field: 'answer' };
    }
    if (coll === 'settings' && d.academicStart && !/^\d{4}-\d{2}-\d{2}$/.test(d.academicStart)) return { msg: 'اختار تاريخ أول يوم.', field: 'academicStart' };
    let bad = null;
    (function walk(v, path) {
      if (bad) return;
      if (typeof v === 'string') {
        if (/<[a-zA-Z!/?]/.test(v)) bad = { msg: 'فيه خانة فيها كود HTML. اكتبها نص عادي.', field: path };
        const key = path.split('.').pop().replace(/\[\d+\]$/, '');
        if (isUrlKey(coll, key) && v.trim() && !OK_URL.test(v.trim())) bad = { msg: 'فيه لينك مش مظبوط. لازم يبدأ بـ https://', field: path };
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
    })(d, '');
    return bad;
  }

  // ------------------------------------------------------------------ weekly timetable

  const SCHED_DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  function schedItems() {
    return itemsOf('sessions').concat(itemsOf('dynslots')).filter((it) => it.data && SCHED_DAYS.includes(it.data.day));
  }
  function schedVisible(it, group) {
    if (group === 'all') return true;
    const g = it.data.group || 'ALL';
    return g === 'ALL' || g === group || g === 'SEC';
  }

  function viewSchedule(main, route) {
    const focus = route.code;
    const group = S.schedGroup || 'all';
    const canAdd = isAdmin() || activeCourses().length > 0;
    const items = schedItems().filter((it) => schedVisible(it, group));
    page(main,
      pageHead({ title: 'الجدول الأسبوعي', sub: focus ? ['مواعيد ', nameNode(focus), ' بلونها والباقي باهت. ', h('a', { href: '#/schedule' }, 'اعرض كل المواد')] : canAdd ? 'دوس على أي محاضرة عشان تغيّر ميعادها أو قاعتها، أو على خانة فاضية عشان تضيف.' : '',
        actions: [selectIn([['all', 'كل السكاشن']].concat(GROUP_LIST.filter((g) => g[0] !== 'ALL' && g[0] !== 'SEC')), group, (v) => { S.schedGroup = v; render(); }, { 'aria-label': 'اعرض جدول' }),
          canAdd ? h('button', { type: 'button', class: 'btn', onClick: () => sessionSheet(null, { day: 'Sunday', start: 0, code: focus }) }, icon('plus', 'icon-sm'), 'ميعاد') : null] }),
      isPhone() ? schedList(items, focus) : schedGrid(items, focus),
      h('nav', { class: 'legend', 'aria-label': 'مواعيد مادة واحدة' }, COURSE_LIST.map((c) => h('a', { href: focus === c.code ? '#/schedule' : '#/schedule/' + slugOf(c.code), class: focus && focus !== c.code ? 'off' : '' },
        dot(c.code), h('bdi', null, c.name)))));
  }

  function schedBlock(it, focus, style) {
    const d = it.data, c = COURSES[d.code] || { color: '#8E8E93', name: d.code };
    const dim = focus && focus !== d.code;
    const lock = !canEditCourse(d.code);
    return h('button', { type: 'button', class: 'tt-block' + (dim ? ' dim' : '') + (lock ? ' locked' : ''), style: Object.assign({ '--c': c.color }, style || {}),
      'aria-label': `${c.name} ${d.type || ''} ${DAY_AR[d.day]} ${slotRange(d.start, d.span)}${lock ? '، مشاهدة بس' : ''}`, onClick: () => sessionSheet(it) },
      h('b', { class: 'ellipsis' }, h('bdi', null, c.name)),
      h('span', { class: 'ellipsis' }, [d.type, d.room].filter(Boolean).join(' · ')),
      d.group && d.group !== 'ALL' ? h('span', { class: 'grp', dir: 'ltr' }, d.group) : null);
  }

  function schedGrid(items, focus) {
    const grid = h('div', { class: 'tt', role: 'grid', 'aria-label': 'الجدول' });
    grid.append(h('div', { class: 'tt-row tt-times' }, h('span'), SLOT_HOURS.map((x) => h('span', { class: 'tt-time' }, x + ':00'))));
    const canAdd = isAdmin() || activeCourses().length > 0;
    for (const day of SCHED_DAYS) {
      const its = items.filter((it) => it.data.day === day).sort((a, b) => a.data.start - b.data.start || b.data.span - a.data.span);
      const lanes = [];
      const placed = its.map((it) => {
        let lane = lanes.findIndex((end) => end <= it.data.start);
        if (lane < 0) { lane = lanes.length; lanes.push(0); }
        lanes[lane] = it.data.start + Math.max(1, it.data.span || 1);
        return [it, lane];
      });
      const n = Math.max(1, lanes.length);
      const row = h('div', { class: 'tt-row', style: { gridTemplateRows: `repeat(${n}, 58px)` } },
        h('span', { class: 'tt-day', style: { gridRow: `1 / span ${n}` } }, DAY_AR[day]),
        SLOT_HOURS.map((x, i) => h(canAdd ? 'button' : 'span', { type: canAdd ? 'button' : null, class: 'tt-cell', style: { gridColumn: i + 2, gridRow: `1 / span ${n}` },
          'aria-label': canAdd ? `أضف ميعاد ${DAY_AR[day]} ${x}:00` : null, onClick: canAdd ? () => sessionSheet(null, { day, start: i, code: focus }) : null }, canAdd ? icon('plus', 'icon-sm') : null)),
        placed.map(([it, lane]) => schedBlock(it, focus, { gridColumn: `${it.data.start + 2} / span ${Math.max(1, Math.min(9 - it.data.start, it.data.span || 1))}`, gridRow: lane + 1 })));
      grid.append(row);
    }
    return h('div', { class: 'tt-wrap' }, grid);
  }

  function schedList(items, focus) {
    return h('div', { class: 'tt-days' }, SCHED_DAYS.map((day) => {
      const its = items.filter((it) => it.data.day === day).sort((a, b) => a.data.start - b.data.start);
      return h('section', null, h('h3', null, DAY_AR[day]),
        h('div', { class: 'card' }, its.length ? its.map((it) => {
          const d = it.data, c = COURSES[d.code] || { color: '#8E8E93', name: d.code };
          return h('button', { type: 'button', class: 'row tt-li' + (focus && focus !== d.code ? ' dim' : ''), onClick: () => sessionSheet(it) },
            h('span', { class: 'tt-when', dir: 'ltr' }, slotRange(d.start, d.span)),
            h('span', { class: 'bar', style: { background: c.color } }),
            h('span', { class: 'text' }, h('span', { class: 't' }, h('bdi', null, c.name)), h('span', { class: 's' }, [d.type, d.room, d.group && d.group !== 'ALL' ? d.group : ''].filter(Boolean).join(' · '))),
            canEditCourse(d.code) ? icon('fwd', 'icon-sm') : icon('eye', 'icon-sm'));
        }) : h('p', { class: 'none mut' }, 'مفيش محاضرات')));
    }));
  }

  // The lecture-time sheet: the one place a team changes a day, hour or room.
  function sessionSheet(it, preset) {
    const coll = it ? it.collection : 'sessions';
    const editableCodes = myCourses().filter((c) => canEditCourse(c));
    const orig = it ? it.data : null, dr = it && draftOf(it);
    const d = it ? clone(dr ? dr.data : it.data) : { day: preset.day, start: preset.start, span: 2, group: 'ALL', code: preset.code && canEditCourse(preset.code) ? preset.code : editableCodes[0], type: 'Lecture', room: '' };
    const editable = canEditCourse(d.code);
    const err = errorNote('ss-err');
    const sel = (key, opts, num) => h('select', { id: 'ss-' + key, disabled: !editable, onChange: (e) => { d[key] = num ? Number(e.target.value) : e.target.value; sync(); } },
      opts.map(([v, l]) => h('option', { value: String(v), selected: d[key] === v }, l)));
    const field = (label, control, id) => h('div', { class: 'field' }, h('label', { for: id }, label), control, control.tagName === 'SELECT' ? h('span', { class: 'chev' }, icon('down', 'icon-sm')) : null);
    const timeLine = h('p', { class: 'ss-time', dir: 'ltr' });
    const sync = () => { timeLine.textContent = `${DAY_AR[d.day] || ''} · ${slotRange(d.start, d.span)}`; };
    sync();
    const roomList = h('datalist', { id: 'ss-rooms' }, itemsOf('rooms').map((r) => h('option', { value: r.id })));
    return dialog((close) => {
      const saveBtn = h('button', { type: 'submit', class: 'btn', disabled: !editable }, it ? 'انشر للطلبة' : 'أضف الميعاد');
      const form = h('form', { class: 'dialog wide sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ss-t', novalidate: true, onSubmit: async (e) => {
        e.preventDefault();
        if (!editable) return;
        if (!d.code) return showError(err, 'اختار المادة.');
        if (d.start + d.span > 9) return showError(err, 'الميعاد ده بيعدّي آخر الجدول (4:50). قلّل المدة أو بدّري الساعة.');
        if (!String(d.type || '').trim()) return showError(err, 'اكتب النوع (Lecture أو Tutorial…).');
        const clash = coll === 'sessions' && itemsOf('sessions').find((x) => x !== it && x.data.day === d.day && (x.data.group === d.group || x.data.group === 'ALL' || d.group === 'ALL') && x.data.start < d.start + d.span && d.start < x.data.start + x.data.span);
        if (clash && !(await confirmDialog({ title: 'فيه ميعاد تاني في نفس الوقت', text: `${courseName(clash.data.code)} · ${clash.data.type} ${DAY_AR[clash.data.day]} ${slotRange(clash.data.start, clash.data.span)}${clash.data.group !== 'ALL' ? ' · ' + clash.data.group : ''}. تحفظ برضه؟`, confirm: 'احفظ برضه' }))) return;
        busyButton(saveBtn, true, 'بينشر…');
        const id = it ? it.id : `${slugify(d.code)}-${slugify(d.group)}-${Date.now().toString(36)}`;
        try {
          const r = await api('PUT', `items/${coll}/${encodeURIComponent(id)}`, { data: d, baseUpdatedAt: it ? it.updatedAt : null, create: !it });
          if (it) Object.assign(it, { data: d, updatedAt: r.updatedAt || Date.now(), updatedBy: S.me.name });
          if (it) S.drafts.delete(draftKey(coll, it.id));
          if (!it) S.items.push({ collection: coll, id, course: d.code, position: 1e6, data: d, updatedAt: r.updatedAt || Date.now(), updatedBy: S.me.name, canEdit: true });
          close(true); render();
          toast(r.unchanged ? 'مفيش تغيير' : 'اتنشر ✓ الجدول اتغيّر عند الطلبة');
        } catch (ex) {
          busyButton(saveBtn, false, it ? 'انشر للطلبة' : 'أضف الميعاد');
          if (ex.code === 'conflict') { showError(err, 'حد تاني عدّل الميعاد ده دلوقتي. اقفل وافتح تاني عشان تشوف آخر نسخة.'); try { await loadContent(); } catch (e2) { /* ignore */ } return; }
          showError(err, ex.message);
        }
      } },
        h('div', { class: 'ss-head' },
          h('span', { class: 'swatch md', style: { background: (COURSES[d.code] || {}).color || '#8E8E93' } }, icon((COURSES[d.code] || {}).icon || 'cal')),
          h('div', null, h('h2', { id: 'ss-t' }, it ? h('bdi', null, `${courseName(d.code)} · ${d.type || ''}`) : 'ميعاد جديد'), timeLine),
          h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'اقفل', onClick: () => close(null) }, icon('x'))),
        !editable ? h('p', { class: 'readonly-note' }, icon('eye', 'icon-sm'), 'مشاهدة بس. المادة دي مش بتاعة تيمك.') : null,
        h('div', { class: 'group-box' },
          !it ? field('المادة', h('select', { id: 'ss-code', onChange: (e) => { d.code = e.target.value; } }, editableCodes.map((c) => h('option', { value: c, selected: d.code === c }, courseName(c)))), 'ss-code') : null,
          field('اليوم', sel('day', DAY_LIST), 'ss-day'),
          field('الساعة', sel('start', CHOICES.start, true), 'ss-start'),
          field('المدة', sel('span', CHOICES.span, true), 'ss-span'),
          coll === 'sessions' ? field('لمين', sel('group', GROUP_LIST.filter((g) => g[0] !== 'SEC')), 'ss-group') : null),
        h('div', { class: 'group-box' },
          field('النوع', h('input', { id: 'ss-type', value: d.type || '', disabled: !editable, dir: 'auto', list: 'ss-types', onInput: (e) => { d.type = e.target.value; } }), 'ss-type'),
          field('القاعة', h('input', { id: 'ss-room', value: d.room || '', disabled: !editable, dir: 'auto', list: 'ss-rooms', autocomplete: 'off', onInput: (e) => { d.room = e.target.value; } }), 'ss-room'),
          coll === 'sessions' ? field('ملاحظة', h('input', { id: 'ss-note', value: d.note || '', disabled: !editable, dir: 'auto', placeholder: 'اختياري. بتظهر للطلبة في تفاصيل المحاضرة', onInput: (e) => { if (e.target.value.trim()) d.note = e.target.value; else delete d.note; } }), 'ss-note') : null,
          coll === 'sessions' ? h('div', { class: 'field' }, h('label', { for: 'ss-att' }, 'بياخد غياب'), h('span', { class: 'grow' }), h('span', { class: 'switch' }, h('input', { id: 'ss-att', type: 'checkbox', role: 'switch', checked: !!d.attendance, disabled: !editable, onChange: (e) => { d.attendance = e.target.checked; } }), h('span'))) : null),
        h('datalist', { id: 'ss-types' }, ['Lecture', 'Tutorial', 'Lab', 'Tutorial / Lab'].map((t) => h('option', { value: t }))), roomList,
        err,
        it && editable ? h('a', { class: 'ss-all', href: courseHash(d.code, coll, it.id), onClick: () => close(null) }, 'كل خانات الميعاد ده (التنبيه والكويز المربوط بيه)') : null,
        editable ? h('div', { class: 'ss-actions' },
          it ? h('button', { type: 'button', class: 'btn danger', onClick: async () => {
            if (!(await confirmDialog({ title: 'تمسح الميعاد ده؟', text: 'هيختفي من جدول الطلبة فوراً. تقدر ترجّعه من السجل.', confirm: 'امسح', danger: true }))) return;
            try {
              await api('DELETE', `items/${coll}/${encodeURIComponent(it.id)}`);
              S.items = S.items.filter((x) => x !== it); close(true); render(); toast('اتمسح الميعاد');
            } catch (ex) { showError(err, ex.message); }
          } }, icon('trash', 'icon-sm'), 'امسح') : h('span'),
          h('span', { style: { flex: '1' } }),
          h('button', { type: 'button', class: 'btn plain', onClick: () => close(null) }, 'إلغاء'), saveBtn) : null);
      form.dataset.orig = orig ? '1' : '';
      setTimeout(() => { const f = form.querySelector('#ss-day'); if (f) f.focus(); }, 0);
      return form;
    });
  }

  // ------------------------------------------------------------------ finals timetable

  const examDay = (iso) => { const d = new Date(String(iso).slice(0, 10) + 'T00:00'); return `${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MONTHS[d.getMonth()]}`; };
  const examTimes = (d) => `${String(d.start).slice(11, 16)} – ${String(d.end).slice(11, 16)}`;
  const finalsByDate = () => sortItems('finals', itemsOf('finals'));
  const upcomingFinals = () => finalsByDate().filter((it) => Date.parse(it.data.end) > Date.now());
  function viewFinals(main) {
    const items = finalsByDate(), canAdd = isAdmin() || activeCourses().length > 0;
    const next = items.filter((it) => Date.parse(it.data.end) > Date.now()), done = items.filter((it) => !next.includes(it));
    const noRoom = next.filter((it) => !String(it.data.room || '').trim()).length;
    page(main, pageHead({ back: '#/more', title: 'الفاينال',
      sub: items.length ? `${next.length ? plural(next.length, 'امتحان واحد باقي', 'امتحانين باقيين', 'امتحانات باقية', 'امتحان باقي') : 'كل الامتحانات خلصت'}${noRoom ? ` · ${noRoom === next.length ? 'كلهم' : noRoom} من غير مكان` : ''}` : '',
      actions: canAdd ? h('button', { type: 'button', class: 'btn quiet', onClick: () => finalSheet(null) }, icon('plus'), 'امتحان') : null }),
    items.length ? h('section', { class: 'tix wrap w' + (items.length % 4 && items.length > 2 ? 3 : 4) }, next.concat(done).map((it) => ticket(it))) : null,
    items.length ? null : h('div', { class: 'card empty' }, icon('exam'), h('b', null, 'لسه مفيش امتحانات'), h('span', null, canAdd ? 'دوس «امتحان» وحط الميعاد.' : 'هتظهر هنا أول ما التيمات تضيفها.')));
  }

  // One exam: day, from, to, hall. Each course team edits its own.
  function finalSheet(it) {
    const editableCodes = myCourses().filter((c) => canEditCourse(c));
    const taken = new Set(itemsOf('finals').map((x) => x.data.code));
    const d = clone(it ? dataOf(it) : BLANK_ITEMS.finals);
    if (!it) d.code = editableCodes.find((c) => !taken.has(c)) || editableCodes[0];
    const editable = canEditCourse(d.code);
    const when = { day: String(d.start).slice(0, 10), from: String(d.start).slice(11, 16) || '08:30', to: String(d.end).slice(11, 16) || '10:30' };
    const err = errorNote('fs-err');
    const timeLine = h('p', { class: 'ss-time' });
    const sync = () => { timeLine.replaceChildren(...(when.day ? [examDay(when.day), ' · ', ltr(`${when.from} – ${when.to}`)] : ['اختار اليوم والساعة'])); };
    sync();
    const field = (label, control, id) => h('div', { class: 'field' }, h('label', { for: id }, label), control,
      control.tagName === 'SELECT' ? h('span', { class: 'chev' }, icon('down', 'icon-sm')) : null);
    const input = (id, type, value, set, more) => h('input', Object.assign({ id, type, value, disabled: !editable, onInput: (e) => { set(e.target.value); sync(); } }, more));
    return dialog((close) => {
      const saveLabel = it ? 'انشر للطلبة' : 'أضف الامتحان';
      const saveBtn = h('button', { type: 'submit', class: 'btn' }, saveLabel);
      const onSubmit = async (e) => {
        e.preventDefault();
        if (!editable) return;
        if (!d.code) return showError(err, 'اختار المادة.');
        if (!when.day) return showError(err, 'اختار يوم الامتحان.');
        if (!when.from || !when.to) return showError(err, 'اكتب ميعاد البداية والنهاية.');
        if (when.to <= when.from) return showError(err, 'ميعاد النهاية لازم يبقى بعد البداية.');
        if (!it && taken.has(d.code) && !(await confirmDialog({ title: 'المادة دي ليها امتحان متسجل', text: 'تضيف امتحان تاني لنفس المادة؟', confirm: 'أضف' }))) return;
        const base = 'final-' + slugOf(d.code);
        const id = it ? it.id : findItem('finals', base) ? `${base}-${Date.now().toString(36)}` : base;
        const data = Object.assign({}, d, { id, start: `${when.day}T${when.from}`, end: `${when.day}T${when.to}`,
          room: String(d.room || '').trim(), marks: String(d.marks || '').trim(), note: String(d.note || '').trim() });
        busyButton(saveBtn, true, 'بينشر…');
        try {
          const r = await api('PUT', `items/finals/${encodeURIComponent(id)}`, { data, baseUpdatedAt: it ? it.updatedAt : null, create: !it });
          if (it) Object.assign(it, { data, updatedAt: r.updatedAt || it.updatedAt, updatedBy: S.me.name });
          if (it) { S.drafts.delete(draftKey('finals', it.id)); keepDrafts(true); }
          if (!it) S.items.push({ collection: 'finals', id, course: d.code, position: 1e6, data, updatedAt: r.updatedAt || Date.now(), updatedBy: S.me.name, canEdit: true });
          close(true); render();
          toast(r.unchanged ? 'مفيش تغيير' : 'اتنشر ✓ جدول الفاينال اتغيّر عند الطلبة');
        } catch (ex) {
          busyButton(saveBtn, false, saveLabel);
          if (ex.code === 'conflict') { showError(err, 'حد تاني عدّل الامتحان ده دلوقتي. اقفل وافتح تاني عشان تشوف آخر نسخة.'); try { await loadContent(); } catch (e2) { /* offline */ } return; }
          showError(err, ex.message);
        }
      };
      const remove = async () => {
        if (!(await confirmDialog({ title: 'تمسح الامتحان ده؟', text: 'هيختفي من جدول الفاينال عند الطلبة فوراً. تقدر ترجّعه من السجل.', confirm: 'امسح', danger: true }))) return;
        try {
          await api('DELETE', `items/finals/${encodeURIComponent(it.id)}`);
          S.items = S.items.filter((x) => x !== it); close(true); render(); toast('اتمسح الامتحان');
        } catch (ex) { showError(err, ex.message); }
      };
      const form = h('form', { class: 'dialog wide sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'fs-t', novalidate: true, onSubmit },
        h('div', { class: 'ss-head' },
          h('span', { class: 'swatch md', style: { background: (COURSES[d.code] || {}).color || '#8E8E93' } }, icon((COURSES[d.code] || {}).icon || 'exam')),
          h('div', null, h('h2', { id: 'fs-t' }, it ? h('bdi', null, `فاينال ${courseName(d.code)}`) : 'امتحان جديد'), timeLine),
          h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'اقفل', onClick: () => close(null) }, icon('x'))),
        !editable ? h('p', { class: 'readonly-note' }, icon('eye', 'icon-sm'), 'مشاهدة بس. المادة دي مش بتاعة تيمك.') : null,
        h('div', { class: 'group-box' },
          !it ? field('المادة', h('select', { id: 'fs-code', onChange: (e) => { d.code = e.target.value; } }, editableCodes.map((c) => h('option', { value: c, selected: d.code === c }, courseName(c)))), 'fs-code') : null,
          field('اليوم', input('fs-day', 'date', when.day, (v) => { when.day = v; }, { dir: 'ltr' }), 'fs-day'),
          field('من', input('fs-from', 'time', when.from, (v) => { when.from = v; }, { dir: 'ltr' }), 'fs-from'),
          field('لحد', input('fs-to', 'time', when.to, (v) => { when.to = v; }, { dir: 'ltr' }), 'fs-to')),
        h('div', { class: 'group-box' },
          field('المكان', input('fs-room', 'text', d.room || '', (v) => { d.room = v; }, { dir: 'auto', list: 'fs-rooms', autocomplete: 'off', placeholder: 'مدرج أو لجنة' }), 'fs-room'),
          field('الدرجة', input('fs-marks', 'text', d.marks || '', (v) => { d.marks = v; }, { dir: 'ltr', inputmode: 'numeric' }), 'fs-marks'),
          field('ملاحظة', input('fs-note', 'text', d.note || '', (v) => { d.note = v; }, { dir: 'auto', placeholder: 'اختياري' }), 'fs-note')),
        h('datalist', { id: 'fs-rooms' }, itemsOf('rooms').map((r) => h('option', { value: r.id }))),
        err,
        editable ? h('div', { class: 'ss-actions' },
          it ? h('button', { type: 'button', class: 'btn danger', onClick: remove }, icon('trash', 'icon-sm'), 'امسح') : h('span'),
          h('span', { style: { flex: '1' } }),
          h('button', { type: 'button', class: 'btn plain', onClick: () => close(null) }, 'إلغاء'), saveBtn) : null);
      return form;
    });
  }

  // ------------------------------------------------------------------ form builder

  function isUrlKey(coll, key) { return (URL_KEY.test(key) && !(coll === 'dynroadmap' && key === 'slides')) || coll === 'drive'; }
  function isDateValue(key, v) { return DATE_KEYS.includes(key) || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v || ''); }

  function buildForm(coll, draft, ctx) {
    const data = draft.data;
    const hidden = (HIDDEN_KEYS[coll] || []).concat(coll === 'announcements' ? ['actions'] : []);   // its buttons have an editor of their own
    const layout = LAYOUT[coll] || [];
    const placed = new Set(hidden);
    const out = [];
    for (const sec of layout) {
      const keys = sec.keys.filter((k) => k in data && !hidden.includes(k));
      keys.forEach((k) => placed.add(k));
      sec.keys.forEach((k) => placed.add(k));
      if (!keys.length) continue;
      out.push(...section(sec.title, keys));
    }
    const rest = Object.keys(data).filter((k) => !placed.has(k));
    if (rest.length) out.push(...section('خانات تانية', rest));

    // offer known fields that this item doesn't have yet
    const missing = layout.flatMap((s) => s.keys).filter((k) => !(k in data) && !hidden.includes(k));
    if (ctx.editable && missing.length) {
      const sel = h('select', { 'aria-label': 'إضافة خانة', onChange: () => {
        const k = sel.value;
        if (!k) return;
        const tpl = ARRAY_TEMPLATES[coll + '.' + k];
        data[k] = tpl !== undefined ? [] : k === 'minutes' ? { covered: '', remaining: '' } : k === 'deadlinesByGroup' ? { 'ME1-01': '', 'ME1-02': '', 'ME1-03': '', 'ME1-04': '' } : k === 'slide' || k === 'pageRef' ? 0 : '';
        ctx.rebuild();
        const el = document.querySelector(`[data-path="${CSS.escape(k)}"]`);
        if (el) el.focus();
      } }, h('option', { value: '' }, '+ إضافة خانة…'), missing.map((k) => h('option', { value: k }, labelFor(coll, k))));
      out.push(h('div', { class: 'add-field' }, sel));
    }
    return out;

    function section(title, keys) {
      const nodes = [];
      const scalars = keys.filter((k) => !isComplex(data[k]));
      if (scalars.length) {
        nodes.push(h('section', { class: 'group' },
          title ? h('h2', { class: 'group-title' }, title) : null,
          h('div', { class: 'group-box' }, scalars.map((k) => scalarField(coll, data, k, k, ctx)))));
      }
      for (const k of keys.filter((x) => isComplex(data[x]))) {
        nodes.push(Array.isArray(data[k]) ? arrayGroup(coll, data, k, k, ctx) : objectGroup(coll, data, k, k, ctx));
      }
      return nodes;
    }
  }
  const isComplex = (v) => v !== null && typeof v === 'object';

  function scalarField(coll, obj, key, path, ctx, opts) {
    const o = opts || {};
    const v = obj[key];
    const id = 'f-' + path.replace(/[^\w-]/g, '_');
    const label = o.noLabel ? null : h('label', { for: id }, labelFor(coll, key), (REQUIRED[coll] || []).includes(key) && !path.includes('.') ? h('span', { class: 'req', 'aria-hidden': 'true' }, ' *') : null);
    const set = (val) => { obj[key] = val; ctx.changed(); };

    if (typeof v === 'boolean') {
      return h('div', { class: 'field' }, label, h('span', { style: { flex: '1' } }),
        h('span', { class: 'switch' }, h('input', { id, type: 'checkbox', role: 'switch', checked: v, 'data-path': path, onChange: (e) => set(e.target.checked) }), h('span')));
    }
    const str = v == null ? '' : String(v);

    const choices = !path.includes('.') && !path.includes('[') && (CHOICES_BY_COLL[coll] || {})[key];
    if (choices || (coll === 'questions' && key === 'answer')) {
      const num = typeof v === 'number';
      const opts = () => (choices || (obj.options || []).map((o, i) => [i, `${'أبجدهوزحطي'[i] || i + 1}) ${String(o).slice(0, 80) || '(فاضي)'}`]));
      const sel = h('select', { id, 'data-path': path, dir: 'auto', onChange: (e) => set(num ? Number(e.target.value) : e.target.value),
        onFocus: (e) => { if (!choices) { const cur = obj[key]; e.target.replaceChildren(...opts().map(([val, lab]) => h('option', { value: String(val), selected: val === cur }, lab))); } } },
        opts().some(([val]) => val === v) ? null : h('option', { value: String(v ?? ''), selected: true }, v === '' || v == null ? 'اختار…' : String(v)),
        opts().map(([val, lab]) => h('option', { value: String(val), selected: val === v }, lab)));
      return h('div', { class: 'field' }, label, sel, h('span', { class: 'chev' }, icon('down', 'icon-sm')));
    }
    if ((coll === 'dynroadmap' || coll === 'matroadmap') && key === 'week' && path === 'week') {
      const sel = h('select', { id, 'data-path': path, dir: 'ltr', onChange: (e) => set(Number(e.target.value)) },
        Array.from({ length: 20 }, (_, i) => h('option', { value: String(i + 1), selected: v === i + 1 }, `Week ${i + 1}`)));
      return h('div', { class: 'field' }, label, sel, h('span', { class: 'chev' }, icon('down', 'icon-sm')));
    }
    if (DAY_KEYS.includes(key)) {
      return h('div', { class: 'field' }, label, h('input', { id, type: 'date', dir: 'ltr', value: str.slice(0, 10), 'data-path': path, onInput: (e) => set(e.target.value) }));
    }
    if (typeof v === 'number') {
      return h('div', { class: 'field' }, label, h('input', { id, type: 'number', value: String(v), dir: 'ltr', 'data-path': path, onInput: (e) => set(Number(e.target.value)) }));
    }
    if (coll === 'guides' && key === 'week' && path === 'week') {
      const cur = weekNum(str);
      const sel = h('select', { id, 'data-path': path, dir: 'ltr', onChange: (e) => set(e.target.value) },
        str ? null : h('option', { value: '' }, 'اختار…'),
        Array.from({ length: 20 }, (_, i) => h('option', { value: `Week ${i + 1}`, selected: cur === i + 1 }, `Week ${i + 1}`)));
      return h('div', { class: 'field' }, label, sel, h('span', { class: 'chev' }, icon('down', 'icon-sm')));
    }
    if (isUrlKey(coll, key) && !/action/.test(key)) {
      const input = h('input', { id, type: 'url', inputmode: 'url', dir: 'ltr', value: str, placeholder: 'https://', autocomplete: 'off', spellcheck: 'false', 'data-path': path,
        onInput: (e) => { e.target.closest('.field').classList.remove('invalid'); set(e.target.value); },
        onBlur: (e) => {
          let x = e.target.value.trim();
          if (x && !/^[a-z]+:/i.test(x) && /^[\w-]+(\.[\w-]+)+(\/|$|\?)/.test(x)) x = 'https://' + x;
          if (x !== e.target.value) { e.target.value = x; set(x); }
          e.target.closest('.field').classList.toggle('invalid', !!x && !OK_URL.test(x));
        } });
      const open = h('a', { class: 'icon-btn', href: OK_URL.test(str) && /^https?:/.test(str) ? str : null, target: '_blank', rel: 'noopener', 'aria-label': 'افتح اللينك', title: 'افتح اللينك', onClick: (e) => {
        const cur = input.value.trim();
        if (!/^https?:\/\//.test(cur)) { e.preventDefault(); return; }
        e.currentTarget.href = cur;
      } }, icon('external', 'icon-sm'));
      return h('div', { class: 'field' }, label, input, o.tools || null, open);
    }
    if (isDateValue(key, str) && !(coll === 'dynroadmap' || coll === 'matroadmap') && (str === '' || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(str))) {
      return h('div', { class: 'field' }, label, h('input', { id, type: 'datetime-local', dir: 'ltr', value: str.slice(0, 16), 'data-path': path,
        onInput: (e) => set(e.target.value ? e.target.value.slice(0, 16) + ':00' : '') }), o.tools || null);
    }
    if (/^#[0-9a-f]{6}$/i.test(str) && ['accent', 'hex', 'color'].includes(key)) {
      return h('div', { class: 'field' }, label, h('input', { id, type: 'color', value: str, 'data-path': path, style: { flex: '0 0 44px', height: '30px', padding: '0' }, onInput: (e) => set(e.target.value) }),
        h('span', { class: 'readonly ltr' }, str));
    }
    const long = LONG_KEYS.includes(key) || o.long || str.length > 60 || str.includes('\n');
    const dirAttr = /^[\x00-\x7F]*$/.test(str) && str ? 'auto' : null;
    if (long) {
      const ta = h('textarea', { id, rows: '1', dir: dirAttr, 'data-path': path, placeholder: o.placeholder || '', onInput: (e) => { autoGrow(e.target); set(e.target.value); } }, str);
      ta.value = str;
      requestAnimationFrame(() => autoGrow(ta));
      return h('div', { class: 'field tall' }, label, ta, o.tools || null);
    }
    return h('div', { class: 'field' }, label,
      h('input', { id, value: str, dir: dirAttr || (key === 'ico' || key === 'icon' ? null : 'auto'), 'data-path': path, placeholder: o.placeholder || '', onInput: (e) => set(e.target.value) }), o.tools || null);
  }
  function autoGrow(ta) {
    if (CSS.supports && CSS.supports('field-sizing', 'content')) return;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  }

  function objectGroup(coll, parent, key, path, ctx) {
    const obj = parent[key];
    return h('section', { class: 'group' },
      h('h2', { class: 'group-title' }, labelFor(coll, key)),
      h('div', { class: 'group-box' }, Object.keys(obj).map((k) => isComplex(obj[k])
        ? h('div', { class: 'sub' }, h('div', { class: 'sub-title' }, labelFor(coll, k)), h('div', { class: 'sub-body' }, Array.isArray(obj[k]) ? arrayGroup(coll, obj, k, `${path}.${k}`, ctx) : objectGroup(coll, obj, k, `${path}.${k}`, ctx)))
        : scalarField(coll, obj, k, `${path}.${k}`, ctx, { long: key === 'minutes' }))));
  }

  function arrayGroup(coll, parent, key, path, ctx) {
    const arr = parent[key];
    const tplKey = coll + '.' + key;
    const addBtn = ctx.editable ? h('button', { type: 'button', class: 'btn plain', onClick: () => {
      let tpl = arr.length ? blankLike(arr[0]) : ARRAY_TEMPLATES[tplKey];
      if (tpl === undefined) tpl = { title: '', url: '' };
      if (tpl && typeof tpl === 'object' && 'id' in tpl) tpl.id = `${slugify(key)}-${Date.now().toString(36)}`;
      if (tpl && typeof tpl === 'object' && 'ico' in tpl && arr[0] && arr[0].ico) tpl.ico = arr[0].ico;
      arr.push(tpl);
      ctx.rebuild();
      const el = document.querySelector(`[data-path^="${CSS.escape(`${path}[${arr.length - 1}]`)}"]`);
      if (el) el.focus();
    } }, '+ إضافة') : null;

    const rows = arr.map((el, i) => {
      const p = `${path}[${i}]`;
      const move = (to) => { const [x] = arr.splice(i, 1); arr.splice(to, 0, x); ctx.rebuild(); };
      const name = typeof el === 'object' && el ? (el.title || el.text || el.label || '') : String(el || '');
      const order = ctx.editable ? h('span', { class: 'order' },
        h('button', { type: 'button', class: 'icon-btn', 'aria-label': `طلّع "${name || i + 1}" لفوق`, disabled: i === 0, onClick: () => move(i - 1) }, icon('up', 'icon-sm')),
        h('button', { type: 'button', class: 'icon-btn', 'aria-label': `نزّل "${name || i + 1}" لتحت`, disabled: i === arr.length - 1, onClick: () => move(i + 1) }, icon('down', 'icon-sm'))) : null;
      const del = ctx.editable ? h('button', { type: 'button', class: 'icon-btn danger del', 'aria-label': `شيل "${name || i + 1}"`, onClick: () => {
        const [x] = arr.splice(i, 1);
        ctx.rebuild();
        toast(`اتشال ${name ? '"' + (name.length > 30 ? name.slice(0, 28) + '…' : name) + '"' : ''}`, { action: 'تراجع', onAction: () => { arr.splice(i, 0, x); ctx.rebuild(); } });
      } }, icon('trash', 'icon-sm')) : null;
      let body;
      if (el && typeof el === 'object' && !Array.isArray(el)) {
        const keys = coll === 'studyguides' ? Object.keys(el) : Object.keys(el).sort((a, b) => fieldRank(a) - fieldRank(b));
        body = h('div', { class: 'body' }, keys.map((k) => isComplex(el[k])
          ? (Array.isArray(el[k]) ? arrayGroup(coll, el, k, `${p}.${k}`, ctx) : objectGroup(coll, el, k, `${p}.${k}`, ctx))
          : scalarField(coll, el, k, `${p}.${k}`, ctx)));
      } else {
        body = h('div', { class: 'body' }, scalarField(coll, arr, i, p, ctx, { noLabel: true, long: true, placeholder: 'اكتب هنا…' }));
      }
      return h('div', { class: 'array-item' }, order, body, del);
    });

    return h('section', { class: 'group' },
      h('div', { class: 'group-title' }, h('h2', { style: { margin: '0', font: 'inherit' } }, `${labelFor(coll, key)} · ${arr.length}`), addBtn),
      h('div', { class: 'group-box' }, rows.length ? rows : h('div', { class: 'array-empty' }, 'فاضي.')));
  }
  function fieldRank(k) {
    const order = ['ico', 'icon', 'label', 'title', 'text', 'id', 'url', 'slides', 'pdf', 'sol', 'action', 'note', 'badge', 'isSolution'];
    const i = order.indexOf(k);
    return i < 0 ? 50 : i;
  }

  // ------------------------------------------------------------------ study guide → WhatsApp text

  function studyGuideText(d) {
    const L = [];
    const clean = (x) => String(x || '').trim();
    const paren = (x) => { const t = clean(x).replace(/^\((.*)\)$/s, '$1').trim(); return t ? `(${t})` : ''; };
    const title = clean(d.title);
    if (title) L.push(`*${title}*`, '');
    const sec = (label, o, linkFirst) => {
      if (!o) return;
      const url = clean(o.url), note = paren(o.note);
      if (!url && !note) return;
      L.push(`*${label}*:`);
      if (linkFirst) { if (url) L.push(url); if (note) L.push(note); } else { if (note) L.push(note); if (url) L.push(url); }
      L.push('');
    };
    sec('Lecture slides', d.slides, true);
    sec('Reference', d.reference);
    sec(clean(d.sheet && d.sheet.name) || 'Sheet', d.sheet);
    sec('Reference questions', d.refQuestions);
    const lists = (d.playlists || []).filter((x) => x && (clean(x.name) || clean(x.url)));
    if (lists.length) {
      L.push('*Playlists*:', '');
      for (const x of lists) {
        const note = paren(x.note);
        L.push(`•${clean(x.name)}${note ? ' ' + note : ''}`);
        if (clean(x.url)) L.push(clean(x.url));
        L.push('');
      }
    }
    if (clean(d.closing)) L.push(`*${clean(d.closing)}*${clean(d.closingEmoji)}`);
    while (L.length && L[L.length - 1] === '') L.pop();
    return L.join('\n');
  }
  // WhatsApp-style rendering: *bold*, links in blue, line breaks kept.
  function whatsappBubble(text) {
    const bubble = h('div', { class: 'wa-bubble', dir: 'auto' });
    text.split('\n').forEach((line, i) => {
      if (i) bubble.append(h('br'));
      line.split(/(\*[^*\n]+\*|https?:\/\/\S+)/).forEach((part) => {
        if (!part) return;
        if (/^\*[^*]+\*$/.test(part)) bubble.append(h('b', null, part.slice(1, -1)));
        else if (/^https?:\/\//.test(part)) bubble.append(h('span', { class: 'wa-link', dir: 'ltr' }, part));
        else bubble.append(document.createTextNode(part));
      });
    });
    return bubble;
  }

  // ------------------------------------------------------------------ an announcement's buttons: what each one opens, without code

  const ACTIONS = {
    url: 'لينك', week: 'أسبوع في مادة', links: 'لينكات مادة', quiz: 'تفاصيل كويز', prep: 'دليل مذاكرة كويز', raw: 'أمر جاهز في الموقع'
  };
  function readAction(a) {
    const s = String(a.action || '');
    let m;
    if (!s) return { kind: 'url', url: a.url || '' };
    if ((m = /^window\.open\('([^']+)'/.exec(s))) return { kind: 'url', url: m[1] };
    if ((m = /^openGuideWeek\('([^']+)',\s*'([^']+)'\)/.exec(s))) return { kind: 'week', week: m[1], code: m[2] };
    if ((m = /^openCourseLinksModal\('([^']+)'\)/.exec(s))) return { kind: 'links', code: m[1] };
    if ((m = /^openOfficialExamModal\('([^']+)'\)/.exec(s))) return { kind: 'quiz', id: m[1] };
    if ((m = /^openQuizPrepGuide\('([^']+)'\)/.exec(s))) return { kind: 'prep', id: m[1] };
    return { kind: 'raw', raw: s };
  }
  function writeAction(a, x) {
    delete a.action; delete a.url;
    if (x.kind === 'url') a.url = x.url || '';
    if (x.kind === 'week') a.action = `openGuideWeek('${x.week}', '${x.code}')`;
    if (x.kind === 'links') a.action = `openCourseLinksModal('${x.code}')`;
    if (x.kind === 'quiz') a.action = `openOfficialExamModal('${x.id}')`;
    if (x.kind === 'prep') a.action = `openQuizPrepGuide('${x.id}')`;
    if (x.kind === 'raw') a.action = x.raw;
  }
  function actionRows(draft, editable) {
    const box = h('div', { class: 'te' });
    const done = () => touch(draft);
    const courses = COURSE_LIST.map((c) => [c.code, c.name]);
    const quizzes = COURSE_LIST.flatMap((c) => itemsOf('quizzes', c.code).map((q) => [q.id, `${c.name}: ${plainTitle(q.data.title)}`]));
    const draw = () => {
      const arr = draft.data.actions || [];
      box.replaceChildren(h('div', { class: 'sh' }, h('h4', null, 'الأزرار')), ...arr.map((a, i) => {
        const x = readAction(a), put = (more) => { Object.assign(x, more); writeAction(a, x); done(); };
        const off = { disabled: !editable };
        const kinds = Object.entries(ACTIONS).filter(([k]) => k !== 'raw' || x.kind === 'raw');
        return h('div', { class: 'pop' },
          fl('الزرار', textIn({ obj: a, key: 'label', path: `actions[${i}].label`, placeholder: 'اللي مكتوب على الزرار', done, disabled: !editable })),
          fl('بيفتح', selectIn(kinds, x.kind, (k) => { put({ kind: k, url: '', code: x.code || 'EPE G113', week: x.week || 'Week 1', id: x.id || (quizzes[0] || [''])[0] }); draw(); }, off)),
          x.kind === 'url' ? fl('اللينك', urlIn({ obj: x, key: 'url', path: `actions[${i}].url`, done: () => put({}), disabled: !editable })) : null,
          x.kind === 'week' || x.kind === 'links' ? fl('المادة', selectIn(courses, x.code, (v) => put({ code: v }), off)) : null,
          x.kind === 'week' ? fl('الأسبوع', selectIn(Array.from({ length: 20 }, (_, n) => ['Week ' + (n + 1), 'أسبوع ' + (n + 1)]), x.week, (v) => put({ week: v }), off)) : null,
          x.kind === 'quiz' || x.kind === 'prep' ? fl('الكويز', selectIn(quizzes.some(([q]) => q === x.id) ? quizzes : [[x.id, x.id]].concat(quizzes), x.id, (v) => put({ id: v }), off)) : null,
          editable ? h('div', { class: 'acts' }, delBtn('امسح الزرار', () => { arr.splice(i, 1); done(); draw(); })) : null);
      }), editable ? h('div', null, h('button', { type: 'button', class: 'ch add', onClick: () => {
        draft.data.actions = arr.concat([{ label: '', url: '' }]);
        draw();
        const all = box.querySelectorAll('.pop'), f = all[all.length - 1].querySelector('input');
        if (f) f.focus();
      } }, icon('plus'), h('span', null, 'زرار'))) : (arr.length ? null : h('p', { class: 'mut' }, 'مفيش أزرار.')));
    };
    draw();
    return box;
  }

  // ------------------------------------------------------------------ paste a WhatsApp message into a week

  function pasteCard(code, draft) {
    const open = async () => {
      let text = '';
      try { text = await navigator.clipboard.readText(); } catch (e) { /* the browser said no: there is a box to paste in */ }
      pasteDialog(code, draft, /https?:\/\/|www\.|drive\.google|youtu/i.test(text) ? text : '');
    };
    return h('button', { type: 'button', class: 'pst card', onClick: open }, icon('clip'),
      h('span', null, h('b', null, 'الصق رسالة الواتساب أو أي لينك'), h('small', { class: 'mut' }, 'السلايدات والشيت والحل والفيديوهات هيترصوا لوحدهم في مكانهم، وإنت تراجع وتنشر.')), h('span', { class: 'btn s quiet' }, 'الصق'));
  }
  // Pasting anywhere on a week's page works too, unless something is being typed in
  document.addEventListener('paste', (e) => {
    if (!S.me || S.route.name !== 'course' || S.route.page !== 'week' || !canEditCourse(S.route.code) || $('#dialog-host').firstChild) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    const text = (e.clipboardData && e.clipboardData.getData('text')) || '';
    if (!/https?:\/\/|www\.|drive\.google|youtu/i.test(text)) return;
    e.preventDefault();
    pasteDialog(S.route.code, currentWeek(S.route), text);
  });
  function currentWeek(route) {
    if (isNewId(route.id)) return S.drafts.get(draftKey('guides', newId(route.code)));
    const weeks = sortItems('guides', itemsOf('guides', route.code));
    const it = weeks.find((g) => g.id === route.id) || weeks[weeks.length - 1];
    return it ? getDraft('guides', it) : newDraft('guides', route.code);
  }

  function pasteDialog(code, first, text) {
    const Paste = window.M30Paste;
    const weeks = sortItems('guides', itemsOf('guides', code));
    let target = first;
    return dialog((close) => {
      const body = h('div', { class: 'pd-b' }), foot = h('div', { class: 'acts' });
      const box = h('div', { class: 'dialog wide paste up', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'pd-t' },
        h('div', { class: 'up-h' }, h('b', { id: 'pd-t' }, 'رسالة الأسبوع'), h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'اقفل', onClick: () => close() }, icon('x'))), body, foot);

      function ask() {
        const ta = h('textarea', { class: 'inp big', rows: '9', dir: 'auto', 'data-autofocus': '', 'aria-label': 'الصق الرسالة هنا', placeholder: 'الصق هنا الرسالة كاملة أو لينك واحد' });
        const next = () => { if (ta.value.trim()) review(ta.value); };
        ta.addEventListener('paste', () => setTimeout(next, 0));
        body.replaceChildren(ta);
        foot.replaceChildren(h('button', { type: 'button', class: 'btn', onClick: next }, 'رصّهم'));
        ta.focus();
      }

      function review(raw) {
        const parsed = Paste.parse(raw);
        if (!parsed.items.length) {
          body.replaceChildren(h('div', { class: 'empty' }, icon('link'), h('b', null, 'مفيش لينكات في الكلام ده'), h('span', null, 'الصق رسالة فيها لينكات السلايدات أو الشيت أو الفيديوهات.')));
          foot.replaceChildren(h('button', { type: 'button', class: 'btn quiet', onClick: ask }, 'جرّب تاني'));
          return;
        }
        const pick = (id) => { target = id === 'new' ? S.drafts.get(draftKey('guides', newId(code))) || newDraft('guides', code) : getDraft('guides', findItem('guides', id)); };
        const to = Paste.guess(parsed, weeks.map(dataOf), target.isNew ? -1 : weeks.findIndex((g) => g.id === target.id));
        if (to !== -1) pick(to === 'new' ? 'new' : weeks[to].id);
        let rows;
        const place = () => { rows = Paste.plan(parsed, target.data); };
        place();
        const list = h('div', { class: 'pd-l' });
        const state = (r) => {
          if (r.known && r.to === 'skip') return ['موجود أصلاً', ''];
          if (r.to === 'skip') return ['مش هيتضاف', ''];
          return /_url$/.test(r.to) && String(target.data[r.to] || '').trim() ? ['هيبدّل القديم', 'hot'] : ['جديد', 'ok'];
        };
        const draw = () => {
          list.replaceChildren(...rows.map((r, i) => {
            const [says, cls] = state(r);
            const pill = h('span', { class: 'pill ' + cls }, says);
            return h('div', { class: 'pd-r' + (r.to === 'skip' ? ' off' : '') },
              selectIn(Paste.TARGETS, r.to, (v) => { r.to = v; draw(); const s = list.querySelectorAll('select')[i]; if (s) s.focus(); }, { 'aria-label': 'مكان اللينك ' + (i + 1) }),
              h('div', null, h('input', { class: 'inp', dir: 'auto', value: r.name, placeholder: 'الاسم', 'aria-label': 'اسم اللينك ' + (i + 1), onInput: (e) => { r.name = e.target.value; } }),
                h('small', { class: 'mut' }, r.note ? [h('bdi', null, r.note), ' · '] : null, h('bdi', { dir: 'ltr' }, r.url.replace(/^https?:\/\/(www\.)?/, '').slice(0, 58)))), pill);
          }));
          const n = rows.filter((r) => r.to !== 'skip').length;
          foot.replaceChildren(h('button', { type: 'button', class: 'btn', disabled: !n && !parsed.title, onClick: () => {
            target.data = Paste.apply(target.data, rows, parsed.title);
            touch(target);
            S.open = null;
            close();
            const hash = courseHash(code, 'guides', target.isNew ? 'new' : target.id);
            if (location.hash === hash) render(); else go(hash);
            toast(`${plural(n, 'لينك واحد اترص', 'لينكين اترصوا', 'لينكات اترصوا', 'لينك اترصوا')} في مكانهم. راجع وانشر.`);
          } }, n ? `حطهم في ${target.data.week.replace('Week', 'أسبوع')}` : 'مفيش جديد'), h('button', { type: 'button', class: 'btn quiet', onClick: ask }, 'رسالة تانية'));
        };
        const which = selectIn(weeks.map((g) => [g.id, (dataOf(g).week || '').replace('Week', 'أسبوع')]).concat([['new', 'أسبوع جديد']]), target.isNew ? 'new' : target.id, (v) => {
          pick(v); place(); draw();
        }, { 'aria-label': 'لأنهي أسبوع' });
        body.replaceChildren(h('div', { class: 'pd-h' }, h('span', null, parsed.title ? h('bdi', null, parsed.title) : `لقينا ${plural(parsed.items.length, 'لينك واحد', 'لينكين', 'لينكات', 'لينك')}`), which), list);
        draw();
      }
      if (text) review(text); else setTimeout(ask, 0);
      return box;
    });
  }

  // ------------------------------------------------------------------ find anything (Ctrl K)

  const searchKey = (s) => String(s || '').toLowerCase().replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ');

  function searchIndex() {
    const out = [];
    // The courses by the names people say, too
    const SAID = { 'EPE G113': 'كهربا كهربية كهرباء electric', 'EMC G101': 'ديناميكا ديناميكس', 'MTH G102': 'ماث رياضة لينير math', 'MDP G111': 'رسم درافتنج سوليد solidworks', 'MDP G121': 'ماتيريال خواص', 'GEN G119': 'ماركتنج تسويق' };
    const add = (kind, ic, title, sub, hash, words, o) => out.push(Object.assign({ kind, ic, title: String(title || ''), sub: sub || '', hash, key: searchKey([title, sub, words, kind, (o && SAID[o.code]) || ''].join(' ')), head: searchKey(title) }, o));
    const pages = [['#/', 'الرئيسية', 'home'], ['#/schedule', 'الجدول الأسبوعي', 'cal', 'مواعيد محاضرات سكاشن'], ['#/finals', 'الفاينال', 'exam', 'امتحانات لجان'], ['#/tasks', 'الكويزات والأسايمنت', 'tasks'], ['#/members', 'الأعضاء', 'people', 'تيم طلبات'], ['#/activity', 'سجل التعديلات', 'clock', 'history'], ['#/settings', 'حسابك والإعدادات', 'gear', 'باسورد مظهر غامق خروج']];
    if (isAdmin()) pages.push(['#/news', 'الإعلانات والبنرات', 'megaphone'], ['#/places', 'القاعات والمباني', 'pin', 'لوكيشن خريطة'], ['#/term', 'الترم وبيانات المواد', 'gear', 'دكتور لون']);
    pages.forEach(([hash, t, ic, w]) => add('صفحة', ic, t, '', hash, w, { rank: 3 }));
    for (const c of COURSE_LIST) {
      const code = c.code, name = courseName(code), edit = canEditCourse(code), o = { code };
      add('مادة', 'book', name, code, courseHash(code), fullCourseName(code), { code, rank: 4 });
      [['tasks', 'الكويزات والأسايمنت', 'tasks', 'كويز امتحان'], ['files', 'الملفات والفيديوهات', 'link', 'لينكات'], ['drive', 'درايف المادة', 'folder', 'drive فولدر'], ['tips', 'النصايح وتوزيع الدرجات', 'tip', 'درجات']].forEach(([p, t, ic, w]) => add('صفحة', ic, t, name, courseHash(code, p), w + ' ' + code, o));
      if (edit) { add('جديد', 'plus', 'ضيف أسبوع', name, courseHash(code, 'guides', 'new'), 'جديد اسبوع week ' + code, o); add('جديد', 'plus', 'ضيف كويز', name, courseHash(code, 'quizzes', 'new'), 'جديد امتحان quiz ' + code, o); }
      (EXTRA_TABS[code] || []).filter((x) => x !== 'theexams').forEach((x) => add('صفحة', NAV_ICON[x], NAV_NAME[x], name, courseHash(code, x), code, o));
    }
    const arrays = [['playlists', 'title'], ['lecture_videos', 'title'], ['summaries', 'title'], ['lecture_extra_pills', 'text'], ['sheet_extra_pills', 'text']];
    for (const it of S.items) {
      const d = dataOf(it) || {}, code = it.course, name = code ? courseName(code) : '', hash = courseHash(code, it.collection, it.id), o = { code };
      if (it.collection === 'guides') {
        add('أسبوع', 'book', shortTopic(d.lectures) || d.week, `${name} · ${d.week}`, hash, `${d.sheet || ''} ${d.lectures} اسبوع ${weekNum(d.week)} ${code}`, Object.assign({ rank: 2 }, o));
        arrays.forEach(([k, t]) => (d[k] || []).forEach((x) => x && x[t] && add('لينك', isTube(x.url) ? 'circle' : 'link', plainTitle(x[t]), `${name} · ${d.week}`, hash, code, o)));
      } else if (it.collection === 'quizzes' || it.collection === 'assignments') {
        if (it.collection === 'assignments' && findItem('quizzes', it.id)) continue;
        add(isWork(it.collection, d) ? 'أسايمنت' : 'كويز', 'tasks', plainTitle(d.title), `${name}${dueOf(d) ? ' · ' + examDay(dueOf(d)) : ''}`, hash, `${d.content || ''} ${d.type || ''} ${code}`, o);
      } else if (it.collection === 'theexams') add('أسايمنت', 'tasks', `Take-Home ${d.no} · ${d.name || ''}`, name, hash, code, o);
      else if (it.collection === 'finals') add('فاينال', 'exam', 'فاينال ' + name, `${examDay(d.start)}${d.room ? ' · ' + d.room : ''}`, '#/finals', code, Object.assign({ rank: 2 }, o));
      else if (it.collection === 'links') ['sheets', 'videos', 'social'].forEach((k) => (d[k] || []).forEach((x) => x && add('لينك', k === 'videos' ? 'circle' : 'link', plainTitle(x.title), name, courseHash(code, 'files'), code, o)));
      else if (it.collection === 'capsules') ['links', 'playlists'].forEach((k) => (d[k] || []).forEach((x) => x && add('لينك', k === 'playlists' ? 'circle' : 'link', plainTitle(x.title), name, courseHash(code, 'files'), code, o)));
      else if (it.collection === 'cad') add('شيت', 'cad', `${d.sheetNum || ''} · ${d.title || ''}`, name, hash, code, o);
      else if (it.collection === 'studyguides') add('رسالة', 'chat', d.title, name, hash, code, o);
      else if (it.collection === 'questions') add('سؤال', 'quiz', d.question, `Chapter ${d.chapter}`, hash, (d.options || []).join(' '), Object.assign({ min: 3, rank: -1 }, o));
      else if (it.collection === 'rooms' && isAdmin()) add('قاعة', 'pin', d.hall || it.id, d.name || '', hash, it.id);
      else if (it.collection === 'banners' && isAdmin()) add('بنر', 'flag', d.title, '', hash, d.text);
      else if (it.collection === 'announcements') add('إعلان', 'megaphone', plainTitle(d.title), d.date || '', isAdmin() ? hash : '#/news', (d.body || '').slice(0, 400));
    }
    return out;
  }

  function openSearch() {
    if ($('.palette')) return;
    const index = searchIndex();
    dialog((close) => {
      let hits = [], at = 0;
      const list = h('div', { class: 'pal-l', role: 'listbox', id: 'pal-l', 'aria-label': 'النتايج' });
      const input = h('input', { type: 'text', 'data-autofocus': '', placeholder: 'مادة، أسبوع، لينك، قاعة، سؤال…', dir: 'auto', role: 'combobox', 'aria-expanded': 'true', 'aria-controls': 'pal-l', 'aria-label': 'دوّر على أي حاجة', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'go',
        onInput: () => find(), onKeydown: (e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark_(Math.max(0, Math.min(hits.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)))); }
          if (e.key === 'Enter' && hits[at]) { e.preventDefault(); pick(hits[at]); }
        } });
      const pick = (x) => { close(); S.open = null; go(x.hash); };
      const mark_ = (i) => { at = i; [...list.querySelectorAll('.pal-i')].forEach((r, n) => { r.setAttribute('aria-selected', String(n === i)); if (n === i) { r.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', r.id); } }); };
      function find() {
        const q = searchKey(input.value).trim(), words = q.split(' ').filter(Boolean);
        const mine = (x) => (x.code && canEditCourse(x.code) ? 1 : 0);
        if (!words.length) hits = index.filter((x) => x.kind === 'مادة' || (x.kind === 'صفحة' && !x.code)).sort((a, b) => (b.kind === 'مادة') - (a.kind === 'مادة')).slice(0, 14);
        else {
          hits = index.filter((x) => q.length >= (x.min || 0) && words.every((w) => x.key.includes(w)))
            .map((x) => [x, (x.head.startsWith(q) ? 6 : words.every((w) => x.head.includes(w)) ? 4 : 0) + (x.rank || 0) + mine(x)]).sort((a, b) => b[1] - a[1]).slice(0, 40).map((x) => x[0]);
        }
        list.replaceChildren(...(hits.length ? hits.map((x, i) => h('button', { type: 'button', class: 'pal-i', id: 'pal-' + i, role: 'option', tabindex: '-1', 'aria-selected': 'false', onClick: () => pick(x), onPointermove: () => { if (at !== i) mark_(i); } },
          h('span', { class: 'pal-c' + (x.code ? ' cov' : ''), style: x.code ? cover$(x.code) : null }, icon(x.ic, 'icon-sm')), h('span', { class: 'pal-t' }, h('b', { class: 'ellipsis', dir: 'auto' }, x.title), x.sub ? h('small', { class: 'mut ellipsis' }, dotted(x.sub)) : null), h('span', { class: 'mut' }, x.kind)))
          : [h('p', { class: 'none mut' }, 'مفيش حاجة بالاسم ده.')]));
        if (hits.length) mark_(0);
      }
      find();
      return h('div', { class: 'dialog palette', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'البحث' }, h('div', { class: 'pal-h' }, icon('search'), input, h('button', { type: 'button', class: 'btn s quiet', onClick: () => close() }, 'اقفل')), list);
    });
  }

  // ------------------------------------------------------------------ activity log

  function viewActivity(main) {
    const filters = { course: '', collection: '', action: '' };
    const listBox = h('div', { class: 'card' });
    const more = h('div', { class: 'load-more' });
    let lastId = null;
    const courses = isAdmin() ? COURSE_LIST.map((c) => c.code) : activeCourses();

    const sel = (name, label, options) => selectIn([['', label]].concat(options), '', (v) => { filters[name] = v; load(true); }, { 'aria-label': label });

    page(main,
        pageHead({ back: '#/more', title: 'سجل التعديلات', sub: 'كل تعديل باسم اللي عمله ووقته. تقدر ترجّع أي حاجة لما كانت عليه.' }),
        h('div', { class: 'filters' },
          courses.length > 1 ? sel('course', 'كل المواد', courses.map((c) => [c, courseName(c)])) : null,
          sel('collection', 'كل الأنواع', Object.entries(COLLECTIONS).filter(([k]) => k !== 'announcements' || isAdmin()).map(([k, v]) => [k, v.label]).concat([['members', 'الأعضاء والحسابات']])),
          sel('action', 'كل العمليات', [['create', 'إضافة'], ['update', 'تعديل'], ['delete', 'مسح'], ['restore', 'رجوع']])),
        listBox, more);

    async function load(reset) {
      if (reset) { lastId = null; listBox.replaceChildren(h('div', { class: 'empty' }, h('span', { class: 'spinner' }))); }
      const q = new URLSearchParams({ limit: '40' });
      for (const [k, v] of Object.entries(filters)) if (v) q.set(k, v);
      if (lastId) q.set('before', lastId);
      more.replaceChildren();
      try {
        const r = await api('GET', 'history?' + q);
        if (reset) listBox.replaceChildren();
        if (!r.entries.length && reset) listBox.append(h('div', { class: 'empty' }, h('b', null, 'مفيش حاجة هنا'), h('span', null, 'جرّب تشيل الفلاتر.')));
        for (const e of r.entries) listBox.append(logRow(e));
        if (r.entries.length) lastId = r.entries[r.entries.length - 1].id;
        if (r.entries.length === 40) more.append(h('button', { type: 'button', class: 'btn quiet', onClick: () => load(false) }, 'اعرض أقدم'));
      } catch (e) { listBox.replaceChildren(h('div', { class: 'empty' }, h('b', null, 'مقدرناش نحمّل السجل'), h('span', null, e.message))); }
    }

    function logRow(e) {
      const diffBox = h('div', { hidden: true });
      const hasDiff = e.collection !== 'members' && (e.before || e.after);
      const toggle = hasDiff ? h('button', { type: 'button', class: 'btn s plain', 'aria-expanded': 'false', onClick: (ev) => {
        const open = diffBox.hidden;
        diffBox.hidden = !open;
        ev.currentTarget.setAttribute('aria-expanded', String(open));
        ev.currentTarget.textContent = open ? 'اخفي' : 'إيه اللي اتغيّر';
        if (open && !diffBox.firstChild) diffBox.append(diffView(e));
      } }, 'إيه اللي اتغيّر') : null;
      const restore = e.canRestore && e.action !== 'create' ? h('button', { type: 'button', class: 'btn s quiet', onClick: async () => {
        const ok = await confirmDialog({ title: 'ترجّعها لما كانت عليه؟', text: `"${e.title || e.item_id}" هترجع زي ما كانت قبل التعديل ده، وده هيتسجل باسمك.`, confirm: 'رجّعها' });
        if (!ok) return;
        try {
          const r = await api('POST', `history/${e.id}/restore`, {});
          toast(r.unchanged ? 'هي أصلاً كده' : 'رجعت ✓ والطلبة شايفينها دلوقتي');
          await loadContent();
          for (const key of [...S.drafts.keys()]) if (key === draftKey(e.collection, e.item_id)) S.drafts.delete(key);
          load(true);
        } catch (ex) { toast(ex.message, { error: true }); }
      } }, icon('restore', 'icon-sm'), 'رجّع') : null;
      const open = e.collection !== 'members' && e.action !== 'delete' && findItem(e.collection, e.item_id)
        ? h('a', { class: 'btn s plain', href: courseHash(e.course, e.collection, COLLECTIONS[e.collection].single ? null : e.item_id) }, 'افتح') : null;
      return h('div', { class: 'log-row' },
        avatar(e.member_name, 'sm'),
        h('div', { class: 'text' },
          h('span', { class: 'line1' }, h('b', null, e.member_name || 'حد'), ' ', describe(e)),
          h('span', { class: 'line2' },
            e.course ? codeChip(e.course) : null,
            h('time', { datetime: new Date(e.at).toISOString(), title: new Date(e.at).toLocaleString('ar-EG') }, when(e.at)),
            e.device ? h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '4px' } }, icon(e.device === 'phone' ? 'phone' : 'laptop', 'icon-sm'), e.device === 'phone' ? 'من الموبايل' : 'من اللابتوب') : null),
          diffBox),
        h('div', { class: 'acts' }, toggle, open, restore));
    }
    load(true);
  }

  function flatten(v, path, out) {
    if (Array.isArray(v)) { if (!v.length) out[path] = '—'; v.forEach((x, i) => flatten(x, `${path}[${i + 1}]`, out)); }
    else if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) flatten(x, path ? `${path} › ${k}` : k, out); }
    else out[path] = v === '' || v == null ? '—' : String(v);
    return out;
  }
  function diffView(e) {
    const a = flatten(e.before || {}, '', {});
    const b = flatten(e.after || {}, '', {});
    const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => a[k] !== b[k]);
    const coll = e.collection;
    const pretty = (k) => k.split(' › ').map((p) => { const m = /^(\w+)(\[\d+\])?$/.exec(p); return m ? labelFor(coll, m[1]) + (m[2] || '') : p; }).join(' › ');
    if (!keys.length) return h('div', { class: 'diff' }, h('div', { class: 'diff-more' }, 'مفيش فرق في المحتوى.'));
    return h('div', { class: 'diff' },
      keys.slice(0, 14).map((k) => h('div', { class: 'diff-row' }, h('span', { class: 'k' }, pretty(k)),
        h('div', { class: 'vals' }, k in a ? h('del', { dir: 'auto' }, a[k]) : null, k in b ? h('ins', { dir: 'auto' }, b[k]) : null))),
      keys.length > 14 ? h('div', { class: 'diff-more' }, `و ${keys.length - 14} تغيير كمان`) : null);
  }

  // ------------------------------------------------------------------ members

  function pendingOf(people) {
    const out = [];
    for (const p of people) for (const t of p.teams) if (t.status === 'pending' && t.canManage) out.push({ p, t });
    return out.sort((x, y) => x.t.requestedAt - y.t.requestedAt);
  }
  async function decide(p, t, action) {
    if (action === 'decline' && !(await confirmDialog({ title: `ترفض طلب ${p.name}؟`, text: `مش هيقدر يعدّل في ${courseName(t.course)}. يقدر يطلب تاني بعدين.`, confirm: 'ارفض', danger: true }))) return;
    try {
      await api('POST', `members/${p.id}/teams/${encodeURIComponent(t.course)}`, { action });
      await loadMe();
      render();
      if (action === 'approve') {
        toast(`${p.name} بقى في تيم ${courseName(t.course)}`, { action: 'تراجع', onAction: async () => {
          try { await api('POST', `members/${p.id}/teams/${encodeURIComponent(t.course)}`, { action: 'remove' }); await loadMe(); render(); toast('اتلغت الموافقة'); }
          catch (e) { toast(e.message, { error: true }); }
        } });
      } else toast('اترفض الطلب');
    } catch (e) { toast(e.message, { error: true }); }
  }

  async function viewMembers(main) {
    const body = page(main,
      pageHead({ back: '#/more', title: 'الأعضاء', sub: isAdmin() ? 'وافق على الطلبات، حدد ليدر كل تيم، وابعت لينك باسورد جديد لأي حد.' : 'أعضاء تيمات موادك.' }),
      h('div', { class: 'card empty' }, h('span', { class: 'spinner' })));
    let r;
    try { r = await api('GET', 'members'); } catch (e) {
      body.lastChild.replaceWith(h('div', { class: 'card empty' }, h('b', null, 'مقدرناش نحمّل الأعضاء'), h('span', null, e.message)));
      return;
    }
    const people = r.members;
    const pending = pendingOf(people);
    const active = people.filter((p) => p.isAdmin || p.teams.some((t) => t.status === 'active'));
    const signupLink = location.origin + '/#/signup';
    const canManageAny = isAdmin() || leadCourses().length;

    body.lastChild.replaceWith(h('div', { class: 'mem' },
      canManageAny && pending.length ? h('section', { 'aria-labelledby': 'h-pending' },
        h('h3', { id: 'h-pending' }, 'طلبات الانضمام', h('small', null, String(pending.length))),
        h('div', { class: 'card' }, pending.length ? pending.map(({ p, t }) => h('div', { class: 'person' },
          avatar(p.name),
          h('div', { class: 'text' },
            h('span', { class: 'name' }, p.name),
            h('span', { class: 'sub' }, h('span', null, 'عايز ينضم لتيم ', nameNode(t.course), ' · ', when(t.requestedAt)), p.email ? h('bdi', { dir: 'ltr' }, p.email) : null)),
          h('div', { class: 'acts' },
            h('button', { type: 'button', class: 'btn s quiet', onClick: () => decide(p, t, 'decline') }, 'ارفض'),
            h('button', { type: 'button', class: 'btn s', onClick: () => decide(p, t, 'approve') }, 'وافق'))))
          : h('div', { class: 'empty' }, h('span', { class: 'big' }, icon('check')), h('span', null, 'مفيش طلبات مستنية.')))) : null,
      canManageAny ? h('section', null,
        h('h3', null, 'لينك التسجيل'),
        h('div', { class: 'card pad' },
          h('span', { class: 'mut' }, 'ابعت اللينك ده لأعضاء التيم. كل واحد يعمل حسابه ويختار تيمه، وانت توافق من هنا.'),
          h('div', { class: 'copy-box' }, h('code', null, signupLink), h('button', { type: 'button', class: 'btn quiet', onClick: () => copyText(signupLink) }, icon('copy', 'icon-sm'), 'انسخ')))) : null,
      h('section', { 'aria-labelledby': 'h-people' },
        h('h3', { id: 'h-people' }, 'الأعضاء', h('small', null, String(active.length))),
        h('div', { class: 'card' }, active.map((p) => h('div', { class: 'person' },
          avatar(p.name),
          h('div', { class: 'text' },
            h('span', { class: 'name' }, p.name, p.id === S.me.id ? h('span', { class: 'pill gray' }, 'إنت') : null,
              p.isAdmin ? h('span', { class: 'pill info' }, 'أدمن') : null, p.disabled ? h('span', { class: 'pill danger' }, 'مقفول') : null),
            h('span', { class: 'sub' }, p.teams.filter((t) => t.status === 'active').map((t) => h('span', { class: 'team-tag' },
              h('span', { class: 'dot', style: { background: (COURSES[t.course] || {}).color } }), courseName(t.course), t.role === 'leader' ? ' · ليدر' : '')),
              h('span', null, p.lastEditAt ? 'آخر تعديل ' + when(p.lastEditAt) : 'لسه ماعدّلش'))),
          (isAdmin() || p.teams.some((t) => t.canManage)) && p.id !== S.me.id ? h('div', { class: 'acts' },
            h('button', { type: 'button', class: 'btn s quiet', onClick: () => manage(p) }, 'إدارة')) : null))))));

    function manage(p) {
      dialog((close) => {
        const teams = p.teams.filter((t) => t.status === 'active');
        const resetBox = h('div');
        return h('div', { class: 'dialog wide', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mg-t' },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' } }, avatar(p.name),
            h('div', { style: { flex: '1', minWidth: '0' } }, h('h2', { id: 'mg-t' }, p.name), p.email ? h('bdi', { dir: 'ltr', class: 'muted', style: { fontSize: '13px' } }, p.email) : null),
            h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'اقفل', onClick: () => close() }, icon('x'))),
          teams.length ? h('div', { class: 'group' }, h('h3', { class: 'group-title', style: { margin: '6px 4px' } }, 'التيمات'),
            h('div', { class: 'group-box' }, teams.map((t) => h('div', { class: 'field' },
              swatch(t.course), h('span', { class: 'readonly', style: { color: 'var(--ink)' } }, courseName(t.course)),
              isAdmin() ? h('select', { 'aria-label': `الدور في ${courseName(t.course)}`, style: { flex: '0 0 auto', paddingLeft: '8px' }, onChange: async (e) => {
                try { await api('POST', `members/${p.id}/teams/${encodeURIComponent(t.course)}`, { action: e.target.value }); t.role = e.target.value; toast(e.target.value === 'leader' ? `${p.name} بقى ليدر ${courseName(t.course)}` : 'اتغيّر الدور'); }
                catch (ex) { toast(ex.message, { error: true }); e.target.value = t.role; }
              } }, h('option', { value: 'editor', selected: t.role !== 'leader' }, 'عضو'), h('option', { value: 'leader', selected: t.role === 'leader' }, 'ليدر'))
                : h('span', { class: 'pill gray' }, t.role === 'leader' ? 'ليدر' : 'عضو'),
              t.canManage && (isAdmin() || t.role !== 'leader') ? h('button', { type: 'button', class: 'icon-btn danger', 'aria-label': `شيله من تيم ${courseName(t.course)}`, onClick: async () => {
                if (!(await confirmDialog({ title: `تشيل ${p.name} من تيم ${courseName(t.course)}؟`, text: 'مش هيقدر يعدّل في المادة دي تاني. تعديلاته القديمة هتفضل في السجل.', confirm: 'شيله', danger: true }))) return;
                try { await api('POST', `members/${p.id}/teams/${encodeURIComponent(t.course)}`, { action: 'remove' }); close(); await loadMe(); render(); toast('اتشال من التيم'); }
                catch (ex) { toast(ex.message, { error: true }); }
              } }, icon('trash', 'icon-sm')) : null)))) : null,
          isAdmin() ? h('div', { class: 'group', style: { marginTop: '10px' } }, h('h3', { class: 'group-title', style: { margin: '6px 4px' } }, 'الحساب'),
            resetBox,
            h('div', { class: 'stack', style: { flexDirection: 'row', gap: '8px' } },
              h('button', { type: 'button', class: 'btn quiet', style: { flex: '1' }, onClick: async (e) => {
                const b = e.currentTarget;
                busyButton(b, true, 'بيعمل اللينك…');
                try {
                  const r2 = await api('POST', `members/${p.id}/reset`, {});
                  resetBox.replaceChildren(h('p', { style: { margin: '0 4px 8px', textAlign: 'right' } }, `ابعت اللينك ده لـ ${p.name} بنفسك. شغال ${r2.hours} ساعة ولمرة واحدة.`),
                    h('div', { class: 'copy-box', style: { marginBottom: '8px' } }, h('code', null, r2.link), h('button', { type: 'button', class: 'btn quiet', onClick: () => copyText(r2.link) }, icon('copy', 'icon-sm'), 'انسخ')));
                  busyButton(b, false, 'لينك باسورد تاني');
                } catch (ex) { busyButton(b, false, 'لينك باسورد جديد'); toast(ex.message, { error: true }); }
              } }, icon('key', 'icon-sm'), 'لينك باسورد جديد'),
              h('button', { type: 'button', class: 'btn danger', style: { flex: '1' }, onClick: async () => {
                const disable = !p.disabled;
                if (disable && !(await confirmDialog({ title: `تقفل حساب ${p.name}؟`, text: 'هيخرج من كل الأجهزة ومش هيقدر يدخل لحد ما تفتحه تاني.', confirm: 'اقفل الحساب', danger: true }))) return;
                try { await api('POST', `members/${p.id}/disable`, { disabled: disable }); close(); render(); toast(disable ? 'اتقفل الحساب' : 'اتفتح الحساب'); }
                catch (ex) { toast(ex.message, { error: true }); }
              } }, p.disabled ? 'افتح الحساب' : 'اقفل الحساب'))) : null);
      });
    }
  }

  // ------------------------------------------------------------------ me

  function viewSettings(main) {
    const theme = getTheme();
    const opts = [['light', 'فاتح', 'sun'], ['dark', 'غامق', 'moon'], ['auto', 'زي الجهاز', 'auto']];
    const seg = h('div', { class: 'seg-lg', role: 'radiogroup', 'aria-labelledby': 'h-theme' }, opts.map(([v, label, ic]) =>
      h('button', { type: 'button', role: 'radio', 'data-theme-value': v, 'aria-checked': String(theme === v), onClick: () => {
        applyTheme(v);
        themeNote.textContent = v === 'auto' ? 'بيمشي مع إعدادات جهازك: فاتح بالنهار وغامق بالليل لو جهازك مظبوط كده.' : `اللوحة هتفضل ${label} على الجهاز ده.`;
      } }, icon(ic), label)));
    const themeNote = h('p', { class: 'group-note' }, theme === 'auto' ? 'بيمشي مع إعدادات جهازك: فاتح بالنهار وغامق بالليل لو جهازك مظبوط كده.' : `اللوحة هتفضل ${theme === 'dark' ? 'غامق' : 'فاتح'} على الجهاز ده.`);

    const pwErr = errorNote('pw-err');
    const pwBtn = h('button', { type: 'submit', class: 'btn quiet' }, 'غيّر الباسورد');
    const pwForm = h('form', { novalidate: true, class: 'group', onSubmit: async (e) => {
      e.preventDefault();
      pwErr.hidden = true;
      const f = new FormData(pwForm);
      const cur = String(f.get('current') || ''), p1 = String(f.get('new') || ''), p2 = String(f.get('new2') || '');
      if (!cur) return showError(pwErr, 'اكتب الباسورد الحالي.');
      if (p1.length < 8) return showError(pwErr, 'الباسورد الجديد لازم يكون 8 حروف على الأقل.');
      if (p1 !== p2) return showError(pwErr, 'الباسوردين الجداد مش زي بعض.');
      busyButton(pwBtn, true, 'بيغيّر…');
      try {
        await api('POST', 'password', { current: cur, password: p1 });
        pwForm.reset();
        toast('اتغيّر الباسورد ✓ والأجهزة التانية خرجت');
      } catch (ex) { showError(pwErr, ex.message); }
      busyButton(pwBtn, false, 'غيّر الباسورد');
    } },
    h('h2', { class: 'group-title' }, 'الباسورد'),
    h('div', { class: 'group-box' },
      h('input', { type: 'email', name: 'username', autocomplete: 'username', value: S.me.email, hidden: true }),
      textField({ name: 'current', label: 'الحالي', type: 'password', autocomplete: 'current-password', dir: 'ltr' }),
      textField({ name: 'new', label: 'الجديد', type: 'password', autocomplete: 'new-password', dir: 'ltr', placeholder: '\u200F8 حروف على الأقل' }),
      textField({ name: 'new2', label: 'الجديد تاني', type: 'password', autocomplete: 'new-password', dir: 'ltr' })),
    pwErr,
    h('div', { style: { display: 'flex', justifyContent: 'flex-start' } }, pwBtn));

    page(main, pageHead({ back: '#/more', title: 'حسابك والإعدادات' }),
      h('div', { class: 'set' },
        h('div', { class: 'card settings-id' }, avatar(S.me.name),
          h('div', null, h('b', null, S.me.name), h('bdi', { dir: 'ltr', class: 'mut' }, S.me.email), h('span', { class: 'mut' }, roleLine())),
          h('button', { type: 'button', class: 'btn danger', onClick: logout }, icon('logout', 'icon-sm'), 'خروج')),
        h('div', { class: 'group' }, h('h2', { class: 'group-title', id: 'h-theme' }, 'المظهر'), seg, themeNote),
        isAdmin() && !S.teams.length ? null : h('div', { class: 'group' }, h('h2', { class: 'group-title' }, 'تيماتك'), teamStatusList()),
        isAdmin() ? null : requestTeamGroup(() => render()),
        pwForm));
  }

  boot();
})();
