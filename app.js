/* ==========================================================================
   ME1 · Batch 30: the data behind the screens, routing, appearance and start-up
   ========================================================================== */

// Global Application State
let activeView = "day";
let activeGroup = localStorage.getItem("cufe_active_group") || "ME1-01";
let highlightedCourse = null;
let selectedDynamicsSlot = localStorage.getItem("cufe_dyn_slot");   // the Monday section, if the student goes to one

let completedTasks = JSON.parse(localStorage.getItem("cufe_completed_tasks") || "[]");

// Subject-based Hub State (persisted)
let quizChecklistState = JSON.parse(localStorage.getItem("cufe_quiz_checklists") || "{}");
let activeQuizGuideId = null;

// Weekly Guide State
let WEEKLY_GUIDE_DATA = typeof DEFAULT_WEEKLY_GUIDES !== 'undefined' ? [...DEFAULT_WEEKLY_GUIDES] : [];

// خيار إظهار الأيام السابقة
let showPastDays = JSON.parse(localStorage.getItem("cufe_show_past_days") || "false");

let ASSESSMENTS = [];
let NOTIFICATIONS = (typeof DEFAULT_NOTIFICATIONS !== 'undefined' && Array.isArray(DEFAULT_NOTIFICATIONS))
  ? [...DEFAULT_NOTIFICATIONS]
  : [
      { 
        id: "ann-01", 
        date: "8 Sep 2026", 
        tag: "Batch 30", 
        title: "Welcome to Mechanical Engineering (Batch 30)", 
        body: "Fall Semester timetable is active. Lectures commence Saturday, 19 September 2026." 
      }
    ];

// حساب وتحديد اليوم الفعلي
const jsDateNow = new Date();
const jsDay = jsDateNow.getDay(); // 0: Sun .. 5: Fri, 6: Sat
let activeDay = (jsDay >= 0 && jsDay <= 4) ? DAYS[jsDay].full : "Sunday";
const todayDayName = (jsDay >= 0 && jsDay <= 4) ? DAYS[jsDay].full : null;

let currentDisplayWeek = calculateActualAcademicWeek();

function parseMinutes(t) {
  if (!t) return 0;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function triggerHaptic(type = "light") {
  if (!navigator.vibrate) return;
  if (type === "heavy") navigator.vibrate([15, 30, 20]);
  else navigator.vibrate(8);
}

function togglePastDaysVisibility() {
  triggerHaptic("heavy");
  showPastDays = !showPastDays;
  localStorage.setItem("cufe_show_past_days", JSON.stringify(showPastDays));
  render();
}

// The day to mark on the class timetable. None once classes are over.
const classDayToday = () => (teachingEnded(new Date()) ? null : todayDayName);

function isDayInPast(dayIdx) {
  if (!classDayToday()) return false;
  return dayIdx < jsDay;
}

function calculateActualAcademicWeek() {
  const now = new Date();
  const todayZero = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startZero = new Date(ACADEMIC_YEAR_START.getFullYear(), ACADEMIC_YEAR_START.getMonth(), ACADEMIC_YEAR_START.getDate());
  const diffDays = Math.round((todayZero - startZero) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 1;
  return Math.floor(diffDays / 7) + 1;
}

function getActiveEffectiveSessions() {
  let baseSessions = SESSIONS.filter(s => s.group === "ALL" || s.group === activeGroup);
  // If there's an "ALL" quiz session at a specific day & start for a course,
  // it supersedes any section-specific session of the same course at that same day & slot.
  const quizSessions = baseSessions.filter(s => s.isQuiz);
  if (quizSessions.length > 0) {
    baseSessions = baseSessions.filter(s => {
      if (s.isQuiz) return true;
      const isOverriddenByQuiz = quizSessions.some(q => 
        q.code === s.code && q.day === s.day && q.start === s.start
      );
      return !isOverriddenByQuiz;
    });
  }
  if (selectedDynamicsSlot && MONDAY_DYNAMICS_SLOTS[selectedDynamicsSlot]) {
    baseSessions.push(MONDAY_DYNAMICS_SLOTS[selectedDynamicsSlot]);
  }
  return baseSessions;
}

// RFC 4180 CSV parser: handles empty cells, commas and line breaks inside
// quoted cells, and escaped quotes ("").
function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', inQuotes = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cell += '"'; i++; }
        else inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell); cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }

  const nonEmpty = rows.filter(r => r.some(v => v.trim() !== ''));
  if (nonEmpty.length < 2) return [];
  const headers = nonEmpty[0].map(h => h.trim());
  return nonEmpty.slice(1).map(values => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = (values[i] || '').trim(); });
    return obj;
  });
}

