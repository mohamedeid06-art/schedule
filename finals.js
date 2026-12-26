/* ==========================================================================
   Finals: the exam timetable, Today during the exams, calendar file, sharing.
   Data: FINAL_EXAMS and TEACHING_END (data.js, or admin.mecha30.com).
   Loads after app.js and before ui.js; nothing here runs until the app boots.
   ========================================================================== */

const FINALS_LEAD_DAYS = 7;    // Today leads with the exams this long before the first one
const FINALS_AFTER_DAYS = 20;  // and keeps saying they are done this long after the last one
const FX_AR_DAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];

const fxDayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const fxDayGap = (a, b) => Math.round((fxDayStart(b) - fxDayStart(a)) / 86400000);
const fxPad = (n) => String(n).padStart(2, '0');
const fxClock = (d) => `${fxPad(d.getHours())}:${fxPad(d.getMinutes())}`;
const fxRange = (f) => `${fxClock(f.from)} – ${fxClock(f.to)}`;
const fxPart = (d, o) => d.toLocaleDateString('en-US', o);
const fxDate = (d) => `${fxPart(d, { weekday: 'short' })} ${d.getDate()} ${fxPart(d, { month: 'short' })}`;
const fxStudyDays = (a, b) => Math.max(0, fxDayGap(a.from, b.from) - 1);
const fxDaysText = (n) => (n === 0 ? 'No free day' : n === 1 ? '1 study day' : `${n} study days`);

/* ---------- Data ---------- */

