/* ==========================================================================
   Marketing test bank simulator (GEN G119, chapters 1–6).
   Questions: window.marketingQuiz1Questions … 6Questions, brought in by
   loadTestBank() when a test opens. Loads after app.js; the openMarketing…Modal names at the bottom
   are what the rest of the site calls. Progress stays in this browser.
   vault.js (3 taps on the course code) runs its own question sets through
   openStudySet, and each of its questions carries its own `uid`. Its group
   chooses when those are marked: as each is picked, or once handed in.
   ========================================================================== */
(() => {
  const STORE = 'cufe_testbank_v1';   // { a: { "chapter:id": chosen option }, f: { "chapter:id": 1 } }
  const FINAL = 'cufe_testbank_final_v1';   // the final in progress, so a reload doesn't lose two hours
  const CHAPTERS = { 1: 'Customer value', 2: 'Marketing strategy', 3: 'Marketing environment', 4: 'Information and insights', 5: 'Consumer behavior', 6: 'Decisions and entrepreneurship' };
  const NUMBERS = Object.keys(CHAPTERS).map(Number);
  const EXAM_ALL = { perChapter: 20, seconds: 7200, marks: 40, warn: 600, crit: 180 };   // the final: 120 questions in 2 hours
  const EXAM_ONE = { count: 20, seconds: 300, marks: 10, warn: 100, crit: 45 };
  const ICONS = {
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    flag: '<path d="M5 21V4.5M5 4.5c2-1.3 4.5-1.3 7 0s5 1.3 7 0v9c-2 1.3-4.5 1.3-7 0s-5-1.3-7 0"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    book: '<path d="M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2z"/><path d="M22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7z"/>',
    timer: '<circle cx="12" cy="13.5" r="8"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5"/>',
    retry: '<path d="M3.5 12a8.5 8.5 0 1 0 2.7-6.2L3.5 8"/><path d="M3.5 3.5V8H8"/>',
    wrong: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>'
  };

  const icon = (name, size = 20, width = 1.9) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ar = (text) => `<span dir="rtl" lang="ar">${text}</span>`;
  // Why the keyed answer is right, shown under a wrong one. `slide` is the page in the chapter's slides file.
  const why = (q) => {
    const text = String(q.explanation || '').trim();
    if (!text) return '';
    const page = Number(q.slide) > 0 ? `<small>صفحة ${Number(q.slide)} في سلايدات الشابتر</small>` : '';
    return `<div class="tb-why" dir="rtl" lang="ar"><b>ليه؟</b><p>${esc(text)}</p>${page}</div>`;
  };
  const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
  const two = (n) => String(n).padStart(2, '0');
  const clockText = (s) => (s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}` : `${two(Math.floor(s / 60))}:${two(s % 60)}`);
  const buzz = (kind) => { if (typeof triggerHaptic === 'function') triggerHaptic(kind); };
  const reviewLine = (n) => (n === 1 ? 'راجع الغلطة الوحيدة' : n === 2 ? 'راجع الغلطتين' : `راجع الـ ${n} ${n <= 10 ? 'غلطات' : 'غلطة'}`);
  const leftLine = (n) => (n === 1 ? 'فاضل سؤال واحد من غير إجابة' : n === 2 ? 'فاضل سؤالين من غير إجابة' : `فاضل ${n} ${n <= 10 ? 'أسئلة' : 'سؤال'} من غير إجابة`);
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  const toScope = (c) => (c === 'all' || c === 'midterm' ? 'all' : NUMBERS.includes(Number(c)) ? Number(c) : 4);
  const chapterPool = (n) => window[`marketingQuiz${n}Questions`] || [];

  // The questions are heavier than the rest of the site, so they wait until a test
  // needs them: from the dashboard, or the copy in the site if that fails.
  const bankIn = () => chapterPool(1).length > 0;
  const addScript = (src) => new Promise((done, failed) => {
    const el = document.createElement('script');
    el.src = src;
    el.onload = () => { el.remove(); (bankIn() ? done : failed)(); };
    el.onerror = () => { el.remove(); failed(); };
    document.head.appendChild(el);
  });
  let bankComing = null;
  let tries = 0;
  function loadBank() {
    if (bankIn()) return Promise.resolve();
    if (!bankComing) {
      const again = tries ? `&try=${tries}` : '';   // the browser answers the same address with the same failure
      tries++;
      bankComing = addScript(`/api/questions.js?bank${again}`).catch(() => addScript(`./questions.js?v=1${again}`)).finally(() => { bankComing = null; });
    }
    return bankComing;
  }

  const pool = (scope) => (scope === 'all' ? NUMBERS.flatMap(chapterPool) : chapterPool(scope));
  const examSize = (scope) => (scope === 'all'
    ? NUMBERS.reduce((n, c) => n + Math.min(EXAM_ALL.perChapter, chapterPool(c).length), 0)
    : Math.min(EXAM_ONE.count, chapterPool(scope).length));
  const scopeName = () => (tb.scope === 'all' ? 'All chapters' : `Chapter ${tb.scope}`);

  /* ---------- saved progress ---------- */
  let store = { a: {}, f: {} };
  let unsaved = false;   // the browser refused the last write, so memory holds the only copy
  function load() {
    if (unsaved) return;
    let v;
    try { v = JSON.parse(localStorage.getItem(STORE)); } catch (e) { return; }
    store = { a: (v && v.a) || {}, f: (v && v.f) || {} };
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(store)); unsaved = false; } catch (e) { unsaved = true; }
  }
  // Question ids restart in every chapter, so the key carries the chapter too.
  function key(q) {
    if (q.uid) return q.uid;
    if (q.id != null) return `${q.chapter}:${q.id}`;
    let h = 0;
    for (const c of String(q.question)) h = (h * 31 + c.charCodeAt(0)) | 0;
    return `${q.chapter}:h${h}`;
  }
  const saved = (q) => { const p = store.a[key(q)]; return Number.isInteger(p) && p >= 0 && p < q.options.length ? p : undefined; };
  const flagged = (q) => !!store.f[key(q)];
  function stats(list) {
    const out = { total: list.length, solved: 0, right: 0, wrong: [], flags: [], next: -1 };
    list.forEach((q, i) => {
      const p = saved(q);
      if (p === undefined) { if (out.next < 0) out.next = i; }
      else { out.solved += 1; if (p === q.answer) out.right += 1; else out.wrong.push(q); }
      if (flagged(q)) out.flags.push(q);
    });
    return out;
  }

  /* ---------- the final in progress ---------- */
  // A set from vault.js keeps its final apart from the test bank's.
  const finalKey = () => (tb.set && tb.set.store) || FINAL;
  function saveFinal() {
    const r = tb.run;
    if (!r || !r.final || r.done) return;
    const picks = r.list.map((q, k) => (r.picks[k] === undefined ? null : r.picks[k]));
    try { localStorage.setItem(finalKey(), JSON.stringify({ keys: r.list.map(key), picks, i: r.i, began: r.began, endAt: r.endAt })); } catch (e) { /* the exam runs, it just won't survive a reload */ }
  }
  function dropFinal() { try { localStorage.removeItem(finalKey()); } catch (e) { /* nothing was saved */ } }
  // The saved attempt with its questions looked up again, or null.
  function readFinal() {
    let v;
    try { v = JSON.parse(localStorage.getItem(finalKey())); } catch (e) { return null; }
    if (!v || !Array.isArray(v.keys) || !Array.isArray(v.picks) || !(v.endAt > v.began)) return null;
    const byKey = new Map(((tb.set && tb.set.pool) || pool('all')).map((q) => [key(q), q]));
    const list = [];
    const picks = [];
    v.keys.forEach((k, n) => {
      const q = byKey.get(k);
      if (!q) return;   // the team has removed this question since
      const p = v.picks[n];
      if (Number.isInteger(p) && p >= 0 && p < q.options.length) picks[list.length] = p;
      list.push(q);
    });
    return list.length ? { list, picks, i: Math.min(Math.max(0, v.i | 0), list.length - 1), began: v.began, endAt: v.endAt } : null;
  }
  const answeredIn = (picks) => picks.filter((p) => p !== undefined).length;
  // vault.js's choice for its own sets, read when a run starts.
  const instantSet = () => !!(tb.set && tb.set.instant && tb.set.instant());
  const shows = (r) => r.mode === 'practice' || !!r.instant;

  /* ---------- a quiz being answered ---------- */
  // Kept until it is handed in, so leaving it loses nothing.
  function saveDraft() {
    const r = tb.run;
    if (!r || !r.draft || r.done) return;
    const picks = {};
    r.list.forEach((q, k) => { if (r.picks[k] !== undefined) picks[key(q)] = r.picks[k]; });
    try {
      if (Object.keys(picks).length) localStorage.setItem(r.draft, JSON.stringify({ picks, i: r.i, order: r.list.map(key) }));
      else localStorage.removeItem(r.draft);
    } catch (e) { /* the quiz runs, it just won't survive a reload */ }
  }
  function readDraft(name) {
    try { return JSON.parse(localStorage.getItem(name)); } catch (e) { return null; }
  }
  function dropDraft(name) { try { localStorage.removeItem(name); } catch (e) { /* nothing was saved */ } }
  // The questions in the order saved with a draft; any added since go last.
  function inOrder(list, order) {
    if (!Array.isArray(order)) return list;
    const at = new Map(order.map((k, n) => [k, n]));
    const place = (q) => (at.has(key(q)) ? at.get(key(q)) : order.length);
    return [...list].sort((a, b) => place(a) - place(b));
  }

  /* ---------- state ---------- */
  const tb = { scope: 'all', screen: '', run: null, map: false, filter: 'wrong', again: [], shown: null, timer: 0, set: null };
  const wide = window.matchMedia('(min-width: 1024px)');
  const root = () => document.getElementById('marketingQuiz2Modal');

  function paint(html, keepScroll) {
    const el = root();
    if (!el) return;
    const had = el.contains(document.activeElement) ? document.activeElement : null;
    const again = had && had.dataset.act ? `[data-act="${had.dataset.act}"]${had.dataset.v !== undefined ? `[data-v="${had.dataset.v}"]` : ''}` : '';
    const top = keepScroll && el.querySelector('[data-scroll]') ? el.querySelector('[data-scroll]').scrollTop : 0;
    el.dataset.screen = tb.screen;
    el.innerHTML = html;
    const sc = el.querySelector('[data-scroll]');
    if (sc && top) sc.scrollTop = top;
    const target = again && [...el.querySelectorAll(again)].find((n) => n.offsetParent !== null);
    (target || el).focus({ preventScroll: true });
  }

  /* ---------- start screen ---------- */
  function row(act, ic, tone, title, sub, end, off) {
    return `<button type="button" class="tb-row" data-act="${act}"${off ? ' disabled' : ''}>
      <span class="tb-ic ${tone}">${icon(ic, 22)}</span>
      <span class="tb-row-text"><strong>${title}</strong>${sub ? `<small>${sub}</small>` : ''}</span>
      ${end}<span class="tb-chev">${icon('right', 18)}</span>
    </button>`;
  }

  function showStart() {
    if (tb.set) { closeSim(true); return; }   // a set from vault.js goes back to its own page
    stopTimer();
    const same = tb.screen === 'start';
    tb.run = null; tb.screen = 'start'; tb.map = false;
    const list = pool(tb.scope);
    const s = stats(list);
    const all = tb.scope === 'all';
    const count = examSize(tb.scope);
    const saving = readFinal();
    const over = saving && Date.now() >= saving.endAt;
    const resume = saving ? `<div class="tb-list">${row('resume', 'timer', 'flag', over ? 'Final exam: time is up' : 'Continue final exam',
      ar(`${answeredIn(saving.picks)} من ${saving.list.length} متجاوبين · ${over ? 'شوف النتيجة' : `بيخلص <bdi dir="ltr">${new Date(saving.endAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</bdi>`}`), '')}</div>` : '';
    const name = tb.scope === 'all' ? 'All chapters' : `Ch ${tb.scope} · ${CHAPTERS[tb.scope]}`;
    // On a computer the chapters are a list with their names (testbank.css)
    const chapter = (c) => {
      const x = stats(pool(c));
      return `<small>${c === 'all' ? 'All chapters' : CHAPTERS[c]}</small><em>${x.solved}/${x.total}</em>`;
    };
    const main = !s.solved ? ['practice', 'Start practice'] : s.next < 0 ? ['practice', 'Practice again'] : ['continue', `Continue · question ${s.next + 1}`];
    paint(`
      <div class="tb-top">
        <button type="button" class="tb-x" data-act="close" aria-label="Close simulator"><i>${icon('x', 18, 2.2)}</i></button>
        <button type="button" class="tb-pill" data-act="secret">GEN G119 · Marketing</button>
      </div>
      <div class="tb-scroll" data-scroll>
        <div class="tb-col">
          <h1 class="tb-title">Test Bank</h1>
          <p class="tb-sub">${ar(`بنك أسئلة الماركتنج · ${pool('all').length} سؤال من ${NUMBERS.length} شباتر`)}</p>
          ${resume}
          <div class="tb-start">
          <div class="tb-seg" role="group" aria-label="Chapter">
            ${['all', ...NUMBERS].map((c) => `<button type="button" data-act="scope" data-v="${c}" aria-pressed="${c === tb.scope}"><span>${c === 'all' ? 'All' : `Ch ${c}`}</span>${chapter(c)}</button>`).join('')}
          </div>
          <div class="tb-start-main">
          <div class="tb-card tb-progress">
            <div class="tb-progress-head"><strong>${name}</strong><span>${s.solved} of ${s.total} solved</span></div>
            <div class="tb-track"><i style="width:${percent(s.solved, s.total)}%"></i></div>
            <p>${s.solved ? `${percent(s.right, s.solved)}% correct · ${s.wrong.length} to review` : ar('لسه محلتش ولا سؤال هنا')}</p>
          </div>
          <div class="tb-list">
            ${row('practice', 'book', 'course', 'Practice', ar('كل الأسئلة · تصحيح فوري'), '')}
            ${row('exam', 'timer', 'accent', all ? 'Final exam' : 'Exam', ar(all ? `${count} سؤال · ${EXAM_ALL.perChapter} من كل شابتر · ساعتين` : `${count} سؤال عشوائي · ${EXAM_ONE.seconds / 60} دقايق`), '')}
          </div>
          <h2 class="tb-head">Review</h2>
          <div class="tb-list">
            ${row('mistakes', 'wrong', 'bad', 'My mistakes', '', `<span class="tb-badge bad">${s.wrong.length}</span>`, !s.wrong.length)}
            ${row('flagged', 'flag', 'flag', 'Flagged', '', `<span class="tb-badge flag">${s.flags.length}</span>`, !s.flags.length)}
          </div>
          </div>
          </div>
        </div>
      </div>
      <div class="tb-bottom">
        <div class="tb-col">
          <button type="button" class="tb-btn primary" data-act="${main[0]}">${main[1]}</button>
          <p class="tb-note">${ar('تقدمك بيتحفظ على الجهاز ده بس')}</p>
        </div>
      </div>`, same);
  }

  /* ---------- sessions ---------- */
  function startPractice(list, name, resume) {
    if (tb.set) { startQuiz(list, name, '', true); return; }   // a retry from a vault.js set is answered the same way
    const questions = list || pool(tb.scope);
    if (!questions.length) { showStart(); return; }
    stopTimer();
    tb.run = { mode: 'practice', name: name || scopeName(), list: questions, picks: [], i: 0, done: false };
    if (resume) {
      tb.run.picks = questions.map(saved);
      tb.run.i = Math.max(0, tb.run.picks.indexOf(undefined));
    }
    tb.map = false;
    showQuiz();
  }

  // A set from vault.js: an exam with no clock. Unless its group chose to see each
  // answer at once, nothing is marked until it is handed in. `draft` names the
  // storage it waits in. With `mix` the questions come in a new order, so that a
  // retake isn't learnt by position; one left unfinished keeps its order.
  function startQuiz(list, name, draft, mix) {
    if (!list.length) { showStart(); return; }
    stopTimer();
    const old = draft && readDraft(draft);
    const questions = old && old.picks ? inOrder(list, old.order) : mix ? shuffle(list) : list;
    tb.run = { mode: 'exam', quiz: true, instant: instantSet(), name, list: questions, picks: [], i: 0, done: false, draft: draft || '' };
    if (old && old.picks) {
      tb.run.picks = questions.map((q) => { const p = old.picks[key(q)]; return Number.isInteger(p) && p >= 0 && p < q.options.length ? p : undefined; });
      tb.run.i = Math.min(Math.max(0, old.i | 0), list.length - 1);
    }
    tb.map = false;
    showQuiz();
  }

  // All chapters is the final: the same share of every chapter, mixed together.
  // A set from vault.js makes its own questions.
  function startExam() {
    const final = tb.set ? true : tb.scope === 'all';
    const rules = tb.set ? tb.set.rules : final ? EXAM_ALL : EXAM_ONE;
    const questions = tb.set ? tb.set.make()
      : final ? shuffle(NUMBERS.flatMap((c) => shuffle(chapterPool(c)).slice(0, rules.perChapter)))
        : shuffle(pool(tb.scope)).slice(0, rules.count);
    if (!questions.length) { showStart(); return; }
    const old = final && readFinal();
    if (old && answeredIn(old.picks) && !confirm('عندك فاينل محفوظ، ولو بدأت واحد جديد هيتمسح. تبدأ جديد؟')) {
      if (tb.screen !== 'start') showStart();
      return;
    }
    stopTimer();
    const now = Date.now();
    const name = tb.set ? tb.set.name : final ? 'Final' : scopeName();
    tb.run = { mode: 'exam', final, instant: instantSet(), name, list: questions, picks: [], i: 0, done: false, rules, began: now, endAt: now + rules.seconds * 1000 };
    tb.map = false;
    saveFinal();
    showQuiz();
    tb.timer = setInterval(tick, 250);
  }

  // Carries on a saved final. The clock kept running while it was away.
  function resumeFinal() {
    const a = readFinal();
    if (!a) { dropFinal(); showStart(); return; }
    stopTimer();
    tb.scope = 'all';
    tb.run = { mode: 'exam', final: true, instant: instantSet(), name: tb.set ? tb.set.name : 'Final', list: a.list, picks: a.picks, i: a.i, done: false, rules: tb.set ? tb.set.rules : EXAM_ALL, began: a.began, endAt: a.endAt };
    tb.map = false;
    if (secondsLeft() <= 0) { submit(true); return; }
    showQuiz();
    tb.timer = setInterval(tick, 250);
  }

  const secondsLeft = () => Math.max(0, Math.ceil((tb.run.endAt - Date.now()) / 1000));
  const answeredCount = () => answeredIn(tb.run.picks);
  function stopTimer() { clearInterval(tb.timer); tb.timer = 0; }
  function clockClass(left) { return left <= tb.run.rules.crit ? ' crit' : left <= tb.run.rules.warn ? ' warn' : ''; }
  function tick() {
    const r = tb.run;
    if (!root() || !r || r.mode !== 'exam' || r.done) { stopTimer(); return; }
    const left = secondsLeft();
    root().querySelectorAll('.tb-clock').forEach((c) => {
      c.textContent = clockText(left);
      c.className = `tb-clock${clockClass(left)}`;
    });
    if (left <= 0) submit(true);
  }

  /* ---------- question screen ---------- */
  // "بصمجة": in vault.js's quizzes, the words to remember are marked in the question.
  function questionText(q) {
    const text = String(q.question);
    const on = q.hl && tb.run.quiz && tb.set && tb.set.highlight && tb.set.highlight();
    const at = on ? text.toLowerCase().indexOf(String(q.hl).toLowerCase()) : -1;
    if (at < 0) return esc(text);
    const end = at + String(q.hl).length;
    return `${esc(text.slice(0, at))}<mark class="tb-key">${esc(text.slice(at, end))}</mark>${esc(text.slice(end))}`;
  }

  function cells() {
    const r = tb.run;
    return r.list.map((q, k) => {
      const p = r.picks[k];
      let cls = 'tb-cell';
      let state = 'not answered';
      if (p !== undefined) {
        if (!shows(r)) { cls += ' done'; state = 'answered'; }
        else if (p === q.answer) { cls += ' right'; state = 'correct'; }
        else { cls += ' wrong'; state = 'wrong'; }
      }
      if (flagged(q)) { cls += ' flag'; state += ', flagged'; }
      if (k === r.i) cls += ' now';
      return `<button type="button" class="${cls}" data-act="jump" data-v="${k}" aria-label="Question ${k + 1}, ${state}">${k + 1}</button>`;
    }).join('');
  }

  function sheet() {
    const r = tb.run;
    const exam = r.mode === 'exam';
    const open = shows(r);
    const answered = answeredCount();
    const right = r.list.filter((q, k) => r.picks[k] === q.answer).length;
    const flags = r.list.filter(flagged).length;
    const left = r.list.length - answered;
    const dot = (cls, label) => `<span><i class="${cls}"></i>${label}</span>`;
    return `
      <div class="tb-veil" data-act="mapclose"></div>
      <div class="tb-sheet" role="dialog" aria-label="All questions">
        <div class="tb-grab"></div>
        <div class="tb-sheet-head"><h2>All questions</h2><button type="button" class="tb-link" data-act="mapclose">Done</button></div>
        <p class="tb-sum">${open ? `${answered} answered · ${right} correct · ${answered - right} wrong` : `${answered} answered · ${left} left`} · ${flags} flagged</p>
        <div class="tb-legend">
          ${open ? dot('right', 'Correct') + dot('wrong', 'Wrong') : dot('done', 'Answered')}
          ${dot('empty', 'Not answered')}${dot('flag', 'Flagged')}${exam ? dot('now', 'Current') : ''}
        </div>
        <div class="tb-grid">${cells()}</div>
        ${exam
          ? `${left ? `<p class="tb-hint">${ar(leftLine(left))}</p>` : ''}<button type="button" class="tb-btn primary" data-act="submit">${r.quiz ? (r.instant ? 'Finish' : 'Submit quiz') : 'Submit exam'}</button>`
          : `<button type="button" class="tb-btn fill" data-act="finish">Finish and see my score</button>`}
      </div>`;
  }

  function showQuiz() {
    const sameScreen = tb.screen === 'quiz' && tb.shown === tb.run.list[tb.run.i];
    tb.screen = 'quiz';
    const r = tb.run;
    const q = r.list[r.i];
    tb.shown = q;
    const exam = r.mode === 'exam';
    const timed = exam && !r.quiz;
    const open = shows(r);
    const done = r.quiz && r.instant ? 'Finish' : 'Submit';   // nothing is left to hand in when each answer was seen
    const pick = r.picks[r.i];
    const answered = pick !== undefined;
    const last = r.i === r.list.length - 1;
    const letters = q.type === 'tf' ? 'TF' : 'ABCDEFGH';
    const mixed = r.list.some((x) => x.chapter !== q.chapter);
    const left = timed ? secondsLeft() : 0;
    const flagOn = flagged(q);
    const position = `${r.i + 1} of ${r.list.length}`;
    const kind = q.type === 'tf' ? 'True or false' : 'Multiple choice';
    const tag = tb.set && tb.set.tag ? tb.set.tag(q) : null;   // { text, color }

    const options = q.options.map((text, k) => {
      let cls = 'tb-opt';
      let mark = '';
      if (answered && open) {
        if (k === q.answer) { cls += ' right'; mark = `<span class="tb-mark" role="img" aria-label="Correct answer">${icon('check', 20, 2.4)}</span>`; }
        else if (k === pick) { cls += ' wrong'; mark = `<span class="tb-mark" role="img" aria-label="Wrong">${icon('x', 20, 2.4)}</span>`; }
        else cls += ' dim';
      } else if (k === pick) cls += ' on';
      return `<button type="button" class="${cls}" data-act="pick" data-v="${k}" aria-pressed="${k === pick}"><b>${letters.charAt(k)}</b><span dir="auto">${esc(text)}</span>${mark}</button>`;
    }).join('');

    const feedback = open && answered
      ? `<div class="tb-feedback ${pick === q.answer ? 'right' : 'wrong'}" role="status"><strong>${pick === q.answer ? 'Correct' : 'Not quite'}</strong>${ar(pick === q.answer ? 'إجابة صحيحة' : `الإجابة الصحيحة هي (${letters.charAt(q.answer)})`)}</div>${pick === q.answer ? '' : why(q)}`
      : '';

    const flagAttrs = `data-act="flag" aria-pressed="${flagOn}" aria-label="Flag this question"`;
    const progress = exam ? percent(answeredCount(), r.list.length) : percent(r.i + 1, r.list.length);
    const clock = timed ? `<strong class="tb-clock${clockClass(left)}" role="timer">${clockText(left)}</strong>` : '';

    const side = wide.matches ? `
      <aside class="tb-side">
        <button type="button" class="tb-side-back" data-act="start">${icon('left', 20, 2.2)} ${tb.set ? 'Back' : 'Test Bank'}</button>
        <div class="tb-side-head">
          <span class="tb-pill">GEN G119</span>
          <p class="tb-side-title">${r.final ? 'Final exam' : r.quiz ? r.name : `${r.name} · ${exam ? 'Exam' : 'Practice'}`}</p>
          ${timed
            ? `<div class="tb-side-clock">${clock}<small>Time left</small></div><button type="button" class="tb-btn primary" data-act="submit">Submit exam</button>`
            : `<p class="tb-side-pos">${position}</p><div class="tb-track"><i style="width:${progress}%"></i></div>${exam ? `<button type="button" class="tb-btn primary" data-act="submit">${done}</button>` : ''}`}
        </div>
        <div class="tb-side-map">${cells()}</div>
        ${exam ? '' : '<button type="button" class="tb-btn fill" data-act="finish">Finish and see my score</button>'}
      </aside>` : '';

    paint(`
      <div class="tb-quiz ${exam ? 'exam' : 'practice'}">
        ${side}
        <div class="tb-main">
          <div class="tb-bar">
            ${exam
              ? `<span class="tb-slot"><button type="button" class="tb-x" data-act="start" aria-label="${r.quiz ? 'Back' : 'Leave the exam'}"><i>${icon('x', 18, 2.2)}</i></button></span>
                 <div class="tb-bar-mid">${timed ? `${clock}<small>Time left</small>` : `<strong>${position}</strong><small>${r.name}</small>`}</div>
                 <span class="tb-slot end"><button type="button" class="tb-link" data-act="submit">${done}</button></span>`
              : `<button type="button" class="tb-back" data-act="start" aria-label="Back">${icon('left', 24, 2.2)}</button>
                 <div class="tb-bar-mid"><strong>${position}</strong><small>${r.name} · Practice</small></div>
                 <button type="button" class="tb-flag-btn" ${flagAttrs}>${icon('flag', 21)}</button>`}
          </div>
          <div class="tb-line"><i style="width:${progress}%"></i></div>
          <div class="tb-scroll" data-scroll>
            <div class="tb-col tb-q">
              ${tag ? `<span class="tb-tag" style="--c:${esc(tag.color)}">${esc(tag.text)}</span>` : ''}
              <div class="tb-meta">
                <span>${exam ? `Question ${position} · ${kind}` : `${mixed ? `Ch ${q.chapter} · ` : ''}${kind}${q.pageRef ? ` · Book page ${esc(q.pageRef)}` : ''}`}</span>
                <button type="button" class="tb-flag-chip" ${flagAttrs}>${icon('flag', 17)} Flag</button>
              </div>
              <p class="tb-qtext" dir="auto">${questionText(q)}</p>
              <div class="tb-opts">${options}</div>
              ${feedback}
              ${exam && !open ? `<p class="tb-hint">${ar(r.quiz ? 'الإجابات بتظهر بعد ما تسلّم' : 'النتيجة بتظهر بعد ما تسلّم')}</p>` : ''}
              <div class="tb-desk-nav">
                <button type="button" class="tb-btn fill" data-act="prev"${r.i ? '' : ' disabled'}>${icon('left', 18, 2.2)} Previous</button>
                <button type="button" class="tb-btn primary" data-act="next">${last ? (timed ? 'Submit exam' : exam ? done : 'Finish') : 'Next question'} ${last ? '' : icon('right', 18, 2.2)}</button>
              </div>
              <p class="tb-keys">Keyboard: ${q.type === 'tf' ? 'T or F' : `1–${q.options.length} or A–${letters.charAt(q.options.length - 1)}`} to answer · ← → to move · M to flag · Esc to close</p>
            </div>
          </div>
          <div class="tb-foot">
            <button type="button" class="tb-sq" data-act="prev" aria-label="Previous question"${r.i ? '' : ' disabled'}>${icon('left', 22, 2.2)}</button>
            <button type="button" class="tb-sq${exam ? ' count' : ''}" data-act="map" aria-label="All questions">${icon('grid', 22)}${exam ? `<span>${r.i + 1}/${r.list.length}</span>` : ''}</button>
            <button type="button" class="tb-btn primary" data-act="next">${last ? (exam ? done : 'Finish') : exam ? 'Next' : 'Next question'}</button>
          </div>
        </div>
      </div>
      ${tb.map ? sheet() : ''}`, sameScreen);

    // Bring the current question's square into view in whichever map is showing.
    const now = root().querySelector('.tb-grid .now, .tb-side-map .now');
    if (now) {
      const box = now.parentElement;
      box.scrollTop = Math.max(0, now.offsetTop - box.offsetTop - box.clientHeight / 2);
    }
  }

  function pickOption(k) {
    const r = tb.run;
    if (!r || r.done || tb.screen !== 'quiz') return;
    const q = r.list[r.i];
    if (!(k >= 0 && k < q.options.length)) return;
    if (shows(r)) {
      if (r.picks[r.i] !== undefined) return;   // the answer has been shown: the first choice counts
      r.picks[r.i] = k;
      if (r.mode === 'practice') { store.a[key(q)] = k; save(); }
      saveFinal();
      saveDraft();
      // A quiz marked as it goes is finished with its last answer.
      if (r.draft && answeredCount() === r.list.length) { report(); dropDraft(r.draft); r.draft = ''; }
      buzz(k === q.answer ? 'light' : 'heavy');
      showQuiz();
      const fb = root().querySelector('.tb-q .tb-why') || root().querySelector('.tb-feedback');
      if (fb) fb.scrollIntoView({ block: 'nearest' });
    } else {
      r.picks[r.i] = k;
      saveFinal();
      saveDraft();
      buzz('light');
      showQuiz();
    }
  }

  function goTo(i) {
    if (!tb.run || i < 0 || i >= tb.run.list.length) return;
    tb.run.i = i;
    tb.map = false;
    saveFinal();
    saveDraft();
    showQuiz();
  }

  function next() {
    const r = tb.run;
    if (r.i < r.list.length - 1) goTo(r.i + 1);
    else if (r.mode === 'exam') submit(false);
    else finish();
  }

  function toggleFlag() {
    const q = tb.run.list[tb.run.i];
    if (flagged(q)) delete store.f[key(q)]; else store.f[key(q)] = 1;
    save();
    buzz('light');
    showQuiz();
  }

  /* ---------- finishing ---------- */
  function finish() { tb.run.done = true; showResults(true); }

  // Tells vault.js how its final or a whole quiz went.
  function report() {
    if (!tb.set || !tb.set.onResult) return;
    const r = tb.run;
    const s = score();
    const marks = r.rules ? { marks: Math.round((s.right / s.counted.length) * r.rules.marks * 10) / 10, outOf: r.rules.marks } : {};
    tb.set.onResult({ right: s.right, total: s.counted.length, answered: answeredCount(), ...marks });
  }

  function submit(timedOut) {
    const r = tb.run;
    if (!r || r.done || r.mode !== 'exam') return;
    const left = r.list.length - answeredCount();
    const ask = !r.quiz ? 'تسلّم الامتحان' : r.instant ? 'تنهي الكويز' : 'تسلّم الكويز';
    if (!timedOut && left && !confirm(`${leftLine(left)}. ${ask}؟`)) return;
    r.done = true;
    if (r.final) dropFinal();
    if (r.draft) dropDraft(r.draft);
    if (!r.quiz) {
      r.timedOut = timedOut || secondsLeft() <= 0;
      r.spent = Math.round((Math.min(Date.now(), r.endAt) - r.began) / 1000);
    }
    stopTimer();
    r.list.forEach((q, k) => { if (r.picks[k] !== undefined) store.a[key(q)] = r.picks[k]; });
    save();
    if (r.final || r.draft) report();   // not a retry of mistakes
    showResults(true);
  }

  // Exams are marked out of every question; practice out of the ones you answered.
  function score() {
    const r = tb.run;
    const exam = r.mode === 'exam';
    const counted = r.list.map((q, k) => ({ q, pick: r.picks[k], n: k + 1 })).filter((it) => exam || it.pick !== undefined);
    const right = counted.filter((it) => it.pick === it.q.answer).length;
    return { exam, counted, right, missed: counted.filter((it) => it.pick !== it.q.answer), skipped: r.list.length - answeredCount(), pct: percent(right, counted.length) };
  }

  function topBar(left, title) {
    return `<div class="tb-top">${left}<h1 class="tb-top-title">${title}</h1><span class="tb-space"></span></div>`;
  }

  function showResults(first) {
    tb.screen = 'results'; tb.map = false;
    const r = tb.run;
    const s = score();
    const title = s.pct >= 95 ? 'Outstanding' : s.pct >= 80 ? 'Great work' : s.pct >= 60 ? 'Good work' : 'Keep going';
    const tone = s.pct >= 80 ? 'ok' : s.pct >= 60 ? 'accent' : 'flag';
    const marks = r.rules ? Math.round((s.right / s.counted.length) * r.rules.marks * 10) / 10 : 0;
    const advice = !s.counted.length ? 'لسه محلتش ولا سؤال في الجولة دي' : s.missed.length ? reviewLine(s.missed.length) : 'كله صح';
    const ring = 2 * Math.PI * 74;
    const tile = (value, label, cls) => `<div class="tb-card tb-tile"><strong class="${cls}">${value}</strong><small>${label}</small></div>`;
    const chapters = NUMBERS.map((c) => {
      const mine = s.counted.filter((it) => it.q.chapter === c);
      return mine.length ? { c, pct: percent(mine.filter((it) => it.pick === it.q.answer).length, mine.length) } : null;
    }).filter(Boolean);
    const again = r.rules
      ? '<button type="button" class="tb-btn" data-act="exam">New exam</button>'
      : `<button type="button" class="tb-btn" data-act="start">${tb.set ? 'Back' : 'Back to Test Bank'}</button>`;

    paint(`
      ${topBar(`<button type="button" class="tb-x" data-act="start" aria-label="Close results"><i>${icon('x', 18, 2.2)}</i></button>`, s.exam ? 'Results' : 'Practice summary')}
      <div class="tb-scroll" data-scroll>
        <div class="tb-col tb-results">
          ${r.timedOut ? `<div class="tb-alert" role="alert">${ar('الوقت خلص والامتحان اتسلّم لوحده')}</div>` : ''}
          <div class="tb-ring ${tone}">
            <svg width="168" height="168" viewBox="0 0 168 168" aria-hidden="true">
              <circle cx="84" cy="84" r="74"></circle>
              ${s.pct ? `<circle class="value" cx="84" cy="84" r="74" stroke-dasharray="${ring}" stroke-dashoffset="${ring * (1 - s.pct / 100)}" transform="rotate(-90 84 84)"></circle>` : ''}
            </svg>
            <div><strong>${s.pct}%</strong><small>${s.right} of ${s.counted.length}</small></div>
          </div>
          <div class="tb-verdict">
            <h2>${title}</h2>
            <p>${ar(`${r.rules ? `الدرجة التقديرية ${marks} من ${r.rules.marks} · ` : ''}${advice}`)}</p>
          </div>
          <div class="tb-tiles">
            ${tile(s.right, 'Correct', 'ok')}
            ${tile(s.counted.length - s.right - (r.quiz ? s.skipped : 0), 'Wrong', 'bad')}
            ${r.rules ? tile(clockText(r.spent), 'Time', '') : tile(s.skipped, 'Skipped', '')}
          </div>
          ${chapters.length > 1 ? `
            <div class="tb-card tb-chapters">
              <h3>By chapter</h3>
              ${chapters.map((x) => `<div><span>Ch ${x.c}</span><span class="tb-track"><i style="width:${x.pct}%"></i></span><span>${x.pct}%</span></div>`).join('')}
            </div>` : ''}
        </div>
      </div>
      <div class="tb-bottom">
        <div class="tb-col tb-actions">
          ${s.missed.length ? `<button type="button" class="tb-btn primary" data-act="retry">${icon('retry', 19)} ${tb.set ? 'Redo' : 'Practice'} my ${s.missed.length === 1 ? 'mistake' : `${s.missed.length} mistakes`}</button>` : ''}
          ${s.counted.length ? '<button type="button" class="tb-btn fill" data-act="review">Review all answers</button>' : ''}
          ${again}
        </div>
      </div>`);

    if (first && s.pct >= 85 && s.counted.length >= 10 && typeof confetti === 'function') {
      confetti({ particleCount: 110, spread: 90, origin: { y: 0.5 }, zIndex: 100050 });
    }
  }

  // kind 'run': the answers of the finished session. kind 'mistakes': saved wrong answers in this chapter.
  function showReview(kind) {
    tb.screen = 'review'; tb.map = false;
    const all = kind === 'run'
      ? score().counted
      : pool(tb.scope).map((q, k) => ({ q, pick: saved(q), n: k + 1 })).filter((it) => it.pick !== undefined && it.pick !== it.q.answer);
    const wrong = all.filter((it) => it.pick !== it.q.answer);
    const shown = kind === 'run' && tb.filter === 'all' ? all : wrong;
    tb.again = wrong.map((it) => it.q);

    const answer = (it, k, good, label) => `
      <div class="tb-ans ${good ? 'right' : 'wrong'}">
        ${icon(good ? 'check' : 'x', 17, 2.4)}
        <span><small>${label}</small>${k === undefined ? '' : `<span dir="auto">${it.q.type === 'tf' ? '' : `${'ABCDEFGH'.charAt(k)}. `}${esc(it.q.options[k])}</span>`}</span>
      </div>`;
    const items = shown.map((it) => `
      <article class="tb-card tb-item">
        <p class="tb-item-meta">Question ${it.n} · Chapter ${it.q.chapter}${it.q.pageRef ? ` · page ${esc(it.q.pageRef)}` : ''}</p>
        <p class="tb-item-q" dir="auto">${esc(it.q.question)}</p>
        ${it.pick === it.q.answer ? '' : answer(it, it.pick, false, it.pick === undefined ? 'No answer' : 'Your answer')}
        ${answer(it, it.q.answer, true, 'Correct answer')}
        ${it.pick === it.q.answer ? '' : why(it.q)}
      </article>`).join('');

    paint(`
      ${topBar(`<button type="button" class="tb-back" data-act="${kind === 'run' ? 'results' : 'start'}" aria-label="Back">${icon('left', 24, 2.2)}</button>`, kind === 'run' ? 'Review answers' : 'My mistakes')}
      ${kind === 'run' ? `
        <div class="tb-col">
          <div class="tb-seg two" role="group" aria-label="Filter">
            <button type="button" data-act="filter" data-v="wrong" aria-pressed="${tb.filter === 'wrong'}">Wrong · ${wrong.length}</button>
            <button type="button" data-act="filter" data-v="all" aria-pressed="${tb.filter === 'all'}">All · ${all.length}</button>
          </div>
        </div>` : ''}
      <div class="tb-scroll" data-scroll>
        <div class="tb-col tb-items">${items || `<p class="tb-empty">${ar('مفيش ولا غلطة هنا')}</p>`}</div>
      </div>
      ${wrong.length ? `
        <div class="tb-bottom">
          <div class="tb-col"><button type="button" class="tb-btn primary" data-act="again">${icon('retry', 19)} ${tb.set ? 'Redo these' : 'Practice these again'}</button></div>
        </div>` : ''}`);
  }

  /* ---------- input ---------- */
  // A quiz is kept as it is answered. A final can be continued later (its clock
  // keeps running); a short chapter exam or a retry can't.
  function canLeave() {
    const r = tb.run;
    if (!r || r.mode !== 'exam' || r.done || r.draft || (r.quiz && r.instant)) return true;
    if (!answeredCount()) { if (r.final) dropFinal(); return true; }
    return confirm(r.final ? 'تخرج من الفاينل؟ إجاباتك محفوظة وتقدر تكمّل، بس الوقت هيفضل ماشي.' : `هتخرج من ${r.quiz ? 'الكويز' : 'الامتحان'}؟ إجاباتك مش هتتسجل.`);
  }

  // Three quick taps on the course code open the study group's page (vault.js).
  let taps = [];
  function secretTap() {
    const now = Date.now();
    taps = taps.filter((t) => now - t < 1800).concat(now);
    buzz(taps.length >= 3 ? 'heavy' : 'light');
    if (taps.length >= 3 && typeof window.openVault === 'function') { taps = []; window.openVault(); }
  }

  function onClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const v = b.dataset.v;
    const actions = {
      close: () => closeSim(),
      scope: () => { tb.scope = v === 'all' ? 'all' : Number(v); showStart(); },
      practice: () => startPractice(),
      continue: () => startPractice(null, null, true),
      exam: () => startExam(),
      resume: () => resumeFinal(),
      reload: () => tb.reload(),
      mistakes: () => showReview('mistakes'),
      flagged: () => startPractice(stats(pool(tb.scope)).flags, 'Flagged'),
      start: () => { if (canLeave()) showStart(); },
      pick: () => pickOption(Number(v)),
      prev: () => goTo(tb.run.i - 1),
      next: () => next(),
      jump: () => goTo(Number(v)),
      flag: () => toggleFlag(),
      map: () => { tb.map = true; showQuiz(); },
      mapclose: () => { tb.map = false; showQuiz(); },
      submit: () => submit(false),
      finish: () => finish(),
      retry: () => startPractice(score().missed.map((it) => it.q), 'My mistakes'),
      review: () => { tb.filter = score().missed.length ? 'wrong' : 'all'; showReview('run'); },
      filter: () => { tb.filter = v; showReview('run'); },
      results: () => showResults(false),
      again: () => startPractice(tb.again, 'My mistakes'),
      secret: () => secretTap()
    };
    if (actions[b.dataset.act]) actions[b.dataset.act]();
  }

  function onKey(e) {
    if (!root() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (tb.map) { tb.map = false; showQuiz(); } else closeSim();
      return;
    }
    if (tb.screen !== 'quiz' || tb.map) return;
    const q = tb.run.list[tb.run.i];
    const k = e.key.toUpperCase();
    let option = -1;
    if (/^[1-9]$/.test(k)) option = Number(k) - 1;
    else if (q.type === 'tf') option = k === 'T' ? 0 : k === 'F' ? 1 : -1;
    else if (/^[A-H]$/.test(k)) option = k.charCodeAt(0) - 65;
    if (option >= 0 && option < q.options.length) { e.preventDefault(); pickOption(option); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(tb.run.i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(tb.run.i - 1); }
    else if (k === 'M' || k === 'F') { e.preventDefault(); toggleFlag(); }
  }

  if (wide.addEventListener) wide.addEventListener('change', () => { if (root() && tb.screen === 'quiz') showQuiz(); });

  /* ---------- open and close ---------- */
  function lockPage(on) {
    document.body.style.overflow = on ? 'hidden' : '';
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.classList.toggle('modal-open', on);
  }

  // An empty simulator on top of the page, replacing one that is already open.
  function mount() {
    if (root() && !closeSim()) return false;
    load();
    const el = document.createElement('div');
    el.id = 'marketingQuiz2Modal';
    el.className = 'tb';
    el.tabIndex = -1;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Marketing test bank');
    el.addEventListener('click', onClick);
    document.body.appendChild(el);
    lockPage(true);
    document.addEventListener('keydown', onKey);
    return true;
  }

  function openSim(mode = null, chapter = 4) {
    buzz('heavy');
    if (!mount()) return;
    if (bankIn()) begin(mode, chapter);
    else waitForBank(mode, chapter);
  }

  // Shown while the questions come in, and if they can't.
  function waitForBank(mode, chapter) {
    const say = (html) => {
      tb.run = null; tb.screen = 'wait'; tb.map = false;
      paint(`
        <div class="tb-top">
          <button type="button" class="tb-x" data-act="close" aria-label="Close simulator"><i>${icon('x', 18, 2.2)}</i></button>
          <span class="tb-pill">GEN G119 · Marketing</span>
        </div>
        <div class="tb-scroll"><div class="tb-col"><h1 class="tb-title">Test Bank</h1>${html}</div></div>`);
    };
    const waiting = root();
    const still = () => root() === waiting && tb.screen === 'wait';
    tb.reload = () => {
      say(`<p class="tb-empty" role="status">${ar('الأسئلة بتنزل…')}</p>`);
      loadBank().then(() => { if (still()) begin(mode, chapter); }, () => {
        if (still()) say(`<p class="tb-empty" role="alert">${ar('الأسئلة منزلتش. اتأكد من النت وجرّب تاني.')}</p><button type="button" class="tb-btn fill" style="margin-top:16px" data-act="reload">Try again</button>`);
      });
    };
    tb.reload();
  }

  function begin(mode, chapter) {
    tb.scope = toScope(chapter);
    if (mode === 'exam') startExam();
    else if (mode === 'practice') startPractice();
    else showStart();
  }

  // A question set from vault.js: { name, mode: 'quiz'|'exam', instant(), onResult() };
  // for a quiz: list, draft, mix, highlight(); for the exam: resume, rules, make(), store,
  // pool, tag(q) to label each question.
  function openSet(set) {
    if (!mount()) return;
    tb.set = set;
    tb.scope = 'all';
    if (set.mode !== 'exam') startQuiz(set.list, set.name, set.draft, set.mix);
    else if (set.resume) resumeFinal();
    else startExam();
  }

  function closeSim(force) {
    const el = root();
    if (!el) return true;
    if (!force && !canLeave()) return false;
    stopTimer();
    el.remove();
    document.removeEventListener('keydown', onKey);
    lockPage(false);
    tb.run = null; tb.screen = ''; tb.map = false; tb.set = null;
    document.dispatchEvent(new CustomEvent('testbank:closed'));
    return true;
  }

  // Course content links to the simulator as javascript:openMarketing…Modal(), and several
  // places render content links with target="_blank", which would open an empty tab.
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href^="javascript:openMarketing"]');
    const name = link && /^javascript:(\w+)\(\)$/.exec(link.getAttribute('href'));
    if (name && typeof window[name[1]] === 'function') { e.preventDefault(); window[name[1]](); }
  }, true);

  window.openStudySet = (set) => { openSet(set); };
  window.loadTestBank = loadBank;
  // These are also used as javascript: links, so none of them may return a value.
  window.TEST_BANK_CHAPTERS = CHAPTERS;   // for the search
  window.openMarketingQuizArenaModal = (mode = null, chapter = 'all') => openSim(mode, chapter);
  window.openMarketingQuiz1Modal = (mode = null) => openSim(mode, 1);
  window.openMarketingQuiz2Modal = (mode = null) => openSim(mode, 2);
  window.openMarketingQuiz3Modal = (mode = null) => openSim(mode, 3);
  window.openMarketingQuiz4Modal = (mode = null) => openSim(mode, 4);
  window.openMarketingMidtermModal = (mode = null) => openSim(mode, 4);
  window.closeMarketingQuiz2Modal = () => { closeSim(); };
})();