function getSundayOfActiveWeek() {
  const today = new Date();
  const currentDayOfWeek = today.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat
  const sunday = new Date(today);
  
  if (currentDayOfWeek === 5) {
    sunday.setDate(today.getDate() + 2); // الجمعة -> الأحد القادم
  } else if (currentDayOfWeek === 6) {
    sunday.setDate(today.getDate() + 1); // السبت -> الأحد القادم
  } else {
    sunday.setDate(today.getDate() - currentDayOfWeek);
  }
  return sunday;
}

function getDisplayedDateForDay(dayName) {
  const dayObj = DAYS.find(d => d.full === dayName);
  if (!dayObj) return null;
  const sunday = getSundayOfActiveWeek();
  const targetDate = new Date(sunday);
  targetDate.setDate(sunday.getDate() + dayObj.dayIdx);
  return targetDate;
}

function getParsedDateObj(dateStr) {
  if (!dateStr) return null;
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return d;
    const now = new Date();
    if (dateStr.includes('/')) {
      const parts = dateStr.split('/');
      if (parts.length === 3) return new Date(parts[2], parts[1] - 1, parts[0]);
    } else {
      const parsed = new Date(`${dateStr} ${now.getFullYear()}`);
      if (!isNaN(parsed.getTime())) return parsed;
    }
  } catch (e) {}
  return null;
}

function isAssessmentUpcoming(dateStr) {
  if (!dateStr) return true;
  try {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetDate = getParsedDateObj(dateStr);
    if (!targetDate) return true;
    targetDate.setHours(23, 59, 59, 999);
    return targetDate >= todayStart;
  } catch (e) { return true; }
}

function isAssessmentInCurrentWeek(aDateStr, dayName) {
  if (!aDateStr) return false;
  const displayedDate = getDisplayedDateForDay(dayName);
  if (!displayedDate) return false;
  const targetDate = getParsedDateObj(aDateStr);
  if (!targetDate) return false;
  return targetDate.getDate() === displayedDate.getDate() && targetDate.getMonth() === displayedDate.getMonth();
}

function getActiveSectionAssessments() {
  const dynamicList = ASSESSMENTS.filter(a => 
    (a.group === "ALL" || a.group === activeGroup) && 
    isAssessmentUpcoming(a.date) &&
    (a.type && a.type.toLowerCase().includes("quiz"))
  );
  
  const staticList = [];
  if (typeof COURSE_STATIC_ASSIGNMENTS !== 'undefined') {
    COURSE_STATIC_ASSIGNMENTS.forEach(asgn => {
      // An assignment from the dashboard may have one deadline and no per-section list
      const deadline = (asgn.deadlinesByGroup && (asgn.deadlinesByGroup[activeGroup] || asgn.deadlinesByGroup["ME1-01"])) || asgn.deadline;
      if (isAssessmentUpcoming(deadline) && asgn.type && asgn.type.toLowerCase().includes("quiz")) {
        staticList.push({
          code: asgn.code,
          title: asgn.title,
          type: asgn.type,
          day: asgn.day || "Sunday",
          date: deadline,
          group: "ALL",
          desc: asgn.desc
        });
      }
    });
  }

  return [...staticList, ...dynamicList];
}

function getDayAssessments(dayName) {
  return getActiveSectionAssessments().filter(a => a.day === dayName && isAssessmentInCurrentWeek(a.date, dayName));
}

