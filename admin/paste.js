// Reads a WhatsApp message (or any text with links) and says where each piece of it goes in a week.
// Pure text in, plain objects out: no DOM and no network, so it runs in node too.
'use strict';

(function (root, make) {
  const api = make();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.M30Paste = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const URLS = /(?:https?:\/\/|www\.|(?:drive|docs|forms)\.google\.com\/|youtu\.be\/|(?:m\.)?youtube\.com\/|forms\.gle\/)[^\s<>"]+/gi;
  const INVISIBLE = /[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g;
  const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u20E3]/gu;
  // "[12/31, 10:03 PM] Name: " and "31/12/2026, 10:03 م - Name: " in front of a copied message
  const STAMP = /^\s*(?:\[[^\]]{6,40}\]\s*[^:]{1,60}:\s?|\d{1,2}\/\d{1,2}\/\d{2,4},?\s+\d{1,2}:\d{2}\s*[^\s-]{0,4}\s*-\s*[^:]{1,60}:\s?)/;

  // First match wins, so the narrower word comes first: "sheet solution" is a solution
  const WORDS = [
    ['recording', /record|تسجيل|ريكورد/i],
    ['refq', /reference\s+(?:questions?|problems?)|(?:أسئلة|اسئلة|مسائل)\s+(?:ال)?(?:مرجع|كتاب)/i],
    ['solution', /solution|solved|\banswers?\b|\bsol\b|(?:^|[^\u0621-\u064a])[وبفل]?(?:ال)?حل(?:ول|ها|ه|ول[ةه])?(?![\u0621-\u064a])|محلول|[إا]جاب/i],
    ['summary', /summar(?:y|ies)|ملخص|تلخيص|cheat\s*sheet/i],
    ['notes', /\bnotes?\b|نوتس|نوتة|كشكول|سبور|\bboards?\b/i],
    ['slides', /slides?|سلايد|\blec(?:ture)?\s*(?:notes|pdf|file)|ملف المحاضر/i],
    ['reference', /reference|مرجع|text\s*book|\bbook\b|كتاب/i],
    ['sheet', /sheet|شيت|problems?\b|tutorial|توتوريال|مسائل|assignment|[أا]سا?[يئ]?ن?من?ت/i],
    ['slides', /\blecture\b|المحاضر/i]
  ];
  const classify = (text) => (WORDS.find(([, re]) => re.test(text)) || [null])[0];
  const isVideo = (url) => /(?:youtu\.be|youtube\.com)\//i.test(url);

  const tidy = (s) => String(s || '')
    .replace(INVISIBLE, '')
    .replace(/[*_~`]+/g, ' ')
    .replace(EMOJI, ' ')
    .replace(/^[\s•●▪◦‣·\-–—>|:：،,.]+/, '')
    .replace(/[\s:：\-–—|،,>]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();

  const onlyParens = (s) => /^\([^()]*(?:\([^()]*\)[^()]*)*\)$/.test(s.trim());
  const unwrap = (s) => (onlyParens(s) ? s.trim().slice(1, -1).trim() : s);

  // "Amr Yasser (videos 14, 15)" → the name, and what is between brackets at its end
  function split(text) {
    const m = /^(.+?)\s*\(([^()]+)\)$/.exec(text);
    return m ? { name: m[1].trim(), note: m[2].trim() } : { name: text, note: '' };
  }

  // The same Drive file or video is shared with different endings
  function linkId(url) {
    const u = String(url || '').trim();
    const drive = /\/(?:folders|d)\/([-\w]{15,})/.exec(u) || /[?&]id=([-\w]{15,})/.exec(u);
    if (drive) return drive[1];
    const list = /[?&]list=([-\w]+)/.exec(u);
    if (list && !/[?&]v=/.test(u)) return 'list:' + list[1];
    const yt = /youtu\.be\/([-\w]{6,})/.exec(u) || /[?&]v=([-\w]{6,})/.exec(u);
    if (yt) return 'yt:' + yt[1];
    return u.replace(/^https?:\/\/(?:www\.)?/i, '').replace(/[?&](?:usp|si|feature|pli)=[^&#]*/g, '').replace(/\/$/, '');
  }

  function cleanUrl(raw) {
    let u = raw.replace(INVISIBLE, '').replace(/[*_~`]+$/, '').replace(/[.,،؛;:!؟]+$/, '');
    if (u.endsWith(')') && !u.includes('(')) u = u.slice(0, -1);
    return /^https?:/i.test(u) ? u : 'https://' + u;
  }

  function parse(text) {
    const out = { title: '', items: [], notes: [] };
    let section = '';        // the last "Something:" line
    let pending = [];        // lines since the last link
    let last = null;         // the link just read, for a "(note)" written under it
    const flush = () => { out.notes.push(...pending.map((p) => p.text)); pending = []; };

    const lines = String(text || '').split(/\r?\n/).map((raw) => raw.replace(INVISIBLE, '').replace(STAMP, ''));
    // The first line names the message, unless a link follows it: then it names the link
    const first = lines.findIndex((l) => tidy(l));
    const titled = first >= 0 && !lines[first].match(URLS) && !(lines.slice(first + 1).find((l) => l.trim()) || '').match(URLS);
    lines.forEach((line, at) => {
      const urls = line.match(URLS);
      if (!urls) {
        const bold = /^\s*[*_].+[*_]\s*\S{0,6}\s*$/.test(line);
        const words = tidy(line);
        if (!words) { if (!line.trim()) last = null; return; }
        if (onlyParens(words)) {
          if (last && !last.note) { last.note = unwrap(words); last = null; return; }
          pending.push({ text: unwrap(words), paren: true });
          return;
        }
        last = null;
        const heading = /[:：]\s*$/.test(line.replace(/[*_~`\s]+$/g, '').replace(EMOJI, '').trimEnd()) || (bold && classify(words));
        if (titled && at === first && /guide|جايد|week|أسبوع|lecture|محاضر/i.test(words) && !/[:：]\s*$/.test(line.trim())) { out.title = words; return; }
        if (heading && words.length < 70) { flush(); section = words; return; }
        pending.push({ text: words, paren: false });
        return;
      }

      urls.forEach((rawUrl, i) => {
        const url = cleanUrl(rawUrl);
        const from = line.indexOf(rawUrl);
        const before = tidy(line.slice(i ? line.indexOf(urls[i - 1]) + urls[i - 1].length : 0, from));
        const after = i === urls.length - 1 ? tidy(line.slice(from + rawUrl.length)) : '';
        let own = split(before && !onlyParens(before) ? before : after && !onlyParens(after) ? after : '');
        let note = own.note || (onlyParens(before) ? unwrap(before) : onlyParens(after) ? unwrap(after) : '');
        let name = own.name;
        // The name and the note can be on the lines above the link
        if (pending.length) {
          const spoken = pending.filter((p) => !p.paren);
          const bracket = pending.filter((p) => p.paren).pop();
          if (!name && spoken.length) {
            own = split(spoken[spoken.length - 1].text);
            name = own.name;
            note = note || own.note;
            out.notes.push(...spoken.slice(0, -1).map((p) => p.text));
          } else out.notes.push(...spoken.map((p) => p.text));
          if (bracket && !note) note = bracket.text;
          pending = [];
        }
        const said = classify(name) || classify(section);
        let kind;
        if (isVideo(url)) kind = said === 'recording' || /المحاضر[ةه] (?:ال)?رسمي|full lecture/i.test(name) ? 'lecture_video' : 'video';
        else if (/play\s*lists?|بلاي ?ليست|فيديوهات|videos/i.test(name) || (/play\s*lists?|بلاي ?ليست|فيديو|videos?/i.test(name || section) && !classify(name))) kind = 'video';
        else kind = said || 'link';
        const item = { kind, name: name || section || '', note, url, section };
        out.items.push(item);
        last = item;
      });
    });
    flush();
    const seen = new Set();
    out.items = out.items.filter((x) => { const id = linkId(x.url); return seen.has(id) ? false : seen.add(id); });
    return out;
  }

  /* ---------- Where each piece goes ---------- */

  const TARGETS = [
    ['slides_url', 'السلايدات'], ['recordings_url', 'تسجيل المحاضرة'], ['attendance_notes_url', 'نوتس المحاضرة'], ['lecture_link', 'لينك مع المحاضرة'],
    ['sheet_url', 'الشيت'], ['solution_url', 'الحل'], ['reference_url', 'المرجع'], ['sheet_link', 'لينك مع الشيت'],
    ['video', 'فيديو شرح'], ['lecture_video', 'فيديو المحاضرة'], ['summary', 'ملخص'], ['skip', 'سيبه']
  ];
  const SINGLE = { slides: 'slides_url', recording: 'recordings_url', notes: 'attendance_notes_url', sheet: 'sheet_url', solution: 'solution_url', reference: 'reference_url' };
  const EXTRA = { slides: 'lecture_link', recording: 'lecture_link', notes: 'lecture_link', sheet: 'sheet_link', solution: 'sheet_link', reference: 'sheet_link', refq: 'sheet_link', link: 'lecture_link' };

  const linksOf = (week) => [week.slides_url, week.recordings_url, week.attendance_notes_url, week.sheet_url, week.solution_url, week.reference_url, week.summary_url]
    .concat(...['lecture_extra_pills', 'sheet_extra_pills', 'playlists', 'lecture_videos', 'summaries'].map((k) => (week[k] || []).map((x) => x && x.url)))
    .filter(Boolean);

  // The lecture numbers a title speaks of: "Lecture 6 & 7" → 6, 7
  const lectureNums = (t) => { const m = /(?:\blec(?:ture)?s?\b\.?|محاضر[ةه])\s*#?\s*(\d+(?:\s*(?:&|,|،|and|و|-|–)\s*\d+)*)/i.exec(String(t || '')); return m ? m[1].match(/\d+/g).map(Number) : []; };
  const weekNo = (t) => { const m = /(?:\bweek|أسبوع|اسبوع)\s*#?\s*0*(\d+)/i.exec(String(t || '')); return m ? Number(m[1]) : 0; };

  // Which week a message is about, when it isn't the one on screen: its place in `weeks`, 'new', or -1 to stay.
  // `at` is the week on screen (-1 for a new one)
  function guess(parsed, weeks, at) {
    const ids = parsed.items.map((x) => linkId(x.url));
    const shared = weeks.map((w) => { const have = new Set(linksOf(w).map(linkId)); return ids.filter((id) => have.has(id)).length; });
    const most = Math.max(0, ...shared);
    if (most && most * 2 >= ids.length) return at >= 0 && shared[at] === most ? -1 : shared.indexOf(most);   // sent before
    if (at < 0 || !parsed.title) return -1;
    const named = weekNo(parsed.title);
    if (named) { const i = weeks.findIndex((w) => weekNo(w.week) === named); return i === at ? -1 : i < 0 ? 'new' : i; }
    const said = lectureNums(parsed.title);
    if (said.length) {
      const hit = weeks.map((w, i) => [i, lectureNums(w.lectures).concat(lectureNums(w.week_label))]).filter(([, n]) => n.some((x) => said.includes(x))).map(([i]) => i);
      if (hit.includes(at)) return -1;
      if (hit.length) return hit[hit.length - 1];
    }
    // A lecture no week speaks of, and the week on screen has its own already
    return parsed.items.some((x) => x.kind === 'slides' || x.kind === 'sheet') && (weeks[at].slides_url || weeks[at].sheet_url) ? 'new' : -1;
  }

  // Each link with a place in this week. A place that holds another link already is kept, and the new one goes beside it.
  function plan(parsed, week) {
    const have = new Set(linksOf(week).map(linkId));
    const taken = new Set();
    return parsed.items.map((x) => {
      if (have.has(linkId(x.url))) return { ...x, to: 'skip', known: true };
      if (x.kind === 'video' || x.kind === 'lecture_video' || x.kind === 'summary') return { ...x, to: x.kind };
      const field = SINGLE[x.kind];
      if (field && !taken.has(field) && !String(week[field] || '').trim()) { taken.add(field); return { ...x, to: field }; }
      return { ...x, to: EXTRA[x.kind] || 'lecture_link' };
    });
  }

  const NAMES = Object.fromEntries(TARGETS);
  // Writes the plan into a copy of the week
  function apply(week, chosen, title) {
    const w = JSON.parse(JSON.stringify(week));
    const push = (key, x) => { w[key] = (w[key] || []).concat([x]); };
    const generic = (x) => x.name || x.section || NAMES[SINGLE[x.kind]] || 'لينك';
    chosen.forEach((x) => {
      if (x.to === 'skip') return;
      if (x.to === 'video' || x.to === 'lecture_video') {
        const v = { title: x.name || 'فيديو', url: x.url };
        if (x.note && x.to === 'video') v.note = x.note;
        else if (x.note) v.title += ` (${x.note})`;
        push(x.to === 'video' ? 'playlists' : 'lecture_videos', v);
      } else if (x.to === 'summary') {
        push('summaries', { title: generic(x) + (x.note ? ` (${x.note})` : ''), url: x.url });
      } else if (x.to === 'lecture_link' || x.to === 'sheet_link') {
        const pill = { ico: '📄', text: generic(x) + (x.note ? ` (${x.note})` : ''), url: x.url };
        if (x.kind === 'solution' && x.to === 'sheet_link') pill.isSolution = true;
        push(x.to === 'lecture_link' ? 'lecture_extra_pills' : 'sheet_extra_pills', pill);
      } else {
        w[x.to] = x.url;
        if (x.to === 'slides_url' && x.note && !String(w.slides_note || '').trim()) w.slides_note = x.note;
        if (x.to === 'sheet_url' && !String(w.sheet || '').trim()) w.sheet = [x.name || x.section || 'Sheet', x.note && `(${x.note})`].filter(Boolean).join(' ');
        else if (x.to === 'sheet_url' && x.note && !String(w.sheet_note || '').trim()) w.sheet_note = x.note;
      }
    });
    if (title && !String(w.lectures || '').trim()) w.lectures = title;
    return w;
  }

  return { parse, plan, guess, apply, classify, linkId, split, TARGETS };
});
