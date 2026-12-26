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
    gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'
  };

  const COURSE_LIST = [
    { code: 'EMC G101', name: 'Dynamics', color: '#7C3AED', icon: 'dyn' },
    { code: 'MDP G121', name: 'Materials Science', color: '#D97706', icon: 'mat' },
    { code: 'MTH G102', name: 'Linear Algebra', color: '#0284C7', icon: 'math' },
    { code: 'EPE G113', name: 'Electrical Eng', color: '#EA580C', icon: 'elec' },
    { code: 'GEN G119', name: 'Marketing', color: '#0891B2', icon: 'gen' },
    { code: 'MDP G111', name: 'Mech. Drafting', color: '#059669', icon: 'cad' }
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
    studyguides: { label: 'Study Guides', short: 'Study Guides', one: 'جايد', icon: 'copy' }
  };
  const BASE_TABS = ['guides', 'studyguides', 'sessions', 'quizzes', 'assignments', 'links', 'capsules', 'drive'];
  const EXTRA_TABS = { 'EMC G101': ['dynslots', 'dynroadmap', 'theexams'], 'MDP G121': ['matroadmap'], 'MDP G111': ['cad'], 'GEN G119': ['questions'] };
  const courseTabs = (code) => BASE_TABS.concat(EXTRA_TABS[code] || []);
  const SITE_TABS = ['banners', 'announcements', 'settings', 'courses', 'rooms', 'buildings'];
  // Pages are grouped in at most three sections, each with a few sub-tabs: a segmented
  // control stays short enough to scan (Apple HIG: about 5 on a phone).
  const COURSE_GROUPS = [
    { label: 'كل أسبوع', icon: 'book', colls: ['guides', 'dynroadmap', 'matroadmap'] },
    { label: 'المواعيد والتقييم', icon: 'cal', colls: ['sessions', 'dynslots', 'quizzes', 'assignments', 'theexams'] },
    { label: 'المصادر', icon: 'link', colls: ['links', 'drive', 'capsules', 'cad', 'questions'] }
  ];
  const SITE_GROUPS = [
    { label: 'الصفحة الرئيسية', icon: 'flag', sub: 'البنرات والإعلانات', colls: ['banners', 'announcements'] },
    { label: 'البيانات الأساسية', icon: 'grid', sub: 'المواد والقاعات والمباني', colls: ['courses', 'rooms', 'buildings'] },
    { label: 'إعدادات الترم', icon: 'gear', sub: 'بداية الترم ودرايف الترم', colls: ['settings'] }
  ];
  // Sidebar order and names for a course's sections (sessions live in the weekly timetable instead).
  const COURSE_NAV = ['guides', 'studyguides', 'quizzes', 'assignments', 'theexams', 'dynslots', 'dynroadmap', 'matroadmap', 'cad', 'questions', 'links', 'drive', 'capsules'];
  const NAV_NAME = {
    guides: 'الأسابيع', quizzes: 'الكويزات والامتحانات', assignments: 'الأسايمنتات', theexams: 'الـ THE', dynslots: 'سكاشن الإتنين',
    dynroadmap: 'الخطة', matroadmap: 'الخطة', cad: 'شيتات SolidWorks', questions: 'بنك الأسئلة', links: 'اللينكات', drive: 'الدرايف', capsules: 'معلومات المادة',
    studyguides: 'Study Guides للواتساب',
    banners: 'البنرات', announcements: 'الإعلانات', rooms: 'القاعات', buildings: 'المباني', courses: 'بيانات المواد', settings: 'إعدادات الترم'
  };
  const NAV_ICON = {
    guides: 'book', quizzes: 'quiz', assignments: 'file', theexams: 'file', dynslots: 'clock', dynroadmap: 'grid', matroadmap: 'grid', cad: 'cad', questions: 'quiz',
    links: 'link', drive: 'external', capsules: 'grid', studyguides: 'copy', banners: 'flag', announcements: 'megaphone', rooms: 'pin', buildings: 'pin', courses: 'book', settings: 'gear'
  };
  const SITE_NAV = ['banners', 'announcements', 'rooms', 'buildings', 'courses', 'settings'];
  const courseNav = (code) => COURSE_NAV.filter((c) => courseTabs(code).includes(c));
  const phoneQuery = window.matchMedia('(max-width: 760px)');
  const isPhone = () => phoneQuery.matches;
  phoneQuery.addEventListener('change', () => { if (S.me) render(); });
  const groupsFor = (code) => (code ? COURSE_GROUPS.map((g) => ({ ...g, colls: g.colls.filter((c) => courseTabs(code).includes(c)) })) : SITE_GROUPS).filter((g) => g.colls.length);
  const FIXED_COURSE = { dynslots: 'EMC G101', dynroadmap: 'EMC G101', theexams: 'EMC G101', matroadmap: 'MDP G121', cad: 'MDP G111', questions: 'GEN G119' };
  const SECTION_NOTES = {
    settings: 'بعد آخر يوم محاضرات، صفحة Today عند الطلبة بتعرض جدول الفاينال بدل محاضرات اليوم.',
    sessions: 'كل محاضرة أو سكشن في جدول الطلبة. غيّر اليوم أو الساعة أو القاعة وهيتغيّر عند الكل.',
    dynslots: 'سكاشن Dynamics يوم الإتنين اللي بتتبدّل بين الـ Slots.',
    banners: 'البنرات اللي بتلف فوق في الصفحة الرئيسية. حدد يظهر من إمتى لإمتى أو سيبها فاضية يفضل ظاهر.',
    settings: 'أول يوم في Week 1 بيحدد رقم الأسبوع اللي ظاهر للطلبة في كل الموقع.',
    rooms: 'لما الطالب يدوس على قاعة في الجدول بيشوف هي في أنهي مبنى وأنهي دور.',
    buildings: 'لينك الخريطة اللي بيفتح لما الطالب يدوس على المبنى.',
    courses: 'اسم كل مادة ولونها ودكتورها زي ما بيظهروا في الجدول.',
    studyguides: 'اعمل الجايد هنا ودوس "انسخ للواتساب" وابعته للدفعة. الجايد مش بيظهر على الموقع، بس بيتحفظ هنا لتيمك.',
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
    previewOpen: false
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
  function codeChip(code) {
    const c = COURSES[code];
    if (!c) return null;
    return h('span', { class: 'code-chip', style: { color: c.color, background: `color-mix(in srgb, ${c.color} 13%, transparent)` } }, code);
  }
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
    const diff = Math.round((today - ACADEMIC_YEAR_START) / 864e5);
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
      const box = build(close);
      const scrim = h('div', { class: 'scrim', onClick: (e) => { if (e.target === scrim) close(null); } }, box);
      function onKey(e) {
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
        h('button', { type: 'button', class: 'btn ' + (o.danger ? 'btn-danger' : 'btn-primary'), onClick: () => close(true) }, o.confirm),
        h('button', { type: 'button', class: 'btn btn-plain', 'data-autofocus': '', onClick: () => close(false) }, o.cancel || 'رجوع'))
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
  function itemLabel(coll, item) {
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
    return t.length > 34 ? t.slice(0, 32) + '…' : t;
  }

  async function loadContent() {
    const r = await api('GET', 'content');
    S.items = r.items;
    S.rev = r.rev;
    S.loadedAt = Date.now();
  }
  async function loadMe() {
    const r = await api('GET', 'me');
    S.me = r.member; S.teams = r.teams; S.courses = r.courses; S.pendingRequests = r.pendingRequests;
    return r;
  }

  // ------------------------------------------------------------------ routing

  function parseRoute() {
    const raw = location.hash.replace(/^#/, '');
    if (raw.startsWith('reset=')) return { name: 'reset', token: raw.slice(6) };
    const parts = raw.replace(/^\//, '').split('/').filter(Boolean).map(decodeURIComponent);
    const [a, b, c, d] = parts;
    if (!a) return { name: 'home' };
    if (a === 'login' || a === 'signup') return { name: a };
    if (a === 'c') {
      const code = codeFromSlug(b);
      if (!code) return { name: 'courses' };
      if (c === 'sessions') return { name: 'schedule', code };
      if (c === 'finals') return { name: 'finals' };
      if (!c || !courseTabs(code).includes(c)) return isPhone() ? { name: 'courseIndex', code } : { name: 'course', code, coll: 'guides', id: null };
      return { name: 'course', code, coll: c, id: d || null };
    }
    if (a === 'g') {
      if (!SITE_TABS.includes(b)) return isPhone() ? { name: 'courses' } : { name: 'course', code: null, coll: 'banners', id: null };
      return { name: 'course', code: null, coll: b, id: c || null };
    }
    if (a === 'schedule') return { name: 'schedule', code: codeFromSlug(b) || null };
    if (a === 'finals') return { name: 'finals' };
    if (a === 'announcements') return { name: 'course', code: null, coll: 'announcements', id: b || null };
    if (a === 'me' || a === 'settings') return { name: 'settings' };
    if (['activity', 'members', 'courses'].includes(a)) return { name: a };
    return { name: 'home' };
  }
  const go = (hash) => { if (location.hash !== hash) location.hash = hash; else render(); };
  const courseHash = (code, coll, id) => code
    ? `#/c/${slugOf(code)}/${coll || 'guides'}${id ? '/' + encodeURIComponent(id) : ''}`
    : `#/g/${coll || 'banners'}${id ? '/' + encodeURIComponent(id) : ''}`;

  window.addEventListener('hashchange', () => { render(); });
  window.addEventListener('beforeunload', (e) => { if (anyDirty()) { e.preventDefault(); e.returnValue = ''; } });
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible' || !S.me || anyDirty() || Date.now() - S.loadedAt < 60e3) return;
    try { await Promise.all([loadMe(), loadContent()]); if (S.route.name !== 'course') render(); } catch (e) { /* stay on what we have */ }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's' && S.route.name === 'course') {
      e.preventDefault();
      const btn = $('#save-btn');
      if (btn && !btn.disabled) btn.click();
    }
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
    render();
  }

  function renderOffline(msg) {
    $('#app').replaceChildren(h('div', { class: 'auth' }, h('div', { class: 'auth-card' },
      h('div', { class: 'auth-head' },
        h('div', { class: 'auth-logo', style: { background: '#8E8E93', boxShadow: 'none' } }, icon('alert')),
        h('h1', null, 'مش قادرين نوصل للسيرفر'),
        h('p', { class: 'auth-sub' }, msg || 'اتأكد من النت وجرّب تاني.')),
      h('button', { type: 'button', class: 'btn btn-primary btn-lg btn-block', onClick: () => boot() }, 'جرّب تاني'))));
  }

  // ------------------------------------------------------------------ auth screens

  function authShell(title, sub, body, foot) {
    return h('div', { class: 'auth' }, h('main', { id: 'main', class: 'auth-card', tabindex: '-1' },
      h('div', { class: 'auth-head' },
        h('div', { class: 'auth-logo' }, icon('brand')),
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
    btn.replaceChildren(busy ? h('span', { class: 'spinner', 'aria-hidden': 'true' }) : null, label);
  }

  function renderAuth(mode, needsAdmin) {
    const app = $('#app');
    if (mode === 'login') {
      const err = errorNote('login-err');
      const btn = h('button', { type: 'submit', class: 'btn btn-primary btn-lg btn-block' }, 'دخول');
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
    const btn = h('button', { type: 'submit', class: 'btn btn-primary btn-lg btn-block' }, needsAdmin ? 'اعمل حساب الأدمن' : 'ابعت طلب الانضمام');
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
        textField({ name: 'password', label: 'الباسورد', type: 'password', autocomplete: 'new-password', dir: 'ltr', required: true, minlength: 8, placeholder: '8 حروف على الأقل' }),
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
        h('button', { type: 'button', class: 'btn btn-primary btn-lg btn-block', onClick: () => { location.hash = '#/login'; boot(); } }, 'روح لصفحة الدخول')));
      return;
    }
    const err = errorNote('reset-err');
    const btn = h('button', { type: 'submit', class: 'btn btn-primary btn-lg btn-block' }, 'احفظ الباسورد وادخل');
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
        textField({ name: 'password', label: 'باسورد جديد', type: 'password', autocomplete: 'new-password', dir: 'ltr', required: true, placeholder: '8 حروف على الأقل' }),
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
    S.me = null; S.drafts.clear(); S.items = [];
    history.replaceState(null, '', '#/login');
    boot();
  }

  function renderPending() {
    const app = $('#app');
    const body = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '22px' } },
      h('div', { class: 'group' }, h('h2', { class: 'group-title' }, 'التيمات اللي طلبتها'), teamStatusList()),
      requestTeamGroup(renderPending),
      h('button', { type: 'button', class: 'btn btn-primary btn-lg btn-block', onClick: async (e) => {
        busyButton(e.currentTarget, true, 'بيشوف…');
        await boot();
      } }, 'شوف لو اتوافق عليك'),
      h('button', { type: 'button', class: 'btn btn-plain btn-block', onClick: logout }, 'خروج'));
    app.replaceChildren(authShell('طلبك مستني الموافقة', `أهلاً ${S.me.name}. ليدر التيم أو الأدمن لازم يوافق الأول، وبعدها هتقدر تعدّل ماتيريال مادتك.`, body));
  }

  // ------------------------------------------------------------------ app shell

  function render() {
    if (!S.me) return boot();
    const route = parseRoute();
    if (route.name === 'reset') return renderReset(route.token);
    if (route.name === 'login' || route.name === 'signup') { history.replaceState(null, '', '#/'); route.name = 'home'; }
    if (route.name === 'members' && !isAdmin() && !leadCourses().length && !activeCourses().length) route.name = 'home';
    if (route.name === 'course' && route.code === null && !isAdmin() && (route.coll !== 'announcements' || !itemsOf('announcements').length)) route.name = 'home';
    S.route = route;
    const views = { home: viewHome, courses: viewCourses, course: viewCourse, courseIndex: viewCourseIndex, schedule: viewSchedule, finals: viewFinals, activity: viewActivity, members: viewMembers, settings: viewSettings };
    const main = h('main', { id: 'main', class: 'main', tabindex: '-1' });
    $('#app').replaceChildren(h('div', { class: 'shell' }, sidebar(route), main, tabbar(route), h('div', { class: 'fade-bottom', 'aria-hidden': 'true' })));
    views[route.name](main, route);
    syncThemeColor();
    const keepScroll = route.name === 'course' && S.lastRouteKey === routeKey(route);
    if (!keepScroll) window.scrollTo(0, 0);
    S.lastRouteKey = routeKey(route);
  }
  const routeKey = (r) => [r.name, r.code, r.coll, r.id].join('|');
  function navCount(code, c) {
    if (COLLECTIONS[c].single) return null;
    const n = (code ? itemsOf(c, code) : itemsOf(c)).length;
    return h('span', { class: 'n' }, String(n));
  }

  function navLink(href, label, iconName, current, badge) {
    return h('a', { href, 'aria-current': current ? 'page' : null }, icon(iconName), h('span', { class: 'grow' }, label),
      badge ? h('span', { class: 'badge' }, String(badge), sr(' طلبات انضمام مستنية')) : null);
  }
  function roleLine() {
    if (isAdmin()) return 'الأدمن';
    const lead = leadCourses();
    if (lead.length) return 'ليدر تيم ' + lead.map(courseName).join(' و');
    const act = activeCourses();
    return act.length ? 'تيم ' + act.map(courseName).join(' و') : 'مستني الموافقة';
  }

  function sidebar(route) {
    const showMembers = isAdmin() || leadCourses().length || activeCourses().length;
    const openCode = route.name === 'course' || route.name === 'courseIndex' ? route.code : null;
    const here = (c, code) => route.name === 'course' && route.coll === c && route.code === code;
    const item = (href, label, ic, current, extra) => h('a', { href, 'aria-current': current ? 'page' : null }, icon(ic), h('span', { class: 'grow ellipsis' }, label), extra || null);
    const course = (code) => {
      const open = openCode === code;
      const ro = !canEditCourse(code);
      return h('div', { class: 'tree' + (open ? ' open' : '') },
        h('a', { class: 'tree-head' + (ro ? ' readonly' : ''), href: open ? courseHash(code, route.coll && courseNav(code).includes(route.coll) ? route.coll : 'guides') : courseHash(code, 'guides'), 'aria-expanded': String(open) },
          icon('down', 'caret'), swatch(code), h('span', { class: 'grow ellipsis', dir: 'auto' }, courseName(code)),
          ro ? icon('eye', 'icon-sm') : h('span', { class: 'code', dir: 'ltr' }, code), ro ? sr(' — مشاهدة بس') : null),
        open ? h('div', { class: 'tree-kids' },
          courseNav(code).map((c) => h('a', { href: courseHash(code, c), 'aria-current': here(c, code) ? 'page' : null },
            h('span', { class: 'grow ellipsis' }, NAV_NAME[c]), navCount(code, c))),
          h('a', { href: '#/schedule/' + slugOf(code), class: 'muted-link' }, h('span', { class: 'grow' }, 'مواعيدها في الجدول'), icon('fwd', 'icon-sm'))) : null);
    };
    const mine = myCourses(), others = otherCourses();
    return h('aside', { class: 'sidebar', 'aria-label': 'القائمة' },
      h('div', { class: 'brand' }, h('span', { class: 'brand-mark' }, icon('brand')),
        h('div', { class: 'brand-text' }, h('b', null, 'mecha30'), h('span', null, 'لوحة تحكم التيمات')), themeButton()),
      h('nav', { class: 'nav', 'aria-label': 'الأساسي' },
        item('#/', 'الرئيسية', 'home', route.name === 'home'),
        item('#/schedule', 'الجدول الأسبوعي', 'cal', route.name === 'schedule'),
        item('#/finals', 'جدول الفاينال', 'exam', route.name === 'finals')),
      h('nav', { class: 'nav', 'aria-label': 'المواد' },
        h('span', { class: 'nav-label' }, isAdmin() ? 'المواد' : 'موادك'),
        mine.map(course),
        others.length ? h('span', { class: 'nav-label sub' }, 'مواد تانية · مشاهدة بس') : null,
        others.map(course)),
      isAdmin() ? h('nav', { class: 'nav', 'aria-label': 'الموقع' }, h('span', { class: 'nav-label' }, 'الموقع'),
        SITE_NAV.map((c) => item(courseHash(null, c), NAV_NAME[c], NAV_ICON[c], here(c, null), navCount(null, c))))
        : itemsOf('announcements').length ? h('nav', { class: 'nav', 'aria-label': 'الموقع' }, h('span', { class: 'nav-label' }, 'الموقع'),
          item(courseHash(null, 'announcements'), 'الإعلانات', 'megaphone', here('announcements', null))) : null,
      h('nav', { class: 'nav', 'aria-label': 'الفريق' }, h('span', { class: 'nav-label' }, 'الفريق'),
        showMembers ? item('#/members', 'الأعضاء', 'people', route.name === 'members', S.pendingRequests ? h('span', { class: 'badge' }, String(S.pendingRequests), sr(' طلبات انضمام مستنية')) : null) : null,
        item('#/activity', 'سجل التعديلات', 'clock', route.name === 'activity')),
      h('a', { class: 'me-card', href: '#/settings', 'aria-current': route.name === 'settings' ? 'page' : null, 'aria-label': 'الإعدادات — ' + S.me.name },
        avatar(S.me.name),
        h('span', { class: 'who' }, h('b', { class: 'ellipsis' }, S.me.name), h('span', { class: 'ellipsis' }, roleLine())),
        icon('gear')));
  }

  function tabbar(route) {
    const tab = (href, label, ic, on, badge) => h('a', { href, 'aria-current': on ? 'page' : null }, icon(ic), h('span', null, label),
      badge ? h('span', { class: 'badge' }, String(badge), sr(' طلبات مستنية')) : null);
    return h('nav', { class: 'tabbar', 'aria-label': 'التنقل' },
      tab('#/', 'الرئيسية', 'home', route.name === 'home'),
      tab('#/schedule', 'الجدول', 'cal', route.name === 'schedule' || route.name === 'finals'),
      tab('#/courses', 'المواد', 'book', ['courses', 'course', 'courseIndex', 'members'].includes(route.name), S.pendingRequests),
      tab('#/activity', 'السجل', 'clock', route.name === 'activity'));
  }

  function topbar(o) {
    return h('header', { class: 'topbar' + (o.home ? ' home-bar' : '') },
      o.backHref ? h('a', { class: 'icon-btn back', href: o.backHref, 'aria-label': 'رجوع' }, icon('back')) : null,
      h('nav', { class: 'crumbs', 'aria-label': 'المسار' }, o.crumbs),
      o.right);
  }
  function siteLink() {
    return h('a', { href: SITE_URL, target: '_blank', rel: 'noopener', class: 'hide-phone', style: { fontSize: '13px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' } },
      'افتح الموقع', icon('external', 'icon-sm'));
  }

  // ------------------------------------------------------------------ home

  function todos() {
    const list = [];
    const week = academicWeek();
    for (const code of myCourses()) {
      const guides = itemsOf('guides', code);
      const last = guides.reduce((m, g) => Math.max(m, weekNum(g.data.week)), 0);
      if (last < week) {
        const behind = week - last;
        const pill = behind > 1 ? `متأخر ${plural(behind, 'أسبوع', 'أسبوعين', 'أسابيع', 'أسبوع')}` : null;
        list.push({ kind: 'guide', code, weight: 100 + behind, icon: 'book', tone: 'warn',
          title: ['دليل ', nameNode(code), ' واقف عند ', last ? ltr('Week ' + last) : 'أول أسبوع'],
          sub: behind > 1 ? ['الطلبة في ', ltr('Week ' + week), ` ومفيش دليل للأسابيع من ${last + 1} لـ ${week}.`] : ['الطلبة في ', ltr('Week ' + week), ' — ضيف دليل الأسبوع ده.'],
          short: nameNode(code), shortSub: ['الدليل واقف عند ', ltr('Week ' + last), pill ? ' · ' + pill : ''], pill,
          action: `أضف Week ${last + 1}`, href: courseHash(code, 'guides', 'new') });
      }
      for (const q of itemsOf('quizzes', code)) {
        const t = Date.parse(q.data.deadline || q.data.date || '');
        if (!t) continue;
        const days = Math.ceil((t - Date.now()) / 864e5);
        if (days >= 0 && days <= 7) {
          list.push({ kind: 'quiz', code, weight: 50 - days, icon: 'quiz', tone: 'info',
            title: [h('bdi', null, q.data.title), ' ', days === 0 ? 'النهارده' : days === 1 ? 'بكرة' : 'بعد ' + plural(days, 'يوم', 'يومين', 'أيام', 'يوم')],
            sub: 'راجع المكان والميعاد وشيتات المذاكرة قبل ما الطلبة يحتاجوها.',
            short: h('bdi', null, q.data.title), shortSub: [nameNode(code), ' · ', days === 0 ? 'النهارده' : days === 1 ? 'بكرة' : 'بعد ' + plural(days, 'يوم', 'يومين', 'أيام', 'يوم')], action: 'راجع', href: courseHash(code, 'quizzes', q.id) });
        }
      }
    }
    const noHall = upcomingFinals().filter((f) => canEditCourse(f.data.code) && !String(f.data.room || '').trim());
    if (noHall.length && Date.parse(noHall[0].data.start) - Date.now() < 30 * 864e5) {
      const only = noHall.length === 1 ? noHall[0].data.code : null;
      const title = only ? ['امتحان ', nameNode(only), ' من غير مكان']
        : [`${plural(noHall.length, 'امتحان واحد', 'امتحانين', 'امتحانات', 'امتحان')} من غير مكان`];
      list.push({ kind: 'finals', code: only, weight: 95, icon: 'pin', tone: 'warn', title,
        sub: 'الطلبة لسه مش شايفين مكان اللجنة. اكتبه أول ما ينزل.', short: title, shortSub: 'اكتب مكان اللجنة أول ما ينزل',
        action: 'اكتب المكان', href: '#/finals' });
    }
    if (S.pendingRequests) {
      list.push({ kind: 'members', code: null, weight: 90, icon: 'userplus', tone: 'info',
        title: S.pendingRequests === 1 ? 'طلب انضمام مستنيك' : `${S.pendingRequests} طلبات انضمام مستنياك`,
        sub: 'محدش منهم يقدر يعدّل غير لما توافق.', action: 'راجع', href: '#/members' });
    }
    return list.sort((a, b) => b.weight - a.weight);
  }

  function courseStats(code) {
    const linksItem = findItem('links', code);
    const cap = findItem('capsules', code);
    const linkCount = (linksItem ? ['sheets', 'videos', 'social'].reduce((n, k) => n + ((linksItem.data[k] || []).length), 0) : 0) +
      (cap ? (cap.data.links || []).length + (cap.data.playlists || []).length : 0);
    const all = S.items.filter((i) => i.course === code);
    const latest = all.reduce((m, i) => (!m || i.updatedAt > m.updatedAt ? i : m), null);
    const guides = itemsOf('guides', code);
    return {
      weeks: guides.length, lastWeek: guides.reduce((m, g) => Math.max(m, weekNum(g.data.week)), 0),
      quizzes: itemsOf('quizzes', code).length, assignments: itemsOf('assignments', code).length, links: linkCount, latest
    };
  }

  async function viewHome(main) {
    const list = todos();
    const week = academicWeek();
    const lateGuides = list.filter((t) => t.kind === 'guide');
    const missingWeeks = lateGuides.reduce((n, t) => n + (week - courseStats(t.code).lastWeek), 0);
    const recentBox = h('div', { class: 'feed' }, h('div', { class: 'feed-row' }, h('span', { class: 'spinner', style: { color: 'var(--ink-4)' } })));
    const editsToday = h('b', null, '–');

    const tone = { warn: ['var(--warn-bg)', 'var(--warn-ink)'], info: ['var(--tint)', 'var(--link)'] };
    main.append(
      topbar({ home: true, crumbs: [todayLine(), ' · ', ltr('Week ' + week)], right: siteLink() }),
      h('div', { class: 'content' },
        h('div', { class: 'page-head-row' },
          h('div', { class: 'page-head' },
            h('span', { class: 'eyebrow tiles-only' }, todayLine(), ' · ', ltr('Week ' + week)),
            h('h1', null, 'محتاج يتعمل'),
            h('p', null, list.length ? `${plural(list.length, 'حاجة واحدة', 'حاجتين', 'حاجات', 'حاجة')} في موادك ${list.length === 1 ? 'مستنياك' : 'مستنيينك'}. الأهم الأول.` : 'كله تمام في موادك. مفيش حاجة متأخرة.')),
          h('a', { class: 'm-avatar', href: '#/settings', 'aria-label': 'الإعدادات وحسابك' }, avatar(S.me.name))),
        shortcuts(),
        h('div', { class: 'tiles' },
          tile('دليل متأخر', lateGuides.length, '#FF9500', 'hourglass', lateGuides[0] ? lateGuides[0].href : '#/courses'),
          tile('طلبات انضمام', S.pendingRequests, '#007AFF', 'userplus', '#/members'),
          tile('أسابيع ناقصة', missingWeeks, '#FF3B30', 'cal', lateGuides[0] ? lateGuides[0].href : '#/courses'),
          h('a', { class: 'tile', href: '#/activity' }, h('span', { class: 'top' }, h('span', { class: 'circle', style: { background: '#34C759' } }, icon('edit')), editsToday), h('span', { class: 'l' }, 'تعديلات النهارده'))),
        h('section', { class: 'group', 'aria-labelledby': 'h-todo' },
          h('h2', { class: 'section sr-desktop', id: 'h-todo' }, h('span', { class: 'sr' }, 'المهام · '), 'الأهم الأول'),
          h('div', { class: 'list' }, list.length ? list.map((t) => h('a', { class: 'row', href: t.href },
            h('span', { class: 'ico', style: { background: tone[t.tone][0], color: tone[t.tone][1] } }, icon(t.icon)),
            h('span', { class: 'text' },
              h('span', { class: 't' }, h('span', { class: 'ellipsis d-only' }, t.title), h('span', { class: 'ellipsis p-only' }, t.short || t.title),
                t.pill ? h('span', { class: 'pill warn d-only' }, t.pill) : null),
              h('span', { class: 's d-only' }, t.sub), h('span', { class: 's p-only' }, t.shortSub || t.sub)),
            t.code ? codeChip(t.code) : null,
            h('span', { class: 'btn ' + (t === list[0] ? 'btn-primary' : 'btn-tinted') }, t.action),
            h('span', { class: 'chev-m', hidden: true }, icon('fwd', 'icon-sm'))))
          : h('div', { class: 'empty' }, h('span', { class: 'big' }, icon('check')), h('b', null, 'مفيش حاجة مستنياك'), h('span', null, 'كل الأدلة لحد Week ' + week + ' موجودة.')))),
        h('section', { class: 'group', 'aria-labelledby': 'h-courses' },
          h('h2', { class: 'section', id: 'h-courses' }, isAdmin() ? 'كل المواد' : 'موادك'),
          h('div', { class: 'cards' }, myCourses().map((code) => {
            const st = courseStats(code);
            const pct = Math.min(100, Math.round((st.lastWeek / Math.max(week, 1)) * 100));
            return h('a', { class: 'course-card', href: courseHash(code) },
              h('div', { class: 'head' }, swatch(code, 'lg'),
                h('div', { class: 'name' }, h('b', { class: 'ellipsis', dir: 'auto' }, fullCourseName(code)),
                  h('span', { dir: 'ltr', style: { textAlign: 'right' } }, code),
                  h('span', { class: 'm-progress', hidden: true, style: { alignItems: 'center', gap: '8px' } },
                    h('span', { class: 'progress', role: 'img', 'aria-label': `الدليل لحد Week ${st.lastWeek} من ${week}` }, h('i', { style: { width: pct + '%', background: COURSES[code].color } })),
                    h('span', { class: 'num', style: { fontSize: '12px', color: 'var(--ink-2)' } }, `${st.lastWeek}/${week}`))),
                icon('fwd', 'icon-sm')),
              h('div', { class: 'stats' },
                stat(st.weeks, 'أسابيع'), stat(st.quizzes, 'كويز وامتحان'), stat(st.assignments, 'أسايمنت'), stat(st.links, 'لينك')),
              h('span', { class: 'last' }, st.latest ? `آخر تعديل: ${itemLabel(st.latest.collection, st.latest)} · ${COLLECTIONS[st.latest.collection].label}${st.latest.updatedBy ? ' · ' + st.latest.updatedBy : ''}` : 'مفيش تعديلات لسه'));
          }))),
        h('section', { class: 'group', 'aria-labelledby': 'h-recent' },
          h('div', { class: 'section-head' }, h('h2', { class: 'section', id: 'h-recent' }, isAdmin() ? 'آخر التعديلات' : 'آخر التعديلات في موادك'), h('a', { href: '#/activity' }, 'السجل كامل')),
          recentBox)));

    try {
      const r = await api('GET', 'history?limit=40');
      const content = r.entries.filter((e) => e.collection !== 'members');
      const startToday = new Date().setHours(0, 0, 0, 0);
      editsToday.textContent = String(content.filter((e) => e.at >= startToday).length);
      recentBox.replaceChildren(...(content.length ? content.slice(0, 5).map((e) => h('div', { class: 'feed-row' },
        avatar(e.member_name, 'sm'),
        h('span', { class: 'what' }, h('b', null, e.member_name || 'حد'), ' ', describe(e)),
        h('time', { datetime: new Date(e.at).toISOString() }, when(e.at))))
        : [h('div', { class: 'feed-row' }, h('span', { class: 'what muted' }, 'مفيش تعديلات لسه.'))]));
    } catch (e) {
      recentBox.replaceChildren(h('div', { class: 'feed-row' }, h('span', { class: 'what muted' }, e.message)));
    }
  }
  function shortcuts() {
    const first = myCourses().find((c) => canEditCourse(c));
    const card = (href, label, sub, ic, color) => h('a', { class: 'shortcut', href }, h('span', { class: 'swatch md', style: { background: color } }, icon(ic)),
      h('span', { class: 'text' }, h('b', null, label), h('span', null, sub)));
    return h('section', { class: 'group', 'aria-label': 'اختصارات' }, h('div', { class: 'shortcuts' },
      card('#/schedule', 'غيّر ميعاد', 'محاضرة أو سكشن أو قاعة', 'cal', '#007AFF'),
      upcomingFinals().length ? card('#/finals', 'جدول الفاينال', 'المواعيد وأماكن اللجان', 'exam', '#FF3B30') : null,
      first ? card(courseHash(first, 'guides', 'new'), 'ضيف أسبوع', 'الدليل الأسبوعي لمادتك', 'book', '#34C759') : null,
      first ? card(courseHash(first, 'quizzes', 'new'), 'ضيف كويز', 'كويز أو امتحان بميعاده', 'quiz', '#FF9500') : null,
      isAdmin() ? card(courseHash(null, 'banners', 'new'), 'ضيف بنر', 'فوق في الصفحة الرئيسية', 'flag', '#FF2D55') : null));
  }
  function tile(label, n, color, ic, href) {
    return h('a', { class: 'tile', href }, h('span', { class: 'top' }, h('span', { class: 'circle', style: { background: color } }, icon(ic)), h('b', null, String(n))), h('span', { class: 'l' }, label));
  }
  function stat(v, k) { return h('div', { class: 'stat' }, h('b', null, String(v)), h('span', null, k)); }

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
    const title = e.collection === 'guides' ? (e.title || '').split(' · ')[0] : (e.title || e.item_id);
    return [verb, ' ', t(title), e.collection === 'guides' || e.collection === 'finals' ? '' : ' · ' + COLLECTIONS[e.collection].short, course ? [' في ', course] : ''];
  }

  // ------------------------------------------------------------------ courses list (phone tab, also works on desktop)

  function viewCourses(main) {
    const row = (code, readonly) => {
      const st = courseStats(code);
      return h('a', { class: 'row', href: '#/c/' + slugOf(code) }, swatch(code, 'md'),
        h('span', { class: 'text' }, h('span', { class: 't' }, h('span', { class: 'ellipsis', dir: 'auto' }, courseName(code)), h('bdi', { dir: 'ltr', class: 'muted', style: { fontSize: '12px', fontWeight: '500' } }, code)),
          h('span', { class: 's' }, readonly ? 'مشاهدة بس' : `${st.weeks} أسابيع · ${st.quizzes} كويز · ${st.links} لينك`)),
        readonly ? icon('eye', 'icon-sm') : null, h('span', { class: 'chev-m', hidden: true }, icon('fwd', 'icon-sm')));
    };
    const simple = (href, label, sub, ic, color, badge) => h('a', { class: 'row', href }, h('span', { class: 'swatch md', style: { background: color } }, icon(ic)),
      h('span', { class: 'text' }, h('span', { class: 't' }, label), sub ? h('span', { class: 's' }, sub) : null),
      badge ? h('span', { class: 'badge' }, String(badge)) : null, h('span', { class: 'chev-m', hidden: true }, icon('fwd', 'icon-sm')));
    const showMembers = isAdmin() || leadCourses().length || activeCourses().length;
    main.append(
      topbar({ home: true, crumbs: [h('b', null, 'المواد')], right: siteLink() }),
      h('div', { class: 'content' },
        h('div', { class: 'page-head' }, h('h1', null, 'المواد')),
        myCourses().length ? h('section', { class: 'group' }, h('h2', { class: 'section' }, isAdmin() ? 'كل المواد' : 'موادك'), h('div', { class: 'list' }, myCourses().map((c) => row(c)))) : null,
        otherCourses().length ? h('section', { class: 'group' }, h('h2', { class: 'section' }, 'مواد تانية · مشاهدة بس'), h('div', { class: 'list' }, otherCourses().map((c) => row(c, true)))) : null,
        isAdmin() || itemsOf('announcements').length ? h('section', { class: 'group' }, h('h2', { class: 'section' }, 'الموقع'),
          h('div', { class: 'list' }, (isAdmin() ? SITE_NAV : ['announcements']).map((c) => simple(courseHash(null, c), NAV_NAME[c], siteCount(c), NAV_ICON[c], SITE_COLORS[c])))) : null,
        h('section', { class: 'group' }, h('h2', { class: 'section' }, 'الفريق'),
          h('div', { class: 'list' },
            showMembers ? simple('#/members', 'الأعضاء', S.pendingRequests ? 'فيه طلبات مستنية' : null, 'people', '#5856D6', S.pendingRequests) : null,
            simple('#/settings', 'الإعدادات', 'الشكل والباسورد', 'gear', '#8E8E93')))));
  }
  const SITE_COLORS = { banners: '#34C759', announcements: '#FF2D55', settings: '#8E8E93', courses: '#5856D6', rooms: '#FF9500', buildings: '#007AFF' };
  function siteCount(c) {
    if (c === 'settings') return 'بداية الترم ودرايف الترم';
    if (c === 'courses') return `${itemsOf(c).length} مواد`;
    const n = itemsOf(c).length;
    return `${n} ${COLLECTIONS[c].one}`;
  }


  // ------------------------------------------------------------------ items column (like Mail / Notes)

  function itemSub(coll, it) {
    const d = it.data || {};
    const day = (x) => { const t = Date.parse(x || ''); return t ? new Date(t).toLocaleString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }) : ''; };
    switch (coll) {
      case 'guides': return d.lectures || '';
      case 'quizzes': return d.dateDisplay || day(d.deadline || d.date || d.start) || d.type || '';
      case 'assignments': return d.deadline ? 'آخر ميعاد ' + day(d.deadline) : d.type || '';
      case 'theexams': return d.deadline ? 'آخر ميعاد ' + day(d.deadline) : '';
      case 'dynslots': return `${slotRange(d.start, d.span)}${d.room ? ' · قاعة ' + d.room : ''}`;
      case 'dynroadmap': return [d.date, d.title].filter(Boolean).join(' · ');
      case 'matroadmap': return [d.date, d.lecture].filter(Boolean).join(' · ');
      case 'cad': return d.title || '';
      case 'questions': return d.question || '';
      case 'banners': return d.hidden ? 'مخفي' : d.end && Date.parse(d.end) < Date.now() ? 'خلص ميعاده' : d.text || 'ظاهر';
      case 'announcements': return [d.date, d.tag].filter(Boolean).join(' · ');
      case 'courses': return d.instructor || '';
      case 'studyguides': return [d.slides && d.slides.url ? 'سلايدات' : '', d.sheet && d.sheet.url ? d.sheet.name || 'شيت' : '', (d.playlists || []).length ? (d.playlists || []).length + ' بلاي ليست' : ''].filter(Boolean).join(' · ') || 'لسه فاضي';
      case 'rooms': return [d.floor, d.name].filter(Boolean).join(' · ');
      case 'buildings': return d.url ? 'لينك الخريطة موجود' : 'مفيش لينك';
      default: return '';
    }
  }

  function listPane(coll, code, list, draft, editable) {
    const rows = [];
    const groupOf = coll === 'questions' ? (it) => 'Chapter ' + it.data.chapter : coll === 'rooms' ? (it) => 'مبنى ' + (it.data.bldg || '?') : null;
    let lastGroup = null;
    for (const it of list) {
      if (groupOf) {
        const g = groupOf(it);
        if (g !== lastGroup) { rows.push(h('div', { class: 'lp-group' }, g)); lastGroup = g; }
      }
      const dd = S.drafts.get(draftKey(coll, it.id));
      const on = draft && !draft.isNew && draft.id === it.id && !(isPhone() && !S.route.id);
      const sub = itemSub(coll, it);
      rows.push(h('a', { class: 'lp-row' + (dd && dd.dirty ? ' dirty' : ''), href: courseHash(code, coll, it.id), 'aria-current': on ? 'page' : null,
        'data-q': (itemLabel(coll, it) + ' ' + sub).toLowerCase() },
        h('span', { class: 't' }, h('span', { class: 'dot', title: 'فيه تغييرات مانشرتهاش' }), h('span', { class: 'ellipsis', dir: 'auto' }, itemLabel(coll, it))),
        sub ? h('span', { class: 's ellipsis', dir: 'auto' }, sub) : null,
        h('span', { class: 'chev-m', hidden: true }, icon('fwd', 'icon-sm'))));
    }
    if (draft && draft.isNew) rows.unshift(h('a', { class: 'lp-row', href: courseHash(code, coll, 'new'), 'aria-current': 'page' }, h('span', { class: 't' }, COLLECTIONS[coll].one + ' جديد'), h('span', { class: 's' }, 'لسه ماتنشرش')));
    const box = h('div', { class: 'lp-list', role: 'list' }, rows.length ? rows : h('p', { class: 'lp-empty' }, `مفيش ${NAV_NAME[coll] || COLLECTIONS[coll].label} لسه.`));
    const none = h('p', { class: 'lp-empty', hidden: true }, 'مفيش نتايج.');
    const search = list.length > 10 ? h('input', { type: 'search', class: 'lp-search', placeholder: 'دوّر…', 'aria-label': 'دوّر في ' + (NAV_NAME[coll] || ''), dir: 'auto',
      value: S.listQuery && S.listQuery.coll === coll ? S.listQuery.q : '',
      onInput: (e) => { S.listQuery = { coll, q: e.target.value }; filter(e.target.value); } }) : null;
    function filter(q) {
      const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      box.querySelectorAll('.lp-row').forEach((r) => { const ok = words.every((w) => (r.dataset.q || '').includes(w)); r.hidden = !ok; if (ok) shown++; });
      box.querySelectorAll('.lp-group').forEach((g) => { let n = g.nextElementSibling, any = false; while (n && !n.classList.contains('lp-group')) { if (!n.hidden) any = true; n = n.nextElementSibling; } g.hidden = !any; });
      none.hidden = shown > 0 || !words.length;
    }
    if (search && search.value) requestAnimationFrame(() => filter(search.value));
    requestAnimationFrame(() => { const cur = box.querySelector('[aria-current="page"]'); if (cur && !isPhone()) cur.scrollIntoView({ block: 'nearest' }); });
    return h('section', { class: 'list-pane', 'aria-label': NAV_NAME[coll] || COLLECTIONS[coll].label },
      h('div', { class: 'lp-head' },
        h('div', { class: 'lp-title' }, h('h1', null, NAV_NAME[coll] || COLLECTIONS[coll].label), h('span', { class: 'lp-count' }, String(list.length))),
        code ? h('span', { class: 'lp-course' }, swatch(code), h('bdi', null, courseName(code))) : null,
        SECTION_NOTES[coll] ? h('p', { class: 'lp-note' }, SECTION_NOTES[coll]) : null,
        code && !editable ? h('span', { class: 'readonly-note' }, icon('eye', 'icon-sm'), 'مشاهدة بس — إنت مش في تيم المادة دي') : null,
        editable ? h('a', { class: 'btn btn-tinted lp-new', href: courseHash(code, coll, 'new') }, icon('plus', 'icon-sm'), coll === 'guides' ? 'أسبوع جديد' : COLLECTIONS[coll].one + ' جديد') : null,
        search),
      box, none);
  }

  // ------------------------------------------------------------------ course index (phone)

  function viewCourseIndex(main, route) {
    const code = route.code;
    const ro = !canEditCourse(code);
    main.append(topbar({ backHref: '#/courses', crumbs: [h('b', null, courseName(code))] }),
      h('div', { class: 'content' },
        h('div', { class: 'page-head' }, h('span', { class: 'eyebrow', dir: 'ltr', style: { textAlign: 'right' } }, code), h('h1', { dir: 'auto' }, fullCourseName(code)),
          ro ? h('p', null, 'مشاهدة بس — إنت مش في تيم المادة دي') : null),
        h('section', { class: 'group' }, h('div', { class: 'list' },
          courseNav(code).map((c) => h('a', { class: 'row', href: courseHash(code, c) },
            h('span', { class: 'swatch md', style: { background: COURSES[code].color } }, icon(NAV_ICON[c])),
            h('span', { class: 'text' }, h('span', { class: 't' }, NAV_NAME[c]), COLLECTIONS[c].single ? null : h('span', { class: 's' }, `${itemsOf(c, code).length} ${COLLECTIONS[c].one}`)),
            h('span', { class: 'chev-m', hidden: true }, icon('fwd', 'icon-sm')))),
          h('a', { class: 'row', href: '#/schedule/' + slugOf(code) },
            h('span', { class: 'swatch md', style: { background: '#8E8E93' } }, icon('cal')),
            h('span', { class: 'text' }, h('span', { class: 't' }, 'مواعيدها في الجدول'), h('span', { class: 's' }, `${itemsOf('sessions', code).length} ميعاد`)),
            h('span', { class: 'chev-m', hidden: true }, icon('fwd', 'icon-sm')))))));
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
    const groupSel = h('select', { 'aria-label': 'اعرض جدول', onChange: (e) => { S.schedGroup = e.target.value; render(); } },
      h('option', { value: 'all', selected: group === 'all' }, 'كل المجموعات'),
      GROUP_LIST.filter((g) => g[0] !== 'ALL' && g[0] !== 'SEC').map(([v]) => h('option', { value: v, selected: group === v }, 'جدول ' + v)));
    const addBtn = canAdd ? h('button', { type: 'button', class: 'btn btn-primary', onClick: () => sessionSheet(null, { day: 'Sunday', start: 0, code: focus }) }, icon('plus', 'icon-sm'), 'ميعاد جديد') : null;
    main.append(topbar({ backHref: '#/', crumbs: [h('b', null, 'الجدول الأسبوعي')], right: [h('span', { class: 'field sched-filter' }, groupSel, h('span', { class: 'chev' }, icon('down', 'icon-sm'))), addBtn] }));
    const items = schedItems().filter((it) => schedVisible(it, group));
    const content = h('div', { class: 'content sched' },
      h('div', { class: 'page-head' }, h('h1', null, 'الجدول الأسبوعي'),
        h('p', null, focus ? ['مواعيد ', nameNode(focus), ' ظاهرة بلونها والباقي باهت. دوس على أي محاضرة عشان تغيّر ميعادها أو قاعتها.'] : 'دوس على أي محاضرة عشان تغيّر ميعادها أو قاعتها، أو على خانة فاضية عشان تضيف ميعاد.'),
        focus ? h('a', { href: '#/schedule', class: 'clear-focus' }, 'اعرض كل المواد') : null),
      schedSwitch('classes'),
      isPhone() ? schedList(items, focus) : schedGrid(items, focus),
      h('div', { class: 'legend' }, COURSE_LIST.map((c) => h('a', { href: focus === c.code ? '#/schedule' : '#/schedule/' + slugOf(c.code), class: focus && focus !== c.code ? 'off' : '' },
        h('i', { style: { background: c.color } }), h('bdi', null, c.name)))));
    main.append(content);
  }

  function schedBlock(it, focus, style) {
    const d = it.data, c = COURSES[d.code] || { color: '#8E8E93', name: d.code };
    const dim = focus && focus !== d.code;
    const lock = !canEditCourse(d.code);
    return h('button', { type: 'button', class: 'tt-block' + (dim ? ' dim' : '') + (lock ? ' locked' : ''), style: Object.assign({ '--c': c.color }, style || {}),
      'aria-label': `${c.name} ${d.type || ''} ${DAY_AR[d.day]} ${slotRange(d.start, d.span)}${lock ? ' — مشاهدة بس' : ''}`, onClick: () => sessionSheet(it) },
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
      return h('section', { class: 'group' }, h('h2', { class: 'section' }, DAY_AR[day]),
        h('div', { class: 'list' }, its.length ? its.map((it) => {
          const d = it.data, c = COURSES[d.code] || { color: '#8E8E93', name: d.code };
          return h('button', { type: 'button', class: 'row tt-li' + (focus && focus !== d.code ? ' dim' : ''), onClick: () => sessionSheet(it) },
            h('span', { class: 'tt-when', dir: 'ltr' }, slotRange(d.start, d.span)),
            h('span', { class: 'bar', style: { background: c.color } }),
            h('span', { class: 'text' }, h('span', { class: 't' }, h('bdi', null, c.name)), h('span', { class: 's' }, [d.type, d.room, d.group && d.group !== 'ALL' ? d.group : ''].filter(Boolean).join(' · '))),
            canEditCourse(d.code) ? icon('fwd', 'icon-sm') : icon('eye', 'icon-sm'));
        }) : h('div', { class: 'row' }, h('span', { class: 's muted' }, 'مفيش محاضرات'))));
    }));
  }

  // The lecture-time sheet: the one place a team changes a day, hour or room.
  function sessionSheet(it, preset) {
    const coll = it ? it.collection : 'sessions';
    const editableCodes = myCourses().filter((c) => canEditCourse(c));
    const orig = it ? it.data : null;
    const d = it ? clone(it.data) : { day: preset.day, start: preset.start, span: 2, group: 'ALL', code: preset.code && canEditCourse(preset.code) ? preset.code : editableCodes[0], type: 'Lecture', room: '' };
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
      const saveBtn = h('button', { type: 'submit', class: 'btn btn-primary', disabled: !editable }, it ? 'حفظ ونشر' : 'أضف الميعاد');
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
          else S.items.push({ collection: coll, id, course: d.code, position: 1e6, data: d, updatedAt: r.updatedAt || Date.now(), updatedBy: S.me.name, canEdit: true });
          close(true); render();
          toast(r.unchanged ? 'مفيش تغيير' : 'اتنشر ✓ الجدول اتغيّر عند الطلبة');
        } catch (ex) {
          busyButton(saveBtn, false, it ? 'حفظ ونشر' : 'أضف الميعاد');
          if (ex.code === 'conflict') { showError(err, 'حد تاني عدّل الميعاد ده دلوقتي. اقفل وافتح تاني عشان تشوف آخر نسخة.'); try { await loadContent(); } catch (e2) { /* ignore */ } return; }
          showError(err, ex.message);
        }
      } },
        h('div', { class: 'ss-head' },
          h('span', { class: 'swatch md', style: { background: (COURSES[d.code] || {}).color || '#8E8E93' } }, icon((COURSES[d.code] || {}).icon || 'cal')),
          h('div', null, h('h2', { id: 'ss-t' }, it ? h('bdi', null, `${courseName(d.code)} · ${d.type || ''}`) : 'ميعاد جديد'), timeLine),
          h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'اقفل', onClick: () => close(null) }, icon('x'))),
        !editable ? h('p', { class: 'readonly-note' }, icon('eye', 'icon-sm'), 'مشاهدة بس — المادة دي مش بتاعة تيمك') : null,
        h('div', { class: 'group-box' },
          !it ? field('المادة', h('select', { id: 'ss-code', onChange: (e) => { d.code = e.target.value; } }, editableCodes.map((c) => h('option', { value: c, selected: d.code === c }, courseName(c)))), 'ss-code') : null,
          field('اليوم', sel('day', DAY_LIST), 'ss-day'),
          field('الساعة', sel('start', CHOICES.start, true), 'ss-start'),
          field('المدة', sel('span', CHOICES.span, true), 'ss-span'),
          coll === 'sessions' ? field('لمين', sel('group', GROUP_LIST.filter((g) => g[0] !== 'SEC')), 'ss-group') : null),
        h('div', { class: 'group-box' },
          field('النوع', h('input', { id: 'ss-type', value: d.type || '', disabled: !editable, dir: 'auto', list: 'ss-types', onInput: (e) => { d.type = e.target.value; } }), 'ss-type'),
          field('القاعة', h('input', { id: 'ss-room', value: d.room || '', disabled: !editable, dir: 'auto', list: 'ss-rooms', autocomplete: 'off', onInput: (e) => { d.room = e.target.value; } }), 'ss-room')),
        h('datalist', { id: 'ss-types' }, ['Lecture', 'Tutorial', 'Lab', 'Tutorial / Lab'].map((t) => h('option', { value: t }))), roomList,
        err,
        editable ? h('div', { class: 'ss-actions' },
          it ? h('button', { type: 'button', class: 'btn btn-danger', onClick: async () => {
            if (!(await confirmDialog({ title: 'تمسح الميعاد ده؟', text: 'هيختفي من جدول الطلبة فوراً. تقدر ترجّعه من السجل.', confirm: 'امسح', danger: true }))) return;
            try {
              await api('DELETE', `items/${coll}/${encodeURIComponent(it.id)}`);
              S.items = S.items.filter((x) => x !== it); close(true); render(); toast('اتمسح الميعاد');
            } catch (ex) { showError(err, ex.message); }
          } }, icon('trash', 'icon-sm'), 'امسح') : h('span'),
          h('span', { style: { flex: '1' } }),
          h('button', { type: 'button', class: 'btn btn-plain', onClick: () => close(null) }, 'إلغاء'), saveBtn) : null);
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
  const schedSwitch = (on) => h('nav', { class: 'segmented sched-switch', 'aria-label': 'اختار الجدول' },
    h('a', { href: '#/schedule', 'aria-current': on === 'classes' ? 'page' : null }, 'المحاضرات'),
    h('a', { href: '#/finals', 'aria-current': on === 'finals' ? 'page' : null }, 'الفاينال'));

  function viewFinals(main) {
    const items = finalsByDate();
    const canAdd = isAdmin() || activeCourses().length > 0;
    const addBtn = canAdd ? h('button', { type: 'button', class: 'btn btn-primary round', 'aria-label': 'أضف امتحان', onClick: () => finalSheet(null) },
      icon('plus', 'icon-sm'), h('span', { class: 'label' }, 'أضف امتحان')) : null;
    main.append(topbar({ backHref: '#/', crumbs: [h('b', null, 'جدول الفاينال')], right: addBtn }));

    const row = (it) => {
      const d = it.data, c = COURSES[d.code] || { color: '#8E8E93', name: d.code };
      const day = new Date(String(d.start).slice(0, 10) + 'T00:00');
      const done = Date.parse(d.end) <= Date.now();
      return h('button', { type: 'button', class: 'row fin-row' + (done ? ' done' : ''), onClick: () => finalSheet(it) },
        h('span', { class: 'fin-date', style: { '--c': c.color } },
          h('i', null, AR_DAYS[day.getDay()]), h('b', null, String(day.getDate())), h('i', null, AR_MONTHS[day.getMonth()])),
        h('span', { class: 'text' },
          h('span', { class: 't' }, h('bdi', null, c.name), done ? h('span', { class: 'pill fin-done' }, 'خلص') : null),
          h('span', { class: 's' }, ltr(examTimes(d)), ' · ', ltr(d.code), d.marks ? ` · ${d.marks} درجة` : ''),
          h('span', { class: 's' }, d.room ? ['المكان: ', h('bdi', null, d.room)] : h('span', { class: 'pill warn' }, 'من غير مكان'))),
        icon(canEditCourse(d.code) ? 'fwd' : 'eye', 'icon-sm'));
    };

    main.append(h('div', { class: 'content finals' },
      h('div', { class: 'page-head' }, h('h1', null, 'جدول الفاينال'),
        h('p', null, 'المواعيد والأماكن اللي الطلبة شايفينها. دوس على أي امتحان عشان تعدّله.')),
      schedSwitch('finals'),
      h('div', { class: 'list' }, items.length ? items.map(row)
        : h('div', { class: 'empty' }, h('span', { class: 'big' }, icon('exam')), h('b', null, 'لسه مفيش امتحانات'),
          h('span', null, canAdd ? 'دوس «أضف امتحان» وحط الميعاد.' : 'هتظهر هنا أول ما التيمات تضيفها.')))));
  }

  // One exam: day, from, to, hall. Each course team edits its own.
  function finalSheet(it) {
    const editableCodes = myCourses().filter((c) => canEditCourse(c));
    const taken = new Set(itemsOf('finals').map((x) => x.data.code));
    const d = clone(it ? it.data : BLANK_ITEMS.finals);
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
      const saveLabel = it ? 'حفظ ونشر' : 'أضف الامتحان';
      const saveBtn = h('button', { type: 'submit', class: 'btn btn-primary' }, saveLabel);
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
          else S.items.push({ collection: 'finals', id, course: d.code, position: 1e6, data, updatedAt: r.updatedAt || Date.now(), updatedBy: S.me.name, canEdit: true });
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
        !editable ? h('p', { class: 'readonly-note' }, icon('eye', 'icon-sm'), 'مشاهدة بس — المادة دي مش بتاعة تيمك') : null,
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
          it ? h('button', { type: 'button', class: 'btn btn-danger', onClick: remove }, icon('trash', 'icon-sm'), 'امسح') : h('span'),
          h('span', { style: { flex: '1' } }),
          h('button', { type: 'button', class: 'btn btn-plain', onClick: () => close(null) }, 'إلغاء'), saveBtn) : null);
      return form;
    });
  }

  // ------------------------------------------------------------------ course & editor

  function getDraft(coll, item) {
    const key = draftKey(coll, item.id);
    let d = S.drafts.get(key);
    if (!d) {
      d = { collection: coll, id: item.id, course: item.course, data: clone(item.data), original: clone(item.data), baseUpdatedAt: item.updatedAt, isNew: false, dirty: false };
      S.drafts.set(key, d);
    }
    return d;
  }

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
      const last = existing[existing.length - 1];
      if (last) data = blankLike(last.data);
      data.type = data.type || (coll === 'quizzes' ? 'Quiz' : 'Assignment');
    }
    if ('code' in data || coll === 'guides' || coll === 'quizzes' || coll === 'assignments' || coll === 'capsules') data.code = code;
    if (coll === 'quizzes' && COURSES[code]) data.accent = COURSES[code].color;
    if (coll === 'announcements') {
      const d = new Date();
      data.date = `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })} ${d.getFullYear()}`;
    }
    const id = COLLECTIONS[coll].single ? SINGLE_ID(coll, code) : 'new';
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

  function viewCourse(main, route) {
    const { code, coll } = route;
    const editable = code === null ? isAdmin() : canEditCourse(code);
    const list = sortItems(coll, code === null ? itemsOf(coll) : itemsOf(coll, code));
    const single = COLLECTIONS[coll].single;
    const keyed = COLLECTIONS[coll].keyed;

    // which item is open
    let draft = null;
    if (route.id === 'new') {
      if (!editable) return go(courseHash(code, coll));
      draft = S.drafts.get(draftKey(coll, 'new')) || newDraft(coll, code);
    } else {
      const id = single ? SINGLE_ID(coll, code) : route.id || (coll === 'guides' ? (list[list.length - 1] || {}).id : (list[0] || {}).id);
      const item = id && findItem(coll, id);
      if (item) draft = getDraft(coll, item);
      else if (single && S.drafts.get(draftKey(coll, SINGLE_ID(coll, code)))) draft = S.drafts.get(draftKey(coll, SINGLE_ID(coll, code)));
    }

    const status = h('span', { class: 'status', role: 'status', 'aria-live': 'polite' });
    const discardBtn = h('button', { type: 'button', class: 'btn btn-outline hide-phone', onClick: () => discard() }, 'إلغاء التغييرات');
    const saveBtn = h('button', { type: 'button', id: 'save-btn', class: 'btn btn-primary round', onClick: () => save() },
      icon('check', 'only-phone'), h('span', { class: 'label' }, 'حفظ ونشر'));
    const previewBtn = h('button', { type: 'button', class: 'btn btn-outline show-preview', 'aria-expanded': 'false', onClick: () => togglePreview() }, icon('eye', 'icon-sm'), 'معاينة');
    const crumbTitle = draft ? (draft.isNew ? (coll === 'guides' ? draft.data.week || 'أسبوع جديد' : COLLECTIONS[coll].one + ' جديد') : itemLabel(coll, findItem(coll, draft.id) || draft)) : COLLECTIONS[coll].label;

    const phoneList = !single && isPhone() && !route.id;
    main.append(topbar({
      backHref: !single && route.id ? courseHash(code, coll) : code ? '#/c/' + slugOf(code) : '#/courses',
      crumbs: phoneList ? [h('b', null, NAV_NAME[coll] || COLLECTIONS[coll].label)] : [
        h('span', { class: 'trail' }, code ? h('a', { href: courseHash(code, 'guides') }, courseName(code)) : 'الموقع'), h('span', { class: 'trail', 'aria-hidden': 'true' }, '‹'),
        h('span', { class: 'trail' }, NAV_NAME[coll] || COLLECTIONS[coll].label), h('span', { class: 'trail', 'aria-hidden': 'true' }, '‹'),
        h('b', { class: 'ellipsis', dir: coll === 'guides' ? 'ltr' : null }, crumbTitle)],
      right: phoneList ? (editable ? h('a', { class: 'icon-btn', href: courseHash(code, coll, 'new'), 'aria-label': COLLECTIONS[coll].one + ' جديد' }, icon('plus')) : null)
        : editable && draft ? [h('span', { class: 'hide-phone' }, status), coll === 'studyguides' ? copyGuideBtn(() => draft.data) : null, previewBtn, discardBtn, saveBtn]
        : draft ? [coll === 'studyguides' ? copyGuideBtn(() => draft.data) : null, previewBtn] : null
    }));
    main.append(h('h1', { class: 'sr' }, `${COLLECTIONS[coll].label}${code ? ' — ' + courseName(code) : ''}`));

    const workspace = h('div', { class: 'workspace' + (single ? ' single' : '') });
    const editor = h('div', { class: 'editor' });
    main.append(workspace);
    const listOnly = !single && isPhone() && !route.id;
    if (!single) workspace.append(listPane(coll, code, list, draft, editable));
    if (listOnly) { workspace.classList.add('list-only'); return; }
    workspace.append(editor);
    if (single) {
      editor.append(h('div', { class: 'single-head' }, h('h1', null, NAV_NAME[coll] || COLLECTIONS[coll].label),
        SECTION_NOTES[coll] ? h('p', null, SECTION_NOTES[coll]) : null,
        code && !editable ? h('span', { class: 'readonly-note' }, icon('eye', 'icon-sm'), 'مشاهدة بس — إنت مش في تيم المادة دي') : null));
    }

    if (!draft) {
      editor.append(h('div', { class: 'list', style: { marginTop: '24px' } }, h('div', { class: 'empty' },
        h('span', { class: 'big', style: { background: 'var(--sunken)', color: 'var(--ink-2)' } }, icon(COLLECTIONS[coll].icon)),
        h('b', null, single ? `مفيش ${COLLECTIONS[coll].label} للمادة دي لسه` : `مفيش ${COLLECTIONS[coll].label} لسه`),
        editable ? h('button', { type: 'button', class: 'btn btn-primary', style: { marginTop: '8px' }, onClick: () => {
          if (single) { newDraft(coll, code); render(); } else go(courseHash(code, coll, 'new'));
        } }, single ? 'ابدأ' : '+ ' + COLLECTIONS[coll].one + ' جديد') : h('span', null, 'لما تيم المادة يضيف حاجة هتظهر هنا.'))));
      return;
    }

    // phone-only status line under the title
    const mStatus = h('span', { class: 'status' });
    const item = findItem(coll, draft.id);
    editor.append(h('div', { class: 'meta-line' },
      editable ? h('span', { class: 'only-phone-inline' }, mStatus, ' · ') : null,
      draft.isNew ? 'جديد — لسه ماتنشرش' : item && item.updatedBy ? `آخر تعديل ${when(item.updatedAt)} · ${item.updatedBy}` : item ? `آخر تعديل ${when(item.updatedAt)}` : ''));

    if (keyed && draft.isNew) {
      const k = keyed;
      editor.append(h('section', { class: 'group' }, h('h2', { class: 'group-title' }, k.label),
        h('div', { class: 'group-box' }, h('div', { class: 'field' }, h('label', { for: 'f-newkey' }, k.label, h('span', { class: 'req', 'aria-hidden': 'true' }, ' *')),
          h('input', { id: 'f-newkey', 'data-path': '__key', dir: k.dir, value: draft.newKey || '', autocomplete: 'off', onInput: (e) => { draft.newKey = e.target.value; e.target.closest('.field').classList.remove('invalid'); } }))),
        h('p', { class: 'group-note' }, k.hint)));
    }
    const formHost = h('fieldset', { class: 'form-host', disabled: !editable, style: { border: '0', margin: '0', padding: '0', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '22px' } });
    editor.append(formHost);

    const pvBody = h('div');
    const preview = h('aside', { class: 'preview-pane' + (S.previewOpen ? ' open' : ''), 'aria-label': 'المعاينة' },
      h('div', { class: 'ph' }, h('b', null, coll === 'studyguides' ? 'معاينة · كده هيظهر في الواتساب' : 'معاينة · كده هيظهر للطلبة'),
        h('span', { class: 'pv-live' }, 'بيتحدث وإنت بتكتب'),
        h('button', { type: 'button', class: 'icon-btn pv-close', 'aria-label': 'اقفل المعاينة', onClick: () => togglePreview() }, icon('x'))),
      pvBody,
      h('p', { class: 'pnote' }, coll === 'studyguides' ? 'ده بالظبط اللي هيتنسخ وتبعته على الواتساب. *النجوم* بتبقى خط عريض هناك.' : editable ? 'التعديل هيظهر للطلبة أول ما تدوس "حفظ ونشر"، وهيتسجل في السجل باسمك.' : 'ده المحتوى اللي الطلبة شايفينه دلوقتي.'));
    workspace.append(preview);
    const inlinePv = h('section', { class: 'inline-preview', 'aria-label': 'المعاينة' }, h('h2', { class: 'group-title' }, 'معاينة · كده هيظهر للطلبة'), h('div'));
    editor.append(inlinePv);

    if (editable) {
      const actions = h('div', { class: 'danger-zone' });
      if (!draft.isNew && !single) {
        actions.append(h('button', { type: 'button', class: 'btn btn-danger', onClick: () => removeItem() }, icon('trash', 'icon-sm'), 'امسح ' + (coll === 'guides' ? draft.data.week : 'ده')));
        if (coll === 'sessions' || coll === 'banners' || coll === 'questions' || coll === 'rooms') {
          actions.prepend(h('button', { type: 'button', class: 'btn btn-tinted', onClick: () => {
            const copy = newDraft(coll, code);
            copy.data = clone(draft.data);
            if (coll === 'banners') copy.data.title = (copy.data.title || '') + ' (نسخة)';
            go(courseHash(code, coll, 'new'));
          } }, icon('copy', 'icon-sm'), 'اعمل نسخة'));
        }
      }
      editor.append(advancedJson(), actions);
    }

    let pvTimer = 0;
    function refreshPreview() {
      clearTimeout(pvTimer);
      pvTimer = setTimeout(() => {
        pvBody.replaceChildren(renderPreview(coll, code, draft.data));
        inlinePv.lastChild.replaceChildren(renderPreview(coll, code, draft.data));
      }, 80);
    }
    function refreshStatus(state, text) {
      const row = workspace.querySelector('.lp-row[aria-current="page"]');
      if (row && !draft.isNew) row.classList.toggle('dirty', !!draft.dirty);
      const st = state || (draft.dirty ? 'dirty' : draft.isNew ? 'dirty' : 'saved');
      const txt = text || (st === 'dirty' ? (draft.isNew ? 'لسه ماتنشرش' : 'فيه تغييرات مانشرتهاش') : 'منشور');
      for (const el of [status, mStatus]) { el.className = 'status ' + st; el.replaceChildren(h('i'), txt); }
      saveBtn.disabled = st === 'busy' || (!draft.dirty && !draft.isNew);
      discardBtn.disabled = !draft.dirty;
      const chip = null;
      if (chip && !draft.isNew) {
        const dot = chip.querySelector('.dirty-dot');
        if (draft.dirty && !dot) chip.prepend(h('span', { class: 'dirty-dot', title: 'فيه تغييرات مانشرتهاش' }));
        if (!draft.dirty && dot) dot.remove();
      }
    }
    function changed() {
      draft.dirty = !same(draft.data, draft.original);
      refreshStatus();
      refreshPreview();
    }
    function rebuild() {
      const y = window.scrollY;
      formHost.replaceChildren(...buildForm(coll, draft, { changed, rebuild, editable }));
      changed();
      window.scrollTo(0, y);
    }
    function togglePreview() {
      S.previewOpen = !S.previewOpen;
      preview.classList.toggle('open', S.previewOpen);
      previewBtn.setAttribute('aria-expanded', String(S.previewOpen));
      if (S.previewOpen) preview.querySelector('.pv-close').focus(); else previewBtn.focus();
    }

    function advancedJson() {
      const ta = h('textarea', { spellcheck: 'false', 'aria-label': 'البيانات كـ JSON' });
      const err = errorNote('json-err');
      const det = h('details', { class: 'advanced', onToggle: () => { if (det.open) { ta.value = JSON.stringify(draft.data, null, 2); err.hidden = true; } } },
        h('summary', null, icon('edit', 'icon-sm'), 'متقدم · عدّل البيانات كـ JSON'),
        ta, err,
        h('div', { class: 'bar' }, h('button', { type: 'button', class: 'btn btn-tinted', onClick: () => {
          let v;
          try { v = JSON.parse(ta.value); } catch (e) { return showError(err, 'الـ JSON فيه غلطة: ' + e.message); }
          if (!v || typeof v !== 'object' || Array.isArray(v)) return showError(err, 'لازم يبقى object.');
          if (coll !== 'announcements' && 'code' in draft.data && v.code !== draft.data.code) return showError(err, 'مينفعش تغيّر المادة من هنا.');
          draft.data = v;
          err.hidden = true;
          det.open = false;
          rebuild();
          toast('اتطبّق على الفورم — دوس حفظ ونشر لما تخلص');
        } }, 'طبّق على الفورم')));
      return det;
    }

    function discard() {
      confirmDialog({ title: 'تلغي كل التغييرات؟', text: `هترجع ${draft.isNew ? 'فاضية' : 'زي ما كانت آخر مرة اتنشرت'}. التغييرات اللي مانشرتهاش هتضيع.`, confirm: 'إلغاء التغييرات', danger: true, cancel: 'كمّل تعديل' })
        .then((ok) => { if (!ok) return; draft.data = clone(draft.original); rebuild(); });
    }

    async function save(force) {
      const problem = validateDraft(coll, draft, list);
      if (problem) {
        toast(problem.msg, { error: true });
        const el = problem.field && editor.querySelector(`[data-path="${CSS.escape(problem.field)}"]`);
        if (el) { el.focus(); el.closest('.field') && el.closest('.field').classList.add('invalid'); }
        return;
      }
      const wasNew = draft.isNew;
      if (wasNew && coll === 'questions') draft.data.id = itemsOf('questions').filter((q) => q.data.chapter === draft.data.chapter).reduce((m, q) => Math.max(m, Number(q.data.id) || 0), 0) + 1;
      if (wasNew && coll === 'cad') draft.data.id = 'sheet-' + (slugify(draft.data.sheetNum || '') || Date.now().toString(36)).replace(/^sheet-/, '');
      if (wasNew && coll === 'cad' && findItem('cad', draft.data.id)) draft.data.id += '-' + Date.now().toString(36);
      const id = wasNew ? newIdFor(coll, draft) : draft.id;
      refreshStatus('busy', 'بينشر…');
      saveBtn.replaceChildren(h('span', { class: 'spinner', 'aria-hidden': 'true' }), h('span', { class: 'label' }, 'بينشر…'));
      try {
        const data = pruneNew(draft);
        const r = await api('PUT', `items/${coll}/${encodeURIComponent(id)}`, { data, baseUpdatedAt: force ? force : wasNew ? null : draft.baseUpdatedAt, create: wasNew });
        const now = r.updatedAt || Date.now();
        let it = findItem(coll, id);
        if (!it) {
          const pos = S.items.filter((x) => x.collection === coll).map((x) => x.position);
          const position = coll === 'announcements' ? Math.min(0, ...pos) - 1 : Math.max(0, ...pos) + 1;
          it = { collection: coll, id, course: code === null ? null : FIXED_COURSE[coll] || code, position, canEdit: true };
          S.items.push(it);
        }
        Object.assign(it, { data: clone(data), updatedAt: now, updatedBy: r.unchanged ? it.updatedBy : S.me.name });
        S.drafts.delete(draftKey(coll, draft.id));
        S.loadedAt = Date.now();
        toast(r.unchanged ? 'مفيش تغيير يتنشر' : coll === 'studyguides' ? 'اتحفظ ✓ دوس "انسخ للواتساب" وابعته' : 'اتنشر ✓ الطلبة هيشوفوه دلوقتي');
        if (wasNew && !single) go(courseHash(code, coll, id)); else render();
      } catch (e) {
        saveBtn.replaceChildren(icon('check', 'only-phone'), h('span', { class: 'label' }, 'حفظ ونشر'));
        refreshStatus('err', 'ماتنشرش');
        if (e.code === 'conflict' && e.data && e.data.item) return conflict(e.data.item);
        toast(e.message, { error: true });
        if (e.message && /الخانة|اللينك|الأكشن/.test(e.message)) {
          const m = /(?:الخانة|اللينك في|الأكشن في) ([\w.[\]]+)/.exec(e.message);
          const el = m && formHost.querySelector(`[data-path="${CSS.escape(m[1])}"]`);
          if (el) { el.focus(); el.closest('.field') && el.closest('.field').classList.add('invalid'); }
        }
      }
    }

    async function conflict(theirs) {
      const choice = await dialog((close) => h('div', { class: 'dialog', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'cf-t' },
        h('h2', { id: 'cf-t' }, 'حد تاني عدّل نفس الحاجة'),
        h('p', null, 'فيه حد من التيم نشر تعديل على الحاجة دي وإنت بتعدّل. تحب تعمل إيه؟'),
        h('div', { class: 'stack' },
          h('button', { type: 'button', class: 'btn btn-tinted', 'data-autofocus': '', onClick: () => close('theirs') }, 'هات نسختهم وسيب تعديلاتي'),
          h('button', { type: 'button', class: 'btn btn-danger', onClick: () => close('mine') }, 'انشر نسختي فوق بتاعتهم'),
          h('button', { type: 'button', class: 'btn btn-plain', onClick: () => close(null) }, 'رجوع'))));
      if (choice === 'theirs') {
        const it = findItem(coll, draft.id);
        if (it) Object.assign(it, { data: clone(theirs.data), updatedAt: theirs.updatedAt });
        S.drafts.delete(draftKey(coll, draft.id));
        render();
      } else if (choice === 'mine') {
        draft.baseUpdatedAt = theirs.updatedAt;
        save(theirs.updatedAt);
      } else refreshStatus();
    }

    async function removeItem() {
      const name = coll === 'guides' ? draft.data.week : `"${itemLabel(coll, findItem(coll, draft.id) || draft)}"`;
      const ok = await confirmDialog({ title: `تمسح ${name}؟`, text: 'هيختفي من الموقع عند الطلبة فوراً. تقدر ترجّعه من السجل بعدين.', confirm: 'امسح', danger: true });
      if (!ok) return;
      const it = findItem(coll, draft.id);
      try {
        await api('DELETE', `items/${coll}/${encodeURIComponent(draft.id)}`);
        S.items = S.items.filter((x) => x !== it);
        S.drafts.delete(draftKey(coll, draft.id));
        go(courseHash(code, coll));
        toast(`اتمسح ${name}`, { action: 'تراجع', onAction: async () => {
          try {
            const r = await api('PUT', `items/${coll}/${encodeURIComponent(it.id)}`, { data: it.data, create: true });
            S.items.push(Object.assign(it, { updatedAt: r.updatedAt, updatedBy: S.me.name }));
            go(courseHash(code, coll, it.id));
            toast('رجع ✓');
          } catch (e) { toast(e.message, { error: true }); }
        } });
      } catch (e) { toast(e.message, { error: true }); }
    }

    rebuild();
    if (!editable) refreshStatus('saved', 'مشاهدة بس');
  }

  // Fields added through "إضافة خانة" and left empty are dropped on save so the
  // site doesn't see empty keys it never had.
  function pruneNew(draft) {
    const out = clone(draft.data);
    for (const k of Object.keys(out)) {
      if (!(k in draft.original) && (out[k] === '' || (Array.isArray(out[k]) && !out[k].length))) delete out[k];
    }
    return out;
  }

  function validateDraft(coll, draft, list) {
    const d = draft.data;
    if (coll === 'guides') {
      if (!/^Week \d{1,2}$/.test(d.week || '')) return { msg: 'اختار الأسبوع.', field: 'week' };
      if (!String(d.lectures || '').trim()) return { msg: 'اكتب اسم المحاضرة — من غيرها الطلبة مش هيعرفوا الأسبوع ده عن إيه.', field: 'lectures' };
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
        if (isUrlKey(coll, key) && v.trim() && !OK_URL.test(v.trim())) bad = { msg: 'فيه لينك مش مظبوط — لازم يبدأ بـ https://', field: path };
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
    })(d, '');
    return bad;
  }

  // ------------------------------------------------------------------ form builder

  function isUrlKey(coll, key) { return (URL_KEY.test(key) && !(coll === 'dynroadmap' && key === 'slides')) || coll === 'drive'; }
  function isDateValue(key, v) { return DATE_KEYS.includes(key) || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v || ''); }

  function buildForm(coll, draft, ctx) {
    const data = draft.data;
    const hidden = HIDDEN_KEYS[coll] || [];
    const layout = LAYOUT[coll] || [];
    const placed = new Set(hidden);
    const out = [];
    for (const sec of layout) {
      const keys = sec.keys.filter((k) => k in data);
      keys.forEach((k) => placed.add(k));
      sec.keys.forEach((k) => placed.add(k));
      if (!keys.length) continue;
      out.push(...section(sec.title, keys));
    }
    const rest = Object.keys(data).filter((k) => !placed.has(k));
    if (rest.length) out.push(...section('خانات تانية', rest));

    // offer known fields that this item doesn't have yet
    const missing = layout.flatMap((s) => s.keys).filter((k) => !(k in data));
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
    const addBtn = ctx.editable ? h('button', { type: 'button', class: 'btn btn-plain', onClick: () => {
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
      h('div', { class: 'group-box' }, rows.length ? rows : h('div', { class: 'array-empty' }, 'فاضي — دوس "+ إضافة"')));
  }
  function fieldRank(k) {
    const order = ['ico', 'icon', 'label', 'title', 'text', 'id', 'url', 'slides', 'pdf', 'sol', 'action', 'note', 'badge', 'isSolution'];
    const i = order.indexOf(k);
    return i < 0 ? 50 : i;
  }

  // ------------------------------------------------------------------ preview (what students will see)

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
  function copyGuideBtn(get) {
    return h('button', { type: 'button', class: 'btn btn-tinted copy-guide', onClick: async () => {
      await copyText(studyGuideText(get()));
    } }, icon('copy', 'icon-sm'), h('span', { class: 'label' }, 'انسخ للواتساب'));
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

  function renderPreview(coll, code, d) {
    if (coll === 'studyguides') {
      return h('div', { class: 'wa' }, whatsappBubble(studyGuideText(d) || 'الجايد لسه فاضي'),
        h('div', { class: 'wa-actions' }, copyGuideBtn(() => d)));
    }
    const c = COURSES[code] || { color: '#FF2D55', name: 'إعلان' };
    const accent = `color-mix(in srgb, ${c.color} 45%, #FFFFFF)`;
    const k = (t) => h('span', { class: 'k', style: { color: accent } }, t);
    const v = (t, dir) => t ? h('span', { class: 'v', dir: dir || 'auto' }, t) : h('span', { class: 'empty-v' }, 'فاضي');
    const n = (t) => t ? h('span', { class: 'n', dir: 'auto' }, t) : null;
    const btn = (label, url) => h('span', { class: url ? '' : 'off' }, label);
    const items = (arr, max) => {
      const list = (arr || []).filter(Boolean);
      if (!list.length) return h('span', { class: 'empty-v' }, 'مفيش');
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
        list.slice(0, max || 6).map((x) => h('span', { class: 'li' }, icon(typeof x === 'object' && x.url ? 'play' : 'fwd'),
          h('span', { dir: 'auto' }, typeof x === 'object' ? (x.title || x.text || x.label || '—') : x))),
        list.length > (max || 6) ? h('span', { class: 'n' }, `و ${list.length - (max || 6)} كمان`) : null);
    };
    const head = (title, sub) => h('div', { class: 'pv-head' },
      h('span', { class: 'swatch', style: { width: '36px', height: '36px', borderRadius: '10px', background: c.color } }, icon(c.icon || 'megaphone')),
      h('div', { class: 't', dir: 'ltr', style: { textAlign: 'left' } }, h('b', { class: 'ellipsis' }, title), h('span', null, sub)));
    const box = (...kids) => h('div', { class: 'box' }, kids);

    if (coll === 'guides') {
      const videos = [].concat(d.lecture_videos || [], d.playlists || []);
      return h('div', { class: 'pv' },
        head(`${c.name} · ${d.week || 'Week ?'}`, `${code} · ${d.week_label || 'Weekly guide'}`),
        d.status_badge ? h('div', { class: 'btns' }, h('span', null, d.status_badge)) : null,
        box(k('المحاضرة'), v(d.lectures, 'auto'), n(d.slides_note), h('div', { class: 'btns' }, btn('السلايدات', d.slides_url), d.recordings_url ? btn('التسجيلات', d.recordings_url) : null,
          (d.lecture_extra_pills || []).map((p) => btn(`${p.ico || ''} ${p.text || ''}`, p.url)))),
        box(k('الشيت'), v(d.sheet), n(d.sheet_note), h('div', { class: 'btns' }, btn(d.sheet_label || 'الشيت', d.sheet_url), btn(d.solution_label || 'الحل', d.solution_url),
          (d.sheet_extra_pills || []).map((p) => btn(`${p.ico || ''} ${p.text || ''}`, p.url)))),
        d.practice ? box(k('التدريب'), n(d.practice)) : null,
        box(k(`فيديوهات الشرح · ${videos.length}`), items(videos)),
        (d.summaries || []).length || d.summary_url ? box(k(`الملخصات · ${(d.summaries || []).length + (d.summary_url ? 1 : 0)}`), items([].concat(d.summary_url ? [{ title: d.summary_title || 'الملخص', url: d.summary_url }] : [], d.summaries || []))) : null,
        (d.important_notes || []).length ? box(k('ملاحظات مهمة'), items(d.important_notes, 4)) : null,
        d.minutes ? box(k('اللي حصل في المحاضرة'), n(d.minutes.covered), n(d.minutes.remaining), n(d.minutes.the)) : null);
    }
    if (coll === 'quizzes' || coll === 'assignments') {
      const deadline = d.deadline || d.dueDate || d.date;
      const dl = Date.parse(deadline || '');
      return h('div', { class: 'pv' },
        head(d.title || 'من غير عنوان', `${code} · ${d.type || (coll === 'quizzes' ? 'Quiz' : 'Assignment')}`),
        box(k('الميعاد'), v(d.dateDisplay || (dl ? new Date(dl).toLocaleString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }) : '')),
          n([d.room, d.instructor, d.duration, d.marks].filter(Boolean).join(' · ')), d.countdownBadge ? h('div', { class: 'btns' }, h('span', null, d.countdownBadge)) : null),
        d.desc || d.content ? box(k('التفاصيل'), n(d.desc || d.content), n(d.note)) : null,
        coll === 'quizzes' ? box(k('المذاكرة'), items([].concat(d.lectures || [], d.sheets || [], d.practice || [], d.officialLinks || []), 8)) : null,
        (d.instructions || []).length ? box(k('التعليمات'), items(d.instructions, 4)) : null,
        h('div', { class: 'btns' }, coll === 'quizzes' ? btn('التسليم', d.submissionUrl) : btn('الفولدر', d.folderUrl), btn('الحل', d.solutionUrl)));
    }
    if (coll === 'announcements') {
      return h('div', { class: 'pv' },
        h('div', { class: 'box' },
          h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: '8px' } }, h('span', { class: 'k', style: { color: '#60A5FA' } }, d.tag || 'Notice'), h('span', { class: 'n', dir: 'ltr' }, d.date)),
          v(d.title), n(d.body),
          (d.actions || []).length ? h('div', { class: 'btns' }, d.actions.map((a) => btn(a.label || '—', a.url || a.action))) : null));
    }
    if (coll === 'links') {
      return h('div', { class: 'pv' },
        head(c.name, code + ' · Links'),
        box(v(d.title), n(d.desc)),
        box(k(`${d.sheetsTitle || 'الملفات'} · ${(d.sheets || []).length}`), items(d.sheets)),
        box(k(`الفيديوهات · ${(d.videos || []).length}`), items(d.videos)),
        (d.social || []).length ? box(k('السوشيال'), items(d.social)) : null);
    }
    if (coll === 'capsules') {
      return h('div', { class: 'pv' },
        head(d.name || c.name, `${code} · ${d.hours || ''}`),
        box(k('توزيع الدرجات'), n(d.grading) || h('span', { class: 'empty-v' }, 'فاضي')),
        box(k('نصايح'), n(d.tips) || h('span', { class: 'empty-v' }, 'فاضي')),
        box(k(`اللينكات · ${(d.links || []).length}`), items(d.links)),
        (d.playlists || []).length ? box(k('بلاي ليستس'), items(d.playlists)) : null);
    }
    if (coll === 'drive') {
      return h('div', { class: 'pv' }, head(c.name, code + ' · Google Drive'),
        h('div', { class: 'btns' }, btn('📁 فولدر المادة', d.folder), btn('📚 المحاضرات', d.lectures), btn('📝 الشيتات', d.sheets), btn('🧪 الامتحانات', d.exams)));
    }
    if (coll === 'sessions' || coll === 'dynslots') {
      return h('div', { class: 'pv' }, head(c.name, `${code} · ${d.type || ''}`),
        box(k(DAY_AR[d.day] || d.day || 'اليوم'), h('span', { class: 'v', dir: 'ltr', style: { fontSize: '22px', fontWeight: '700' } }, slotRange(d.start, d.span)),
          n([coll === 'sessions' ? (GROUP_LIST.find((g) => g[0] === d.group) || [0, d.group])[1] : 'Slot', d.room ? 'قاعة ' + d.room : ''].filter(Boolean).join(' · '))),
        h('p', { class: 'n' }, 'هيظهر في جدول الطلبة في الخانة دي، وفي "المحاضرة الجاية".'));
    }
    if (coll === 'banners') {
      const bg = { festive: '#0F5132', task: '#7C2D12', dynamics: '#4C1D95' }[d.style] || '#0F5132';
      return h('div', { class: 'pv' }, h('div', { class: 'box', style: { background: bg, display: 'flex', gap: '10px', alignItems: 'flex-start' } },
        h('span', { style: { fontSize: '26px', lineHeight: '1' } }, d.icon || '📢'),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } }, v(d.title), d.text ? n(d.text) : null,
          d.url ? h('div', { class: 'btns' }, btn((d.button || 'افتح') + ' ↗', d.url)) : null)),
        h('p', { class: 'n' }, d.hidden ? 'مخفي — مش هيظهر للطلبة.' : d.start || d.end ? `هيظهر ${d.start ? 'من ' + new Date(d.start).toLocaleString('ar-EG', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }) : 'من دلوقتي'}${d.end ? ' لحد ' + new Date(d.end).toLocaleString('ar-EG', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }) : ''}.` : 'هيظهر فوق في الصفحة الرئيسية للموقع على طول.'));
    }
    if (coll === 'questions') {
      return h('div', { class: 'pv' }, head('Chapter ' + (d.chapter || '?'), `${d.type === 'tf' ? 'True / False' : 'MCQ'} · Q${d.id || 'جديد'}`),
        box(v(d.question, 'ltr'), h('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' } },
          (d.options || []).map((o, i) => h('span', { class: 'li', dir: 'ltr', style: i === d.answer ? { color: '#4ADE80', fontWeight: '600' } : null }, i === d.answer ? '✓ ' : '○ ', String(o) || '—')))),
        d.explanation ? box(k('الشرح'), h('p', { dir: 'rtl', style: { margin: '4px 0 0' } }, d.explanation), Number(d.slide) > 0 ? h('p', { class: 'n' }, 'صفحة ' + d.slide + ' في السلايدات') : null) : null,
        d.pageRef ? h('p', { class: 'n' }, 'صفحة ' + d.pageRef + ' في الكتاب') : null);
    }
    // anything else: a readable list of what's filled in
    const rows = Object.entries(d).filter(([key]) => !(HIDDEN_KEYS[coll] || []).includes(key));
    return h('div', { class: 'pv' }, rows.map(([key, val]) => box(k(labelFor(coll, key)),
      Array.isArray(val) ? items(val) : val && typeof val === 'object' ? n(JSON.stringify(val)) : v(val === '' || val == null ? '' : String(val)))));
  }

  // ------------------------------------------------------------------ activity log

  function viewActivity(main) {
    const filters = { course: '', collection: '', action: '' };
    const listBox = h('div', { class: 'list' });
    const more = h('div', { class: 'load-more' });
    let lastId = null;
    const courses = isAdmin() ? COURSE_LIST.map((c) => c.code) : activeCourses();

    const sel = (name, label, options) => h('select', { 'aria-label': label, onChange: (e) => { filters[name] = e.target.value; load(true); } },
      h('option', { value: '' }, label), options.map(([v, l]) => h('option', { value: v }, l)));

    main.append(
      topbar({ home: true, crumbs: [h('b', null, 'سجل التعديلات')], right: siteLink() }),
      h('div', { class: 'content' },
        h('div', { class: 'page-head' }, h('h1', null, 'سجل التعديلات'),
          h('p', null, isAdmin() ? 'كل تعديل في اللوحة متسجل باسم اللي عمله ووقته ومن أنهي جهاز. تقدر ترجّع أي حاجة لما كانت عليه.' : 'كل تعديل في موادك متسجل باسم اللي عمله ووقته. تقدر ترجّع أي حاجة لما كانت عليه.')),
        h('div', { class: 'filters' },
          courses.length > 1 ? sel('course', 'كل المواد', courses.map((c) => [c, courseName(c)])) : null,
          sel('collection', 'كل الأنواع', Object.entries(COLLECTIONS).filter(([k]) => k !== 'announcements' || isAdmin()).map(([k, v]) => [k, v.label]).concat([['members', 'الأعضاء والحسابات']])),
          sel('action', 'كل العمليات', [['create', 'إضافة'], ['update', 'تعديل'], ['delete', 'مسح'], ['restore', 'رجوع']])),
        listBox, more));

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
        if (r.entries.length === 40) more.append(h('button', { type: 'button', class: 'btn btn-tinted', onClick: () => load(false) }, 'اعرض أقدم'));
      } catch (e) { listBox.replaceChildren(h('div', { class: 'empty' }, h('b', null, 'مقدرناش نحمّل السجل'), h('span', null, e.message))); }
    }

    function logRow(e) {
      const diffBox = h('div', { hidden: true });
      const hasDiff = e.collection !== 'members' && (e.before || e.after);
      const toggle = hasDiff ? h('button', { type: 'button', class: 'btn btn-plain', 'aria-expanded': 'false', onClick: (ev) => {
        const open = diffBox.hidden;
        diffBox.hidden = !open;
        ev.currentTarget.setAttribute('aria-expanded', String(open));
        ev.currentTarget.textContent = open ? 'اخفي' : 'إيه اللي اتغيّر';
        if (open && !diffBox.firstChild) diffBox.append(diffView(e));
      } }, 'إيه اللي اتغيّر') : null;
      const restore = e.canRestore && e.action !== 'create' ? h('button', { type: 'button', class: 'btn btn-outline', onClick: async () => {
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
        ? h('a', { class: 'btn btn-plain', href: courseHash(e.course, e.collection, COLLECTIONS[e.collection].single ? null : e.item_id) }, 'افتح') : null;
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

  async function viewMembers(main) {
    const body = h('div', { class: 'content' },
      h('div', { class: 'page-head' }, h('h1', null, 'الأعضاء'), h('p', null, isAdmin() ? 'وافق على طلبات الانضمام، حدد ليدر كل تيم، وابعت لينك باسورد جديد لأي حد.' : 'أعضاء تيمات موادك.')),
      h('div', { class: 'empty' }, h('span', { class: 'spinner' })));
    main.append(topbar({ home: true, crumbs: [h('b', null, 'الأعضاء')], right: siteLink() }), body);
    let r;
    try { r = await api('GET', 'members'); } catch (e) {
      body.lastChild.replaceWith(h('div', { class: 'empty' }, h('b', null, 'مقدرناش نحمّل الأعضاء'), h('span', null, e.message)));
      return;
    }
    const people = r.members;
    const pending = [];
    for (const p of people) for (const t of p.teams) if (t.status === 'pending' && t.canManage) pending.push({ p, t });
    pending.sort((x, y) => x.t.requestedAt - y.t.requestedAt);
    const active = people.filter((p) => p.isAdmin || p.teams.some((t) => t.status === 'active'));
    const signupLink = location.origin + '/#/signup';
    const canManageAny = isAdmin() || leadCourses().length;

    body.lastChild.replaceWith(h('div', { style: { display: 'flex', flexDirection: 'column', gap: '28px' } },
      canManageAny ? h('section', { class: 'group', 'aria-labelledby': 'h-pending' },
        h('div', { class: 'section-head' }, h('h2', { class: 'section', id: 'h-pending' }, `طلبات الانضمام · ${pending.length}`)),
        h('div', { class: 'list' }, pending.length ? pending.map(({ p, t }) => h('div', { class: 'person' },
          avatar(p.name),
          h('div', { class: 'text' },
            h('span', { class: 'name' }, p.name),
            h('span', { class: 'sub' }, `عايز ينضم لتيم ${courseName(t.course)}`, ' · ', when(t.requestedAt), p.email ? [' · ', h('bdi', { dir: 'ltr' }, p.email)] : null)),
          h('div', { class: 'acts' },
            h('button', { type: 'button', class: 'btn btn-outline', onClick: () => decide(p, t, 'decline') }, 'ارفض'),
            h('button', { type: 'button', class: 'btn btn-primary', onClick: () => decide(p, t, 'approve') }, 'وافق'))))
          : h('div', { class: 'empty' }, h('span', { class: 'big' }, icon('check')), h('span', null, 'مفيش طلبات مستنية.')))) : null,
      canManageAny ? h('section', { class: 'group' },
        h('h2', { class: 'section' }, 'لينك التسجيل'),
        h('div', { class: 'list', style: { padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '10px' } },
          h('span', { class: 'muted', style: { fontSize: '13px' } }, 'ابعت اللينك ده لأعضاء التيم. كل واحد يعمل حسابه ويختار تيمه، وانت توافق من هنا.'),
          h('div', { class: 'copy-box' }, h('code', null, signupLink), h('button', { type: 'button', class: 'btn btn-tinted', onClick: () => copyText(signupLink) }, icon('copy', 'icon-sm'), 'انسخ')))) : null,
      h('section', { class: 'group', 'aria-labelledby': 'h-people' },
        h('h2', { class: 'section', id: 'h-people' }, `الأعضاء · ${active.length}`),
        h('div', { class: 'list' }, active.map((p) => h('div', { class: 'person' },
          avatar(p.name),
          h('div', { class: 'text' },
            h('span', { class: 'name' }, p.name, p.id === S.me.id ? h('span', { class: 'pill gray' }, 'إنت') : null,
              p.isAdmin ? h('span', { class: 'pill info' }, 'أدمن') : null, p.disabled ? h('span', { class: 'pill danger' }, 'مقفول') : null),
            h('span', { class: 'sub' }, p.teams.filter((t) => t.status === 'active').map((t) => h('span', { class: 'team-tag' },
              h('span', { class: 'dot', style: { background: (COURSES[t.course] || {}).color } }), courseName(t.course), t.role === 'leader' ? ' · ليدر' : '')),
              h('span', null, p.lastEditAt ? 'آخر تعديل ' + when(p.lastEditAt) : 'لسه ماعدّلش'))),
          (isAdmin() || p.teams.some((t) => t.canManage)) && p.id !== S.me.id ? h('div', { class: 'acts' },
            h('button', { type: 'button', class: 'btn btn-outline', onClick: () => manage(p) }, 'إدارة')) : null))))));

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
              h('button', { type: 'button', class: 'btn btn-tinted', style: { flex: '1' }, onClick: async (e) => {
                const b = e.currentTarget;
                busyButton(b, true, 'بيعمل اللينك…');
                try {
                  const r2 = await api('POST', `members/${p.id}/reset`, {});
                  resetBox.replaceChildren(h('p', { style: { margin: '0 4px 8px', textAlign: 'right' } }, `ابعت اللينك ده لـ ${p.name} بنفسك. شغال ${r2.hours} ساعة ولمرة واحدة.`),
                    h('div', { class: 'copy-box', style: { marginBottom: '8px' } }, h('code', null, r2.link), h('button', { type: 'button', class: 'btn btn-tinted', onClick: () => copyText(r2.link) }, icon('copy', 'icon-sm'), 'انسخ')));
                  busyButton(b, false, 'لينك باسورد تاني');
                } catch (ex) { busyButton(b, false, 'لينك باسورد جديد'); toast(ex.message, { error: true }); }
              } }, icon('key', 'icon-sm'), 'لينك باسورد جديد'),
              h('button', { type: 'button', class: 'btn btn-danger', style: { flex: '1' }, onClick: async () => {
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
    const pwBtn = h('button', { type: 'submit', class: 'btn btn-tinted' }, 'غيّر الباسورد');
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
      textField({ name: 'new', label: 'الجديد', type: 'password', autocomplete: 'new-password', dir: 'ltr', placeholder: '8 حروف على الأقل' }),
      textField({ name: 'new2', label: 'الجديد تاني', type: 'password', autocomplete: 'new-password', dir: 'ltr' })),
    pwErr,
    h('div', { style: { display: 'flex', justifyContent: 'flex-start' } }, pwBtn));

    main.append(topbar({ backHref: '#/', crumbs: [h('b', null, 'الإعدادات')] }),
      h('div', { class: 'content', style: { maxWidth: '640px' } },
        h('div', { class: 'page-head' }, h('h1', null, 'الإعدادات')),
        h('div', { class: 'list settings-id', style: { padding: '16px' } }, avatar(S.me.name),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' } },
            h('b', { style: { fontSize: '17px' } }, S.me.name), h('bdi', { dir: 'ltr', class: 'muted', style: { textAlign: 'right' } }, S.me.email),
            h('span', { class: 'muted', style: { fontSize: '13px' } }, roleLine()))),
        h('div', { class: 'group' }, h('h2', { class: 'group-title', id: 'h-theme' }, 'المظهر'), seg, themeNote),
        isAdmin() && !S.teams.length ? null : h('div', { class: 'group' }, h('h2', { class: 'group-title' }, 'تيماتك'), teamStatusList()),
        isAdmin() ? null : requestTeamGroup(() => render()),
        pwForm,
        h('button', { type: 'button', class: 'btn btn-danger btn-lg btn-block', onClick: logout }, icon('logout', 'icon-sm'), 'خروج')));
  }

  boot();
})();
