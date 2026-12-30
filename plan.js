/* ==========================================================================
   Today's plan, once classes are over: what to study today so every exam that
   is left gets its share, in order. Steps are the lectures and sheets of the
   course pages (course.js), so a tick here is a tick there.
   Loads after finals.js and course.js; nothing here runs until the app boots.
   ========================================================================== */

const PLAN_MAX = 8;   // more than this in a day is not a plan
let dayPlan = JSON.parse(localStorage.getItem('cufe_day_plan') || 'null');        // { day, next, items: [{ code, week, key }] }
let planAsked = JSON.parse(localStorage.getItem('cufe_plan_asked') || '{}');      // courses whose "how far are you?" was answered
let planEdit = false;
let planUndo = null;  // what was ticked before the last "how far are you?", to take it back

// A study day ends at 4 in the morning, not at midnight
const planNow = () => new Date(Date.now() - 4 * 3600000);
const planDayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

// Arabic counts: one, two, a few, many
function arCount(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : `${n} ${n <= 10 ? few : many}`; }
const arDays = (n) => arCount(n, 'يوم واحد', 'يومين', 'أيام', 'يوم');
const arSteps = (n) => arCount(n, 'خطوة واحدة', 'خطوتين', 'خطوات', 'خطوة');

function stepsLeft(code) {
  return courseWeeks(code).flatMap((g) => weekKeys(g).filter((key) => !stepDone(g, key)).map((key) => ({ code, week: g.week, key })));
}

const examsAhead = (now) => finalsList().filter((f) => fxDayGap(now, f.from) > 0);

// How many steps a day leave no exam short, and which exam sets that pace.
// The day of an exam is not counted as a study day for the ones after it.
function planPace(now, left = examsAhead(now).flatMap((f) => stepsLeft(f.code))) {
  let steps = 0, best = { perDay: 0, exam: null, days: 0 };
  examsAhead(now).forEach((f, i) => {
    steps += left.filter((s) => s.code === f.code).length;
    const days = Math.max(1, fxDayGap(now, f.from) - i);
    if (steps / days > best.perDay) best = { perDay: steps / days, exam: f, days };
  });
  return { ...best, perDay: Math.ceil(best.perDay) };
}

function savePlan(plan) {
  dayPlan = plan;
  localStorage.setItem('cufe_day_plan', JSON.stringify(plan));
}

function newPlan() {
  const now = planNow();
  const ahead = examsAhead(now);
  if (!ahead.length) return savePlan(null);
  const all = ahead.flatMap((f) => stepsLeft(f.code));
  savePlan({ day: planDayKey(now), next: ahead[0].id, items: all.slice(0, Math.min(planPace(now).perDay, PLAN_MAX)) });
}

// The plan is made once a day and stays put while it is ticked off
function todaysPlan() {
  const now = planNow();
  const next = examsAhead(now)[0];
  if (!next) return null;
  if (!dayPlan || dayPlan.day !== planDayKey(now) || dayPlan.next !== next.id) newPlan();
  const items = dayPlan.items.map((it) => {
    const g = COURSES[it.code] && courseWeeks(it.code).find((w) => w.week === it.week);
    const step = g && weekSteps(g).find((s) => s.key === it.key);
    return step ? { ...it, g, step, done: stepDone(g, it.key) } : null;
  }).filter(Boolean);
  return { next, items, done: items.filter((it) => it.done).length };
}

const sameStep = (a) => (b) => a.code === b.code && a.week === b.week && a.key === b.key;

// The days after today, up to the last exam, and what each one gets if today's plan
// is finished: the same maths, one day at a time. An exam day gets nothing.
function planAhead() {
  const today = planNow();
  const list = finalsList();
  const plan = todaysPlan();
  if (!plan) return [];
  let left = examsAhead(today).flatMap((f) => stepsLeft(f.code)).filter((s) => !plan.items.some(sameStep(s)));
  return Array.from({ length: fxDayGap(today, list[list.length - 1].from) }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1);
    const exam = list.find((f) => fxDayGap(date, f.from) === 0) || null;
    const items = exam ? [] : left.slice(0, Math.min(planPace(date, left).perDay, PLAN_MAX));
    left = left.slice(items.length).filter((s) => !exam || s.code !== exam.code);
    return { date, exam, items };
  });
}

/* ---------- What the student sees ---------- */

