/* ==========================================================================
   Tasks: what is coming (#tasks), and one page per quiz or assignment
   (#quiz/epe-quiz-1): when and where, what to know, what to revise, files.
   The finals are one line here: they have a screen of their own.
   Loads after finals.js and course.js; nothing here runs until the app boots.
   ========================================================================== */

const realTasks = () => getAllCombinedTasks().filter((t) => !t.isFinal);
const taskIsOver = (t) => !!(t.isDone || (t.countdown && t.countdown.isPassed));
const taskKind = (t) => String(t.type || 'Quiz').replace(/\s*\(.*\)\s*$/, '');
// "Quiz 2 — Marketing (Chapter 2)" → the name for the title, the topic for the card under it
function taskName(t) {
  const [name, ...rest] = plainTitle(t.title).split(/\s+[—–]\s+/);
  return { name, topic: plainTitle(t.content || rest.join(' — ')) };
}
function taskDue(t) {
  const d = new Date(t.dueDate || t.deadline || t.start || '');
  return isNaN(d) ? null : d;
}

function updateTaskBadge() {
  const n = realTasks().filter((t) => !taskIsOver(t)).length;
  document.querySelectorAll('.js-task-badge').forEach((b) => { b.textContent = n; b.hidden = !n; });
}

/* ---------- The list ---------- */

function taskRowHtml(t) {
  const d = taskDue(t);
  const over = taskIsOver(t);
  const days = d && !over ? fxDayGap(new Date(), d) : null;
  const when = days === null ? '' : days <= 0 ? 'Today' : days === 1 ? 'Tomorrow' : `${days} days`;
  return `
    <li class="${over ? 'is-done' : ''}" style="--c:${courseOf(t.code).hex}">
      <button type="button" data-task-open="${escHtml(t.id)}">
        ${d ? fxDateBlock(d) : ''}
        <span class="row-t"><span dir="auto">${escHtml(plainTitle(t.title))}</span><small>${[shortName(t.code), over || !d ? '' : fxClock(d)].filter(Boolean).map(escHtml).join(' · ')}</small></span>
        <span class="row-end">${when ? `<em class="tk-when ${days <= 2 ? 'is-soon' : ''}">${when}</em>` : t.isDone ? icon('check') : ''}${icon('chevron', 'chev')}</span>
      </button>
    </li>`;
}

// What is coming, soonest first, and what is over, newest first
function taskLists() {
  const at = (t) => (taskDue(t) || new Date(0)).getTime();
  const all = realTasks().sort((a, b) => at(a) - at(b));
  return { coming: all.filter((t) => !taskIsOver(t)), past: all.filter(taskIsOver).reverse() };
}

function renderTasksScreen() {
  const box = document.getElementById('viewContainer');
  if (!box) return;
  const { coming, past } = taskLists();
  if (deskMq.matches) return renderTasksWide(coming[0] || past[0]);
  const st = finalsState();
  const left = st.list.filter((f) => f.to > new Date()).length;
  const finals = st.next && ['soon', 'exams'].includes(st.phase) ? `
    <div class="grp-card">${rowHtml({ icon: 'exam', color: '#FF2D55', title: 'Finals', sub: `فاضل ${arCount(left, 'امتحان واحد', 'امتحانين', 'امتحانات', 'امتحان')}. الجاي <bdi>${escHtml(st.next.code)}</bdi>، ${FX_AR_DAYS[st.next.from.getDay()]} ${st.next.from.getDate()}/${st.next.from.getMonth() + 1}`, onclick: "setView('finals')" })}</div>` : '';

  box.innerHTML = `
    <div class="tk">
      ${finals}
      ${coming.length ? `
        <section><h3 class="grp-h">Coming up</h3><ol class="grp-card fx-mini">${coming.map(taskRowHtml).join('')}</ol></section>`
      : `<p class="tk-none">${icon('check')}Nothing due</p>`}
      ${past.length ? `
        <section class="grp-card">
          <details class="cx-panel" ${coming.length ? '' : 'open'}>
            <summary class="row">
              <span class="row-ic" style="--ic:#8E8E93">${icon('archive')}</span>
              <span class="row-t"><span>Past</span><small>${plural(past.length, 'quiz and assignment').replace('quiz and assignments', 'quizzes and assignments')}, with their files</small></span>
              <span class="row-end">${icon('chevron', 'chev')}</span>
            </summary>
            <ol class="fx-mini tk-past">${past.map(taskRowHtml).join('')}</ol>
          </details>
        </section>` : ''}
    </div>`;
}

/* ---------- One quiz or assignment ---------- */

