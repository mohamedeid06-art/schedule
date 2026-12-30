/* ==========================================================================
   CUFE Mechanical Engineering — Batch 30 Master Data Repository
   The timetable, rooms, courses and exam dates, which the dashboard replaces if
   it has its own. The empty lists below are filled by /api/content.js, or by
   defaults.js when that fails. Questions come later, from /api/questions.js.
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

// Filled by /api/content.js or defaults.js
const MASTER_QUIZZES = [];
const COURSE_STATIC_ASSIGNMENTS = [];
const DEFAULT_WEEKLY_GUIDES = [];
const DEFAULT_NOTIFICATIONS = [];
const COURSE_CUSTOM_LINKS = {};
const COURSE_CAPSULES = {};
const DRIVE_DATA = {};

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