function planWhy(plan) {
  const now = planNow();
  const pace = planPace(now);
  const left = stepsLeft(plan.next.code).length;
  if (!pace.exam) return '';
  if (pace.perDay > PLAN_MAX) return `فاضل ${arSteps(stepsLeft(pace.exam.code).length)} على ${pace.exam.code} والوقت قليل. ابدأ بدول.`;
  if (pace.exam.id === plan.next.id) return `فاضل ${arSteps(left)} على ${plan.next.code}، قدامهم ${arDays(fxDayGap(now, plan.next.from))}.`;
  const list = finalsList();
  const before = list[list.findIndex((f) => f.id === pace.exam.id) - 1];
  const free = fxStudyDays(before, pace.exam);
  const tight = free <= 1 ? `، قبله ${free ? arDays(free) : 'مفيش يوم'} فاضي بس` : '';
  return left
    ? `كده تخلص ${plan.next.code} بدري وتلحق ${pace.exam.code}${tight}.`
    : `كده تلحق ${pace.exam.code}${tight}.`;
}

// One tap instead of ticking every week that is already behind you
function planAskHtml(code) {
  const phone = !deskMq.matches;   // the computer has a line for it, over the plan
  const chip = (n, text, cls, label) => `<button type="button" class="${cls}" data-upto="${n}" data-code="${escHtml(code)}"${label ? ` aria-label="${label}"` : ''}>${text}</button>`;
  return `
    <div class="pl-ask">
      <div class="pl-q"><span><b>Where are you in ${escHtml(shortName(code))}?</b><small dir="rtl">${phone ? 'آخر أسبوع خلصته' : 'دوس على آخر أسبوع خلصته'}</small></span>${phone ? '' : chip(0, 'Not started', 'pl-link')}</div>
      <div class="pl-nums">${phone ? chip(0, 'None', 'pl-num', 'Not started') : ''}${courseWeeks(code).map((g) => weekNum(g.week)).map((n) => chip(n, n, 'pl-num', `Week ${n}`)).join('')}</div>
    </div>`;
}

function planRowHtml(it, many) {
  if (deskMq.matches) return planRowWideHtml(it, many);
  const { g, step } = it;
  const text = `
    <span class="pl-t"><b>${many ? `<i class="pl-code" style="--c:${courseOf(it.code).hex}">${escHtml(shortName(it.code))}</i>` : ''}Week ${weekNum(g.week)} · ${step.kind}</b><small dir="auto">${escHtml(step.title)}</small></span>
    ${icon(step.main ? 'out' : 'chevron')}`;
  return `
    <li class="pl-row ${it.done ? 'is-done' : ''}">
      ${tickHtml(g, it.key, `Week ${weekNum(g.week)} ${step.kind} done`)}
      ${step.main ? `<a class="pl-main" ${linkAttrs(step.main.url)}>${text}</a>` : `<button type="button" class="pl-main" data-course="${escHtml(it.code)}">${text}</button>`}
    </li>`;
}