// Its revision list: [{ label, items: [{ id, title, links }] }]
function taskParts(t) {
  const link = (url, label, ic) => (url && !/^javascript:/i.test(url) ? [{ url, label, icon: ic }] : []);   // those open the test bank: a row of its own
  const part = (label, list, links) => ({ label, items: (list || []).map((x) => ({ id: x.id, title: plainTitle(x.title).replace(/^\d+\.\s+/, ''), links: uniqueLinks(links(x)) })) });
  const work = /assignment/i.test(t.type || '');
  return [
    part('Lectures', t.lectures, (l) => link(l.slides, 'Slides', 'slides')),
    part(work ? 'The assignment' : 'Sheets', t.sheets, (s) => [...link(s.pdf, work ? 'File' : 'Sheet', 'pencil'), ...link(s.sol, 'Solution', 'check')]),
    part('Practice', t.practice, (p) => link(p.url, /drive\.google/.test(p.url) ? 'Open file' : 'Watch', /drive\.google/.test(p.url) ? 'doc' : 'play')),
    part('Rules and tips', t.formula, (f) => link(f.url, 'Open', 'book'))
  ].filter((p) => p.items.length);
}

const taskTicks = (id) => quizChecklistState[id] || {};

function getQuizProgressById(id) {
  const t = getAllCombinedTasks().find((x) => x.id === id);
  if (!t) return { done: 0, total: 0, pct: 0 };
  if (t.isFinal) return courseProgress(t.code);
  const ids = taskParts(t).flatMap((p) => p.items.map((i) => i.id));
  const done = ids.filter((i) => taskTicks(id)[i]).length;
  return { done, total: ids.length, pct: ids.length ? Math.round((done / ids.length) * 100) : 0 };
}