function getExactCountdown(deadlineInput) {
  const dueStr = (typeof deadlineInput === 'object' && deadlineInput !== null)
    ? (deadlineInput.dueDate || deadlineInput.deadline || deadlineInput.date || deadlineInput.start)
    : deadlineInput;

  if (!dueStr) return { text: "محدد", isUrgent: false, isPassed: false, diff: 0 };
  const target = new Date(dueStr);
  if (isNaN(target.getTime())) return { text: "محدد", isUrgent: false, isPassed: false, diff: 0 };

  const diff = new Date(dueStr) - new Date();

  if (diff <= 0) {
    return { text: "Over", isUrgent: false, isPassed: true, diff };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  let text = "";
  if (days > 0) text += `${days}d `;
  text += `${hours}h ${minutes}m`;

  const isUrgent = days === 0 || diff <= 48 * 3600 * 1000;
  return { text, isUrgent, isPassed: false, diff };
}


/* ==========================================================================
   The quizzes, assignments and finals as one list (the screens are in tasks.js)
   ========================================================================== */

function escHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAllCombinedTasks() {
  const list = [];
  const addedIds = new Set();

  // 1. Master Quizzes (Highest priority, full rich data)
  if (typeof MASTER_QUIZZES !== 'undefined') {
    MASTER_QUIZZES.forEach(q => {
      const dueDate = q.dueDate || q.deadline || q.date || q.start;
      const cd = getExactCountdown(dueDate);
      const isPassed = cd.isPassed;
      const isDone = q.isDone || completedTasks.includes(q.id);
      let priority = "scheduled";
      if (isDone || isPassed) priority = "done";
      else if (cd.isUrgent) priority = "due-soon";
      else if (cd.diff <= 7 * 24 * 3600 * 1000) priority = "upcoming";

      list.push({
        ...q,
        dueDate: dueDate,
        isQuiz: q.isQuiz !== undefined ? q.isQuiz : !q.type?.toLowerCase().includes("assignment"),
        countdown: cd,
        priority: priority,
        isDone: isDone,
        isPassed: isPassed,
        desc: q.instructions ? q.instructions.join('\n') : "Official Exam",
        note: ""
      });
      addedIds.add(q.id);
    });
  }

  // 2. Static Assignments
  if (typeof COURSE_STATIC_ASSIGNMENTS !== 'undefined') {
    COURSE_STATIC_ASSIGNMENTS.forEach(asgn => {
      if (addedIds.has(asgn.id)) return;
      const deadline = (asgn.deadlinesByGroup && (asgn.deadlinesByGroup[activeGroup] || asgn.deadlinesByGroup["ME1-01"])) || asgn.deadline || "2026-10-15T09:00:00";
      const dueDate = asgn.dueDate || deadline;
      const cd = getExactCountdown(dueDate);
      const isPassed = cd.isPassed;
      const isDone = asgn.isDone || completedTasks.includes(asgn.id);
      let priority = "scheduled";
      if (isDone || isPassed) priority = "done";
      else if (cd.isUrgent) priority = "due-soon";
      else if (cd.diff <= 7 * 24 * 3600 * 1000) priority = "upcoming";

      const isQ = /quiz|exam/i.test(asgn.type || '');
      list.push({
        id: asgn.id,
        code: asgn.code,
        title: asgn.title,
        type: asgn.type || "Assignment",
        instructor: COURSES[asgn.code]?.instructor || "CUFE Staff",
        dateDisplay: new Date(deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        deadline: deadline,
        dueDate: dueDate,
        start: asgn.start,
        countdown: cd,
        priority: priority,
        accent: COURSES[asgn.code]?.hex || '#38bdf8',
        accentName: "cyan",
        desc: asgn.desc,
        note: asgn.note,
        submissionUrl: asgn.folderUrl || MAIN_SEMESTER_DRIVE,
        instructions: asgn.desc ? asgn.desc.split('\n').filter(Boolean) : [
          "Make sure to read all instructions carefully.",
          "Use only the official submission form.",
          "Late submissions will not be accepted."
        ],
        isDone: isDone,
        isPassed: isPassed,
        isQuiz: isQ
      });
      addedIds.add(asgn.id);
    });
  }

  // 3. Final exams (finals.js)
  if (typeof finalTasks === 'function') {
    finalTasks().forEach(t => { if (!addedIds.has(t.id)) { list.push(t); addedIds.add(t.id); } });
  }

  // Keep only official tasks: confirmed exams & quizzes, assignments and finals
  return list;
}

function isQuizTask(task) {
  return task.isQuiz || /quiz|exam|midterm/i.test(task.type || '');
}

function weekNum(w) {
  return parseInt(String(w || '').replace(/\D/g, ''), 10) || 0;
}

function getSubjectGuides(code) {
  return WEEKLY_GUIDE_DATA.filter(g => g.code === code).sort((a, b) => weekNum(a.week) - weekNum(b.week));
}

function sortByDeadline(a, b) {
  const pa = a.countdown?.isPassed ? 1 : 0;
  const pb = b.countdown?.isPassed ? 1 : 0;
  if (pa !== pb) return pa - pb; // non-expired (0) at top, expired (1) at bottom
  const da = (a.dueDate || a.deadline || a.date) ? new Date(a.dueDate || a.deadline || a.date).getTime() : 0;
  const db = (b.dueDate || b.deadline || b.date) ? new Date(b.dueDate || b.deadline || b.date).getTime() : 0;
  if (pa === 1) {
    // For expired items, show most recently expired first
    return (isNaN(db) ? 0 : db) - (isNaN(da) ? 0 : da);
  }
  return (isNaN(da) ? 0 : da) - (isNaN(db) ? 0 : db);
}

function isSessionBadgeVisible(s, badgeType) {
  if (!s) return false;
  const badgeText = (badgeType === 'quiz' ? s.quizBadge : s.assignmentBadge) || '';
  if (!badgeText) return false;

  const allTasks = getAllCombinedTasks().filter(t => !t.isFinal);
  const courseTasks = allTasks.filter(t => t.code === s.code);
  if (!courseTasks.length) return true;

  // Direct check by quizTaskId / assignmentTaskId if provided
  if (badgeType === 'quiz' && s.quizTaskId) {
    const directTask = allTasks.find(t => t.id === s.quizTaskId);
    if (directTask) return !directTask.countdown?.isPassed;
  }
  if (badgeType === 'assignment' && s.assignmentTaskId) {
    const directTask = allTasks.find(t => t.id === s.assignmentTaskId);
    if (directTask) return !directTask.countdown?.isPassed;
  }

  const lowerBadge = badgeText.toLowerCase();
  let matchedTask = null;
  if (lowerBadge.includes('quiz 1') || lowerBadge.includes('كويز 1')) {
    matchedTask = courseTasks.find(t => (t.id || '').includes('quiz-1') || (t.title || '').includes('Quiz 1'));
  } else if (lowerBadge.includes('quiz 2') || lowerBadge.includes('كويز 2')) {
    matchedTask = courseTasks.find(t => (t.id || '').includes('quiz-2') || (t.title || '').includes('Quiz 2'));
  } else if (lowerBadge.includes('quiz 3') || lowerBadge.includes('كويز 3')) {
    matchedTask = courseTasks.find(t => (t.id || '').includes('quiz-3') || (t.title || '').includes('Quiz 3'));
  } else if (lowerBadge.includes('assignment 1') || lowerBadge.includes('assign 1') || lowerBadge.includes('أسينمنت 1')) {
    matchedTask = courseTasks.find(t => (t.id || '').includes('assign-1') || (t.title || '').includes('Assignment 1'));
  } else if (lowerBadge.includes('assignment 2') || lowerBadge.includes('assign 2') || lowerBadge.includes('أسينمنت 2')) {
    matchedTask = courseTasks.find(t => (t.id || '').includes('assign-2') || (t.title || '').includes('Assignment 2'));
  }

  if (matchedTask) {
    return !matchedTask.countdown?.isPassed;
  }

  if (badgeType === 'quiz') {
    const quizzes = courseTasks.filter(t => t.isQuiz);
    return quizzes.length ? quizzes.some(q => !q.countdown?.isPassed) : true;
  } else {
    const asgns = courseTasks.filter(t => !t.isQuiz);
    return asgns.length ? asgns.some(a => !a.countdown?.isPassed) : true;
  }
}

// An app left open overnight still shows yesterday: start again, unless something is open on top
function newDayReload() {
  if (document.visibilityState === 'visible' && new Date().toDateString() !== jsDateNow.toDateString() && !layerCount()) location.reload();
}

// Once a minute: what is on now, and how long is left
function everyMinute() {
  newDayReload();
  const box = document.getElementById("viewContainer");
  if (activeView === "day") renderTodayDeck();
  if (box.contains(document.activeElement)) return;   // someone is in the middle of it
  box.classList.add("still");
  if (activeView === "day" && !finalsTakeover()) renderDailyAgenda();
  else if (activeView === "week") renderWeek();
}

function exportToCalendar() {
  if (teachingEnded(new Date()) && finalsList().length) return exportFinalsToCalendar();   // no classes left: the exams
  triggerHaptic("heavy");
  const two = (n) => String(n).padStart(2, "0");
  const text = (t) => String(t || "").replace(/([\\,;])/g, "\\$1");
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  const until = /^\d{4}-\d{2}-\d{2}$/.test(TEACHING_END || "") ? `;UNTIL=${TEACHING_END.replace(/-/g, "")}T215959Z` : "";
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cairo University//ME1 Schedule//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:CUFE ME1 (${activeGroup})`, "X-WR-TIMEZONE:Africa/Cairo"
  ];
  getActiveEffectiveSessions().forEach((s, idx) => {
    const { dayIdx, full } = DAYS.find((d) => d.full === s.day);
    const first = new Date(ACADEMIC_YEAR_START);
    first.setDate(first.getDate() + ((dayIdx - first.getDay() + 7) % 7));   // the first one in the term
    const day = `${first.getFullYear()}${two(first.getMonth() + 1)}${two(first.getDate())}`;
    const at = (t) => `${day}T${t.replace(":", "")}00`;
    ics.push(
      "BEGIN:VEVENT", `UID:cufe-me1-${activeGroup}-${idx}@eng.cu.edu.eg`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Africa/Cairo:${at(TIME_STARTS[s.start])}`, `DTEND;TZID=Africa/Cairo:${at(TIME_ENDS[s.start + s.span - 1])}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${full.slice(0, 2).toUpperCase()}${until}`,
      `SUMMARY:${text(`${s.code} - ${s.type}`)}`, `LOCATION:${text(s.room)}`, "END:VEVENT");
  });
  ics.push("END:VCALENDAR");

  const blob = new Blob([ics.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `CUFE_ME1_${activeGroup}_Schedule.ics`;
  a.click();
}

function renderDaysBar() {
  const bar = document.getElementById("daysBar");
  if (!bar) return;
  if (activeView !== "day") return;

  const sunday = getSundayOfActiveWeek();

  let visibleDays = DAYS;
  if (!showPastDays && (jsDay >= 0 && jsDay <= 4)) {
    visibleDays = DAYS.filter(d => d.dayIdx >= jsDay);
  }

  if (!visibleDays.some(d => d.full === activeDay)) {
    if (visibleDays.length > 0) {
      activeDay = visibleDays[0].full;
    } else {
      activeDay = "Sunday";
    }
  }

  const activeAssessments = getActiveSectionAssessments();

  bar.innerHTML = visibleDays.map((d) => {
    const dayDate = new Date(sunday);
    dayDate.setDate(sunday.getDate() + d.dayIdx);
    const dateNum = dayDate.getDate();
    const isToday = (d.full === todayDayName);
    const isPast = isDayInPast(d.dayIdx);
    const dayTasks = activeAssessments.filter(a => a.day === d.full && isAssessmentInCurrentWeek(a.date, d.full));
    const hasQuiz = dayTasks.length > 0;
    const hasFinal = !!finalOnDay(d.full);

    return `
      <button class="day-btn ${d.full === activeDay ? 'active' : ''} ${hasQuiz || hasFinal ? 'has-quiz' : ''} ${isPast ? 'is-past-day' : ''}" onclick="selectDay('${d.full}')">
        <span class="day-name">${d.short}</span>
        <span class="day-num">${dateNum}</span>
        ${hasFinal ? '<span class="quiz-badge-dot">FINAL</span>' : hasQuiz ? '<span class="quiz-badge-dot">QUIZ</span>' : (isToday ? '<span class="today-tag">TODAY</span>' : '')}
      </button>`;
  }).join("");
}

// Swiping the day's classes goes to the next or the previous day
function swipeDays(el) {
  let from = null;
  el.addEventListener('touchstart', e => { from = e.changedTouches[0]; }, { passive: true });
  el.addEventListener('touchend', e => {
    const to = e.changedTouches[0];
    const dx = to.clientX - from.clientX;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(to.clientY - from.clientY) * 1.5) return;
    const days = !showPastDays && jsDay <= 4 ? DAYS.filter(d => d.dayIdx >= jsDay) : DAYS;
    const next = days[days.findIndex(d => d.full === activeDay) + (dx < 0 ? 1 : -1)];
    if (next) selectDay(next.full);
  }, { passive: true });
}

function toggleHighlight(code) {
  triggerHaptic("light");
  highlightedCourse = (highlightedCourse === code) ? null : code;
  render(true);
}

// What each student ticked in the weekly guides, per "week|course" (course.js)
let guideProgress = JSON.parse(localStorage.getItem("cufe_guide_progress") || "{}");

// What is on screen now: a view, or the code of the course being shown
let shownScreen = 'day';

// Master Render Function
function render(quiet) {
  document.getElementById('viewContainer').classList.toggle('still', quiet === true);   // no entrance animation
  updateTaskBadge();
  shownScreen = activeView === 'course' ? selectedCourse : activeView;
  const tab = VIEW_TAB[activeView] || 'today';
  const mainContainer = document.getElementById("mainContainer");
  if (mainContainer) mainContainer.setAttribute("data-view", activeView);
  document.body.setAttribute("data-tab", tab);

  document.querySelectorAll("[data-nav]").forEach(b => {
    // Finals sits under the Week tab on a phone and has its own line in the sidebar
    const key = activeView === "finals" && b.classList.contains("sb-item") ? "finals" : tab;
    const on = b.getAttribute("data-nav") === key;
    b.classList.toggle("active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });

  const pastToggleBtn = document.getElementById("togglePastDaysBtn");
  if (pastToggleBtn) {
    pastToggleBtn.classList.toggle('active', showPastDays);
    pastToggleBtn.setAttribute("aria-pressed", showPastDays ? "true" : "false");
    pastToggleBtn.setAttribute("aria-label", showPastDays ? "Hide past days" : "Show past days");
  }

  const fwBanner = document.getElementById("firstWeekBanner");
  if (fwBanner) fwBanner.style.display = (tab === 'today' && document.querySelectorAll('#bannerTrack .banner-card').length > 0) ? "block" : "none";

  renderPageHead(tab);
  renderLegend();
  renderDynamicsPicker();
  updateFinalsChrome();

  if (activeView === "week") {
    renderWeek();
  } else if (activeView === "finals") {
    renderFinalsScreen();
  } else if (activeView === "study") {
    renderStudyScreen();
  } else if (activeView === "course") {
    renderCourseScreen();
  } else if (activeView === "cad") {
    renderCadScreen();
  } else if (activeView === "tasks") {
    renderTasksScreen();
  } else if (activeView === "quiz-guide") {
    renderTaskPage(activeQuizGuideId);
  } else if (activeView === "more") {
    renderMoreScreen();
  } else {
    renderTodayDeck();
    renderDaysBar();
    renderDailyAgenda();
  }

  newDayReload();
}

// Which tab each screen belongs to
const VIEW_TAB = { day: 'today', week: 'week', finals: 'week', study: 'study', course: 'study', cad: 'study', tasks: 'tasks', 'quiz-guide': 'tasks', more: 'more' };

// The address of the screen being shown, so back, share and reload land on the same place
function viewHash() {
  if (activeView === 'course') return '#course/' + courseSlug(selectedCourse);
  if (activeView === 'quiz-guide') return '#quiz/' + encodeURIComponent(activeQuizGuideId);
  return activeView === 'day' ? '' : '#' + activeView;
}

// Point the app at the screen an address names. Returns the view.
function readHash() {
  const [name, id, week] = window.location.hash.slice(1).split('/');
  const key = name.toLowerCase();
  if (key === 'course' && courseFromSlug((id || '').toLowerCase())) {
    const code = courseFromSlug(id.toLowerCase());
    if (selectedCourse !== code) courseOpen = new Set();
    selectedCourse = code;
    courseFocus = weekNum(week) ? `Week ${weekNum(week)}` : '';
    return 'course';
  }
  if (key === 'quiz') {
    const task = getAllCombinedTasks().find(t => encodeURIComponent(t.id) === id);
    if (!task) return 'tasks';
    if (task.isFinal) { selectedCourse = task.code; return 'course'; }
    activeQuizGuideId = task.id;
    return 'quiz-guide';
  }
  // "guide", "materials" and "drive" are what Study was split into before
  const old = { course: 'study', guide: 'study', materials: 'study', drive: 'study', schedule: 'week' };
  const view = old[key] || key;
  return VIEW_TAB[view] && view !== 'quiz-guide' ? view : 'day';
}

function setView(mode) {
  triggerHaptic("light");
  const old = { today: 'day', daily: 'day', guide: 'study', drive: 'study' };
  const from = shownScreen;
  activeView = old[mode] || mode;
  const hash = viewHash();
  const changed = hash !== window.location.hash;
  if (changed) {
    const st = history.state || {};
    const url = hash || (window.location.pathname + window.location.search);
    const move = st.layer ? 'replaceState' : 'pushState';   // a pop-up's own entry gives its place to the new screen
    if (!st.layer) history.replaceState({ ...st, y: window.scrollY }, '');
    history[move]({ from }, '', url);
  }
  render();
  if (changed) window.scrollTo({ top: 0, behavior: 'instant' });
}

function selectDay(day) {
  triggerHaptic("light");
  activeDay = day;
  renderDaysBar();
  renderDailyAgenda();
  renderDynamicsPicker();
}

// Section: the sidebar picker and the chip in the page head stay in step
function setSection(group) {
  if (!group || group === activeGroup) return;
  triggerHaptic("heavy");
  activeGroup = group;
  localStorage.setItem("cufe_active_group", activeGroup);
  render();
}
document.querySelectorAll(".js-section-select").forEach(sel => {
  sel.value = activeGroup;
  sel.addEventListener("change", e => setSection(e.target.value));
});

function updateStatusBarColor(theme) {
  const meta = document.getElementById("themeColorMeta");
  if (meta) meta.setAttribute("content", theme === "dark" ? "#000000" : "#F5F5F7");
}

// Appearance: 'light' (default), 'dark' or 'auto' (follows the phone)
const darkMq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function getThemePref() {
  const t = localStorage.getItem("cufe_appearance");
  return (t === "dark" || t === "auto") ? t : "light";
}
function applyTheme() {
  const pref = getThemePref();
  const theme = pref === "auto" ? (darkMq && darkMq.matches ? "dark" : "light") : pref;
  document.documentElement.setAttribute("data-theme", theme);
  updateStatusBarColor(theme);
  const names = { light: "Light", dark: "Dark", auto: "Automatic" };
  document.querySelectorAll(".js-theme-label").forEach(el => { el.textContent = "Appearance · " + names[pref]; });
}
function setThemePref(pref) {
  triggerHaptic("light");
  localStorage.setItem("cufe_appearance", pref);
  applyTheme();
  if (activeView === "more") renderMoreScreen();
}
function initTheme() {
  applyTheme();
  if (darkMq && darkMq.addEventListener) darkMq.addEventListener("change", () => { if (getThemePref() === "auto") applyTheme(); });
  document.querySelectorAll(".js-theme-cycle").forEach(btn => btn.addEventListener("click", () => {
    const order = ["light", "dark", "auto"];
    setThemePref(order[(order.indexOf(getThemePref()) + 1) % order.length]);
  }));
}

function printTimetable() {
  triggerHaptic("heavy");
  if (activeView !== "week") setView("week");
  setTimeout(() => {
    try { window.print(); } catch (e) { window.open(window.location.href, '_blank'); }
  }, 250);
}

// On paper: always the timetable, on white
let onPaper = false;
function forPaper(on) {
  onPaper = on;
  if (on) document.documentElement.setAttribute("data-theme", "light"); else applyTheme();
  if (activeView === "week") renderWeek();
}
window.addEventListener("beforeprint", () => forPaper(true));
window.addEventListener("afterprint", () => forPaper(false));

// Carousel Loop
const bannerTrack = document.getElementById('bannerTrack');

// Banners come from the dashboard (SITE_BANNERS). Built with textContent so
// nothing typed there can run as code. Each one shows between its start and end.
function renderSiteBanners() {
  const track = document.getElementById('bannerTrack');
  const dots = document.getElementById('carouselDots');
  if (!track || typeof SITE_BANNERS === 'undefined') return;
  const now = Date.now();
  const live = SITE_BANNERS.filter((b) => {
    if (!b || b.hidden) return false;
    const s = Date.parse(b.start || '');
    const e = Date.parse(b.end || '');
    return !(s && now < s) && !(e && now > e);
  });
  track.replaceChildren();
  if (dots) dots.replaceChildren();
  live.forEach((b, i) => {
    const card = document.createElement('div');
    card.className = 'banner-card banner-' + (['festive', 'task', 'dynamics'].includes(b.style) ? b.style : 'festive');
    const ico = document.createElement('span');
    ico.className = 'festive-icon';
    ico.textContent = b.icon || '📢';
    const msg = document.createElement('div');
    msg.className = 'festive-msg';
    if (b.title) { const t = document.createElement('strong'); t.textContent = b.title; msg.appendChild(t); }
    if (b.text) {
      if (b.title) msg.appendChild(document.createElement('br'));
      msg.appendChild(document.createTextNode(b.text));
    }
    let link = null;
    if (b.url && /^(https?:\/\/|[a-z0-9-]+\.html)/.test(b.url)) {
      const a = document.createElement('a');
      a.className = 'banner-action-link';
      a.href = b.url;
      if (/^https?:/.test(b.url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.textContent = plainTitle(b.button) || 'Open';
      link = a;
    }
    card.append(ico, msg);
    if (link) card.appendChild(link);
    track.appendChild(card);
    if (dots && live.length > 1) {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Notice ${i + 1} of ${live.length}`);
      d.addEventListener('click', () => goToBanner(i));
      dots.appendChild(d);
    }
  });
}
renderSiteBanners();

