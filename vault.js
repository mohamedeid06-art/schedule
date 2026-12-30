/* ==========================================================================
   The study group's page ("الصفحة السرية"): 3 quick taps on the course code in
   the test bank, then the password. Its questions and the chapter 6 summary
   come from /api/vault (the vault table), so neither is a file of this public
   repository. Loads after testbank.js, which runs its question sets.
   ========================================================================== */
(() => {
  const KEY = 'cufe_vault_v1';              // { token, content }: the password is typed once per device
  const FINAL = 'cufe_vault_final_v1';      // the final in progress
  const RESULTS = 'cufe_vault_results_v1';  // finished finals, newest first
  const MARKS = 'cufe_vault_marks_v1';      // 'off' hides بصمجة
  const DRAFT = 'cufe_vault_draft_v1:';     // + quiz id: answered but not handed in yet
  const SCORES = 'cufe_vault_scores_v1';    // { quiz id: { right, total, answered } }, as last finished
  const WHEN = 'cufe_vault_reveal_v1';      // 'end': answers once handed in, not as each is picked
  const RULES = { seconds: 7200, marks: 40, warn: 600, crit: 180 };
  const PER_CHAPTER = 20;
  const NUMBERS = [1, 2, 3, 4, 5, 6];
  const CHAPTERS = { 1: 'Customer value', 2: 'Marketing strategy', 3: 'Environment', 4: 'Customer insights', 5: 'Consumer behavior', 6: 'Decision making' };   // short: they sit in narrow rows
  const COLORS = { 1: '#0071E3', 2: '#248A3D', 3: '#C93400', 4: '#8944AB', 5: '#D30F45', 6: '#0B7A8F' };
  const ICONS = {
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    back: '<path d="m9 18 6-6-6-6"/>',
    open: '<path d="m15 18-6-6 6-6"/>',
    shield: '<path d="M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'
  };

  const icon = (name) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* lasts until the page closes */ } };
  const drop = (key) => { try { localStorage.removeItem(key); } catch (e) { /* nothing was saved */ } };
  const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  let data = null;                           // { token, content }
  let page = { name: 'home' };               // or { name: 'sheet', quiz, compact }
  let homeTop = 0;
  let clock = 0;
  let fromTestBank = false;                  // closing the page goes back there

  const root = () => document.getElementById('vault');
  const simOpen = () => !!document.getElementById('marketingQuiz2Modal');
  const bank = (n) => window[`marketingQuiz${n}Questions`] || [];
  const quizzes = () => (data && data.content && data.content.quizzes) || [];
  const marksOn = () => read(MARKS) !== 'off';
  const instant = () => read(WHEN) !== 'end';

  /* ---------- the final ---------- */
  // 20 of every chapter from its quizzes (chapter 1 has two), topped up from the
  // test bank where they run short or repeat each other; chapter 6 has no quiz.
  function buildFinal() {
    const words = (q) => String(q.question).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const seen = new Set();
    const take = (list, n) => {
      const out = [];
      for (const q of shuffle(list)) {
        if (out.length >= n) break;
        if (!seen.has(words(q))) { seen.add(words(q)); out.push(q); }
      }
      return out;
    };
    return shuffle(NUMBERS.flatMap((c) => {
      const mine = take(quizzes().filter((z) => z.chapter === c).flatMap((z) => z.questions), PER_CHAPTER);
      return mine.concat(take(bank(c), PER_CHAPTER - mine.length));
    }));
  }

  function startFinal(resume) {
    if (!bank(1).length) {
      window.loadTestBank().then(() => { if (root()) startFinal(resume); }, () => alert('بنك الأسئلة منزلش. اتأكد من النت وجرّب تاني.'));
      return;
    }
    window.openStudySet({
      name: 'Final', mode: 'exam', resume, rules: RULES, store: FINAL, make: buildFinal, instant,
      tag: (q) => ({ text: `Chapter ${q.chapter} · ${CHAPTERS[q.chapter]}`, color: COLORS[q.chapter] }),
      pool: quizzes().flatMap((z) => z.questions).concat(NUMBERS.flatMap(bank)),
      onResult: (r) => write(RESULTS, [{ at: Date.now(), marks: r.marks, outOf: r.outOf }].concat(read(RESULTS) || []).slice(0, 12))
    });
  }

  // Until a quiz is finished, its picks wait in its draft.
  function startQuiz(quiz) {
    window.openStudySet({
      name: `Quiz ${quiz.title.replace(/^\D+/, '')}`, mode: 'quiz', list: quiz.questions,
      draft: DRAFT + quiz.id, mix: !!(read(SCORES) || {})[quiz.id], highlight: marksOn, instant,
      onResult: (r) => write(SCORES, { ...read(SCORES), [quiz.id]: { right: r.right, total: r.total, answered: r.answered } })
    });
  }

  // Where a quiz stands.
  function progress(z) {
    const picks = (read(DRAFT + z.id) || {}).picks || {};
    const drafted = z.questions.filter((q) => picks[q.uid] !== undefined).length;
    const right = z.questions.filter((q) => picks[q.uid] === q.answer).length;
    const score = drafted ? null : (read(SCORES) || {})[z.id];
    return { drafted, right, score, answered: drafted || (score ? Math.min(score.answered, z.questions.length) : 0) };
  }

  /* ---------- home ---------- */
  function examTime() {
    const list = typeof FINAL_EXAMS !== 'undefined' && Array.isArray(FINAL_EXAMS) ? FINAL_EXAMS : [];
    const f = list.find((x) => x && x.code === 'GEN G119') || {};
    const start = new Date(f.start || '2026-12-28T08:30');
    return { start, end: new Date(f.end || start.getTime() + 2 * 36e5) };
  }

  // Arabic counts: يوم، يومين، 3 أيام، 11 يوم.
  const amount = (n, one, two, few) => (n === 1 ? one : n === 2 ? two : `${n} ${n >= 3 && n <= 10 ? few : one}`);

  function timeLeft(ms) {
    const minutes = Math.max(1, Math.floor(ms / 60000));
    const d = Math.floor(minutes / 1440);
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    return [d && amount(d, 'يوم', 'يومين', 'أيام'), h && amount(h, 'ساعة', 'ساعتين', 'ساعات'), !d && m && amount(m, 'دقيقة', 'دقيقتين', 'دقايق')]
      .filter(Boolean).join(' و');
  }

  function countdown() {
    const { start, end } = examTime();
    const now = Date.now();
    if (now >= end) return '<p class="v-lead">امتحان الماركتنج</p><p class="v-big">خلص 🎉</p>';
    if (now >= start) return '<p class="v-lead">امتحان الماركتنج</p><p class="v-big">دلوقتي 💪</p>';
    return `<p class="v-lead">فاضل على امتحان الماركتنج</p><p class="v-big">${timeLeft(start - now)}</p>`;
  }

  function examLine() {
    const { start } = examTime();
    const hour = start.getHours();
    const day = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(start);
    return `${day} · <bdi dir="ltr">${hour % 12 || 12}:${String(start.getMinutes()).padStart(2, '0')}</bdi> ${hour < 12 ? 'الصبح' : 'بعد الضهر'}`;
  }

  function ring(part, whole) {
    const length = 2 * Math.PI * 26;
    return `<div class="v-ring" role="img" aria-label="حليت ${part} من ${whole} سؤال كويزات">
      <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><circle class="v-ring-on" cx="32" cy="32" r="26" stroke-dasharray="${length.toFixed(1)}" stroke-dashoffset="${(length * (1 - (whole ? part / whole : 0))).toFixed(1)}"/></svg>
      <b>${percent(part, whole)}%</b><small>الكويزات</small>
    </div>`;
  }

  // One card for the exam: the time left, the progress and the final.
  function hero() {
    const total = quizzes().reduce((n, z) => n + z.questions.length, 0);
    const solved = quizzes().reduce((n, z) => n + progress(z).answered, 0);
    const saved = read(FINAL);
    const running = saved && Array.isArray(saved.keys) && Array.isArray(saved.picks);
    const over = running && Date.now() >= saved.endAt;
    const results = (read(RESULTS) || []).filter((r) => r && typeof r.marks === 'number');
    return `<section class="v-hero">
      <div class="v-hero-top"><div id="vaultCountdown">${countdown()}</div>${ring(solved, total)}</div>
      <div class="v-actions">
        ${running ? `<button type="button" class="v-btn light" data-go="resume">${over ? 'الوقت خلص · شوف النتيجة' : `كمّل الفاينل · ${saved.picks.filter((p) => p !== null).length} من ${saved.keys.length}`}</button>` : ''}
        <button type="button" class="v-btn ${running ? 'glass' : 'light'}" data-go="final">${running ? 'فاينل جديد' : 'ابدأ الفاينل'}</button>
      </div>
      <p class="v-note">120 سؤال · 20 من كل شابتر · ساعتين · من 40</p>
      ${results.length ? `<p class="v-scores">أحسن نتيجة <b dir="ltr">${Math.max(...results.map((r) => r.marks))}/40</b> · آخر مرة <b dir="ltr">${results[0].marks}/40</b></p>` : ''}
    </section>`;
  }

  function quizRow(z) {
    const n = z.questions.length;
    const { drafted, right, score, answered } = progress(z);
    const letter = (String(z.title).match(/[A-Z]$/) || [''])[0];   // chapter 1 has A and B
    const sofar = instant() ? `${percent(right, drafted)}% صح` : 'لسه مسلّمتش';   // kept for the end: no hint of the score
    const status = drafted ? `حليت ${drafted} من ${n} · ${sofar}` : score ? `آخر مرة ${score.right} من ${score.total} صح` : `${n} سؤال`;
    const main = drafted ? 'كمّل' : score ? 'حل تاني' : 'حل';
    return `<article class="v-card" style="--c:${COLORS[z.chapter]}">
      <button type="button" class="v-row" data-go="quiz" data-q="${esc(z.id)}" aria-label="${main} ${esc(z.title)}، ${status}">
        <span class="v-num" dir="ltr">${z.chapter}${letter}</span>
        <span class="v-text">
          <strong dir="ltr">${CHAPTERS[z.chapter]}</strong>
          <small><b class="v-do">${main}</b> · ${status}</small>
          ${answered ? `<span class="v-bar"><i style="width:${percent(answered, n)}%"></i></span>` : ''}
        </span>
      </button>
      <button type="button" class="v-solved" data-go="sheet" data-q="${esc(z.id)}" aria-label="${esc(z.title)} محلول">${icon('eye')}<span>محلول</span></button>
    </article>`;
  }

  function summaryCard() {
    const pdf = data.content.pdf;
    if (!pdf) return '';
    return `<div class="v-head"><h2>شابتر 6</h2></div>
    <a class="v-pdf" href="/api/vault/ch6.pdf?t=${encodeURIComponent(data.token)}" target="_blank" rel="noopener">
      <span class="v-cover" aria-hidden="true"><small>MARKETING</small><b>CH 6</b><small>SUMMARY</small></span>
      <span class="v-pdf-text"><strong>شرح شابتر 6 في ${pdf.pages} ${pdf.pages >= 3 && pdf.pages <= 10 ? 'صفحات' : 'صفحة'}</strong><small>خرايط ومقارنات وحيل للحفظ · PDF</small></span>
      <span class="v-go">${icon('open')}</span>
    </a>`;
  }

  // When the quizzes and the final show their answers.
  function whenSwitch() {
    const now = instant();
    const choice = (value, label, on) => `<button type="button" data-go="when" data-q="${value}" aria-pressed="${on}">${label}</button>`;
    return `<div class="v-when">
      <span id="vaultWhen"><b>الإجابة تظهر</b><small>في الكويزات والفاينل</small></span>
      <div class="v-seg" role="group" aria-labelledby="vaultWhen">${choice('now', 'علطول', now)}${choice('end', 'في الآخر', !now)}</div>
    </div>`;
  }

  function marksSwitch() {
    return `<button type="button" class="v-switch" data-go="marks" aria-pressed="${marksOn()}">بصمجة<i></i></button>`;
  }

  function home() {
    return `
      <header class="v-top">
        <button type="button" class="v-icon" data-go="close" aria-label="اقفل الصفحة">${icon('x')}</button>
        <span class="v-space"></span>
        <button type="button" class="v-icon" data-go="lock" aria-label="اقفلها بالباسورد">${icon('lock')}</button>
      </header>
      <div class="v-scroll" data-scroll><div class="v-col">
        <div class="v-title">
          <p class="v-eyebrow">للشلة بس</p>
          <h1>الصفحة السرية</h1>
          <p>${examLine()}</p>
        </div>
        ${hero()}
        ${whenSwitch()}
        <div class="v-head"><h2>الكويزات</h2>${marksSwitch()}</div>
        <div class="v-group">${quizzes().map(quizRow).join('')}</div>
        ${summaryCard()}
        <div class="v-head"><h2>بنك الأسئلة</h2></div>
        <div class="v-chapters">
          ${NUMBERS.map((n) => `<button type="button" class="v-ch" data-go="bank" data-q="${n}" style="--c:${COLORS[n]}" aria-label="بنك شابتر ${n}، ${CHAPTERS[n]}، ${bank(n).length} سؤال"><b dir="ltr">Ch ${n}</b><small>${bank(n).length} سؤال</small></button>`).join('')}
        </div>
        <p class="v-foot">متبعتش الصفحة لحد من بره الشلة 😉<br>تقدمك بيتحفظ على الجهاز ده بس.</p>
      </div></div>`;
  }

  /* ---------- a quiz, solved ---------- */
  function marked(q) {
    const text = String(q.question);
    const at = q.hl && marksOn() ? text.toLowerCase().indexOf(String(q.hl).toLowerCase()) : -1;
    if (at < 0) return esc(text);
    const end = at + String(q.hl).length;
    return `${esc(text.slice(0, at))}<mark>${esc(text.slice(at, end))}</mark>${esc(text.slice(end))}`;
  }

  function sheet(z) {
    const items = z.questions.map((q, i) => {
      const letters = q.type === 'tf' ? 'TF' : 'ABCDEFGH';
      const options = q.options.map((text, k) => (page.compact && k !== q.answer ? ''
        : `<li${k === q.answer ? ' class="right"' : ''}><b>${letters[k]}</b><span>${esc(text)}</span></li>`)).join('');
      return `<article class="v-q">
        <p class="v-q-n">سؤال ${i + 1}</p>
        <p class="v-q-text" dir="ltr">${marked(q)}</p>
        <ul class="v-opts" dir="ltr">${options}</ul>
        <p class="v-why"><b>ليه؟</b> ${esc(q.explanation)}</p>
      </article>`;
    }).join('');
    return `
      <header class="v-top">
        <button type="button" class="v-icon" data-go="home" aria-label="رجوع">${icon('back')}</button>
        <h1>${esc(z.title)} · محلول</h1>
        ${marksSwitch()}
      </header>
      <div class="v-seg" role="group" aria-label="طريقة العرض">
        <button type="button" data-go="view" data-q="all" aria-pressed="${!page.compact}">كل الاختيارات</button>
        <button type="button" data-go="view" data-q="answer" aria-pressed="${!!page.compact}">الإجابة بس</button>
      </div>
      <div class="v-scroll" data-scroll><div class="v-col">${items}</div></div>`;
  }

  /* ---------- painting and input ---------- */
  function render(keepScroll) {
    const el = root();
    if (!el) return;
    const old = el.querySelector('[data-scroll]');
    const top = keepScroll && old ? old.scrollTop : 0;
    const had = el.contains(document.activeElement) ? document.activeElement.dataset.go : '';
    const hadQ = had ? document.activeElement.dataset.q : undefined;
    const quiz = page.name === 'sheet' ? quizzes().find((z) => z.id === page.quiz) : null;
    el.innerHTML = quiz ? sheet(quiz) : home();
    el.querySelector('[data-scroll]').scrollTop = top;
    const again = had && el.querySelector(`[data-go="${had}"]${hadQ !== undefined ? `[data-q="${hadQ}"]` : ''}`);
    (again || el).focus({ preventScroll: true });
  }

  function onClick(e) {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    const go = b.dataset.go;
    const quiz = quizzes().find((z) => z.id === b.dataset.q);
    if (go === 'close') close();
    else if (go === 'lock') { if (confirm('تقفل الصفحة؟ هتحتاج الباسورد تاني.')) { drop(KEY); data = null; close(); } }
    else if (go === 'home') { page = { name: 'home' }; render(); root().querySelector('[data-scroll]').scrollTop = homeTop; }
    else if (go === 'sheet' && quiz) { homeTop = root().querySelector('[data-scroll]').scrollTop; page = { name: 'sheet', quiz: quiz.id }; render(); }
    else if (go === 'view') { page.compact = b.dataset.q === 'answer'; render(true); }
    else if (go === 'marks') { write(MARKS, marksOn() ? 'off' : 'on'); render(true); }
    else if (go === 'when') { write(WHEN, b.dataset.q); render(true); }
    else if (go === 'quiz' && quiz) startQuiz(quiz);
    else if (go === 'final') startFinal(false);
    else if (go === 'resume') startFinal(true);
    else if (go === 'bank') window.openMarketingQuizArenaModal(null, Number(b.dataset.q));
  }

  // Added before any simulator opened from here, so it runs first and leaves Escape to the simulator.
  function onKey(e) {
    if (e.key !== 'Escape' || !root() || simOpen()) return;
    e.preventDefault();
    if (page.name === 'sheet') { page = { name: 'home' }; render(); root().querySelector('[data-scroll]').scrollTop = homeTop; } else close();
  }

  /* ---------- open and close ---------- */
  function lock(on) {
    document.body.style.overflow = on ? 'hidden' : '';
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.classList.toggle('modal-open', on);
  }

  function mount() {
    const el = document.createElement('div');
    el.id = 'vault';
    el.className = 'vault';
    el.dir = 'rtl';
    el.lang = 'ar';
    el.tabIndex = -1;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'الصفحة السرية');
    el.addEventListener('click', onClick);
    document.body.appendChild(el);
    document.addEventListener('keydown', onKey);
    clock = setInterval(() => { const c = document.getElementById('vaultCountdown'); if (c) c.innerHTML = countdown(); }, 20000);
    lock(true);
    page = { name: 'home' };
    homeTop = 0;
    render();
    if (!bank(1).length) window.loadTestBank().then(() => { if (root() && page.name === 'home') render(true); }, () => {});
  }

  function close() {
    const el = root();
    if (!el) return;
    clearInterval(clock);
    el.remove();
    document.removeEventListener('keydown', onKey);
    lock(false);
    if (fromTestBank) window.openMarketingQuizArenaModal(null, 'all');
  }

  // The password, or the pass it earned earlier, for the content.
  async function fetchContent(body) {
    let res;
    try {
      res = await fetch('/api/vault', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    } catch (e) {
      throw new Error('مفيش نت. أول مرة على الجهاز محتاجة نت.');
    }
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.content) throw Object.assign(new Error(out.message || 'الصفحة دي بتشتغل من mecha30.com بس.'), { status: res.status });
    data = { token: out.token, content: out.content };
    write(KEY, data);
  }

  // Anyone who finds it by mistake should see only a dull admin sign-in.
  function gate() {
    const el = document.createElement('div');
    el.id = 'vaultGate';
    el.className = 'v-gate';
    el.dir = 'rtl';
    el.lang = 'ar';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'vaultGateTitle');
    el.innerHTML = `<form class="v-gate-card" novalidate>
      <div class="v-gate-icon">${icon('shield')}</div>
      <h2 id="vaultGateTitle">صفحة الأدمنز</h2>
      <p>الدخول للأدمنز فقط</p>
      <input type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="كلمة السر" placeholder="كلمة السر" dir="ltr">
      <p class="v-gate-error" role="alert"></p>
      <button type="submit" class="v-btn solid">دخول</button>
      <button type="button" class="v-gate-cancel">رجوع</button>
    </form>`;
    const form = el.querySelector('form');
    const input = el.querySelector('input');
    const error = el.querySelector('.v-gate-error');
    const button = el.querySelector('[type="submit"]');
    el.addEventListener('keydown', (e) => {   // the test bank behind must not see these keys
      e.stopPropagation();
      if (e.key === 'Escape') el.remove();
    });
    el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('.v-gate-cancel')) el.remove(); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!input.value.trim() || button.disabled) return;
      button.disabled = true;
      button.textContent = 'ثانية واحدة…';
      error.textContent = '';
      try {
        await fetchContent({ password: input.value });
        if (!el.isConnected) return;   // cancelled meanwhile
        el.remove();
        window.closeMarketingQuiz2Modal();
        mount();
      } catch (err) {
        error.textContent = err.message;
        button.disabled = false;
        button.textContent = 'دخول';
        form.classList.remove('shake');
        void form.offsetWidth;   // restart the animation
        form.classList.add('shake');
        input.select();
      }
    });
    document.body.appendChild(el);
    input.focus();
  }

  window.openVault = () => {
    if (root()) { window.closeMarketingQuiz2Modal(); return; }
    if (document.getElementById('vaultGate')) return;
    fromTestBank = simOpen();
    data = read(KEY);
    if (!data || !data.token || !data.content) { data = null; gate(); return; }
    window.closeMarketingQuiz2Modal();
    mount();
    // Opens from the saved copy at once, then picks up any change.
    fetchContent({ token: data.token }).then(() => { if (page.name === 'home') render(true); }).catch((err) => {
      if (err.status !== 401) return;   // offline: the saved copy will do
      drop(KEY);
      fromTestBank = false;
      close();
      gate();
    });
  };

  // A simulator closed on top of this page: hold the page still again and show the new progress.
  document.addEventListener('testbank:closed', () => { if (root()) { lock(true); render(true); } });
})();