function taskHeroHtml(t, still) {
  const c = courseOf(t.code);
  const d = taskDue(t);
  const p = getQuizProgressById(t.id);
  const now = new Date();
  const days = d ? fxDayGap(now, d) : null;
  const wait = days === 0 ? fmtWait(Math.max(1, Math.ceil((d - now) / 60000))) : null;
  return `
    <article class="now-card fx-hero cx-hero ${still ? 'is-still' : ''}" id="tkHero" style="--c:${c.hex}">
      <div class="now-top"><span class="now-pill">${escHtml(taskKind(t))}</span>${d ? `<span class="now-time">${fxDate(d)} · ${fxClock(d)}</span>` : ''}</div>
      <div class="now-main">
        <div class="now-text"><h2 class="now-name" dir="auto">${escHtml(taskName(t).topic || c.name)}</h2></div>
        ${d ? `<div class="now-big"><b>${wait ? wait.n : days}</b><span>${wait ? wait.u : days === 1 ? 'day' : 'days'}</span></div>` : ''}
      </div>
      ${p.total ? `<div class="now-bar" role="progressbar" aria-label="Revised" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p.pct}%"></i></div><p class="cx-pace">${p.done} of ${p.total} revised</p>` : ''}
      <div class="now-actions">
        <button type="button" class="now-room now-cta" data-task-finish="${escHtml(t.id)}">${icon('check')}<span>${/assignment|take-home/i.test(t.type || '') ? 'I handed it in' : 'I’m done with it'}</span></button>
        ${t.room ? `<button type="button" class="now-ghost" data-room="${escHtml(t.room)}" onclick="showRoomDetails(this.dataset.room)">${icon('pin')}<span dir="auto">${escHtml(t.room)}</span></button>` : ''}
      </div>
    </article>`;
}

const taskFact = (ic, text, small) => `<div class="row is-plain"><span class="row-ic" style="--ic:#8E8E93">${icon(ic)}</span><span class="row-t"><span dir="auto">${escHtml(text)}</span>${small ? `<small>${small}</small>` : ''}</span></div>`;

function taskPartsHtml(t, parts) {
  return parts.map((p) => `
    <div class="tk-part"><h4>${p.label}</h4>${p.items.map((i) => {
      const on = !!taskTicks(t.id)[i.id];
      return `
      <div class="cx-step ${on ? 'is-done' : ''}">
        <button type="button" class="cx-tick ${on ? 'is-on' : ''}" role="checkbox" aria-checked="${on}" aria-label="${escHtml(i.title)}" data-task-tick="${escHtml(i.id)}" data-task="${escHtml(t.id)}"><i>${icon('check')}</i></button>
        <div class="cx-sb"><p class="tk-item" dir="auto">${escHtml(i.title)}</p>${i.links.length ? `<div class="cx-chips">${i.links.map((l, n) => chipHtml(l, n === 0)).join('')}</div>` : ''}</div>
      </div>`;
    }).join('')}</div>`).join('');
}

const taskKnowHtml = (t) => (t.instructions || []).flatMap(textLines).map((l) => `<li dir="${dirOf(l)}">${escHtml(plainTitle(l))}</li>`).join('');

function taskFilesHtml(t, parts) {
  const seen = new Set(parts.flatMap((p) => p.items.flatMap((i) => i.links.map((l) => linkId(l.url)))));
  const folder = /\/folders\//.test(t.submissionUrl || '');
  const files = uniqueLinks([
    { url: t.submissionUrl, title: folder ? 'Folder' : /assignment/i.test(t.type || '') ? 'Assignment file' : 'Official page', icon: folder ? 'folder' : 'doc' },
    { url: t.solutionUrl, title: 'Solution', icon: 'check' }
  ], seen);
  const chapter = t.code === 'GEN G119' && isQuizTask(t) ? Number((/quiz-(\d)/.exec(t.id) || [])[1]) || 'all' : null;
  return `
    ${chapter ? rowHtml({ icon: 'target', color: '#FF2D55', title: 'Test bank', sub: chapter === 'all' ? 'كل الأسئلة بالشرح' : `أسئلة شابتر ${chapter} بالشرح`, onclick: `openMarketingQuizArenaModal(null, ${chapter === 'all' ? "'all'" : chapter})` }) : ''}
    ${files.map((l) => linkRow(l, l.icon, l.icon === 'check' ? '#34C759' : 'var(--accent)')).join('')}
    ${rowHtml({ icon: 'study', color: courseOf(t.code).hex, title: 'Course page', sub: 'المحاضرات والشيتات والفيديوهات', onclick: `openCourse('${escHtml(t.code)}')` })}`;
}

function renderTaskPage(id) {
  const box = document.getElementById('viewContainer');
  const t = realTasks().find((x) => x.id === id);
  if (!box) return;
  if (deskMq.matches) return renderTasksWide(t);
  if (!t) { box.innerHTML = `<div class="tk-clear">${icon('tasks')}<b>Not here any more</b></div>`; return; }
  const d = taskDue(t);
  const over = taskIsOver(t);
  const parts = taskParts(t);
  const know = taskKnowHtml(t);

  box.innerHTML = `
    <div class="cx" style="--c:${courseOf(t.code).hex}">
      <div class="cx-main">
        <div class="cx-a">${over ? `
          <div class="grp-card">
            ${d ? taskFact('calendar', `${fxDate(d)} · ${fxClock(d)}`, t.isDone ? 'Done' : 'This one is over') : ''}
            ${t.room ? taskFact('pin', t.room, 'Room') : ''}
            ${t.isDone && !(t.countdown && t.countdown.isPassed) ? `<button type="button" class="row" data-task-finish="${escHtml(t.id)}"><span class="row-ic" style="--ic:#FF9500">${icon('tasks')}</span><span class="row-t"><span>Not done after all</span><small>رجّعها للقايمة</small></span></button>` : ''}
          </div>` : taskHeroHtml(t)}</div>
        ${parts.length ? `
          <section class="cx-c">
            <h3 class="grp-h">${over ? 'What it covered' : 'Revise'}</h3>
            <div class="grp-card tk-list">${taskPartsHtml(t, parts)}</div>
          </section>` : ''}
      </div>
      <div class="cx-side">
        ${know ? `<section class="cx-b"><h3 class="grp-h">Good to know</h3><div class="grp-card pad cx-tips"><ul class="cx-notes">${know}</ul><button type="button" class="cx-more" data-more>Read all</button></div></section>` : ''}
        <section class="cx-d"><h3 class="grp-h">Files</h3><div class="grp-card">${taskFilesHtml(t, parts)}</div></section>
      </div>
    </div>`;
  foldTips(box);
}

/* ---------- Getting there ---------- */

// A final is prepared on its course page
function openTask(id) {
  const final = finalsList().find((f) => f.id === id);
  if (final) return openCourse(final.code);
  closeLayers();
  if (!realTasks().some((t) => t.id === id)) return setView('tasks');
  activeQuizGuideId = id;
  setView('quiz-guide');
}

// Names the dashboard's notices and older links still call
function openQuizPreparationGuide(id) { openTask(id); }
function openQuizPrepGuide(id) { openTask(id); }
function openQuizGuide(id) { openTask(id); }
function openOfficialExamModal(id) { openTask(id); }

function finishTask(id) {
  triggerHaptic('heavy');
  const had = completedTasks.includes(id);
  completedTasks = had ? completedTasks.filter((x) => x !== id) : [...completedTasks, id];
  localStorage.setItem('cufe_completed_tasks', JSON.stringify(completedTasks));
  if (!had && typeof confetti === 'function') confetti({ particleCount: 70, spread: 75, origin: { y: 0.6 } });
  render();
}

function tickTask(btn) {
  triggerHaptic('light');
  const { task, taskTick } = btn.dataset;
  const ticks = quizChecklistState[task] = { ...taskTicks(task) };
  if (ticks[taskTick]) delete ticks[taskTick]; else ticks[taskTick] = 1;
  localStorage.setItem('cufe_quiz_checklists', JSON.stringify(quizChecklistState));
  const on = !!ticks[taskTick];
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-checked', String(on));
  btn.closest('.cx-step').classList.toggle('is-done', on);
  const hero = document.getElementById('tkHero');
  const t = realTasks().find((x) => x.id === task);
  if (hero && t) hero.outerHTML = deskMq.matches ? taskTopHtml(t) : taskHeroHtml(t, true);
}

document.addEventListener('click', (e) => {
  const open = e.target.closest('[data-task-open]');
  if (open) return openTask(open.dataset.taskOpen);
  const finish = e.target.closest('[data-task-finish]');
  if (finish) return finishTask(finish.dataset.taskFinish);
  const tick = e.target.closest('[data-task-tick]');
  if (tick) tickTask(tick);
});