// Several banners sit side by side and move only when someone swipes or taps a dot
function goToBanner(index) {
  const card = bannerTrack && bannerTrack.children[index];
  if (card) bannerTrack.scrollTo({ left: card.offsetLeft - bannerTrack.children[0].offsetLeft, behavior: 'smooth' });
}

if (bannerTrack) {
  bannerTrack.addEventListener('scroll', () => {
    const cards = [...bannerTrack.children];
    if (cards.length < 2) return;
    const atEnd = bannerTrack.scrollLeft >= bannerTrack.scrollWidth - bannerTrack.clientWidth - 2;
    const on = atEnd ? cards.length - 1 : Math.round(bannerTrack.scrollLeft / (cards[1].offsetLeft - cards[0].offsetLeft));
    document.querySelectorAll('#carouselDots .dot').forEach((dot, i) => dot.classList.toggle('active', i === on));
  }, { passive: true });
}

// PWA Install Engine
let deferredInstallPrompt = null;

function isIosDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
         (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isRunningStandalone() {
  return (window.matchMedia('(display-mode: standalone)').matches) || (window.navigator.standalone === true);
}

function canInstallApp() {
  return !isRunningStandalone() && (!!deferredInstallPrompt || isIosDevice());
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (activeView === "more") renderMoreScreen();
});

async function installApp() {
  triggerHaptic("heavy");
  if (isIosDevice()) { openIosInstallModal(); return; }
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    try { await deferredInstallPrompt.userChoice; } catch (e) {}
    deferredInstallPrompt = null;
    if (activeView === "more") renderMoreScreen();
  }
}

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (activeView === "more") renderMoreScreen();
});

// Boot sequence lives at the end of ui.js, which loads after this file.
function bootApp() {
  initTheme();
  moveOldRevisionTicks();
  applySheets();
  activeView = readHash();
  updateNoticeDots();
  render();
  watchHistory();
  watchForNews();
  syncFromGoogleSheets();
  setInterval(everyMinute, 60000);
}
