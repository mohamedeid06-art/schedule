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
  const RULES = { seconds: 7200, marks: 40, warn: 600, crit: 180 };
  const PER_CHAPTER = 20;
  const NUMBERS = [1, 2, 3, 4, 5, 6];
  const CHAPTERS = { 1: 'Customer value', 2: 'Marketing strategy', 3: 'Marketing environment', 4: 'Information and insights', 5: 'Consumer behavior', 6: 'Decisions and entrepreneurship' };
  const COLORS = { 1: '#0071E3', 2: '#248A3D', 3: '#C93400', 4: '#8944AB', 5: '#D30F45', 6: '#0B7A8F' };
  const ICONS = {
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    back: '<path d="m9 18 6-6-6-6"/>',
    open: '<path d="m15 18-6-6 6-6"/>'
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
  const answers = () => (read('cufe_testbank_v1') || {}).a || {};   // the simulator saves practice picks here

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
    window.openStudySet({
      name: 'Final', mode: 'exam', resume, rules: RULES, store: FINAL, make: buildFinal,
      pool: quizzes().flatMap((z) => z.questions).concat(NUMBERS.flatMap(bank)),
      onResult: (r) => write(RESULTS, [{ at: Date.now(), marks: r.marks, outOf: r.outOf }].concat(read(RESULTS) || []).slice(0, 12))
    });
  }

  function startPractice(quiz) {
    const done = answers();
    const solved = quiz.questions.filter((q) => done[q.uid] !== undefined).length;
    window.openStudySet({
      name: `Quiz ${quiz.title.replace(/^\D+/, '')}`, mode: 'practice', list: quiz.questions,
      resume: solved > 0 && solved < quiz.questions.length, highlight: marksOn
    });
  }

  /* ---------- home ---------- */
  function examTime() {
    const list = typeof FINAL_EXAMS !== 'undefined' && Array.isArray(FINAL_EXAMS) ? FINAL_EXAMS : [];
    const f = list.find((x) => x && x.code === 'GEN G119') || {};
    const start = new Date(f.start || '2026-12-28T08:30');
    return { start, end: new Date(f.end || start.getTime() + 2 * 36e5), marks: f.marks || '40' };
  }

  function countdown() {
    const { start, end, marks } = examTime();
    const now = Date.now();
    const hour = start.getHours();
    const when = `${new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(start)} · <bdi dir="ltr">${hour % 12 || 12}:${String(start.getMinutes()).padStart(2, '0')}</bdi> ${hour < 12 ? 'الصبح' : 'بعد الضهر'} · من ${esc(marks)}`;
    if (now >= end) return `<p class="v-big">خلص امتحان الماركتنج 🎉</p><p class="v-when">عقبال الباقي</p>`;
    if (now >= start) return `<p class="v-big">الامتحان دلوقتي 💪</p><p class="v-when">ربنا معاكم</p>`;
    const minutes = Math.floor((start - now) / 60000);
    const tile = (n, one, few) => `<span><b>${n}</b><small>${n >= 3 && n <= 10 ? few : one}</small></span>`;
    const days = Math.floor(minutes / 1440);
    return `<p class="v-lead">فاضل على امتحان الماركتنج</p>
      <div class="v-count">${days ? tile(days, 'يوم', 'أيام') : ''}${tile(Math.floor(minutes / 60) % 24, 'ساعة', 'ساعات')}${tile(minutes % 60, 'دقيقة', 'دقايق')}</div>
      <p class="v-when">${when}</p>`;
  }

  function quizCard(z, done) {
    const solved = z.questions.filter((q) => done[q.uid] !== undefined);
    const right = solved.filter((q) => done[q.uid] === q.answer).length;
    const status = solved.length ? `حليت ${solved.length} من ${z.questions.length} · ${percent(right, solved.length)}% صح` : `${z.questions.length} سؤال`;
    const main = !solved.length ? 'حل' : solved.length < z.questions.length ? 'كمّل' : 'حل تاني';
    return `<article class="v-card" style="--c:${COLORS[z.chapter]}">
      <span class="v-chip" dir="ltr">CH ${z.chapter}</span>
      <h3>${esc(z.title)}</h3>
      <p class="v-en" dir="ltr">${CHAPTERS[z.chapter]}</p>
      <div class="v-bar"><i style="width:${percent(solved.length, z.questions.length)}%"></i></div>
      <small>${status}</small>
      <div class="v-pair">
        <button type="button" class="v-btn color" data-go="practice" data-q="${esc(z.id)}">${main}</button>
        <button type="button" class="v-btn fill" data-go="sheet" data-q="${esc(z.id)}">محلولة</button>
      </div>
    </article>`;
  }

  function finalCard() {
    const saved = read(FINAL);
    const running = saved && Array.isArray(saved.keys) && Array.isArray(saved.picks);
    const over = running && Date.now() >= saved.endAt;
    const results = (read(RESULTS) || []).filter((r) => r && typeof r.marks === 'number');
    return `<section class="v-final">
      <h2>الفاينل بتاعنا 🎯</h2>
      <p>120 سؤال · 20 من كل شابتر · ساعتين · من 40</p>
      ${results.length ? `<p class="v-scores">أحسن نتيجة <b dir="ltr">${Math.max(...results.map((r) => r.marks))}/40</b> · آخر مرة <b dir="ltr">${results[0].marks}/40</b></p>` : ''}
      <div class="v-actions">
        ${running ? `<button type="button" class="v-btn light" data-go="resume">${over ? 'الوقت خلص · شوف النتيجة' : `كمّل الفاينل · ${saved.picks.filter((p) => p !== null).length} من ${saved.keys.length}`}</button>` : ''}
        <button type="button" class="v-btn ${running ? 'glass' : 'light'}" data-go="final">${running ? 'فاينل جديد' : 'ابدأ الفاينل'}</button>
      </div>
    </section>`;
  }

  function summaryCard() {
    const pdf = data.content.pdf;
    if (!pdf) return '';
    return `<a class="v-pdf" href="/api/vault/ch6.pdf?t=${encodeURIComponent(data.token)}" target="_blank" rel="noopener">
      <span class="v-cover" aria-hidden="true"><small>MARKETING</small><b>CH<br>6</b><small>SUMMARY</small></span>
      <span class="v-pdf-text"><strong>شرح شابتر 6 في ${pdf.pages} ${pdf.pages >= 3 && pdf.pages <= 10 ? 'صفحات' : 'صفحة'}</strong><small>خرايط ومقارنات وحيل للحفظ · PDF</small></span>
      <span class="v-go">${icon('open')}</span>
    </a>`;
  }

  function home() {
    const done = answers();
    const all = quizzes().flatMap((z) => z.questions);
    const solved = all.filter((q) => done[q.uid] !== undefined).length;
    return `
      <header class="v-top">
        <button type="button" class="v-icon" data-go="close" aria-label="اقفل الصفحة">${icon('x')}</button>
        <h1>الصفحة السرية</h1>
        <button type="button" class="v-icon" data-go="lock" aria-label="اقفلها بالباسورد">${icon('lock')}</button>
      </header>
      <div class="v-scroll" data-scroll><div class="v-col">
        <section class="v-hero">
          <span class="v-eyebrow">للشلة بس 🤫</span>
          <div id="vaultCountdown">${countdown()}</div>
          <div class="v-bar"><i style="width:${percent(solved, all.length)}%"></i></div>
          <p class="v-when">حليت ${solved} من ${all.length} سؤال كويزات</p>
        </section>
        ${finalCard()}
        <div class="v-head"><h2>الكويزات</h2><button type="button" class="v-switch" data-go="marks" aria-pressed="${marksOn()}">بصمجة 🖍️<i></i></button></div>
        <div class="v-grid">${quizzes().map((z) => quizCard(z, done)).join('')}</div>
        ${summaryCard()}
        <div class="v-head"><h2>بنك الأسئلة</h2></div>
        <div class="v-list">
          ${NUMBERS.map((n) => `<button type="button" class="v-row" data-go="bank" data-q="${n}" style="--c:${COLORS[n]}">
            <span class="v-chip" dir="ltr">CH ${n}</span><span class="v-row-text"><strong dir="ltr">${CHAPTERS[n]}</strong><small>${bank(n).length} سؤال</small></span>${icon('open')}
          </button>`).join('')}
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
        <button type="button" class="v-switch" data-go="marks" aria-pressed="${marksOn()}" aria-label="بصمجة">🖍️<i></i></button>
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
    else if (go === 'practice' && quiz) startPractice(quiz);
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
      <div class="v-gate-emoji" aria-hidden="true">🤫</div>
      <h2 id="vaultGateTitle">الصفحة السرية</h2>
      <p>اكتب الباسورد يا صاحبي 👀</p>
      <input type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="الباسورد" dir="ltr">
      <p class="v-gate-error" role="alert"></p>
      <button type="submit" class="v-btn solid">افتح</button>
      <button type="button" class="v-gate-cancel">مش دلوقتي</button>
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
        button.textContent = 'افتح';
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