function planCardHtml() {
  const real = new Date();
  const sitting = finalsList().find((f) => f.to > real && fxDayGap(planNow(), f.from) <= 0);
  if (sitting) {
    return `
      <section class="pl" id="planCard">
        <h3 class="grp-h">Exam day</h3>
        <div class="grp-card">
          <p class="pl-msg" dir="rtl"><b>النهارده امتحان <bdi>${escHtml(sitting.code)}</bdi>.</b> بص على الملخصات بس، ومتفتحش حاجة جديدة. بالتوفيق!</p>
        </div>
      </section>`;
  }
  const plan = todaysPlan();
  if (!plan) return '';

  const code = plan.next.code;
  const codes = [...new Set([code, ...plan.items.map((it) => it.code)])];
  const ask = planEdit ? code : codes.find((c) => !planAsked[c] && courseWeeks(c).length && !courseProgress(c).done);
  const total = plan.items.length;
  const finished = total > 0 && plan.done === total;
  const ready = courseProgress(code).total > 0 && !stepsLeft(code).length;
  const more = examsAhead(planNow()).some((f) => stepsLeft(f.code).some((s) => !dayPlan.items.some(sameStep(s))));

  const wide = deskMq.matches;   // the reason and Edit are beside the title there
  let foot = '', why = '';
  if (finished) {
    foot = `
      <div class="pl-foot is-done" dir="rtl"><p><b>خلصت خطة النهارده.</b> ${more ? 'عندك وقت؟ زوّد شوية، أو ارتاح.' : 'مفيش حاجة تانية فاضلة على الموقع.'}</p>
        ${more ? '<button type="button" class="cx-chip is-main" data-planmore><span>Add more</span></button>' : ''}</div>`;
  } else if (total) {
    why = `<p>${escHtml(planWhy(plan))}</p>${ask && !planEdit ? '' : planUndo ? '<button type="button" class="pl-link" data-planundo>Undo</button>' : `<button type="button" class="pl-link" data-planedit>${planEdit ? 'Cancel' : 'Edit'}</button>`}`;
    if (!wide) foot = `<div class="pl-foot" dir="rtl">${why}</div>`;
  }

  return `
    <section class="pl" id="planCard" style="--c:${courseOf(code).hex}">
      <h3 class="grp-h">Today’s plan${total ? `<span>${plan.done}/${total}</span>` : ''}</h3>
      ${wide && why ? `<div class="pl-why" dir="rtl">${why}</div>` : ''}
      <div class="grp-card">
        ${ask ? planAskHtml(ask) : ''}
        ${ready ? rowHtml({ icon: 'check', color: '#34C759', title: `Review ${escHtml(code)}`, sub: 'كل الأسابيع خلصت. راجع الملخصات والامتحانات القديمة', onclick: `openCourse('${escHtml(code)}')` }) : ''}
        ${total ? `<ul class="pl-list">${plan.items.map((it) => planRowHtml(it, codes.length > 1)).join('')}</ul>`
          : ready ? '' : `<p class="pl-msg" dir="rtl">لسه مفيش أسابيع مضافة. افتح صفحة المادة تلاقي الفولدر.</p>`}
        ${foot}
      </div>
    </section>`;
}

// Redraw the plan if anything in it changed, keeping the keyboard where it was
function drawPlan() {
  const st = finalsState();
  if (todayNext !== (st.next && st.next.id)) { if (document.querySelector('.fx-today')) renderFinalsToday(); return; }   // an exam just ended
  if (deskMq.matches) drawIn(document.getElementById('planNext'), nextDaysHtml());
  const card = document.getElementById('planCard');
  const html = card ? planCardHtml() : '';
  if (!card || html === card.drawn) return;
  const at = document.activeElement && document.activeElement.closest('#planCard [data-tick]');
  card.outerHTML = html;
  document.getElementById('planCard').drawn = html;
  if (!at) return;
  const same = [...document.querySelectorAll('#planCard [data-tick]')].find((b) => ['tick', 'week', 'code'].every((k) => b.dataset[k] === at.dataset[k]));
  if (same) same.focus({ preventScroll: true });
}

function refreshPlan() {
  updateWeekWork();
  if (activeView === 'day' && finalsTakeover()) renderTodayDeck();   // the exam card over it has a bar of its own
}

document.addEventListener('click', (e) => {
  const upto = e.target.closest('[data-upto]');
  if (upto) {
    triggerHaptic('light');
    const { code } = upto.dataset;
    planUndo = Number(upto.dataset.upto) ? { code, ticks: JSON.stringify(guideProgress) } : null;
    courseWeeks(code).filter((g) => weekNum(g.week) <= Number(upto.dataset.upto)).forEach((g) => setWeekDone(g));
    planAsked[code] = 1;
    localStorage.setItem('cufe_plan_asked', JSON.stringify(planAsked));
    planEdit = false;
    newPlan();
    refreshPlan();
  } else if (e.target.closest('[data-planedit]')) {
    planEdit = !planEdit;
    refreshPlan();
  } else if (planUndo && e.target.closest('[data-planundo]')) {
    guideProgress = JSON.parse(planUndo.ticks);
    localStorage.setItem('cufe_guide_progress', planUndo.ticks);
    delete planAsked[planUndo.code];
    localStorage.setItem('cufe_plan_asked', JSON.stringify(planAsked));
    planUndo = null;
    newPlan();
    refreshPlan();
  } else if (e.target.closest('[data-planmore]')) {
    triggerHaptic('light');
    const extra = examsAhead(planNow()).flatMap((f) => stepsLeft(f.code)).filter((s) => !dayPlan.items.some(sameStep(s))).slice(0, 2);
    savePlan({ ...dayPlan, items: [...dayPlan.items, ...extra] });
    refreshPlan();
  }
});
