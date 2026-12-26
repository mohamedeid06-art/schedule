/* ==========================================================================
   CUFE Mechanical Engineering — Batch 30 Master Data Repository
   ========================================================================== */

const ACADEMIC_YEAR_START = new Date(2026, 8, 19);

// Google Sheets Sync IDs
const QUIZZES_SHEET_ID = "1vYP4V4CrjeTtZkYU7TPbTvIQ4TqJZ2BWvipBvT5j1B0";
const ALERTS_SHEET_ID  = "1mearSta_QWzdR0EzGyU-o7EYipAFibOMrRIcqyL9f7E";
const WEEKLY_GUIDE_SHEET_ID = "1EA8YyyArFjEjQBlVu932pYJXgQaS51TEzunIdQuBsas";
const BUILDINGS_LOCATIONS_SHEET_ID = "1A38Yix4nay_Yu6-iaol4Gt7MvB9HofLBJ_vowznStGs";
const DYNAMICS_MASTER_SHEET_ID = "1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo";

const QUIZZES_CSV_URL = `https://docs.google.com/spreadsheets/d/${QUIZZES_SHEET_ID}/gviz/tq?tqx=out:csv`;
const ALERTS_CSV_URL   = `https://docs.google.com/spreadsheets/d/${ALERTS_SHEET_ID}/gviz/tq?tqx=out:csv`;
const WEEKLY_GUIDE_CSV_URL = `https://docs.google.com/spreadsheets/d/${WEEKLY_GUIDE_SHEET_ID}/gviz/tq?tqx=out:csv`;
const BUILDINGS_CSV_URL = `https://docs.google.com/spreadsheets/d/${BUILDINGS_LOCATIONS_SHEET_ID}/gviz/tq?tqx=out:csv`;
const DYNAMICS_SCHEDULE_CSV_URL = `https://docs.google.com/spreadsheets/d/${DYNAMICS_MASTER_SHEET_ID}/gviz/tq?tqx=out:csv&gid=807310814`;

// Banners at the top of the schedule. Managed from the dashboard (admin.mecha30.com).
// { id, icon, title, text, button, url, style: festive|task|dynamics, start, end }
const SITE_BANNERS = [];

// Last day of lectures and sections this term. After it, Today shows the finals.
// "let" so the dashboard can change it (settings → teachingEnd).
let TEACHING_END = "2026-12-24";

// Final exams of the term, from the faculty's timetable. Times are Cairo time.
// Managed from the dashboard (admin.mecha30.com).
// { id, code, start, end, room, marks, note }
const FINAL_EXAMS = [
  { id: "final-gen-g119", code: "GEN G119", start: "2026-12-28T08:30", end: "2026-12-28T10:30", room: "", marks: "40", note: "" },
  { id: "final-epe-g113", code: "EPE G113", start: "2027-01-02T08:30", end: "2027-01-02T10:30", room: "", marks: "50", note: "" },
  { id: "final-emc-g101", code: "EMC G101", start: "2027-01-04T08:30", end: "2027-01-04T10:30", room: "", marks: "40", note: "" },
  { id: "final-mth-g102", code: "MTH G102", start: "2027-01-09T08:30", end: "2027-01-09T10:30", room: "", marks: "", note: "" },
  { id: "final-mdp-g111", code: "MDP G111", start: "2027-01-13T08:30", end: "2027-01-13T11:30", room: "", marks: "40", note: "" },
  { id: "final-mdp-g121", code: "MDP G121", start: "2027-01-16T08:30", end: "2027-01-16T10:30", room: "", marks: "40", note: "" }
];

// "let" so the dashboard can change it (see /api/content.js).
let MAIN_SEMESTER_DRIVE = "https://drive.google.com/drive/folders/1GsVU0lpQXxKWLFeoVfjvTov1XmsNbn8o?usp=drive_link";
const ARCHIVE_BATCH29_DRIVE = "https://drive.google.com/drive/folders/1n2rhGtD9BSuusZEH__ix5ZYnHFuNgrv4";

// قاعدة بيانات المواد الرسمية
const COURSES = {
  "GEN G119": {
    name: "Entrepreneurship and Marketing",
    color: "var(--c-gen)",
    hex: "#06b6d4", 
    instructor: "Dr. Tamer El-Hariry" 
  },
  "MTH G102": { 
    name: "Linear Algebra and Multivariable Integrals", 
    color: "var(--c-mth)", 
    hex: "#38bdf8", 
    instructor: "Dr. Ahmed Abdelnaby & Dr. Lucy" 
  },
  "EMC G101": { 
    name: "Dynamics of Rigid Bodies", 
    color: "var(--c-emc)", 
    hex: "#8b5cf6", 
    instructor: "Dr. Samir Hedeyma" 
  },
  "MDP G111": { 
    name: "Computer-Aided Mechanical Drafting", 
    color: "var(--c-mdp1)", 
    hex: "#10b981", 
    instructor: "Dr. Design Staff" 
  },
  "MDP G121": { 
    name: "Materials Science", 
    color: "var(--c-mdp2)", 
    hex: "#f59e0b", 
    instructor: "Dr. Ehab & Dr. Mamdouh" 
  },
  "EPE G113": { 
    name: "Electrical and Electronics Engineering", 
    color: "var(--c-epe)", 
    hex: "#fb923c", 
    instructor: "Dr. Electrical Staff" 
  }
};

// ==========================================================================
// Modern Neon Dashboard — Official Quizzes & Exam System Master Data
// ==========================================================================
const MASTER_QUIZZES = [
  {
    id: "gen-quiz-2",
    code: "GEN G119",
    title: "Quiz 2 — Marketing (Chapter 2)",
    type: "Quiz (5 Mins)",
    instructor: "Dr. Tamer El-Hariry",
    dateDisplay: "Sunday, October 25, 2026 (الأحد 25 أكتوبر 2026 — 8:00 ص)",
    countdownBadge: "الأحد 25 أكتوبر",
    date: "2026-10-25",
    start: "2026-10-25T08:00:00",
    deadline: "2026-10-25T08:05:00",
    dueDate: "2026-10-25T08:00:00",
    room: "مدرج 3103-414",
    accent: "#06b6d4",
    accentName: "cyan",
    submissionUrl: "https://drive.google.com/drive/folders/1BacoA3K8UZ8Jfg_nkGlXrXNn3eQPO4h0",
    instructions: [
      "الأحد 25 أكتوبر 8:00 ص (مدرج 3103-414) • مدة الكويز 5 دقائق فقط (نفس نظام كويز 1).",
      "المحتوى المقرر: المحاضرة الثانية (Chapter 2: Marketing Strategy) كاملة.",
      "الامتحان 20 سؤال سريع (MCQ + صح وغلط) يحتاج سرعة فائقة في الحل والتظليل.",
      "تم توفير بنك الأسئلة بالكامل (125 سؤال) مع محاكي تفاعلي ذكي للتدريب على سرعة الحل قبل المحاضرة."
    ],
    lectures: [
      { id: "gen-lec-2", title: "سلايدات المحاضرة الثانية (Chapter 2: Marketing Strategy)", slides: "https://drive.google.com/file/d/1r3PrYQiXtpfFhpJbFhv0a0pK9qf2g045/view?usp=drivesdk" }
    ],
    sheets: [
      { id: "gen-tb-2", title: "بنك أسئلة الشابتر الثاني (Test Bank CH 2 - 125 Questions)", pdf: "https://drive.google.com/file/d/1G5ztFeMyJ8C4aUQYxJIvS0-kJ-fP2Bqb/view?usp=drivesdk", sol: "https://drive.google.com/file/d/1G5ztFeMyJ8C4aUQYxJIvS0-kJ-fP2Bqb/view?usp=drivesdk" },
      { id: "gen-sum-2", title: "ملخص الشابتر الثاني الشامل (Marketing Summary CH 2)", pdf: "https://drive.google.com/file/d/1QyXqM7S4ih0xRfDPx_PAdqo95NpPO1Zm/view?usp=drivesdk", sol: "https://drive.google.com/file/d/1QyXqM7S4ih0xRfDPx_PAdqo95NpPO1Zm/view?usp=drivesdk" }
    ],
    practice: [
      { id: "gen-sim-2", title: "المحاكي التفاعلي الذكي لكويز 2 (Quiz 2 Arena Simulator)", url: "javascript:openMarketingQuiz2Modal()" }
    ],
    formula: [
      { id: "gen-form-1", title: "BCG Growth-Share Matrix & Strategic Business Units (SBUs)" },
      { id: "gen-form-2", title: "Product/Market Expansion Grid (Ansoff Matrix) & 4Ps Mix" }
    ]
  },
  {
    id: "mdp-quiz-1",
    code: "MDP G121",
    title: "Quiz 1 — Crystal Structure (5 درجات)",
    type: "Quiz (5 Marks)",
    instructor: "Dr. Ehab & Dr. Mamdouh",
    dateDisplay: "Tuesday, October 20, 2026 (الثلاثاء 20 أكتوبر 2026)",
    countdownBadge: "منتهي / Expired",
    date: "2026-10-20",
    start: "2026-10-20T08:00:00",
    deadline: "2026-10-20T10:00:00",
    dueDate: "2026-10-20T08:00:00",
    room: "مدرج 7104",
    content: "Crystal Structure — 5 درجات (5 Marks)",
    accent: "#f59e0b",
    accentName: "amber",
    instructions: [
      "المكان والموعد: مدرج 7104 — الثلاثاء 20 أكتوبر 2026.",
      "الدرجة: 5 درجات (5 Marks).",
      "🎯 مفيش أسئلة نظري إن شاء الله — الأسئلة مسائل وتطبيقات شبه اللي اتحلت في السكشن بالظبط.",
      "⚠️ الشيت فيه حاجات مش بتيجي في الامتحان، فالمذاكرة الأساسية تكون من سلايدات السكشن مع حل الأسئلة اللي فيها + كويز وأسينمنت السنة اللي فاتت.",
      "خطة المذاكرة الموصى بها بالترتيب:",
      "1. مذاكرة سلايدات السكشن وحل الأسئلة والمسائل اللي جواها (Tutorial Slides).",
      "2. حل كويز السنة اللي فاتت 2025/2026 (محلول ديجيتال وخط إيد).",
      "3. للتدريب الإضافي: حل أسينمنت السنة اللي فاتت 2025/2026 (شبه أسئلتنا جداً)."
    ],
    sheets: [
      { id: "mdp-tut-slides", title: "1. Tutorial Slides (سلايدات السكشن - أساسي)", pdf: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { id: "mdp-past-quiz", title: "2. كويز السنة اللي فاتت 2025/2026 + الحلول", pdf: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr" },
      { id: "mdp-past-assign", title: "3. أسينمنت السنة اللي فاتت 2025/2026 + الحلول", pdf: "https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP" }
    ],
    submissionUrl: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr"
  },
  {
    id: "epe-quiz-1",
    code: "EPE G113",
    title: "Quiz 1 — Circuit Analysis Methods (Nodal, Mesh, Thevenin...)",
    type: "Quiz (30 Mins)",
    instructor: "Dr. Electrical Staff",
    dateDisplay: "Tuesday, October 27, 2026 (الثلاثاء 27 أكتوبر 2026 — 10:00 ص)",
    countdownBadge: "الثلاثاء 27 أكتوبر",
    date: "2026-10-27",
    start: "2026-10-27T10:00:00",
    deadline: "2026-10-27T10:30:00",
    dueDate: "2026-10-27T10:00:00",
    room: "مدرج 7104-360",
    content: "Circuit Analysis (Nodal, Mesh, Superposition, Thevenin, Source Transformation)",
    duration: "⏱️ نصف ساعة (30 دقيقة)",
    marks: "Quiz 1",
    accent: "#fb923c",
    accentName: "orange",
    submissionUrl: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii",
    solutionUrl: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
    instructions: [
      "الموعد والمكان: الثلاثاء القادم 27 أكتوبر 2026 — في ميعاد المحاضرة (10:00 ص - مدرج 7104-360).",
      "مدة الكويز: ⏱️ نصف ساعة (30 دقيقة).",
      "شكل ومحتوى الامتحان: سؤال واحد عبارة عن دائرة كهربية (Circuit) يطلب حلها بأكثر من طريقة: (Nodal, Mesh, Superposition, Thevenin, Source Transformation...).",
      "المقرر داخل حتى شيت الطرق (شيت 3 بترتيب الدرايف / شيت 4 بترتيب المعيد).",
      "⚠️ تنبيه هام جداً: المصادر المعتمدة (Dependent Sources) ملغية في أسئلة Thevenin و Superposition!",
      "خطة المذاكرة الموصى بها بالترتيب:",
      "1. 🔥 الشيت الأهم (شيت 3 درايف / 4 معيد — Nodal & Mesh): أهم حاجة تتحل وتتذاكر كل فكرة وتفصيلة فيها.",
      "2. ✨ ملخص أهم التركات والأفكار للشيت الأخير.",
      "3. 📚 أسئلة المرجع: ركز على الأسئلة من 6 لـ 9 (الحل النموذجي مرفوع على الدرايف).",
      "4. 📝 كويزات وميدات سابقة من قسم كهرباء (نفس المحتوى)."
    ],
    sheets: [
      {
        id: "epe-sheet-methods",
        title: "🔥 1. الشيت الأهم (شيت 3 درايف / 4 معيد — Nodal & Mesh)",
        pdf: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii",
        sol: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii"
      },
      {
        id: "epe-sheet-ref",
        title: "📚 3. أسئلة المرجع (ركز على الأسئلة من 6 لـ 9)",
        pdf: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
        sol: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_"
      }
    ],
    lectures: [
      {
        id: "epe-summary-tricks",
        title: "✨ 2. ملخص أهم التركات والأفكار للشيت الأخير",
        slides: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk"
      }
    ],
    practice: [
      {
        id: "epe-past-exams",
        title: "📝 4. كويزات وميدات سابقة من قسم كهرباء (نفس المحتوى)",
        url: "https://drive.google.com/drive/folders/1fouTNz6FgVSRZiIz61iDARn_pIRdVxW_"
      }
    ],
    formula: [
      {
        id: "epe-form-1",
        title: "قواعد Nodal & Mesh Analysis و Supernode / Supermesh",
        url: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk"
      },
      {
        id: "epe-form-2",
        title: "Thevenin, Norton & Superposition (بدون Dependent Sources)",
        url: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii"
      }
    ],
    officialLinks: [
      {
        title: "🔥 1. الشيت الأهم (شيت 3 درايف / 4 معيد — Nodal & Mesh)",
        url: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii",
        icon: "🔥"
      },
      {
        title: "✨ 2. ملخص أهم التركات والأفكار للشيت الأخير",
        url: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk",
        icon: "✨"
      },
      {
        title: "📚 3. أسئلة المرجع (ركز على الأسئلة من 6 لـ 9)",
        url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
        icon: "📚"
      },
      {
        title: "📝 4. كويزات وميدات سابقة من قسم كهرباء (نفس المحتوى)",
        url: "https://drive.google.com/drive/folders/1fouTNz6FgVSRZiIz61iDARn_pIRdVxW_",
        icon: "📝"
      }
    ]
  },
  {
    id: "emc-quiz-1",
    code: "EMC G101",
    title: "Quiz 1 — MOI & Plane Kinematics of Rigid Bodies",
    type: "Quiz",
    instructor: "Dr. Samir Hedeyma",
    dateDisplay: "Wednesday, October 28, 2026 (الأربعاء 28 أكتوبر 2026 — ميعاد المحاضرة 2:00 م)",
    countdownBadge: "28 أكتوبر 2026",
    date: "2026-10-28",
    start: "2026-10-28T14:00:00",
    deadline: "2026-10-28T15:50:00",
    dueDate: "2026-10-28T14:00:00",
    room: "مدرج 7104-360",
    content: "Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies)",
    accent: "#8b5cf6",
    accentName: "purple",
    submissionUrl: "https://drive.google.com/drive/folders/1bjTVuMUlmMKDoSShmYnRBju3HtglV6zT",
    instructions: [
      "الموعد والمكان: الأربعاء 28 أكتوبر 2026 — مدرج 7104-360 (ميعاد المحاضرة 2:00 م).",
      "المحتوى المقرر: Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies) كامل.",
      "خطة المذاكرة الموصى بها بالترتيب:",
      "1. سلايدات Chapter 1 (MOI) و Chapter 2 (Kinematics) كاملة.",
      "2. حل شيت 1 (CG & MOI) وشيت 2 (Kinematics) ومراجعة الحل النموذجي.",
      "3. فيديوهات المعيدين: Velocity & Acceleration Relation، Rolling، و IC."
    ],
    lectures: [
      { id: "emc-q1-lec-1", title: "Ch1: CG & MOI + Ch2: Velocity Relation (Slides)", slides: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view?usp=drivesdk" },
      { id: "emc-q1-lec-2", title: "Ch2: Kinematics of Rigid Bodies — VR, AR, Rolling & IC (Slides)", slides: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk" }
    ],
    sheets: [
      { id: "emc-q1-sht-1", title: "Sheet 1 — CG & MOI (فولدر الشيت والحلول)", pdf: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg" },
      { id: "emc-q1-sht-2", title: "Sheet 2 — Kinematics of Rigid Bodies", pdf: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk", sol: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk" }
    ],
    practice: [
      { id: "emc-q1-vid-1", title: "م. أحمد فوزي — ملخص Chapter 2 كامل + حل الشيت", url: "https://youtu.be/mrLEzczCxpc?si=MAmczw5ZQU4y3Qc8" },
      { id: "emc-q1-vid-2", title: "م. إنجي — شرح Velocity Relation", url: "https://youtu.be/i-sy90j-dp0?si=0x6Gq3x90j46zYw5" },
      { id: "emc-q1-vid-3", title: "م. إنجي — شرح Acceleration Relation", url: "https://youtu.be/VqL2COYs3yc?si=hZ5VoeohJOYNhmgj" },
      { id: "emc-q1-vid-4", title: "مسائل محلولة على الـ AR من الشيت", url: "https://youtu.be/8vMHDoNCpLk?si=cR-bYSb4cF9vf7kv" },
      { id: "emc-q1-vid-5", title: "م. إنجي — شرح الـ Rolling", url: "https://youtu.be/7XZuHoI1fmg?si=if-1aQxsVYGTmCX5" },
      { id: "emc-q1-vid-6", title: "حل مسائل على الـ Rolling", url: "https://youtu.be/6LOrpFrexE0?si=-_MRSFBx3G67O0Qu" },
      { id: "emc-q1-vid-7", title: "م. إنجي — شرح Instantaneous Center (IC)", url: "https://youtu.be/PJJ5JOMR8yY?si=VGRgmuaUWuvBKlvQ" }
    ]
  },
  {
    id: "the-1",
    code: "EMC G101",
    title: "Take-Home Exam 1 — Model (P200)",
    type: "Take-Home Exam",
    instructor: "Dr. Samir Hedeyma",
    dateDisplay: "الجمعة 9 أكتوبر 2026 (7:00 م)",
    countdownBadge: "3d 22h 50m",
    start: "2026-09-25T19:00:00",
    deadline: "2026-10-09T19:00:00",
    accent: "#8b5cf6",
    accentName: "purple",
    submissionUrl: "https://sites.google.com/eng.cu.edu.eg/planedynamics100",
    instructions: [
      "أسئلة امتحان Model P200 المعتمد.",
      "اختار (No / None) لو الناتج طلع فرق أكتر من 1.5%.",
      "الإجابة الغلط عليها خصم -25% من الدرجة.",
      "التسليم في أول 12 ساعة بياخد بونص +10% إضافي.",
      "الموقع الرسمي للتسليم: sites.google.com/eng.cu.edu.eg/planedynamics100"
    ],
    lectures: [
      { id: "emc-lec-1", title: "Lecture 1 - Intro + Ch1: CG & MOI", slides: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view" },
      { id: "emc-lec-2", title: "Lecture 2 - Curvilinear Motion & Velocity Relations", slides: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view" }
    ],
    sheets: [
      { id: "emc-sht-1", title: "Take-Home Exam 1 (P200) Question Paper", pdf: "https://drive.google.com/file/d/1G7wTSWQLSn8PGk4c76svzkVSXQMhf2Mk", sol: "" },
      { id: "emc-sht-2", title: "Sheet 1 - Intro + Ch1: CG & MOI", pdf: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg", sol: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg" }
    ],
    practice: [
      { id: "emc-vid-1", title: "Video 1 - Velocity Analysis (Eng. Ingy)", url: "https://youtu.be/i-sy90j-dp0" },
      { id: "emc-vid-2", title: "Video 2 - Sheet Problems (Eng. Ahmed Fawzy)", url: "https://youtu.be/mrLEzczCxpc" }
    ],
    formula: [
      { id: "emc-form-1", title: "قوانين الحركة في خط مستقيم والمنحنيات" },
      { id: "emc-form-2", title: "قواعد مركز الدوران اللحظي للسرعة (IC)" }
    ]
  },
  {
    id: "mth-assign-1",
    code: "MTH G102",
    title: "Assignment 2 — Linear Algebra (Vector Spaces & Subspaces)",
    type: "Assignment",
    instructor: "Dr. Lucy & Dr. Sara",
    dateDisplay: "متابعة في المحاضرة بالاسم (عليه بونص مع د. لوسي)",
    countdownBadge: "Active Bonus 🎯",
    start: "2026-10-20T08:00:00",
    deadline: "2026-11-10T11:00:00",
    deadlinesByGroup: {
      "ME1-01": "2026-11-10T09:00:00",
      "ME1-02": "2026-11-10T10:00:00",
      "ME1-03": "2026-11-10T13:00:00",
      "ME1-04": "2026-11-10T11:00:00"
    },
    accent: "#38bdf8",
    accentName: "cyan",
    submissionUrl: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    instructions: [
      "📝 الأسئلة اللي علينا في Assignment 2 في الأسبوع ده: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24.",
      "⚠️ أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش فسيبوها دلوقتي.",
      "🚨 ملحوظة مهمة جداً: د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة! فضروري الناس تحل والإجابات هتنزل قريباً إن شاء الله ❤️",
      "📌 بالنسبة لـ Sheet 1 (Revision): هتلاقوا مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم، ود. سارة هتخلي درجات أعمال السنة على كويزين.",
      "📋 د. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد، والـ boards بتاعت السكشن بتنزل كل أسبوع على الدرايف."
    ],
    lectures: [
      { id: "mth-la-lec2", title: "Lecture 2 PDF — Vector Spaces & Subspaces (Dr. Lucy)", slides: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" }
    ],
    sheets: [
      { id: "mth-la-asgn2", title: "Assignment 2 (المطلوب: من 1 لـ 11، سؤال 16(ii)، من 19 لـ 24)", pdf: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" }
    ],
    practice: [
      { id: "mth-notes-essam", title: "Notes Dr. Ahmed Essam (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { id: "mth-notes-nabila", title: "Notes Dr. Nabila (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" }
    ],
    formula: [
      { id: "mth-form-req", title: "الأسئلة اللي علينا: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24 (وأي سؤال عن Basis أو Dimension أو Span لسه مخدناهوش)" },
      { id: "mth-form-lucy", title: "د. لوسي ممكن تنادي أسماء عشوائي في آخر المحاضرة تشوف حل الـ assignment وتدي بونص ❤️" }
    ]
  },
  {
    id: "epe-assign-2",
    code: "EPE G113",
    title: "Assignment 2 — Chapter 2 Problems (21 مسائل)",
    type: "Assignment",
    instructor: "Dr. Electrical Staff",
    dateDisplay: "Thursday, October 22, 2026 (12:30 PM — قاعة 14301)",
    countdownBadge: "منتهي / Expired",
    start: "2026-10-22T12:30:00",
    deadline: "2026-10-22T15:30:00",
    dueDate: "2026-10-22T12:30:00",
    room: "14301 (Faculty Hall)",
    accent: "#fb923c",
    accentName: "orange",
    submissionUrl: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk",
    instructions: [
      "📍 موعد ومكان التسليم: الخميس 22 أكتوبر 2026 في السكشن (قاعة 14301 - فترة 12:30 أو فترة 2:00) على ورق A4 (الاسم، الكود، السكشن، القسم).",
      "أرقام المسائل المطلوبة من Chapter 2 (إجمالي 21 مسألة):",
      "Chapter 2 (Part 1): 2.12, 2.13, 2.18, 2.23, 2.24, 2.25, 2.31, 2.32, 2.35, 2.36, 2.34, 2.44, 2.47, 2.59, 2.70, 2.71, 2.72, 2.78",
      "Chapter 2 (Part 2): 2.45, 2.53, 2.76",
      "👥 مسموح للطالب تسليم الأسينمنت الخاص به وأسينمنت لزميل واحد فقط كحد أقصى.",
      "🎥 السكشن هيتصور فيديو وهينزل على يوتيوب للشرح والمراجعة."
    ],
    sheets: [
      {
        id: "epe-sht-2",
        title: "Assignment 2 — Chapter 2 Problems (ملف الأسينمنت)",
        pdf: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk",
        sol: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk"
      }
    ]
  },
  {
    id: "mth-quiz-1",
    code: "MTH G102",
    title: "Quiz 1 — Double Integrals (10 درجات)",
    type: "Quiz (10 Marks)",
    instructor: "Dr. Ahmed Abdelnaby & Dr. Lucy",
    dateDisplay: "Monday, October 12, 2026 (الإثنين 12 أكتوبر 2026)",
    countdownBadge: "منتهي / Expired",
    date: "2026-10-12",
    start: "2026-10-12T11:00:00",
    deadline: "2026-10-12T11:35:00",
    dueDate: "2026-10-12T11:00:00",
    room: "مدرج 3002",
    accent: "#38bdf8",
    accentName: "cyan",
    instructions: [
      "الموعد والمكان: الإثنين 12 أكتوبر 2026 — 11:00 ظهراً بمدرج 3002 مجمع للأربع سكاشن.",
      "الدرجة ونوع الأسئلة: 10 درجات (MCQ - 5 أسئلة) في 30-35 دقيقة على أول محاضرتين فقط (Double Integrals).",
      "التصحيح على التظليل فقط، ممنوع الموبايل، والجلوس بمقعد فاضي بين كل طالب.",
      "الكود المكون من 7 أرقام يوضع قبله صفر على الشمال في التظليل.",
      "💡 تريكة هامة: الأسئلة لا تخرج عن أشكال الـ Graphs المشروحة بالمحاضرة."
    ],
    sheets: [
      { id: "mth-sht-1", title: "1. شيت 1 والأسينمنت (Double Integrals)", pdf: "https://drive.google.com/drive/folders/1z47GRFcIBjHRVF7DKk5eBq-aUIWJv3j0" },
      { id: "mth-sol-1", title: "2. الحل النموذجي لشيت 1 (Double Integrals Solution)", pdf: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { id: "mth-drv-1", title: "3. فولدر درايف الكويز الرسمي", pdf: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8" }
    ],
    submissionUrl: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8",
    solutionUrl: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N"
  },
  {
    id: "epe-assign-1",
    code: "EPE G113",
    title: "Assignment 1 — DC Circuits & Basic Quantities",
    type: "Assignment",
    instructor: "Dr. Electrical Staff",
    dateDisplay: "Thursday, October 15, 2026 (الخميس 15 أكتوبر 2026)",
    countdownBadge: "منتهي / Expired",
    date: "2026-10-15",
    start: "2026-10-15T12:30:00",
    deadline: "2026-10-15T15:30:00",
    dueDate: "2026-10-15T12:30:00",
    room: "14301",
    accent: "#fb923c",
    accentName: "orange",
    instructions: [
      "تسليم Assignment 1 في السكشن على ورق A4.",
      "محتوى الشيت: DC Circuits & Basic Electrical Quantities.",
      "انتهت فترة التسليم الرسمية للأسبوع المنتهي."
    ],
    sheets: [
      { id: "epe-sht-1", title: "1. Sheet 1: DC Circuits & Basic Electrical Quantities", pdf: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk" },
      { id: "epe-sol-1", title: "2. الحل النموذجي لـ Sheet 1", pdf: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk" }
    ],
    submissionUrl: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk"
  }
];

// تكليفات المواد الثابتة
const COURSE_STATIC_ASSIGNMENTS = [
  {
    id: "mth-assign-1",
    code: "MTH G102",
    title: "Assignment 2 — Linear Algebra (Vector Spaces & Subspaces)",
    type: "Assignment",
    day: "Tuesday",
    start: "2026-10-20T08:00:00",
    deadlinesByGroup: {
      "ME1-01": "2026-11-10T09:00:00",
      "ME1-02": "2026-11-10T10:00:00",
      "ME1-03": "2026-11-10T13:00:00",
      "ME1-04": "2026-11-10T11:00:00"
    },
    folderUrl: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    desc: `الأسئلة اللي علينا في Assignment 2 في الأسبوع ده: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24 (أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش).
• د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة!
• بالنسبة لـ Sheet 1 (Revision): مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم ود. سارة هتخلي درجات أعمال السنة على كويزين.`,
    note: "ضروري الناس تحل عشان د. لوسي بتنادي أسماء عشوائي في المحاضرة وتدي بونص والإجابات هتنزل قريباً إن شاء الله ❤️"
  },
  {
    id: "epe-assign-2",
    code: "EPE G113",
    title: "Assignment 2 — Chapter 2 Problems (21 مسائل)",
    type: "Assignment",
    day: "Thursday",
    start: "2026-10-22T12:30:00",
    deadline: "2026-10-22T15:30:00",
    dueDate: "2026-10-22T12:30:00",
    deadlinesByGroup: {
      "ME1-01": "2026-10-22T14:00:00",
      "ME1-02": "2026-10-22T14:00:00",
      "ME1-03": "2026-10-22T15:30:00",
      "ME1-04": "2026-10-22T15:30:00"
    },
    folderUrl: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk",
    desc: `مسائل Chapter 2 المطلوبة (إجمالي 21 مسألة):
• Chapter 2 (Part 1): 2.12, 2.13, 2.18, 2.23, 2.24, 2.25, 2.31, 2.32, 2.35, 2.36, 2.34, 2.44, 2.47, 2.59, 2.70, 2.71, 2.72, 2.78
• Chapter 2 (Part 2): 2.45, 2.53, 2.76
• تسليم Assignment 2 في السكشن على ورق A4 (الاسم، الكود، السكشن، القسم).
• مسموح للطالب تسليم الأسينمنت بتاعه وأسينمنت لزميل واحد فقط كحد أقصى.`,
    note: "موعد ومكان التسليم: الخميس 22 أكتوبر في السكشن (قاعة 14301 - Faculty Hall) فترتين: (12:30 - 2:00) و (2:00 - 3:30). السكشن هيتصور فيديو وهينزل على يوتيوب."
  }
];

// دليل الأسابيع الدراسي الشامل المعتمد (Weekly Guides)
const DEFAULT_WEEKLY_GUIDES = [
  // ===================== WEEK 1 =====================
  {
    week: "Week 1",
    code: "MTH G102",
    lectures: "Weekly Guide for Lecture 1: Double Integrals (Part 1)",
    slides_url: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8",
    sheet: "Sheet 1 & Assignment 1",
    sheet_url: "https://drive.google.com/drive/folders/1z47GRFcIBjHRVF7DKk5eBq-aUIWJv3j0",
    solution_url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N",
    solution_label: "Solved Problems By Dr. Ahmed",
    practice: "فيديوهات الشرح (م. عمار ياسر & م. أحمد المغربي) + فيديوهات حل الشيت والأسينمنت لزميلكم مهاب 🤍",
    playlists: [
      { title: "م. عمار ياسر (الفيديو للآخر)", url: "https://youtu.be/IfuyRoFzthk?si=a71lDUGo6x5WT_36" },
      { title: "م. أحمد المغربي (الفيديو الأول للآخر)", url: "https://youtu.be/VlDgu4dylLU?si=KHdffO0btzRircFE" },
      { title: "م. أحمد المغربي (الفيديو التاني لحد الدقيقة 30:45)", url: "https://youtu.be/8ANactIJ6Sk?si=6qaK7EO2R-LSh9BB" },
      { title: "فيديوهات شرح وحل أسئلة الـ Sheet والـ Assignment — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Notes (نوتس وملخصات المحاضرة)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" },
      { title: "Solved Problems By Dr. Ahmed (مسائل محلولة لدكتور أحمد)", url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { title: "درايف فيديوهات حل الشيت والأسينمنت (زميلكم مهاب 🤍)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" },
      { title: "Section Boards (سبورات السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "🤍 عشان لو حد عنده مشكلة في حل الـ sheet أو الـ assignment: زميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت وإزاي تتحل على الدرايف ده، وبردو بتنزل على درايف الدفعة مع الحل.. يا ريت تدعوله دعوة حلوة 🤍",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
      "🎯 تريكة دكتور أحمد للميد: دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub — بيبقى 5 أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، وبعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك 5 أسئلة جداد كل مرة عشان تمرن نفسك!"
    ],
    summary_title: "Notes + Solved Problems By Dr. Ahmed",
    summary_url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx"
  },
  {
    week: "Week 1",
    week_label: "Week 01 • Lec 1",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 1: Basic Electrical Concepts, Charge, Current, Voltage & Power",
    slides_url: "https://drive.google.com/file/d/1eYqdE-2HMOQRyHotKQBGmBegnZMcyoZW/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📕", text: "ملخص المحاضرة الأولى (Summary of Lec 1)", url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk" }
    ],
    sheet: "Sheet 1: DC Circuits & Basic Electrical Quantities",
    sheet_url: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk",
    solution_label: "حل شيت 1 (Solutions of Sheet 1)",
    practice: "بلاي ليستات الشرح للمحاضرة الأولى (م. عمار ياسر & م. محمد ماهر) + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (الفيديو الأول)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "بلاي ليست م. محمد ماهر (الفيديو التاني لحد الدقيقة 18:38)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy", note: "⏱️ اسمع الفيديو التاني لحد الدقيقة 18:38 بس" },
      { title: "بلاي ليست م. طارق البغدادي", url: "https://www.youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE", note: "⚠️ خد بالك: م. طارق البغدادي مش شارح المحاضرة الأولى في البلاي ليست دي" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "بلاي ليست م. عبدالرحمن فرغلي (مصدر إضافي للكورس)", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" }
    ],
    summaries: [
      { title: "Summary of Lecture 1 (ملخص المحاضرة الأولى)", url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk" },
      { title: "Sheet 1 (ملف الشيت الأول)", url: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk" },
      { title: "Solutions of Sheet 1 (الحل النموذجي لشيت 1)", url: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk" }
    ],
    important_notes: [
      "💡 إزاي تلم المحاضرة الأولى في السريع: عدي على السلايدز أو الملخص، واسمع الفيديو الأول عند م. عمار ياسر أو الفيديو التاني لحد الدقيقة 18:38 عند م. محمد ماهر (وخد بالك إن م. طارق البغدادي مش شارح المحاضرة الأولى)، وبعدها حل شيت 1 وراجع حله وبالتوفيق ♥️"
    ],
    summary_title: "ملخص المحاضرة الأولى (Summary of Lecture 1)",
    summary_url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk"
  },

  // ===================== WEEK 2 =====================
  {
    week: "Week 2",
    code: "GEN G119",
    lectures: "Lecture 2: Introduction to Marketing (Chapter 1)",
    slides_url: "https://drive.google.com/file/d/1hpxjsk85GE0iYuF3zo-QdzqD4xPtL7VF/view?usp=drivesdk",
    sheet: "Test Bank CH1 (بنك الأسئلة المباشر)",
    sheet_url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk",
    practice: "⚠️ كويز الأحد: 20 سؤال في 5 دقائق (مكس MCQ و True/False) من أسئلة الـ Test Bank مباشرة.",
    playlists: [],
    summary_title: "ملف بنك الأسئلة لشابتر 1 (Test Bank CH1)",
    summary_url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk"
  },
  {
    week: "Week 2",
    code: "MTH G102",
    lectures: "Weekly Guide for Lecture 2: Double Integrals (Part 2) — Polar Regions + Applications",
    slides_url: "https://drive.google.com/file/d/1IxaAIvGE0t4ysmkjteIsfPXMAZHJOBgY/view?usp=drivesdk",
    sheet: "Sheet 2 & Assignment 2",
    sheet_url: "https://drive.google.com/drive/folders/19hZKh8cS5TjO4l0RpP5lFuxBabD98xjV",
    solution_url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N",
    solution_label: "Solved Problems By Dr. Ahmed",
    practice: "فيديوهات الشرح (م. عمار ياسر & م. أحمد المغربي) + فيديوهات زميلكم مهاب لحل الشيت 🤍",
    playlists: [
      { 
        title: "م. عمار ياسر — شرح سريع لتحويلات الـ coordinates", 
        url: "https://youtu.be/ndfc1-8hWuI?si=mTeyC2VR8GjKw6oW",
        note: "💡 شرح سريع لتحويلات الـ coordinates كانت المفروض تتشرح في calc2 وهنحتاجها جداً هنا"
      },
      { title: "م. عمار ياسر — Polar regions", url: "https://youtu.be/QDhYk9H45NU?si=wno0MdzjRioiUxn5" },
      { title: "م. عمار ياسر — Applications", url: "https://youtu.be/j6eAM5iBsIw?si=DVE7LnWR4YTDNMpC" },
      { 
        title: "م. أحمد المغربي (من دقيقة 30:45 للآخر)", 
        url: "https://youtu.be/8ANactIJ6Sk?si=K3ngEnj_URhjy7Tl",
        note: "⚠️ من دقيقة 30:45 للآخر بس مش شارح الـ mass والـ CG في الفيديو ده"
      },
      { title: "فيديوهات شرح وحل أسئلة الـ Sheet والـ Assignment — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Notes (نوتس وملخصات المحاضرة)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" },
      { title: "Solved Problems By Dr. Ahmed (مسائل محلولة لدكتور أحمد)", url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { title: "درايف فيديوهات حل الشيت والأسينمنت (زميلكم مهاب 🤍)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" },
      { title: "Section Boards (سبورات السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "⚠️ خلي بالك في الفيديوهات: فيديو م. عمار الأول بيشرح تحويلات الـ coordinates اللي كانت المفروض تتشرح في calc2 وهنحتاجها، وفيديو م. أحمد المغربي من دقيقة 30:45 للآخر بس مش شارح الـ mass والـ CG في الفيديو ده.",
      "🤍 عشان لو حد عنده مشكلة في حل الـ sheet أو الـ assignment: زميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت وإزاي تتحل على الدرايف، وبردو بتنزل على درايف الدفعة مع الحل.. يا ريت تدعوله دعوة حلوة 🤍",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد."
    ],
    summary_title: "Notes + Solved Problems By Dr. Ahmed",
    summary_url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx"
  },
  {
    week: "Week 2",
    week_label: "Week 02 • Lec 2",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 2: Circuit Elements, Ohm's & Kirchhoff's Laws (KCL & KVL)",
    slides_url: "https://drive.google.com/file/d/1MASUBb7z-9mqOAarKOa4Iu-fomUtfbk_/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📕", text: "ملخص المحاضرة الثانية (Summary of Lec 2)", url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk" }
    ],
    sheet: "Reference Questions (من 1 لـ 5) + General Questions + Assignment 1",
    sheet_url: "https://drive.google.com/file/d/1H8pCThnlGV_FK-B5qzBeJfQlAOiwCAjq/view?usp=drivesdk",
    sheet_label: "أسئلة عامة (General Questions)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
    solution_label: "أسئلة المرجع (من 1 لـ 5)",
    sheet_note: "أسئلة الـ Reference المطلوبة هي (من 1 لـ 5) وم. عمار ياسر حاللهم بالتفصيل في فيديوهاته + الأسايمنت الأول وحله تحت",
    sheet_extra_pills: [
      { ico: "📄", text: "الأسايمنت الأول (Assignment 1)", url: "https://drive.google.com/file/d/1wdMXfEZxaxknFyneFmon_wg_nKdFrMYq/view?usp=drivesdk" },
      { ico: "✅", text: "حل الأسايمنت الأول", url: "https://drive.google.com/file/d/13851Hr66Ww4z-MJB-s6ypH-Ew1l0z4YF/view?usp=drivesdk", isSolution: true }
    ],
    practice: "متابعة فيديوهات الشرح وحل أسئلة الريفرنس (1 لـ 5) والـ 80 سؤال في فيديو م. محمد ماهر رقم 5",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (من فيديو 2 لـ 6)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam", note: "💡 حالل أسئلة المرجع من 1 لـ 5 بالتفصيل جوه الفيديوهات" },
      { title: "بلاي ليست م. محمد ماهر (من فيديو 2 لحد 5)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy", note: "🔥 الفيديو رقم 5 حل فيه 80 سؤال لحد ما وقفنا — كنز للتدريب!" },
      { title: "بلاي ليست م. طارق البغدادي (من فيديو 1 لحد 4)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "Summary of Lecture 2 (ملخص المحاضرة الثانية)", url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk" },
      { title: "Reference (المرجع المعتمد)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Questions (من 1 لـ 5)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "General Questions (أسئلة عامة)", url: "https://drive.google.com/file/d/1H8pCThnlGV_FK-B5qzBeJfQlAOiwCAjq/view?usp=drivesdk" },
      { title: "الأسايمنت الأول (Assignment 1)", url: "https://drive.google.com/file/d/1wdMXfEZxaxknFyneFmon_wg_nKdFrMYq/view?usp=drivesdk" },
      { title: "حل الأسايمنت الأول (Solution)", url: "https://drive.google.com/file/d/13851Hr66Ww4z-MJB-s6ypH-Ew1l0z4YF/view?usp=drivesdk" }
    ],
    important_notes: [
      "📚 أسئلة الـ Reference على المحاضرة دي من سؤال 1 لحد 5، وبشمهندس عمار ياسر حاللهم بالتفصيل في فيديوهاته (من فيديو 2 لـ 6).",
      "🔥 لو عايز تظبط إيدك في الحل بدري: الفيديو رقم 5 في بلاي ليست م. محمد ماهر حالل فيه 80 سؤال لحد الجزئية اللي وقفنا عندها، ومعاك كمان ملف الـ General Questions والأسايمنت الأول بحله ♥️"
    ],
    summary_title: "ملخص المحاضرة الثانية + مرجع المادة (Reference PDF)",
    summary_url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk"
  },
  {
    week: "Week 2",
    code: "EMC G101",
    lectures: "MOI & Chapter 2: Velocity Relation (أول 10 سلايدات)",
    slides_url: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view?usp=drivesdk",
    sheet: "Dynamics Sheet 2 (حل مسائل الـ Velocity Relation)",
    sheet_url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg",
    solution_url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg",
    practice: "ملاحظة: تجاهل أي سؤال مش على الـ velocity relation أو خارج أول 10 سلايدات. مفيش THE 2 هذا الأسبوع (هينزل 9 أكتوبر).",
    playlists: [
      { title: "محاضرة د. سمير (حتى د 22:55)", url: "https://youtu.be/271VDK8ocjM?feature=shared" },
      { title: "م. إنجي عبد الهادي — شرح كامل", url: "https://youtu.be/i-sy90j-dp0?si=0x6Gq3x90j46zYw5" },
      { title: "م. أحمد فوزي — شرح (حتى د 19:07)", url: "https://youtu.be/mrLEzczCxpc?si=1E9jbeCub09J0Tk7" },
      { title: "م. أحمد فوزي — حل الشيت", url: "https://youtu.be/mrLEzczCxpc?si=1E9jbeCub09J0Tk7" },
      { title: "م. إنجي عبد الهادي — حل الشيت", url: "https://youtu.be/XwngcLrhn6Y?si=rWD-1xlps0HQnJlU" }
    ],
    summary_title: "شيت الديناميكا بالحلول المؤقتة (فولدر كامل)",
    summary_url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg"
  },
  {
    week: "Week 2",
    code: "MDP G111",
    lectures: "Sheet 1 Drafting & Assembly Preparation (SolidWorks)",
    slides_url: "https://drive.google.com/file/d/10oN0aJWUZiwggmvpu4ME9gls1j9w9fUj/view?usp=sharing",
    sheet: "Sheet 1: Parts Modeling & Assembly",
    sheet_url: "https://drive.google.com/file/d/1fYCgFoRqTcviWlFMxohYt6fCcgslsCSc/view?usp=drive_link",
    solution_url: "https://drive.google.com/drive/folders/1dOrqTikw_D613Q41u_HDWvRGAYDLYHpV?usp=sharing",
    practice: "لازم نيجي السكشن فاهمين تجميع أجزاء شيت 1 والـ Mates لتطبيقه في المعمل فوراً.",
    playlists: [
      { title: "تجميع شيت 1 (Part 1)", url: "https://drive.google.com/file/d/1mK6r0yRNkTf28udOOf-U_K71Jm5D6Yjb/view?usp=drive_link" },
      { title: "تجميع شيت 1 (Part 2)", url: "https://drive.google.com/file/d/1o-tgm2oNpf0Rj-VTp7IQcKE52v_4WSOt/view?usp=drive_link" },
      { title: "سيكشن شيت 1 — Pulley Bracket (رسم وتجميع)", url: "https://youtu.be/4FEoVuc008I?si=52u5KRwbj4kuBA1j" },
      { title: "إعدادات واختصارات البرنامج", url: "https://drive.google.com/file/d/1h7lj8A75cTz23cUCWo1fv9c0YdwsRILn/view?usp=drive_link" },
      { title: "شرح الـ Assembly (عربي)", url: "https://youtu.be/yHaJ_zHIyeA?si=ajGUIoQpTawLVulI" },
      { title: "شرح الـ Assembly (إنجليزي لـ د 47:00)", url: "https://youtu.be/dH0DSG7izfI?si=URc0WC8PRQxDF5SS" },
      { title: "Mechanical Mates", url: "https://youtu.be/4pW44cpxWLE?si=kTDTha4czs0YKnrs" },
      { title: "Advanced Mates", url: "https://youtu.be/G0cOEzjq_EM?si=78ZIxnis_pk6SSAz" }
    ],
    summary_title: "فولدر تحميل الـ Practice Parts للتدريب المباشر",
    summary_url: "https://drive.google.com/drive/folders/1dOrqTikw_D613Q41u_HDWvRGAYDLYHpV?usp=sharing"
  },
  {
    week: "Week 2",
    code: "MDP G121",
    lectures: "Lecture 2: Atomic Structure & Interatomic Bonding",
    slides_url: "https://drive.google.com/file/d/1CJCEFMrqSer9hOn7gX3QFyZAvvxZU-pc/view?usp=drivesdk",
    sheet: "Sheet 1: Atomic Structure",
    sheet_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/12pqBhB9emTEJJ_FOJuADYodRBAR_aR5r/view?usp=drivesdk",
    practice: "حل مسائل شيت 1 ومراجعة نوتس الحضور اللي الدكتور قالها ومش في السلايدات",
    playlists: [
      { title: "سكشن م. هدى — شيت 1", url: "https://youtu.be/Jo-RnOPva2k?si=bwFRLumev2WuQqvJ" },
      { title: "سلايدات السكشن (Tutorial)", url: "https://drive.google.com/file/d/1gyQ0HaX5ldQ7cEXsFLWQETodXqzggJ0R/view?usp=drivesdk" }
    ],
    summary_title: "ملخص المحاضرة (Digital & Handwritten) + نوتس الحضور",
    summary_url: "https://drive.google.com/file/d/1ToJ6RyZkci6O59E6ViwJKagDcCVkryQj/view?usp=drivesdk"
  },

  // ===================== WEEK 3 =====================
  {
    week: "Week 3",
    week_label: "Week 03 • Ch.3",
    code: "GEN G119",
    status_badge: "✅ كويز 3 انتهى (Chapter 3)",
    lectures: "Guide for Quiz 3 | Marketing — Lecture Slides 3 (Chapter 3: Analyzing the Marketing Environment)",
    slides_url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk",
    sheet: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث — 125 سؤال)",
    sheet_url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk",
    solution_label: "Chapter 3 summary",
    practice: "⚡ كويز 3 في المحاضرة يوم الأحد 1 نوفمبر الساعة 8:00 ص (مدرج 3103-414) — 20 سؤال في 5 دقائق من الـ Test Bank • اتدرب على المحاكي التفاعلي!",
    playlists: [
      { title: "🎮 محاكي الـ Test Bank وامتحان كويز 3 التفاعلي (Quiz 3 Simulator)", url: "javascript:openMarketingQuiz3Modal()" }
    ],
    summaries: [
      { title: "Lecture Slides 3 (سلايدات المحاضرة الثالثة — Chapter 3)", url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk" },
      { title: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث المباشر)", url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk" },
      { title: "Chapter 3 summary (ملخص الشابتر الثالث)", url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk" },
      { title: "Chapter 3 summary - translated (ملخص الشابتر الثالث مترجم)", url: "https://drive.google.com/file/d/1LLXzLrGXyjHMc8UMxXnlA_soyr8-AY6l/view?usp=drivesdk" }
    ],
    important_notes: [
      "⚡ كويز 3 ماركتنج (Chapter 3): الأحد 1 نوفمبر 2026 الساعة 8:00 صباحاً داخل المحاضرة بمدرج 3103-414.",
      "⏱️ نظام الكويز والدرجات: نفس نظام ودرجات الكويزات اللي فاتت بالظبط — مدته 5 دقائق فقط، 20 سؤال عشوائي (MCQ + True/False) بالنص من الـ Test Bank.",
      "🎮 نصيحة مهمة: افتح محاكي كويز 3 وحل البنك الكامل (125 سؤال) بالتصحيح الفوري وبعدها جرب تحدي الـ 5 دقائق عشان تضمن السرعة والـ Full Mark!"
    ],
    summary_title: "Chapter 3 summary + Translated Summary + Test Bank CH 3",
    summary_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk"
  },
  {
    week: "Week 3",
    code: "MTH G102",
    lectures: "Weekly Guide for Lecture 3 | Triple Integrals",
    slides_url: "https://drive.google.com/file/d/1WMinLYkB2MufXbRGEIMaWb7RpO-aFcoI/view?usp=drivesdk",
    sheet: "Sheet 3 & Assignment 3",
    sheet_url: "https://drive.google.com/drive/folders/1rSzLpNFrfMowDXk_LmRi6rvEIaj50DfI",
    solution_url: "https://drive.google.com/file/d/1T7Zpi2nwnzpuXCdauxkCZukg9xh5OkfX/view?usp=drivesdk",
    solution_label: "Solved Problems By Dr. Ahmed",
    practice: "فيديوهات الشرح (م. عمار ياسر & م. أحمد المغربي) + فيديوهات زميلكم مهاب لحل الشيت 🤍",
    playlists: [
      { 
        title: "م. عمار ياسر — فيديو تحويلات الـ coordinates", 
        url: "https://youtu.be/ndfc1-8hWuI?si=mTeyC2VR8GjKw6oW" 
      },
      { 
        title: "م. عمار ياسر — Triple integrals", 
        url: "https://youtu.be/GZdX5oC2-ao?si=Hc0YaCaPAz1J8Ck-" 
      },
      { 
        title: "م. عمار ياسر — Triple integrals Applications", 
        url: "https://youtu.be/WKqhfOQqlsc?si=vEq1ZXLXlzCFrEfX",
        note: "⚠️ في الميد الـ Integration داخل لغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش"
      },
      { 
        title: "م. أحمد المغربي — Triple Integrals", 
        url: "https://youtu.be/PCabbIgzCFc?si=oBs-Nsh75EyEnB-f",
        note: "⚠️ هتلاقوا هنا في الـ applications الـ moment of inertia، دي مش معانا"
      },
      { title: "فيديوهات شرح وحل أسئلة الـ Sheet والـ Assignment — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Notes (نوتس وملخصات المحاضرة)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" },
      { title: "Solved Problems By Dr. Ahmed (Triple Integrals)", url: "https://drive.google.com/file/d/1T7Zpi2nwnzpuXCdauxkCZukg9xh5OkfX/view?usp=drivesdk" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "درايف فيديوهات حل الشيت والأسينمنت (زميلكم مهاب 🤍)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    important_notes: [
      "⚠️ تنبيه فيديو م. أحمد المغربي: هتلاقوا هنا في الـ applications جزئية الـ moment of inertia، دي مش معانا.",
      "🎯 بالنسبة للميدتيرم:\n• هيبقى 30 درجة: Linear 15 & Integration 15\n• الـ integration هيبقى كله MCQ وهيبقى لغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش\n• الـ Linear هيبقى كله مقالي أو جزء مقالي وجزء MCQ\n• احتمال يبقى عدد الأسئلة متساوي يعني 5 أسئلة integration قصادها 5 Linear وهكذا (ده مثال)\n• دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub بيبقى خمس أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، بعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك خمس أسئلة جداد كل مرة عشان تمرن نفسك.",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
      "🤍 عشان لو حد عنده مشكلة في حل الـ sheet أو الـ assignment: زميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت وإزاي تتحل على الدرايف وبردو بتنزل على درايف الدفعة مع الحل.. يا ريت تدعوله دعوة حلوة 🤍"
    ],
    summary_title: "Notes + Solved Problems By Dr. Ahmed",
    summary_url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx"
  },
  {
    week: "Week 3",
    code: "EMC G101",
    lectures: "Chapter 2: Kinematics of Rigid Bodies (VR & AR, Constraints & Motion Types)",
    slides_url: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk",
    slides_note: "حتى سلايد 24 فقط",
    lecture_videos: [
      { title: "المحاضرة الرسمية — الجزء الأول", url: "https://youtu.be/271VDK8ocjM?feature=shared" },
      { title: "المحاضرة الرسمية — الجزء الثاني (حتى الدقيقة 07:00 فقط)", url: "https://youtu.be/EC0HXPnV3uQ?si=NTSlVYzk6j9ji5kI" },
      { title: "المحاضرة الرسمية — الجزء الثالث", url: "https://youtu.be/ZbQGqbTudbA?si=FHSYoL3iJPlY4Ttg" }
    ],
    sheet: "Dynamics Sheet 2: Kinematics of Rigid Bodies",
    sheet_url: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk",
    sheet_note: "حل أي مسائل خاصة بـ VR & AR فقط، والباقي لسه مأخدنهوش",
    practice: "سكاشن وتطبيقات المعيدين (شرح Acceleration Relation وحل مسائل الشيت)",
    playlists: [
      { title: "م. أحمد فوزي (ملخص الشابتر كاملاً + حل الشيت)", url: "https://youtu.be/mrLEzczCxpc?si=MAmczw5ZQU4y3Qc8" },
      { title: "م. إنجي (شرح Acceleration Relation)", url: "https://youtu.be/VqL2COYs3yc?si=hZ5VoeohJOYNhmgj" },
      { title: "م. إنجي (تصوير السكشن - حتى الدقيقة 32:00 شرح AR)", url: "https://youtu.be/ySiDSb0gbAo?si=hBQYD6hF8kSEGq2J" },
      { title: "مسائل محلولة Solved Problems على الـ AR من الشيت", url: "https://youtu.be/8vMHDoNCpLk?si=cR-bYSb4cF9vf7kv" }
    ],
    minutes: {
      the: "تيك هوم 2 (THE 2): ينزل رسمياً يوم الجمعة 9 أكتوبر.",
      covered: "Velocity & Acceleration Relation، و Types of Constraints، و Types of Motion.",
      remaining: "الـ IC (Instantaneous Center) والـ Rolling."
    },
    important_notes: [
      "🚫 مفيش كويز الأسبوع الجاي: الكويز غالباً هيكون في الأسبوع السادس.",
      "🎯 الأسبوع القادم إن شاء الله هنخلص Chapter 2 كاملاً.",
      "💡 متقلقوش من لخبطة الأسبوع ده، الدكتور لسه ما خلصش الشابتر، ومشاكلكم واقتراحاتكم محل اهتمام وشغالين عليها، متنسوش تملوا فورم المتابعة وبالتوفيق يا باشمهندسين ❤️🙏"
    ],
    summary_title: "الحل النموذجي لشيت 2 (Model Solution)",
    summary_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk"
  },
  {
    week: "Week 3",
    code: "MDP G121",
    tool: {
      title: "⚡ آلة حاسبة تفاعلية: رسم واستنتاج Miller Indices [uvw] & (hkl)",
      desc: "أداة عملية لحساب ورسم الـ Unit cell والمتجهات والمستويات خطوة بخطوة مع تمثيل SVG حي لمسائل الشيت.",
      description: "أداة عملية لحساب ورسم الـ Unit cell والمتجهات والمستويات خطوة بخطوة مع تمثيل SVG حي لمسائل الشيت.",
      url: "crystal-tool.html",
      link: "crystal-tool.html",
      badge: "Interactive Tool 🛠️"
    },
    lectures: "Lecture 3: Crystal Structure",
    slides_url: "https://drive.google.com/file/d/1MiCum9ETO6BT9InyOzEu1xqT4mmjHl-3/view?usp=drivesdk",
    recordings_url: "https://drive.google.com/drive/folders/1JJXsMCKmnz0ysbthqYHOMoRPzVLgQdN_",
    attendance_notes_url: "https://drive.google.com/file/d/1ZrcZEmi24DKJyH7NvTrgJ11UP-Rh7hK-/view?usp=drivesdk",
    sheet: "Sheet: Crystal Structure",
    sheet_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1yE3S4yvIePQnkyjYJVP12yQcQRYzXVz5/view?usp=drivesdk",
    practice: "سكاشن وتطبيقات م. هدى (سلايد السكشن + فيديوهات الشرح)",
    playlists: [
      { title: "سلايد السكشن (Tutorial Slides)", url: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { title: "سكشن م. هدى — جزء 1", url: "https://youtu.be/jtAnYnw8cyI?si=3Kbjrc_zFtLJIXIy" },
      { title: "سكشن م. هدى — جزء 2", url: "https://youtu.be/MmA4d50-h6E?si=XWDYIO78es-sygIC" }
    ],
    summaries: [
      { title: "1. Tutorial Slides (سلايدات السكشن - أساسي)", url: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { title: "2. كويز السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr" },
      { title: "3. أسينمنت السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP" },
      { title: "ملخص ديجيتال (Digital Summary)", url: "https://drive.google.com/file/d/1Mcap0HK9q-2pebDIXGQchmnIO8IhuAOt/view?usp=drivesdk" },
      { title: "ملخص بخط اليد (Handwritten Summary)", url: "https://drive.google.com/file/d/1sn-VDItU0oWDFHDKZ6vi3yKAIXjPh2Fn/view?usp=drivesdk" }
    ],
    important_notes: [
      "⚡ كويز 1 رسمي (5 درجات): الثلاثاء 20 أكتوبر 2026 بمدرج 7104.",
      "🎯 توجيه المعيد: مفيش أسئلة نظري إن شاء الله — الأسئلة مسائل وتطبيقات شبه اللي اتحلت في السكشن بالظبط.",
      "⚠️ الشيت فيه حاجات مش بتيجي في الامتحان، فالمذاكرة الأساسية تكون من سلايدات السكشن وحل مسائلها + كويز وأسينمنت السنة اللي فاتت.",
      "📋 خطة المذاكرة بالترتيب: 1. سلايدات السكشن (Tutorial Slides) • 2. كويز 2025/2026 • 3. أسينمنت 2025/2026."
    ],
    summary_title: "ملخص ديجيتال + ملخص بخط اليد (Crystal Structure)",
    summary_url: "https://drive.google.com/file/d/1Mcap0HK9q-2pebDIXGQchmnIO8IhuAOt/view?usp=drivesdk"
  },
  {
    week: "Week 3",
    week_label: "Week 03 • Lec 3",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 3: Circuit Analysis Techniques (Nodal, Mesh, Superposition & Thevenin)",
    slides_url: "https://drive.google.com/file/d/1HJUZR3zjcdc59Re0-F4Ksg6it7MZ2JNS/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📕", text: "ملخص ونوتس المحاضرة (Summary & Notes)", url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk" }
    ],
    sheet: "Sheet 3 (طرق تحليل الدوائر) + Reference Questions (من 6 لـ 9) + Assignment 2",
    sheet_url: "https://drive.google.com/file/d/1Kf1F3m-ndFnupprhlhmgabnnSw-rLXHx/view?usp=drivesdk",
    sheet_label: "ملف شيت 3 (Sheet 3)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1cDFS39oP-hmMJ6qhpK071HOWgCjvdJeS/view?usp=drivesdk",
    solution_label: "الحل النموذجي لشيت 3 (Sheet 3 Solution)",
    sheet_note: "أسئلة المرجع المطلوبة من 6 لـ 9 (وبشمهندس عمار ياسر حاللهم بالتفصيل في فيديوهاته) • جزء Norton ملغي ومش هييجي Dependent Source في Thevenin",
    sheet_extra_pills: [
      { ico: "📚", text: "Reference Questions (من 6 لـ 9)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { ico: "📄", text: "ملف Assignment 2", url: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk" },
      { ico: "✅", text: "حل Assignment 2", url: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk", isSolution: true }
    ],
    practice: "شروحات طرق الحل (Nodal, Mesh, Superposition, Thevenin) + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (من فيديو 7 لـ 10)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam", note: "💡 حالل أسئلة الـ Reference من 6 لـ 9 بالتفصيل في الفيديوهات دي" },
      { title: "بلاي ليست م. محمد ماهر (من فيديو 7 لـ 9)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "بلاي ليست م. طارق البغدادي (من فيديو 5 لـ 10)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "Summary and Notes (ملخص ونوتس المحاضرة 3)", url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk" },
      { title: "Sheet 3 (شيت 3 كامل)", url: "https://drive.google.com/file/d/1Kf1F3m-ndFnupprhlhmgabnnSw-rLXHx/view?usp=drivesdk" },
      { title: "Sheet 3 Solution (حل شيت 3)", url: "https://drive.google.com/file/d/1cDFS39oP-hmMJ6qhpK071HOWgCjvdJeS/view?usp=drivesdk" },
      { title: "Reference (المرجع المعتمد)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Questions (من 6 لـ 9)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "ملخص أهم التركات والأفكار", url: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk" }
    ],
    important_notes: [
      "🚫 تنبيهات مهمة جداً للمنهج:\n• جزء Norton ملغي من علينا.\n• مش هييجي Dependent Source في أسئلة Thevenin أو Superposition.",
      "📚 في المحاضرة التالتة حلّينا شيت 3 بالكامل (مرفوع الشيت وحله النموذجي وبلاي ليست حل الشيتات بالكامل)، وفي المرجع علينا الأسئلة من 6 لـ 9 وبشمهندس عمار ياسر حاللهم بالتفصيل في فيديوهاته (من 7 لـ 10) ♥️"
    ],
    summary_title: "Summary & Notes + حل شيت 3 + أسئلة المرجع (6 لـ 9)",
    summary_url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk"
  },

  // ===================== WEEK 4 =====================
  {
    week: "Week 4",
    code: "MTH G102",
    lectures: "Linear Algebra Lec. 1 Guide (Dr. Lucy PDF + مراجعة الـ Matrices)",
    slides_url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY",
    slides_note: "معظم الحاجات اللي اتشرحت تعتبر مراجعة على حاجات قديمة والدكتور منبهة الناس تكون مراجعة القديم بعد كدا",
    sheet: "Sheet 1 (Revision) — Linear Algebra",
    sheet_url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk",
    reference_url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    solution_label: "Section Boards (الـ Boards بتاعت السكشن)",
    sheet_note: "هتلاقوا الشيت مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم ود. سارة هتخلي درجات أعمال السنة على كويزين",
    practice: "ماتيريال مجمع للـ Linear Algebra عشان تعرفوا تقدروا تذاكروا منين (محاضرات وسكاشن من أكتر من دكتور ومعيد + شيتات ونوتس أقسام تانية)",
    playlists: [
      { title: "Lectures & Sections (لينكات محاضرات وسكاشن للمادة من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "فيديوهات شرح وحل أسئلة الشيت والأسينمنت — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Dr. Lucy PDF (Linear Algebra Lec. 1)", url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY" },
      { title: "مراجعة الـ Matrices من د. لوسي (يفضل قريتها قبل المحاضرة)", url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk" },
      { title: "Sheet 1 (Revision)", url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk" },
      { title: "Lectures & Sections (لينكات محاضرات وسكاشن من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "Sheets (Other Departments — شيتات أقسام تانية)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "Notes (Other Departments — نوتس أقسام تانية)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "📘 مراجعة الـ Matrices: بما إن الأسبوع ده بداية الـ Linear Algebra، دكتور لوسي باعتة مراجعة للـ Matrices عشان الناس تفتكر المعلومات.. جزء كبير منها اتاخد في إعدادي ما عدا بعض التفاصيل وهي هتبقى كاتبة إنها هتتشرح خلال المحاضرات إن شاء الله، فيفضل الناس تكون قريتها قبل المحاضرة عشان متبقاش تايهة.",
      "📝 بخصوص Sheet 1 وأعمال السنة: معظم الحاجات اللي اتشرحت تعتبر مراجعة على حاجات قديمة والدكتور منبهة الناس تكون مراجعة القديم بعد كدا.. هتلاقوا الشيت مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم ود. سارة هتخلي درجات أعمال السنة على كويزين.",
      "📚 ماتيريال مجمع للينير: جمعنالكم هنا لينكات محاضرات وسكاشن للمادة من أكتر من دكتور ومعيد في ملف الـ Doc، وكمان فولدرات Sheets و Notes من أقسام تانية عشان تعرفوا تقدروا تذاكروا منين.",
      "📌 حضور السكشن والـ Boards: كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
      "🎯 بالنسبة للميدتيرم:\n• هيبقى 30 درجة: Linear 15 & Integration 15\n• الـ integration هيبقى كله MCQ وهيبقى لغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش\n• الـ Linear هيبقى كله مقالي أو جزء مقالي وجزء MCQ\n• احتمال يبقى عدد الأسئلة متساوي يعني 5 أسئلة integration قصادها 5 Linear وهكذا (ده مثال)\n• دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub بيبقى خمس أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، بعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك خمس أسئلة جداد كل مرة عشان تمرن نفسك."
    ],
    summary_title: "Dr. Lucy PDF + Matrices Revision + ماتيريال اللينير المجمع",
    summary_url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY"
  },
  {
    week: "Week 4",
    code: "EMC G101",
    lectures: "Chapter 2: Kinematics of Rigid Bodies (Complete) — Rolling & Instantaneous Center (IC)",
    slides_url: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk",
    slides_note: "من أول سلايد 25",
    lecture_videos: [
      { title: "المحاضرة الرسمية — جزء 1", url: "https://youtu.be/giQo5Y4eiI0?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 2", url: "https://youtu.be/sp7gcWN7xlQ?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 3", url: "https://youtu.be/RlgPz8shjlk?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 4", url: "https://youtu.be/RIAgLNMOKFA?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 5 (من أول الدقيقة 07:00)", url: "https://youtu.be/EC0HXPnV3uQ?si=NTSlVYzk6j9ji5kI" }
    ],
    sheet: "Dynamics Sheet 2: Kinematics of Rigid Bodies (Full Sheet & Solutions)",
    sheet_url: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk",
    sheet_note: "تم إنهاء جميع موضوعات وتطبيقات الشابتر بالكامل",
    practice: "سكاشن وتطبيقات المعيدين (شرح الـ Rolling و IC وتصوير السكشن وحل الشيت)",
    playlists: [
      { title: "م. أحمد فوزي (ملخص الشابتر كامل + حل الشيت)", url: "https://youtu.be/mrLEzczCxpc?si=MAmczw5ZQU4y3Qc8" },
      { title: "م. إنجي (تصوير السكشن - من الدقيقة 32:00)", url: "https://youtu.be/ySiDSb0gbAo?si=hBQYD6hF8kSEGq2J" },
      { title: "شرح الـ Rolling (م. إنجي)", url: "https://youtu.be/7XZuHoI1fmg?si=if-1aQxsVYGTmCX5" },
      { title: "حل ومسائل على الـ Rolling", url: "https://youtu.be/6LOrpFrexE0?si=-_MRSFBx3G67O0Qu" },
      { title: "شرح الـ Instantaneous Center - IC (م. إنجي)", url: "https://youtu.be/PJJ5JOMR8yY?si=VGRgmuaUWuvBKlvQ" }
    ],
    minutes: {
      covered: "تم إنهاء Chapter 2 بالكامل."
    },
    important_notes: [
      "🎯 كويز الديناميكا بنسبة كبيرة هيكون في الأسبوع السادس إن شاء الله وهيشمل Chapter 1 & 2.",
      "💡 متنسوش تملوا فورم المتابعة عشان نقدر نساعدكم ونشوف المشاكل اللي بتواجهكم.. وبالتوفيق يا باشمهندسين ❤️🙏"
    ],
    summary_title: "الحل النموذجي لشيت 2 (Model Solution)",
    summary_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk"
  },
  {
    week: "Week 4",
    code: "MDP G121",
    status_badge: "⏳ جاري التحديث",
    status_note: "جاري التحديث: حل الشيت والملخصات هينزلوا تباعاً بعد المحاضرة إن شاء الله 🙏❤️",
    lectures: "Lecture 4: Crystal Defects (Imperfections in Solids)",
    slides_url: "https://drive.google.com/file/d/1tEW3eBlGIv5WB_f8Eq4AbLHhYqtzG3KL/view?usp=drivesdk",
    recordings_url: "https://drive.google.com/drive/folders/1anhqoJvjUJDHc12odOCViNQIpcif7r-H",
    sheet: "Sheet: Crystal Structure & Defects (Full Sheet)",
    sheet_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk",
    sheet_note: "⏳ جاري التحديث: حل الشيت والملخصات هينزلوا تباعاً بعد المحاضرة إن شاء الله 🙏❤️",
    practice: "سكاشن وتطبيقات م. هدى (سلايد السكشن + فيديو شرح Crystal Defects)",
    playlists: [
      { title: "سلايد السكشن (Tutorial Slides)", url: "https://drive.google.com/file/d/1OzufpD58SXoC0X4iEtB2aePV-6fa6a6o/view?usp=drivesdk" },
      { title: "سكشن م. هدى — شرح Crystal Defects", url: "https://youtu.be/w23wUdV8MGU?si=2y7HiExW8SfUj4jR" }
    ],
    important_notes: [
      "⚡ كويز 1 ماتيريل: تم الانتهاء منه يوم الثلاثاء 20 أكتوبر بمدرج 7104 (5 درجات).",
      "حل الشيت والملخصات مرفوعة ومتاحة للرجوع إليها في أي وقت 🙏❤️"
    ],
    summary_title: "ملف الشيت الكامل (Full Sheet)",
    summary_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk"
  },
  {
    week: "Week 4",
    week_label: "Week 04 • Lec 4",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 4: Source Transformation, Dependent Sources & Intro to AC",
    slides_url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk",
    slides_note: "في المحاضرة دي الدكتور عدّى على الـ Source Transformation وحل مسألتين، اتكلم نظري في الـ Dependent Sources، وبدأ في الـ AC لحد سلايد 7 بس قبل الـ Phase Shift (مقدمة)",
    minutes: {
      covered: "عدّى على الـ Source Transformation وحل عليها مسألتين • اتكلم على شوية نظري في الـ Dependent Sources • بدأ في الـ AC لحد سلايد 7 قبل الـ Phase Shift (يعتبر مقدمة)."
    },
    sheet: "Sheet 4 (Dependent Sources) + سكشن شيت 4 من المعيد + Reference (سؤال 10) + الكويز بحله",
    sheet_url: "https://drive.google.com/file/d/1Y_FQ1RzwN51ssHnaPCU7yViGOV2P2FF7/view?usp=drivesdk",
    sheet_label: "ملف شيت 4 (Sheet 4)",
    solution_url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk",
    solution_label: "الحل النموذجي لشيت 4 (Sheet 4 Solution)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    sheet_note: "الشيت أسئلة عادية زي شيت 3 بس مدخل فيها الـ Dependent Source • تحديث المعيد: أول سؤالين (1, 2) مش ملغيين ومحلولين في فولدر سكشن شيت 4 • أسئلة 8, 9 ملغية تماماً • أي مسألة فيها Dependent ومطلوب حلها بـ Thevenin أو Superposition ملغية",
    sheet_extra_pills: [
      { ico: "👨‍🏫", text: "سكشن شيت 4 من المعيد (أول سؤالين مش ملغيين)", url: "https://drive.google.com/drive/folders/1O2-pVsZVVebD9Tc0KZaFKMvOWQTStTHQ", isSolution: true },
      { ico: "📚", text: "Reference Question (سؤال 10)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { ico: "⚡", text: "الكويز بحله (مهم تصحح غلطاتك!)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk", isSolution: true },
      { ico: "📂", text: "فولدر الأسايمنتات المجمع بحلهم (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" }
    ],
    practice: "تصوير سكشن الخميس (الشرح + الحل) + فيديوهات م. عمار وم. محمد ماهر وم. طارق البغدادي + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "تصوير سكشن يوم الخميس — فيديو الشرح", url: "https://youtu.be/RdmmDwaq6Rs?si=GRPdzrAFajZybpck" },
      { title: "تصوير سكشن يوم الخميس — فيديو الحل", url: "https://youtu.be/dfmMVzQv7CU?si=AOfOkD4OiLI9Olqw" },
      { title: "بلاي ليست م. عمار ياسر (فيديو 11 + فيديو 12 لحد الدقيقة 9)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam", note: "💡 م. عمار حالل سؤال 10 بتاع الريفرنس في فيديو 11، وفيديو 12 معانا لحد الدقيقة 9 بس" },
      { title: "بلاي ليست م. محمد ماهر", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "بلاي ليست م. طارق البغدادي (فيديو 12)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "بلاي ليست لحل الشيتات بالكامل (All Sheets Solution)", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "Sheet 4 (شيت 4 — Dependent Sources)", url: "https://drive.google.com/file/d/1Y_FQ1RzwN51ssHnaPCU7yViGOV2P2FF7/view?usp=drivesdk" },
      { title: "Sheet 4 Solution (حل شيت 4)", url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk" },
      { title: "سكشن شيت 4 من المعيد (أول سؤالين مش ملغيين)", url: "https://drive.google.com/drive/folders/1O2-pVsZVVebD9Tc0KZaFKMvOWQTStTHQ" },
      { title: "الكويز بحله (مهم جداً تعرف غلطاتك وتصححها ♥)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk" },
      { title: "Reference Question 10 (حله م. عمار في فيديو 11)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "فولدر الأسايمنتات المجمع بحلهم (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" },
      { title: "أسايمنت 3 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "أسايمنت 4 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "كويزات وميدات سابقة من قسم كهرباء", url: "https://drive.google.com/drive/folders/1fouTNz6FgVSRZiIz61iDARn_pIRdVxW_" }
    ],
    important_notes: [
      "📌 ركز أوي في تفاصيل شيت 4 والملغي:\n• الشيت أسئلة عادية زي اللي في شيت 3 بالظبط بس مدخل فيها الـ Dependent Source (وكان آخر شيت داخل في الميد).\n• ✅ تعديل مهم بخصوص السؤالين 1 و 2: في الأول كنا معتبرينهم ملغيين مؤقتاً عشان متشرحوش في المحاضرة، بس المعيد شرحهم ونزلهم في «سكشن شيت 4» وأكد إن أول سؤالين مش ملغيين!\n• 🚫 الأسئلة 8 و 9 في شيت 4 ملغية من المنهج تماماً.\n• 🚫 جزء Norton ملغي من المنهج.\n• 🚫 الأسئلة اللي فيها Dependent Source وطالب تحلها بـ Thevenin أو Superposition ملغية (مش بيجي Dependent Source في Thevenin).",
      "⚡ الكويز بحله مرفوع فوق: مهم جداً تفتحه وتعرف غلطاتك كانت فين وتصححها بإيدك ♥️",
      "😂 تنبيه الأسايمنتات (للناس اللي كانت بتنقل): الأسايمنتات كلها بحلهم مرفوعين في الفولدر المجمع، واللي بيحلهم بإيده بيعرف يحل في الامتحانات كويس جداً!"
    ],
    summary_title: "شيت 4 بحله + سكشن شيت 4 من المعيد + الكويز بحله",
    summary_url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk"
  },
  // ===================== WEEK 5 =====================
  {
    week: "Week 5",
    code: "MTH G102",
    lectures: "Linear Algebra Lec. 2 Guide: Vector Spaces & Subspaces",
    slides_url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk",
    slides_note: "Lecture PDF (Dr. Lucy) + محتوى الميد هو أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes",
    sheet: "Assignment 2 (Vector Spaces & Subspaces)",
    sheet_url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    solution_label: "Section Boards (الـ Boards بتاعت السكشن)",
    sheet_note: "علينا فيه الأسئلة دي في الأسبوع ده: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24 | ⚠️ أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش",
    practice: "نوتس الأقسام التانية (د. أحمد عصام ود. نبيلة) + الماتيريال المجمع للينير وفيديوهات حل الشيت 🤍",
    playlists: [
      { title: "Dr. Ahmed Essam Notes (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "Dr. Nabila Notes (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "Lectures & Sections (لينكات محاضرات وسكاشن للمادة من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "فيديوهات شرح وحل أسئلة الشيت والأسينمنت — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Lecture PDF — Dr. Lucy (Lec. 2: Vector Spaces & Subspaces)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
      { title: "Assignment 2 (Vector Spaces & Subspaces — المطلوب: 1-11, 16ii, 19-24)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
      { title: "Notes (Other Departments) — Dr. Ahmed Essam (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "Notes (Other Departments) — Dr. Nabila (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "Sheets (Other Departments — شيتات أقسام تانية)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "Notes (Other Departments — نوتس أقسام تانية عامة)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "📝 الأسئلة اللي علينا في Assignment 2 في الأسبوع ده:\n• من 1 لـ 11\n• سؤال 16(ii)\n• من 19 لـ 24\n⚠️ أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش.",
      "🚨 ملحوظة مهمة جداً: د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة! الشغل ده اللي هو الـ assignment اللي بيتبعت ومذاكرتك للمادة، وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة.. فضروري الناس تحل والإجابات هتنزل قريباً إن شاء الله ❤️",
      "🎯 محتوى الميد (مهم جداً): محتوى الميد هو أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes! (والميد من 30 درجة: Linear 15 مقالي أو جزء مقالي وجزء MCQ + Integration 15 كله MCQ لغاية الـ Triple Integrals قبل الـ applications في مستوى الـ practice quiz اللي على LectraHub).",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن بتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد."
    ],
    summary_title: "Dr. Lucy Lec. 2 PDF + Notes (Dr. Ahmed Essam & Dr. Nabila)",
    summary_url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk"
  },
  {
    week: "Week 5",
    week_label: "Week 05 • Lec 5",
    code: "EPE G113",
    status_badge: "⚡ محاضرة ما قبل الميدتيرم (AC Part 1)",
    lectures: "Study Guide for Lecture 5: AC Circuits Analysis — Part 1 (The Lecture Before Midterm)",
    slides_url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk",
    slides_note: "سلايدات الـ AC (المحاضرة اللي كانت قبل الميدتيرم على طول)",
    sheet: "AC Sheet (Sheet 5 — لحد سؤال 17 / Until Question 17) + Reference (سؤال 11)",
    sheet_url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk",
    sheet_label: "شيت الـ AC (Sheet 5)",
    solution_url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk",
    solution_label: "Sheet 5 Solution Part 1 (لحد سؤال 17)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    sheet_note: "المطلوب من شيت الـ AC على المحاضرة دي لحد سؤال 17 بس (Until Question 17) + سؤال رقم 11 من الـ Reference",
    sheet_extra_pills: [
      { ico: "📚", text: "Reference Question (سؤال 11)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" }
    ],
    practice: "فيديو 12 عند م. عمار ياسر وفيديو 12 عند م. محمد ماهر + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (فيديو 12)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "بلاي ليست م. محمد ماهر (فيديو 12)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "بلاي ليست لحل الشيتات بالكامل (All Sheets Solutions)", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "بلاي ليست م. طارق البغدادي", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" }
    ],
    summaries: [
      { title: "Lecture 5 Slides (سلايدات الـ AC)", url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk" },
      { title: "AC Sheet — Sheet 5 (لحد سؤال 17)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "Sheet 5 Solution Part 1 (حل شيت 5 لحد سؤال 17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk" },
      { title: "Reference (المرجع المعتمد)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Question 11 (سؤال 11 في المرجع)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" }
    ],
    important_notes: [
      "⚡ دي المحاضرة الخامسة (اللي كانت قبل الميدتيرم) وفيها تأسيس وتطبيقات الـ AC والـ Phasors.",
      "📝 في شيت الـ AC (Sheet 5) هتحل لحد سؤال 17 بس على المحاضرة دي، وحلهم مرفوع في ملف Sheet 5 Solution Part 1، ومعاك سؤال رقم 11 في أسئلة الريفرنس ♥️"
    ],
    summary_title: "Sheet 5 Solution Part 1 (لحد سؤال 17) + Reference Q11",
    summary_url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk"
  },
  // ===================== WEEK 6 =====================
  {
    week: "Week 6",
    week_label: "Week 06 • Ch.3",
    code: "GEN G119",
    status_badge: "✅ كويز 3 انتهى (Chapter 3)",
    lectures: "Guide for Quiz 3 | Marketing — Lecture Slides 3 (Chapter 3: Analyzing the Marketing Environment)",
    slides_url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk",
    sheet: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث — 125 سؤال)",
    sheet_url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk",
    solution_label: "Chapter 3 summary",
    practice: "⚡ كويز 3 في المحاضرة يوم الأحد 1 نوفمبر الساعة 8:00 ص (مدرج 3103-414) — 20 سؤال في 5 دقائق من الـ Test Bank • اتدرب على المحاكي التفاعلي!",
    playlists: [
      { title: "🎮 محاكي الـ Test Bank وامتحان كويز 3 التفاعلي (Quiz 3 Simulator)", url: "javascript:openMarketingQuiz3Modal()" }
    ],
    summaries: [
      { title: "Lecture Slides 3 (سلايدات المحاضرة الثالثة — Chapter 3)", url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk" },
      { title: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث المباشر)", url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk" },
      { title: "Chapter 3 summary (ملخص الشابتر الثالث)", url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk" },
      { title: "Chapter 3 summary - translated (ملخص الشابتر الثالث مترجم)", url: "https://drive.google.com/file/d/1LLXzLrGXyjHMc8UMxXnlA_soyr8-AY6l/view?usp=drivesdk" }
    ],
    important_notes: [
      "⚡ كويز 3 ماركتنج (Chapter 3): الأحد 1 نوفمبر 2026 الساعة 8:00 صباحاً داخل المحاضرة بمدرج 3103-414.",
      "⏱️ نظام الكويز والدرجات: نفس نظام ودرجات الكويزات اللي فاتت بالظبط — مدته 5 دقائق فقط، 20 سؤال عشوائي (MCQ + True/False) بالنص من الـ Test Bank.",
      "🎮 نصيحة مهمة: افتح محاكي كويز 3 وحل البنك الكامل (125 سؤال) بالتصحيح الفوري وبعدها جرب تحدي الـ 5 دقائق عشان تضمن السرعة والـ Full Mark!"
    ],
    summary_title: "Chapter 3 summary + Translated Summary + Test Bank CH 3",
    summary_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk"
  },
  {
    week: "Week 6",
    week_label: "Week 06 • Lec 6 & 7",
    code: "EPE G113",
    status_badge: "🔥 أحدث جايد • المحاضرة 6 و 7 (Power & Power Correction)",
    lectures: "Study Guide for Lecture 6 & 7: AC Power Analysis & Power Factor Correction",
    slides_url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk",
    slides_note: "سلايدات جزء الباور والباور كوريكشن (Power & Power Factor Correction) • وفي المرجع شرح شابتر 9 و 10 و 11",
    recordings_url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing",
    lecture_extra_pills: [
      { ico: "📖", text: "المرجع (شابتر 9، 10، 11)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" }
    ],
    minutes: {
      covered: "خلصنا جزء الـ Power والـ Power Factor Correction (شابتر 9 و 10 و 11 في المرجع)، وبكدا خلصنا شيت الـ AC كله ما عدا الـ 3-Phase.",
      remaining: "لسه فاضل جزء الـ 3-Phase في شيت الـ AC."
    },
    sheet: "AC Sheet (كامل ما عدا الـ 3-Phase) + Reference (12، 13، 14، 15) + أسايمنت 3 و 4 المعدلين",
    sheet_url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk",
    sheet_label: "شيت الـ AC كامل (ما عدا الـ 3-Phase)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
    solution_label: "أسئلة المرجع (12، 13، 14، 15)",
    sheet_note: "خلصنا شيت الـ AC كله ولسه فاضل بس الـ 3-Phase • وأسايمنت 3 و 4 اتعدلوا واتشالت منهم الأسئلة الملغية واتسلموا مع بعض الخميس 26/11 (+ تسليم أسايمنت 2 للي مسلمهوش)",
    sheet_extra_pills: [
      { ico: "✅", text: "Sheet 5 Solution Part 1 (لحد س17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk", isSolution: true },
      { ico: "📂", text: "أسايمنت 3 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz", isSolution: true },
      { ico: "📂", text: "أسايمنت 4 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF", isSolution: true },
      { ico: "📁", text: "فولدر الأسايمنتات المجمع (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" }
    ],
    practice: "فيديوهات م. عمار ياسر (14 لـ 17) وم. محمد ماهر (الفيديو قبل الأخير + الأخير) + م. طارق البغدادي وم. عبدالرحمن فرغلي وحل الشيتات",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (الفيديوهات 14، 15، 16، 17)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "بلاي ليست م. محمد ماهر (الفيديو قبل الأخير + الفيديو الأخير)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy", note: "🔥 الفيديو قبل الأخير حل وشرح فيه Nodal و Mesh وخلافه في الـ AC + الفيديو الأخير للباور" },
      { title: "بلاي ليست م. طارق البغدادي", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "سلايدات جزء الباور والباور كوريكشن (Lec 6 & 7 Slides)", url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk" },
      { title: "🎙️ تسجيل المحاضرة (ادعوا لزميلنا اللي سجل 🤍)", url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing" },
      { title: "AC Sheet (خلصناه كله ولسه فاضل الـ 3-Phase)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "Reference (شرح شابتر 9، 10، 11)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Questions (الأسئلة 12، 13، 14، 15)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "أسايمنت 3 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "أسايمنت 4 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "ملف أسايمنت 3 الأصلي", url: "https://drive.google.com/file/d/1leO3IASDQ5FL65O4pXGup_FPs3Q-OGlu/view?usp=drivesdk" },
      { title: "حل أسايمنت 3 الأصلي", url: "https://drive.google.com/file/d/1Po_ONatF8gXfvUnaeBuuKuWXAe4j0Xjb/view?usp=drivesdk" }
    ],
    important_notes: [
      "🎙️ تسجيل المحاضرة موجود فوق في قسم المحاضرة وتحت في اللينكات — ياريت كلنا ندعي لزميلنا اللي سجلها دعوة حلوة 🤍",
      "📘 محتوى المحاضرة 6 و 7: سلايدات جزء الباور والباور كوريكشن (Power & Power Factor Correction)، وموجود شرحها في المرجع في شابتر 9 و 10 و 11، وأسئلة الريفرنس اللي علينا هي (12، 13، 14، 15).",
      "📝 موقف شيت الـ AC والسكاشن:\n• خلصنا شيت الـ AC كله، ولسه فاضل بس جزء الـ 3-Phase.\n• محتوى السكشن على محاضرة الـ AC اللي اتشرحت قبل الميد وعلى محاضرة الأسبوع ده إن شاء الله.",
      "🚨 خلاصة تعديلات الأسايمنتات (3 و 4):\n• أسايمنت 4 مش ملغي! اتجمع تسليم أسايمنت 3 وأسايمنت 4 مع بعض يوم الخميس 26/11 (+ تسليم أسايمنت 2 للناس اللي مسلمتهوش).\n• كان فيه أسئلة ملغية مش علينا الدكتور كان حاططها في الأسايمنتات، فاتعدلت الأسايمنتات واتشالت الأسئلة الملغية منها — ذاكر وحل من فولدرات (أسايمنت 3 بحله المعدل) و(أسايمنت 4 بحله المعدل) المرفوعين فوق ♥️"
    ],
    summary_title: "سلايدات الباور والباور كوريكشن + تسجيل المحاضرة + أسايمنت 3 و 4 المعدلين",
    summary_url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk"
  },
  // ===================== WEEK 7 (CHAPTER 4 MARKETING) =====================
  {
    week: "Week 7",
    week_label: "Week 07 • Ch.4",
    code: "GEN G119",
    status_badge: "✅ Chapter 4 — تم الانتهاء من كويز 4",
    lectures: "Lecture Slides 4 (Chapter 4: Managing Marketing Information to Gain Customer Insights)",
    slides_url: "https://drive.google.com/file/d/1svHYllhlA_s2X-DrXVnPsLX9pL250n5c/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📄", text: "ملخص الشابتر الرابع (Chapter 4 Summary)", url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk" }
    ],
    sheet: "Test Bank CH 4 (بنك أسئلة الشابتر الرابع — 125 سؤال موضوعي)",
    sheet_url: "https://drive.google.com/file/d/1G-WyQeFmG1soSZ-W-EFUNfJRiJRA7mgF/view?usp=drivesdk",
    sheet_label: "ملف Test Bank CH 4",
    solution_url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk",
    solution_label: "Chapter 4 Summary (الملخص)",
    sheet_note: "شامل الـ 125 سؤال الموضوعي (100 MCQ + 25 True/False) في الـ Test Bank بتاع شابتر 4.",
    practice: "تدريب ومراجعة على بنك أسئلة Chapter 4 من خلال المحاكي التفاعلي.",
    playlists: [
      { title: "🎮 محاكي Test Bank الماركتنج التفاعلي (Chapter 4 — 125 سؤال)", url: "javascript:openMarketingQuiz4Modal()", note: "متاح بوضع التدريب بالتصحيح الفوري أو نموذج اختبار سريع." }
    ],
    summaries: [
      { title: "Lecture Slides 4 (سلايدات المحاضرة الرابعة — Chapter 4)", url: "https://drive.google.com/file/d/1svHYllhlA_s2X-DrXVnPsLX9pL250n5c/view?usp=drivesdk" },
      { title: "Test Bank CH 4 (بنك أسئلة الشابتر الرابع المباشر)", url: "https://drive.google.com/file/d/1G-WyQeFmG1soSZ-W-EFUNfJRiJRA7mgF/view?usp=drivesdk" },
      { title: "Chapter 4 Summary (ملخص الشابتر الرابع)", url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk" }
    ],
    important_notes: [
      "📘 محتوى Chapter 4: Managing Marketing Information to Gain Customer Insights (MIS، Internal Databases، Marketing Intelligence، Primary vs Secondary Data، Exploratory / Descriptive / Causal Research، CRM).",
      "🎯 للمراجعة في أي وقت: تقدر تفتح الملخص والسلايدز، أو تتدرب على الـ 125 سؤال في المحاكي التفاعلي بالتصحيح الفوري."
    ],
    summary_title: "Chapter 4 Summary + Test Bank CH 4 + Lecture Slides 4",
    summary_url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk"
  }
];

// مواعيد امتحانات الـ Take-Home لمادة الديناميكا (THE 2 يبدأ 9 أكتوبر)
const DYNAMICS_THE_EXAMS = [
  { no: 1, name: "P200", start: "2026-09-25T19:00:00", deadline: "2026-10-09T19:00:00", examSheet: "https://drive.google.com/file/d/1G7wTSWQLSn8PGk4c76svzkVSXQMhf2Mk" },
  { no: 2, name: "P135", start: "2026-10-09T19:00:00", deadline: "2026-10-16T19:00:00", examSheet: "https://drive.google.com/file/d/1oKKepdc3UJwztVRZI78XUFI7ozdit_S6" },
  { no: 3, name: "P106", start: "2026-10-16T19:00:00", deadline: "2026-10-23T19:00:00", examSheet: "https://drive.google.com/file/d/1sQ8z2c6KSWZL3fqcDahuhjJZzS0WMLdZ" },
  { no: 4, name: "P137v", start: "2026-10-23T19:00:00", deadline: "2026-10-30T19:00:00", examSheet: "https://drive.google.com/file/d/12uXkipt3rKvCEDTyhkvf4JctloCF516X" },
  { no: 5, name: "P305", start: "2026-10-30T19:00:00", deadline: "2026-11-06T19:00:00", examSheet: "https://drive.google.com/file/d/18pbuDHPOQJafJeRllipa_LITQrvNGRNL" },
  { no: 6, name: "P3501v", start: "2026-11-06T19:00:00", deadline: "2026-11-20T19:00:00", examSheet: "https://drive.google.com/file/d/15W7Yzak8s7pk9nwh5ZJAVyqOjC-_HDOR" },
  { no: 7, name: "P356v", start: "2026-11-20T19:00:00", deadline: "2026-11-27T19:00:00", examSheet: "https://drive.google.com/file/d/1q6bJ5m6JnebbxDBhDU5GOIK1babvcP2A" },
  { no: 8, name: "P325v", start: "2026-11-27T19:00:00", deadline: "2026-12-04T19:00:00", examSheet: "https://drive.google.com/file/d/1e5oGzzi4uTT4oay7hhHB0bP-yjmZhaoq" },
  { no: 9, name: "P464", start: "2026-12-04T19:00:00", deadline: "2026-12-11T19:00:00", examSheet: "https://drive.google.com/file/d/1pIlU32osszyhQyhqZklv1Xal9PsvwEMd" }
];

const dynamicsRoadmap = [
  {
    week: 1,
    date: "Sep 20 - Sep 24",
    title: "Intro + Ch1: CG & MOI",
    topic: "مقدمة + مركز الثقل وعزم القصور الذاتي (Center of Gravity & Moment of Inertia)",
    slides: "Slides 1 → End",
    status: "completed"
  },
  {
    week: 2,
    date: "Sep 27 - Oct 01",
    title: "Ch2: Kinematics of Rigid Bodies (Part 1)",
    topic: "كينماتيكا الأجسام الجاسئة (Kinematics)",
    slides: "Slides 1 → 33",
    status: "completed"
  },
  {
    week: 3,
    date: "Oct 04 - Oct 08",
    title: "Ch2: Types of R.B Motions & Instantaneous Center",
    topic: "أنواع حركة الجسم الجاسئ + أمثلة (2Ex06, 2Ex15, 2Ex17, 2Ex20) + Rolling & IC",
    slides: "Slides 1 → 24",
    status: "completed"
  },
  {
    week: 4,
    date: "Oct 11 - Oct 15",
    title: "Ch2: Kinematics of Rigid Bodies (Part 2 — Complete)",
    topic: "إنهاء Chapter 2 بالكامل (Rolling & Instantaneous Center - IC وتطبيقاتها)",
    slides: "Slides 25 → End",
    status: "completed"
  },
  {
    week: 5,
    date: "Oct 18 - Oct 22",
    title: "Ch3: Kinetics of Rigid Bodies - Equations of Motion (Part 1)",
    topic: "كيناتيكا الأجسام الجاسئة: معادلات الحركة",
    slides: "Slides 1 → 14",
    status: "upcoming"
  },
  {
    week: 6,
    date: "Oct 25 - Oct 29",
    title: "Ch3: Kinetics of Rigid Bodies (Part 2)",
    topic: "تكملة معادلات الحركة وتطبيقاتها",
    slides: "Slides 15 → End",
    status: "upcoming"
  },
  {
    week: 7,
    date: "Nov 01 - Nov 05",
    title: "Mid-Term Exam",
    topic: "امتحان نصف الترم (Mid-Term)",
    slides: "Ch1 + Ch2 + Ch3",
    status: "upcoming",
    badge: "Midterm"
  },
  {
    week: 8,
    date: "Nov 08 - Nov 12",
    title: "Ch3: Kinetics (Continued)",
    topic: "تكملة الكيناتيكا وحل التمارين",
    slides: "Slides 15 → End",
    status: "upcoming"
  },
  {
    week: 9,
    date: "Nov 15 - Nov 19",
    title: "Ch4: Work & Energy (Part 1)",
    topic: "مبدأ الشغل والطاقة للأجسام الجاسئة",
    slides: "Slides 1 → 16",
    status: "upcoming"
  },
  {
    week: 10,
    date: "Nov 22 - Nov 26",
    title: "Ch4: Work & Energy (Part 2)",
    topic: "تكملة الشغل والطاقة وحفظ الطاقة",
    slides: "Slides 17 → End",
    status: "upcoming"
  },
  {
    week: 11,
    date: "Nov 29 - Dec 03",
    title: "Ch5: Vibrations & Oscillations (Part 1)",
    topic: "الاهتزازات الميكانيكية",
    slides: "Slides 1 → 9",
    status: "upcoming"
  },
  {
    week: 12,
    date: "Dec 06 - Dec 10",
    title: "Ch5: Vibrations & Oscillations (Part 2)",
    topic: "تطبيقات وحل مسائل الاهتزازات",
    slides: "Slides 1 → 9",
    status: "upcoming"
  },
  {
    week: 13,
    date: "Dec 13 - Dec 17",
    title: "General Revision",
    topic: "مراجعة شاملة وحل امتحانات سابقة",
    slides: "All Chapters",
    status: "upcoming"
  },
  {
    week: 14,
    date: "Dec 20 - Dec 24",
    title: "Final Revision",
    topic: "مراجعة نهائية",
    slides: "All Chapters",
    status: "upcoming"
  },
  {
    week: 15,
    date: "Dec 27 - Dec 31",
    title: "Final Exams Period",
    topic: "الامتحانات النهائية",
    slides: "-",
    status: "upcoming",
    badge: "Finals"
  },
  {
    week: 16,
    date: "Jan 03 - Jan 07",
    title: "Final Exams Period",
    topic: "الامتحانات النهائية",
    slides: "-",
    status: "upcoming",
    badge: "Finals"
  }
];

let DYNAMICS_ROADMAP_STEPS = dynamicsRoadmap;

const MATERIALS_ROADMAP_STEPS = [
  { week: 1, date: "Sep 21", lecture: "Introduction", tut: "Tutorial", lab: null },
  { week: 2, date: "Sep 28", lecture: "Atomic Structure & Interatomic Bonding", tut: "Interatomic Bonding (Tut)", lab: null },
  { week: 3, date: "Oct 5", lecture: "Crystal Structures-1", tut: "Crystal Structures-1 (Tut)", lab: null },
  { week: 4, date: "Oct 12", lecture: "Crystal Structures-2", tut: "Crystal Structures-2 (Tut)", lab: null },
  { week: 5, date: "Oct 19", lecture: "Imperfections in Solids (Quiz + Assign)", tut: "Imperfections in Solids (Tut)", lab: null },
  { week: 6, date: "Oct 26", lecture: "Mechanical Properties-1", tut: "Mechanical Properties-1 (Tut)", lab: "Tension test (Lab)" },
  { week: 7, date: "Nov 2", lecture: "Mechanical Properties-2", tut: "Mechanical Properties-2 (Tut)", lab: "Tension test (Lab)" },
  { week: 8, date: "Nov 9", lecture: "⚡ Midterm Exam", tut: "Midterm Exam Week", lab: null, isMidterm: true },
  { week: 9, date: "Nov 16", lecture: "Diffusion", tut: "Diffusion (Tut)", lab: null },
  { week: 10, date: "Nov 23", lecture: "Strengthening Mechanisms-1", tut: "—", lab: "Compression / Hardness test (Lab)" },
  { week: 11, date: "Nov 30", lecture: "Strengthening Mechanisms-2", tut: "Strengthening (Tut)", lab: null },
  { week: 12, date: "Dec 7", lecture: "Phase Diagrams", tut: "Phase Diagrams-1 (Tut)", lab: null },
  { week: 13, date: "Dec 14", lecture: "Iron-Carbon Diagram", tut: "Phase Diagrams-2 (Tut)", lab: "Microstructure (Lab)" },
  { week: 14, date: "Dec 21", lecture: "Classification of Ferrous alloys", tut: "Revision", lab: null },
  { week: 15, date: "Dec 28", lecture: "Revision", tut: "Revision", lab: null }
];

// ==========================================================================
// SolidWorks Studio & CAD Hub Data (MDP G111)
// ==========================================================================
const SOLIDWORKS_HUB_DATA = [
  {
    id: "sheet-1",
    sheetNum: "Sheet 1",
    title: "Pulley Bracket",
    tagline: "نمذجة البارت وتجهيز الرسم الهندسي",
    badge: "Part Modeling",
    color: "#10b981",
    pdfs: [
      {
        title: "رسمة الشيت 1",
        url: "https://drive.google.com/file/d/1pjyI0ESPcPPmE-Bl9PrXxAl1HUjSTjnF/view?usp=drivesdk"
      },
      {
        title: "رسمة الشيت 2",
        url: "https://drive.google.com/file/d/1_TqAKRwWpLTeoBjRP3U_DHiYB8kYwi2i/view?usp=drivesdk"
      }
    ],
    videos: [
      {
        title: "شرح نمذجة البارت (Pulley Bracket Modeling)",
        url: "https://youtu.be/VLVvU0LWBZQ?si=gQ0OFEv1XpZl2R8c"
      },
      {
        title: "سيكشن Pulley Bracket (رسم وتجميع البارت)",
        url: "https://youtu.be/4FEoVuc008I?si=52u5KRwbj4kuBA1j"
      }
    ]
  },
  {
    id: "sheet-2",
    sheetNum: "Sheet 2",
    title: "Clamping Device",
    tagline: "رسم البارتات وتجميعة الأجزاء واللوحات",
    badge: "Assembly & Drawing",
    color: "#06b6d4",
    pdfs: [
      {
        title: "شيت وتجميعة Clamping Device",
        url: "https://drive.google.com/file/d/1ZHvG1S5z1ZU7AKcmi1Wz6jeaeXCVmU5W/view?usp=drivesdk"
      }
    ],
    videos: [
      {
        title: "الشرح الكامل (Parts + Assembly + Drawing)",
        url: "https://youtu.be/Q3Eh8XHYCrY?si=QX_ioIozTn9tT8zY"
      }
    ]
  },
  {
    id: "sheet-3",
    sheetNum: "Sheet 3",
    title: "Drafting & Exercises",
    tagline: "تمارين الرسم والمساقط والقطاعات الإضافية",
    badge: "Drafting & Practice",
    color: "#8b5cf6",
    pdfs: [
      {
        title: "ملف التمارين 1",
        url: "https://drive.google.com/file/d/182v4K8ZNm70O6eacghqa1ryqRNjtXGIc/view?usp=drivesdk"
      },
      {
        title: "ملف التمارين 2",
        url: "https://drive.google.com/file/d/14TfKKytRWbhTqUn5o1B9DZoYT2H_HBTK/view?usp=drivesdk"
      },
      {
        title: "ملف التمارين 3",
        url: "https://drive.google.com/file/d/1_9D8ZUG1poOHTjLGq6LiiqtkZ8QBqXo3/view?usp=drivesdk"
      }
    ],
    videos: []
  },
  {
    id: "sheet-4",
    sheetNum: "Sheet 4",
    title: "Screw Jack Support & Midterm Prep",
    tagline: "مشروع الـ Screw Jack ومراجعة الميدتيرم الشاملة",
    badge: "Exam & Project 🎯",
    color: "#f59e0b",
    isFeatured: true,
    pdfs: [
      {
        title: "شيت Screw Jack Support",
        url: "https://drive.google.com/file/d/18GJoC6KglfJuLENv1HIFfa0ZdhowgfXd/view?usp=drivesdk"
      }
    ],
    videos: [
      {
        title: "Part 1: Parts Modeling",
        url: "https://youtu.be/bzLBQT-f8Yw?si=Ta1sEorvzghMDnxg"
      },
      {
        title: "Part 2: Assembly",
        url: "https://youtu.be/tbj3Tm2vBL4?si=xKgtG9-Ftl2tgl6D"
      },
      {
        title: "Part 3: Drawing & Sections",
        url: "https://youtu.be/we7FtlOofTU?si=4xEVRel3c8fm7PWf"
      },
      {
        title: "⭐ نصائح وطريقة امتحان الميدتيرم",
        url: "https://youtu.be/fa5p6_O0EE4?si=dWPvqLzO9pB95F1h",
        isSpecial: true
      }
    ]
  }
];
const CAD_HUB_DATA = SOLIDWORKS_HUB_DATA;

const COURSE_CUSTOM_LINKS = {
  "EMC G101": {
    title: "⚡ روابط ومصادر د. سمير هديمة المعتمدة",
    desc: "جميع الروابط، الفورمز، درايف المحاضرات، وشيتات المتابعة المعتمدة لمادة الديناميكا (Plane Dynamics 100) لدفعة 30 ❤️",
    sheets: [
      { title: "📁 فولدر درايف دكتور سمير الرسمي للمادة", url: "https://drive.google.com/drive/folders/1n9oTRCo6iE-k-MLe4rCGgVSnjuwtG1h_" },
      { title: "📚 فولدر محاضرات الـ PDF وشيتات التمارين", url: "https://drive.google.com/drive/folders/1fbGTWzv6phQayo0PzQAxfRg7v1kyk5_Y" },
      { title: "📝 رابط تسجيل بيانات أعمال السنة (فورم الموقع الرسمي)", url: "https://sites.google.com/eng.cu.edu.eg/planedynamics100" },
      { title: "📨 فورم طلب إعادة إرسال الامتحانات (THE) بأي وقت", url: "https://docs.google.com/forms/d/1DShk2ahQ0otap45Flo6RJbmlKzP4ScgKMfFRXnBAmO8/viewform?edit_requested=true" },
      { title: "📊 شيت متابعة أعمال السنة والدرجات الرسمية", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo" },
      { title: "📅 جدول ومواعيد المحاضرات بالتفصيل", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo/edit#gid=807310814" },
      { title: "❓ شيت الأسئلة والاستفسارات الخاصة بالكورس", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo/edit#gid=1442330133" },
      { title: "📋 شيت الإكسيل المجمع لكل روابط الكورس", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo/edit#gid=534482259" }
    ],
    social: [
      { title: "👥 جروب الفيسبوك الرسمي للمادة (MECN100)", url: "https://www.facebook.com/groups/138903046461531/" }
    ],
    videos: [
      { title: "🎬 شرح محاضرات الديناميكا يوتيوب — د. سمير هديمه", url: "https://www.youtube.com/playlist?list=PLYbUaz7Vj6gQPsCYu-Tao-RDAZQ3z_vEh" },
      { title: "🎬 فيديوهات سكاشن وتمارين — م. أحمد فوزي", url: "https://youtu.be/nDf__oCzpK8?t=0" },
      { title: "🎬 شرح سكاشن وحل مسائل — م. إنجي عبد الهادي", url: "https://www.youtube.com/playlist?list=PLSRWGfn5iCH9hwKUQfbIjGAFyruE6IsCA" }
    ]
  },
  "MTH G102": {
    title: "📐 كل روابط وماتيريال الـ Linear Algebra & Integration",
    desc: "تجميعة شاملة لكل ملفات المحاضرات، الشيتات، سبورات السكشن، الماتيريال المجمع، وفيديوهات الشرح وحل الشيتات لمادة الماث (MTH G102) ❤️",
    sheetsTitle: "📚 ملفات المحاضرات والشيتات والسبورات (Linear & Integration)",
    sheets: [
      { title: "📁 درايف الدفعة الرئيسي لمادة الماث", url: "https://drive.google.com/drive/folders/1MVpos5NHkVElYILFX3dTQv4s0fFBmdzD" },
      { title: "📋 Section Boards (الـ Boards بتاعت السكشن كل أسبوع — د. سارة)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "📄 مراجعة الـ Matrices من د. لوسي (مهم تتقري قبل المحاضرة)", url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk" },
      { title: "📘 Linear Algebra Lec. 1 — Dr. Lucy PDF", url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY" },
      { title: "📝 Linear Algebra Sheet 1 (Revision — مش هيتسلم)", url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk" },
      { title: "📘 Linear Algebra Lec. 2 — Vector Spaces & Subspaces (Dr. Lucy)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
      { title: "📝 Assignment 2 — Vector Spaces (المطلوب: 1-11، 16ii، 19-24)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
      { title: "📒 Notes د. أحمد عصام (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "📒 Notes د. نبيلة (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "📚 Lectures & Sections (لينكات محاضرات وسكاشن اللينير من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "📂 Sheets (Other Departments — شيتات أقسام تانية للينير)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "📂 Notes (Other Departments — نوتس أقسام تانية للينير)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "📘 Integration Lec. 1 Slides — Double Integrals (Part 1)", url: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8" },
      { title: "📝 Integration Sheet 1 & Assignment 1", url: "https://drive.google.com/drive/folders/1z47GRFcIBjHRVF7DKk5eBq-aUIWJv3j0" },
      { title: "📘 Integration Lec. 2 Slides — Polar Regions + Applications", url: "https://drive.google.com/file/d/1IxaAIvGE0t4ysmkjteIsfPXMAZHJOBgY/view?usp=drivesdk" },
      { title: "📝 Integration Sheet 2 & Assignment 2", url: "https://drive.google.com/drive/folders/19hZKh8cS5TjO4l0RpP5lFuxBabD98xjV" },
      { title: "✅ Solved Problems By Dr. Ahmed (Double Integrals)", url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { title: "📘 Integration Lec. 3 Slides — Triple Integrals", url: "https://drive.google.com/file/d/1WMinLYkB2MufXbRGEIMaWb7RpO-aFcoI/view?usp=drivesdk" },
      { title: "📝 Integration Sheet 3 & Assignment 3", url: "https://drive.google.com/drive/folders/1rSzLpNFrfMowDXk_LmRi6rvEIaj50DfI" },
      { title: "✅ Solved Problems By Dr. Ahmed (Triple Integrals)", url: "https://drive.google.com/file/d/1T7Zpi2nwnzpuXCdauxkCZukg9xh5OkfX/view?usp=drivesdk" },
      { title: "📒 Integration Notes (ملخصات ونوتس التكامل)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" }
    ],
    social: [],
    videos: [
      { title: "🤍 فيديوهات زميلكم مهاب لشرح وحل أسئلة الـ Sheet والـ Assignment", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" },
      { title: "🎬 م. عمار ياسر — Double Integrals Part 1 (الفيديو للآخر)", url: "https://youtu.be/IfuyRoFzthk?si=a71lDUGo6x5WT_36" },
      { title: "🎬 م. عمار ياسر — تحويلات الـ coordinates (مهمة جداً من calc2)", url: "https://youtu.be/ndfc1-8hWuI?si=mTeyC2VR8GjKw6oW" },
      { title: "🎬 م. عمار ياسر — Polar regions (Double Integrals Part 2)", url: "https://youtu.be/QDhYk9H45NU?si=wno0MdzjRioiUxn5" },
      { title: "🎬 م. عمار ياسر — Double Integrals Applications", url: "https://youtu.be/j6eAM5iBsIw?si=DVE7LnWR4YTDNMpC" },
      { title: "🎬 م. عمار ياسر — Triple integrals", url: "https://youtu.be/GZdX5oC2-ao?si=Hc0YaCaPAz1J8Ck-" },
      { title: "🎬 م. عمار ياسر — Triple integrals Applications", url: "https://youtu.be/WKqhfOQqlsc?si=vEq1ZXLXlzCFrEfX" },
      { title: "🎬 م. أحمد المغربي — Double Integrals (الفيديو الأول للآخر)", url: "https://youtu.be/VlDgu4dylLU?si=KHdffO0btzRircFE" },
      { title: "🎬 م. أحمد المغربي — Double Integrals (الفيديو التاني: لـ 30:45 Lec1 ومن 30:45 Lec2 بدون mass/CG)", url: "https://youtu.be/8ANactIJ6Sk?si=6qaK7EO2R-LSh9BB" },
      { title: "🎬 م. أحمد المغربي — Triple Integrals (الـ moment of inertia في الـ applications مش معانا)", url: "https://youtu.be/PCabbIgzCFc?si=oBs-Nsh75EyEnB-f" },
      { title: "🎬 قائمة جبر خطي — د. أحمد عصام", url: "https://youtube.com/playlist?list=PLPAM-Io7zvPrGUSNKLNgSpSFhgGxiXexz&si=4jvfWlMZaTa4_vLb" },
      { title: "🎬 قائمة جبر خطي — د. سماح", url: "https://youtube.com/playlist?list=PLm0BTSPNOKJRl_MaRhKPKb46bv2RlR-bK&si=5IMdIy3hQ5bjb-NQ" }
    ]
  },
  "EPE G113": {
    title: "⚡ كل روابط وماتيريال الهندسة الكهربية (EPE G113)",
    desc: "تجميعة شاملة لكل المحاضرات (1 لـ 7)، الشيتات بحلولها، الأسايمنتات المعدلة بحلولها، أسئلة المرجع (1 لـ 15)، الكويز بحله، وكل قوائم اليوتيوب المعتمدة ❤️",
    sheetsTitle: "📚 المحاضرات والشيتات والأسايمنتات والمرجع (DC & AC)",
    sheets: [
      { title: "📁 درايف الدفعة الرئيسي لمادة الكهربية (EPE G113)", url: "https://drive.google.com/drive/folders/1pk7PS5s3qRAOu6YTNvZoOaBziQoBhtVz?usp=drive_link" },
      { title: "📖 المرجع المعتمد (Reference Book — شامل DC & AC Ch 9,10,11)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "📚 فولدر أسئلة المرجع المحلولة (من سؤال 1 لحد 15)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "📘 Lecture 1 Slides + Summary", url: "https://drive.google.com/file/d/1eYqdE-2HMOQRyHotKQBGmBegnZMcyoZW/view?usp=drivesdk" },
      { title: "📕 Summary of Lecture 1", url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk" },
      { title: "📝 Sheet 1 + Solutions of Sheet 1", url: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk" },
      { title: "📘 Lecture 2 Slides", url: "https://drive.google.com/file/d/1MASUBb7z-9mqOAarKOa4Iu-fomUtfbk_/view?usp=drivesdk" },
      { title: "📕 Summary of Lecture 2", url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk" },
      { title: "📝 General Questions (Lec 2)", url: "https://drive.google.com/file/d/1H8pCThnlGV_FK-B5qzBeJfQlAOiwCAjq/view?usp=drivesdk" },
      { title: "📄 Assignment 1 + حله", url: "https://drive.google.com/file/d/13851Hr66Ww4z-MJB-s6ypH-Ew1l0z4YF/view?usp=drivesdk" },
      { title: "📘 Lecture 3 Slides (Nodal, Mesh, Superposition, Thevenin)", url: "https://drive.google.com/file/d/1HJUZR3zjcdc59Re0-F4Ksg6it7MZ2JNS/view?usp=drivesdk" },
      { title: "📕 Summary & Notes (Lec 3)", url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk" },
      { title: "📝 Sheet 3", url: "https://drive.google.com/file/d/1Kf1F3m-ndFnupprhlhmgabnnSw-rLXHx/view?usp=drivesdk" },
      { title: "✅ Sheet 3 Solution", url: "https://drive.google.com/file/d/1cDFS39oP-hmMJ6qhpK071HOWgCjvdJeS/view?usp=drivesdk" },
      { title: "📘 Lecture 4 & 5 Slides (Source Trans., Dependent & AC)", url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk" },
      { title: "📝 Sheet 4 (Dependent Sources — س 8,9 ملغيين، وأول سؤالين معانا)", url: "https://drive.google.com/file/d/1Y_FQ1RzwN51ssHnaPCU7yViGOV2P2FF7/view?usp=drivesdk" },
      { title: "✅ Sheet 4 Solution", url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk" },
      { title: "👨‍🏫 سكشن شيت 4 من المعيد (أول سؤالين مش ملغيين)", url: "https://drive.google.com/drive/folders/1O2-pVsZVVebD9Tc0KZaFKMvOWQTStTHQ" },
      { title: "⚡ الكويز بحله (Quiz 1 + Solution)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk" },
      { title: "📘 Lecture 6 & 7 Slides (Power & Power Factor Correction)", url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk" },
      { title: "🎙️ تسجيل محاضرة الـ Power (ادعوا لزميلنا 🤍)", url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing" },
      { title: "📝 AC Sheet (Sheet 5 — خلصناه كله ما عدا الـ 3-Phase)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "✅ Sheet 5 Solution Part 1 (لحد سؤال 17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk" },
      { title: "📂 أسايمنت 3 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "📂 أسايمنت 4 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "📁 فولدر الأسايمنتات المجمع بحلولها (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" }
    ],
    social: [],
    videos: [
      { title: "🎬 بلاي ليست م. عمار ياسر (شرح + حل أسئلة المرجع بالتفصيل)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "🎬 بلاي ليست م. محمد ماهر (شرح DC & AC وحل مسائل)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "🎬 بلاي ليست لحل الشيتات بالكامل (All Sheets Solutions)", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "🎬 بلاي ليست م. طارق البغدادي (DC Circuits)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "🎬 بلاي ليست م. طارق البغدادي (الكورس الشامل & AC)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "🎬 بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" },
      { title: "🎬 تصوير سكشن الخميس — الشرح", url: "https://youtu.be/RdmmDwaq6Rs?si=GRPdzrAFajZybpck" },
      { title: "🎬 تصوير سكشن الخميس — الحل", url: "https://youtu.be/dfmMVzQv7CU?si=AOfOkD4OiLI9Olqw" }
    ]
  }
};

const COURSE_CAPSULES = {
  "GEN G119": {
    code: "GEN G119",
    name: "Marketing & Entrepreneurship",
    hours: "2 Credit Hours",
    grading: "• 40 درجة كويزات (6 كويزات بيتاخد أعلى 4)\n• 20 درجة ميدتيرم\n• 40 درجة فاينال",
    tips: "الدكتور اللي كان بيدينا د. تامر الحريري (دكتور محترم جداً وهتحبوه).\nالدكتور بيدي 6 كويزات بياخد منهم أعلى 4، والأسئلة معاك حرفياً لأنها بتيجي من الـ Test Bank بالحرف وبنفس ترتيب الاختيارات!\nالميد حوالي 60 سؤال من الـ Test Bank، والفاينال حوالي 120 سؤال نفس الكلام.\nمادة سهلة ومادة A+، محتاجة بس إنك متظلمهاش في زحمة المواد التانية ووقت مذاكرتها مش كبير خالص.",
    links: [
      { title: "🎮 محاكي الـ Test Bank التفاعلي (شامل الشباتر 1 لـ 6)", url: "javascript:openMarketingQuizArenaModal()" },
      { title: "📘 Lecture Slides 4 (سلايدات الشابتر الرابع)", url: "https://drive.google.com/file/d/1svHYllhlA_s2X-DrXVnPsLX9pL250n5c/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 4 (بنك أسئلة الشابتر الرابع)", url: "https://drive.google.com/file/d/1G-WyQeFmG1soSZ-W-EFUNfJRiJRA7mgF/view?usp=drivesdk" },
      { title: "📄 Chapter 4 Summary (ملخص الشابتر الرابع)", url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 1 (بنك أسئلة الشابتر الأول)", url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 2 (بنك أسئلة الشابتر الثاني)", url: "https://drive.google.com/file/d/1G5ztFeMyJ8C4aUQYxJIvS0-kJ-fP2Bqb/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 3 (بنك أسئلة الشابتر الثالث)", url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk" },
      { title: "📄 Chapter 2 summary (ملخص الشابتر الثاني)", url: "https://drive.google.com/file/d/1QyXqM7S4ih0xRfDPx_PAdqo95NpPO1Zm/view?usp=drivesdk" },
      { title: "📄 Chapter 3 summary (ملخص الشابتر الثالث)", url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk" },
      { title: "🌐 Chapter 3 summary - translated (الملخص مترجم)", url: "https://drive.google.com/file/d/1LLXzLrGXyjHMc8UMxXnlA_soyr8-AY6l/view?usp=drivesdk" },
      { title: "📁 درايف الدفعة في مادة الماركتنج والـ References", url: "https://drive.google.com/drive/folders/1BacoA3K8UZ8Jfg_nkGlXrXNn3eQPO4h0" }
    ],
    playlists: []
  },

  "MTH G102": {
    code: "MTH G102",
    name: "Linear Algebra & Multivariable Integration",
    hours: "3 Credit Hours",
    grading: "• الميد هيبقى 30 درجة: Linear 15 & Integration 15\n• الـ Integration في الميد: كله MCQ ولغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش (وفي مستوى الـ practice quiz اللي على LectraHub)\n• الـ Linear في الميد: كله مقالي أو جزء مقالي وجزء MCQ (واحتمال عدد الأسئلة متساوي يعني 5 أسئلة integration قصادها 5 Linear وهكذا)\n• أعمال السنة: د. سارة هتخلي درجات أعمال السنة على كويزين (وشيت 1 المكتوب عليه Assignment بنسبة كبيرة مش هيتسلم) + د. لوسي ممكن تدي بونص في آخر المحاضرة لما بتنادي أسماء عشوائي من الكشف وتشوف حل الـ assignment ومذاكرتك!",
    tips: "خلاصة الكلام في الماث عشان متبقاش تايه:\n1. التكامل (Integration مع د. أحمد عبد النبي): دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub (بيبقى 5 أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، وبعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك 5 أسئلة جداد كل مرة عشان تمرن نفسك) • وزميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت والـ assignment وإزاي تتحل على الدرايف (يا ريت تدعوله دعوة حلوة 🤍).\n2. الجبر الخطي (Linear Algebra مع د. لوسي ود. سارة):\n• د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة، فضروري تحل أول بأول!\n• محتوى الميد هو أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes!\n• كل أسبوع الـ boards بتاعت السكشن بتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
    links: [
      { title: "📁 درايف الدفعة لمادة الماث", url: "https://drive.google.com/drive/folders/1MVpos5NHkVElYILFX3dTQv4s0fFBmdzD" },
      { title: "📋 Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "📄 مراجعة الـ Matrices (د. لوسي — تتقري قبل المحاضرة)", url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk" },
      { title: "📘 Dr. Lucy PDF — Lec. 1 (Linear Algebra)", url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY" },
      { title: "📝 Sheet 1 (Revision — مش هيتسلم)", url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk" },
      { title: "📘 Dr. Lucy PDF — Lec. 2 (Vector Spaces & Subspaces)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
      { title: "📝 Assignment 2 (المطلوب: 1-11، 16ii، 19-24 بدون Basis/Dim/Span)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
      { title: "📒 Notes د. أحمد عصام (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "📒 Notes د. نبيلة (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "📚 Lectures & Sections (ماتيريال مجمع للينير من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "📂 Sheets (Other Departments — شيتات أقسام تانية)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "📂 Notes (Other Departments — نوتس أقسام تانية)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "🤍 فيديوهات حل الشيت والأسينمنت (زميلكم مهاب)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    playlists: [
      { title: "🎬 جبر خطي — د. أحمد عصام (الأفضل لحفظ سيستم الحل)", url: "https://youtube.com/playlist?list=PLPAM-Io7zvPrGUSNKLNgSpSFhgGxiXexz&si=4jvfWlMZaTa4_vLb" },
      { title: "🎬 جبر خطي — د. سماح (الأفضل لفهم الـ Concepts)", url: "https://youtube.com/playlist?list=PLm0BTSPNOKJRl_MaRhKPKb46bv2RlR-bK&si=5IMdIy3hQ5bjb-NQ" },
      { title: "🎬 تكامل متعدد — سكاشن م. باسم", url: "https://youtube.com/playlist?list=PLMgw9qylvawgvPycR_kCxQV69oVBL1nfE&si=FwJb50mY-rE0DW4p" },
      { title: "🎬 تكامل متعدد — قناة م. أحمد المغربي", url: "https://youtube.com/playlist?list=PLdlvqNEtwNjpdMGBxLju2472aqK09shpE&si=4FsMR5X5ZEi2fkdm" }
    ]
  },

  "MDP G111": {
    code: "MDP G111",
    name: "Computer-Aided Mechanical Drafting (SolidWorks)",
    hours: "3 Credit Hours",
    grading: "• 40 درجة Classwork (سكاشن ورسم وتكليفات أسبوعية)\n• 20 درجة ميدتيرم\n• 40 درجة فاينال",
    tips: "المادة لا تعتمد على الرسم (كدراسة) إطلاقاً، المهم تكون فاهم إن ده هو الـ thickness بتاع ده وهكذا.\nكان بيدرسها د. مصطفى رشاد ود. عصام الجداوي، مش بيدققوا في الحضور بس بيقولوا كلام مهم في المحاضرة.\nفي الميد والفاينال بيطلب منك ترسم بماتريال معينة ويطلب الوزن، فلو راسم غلط الوزن مش هيطلع.\nمع البرنامج فيه جزء نظري مهم وعليه جزء مش قليل من الدرجة (المسامير والقلاووظ والسوست والـ keys والـ bearing)، ومفيش مصادر للنظري غير المحاضرة لأن المنهج بيتغير كل سنة.",
    links: [
      { title: "📁 درايف الدفعة لمادة السوليد", url: "https://drive.google.com/drive/folders/1fgyiZxQNzmAxajlpDtk0_RvijbvnlJf-" },
      { title: "📥 ملف اختصارات وتركات السوليد المعتمد (PDF)", url: "https://drive.google.com/file/d/1L3sQoOHH1M2o57PDNMIqmAp0c1gEEOrD/view?usp=drivesdk" },
      { title: "📖 كتاب رسم طيران (جه منه أغلب رسومات الامتحانات)", url: "https://drive.google.com/file/d/1fxMIKQySXbeZibpLqv_E_FEIb6AR-Q7v/view?usp=drivesdk" },
      { title: "📖 كتاب الرسم الميكانيكي (جه منه أغلب السكاشن)", url: "https://drive.google.com/file/d/1NuP1NAaLXCJ64rz3T9lrCTgDMe-sZvrV/view?usp=drivesdk" }
    ],
    playlists: [
      { title: "🎬 كورس تعليم SolidWorks (عربي)", url: "https://youtube.com/playlist?list=PLAAyGuHqGArb8PA0rz67umpZxo62YN6LJ&si=BZ26lY7_tPsE7-ZC" },
      { title: "🎬 كورس تعليم SolidWorks (إنجليزي)", url: "https://www.youtube.com/playlist?list=PLCyNBva9d5vc" }
    ]
  },

  "MDP G121": {
    code: "MDP G121",
    name: "Materials Science",
    hours: "3 Credit Hours",
    grading: "• 10 درجات أساينمنت (2 assignments كل واحد 5 درجات)\n• 15 درجة كويزات (4 كويزات بيتاخد أعلى 3، كل كويز 5 درجات مع دروب لأقل واحد)\n• 15 درجة لابات (تقريرين كل لاب 7.5 درجة، واللاب الثالث في الآخر معليهوش درجات)\n• 20 درجة ميدتيرم\n• 40 درجة فاينال",
    tips: "توزيعة درجات الماتيريال المعتمدة (دفعة 30):\nالمعيد أكد: 10 درجات أساينمنت + 15 درجة كويزات (اتفقنا على 4 كويزات يسيب أعلى 3 ويسقط الأقل) + 15 درجة ريبورتات لابات + 20 ميد + 40 فاينال.\nبيدخل اتنين دكاترة:\n1. د. إيهاب: احضروا شرحه كويس، بيتكلم عن Atomic structure و الـ stress strain curve (بيجي عليه سؤال في الميد)، والشيت كافي جداً.\n2. د. ممدوح: الـ Phase diagrams والـ Eutectic system.\n⚠️ تنبيه هام: جزء الـ Crystal Structure في المحاضرة 3 مهم للغاية وعليه كويز وأساينمنت.",
    links: [
      { title: "⚡ مصادر وخطة كويز 1 الرسمي (Crystal Structure - 5 درجات)", url: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { title: "📝 كويز ماتيريل السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr" },
      { title: "📂 أسينمنت ماتيريل السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP" },
      { title: "⚡ آلة حاسبة تفاعلية: رسم واستنتاج Miller Indices [uvw] & (hkl)", url: "crystal-tool.html", badge: "Interactive Tool 🛠️" },
      { title: "📁 درايف الدفعة لمادة الماتيريال والريبورتات", url: "https://drive.google.com/drive/folders/1dcN5VGCVifVn72FodQQ2d4xLeevAE5JO" }
    ],
    playlists: [
      { title: "🎬 م. هدى — سكاشن وشرح الماتيريال", url: "https://youtube.com/playlist?list=PLI7VNGlXyvOHtx_bD5d_unASYKDluSkZ9&si=gsd9-clXjTjro0vD" },
      { title: "🎬 م. باسل نصر — شرح علم المواد (Materials Science)", url: "https://youtube.com/playlist?list=PLG0Nc6SlnERcoCce2MwxncKIVo0VpiJIe&si=VF1ah5xcD2-a0jZv" }
    ]
  },

  "EPE G113": {
    code: "EPE G113",
    name: "Electrical & Electronics Engineering (EPE I)",
    hours: "3 Credit Hours",
    grading: "• 50 درجة فاينال\n• 20 درجة ميدتيرم\n• 30 درجة أعمال سنة (Classwork — كويزات وأسايمنتات)",
    tips: "خلاصة الكهربية وتنبيهات المنهج المهمة:\n• جزء Norton ملغي من علينا تماماً.\n• مش بيجي Dependent Source في أسئلة Thevenin أو Superposition.\n• في شيت 4: الأسئلة 8 و 9 ملغية من المنهج تماماً، إنما أول سؤالين (1 و 2) مش ملغيين والمعيد نزلهم في سكشن شيت 4.\n• أسايمنت 3 و 4 اتعدلوا واتشالت منهم الأسئلة الملغية اللي مش علينا — حل الأسايمنتات بإيدك من غير نقل ومهم جداً تراجع الكويز بحله وتعرف غلطاتك!\n• في الـ AC: خلصنا لحد الباور والباور كوريكشن (شابتر 9 و 10 و 11 في المرجع، وأسئلة الريفرنس لحد س15) وخلصنا شيت الـ AC كله ولسه فاضل بس الـ 3-Phase.",
    links: [
      { title: "📁 درايف الدفعة لمادة الهندسة الكهربية (EPE I)", url: "https://drive.google.com/drive/folders/1pk7PS5s3qRAOu6YTNvZoOaBziQoBhtVz?usp=drive_link" },
      { title: "📘 سلايدات الباور والباور كوريكشن (Lec 6 & 7)", url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk" },
      { title: "🎙️ تسجيل محاضرة الـ Power (ادعوا لزميلنا 🤍)", url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing" },
      { title: "📝 AC Sheet (Sheet 5 — خلصناه كله ما عدا الـ 3-Phase)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "✅ Sheet 5 Solution Part 1 (لحد سؤال 17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk" },
      { title: "📂 أسايمنت 3 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "📂 أسايمنت 4 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "📁 فولدر الأسايمنتات المجمع (1 لـ 4 بحلهم)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" },
      { title: "⚡ الكويز بحله (Quiz 1 + Solution)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk" },
      { title: "📚 أسئلة المرجع المحلولة (من 1 لحد 15)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" }
    ],
    playlists: [
      { title: "🎬 بلاي ليست م. عمار ياسر (شرح + حل أسئلة المرجع)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "🎬 بلاي ليست م. محمد ماهر (شرح الكهربية DC & AC)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "🎬 بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "🎬 بلاي ليست م. طارق البغدادي", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "🎬 بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" }
    ]
  },

  "EMC G101": {
    code: "EMC G101",
    name: "Dynamics of Rigid Bodies",
    hours: "3 Credit Hours",
    grading: "• 40 درجة فاينال\n• 20 درجة ميدتيرم\n• 30 درجة كويزين (أعلى كويز 20 والتاني 10)\n• 10 درجات Take Home Exam (THE)",
    tips: "دكتور سمير أبو هديمة متعاون جداً وبيحب الحضور وأي سؤال في المحاضرة عليه بونص.\nالـ Take Home Exam بيبقوا 9 امتحانات، بيتسلم كل جمعة واحد، لو اتأخرت بتاخد ماينص ولو سلمت بدري بتاخد بونص.",
    links: [
      { title: "📁 درايف الدفعة لمادة الديناميكا الشامل", url: "https://drive.google.com/drive/folders/1bjTVuMUlmMKDoSShmYnRBju3HtglV6zT" }
    ],
    playlists: [
      { title: "🎬 سكاشن م. أحمد فوزي", url: "https://youtube.com/playlist?list=PLO2pEkARUG7gJgjD7oF0u6nv_dhE-y36I&si=2Rf_nz5QBlo_5ZgP" },
      { title: "🎬 سكاشن م. إنجي عبد الهادي", url: "https://www.youtube.com/playlist?list=PLSRWGfn5iCH9hwKUQfbIjGAFyruE6IsCA&si=pzp_Hxt5UixgwWMq" }
    ]
  }
};

const DRIVE_DATA = {
  "MTH G102": { folder: "https://drive.google.com/drive/folders/1MVpos5NHkVElYILFX3dTQv4s0fFBmdzD", lectures: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY", sheets: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk", exams: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
  "EMC G101": { folder: "https://drive.google.com/drive/folders/1bjTVuMUlmMKDoSShmYnRBju3HtglV6zT", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "MDP G111": { folder: "https://drive.google.com/drive/folders/1fgyiZxQNzmAxajlpDtk0_RvijbvnlJf-", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "MDP G121": { folder: "https://drive.google.com/drive/folders/1dcN5VGCVifVn72FodQQ2d4xLeevAE5JO", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "EPE G113": { folder: "https://drive.google.com/drive/folders/1pk7PS5s3qRAOu6YTNvZoOaBziQoBhtVz?usp=drive_link", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "GEN G119": { folder: "https://drive.google.com/drive/folders/1BacoA3K8UZ8Jfg_nkGlXrXNn3eQPO4h0", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE }
};

let BUILDING_MAP_URLS = {
  3:  "https://maps.google.com/?q=30.0271,31.2091",
  7:  "https://maps.google.com/?q=30.0267,31.2078",
  9:  "https://maps.google.com/?q=30.0260,31.2082",
  14: "https://maps.google.com/?q=30.0264,31.2069",
  15: "https://maps.google.com/?q=30.0261,31.2056",
  16: "https://maps.google.com/?q=30.0252,31.2079",
  17: "https://maps.google.com/?q=30.0245,31.2085",
  19: "https://maps.google.com/?q=30.0243,31.2072"
};

const ROOM_INFO = {
  "3002": { bldg: 3, floor: "Ground Floor", hall: "مدرج 3002", name: "Building 3 (Architecture & Computer Eng.)" },
  "مدرج 3002": { bldg: 3, floor: "Ground Floor", hall: "مدرج 3002", name: "Building 3 (Architecture & Computer Eng.)" },
  "3103-414": { bldg: 3, floor: "1st Floor", hall: "Hall 3 (Capacity: 414)", name: "Building 3 (Architecture & Computer Eng.)" },
  "3101-306": { bldg: 3, floor: "1st Floor", hall: "Hall 1 (Capacity: 306)", name: "Building 3 (Architecture & Computer Eng.)" },
  "3102-306": { bldg: 3, floor: "1st Floor", hall: "Hall 2", name: "Building 3 (Architecture & Computer Eng.)" },
  "7104-360": { bldg: 7, floor: "1st Floor", hall: "Hall 4 (Capacity: 360)", name: "Building 7 (El-Sawy Hall Complex)" },
  "1204-(360)": { bldg: 1, floor: "2nd Floor", hall: "Hall 1204 (Preparatory)", name: "Preparatory Building" },
  "14401":    { bldg: 14, floor: "4th Floor", hall: "Hall 14401 (Drawing)", name: "Building 14 (Mechanical Design)" },
  "14100-(104)": { bldg: 14, floor: "1st Floor", hall: "Hall 100", name: "Building 14 (New Mechanical Design)" },
  "14201-50": { bldg: 14, floor: "2nd Floor", hall: "Room 1", name: "Building 14 (New Mechanical Design)" },
  "14301-50": { bldg: 14, floor: "3rd Floor", hall: "Room 1", name: "Building 14 (New Mechanical Design)" },
  "14301 (Faculty Hall)": { bldg: 14, floor: "3rd Floor", hall: "Hall 14301 (Faculty Hall)", name: "Building 14 (New Mechanical Design)" },
  "14301":    { bldg: 14, floor: "3rd Floor", hall: "Hall 14301 (Faculty Hall)", name: "Building 14 (New Mechanical Design)" },
  "Faculty Hall": { bldg: 14, floor: "3rd Floor", hall: "Hall 14301 (Faculty Hall)", name: "Building 14 (New Mechanical Design)" },
  "14302-50": { bldg: 14, floor: "3rd Floor", hall: "Room 2", name: "Building 14 (New Mechanical Design)" },
  "16211":    { bldg: 16, floor: "2nd Floor", hall: "Room 211", name: "Building 16 (Dynamics)" },
  "9201":     { bldg: 9,  floor: "2nd Floor", hall: "Room 201", name: "Building 9 (Dynamics)" },
  "17400-56": { bldg: 17, floor: "4th Floor", hall: "Room 56", name: "Building 17 (Mechanical Power)" },
  "17301-56": { bldg: 17, floor: "3rd Floor", hall: "Room 1", name: "Building 17 (Mechanical Power)" },
  "17302-148": { bldg: 17, floor: "3rd Floor", hall: "Hall 2", name: "Building 17 (Mechanical Power)" },
  "17200-56": { bldg: 17, floor: "2nd Floor", hall: "Room 56", name: "Building 17 (Mechanical Power)" },
  "17202-148": { bldg: 17, floor: "2nd Floor", hall: "Hall 2", name: "Building 17 (Mechanical Power)" },
  "19208-80":  { bldg: 19, floor: "2nd Floor", hall: "Room 208", name: "Building 19 (Automotive)" }
};

const DAYS = [
  { full: "Sunday", short: "Sun", dayIdx: 0 },
  { full: "Monday", short: "Mon", dayIdx: 1 },
  { full: "Tuesday", short: "Tue", dayIdx: 2 },
  { full: "Wednesday", short: "Wed", dayIdx: 3 },
  { full: "Thursday", short: "Thu", dayIdx: 4 }
];

const SLOTS = ["8:00 - 8:50","9:00 - 9:50","10:00 - 10:50","11:00 - 11:50","12:00 - 12:50","1:00 - 1:50","2:00 - 2:50","3:00 - 3:50","4:00 - 4:50"];
const TIMELINE_HOURS = ["8:00", "9:00", "10:00", "11:00", "12:00", "1:00", "2:00", "3:00", "4:00"];
const TIME_STARTS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const TIME_ENDS   = ["08:50", "09:50", "10:50", "11:50", "12:50", "13:50", "14:50", "15:50", "16:50"];

// جدول الحصص المعتمد
const SESSIONS = [
  // Sunday
  { day: "Sunday", start: 0, span: 2, group: "ALL", code: "GEN G119", type: "Lecture", room: "3103-414" },
  { day: "Sunday", start: 2, span: 3, group: "ME1-01", code: "MDP G111", type: "Tutorial / Lab", room: "14401", attendance: true },
  { day: "Sunday", start: 2, span: 3, group: "ME1-02", code: "MDP G111", type: "Tutorial / Lab", room: "14401", attendance: true },
  { day: "Sunday", start: 5, span: 3, group: "ME1-03", code: "MDP G111", type: "Tutorial / Lab", room: "14401", attendance: true },
  { day: "Sunday", start: 5, span: 3, group: "ME1-04", code: "MDP G111", type: "Tutorial / Lab", room: "14401", attendance: true },

  // Monday
  { day: "Monday", start: 0, span: 2, group: "ALL", code: "MDP G121", type: "Lecture", room: "3101-306" },
  { day: "Monday", start: 2, span: 2, group: "ME1-02", code: "MTH G102", type: "Tutorial", room: "14100-(104)", attendance: false, note: "📋 الـ Boards بتاعت السكشن بتنزل كل أسبوع على الدرايف • ود. سارة هتخلي درجات أعمال السنة على كويزين" },
  { day: "Monday", start: 5, span: 2, group: "ME1-03", code: "MTH G102", type: "Tutorial", room: "17302-148", attendance: false, note: "📋 الـ Boards بتاعت السكشن بتنزل كل أسبوع على الدرايف • ود. سارة هتخلي درجات أعمال السنة على كويزين" },

  // Tuesday
  {
    day: "Tuesday",
    start: 0,
    span: 2,
    group: "ALL",
    code: "MTH G102",
    type: "Lecture",
    room: "7104-360",
    attendance: true,
    hasNotice: true,
    noticeData: {
      title: "📐 تنبيهات د. لوسي ود. أحمد والميدتيرم (MTH G102)",
      slots: "الثلاثاء 8:00 ص — مدرج 7104-360 (الساوي)",
      requirements: "• 🚨 ملحوظة مهمة جداً: د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة! فضروري الناس تحل.\n• 📝 Assignment 2 (Vector Spaces): علينا فيه الأسئلة من 1 لـ 11، سؤال 16(ii)، ومن 19 لـ 24 (أي سؤال متعلق بـ Basis أو Dimension أو Span لسه مخدناهوش).\n• 🎯 بالنسبة للميد (30 درجة = Linear 15 & Integration 15): الـ Integration كله MCQ لغاية الـ Triple Integrals قبل الـ applications وفي مستوى الـ practice quiz على LectraHub (5 أسئلة MCQ بتتجدد كل مرة) • والـ Linear مقالي أو جزء مقالي وجزء MCQ وشامل أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes!",
      taskId: "mth-assign-1",
      links: [
        { icon: "📘", label: "Dr. Lucy Lec. 2 PDF (Vector Spaces)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
        { icon: "📝", label: "Assignment 2 (1-11, 16ii, 19-24)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
        { icon: "📋", label: "Section Boards (سبورات السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
        { icon: "📚", label: "ماتيريال مجمع للينير (Doc)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
        { icon: "🤍", label: "فيديوهات حل الشيت والأسينمنت (مهاب)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
      ]
    },
    note: "🚨 د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من الكشف وتشوف حل الـ assignment ومذاكرتك وتدي بونص • ومحتوى الميد شامل أي حاجة بتقولها في المحاضرة حتى لو مش في الـ Notes!"
  },
  { day: "Tuesday", start: 2, span: 2, group: "ALL", code: "EPE G113", type: "Lecture", room: "7104-360" },
  // سكشن الماتيريال: سكشن 1 و 3 مدمجين في الساوي 7104
  { day: "Tuesday", start: 4, span: 3, group: "ME1-01", code: "MDP G121", type: "Tutorial", room: "7104-360" },
  { day: "Tuesday", start: 4, span: 3, group: "ME1-03", code: "MDP G121", type: "Tutorial", room: "7104-360" },

  // Wednesday
  { day: "Wednesday", start: 0, span: 2, group: "ALL", code: "MDP G111", type: "Lecture", room: "7104-360" },
  // سكشن الماتيريال: سكشن 2 و 4 مدمجين في 3102
  { day: "Wednesday", start: 2, span: 3, group: "ME1-02", code: "MDP G121", type: "Tutorial", room: "3102-306" },
  { day: "Wednesday", start: 2, span: 3, group: "ME1-04", code: "MDP G121", type: "Tutorial", room: "3102-306" },
  {
    day: "Wednesday",
    start: 6,
    span: 2,
    group: "ALL",
    code: "EMC G101",
    type: "Lecture",
    room: "7104-360",
    quizBadge: "⚡ كويز 1",
    quizTaskId: "emc-quiz-1",
    hasNotice: true,
    noticeData: {
      title: "⚡ كويز 1 ديناميكا (EMC G101 — MOI & Plane Kinematics)",
      slots: "الأربعاء 28 أكتوبر 2026 — مدرج 7104-360 (ميعاد المحاضرة 2:00 م)",
      requirements: "• المحتوى المقرر: Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies) كامل.\n• ذاكر السلايدات وحل شيت 1 وشيت 2 مع الحل النموذجي.\n• راجع فيديوهات الـ Velocity / Acceleration Relation والـ Rolling والـ IC.",
      taskId: "emc-quiz-1",
      links: [
        { icon: "📘", label: "سلايدات Chapter 2 (Kinematics)", url: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk" },
        { icon: "📝", label: "شيت 2 (Kinematics)", url: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk" },
        { icon: "✅", label: "الحل النموذجي لشيت 2", url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk" },
        { icon: "📁", label: "شيت 1 (CG & MOI) + الحلول", url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg" }
      ]
    },
    note: "⚡ كويز 1 ديناميكا: الأربعاء 28 أكتوبر بمدرج 7104 — Chapter 1 (MOI) + Chapter 2 (Plane Kinematics)."
  },

  // Thursday
  { day: "Thursday", start: 1, span: 2, group: "ME1-01", code: "MTH G102", type: "Tutorial", room: "14301-50", attendance: false, note: "📋 د. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد • والـ Boards بتنزل كل أسبوع على الدرايف" },
  { day: "Thursday", start: 3, span: 2, group: "ME1-04", code: "MTH G102", type: "Tutorial", room: "14301-50", attendance: false, note: "📋 د. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد • والـ Boards بتنزل كل أسبوع على الدرايف" },
  
  // سكاشن الكهربية (الخميس) - قاعة 14301 (Faculty Hall)
  { day: "Thursday", start: 4, span: 2, group: "ME1-01", code: "EPE G113", type: "Tutorial", room: "14301", attendance: false },
  { day: "Thursday", start: 4, span: 2, group: "ME1-02", code: "EPE G113", type: "Tutorial", room: "14301", attendance: false },
  { day: "Thursday", start: 6, span: 2, group: "ME1-03", code: "EPE G113", type: "Tutorial", room: "14301", attendance: false },
  { day: "Thursday", start: 6, span: 2, group: "ME1-04", code: "EPE G113", type: "Tutorial", room: "14301", attendance: false }
];

// سكشن الديناميكا التبادلي (الاثنين)
const MONDAY_DYNAMICS_SLOTS = {
  "1": { day: "Monday", start: 0, span: 3, group: "SEC", isDynSec: true, code: "EMC G101", type: "Tutorial (Slot 1)", room: "16211" },
  "2": { day: "Monday", start: 3, span: 3, group: "SEC", isDynSec: true, code: "EMC G101", type: "Tutorial (Slot 2)", room: "9201" }
};

// الإشعارات الرسمية والتنبيهات المعتمدة
const DEFAULT_NOTIFICATIONS = [
  {
    id: "notif-mth-guide-update",
    date: "30 Oct 2026",
    tag: "MTH G102 • Linear & Integration",
    title: "📐 تحديث شامل لماتيريال الماث (الـ Linear Algebra والـ Integration) ونظام الميد",
    body: "• نزل جايد الأسابيع كامل من Week 1 لـ Week 5 (Double & Triple Integrals + Linear Algebra Lec 1 & 2).\n• د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي وتشوف حل الـ assignment ومذاكرتك وتدي بونص!\n• الميد من 30 درجة (15 Integration كله MCQ لغاية الـ Triple قبل الـ applications في مستوى الـ practice quiz على LectraHub + 15 Linear شامل كل حاجة د. لوسي بتقولها في المحاضرة).",
    actions: [
      { label: "📖 جايد الأسابيع", action: "openGuideWeek('Week 5', 'MTH G102')" },
      { label: "🔗 كل لينكات الماث", action: "openCourseLinksModal('MTH G102')" }
    ]
  },
  {
    id: "notif-emc-quiz-1",
    date: "28 Oct 2026",
    tag: "EMC G101 • Quiz 1",
    title: "⚡ كويز 1 ديناميكا — الأربعاء 28 أكتوبر",
    body: "📍 مدرج 7104-360 • الأربعاء 28 أكتوبر 2026 (ميعاد المحاضرة 2:00 م)\nالمحتوى المقرر: Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies).",
    actions: [
      { label: "🎯 تفاصيل الكويز", action: "openOfficialExamModal('emc-quiz-1')" },
      { label: "📚 دليل المذاكرة", action: "openQuizPrepGuide('emc-quiz-1')" }
    ]
  },
  {
    id: "notif-epe-assign-2",
    date: "22 Oct 2026",
    tag: "EPE G113 • Assignment 2 (منتهي)",
    title: "🚨 تسليم Assignment 2 (EPE G113) — [منتهي / Expired]",
    body: "📍 انتهت فترة التسليم الرسمي لـ Assignment 2 بنهاية يوم الخميس 22 أكتوبر 2026.\nالملف والحل النموذجي متاحان على الدرايف للرجوع إليهما.",
    actions: [
      { label: "📄 فتح ملف الأسينمنت", action: "window.open('https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk', '_blank')" },
      { label: "✅ فتح الحل النموذجي", action: "window.open('https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk', '_blank')" }
    ]
  },
  {
    id: "notif-mdp-quiz-1",
    date: "20 Oct 2026",
    tag: "MDP G121 • Quiz 1 (منتهي)",
    title: "⚡ Quiz 1 — Crystal Structure — [منتهي / Expired]",
    body: "📍 تم الانتهاء من كويز 1 ماتيريل يوم الثلاثاء 20 أكتوبر 2026 بمدرج 7104. سلايدات السكشن وحلول امتحانات السنة السابقة متاحة للأرشيف.",
    actions: [
      { label: "📘 Tutorial Slides", action: "window.open('https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk', '_blank')" },
      { label: "📝 Quiz 25/26 + الحل", action: "window.open('https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr', '_blank')" },
      { label: "📂 Assignment 25/26", action: "window.open('https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP', '_blank')" }
    ]
  },
  {
    id: "notif-epe-quiz-1",
    date: "27 Oct 2026",
    tag: "EPE G113 • Quiz 1 (منتهي)",
    title: "⚡ كويز 1 كهربية (Circuit Analysis) — [منتهي / Expired]",
    body: "📍 تم الانتهاء من كويز 1 كهربية يوم الثلاثاء 27 أكتوبر 2026. مصادر المذاكرة (شيت الطرق، ملخص التركات، أسئلة المرجع، والكويزات السابقة) متاحة في دليل الكويز وجايد الأسبوع السادس.",
    actions: [
      { label: "📚 دليل الكويز والمصادر", action: "openQuizPrepGuide('epe-quiz-1')" },
      { label: "📖 جايد الأسبوع السادس", action: "openGuideWeek('Week 6', 'EPE G113')" }
    ]
  },
  {
    id: "notif-gen-quiz-2",
    date: "25 Oct 2026",
    tag: "GEN G119 • Quiz 2 (منتهي)",
    title: "Marketing Quiz 2 (Chapter 2) — [منتهي / Expired]",
    body: "📍 تم الانتهاء من كويز 2 ماركتنج يوم الأحد 25 أكتوبر. بنك الأسئلة والمحاكي التفاعلي لسه متاحين للمراجعة قبل الميد.",
    actions: [
      { label: "🎮 محاكي كويز 2", action: "openMarketingQuiz2Modal()" }
    ]
  },
  {
    id: "ann-the-1",
    date: "5 Oct 2026",
    tag: "EMC G101",
    title: "Take-Home Exam 1 — Model P200",
    body: "امتحان الـ Take-Home الأول في الديناميكا متاح الآن، موعد التسليم الجمعة 9 أكتوبر الساعة 7:00 مساءً مع بونص 10% للتسليم المبكر."
  },
  { 
    id: "ann-01", 
    date: "8 Sep 2026", 
    tag: "Batch 30", 
    title: "Welcome to Mechanical Engineering (Batch 30)", 
    body: "Fall Semester timetable is active. Lectures commence Saturday, 19 September 2026." 
  }
];




// ==========================================================================
// Marketing (GEN G119) — Chapter 2 Test Bank Master Data (Complete 125 Questions)
// ==========================================================================
const marketingQuiz2Questions = [
  {
    "id": 1,
    "type": "mcq",
    "question": "Which of the following involves adapting a firm to take advantage of opportunities in its constantly changing environment?",
    "options": [
      "long-range planning",
      "short-range planning",
      "media planning",
      "strategic planning",
      "annual planning"
    ],
    "answer": 3,
    "pageRef": 38,
    "explanation": "التكيف مع بيئة بتتغير علشان تستغل الفرص = strategic planning.",
    "slide": 4
  },
  {
    "id": 2,
    "type": "mcq",
    "question": "When a firm develops and maintains a strategic fit between its goals and capabilities, it is performing ________.",
    "options": [
      "mission planning",
      "values planning",
      "strategic planning",
      "business-portfolio planning",
      "operations planning"
    ],
    "answer": 2,
    "pageRef": 38,
    "explanation": "ده تعريف strategic planning: توافق استراتيجي بين أهداف وقدرات الشركة وفرصها التسويقية المتغيرة.",
    "slide": 4
  },
  {
    "id": 3,
    "type": "mcq",
    "question": "Which of the following is the first step in strategic planning?",
    "options": [
      "set objectives and goals",
      "develop the business portfolio",
      "define the company mission",
      "plan marketing strategies",
      "identify threats and weaknesses"
    ],
    "answer": 2,
    "pageRef": 39,
    "explanation": "أول خطوة إنك تحدد mission الشركة، وبعدها الأهداف، وبعدين الـ business portfolio، وبعدين الاستراتيجيات.",
    "slide": 5
  },
  {
    "id": 4,
    "type": "mcq",
    "question": "Which of the following is NOT a step in the strategic planning process?",
    "options": [
      "defining the company mission",
      "setting company objectives and goals",
      "designing the business portfolio",
      "planning marketing and other functional strategies",
      "evaluating all members of the value chain"
    ],
    "answer": 4,
    "pageRef": 39,
    "explanation": "خطوات التخطيط أربعة: المهمة، الأهداف، الـ business portfolio، واستراتيجيات التسويق والأقسام التانية. تقييم أعضاء الـ value chain مش منهم.",
    "slide": 5
  },
  {
    "id": 5,
    "type": "mcq",
    "question": "Which of the following provides an answer to these questions: What is our business? Who are our customers? What do our customers value? What should our business be?",
    "options": [
      "objectives and goals",
      "a mission statement",
      "a business portfolio",
      "marketing and functional strategies",
      "operational strategies"
    ],
    "answer": 1,
    "pageRef": 39,
    "explanation": "الأسئلة دي (شغلنا إيه؟ مين عملاءنا؟) بيجاوب عليها الـ mission statement.",
    "slide": 6
  },
  {
    "id": 6,
    "type": "mcq",
    "question": "________ should be market oriented and defined in terms of ________.",
    "options": [
      "Annual plans; product needs",
      "Strategic plans; company needs",
      "Long-range plans; company needs",
      "Mission statements; customers' needs",
      "Objectives; competitors' threats"
    ],
    "answer": 3,
    "pageRef": 39,
    "explanation": "الـ mission statement لازم يكون market-oriented ومتعرّف على أساس احتياجات العميل الأساسية، مش المنتج.",
    "slide": 6
  },
  {
    "id": 7,
    "type": "mcq",
    "question": "All of the following are accurate guidelines for a company's mission statement EXCEPT which one?",
    "options": [
      "A mission statement should be realistic.",
      "A mission statement should be narrow.",
      "A mission statement should emphasize the company's strengths in the marketplace.",
      "A mission statement should be specific.",
      "A mission statement should motivate employees."
    ],
    "answer": 1,
    "pageRef": 39,
    "explanation": "الـ mission مينفعش يكون ضيق أوي (narrow)؛ لازم يكون واقعي ومحدد ومبني على نقاط القوة وبيحفز الموظفين.",
    "slide": 6
  },
  {
    "id": 8,
    "type": "mcq",
    "question": "A company's mission statement serves as a statement of ________.",
    "options": [
      "fact",
      "values",
      "purpose",
      "financial goals",
      "employee commitment"
    ],
    "answer": 2,
    "pageRef": 39,
    "explanation": "الـ mission statement بيوضح الغرض (purpose) من وجود الشركة وعايزة تحقق إيه.",
    "slide": 6
  },
  {
    "id": 9,
    "type": "mcq",
    "question": "Which of the following is NOT a market-oriented business definition?",
    "options": [
      "\"to make the Internet buying experience fast, easy, and enjoyable\"",
      "\"to sell tools and home repair and improvement items\"",
      "\"to deliver low prices every day\"",
      "\"to be the guardian of our customers' financial dreams\"",
      "\"to bring aspiration and innovation to every athlete in the world\""
    ],
    "answer": 1,
    "pageRef": 40,
    "explanation": "\"نبيع أدوات ومواد إصلاح\" تعريف مبني على المنتج (product-oriented)، مش على احتياج العميل.",
    "slide": 7
  },
  {
    "id": 10,
    "type": "mcq",
    "question": "All of the following are examples of product-oriented mission statements, EXCEPT which one?",
    "options": [
      "\"We provide online services.\"",
      "\"We run theme parks.\"",
      "\"We sell shoes.\"",
      "\"We sell lifestyle and self-expression; success and status; memories, hopes, and dreams.\"",
      "\"We rent hotel rooms.\""
    ],
    "answer": 3,
    "pageRef": 40,
    "explanation": "\"بنبيع أسلوب حياة وذكريات وأحلام\" بيتكلم عن احتياج العميل (market-oriented)، والباقي بيوصف منتج أو خدمة.",
    "slide": 7
  },
  {
    "id": 11,
    "type": "mcq",
    "question": "Which of the following is the principle objective of a market-oriented mission statement?",
    "options": [
      "to satisfy basic customer needs",
      "to satisfy basic supplier needs",
      "to satisfy basic stockholder needs",
      "to satisfy basic owner needs",
      "to satisfy basic partnership needs"
    ],
    "answer": 0,
    "pageRef": 39,
    "explanation": "الـ market-oriented mission هدفه الأساسي إشباع احتياجات العميل الأساسية.",
    "slide": 6
  },
  {
    "id": 12,
    "type": "mcq",
    "question": "Revlon has clearly defined its \"mission\" of selling lifestyle and self-expression. In order for the firm to launch its strategic plan, the mission needs to next be turned into detailed ________ that guide each level of the company.",
    "options": [
      "sets of strategies",
      "sets of tactics",
      "product mixes",
      "supporting objectives",
      "sets of promotional tools"
    ],
    "answer": 3,
    "pageRef": 40,
    "explanation": "بعد تحديد المهمة، بتتحول لأهداف فرعية تفصيلية (supporting objectives) لكل مستوى في الإدارة.",
    "slide": 8
  },
  {
    "id": 13,
    "type": "mcq",
    "question": "The collection of businesses and products that make up a company is called its ________.",
    "options": [
      "strategic business unit",
      "mission statement",
      "strategic plan",
      "business portfolio",
      "operational factor"
    ],
    "answer": 3,
    "pageRef": 41,
    "explanation": "مجموعة المشاريع والمنتجات اللي بتكوّن الشركة اسمها business portfolio.",
    "slide": 9
  },
  {
    "id": 14,
    "type": "mcq",
    "question": "Which of the following can be a company division, a product line within a division, or sometimes a single product or brand?",
    "options": [
      "a market",
      "the BCG",
      "an SBU",
      "a PLC",
      "a value delivery network"
    ],
    "answer": 2,
    "pageRef": 41,
    "explanation": "الـ SBU ممكن يكون قسم أو خط منتجات أو حتى منتج أو براند واحد.",
    "slide": 10
  },
  {
    "id": 15,
    "type": "mcq",
    "question": "After management has identified the key businesses making up its company, what is the next step in portfolio analysis?",
    "options": [
      "identifying businesses in which to invest",
      "assessing the attractiveness of its SBUs",
      "deciding whether to harvest any businesses",
      "completing short-range planning",
      "identifying SBUs"
    ],
    "answer": 1,
    "pageRef": 41,
    "explanation": "الترتيب: تحدد الـ SBUs، وبعدين تقيّم جاذبيتها، وبعدين تقرر كل واحدة تاخد دعم قد إيه.",
    "slide": 11
  },
  {
    "id": 16,
    "type": "mcq",
    "question": "The best known product portfolio planning method was developed by ________.",
    "options": [
      "the Boston Consulting Group",
      "Philip Kotler",
      "Harvard University",
      "the SRI Consulting Firm",
      "James P. Hess"
    ],
    "answer": 0,
    "pageRef": 41,
    "explanation": "أشهر طريقة لتحليل الـ portfolio هي مصفوفة Boston Consulting Group (BCG).",
    "slide": 21
  },
  {
    "id": 17,
    "type": "mcq",
    "question": "Most portfolio analysis methods evaluate SBUs on two dimensions, namely ________ and ________.",
    "options": [
      "market share; strength of the SBU's position",
      "market diversification; relative market share",
      "market or industry attractiveness; strength of the SBU's position",
      "market growth rates; profits",
      "market penetration; market development"
    ],
    "answer": 2,
    "pageRef": 41,
    "explanation": "أغلب طرق التحليل بتقيّم الـ SBU على محورين: جاذبية السوق أو الصناعة، وقوة موقف الـ SBU فيه.",
    "slide": 21
  },
  {
    "id": 18,
    "type": "mcq",
    "question": "In the Boston Consulting Group approach, ________ provides a measure of market attractiveness.",
    "options": [
      "relative market share",
      "market development",
      "market penetration",
      "market growth rate",
      "market segmentation"
    ],
    "answer": 3,
    "pageRef": 41,
    "explanation": "في BCG، جاذبية السوق بتتقاس بـ market growth rate.",
    "slide": 21
  },
  {
    "id": 19,
    "type": "mcq",
    "question": "In the Boston Consulting Group approach, ________ serves as a measure of company strength in the market.",
    "options": [
      "relative market share",
      "market development",
      "market diversification",
      "market growth rate",
      "market segmentation"
    ],
    "answer": 0,
    "pageRef": 41,
    "explanation": "في BCG، قوة الشركة بتتقاس بـ relative market share.",
    "slide": 21
  },
  {
    "id": 20,
    "type": "mcq",
    "question": "The BCG growth-share matrix classifies four types off SBUs. They are ________ , ________ , ________ , and ________.",
    "options": [
      "product; price; promotion; placement",
      "sales; market share; price; promotion",
      "stars; cash cows; question marks; dogs",
      "planning; implementing; leading; controlling",
      "market penetration; market development; product development; diversification"
    ],
    "answer": 2,
    "pageRef": 42,
    "explanation": "أنواع الـ SBUs الأربعة في BCG: stars, cash cows, question marks, dogs.",
    "slide": 21
  },
  {
    "id": 21,
    "type": "mcq",
    "question": "In the BCG approach, ________ are high-share, high-growth businesses or products. They need heavy investment to finance rapid growth. When their growth slows down, they turn into ________.",
    "options": [
      "cash cows; stars",
      "question marks; dogs",
      "stars; question marks",
      "stars; cash cows",
      "dogs; cash cows"
    ],
    "answer": 3,
    "pageRef": 41,
    "explanation": "الـ stars حصة عالية ونمو عالي ومحتاجين استثمار، ولما النمو يهدى بيتحولوا cash cows.",
    "slide": 21
  },
  {
    "id": 22,
    "type": "mcq",
    "question": "________ are low-growth, high share businesses or products. They generate a lot of cash that the firm uses to pay its bills and support other SBUs that need investment.",
    "options": [
      "Stars",
      "Cash cows",
      "Question marks",
      "Dogs",
      "Cats"
    ],
    "answer": 1,
    "pageRef": 42,
    "explanation": "الـ cash cows نمو قليل وحصة عالية، فبيكسبوا فلوس كتير تدعم الباقي.",
    "slide": 21
  },
  {
    "id": 23,
    "type": "mcq",
    "question": "In the BCG matrix, income from ________ can be used to help finance the company's question marks and stars.",
    "options": [
      "dogs",
      "cash cows",
      "SBU revenues",
      "overseas operations",
      "low-share businesses"
    ],
    "answer": 1,
    "pageRef": 42,
    "explanation": "فلوس الـ cash cows هي اللي بتمول الـ question marks والـ stars.",
    "slide": 21
  },
  {
    "id": 24,
    "type": "mcq",
    "question": "The four possible strategies that can be pursued for each SBU are building, holding, ________, and ________.",
    "options": [
      "harvesting; divesting",
      "promoting; selling",
      "downsizing; expanding",
      "diversifying; penetrating",
      "developing; growing"
    ],
    "answer": 0,
    "pageRef": 42,
    "explanation": "الاستراتيجيات الأربعة لكل SBU: build, hold, harvest (تسحب منه أرباح على المدى القصير)، divest (تبيعه أو تصفيه)."
  },
  {
    "id": 25,
    "type": "mcq",
    "question": "Which of the following does NOT accurately reflect a problem with the BCG matrix approach?",
    "options": [
      "It focuses on planning for the future.",
      "It can be costly to conduct.",
      "It can be time consuming to implement.",
      "It is difficult to define SBUs and measure market share and growth.",
      "It focuses on classifying current businesses."
    ],
    "answer": 0,
    "pageRef": 42,
    "explanation": "من عيوب المصفوفة إنها بتركز على الحاضر ومش بتخطط للمستقبل، فالجملة دي عكس الحقيقة.",
    "slide": 22
  },
  {
    "id": 26,
    "type": "mcq",
    "question": "Unlike strategic-planning efforts of the past, which were conducted primarily by senior managers, today's strategic planning is ________.",
    "options": [
      "short-term oriented",
      "decentralized",
      "limitation-free",
      "product oriented",
      "centralized"
    ],
    "answer": 1,
    "pageRef": "42-43",
    "explanation": "التخطيط دلوقتي decentralized: بيشارك فيه مديرين من أقسام ومستويات مختلفة، مش الإدارة العليا بس."
  },
  {
    "id": 27,
    "type": "mcq",
    "question": "To increase its U.S. market share, Starbucks has stepped up efforts in the areas of product availability and promotion. These are examples of broad ________.",
    "options": [
      "brand experiences",
      "strategies for growth",
      "diversification",
      "product development",
      "value chains"
    ],
    "answer": 1,
    "pageRef": "44-45",
    "explanation": "زيادة التوافر والترويج علشان تزود الحصة السوقية = استراتيجيات نمو (growth strategies).",
    "slide": 23
  },
  {
    "id": 28,
    "type": "mcq",
    "question": "Which department in a company carries the primary responsibility for achieving profitable growth?",
    "options": [
      "accounting",
      "product development",
      "operations",
      "human resources",
      "marketing"
    ],
    "answer": 4,
    "pageRef": 43,
    "explanation": "قسم التسويق هو المسؤول الأساسي عن تحقيق النمو المربح."
  },
  {
    "id": 29,
    "type": "mcq",
    "question": "Which of the following is a useful tool for identifying growth opportunities?",
    "options": [
      "the BCG matrix",
      "the business portfolio",
      "the product/market expansion grid",
      "the value chain",
      "the value delivery network"
    ],
    "answer": 2,
    "pageRef": 43,
    "explanation": "الـ product/market expansion grid أداة لاكتشاف فرص النمو.",
    "slide": 23
  },
  {
    "id": 30,
    "type": "mcq",
    "question": "Making more sales to current customers without changing a firm's products is ________.",
    "options": [
      "market attractiveness",
      "market penetration",
      "market development",
      "product development",
      "diversification"
    ],
    "answer": 1,
    "pageRef": 43,
    "explanation": "Market penetration: تزود المبيعات للعملاء الحاليين بنفس المنتجات.",
    "slide": 24
  },
  {
    "id": 31,
    "type": "mcq",
    "question": "Starbucks has introduced a debit card that lets customers prepay for coffee and snacks. This effort by Starbucks management is an example of ________.",
    "options": [
      "market development",
      "product development",
      "diversification",
      "market penetration",
      "product adaptation"
    ],
    "answer": 3,
    "pageRef": "43-45",
    "explanation": "الـ prepaid card بتخلي العملاء الحاليين يشتروا نفس المنتجات أكتر = market penetration.",
    "slide": 24
  },
  {
    "id": 32,
    "type": "mcq",
    "question": "While a valuable planning tool, a problem with using the BCG matrix centers is that it focuses on ________",
    "options": [
      "the future instead of the present",
      "the present instead of the future",
      "financial issues instead of the customer",
      "the customer instead of suppliers",
      "the past instead of the present"
    ],
    "answer": 1,
    "pageRef": 42,
    "explanation": "مشكلة BCG إنها بتصنّف الأعمال الحالية (الحاضر) ومش بتساعد في تخطيط المستقبل.",
    "slide": 22
  },
  {
    "id": 33,
    "type": "mcq",
    "question": "A common practice among marketers is to identify and develop new markets for their existing products. This practice is called ________.",
    "options": [
      "market development",
      "product development",
      "market penetration",
      "market skimming",
      "dual adaptation"
    ],
    "answer": 0,
    "pageRef": 45,
    "explanation": "أسواق جديدة لمنتجات موجودة = market development.",
    "slide": 24
  },
  {
    "id": 34,
    "type": "mcq",
    "question": "Starbucks Coffee has recently begun selling and playing compilation CDs and is supporting its own XM satellite radio station. This represents which strategy for growth?",
    "options": [
      "product development",
      "market development",
      "market penetration",
      "diversification",
      "partner development"
    ],
    "answer": 3,
    "pageRef": 44,
    "explanation": "الـ CDs والراديو منتجات وسوق جديدين بره شغل القهوة = diversification.",
    "slide": 25
  },
  {
    "id": 35,
    "type": "mcq",
    "question": "Which of the following entails reducing the business portfolio by eliminating products that no longer fit the company's overall strategy?",
    "options": [
      "market segmentation",
      "the BCG approach",
      "product line extension",
      "downsizing",
      "market redesign"
    ],
    "answer": 3,
    "pageRef": 46,
    "explanation": "Downsizing: تقليل الـ portfolio بإنك تشيل المنتجات اللي مش مربحة أو مابقتش مناسبة للاستراتيجية.",
    "slide": 26
  },
  {
    "id": 36,
    "type": "mcq",
    "question": "Which of the following is NOT a reason that a firm might want to abandon products or markets?",
    "options": [
      "The market has changed, making some of the products less profitable.",
      "The firm has entered areas in which it does not have expertise.",
      "The economic environment is showing signs of recovery.",
      "The firm has grown too rapidly.",
      "The firm has not properly researched foreign markets which it has entered."
    ],
    "answer": 2,
    "pageRef": 46,
    "explanation": "تعافي الاقتصاد مش سبب إنك تسيب منتجات. الأسباب زي: قلة الربحية، نمو أسرع من اللازم، دخول مجالات من غير خبرة.",
    "slide": 26
  },
  {
    "id": 37,
    "type": "mcq",
    "question": "Each department in a company that carries out value-creating activities can be thought of as a link in the company's ________.",
    "options": [
      "market development",
      "product development",
      "business portfolio",
      "value chain",
      "value delivery network"
    ],
    "answer": 3,
    "pageRef": 46,
    "explanation": "الـ value chain هي سلسلة الأقسام اللي بتعمل أنشطة بتضيف قيمة (تصميم، إنتاج، تسويق، توصيل، دعم).",
    "slide": 27
  },
  {
    "id": 38,
    "type": "mcq",
    "question": "Jack Welch, CEO at General Electric, said that \"Companies can't give job security, only ________ can.\"",
    "options": [
      "development",
      "growth",
      "good strategy",
      "customers",
      "efficiency"
    ],
    "answer": 3,
    "pageRef": 47,
    "explanation": "جاك ولش قصده إن العملاء الراضيين هما الضمان الحقيقي لاستمرار الشركة والوظايف."
  },
  {
    "id": 39,
    "type": "mcq",
    "question": "Multinationals like Honda Motor Co. and Wal-Mart stores have designed programs to work closely with their suppliers to help them reduce their costs and improve quality. This illustrates the importance of an efficient ________.",
    "options": [
      "business portfolio",
      "low-cost operator",
      "product mix",
      "value delivery network",
      "value chain"
    ],
    "answer": 3,
    "pageRef": 47,
    "explanation": "التعاون مع الموردين علشان تحسنوا الأداء = value delivery network (الشركة + الموردين + الموزعين + العملاء).",
    "slide": 28
  },
  {
    "id": 40,
    "type": "mcq",
    "question": "Which of the following is the marketing logic by which a company hopes to achieve profitable customer relationships?",
    "options": [
      "price",
      "a consistent product mix",
      "the value delivery network",
      "marketing strategy",
      "differentiation"
    ],
    "answer": 3,
    "pageRef": 48,
    "explanation": "الـ marketing strategy هي المنطق اللي الشركة بتحقق بيه علاقات مربحة مع العملاء.",
    "slide": 29
  },
  {
    "id": 41,
    "type": "mcq",
    "question": "Lucy Ortiz is preparing a PowerPoint presentation of the marketing process to show at a sales meeting. ________ should appear in the center of her diagram depicting marketing strategies and the marketing mix.",
    "options": [
      "Sales goals",
      "Customer value and relationships",
      "Company objectives",
      "Customer retention rates",
      "Competitors"
    ],
    "answer": 1,
    "pageRef": 49,
    "explanation": "في الرسم، customer value and relationships في النص، وحواليها الاستراتيجية والـ marketing mix.",
    "slide": 29
  },
  {
    "id": 42,
    "type": "mcq",
    "question": "A sound marketing strategy begins with which of the following?",
    "options": [
      "customer analysis",
      "positioning",
      "differentiation",
      "promotion",
      "SWOT analysis"
    ],
    "answer": 0,
    "pageRef": 49,
    "explanation": "الاستراتيجية الصح بتبدأ من فهم العميل وتحليله (customer analysis)، وبعدين الـ segmentation والـ targeting.",
    "slide": 29
  },
  {
    "id": 43,
    "type": "mcq",
    "question": "Your firm is attempting to divide up the total market to determine the best segments it can serve. Which is the correct order of doing so?",
    "options": [
      "market segmentation, target marketing, market positioning",
      "target marketing, market positioning, market segmentation",
      "market positioning, market segmentation, target marketing",
      "market segmentation, market positioning, target marketing",
      "mass marketing, demographic segmentation, psychographic segmentation"
    ],
    "answer": 0,
    "pageRef": 49,
    "explanation": "الترتيب: segmentation (تقسم السوق)، وبعدين targeting (تختار)، وبعدين positioning (تحدد مكانك في ذهن العميل).",
    "slide": 30
  },
  {
    "id": 44,
    "type": "mcq",
    "question": "The process of customer-driven marketing involves which of the following?",
    "options": [
      "product; price; promotion; adaptation",
      "market segmentation; target marketing; differentiation; positioning",
      "marketing analysis; planning; implementation; feedback",
      "analysis; targeting; implementation; control",
      "problem identification; information search; decision; implementation"
    ],
    "answer": 1,
    "pageRef": 49,
    "explanation": "الـ customer-driven marketing فيه أربع حاجات: segmentation, targeting, differentiation, positioning.",
    "slide": 29
  },
  {
    "id": 45,
    "type": "mcq",
    "question": "Which of the following is the process of dividing a market into distinct groups of buyers with different needs, characteristics, or behaviors?",
    "options": [
      "market targeting",
      "market segmentation",
      "positioning",
      "marketing strategy",
      "differentiation"
    ],
    "answer": 1,
    "pageRef": 49,
    "explanation": "ده تعريف market segmentation.",
    "slide": 30
  },
  {
    "id": 46,
    "type": "mcq",
    "question": "Your new employer has asked you, as a new marketing graduate, to develop a group of potential customers who might respond in a similar way to a given set of marketing efforts. You have been asked to develop a(n) ________.",
    "options": [
      "target market",
      "market segment",
      "market",
      "market strategy",
      "undefined niche"
    ],
    "answer": 1,
    "pageRef": 49,
    "explanation": "الـ market segment مجموعة عملاء بيستجيبوا بنفس الشكل لنفس المجهود التسويقي.",
    "slide": 30
  },
  {
    "id": 47,
    "type": "mcq",
    "question": "Which of the following involves evaluating each market segment's attractiveness and selecting one or more segments to enter?",
    "options": [
      "market segmentation",
      "differentiation",
      "market targeting",
      "the market mix",
      "positioning"
    ],
    "answer": 2,
    "pageRef": 49,
    "explanation": "Market targeting: تقيّم جاذبية كل segment وتختار اللي هتدخله.",
    "slide": 31
  },
  {
    "id": 48,
    "type": "mcq",
    "question": "Which of the following is the place a product occupies in the consumer's mind relative to competition?",
    "options": [
      "position",
      "placement",
      "market segmentation",
      "market targeting",
      "product promotion"
    ],
    "answer": 0,
    "pageRef": 50,
    "explanation": "الـ position هو المكان اللي المنتج واخده في ذهن المستهلك مقارنة بالمنافسين.",
    "slide": 31
  },
  {
    "id": 49,
    "type": "mcq",
    "question": "Effective positioning begins with ________ the company's marketing offer in order to give consumers more perceived value.",
    "options": [
      "pricing",
      "aligning",
      "differentiating",
      "promoting",
      "placing"
    ],
    "answer": 2,
    "pageRef": 50,
    "explanation": "الـ positioning الناجح بيبدأ بالـ differentiation: تخلي عرضك مختلف فعلًا ويدي قيمة أعلى.",
    "slide": 29
  },
  {
    "id": 50,
    "type": "mcq",
    "question": "Which of the four Ps describes the goods-and-services combination the company offers to the target market?",
    "options": [
      "price",
      "promotion",
      "product",
      "place",
      "package"
    ],
    "answer": 2,
    "pageRef": 51,
    "explanation": "الـ Product هو مزيج السلع والخدمات اللي الشركة بتقدمه للسوق المستهدف.",
    "slide": 32
  },
  {
    "id": 51,
    "type": "mcq",
    "question": "In the four Ps of the marketing mix, design, packaging, services, and variety all fall under the category of ________.",
    "options": [
      "product",
      "price",
      "promotion",
      "place",
      "position"
    ],
    "answer": 0,
    "pageRef": 51,
    "explanation": "التصميم والتغليف والخدمات والتنوع كلها تحت Product.",
    "slide": 33
  },
  {
    "id": 52,
    "type": "mcq",
    "question": "Today the four Ps are compared to the four Cs. Product and place are called ________ and ________, respectively.",
    "options": [
      "convenience; customer solution",
      "customer cost; convenience",
      "communication; customer solution",
      "customer solution; convenience",
      "communication; convenience"
    ],
    "answer": 3,
    "pageRef": 52,
    "explanation": "الـ 4Cs من وجهة نظر العميل: product = customer solution، وplace = convenience (وprice = customer cost، وpromotion = communication)."
  },
  {
    "id": 53,
    "type": "mcq",
    "question": "In the marketing management functions, an SWOT analysis should ________ a marketing plan.",
    "options": [
      "precede",
      "coincide with",
      "follow",
      "evaluate",
      "take priority over"
    ],
    "answer": 0,
    "pageRef": 54,
    "explanation": "تحليل SWOT بيتعمل قبل الخطة التسويقية، علشان الخطة تتبني عليه.",
    "slide": 36
  },
  {
    "id": 54,
    "type": "mcq",
    "question": "In a basic SWOT analysis the \"T\" stands for ________.",
    "options": [
      "timing",
      "trust",
      "threats",
      "trade",
      "tangible"
    ],
    "answer": 2,
    "pageRef": 53,
    "explanation": "SWOT = Strengths, Weaknesses, Opportunities, Threats.",
    "slide": 35
  },
  {
    "id": 55,
    "type": "mcq",
    "question": "In a basic SWOT analysis, the \"S\" stands for ________.",
    "options": [
      "situation",
      "solutions",
      "satisfactions",
      "strengths",
      "strategy"
    ],
    "answer": 3,
    "pageRef": 53,
    "explanation": "الـ S في SWOT معناها Strengths (نقاط القوة).",
    "slide": 35
  },
  {
    "id": 56,
    "type": "mcq",
    "question": "In SWOT analysis, which of the following would be considered a strength?",
    "options": [
      "internal limitations",
      "trends in the market",
      "favorable factors in the environment",
      "factors that challenge the company's performance",
      "internal resources"
    ],
    "answer": 4,
    "pageRef": 53,
    "explanation": "الـ strengths قدرات وموارد داخلية بتساعد الشركة توصل لأهدافها.",
    "slide": 35
  },
  {
    "id": 57,
    "type": "mcq",
    "question": "In SWOT analysis, which of the following refers to factors in the external environment?",
    "options": [
      "strengths",
      "strategies",
      "weaknesses",
      "opportunities",
      "trends"
    ],
    "answer": 3,
    "pageRef": 53,
    "explanation": "الـ opportunities والـ threats عوامل خارجية، أما الـ strengths والـ weaknesses فداخلية.",
    "slide": 35
  },
  {
    "id": 58,
    "type": "mcq",
    "question": "The main section of the marketing plan presents a detailed ________ analysis of the current marketing situation.",
    "options": [
      "who, when, where",
      "when, where, how",
      "SWOT",
      "competitor",
      "economic"
    ],
    "answer": 2,
    "pageRef": 54,
    "explanation": "الجزء الرئيسي في الخطة بيعرض تحليل SWOT تفصيلي للوضع التسويقي الحالي.",
    "slide": 36
  },
  {
    "id": 59,
    "type": "mcq",
    "question": "A marketing plan begins with an executive summary, which quickly overviews goals and ________.",
    "options": [
      "budgets",
      "controls",
      "promotions",
      "recommendations",
      "obstacles"
    ],
    "answer": 3,
    "pageRef": 54,
    "explanation": "الـ executive summary بيلخص بسرعة أهم الأهداف والتوصيات.",
    "slide": 36
  },
  {
    "id": 60,
    "type": "mcq",
    "question": "According to the textbook, your boss is most likely referring to ________ when she mentions \"doing things right.\"",
    "options": [
      "strategy",
      "planning",
      "objectives",
      "implementation",
      "efficiency"
    ],
    "answer": 3,
    "pageRef": 55,
    "explanation": "\"Doing the right things\" دي الاستراتيجية، و\"doing things right\" دي التنفيذ (implementation).",
    "slide": 37
  },
  {
    "id": 61,
    "type": "mcq",
    "question": "IBM has its sales and marketing people assigned to markets in specific countries, regions, and districts. This is an example of which type of marketing organization?",
    "options": [
      "geographic",
      "product",
      "functional",
      "divisional",
      "psychographic"
    ],
    "answer": 0,
    "pageRef": 56,
    "explanation": "تقسيم فريق البيع على دول ومناطق = geographic organization.",
    "slide": 38
  },
  {
    "id": 62,
    "type": "mcq",
    "question": "Which of the following is the most common approach to marketing organization?",
    "options": [
      "geographic",
      "product management",
      "functional",
      "divisional",
      "combination"
    ],
    "answer": 2,
    "pageRef": 56,
    "explanation": "أشهر شكل لتنظيم قسم التسويق هو functional organization.",
    "slide": 38
  },
  {
    "id": 63,
    "type": "mcq",
    "question": "Berman Electric, a chain of 18 appliance stores, has a marketing organization in which specialists head different marketing activities. What is this type of organization called?",
    "options": [
      "geographic",
      "product",
      "organic",
      "functional",
      "market"
    ],
    "answer": 3,
    "pageRef": 56,
    "explanation": "متخصصين كل واحد ماسك نشاط تسويقي = functional organization.",
    "slide": 38
  },
  {
    "id": 64,
    "type": "mcq",
    "question": "Modern marketing departments are arranged in the following ways, EXCEPT which one?",
    "options": [
      "functional organization",
      "geographic organization",
      "product management organization",
      "market management organization",
      "strategic management organization"
    ],
    "answer": 4,
    "pageRef": 56,
    "explanation": "الأشكال أربعة: functional, geographic, product management, market/customer management. مفيش \"strategic management organization\".",
    "slide": 38
  },
  {
    "id": 65,
    "type": "mcq",
    "question": "The ________ organizational format was first used by Procter and Gamble in 1929.",
    "options": [
      "geographic management",
      "functional",
      "product management",
      "customer management",
      "market management"
    ],
    "answer": 2,
    "pageRef": 56,
    "explanation": "تنظيم إدارة المنتج (product management) أول مرة استخدمته P&G سنة 1929."
  },
  {
    "id": 66,
    "type": "mcq",
    "question": "The ________ organizational system's main advantage is that the company is organized around the needs of specific market segments.",
    "options": [
      "market management",
      "geographic",
      "product management",
      "vertical",
      "functional"
    ],
    "answer": 0,
    "pageRef": 56,
    "explanation": "في الـ market management الشركة متنظمة حوالين احتياجات شرايح معينة من السوق.",
    "slide": 38
  },
  {
    "id": 67,
    "type": "mcq",
    "question": "An increasingly large number of firms are changing their organizational focus from ________ to ________.",
    "options": [
      "product management; functional management",
      "product management; geographic management",
      "brand management; customer management",
      "geographic management; functional management",
      "global management; regional management"
    ],
    "answer": 2,
    "pageRef": 57,
    "explanation": "شركات كتير بتتحول من التركيز على البراند (brand management) للتركيز على العميل (customer management)."
  },
  {
    "id": 68,
    "type": "mcq",
    "question": "Evaluating the results of marketing strategies and plans and taking corrective action to ensure that objectives are attained is called ________.",
    "options": [
      "marketing control",
      "strategic control",
      "operating control",
      "developmental control",
      "efficiency"
    ],
    "answer": 0,
    "pageRef": 57,
    "explanation": "تقييم نتايج الاستراتيجيات والخطط وعمل تصحيح علشان الأهداف تتحقق = marketing control.",
    "slide": 39
  },
  {
    "id": 69,
    "type": "mcq",
    "question": "The marketing control process entails the following steps in order: setting goals, ________, evaluating performance, and ________.",
    "options": [
      "evaluating goals; measuring performance",
      "achieving goals; measuring performance",
      "taking corrective action; measuring performance",
      "measuring performance; taking corrective action",
      "taking corrective action; following up"
    ],
    "answer": 3,
    "pageRef": 57,
    "explanation": "الترتيب: تحط أهداف، تقيس الأداء، تقيّمه، وتعمل تصحيح (corrective action).",
    "slide": 39
  },
  {
    "id": 70,
    "type": "mcq",
    "question": "Which of the following is NOT a step in the marketing control process?",
    "options": [
      "setting goals",
      "measuring performance",
      "taking corrective action",
      "defining the mission",
      "evaluating the causes of gaps between expected and actual performance"
    ],
    "answer": 3,
    "pageRef": 57,
    "explanation": "تحديد الـ mission خطوة في التخطيط الاستراتيجي مش في الـ marketing control.",
    "slide": 39
  },
  {
    "id": 71,
    "type": "mcq",
    "question": "Ensuring that the company achieves the sales, profits, and other goals set out in its annual marketing plan is the purpose of ________.",
    "options": [
      "marketing control",
      "operating control",
      "strategic control",
      "ROMI",
      "a marketing audit"
    ],
    "answer": 1,
    "pageRef": 57,
    "explanation": "Operating control بيتأكد إن أهداف الخطة السنوية (مبيعات، أرباح) بتتحقق.",
    "slide": 39
  },
  {
    "id": 72,
    "type": "mcq",
    "question": "Which of the following involves looking at whether a company's basic strategies are well matched to its opportunities?",
    "options": [
      "operating control",
      "marketing control",
      "strategic control",
      "ROMI",
      "portfolio analysis"
    ],
    "answer": 2,
    "pageRef": 57,
    "explanation": "Strategic control بيشوف هل استراتيجيات الشركة الأساسية مناسبة لفرصها.",
    "slide": 39
  },
  {
    "id": 73,
    "type": "mcq",
    "question": "Which of the following is a comprehensive and systematic analysis of a company's environment, objectives, strategies, and activities that is conducted by an outside and objective party?",
    "options": [
      "a marketing plan",
      "a marketing audit",
      "a marketing mix analysis",
      "a portfolio analysis",
      "SWOT analysis"
    ],
    "answer": 1,
    "pageRef": 57,
    "explanation": "الـ marketing audit فحص شامل ومنظم لبيئة وأهداف واستراتيجيات وأنشطة الشركة، وبيعمله طرف خارجي محايد."
  },
  {
    "id": 74,
    "type": "mcq",
    "question": "Which of the following measures the profits generated by investments in marketing activities?",
    "options": [
      "SWOT analysis",
      "a marketing audit",
      "an executive summary",
      "marketing ROI",
      "a budget"
    ],
    "answer": 3,
    "pageRef": 58,
    "explanation": "Marketing ROI بيقيس الأرباح اللي جاية من الاستثمار في التسويق.",
    "slide": 40
  },
  {
    "id": 75,
    "type": "mcq",
    "question": "Which of the following would NOT be useful in determining marketing ROI?",
    "options": [
      "a marketing dashboard",
      "brand awareness",
      "market share",
      "SWOT analysis",
      "customer equity"
    ],
    "answer": 3,
    "pageRef": 58,
    "explanation": "تحليل SWOT بيوصف الوضع، مش بيقيس عائد. الـ ROI بيتقاس بحاجات زي الوعي بالبراند والحصة السوقية وcustomer equity.",
    "slide": 40
  },
  {
    "id": 76,
    "type": "tf",
    "question": "Mission statements should be realistic and general in nature.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 39,
    "explanation": "الـ mission لازم يكون واقعي ومحدد (specific)، مش عام.",
    "slide": 6
  },
  {
    "id": 77,
    "type": "tf",
    "question": "ABC Fortunes has just developed a formal statement of its purpose. This firm has put together a mission statement.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 39,
    "explanation": "البيان الرسمي لغرض الشركة هو الـ mission statement.",
    "slide": 6
  },
  {
    "id": 78,
    "type": "tf",
    "question": "Mission statements should both emphasize the company's strengths in the marketplace and be motivating.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 39,
    "explanation": "دي من صفات الـ mission الكويس: يبرز نقاط القوة ويحفز.",
    "slide": 6
  },
  {
    "id": 79,
    "type": "tf",
    "question": "At America Online, \"we create customer connectivity, anytime, anywhere,\" is a product-oriented business definition.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 39,
    "explanation": "\"بنخلق تواصل العملاء في أي وقت ومكان\" بيركز على احتياج العميل، يعني market-oriented.",
    "slide": 7
  },
  {
    "id": 80,
    "type": "tf",
    "question": "\"At Nike, we sell shoes\" is a market-oriented business definition.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 40,
    "explanation": "\"بنبيع جزم\" تعريف مبني على المنتج (product-oriented).",
    "slide": 7
  },
  {
    "id": 81,
    "type": "tf",
    "question": "A firm's mission statement should be the basis for both its business and marketing objectives.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 40,
    "explanation": "التيست بانك معتبرها False، بس الاسلايدات بتقول إن الـ mission بيتحول لأهداف تفصيلية لكل مستوى في الإدارة. الإجابة دي محتاجة مراجعة.",
    "slide": 8
  },
  {
    "id": 82,
    "type": "tf",
    "question": "The major activity in strategic planning is strategic business unit planning, whereby management evaluates the products and businesses making up the company.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 41,
    "explanation": "اللي بيقيّم المنتجات والأعمال اللي في الشركة اسمه portfolio analysis، مش SBU planning.",
    "slide": 9
  },
  {
    "id": 83,
    "type": "tf",
    "question": "When designing business portfolios, most companies are well advised to add a broad range of products and businesses to their organization.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 41,
    "explanation": "الهدف مش إنك تزود أكبر عدد من المنتجات؛ الـ portfolio بيتختار حسب الفرص ونقاط القوة، وأحيانًا بتقلله (downsizing).",
    "slide": 26
  },
  {
    "id": 84,
    "type": "tf",
    "question": "The purpose of strategic planning is to find ways in which your company can best use its strengths to take advantage of attractive opportunities in the environment.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 41,
    "explanation": "الهدف من التخطيط الاستراتيجي إنك تستغل نقاط قوتك في الفرص المتاحة.",
    "slide": 4
  },
  {
    "id": 85,
    "type": "tf",
    "question": "In the BCG matrix, \"dogs\" are low-growth businesses and products that do not generate enough cash to maintain themselves.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 42,
    "explanation": "الـ dogs ممكن تكسب كفاية تغطي نفسها، بس مش مصدر كبير للفلوس.",
    "slide": 21
  },
  {
    "id": 86,
    "type": "tf",
    "question": "The growth strategy of diversification involves offering modified or new products to current markets.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 46,
    "explanation": "تقديم منتجات جديدة أو معدلة للسوق الحالي اسمه product development مش diversification.",
    "slide": 25
  },
  {
    "id": 87,
    "type": "tf",
    "question": "When an organization identifies and develops new markets for its current products and services, it is engaged in market development.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 45,
    "explanation": "أسواق جديدة لمنتجات موجودة = market development.",
    "slide": 24
  },
  {
    "id": 88,
    "type": "tf",
    "question": "When a firm finds products or businesses that no longer fit its overall strategy, it must carefully milk, harvest, or better develop them.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 46,
    "explanation": "المنتجات اللي مابقتش مناسبة للاستراتيجية بتتشال (downsizing)، مش نحلبها أو نطورها.",
    "slide": 26
  },
  {
    "id": 89,
    "type": "tf",
    "question": "In today's marketplace, competition increasingly takes place between entire value delivery networks rather than between individual competitors.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 48,
    "explanation": "المنافسة دلوقتي بين شبكات قيمة كاملة (value delivery networks) مش بين شركة وشركة بس.",
    "slide": 28
  },
  {
    "id": 90,
    "type": "tf",
    "question": "To improve its value delivery network, a company needs to examine the value chains of its suppliers and distributors.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 47,
    "explanation": "علشان تحسّن الشبكة لازم تبص كمان على الـ value chains بتاعة الموردين والموزعين.",
    "slide": 28
  },
  {
    "id": 91,
    "type": "tf",
    "question": "Mandros International Foods evaluates each market segment's attractiveness and selects one or more segments to enter when considering adding new lines of imported foods. Mandros is engaged in selective marketing.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 49,
    "explanation": "تقييم الشرايح واختيار واحدة أو أكتر اسمه market targeting (target marketing) مش selective marketing.",
    "slide": 31
  },
  {
    "id": 92,
    "type": "tf",
    "question": "The image of a product in the minds of consumers is called market segmentation.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 50,
    "explanation": "صورة المنتج في ذهن المستهلك اسمها positioning مش segmentation.",
    "slide": 31
  },
  {
    "id": 93,
    "type": "tf",
    "question": "A market segment consists of consumers who respond in different ways to a given set of marketing efforts.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 49,
    "explanation": "الـ market segment ناس بيستجيبوا بشكل متشابه (similar) لنفس المجهود التسويقي.",
    "slide": 30
  },
  {
    "id": 94,
    "type": "tf",
    "question": "Holiday Inn has divided the total customer market into smaller segments and selected the most promising segments. Deciding what position it wants to occupy in these segments is called targeting.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 50,
    "explanation": "تحديد المكانة اللي عايز المنتج ياخدها في الشريحة اسمه positioning مش targeting.",
    "slide": 31
  },
  {
    "id": 95,
    "type": "tf",
    "question": "When a company positions its product, it should first identify possible customer value differences within a market segment that could be the basis of a competitive advantage for the product.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 50,
    "explanation": "في الـ positioning بتدور الأول على الاختلافات في القيمة اللي ممكن تديك ميزة تنافسية.",
    "slide": 31
  },
  {
    "id": 96,
    "type": "tf",
    "question": "The marketing mix consists of product, price, place, positioning, and promotion.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 48,
    "explanation": "الأربع Ps: product, price, place, promotion. الـ positioning مش منهم.",
    "slide": 32
  },
  {
    "id": 97,
    "type": "tf",
    "question": "Guided by marketing strategy, the company designs a marketing mix made up of factors under its control: product, price, place, and promotion.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 48,
    "explanation": "ده بالظبط الـ marketing mix: أدوات في إيد الشركة.",
    "slide": 32
  },
  {
    "id": 98,
    "type": "tf",
    "question": "One valid criticism of the four Ps concept is that services are not considered.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 52,
    "explanation": "الخدمات داخلة تحت Product أصلًا.",
    "slide": 33
  },
  {
    "id": 99,
    "type": "tf",
    "question": "The four Ps concept takes the seller's view of the market.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 52,
    "explanation": "التيست بانك معتبرها False، بس المعروف في المنهج إن الـ 4Ps وجهة نظر البائع، وعلشان كده اتعمل الـ 4Cs للمشتري. الإجابة دي محتاجة مراجعة."
  },
  {
    "id": 100,
    "type": "tf",
    "question": "The four marketing management functions are analysis, planning, implementation, and control.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 53,
    "explanation": "التيست بانك معتبرها False، بس رسمة الاسلايدات بتقول إن وظائف إدارة التسويق هي analysis, planning, implementation, control. الإجابة دي محتاجة مراجعة.",
    "slide": 34
  },
  {
    "id": 111,
    "type": "mcq",
    "question": "Starbucks has an annual plan in place to deal with the company's current SBUs and their operations. However, as a growth-oriented firm, Starbucks is interested in both domestic and international markets. This requires Starbucks to constantly monitor the environment and adapt to the opportunities with which it is presented. To best take advantage of its constantly changing environment, Starbucks should do which of the following?",
    "options": [
      "write a mission statement",
      "follow supporting objectives",
      "conduct strategic planning",
      "conduct profit analysis",
      "shorten its value delivery network"
    ],
    "answer": 2,
    "pageRef": 38,
    "explanation": "التكيف مع بيئة متغيرة واستغلال الفرص = strategic planning.",
    "slide": 4
  },
  {
    "id": 112,
    "type": "mcq",
    "question": "Monsanto operates in many businesses, including pharmaceuticals and food products. The company defines its ________ as creating \"abundant food and a healthy environment.\"",
    "options": [
      "strategy",
      "marketing development",
      "business portfolio",
      "value-delivery network",
      "mission"
    ],
    "answer": 4,
    "pageRef": 39,
    "explanation": "\"توفير غذاء وفير وبيئة صحية\" بيوصف غرض الشركة = mission.",
    "slide": 6
  },
  {
    "id": 113,
    "type": "mcq",
    "question": "The current mission statement of the Girl Scouts of America reads \"where girls grow strong.\" The organization's former mission statement had read \"to prepare young girls for motherhood and wifely duties.\" This change reflects the guideline that mission statements should be ________.",
    "options": [
      "realistic",
      "motivating",
      "narrow",
      "market-oriented",
      "specific"
    ],
    "answer": 3,
    "pageRef": 39,
    "explanation": "اتحولت من دور محدد للبنات لاحتياج أوسع (البنات تكبر قوية)، يعني market-oriented.",
    "slide": 6
  },
  {
    "id": 114,
    "type": "mcq",
    "question": "A vendor for Ford Motor Company received the following message from one of Ford's marketing managers: \"As we move forward during the 21st century, Ford is committed to building profitable customer relationships by creating environmentally better cars and getting them to market faster at lower costs.\" The marketing manager is referring to Ford's ________.",
    "options": [
      "marketing strategy",
      "marketing mix",
      "business portfolio",
      "mission statement",
      "business objectives"
    ],
    "answer": 3,
    "pageRef": 39,
    "explanation": "ده بيوصف التزام الشركة وغرضها تجاه العملاء = mission statement.",
    "slide": 6
  },
  {
    "id": 115,
    "type": "mcq",
    "question": "When the makers of a ballpoint pen state they are in the communication equipment business, they are defining their mission too ________.",
    "options": [
      "narrowly",
      "realistically",
      "specifically",
      "broadly",
      "futuristically"
    ],
    "answer": 3,
    "pageRef": 39,
    "explanation": "صانع قلم بيقول إنه في \"معدات الاتصال\" كده وسّع تعريف شغله أوي (too broadly).",
    "slide": 6
  },
  {
    "id": 116,
    "type": "mcq",
    "question": "Kimball Gardens is a company that operates as two distinct businesses: one that sells lawn and garden products and one that markets booklets. Each business is called a ________.",
    "options": [
      "separate entity",
      "strategic business unit (SBU)",
      "cash cow",
      "star",
      "business portfolio"
    ],
    "answer": 1,
    "pageRef": 41,
    "explanation": "كل نشاط منفصل له مهمة وأهداف خاصة = SBU.",
    "slide": 10
  },
  {
    "id": 117,
    "type": "mcq",
    "question": "The pharmaceuticals division of Omni Healthcare holds low market share in a high-growth market. In order to increase market share, managers would be most likely to decide which of the following?",
    "options": [
      "hold the pharmaceuticals division's share",
      "implement a harvest strategy",
      "use money from a cash cow to promote the pharmaceuticals division",
      "divest the SBU",
      "diversify the pharmaceutical division"
    ],
    "answer": 2,
    "pageRef": 42,
    "explanation": "نمو عالي وحصة قليلة = question mark، ومحتاج فلوس (من cash cow) علشان يكبر حصته.",
    "slide": 21
  },
  {
    "id": 118,
    "type": "mcq",
    "question": "Wal-Mart, the world's largest retailer, has successfully launched its stores in Mexico, Canada, the U.K., and Germany, and other nations. This is an example of how Wal-Mart is pursuing ________ as a growth strategy.",
    "options": [
      "market penetration",
      "product development",
      "demographic market development",
      "geographic market development",
      "diversification"
    ],
    "answer": 3,
    "pageRef": 45,
    "explanation": "فتح فروع في دول جديدة = market development جغرافي.",
    "slide": 24
  },
  {
    "id": 119,
    "type": "mcq",
    "question": "Fence Patrol has developed an entirely new mounting system for chain link fences. Although they are a local company, through the acquisition of a distributor they now have the ability to market their products nationwide. Fence Patrol is most likely to be following a ________ strategy.",
    "options": [
      "market penetration",
      "market development",
      "diversification",
      "divesting",
      "product development"
    ],
    "answer": 2,
    "pageRef": 46,
    "explanation": "منتج جديد تمامًا ومعاه سوق جديد (على مستوى الدولة) = diversification.",
    "slide": 25
  },
  {
    "id": 120,
    "type": "mcq",
    "question": "The Bank of New York bought Pershing, an off-shore investment firm with operations in India, from Credit Suisse First Boston. The Bank of New York is pursuing a ________.",
    "options": [
      "product development strategy",
      "product adaptation strategy",
      "downsizing strategy",
      "diversification strategy",
      "market penetration strategy"
    ],
    "answer": 3,
    "pageRef": 46,
    "explanation": "شرا شركة برة مجال ومنتجات البنك الحالية = diversification.",
    "slide": 25
  },
  {
    "id": 121,
    "type": "mcq",
    "question": "Acme, Inc., has slightly modified the production processes of its widgets and gadgets in order to tap into the Eastern European market. Acme is likely following a ________ strategy.",
    "options": [
      "market penetration",
      "market development",
      "diversification",
      "harvesting",
      "product development"
    ],
    "answer": 1,
    "pageRef": 45,
    "explanation": "نفس المنتجات تقريبًا لسوق جديد (شرق أوروبا) = market development.",
    "slide": 24
  },
  {
    "id": 122,
    "type": "mcq",
    "question": "Disney is identifying and developing new markets for its theme parks. Disney is exploring possibilities for ________.",
    "options": [
      "market penetration",
      "market development",
      "diversification",
      "harvesting",
      "product development"
    ],
    "answer": 1,
    "pageRef": 45,
    "explanation": "أسواق جديدة لنفس الملاهي = market development.",
    "slide": 24
  },
  {
    "id": 123,
    "type": "mcq",
    "question": "For Hyundai Corporation, customers who care about the price of a car and its operating economy make up one ________.",
    "options": [
      "market position",
      "value network",
      "market segment",
      "customer extension",
      "value chain"
    ],
    "answer": 2,
    "pageRef": 49,
    "explanation": "عملاء مهتمين بنفس الحاجة (السعر وتكلفة التشغيل) = market segment.",
    "slide": 30
  },
  {
    "id": 124,
    "type": "mcq",
    "question": "Favorite Memories specializes in serving gift shoppers that major competitors overlook and ignore. Which of the following best describes Favorite Memories?",
    "options": [
      "market follower",
      "market challenger",
      "market seeker",
      "market nicher",
      "full market coverer"
    ],
    "answer": 3,
    "pageRef": 49,
    "explanation": "التركيز على شريحة صغيرة المنافسين الكبار مهملينها = market nicher."
  },
  {
    "id": 125,
    "type": "mcq",
    "question": "Saturn is \"a different kind of company, different kind of a car\"; the Hummer is \"like nothing else.\" These statements reflect a firm's ________.",
    "options": [
      "product portfolio",
      "target markets",
      "market positioning",
      "strategy",
      "niche"
    ],
    "answer": 2,
    "pageRef": 50,
    "explanation": "الجمل دي بتحدد صورة ومكانة المنتج في ذهن العميل = positioning.",
    "slide": 31
  },
  {
    "id": 126,
    "type": "mcq",
    "question": "Harris, the marketing manager at a small sports retail chain, has conducted a marketing analysis. He has investigated the company's internal resources and situational factors, as well as factors and trends in the competitive sports retail chain market. Which of the following has Harris completed?",
    "options": [
      "a SWOT analysis",
      "a business portfolio analysis",
      "an executive summary",
      "a marketing plan",
      "a marketing mix"
    ],
    "answer": 0,
    "pageRef": 53,
    "explanation": "تحليل موارد الشركة الداخلية والعوامل الخارجية = SWOT analysis.",
    "slide": 35
  },
  {
    "id": 127,
    "type": "mcq",
    "question": "Which of the following most accurately identifies a difference between a weakness and a threat in SWOT analysis?",
    "options": [
      "A company is more able to change a threat than a weakness.",
      "A company is more able to change a weakness than a threat.",
      "A company can be more negatively affected by a weakness than by a threat.",
      "A company can be more negatively affected by a threat than by a weakness.",
      "A company can more easily identify threats than weaknesses."
    ],
    "answer": 1,
    "pageRef": 53,
    "explanation": "الـ weaknesses داخلية فالشركة تقدر تغيرها، أما الـ threats خارجية صعب تتحكم فيها.",
    "slide": 35
  },
  {
    "id": 128,
    "type": "mcq",
    "question": "Emerson Studios, a chain of 25 portrait stores in five states, has organized its marketing organization into groups headed by a sales manager, an advertsing manager, and a customer-service manager. What type of organization is this?",
    "options": [
      "geographic",
      "product",
      "functional",
      "customer",
      "market"
    ],
    "answer": 2,
    "pageRef": 56,
    "explanation": "رؤساء لكل وظيفة تسويقية (مبيعات، إعلان، خدمة) = functional organization.",
    "slide": 38
  },
  {
    "id": 129,
    "type": "mcq",
    "question": "Juanita Castro is looking at whether her company's strategies are well matched to its opportunities. Juanita is utilizing ________.",
    "options": [
      "marketing control",
      "operating control",
      "strategic control",
      "SWOT analysis",
      "a marketing audit"
    ],
    "answer": 2,
    "pageRef": 57,
    "explanation": "هل الاستراتيجيات مناسبة للفرص؟ ده strategic control.",
    "slide": 39
  },
  {
    "id": 130,
    "type": "mcq",
    "question": "As Starbucks continues to grow, it is faced with myriad challenges and surprises during the implementation of marketing plans. Hence, the marketing department must practice constant ________.",
    "options": [
      "customer management",
      "corrective action",
      "performance analysis",
      "marketing control",
      "environmental scanning"
    ],
    "answer": 3,
    "pageRef": 57,
    "explanation": "متابعة تنفيذ الخطط والتصحيح المستمر = marketing control.",
    "slide": 39
  },
  {
    "id": 131,
    "type": "mcq",
    "question": "Fun-Spot Fun Park began as a small amusement park in 1985 with a merry-go-round, slide, pony rides, and ice cream stand. Fun-Spot's philosophy is: 'We\\'re here to make you happy!'. Fun-Spot's mission is ________.",
    "options": [
      "product-oriented",
      "technology-oriented",
      "market-oriented",
      "too specific",
      "too focused on profits"
    ],
    "answer": 2,
    "pageRef": 39,
    "explanation": "\"إحنا هنا علشان نبسطكم\" بيركز على احتياج العميل = market-oriented.",
    "slide": 6
  },
  {
    "id": 132,
    "type": "mcq",
    "question": "Into which quadrant of the BCG matrix does Fun-Spot fall? (High-growth, high-share family attraction)",
    "options": [
      "star",
      "question mark",
      "profit center",
      "diversification",
      "dog"
    ],
    "answer": 0,
    "pageRef": 41,
    "explanation": "نمو عالي وحصة سوقية عالية = star.",
    "slide": 21
  },
  {
    "id": 133,
    "type": "mcq",
    "question": "Ron and Gail plan to lower prices in an effort to encourage customers to stay longer, visit more often, and spend more money during each visit. What type of strategy are Ron and Gail planning?",
    "options": [
      "market penetration",
      "market development",
      "product development",
      "customer development",
      "diversification"
    ],
    "answer": 0,
    "pageRef": 43,
    "explanation": "يخلوا العملاء الحاليين ييجوا أكتر ويصرفوا أكتر من غير تغيير المنتج = market penetration.",
    "slide": 24
  },
  {
    "id": 134,
    "type": "mcq",
    "question": "Gail and Ron strive to provide new offerings and entertainment options for their visitors. What type of strategy is this?",
    "options": [
      "market penetration",
      "market development",
      "product development",
      "customer development",
      "diversification"
    ],
    "answer": 2,
    "pageRef": 45,
    "explanation": "عروض وترفيه جديد لنفس الزوار = product development.",
    "slide": 25
  },
  {
    "id": 135,
    "type": "mcq",
    "question": "Which of the following would be classified as an opportunity in a SWOT analysis of Fun Spot?",
    "options": [
      "A rival amusement park announces plans to open three new rides next season.",
      "A new luxury hotel is being constructed in the area, with the aim of luring more high-spending families on vacation.",
      "Gail and Ron have paid off the mortgage on Fun Spot, significantly reducing their monthly expenses.",
      "Fun Spot employees tend to be enthusiastic and young, projecting an image of fun and vitality at Fun Spot.",
      "Fun Spot plans to further diversify its offerings by beginning a two-week summer camp for elementary school students."
    ],
    "answer": 1,
    "pageRef": 53,
    "explanation": "الـ opportunity عامل خارجي إيجابي: فندق جديد هيجيب عائلات أكتر. الباقي تهديد أو نقاط قوة أو خطط داخلية.",
    "slide": 35
  }
];

window.marketingQuiz2Questions = marketingQuiz2Questions;

// ==========================================================================
// Marketing (GEN G119) — Chapter 3 Test Bank Master Data (Complete 125 Questions)
// ==========================================================================
const marketingQuiz3Questions = [
  {
    "id": 1,
    "type": "mcq",
    "question": "You are directed to study the actors close to the company that affect its ability to serve its customers-departments within the company, suppliers, marketing intermediaries, customer markets, competitors, and publics. What are you studying?",
    "options": [
      "the macroenvironment",
      "the microenvironment",
      "the marketing environment",
      "the demographic environment",
      "the global environment"
    ],
    "answer": 1,
    "pageRef": 66,
    "explanation": "الأطراف القريبة من الشركة اللي بتأثر على خدمتها للعميل = microenvironment.",
    "slide": 5
  },
  {
    "id": 2,
    "type": "mcq",
    "question": "Which of the following terms is used to describe the factors and forces outside marketing that affect marketing management's ability to build and maintain successful relationships with target customers?",
    "options": [
      "the marketing environment",
      "the cultural environment",
      "strategic planning",
      "target markets",
      "the marketing mix"
    ],
    "answer": 0,
    "pageRef": 66,
    "explanation": "العوامل والقوى اللي برة التسويق وبتأثر على علاقتك بالعملاء = marketing environment.",
    "slide": 4
  },
  {
    "id": 3,
    "type": "mcq",
    "question": "You are directed to study the demographic, economic, natural, technological, political, and cultural factors that are larger societal forces affecting your company. What are you studying?",
    "options": [
      "the macroenvironment",
      "the microenvironment",
      "the external environment",
      "the marketing mix",
      "the global environment"
    ],
    "answer": 0,
    "pageRef": 66,
    "explanation": "القوى الاجتماعية الأكبر (ديموغرافية، اقتصادية، طبيعية، تكنولوجية، سياسية، ثقافية) = macroenvironment.",
    "slide": 18
  },
  {
    "id": 4,
    "type": "mcq",
    "question": "Which of the following is NOT a type of factor in a company's macroenvironment?",
    "options": [
      "demographic",
      "economic",
      "technological",
      "competitive",
      "political"
    ],
    "answer": 3,
    "pageRef": 66,
    "explanation": "المنافسين من الـ microenvironment، مش من قوى الـ macroenvironment.",
    "slide": 18
  },
  {
    "id": 5,
    "type": "mcq",
    "question": "All of the groups within a company are called the ________.",
    "options": [
      "culture",
      "diversity",
      "internal environment",
      "climate",
      "range"
    ],
    "answer": 2,
    "pageRef": 67,
    "explanation": "كل المجموعات جوه الشركة (الإدارة العليا، المالية، R&D، المشتريات...) هي الـ internal environment.",
    "slide": 13
  },
  {
    "id": 6,
    "type": "mcq",
    "question": "Which type of organization helps companies to stock and move goods from their points of origin to their destination?",
    "options": [
      "financial intermediaries",
      "physical distribution firms",
      "marketing services agencies",
      "resellers",
      "suppliers"
    ],
    "answer": 1,
    "pageRef": 68,
    "explanation": "الـ physical distribution firms بتساعد الشركة تخزن وتنقل البضاعة من مكان إنتاجها لمكان وصولها.",
    "slide": 15
  },
  {
    "id": 7,
    "type": "mcq",
    "question": "Banks, credit companies, insurance companies, and other businesses that help finance transactions or insure against the risks associated with the buying and selling of goods and services are referred to as ________.",
    "options": [
      "financial intermediaries",
      "physical distribution firms",
      "marketing services agencies",
      "resellers",
      "wholesalers"
    ],
    "answer": 0,
    "pageRef": 68,
    "explanation": "البنوك وشركات التأمين والائتمان بتمول وتأمّن المعاملات = financial intermediaries.",
    "slide": 15
  },
  {
    "id": 8,
    "type": "mcq",
    "question": "Currently, Diego Calabresa is employed by a firm that conducts marketing research and creates ads for other companies that help them target and promote their products to the right markets. Who is Diego's employer?",
    "options": [
      "a financial intermediary",
      "a physical distribution firm",
      "a marketing service agency",
      "a reseller",
      "a green marketer"
    ],
    "answer": 2,
    "pageRef": 68,
    "explanation": "شركات البحوث والإعلان اللي بتساعدك تستهدف وتروّج لمنتجاتك = marketing services agencies.",
    "slide": 15
  },
  {
    "id": 9,
    "type": "mcq",
    "question": "A ________ is defined as any group that has an actual or potential interest in, or impact on, an organization's ability to achieve its objectives.",
    "options": [
      "team",
      "competitor",
      "market",
      "public",
      "intermediary"
    ],
    "answer": 3,
    "pageRef": 69,
    "explanation": "الـ public أي مجموعة ليها اهتمام أو تأثير على قدرة المؤسسة تحقق أهدافها.",
    "slide": 17
  },
  {
    "id": 10,
    "type": "mcq",
    "question": "Which of the following is NOT an example of the type of public that is part of a company's marketing environment?",
    "options": [
      "financial",
      "media",
      "government",
      "citizen-action",
      "marketing department"
    ],
    "answer": 4,
    "pageRef": 69,
    "explanation": "قسم التسويق جزء من الشركة نفسها، مش نوع من أنواع الـ publics.",
    "slide": 17
  },
  {
    "id": 11,
    "type": "mcq",
    "question": "A radio station that carries news, features, and editorial opinions about your area is which type of public?",
    "options": [
      "financial",
      "media",
      "citizen-action",
      "local",
      "government"
    ],
    "answer": 1,
    "pageRef": 69,
    "explanation": "محطة راديو بتنقل أخبار وآراء = media public.",
    "slide": 17
  },
  {
    "id": 12,
    "type": "mcq",
    "question": "A consumer organization, environmental group, or minority group has challenged your firm's stand on a local issue. Your firm is being challenged by a ________ public.",
    "options": [
      "local",
      "general",
      "government",
      "citizen-action",
      "media"
    ],
    "answer": 3,
    "pageRef": 69,
    "explanation": "جمعيات المستهلكين والبيئة والأقليات = citizen-action publics.",
    "slide": 17
  },
  {
    "id": 13,
    "type": "mcq",
    "question": "Workers, managers, and members of the board are all part of a company's ________ public.",
    "options": [
      "general",
      "internal",
      "local",
      "intermediary",
      "market"
    ],
    "answer": 1,
    "pageRef": 69,
    "explanation": "العمال والمديرين ومجلس الإدارة = internal publics.",
    "slide": 17
  },
  {
    "id": 14,
    "type": "mcq",
    "question": "Percy Original caters to a market of individuals and households that buys goods and services for personal consumption. Percy Original caters to a ________ market.",
    "options": [
      "business",
      "reseller",
      "government",
      "consumer",
      "marketing intermediary"
    ],
    "answer": 3,
    "pageRef": 69,
    "explanation": "اللي بيشتري للاستهلاك الشخصي (أفراد وأسر) = consumer market."
  },
  {
    "id": 15,
    "type": "mcq",
    "question": "Which type of market buys goods and services for further processing or for use in the production process?",
    "options": [
      "business",
      "reseller",
      "wholesale",
      "consumer",
      "retail"
    ],
    "answer": 0,
    "pageRef": 69,
    "explanation": "اللي بيشتري علشان يصنّع أو يستخدم في الإنتاج = business market."
  },
  {
    "id": 16,
    "type": "mcq",
    "question": "Which type of market buys goods and services to produce public services or to transfer them to others who need them?",
    "options": [
      "government",
      "reseller",
      "wholesale",
      "consumer",
      "retail"
    ],
    "answer": 0,
    "pageRef": 69,
    "explanation": "اللي بيشتري علشان يقدم خدمات عامة أو يوزع على المحتاجين = government market."
  },
  {
    "id": 17,
    "type": "mcq",
    "question": "Rachel Patino works for a wholesale company called Distributors Unlimited. She is responsible for buying and selling goods at a profit to small retailers. What is her market?",
    "options": [
      "business",
      "reseller",
      "wholesale",
      "consumer",
      "retail"
    ],
    "answer": 1,
    "pageRef": 69,
    "explanation": "اللي بيشتري ويعيد البيع بمكسب (زي الجملة) = reseller market."
  },
  {
    "id": 18,
    "type": "mcq",
    "question": "Your marketing department is currently researching the size, density, location, age, and occupations of your target market. Which environment is being researched?",
    "options": [
      "demographic",
      "psychographic",
      "economic",
      "geographic",
      "cultural"
    ],
    "answer": 0,
    "pageRef": 70,
    "explanation": "الحجم والكثافة والمكان والسن والوظيفة = demographic environment.",
    "slide": 19
  },
  {
    "id": 19,
    "type": "mcq",
    "question": "The three largest generational groups in America are the baby boomers, Generation Xers, and ________.",
    "options": [
      "seniors",
      "Millennials",
      "teens",
      "tweens",
      "toddlers"
    ],
    "answer": 1,
    "pageRef": 71,
    "explanation": "أكبر تلات أجيال: baby boomers, Generation X, Millennials.",
    "slide": 22
  },
  {
    "id": 20,
    "type": "mcq",
    "question": "As a group, ________ are the most affluent Americans.",
    "options": [
      "baby boomers",
      "Generation Xers",
      "the Millennials",
      "echo boomers",
      "seniors"
    ],
    "answer": 0,
    "pageRef": 71,
    "explanation": "الـ baby boomers هما أغنى جيل (أعلى دخل وأصول).",
    "slide": 20
  },
  {
    "id": 21,
    "type": "mcq",
    "question": "Research has shown that the most important demographic trend in the United States is the ________.",
    "options": [
      "changing age structure of the population",
      "mobility of families",
      "slowing birth rate",
      "increasing number of professional jobs",
      "aging population"
    ],
    "answer": 0,
    "pageRef": 71,
    "explanation": "أهم اتجاه ديموغرافي هو تغير التركيبة العمرية للسكان.",
    "slide": 20
  },
  {
    "id": 22,
    "type": "mcq",
    "question": "The youngest of the baby boomers are now in their ________.",
    "options": [
      "late 20s",
      "mid-20s",
      "mid-40s",
      "early 50s",
      "early 60s"
    ],
    "answer": 2,
    "pageRef": 71,
    "explanation": "مواليد 1946 لـ 1964، فأصغرهم كان في منتصف الأربعينيات وقت كتابة الكتاب.",
    "slide": 20
  },
  {
    "id": 23,
    "type": "mcq",
    "question": "Which of the following descriptions most accurately characterizes the baby boomers?",
    "options": [
      "They are increasingly likely to retire early.",
      "They are a shrinking market for new housing and home remodeling.",
      "They are past their peak earning and spending years.",
      "They hold 75% of the country's assets.",
      "They are uninterested in adapting new technologies."
    ],
    "answer": 3,
    "pageRef": 71,
    "explanation": "حسب الكتاب: الـ baby boomers بيملكوا 75% من أصول البلد."
  },
  {
    "id": 24,
    "type": "mcq",
    "question": "Which of the following descriptions most accurately characterizes Gen Xers?",
    "options": [
      "There are more Gen Xers than Millennials.",
      "They were the first generation of latchkey kids.",
      "They grew up during times of great economic growth.",
      "They are more interested in acquiring goods than having experiences.",
      "They rarely research a product before purchasing it."
    ],
    "answer": 1,
    "pageRef": 72,
    "explanation": "الـ Gen X أول جيل \"latchkey kids\": أطفال بيرجعوا البيت ومفيش حد لأن الأهل شغالين.",
    "slide": 21
  },
  {
    "id": 25,
    "type": "mcq",
    "question": "Which demographic group is also referred to as the echo boomers?",
    "options": [
      "Generation X",
      "Millennials",
      "Generation Z",
      "baby boomers",
      "baby busters"
    ],
    "answer": 1,
    "pageRef": 74,
    "explanation": "الـ Millennials اسمهم كمان echo boomers.",
    "slide": 22
  },
  {
    "id": 26,
    "type": "mcq",
    "question": "Large tween and teen markets belong to which demographic group?",
    "options": [
      "Generation X",
      "Millennials",
      "baby busters",
      "baby boomers",
      "Generation Z"
    ],
    "answer": 1,
    "pageRef": 74,
    "explanation": "الـ tweens والـ teens من الـ Millennials (مواليد 1977 لـ 2000).",
    "slide": 22
  },
  {
    "id": 27,
    "type": "mcq",
    "question": "Which of the following descriptions most accurately characterizes Millennials?",
    "options": [
      "They are children of baby boomers.",
      "They are less ethnically diverse than Gen Xers.",
      "They have reached their peak earning and spending years.",
      "They were once labeled \"the MTV generation.\"",
      "They have graduated from college and are taking over positions of power in the business world."
    ],
    "answer": 0,
    "pageRef": 74,
    "explanation": "الـ Millennials أولاد الـ baby boomers، علشان كده اسمهم echo boomers.",
    "slide": 22
  },
  {
    "id": 28,
    "type": "mcq",
    "question": "Which demographic group is characterized by a total fluency and comfort with computer, digital, and Internet technology?",
    "options": [
      "Generation X",
      "Millenials",
      "the elderly",
      "Generation Z",
      "baby boomers"
    ],
    "answer": 1,
    "pageRef": 74,
    "explanation": "الـ Millennials كبروا مع الكمبيوتر والإنترنت، فهما مرتاحين جدًا مع التكنولوجيا.",
    "slide": 22
  },
  {
    "id": 29,
    "type": "mcq",
    "question": "Which of the following demographic groups has NOT seen a percentage increase in the past 50 years?",
    "options": [
      "women staying at home with their children",
      "men staying at home with their children",
      "nontraditional households",
      "nonfamily households",
      "women working outside of the home"
    ],
    "answer": 0,
    "pageRef": 75,
    "explanation": "الستات بقت بتشتغل برة البيت أكتر، فنسبة اللي قاعدين في البيت مع الأولاد قلت مش زادت.",
    "slide": 24
  },
  {
    "id": 30,
    "type": "mcq",
    "question": "Ameriprise Financial has published a Dream Book guide, one of the first steps in their Dream > Plan > Track approach to financial planning, as part of their strategy to attract ________ as customers.",
    "options": [
      "baby boomers",
      "Gen Xers",
      "echo boomers",
      "Millennials",
      "professionals"
    ],
    "answer": 0,
    "pageRef": 73,
    "explanation": "التخطيط المالي للتقاعد موجه للـ baby boomers اللي قربوا يتقاعدوا."
  },
  {
    "id": 31,
    "type": "mcq",
    "question": "\"Dreams don't retire\" is the theme of a(n) ________ marketing campaign aimed at baby boomers.",
    "options": [
      "financial services",
      "anti-aging products",
      "travel and entertainment",
      "fitness products",
      "technological products"
    ],
    "answer": 0,
    "pageRef": 73,
    "explanation": "\"الأحلام مابتتقاعدش\" حملة خدمات مالية موجهة للـ baby boomers."
  },
  {
    "id": 32,
    "type": "mcq",
    "question": "In 1950, women made up under 40 percent of the workforce; now they make up ________ percent.",
    "options": [
      "35",
      "40",
      "43",
      "46",
      "59"
    ],
    "answer": 4,
    "pageRef": 75,
    "explanation": "حسب الكتاب (بيانات أمريكا): الستات بقت حوالي 59% من قوة العمل بعد ما كانت أقل من 40% سنة 1950."
  },
  {
    "id": 33,
    "type": "mcq",
    "question": "Which of the following is a trend that depicts the increasingly nontraditional nature of today's American family?",
    "options": [
      "working women making up a smaller percentage of the workforce",
      "the falling percentage of married couples with children",
      "dual-income families declining in number",
      "stay-at-home dads declining in number",
      "the declining reliance on convenience foods and services"
    ],
    "answer": 1,
    "pageRef": 75,
    "explanation": "من مظاهر التغير في الأسرة: نسبة الأزواج اللي عندهم أولاد بتقل."
  },
  {
    "id": 34,
    "type": "mcq",
    "question": "Over the past two decades, the U.S. population has shifted most heavily toward the ________ states.",
    "options": [
      "Midwestern",
      "Northern",
      "Sunbelt",
      "Southeastern",
      "Northeastern"
    ],
    "answer": 2,
    "pageRef": 76,
    "explanation": "أكبر هجرة سكانية داخل أمريكا كانت لولايات الـ Sunbelt (الجنوب والغرب الدافي)."
  },
  {
    "id": 35,
    "type": "mcq",
    "question": "Which of the following geographical areas has NOT seen a recent population increase?",
    "options": [
      "micropolitan areas",
      "suburbs",
      "the West",
      "the Northeast",
      "the South"
    ],
    "answer": 3,
    "pageRef": 76,
    "explanation": "السكان زادوا في الغرب والجنوب والضواحي والمدن الصغيرة، لكن مش في الشمال الشرقي."
  },
  {
    "id": 36,
    "type": "mcq",
    "question": "In the 1950s, the American population began shifting from large cities to ________.",
    "options": [
      "farming communities",
      "rural areas",
      "foreign countries",
      "suburbs",
      "coastal towns"
    ],
    "answer": 3,
    "pageRef": 76,
    "explanation": "من الخمسينيات الناس بدأت تنتقل من المدن الكبيرة للضواحي (suburbs)."
  },
  {
    "id": 37,
    "type": "mcq",
    "question": "Which of the following is the most reasonable to assume as more and more Americans move to \"micropolitan areas\"?",
    "options": [
      "Geographic segmentation may be less critical to marketers.",
      "Rural populations will offer an expanding market.",
      "Micropolitan areas are likely to offer the same advantages as metropolitan areas.",
      "Congested areas are likely to become more ensnarled.",
      "Crime rates in metropolitan areas will increase."
    ],
    "answer": 2,
    "pageRef": 76,
    "explanation": "المناطق الـ micropolitan (مدن صغيرة) بقت بتقدم تقريبًا نفس مميزات المدن الكبيرة."
  },
  {
    "id": 38,
    "type": "mcq",
    "question": "Nearly 10 percent of American workers currently work out of their homes with technological conveniences such as PCs, Internet access, and fax machines. These workers are referred to as the ________ market.",
    "options": [
      "micropolitan",
      "SOHO",
      "mobile",
      "independent",
      "contract"
    ],
    "answer": 1,
    "pageRef": 76,
    "explanation": "SOHO = Small Office / Home Office: الناس اللي شغالة من البيت بالتكنولوجيا."
  },
  {
    "id": 39,
    "type": "mcq",
    "question": "Which of the following groups of workers is projected to become smaller over the next ten years?",
    "options": [
      "white collar workers",
      "manufacturing workers",
      "managers",
      "telecommuters",
      "professional workers"
    ],
    "answer": 1,
    "pageRef": 77,
    "explanation": "المتوقع إن عدد عمال المصانع (manufacturing) يقل، والمهنيين والإداريين يزيد."
  },
  {
    "id": 40,
    "type": "mcq",
    "question": "Because of increasing ________, Americans will demand higher quality products, books, magazines, travel, personal computers, and Internet services.",
    "options": [
      "numbers of nontraditional families",
      "family size",
      "levels of education",
      "social class awareness",
      "ethnic diversity"
    ],
    "answer": 2,
    "pageRef": 77,
    "explanation": "ارتفاع مستوى التعليم بيزود الطلب على المنتجات عالية الجودة والكتب والسفر والإنترنت.",
    "slide": 26
  },
  {
    "id": 41,
    "type": "mcq",
    "question": "Which of the following is an accurate statement about the diversity of the American population?",
    "options": [
      "African Americans represent the largest non-white segment of the population.",
      "More than 12 percent of people living in the United States were born in another country.",
      "The Asian American percentage of the population is expected to remain steady in the next 50 years.",
      "In terms of ethnic diversity, the United States is about average in comparison to other countries with populations of a comparable size.",
      "American ethnic populations are expected to slowly increase in the next few decades."
    ],
    "answer": 1,
    "pageRef": 77,
    "explanation": "حسب الكتاب: أكتر من 12% من سكان أمريكا مولودين في دولة تانية."
  },
  {
    "id": 42,
    "type": "mcq",
    "question": "Of the following, which is the fastest-growing ethnic minority in the United States?",
    "options": [
      "African Americans",
      "Asian Americans",
      "Hispanics",
      "Native Americans",
      "Arab Americans"
    ],
    "answer": 2,
    "pageRef": 77,
    "explanation": "حسب الكتاب: أسرع أقلية بتكبر في أمريكا هي الـ Hispanics."
  },
  {
    "id": 43,
    "type": "mcq",
    "question": "With an expected increase in ethnic populations, marketers are likely to place a greater emphasis on ________.",
    "options": [
      "geographic segmentation",
      "targeted advertising messages",
      "mass marketing",
      "mainstream advertising",
      "cause-related marketing"
    ],
    "answer": 1,
    "pageRef": 77,
    "explanation": "مع تنوع السكان، المسوقين بيعملوا رسايل إعلانية موجهة لكل مجموعة (targeted advertising).",
    "slide": 27
  },
  {
    "id": 44,
    "type": "mcq",
    "question": "Members of which of the following groups are more likely than the average American to have a professional job, have a household income over $250,000, own a vacation home, own a notebook computer, and own individual stocks?",
    "options": [
      "Gen Xers",
      "gays and lesbians",
      "Millennials",
      "echo boomers",
      "environmentalists"
    ],
    "answer": 1,
    "pageRef": 78,
    "explanation": "حسب الكتاب: الوصف ده (دخل عالي وبيت للأجازات وأسهم) بينطبق على الـ gays and lesbians."
  },
  {
    "id": 45,
    "type": "mcq",
    "question": "Of the following diversity segments in the American population, which is currently the largest?",
    "options": [
      "adults with disabilities",
      "Hispanics",
      "African Americans",
      "telecommuters",
      "Asian Americans"
    ],
    "answer": 0,
    "pageRef": 78,
    "explanation": "حسب الكتاب: أكبر شريحة من شرايح التنوع هي البالغين ذوي الإعاقة."
  },
  {
    "id": 46,
    "type": "mcq",
    "question": "The ________ environment consists of factors that affect consumer purchasing power and spending patterns.",
    "options": [
      "cultural",
      "political",
      "technological",
      "economic",
      "natural"
    ],
    "answer": 3,
    "pageRef": 79,
    "explanation": "العوامل اللي بتأثر على القوة الشرائية وأنماط الإنفاق = economic environment.",
    "slide": 28
  },
  {
    "id": 47,
    "type": "mcq",
    "question": "A country with a(n) ________ economy consumes most of its own agricultural and industrial outputs and offers few market opportunities.",
    "options": [
      "industrial",
      "service",
      "technological",
      "subsistence",
      "rural"
    ],
    "answer": 3,
    "pageRef": 79,
    "explanation": "الـ subsistence economy بتستهلك أغلب إنتاجها بنفسها، ففرص التسويق فيها قليلة.",
    "slide": 28
  },
  {
    "id": 48,
    "type": "mcq",
    "question": "A country with a(n) ________ economy has rich markets for many different kinds of goods.",
    "options": [
      "industrial",
      "service",
      "developing",
      "subsistence",
      "multicultural"
    ],
    "answer": 0,
    "pageRef": 79,
    "explanation": "الـ industrial economies أسواق غنية لأنواع منتجات كتير.",
    "slide": 28
  },
  {
    "id": 49,
    "type": "mcq",
    "question": "Which of the following factors has NOT contributed to today's age of the \"tapped-out consumer\"?",
    "options": [
      "rising incomes in the upper class",
      "debt repayment",
      "increasing household expenses",
      "savings for college tuition",
      "savings for retirement"
    ],
    "answer": 0,
    "pageRef": 80,
    "explanation": "المستهلك \"المفلس\" سببه الديون والمصاريف والادخار، مش زيادة دخل الطبقة العليا.",
    "slide": 29
  },
  {
    "id": 50,
    "type": "mcq",
    "question": "Value marketing is the strategy of offering consumers ________.",
    "options": [
      "high quality at a high price",
      "luxury quality at a high price",
      "lesser quality at a low price",
      "reasonable quality at a fair price",
      "little quality at a low price"
    ],
    "answer": 3,
    "pageRef": 80,
    "explanation": "Value marketing: جودة وخدمة مناسبة بسعر عادل (fair price).",
    "slide": 29
  },
  {
    "id": 51,
    "type": "mcq",
    "question": "Which of the following statements about income distribution in the United States is NOT true?",
    "options": [
      "In recent decades, the rich have gotten richer.",
      "In recent decades, the middle class has grown.",
      "In recent decades, the poor have remained poor.",
      "The top 10 percent of American earners account for almost half of all American income.",
      "The top one percent of American earners receive a higher percentage of the nation's total income than do the bottom 50 percent of American earners."
    ],
    "answer": 1,
    "pageRef": 80,
    "explanation": "حسب الكتاب: الطبقة المتوسطة صغرت، مش كبرت. الأغنياء بقوا أغنى والفقراء فضلوا فقراء."
  },
  {
    "id": 52,
    "type": "mcq",
    "question": "In a tiered market, companies target which of the following?",
    "options": [
      "affluent consumers only",
      "consumers of modest means only",
      "the middle class only",
      "consumers at all levels of income distribution",
      "professionals only"
    ],
    "answer": 3,
    "pageRef": 80,
    "explanation": "الـ tiered market: الشركات بتستهدف كل مستويات الدخل، مش شريحة واحدة."
  },
  {
    "id": 53,
    "type": "mcq",
    "question": "Which of the following groups of expenses uses up the most household income?",
    "options": [
      "food, housing, retirement planning",
      "housing, insurance, taxes",
      "food, housing, transportation",
      "housing, taxes, transportation",
      "food, travel, savings"
    ],
    "answer": 2,
    "pageRef": 81,
    "explanation": "أكبر مصاريف الأسرة: الأكل والسكن والمواصلات.",
    "slide": 30
  },
  {
    "id": 54,
    "type": "mcq",
    "question": "Ernst Engel's laws generally have been supported by recent studies. He discovered that as family income rises, the percentage spent on ________ declines and the percentage spent on ________ remains about constant.",
    "options": [
      "food; clothing",
      "clothing; recreation/entertainment",
      "food; transportation",
      "food; housing",
      "recreation/entertainment; savings"
    ],
    "answer": 3,
    "pageRef": 81,
    "explanation": "Engel's law: لما الدخل يزيد، نسبة الصرف على الأكل بتقل وعلى السكن بتفضل ثابتة تقريبًا (والادخار بيزيد).",
    "slide": 30
  },
  {
    "id": 55,
    "type": "mcq",
    "question": "The natural resources that are needed as inputs by marketers or that are affected by marketing activities are referred to as the ________.",
    "options": [
      "raw material market",
      "natural environment",
      "endangered environment",
      "green movement",
      "factors of production"
    ],
    "answer": 1,
    "pageRef": 81,
    "explanation": "الموارد الطبيعية اللي المسوق محتاجها أو اللي نشاطه بيأثر فيها = natural environment.",
    "slide": 31
  },
  {
    "id": 56,
    "type": "mcq",
    "question": "Which of the following American government agencies is charged with setting and enforcing pollution standards?",
    "options": [
      "the Environmental Protection Agency (EPA)",
      "the Federal Trade Commission (FTC)",
      "the Food and Drug Administration (FDA)",
      "the Consumer Product Safety Commission",
      "the Federal Energy Regulatory Commission"
    ],
    "answer": 0,
    "pageRef": 81,
    "explanation": "الجهة اللي بتحط معايير التلوث في أمريكا هي الـ EPA (وكالة حماية البيئة)."
  },
  {
    "id": 57,
    "type": "mcq",
    "question": "Which of the following has encouraged marketers to pursue environmentally sustainable strategies?",
    "options": [
      "the EPA",
      "the black market",
      "the green movement",
      "deregulation",
      "green intervention"
    ],
    "answer": 2,
    "pageRef": 82,
    "explanation": "الـ green movement (حركة حماية البيئة) شجعت الشركات على استراتيجيات مستدامة.",
    "slide": 31
  },
  {
    "id": 58,
    "type": "mcq",
    "question": "Which of the following is a result of regulations set up by the Food and Drug Administration and the Consumer Product Safety Commission?",
    "options": [
      "The time between new product ideas and their introduction to the market has decreased.",
      "Spending on research and development has decreased.",
      "Research costs for companies have grown.",
      "More companies have failed to meet safety standards.",
      "Companies are more focused on making practical, affordable versions of products."
    ],
    "answer": 2,
    "pageRef": 83,
    "explanation": "قواعد الأمان والسلامة خلت الأبحاث والاختبارات أغلى، فتكلفة البحث زادت.",
    "slide": 32
  },
  {
    "id": 59,
    "type": "mcq",
    "question": "Marketers should be aware of laws, government agencies, and pressure groups that influence or limit various organizations and individuals in a given society. This is most accurately described as the ________ environment.",
    "options": [
      "socio-legal",
      "cultural",
      "political",
      "legal-technological",
      "economic"
    ],
    "answer": 2,
    "pageRef": 84,
    "explanation": "القوانين والأجهزة الحكومية وجماعات الضغط = political environment.",
    "slide": 33
  },
  {
    "id": 60,
    "type": "mcq",
    "question": "Even the most liberal advocates of free-market economies agree that the system works best with ________ regulation.",
    "options": [
      "private",
      "maximum",
      "intermittent",
      "at least some",
      "no"
    ],
    "answer": 3,
    "pageRef": 84,
    "explanation": "حتى أنصار السوق الحر متفقين إن النظام محتاج على الأقل شوية تنظيم.",
    "slide": 34
  },
  {
    "id": 61,
    "type": "mcq",
    "question": "Legislation affecting business around the world will continue to ________.",
    "options": [
      "become standardized",
      "increase",
      "remain steady",
      "decrease",
      "threaten the American domestic economy"
    ],
    "answer": 1,
    "pageRef": 84,
    "explanation": "التشريعات اللي بتأثر على الشغل بتزيد باستمرار حوالين العالم.",
    "slide": 34
  },
  {
    "id": 62,
    "type": "mcq",
    "question": "The legislation created to limit the number of commercials aired during children's programming is called the ________.",
    "options": [
      "Children's Online Privacy Protection Act",
      "Child Protection Act",
      "Fair Packaging and Labeling Act",
      "Children's Television Act",
      "Consumer Product Safety Act"
    ],
    "answer": 3,
    "pageRef": 85,
    "explanation": "قانون الحد من الإعلانات في برامج الأطفال هو Children's Television Act."
  },
  {
    "id": 63,
    "type": "mcq",
    "question": "Business legislation has been created for three basic reasons: to protect companies from each other, to protect consumers, and to ________.",
    "options": [
      "protect the interests of society",
      "regulate prices",
      "increase world trade",
      "regulate monopolies",
      "promote social responsibility"
    ],
    "answer": 0,
    "pageRef": 84,
    "explanation": "القوانين معمولة علشان تحمي الشركات من بعض، وتحمي المستهلك، وتحمي مصلحة المجتمع.",
    "slide": 34
  },
  {
    "id": 64,
    "type": "mcq",
    "question": "The recent rash of business scandals and increased concerns about the environment have created fresh interest in the issues of ________ and ________.",
    "options": [
      "ethics; promotion responsibility",
      "ethics; social responsibility",
      "finances; employee discrimination",
      "management ethics; insider trading",
      "promotion; pricing"
    ],
    "answer": 1,
    "pageRef": 86,
    "explanation": "فضايح الشركات ومشاكل البيئة زودت الاهتمام بالـ ethics والـ social responsibility.",
    "slide": 35
  },
  {
    "id": 65,
    "type": "mcq",
    "question": "Cause-related marketing is a(n) ________.",
    "options": [
      "response to customer needs",
      "primary form of environmental awareness",
      "primary form of corporate giving",
      "response to corporate legislative problems",
      "attempt to influence consumers' core beliefs"
    ],
    "answer": 2,
    "pageRef": 86,
    "explanation": "Cause-related marketing: الشركة تربط جزء من مبيعاتها بقضية خيرية، وبقى الشكل الأساسي لعطاء الشركات.",
    "slide": 35
  },
  {
    "id": 66,
    "type": "mcq",
    "question": "A society's basic values, perceptions, preferences, and behaviors are all part of its ________ environment.",
    "options": [
      "social",
      "cultural",
      "political",
      "cultural-economic",
      "natural"
    ],
    "answer": 1,
    "pageRef": 87,
    "explanation": "القيم والمعتقدات والسلوكيات الأساسية للمجتمع = cultural environment.",
    "slide": 36
  },
  {
    "id": 67,
    "type": "mcq",
    "question": "Marketers should understand that a society's core beliefs and values have a high degree of ________.",
    "options": [
      "persistence",
      "flexibility",
      "similarity",
      "ethnocentrism",
      "conformity"
    ],
    "answer": 0,
    "pageRef": 87,
    "explanation": "الـ core beliefs ثابتة ومستمرة (persistent)، بتتنقل من الأهل للأولاد.",
    "slide": 37
  },
  {
    "id": 68,
    "type": "mcq",
    "question": "Your company is making negotiations to enter a market in Lower Albania. You would most likely discover that ________ beliefs and values are open to change in this country.",
    "options": [
      "inherited",
      "secondary",
      "primary",
      "core",
      "traditional"
    ],
    "answer": 1,
    "pageRef": 87,
    "explanation": "الـ secondary beliefs هي اللي ممكن تتغير، أما الـ core فصعب.",
    "slide": 37
  },
  {
    "id": 69,
    "type": "mcq",
    "question": "A society's ________ are expressed in how people view themselves, organizations, society, nature, and the universe.",
    "options": [
      "social codes",
      "cultural values",
      "demographics",
      "public policies",
      "economies"
    ],
    "answer": 1,
    "pageRef": 87,
    "explanation": "القيم الثقافية بتظهر في نظرة الناس لنفسهم والمؤسسات والمجتمع والطبيعة والكون.",
    "slide": 38
  },
  {
    "id": 70,
    "type": "mcq",
    "question": "Trends in people's views of organizations indicate that which of the following has increased in the past twenty years?",
    "options": [
      "employees' loyalty to their employers",
      "confidence in American political organizations",
      "distrust in big American businesses",
      "distrust in small, local businesses",
      "employees' view of work as a source of satisfaction"
    ],
    "answer": 2,
    "pageRef": 89,
    "explanation": "حسب الكتاب: الثقة في الشركات الأمريكية الكبيرة قلت، يعني عدم الثقة (distrust) زاد.",
    "slide": 38
  },
  {
    "id": 71,
    "type": "mcq",
    "question": "Watching the cultural trends of how people view society, observers have noted that since September 11, 2001, marketers responded to the increased ________ of Americans with special products and promotions.",
    "options": [
      "loyalty",
      "patriotism",
      "distrust",
      "foreign intolerance",
      "belligerence"
    ],
    "answer": 1,
    "pageRef": 89,
    "explanation": "بعد 11 سبتمبر الوطنية زادت، فالمسوقين عملوا منتجات وعروض وطنية.",
    "slide": 38
  },
  {
    "id": 72,
    "type": "mcq",
    "question": "Which of the following is a potential downside to using patriotic themes in marketing programs?",
    "options": [
      "Patriotism has been on the decline in the past decade.",
      "Levels of patriotism fluctuate rapidly.",
      "Such promotions can be viewed as attempts to gain from others' triumph or tragedy.",
      "Americans are less confident in political organizations.",
      "Few marketers currently use this technique."
    ],
    "answer": 2,
    "pageRef": 89,
    "explanation": "الخطر إن الناس تشوف العرض استغلال لمأساة أو انتصار حد تاني علشان تكسب."
  },
  {
    "id": 73,
    "type": "mcq",
    "question": "Cultural forecasters have noted a renewed American interest in ________.",
    "options": [
      "dominating and taming nature",
      "the fine arts",
      "work as a source of satisfaction and self-definition",
      "spirituality",
      "reforming social classes"
    ],
    "answer": 3,
    "pageRef": 90,
    "explanation": "المحللين لاحظوا رجوع الاهتمام بالـ spirituality (الجانب الروحي).",
    "slide": 38
  },
  {
    "id": 74,
    "type": "mcq",
    "question": "Marketers can take a(n) ________ by taking aggressive action to affect the publics and forces in their marketing environments.",
    "options": [
      "environmental stance",
      "proactive stance",
      "natural perspective",
      "natural-management perspective",
      "relationship-building perspective"
    ],
    "answer": 1,
    "pageRef": 91,
    "explanation": "Proactive stance: الشركة تتحرك بقوة علشان تأثر على البيئة حواليها، مش بس تتفاعل.",
    "slide": 39
  },
  {
    "id": 75,
    "type": "mcq",
    "question": "Which of the following explains why few companies have been successful in shutting down critics who post complaints on the Web?",
    "options": [
      "The criticism is usually interpreted as protected speech.",
      "The courts have typically refused to hear any cases against individual critics.",
      "Web sites using \"I hate\" or \"sucks\" in the title along with a company's name can be easily confused with the company's actual Web site.",
      "Registering domain names to prevent critical Web sites is a lengthy process.",
      "Companies have found that it is more effective to respond in kind with attacks against critics."
    ],
    "answer": 0,
    "pageRef": 92,
    "explanation": "انتقادات الإنترنت غالبًا بتعتبر حرية تعبير محمية قانونًا، فصعب توقفها."
  },
  {
    "id": 76,
    "type": "tf",
    "question": "Today's marketers must successfully build relationships to connect effectively with customers, others in the company, and external partners.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 66,
    "explanation": "المسوق الناجح بيبني علاقات مع العملاء وجوه الشركة ومع الشركاء برة.",
    "slide": 4
  },
  {
    "id": 77,
    "type": "tf",
    "question": "When the marketing manager Suzie Kwan discusses factors and forces outside marketing, such as political that affect marketing management's ability to build and maintain successful relationships with target customers, she is talking about the external marketing concept.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 66,
    "explanation": "ده اسمه marketing environment، مفيش حاجة هنا اسمها \"external marketing concept\".",
    "slide": 4
  },
  {
    "id": 78,
    "type": "tf",
    "question": "The microenvironment consists of larger societal forces that affect a company, such as demographic, economic, political, and cultural forces.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 66,
    "explanation": "القوى الاجتماعية الكبيرة دي تبع الـ macroenvironment مش الـ micro.",
    "slide": 18
  },
  {
    "id": 79,
    "type": "tf",
    "question": "The macroenvironment consists of the factors close to the company that affect its ability to serve its customers, such as suppliers, customer markets, competitors, and publics.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 66,
    "explanation": "الأطراف القريبة من الشركة دي تبع الـ microenvironment مش الـ macro.",
    "slide": 5
  },
  {
    "id": 80,
    "type": "tf",
    "question": "Trudie Jones works for a distribution channel firm that helps several electronics companies find customers or make sales to them. Trudie works for a reseller.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 67,
    "explanation": "اللي بيساعد الشركات تلاقي عملاء أو يبيعلهم ضمن قنوات التوزيع = reseller.",
    "slide": 15
  },
  {
    "id": 81,
    "type": "tf",
    "question": "Marketing research firms, advertising agencies, media firms, and marketing consulting firms are all referred to as marketing services agencies.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 68,
    "explanation": "كل دول بيساعدوا الشركة تستهدف وتروّج = marketing services agencies.",
    "slide": 15
  },
  {
    "id": 82,
    "type": "tf",
    "question": "Today's successful marketers recognize the importance of working with their intermediaries as channels through which they sell their products rather than as full-fledged partners.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 68,
    "explanation": "الوسطاء لازم يتعاملوا كشركاء، مش مجرد قنوات بيع.",
    "slide": 15
  },
  {
    "id": 83,
    "type": "tf",
    "question": "Consumer organizations such as environmental and minority groups that may questions a company's marketing decisions are referred to as local publics.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 69,
    "explanation": "جمعيات المستهلكين والبيئة والأقليات = citizen-action publics مش local publics.",
    "slide": 17
  },
  {
    "id": 84,
    "type": "tf",
    "question": "A company markets wild and crazy games for teens to play at parties. This company's customer market is a business market.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 69,
    "explanation": "المراهقين اللي بيشتروا لاستخدامهم الشخصي = consumer market مش business."
  },
  {
    "id": 85,
    "type": "tf",
    "question": "The demographic environment is of major interest to marketers because it involves people, and people make up markets.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 70,
    "explanation": "البيئة الديموغرافية مهمة لأنها عن الناس، والناس هما اللي بيكوّنوا الأسواق.",
    "slide": 19
  },
  {
    "id": 86,
    "type": "tf",
    "question": "The single most important demographic trend in the United States that marketers should understand is the changing family structure.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 70,
    "explanation": "أهم اتجاه ديموغرافي هو تغير التركيبة العمرية، مش شكل الأسرة.",
    "slide": 20
  },
  {
    "id": 87,
    "type": "tf",
    "question": "As baby boomers reach their peak earning and spending years, they become lucrative markets for financial services, travel, and entertainment.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 71,
    "explanation": "في سنوات ذروة دخلهم الـ baby boomers سوق مربح للخدمات المالية والسفر والترفيه.",
    "slide": 20
  },
  {
    "id": 88,
    "type": "tf",
    "question": "Once thought of as slackers, Gen Xers are now displacing the lifestyles, culture, and materialistic values of the baby boomers.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 73,
    "explanation": "الـ Gen X بقوا بيحلوا محل أسلوب حياة وقيم الـ baby boomers المادية.",
    "slide": 21
  },
  {
    "id": 89,
    "type": "tf",
    "question": "Millennials comprise the most commercially influential group in America today.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 70,
    "explanation": "الكتاب بيعتبر الـ baby boomers هما الأغنى والأكتر تأثيرًا في الشرا وقتها، مش الـ Millennials.",
    "slide": 20
  },
  {
    "id": 90,
    "type": "tf",
    "question": "Millennials represent a larger demographic segment than the baby boomers or Gen Xers.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 74,
    "explanation": "الـ Millennials عددهم أكبر من الـ baby boomers والـ Gen Xers.",
    "slide": 22
  },
  {
    "id": 91,
    "type": "tf",
    "question": "Marketers must increasingly consider the needs of traditional households because this segment of the population is growing more rapidly than nontraditional households.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 75,
    "explanation": "الأسر غير التقليدية هي اللي بتكبر أسرع.",
    "slide": 24
  },
  {
    "id": 92,
    "type": "tf",
    "question": "The American workforce today is better educated but less white-collar than it was a generation ago.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 77,
    "explanation": "القوة العاملة بقت أكتر تعليمًا وكمان أكتر white-collar.",
    "slide": 26
  },
  {
    "id": 93,
    "type": "tf",
    "question": "Companies in several industries have recognized the buying power of the gay and lesbian segment of the U.S. population and have begun explicitly targeting these consumers with gay-specific marketing efforts.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 78,
    "explanation": "شركات كتير بقت بتستهدف الشريحة دي بتسويق مخصص ليها."
  },
  {
    "id": 94,
    "type": "tf",
    "question": "According to Engel's laws, consumers tend to spend a larger percentage of income on savings as income rises.",
    "options": ["True", "False"],
    "answer": 0,
    "pageRef": 81,
    "explanation": "حسب Engel's law: مع زيادة الدخل نسبة الادخار بتزيد.",
    "slide": 30
  },
  {
    "id": 95,
    "type": "tf",
    "question": "Significant trends in the natural environment include shortages of raw materials, increased pollution, and decreased government intervention.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 81,
    "explanation": "التدخل الحكومي في البيئة بيزيد مش بيقل.",
    "slide": 31
  },
  {
    "id": 96,
    "type": "tf",
    "question": "More government legislation and the green movement are the likeliest causes of a general decline in environmental concerns in the past decade.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 81,
    "explanation": "التشريعات والـ green movement بتزود الاهتمام بالبيئة مش بتقلله.",
    "slide": 31
  },
  {
    "id": 97,
    "type": "tf",
    "question": "The introduction of new technologies is beneficial to all industries, as new markets and opportunities are created.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 83,
    "explanation": "التكنولوجيا الجديدة بتخلق فرص لصناعات وبتضر صناعات تانية.",
    "slide": 32
  },
  {
    "id": 98,
    "type": "tf",
    "question": "Cause-related marketing is a slowing trend as companies have abused the practice, using it more to increase sales than to support worthwhile causes.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 86,
    "explanation": "الـ cause-related marketing بيزيد مش بيقل.",
    "slide": 35
  },
  {
    "id": 99,
    "type": "tf",
    "question": "In the cultural environment, core values and beliefs and secondary values and beliefs differ in that the former are more open to change.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 87,
    "explanation": "العكس: الـ secondary beliefs هي الأسهل في التغير، والـ core ثابتة.",
    "slide": 37
  },
  {
    "id": 100,
    "type": "tf",
    "question": "When a company hires lobbyists to influence legislation affecting its industry, it is taking a reactive approach to the marketing environment.",
    "options": ["True", "False"],
    "answer": 1,
    "pageRef": 91,
    "explanation": "توظيف lobbyists علشان تأثر على القوانين ده proactive مش reactive.",
    "slide": 39
  },
  {
    "id": 101,
    "type": "mcq",
    "question": "Innovations is a producer of electronic circuits that power a variety of technological devices produced by other companies. Innovations sells its products to ________ markets.",
    "options": [
      "business",
      "government",
      "consumer",
      "internal",
      "financial"
    ],
    "answer": 0,
    "pageRef": 69,
    "explanation": "دوايرها بتدخل في منتجات شركات تانية، يعني business market."
  },
  {
    "id": 102,
    "type": "mcq",
    "question": "ING, an international insurance and financial services company, is the primary sponsor of the annual New York City Marathon, which is attended by over one million fans and watched by approximately 300 million viewers worldwide. The ING logo and name appear throughout the race course. ING most likely sponsors the event in order to appeal to which type of public?",
    "options": [
      "financial",
      "local",
      "government",
      "general",
      "internal"
    ],
    "answer": 3,
    "pageRef": 69,
    "explanation": "رعاية حدث بيتابعه ملايين هدفها الناس عمومًا = general public.",
    "slide": 17
  },
  {
    "id": 103,
    "type": "mcq",
    "question": "If baby boomers are predictors of where product and service demand will be, increased demands will most likely be evident in ________ in the upcoming years.",
    "options": [
      "university enrollment",
      "beer and wine",
      "financial services",
      "the apparel industry",
      "the automobile industry"
    ],
    "answer": 2,
    "pageRef": 71,
    "explanation": "الـ baby boomers بيكبروا ويخططوا للتقاعد، فالطلب بيزيد على financial services.",
    "slide": 20
  },
  {
    "id": 104,
    "type": "mcq",
    "question": "Noora DeLange is helping her company develop a marketing program for a new product line. The program involves emphasizing experience over acquisition and uses a marketing pitch that is less overt than the company's previous programs. The marketing program is most likely designed to appeal to which of the following demographic groups?",
    "options": [
      "Gen Xers",
      "nontraditional households",
      "\"micropolitan\" populations",
      "Millennials",
      "manufacturing workers"
    ],
    "answer": 0,
    "pageRef": 72,
    "explanation": "الـ Gen X بيهتموا بالتجربة أكتر من الامتلاك وأقل مادية، فالإعلان المباشر أوي مش بينفع معاهم.",
    "slide": 21
  },
  {
    "id": 105,
    "type": "mcq",
    "question": "Which of the following best explains why Gen Xers as a group may be more economically cautious than baby boomers?",
    "options": [
      "Gen Xers grew up during times of corporate downsizing and recession.",
      "Gen Xers watched much of their savings evaporate during the recession of the late 1980s.",
      "Gen Xers are not as materialistic as members of other generations.",
      "Gen Xers tend to seek more guidance from the financial services industry.",
      "Gen Xers are more focused on saving for retirement than baby boomers are."
    ],
    "answer": 0,
    "pageRef": 72,
    "explanation": "الـ Gen X كبروا وقت تقليص الشركات والركود، فبقوا حذرين ماديًا.",
    "slide": 21
  },
  {
    "id": 106,
    "type": "mcq",
    "question": "Wholesome Soups, a maker of organic soups, is starting a new marketing campaign emphasizing the ease of preparing and eating Wholesome Soups on the go. Print, television, and Internet ads feature college-aged students enjoying Wholesome Soups in between classes and during study breaks. Wholesome Soups' new marketing campaign is most likely aimed at which of the following?",
    "options": [
      "baby boomers",
      "seniors",
      "Gen Xers",
      "Millennials",
      "the SOHO market"
    ],
    "answer": 3,
    "pageRef": 74,
    "explanation": "طلبة جامعة وأكل سريع بين المحاضرات = الـ Millennials.",
    "slide": 22
  },
  {
    "id": 107,
    "type": "mcq",
    "question": "In considering the changing American family, which of the following are marketers likely to consider the LEAST important?",
    "options": [
      "The number of traditional households has increased.",
      "Baby boomers are hitting retirement age.",
      "The number of married couples with both partners working outside of the home has increased.",
      "Married couples with children make up less than 25% of the nation's households.",
      "The number of stay-at-home fathers has increased in the past 20 years."
    ],
    "answer": 0,
    "pageRef": 75,
    "explanation": "الأسر التقليدية مازادتش أصلًا، فالمعلومة دي غلط ومش حاجة المسوق يبني عليها.",
    "slide": 24
  },
  {
    "id": 108,
    "type": "mcq",
    "question": "Which of the following demographic trends is likely the most responsible for the increasing number of people who telecommute?",
    "options": [
      "the migration toward micropolitan and suburban areas",
      "the move from rural to metropolitan areas",
      "the increasing number of nontraditional households",
      "the growing percentage of married couples who do not have children",
      "the declining number of manufacturing workers"
    ],
    "answer": 0,
    "pageRef": 76,
    "explanation": "انتقال الناس للضواحي والمدن الصغيرة (micropolitan) بيزود الشغل من البيت (telecommuting)."
  },
  {
    "id": 109,
    "type": "mcq",
    "question": "With an expected increase in ethnic diversity within the American population, marketers are most likely to place a greater emphasis on which of the following?",
    "options": [
      "geographic segmentation",
      "differing advertising messages",
      "mass marketing",
      "\"us and them\" paradigms",
      "tiered markets"
    ],
    "answer": 1,
    "pageRef": 77,
    "explanation": "تنوع السكان معناه رسايل إعلانية مختلفة لكل مجموعة.",
    "slide": 27
  },
  {
    "id": 110,
    "type": "mcq",
    "question": "Jack Weiss recently won a $10 million lottery. Jack's life will change a great deal, particularly how he spends money. According to Engel's laws, Jack is LEAST likely to change the percentage of his income that he spends on which of the following?",
    "options": [
      "food",
      "entertainment",
      "housing",
      "utilities",
      "savings"
    ],
    "answer": 2,
    "pageRef": 81,
    "explanation": "حسب Engel: نسبة الصرف على السكن بتفضل ثابتة تقريبًا حتى لو الدخل زاد.",
    "slide": 30
  },
  {
    "id": 111,
    "type": "mcq",
    "question": "As a marketer of pesticides, which of the following should give you the LEAST amount of concern?",
    "options": [
      "shortages of raw materials",
      "increased pollution",
      "increased government intervention",
      "persistence of cultural values",
      "chemical pollutants in the food supply"
    ],
    "answer": 3,
    "pageRef": 81,
    "explanation": "المبيدات بتتأثر بالمواد الخام والتلوث والتدخل الحكومي، لكن ثبات القيم الثقافية مالوش علاقة كبيرة.",
    "slide": 31
  },
  {
    "id": 112,
    "type": "mcq",
    "question": "Chet Hoffman's chain of travel agencies has identified the lesbian, gay, bisexual, and transgender community as a growing market that spends an increasing percentage of its income on travel. Which of the following would be the LEAST effective component of a marketing plan for Chet to take advantage of this opportunity?",
    "options": [
      "develop a presence on social networking sites",
      "position his agency as focused on specialized experiences",
      "implement a mass marketing campaign",
      "place specially-targeted ads in gay-themed publications",
      "sponsor social events in metropolitan areas"
    ],
    "answer": 2,
    "pageRef": 78,
    "explanation": "مجتمع محدد محتاج تسويق مستهدف، والـ mass marketing أقل حاجة فعالة هنا."
  },
  {
    "id": 113,
    "type": "mcq",
    "question": "The green movement will likely spark the LEAST interest in which of the following?",
    "options": [
      "recycling programs",
      "environmentally sustainable strategies",
      "social responsibility",
      "Internet usage",
      "biodegradability"
    ],
    "answer": 3,
    "pageRef": 81,
    "explanation": "الـ green movement بيهتم بإعادة التدوير والاستدامة، مالوش علاقة باستخدام الإنترنت.",
    "slide": 31
  },
  {
    "id": 114,
    "type": "mcq",
    "question": "As indicated in the chapter opener, change in the ________ environment has had the most impact on the marketing strategy at Xerox.",
    "options": [
      "technological",
      "natural",
      "economic",
      "cultural",
      "political"
    ],
    "answer": 0,
    "pageRef": 64,
    "explanation": "حسب مقدمة الشابتر في الكتاب، التغيير التكنولوجي هو الأكتر تأثيرًا على Xerox.",
    "slide": 32
  },
  {
    "id": 115,
    "type": "mcq",
    "question": "Norma Bernanke is a marketer at a pharmaceutical company that has just developed a new medication to treat asthma. Which of the following components of the political environment should Norma be LEAST concerned with as her company begins to develop a marketing plan for the new product?",
    "options": [
      "approval from the Food and Drug Administration (FDA)",
      "state laws regulating advertising of pharmaceuticals",
      "laws enforced by the Federal Trade Commission",
      "the Fair Packaging and Labeling Act",
      "the Nutrition Labeling and Education Act"
    ],
    "answer": 4,
    "pageRef": 85,
    "explanation": "Nutrition Labeling and Education Act خاص بالأغذية، فمالوش علاقة بدوا للربو.",
    "slide": 34
  },
  {
    "id": 116,
    "type": "mcq",
    "question": "A regional supermarket chain runs print, radio, and television advertisements announcing that 1% of each of its sales is donated to local after-school programs for underprivileged youth. This is an example of ________ marketing.",
    "options": [
      "cause-related",
      "generational",
      "sustainable",
      "tiered",
      "cultural"
    ],
    "answer": 0,
    "pageRef": 86,
    "explanation": "تبرع بنسبة من المبيعات لقضية = cause-related marketing.",
    "slide": 35
  },
  {
    "id": 117,
    "type": "mcq",
    "question": "Which of the following is an example of a core belief?",
    "options": [
      "Marriage is important.",
      "Americans should display their patriotism.",
      "The comforts of home are more important than entertainment outside of the home.",
      "Extended warranties are never worth the money consumers pay for them.",
      "Professionals should wear business clothes to work."
    ],
    "answer": 0,
    "pageRef": 87,
    "explanation": "\"الجواز مهم\" قيمة أساسية ثابتة (core belief)، والباقي آراء ثانوية ممكن تتغير.",
    "slide": 37
  },
  {
    "id": 118,
    "type": "mcq",
    "question": "Consumers undertaking which of the following would be LEAST likely to be identified as \"Adventurers\" by the Yankelovich Monitor?",
    "options": [
      "taking a cruise",
      "taking up a new sport",
      "having a home entertainment center installed",
      "hiking the Grand Canyon",
      "traveling to Asia"
    ],
    "answer": 2,
    "pageRef": 88,
    "explanation": "تركيب home entertainment في البيت عكس روح المغامرة والخروج."
  },
  {
    "id": 119,
    "type": "mcq",
    "question": "Toyota's Prius was the first mass-produced hybrid vehicle, known for its fuel efficiency and environmental friendliness. The Prius was initially most likely marketed to which of the following groups?",
    "options": [
      "the SOHO market",
      "the LOHAS market",
      "the LGBT market",
      "the Asian American market",
      "the Millennials market"
    ],
    "answer": 1,
    "pageRef": 89,
    "explanation": "الـ LOHAS market (Lifestyles of Health and Sustainability): ناس مهتمة بالصحة والاستدامة."
  },
  {
    "id": 120,
    "type": "mcq",
    "question": "Assume that you are a manager at a firm that has hired lobbyists to influence legislation affecting your firm's industry to its advantage. Your firm takes a(n) ________ approach to the marketing environment.",
    "options": [
      "reactive",
      "proactive",
      "adversarial",
      "passive",
      "team work"
    ],
    "answer": 1,
    "pageRef": 91,
    "explanation": "إنك تتحرك علشان تأثر على القوانين = proactive.",
    "slide": 39
  },
  {
    "id": 121,
    "type": "mcq",
    "question": "Which of the following forces would marketers be MOST likely able to influence?",
    "options": [
      "geographic population shifts",
      "core cultural values",
      "income distribution",
      "increasing ethnic diversity",
      "media publics"
    ],
    "answer": 4,
    "pageRef": 91,
    "explanation": "الشركة تقدر تأثر على الـ media publics (زي العلاقات العامة)، لكن السكان والقيم والدخل صعب تتحكم فيهم.",
    "slide": 39
  },
  {
    "id": 122,
    "type": "mcq",
    "question": "[The Landing Scenario] Which microenvironment actors have affected The Landing the most?",
    "options": [
      "competitors",
      "suppliers",
      "intermediaries",
      "natural environment",
      "economic environment"
    ],
    "answer": 0,
    "pageRef": 66,
    "explanation": "حسب سيناريو The Landing، المنافسين هما أكتر أطراف الـ microenvironment تأثيرًا عليه."
  },
  {
    "id": 123,
    "type": "mcq",
    "question": "[The Landing Scenario] Which of the following macroenvironmental forces has had the greatest effect on The Landing?",
    "options": [
      "the demographic environment",
      "the technological environment",
      "the sustainable environment",
      "the political environment",
      "the social responsibility environment"
    ],
    "answer": 0,
    "pageRef": 70,
    "explanation": "حسب السيناريو، القوة الأكتر تأثيرًا على The Landing هي الديموغرافية."
  },
  {
    "id": 124,
    "type": "mcq",
    "question": "[The Landing Scenario] Which macroenvironmental force is most responsible for The Landing's 43-year survival?",
    "options": [
      "the demographic environment",
      "the natural environment",
      "the economic environment",
      "the political environment",
      "the legal environment"
    ],
    "answer": 1,
    "pageRef": 81,
    "explanation": "The Landing قايم على بحيرة، فاستمراره معتمد على البيئة الطبيعية."
  },
  {
    "id": 125,
    "type": "mcq",
    "question": "[The Landing Scenario] Which of the following demographic forces has most likely influenced the recent upscale atmosphere of the area surrounding Witmer Lake?",
    "options": [
      "baby boomers reaching their peak earning and spending years",
      "Gen Xers displacing the lifestyles of baby boomers",
      "Millennials beginning to assert their buying power",
      "the changing structure of the American family",
      "the growing ethnic diversity of the country"
    ],
    "answer": 0,
    "pageRef": 71,
    "explanation": "الـ baby boomers وصلوا ذروة دخلهم وصرفهم، فالمنطقة حوالين البحيرة بقت أرقى.",
    "slide": 20
  }
];

// ==========================================================================
// Marketing (GEN G119) — Chapter 1 Test Bank Master Data (Complete 127 Questions)
// Chapter 1: Marketing: Creating and Capturing Customer Value (89 MCQ + 38 T/F)
// ==========================================================================
const marketingQuiz1Questions = [
  {
    "id": 1,
    "type": "mcq",
    "question": "According to management guru Peter Drucker, \"The aim of marketing is to ________.\"",
    "options": [
      "create customer value",
      "identify customer demands",
      "make selling unnecessary",
      "set realistic customer expectations",
      "sell products"
    ],
    "answer": 2,
    "pageRef": 2,
    "explanation": "دراكر قصده إنك لو فهمت العميل كويس وقدمتله المنتج المناسب ليه، المنتج تقريبًا هيبيع نفسه ومش هتحتاج تضغط عليه علشان يشتري."
  },
  {
    "id": 2,
    "type": "mcq",
    "question": "All of the following are accurate descriptions of modern marketing, EXCEPT which one?",
    "options": [
      "Marketing is the creation of value for customers.",
      "Marketing is managing profitable customer relationships.",
      "Selling and advertising are synonymous with marketing.",
      "Marketing involves satisfying customers' needs.",
      "Marketing is used by for-profit and not-for-profit organizations."
    ],
    "answer": 2,
    "pageRef": 2,
    "explanation": "البيع والإعلان مجرد أدوات جوه التسويق، مش التسويق نفسه. التسويق أوسع: خلق value للعميل وبناء علاقة معاه علشان الشركة تاخد value في المقابل.",
    "slide": 4
  },
  {
    "id": 3,
    "type": "mcq",
    "question": "________ is defined as a social and managerial process by which individuals and organizations obtain what they need and want through value creation and exchange.",
    "options": [
      "Selling",
      "Advertising",
      "Bartering",
      "Marketing",
      "Negotiating"
    ],
    "answer": 3,
    "pageRef": 2,
    "explanation": "ده تعريف Marketing نفسه: عملية بيحصل بيها الأفراد والمؤسسات على احتياجاتهم ورغباتهم عن طريق خلق value وتبادلها. البيع والإعلان جزء منها بس.",
    "slide": 4
  },
  {
    "id": 4,
    "type": "mcq",
    "question": "Which steps of the five-step marketing process are about understanding customers, creating customer value, and building strong customer relationships?",
    "options": [
      "the first two only",
      "the first three only",
      "the first four only",
      "the last three only",
      "the last four only"
    ],
    "answer": 2,
    "pageRef": 2,
    "explanation": "أول أربع خطوات (فهم السوق، تصميم الاستراتيجية، البرنامج التسويقي، بناء العلاقات) كلها خلق قيمة للعميل. الخامسة بس هي اللي الشركة بتاخد فيها قيمة (capturing value).",
    "slide": 5
  },
  {
    "id": 5,
    "type": "mcq",
    "question": "According to the simple five-step model of the marketing process, a company needs to ________ before designing a customer-driven marketing strategy.",
    "options": [
      "determine how to deliver superior value",
      "build profitable relationships with customers",
      "use customer relationship management to create full partnerships with key customers",
      "understand the marketplace and customer needs and wants",
      "construct key components of a marketing program"
    ],
    "answer": 3,
    "pageRef": 2,
    "explanation": "الخطوات بالترتيب: أول حاجة تفهم السوق واحتياجات ورغبات العميل، وبعدين تصمم customer-driven marketing strategy على أساس الفهم ده.",
    "slide": 5
  },
  {
    "id": 6,
    "type": "mcq",
    "question": "________ are human needs as shaped by individual personality and culture.",
    "options": [
      "Needs",
      "Wants",
      "Demands",
      "Values",
      "Exchanges"
    ],
    "answer": 1,
    "pageRef": 2,
    "explanation": "الـ Need احتياج أساسي (زي الجوع)، ولما الثقافة والشخصية بيشكلوا طريقة إشباعه بيبقى Want (زي إنك عايز كشري).",
    "slide": 6
  },
  {
    "id": 7,
    "type": "mcq",
    "question": "When backed by buying power, wants become ________.",
    "options": [
      "social needs",
      "demands",
      "physical needs",
      "self-esteem needs",
      "exchanges"
    ],
    "answer": 1,
    "pageRef": 3,
    "explanation": "الـ Want اللي وراه قدرة على الشرا اسمه Demand. يعني نفسك في حاجة ومعاك فلوسها.",
    "slide": 6
  },
  {
    "id": 8,
    "type": "mcq",
    "question": "What do companies call a set of benefits that they promise to consumers to satisfy their needs?",
    "options": [
      "market offering",
      "value proposition",
      "demand satisfaction",
      "need proposition",
      "evoked set"
    ],
    "answer": 0,
    "pageRef": 3,
    "explanation": "التيست بانك معتبرها market offering (اللي الشركة بتقدمه علشان تشبع الاحتياج). خد بالك: الاسلايدات بتعرّف \"مجموعة المنافع اللي الشركة بتوعد بيها\" إنها value proposition.",
    "slide": 13
  },
  {
    "id": 9,
    "type": "mcq",
    "question": "Which of the following refers to sellers being preoccupied with their own products and losing sight of underlying consumer needs?",
    "options": [
      "selling myopia",
      "marketing management",
      "value proposition",
      "marketing myopia",
      "the product concept"
    ],
    "answer": 3,
    "pageRef": 3,
    "explanation": "Marketing myopia (قصر النظر التسويقي): لما الشركة تنشغل بمنتجها وتنسى الاحتياج الأساسي اللي العميل بيحاول يشبعه.",
    "slide": 7
  },
  {
    "id": 10,
    "type": "mcq",
    "question": "When marketers set low expectations for a market offering, the biggest risk they run is ________.",
    "options": [
      "disappointing loyal customers",
      "decreasing customer satisfaction",
      "failing to attract enough customers",
      "failing to understand their customers' needs",
      "incorrectly identifying a target market"
    ],
    "answer": 2,
    "pageRef": 3,
    "explanation": "لو التوقعات واطية، اللي هيشتري هيبقى راضي، بس ناس كتير مش هتتشد تشتري أصلًا. ولو عالية أوي، العملاء هيتخذلوا.",
    "slide": 8
  },
  {
    "id": 11,
    "type": "mcq",
    "question": "________ is the act of obtaining a desired object from someone by offering something in return.",
    "options": [
      "A value proposition",
      "Exchange",
      "Bribery",
      "Value creation",
      "Donation"
    ],
    "answer": 1,
    "pageRef": 3,
    "explanation": "الـ Exchange هو إنك تحصل على حاجة عايزها من حد مقابل إنك تديله حاجة. التبرع مثلًا مافيهوش مقابل.",
    "slide": 9
  },
  {
    "id": 12,
    "type": "mcq",
    "question": "A(n) ________ is the set of actual and potential buyers of a product.",
    "options": [
      "market",
      "audience",
      "group",
      "segment",
      "exchange"
    ],
    "answer": 0,
    "pageRef": 4,
    "explanation": "الـ Market في التسويق = كل المشترين الفعليين والمحتملين للمنتج.",
    "slide": 10
  },
  {
    "id": 13,
    "type": "mcq",
    "question": "Consumer research, product development, communication, distribution, pricing, and service are all core ________ activities.",
    "options": [
      "exchange",
      "marketing",
      "management",
      "production",
      "customer relationship management"
    ],
    "answer": 1,
    "pageRef": 4,
    "explanation": "البحث وتطوير المنتج والتواصل والتوزيع والتسعير والخدمة كلها أنشطة أساسية في التسويق، يعني التسويق مش إعلان وبيع بس."
  },
  {
    "id": 14,
    "type": "mcq",
    "question": "Which of the following is the most likely result of a marketing strategy that attempts to serve all potential customers?",
    "options": [
      "All customers will be delighted.",
      "Customer-perceived value will increase.",
      "Customer evangelists will become unpaid salespersons for the service or product.",
      "Not all customers will be satisfied.",
      "The company will need to follow up with a demarketing campaign."
    ],
    "answer": 3,
    "pageRef": 4,
    "explanation": "مفيش شركة تقدر ترضي كل الناس بنفس العرض؛ لو حاولت تخدم الكل، أكيد فيه ناس مش هتبقى راضية. علشان كده بنقسم السوق ونختار.",
    "slide": 12
  },
  {
    "id": 15,
    "type": "mcq",
    "question": "In the case of excess demand, ________ may be required to reduce the number of customers or to shift demand temporarily or permanently.",
    "options": [
      "marketing",
      "demarketing",
      "value marketing",
      "surplusing",
      "negotiating"
    ],
    "answer": 1,
    "pageRef": 4,
    "explanation": "Demarketing: لما الطلب يبقى أكتر من اللي الشركة تقدر تلبيه، بتقلله أو تحوله لوقت تاني، مؤقتًا أو دايمًا، من غير ما تقضي عليه.",
    "slide": 12
  },
  {
    "id": 16,
    "type": "mcq",
    "question": "The art and science of choosing target markets and building profitable relationships with them is called ________.",
    "options": [
      "marketing management",
      "positioning",
      "segmentation",
      "selling",
      "differentiation"
    ],
    "answer": 0,
    "pageRef": 4,
    "explanation": "ده تعريف Marketing management: فن وعلم اختيار الأسواق المستهدفة وبناء علاقات مربحة معاها.",
    "slide": 11
  },
  {
    "id": 17,
    "type": "mcq",
    "question": "Selecting which segments of a population of customers to serve is called ________.",
    "options": [
      "market segmentation",
      "positioning",
      "customization",
      "target marketing",
      "managing the marketing effort"
    ],
    "answer": 3,
    "pageRef": 4,
    "explanation": "Segmentation = تقسيم السوق لشرايح، أما اختيار الشرايح اللي هتخدمها فده target marketing.",
    "slide": 12
  },
  {
    "id": 18,
    "type": "mcq",
    "question": "Which of the following is the set of benefits a company promises to deliver the customer to satisfy their needs?",
    "options": [
      "a money-back guarantee",
      "low pricing",
      "good customer service",
      "a value proposition",
      "an attribute"
    ],
    "answer": 3,
    "pageRef": 5,
    "explanation": "الـ Value proposition هي مجموعة المنافع أو القيم اللي الشركة بتوعد العميل بيها علشان تشبع احتياجه.",
    "slide": 13
  },
  {
    "id": 19,
    "type": "mcq",
    "question": "Which customer question is answered by a company's value proposition?",
    "options": [
      "\"Why should I buy your brand rather than a competitor's?\"",
      "\"How does your brand benefit me and society?\"",
      "\"What are the costs and benefits of your brand?\"",
      "\"What kind of experience will I have with products and services associated with this brand?\"",
      "\"What are the benefits of being a loyal consumer of your brand?\""
    ],
    "answer": 0,
    "pageRef": 5,
    "explanation": "الـ Value proposition بتفرقك عن المنافسين، فبترد على سؤال العميل: ليه أشتري منك انت مش من غيرك؟",
    "slide": 13
  },
  {
    "id": 20,
    "type": "mcq",
    "question": "Which of the following marketing management orientations focuses primarily on improving efficiencies along the supply chain?",
    "options": [
      "production concept",
      "product concept",
      "selling concept",
      "marketing concept",
      "social marketing concept"
    ],
    "answer": 0,
    "pageRef": 5,
    "explanation": "Production concept: المستهلك بيفضل المنتج المتوفر والرخيص، فالشركة بتركز على كفاءة الإنتاج والتوزيع.",
    "slide": 15
  },
  {
    "id": 21,
    "type": "mcq",
    "question": "Which of the following marketing management concepts is most likely to lead to marketing myopia?",
    "options": [
      "customer-driven marketing",
      "customer-driving marketing",
      "social marketing",
      "selling",
      "production"
    ],
    "answer": 4,
    "pageRef": 5,
    "explanation": "Production concept بيركز على الإنتاج الكتير والرخيص، فالشركة ممكن تنشغل بعملياتها وتنسى احتياج العميل الحقيقي. (الـ product concept كمان ممكن يعمل كده، بس مش ضمن الاختيارات.)",
    "slide": 15
  },
  {
    "id": 22,
    "type": "mcq",
    "question": "The ________ concept is aligned with the philosophy of continuous product improvement and the belief that customers will choose products that offer the most in quality, performance, and innovative features.",
    "options": [
      "product",
      "production",
      "customer",
      "marketing",
      "promotion"
    ],
    "answer": 0,
    "pageRef": 5,
    "explanation": "Product concept: العميل هيختار المنتج الأعلى في الجودة والأداء والمميزات، علشان كده الشركة تطور منتجها باستمرار.",
    "slide": 16
  },
  {
    "id": 23,
    "type": "mcq",
    "question": "The product concept says that a company should do which of the following?",
    "options": [
      "improve marketing of its best products",
      "market only those products with high customer appeal",
      "focus on the target market and make products that meet those customers' demands",
      "focus on making continuous product improvements",
      "make promoting products the top priority"
    ],
    "answer": 3,
    "pageRef": 6,
    "explanation": "حسب الـ product concept الشركة تركز طاقتها على التحسين المستمر للمنتج.",
    "slide": 16
  },
  {
    "id": 24,
    "type": "mcq",
    "question": "\"Build a better mousetrap and the world will beat a path to your door\" reflects the ________ concept.",
    "options": [
      "production",
      "marketing",
      "selling",
      "product",
      "target marketing"
    ],
    "answer": 3,
    "pageRef": 6,
    "explanation": "\"اعمل مصيدة فيران أحسن والناس هتجيلك\" معناها إن الجودة لوحدها هتبيع، وده بالظبط الـ product concept.",
    "slide": 16
  },
  {
    "id": 25,
    "type": "mcq",
    "question": "Which concept calls for aggressive selling and focuses on generating transactions to obtain profitable sales?",
    "options": [
      "marketing",
      "production",
      "product",
      "selling",
      "societal marketing"
    ],
    "answer": 3,
    "pageRef": 6,
    "explanation": "Selling concept: المستهلك مش هيشتري كفاية من نفسه، فلازم مجهود بيع وترويج كبير والتركيز على إتمام الصفقة.",
    "slide": 17
  },
  {
    "id": 26,
    "type": "mcq",
    "question": "Which concept holds that achieving organizational goals depends on knowing the needs and wants of target markets and delivering the desired satisfactions better than competitors do?",
    "options": [
      "product",
      "production",
      "selling",
      "marketing",
      "equity"
    ],
    "answer": 3,
    "pageRef": 6,
    "explanation": "Marketing concept: نجاح الشركة إنها تعرف احتياجات السوق المستهدف وتلبيها أحسن من المنافسين.",
    "slide": 18
  },
  {
    "id": 27,
    "type": "mcq",
    "question": "A firm that uses the selling concept takes a(n) ________ approach.",
    "options": [
      "outside-in",
      "myopic",
      "inside-out",
      "societal",
      "customer service"
    ],
    "answer": 2,
    "pageRef": 6,
    "explanation": "Selling concept بيبدأ من جوه الشركة (المصنع والمنتجات الموجودة) ويحاول يبيعها = inside-out. الـ marketing concept عكسه: outside-in.",
    "slide": 19
  },
  {
    "id": 28,
    "type": "mcq",
    "question": "According to the production concept, consumers will favor products that are ________ and ________.",
    "options": [
      "satisfying; quality focused",
      "advertised; affordable",
      "in high demand; hard to find",
      "segmented; convenient",
      "available; affordable"
    ],
    "answer": 4,
    "pageRef": 6,
    "explanation": "Production concept = المنتج متوفر (available) وسعره في المتناول (affordable).",
    "slide": 15
  },
  {
    "id": 29,
    "type": "mcq",
    "question": "Herb Kelleher of Southwest Airlines used the marketing concept in his successful organization. Having a customer department rather than a marketing department, as suggested by Kelleher, is an example of a(n) ________ perspective.",
    "options": [
      "outside-in",
      "external",
      "inside-out",
      "modern",
      "traditional"
    ],
    "answer": 0,
    "pageRef": 7,
    "explanation": "لما الشركة تبص من ناحية العميل الأول (زي \"قسم العميل\") يبقى المنظور outside-in، وده قلب الـ marketing concept.",
    "slide": 19
  },
  {
    "id": 30,
    "type": "mcq",
    "question": "Though often criticized, the selling concept is particularly appropriate and effective with which of the following types of products?",
    "options": [
      "convenience",
      "shopping",
      "specialty",
      "unsought",
      "demarketed"
    ],
    "answer": 3,
    "pageRef": 7,
    "explanation": "Unsought products حاجات الناس مش بتفكر تشتريها من نفسها (زي التأمين)، فمحتاجة بيع وإقناع قوي = selling concept.",
    "slide": 17
  },
  {
    "id": 31,
    "type": "mcq",
    "question": "Which of the following reflects the marketing concept philosophy?",
    "options": [
      "\"We don't have a marketing department; we have a customer department.\"",
      "\"We're in the business of making and selling superior products.\"",
      "\"We build them so you can buy them.\"",
      "\"When it's profits versus customers' needs, profits will always win out.\"",
      "\"You won't find a better deal anywhere.\""
    ],
    "answer": 0,
    "pageRef": 7,
    "explanation": "الـ marketing concept محوره العميل: \"ماعندناش قسم تسويق، عندنا قسم العميل\". الباقي تركيز على المنتج أو البيع أو الربح.",
    "slide": 18
  },
  {
    "id": 32,
    "type": "mcq",
    "question": "Customer-driven marketing usually works well when ________ and when customers ________.",
    "options": [
      "a clear need exists; are difficult to identify",
      "customers know what they want; are loyal to the brand",
      "a firm can deliver the goods desired; are thoroughly researched",
      "a clear need exists; know what they want",
      "a need exists; don't know what they want"
    ],
    "answer": 3,
    "pageRef": 7,
    "explanation": "Customer-driven marketing بيدرس العميل ويديله اللي عايزه، وده ينفع لما الاحتياج واضح والعميل عارف هو عايز إيه. لو مش عارف، محتاج تسبقه بأفكار (customer-driving)."
  },
  {
    "id": 33,
    "type": "mcq",
    "question": "The societal marketing concept seeks to establish a balance between consumer short-run wants and consumer ________.",
    "options": [
      "short-run costs and profits",
      "short-run ethics",
      "long-run welfare",
      "immediate health",
      "value propositions"
    ],
    "answer": 2,
    "pageRef": 7,
    "explanation": "Societal marketing concept بيوازن بين رغبات المستهلك دلوقتي ومصلحته ومصلحة المجتمع على المدى الطويل.",
    "slide": 20
  },
  {
    "id": 34,
    "type": "mcq",
    "question": "Which concept holds that firms must strive to deliver value to customers in a way that maintains or improves the consumer's and society's well-being?",
    "options": [
      "marketing",
      "selling",
      "product",
      "societal marketing",
      "equity"
    ],
    "answer": 3,
    "pageRef": 8,
    "explanation": "Societal marketing concept: الشركة تقدم قيمة للعميل بطريقة تحافظ على رفاهية المستهلك والمجتمع أو تحسنها.",
    "slide": 20
  },
  {
    "id": 35,
    "type": "mcq",
    "question": "The three areas of consideration that should be balanced in the societal marketing concept are consumer wants, society's interests, and ________.",
    "options": [
      "human welfare",
      "want satisfaction",
      "company profits",
      "short-run wants",
      "long-term needs"
    ],
    "answer": 2,
    "pageRef": 8,
    "explanation": "مثلث الـ societal marketing: المستهلك (إشباع رغباته)، المجتمع (رفاهيته)، والشركة (الأرباح).",
    "slide": 21
  },
  {
    "id": 36,
    "type": "mcq",
    "question": "The set of marketing tools a firm uses to implement its marketing strategy is called the ________.",
    "options": [
      "promotion mix",
      "product mix",
      "marketing mix",
      "TQM",
      "marketing effort"
    ],
    "answer": 2,
    "pageRef": 8,
    "explanation": "الـ Marketing mix هو مجموعة الأدوات (4 Ps: product, price, place, promotion) اللي الشركة بتنفذ بيها استراتيجيتها.",
    "slide": 22
  },
  {
    "id": 37,
    "type": "mcq",
    "question": "Of the following, which is the most important concept of modern marketing?",
    "options": [
      "customer relationship management",
      "societal marketing",
      "consumer-generated marketing",
      "properly trained salespeople",
      "low prices"
    ],
    "answer": 0,
    "pageRef": 8,
    "explanation": "أهم مفهوم في التسويق الحديث هو CRM: بناء علاقات مربحة مع العملاء والحفاظ عليها.",
    "slide": 23
  },
  {
    "id": 38,
    "type": "mcq",
    "question": "Building, keeping, and growing profitable relationships by delivering customer value and satisfaction is called ________.",
    "options": [
      "customer lifetime value",
      "customer perceived value",
      "customer relationship management",
      "database marketing",
      "societal marketing"
    ],
    "answer": 2,
    "pageRef": 8,
    "explanation": "ده تعريف CRM: بناء العلاقات المربحة وتنميتها والحفاظ عليها عن طريق قيمة ورضا أعلى للعميل.",
    "slide": 23
  },
  {
    "id": 39,
    "type": "mcq",
    "question": "Customer-perceived value is determined by a customer's ________ of the benefits and costs of a market offering relative to those of competing offers.",
    "options": [
      "personal assessment",
      "rational expectations",
      "accurate assessment",
      "objective evaluation",
      "emotional understanding"
    ],
    "answer": 0,
    "pageRef": 8,
    "explanation": "القيمة هنا زي ما العميل شايفها: تقييمه الشخصي للمنافع والتكاليف مقارنة بالمنافسين، مش حساب دقيق وموضوعي.",
    "slide": 24
  },
  {
    "id": 40,
    "type": "mcq",
    "question": "It is most accurate to say that customers buy from stores and firms that offer which of the following?",
    "options": [
      "the highest value for the dollar",
      "the highest customer-perceived value",
      "the highest level of customer satisfaction",
      "the most attractive company image",
      "the most concern for society's interests"
    ],
    "answer": 1,
    "pageRef": 9,
    "explanation": "العميل بيشتري من اللي شايف إنه بيقدمله أعلى customer-perceived value (المنافع مقابل التكلفة من وجهة نظره).",
    "slide": 24
  },
  {
    "id": 41,
    "type": "mcq",
    "question": "________ is defined as the customer's evaluation of the differences between all the benefits and all the costs of a marketing offer relative to those of competing offers.",
    "options": [
      "Customer equity",
      "Customer satisfaction",
      "Customer evangelism",
      "Customer-perceived value",
      "Marketing myopia"
    ],
    "answer": 3,
    "pageRef": 9,
    "explanation": "Customer-perceived value = الفرق بين كل المنافع وكل التكاليف للعرض مقارنة بعروض المنافسين، من وجهة نظر العميل.",
    "slide": 24
  },
  {
    "id": 42,
    "type": "mcq",
    "question": "Which of the following strategies would a company most likely use to increase customer satisfaction?",
    "options": [
      "decreasing the variety of offered services",
      "demarketing",
      "lowering prices",
      "\"firing\" unprofitable customers",
      "limiting customer experiences with a brand"
    ],
    "answer": 2,
    "pageRef": 9,
    "explanation": "تقليل السعر بيزود القيمة اللي العميل حاسس بيها فرضاه بيزيد (بس ممكن يقلل الربح). باقي الاختيارات بتقلل الرضا أو بتبعد العملاء."
  },
  {
    "id": 43,
    "type": "mcq",
    "question": "Using customer profitability analysis to weed out unprofitable customers and target winning ones for pampering is referred to as ________.",
    "options": [
      "customer relationship management",
      "positioning",
      "database marketing",
      "selective relationship management",
      "marketing myopia"
    ],
    "answer": 3,
    "pageRef": 9,
    "explanation": "Selective relationship management: تحلل ربحية العملاء، تركز على المربحين وتستغنى عن اللي مش مربحين.",
    "slide": 26
  },
  {
    "id": 44,
    "type": "mcq",
    "question": "Which of the following has NOT contributed to the deeper, more interactive nature of today's customer relationships?",
    "options": [
      "e-mail",
      "Web sites",
      "online social networks",
      "traditional advertising",
      "video sharing"
    ],
    "answer": 3,
    "pageRef": 9,
    "explanation": "الإعلان التقليدي اتجاه واحد من الشركة للعميل ومافيهوش تفاعل. الإيميل والمواقع والسوشيال ميديا والفيديو كلها two-way.",
    "slide": 26
  },
  {
    "id": 45,
    "type": "mcq",
    "question": "Which of the following best explains why consumers have greater power and control in today's marketplace?",
    "options": [
      "The production concept and competition have lowered prices.",
      "Implementation of the product concept has resulted in continually improving products.",
      "Customer-driven marketing creates products and services that meet customers' future needs.",
      "More companies are implementing social marketing and weighing long-term costs and benefits.",
      "Through new communication technologies, customers have more access to information and more methods of sharing their opinions with other customers."
    ],
    "answer": 4,
    "pageRef": 10,
    "explanation": "التكنولوجيا الجديدة إدت العميل معلومات أكتر وطرق أكتر يشارك رأيه بيها مع غيره، وده سبب قوته دلوقتي.",
    "slide": 26
  },
  {
    "id": 46,
    "type": "mcq",
    "question": "Greater consumer control means that companies must rely more on marketing by ________ than by ________.",
    "options": [
      "interruption; involvement",
      "interaction; intrusion",
      "socialization; information",
      "producing; selling",
      "inspiration; competition"
    ],
    "answer": 1,
    "pageRef": 10,
    "explanation": "مع تحكم العميل، مابقاش ينفع تقتحم عليه برسائلك (intrusion)، لازم تخليه يتفاعل معاك (interaction).",
    "slide": 26
  },
  {
    "id": 47,
    "type": "mcq",
    "question": "To create customer value and build strong customer relationships, marketers know they cannot go it alone; therefore, they practice ________.",
    "options": [
      "partner relationship management",
      "database marketing",
      "attractive Web site design",
      "customer equity",
      "consumer-generated marketing"
    ],
    "answer": 0,
    "pageRef": 10,
    "explanation": "Partner relationship management: التعاون مع الأقسام التانية جوه الشركة والشركاء براها علشان تقدموا قيمة أعلى للعميل.",
    "slide": 27
  },
  {
    "id": 48,
    "type": "mcq",
    "question": "In today's world, marketing should be done by ________ employees in an organization.",
    "options": [
      "only marketing",
      "only marketing, sales, and customer-support",
      "only sales and technology",
      "only management and marketing",
      "all"
    ],
    "answer": 4,
    "pageRef": 10,
    "explanation": "كل قسم بيأثر على العميل بشكل أو بآخر، علشان كده التسويق مسؤولية كل الموظفين مش قسم التسويق بس.",
    "slide": 28
  },
  {
    "id": 49,
    "type": "mcq",
    "question": "Through ________, many companies today are strengthening their connections to all partners, from providers of raw materials to components to final products that are delivered to final buyers.",
    "options": [
      "supply chain management",
      "direct marketing",
      "partnership relationship marketing",
      "customized marketing",
      "equity marketing"
    ],
    "answer": 0,
    "pageRef": 10,
    "explanation": "الـ Supply chain قناة من المواد الخام لحد المشتري النهائي، وإدارة العلاقة مع كل الشركاء على طولها = supply chain management.",
    "slide": 29
  },
  {
    "id": 50,
    "type": "mcq",
    "question": "Suzie Chan strengthens her company's connections by treating suppliers of raw materials, vendors, and distributors as partners in delivering customer value. What type of management is she practicing?",
    "options": [
      "outside partnering",
      "inside partnering",
      "marketing",
      "supply chain",
      "customer development"
    ],
    "answer": 3,
    "pageRef": 10,
    "explanation": "لما تعامل موردين المواد الخام والبائعين والموزعين كشركاء في تقديم القيمة، ده supply chain management.",
    "slide": 29
  },
  {
    "id": 51,
    "type": "mcq",
    "question": "The final step in the marketing process is ________.",
    "options": [
      "capturing value from customers",
      "creating customer loyalty",
      "creating customer lifetime value",
      "understanding the marketplace",
      "designing a customer-driven marketing strategy"
    ],
    "answer": 0,
    "pageRef": 11,
    "explanation": "آخر خطوة capturing value from customers: بعد ما الشركة خلقت قيمة للعميل، تاخد منه قيمة (أرباح وcustomer equity).",
    "slide": 5
  },
  {
    "id": 52,
    "type": "mcq",
    "question": "Stew Leonard, the owner of a highly successful regional supermarket chain, reacts adversely to losing a single customer sale. He feels that this amounts to losing the entire stream of future purchases that a customer is likely to make if he or she remains in the area. Stew Leonard's concern is an illustration of which of the following?",
    "options": [
      "share of customer",
      "market share",
      "profitability",
      "customer lifetime value",
      "market share maintenance"
    ],
    "answer": 3,
    "pageRef": 11,
    "explanation": "خسارة بيعة واحدة ممكن تعني خسارة كل مشتريات العميل ده على مدى حياته معاك = customer lifetime value.",
    "slide": 30
  },
  {
    "id": 53,
    "type": "mcq",
    "question": "When an airline goes after a \"share of travel\" from its customers, it is attempting to increase ________.",
    "options": [
      "customer lifetime value",
      "share of customer",
      "total customer spending",
      "customer satisfaction",
      "customer ownership"
    ],
    "answer": 1,
    "pageRef": 11,
    "explanation": "\"Share of travel\" يعني نصيب أكبر من فلوس السفر اللي العميل نفسه بيصرفها = share of customer.",
    "slide": 31
  },
  {
    "id": 54,
    "type": "mcq",
    "question": "Beyond simply retaining good customers, marketers want to constantly increase their \"share of customer.\" What does this mean in marketing terms?",
    "options": [
      "Marketers want to increase their market share.",
      "Marketers want to increase the share they get of the customer's purchasing in their product categories.",
      "Marketers want to increase the profit margin with this target market.",
      "Marketers want to continuously increase their customers' levels of satisfaction.",
      "Marketers want to turn satisfied customers into delighted customers."
    ],
    "answer": 1,
    "pageRef": 11,
    "explanation": "Share of customer = نسبة مشتريات العميل في فئات منتجاتك اللي بتروح لشركتك انت. مش معناها حصة السوق.",
    "slide": 31
  },
  {
    "id": 55,
    "type": "mcq",
    "question": "Amazon.com leverages relationships with its 35 million customers by offering them music, videos, gifts, toys, consumer electronics, and office products, among other items. Based on previous purchase history, the company recommends related CDs, books, videos, or other products that might interest a customer. This most directly helps Amazon.com capture a greater ________.",
    "options": [
      "customer lifetime value",
      "share of customer",
      "profit margin",
      "share of market",
      "customer equity"
    ],
    "answer": 1,
    "pageRef": 11,
    "explanation": "أمازون بتبيع لنفس العميل منتجات أكتر من فئات مختلفة، فبتزود نصيبها من مشترياته = share of customer.",
    "slide": 31
  },
  {
    "id": 56,
    "type": "mcq",
    "question": "Which of the following is the total combined customer lifetime values of all a company's current and potential customers?",
    "options": [
      "share of customer",
      "customer lifetime value",
      "customer equity",
      "profitability",
      "share of market"
    ],
    "answer": 2,
    "pageRef": 12,
    "explanation": "Customer equity = مجموع الـ customer lifetime values لكل عملاء الشركة.",
    "slide": 32
  },
  {
    "id": 57,
    "type": "mcq",
    "question": "The ultimate aim of customer relationship management is to produce ________.",
    "options": [
      "customer equity",
      "market share",
      "sales volume",
      "a reliable database",
      "higher profit margins"
    ],
    "answer": 0,
    "pageRef": 12,
    "explanation": "الهدف النهائي من CRM هو تعظيم customer equity: قيمة كل العملاء على المدى الطويل، وده أهم من المبيعات أو حصة السوق الحالية.",
    "slide": 32
  },
  {
    "id": 58,
    "type": "mcq",
    "question": "A potentially highly profitable, short-term customer is a ________.",
    "options": [
      "true friend",
      "butterfly",
      "stranger",
      "barnacle",
      "true believer"
    ],
    "answer": 1,
    "pageRef": 12,
    "explanation": "الـ butterflies مربحين بس ولاءهم قليل وبيمشوا بسرعة. (true friends مربحين ومخلصين، barnacles مخلصين ومش مربحين، strangers لا ده ولا ده.)"
  },
  {
    "id": 59,
    "type": "mcq",
    "question": "Customers can be classified into four relationship groups, according to their profitability and projected loyalty. Which type of customers have the highest profit potential and strong loyalty?",
    "options": [
      "barnacles",
      "strangers",
      "butterflies",
      "true friends",
      "big fish"
    ],
    "answer": 3,
    "pageRef": 12,
    "explanation": "الـ true friends أعلى ربحية وأقوى ولاء: احتياجاتهم متوافقة جدًا مع عروض الشركة. butterflies مربحين بس مش مخلصين."
  },
  {
    "id": 60,
    "type": "mcq",
    "question": "Which of the following statements about the Internet is most accurate?",
    "options": [
      "Companies are cautiously using the Internet to build closer relationships with customers and marketing partners alike.",
      "After the dot-com meltdown of 2000, fewer consumers are buying products and/or services online.",
      "The Internet makes it easy for consumers to view, interact with, and create marketing content.",
      "Consumer e-commerce looks promising, but business-to-business e-commerce is declining.",
      "Web 2.0 involves a less balanced approach to online marketing than the original dot-com boom did."
    ],
    "answer": 2,
    "pageRef": 12,
    "explanation": "الإنترنت خلى المستهلك يقدر يشوف المحتوى التسويقي ويتفاعل معاه ويعمل محتوى بنفسه كمان.",
    "slide": 26
  },
  {
    "id": 61,
    "type": "mcq",
    "question": "Which of the following is currently the fastest-growing form of marketing?",
    "options": [
      "consumer-generated marketing",
      "online marketing",
      "mass media marketing",
      "social marketing",
      "word-of-mouth marketing"
    ],
    "answer": 1,
    "pageRef": 13,
    "explanation": "مع الـ digital age، الـ online marketing هو أسرع شكل تسويق بيكبر.",
    "slide": 34
  },
  {
    "id": 62,
    "type": "mcq",
    "question": "Today almost every company, small and large, is affected in some way by which of the following?",
    "options": [
      "the societal marketing concept",
      "not-for-profit marketing",
      "global competition",
      "customer-generated marketing",
      "caring capitalism"
    ],
    "answer": 2,
    "pageRef": 13,
    "explanation": "مع العولمة السريعة (rapid globalization)، تقريبًا كل شركة صغيرة أو كبيرة بقت متأثرة بالمنافسة العالمية.",
    "slide": 34
  },
  {
    "id": 63,
    "type": "mcq",
    "question": "Governmental agencies are becoming more involved in marketing as the years pass. When a local government advertises keeping the area's streams and water supply cleaner, it is involved in ________.",
    "options": [
      "green marketing",
      "social marketing campaigns",
      "demarketing",
      "environmental marketing",
      "partnership marketing"
    ],
    "answer": 1,
    "pageRef": 13,
    "explanation": "دي social marketing campaign: استخدام أدوات التسويق علشان تشجع سلوك يفيد المجتمع، مش علشان تبيع منتج.",
    "slide": 34
  },
  {
    "id": 64,
    "type": "mcq",
    "question": "Greg Williams now has the buying power to purchase the computer system he has wanted for the last six months. Greg's want now has become a(n) ________.",
    "options": [
      "need",
      "necessity",
      "demand",
      "exchange",
      "transaction"
    ],
    "answer": 2,
    "pageRef": 13,
    "explanation": "الرغبة لما يبقى وراها قدرة على الشرا بتتحول لـ Demand.",
    "slide": 6
  },
  {
    "id": 65,
    "type": "mcq",
    "question": "To avoid traffic gridlock in large metro areas, a community might use ________ to discourage travelers from driving during peak commuting hours.",
    "options": [
      "target marketing",
      "market segmentation",
      "demarketing",
      "marketing",
      "the production concept"
    ],
    "answer": 2,
    "pageRef": 13,
    "explanation": "تقليل الطلب أو تحويله لوقت تاني (بعيد عن ساعة الذروة) = demarketing.",
    "slide": 12
  },
  {
    "id": 66,
    "type": "mcq",
    "question": "Some fast-food restaurants offer tasty and convenient food at affordable prices, but in doing so they contribute to a national obesity epidemic and environmental problems. These fast-food restaurants overlook the ________ philosophy.",
    "options": [
      "marketing concept",
      "product concept",
      "production concept",
      "societal marketing concept",
      "selling concept"
    ],
    "answer": 3,
    "pageRef": 14,
    "explanation": "بيرضوا العميل دلوقتي على حساب صحة المجتمع والبيئة، فبيتجاهلوا الـ societal marketing concept.",
    "slide": 20
  },
  {
    "id": 67,
    "type": "mcq",
    "question": "Sally purchased Brand X lotion. In comparing her perception of how the lotion made her skin feel and look to her expectations for Brand X lotion, Sally was measuring her level of ________.",
    "options": [
      "customer-perceived value",
      "customer satisfaction",
      "customer equity",
      "demand",
      "customer lifetime value"
    ],
    "answer": 1,
    "pageRef": 14,
    "explanation": "مقارنة أداء المنتج (زي ما العميل شافه) بتوقعاته = customer satisfaction.",
    "slide": 24
  },
  {
    "id": 68,
    "type": "mcq",
    "question": "____________ is the portion of the customer's purchasing that a company gets in its product categories.",
    "options": [
      "Customer-perceived value",
      "Customer equity",
      "Share of Customer",
      "Customer lifetime value",
      "Customer purchasing power"
    ],
    "answer": 2,
    "pageRef": 14,
    "explanation": "ده تعريف share of customer: نصيب الشركة من مشتريات العميل في فئات منتجاتها.",
    "slide": 31
  },
  {
    "id": 69,
    "type": "mcq",
    "question": "___________ includes product, price, promotion, and place.",
    "options": [
      "The marketing mix",
      "Integrated marketing program",
      "Promotion mix",
      "Marketing management",
      "Marketing orientation"
    ],
    "answer": 0,
    "pageRef": 14,
    "explanation": "الأربع Ps (product, price, promotion, place) مع بعض اسمهم marketing mix.",
    "slide": 22
  },
  {
    "id": 70,
    "type": "mcq",
    "question": "The marketing concepts takes an __________ perspective that focuses on making what the customer wants.",
    "options": [
      "inside-out",
      "external",
      "modern",
      "outside-In",
      "make-and-sell"
    ],
    "answer": 3,
    "pageRef": 14,
    "explanation": "Marketing concept بيبدأ من برة (السوق واحتياج العميل) لجوه الشركة = outside-in، عكس الـ selling concept.",
    "slide": 19
  },
  {
    "id": 71,
    "type": "mcq",
    "question": "Jolene's firm markets preplanning services for a mortician. She finds that most of her target market wants to avoid discussing their future funeral needs, and she must somehow first get their attention. Jolene's firm is most likely practicing the ________.",
    "options": [
      "production concept",
      "marketing concept",
      "selling concept",
      "relationship concept",
      "societal marketing concept"
    ],
    "answer": 2,
    "pageRef": 15,
    "explanation": "الخدمة دي unsought (الناس بتتجنب تفكر فيها)، فمحتاجة شد انتباه وإقناع = selling concept.",
    "slide": 17
  },
  {
    "id": 72,
    "type": "mcq",
    "question": "Cathy's Clothes is a small retail chain successfully selling women's clothing and accessories with a profitable focus on buyers who have relatively modest means. This is an example of ________.",
    "options": [
      "convenience",
      "social marketing",
      "market segmentation",
      "target marketing",
      "value packing"
    ],
    "answer": 3,
    "pageRef": 15,
    "explanation": "اختارت شريحة معينة (الستات أصحاب الإمكانيات المتواضعة) وركزت عليها = target marketing.",
    "slide": 12
  },
  {
    "id": 73,
    "type": "mcq",
    "question": "Henry Ford's philosophy was to perfect the Model-T so that its cost could be reduced further for increased consumer affordability. This reflects the ________ concept.",
    "options": [
      "product",
      "production",
      "selling",
      "marketing",
      "societal marketing"
    ],
    "answer": 1,
    "pageRef": 15,
    "explanation": "تقليل التكلفة وتحسين الإنتاج علشان المنتج يبقى في متناول الناس = production concept.",
    "slide": 15
  },
  {
    "id": 74,
    "type": "mcq",
    "question": "Railroads were once operated based on the thinking that users wanted trains rather than transportation, overlooking the challenge of other modes of transportation. This reflects the ________ concept.",
    "options": [
      "product",
      "production",
      "selling",
      "marketing",
      "societal marketing"
    ],
    "answer": 0,
    "pageRef": 15,
    "explanation": "افتكروا إن الناس عايزة قطر بالذات مش وسيلة مواصلات، يعني ركزوا على المنتج نفسه = product concept (وده marketing myopia).",
    "slide": 16
  },
  {
    "id": 75,
    "type": "mcq",
    "question": "Which of the following reflects the marketing concept?",
    "options": [
      "\"The supplier is king.\"",
      "\"Marketing should be viewed as hunting and not gardening.\"",
      "\"This is what I make; won't you please buy it?\"",
      "\"This is what I want; won't you please make it?\"",
      "\"Customers need to be told where they want to go.\""
    ],
    "answer": 3,
    "pageRef": 15,
    "explanation": "العميل هو اللي بيقول عايز إيه والشركة تعمله = marketing concept.",
    "slide": 18
  },
  {
    "id": 76,
    "type": "mcq",
    "question": "Members of the sales team at Dekko International visit only prospective customers who purchase a minimum of $50,000 of insulated wire per year. Dekko is using ________.",
    "options": [
      "selective relationship management",
      "a frequency marketing program",
      "a club marketing program",
      "demarketing",
      "a value proposition"
    ],
    "answer": 0,
    "pageRef": 16,
    "explanation": "بيركزوا على العملاء اللي مشترياتهم كبيرة ومربحين بس = selective relationship management.",
    "slide": 26
  },
  {
    "id": 77,
    "type": "mcq",
    "question": "You have just taken a new position in an organization and you're learning about the job functions of your new colleagues. You observe that your marketing manager is heavily involved in the process of building and maintaining profitable customer relationships. Your marketing manager frequently speaks about the need to deliver superior customer value and satisfaction. Your manager is concerned with which one of the following?",
    "options": [
      "database management",
      "Web site hits",
      "the societal marketing concept",
      "partner relationship management",
      "customer relationship management"
    ],
    "answer": 4,
    "pageRef": 16,
    "explanation": "بناء علاقات مربحة مع العملاء والحفاظ عليها بقيمة ورضا أعلى = CRM.",
    "slide": 23
  },
  {
    "id": 78,
    "type": "mcq",
    "question": "FedEx offers its customers fast and reliable package delivery. When FedEx customers weigh these benefits against the monetary cost of using FedEx along with any other costs of using the service, they are acting upon ________.",
    "options": [
      "loyalty",
      "relationship marketing",
      "customer-perceived value",
      "social relationships",
      "a societal"
    ],
    "answer": 2,
    "pageRef": 16,
    "explanation": "العميل بيوزن المنافع مقابل الفلوس وباقي التكاليف = customer-perceived value.",
    "slide": 24
  },
  {
    "id": 79,
    "type": "mcq",
    "question": "Tommy Gray attempts to deliver customer satisfaction every day in his Audio Expressions installation business. He is a smart operator who knows that the key to this goal is to match ________ with ________.",
    "options": [
      "company performance; competition",
      "company performance; competitive prices",
      "relationship building; performance tools",
      "company performance; unique products",
      "customer expectations; company performance"
    ],
    "answer": 4,
    "pageRef": 16,
    "explanation": "الرضا بيعتمد على إن أداء الشركة (company performance) يطابق توقعات العميل (customer expectations).",
    "slide": 24
  },
  {
    "id": 80,
    "type": "mcq",
    "question": "Shania works hard to foster an emotional relationship between her Internet customers and the beauty products and services that she and her staff sell. By promoting a company culture that values exceptional value and service, Shania aims to create ________ by going beyond the expected.",
    "options": [
      "customer delight",
      "customer satisfaction",
      "customer value",
      "customer equity",
      "customer involvement"
    ],
    "answer": 0,
    "pageRef": 16,
    "explanation": "إنك تدي العميل أكتر من اللي متوقعه اسمه customer delight، مش مجرد رضا.",
    "slide": 5
  },
  {
    "id": 81,
    "type": "mcq",
    "question": "You are an assistant marketing director for a firm in a market with many low-margin customers. What type of relationship would it be most profitable for you to develop with these customers?",
    "options": [
      "full partnerships",
      "basic relationships",
      "basic partnerships",
      "club programs",
      "selective relationships"
    ],
    "answer": 1,
    "pageRef": 17,
    "explanation": "العملاء اللي هامش ربحهم قليل، تكفيهم basic relationships؛ الـ full partnerships مكلفة ومتستاهلش معاهم.",
    "slide": 25
  },
  {
    "id": 82,
    "type": "mcq",
    "question": "Elisandra, a marketing manager at a regional chain restaurant, has decided to sponsor a contest calling for customers to create commercials for the restaurant. Winning entries will be posted on the organization's home page. Elisandra's plan is an example of ________.",
    "options": [
      "consumer-generated marketing",
      "partner relationship management",
      "customer lifetime value",
      "community development around a brand",
      "selective relationship management"
    ],
    "answer": 0,
    "pageRef": 17,
    "explanation": "العملاء هما اللي بيعملوا الإعلانات بنفسهم = consumer-generated marketing."
  },
  {
    "id": 83,
    "type": "mcq",
    "question": "At Gina's Nails, the posted policy is \"Without our customers, we don't exist.\" Gina and her staff aim to delight each customer, and they are quick to offer discounts or extra services whenever a customer is anything less than satisfied. Gina and her staff strive to make every customer a repeat customer. It is most accurate to say that instead of focusing on each individual transaction, Gina and her staff put a priority on ________.",
    "options": [
      "maintaining customer-perceived value",
      "enlisting customer evangelists",
      "attracting \"butterflies\"",
      "converting \"strangers\"",
      "capturing customer lifetime value"
    ],
    "answer": 4,
    "pageRef": 17,
    "explanation": "هدفهم العميل يفضل يرجع، يعني بيفكروا في كل مشترياته على مدى حياته = customer lifetime value.",
    "slide": 30
  },
  {
    "id": 84,
    "type": "mcq",
    "question": "Afia, a team leader in charge of customer relationship management, is planning strategies for improving the profitability of her firm's least profitable but loyal customers. She is also examining methods for \"firing\" customers in this group who cannot be made profitable. To which of the following customer relationship groups do these customers belong?",
    "options": [
      "butterflies",
      "true friends",
      "strangers",
      "barnacles",
      "short-term customers"
    ],
    "answer": 3,
    "pageRef": 17,
    "explanation": "مخلصين بس مش مربحين = barnacles، وممكن الشركة \"تستغنى\" عن اللي مش هينفع يبقى مربح منهم."
  },
  {
    "id": 85,
    "type": "mcq",
    "question": "A church targeting different demographic groups to increase attendance is an example of ________.",
    "options": [
      "for-profit marketing",
      "not-for-profit marketing",
      "societal marketing",
      "customer evangelism",
      "caring capitalism"
    ],
    "answer": 1,
    "pageRef": 18,
    "explanation": "الكنيسة مؤسسة غير ربحية، فده not-for-profit marketing.",
    "slide": 34
  },
  {
    "id": 86,
    "type": "mcq",
    "question": "Ben & Jerry's challenges all stakeholders, including employees, top management, and even ice cream scoopers in their stores, to consider individual and community welfare in their day-to-day decisions. Actions such as this by companies seizing the opportunity to do well by doing good reflects ________.",
    "options": [
      "environmentalism",
      "social responsibility",
      "profit marketing",
      "partnership management",
      "myopia"
    ],
    "answer": 1,
    "pageRef": 18,
    "explanation": "إن الشركة تكسب وهي بتعمل خير وبتراعي المجتمع = social responsibility.",
    "slide": 34
  },
  {
    "id": 87,
    "type": "mcq",
    "question": "Your state's department of education has budgeted a significant amount of money for a radio, print, television, and online advertising campaign emphasizing the long-term benefits, both educationally and professionally, of reading every day. This is an example of a(n) ________ campaign.",
    "options": [
      "ethical",
      "social marketing",
      "for-profit",
      "consumer-generated",
      "differentiated"
    ],
    "answer": 1,
    "pageRef": 18,
    "explanation": "إعلان حكومي علشان يشجع سلوك مفيد للمجتمع (القراءة) = social marketing campaign.",
    "slide": 34
  },
  {
    "id": 88,
    "type": "mcq",
    "question": "Marketing process includes...",
    "options": [
      "Understand the marketplace and customer needs and wants.",
      "Design a customer-driven marketing strategy.",
      "Construct an integrated marketing program that delivers superior value.",
      "Build profitable relationships and create customer delight.",
      "Capture value from customers to create profits and customer quality",
      "All of the above."
    ],
    "answer": 5,
    "pageRef": 18,
    "explanation": "كل الاختيارات دي خطوات الـ marketing process الخمسة، علشان كده \"كل ما سبق\".",
    "slide": 5
  },
  {
    "id": 89,
    "type": "mcq",
    "question": "Customer value can be considered as:",
    "options": [
      "expected customer value",
      "profitability as bus value",
      "group of benefits to be obtained from a good or a service",
      "expected value minus real value compared with other competing products"
    ],
    "answer": 3,
    "pageRef": 18,
    "explanation": "أقرب اختيار لفكرة customer value: فرق بيتقاس مقارنة بالمنافسين. (الاسلايدات: الفرق بين إجمالي القيمة اللي العميل بياخدها وإجمالي التكلفة.)",
    "slide": 24
  },
  {
    "id": 90,
    "type": "tf",
    "question": "Selling is managing profitable customer relationships.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "إدارة العلاقات المربحة مع العملاء دي تعريف Marketing (الـ CRM) مش الـ selling.",
    "slide": 23
  },
  {
    "id": 91,
    "type": "tf",
    "question": "Human needs are shaped by culture and individual personality.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "اللي بيتشكل بالثقافة والشخصية هو الـ wants، أما الـ needs فاحتياجات أساسية.",
    "slide": 6
  },
  {
    "id": 92,
    "type": "tf",
    "question": "The difference between human needs and wants is that needs are not influenced by marketers.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 19,
    "explanation": "الـ needs جزء من طبيعة الإنسان والمسوق ما بيخلقهاش، أما الـ wants فممكن يأثر فيها.",
    "slide": 6
  },
  {
    "id": 93,
    "type": "tf",
    "question": "When backed by buying power, needs become demands.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "الـ wants (مش الـ needs) هي اللي بتبقى demands لما يكون وراها قدرة على الشرا.",
    "slide": 6
  },
  {
    "id": 94,
    "type": "tf",
    "question": "Market offerings are limited to physical products.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "الـ market offering ممكن يكون منتج أو خدمة أو معلومات أو تجربة، مش منتج مادي بس.",
    "slide": 7
  },
  {
    "id": 95,
    "type": "tf",
    "question": "An experience such as a vacation can be defined as a market offering.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 19,
    "explanation": "التجارب (experiences) زي الأجازة من الـ market offerings.",
    "slide": 7
  },
  {
    "id": 96,
    "type": "tf",
    "question": "When sellers focus on existing needs and lose sight of underlying customer wants, they suffer from marketing myopia.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "معكوسة: marketing myopia لما تركز على الـ wants الحالية وتنسى الـ needs اللي وراها.",
    "slide": 7
  },
  {
    "id": 97,
    "type": "tf",
    "question": "Only sellers of products, services, and ideas practice marketing; buyers do not.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "المشترين كمان بيعملوا تسويق، زي لما بيدوروا على المنتج ويتفاوضوا على سعره."
  },
  {
    "id": 98,
    "type": "tf",
    "question": "Market segmentation is the process of seeking fewer customers and reduced demand for profit maximization only.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "Market segmentation معناها تقسيم السوق لشرايح، مش تقليل العملاء أو الطلب.",
    "slide": 12
  },
  {
    "id": 99,
    "type": "tf",
    "question": "Demarketing is a marketing philosophy focused upon product differentiation and positioning.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 19,
    "explanation": "Demarketing هو تقليل الطلب أو تحويله، مالوش دعوة بالتميز والـ positioning.",
    "slide": 12
  },
  {
    "id": 100,
    "type": "tf",
    "question": "When it becomes necessary to reduce demand for a product or service, an organization may use demarketing to reduce or shift the number of customers.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 19,
    "explanation": "ده بالظبط استخدام demarketing: تقلل أو تحول الطلب لما يبقى أكتر من اللازم.",
    "slide": 12
  },
  {
    "id": 101,
    "type": "tf",
    "question": "The production concept and product concept are orientations that can lead to marketing myopia.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 19,
    "explanation": "التركيز على الإنتاج أو على المنتج نفسه بيخلي الشركة تنسى احتياج العميل = marketing myopia.",
    "slide": 16
  },
  {
    "id": 102,
    "type": "tf",
    "question": "The selling concept holds that consumers will not buy enough of the firm's products unless it undertakes a large-scale selling and promotion effort.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 19,
    "explanation": "ده تعريف selling concept: من غير مجهود بيع وترويج كبير المستهلك مش هيشتري كفاية.",
    "slide": 17
  },
  {
    "id": 103,
    "type": "tf",
    "question": "Amy's law office has developed a new format and wording for wills. The staff believes they offer the most in quality, performance, and innovative features. Her law office is practicing the production concept.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "التركيز على أعلى جودة وأداء ومميزات ده product concept مش production concept.",
    "slide": 16
  },
  {
    "id": 104,
    "type": "tf",
    "question": "Your department holds that achieving organizational goals depends on knowing the needs and wants of target markets and delivering the desired satisfaction better than competitors do. Your department is practicing the selling concept.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "معرفة احتياجات السوق المستهدف وإشباعها أحسن من المنافسين = marketing concept مش selling.",
    "slide": 18
  },
  {
    "id": 105,
    "type": "tf",
    "question": "Fast Food, Inc. views marketing as the science and art of finding, retaining, and growing profitable customers by providing them with the food they want. Fast Food, Inc. practices societal marketing.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "إيجاد العملاء المربحين والاحتفاظ بيهم وتقديم اللي عايزينه ده marketing concept؛ الـ societal لازم يراعي مصلحة المجتمع كمان.",
    "slide": 20
  },
  {
    "id": 106,
    "type": "tf",
    "question": "The societal marketing concept calls on marketers to balance consumer wants and desires, company profits, and society's interests.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 20,
    "explanation": "ده جوهر societal marketing: توازن بين رغبات المستهلك وأرباح الشركة ومصلحة المجتمع.",
    "slide": 20
  },
  {
    "id": 107,
    "type": "tf",
    "question": "For most marketers, customer relationship management (CRM) is exclusively a matter of customer data management.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "CRM مش مجرد إدارة بيانات؛ هو عملية كاملة لبناء علاقات مربحة بقيمة ورضا أعلى.",
    "slide": 23
  },
  {
    "id": 108,
    "type": "tf",
    "question": "The marketing mix includes production, price, promotion, and packaging; this is known as the four Ps of marketing.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "الأربع Ps هي Product, Price, Place, Promotion، مش production ولا packaging.",
    "slide": 22
  },
  {
    "id": 109,
    "type": "tf",
    "question": "Customer-perceived value is defined as the customer's evaluation of the perceived difference between all the benefits and all the costs of a marketing offer relative to those of competing offers.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 20,
    "explanation": "ده تعريف customer-perceived value.",
    "slide": 24
  },
  {
    "id": 110,
    "type": "tf",
    "question": "With selective relationship management, companies use customer profitability analysis to eliminate losing customers and target winning ones.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 20,
    "explanation": "selective relationship management بيستخدم تحليل ربحية العملاء علشان يستبعد الخسرانين ويستهدف المربحين.",
    "slide": 26
  },
  {
    "id": 111,
    "type": "tf",
    "question": "Large-scale marketing approaches that foster two-way customer relationships are made possible by new communication technologies.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 20,
    "explanation": "التكنولوجيا الجديدة خلت التواصل two-way مع أعداد كبيرة ممكن.",
    "slide": 26
  },
  {
    "id": 112,
    "type": "tf",
    "question": "Consumer-generated marketing, a relatively new phenomenon, has so far had little impact as a marketing force.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "consumer-generated marketing بقى له تأثير كبير جدًا، العملاء بيعملوا محتوى عن البراندات طول الوقت."
  },
  {
    "id": 113,
    "type": "tf",
    "question": "To increase their \"share of customer,\" a firm concentrates on retaining as many customers as possible over their lifetimes.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 20,
    "explanation": "share of customer معناه تزود نصيبك من مشتريات العميل (مثلًا تبيعله فئات أكتر)، مش مجرد إنك تحتفظ بأكبر عدد من العملاء.",
    "slide": 31
  },
  {
    "id": 114,
    "type": "tf",
    "question": "Production concept is the idea that consumers will favor products that are available and highly affordable.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 21,
    "explanation": "ده تعريف production concept.",
    "slide": 15
  },
  {
    "id": 115,
    "type": "tf",
    "question": "The value proposition is the set of benefits or values a company promises to deliver to customers to satisfy their needs.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 21,
    "explanation": "ده تعريف value proposition.",
    "slide": 13
  },
  {
    "id": 116,
    "type": "tf",
    "question": "Partners outside the company refer to every function area interacting with customers.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "اللي بيتكلم عن كل الأقسام اللي بتتعامل مع العملاء دول الشركاء جوه الشركة (inside) مش براها.",
    "slide": 28
  },
  {
    "id": 117,
    "type": "tf",
    "question": "\"True believers\" come back regularly and tell others about their good experiences with the company.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 21,
    "explanation": "true believers هما العملاء المخلصين اللي بيرجعوا ويحكوا للناس عن تجربتهم الحلوة."
  },
  {
    "id": 118,
    "type": "tf",
    "question": "Partners outside the company refer to how marketers connect with their suppliers, channel partners, and competitors by developing partnerships.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 21,
    "explanation": "الشركاء برة الشركة = الموردين وقنوات التوزيع وحتى المنافسين.",
    "slide": 28
  },
  {
    "id": 119,
    "type": "tf",
    "question": "Strangers are highly loyal but not very profitable.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "الـ strangers لا مخلصين ولا مربحين. المخلصين ومش مربحين هما الـ barnacles."
  },
  {
    "id": 120,
    "type": "tf",
    "question": "Product orientation production orientation are the same.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "production concept: منتج متوفر ورخيص. product concept: أحسن جودة ومميزات. الاتنين مختلفين.",
    "slide": 16
  },
  {
    "id": 121,
    "type": "tf",
    "question": "Making what we can sell is Marketing orientation.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 21,
    "explanation": "marketing orientation معناها تعمل اللي العميل عايزه (اللي هيتباع فعلًا).",
    "slide": 19
  },
  {
    "id": 122,
    "type": "tf",
    "question": "Sell what we can make is selling orientation.",
    "options": [
      "True",
      "False"
    ],
    "answer": 0,
    "pageRef": 21,
    "explanation": "selling orientation: تصنع اللي تقدر تصنعه وبعدين تحاول تبيعه.",
    "slide": 19
  },
  {
    "id": 123,
    "type": "tf",
    "question": "Wants and needs are the same.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "الـ need احتياج أساسي، والـ want هو شكل إشباعه حسب الثقافة والشخصية.",
    "slide": 6
  },
  {
    "id": 124,
    "type": "tf",
    "question": "Both selling and marketing start with stating consumer need.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "الـ selling بيبدأ من المصنع والمنتجات الموجودة، والـ marketing بس هو اللي بيبدأ من احتياج العميل.",
    "slide": 19
  },
  {
    "id": 125,
    "type": "tf",
    "question": "Workers are external partners in business organization.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "العاملين شركاء داخليين (inside the company)، مش خارجيين.",
    "slide": 28
  },
  {
    "id": 126,
    "type": "tf",
    "question": "Strangers and true friends are the same as both generate high profits.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "الـ true friends مربحين، لكن الـ strangers مش مربحين أصلًا."
  },
  {
    "id": 127,
    "type": "tf",
    "question": "A business firm should build a good relationship with butterflies only.",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "pageRef": 21,
    "explanation": "كل نوع عملاء محتاج استراتيجية علاقة مختلفة، والـ true friends أولى بالاستثمار من الـ butterflies.",
    "slide": 33
  }
];

// ==========================================================================
// Marketing (GEN G119) — Chapter 4 Test Bank Master Data (Complete 125 Questions)
// ==========================================================================
const marketingQuiz4Questions = [
  { "id": 1, "type": "mcq", "question": "Despite the data glut that marketing managers receive, they frequently complain that they lack ________.", "options": ["enough information of the right kind", "timely information", "accurate information", "reliable information", "valid information"], "answer": 0, "pageRef": 100, "explanation": "المشكلة مش في كمية البيانات، لكن إن المديرين مش بيلاقوا معلومات كفاية من النوع الصح.", "slide": 4 },
  { "id": 2, "type": "mcq", "question": "Which of the following statements is NOT true regarding information collected for marketers?", "options": ["Many managers lack information of the right kind.", "Most managers do not need more information.", "Most managers need better information.", "Many managers are burdened by data overload.", "Managers have enough of the right information."], "answer": 4, "pageRef": 100, "explanation": "العكس هو الصح: أغلب المديرين مش عندهم معلومات صح كفاية، ومحتاجين معلومات أحسن مش أكتر.", "slide": 4 },
  { "id": 3, "type": "mcq", "question": "A marketing information system (MIS) consists of people and procedures to assess information needs, ________, and help decision makers analyze and use the information.", "options": ["experiment to develop information", "test market the information", "develop the needed information", "critique the needed information", "question the needed information"], "answer": 2, "pageRef": 101, "explanation": "الـ MIS: تقييم الاحتياجات، وتطوير المعلومات المطلوبة (develop the needed information)، ومساعدة المديرين يستخدموها.", "slide": 6 },
  { "id": 4, "type": "mcq", "question": "A good MIS balances the information users would ________ against what they really ________ and what is ________.", "options": ["need; like; feasible", "like; can afford; needed", "like to have; need; feasible to offer", "need; can afford; useful", "use; have to use; available"], "answer": 2, "pageRef": 102, "explanation": "الـ MIS الكويس بيوازن بين اللي المستخدم نفسه فيه (like to have)، واللي محتاجه (need)، واللي ينفع يتوفر (feasible).", "slide": 9 },
  { "id": 5, "type": "mcq", "question": "Marketers must weigh carefully the costs of additional information against the ________ resulting from it.", "options": ["organization", "benefits", "creativity", "ethical issues", "cost"], "answer": 1, "pageRef": 102, "explanation": "لازم تقارن تكلفة المعلومة الزيادة بالفايدة (benefit) اللي هترجع منها.", "slide": 9 },
  { "id": 6, "type": "mcq", "question": "Four common sources of internal data include the accounting department, operations, the sales force, and the ________.", "options": ["owners", "stockholders", "marketing department", "competition", "Web"], "answer": 2, "pageRef": 103, "explanation": "مصادر البيانات الداخلية الشائعة: الحسابات والعمليات وفريق المبيعات وقسم التسويق.", "slide": 11 },
  { "id": 7, "type": "mcq", "question": "Marketing information from which type of database usually can be accessed more quickly and cheaply than other information sources?", "options": ["external", "LexisNexis", "Dun & Bradstreet's", "internal", "Hoover's"], "answer": 3, "pageRef": 103, "explanation": "الـ internal databases جوه الشركة أصلًا، فبتوصلها أسرع وأرخص من أي مصدر برة.", "slide": 11 },
  { "id": 8, "type": "mcq", "question": "________ is the systematic collection and analysis of publicly available information about consumers, competitors, and developments in the marketing environment.", "options": ["Marketing data", "Marketing intelligence", "Sales management", "Customer intelligence", "Competitive intelligence"], "answer": 1, "pageRef": 103, "explanation": "ده تعريف marketing intelligence: معلومات متاحة للعامة عن العملاء والمنافسين والسوق.", "slide": 12 },
  { "id": 9, "type": "mcq", "question": "Which of the following statements regarding marketing intelligence is true?", "options": ["The advantage of using competitive intelligence is negligible.", "All marketing intelligence is available for free.", "Marketing intelligence relies upon privately held information.", "Marketing intelligence relies upon publicly available information.", "Marketing intelligence gathering is more focused on gaining insights into consumer activities than competitors' activities."], "answer": 3, "pageRef": 103, "explanation": "الـ marketing intelligence بيعتمد على معلومات متاحة للعامة (publicly available) مش معلومات سرية.", "slide": 12 },
  { "id": 10, "type": "mcq", "question": "Which of the following is NOT considered a source of marketing intelligence?", "options": ["suppliers", "resellers", "key customers", "causal research", "activities of competitors"], "answer": 3, "pageRef": 104, "explanation": "causal research نوع من البحث التسويقي، مش مصدر للـ marketing intelligence.", "slide": 12 },
  { "id": 11, "type": "mcq", "question": "Which of the following is NOT a potential source for marketing intelligence?", "options": ["looking through competitors' garbage", "purchasing competitors' products", "monitoring competitors' sales", "collecting primary data", "talking with purchasing agents"], "answer": 3, "pageRef": 104, "explanation": "جمع البيانات الأولية (primary data) بحث تسويقي، مش marketing intelligence.", "slide": 12 },
  { "id": 12, "type": "mcq", "question": "Through which of these sources of information is a competitor LEAST likely to reveal intelligence information?", "options": ["annual reports", "trade show exhibits", "Web pages", "press releases", "internal marketing conferences"], "answer": 4, "pageRef": "104-105", "explanation": "المؤتمرات التسويقية الداخلية بتاعة المنافس مقفولة عليه، فصعب تطلع منها معلومات." },
  { "id": 13, "type": "mcq", "question": "To combat marketing intelligence efforts by competitors, Unilever Corporation is now providing ________ to employees.", "options": ["competitive intelligence training", "privacy blocks", "protection", "less information", "a code of ethics"], "answer": 0, "pageRef": 105, "explanation": "Unilever بقت تدرب موظفيها على الـ competitive intelligence علشان المعلومات ماتتسربش للمنافسين." },
  { "id": 14, "type": "mcq", "question": "Which of the following is an example of a free online database that a company could access in order to develop marketing intelligence?", "options": ["LexisNexis", "ProQuest", "Dialog", "the U.S. Security and Exchange Commission's database", "Hoover's"], "answer": 3, "pageRef": "104-105", "explanation": "قاعدة بيانات هيئة SEC الأمريكية مجانية، أما LexisNexis وProQuest وغيرهم فباشتراك." },
  { "id": 15, "type": "mcq", "question": "________ is the systematic design, collection, analysis, and reporting of data relevant to a specific marketing situation facing an organization.", "options": ["The marketing information system", "Marketing intelligence", "Marketing research", "Competitive intelligence", "Causal research"], "answer": 2, "pageRef": 105, "explanation": "ده تعريف marketing research: تصميم وجمع وتحليل وعرض بيانات عن موقف تسويقي محدد.", "slide": 13 },
  { "id": 16, "type": "mcq", "question": "What is the first step in the marketing research process?", "options": ["developing a marketing information system", "defining the problem and research objectives", "developing the research plan for collecting information", "implementing the research plan", "hiring an outside research specialist"], "answer": 1, "pageRef": 105, "explanation": "أول خطوة: تحديد المشكلة وأهداف البحث.", "slide": 14 },
  { "id": 17, "type": "mcq", "question": "Which step in the four-step marketing research process has been left out of the following list: defining the problems and research objectives, implementing the research plan, and interpreting and reporting the findings?", "options": ["developing the research budget", "choosing the research agency", "choosing the research method", "developing the research plan", "comparing and contrasting primary and secondary data"], "answer": 3, "pageRef": 105, "explanation": "الخطوات: تحديد المشكلة، وضع خطة البحث (research plan)، التنفيذ، وتفسير النتايج وعرضها.", "slide": 14 },
  { "id": 18, "type": "mcq", "question": "Causal research is used to ________.", "options": ["test hypotheses about cause-and-effect relationships", "gather preliminary information that will help define problems", "uncover information at the outset in an unstructured way", "describe marketing problems or situations", "quantify observations that produce insights unobtainable through other forms of research"], "answer": 0, "pageRef": 106, "explanation": "Causal research بيختبر فرضيات السبب والنتيجة (cause-and-effect).", "slide": 16 },
  { "id": 19, "type": "mcq", "question": "Managers often start with ________ research and later follow with ________ research.", "options": ["exploratory; causal", "descriptive; causal", "descriptive; exploratory", "causal; descriptive", "causal; exploratory"], "answer": 0, "pageRef": 106, "explanation": "غالبًا بنبدأ بـ exploratory علشان نفهم المشكلة، وبعدين causal (أو descriptive).", "slide": 16 },
  { "id": 20, "type": "mcq", "question": "Your colleague is confused about using the marketing research process, as he knows that something is wrong but is not sure of the specific causes to investigate. He seems to be having problems with ________, which is often the hardest step to take.", "options": ["developing the research plan", "determining a research approach", "defining the problem and research objectives", "selecting a research agency", "C and D"], "answer": 2, "pageRef": 106, "explanation": "تحديد المشكلة وأهداف البحث هو أصعب خطوة، لأنك ممكن تحس إن فيه مشكلة ومش عارف سببها.", "slide": 15 },
  { "id": 21, "type": "mcq", "question": "The objective of ________ research is to gather preliminary information that will help define the problem and suggest hypotheses.", "options": ["exploratory", "descriptive", "causal", "primary", "secondary"], "answer": 0, "pageRef": 106, "explanation": "Exploratory research: معلومات مبدئية تساعد تحدد المشكلة وتقترح فرضيات.", "slide": 16 },
  { "id": 22, "type": "mcq", "question": "In the second step of the marketing research process, research objectives should be translated into specific ________.", "options": ["marketing goals", "information needs", "dollar amounts", "research methods", "information sources"], "answer": 1, "pageRef": 106, "explanation": "في خطة البحث، أهداف البحث بتتحول لاحتياجات معلومات محددة (information needs).", "slide": 17 },
  { "id": 23, "type": "mcq", "question": "Secondary data consists of information ________.", "options": ["that already exists somewhere but is outdated", "that does not currently exist in an organized form", "that already exists but was collected for a different purpose", "used by competitors", "that researchers can only obtain through surveys and observation"], "answer": 2, "pageRef": 107, "explanation": "Secondary data: معلومات موجودة أصلًا واتجمعت لغرض تاني.", "slide": 19 },
  { "id": 24, "type": "mcq", "question": "Information collected from online databases is an example of ________ data.", "options": ["primary", "secondary", "observational", "experimental", "ethnographic"], "answer": 1, "pageRef": 107, "explanation": "قواعد البيانات الأونلاين فيها معلومات موجودة قبل بحثك = secondary data.", "slide": 19 },
  { "id": 25, "type": "mcq", "question": "Which form of data below can usually be obtained more quickly and at a lower cost than the others?", "options": ["primary", "survey research", "experimental research", "secondary", "observational research"], "answer": 3, "pageRef": 108, "explanation": "الـ secondary data أسرع وأرخص من إنك تجمع بيانات جديدة.", "slide": 20 },
  { "id": 26, "type": "mcq", "question": "Secondary data are ________.", "options": ["collected mostly via surveys", "expensive to obtain", "never purchased from outside suppliers", "always necessary to support primary data", "not always very usable"], "answer": 4, "pageRef": 109, "explanation": "الـ secondary data مش دايمًا قابلة للاستخدام: ممكن ماتبقاش مناسبة أو حديثة أو دقيقة.", "slide": 20 },
  { "id": 27, "type": "mcq", "question": "Your assistant wants to use secondary data exclusively for the current research project. You advise him that the use of secondary data has some potential problems. Which of the following is NOT one of them?", "options": ["It may not exist.", "It may not be relevant.", "It is generally more expensive to obtain than primary data.", "It may not be current.", "It may not be impartial."], "answer": 2, "pageRef": 109, "explanation": "العكس: الـ secondary أرخص من الـ primary. عيوبها إنها ممكن ماتبقاش موجودة أو حديثة أو مناسبة أو محايدة.", "slide": 20 },
  { "id": 28, "type": "mcq", "question": "For primary data to be useful to marketers, it must be relevant, current, unbiased, and ________.", "options": ["complete", "accurate", "inexpensive", "collected before secondary data", "experimental"], "answer": 1, "pageRef": 109, "explanation": "البيانات لازم تكون مناسبة (relevant) وحديثة (current) وغير متحيزة ودقيقة (accurate).", "slide": 20 },
  { "id": 29, "type": "mcq", "question": "Which method could a marketing researcher use to obtain information that people are unwilling or unable to provide?", "options": ["observational", "survey", "questionnaire", "focus groups", "personal interviews"], "answer": 0, "pageRef": 109, "explanation": "اللي الناس مش عايزة أو مش قادرة تقوله، ممكن تعرفه بالملاحظة (observation).", "slide": 22 },
  { "id": 30, "type": "mcq", "question": "Ethnographic research ________.", "options": ["comes from traditional focus groups", "is gathered where people live and work", "provides secondary data", "is most popular in the service sector", "provides data to marketers when observation is impossible"], "answer": 1, "pageRef": 110, "explanation": "Ethnographic research: الباحثين بيلاحظوا الناس في بيئتهم الطبيعية، في البيت والشغل.", "slide": 22 },
  { "id": 31, "type": "mcq", "question": "Survey research, though used to obtain many kinds of information in a variety of situations, is best suited for gathering ________ information.", "options": ["interpersonal", "causal", "exploratory", "descriptive", "creative"], "answer": 3, "pageRef": 110, "explanation": "الـ survey أنسب حاجة للمعلومات الوصفية (descriptive): المعرفة والاتجاهات وسلوك الشرا.", "slide": 23 },
  { "id": 32, "type": "mcq", "question": "Fredia Pellerano has just discovered the major advantage of survey research. She reports to her supervisor that the major advantage is its ________.", "options": ["flexibility", "interactive design", "ease and speed to complete", "duplicability", "simplicity"], "answer": 0, "pageRef": 111, "explanation": "أهم ميزة في الـ survey إنه مرن (flexible) وينفع لمعلومات ومواقف كتير.", "slide": 23 },
  { "id": 33, "type": "mcq", "question": "Survey research is least likely to be conducted through which of the following?", "options": ["the Web", "the mail", "the telephone", "in person", "observation"], "answer": 4, "pageRef": 111, "explanation": "الـ observation طريقة بحث مختلفة، مش وسيلة لعمل survey.", "slide": 23 },
  { "id": 34, "type": "mcq", "question": "Experimental research is best suited for gathering ________ information.", "options": ["exploratory", "causal", "interactive", "preferential", "descriptive"], "answer": 1, "pageRef": 111, "explanation": "Experimental research أنسب لمعلومات السبب والنتيجة (causal).", "slide": 24 },
  { "id": 35, "type": "mcq", "question": "Observational research is best suited for gathering ________ information.", "options": ["exploratory", "causal", "interactive", "preferential", "descriptive"], "answer": 0, "pageRef": 111, "explanation": "الملاحظة مناسبة للأبحاث الاستكشافية (exploratory)، اللي بتساعدك تفهم المشكلة.", "slide": 22 },
  { "id": 36, "type": "mcq", "question": "Which of the following is true of ethnographic research?", "options": ["It is conducted within traditional focus groups.", "It provides greater insight into customer behavior than interviews do.", "It provides researchers with secondary data.", "It is most popular in the service sector.", "It is a research option when observation is not possible."], "answer": 1, "pageRef": 109, "explanation": "الـ ethnography بتديك فهم أعمق لسلوك العميل من المقابلات، لأنك بتشوفه على الطبيعة.", "slide": 22 },
  { "id": 37, "type": "mcq", "question": "ABC Company has decided to use mail questionnaires to collect data. Management recognizes this method has all the following advantages EXCEPT which one?", "options": ["low cost per respondent", "may encourage more honest answers", "has an average response rate", "no interviewer to bias respondents' answers", "can collect large amounts of information"], "answer": 2, "pageRef": 111, "explanation": "البريد معدل الرد بتاعه قليل (low response rate) مش متوسط. باقي الحاجات مميزات فعلًا.", "slide": 26 },
  { "id": 38, "type": "mcq", "question": "Which of the following contact methods has the poorest response rate?", "options": ["mail", "telephone", "personal", "online", "individual"], "answer": 0, "pageRef": 111, "explanation": "الـ mail معروف بإن معدل الرد (response rate) بتاعه هو الأضعف.", "slide": 26 },
  { "id": 39, "type": "mcq", "question": "Which of the following has the highest rating for speed of data collection and compilation?", "options": ["open-ended questionnaires", "personal interviews", "mail surveys", "Internet surveys", "ethnographic research"], "answer": 3, "pageRef": 111, "explanation": "الـ Internet surveys أسرع طريقة في جمع وتجميع البيانات.", "slide": 25 },
  { "id": 40, "type": "mcq", "question": "Which of the following is NOT a disadvantage of telephone interviews?", "options": ["They are more expensive to conduct than mail questionnaires.", "Interviewer bias is introduced.", "Under time pressures, some interviewers might cheat.", "Interviewers can explain some questions and probe more deeply on others.", "Potential respondents may refuse to participate."], "answer": 3, "pageRef": 112, "explanation": "إن المحاور يشرح الأسئلة ويتعمق دي ميزة (مرونة)، مش عيب.", "slide": 27 },
  { "id": 41, "type": "mcq", "question": "Which of the following contact methods is generally the LEAST flexible?", "options": ["mail", "telephone", "Internet surveys", "online panels", "personal"], "answer": 0, "pageRef": 111, "explanation": "الـ mail أقل طريقة مرونة: نفس الأسئلة بنفس الترتيب ومحدش يشرحلك.", "slide": 26 },
  { "id": 42, "type": "mcq", "question": "Which form of marketing research is flexible, allows for explanation of difficult questions, and lends itself to showing products and advertisements?", "options": ["individual interviewing", "Internet surveys", "telephone surveys", "ethnographic research", "observational research"], "answer": 0, "pageRef": 112, "explanation": "المقابلة الفردية مرنة، تقدر تشرح الأسئلة الصعبة وتعرض منتجات وإعلانات.", "slide": 28 },
  { "id": 43, "type": "mcq", "question": "A consumer is most likely to be paid a small fee for participating in which of the following?", "options": ["a telephone interview", "a mail-in survey", "an Internet survey", "a focus group interview", "an observational interview"], "answer": 3, "pageRef": 112, "explanation": "المشاركين في الـ focus group غالبًا بياخدوا مبلغ صغير مقابل وقتهم.", "slide": 28 },
  { "id": 44, "type": "mcq", "question": "Focus group interviewing has become one of the major marketing research tools for getting insight into consumer thoughts and feelings. However, if the sample size is too small, it is likely to be difficult to ________.", "options": ["find enough secondary data to support the findings", "orchestrate cooperation among participants", "encourage honest responses to questions", "generalize from the results", "find a representative sample"], "answer": 3, "pageRef": 112, "explanation": "العينة الصغيرة بتخلي صعب تعمم النتايج (generalize) على السوق كله.", "slide": 28 },
  { "id": 45, "type": "mcq", "question": "Which of the following is a disadvantage of online focus groups?", "options": ["Participants must be in a central location.", "The Internet format can restrict respondents' expressiveness.", "Results take longer to tabulate and analyze.", "The cost of online focus groups is greater than that of most other qualitative research methods.", "The format of focus groups can be varied."], "answer": 1, "pageRef": 114, "explanation": "من عيوب الـ online focus groups إن الإنترنت بيقلل من قدرة المشاركين على التعبير.", "slide": 29 },
  { "id": 46, "type": "mcq", "question": "Which of the following is NOT an advantage of Web-based research?", "options": ["speed", "low costs", "almost instantaneous results", "control over who respondents are", "ease of administration"], "answer": 3, "pageRef": 115, "explanation": "على الإنترنت مش مضمون تعرف مين اللي بيرد فعلًا، فالتحكم في المشاركين مش ميزة.", "slide": 30 },
  { "id": 47, "type": "mcq", "question": "Del Monte has created an ________ called \"I Love My Dog\"; this online community allows company-selected dog enthusiasts to complete product-related polls, chat with product developers, and provide feedback about specific products.", "options": ["online experiment", "online social network", "Internet survey", "immersion group", "expert panel"], "answer": 1, "pageRef": "116-117", "explanation": "مجتمع أونلاين بتشارك فيه الناس رأيها وتتكلم مع الشركة = online social network.", "slide": 29 },
  { "id": 48, "type": "mcq", "question": "Marketing researchers usually draw conclusions about large groups of consumers by studying a small ________ of the total consumer population.", "options": ["group", "target group", "population", "sample", "audience"], "answer": 3, "pageRef": 115, "explanation": "الـ sample جزء صغير من المجتمع بيمثله، فبندرسه ونعمم على الكل.", "slide": 31 },
  { "id": 49, "type": "mcq", "question": "You generally need to ask three questions when developing a sampling plan. Which of the questions below is one of these three?", "options": ["Who should be left out of the sample (sampling exclusion)?", "How should we contact the sample (sampling approach)?", "Why should respondents by selected (sampling justification)?", "How should participants be chosen (sampling procedure)?", "none of the above"], "answer": 3, "pageRef": 116, "explanation": "أسئلة خطة العينة: مين؟ كام؟ وإزاي نختارهم (sampling procedure)؟", "slide": 31 },
  { "id": 50, "type": "mcq", "question": "What is a major drawback of probability sampling?", "options": ["It can be time consuming.", "The sampling error cannot be measured.", "The most difficult population from which to obtain information is chosen.", "Everyone has an equal chance of selection.", "Marketers must rely on the judgment of the researcher in respondent selection."], "answer": 0, "pageRef": 116, "explanation": "الـ probability sampling دقيق بس بياخد وقت وتكلفة.", "slide": 32 },
  { "id": 51, "type": "mcq", "question": "What are the two main types of research instruments used to collect primary data?", "options": ["surveys and samples", "questionnaires and mechanical devices", "focus groups and online databases", "online panels and experiments", "personal interviews and online marketing research"], "answer": 1, "pageRef": 118, "explanation": "أدوات جمع البيانات الأولية نوعين: questionnaires و mechanical devices.", "slide": 33 },
  { "id": 52, "type": "mcq", "question": "The most common research instrument used is the ________.", "options": ["mechanical device", "live interviewer", "questionnaire", "focus group", "people meter"], "answer": 2, "pageRef": 118, "explanation": "أشهر أداة بحث هي الاستبيان (questionnaire).", "slide": 33 },
  { "id": 53, "type": "mcq", "question": "In marketing research, the ________ phase is generally the most expensive and most subject to error.", "options": ["exploratory research", "planning", "interpreting the findings", "reporting the findings", "data collection"], "answer": 4, "pageRef": 119, "explanation": "مرحلة جمع البيانات هي الأغلى والأكتر عرضة للأخطاء.", "slide": 35 },
  { "id": 54, "type": "mcq", "question": "AMF Research Group must guard against problems during the implementation phase of marketing research for its clients. Which of the following is NOT a problem that should be anticipated during this phase?", "options": ["contacting respondents", "respondents who give biased answers", "interviewers who take shortcuts", "interpreting and reporting the findings", "interviewers who make mistakes"], "answer": 3, "pageRef": 119, "explanation": "التفسير وعرض النتايج خطوة منفصلة بعد التنفيذ، مش مشكلة من مشاكل التنفيذ.", "slide": 35 },
  { "id": 55, "type": "mcq", "question": "Typically, customer information is buried deep in separate databases, plans, and records of many different company functions and departments. To overcome such problems, which of the following should you try?", "options": ["customer satisfaction management", "more sophisticated hardware", "customer relationship management", "decreased marketing intelligence", "a marketing information system"], "answer": 2, "pageRef": 120, "explanation": "الـ CRM بيجمع معلومات العميل المبعترة في كل الأقسام ويحللها.", "slide": 36 },
  { "id": 56, "type": "mcq", "question": "Which of the following is true about customer relationship management (CRM)?", "options": ["It relies on information produced through primary research.", "Its aim is to maximize profit margins.", "Its aim is to increase the efficiency of each customer touchpoint.", "Its aim is to maximize customer loyalty.", "Most companies who first implemented CRM have greatly benefited from the results."], "answer": 3, "pageRef": 120, "explanation": "الهدف من CRM بناء علاقات أقوى مع العملاء وزيادة ولائهم (customer loyalty).", "slide": 36 },
  { "id": 57, "type": "mcq", "question": "What is the purpose of a data warehouse?", "options": ["to organize internal and external data by relevance", "to gather and integrate information a company already has", "to interpret data", "to analyze data", "to identify and discard outdated data"], "answer": 1, "pageRef": 120, "explanation": "الـ data warehouse بيجمع ويدمج المعلومات اللي الشركة عندها أصلًا في مكان واحد.", "slide": 36 },
  { "id": 58, "type": "mcq", "question": "In CRM, findings about customers discovered through ________ techniques often lead to marketing opportunities.", "options": ["data warehousing", "data mining", "customer strategy", "customer loyalty management", "value network"], "answer": 1, "pageRef": 120, "explanation": "الـ data mining هو استخراج الأنماط من البيانات، وده اللي بيكشف فرص تسويقية." },
  { "id": 59, "type": "mcq", "question": "What source of marketing information provides those within the company ready access to research information, stored reports, shared work documents, contact information for employees and other stakeholders, and more?", "options": ["an intranet", "an extranet", "the Internet", "marketing research", "marketing intelligence"], "answer": 0, "pageRef": 122, "explanation": "الـ intranet شبكة داخلية بتوفر للموظفين المعلومات والتقارير. أما الـ extranet فللعملاء والموردين.", "slide": 38 },
  { "id": 60, "type": "mcq", "question": "Marketing information is only valuable when it is used to ________.", "options": ["simplify management's job", "identify a target market", "please shareholders", "increase efficiencies in the supply chain", "make better marketing decisions"], "answer": 4, "pageRef": 122, "explanation": "المعلومة قيمتها إنها تساعد في قرارات تسويقية أحسن.", "slide": 38 },
  { "id": 61, "type": "mcq", "question": "When managers use small convenience samples such as asking customers what they think or inviting a small group out to lunch to get reactions, they are using ________.", "options": ["experiments", "informal surveys", "observation", "marketing intelligence", "direct marketing"], "answer": 1, "pageRef": 123, "explanation": "سؤال العملاء أو عزومة مجموعة صغيرة = informal survey.", "slide": 39 },
  { "id": 62, "type": "mcq", "question": "Small organizations can obtain, with minimal effort, most of which type of data available to large businesses?", "options": ["observational", "experimental", "touch point", "primary", "secondary"], "answer": 4, "pageRef": 123, "explanation": "الشركات الصغيرة تقدر توصل لأغلب الـ secondary data بمجهود قليل.", "slide": 39 },
  { "id": 63, "type": "mcq", "question": "You have been asked to locate secondary data for your small organization's research needs. Which of the following is NOT a common source for this type of research?", "options": ["the local chamber of commerce", "the U.S. Census Bureau", "competitors' Web sites", "online surveys", "the Bureau of Economic Analysis"], "answer": 3, "pageRef": 123, "explanation": "الـ online surveys بتجمع بيانات جديدة (primary) مش secondary.", "slide": 19 },
  { "id": 64, "type": "mcq", "question": "The availability of which of the following is most problematic in international marketing research?", "options": ["primary data", "research specialists", "secondary data", "intelligence limitations", "consumers willing to answer survey questions"], "answer": 2, "pageRef": 124, "explanation": "في الأبحاث الدولية أصعب حاجة إنك تلاقي secondary data موثوقة في كل دولة.", "slide": 39 },
  { "id": 65, "type": "mcq", "question": "Because of the scarcity of good secondary data, international researchers often must collect their own primary data. An initial problem with this collection is developing good ________.", "options": ["samples", "research firms", "customer relationships with nationals", "relations with channel members", "analytical models"], "answer": 0, "pageRef": 124, "explanation": "في الأبحاث الدولية أول مشكلة في جمع الـ primary data إنك تلاقي عينات (samples) كويسة.", "slide": 39 },
  { "id": 66, "type": "mcq", "question": "What do many researchers encounter when conducting market research in foreign countries?", "options": ["Some countries have few telephones, limiting access to respondents.", "Some countries have poor mail services.", "Some countries have poor roads that limit personal contacts.", "Some cultures do not value marketing research.", "all of the above"], "answer": 4, "pageRef": "124-125", "explanation": "كل المشاكل دي (قلة التليفونات، ضعف البريد والطرق، وثقافات مش مقدرة البحث) بتقابل الباحثين برة.", "slide": 39 },
  { "id": 67, "type": "mcq", "question": "Cultural differences, especially those involving language, can add to research costs in foreign markets and can increase the ________.", "options": ["risk of error", "foreign trade", "response rate", "likelihood of using a smaller sample", "reliance on primary data"], "answer": 0, "pageRef": 125, "explanation": "اختلاف اللغة والثقافة بيزود التكلفة وكمان احتمال الخطأ (risk of error).", "slide": 39 },
  { "id": 68, "type": "mcq", "question": "Anna Gregory just read a marketing research report about the top 25 countries that purchase American products. What would the report most likely say about international research involving these countries?", "options": ["It is on the decrease due to high costs.", "The costs are higher than the benefits.", "There is a lack of qualified research personnel.", "Despite the costs of international research, the costs of not doing it are higher.", "Interpretations of American quality are consistent among different countries."], "answer": 3, "pageRef": 125, "explanation": "رغم إن البحث الدولي مكلف، تكلفة إنك ماتعملوش أكبر.", "slide": 39 },
  { "id": 69, "type": "mcq", "question": "Choose the statement that is NOT a typical consumer concern about intrusion on consumer privacy.", "options": ["Sophisticated researchers probe our deepest feelings.", "Marketers use personal information to manipulate our buying.", "Marketers build huge databases full of personal information.", "Marketers make too many products and services available, creating unnecessary consumer wants.", "Protecting personal information is increasingly important."], "answer": 3, "pageRef": "125-127", "explanation": "القلق من الخصوصية بيبقى حوالين جمع واستخدام معلوماتك، مش عدد المنتجات المعروضة.", "slide": 39 },
  { "id": 70, "type": "mcq", "question": "Behavioral targeting, the practice of ________, is being used by more and more companies.", "options": ["tracking customers' activities and rewarding customer loyalty", "managing customer relationships", "mining and analyzing data from data warehouses", "tracking consumers' online movements and using this information to target ads to them", "observing and interacting with consumers in their natural environments"], "answer": 3, "pageRef": 126, "explanation": "Behavioral targeting: تتبع تحركات المستهلك على الإنترنت وتوجيه الإعلانات ليه على أساسها." },
  { "id": 71, "type": "mcq", "question": "Consumers will be most likely to gladly provide research information when researchers provide ________.", "options": ["coupons", "value for the exchange", "prizes", "rebates", "social network membership"], "answer": 1, "pageRef": 128, "explanation": "الناس بتدي معلوماتها بارتياح لما تحس إنها بتاخد قيمة في المقابل.", "slide": 39 },
  { "id": 72, "type": "mcq", "question": "The best approach for researchers to take to guard consumer privacy includes all of the following EXCEPT which one?", "options": ["Ask only for the information needed.", "Use information responsibly to provide value.", "Avoid sharing information without the customer's permission.", "Sell the information only when it is financially worthwhile.", "Fully explain to the respondents how the information will be used."], "answer": 3, "pageRef": 128, "explanation": "بيع معلومات العملاء علشان المكسب انتهاك للخصوصية، مش من طرق حمايتها.", "slide": 39 },
  { "id": 73, "type": "mcq", "question": "Many major companies have created the position of ________ to address concerns about the privacy of customers.", "options": ["chief customer loyalty manager", "chief behavioral analyst", "chief privacy officer", "ethics manager", "data warehouse manager"], "answer": 2, "pageRef": 128, "explanation": "المسؤول عن خصوصية العملاء هو الـ Chief Privacy Officer." },
  { "id": 74, "type": "mcq", "question": "Google and Yahoo! routinely post ads related to a user's keyword searches alongside the searches. This practice is called ________.", "options": ["using \"cookies\"", "consumer tracking", "contextual targeting", "cobranding", "data mining"], "answer": 2, "pageRef": 126, "explanation": "إعلانات مرتبطة بكلمات البحث اللي المستخدم كتبها = contextual targeting." },
  { "id": 75, "type": "mcq", "question": "To address concerns about the misuse of research study findings, several highly regarded marketing associations have developed ________.", "options": ["customer relationship management guidelines", "behavioral targeting \"Do Not Track\" lists", "chief privacy officer job descriptions", "codes of research ethics", "bans against using \"cookies\""], "answer": 3, "pageRef": 128, "explanation": "علشان يمنعوا سوء استخدام نتايج البحث، الجمعيات التسويقية عملت مواثيق أخلاقية (codes of research ethics).", "slide": 39 },
  { "id": 76, "type": "mcq", "question": "Diana Dion is currently researching data sources from within her company to make marketing decisions. Diana is making use of ________ databases.", "options": ["online", "internal", "external", "public", "search service"], "answer": 1, "pageRef": 102, "explanation": "بيانات من جوه الشركة = internal database.", "slide": 11 },
  { "id": 77, "type": "mcq", "question": "Your marketing department is attempting to improve strategic decision making, track competitors' actions, and provide early warning of opportunities and threats. To achieve this goal, which of the following would be the best for your department to use?", "options": ["internal databases", "external databases only", "company reports only", "marketing intelligence", "the Internet"], "answer": 3, "pageRef": 103, "explanation": "متابعة المنافسين والإنذار المبكر بالفرص والتهديدات = marketing intelligence.", "slide": 12 },
  { "id": 78, "type": "mcq", "question": "Patti Lovelace is making a presentation to the owners of her company. She is trying to convince them to conduct some current marketing research. Which of the following would she be LEAST likely to emphasize as a benefit or selling point of marketing research?", "options": ["assessing market potential and market share", "understanding customer satisfaction and purchase behavior", "measuring the effectiveness of pricing and accounting", "measuring the effectiveness of distribution and promotion activities", "understanding customer motivation"], "answer": 2, "pageRef": 105, "explanation": "البحث التسويقي بيقيس حاجات تسويقية (السوق، الرضا، الدوافع، التوزيع)، مش كفاءة الحسابات.", "slide": 13 },
  { "id": 79, "type": "mcq", "question": "You want to observe how often consumers listen to music throughout their day and what different audio devices they use. You are also interested in how consumers store and access their own music collections. You should conduct ________ research.", "options": ["causal", "experimental", "secondary", "survey", "exploratory"], "answer": 4, "pageRef": 106, "explanation": "عايز تستكشف وتفهم سلوك الناس من غير فرضية محددة = exploratory research.", "slide": 16 },
  { "id": 80, "type": "mcq", "question": "You are about to test hypotheses about decreasing sales in certain markets and their causes. You are involved in what type of research?", "options": ["exploratory", "descriptive", "causal", "focus group", "ethnographic"], "answer": 2, "pageRef": 106, "explanation": "بتختبر فرضيات عن الأسباب = causal research.", "slide": 16 },
  { "id": 81, "type": "mcq", "question": "Which type of research would be best suited for identifying which demographic groups prefer diet soft drinks and why they have this preference?", "options": ["exploratory", "descriptive", "causal", "experimental", "secondary"], "answer": 1, "pageRef": 106, "explanation": "وصف مين بيفضل إيه وليه = descriptive research.", "slide": 16 },
  { "id": 82, "type": "mcq", "question": "Wal-Mart sends a trained observer to watch and interact with customers as they shop in a Wal-Mart store. This is an example of ________.", "options": ["secondary research", "survey research", "ethnographic research", "experimental research", "descriptive research"], "answer": 2, "pageRef": 110, "explanation": "مراقب مدرب بيتفرج على العملاء ويتفاعل معاهم في المحل = ethnographic research.", "slide": 22 },
  { "id": 83, "type": "mcq", "question": "When ZIBA designers looking for ideas on how to craft a shower-cleaning tool spent 10 days in people's homes, watching consumers wash shower stalls, they were conducting ________ research.", "options": ["survey", "experimental", "secondary", "ethnographic", "personal"], "answer": 3, "pageRef": 110, "explanation": "مراقبة الناس وهي بتستخدم المنتج في بيوتها = ethnographic research.", "slide": 22 },
  { "id": 84, "type": "mcq", "question": "Carls Jr. came out with a new hamburger and released it in two different cities with two different price points. Marketers at Carls Jr. then analyzed the different levels of purchase made at the two different price points, planning on using the information to help them set a nationwide price for the new offering. This is an example of ________.", "options": ["observational research", "behavioral research", "qualitative research", "experimental research", "survey research"], "answer": 3, "pageRef": 111, "explanation": "تجربة سعرين في مدينتين ومقارنة النتيجة = experimental research (سبب ونتيجة).", "slide": 24 },
  { "id": 85, "type": "mcq", "question": "Juanita Petino operates a dress shop in a suburban mall. Her research budget is very small, so she utilizes low-cost or no-cost methods to gather research data. One method that works very well for her is to change the themes in her local newspaper and radio advertising and watch the result. Juanita is using ________ to gather data for marketing decisions.", "options": ["informal surveys", "experiments", "guess work", "logic-directed research", "secondary sources"], "answer": 1, "pageRef": 111, "explanation": "بتغير حاجة (الإعلان) وتشوف تأثيرها = experiments.", "slide": 24 },
  { "id": 86, "type": "mcq", "question": "Maryann Rose is conducting research to determine consumers' personal grooming habits. Because of the personal nature of the survey questions about this topic, Maryann wants to select the contact method that is most likely to encourage respondents to answer honestly. Which contact method should Maryann select?", "options": ["mail questionnaires", "telephone interviews", "individual interviews", "focus group interviews", "online panels"], "answer": 0, "pageRef": 111, "explanation": "في الـ mail questionnaire مفيش محاور قدامك، فالإجابات الشخصية بتبقى أصدق.", "slide": 26 },
  { "id": 87, "type": "mcq", "question": "Tasoula Jeannopoulos has a limited budget for the market research she needs to conduct; however, the sample size for her research is quite large. Which of the following methods of contact would provide Tasoula with the most cost-effective way to reach a large sample of potential customers?", "options": ["telephone surveys", "personal interviews", "Internet surveys", "mail surveys", "focus group interviews"], "answer": 2, "pageRef": 111, "explanation": "عينة كبيرة بميزانية قليلة: الـ Internet surveys أرخص وأكفأ طريقة.", "slide": 25 },
  { "id": 88, "type": "mcq", "question": "You want to find out whether Americans between 21 and 40 years of age tend to vote Democratic and whether Americans between 41 and 70 tend to vote Republican. You will most likely use a ________ to collect your data.", "options": ["simple random sample", "mechanical device", "stratified random sample", "cluster sample", "convenience sample"], "answer": 2, "pageRef": 117, "explanation": "بتقسم الناس لمجموعات (فئات سن) وتاخد عينة عشوائية من كل مجموعة = stratified random sample.", "slide": 32 },
  { "id": 89, "type": "mcq", "question": "You have decided to use only open-end questions on your survey. Which of the following questions would NOT be found on your survey?", "options": ["Why is voting important to you?", "How many cars does your family own?", "What is your best childhood memory?", "Where did you spend your last vacation?", "What are the most important qualities in a friend?"], "answer": 1, "pageRef": 118, "explanation": "\"عندك كام عربية؟\" إجابتها رقم محدد، مش open-end question.", "slide": 34 },
  { "id": 90, "type": "mcq", "question": "Which of the following is good advice about creating research questionnaires for Mark Hammel, research specialist at New Wave Data, to follow?", "options": ["Use care in the wording and ordering of questions.", "Questions do not have to be arranged in any given order.", "Ask difficult questions in the beginning to \"weed out\" uninterested respondents.", "Ask personal questions in the middle of the instrument.", "Use impressive vocabulary to convey the importance of the questionnaire."], "answer": 0, "pageRef": 118, "explanation": "في الاستبيان لازم تاخد بالك من صياغة وترتيب الأسئلة.", "slide": 33 },
  { "id": 91, "type": "mcq", "question": "You have decided to use only closed-end questions on your survey. Which of the following questions would NOT be found on your survey?", "options": ["Do you like chocolate?", "What is your gender?", "Do you work full-time or part-time?", "What do you like about your teacher?", "In which month do you plant your garden?"], "answer": 3, "pageRef": 118, "explanation": "\"بتحب إيه في مدرسك؟\" سؤال مفتوح (open-end)، مش closed-end.", "slide": 34 },
  { "id": 92, "type": "mcq", "question": "Loft Industries sells roof trusses to contractors and builders and would like to conduct research to determine how customers assess customer service. Which of the following research instruments would be best for this firm?", "options": ["people meters", "checkout scanners", "questionnaires", "eye cameras", "BlueEyes technology"], "answer": 2, "pageRef": 118, "explanation": "لو عايز تعرف رأي العملاء في الخدمة، الاستبيان (questionnaire) هو الأنسب.", "slide": 33 },
  { "id": 93, "type": "mcq", "question": "Tommy Baker is in charge of CRM for American Pie Nostalgia. As a result of his successful efforts in this area, his firm will likely enjoy all of the following EXCEPT ________.", "options": ["providing higher levels of customer services", "developing deeper customer relationships", "creating offers tailored to specific customer requirements", "understanding the competition better", "cross-selling products to high-value customers"], "answer": 3, "pageRef": 121, "explanation": "الـ CRM بيساعدك تفهم عملاءك وتخدمهم أحسن، مش إنك تفهم المنافسين (ده marketing intelligence).", "slide": 36 },
  { "id": 94, "type": "mcq", "question": "Michael Quinones is a customer service agent for a national car rental business. He has access to the company's intranet, which provides performance reports, shared work documents, contact information, and detailed information about customers. Which of the following is this access most likely to enable Michael to do during interactions with customers?", "options": ["analyze primary data", "use data mining techniques", "share information with value-network partners", "reward customer loyalty with an upgrade or discount", "evaluate marketing intelligence"], "answer": 3, "pageRef": 122, "explanation": "بالمعلومات عن العميل على الـ intranet يقدر يكافئ العميل المخلص بترقية أو خصم.", "slide": 38 },
  { "id": 95, "type": "mcq", "question": "Marialba Hooper is conducting marketing research for a company that is investigating the possibility of entering multiple international markets. As Marialba plans her research in 30 different countries, upon which of the following is she LEAST likely to rely?", "options": ["free secondary data", "translators", "primary data collected for the purpose of her research", "the same process domestic researchers use", "personal interviews"], "answer": 0, "pageRef": 124, "explanation": "في 30 دولة، آخر حاجة تقدر تعتمد عليها هي secondary data مجانية.", "slide": 39 },
  { "id": 96, "type": "mcq", "question": "Malaya Ramirez is organizing marketing research in Central American countries for a large American corporation that is interested in expanding its market. The survey Malaya is using was written in English and then translated into Spanish for use by Spanish-speaking respondents. Which of the following should Malaya do before administering this questionnaire to a sample of the market?", "options": ["make sure that the survey includes both open-end and closed-end questions", "decide whether to focus on primary or secondary data", "determine which type of research instrument to use", "have the questionnaire translated back into English to check for accuracy", "determine whether to focus on descriptive or causal objectives"], "answer": 3, "pageRef": 125, "explanation": "لازم تترجم الاستبيان تاني للإنجليزي (back-translation) علشان تتأكد إن المعنى ماتغيرش.", "slide": 39 },
  { "id": 97, "type": "mcq", "question": "[A-1 Cleaning Scenario: Jason West gathered competitor info via pamphlets, Web sites, and phone calls, obtained an updated list of 141 local corporations from the Chamber of Commerce, and sent a short survey to 75 of them.] In this scenario, which of the following is an example of primary data?", "options": ["the list of local corporations from the Chamber of Commerce", "competitor information gleaned from pamphlets", "responses to the 75 surveys", "the names of the 75 companies that received surveys", "competitors' Web sites"], "answer": 2, "pageRef": 107, "explanation": "ردود الـ 75 استبيان معلومات اتجمعت لغرض البحث ده = primary data. الباقي معلومات موجودة أصلًا.", "slide": 19 },
  { "id": 98, "type": "mcq", "question": "Jason wanted to better understand how his customers assess service quality. This is an example of a ________.", "options": ["marketing research problem", "research objective", "research method", "research plan", "research approach"], "answer": 1, "pageRef": 106, "explanation": "اللي عايز توصل له من البحث (تفهم تقييم العملاء للجودة) = research objective.", "slide": 14 },
  { "id": 99, "type": "mcq", "question": "[A-1 Cleaning Scenario: Jason gathered competitor info through pamphlets, Web sites, and phone calls to competitors, and sent surveys to 75 companies.] In this scenario, which of the following are examples of marketing intelligence?", "options": ["responses to the surveys Jason sent", "competitors' pamphlets", "phone calls made to competitors to learn about their offerings", "B and C only", "all of the above"], "answer": 3, "pageRef": 103, "explanation": "المطويات والمكالمات للمنافسين معلومات متاحة عنهم = marketing intelligence. ردود الاستبيان primary data.", "slide": 12 },
  { "id": 100, "type": "mcq", "question": "Of the 141 companies on the list, Jason chose to survey only 75 of them. Jason sent surveys to small companies and large companies. If Jason selected survey recipients randomly from the groups of small companies and large companies, he was using a ________.", "options": ["simple random sample", "judgment sample", "convenience sample", "stratified random sample", "quota sample"], "answer": 3, "pageRef": 117, "explanation": "قسم الشركات لمجموعتين (صغيرة وكبيرة) واختار عشوائي من كل مجموعة = stratified random sample.", "slide": 32 },
  { "id": 101, "type": "tf", "question": "Most marketers today believe they still lack a sufficient quantity of research data to make high-quality decisions.", "options": ["True", "False"], "answer": 1, "pageRef": 100, "explanation": "المشكلة مش في الكمية، المديرين محتاجين معلومات أحسن وأنسب مش أكتر.", "slide": 4 },
  { "id": 102, "type": "tf", "question": "The real value of marketing research and information lies not in quantity but in the customer insights provided.", "options": ["True", "False"], "answer": 0, "pageRef": 101, "explanation": "القيمة الحقيقية في الـ customer insights اللي بتطلع من المعلومات، مش في كميتها.", "slide": 4 },
  { "id": 103, "type": "tf", "question": "An effective MIS assesses information needs, develops needed information, and helps decision makers use the information.", "options": ["True", "False"], "answer": 0, "pageRef": 101, "explanation": "ده تعريف الـ MIS.", "slide": 6 },
  { "id": 104, "type": "tf", "question": "Today, marketing managers view marketing information not only as an input for making internal decisions but also as an input for external partners.", "options": ["True", "False"], "answer": 0, "pageRef": 102, "explanation": "الـ MIS بيوفر معلومات للمديرين والشركاء الخارجيين كمان (موردين، بائعين، وكالات).", "slide": 8 },
  { "id": 105, "type": "tf", "question": "Too much marketing information can be as harmful as too little.", "options": ["True", "False"], "answer": 0, "pageRef": 102, "explanation": "المعلومات الزيادة بتلخبط وبتكلف، فهي مضرة زي القليلة.", "slide": 9 },
  { "id": 106, "type": "tf", "question": "When you glean information from your company's accounting and sales records stored in the company's computer system, you are developing an internal database.", "options": ["True", "False"], "answer": 0, "pageRef": 103, "explanation": "بيانات الحسابات والمبيعات المخزنة عندك = internal database.", "slide": 11 },
  { "id": 107, "type": "tf", "question": "You have just extracted sales and cost data used by the accounting department for preparing financial statements. Most likely, this information is complete and in useable form to build an internal marketing database.", "options": ["True", "False"], "answer": 1, "pageRef": 103, "explanation": "بيانات المحاسبة معمولة للقوائم المالية، فلازم تتظبط وتتكمل قبل ما تنفع للتسويق.", "slide": 11 },
  { "id": 108, "type": "tf", "question": "It is important to note that data age quickly, so keeping the database current requires a major effort.", "options": ["True", "False"], "answer": 0, "pageRef": 103, "explanation": "البيانات بتتقادم بسرعة، فتحديثها محتاج مجهود كبير.", "slide": 11 },
  { "id": 109, "type": "tf", "question": "Your manager asked you to go through three of your competitors' garbage bins to gather marketing intelligence from their discarded paperwork. One of them caught you in the act and has summoned you to court. The judge will most likely rule this to be an illegal activity and fine you and your company.", "options": ["True", "False"], "answer": 1, "pageRef": 104, "explanation": "التفتيش في زبالة المنافس ممكن يكون غير أخلاقي، لكن غالبًا مش غير قانوني.", "slide": 12 },
  { "id": 110, "type": "tf", "question": "Good sources of marketing intelligence information include competitors' annual reports, business publications, trade show exhibits, press releases, advertisements, and Web pages.", "options": ["True", "False"], "answer": 0, "pageRef": "103-104", "explanation": "كل دي مصادر متاحة للعامة عن المنافسين.", "slide": 12 },
  { "id": 111, "type": "tf", "question": "After conducting formal marketing research for your department, you make an oral presentation with notes to management. You are following the normal order of marketing research steps.", "options": ["True", "False"], "answer": 1, "pageRef": 105, "explanation": "بعد جمع البيانات لازم تعالجها وتحللها وتفسرها وتطلع استنتاجات، وبعدين ترفع تقرير للإدارة.", "slide": 35 },
  { "id": 112, "type": "tf", "question": "Once the research problems and objectives have been defined, researchers must determine the exact information needed and present it to management.", "options": ["True", "False"], "answer": 1, "pageRef": 105, "explanation": "بعد تحديد المشكلة والأهداف بتعمل خطة بحث كاملة، مش بس قايمة بالمعلومات المطلوبة.", "slide": 17 },
  { "id": 113, "type": "tf", "question": "Marketing researchers can conduct their own searches of secondary data sources today by using commercial online databases.", "options": ["True", "False"], "answer": 0, "pageRef": 107, "explanation": "قواعد البيانات التجارية الأونلاين بتخلي المسوق يدور على الـ secondary data بنفسه.", "slide": 20 },
  { "id": 114, "type": "tf", "question": "Because secondary data provide good starting points and often help to define problems and research objectives, most companies do not also need to collect primary data.", "options": ["True", "False"], "answer": 1, "pageRef": 109, "explanation": "الـ secondary data بداية كويسة بس غالبًا لازم كمان تجمع primary data.", "slide": 19 },
  { "id": 115, "type": "tf", "question": "The most important issue facing online researchers is the lack of a broad cross section of consumers who have access to the Internet.", "options": ["True", "False"], "answer": 1, "pageRef": 115, "explanation": "المشكلة الأكبر في البحث الأونلاين إنك مش ضامن مين اللي بيرد، مش مجرد الوصول للإنترنت.", "slide": 30 },
  { "id": 116, "type": "tf", "question": "Focus groups use no interviewer to bias the answers, may produce more honest answers, and can be used to collect large amounts of data at a low cost per respondent.", "options": ["True", "False"], "answer": 1, "pageRef": 112, "explanation": "المميزات دي بتوصف الـ mail questionnaire؛ الـ focus group فيه محاور ومكلف.", "slide": 28 },
  { "id": 117, "type": "tf", "question": "ABC Interior Designs wants to collect research data through mechanical observation. The three typical methods are video cameras, checkout scanners, and Internet surveys.", "options": ["True", "False"], "answer": 1, "pageRef": 118, "explanation": "أدوات الملاحظة الميكانيكية زي الكاميرات وماسحات الكاشير، والـ Internet survey استبيان مش ملاحظة." },
  { "id": 118, "type": "tf", "question": "Ideally, a sample should be representative so that the researcher can make accurate estimates of the thoughts and behaviors of the larger population.", "options": ["True", "False"], "answer": 0, "pageRef": 116, "explanation": "العينة لازم تمثل المجتمع علشان تقدر تعمم نتايجها.", "slide": 31 },
  { "id": 119, "type": "tf", "question": "A researcher who wants to calculate confidence limits for sampling error would use nonprobability samples.", "options": ["True", "False"], "answer": 1, "pageRef": 116, "explanation": "حساب خطأ العينة محتاج probability sample، مش nonprobability.", "slide": 32 },
  { "id": 120, "type": "tf", "question": "Online social networks such as the \"I Love My Dog\" community organized by Del Monte offer marketers much broader and deeper information than can be obtained from traditional focus groups.", "options": ["True", "False"], "answer": 0, "pageRef": 117, "explanation": "المجتمعات الأونلاين بتديك معلومات أوسع وأعمق من الـ focus group التقليدي.", "slide": 29 },
  { "id": 121, "type": "tf", "question": "Samples of less than one percent of a population cannot provide good reliability.", "options": ["True", "False"], "answer": 1, "pageRef": 116, "explanation": "العينة لو متاخدة صح ممكن تبقى موثوقة حتى لو أقل من 1% من المجتمع.", "slide": 31 },
  { "id": 122, "type": "tf", "question": "Open-ended survey questions are particularly useful in exploratory research.", "options": ["True", "False"], "answer": 0, "pageRef": 118, "explanation": "الأسئلة المفتوحة مفيدة في الـ exploratory research علشان بتكشف أفكار جديدة.", "slide": 34 },
  { "id": 123, "type": "tf", "question": "Interpretation of market research data should be the responsibility of the researchers, not the marketing managers.", "options": ["True", "False"], "answer": 1, "pageRef": 120, "explanation": "التفسير مسؤولية مشتركة بين الباحثين ومديرين التسويق.", "slide": 35 },
  { "id": 124, "type": "tf", "question": "You have just identified the \"touch points\" of the 400 best customers in your database. At this point, you want to manage detailed information about each of them to maximize customer loyalty. You should use customer relationship management (CRM).", "options": ["True", "False"], "answer": 0, "pageRef": 120, "explanation": "متابعة كل الـ touchpoints بتاعة أحسن العملاء علشان تزود ولاءهم = CRM.", "slide": 37 },
  { "id": 125, "type": "tf", "question": "The ability to reach respondents is a major concern in international marketing research.", "options": ["True", "False"], "answer": 0, "pageRef": 124, "explanation": "في الأبحاث الدولية الوصول للناس نفسه مشكلة كبيرة.", "slide": 39 }
];

// Marketing (GEN G119) — Chapter 5 Test Bank: consumer behaviour (125 questions: 100 MCQ + 25 True/False)
const marketingQuiz5Questions = [
  { "id": 1, "type": "mcq", "question": "________ is never simple, yet understanding it is the essential task of marketing management.", "options": ["Brand personality", "Consumption pioneering", "Early adoption", "Consumer buying behavior", "Understanding the difference between primary and secondary data"], "answer": 3, "pageRef": 135, "explanation": "فهم سلوك المستهلك الشرائي (consumer buying behavior) مش بسيط أبدًا، وهو أساس شغل إدارة التسويق.", "slide": 4 },
  { "id": 2, "type": "mcq", "question": "The consumer market is made up of which of the following?", "options": ["individuals who acquire goods or services for personal consumption", "households that purchase goods or services for personal consumption", "businesses that purchase goods and services", "A and B", "all of the above"], "answer": 3, "pageRef": 135, "explanation": "الـ consumer market: الأفراد والأسر اللي بيشتروا للاستهلاك الشخصي. الشركات مش منهم.", "slide": 4 },
  { "id": 3, "type": "mcq", "question": "Economic, technological, and cultural forces are all ________ in the stimulus-response model of buyer behavior.", "options": ["buyer responses", "stimuli", "components of the buyer's decision process", "buyer characteristics", "buying attitudes"], "answer": 1, "pageRef": 137, "explanation": "في نموذج المثير والاستجابة، القوى الاقتصادية والتكنولوجية والثقافية مثيرات (stimuli) بتدخل الـ black box.", "slide": 5 },
  { "id": 4, "type": "mcq", "question": "Most large companies research ________ buying decisions to find out what they buy, where they buy, how and how much they buy, when they buy, and why they buy.", "options": ["market", "permanent", "consumer", "social", "group"], "answer": 2, "pageRef": 136, "explanation": "الشركات بتدرس قرارات شرا المستهلك (consumer): بيشتري إيه وفين وإزاي وكام وإمتى وليه.", "slide": 5 },
  { "id": 5, "type": "mcq", "question": "The starting point of understanding a consumer's response to various marketing efforts is the ________ of a buyer's behavior.", "options": ["belief", "subculture", "postpurchase feeling", "stimulus-response model", "postpurchase dissonance"], "answer": 3, "pageRef": 136, "explanation": "نقطة البداية لفهم استجابة المستهلك هي الـ stimulus-response model.", "slide": 5 },
  { "id": 6, "type": "mcq", "question": "Marketing stimuli consist of the four Ps. Which is NOT one of these?", "options": ["product", "politics", "price", "promotion", "place"], "answer": 1, "pageRef": 136, "explanation": "الـ marketing stimuli هي الـ 4 Ps، والسياسة (politics) مش منهم.", "slide": 5 },
  { "id": 7, "type": "mcq", "question": "The marketer wants to understand how the stimuli are changed into responses inside the consumer's ________, which has two parts. First, the buyer's characteristics influence how he or she perceives and reacts to the stimuli. Second, the buyer's decision process itself affects the buyer's behavior.", "options": ["culture", "black box", "belief", "lifestyle", "social class"], "answer": 1, "pageRef": 136, "explanation": "المثيرات بتدخل الـ black box بتاع المشتري: خصائصه وعملية اتخاذ القرار، وبتطلع استجابات.", "slide": 5 },
  { "id": 8, "type": "mcq", "question": "In the model of buyer behavior, which of the following is NOT a major type of force or event in the buyer's environment?", "options": ["economic", "technological", "political", "channel", "cultural"], "answer": 3, "pageRef": 136, "explanation": "قوى البيئة: اقتصادية وتكنولوجية وسياسية وثقافية. الـ channel مش منها.", "slide": 5 },
  { "id": 9, "type": "mcq", "question": "________ is(are) the most basic cause of a person's wants and behavior.", "options": ["Culture", "Brand personality", "Cognitive dissonance", "Societal factors", "Selective perception"], "answer": 0, "pageRef": 137, "explanation": "الثقافة (culture) هي السبب الأساسي في رغبات وسلوك الإنسان.", "slide": 7 },
  { "id": 10, "type": "mcq", "question": "Marketers are always trying to spot ________ in order to discover new products that might be wanted.", "options": ["lifestyles", "cultural shifts", "groups", "dissonance", "attitudes"], "answer": 1, "pageRef": 137, "explanation": "المسوقين بيراقبوا التغيرات الثقافية علشان يكتشفوا منتجات جديدة ممكن الناس تعوزها.", "slide": 7 },
  { "id": 11, "type": "mcq", "question": "Each culture contains smaller ________, or groups of people with shared value systems based on common life experiences and situations.", "options": ["alternative evaluations", "cognitive dissonances", "subcultures", "motives", "attitudes"], "answer": 2, "pageRef": 137, "explanation": "الـ subculture مجموعة جوه الثقافة ليها قيم مشتركة من تجارب ومواقف متشابهة.", "slide": 7 },
  { "id": 12, "type": "mcq", "question": "Which of the following is NOT considered an important American subculture by marketers?", "options": ["Hispanics", "African Americans", "mature consumers", "opinion leaders", "Asian Americans"], "answer": 3, "pageRef": 137, "explanation": "الـ opinion leaders أفراد مؤثرين في مجموعتهم، مش subculture.", "slide": 12 },
  { "id": 13, "type": "mcq", "question": "This group of consumers tends to buy more branded, higher-quality products. and to make shopping a family event, with children having a big say in the purchase decision. In general, they are very brand loyal, and they favor companies who show special interest in them.", "options": ["Hispanic", "African American", "Asian", "mature", "gay and lesbian"], "answer": 0, "pageRef": 137, "explanation": "حسب الكتاب: الـ Hispanics مخلصين للبراندات، والتسوق عندهم نشاط عائلي والأطفال ليهم رأي." },
  { "id": 14, "type": "mcq", "question": "________, the fastest-growing U.S. demographic segment, now number more than 45 million.", "options": ["African Americans", "Hispanics", "Asian Americans", "Mature consumers", "Gays and lesbians"], "answer": 1, "pageRef": 137, "explanation": "حسب الكتاب (أمريكا): الـ Hispanics أسرع شريحة بتكبر وعددهم أكتر من 45 مليون." },
  { "id": 15, "type": "mcq", "question": "Although more price-conscious than other segments, ________ consumers tend to be strongly motivated by quality and selection. Brands are important. They enjoy shopping and are more fashion conscious than other ethnic groups.", "options": ["Hispanic", "African American", "mature", "Asian", "baby boomer"], "answer": 1, "pageRef": 139, "explanation": "حسب الكتاب: الـ African Americans بيهتموا بالجودة والتنوع والموضة رغم حساسيتهم للسعر." },
  { "id": 16, "type": "mcq", "question": "________, the most affluent American demographic subculture, now have more than $450 billion in annual spending power.", "options": ["Hispanics", "African Americans", "Asian Americans", "Gays and lesbians", "Gen Xers"], "answer": 2, "pageRef": 139, "explanation": "حسب الكتاب: الـ Asian Americans أغنى subculture ديموغرافي، بقوة شرائية أكتر من 450 مليار دولار." },
  { "id": 17, "type": "mcq", "question": "________ are becoming a very attractive market: they are the ideal market for travel, restaurants, high-tech home entertainment products, and convenient services", "options": ["Hispanics", "Asian Americans", "Mature consumers", "African Americans", "Teenagers"], "answer": 2, "pageRef": 140, "explanation": "الـ mature consumers سوق جذاب للسفر والمطاعم والترفيه المنزلي والخدمات المريحة." },
  { "id": 18, "type": "mcq", "question": "Which of the following is NOT true of mature consumers?", "options": ["The best strategy is to appeal to their active, multidimensional lives.", "They are an ideal market for \"do-it-for-me\" services.", "High-tech home entertainment products appeal to them.", "They place more importance on brand names and are more brand loyal than members of other age groups.", "They are a good market for cosmetics and personal care products."], "answer": 3, "pageRef": 140, "explanation": "كبار السن مش بالضرورة أكثر ولاءً للبراندات من باقي الأعمار. باقي الجمل صح." },
  { "id": 19, "type": "mcq", "question": "________ are society's relatively permanent and ordered divisions whose members share similar values, interests, and behaviors.", "options": ["Social classes", "Cultures", "Reference groups", "Attitudes", "Lifestyles"], "answer": 0, "pageRef": 140, "explanation": "الطبقات الاجتماعية: تقسيمات ثابتة نسبيًا ومرتبة، أعضاؤها ليهم قيم واهتمامات وسلوكيات متشابهة.", "slide": 9 },
  { "id": 20, "type": "mcq", "question": "What is one way that social class is NOT measured?", "options": ["occupation", "education", "income", "number of children in the family", "wealth"], "answer": 3, "pageRef": 140, "explanation": "الطبقة بتتقاس بالوظيفة والدخل والتعليم والثروة، مش بعدد الأولاد.", "slide": 9 },
  { "id": 21, "type": "mcq", "question": "Which of the following statements is true regarding social class in the United States?", "options": ["Social class is determined primarily by income level.", "Lines between social classes in the United States are fixed and rigid.", "Social classes show distinct product preferences in clothing and automobiles.", "Wealth is more critical than education level in measuring social class.", "People are relegated to a permanent class layer in the United States."], "answer": 2, "pageRef": 140, "explanation": "كل طبقة ليها تفضيلات مختلفة في المنتجات زي اللبس والعربيات. والطبقة مش بالدخل بس ولا ثابتة للأبد.", "slide": 9 },
  { "id": 22, "type": "mcq", "question": "________ are groups to which an individual wishes to belong, as when a teenaged basketball player hopes to play someday for the Los Angeles Lakers.", "options": ["Membership groups", "Aspirational groups", "Leading adopter groups", "Leisure groups", "Social class groups"], "answer": 1, "pageRef": 140, "explanation": "Aspirational groups: المجموعات اللي الشخص نفسه ينتمي ليها.", "slide": 11 },
  { "id": 23, "type": "mcq", "question": "________ are people within a reference group who, because of special skills, knowledge, personality, or other characteristics, exert influence on others.", "options": ["Opinion leaders", "Habitual buyers", "Social networkers", "Stealth marketers", "Buzz marketers"], "answer": 0, "pageRef": 141, "explanation": "الـ opinion leaders ناس في المجموعة بتأثر على غيرها بمهاراتها أو معرفتها أو شخصيتها.", "slide": 12 },
  { "id": 24, "type": "mcq", "question": "Opinion leaders are sometimes referred to as ________.", "options": ["the influentials", "the upper uppers", "the middle class", "buzz marketers", "networkers"], "answer": 0, "pageRef": 141, "explanation": "الـ opinion leaders بيتقال عليهم كمان influentials أو leading adopters.", "slide": 12 },
  { "id": 25, "type": "mcq", "question": "Many companies, such as JetBlue and Sony, enlist everyday consumers who are enthusiastic about their brands to become ________ , brand ambassadors who share their passion for a company's products with large circles of friends and acquaintances in return for insider knowledge and other rewards.", "options": ["leading adopters", "brand evangelists", "direct marketers", "direct sellers", "influencers"], "answer": 1, "pageRef": 141, "explanation": "المستهلكين المتحمسين اللي بيروّجوا للبراند للي حواليهم = brand evangelists (brand ambassadors).", "slide": 12 },
  { "id": 26, "type": "mcq", "question": "Companies who use brand ambassadors are participating in ________.", "options": ["opinion leading", "traditional marketing", "buzz marketing", "direct marketing", "values marketing"], "answer": 2, "pageRef": 141, "explanation": "استخدام brand ambassadors علشان الكلام ينتشر من شخص لشخص = buzz marketing.", "slide": 12 },
  { "id": 27, "type": "mcq", "question": "MySpace.com and YouTube are both examples of ________.", "options": ["buzz marketing", "opinion leaders", "social networks", "early adopters", "word-of-mouth marketing"], "answer": 2, "pageRef": 143, "explanation": "MySpace وYouTube مجتمعات أونلاين بيتبادل فيها الناس المعلومات = social networks.", "slide": 13 },
  { "id": 28, "type": "mcq", "question": "Which of the following best explains why a rush of marketers now participate in established online social networks?", "options": ["Social networking has been proven to be more effective than traditional marketing.", "Social networks allow companies to have greater control over brand-related content than other media do.", "Members of social networking sites are unlikely to tune out personalized advertising messages.", "Companies have found their own social networks to be unsuccessful.", "Consumers are more likely to view to peer-to-peer communication as credible."], "answer": 4, "pageRef": 144, "explanation": "المستهلك بيصدق الكلام اللي من ناس زيه (peer-to-peer) أكتر من الإعلان.", "slide": 12 },
  { "id": 29, "type": "mcq", "question": "The ________ is the most important consumer buying organization in society; the roles and influences of different members have been researched extensively.", "options": ["family", "social class", "membership group", "subculture", "reference group"], "answer": 0, "pageRef": 145, "explanation": "الأسرة (family) أهم وحدة شرا استهلاكي في المجتمع.", "slide": 14 },
  { "id": 30, "type": "mcq", "question": "A ________ consists of the activities people are expected to perform according to the persons around them.", "options": ["motive", "role", "lifestyle", "life cycle", "tradition"], "answer": 1, "pageRef": 146, "explanation": "الدور (role) = الأنشطة المتوقع إن الشخص يعملها حسب الناس اللي حواليه.", "slide": 14 },
  { "id": 31, "type": "mcq", "question": "A buyer's decisions are influenced by ________ such as the buyer's age and life-cycle stage, occupation, economic situation, lifestyle, and personality and self-concept.", "options": ["personal characteristics", "reference groups", "perceptions", "attitudes", "psychographics"], "answer": 0, "pageRef": 146, "explanation": "السن ودورة الحياة والوظيفة والوضع المادي ونمط الحياة والشخصية كلها personal characteristics.", "slide": 15 },
  { "id": 32, "type": "mcq", "question": "People change the goods and services they buy over time because of the two changing factors of ________.", "options": ["belief and attitude", "perception and personality", "age and life-cycle stage", "groups and learning", "family and tradition"], "answer": 2, "pageRef": 146, "explanation": "الناس بتغير مشترياتها مع السن ومرحلة دورة الحياة (age and life-cycle stage).", "slide": 15 },
  { "id": 33, "type": "mcq", "question": "________ is a person's pattern of living as expressed in his or her psychographics, including his or her activities, interests, and opinions.", "options": ["Personality", "Culture", "Lifestyle", "Motive", "Social class"], "answer": 2, "pageRef": 147, "explanation": "الـ lifestyle: أسلوب حياة الشخص زي ما بيظهر في أنشطته واهتماماته وآرائه.", "slide": 17 },
  { "id": 34, "type": "mcq", "question": "All of the following make up a person's lifestyle EXCEPT ________.", "options": ["AIO dimensions", "interests", "dissonance-reducing buying behavior", "opinions", "work"], "answer": 2, "pageRef": 147, "explanation": "الـ lifestyle: أنشطة واهتمامات وآراء وشغل. الـ dissonance-reducing نوع من سلوك الشرا.", "slide": 17 },
  { "id": 35, "type": "mcq", "question": "A customer's lifestyle can be measured by using the AIO dimensions. What does AIO stand for?", "options": ["Activities, Interests, Opinions", "Achievement, Involvement, Organizations", "Accommodation, Investment, Orientation", "Acknowledgements, Interests, Observations", "Adoptions, Interests, Occupations"], "answer": 0, "pageRef": 147, "explanation": "AIO = Activities, Interests, Opinions.", "slide": 17 },
  { "id": 36, "type": "mcq", "question": "________ refers to the unique psychological characteristics that lead to relatively consistent and lasting responses to one's own environment. It is usually described in traits such as self-confidence, dominance, sociability, autonomy, defensiveness, adaptability, and aggressiveness.", "options": ["Alternative evaluation", "Belief", "Culture", "Personality", "Self-awareness"], "answer": 3, "pageRef": 148, "explanation": "الـ personality: الصفات النفسية المميزة اللي بتخلي ردود أفعالك ثابتة نسبيًا.", "slide": 18 },
  { "id": 37, "type": "mcq", "question": "Researchers found that a number of well-known brands tended to be strongly associated with one particular trait, such as Jeep with \"ruggedness.\" Which of the following terms would a marketer use to describe a specific mix of human traits that may be attributed to a particular brand?", "options": ["brand perception", "product image", "brand personality", "brand concept", "brand equity"], "answer": 2, "pageRef": 148, "explanation": "الخليط من الصفات البشرية اللي بننسبها للبراند = brand personality.", "slide": 19 },
  { "id": 38, "type": "mcq", "question": "Brand personality is a mix of human traits attributed to a brand. Which of the following is NOT a brand personality trait as discussed in your text?", "options": ["sincerity", "excitement", "competence", "sophistication", "emotion"], "answer": 4, "pageRef": 148, "explanation": "صفات شخصية البراند: sincerity, excitement, competence, sophistication, ruggedness. مفيش emotion.", "slide": 19 },
  { "id": 39, "type": "mcq", "question": "A person's buying choices are influenced by four major psychological factors. Which is NOT one of these factors?", "options": ["motivation", "perception", "alternative evaluation", "learning", "beliefs"], "answer": 2, "pageRef": 148, "explanation": "العوامل النفسية الأربعة: motivation, perception, learning, beliefs & attitudes. تقييم البدائل خطوة في عملية الشرا.", "slide": 20 },
  { "id": 40, "type": "mcq", "question": "A ________ is a need that is sufficiently pressing to direct a person to seek satisfaction.", "options": ["stimulus", "perception", "culture", "motive", "tradition"], "answer": 3, "pageRef": 148, "explanation": "الـ motive احتياج قوي كفاية إنه يدفع الشخص يدور على إشباعه.", "slide": 21 },
  { "id": 41, "type": "mcq", "question": "Many marketers use the self-concept premise that people's possessions contribute to and reflect their identities; that is, \"we are what we have.\" Under this premise, consumers ________.", "options": ["buy products to support their self-images", "use brand personalities", "are affected by subconscious motivations", "are attracted to products that fit in with their existing attitudes", "conduct the information search"], "answer": 0, "pageRef": 148, "explanation": "حسب مفهوم self-concept، الناس بتشتري منتجات تدعم صورتها عن نفسها: \"إحنا اللي بنملكه\".", "slide": 18 },
  { "id": 42, "type": "mcq", "question": "According to Freud's theories, people are ________ many of the psychological forces shaping their behavior.", "options": ["unaware of", "unsure of", "aware of", "status-driven about", "socially conscious of"], "answer": 0, "pageRef": 149, "explanation": "حسب فرويد، الناس مش واعية بأغلب الدوافع النفسية اللي بتشكل سلوكها.", "slide": 21 },
  { "id": 43, "type": "mcq", "question": "The term ________ refers to qualitative research designed to probe consumers' hidden, subconscious motivations.", "options": ["perception analysis", "opinion leader", "motivation research", "need recognition investigation", "depth research technique"], "answer": 2, "pageRef": 149, "explanation": "البحث النوعي اللي بيدور على الدوافع الخفية اللاواعية = motivation research.", "slide": 21 },
  { "id": 44, "type": "mcq", "question": "Maslow's theory is that ________ can be arranged in a hierarchy.", "options": ["stimuli", "beliefs and attitudes", "perceptions", "human needs", "decisions"], "answer": 3, "pageRef": 149, "explanation": "هرم ماسلو بيرتب الاحتياجات الإنسانية (human needs) حسب أولويتها.", "slide": 22 },
  { "id": 45, "type": "mcq", "question": "Which of the following is NOT part of Maslow's Hierarchy of Needs?", "options": ["physiological needs", "safety needs", "stimulus needs", "self-actualization needs", "social needs"], "answer": 2, "pageRef": 149, "explanation": "مستويات ماسلو: physiological, safety, social, esteem, self-actualization. مفيش \"stimulus needs\".", "slide": 22 },
  { "id": 46, "type": "mcq", "question": "What is the LEAST pressing in Maslow's Hierarchy of Needs?", "options": ["physiological needs", "social needs", "esteem needs", "self-actualization needs", "safety needs"], "answer": 3, "pageRef": 149, "explanation": "تحقيق الذات (self-actualization) قمة الهرم، فهو الأقل إلحاحًا.", "slide": 22 },
  { "id": 47, "type": "mcq", "question": "________ is the process by which people select, organize, and interpret information to form a meaningful picture of the world.", "options": ["Personality", "Perception", "Selective grouping", "Learning", "Self-actualization"], "answer": 1, "pageRef": 150, "explanation": "ده تعريف perception: اختيار وتنظيم وتفسير المعلومات علشان تكوّن صورة عن العالم.", "slide": 23 },
  { "id": 48, "type": "mcq", "question": "People cannot focus on all of the stimuli that surround them each day. A person's tendency to screen out most of the information to which he or she is exposed is called ________.", "options": ["selective retention", "selective distortion", "selective attitude", "selective attention", "selective perception"], "answer": 3, "pageRef": 150, "explanation": "Selective attention: بنتجاهل أغلب المعلومات اللي بنتعرضلها.", "slide": 24 },
  { "id": 49, "type": "mcq", "question": "People tend to interpret new information in a way that will support what they already believe. This is called ________.", "options": ["selective retention", "selective distortion", "selective attitude", "selective attention", "selective perception"], "answer": 1, "pageRef": 150, "explanation": "Selective distortion: بنفسر المعلومة بشكل يأيد اللي مصدقينه أصلًا.", "slide": 24 },
  { "id": 50, "type": "mcq", "question": "People forget much that they learn. They tend to retain information that supports their attitudes and beliefs. This is called ________.", "options": ["selective attention", "selective retention", "selective attitude", "selective distortion", "perceptual vigilance"], "answer": 1, "pageRef": 150, "explanation": "Selective retention: بنفتكر المعلومات اللي بتأيد آرائنا وننسى الباقي.", "slide": 24 },
  { "id": 51, "type": "mcq", "question": "Some consumers worry that they will be affected by marketing messages without even knowing it. They are concerned about ________ advertising.", "options": ["alternative evaluation", "subliminal", "perceptual", "innovative", "comparative"], "answer": 1, "pageRef": 150, "explanation": "الإعلانات اللي بتأثر من غير ما تاخد بالك اسمها subliminal advertising." },
  { "id": 52, "type": "mcq", "question": "________ describes changes in an individual's behavior arising from experience.", "options": ["Lifestyle", "Learning", "Perception", "Cognitive dissonance", "Aggressiveness"], "answer": 1, "pageRef": 151, "explanation": "الـ learning تغير في سلوك الشخص بسبب الخبرة.", "slide": 25 },
  { "id": 53, "type": "mcq", "question": "Learning occurs through the interplay of all of the following EXCEPT ________.", "options": ["drives", "stimuli", "cues", "dissonance behavior", "reinforcement"], "answer": 3, "pageRef": 151, "explanation": "الـ learning بيحصل من تفاعل drives وstimuli وcues وresponses وreinforcement. مفيش dissonance.", "slide": 25 },
  { "id": 54, "type": "mcq", "question": "________ are subtle stimuli that determine where, when, and how a person responds to an idea.", "options": ["Cues", "Drives", "Messages", "Personalities", "Impulses"], "answer": 0, "pageRef": 151, "explanation": "الـ cues مثيرات بسيطة بتحدد فين وإمتى وإزاي الشخص هيستجيب.", "slide": 25 },
  { "id": 55, "type": "mcq", "question": "If a consumer's experience is rewarding, that consumer will probably use the product more and more. The consumer's response to the product will be ________.", "options": ["an attitude", "a belief", "reinforced", "a dissonant experience", "motivated"], "answer": 2, "pageRef": 151, "explanation": "لو التجربة مُرضية، الاستجابة بتتعزز (reinforced) فيستخدم المنتج أكتر.", "slide": 25 },
  { "id": 56, "type": "mcq", "question": "Applying ________, marketers can affect demand for a product by associating it with strong drives, using motivating cues, and providing positive reinforcement.", "options": ["subliminal advertising", "social classes", "learning theory", "need recognition", "cognitive dissonance"], "answer": 2, "pageRef": 151, "explanation": "نظرية التعلم: تربط المنتج بدافع قوي، وتستخدم cues محفزة، وتدي تعزيز إيجابي.", "slide": 25 },
  { "id": 57, "type": "mcq", "question": "A(n) ________ is a descriptive thought that a person has about something.", "options": ["lifestyle", "motive", "belief", "attitude", "perception"], "answer": 2, "pageRef": 151, "explanation": "الـ belief فكرة وصفية عند الشخص عن حاجة.", "slide": 26 },
  { "id": 58, "type": "mcq", "question": "A(n) ________ is a person's relatively consistent evaluations, feelings, and tendencies toward an object or idea.", "options": ["lifestyle", "motive", "belief", "attitude", "perception"], "answer": 3, "pageRef": 151, "explanation": "الـ attitude: تقييمات ومشاعر وميول ثابتة نسبيًا تجاه حاجة أو فكرة.", "slide": 27 },
  { "id": 59, "type": "mcq", "question": "A person's attitudes fit into a pattern, and to change one attitude may require difficult adjustments in many others. Thus, a company should ________ try to fit its products into existing attitudes rather than attempt to change attitudes.", "options": ["usually", "not", "once in a while", "seldom", "never"], "answer": 0, "pageRef": 151, "explanation": "تغيير الاتجاهات صعب، فالأحسن غالبًا إن الشركة تلائم المنتج مع اتجاهات الناس.", "slide": 27 },
  { "id": 60, "type": "mcq", "question": "When consumers are highly involved with the purchase of an expensive product and they perceive significant differences among brands, they most likely will undertake ________.", "options": ["habitual buying behavior", "complex buying behavior", "reflective buying behavior", "habitual buying behavior", "variety-seeking buying behavior"], "answer": 1, "pageRef": 152, "explanation": "اهتمام عالي + اختلافات كبيرة بين الماركات = complex buying behavior.", "slide": 29 },
  { "id": 61, "type": "mcq", "question": "Which of the following typically occurs with habitual buying behavior?", "options": ["There is high consumer involvement.", "There is strong brand loyalty.", "Consumers search extensively for information.", "Ad repetition creates brand conviction.", "none of the above"], "answer": 4, "pageRef": 152, "explanation": "في الشرا بالعادة مفيش اهتمام عالي ولا ولاء قوي ولا بحث كتير، والتكرار بيخلق ألفة بس مش اقتناع.", "slide": 29 },
  { "id": 62, "type": "mcq", "question": "When customers have a low involvement in a purchase but perceive significant brand differences, they will most likely engage in ________.", "options": ["complex buying behavior", "dissonance-reducing buying behavior", "habitual buying behavior", "variety-seeking buying behavior", "brand conviction buying behavior"], "answer": 3, "pageRef": 153, "explanation": "اهتمام قليل + اختلافات واضحة بين الماركات = variety-seeking buying behavior.", "slide": 29 },
  { "id": 63, "type": "mcq", "question": "The buyer decision process consists of five stages. Which of the following is NOT one of these stages?", "options": ["need recognition", "information search", "variety-seeking buying behavior", "purchase decision", "postpurchase behavior"], "answer": 2, "pageRef": 153, "explanation": "مراحل الشرا: need recognition, information search, evaluation, purchase, postpurchase. الـ variety-seeking نوع سلوك.", "slide": 30 },
  { "id": 64, "type": "mcq", "question": "The buying process starts with ________, in which the buyer recognizes a problem.", "options": ["need recognition", "information search", "product awareness", "product interest", "alternative evaluation"], "answer": 0, "pageRef": 154, "explanation": "عملية الشرا بتبدأ لما المشتري يحس بمشكلة أو احتياج (need recognition).", "slide": 31 },
  { "id": 65, "type": "mcq", "question": "If the consumer's drive is strong and a satisfying product is near at hand, the consumer is likely to buy it then. If not, the consumer may store the need in memory or undertake a(n) ________.", "options": ["brand personality", "alternative evaluation", "postpurchase behavior", "information search", "product adoption"], "answer": 3, "pageRef": 154, "explanation": "لو الحاجة مش متاحة قدامه فورًا، المستهلك بيخزنها أو يبدأ يدور على معلومات (information search).", "slide": 32 },
  { "id": 66, "type": "mcq", "question": "The consumer can obtain information from any of several sources. Which of the following is NOT one of these types of sources?", "options": ["personal", "commercial", "attitude", "public", "experiential"], "answer": 2, "pageRef": 154, "explanation": "مصادر المعلومات: personal, commercial, public, experiential. الـ attitude مش مصدر.", "slide": 32 },
  { "id": 67, "type": "mcq", "question": "The most effective sources from which consumers obtain information are ________ because they legitimize or evaluate products for the buyer.", "options": ["commercial", "public", "experimental", "personal", "experiential"], "answer": 3, "pageRef": 154, "explanation": "المصادر الشخصية (العيلة والأصحاب) هي الأكثر تأثيرًا لأنها بتقيّم المنتج وبتأكدلك إنه كويس.", "slide": 32 },
  { "id": 68, "type": "mcq", "question": "Marketers describe the way the consumer processes information to arrive at brand choices as ________.", "options": ["alternative evaluation", "information search", "purchase decision", "situational factors", "post-purchase dissonance"], "answer": 0, "pageRef": 154, "explanation": "طريقة معالجة المعلومات للوصول لاختيار ماركة = evaluation of alternatives.", "slide": 33 },
  { "id": 69, "type": "mcq", "question": "Generally, the consumer's purchase decision will be to buy the most preferred brand, but two factors can come between the purchase intention and the purchase decision. Which of the following is one of these factors?", "options": ["postpurchase behavior", "attitude of others", "cognitive dissonance", "alternative evaluation", "new product adoption"], "answer": 1, "pageRef": 155, "explanation": "بين نية الشرا والقرار فيه عاملين: attitudes of others، وظروف غير متوقعة.", "slide": 34 },
  { "id": 70, "type": "mcq", "question": "After the purchase of a product, consumers will be either satisfied or dissatisfied and engage in ________.", "options": ["need recognition", "alternative evaluation", "postpurchase behavior", "product expectations", "information searches"], "answer": 2, "pageRef": 155, "explanation": "بعد الشرا المستهلك بيبقى راضي أو لأ، ودي مرحلة postpurchase behavior.", "slide": 35 },
  { "id": 71, "type": "mcq", "question": "The relationship between the consumer's expectations and the product's ________ determines whether the buyer is satisfied or dissatisfied with a purchase.", "options": ["perceived performance", "brand personality", "recognition", "consumer market", "service quality"], "answer": 0, "pageRef": 155, "explanation": "الرضا بيتحدد بالعلاقة بين توقعات المستهلك والأداء اللي حس بيه (perceived performance).", "slide": 35 },
  { "id": 72, "type": "mcq", "question": "Almost all major purchases result in ________, or discomfort caused by postpurchase conflict.", "options": ["need recognition", "cognitive dissonance", "purchase decisions", "legitimization", "dissatisfaction"], "answer": 1, "pageRef": 155, "explanation": "القلق اللي بعد الشرا من إنك ممكن تكون اخترت غلط = cognitive dissonance.", "slide": 36 },
  { "id": 73, "type": "mcq", "question": "Consumers learn about new products for the first time and make the decision to buy them during the ________.", "options": ["need recognition stage", "adoption process", "evaluation process", "trial process", "quality assessment"], "answer": 1, "pageRef": 158, "explanation": "العملية الذهنية من أول ما تسمع عن المنتج لحد ما تتبناه = adoption process.", "slide": 37 },
  { "id": 74, "type": "mcq", "question": "Which of the following is NOT one of the stages that customers go through in the process of learning about and making decisions about a new product or service?", "options": ["awareness", "interest", "evaluation", "culture", "trial"], "answer": 3, "pageRef": 158, "explanation": "مراحل التبني: awareness, interest, evaluation, trial, adoption. مفيش culture.", "slide": 38 },
  { "id": 75, "type": "mcq", "question": "Relative advantage, compatibility, complexity, divisibility, and communicability are all examples of ________.", "options": ["alternative evaluations", "dissonance-reducing buying behaviors", "product characteristics that influence rate of adoption", "individual differences in innovation", "postpurchase behaviors"], "answer": 2, "pageRef": 159, "explanation": "دي خصائص المنتج اللي بتأثر على سرعة انتشاره (rate of adoption).", "slide": 40 },
  { "id": 76, "type": "mcq", "question": "Generation Xers, who were born between 1965 and 1976, share the childhood experiences of higher parental divorce rates, recession, and corporate downsizing. They tend to care about the environment and value experience over acquisition. Generation Xers make up a ________.", "options": ["subculture", "social class", "social network", "life-cycle stage", "lifestyle"], "answer": 0, "pageRef": 137, "explanation": "ناس ليهم تجارب وقيم مشتركة = subculture.", "slide": 7 },
  { "id": 77, "type": "mcq", "question": "A shoe company uses ads featuring the members of a country music band with the hope that the band's fans will see them wearing the company's shoes and want to wear the same shoes. The shoe company is hoping that fans of the band view the band as a ________.", "options": ["membership group", "reference group", "status symbol", "subculture", "lifestyle"], "answer": 1, "pageRef": 140, "explanation": "المعجبين بيعتبروا الفرقة مرجع يقلدوه = reference group.", "slide": 11 },
  { "id": 78, "type": "mcq", "question": "Rashmi Singh always knows about the trendiest fashions. She actively shares her knowledge with a wide group of friends and colleagues about where to shop for cutting-edge fashion at great deals, and her advice is often followed. Rashmi is an example of a(n)________.", "options": ["innovator", "membership group", "opinion leader", "buzz marketer", "experiential source"], "answer": 2, "pageRef": 141, "explanation": "بتنصح والناس بتاخد برأيها = opinion leader.", "slide": 12 },
  { "id": 79, "type": "mcq", "question": "Shane Sudendorf is an active member of her sorority, two intramural teams, and a service organization at her college. She also actively participates on two online social networks, posting information about her day along with her thoughts on music, food, fashion, and culture. From this description, which of the following is the best way to describe Shane?", "options": ["an opinion leader", "a status symbol", "a member of the RBC Builder segment", "a member of the RBC Youth segment", "a brand ambassador"], "answer": 0, "pageRef": 141, "explanation": "ناشطة في مجموعات كتير وبتشارك آرائها وتأثر في غيرها = opinion leader.", "slide": 12 },
  { "id": 80, "type": "mcq", "question": "There is a trend in the United States toward rediscovering the flavor of regional cooking and the use of locally grown ingredients. People are choosing to spend hours in the kitchen using only the freshest ingredients to recreate local culinary traditions. This change in ________ is one of the reasons the number of farmers markets in the United States has increased by 70 percent in the last eight years.", "options": ["variety-seeking behavior", "subculture", "lifestyle", "personality", "life cycle"], "answer": 2, "pageRef": 147, "explanation": "تغيير في طريقة قضاء الوقت والأكل والاهتمامات = تغيير في الـ lifestyle.", "slide": 17 },
  { "id": 81, "type": "mcq", "question": "The RBC Royal Bank has identified five life-stage segments. Members of which segment are most likely to be interested in debt-load management services?", "options": ["Youth", "Getting Started", "Builders", "Accumulators", "Preservers"], "answer": 2, "pageRef": 146, "explanation": "حسب تقسيم RBC، الـ Builders (بيبنوا حياتهم وعليهم قروض) أكتر ناس محتاجة إدارة ديون." },
  { "id": 82, "type": "mcq", "question": "According to one analyst, a Harley-Davidson motorcycle can make you feel like \"the toughest, baddest guy on the block.\" Harley-Davidson promotes its motorcycles with images of independence, freedom, and power. Harley-Davidson has created a ________.", "options": ["lifestyle", "life-cycle stage", "brand motivation", "brand personality", "brand self-image"], "answer": 3, "pageRef": 148, "explanation": "ربط البراند بصفات زي القوة والحرية = brand personality.", "slide": 19 },
  { "id": 83, "type": "mcq", "question": "A marketing research company asked members of a focus group to describe several motorcycle brands as animals. This is an example of ________.", "options": ["hierarchical needs analysis", "interpretive consumer research", "status influence", "buzz marketing", "information search"], "answer": 1, "pageRef": 149, "explanation": "بحث بيكشف المشاعر والدوافع الخفية (زي وصف البراند كحيوان) = interpretive consumer research.", "slide": 21 },
  { "id": 84, "type": "mcq", "question": "Mark has long supported the actions and decisions of his city's mayor. However, many recent news stories have raised questions about the ethics of the mayor's programs and initiatives. Mark doubts that the mayor, in whom he has such faith, could behave unethically, and Mark tends to distrust the information in the media. Mark continues to support the mayor. Mark has engaged in ________.", "options": ["selective distortion", "selective attitude", "selective retention", "selective attention", "perceptual defense"], "answer": 0, "pageRef": 150, "explanation": "بيفسر الأخبار بشكل يأيد اللي مصدقه عن المحافظ = selective distortion.", "slide": 24 },
  { "id": 85, "type": "mcq", "question": "Juana looked at her September issue of O magazine and did not see anything of interest. After her mother was diagnosed with bipolar disorder, she found the issue extremely interesting because it offered advice on how to help people who are suffering from this problem. The issue became quite interesting to Juana due to ________.", "options": ["subliminal messaging", "social factors", "selective attention", "the hierarchy of needs", "unconscious motivations"], "answer": 2, "pageRef": 150, "explanation": "المجلة بقت مهمة لما بقى عندها احتياج للمعلومة، فخدت بالها منها = selective attention.", "slide": 24 },
  { "id": 86, "type": "mcq", "question": "Bob's job description had been changed. The rationale for the changes made no sense to Bob when they were explained. Bob continued to perform most of his job duties as usual. He has engaged in ________.", "options": ["selective distortion", "selective attitude", "selective interpretation", "selective attention", "perceptual defense"], "answer": 3, "pageRef": 150, "explanation": "تجاهل التبرير اللي ماقتنعش بيه وكمل شغله زي ما هو = selective attention.", "slide": 24 },
  { "id": 87, "type": "mcq", "question": "Stephanie and Jamal attended a sales seminar. Both left the seminar with differing opinions about what was important to implement in their jobs. Both used the information in different ways, according to what each already believed was important. They have engaged in ________.", "options": ["selective distortion", "selective attitude", "selective retention", "selective attention", "perceptual defense"], "answer": 0, "pageRef": 150, "explanation": "كل واحد فسر نفس المعلومات على حسب اللي مصدقه = selective distortion.", "slide": 24 },
  { "id": 88, "type": "mcq", "question": "George is buying his first house. He has found two houses that he thinks he likes. He is highly involved in the purchase and perceives significant differences between these two houses. George will likely undertake ________.", "options": ["variety-seeking buying behavior", "complex buying behavior", "opinion leadership", "dissonance-reducing buying behavior", "marketing myopia"], "answer": 1, "pageRef": 152, "explanation": "اهتمام عالي + اختلافات كبيرة بين الاختيارات = complex buying behavior.", "slide": 29 },
  { "id": 89, "type": "mcq", "question": "Pat thought he had received the best deal on his new car. Shortly after the purchase, Pat started to notice certain disadvantages of his new car as he learned more about other cars available. Pat is experiencing ________.", "options": ["postpurchase culture", "selective perception", "postpurchase dissonance", "purchase decision", "information evaluation"], "answer": 2, "pageRef": 152, "explanation": "القلق بعد الشرا لما تعرف عيوب في اختيارك = postpurchase (cognitive) dissonance.", "slide": 36 },
  { "id": 90, "type": "mcq", "question": "For the past 10 years Bill and Margaret Kennedy have saved money to go to the Super Bowl should their team, the Chicago Bears, ever win the NFC championship. This is the year, and several tour companies offer attractive, but very similar, packages to the game. They want to be certain to choose the best one. Bill and Margaret are most likely to exhibit ________.", "options": ["complex buying behavior", "dissonance-reducing buying behavior", "habitual buying behavior", "variety-seeking buying behavior", "brand familiarity buying behavior"], "answer": 1, "pageRef": 152, "explanation": "اهتمام عالي (مبلغ كبير ومناسبة نادرة) + عروض شبه بعض = dissonance-reducing buying behavior.", "slide": 29 },
  { "id": 91, "type": "mcq", "question": "Carrie tends to purchase various brands of bath soap. She has never been loyal to a specific brand; instead, she does a lot of brand switching. Carrie exhibits ________.", "options": ["dissonance-reducing buying behavior", "complex buying behavior", "habitual buying behavior", "variety-seeking buying behavior", "brand familiarity buying behavior"], "answer": 3, "pageRef": 153, "explanation": "بتغير الماركة كتير من غير ولاء = variety-seeking buying behavior.", "slide": 29 },
  { "id": 92, "type": "mcq", "question": "Which of the following would a marketer be LEAST likely to do to encourage habitual buying behavior?", "options": ["dominate shelf space", "run frequent reminder advertising", "keep shelves fully stocked", "stress several key points in ad copy", "focus on visual imagery and symbols in ad campaigns"], "answer": 3, "pageRef": 153, "explanation": "في الشرا بالعادة، الإعلان المفروض يركز على نقط قليلة وصور وتكرار، مش نقط كتير.", "slide": 29 },
  { "id": 93, "type": "mcq", "question": "Lexus works to keep customers happy after each sale, aiming to delight the customer in order to gain a customer for life. In this pursuit, Lexus is focused on which step of the buyer decision process?", "options": ["need recognition", "information search", "evaluation of alternatives", "purchase decision", "postpurchase behavior"], "answer": 4, "pageRef": 155, "explanation": "الاهتمام برضا العميل بعد الشرا = postpurchase behavior.", "slide": 36 },
  { "id": 94, "type": "mcq", "question": "Blake is in the process of buying a new car. He is highly involved in the purchase and perceives significant differences among his three favorite models. Blake's next step is most likely to be ________.", "options": ["postpurchase behavior", "alternative evaluation", "opinion leadership", "cognitive dissonance", "purchase decision"], "answer": 1, "pageRef": 154, "explanation": "بعد ما جمع معلومات وعنده 3 موديلات، الخطوة الجاية evaluation of alternatives.", "slide": 33 },
  { "id": 95, "type": "mcq", "question": "Donna wants to buy a new coat. During the ________ stage of her purchase process she will ask her friends to recommend a store and/or a style of coat. She will search the newspaper for coat sales, and she will visit nearby stores to see what is available in her price range.", "options": ["product evaluation", "alternative evaluation", "need recognition", "information search", "purchase decision"], "answer": 3, "pageRef": 154, "explanation": "سؤال الأصحاب والبحث في الجرايد وزيارة المحلات = information search.", "slide": 32 },
  { "id": 96, "type": "mcq", "question": "Leona purchased two bottles of wine from vineyards in Australia. When asked her opinion of the wine, she said the burgundy wine tasted like alcoholic grape juice, but the Chablis had a crisp taste that she really enjoyed. These statements were made during the ________ stage of the purchase decision.", "options": ["information search", "situational analysis", "alternative evaluation", "purchase decision", "postpurchase behavior"], "answer": 4, "pageRef": 155, "explanation": "رأيها في المنتج بعد ما اشترته وجربته = postpurchase behavior.", "slide": 35 },
  { "id": 97, "type": "mcq", "question": "Cameron loves to know about and purchase the most up-to-date technological gadgets. Among his friends, he is almost always the first to own the newest electronic product. Often the products that Cameron buys become adopted by large groups of consumers, but occasionally Cameron will purchase a product that is adopted by only a small portion of the population. To which of the following adopter groups does Cameron belong?", "options": ["innovator", "early adopter", "early majority", "late majority", "laggards"], "answer": 0, "pageRef": 158, "explanation": "أول ناس يجربوا الجديد، وساعات منتجاتهم ماتنتشرش = innovators.", "slide": 39 },
  { "id": 98, "type": "mcq", "question": "Which of the following is the strongest reason that the owners of The Attic Trunk might NOT want to completely discount the mature consumers as a still-viable target market?", "options": ["Mature consumers wield considerable influence over purchases made by their children and grandchildren.", "Mature consumers are the largest and wealthiest demographic segment in the United States.", "Mature consumers are spending an increasing percentage of their income on specialty items such as those originally sold by The Attic Trunk.", "Mature consumers are interested in shopping where younger families shop in an effort to look as young as they feel.", "Mature consumers are less willing to shop around and change brands than younger consumers are, so they will likely remain loyal to The Attic Trunk."], "answer": 1, "pageRef": 140, "explanation": "حسب السيناريو: الـ mature consumers أكبر وأغنى شريحة ديموغرافية، فماينفعش تهملهم." },
  { "id": 99, "type": "mcq", "question": "Many families with children are now attracted to the shopping district in Forest Ridge. What characteristics about families as consumer groups might the owners of The Attic Trunk want to keep in mind?", "options": ["Though more women hold jobs outside the home today than when The Attic Trunk first opened, husband-wife involvement n the buying process has remained relatively unchanged.", "Children have considerable amounts of disposable income and have a strong influence on family buying decisions.", "Women today account for 50 percent of all technology purchases.", "Men today account for about 40 percent of all food purchases.", "Women influence nine out of ten hew home and vacation purchases."], "answer": 1, "pageRef": 146, "explanation": "الأطفال عندهم فلوس وتأثير قوي على قرارات شرا الأسرة.", "slide": 14 },
  { "id": 100, "type": "mcq", "question": "It is most likely that each consumer segment attracted to The Attic Trunk would have which of the following in common with the other consumer segments?", "options": ["subculture", "personality", "AIO dimensions", "reference groups", "membership groups"], "answer": 2, "pageRef": 147, "explanation": "أي شريحة عندها AIO dimensions (أنشطة واهتمامات وآراء) نقدر نقيسها، عكس الـ subculture والمجموعات اللي بتختلف.", "slide": 17 },
  { "id": 101, "type": "tf", "question": "The starting point of understanding how consumers respond to various marketing efforts is called the marketing stimulus model of buyer behavior.", "options": ["True", "False"], "answer": 1, "pageRef": 136, "explanation": "اسمه stimulus-response model، مش \"marketing stimulus model\".", "slide": 5 },
  { "id": 102, "type": "tf", "question": "Subcultures are society's relatively permanent and ordered divisions whose members share similar values, interests, and behaviors.", "options": ["True", "False"], "answer": 1, "pageRef": 137, "explanation": "التعريف ده بتاع الـ social classes مش الـ subcultures.", "slide": 9 },
  { "id": 103, "type": "tf", "question": "Younger consumers are better off financially than mature consumers. They are the ideal market for travel, restaurants, high-tech home entertainment products, and convenient services.", "options": ["True", "False"], "answer": 1, "pageRef": 140, "explanation": "كبار السن (mature consumers) هما الأحسن ماديًا والسوق المثالي للحاجات دي." },
  { "id": 104, "type": "tf", "question": "Social class is based on shared value systems and common life experiences and situations.", "options": ["True", "False"], "answer": 1, "pageRef": 140, "explanation": "الأنظمة القيمية المشتركة من تجارب الحياة دي الـ subculture، مش الـ social class.", "slide": 7 },
  { "id": 105, "type": "tf", "question": "Because people are able to move between social classes, these classes are relatively impermanent and disordered divisions whose members share dissimilar values, interests, and behaviors.", "options": ["True", "False"], "answer": 1, "pageRef": 140, "explanation": "الطبقات الاجتماعية ثابتة نسبيًا ومرتبة، وأعضاؤها ليهم قيم متشابهة.", "slide": 9 },
  { "id": 106, "type": "tf", "question": "Online social networks represent an important new form of buzz for marketers.", "options": ["True", "False"], "answer": 0, "pageRef": 144, "explanation": "الشبكات الاجتماعية وسيلة مهمة لنشر الكلام عن المنتجات (buzz).", "slide": 13 },
  { "id": 107, "type": "tf", "question": "Children exert little influence on family buying decisions, particularly in areas such as entertainment and food.", "options": ["True", "False"], "answer": 1, "pageRef": 146, "explanation": "الأطفال ليهم تأثير قوي على قرارات الأسرة، خصوصًا الأكل والترفيه.", "slide": 14 },
  { "id": 108, "type": "tf", "question": "Personality is a person's pattern of living as expressed in his or her psychographics.", "options": ["True", "False"], "answer": 1, "pageRef": 148, "explanation": "ده تعريف الـ lifestyle مش الـ personality.", "slide": 17 },
  { "id": 109, "type": "tf", "question": "A person's buying choices are influenced by four major psychological factors: motivation, perception, learning, and beliefs and attitudes.", "options": ["True", "False"], "answer": 0, "pageRef": 148, "explanation": "دي فعلًا العوامل النفسية الأربعة.", "slide": 20 },
  { "id": 110, "type": "tf", "question": "Maslow's theory is that human needs—including physiological, safety, social needs, esteem, and self-actualization needs—are arranged in a hierarchy and that an unsatisfied need motivates an individual to take action to satisfy it.", "options": ["True", "False"], "answer": 0, "pageRef": 149, "explanation": "ده بالظبط هرم ماسلو: الاحتياج اللي مش مشبع هو اللي بيحفزك.", "slide": 22 },
  { "id": 111, "type": "tf", "question": "Alternative evaluation is the process by which people select, organize, and interpret information to form a meaningful picture of the world.", "options": ["True", "False"], "answer": 1, "pageRef": 154, "explanation": "ده تعريف perception مش alternative evaluation.", "slide": 23 },
  { "id": 112, "type": "tf", "question": "A belief is the specific mix of human traits that may be attributed to a particular brand.", "options": ["True", "False"], "answer": 1, "pageRef": 151, "explanation": "الخليط من الصفات البشرية للبراند اسمه brand personality مش belief.", "slide": 19 },
  { "id": 113, "type": "tf", "question": "Dissonance-reducing buying behavior typically occurs when a buyer sees little difference among brands but is highly involved with the purchase.", "options": ["True", "False"], "answer": 0, "pageRef": 152, "explanation": "اهتمام عالي + اختلافات قليلة بين الماركات = dissonance-reducing.", "slide": 29 },
  { "id": 114, "type": "tf", "question": "A person buying a car would be unlikely to exhibit complex buying behavior.", "options": ["True", "False"], "answer": 1, "pageRef": 152, "explanation": "العربية شرا غالي ومهم وفيه اختلافات كبيرة، فغالبًا هيبقى complex buying behavior.", "slide": 29 },
  { "id": 115, "type": "tf", "question": "A marketer seeking to create brand familiarity should be more concerned about creative ad copy content than ad repetition.", "options": ["True", "False"], "answer": 1, "pageRef": 153, "explanation": "الألفة بالبراند بتيجي من تكرار الإعلان أكتر من المحتوى الإبداعي.", "slide": 29 },
  { "id": 116, "type": "tf", "question": "Commercial sources of information typically legitimize and evaluate products for buyers.", "options": ["True", "False"], "answer": 1, "pageRef": 154, "explanation": "المصادر الشخصية هي اللي بتقيّم المنتج وتأكده، أما التجارية فبتعرّفك بيه.", "slide": 32 },
  { "id": 117, "type": "tf", "question": "After purchasing a product, the consumer will be satisfied or dissatisfied and will engage in post-purchase behavior.", "options": ["True", "False"], "answer": 0, "pageRef": 155, "explanation": "بعد الشرا المستهلك يا راضي يا لأ، ودي postpurchase behavior.", "slide": 35 },
  { "id": 118, "type": "tf", "question": "Most unhappy customers explain their reasons for dissatisfaction to the company who sold the product.", "options": ["True", "False"], "answer": 1, "pageRef": 157, "explanation": "أغلب العملاء الزعلانين مش بيشتكوا للشركة أصلًا، وبيحكوا لغيرهم." },
  { "id": 119, "type": "tf", "question": "When a consumer learns about a new product for the first time and makes a decision to try it, the consumer is engaged in the alternative evaluation process.", "options": ["True", "False"], "answer": 1, "pageRef": 154, "explanation": "ده اسمه adoption process، مش evaluation of alternatives.", "slide": 37 },
  { "id": 120, "type": "tf", "question": "People differ greatly in their readiness to try new products. In each product area, there are \"consumption pioneers.\" They are also called laggards.", "options": ["True", "False"], "answer": 1, "pageRef": 158, "explanation": "الرواد في التجربة (consumption pioneers) هما الـ innovators والـ early adopters، مش الـ laggards.", "slide": 39 },
  { "id": 121, "type": "tf", "question": "Early adopters are opinion leaders in their communities and adopt new ideas early but carefully.", "options": ["True", "False"], "answer": 0, "pageRef": 158, "explanation": "الـ early adopters قادة رأي وبيتبنوا الأفكار بدري بس بحرص.", "slide": 39 },
  { "id": 122, "type": "tf", "question": "Ed purchases new technological devices such as PDAs, DVRs, and MP3 players after many people he knows already own the devices. However, Ed is rarely among the last people he knows to purchase a new technology. Ed is part of the laggard adopter group.", "options": ["True", "False"], "answer": 1, "pageRef": 158, "explanation": "بيشتري بعد ناس كتير بس مش من الآخر، يعني من الـ majority مش laggard.", "slide": 39 },
  { "id": 123, "type": "tf", "question": "Members of the early majority are deliberate; although they rarely are leaders, they adopt new ideas before the average person.", "options": ["True", "False"], "answer": 0, "pageRef": 158, "explanation": "الـ early majority بيفكروا كويس ونادرًا ما يكونوا قادة، بس بيتبنوا قبل الشخص العادي.", "slide": 39 },
  { "id": 124, "type": "tf", "question": "In general, innovators tend to be relatively older, be more mature, and have a lower income than late adopters.", "options": ["True", "False"], "answer": 1, "pageRef": 159, "explanation": "الـ innovators غالبًا أصغر سنًا وأعلى تعليمًا ودخلًا من المتأخرين." },
  { "id": 125, "type": "tf", "question": "Two of the characteristics that are especially important in influencing an innovation's rate of adoption are relative advantage and compatibility.", "options": ["True", "False"], "answer": 0, "pageRef": 159, "explanation": "الـ relative advantage والـ compatibility من أهم الخصائص المؤثرة على سرعة الانتشار.", "slide": 40 }
];

// Marketing (GEN G119) — Chapter 6 Test Bank: decision making and entrepreneurship (97 questions: 63 MCQ + 34 True/False)
const marketingQuiz6Questions = [
  { "id": 1, "type": "tf", "question": "Managers make decisions whenever they are engaged in planning, organizing, leading, or controlling.", "options": ["True", "False"], "answer": 0, "pageRef": 213, "explanation": "أي وقت المدير بيخطط أو ينظم أو يقود أو يراقب، هو في الحقيقة بياخد قرارات.", "slide": 4 },
  { "id": 2, "type": "tf", "question": "Decision making in response to opportunities occurs when managers search for ways to improve organizational performance to benefit customers, employees, and other stakeholder groups.", "options": ["True", "False"], "answer": 0, "pageRef": 213, "explanation": "قرار الفرص: المدير بيدور على طرق يحسن بيها الأداء لصالح العملاء والموظفين وأصحاب المصلحة.", "slide": 5 },
  { "id": 3, "type": "tf", "question": "Decision making in response to opportunities occurs when events inside or outside the organization adversely affect organizational performance and managers search for ways to increase performance.", "options": ["True", "False"], "answer": 1, "pageRef": 214, "explanation": "لما أحداث جوه أو برة المنظمة تأثر سلبًا على الأداء، ده قرار رد على تهديدات (threats) مش فرص.", "slide": 5 },
  { "id": 4, "type": "tf", "question": "Nonprogrammed decision making is a routine, virtually automatic process.", "options": ["True", "False"], "answer": 1, "pageRef": 214, "explanation": "الروتيني والتلقائي ده الـ programmed decision، أما الـ nonprogrammed فحاجة جديدة ومش معتادة.", "slide": 6 },
  { "id": 5, "type": "tf", "question": "A manager who makes a programmed decision relies on established rules and guidelines.", "options": ["True", "False"], "answer": 0, "pageRef": 214, "explanation": "الـ programmed decision ماشي على قواعد وإرشادات ثابتة.", "slide": 6 },
  { "id": 6, "type": "tf", "question": "The likelihood of a manager making an error in judgment is much greater in programmed decision-making than in nonprogrammed decision-making.", "options": ["True", "False"], "answer": 1, "pageRef": 216, "explanation": "احتمال الغلط أكبر في القرارات الـ nonprogrammed لأنها جديدة ومفيش قواعد ليها.", "slide": 7 },
  { "id": 7, "type": "tf", "question": "The classical decision making model assumes that managers have all of the information they need in order to make the optimum decision.", "options": ["True", "False"], "answer": 0, "pageRef": 218, "explanation": "الـ classical model بيفترض إن المدير عنده كل المعلومات ويقدر يختار القرار الأمثل.", "slide": 10 },
  { "id": 8, "type": "tf", "question": "The optimum decision is the most appropriate decision possible in light of what they believe to be the most desirable consequences for the organization.", "options": ["True", "False"], "answer": 0, "pageRef": 218, "explanation": "ده تعريف optimum decision: أنسب قرار حسب النتايج اللي المدير شايفها الأفضل للمنظمة.", "slide": 10 },
  { "id": 9, "type": "tf", "question": "According to March and Simon, decision making is always an inherently uncertain and risky process.", "options": ["True", "False"], "answer": 0, "pageRef": 218, "explanation": "حسب March وSimon (الـ administrative model): اتخاذ القرار دايمًا فيه عدم تأكد ومخاطرة.", "slide": 12 },
  { "id": 10, "type": "tf", "question": "The administrative model is based on three important concepts: bounded rationality, complete information, and optimizing.", "options": ["True", "False"], "answer": 1, "pageRef": 218, "explanation": "الـ administrative model: bounded rationality, incomplete information, satisficing. مش معلومات كاملة ولا optimizing.", "slide": 13 },
  { "id": 11, "type": "tf", "question": "The administrative model suggests that human decision-making capabilities are limited in their ability to interpret, process, and act on information.", "options": ["True", "False"], "answer": 0, "pageRef": 218, "explanation": "قدرة الإنسان على فهم المعلومات ومعالجتها محدودة (bounded rationality).", "slide": 13 },
  { "id": 12, "type": "tf", "question": "In most situations, information is incomplete and a full range of alternatives is unknowable.", "options": ["True", "False"], "answer": 0, "pageRef": 219, "explanation": "غالبًا المعلومات ناقصة ومش ممكن تعرف كل البدائل الممكنة.", "slide": 13 },
  { "id": 13, "type": "tf", "question": "In the real world, managers must rely on their intuition and judgment to make what seems to them to be the best decision in the face of uncertainty and ambiguity.", "options": ["True", "False"], "answer": 0, "pageRef": 221, "explanation": "مع عدم التأكد والغموض المدير بيعتمد على الحدس (intuition) والتقدير (judgment).", "slide": 7 },
  { "id": 14, "type": "tf", "question": "According to March and Simon, managerial decision making is frequently more of a science than an art, especially when nonprogrammed decisions are involved.", "options": ["True", "False"], "answer": 1, "pageRef": 221, "explanation": "حسب March وSimon اتخاذ القرار فن أكتر منه علم، خصوصًا في القرارات الجديدة.", "slide": 12 },
  { "id": 15, "type": "tf", "question": "The first step in the decision-making process is to recognize the need for a decision.", "options": ["True", "False"], "answer": 0, "pageRef": 222, "explanation": "أول خطوة: تعرف إن فيه احتياج لقرار (recognize the need).", "slide": 21 },
  { "id": 16, "type": "tf", "question": "Generating creative alternatives to solve problems and take advantage of opportunities requires that managers explore their existing mind-sets.", "options": ["True", "False"], "answer": 1, "pageRef": 223, "explanation": "علشان تطلع بدائل إبداعية لازم تتخلى عن طريقة تفكيرك القديمة (mind-sets)، مش تستكشفها وبس.", "slide": 21 },
  { "id": 17, "type": "tf", "question": "The key to a good assessment of the alternatives is to define the opportunity or threat exactly.", "options": ["True", "False"], "answer": 0, "pageRef": 223, "explanation": "علشان تقيم البدائل صح لازم تكون محدد الفرصة أو التهديد بالظبط.", "slide": 22 },
  { "id": 18, "type": "tf", "question": "One reason for bad decisions is that managers often fail to specify the criteria that are important in reaching a decision.", "options": ["True", "False"], "answer": 0, "pageRef": 224, "explanation": "لو المدير ماحددش المعايير المهمة، تقييمه للبدائل هيبقى ضعيف.", "slide": 22 },
  { "id": 19, "type": "tf", "question": "The tendency of managers to ignore critical information is not as serious as the existence of incomplete information.", "options": ["True", "False"], "answer": 1, "pageRef": 225, "explanation": "تجاهل معلومات مهمة ممكن يبقى أخطر من نقص المعلومات نفسه.", "slide": 25 },
  { "id": 20, "type": "tf", "question": "Systematic errors cause cognitive biases, which enable managers to make good decisions.", "options": ["True", "False"], "answer": 1, "pageRef": 227, "explanation": "الـ cognitive biases بتيجي من أخطاء منهجية وبتؤدي لقرارات سيئة مش كويسة." },
  { "id": 21, "type": "tf", "question": "When managers fall victim to prior-hypothesis bias, they tend to seek and use information that is consistent with their prior beliefs and to ignore information that contradicts those beliefs.", "options": ["True", "False"], "answer": 0, "pageRef": 227, "explanation": "Prior-hypothesis bias: تدور على اللي يأيد رأيك المسبق وتتجاهل اللي يعارضه." },
  { "id": 22, "type": "tf", "question": "Individual decision making is superior to group decision making in several respects.", "options": ["True", "False"], "answer": 1, "pageRef": 229, "explanation": "قرار المجموعة أحسن من قرار الفرد في حاجات كتير: معلومات ومهارات أكتر وتحيز أقل.", "slide": 29 },
  { "id": 23, "type": "tf", "question": "When a group of managers makes a decision, the probability that the decision will be implemented successfully increases.", "options": ["True", "False"], "answer": 0, "pageRef": 229, "explanation": "لما المديرين المتأثرين يشاركوا في القرار، بيتعاونوا في تنفيذه فاحتمال نجاحه بيزيد.", "slide": 30 },
  { "id": 24, "type": "tf", "question": "When groupthink occurs, pressures for agreement and harmony within a group tend to encourage individuals to think independently, raise questions, and develop creative alternatives.", "options": ["True", "False"], "answer": 1, "pageRef": 229, "explanation": "في الـ groupthink الضغط علشان الكل يتفق بيمنع الناس من إنها تعترض أو تفكر باستقلال.", "slide": 32 },
  { "id": 25, "type": "tf", "question": "Dialectical inquiry is easier to use than devil's advocacy to blunt the effects of groupthink in group decision making.", "options": ["True", "False"], "answer": 1, "pageRef": 230, "explanation": "الـ devil's advocacy أسهل لأنه محتاج وقت ومجهود أقل من الـ dialectical inquiry.", "slide": 33 },
  { "id": 26, "type": "tf", "question": "The ability of a decision maker to discover novel ideas that lead to feasible alternatives in decision-making is known as creativity.", "options": ["True", "False"], "answer": 0, "pageRef": 231, "explanation": "ده تعريف creativity.", "slide": 38 },
  { "id": 27, "type": "tf", "question": "According to Senge's concept of the learning organization, team learning is less important than individual learning when trying to increase organizational learning.", "options": ["True", "False"], "answer": 1, "pageRef": 231, "explanation": "عند Senge الـ team learning أهم من التعلم الفردي في زيادة التعلم التنظيمي.", "slide": 40 },
  { "id": 28, "type": "tf", "question": "It is relatively easy to create a learning organization.", "options": ["True", "False"], "answer": 1, "pageRef": 232, "explanation": "بناء learning organization مش سهل ولا سريع، محتاج تطبيق خمس مبادئ.", "slide": 39 },
  { "id": 29, "type": "tf", "question": "When a group meets face-to-face and attempts to generate a wide variety of alternatives as possible solutions to a problem without criticizing them until all of the alternatives have been presented, brainstorming has occurred.", "options": ["True", "False"], "answer": 0, "pageRef": 233, "explanation": "ده تعريف brainstorming: نجمع أكبر عدد بدائل من غير نقد وبعدين نقيمها.", "slide": 42 },
  { "id": 30, "type": "tf", "question": "Entrepreneurs are likely to have an external locus of control, believing that they are responsible for what happens to them and that their own actions determine important outcomes such as the success or failure of a new business.", "options": ["True", "False"], "answer": 1, "pageRef": 236, "explanation": "الـ entrepreneurs عندهم internal locus of control: شايفين إن أفعالهم هي اللي بتحدد النتيجة.", "slide": 48 },
  { "id": 31, "type": "tf", "question": "Entrepreneurship is the same as management.", "options": ["True", "False"], "answer": 1, "pageRef": 236, "explanation": "ريادة الأعمال مش زي الإدارة؛ رائد الأعمال ممكن ماعندوش مهارات أو صبر الإدارة.", "slide": 50 },
  { "id": 32, "type": "tf", "question": "Entrepreneurship is noticing an opportunity to satisfy a customer need and then deciding how to find and use resources to make a product that satisfies that need.", "options": ["True", "False"], "answer": 0, "pageRef": 236, "explanation": "ده معنى entrepreneurship: تلاحظ فرصة وتجمع الموارد علشان تقدم منتج يشبع الاحتياج.", "slide": 46 },
  { "id": 33, "type": "tf", "question": "A skunkworks is a group of intrapreneurs who are deliberately separated from the normal operation of an organization to encourage them to devote all their attention to developing new products.", "options": ["True", "False"], "answer": 0, "pageRef": 237, "explanation": "Skunkworks: مجموعة intrapreneurs بيتعزلوا عن الشغل العادي علشان يركزوا على منتجات جديدة.", "slide": 51 },
  { "id": 34, "type": "tf", "question": "The higher the level of entrepreneurship in a firm, the higher will be the level of learning and innovation.", "options": ["True", "False"], "answer": 0, "pageRef": 237, "explanation": "كل ما ريادة الأعمال جوه الشركة زادت، التعلم والابتكار زادوا.", "slide": 51 },
  { "id": 35, "type": "mcq", "question": "The process by which managers respond to opportunities and threats facing their organization by analyzing options and taking actions is known as:", "options": ["Brainstorming", "Intuition", "Decision making", "Bounded rationality", "Heuristics"], "answer": 2, "pageRef": 213, "explanation": "تحليل البدائل والتصرف رد على الفرص والتهديدات = decision making.", "slide": 4 },
  { "id": 36, "type": "mcq", "question": "Managers make decisions when they are involved in which managerial function?", "options": ["Planning and controlling only", "Planning only", "Planning, organizing, controlling but not leading", "Organizing and leading only", "Planning, organizing, leading, and controlling"], "answer": 4, "pageRef": 213, "explanation": "القرارات بتتاخد في كل وظائف الإدارة الأربعة: planning, organizing, leading, controlling.", "slide": 4 },
  { "id": 37, "type": "mcq", "question": "Decisions that have been made many times in the past and for which managers have rules and guidelines as to how to make similar decisions in the future are known as:", "options": ["Nonprogrammed decisions", "Heuristic decisions", "Programmed decisions", "Intuitive decisions", "Creative decisions"], "answer": 2, "pageRef": 214, "explanation": "قرارات اتكررت كتير وليها قواعد = programmed decisions.", "slide": 6 },
  { "id": 38, "type": "mcq", "question": "When the paper supply reaches a minimum level, Ethan makes a call to the supplier to order more paper. What type of decision does this represent?", "options": ["Nonprogrammed decisions", "Heuristic decisions", "Programmed decisions", "Intuitive decisions", "Creative decisions"], "answer": 2, "pageRef": 214, "explanation": "لما الورق يوصل لحد معين يطلب تاني، دي قاعدة ثابتة = programmed.", "slide": 6 },
  { "id": 39, "type": "mcq", "question": "Jeanie, the human resource manager, hires more workers when the existing workers overtime exceeds 10%. This is an example of which type of decision?", "options": ["Programmed decisions", "Heuristic decisions", "Nonprogrammed decisions", "Intuitive decisions", "Creative decisions"], "answer": 0, "pageRef": 214, "explanation": "لما الـ overtime يعدي 10% يعين، قاعدة محددة = programmed.", "slide": 6 },
  { "id": 40, "type": "mcq", "question": "Barbara, a school superintendent, asks the local school board for permission to hire an additional teacher whenever the student enrollment at a certain grade level within a school increases by 35 students beyond capacity. This is an example of which type of decision?", "options": ["Programmed decisions", "Heuristic decisions", "Nonprogrammed decisions", "Intuitive decisions", "Creative decisions"], "answer": 0, "pageRef": 214, "explanation": "قاعدة ثابتة (لو الطلاب زادوا 35) = programmed decision.", "slide": 6 },
  { "id": 41, "type": "mcq", "question": "Peggy, a plant foreman, asks the plant superintendent to hire an additional worker whenever overtime hours for the previous month increase by more than 15 percent over the headcount. This is an example of which type of decision?", "options": ["Intuition", "Groupthink", "Satisficing", "Programmed", "Nonprogrammed"], "answer": 3, "pageRef": 214, "explanation": "قاعدة متكررة لتعيين عامل = programmed.", "slide": 6 },
  { "id": 42, "type": "mcq", "question": "Based on guidelines established by the accounting manager, Jaime, the accounts payable clerk, makes payments to vendors in order to maximize discounts. What type of decision does this represent?", "options": ["Programmed", "Nonprogrammed", "Intuition", "Groupthink", "Bounded rationality"], "answer": 0, "pageRef": 214, "explanation": "دفع الموردين حسب إرشادات جاهزة = programmed decision.", "slide": 6 },
  { "id": 43, "type": "mcq", "question": "Programmed decision making is a ______.", "options": ["Novel", "Routine", "Intuitive", "Unusual", "Nonroutine"], "answer": 1, "pageRef": 214, "explanation": "الـ programmed decision making روتيني (routine).", "slide": 6 },
  { "id": 44, "type": "mcq", "question": "Nonroutine decisions made in response to novel situations in business are known as:", "options": ["Intuitive decisions", "Creative decisions", "Programmed decisions", "Heuristic decisions", "Nonprogrammed decisions"], "answer": 4, "pageRef": 216, "explanation": "قرار غير روتيني لموقف جديد = nonprogrammed.", "slide": 7 },
  { "id": 45, "type": "mcq", "question": "When a manager makes a good decision based on a \"gut feeling,\" this is known as:", "options": ["A programmed decision", "A nonprogrammed decision", "A heuristic decision", "An intuitive decision", "The illusion of control"], "answer": 3, "pageRef": 216, "explanation": "القرار المبني على \"gut feeling\" = intuitive decision.", "slide": 8 },
  { "id": 46, "type": "mcq", "question": "Which of the following would NOT be considered a nonprogrammed decision of Jochen Zeitz, CEO of Puma?", "options": ["Launch a new promotional campaign", "Hire additional staff", "Enter a new market", "Expand internationally", "Develop a new product line"], "answer": 1, "pageRef": 216, "explanation": "تعيين موظفين إضافيين قرار متكرر ليه قواعد، أما الباقي فقرارات جديدة.", "slide": 6 },
  { "id": 47, "type": "mcq", "question": "Jordan, the manager of JT's Tasty Treats, is trying to decide whether to introduce a new frozen dessert that has never been sold previously. This represents which type of decision for Jordan?", "options": ["Programmed", "Intuition", "Optimizing", "Nonprogrammed", "Satisficing"], "answer": 3, "pageRef": 216, "explanation": "منتج ماتباعش قبل كده = قرار جديد (nonprogrammed).", "slide": 7 },
  { "id": 48, "type": "mcq", "question": "WashUrCar, which operates five car washes, is attempting to decide whether or not it should purchase a new type of drying equipment. This represents which type of decision for the organization?", "options": ["Programmed", "Intuition", "Optimizing", "Nonprogrammed", "Satisficing"], "answer": 3, "pageRef": 216, "explanation": "شرا نوع جديد من المعدات قرار مش روتيني = nonprogrammed.", "slide": 7 },
  { "id": 49, "type": "mcq", "question": "With sales lagging due to the poor economic conditions, Abby, the manager of Photography by Abby, has decided to launch a large scale advertising campaign to promote her services. This represents which type of decision for the organization?", "options": ["Nonprogrammed", "Intuition", "Optimizing", "Programmed", "Satisficing"], "answer": 0, "pageRef": 216, "explanation": "حملة إعلانية كبيرة رد على ظروف جديدة = nonprogrammed.", "slide": 7 },
  { "id": 50, "type": "mcq", "question": "Which of the following would NOT be used to describe a nonprogammed decision?", "options": ["Unusual", "Novel", "Nonroutine", "Routine", "Intuitive"], "answer": 3, "pageRef": 216, "explanation": "الـ nonprogrammed decision غير معتاد وجديد وغير روتيني، فـ \"routine\" مش وصف ليه.", "slide": 7 },
  { "id": 51, "type": "mcq", "question": "The classical model specifies how decisions should be made. In other words it is:", "options": ["Heuristic", "Prescriptive", "Optimizing", "Intuitive", "Satisficing"], "answer": 1, "pageRef": 218, "explanation": "الـ classical model اسمه prescriptive لأنه بيحدد القرارات \"المفروض\" تتاخد إزاي.", "slide": 10 },
  { "id": 52, "type": "mcq", "question": "In the classical model of decision-making, the most appropriate decision given the likely future consequences to the organization is known as the ____________ decision.", "options": ["Intuitive", "Creative", "Heuristic", "Obvious", "Optimum"], "answer": 4, "pageRef": 218, "explanation": "أنسب قرار حسب النتايج المستقبلية المتوقعة = optimum decision.", "slide": 10 },
  { "id": 53, "type": "mcq", "question": "What assumption is made by the classical model?", "options": ["There is no optimum decision", "There is more than one alternative", "There is only one alternative", "Managers have access to all the information they need", "Managers are not capable of making decisions"], "answer": 3, "pageRef": 218, "explanation": "الـ classical model بيفترض إن المدير عنده كل المعلومات اللي محتاجها.", "slide": 10 },
  { "id": 54, "type": "mcq", "question": "In the administrative model of decision making, when the number of possible alternatives to a decision is so large that the manager cannot possibly evaluate all of them before making a decision, this is called:", "options": ["Satisficing", "Bounded rationality", "Brainstorming", "Devil's advocacy", "Optimizing"], "answer": 1, "pageRef": 219, "explanation": "عدد البدائل أكبر من إن المدير يقيمها كلها = bounded rationality.", "slide": 13 },
  { "id": 55, "type": "mcq", "question": "According to the administrative model of decision making, even if managers had unlimited ability to evaluate information, they still would not be able to arrive at the optimum decision. Why?", "options": ["Managers still have incomplete information", "Managers have unbounded rationality", "Managers are not capable of making an optimum decision", "Managers have varying perspectives", "Managers have too many alternatives"], "answer": 0, "pageRef": 219, "explanation": "حتى لو قدرته على المعالجة بلا حدود، المعلومات نفسها ناقصة.", "slide": 13 },
  { "id": 56, "type": "mcq", "question": "Which of the following does NOT contribute to incomplete information?", "options": ["Risk", "Uncertainty", "Time constraints", "Ambiguity", "Egoism"], "answer": 4, "pageRef": 219, "explanation": "المعلومات ناقصة بسبب risk وuncertainty وambiguity وضيق الوقت. الـ egoism مالوش علاقة.", "slide": 14 },
  { "id": 57, "type": "mcq", "question": "When managers know the possible outcomes of a decision and can assign probabilities to each of these outcomes in terms of their likelihood of occurrence in the future, this is known as:", "options": ["Uncertainty", "Certainty", "Risk", "Bounded rationality", "Dialectical inquiry"], "answer": 2, "pageRef": 219, "explanation": "لما تعرف النتايج الممكنة وتقدر تحط لكل واحدة احتمال = risk.", "slide": 15 },
  { "id": 58, "type": "mcq", "question": "In 1993, when Apple Computer introduced the Newton, its personal digital assistant (PDA), managers had no idea what the probability of a successful product launch for a PDA might be. This condition is called:", "options": ["Risk", "Uncertainty", "Bounded rationality", "Optimization", "Satisficing"], "answer": 1, "pageRef": 219, "explanation": "لما ماتقدرش تحدد احتمال النجاح أصلًا = uncertainty.", "slide": 15 },
  { "id": 59, "type": "mcq", "question": "When managers cannot assign probabilities of future occurrence to possible alternatives to a decision, this is known as:", "options": ["Certainty", "Risk", "Bounded rationality", "Uncertainty", "Satisficing"], "answer": 3, "pageRef": 219, "explanation": "من غير احتمالات للبدائل يبقى uncertainty، ولو فيه احتمالات يبقى risk.", "slide": 15 },
  { "id": 60, "type": "mcq", "question": "A reason why information is incomplete is that much of the information managers have at their disposal is ______ information.", "options": ["Ambiguous", "Complicated", "Specific", "Heuristic", "Satisficed"], "answer": 0, "pageRef": 220, "explanation": "معلومات ambiguous: معناها مش واضح وممكن تتفسر بأكتر من طريقة.", "slide": 16 },
  { "id": 61, "type": "mcq", "question": "Eileen, a college professor, is attempting to choose the best textbook for an upcoming course. After reviewing ten of the twenty possible choices, she runs out of time, and chooses one. What has she done?", "options": ["Optimized", "Brainstormed", "Bounded her rationality", "Satisficed", "Used devil's advocacy"], "answer": 3, "pageRef": 221, "explanation": "اختار كتاب مقبول من غير ما يراجع كل الاختيارات = satisficing.", "slide": 18 },
  { "id": 62, "type": "mcq", "question": "According to the administrative model, in the real world, managers must rely on their ______ to make what seems to them to be the best decision in the face of uncertainty and ambiguity.", "options": ["Intuition", "Education", "Unbounded rationality", "Employees", "Superiors"], "answer": 0, "pageRef": 221, "explanation": "مع عدم التأكد والغموض المدير بيعتمد على الـ intuition.", "slide": 7 },
  { "id": 63, "type": "mcq", "question": "Because the radio station's special rate program was about to expire, Tim proceed with his promotional campaign even though he didn't have all the information he needed. Tim's information was incomplete because of:", "options": ["Bounded rationality", "Ambiguous information", "Unbounded rationality", "A time constraint", "An information cost"], "answer": 3, "pageRef": 221, "explanation": "الوقت كان هيخلص فقرر من غير كل المعلومات: time constraint.", "slide": 17 },
  { "id": 64, "type": "mcq", "question": "What do managers do when they search for and choose acceptable, or satisfactory, ways to respond to problems and opportunities rather than trying to make the optimal decision?", "options": ["Sacrifice", "Compromise", "Optimize", "Satisfice", "Rationalize"], "answer": 3, "pageRef": 221, "explanation": "اختيار حل مقبول بدل ما تدور على الأمثل = satisficing.", "slide": 18 },
  { "id": 65, "type": "mcq", "question": "When Jerry, a purchasing agent, was looking for ice cream suppliers for JT' Frozen Treats, he got bids from the top two dairies in the area as opposed to all the available suppliers. What type of a decision does he have to make?", "options": ["Programmed", "Intuition", "Judgement", "Satisficing", "Optimizing"], "answer": 3, "pageRef": 221, "explanation": "اكتفى بعرضين بدل كل الموردين = satisficing.", "slide": 19 },
  { "id": 66, "type": "mcq", "question": "Paramount Kitchen Countertops decides to ask three advertising agencies to pitch a proposal to handle the organization's business, instead of asking all of the advertising agencies in the city where this organization's headquarters are located to pitch the account. What type of decision does this represent?", "options": ["Programmed", "Nonprogrammed", "Satisficing", "Certainty", "Rational"], "answer": 2, "pageRef": 221, "explanation": "طلب عرض من 3 وكالات بس مش كلهم = satisficing.", "slide": 19 },
  { "id": 67, "type": "mcq", "question": "The purchasing manager for Ford Motor Co. decides to call three suppliers of automobile windshields to ask for bids on an order for windshields for a new Ford car, instead of calling fifty possible windshield suppliers for such a bid. What type of decision does this represent for the purchasing manager?", "options": ["Nonprogrammed", "Illusion of control", "Certainty", "Programmed", "Satisficing"], "answer": 4, "pageRef": 221, "explanation": "كلم 3 موردين بدل 50 = satisficing.", "slide": 19 },
  { "id": 68, "type": "mcq", "question": "Which of the following is NOT a reason for managers to pursue a satisficing strategy?", "options": ["Bounded rationality", "Certain future", "Unquantifiable risks", "Considerable ambiguity", "High information costs"], "answer": 2, "pageRef": 221, "explanation": "التيست بانك معلّم Unquantifiable risks، لكن الشرح في نفس الملف بيعتبرها من أسباب الـ satisficing. منطقيًا اللي مش سبب هو Certain future. الإجابة دي محتاجة مراجعة.", "slide": 19 },
  { "id": 69, "type": "mcq", "question": "Based on the work of March & Simon's Administrative Model, the first step in the managerial decision-making process is to:", "options": ["Choose among alternatives.", "Assess alternatives.", "Implement the chosen alternative.", "Recognize the need for a decision.", "Generate alternatives."], "answer": 3, "pageRef": 222, "explanation": "أول خطوة: تعرف إن فيه احتياج لقرار.", "slide": 21 },
  { "id": 70, "type": "mcq", "question": "Which of the following is NOT one of the four criteria managers use to evaluate the pros and cons of alternative courses of action?", "options": ["Legality", "Rationality", "Economic feasibility", "Practicality", "Ethicalness"], "answer": 1, "pageRef": 224, "explanation": "المعايير الأربعة: legality, ethicalness, economic feasibility, practicality. مفيش \"rationality\".", "slide": 23 },
  { "id": 71, "type": "mcq", "question": "A marketing manager wants to budget the advertising for a new product launch. She is trying to determine the amount of money that her company can afford to spend on advertising this new product. Which criterion of decision-making is this marketing manager focusing?", "options": ["Legality", "Ethicalness", "Economic feasibility", "Practicality", "Unbounded rationality"], "answer": 2, "pageRef": 224, "explanation": "هل الشركة تقدر تصرف المبلغ ده؟ ده معيار economic feasibility.", "slide": 23 },
  { "id": 72, "type": "mcq", "question": "Before deciding to expand his operations to China, Josh has his attorney look over the contracts to ensure the organization is following all the governmental regulations required by the Chinese officials. Josh is focusing on which criterion for decision-making?", "options": ["Practicality", "Ethicalness", "Economic feasibility", "Political feasibility", "Legality"], "answer": 4, "pageRef": 224, "explanation": "التأكد من الالتزام بالقوانين واللوايح = legality.", "slide": 23 },
  { "id": 73, "type": "mcq", "question": "Dan, president of Bank Missouri, is attempting to determine whether the bank has both the capability and the resources to develop a branch facility in a new location. Dan is focusing on which criterion for decision-making?", "options": ["Practicality", "Ethicalness", "Legality", "Economic feasibility", "Break-even point"], "answer": 0, "pageRef": 224, "explanation": "هل عندنا القدرة والموارد للتنفيذ؟ ده practicality.", "slide": 23 },
  { "id": 74, "type": "mcq", "question": "Dale, a manager, is assessing possible alternatives for the solution of a problem. As Dale does so, he attempts to determine if a possible alternative will threaten other company projects. On which criterion for decision-making is Dale focusing?", "options": ["Economic feasibility", "Practicality", "Legality", "Ethicalness", "Rationality"], "answer": 1, "pageRef": 224, "explanation": "هل البديل هيأثر على مشاريع تانية ويعطلها؟ ده من الـ practicality.", "slide": 23 },
  { "id": 75, "type": "mcq", "question": "Corey has been looking at several alternative locations for his new facility location. Corey performs a cost-benefit analysis of several alternative locations in order to determine the net financial payoff of each location. On which criterion for decision-making is Corey focusing?", "options": ["Economic feasibility", "Practicality", "Ethicalness", "Legality", "Break-even analysis"], "answer": 0, "pageRef": 224, "explanation": "تحليل التكلفة والعائد لكل موقع = economic feasibility.", "slide": 23 },
  { "id": 76, "type": "mcq", "question": "When managers responsible for the decision to launch the Challenger space shuttle were attempting to balance the conflicting demands for ensuring the safety of the astronauts with the desire to obtain future funding for the U.S. space program, on which decision-making criterion were these managers focusing?", "options": ["Practicality", "Legality", "Ethicalness", "Economic feasibility", "Unbounded rationality"], "answer": 3, "pageRef": 224, "explanation": "حسب التيست بانك: الحرص على التمويل المستقبلي للبرنامج معيار اقتصادي (economic feasibility).", "slide": 23 },
  { "id": 77, "type": "mcq", "question": "The explosion of the space shuttle Challenger is an example of poor managerial decision-making where managers neglected the criterion of:", "options": ["Ethicalness", "Practicality", "Legality", "Economic feasibility", "Common sense"], "answer": 0, "pageRef": 224, "explanation": "إهمال سلامة الرواد يعني إهمال معيار الأخلاقيات (ethicalness).", "slide": 23 },
  { "id": 78, "type": "mcq", "question": "Based on March and Simon's Administrative Model, the last step in the managerial decision-making process is to:", "options": ["Generate alternatives", "Learn from feedback", "Recognize the need for a decision", "Implement the chosen alternative", "Choose among alternatives"], "answer": 1, "pageRef": 225, "explanation": "آخر خطوة: learn from feedback علشان ماتكررش نفس الغلط.", "slide": 26 },
  { "id": 79, "type": "mcq", "question": "In managerial decision-making, \"rules of thumb\" that are useful to managers because they simplify the decision-making process are called:", "options": ["Dialectical inquires", "Decision biases", "Heuristics", "NGT's", "Delphi's"], "answer": 2, "pageRef": 227, "explanation": "الـ heuristics قواعد تقريبية (rules of thumb) بتسهّل اتخاذ القرار." },
  { "id": 80, "type": "mcq", "question": "Mistakes in decision-making that some managers make over and over again without learning from their mistakes are known as:", "options": ["Dialectical errors", "Devil's errors", "Intuition", "Groupthink", "Systematic errors"], "answer": 4, "pageRef": 227, "explanation": "الأخطاء اللي المدير بيكررها من غير ما يتعلم منها = systematic errors." },
  { "id": 81, "type": "mcq", "question": "Which of the following is NOT a source of bias that can adversely affect the way managers make decisions?", "options": ["Prior hypotheses", "Representativeness", "Illusion of control", "Dialectical inquiry", "Escalating commitment"], "answer": 3, "pageRef": 227, "explanation": "مصادر التحيز: prior hypotheses, representativeness, illusion of control, escalating commitment. الـ dialectical inquiry أسلوب لتحسين القرار." },
  { "id": 82, "type": "mcq", "question": "What cognitive bias results from the tendency to generalize inappropriately from a small sample or from a single vivid event or episode?", "options": ["Prior hypotheses", "Systematic errors", "Escalating commitment", "Representative bias", "The illusion of control"], "answer": 3, "pageRef": 227, "explanation": "التعميم من عينة صغيرة أو موقف واحد مؤثر = representativeness bias." },
  { "id": 83, "type": "mcq", "question": "What cognitive bias results from overestimating one's own ability to influence actions and events?", "options": ["Escalating commitment", "Illusion of control", "Prior hypothesis bias", "Representativeness bias", "Dialectical inquiry"], "answer": 1, "pageRef": 228, "explanation": "المبالغة في تقدير قدرتك على التحكم في الأحداث = illusion of control." },
  { "id": 84, "type": "mcq", "question": "Having committed large amounts of manpower and money to his landscaping business, Tony continues to keep the business running even though the financial reports show the business is failing. What is the source of Tony's cognitive bias?", "options": ["Escalating commitment", "Illusion of control", "Prior hypothesis bias", "Representativeness bias", "Dialectical inquiry"], "answer": 0, "pageRef": 228, "explanation": "إنك تفضل تحط فلوس ومجهود في مشروع خسران = escalating commitment." },
  { "id": 85, "type": "mcq", "question": "A pattern of faulty and biased decision making that occurs in groups whose members strive for agreement among themselves at the expense of accurately assessing information relevant to a decision is called:", "options": ["Groupthink", "Skunkworks", "Unbound rationality", "Devil's advocacy", "Heuristics"], "answer": 0, "pageRef": 229, "explanation": "ده تعريف groupthink: الحرص على الاتفاق على حساب تقييم المعلومات.", "slide": 32 },
  { "id": 86, "type": "mcq", "question": "Which of the following is NOT an advantage of group decision making?", "options": ["Managers can draw on the combined skills", "Managers can process more information", "Probability for successful implementation increases", "Groupthink can occur", "Managers improve their ability to generate alternatives"], "answer": 3, "pageRef": 229, "explanation": "الـ groupthink عيب من عيوب قرار المجموعة مش ميزة.", "slide": 32 },
  { "id": 87, "type": "mcq", "question": "Scott has found information that is counter to the evidence supporting the point-of-view of the production team. However, Scott has decided to ignore the evidence in support of the team's decision. Scott has fallen victim to:", "options": ["Dialectical inquiry", "Devil's advocacy", "Groupthink", "Skunkworks", "Representative bias"], "answer": 2, "pageRef": 229, "explanation": "تجاهل الدليل علشان تساير رأي الفريق = groupthink.", "slide": 32 },
  { "id": 88, "type": "mcq", "question": "A member of a group challenges the decision toward which the group is leaning so that the group considers carefully all of the unacceptable possible outcomes of the alternative that the group is considering. This is known as:", "options": ["Dialectical inquiry", "Devil's advocacy", "Groupthink", "Skunkworks", "Nonprogrammed decision"], "answer": 1, "pageRef": 230, "explanation": "عضو بينتقد القرار المقترح علشان تظهر عيوبه = devil's advocacy.", "slide": 33 },
  { "id": 89, "type": "mcq", "question": "Two separate groups of managers are given a problem to solve, and then each group presents its proposed solution to top management in an attempt to determine the best course of action. This process is called:", "options": ["Devil's advocacy", "Groupthink", "Dialectical inquiry", "The classical decision-making model", "Skunkworks"], "answer": 2, "pageRef": 230, "explanation": "مجموعتين كل واحدة تقدم حل ويتناقشوا قدام الإدارة = dialectical inquiry.", "slide": 34 },
  { "id": 90, "type": "mcq", "question": "What is the process used by managers to improve the ability of subordinates to understand and to manage the organization?", "options": ["Dialectical inquiry", "Devil's advocacy", "Groupthink", "Organizational learning", "Skunkworks"], "answer": 3, "pageRef": 231, "explanation": "تحسين قدرة الموظفين على فهم وإدارة المنظمة = organizational learning.", "slide": 36 },
  { "id": 91, "type": "mcq", "question": "An organization in which managers do all that they can to maximize the ability of subordinates to think creatively so as to maximize the potential for organizational learning is called:", "options": ["A learning organization", "A dialectical organization", "A skunksworks", "An intuitive organization", "A heuristics organization"], "answer": 0, "pageRef": 231, "explanation": "المنظمة اللي بتعمل كل حاجة علشان الموظفين يفكروا بإبداع = learning organization.", "slide": 36 },
  { "id": 92, "type": "mcq", "question": "In managerial decision-making, the ability of a manager to discover novel ideas as possible alternative courses of action for the organization to use in solving a particular problem is known as:", "options": ["Groupthink", "Dialectical inquiry", "Intuition", "Creativity", "The illusion of control"], "answer": 3, "pageRef": 231, "explanation": "ده تعريف creativity.", "slide": 38 },
  { "id": 93, "type": "mcq", "question": "A group of managers meets face-to-face and generates and debates a wide variety of alternatives from which to make a decision. This is called:", "options": ["Delphi technique", "Dialectical inquiry", "Brainstorming", "Nominal group technique", "Programmed decision making"], "answer": 2, "pageRef": 233, "explanation": "اجتماع وجهًا لوجه لتوليد ومناقشة بدائل كتير = brainstorming.", "slide": 42 },
  { "id": 94, "type": "mcq", "question": "What is the decision-making technique in which group members write down ideas and solutions, read their suggestions to the whole group, and discuss and then rank the alternatives?", "options": ["Delphi technique", "Dialectical inquiry", "Brainstorming", "Nominal group technique", "Devil's advocacy"], "answer": 3, "pageRef": 233, "explanation": "كل واحد يكتب أفكاره ويقراها وبعدين يتناقشوا ويرتبوها = nominal group technique.", "slide": 44 },
  { "id": 95, "type": "mcq", "question": "A group decision-making method that can be done by email is:", "options": ["The Delphi technique", "Dialectical inquiry", "Brainstorming", "Nominal group technique", "The Alpha protocol"], "answer": 0, "pageRef": 234, "explanation": "الـ Delphi technique مكتوب (استبيانات)، فينفع يتعمل بالإيميل.", "slide": 45 },
  { "id": 96, "type": "mcq", "question": "Individuals who notice opportunities and decide how to mobilize the resources necessary to produce new and improved goods and services are called:", "options": ["Entrepreneurs", "Managers", "Supervisors", "Skunkworks", "Small business managers"], "answer": 0, "pageRef": 234, "explanation": "اللي بيلاحظ الفرص ويجمع الموارد لإنتاج جديد = entrepreneur.", "slide": 46 },
  { "id": 97, "type": "mcq", "question": "In a ______________, a group of ______ are deliberately separated from the normal operation of the organization.", "options": ["Project team; entrepreneurs", "Skunkworks; intrapreneurs", "Product champion team; intrapreneurs", "Skunkworks; managers", "Task force; managers"], "answer": 1, "pageRef": 237, "explanation": "Skunkworks: مجموعة intrapreneurs معزولين عن الشغل العادي.", "slide": 51 }
];

window.marketingQuiz1Questions = marketingQuiz1Questions.map(q => ({ ...q, chapter: 1 }));
window.marketingQuiz2Questions = marketingQuiz2Questions.map(q => ({ ...q, chapter: 2 }));
window.marketingQuiz3Questions = marketingQuiz3Questions.map(q => ({ ...q, chapter: 3 }));
window.marketingQuiz4Questions = marketingQuiz4Questions.map(q => ({ ...q, chapter: 4 }));
window.marketingQuiz5Questions = marketingQuiz5Questions.map(q => ({ ...q, chapter: 5 }));
window.marketingQuiz6Questions = marketingQuiz6Questions.map(q => ({ ...q, chapter: 6 }));
window.marketingMidtermQuestions = [
  ...window.marketingQuiz1Questions,
  ...window.marketingQuiz2Questions,
  ...window.marketingQuiz3Questions,
  ...window.marketingQuiz4Questions
];