// This term's exams, soonest first. Anything before the term start is an old term's.
function finalsList() {
  if (typeof FINAL_EXAMS === 'undefined' || !Array.isArray(FINAL_EXAMS)) return [];
  const termStart = fxDayStart(ACADEMIC_YEAR_START);
  return FINAL_EXAMS
    .map((f) => ({
      ...f,
      id: f.id || 'final-' + String(f.code || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      from: new Date(f.start),
      to: new Date(f.end || f.start)
    }))
    .filter((f) => f.code && !isNaN(f.from) && !isNaN(f.to) && f.from >= termStart)
    .sort((a, b) => a.from - b.from);
}

function teachingEnded(now) {
  const end = typeof TEACHING_END === 'string' && TEACHING_END ? new Date(TEACHING_END + 'T00:00') : null;
  if (!end || isNaN(end) || end < fxDayStart(ACADEMIC_YEAR_START)) return false;
  return fxDayStart(now) > end;
}

// phase: none (no dates) | off (not the season) | soon (classes still on)
//        | exams (classes over) | done (all sat)
function finalsState(now = new Date()) {
  const list = finalsList();
  const next = list.find((f) => f.to > now) || null; // the one being sat, or the next
  let phase = 'none';
  if (list.length) {
    if (!next) phase = fxDayGap(list[list.length - 1].from, now) <= FINALS_AFTER_DAYS ? 'done' : 'off';
    else if (teachingEnded(now)) phase = 'exams';
    else phase = fxDayGap(now, list[0].from) <= FINALS_LEAD_DAYS ? 'soon' : 'off';
  }
  return { phase, list, next, done: list.filter((f) => f.to <= now).length };
}

// Classes are over, so Today shows the exams instead of the timetable
function finalsTakeover() {
  const p = finalsState().phase;
  return p === 'exams' || p === 'done';
}

function finalsWhen(f, now = new Date()) {
  if (now >= f.from && now < f.to) {
    return { live: true, pill: 'Exam now', big: Math.ceil((f.to - now) / 60000), unit: 'min left', pct: Math.round(((now - f.from) / (f.to - f.from)) * 100) };
  }
  const days = fxDayGap(now, f.from);
  if (days <= 0) {
    const w = fmtWait(Math.max(1, Math.ceil((f.from - now) / 60000)));
    return { pill: 'Today', big: w.n, unit: w.u };
  }
  return { pill: days === 1 ? 'Tomorrow' : 'Next exam', big: days, unit: days === 1 ? 'day' : 'days' };
}

// The same exams as tasks: Tasks screen, exam calendar and revision checklist
function finalTasks() {
  const now = new Date();
  return finalsList().map((f) => {
    const c = courseOf(f.code);
    const live = now >= f.from && now < f.to;
    const cd = live ? { text: 'Exam now', isUrgent: true, isPassed: false, diff: 0 } : getExactCountdown(f.start);
    const isDone = completedTasks.includes(f.id);
    const priority = isDone || cd.isPassed ? 'done' : cd.isUrgent ? 'due-soon' : cd.diff <= 7 * 86400000 ? 'upcoming' : 'scheduled';
    return {
      id: f.id, code: f.code, title: `${c.name} — Final`, type: 'Final exam', isFinal: true, isQuiz: true,
      instructor: c.instructor || 'CUFE Staff', dateDisplay: `${fxDate(f.from)} · ${fxRange(f)}`,
      start: f.start, deadline: f.start, dueDate: f.start, end: f.end, room: f.room || '',
      countdown: cd, countdownBadge: cd.text, priority, accent: c.hex,
      desc: f.note || '', instructions: [], isDone, isPassed: cd.isPassed
    };
  });
}

// The final that falls on a weekday of the week the day picker is showing
function finalOnDay(dayName) {
  const date = getDisplayedDateForDay(dayName);
  return date ? finalsList().find((f) => fxDayGap(f.from, date) === 0) || null : null;
}

/* ---------- Cards ---------- */

// Marketing is the one course with a question bank (testbank.js)
const canPractise = (f) => f.code === 'GEN G119' && (window.marketingQuiz1Questions || []).length > 0;

function finalsHeroHtml(st) {
  if (!st.next) {
    return `
      <article class="now-card is-quiet fx-hero">
        <div class="now-glow" aria-hidden="true"></div>
        <div class="now-top"><span class="now-pill">Finals</span></div>
        <div class="now-main"><div class="now-text">
          <h2 class="now-name">All ${st.list.length} exams are done</h2>
          <p class="now-sub">Enjoy the break. You earned it.</p>
        </div></div>
      </article>`;
  }
  const f = st.next;
  const c = courseOf(f.code);
  const w = finalsWhen(f);
  const drive = (typeof DRIVE_DATA !== 'undefined' && DRIVE_DATA[f.code]) || {};
  return `
    <article class="now-card fx-hero" style="--c:${c.hex}">
      <div class="now-glow" aria-hidden="true"></div>
      <div class="now-top">
        <span class="now-pill ${w.live ? 'is-live' : ''}">${w.live ? '<i class="pulse"></i>' : ''}${w.pill}</span>
        <span class="now-time">${fxDate(f.from)} · ${fxClock(f.from)}</span>
      </div>
      <div class="now-main">
        <div class="now-text">
          <div class="now-code">${escHtml(f.code)} · Final${f.marks ? ` · ${escHtml(f.marks)} marks` : ''}</div>
          <h2 class="now-name">${escHtml(c.name)}</h2>
        </div>
        <div class="now-big"><b>${w.big}</b><span>${w.unit}</span></div>
      </div>
      ${w.live ? `<div class="now-bar" role="progressbar" aria-valuenow="${w.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${w.pct}%"></i></div>` : ''}
      <div class="now-actions">
        ${canPractise(f) ? `<button class="now-room now-cta" onclick="openMarketingQuizArenaModal(null, 'all')">${icon('target')}<span>Practice</span></button>` : ''}
        ${f.room ? `<button class="now-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span>${escHtml(f.room)}</span></button>` : ''}
        <button class="${f.room ? 'now-ghost' : 'now-room'}" onclick="openQuizPreparationGuide('${escHtml(f.id)}')">${f.room ? '' : icon('check')}<span>Revision list</span></button>
        ${drive.folder ? `<a class="now-ghost" href="${escHtml(drive.folder)}" target="_blank" rel="noopener noreferrer">Materials</a>` : ''}
      </div>
    </article>`;
}

function finalRevisionTileHtml(f) {
  const c = courseOf(f.code);
  const p = getQuizProgressById(f.id);
  return `
    <button class="deck-card fx-tile" style="--c:${c.hex}" onclick="openQuizPreparationGuide('${escHtml(f.id)}')">
      <div class="deck-kicker">Revision · ${escHtml(f.code)}</div>
      <div class="prog-row">
        <div class="ring-wrap">${ringHtml(p.pct, 52)}<span class="ring-pct">${p.pct}%</span></div>
        <div class="prog-num"><b>${p.done}<small>/${p.total}</small></b><span>items done</span></div>
      </div>
    </button>`;
}

// The exam after the next one, and how many free days there are to prepare it
function finalThenTileHtml(st) {
  const i = st.list.findIndex((f) => st.next && f.id === st.next.id);
  const after = st.list[i + 1];
  if (!after) {
    return `
      <article class="deck-card due-card is-clear">
        <div class="deck-kicker">After this</div>
        <div class="due-clear">${icon('sparkle')}<span>That’s the last one.</span></div>
      </article>`;
  }
  const gap = fxStudyDays(st.next, after);
  return `
    <button class="deck-card due-card ${gap <= 1 ? 'is-tight' : ''}" style="--c:${courseOf(after.code).hex}" onclick="openFinal('${escHtml(after.id)}')">
      <div class="deck-kicker">Then · ${fxDate(after.from)}</div>
      <div class="due-count">${fxDaysText(gap)}</div>
      <div class="due-title"><span class="due-code">${escHtml(after.code)}</span>${escHtml(courseOf(after.code).name)}</div>
    </button>`;
}

function finalsDeckHtml(st) {
  if (!st.next) return finalsHeroHtml(st);
  // While classes are on, a deadline that is still coming matters more than the exam after next
  const deadline = st.phase === 'soon' && nextTask();
  return finalsHeroHtml(st) + `<div class="deck-side">${finalRevisionTileHtml(st.next)}${deadline ? deadlineCardHtml() : finalThenTileHtml(st)}</div>`;
}

/* ---------- The timetable ---------- */

function fxGapHtml(prev, f, past) {
  const gap = fxStudyDays(prev, f);
  return `<li class="fx-gap ${gap <= 1 ? 'is-tight' : ''} ${past ? 'is-done' : ''}"><span>${fxDaysText(gap)}</span></li>`;
}

function fxDateBlock(d) {
  return `<div class="fx-date"><span>${fxPart(d, { weekday: 'short' })}</span><b>${d.getDate()}</b><span>${fxPart(d, { month: 'short' })}</span></div>`;
}

function finalCardHtml(f, i, st) {
  const c = courseOf(f.code);
  const now = new Date();
  const done = f.to <= now;
  const live = !done && now >= f.from;
  const next = !done && st.next && st.next.id === f.id;
  let actions = '';
  if (!done) {
    const p = getQuizProgressById(f.id);
    const drive = (typeof DRIVE_DATA !== 'undefined' && DRIVE_DATA[f.code]) || {};
    const ownPast = drive.exams && drive.exams !== MAIN_SEMESTER_DRIVE && drive.exams !== drive.folder;
    const link = (url, ic, label) => `<a class="fx-chip" href="${escHtml(url)}" target="_blank" rel="noopener noreferrer">${icon(ic)}<span>${label}</span></a>`;
    actions = `
      <div class="fx-actions">
        <button class="fx-chip is-main" onclick="openQuizPreparationGuide('${escHtml(f.id)}')">${icon('check')}<span>Revise · ${p.pct}%</span></button>
        ${drive.folder ? link(drive.folder, 'folder', 'Materials') : ''}
        ${ownPast ? link(drive.exams, 'archive', 'Past exams') : ''}
        ${canPractise(f) ? `<button class="fx-chip" onclick="openMarketingQuizArenaModal(null, 'all')">${icon('target')}<span>Practice</span></button>` : ''}
        <button class="fx-chip" onclick="openCourseCapsule('${escHtml(f.code)}')">${icon('book')}<span>Course</span></button>
      </div>`;
  }
  const tag = live ? '<em class="fx-tag is-live">Now</em>' : done ? '<em class="fx-tag">Done</em>' : next ? '<em class="fx-tag is-next">Next</em>' : '';
  return `${i ? fxGapHtml(st.list[i - 1], f, done) : ''}
    <li class="fx-item ${done ? 'is-done' : ''} ${next ? 'is-next' : ''}" id="fx-${escHtml(f.id)}" style="--c:${c.hex}">
      ${fxDateBlock(f.from)}
      <div class="fx-body">
        <div class="fx-code">${escHtml(f.code)}${tag}</div>
        <h4 class="fx-name">${escHtml(c.name)}</h4>
        <div class="fx-meta">
          <span>${fxRange(f)}</span>
          ${f.marks ? `<span>${escHtml(f.marks)} marks</span>` : ''}
          ${f.room ? `<button type="button" class="fx-room" data-room="${escHtml(f.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}${escHtml(f.room)}</button>` : ''}
        </div>
        ${f.note ? `<p class="fx-note" dir="auto">${escHtml(f.note)}</p>` : ''}
        ${actions}
      </div>
    </li>`;
}

function finalsProgressHtml(st) {
  return `
    <div class="fx-progress" role="img" aria-label="${st.done} of ${st.list.length} exams done">
      <div class="fx-segs">${st.list.map((f) => `<i style="--c:${courseOf(f.code).hex}" class="${f.to <= new Date() ? 'is-done' : st.next && st.next.id === f.id ? 'is-next' : ''}"></i>`).join('')}</div>
      <span><b>${st.done}</b> of ${st.list.length} done</span>
    </div>`;
}

function finalsToolsRows(withClasses) {
  return `
    ${withClasses ? rowHtml({ icon: 'week', color: '#5856D6', title: 'Class timetable', sub: 'جدول المحاضرات والسكاشن', onclick: "setView('week')" }) : ''}
    ${rowHtml({ icon: 'calendarPlus', color: '#0A84FF', title: 'Add exams to my calendar', sub: 'بتنبيه قبل كل امتحان بيوم', onclick: 'exportFinalsToCalendar()' })}
    ${rowHtml({ icon: 'link', color: '#34C759', title: 'Share the timetable', sub: 'ابعته على جروب الواتساب', onclick: 'shareFinals(this)' })}`;
}

// The Finals screen (#finals)
function renderFinalsScreen() {
  const box = document.getElementById('viewContainer');
  if (!box) return;
  const st = finalsState();
  if (!st.list.length) {
    box.innerHTML = `<div class="fx-empty">${icon('exam')}<b>No exam dates yet</b><span dir="rtl">أول ما جدول الفاينال ينزل هتلاقيه هنا.</span></div>`;
    return;
  }
  box.innerHTML = `
    <div class="fx-page">
      <div class="fx-side">
        ${finalsHeroHtml(st)}
        ${finalsProgressHtml(st)}
        <div class="grp-card">${finalsToolsRows(false)}</div>
      </div>
      <div class="fx-main">
        <h3 class="grp-h">Exam timetable</h3>
        <ol class="fx-list">${st.list.map((f, i) => finalCardHtml(f, i, st)).join('')}</ol>
        <p class="grp-note">«Study days» يعني الأيام الفاضية بين كل امتحان واللي بعده.</p>
      </div>
    </div>`;
}

// Today once classes are over: the whole timetable, one line per exam
function renderFinalsToday() {
  const box = document.getElementById('viewContainer');
  if (!box) return;
  const st = finalsState();
  const now = new Date();
  box.innerHTML = `
    <section class="fx-today">
     <div>
      <h3 class="grp-h">Exam timetable</h3>
      <ol class="grp-card fx-mini">
        ${st.list.map((f, i) => `${i ? fxGapHtml(st.list[i - 1], f, f.to <= now) : ''}
          <li class="${f.to <= now ? 'is-done' : ''} ${st.next && st.next.id === f.id ? 'is-next' : ''}" style="--c:${courseOf(f.code).hex}">
            <button type="button" onclick="openFinal('${escHtml(f.id)}')">
              ${fxDateBlock(f.from)}
              <span class="row-t"><span>${escHtml(courseOf(f.code).name)}</span><small>${escHtml(f.code)} · ${fxRange(f)}${f.room ? ` · ${escHtml(f.room)}` : ''}</small></span>
              <span class="row-end">${f.to <= now ? icon('check') : icon('chevron', 'chev')}</span>
            </button>
          </li>`).join('')}
      </ol>
     </div>
     <div>
      <h3 class="grp-h">Shortcuts</h3>
      <div class="grp-card">${finalsToolsRows(true)}</div>
     </div>
    </section>`;
}

// A banner over the day's classes when an exam falls on that day
function finalDayBannerHtml(f) {
  const c = courseOf(f.code);
  return `
    <button type="button" class="fx-daybanner" style="--c:${c.hex}" onclick="openFinal('${escHtml(f.id)}')">
      ${icon('exam')}
      <span><b>Final exam · ${fxRange(f)}</b><small>${escHtml(c.name)}${f.room ? ` · ${escHtml(f.room)}` : ''}</small></span>
      ${icon('chevron', 'chev')}
    </button>`;
}

function openFinal(id) {
  setView('finals');
  requestAnimationFrame(() => {
    const el = document.getElementById('fx-' + id);
    if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}

/* ---------- Chrome: Week switch, sidebar entry ---------- */

function updateFinalsChrome() {
  const st = finalsState();
  const season = st.phase === 'soon' || st.phase === 'exams' || st.phase === 'done';
  document.body.classList.toggle('fx-season', season || activeView === 'finals');
  document.body.classList.toggle('fx-takeover', st.phase === 'exams' || st.phase === 'done');
  document.querySelectorAll('[data-week]').forEach((b) => {
    const on = b.getAttribute('data-week') === activeView;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  const side = document.getElementById('sbFinals');
  if (!side) return;
  side.hidden = !(st.list.length && (st.next || st.phase === 'done'));
  const when = document.getElementById('sbFinalsWhen');
  if (when) {
    const days = st.next ? fxDayGap(new Date(), st.next.from) : null;
    when.textContent = days === null ? '' : days <= 0 ? 'today' : `${days}d`;
  }
}

/* ---------- Calendar file and sharing ---------- */

const fxIcsText = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
const fxIcsLocal = (d) => `${d.getFullYear()}${fxPad(d.getMonth() + 1)}${fxPad(d.getDate())}T${fxPad(d.getHours())}${fxPad(d.getMinutes())}00`;

function finalsIcs(list, stamp = new Date()) {
  const utc = stamp.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//mecha30//Finals//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:ME1 Finals', 'X-WR-TIMEZONE:Africa/Cairo'];
  for (const f of list) {
    const name = courseOf(f.code).name;
    out.push('BEGIN:VEVENT', `UID:${f.id}@mecha30.com`, `DTSTAMP:${utc}`,
      `DTSTART;TZID=Africa/Cairo:${fxIcsLocal(f.from)}`, `DTEND;TZID=Africa/Cairo:${fxIcsLocal(f.to)}`,
      `SUMMARY:${fxIcsText(`Final · ${name} (${f.code})`)}`);
    if (f.room) out.push(`LOCATION:${fxIcsText(f.room)}`);
    const desc = [f.marks ? `${f.marks} marks` : '', f.note || ''].filter(Boolean).join('\n');
    if (desc) out.push(`DESCRIPTION:${fxIcsText(desc)}`);
    for (const [trigger, text] of [['-P1D', 'Final tomorrow'], ['-PT2H', 'Final in 2 hours']]) {
      out.push('BEGIN:VALARM', `TRIGGER:${trigger}`, 'ACTION:DISPLAY', `DESCRIPTION:${fxIcsText(`${text}: ${name}`)}`, 'END:VALARM');
    }
    out.push('END:VEVENT');
  }
  out.push('END:VCALENDAR');
  return out.join('\r\n') + '\r\n';
}

function exportFinalsToCalendar() {
  triggerHaptic('heavy');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([finalsIcs(finalsList())], { type: 'text/calendar;charset=utf-8' }));
  a.download = 'ME1_finals.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function finalsShareText() {
  const lines = finalsList().map((f) =>
    `• ${FX_AR_DAYS[f.from.getDay()]} ${f.from.getDate()}/${f.from.getMonth() + 1} الساعة ${f.from.getHours()}:${fxPad(f.from.getMinutes())}\n` +
    `${courseOf(f.code).name}${f.room ? ` · ${f.room}` : ''}`);
  return `جدول فاينال ME1 · دفعة 30\n\n${lines.join('\n\n')}\n\nhttps://mecha30.com/#finals`;
}

async function shareFinals(btn) {
  triggerHaptic('light');
  const text = finalsShareText();
  if (navigator.share) {
    try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); } catch (e) { window.prompt('انسخ الجدول:', text); return; }
  const small = btn && btn.querySelector('.row-t small');
  if (!small) return;
  const was = small.textContent;
  small.textContent = 'اتنسخ. الصقه في الجروب.';
  setTimeout(() => { small.textContent = was; }, 2500);
}
