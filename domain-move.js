/* ==========================================================================
   Domain move: github.io  ->  mecha30.com
   On the old GitHub Pages address this sends the visitor to the same page on
   mecha30.com and carries their saved data (section, finished tasks, guide
   progress, theme, midterm checklists) along in the URL fragment, which is
   never sent to any server. On mecha30.com it writes that data back into
   localStorage before the app reads it, then cleans the address bar.
   Must load synchronously in <head>, before data.js / app.js.
   ========================================================================== */
(function () {
  var NEW_ORIGIN = 'https://mecha30.com';
  var OLD_BASE = /^\/schedule(?=\/|$)/;        // GitHub Pages serves the repo under /schedule
  var KEY_RE = /^(cufe_|mid-)/;                 // keys the site saves
  var MARK = 'cufe-move=';

  function b64encode(str) { return btoa(unescape(encodeURIComponent(str))); }
  function b64decode(str) { return decodeURIComponent(escape(atob(str))); }

  // ---- Old address: collect data and redirect --------------------------------
  if (/\.github\.io$/i.test(location.hostname)) {
    var data = {}, count = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (KEY_RE.test(k)) { data[k] = localStorage.getItem(k); count++; }
      }
    } catch (e) {}

    var path = location.pathname.replace(OLD_BASE, '') || '/';
    var oldHash = location.hash.replace(/^#/, '');
    var hash = '';
    if (count) {
      try {
        hash = '#' + MARK + encodeURIComponent(b64encode(JSON.stringify(data)));
        if (oldHash) hash += '&h=' + encodeURIComponent(oldHash);
      } catch (e) { hash = oldHash ? '#' + oldHash : ''; }
    } else if (oldHash) {
      hash = '#' + oldHash;
    }
    location.replace(NEW_ORIGIN + path + location.search + hash);
    return;
  }

  // ---- New address: restore carried data -------------------------------------
  if (location.hash.indexOf('#' + MARK) !== 0) return;
  var m = location.hash.match(/^#cufe-move=([^&]*)(?:&h=(.*))?$/);
  if (!m) return;

  try {
    var incoming = JSON.parse(b64decode(decodeURIComponent(m[1])));
    Object.keys(incoming).forEach(function (key) {
      if (!KEY_RE.test(key)) return;
      var oldVal = incoming[key];
      var curVal = localStorage.getItem(key);
      if (curVal === null) { localStorage.setItem(key, oldVal); return; }
      // Both exist: merge lists and objects, otherwise keep what is already here.
      try {
        var a = JSON.parse(oldVal), b = JSON.parse(curVal);
        if (Array.isArray(a) && Array.isArray(b)) {
          var merged = b.slice();
          a.forEach(function (x) { if (merged.indexOf(x) === -1) merged.push(x); });
          localStorage.setItem(key, JSON.stringify(merged));
        } else if (a && b && typeof a === 'object' && typeof b === 'object') {
          var obj = {}, p;
          for (p in a) obj[p] = a[p];
          for (p in b) obj[p] = b[p];
          localStorage.setItem(key, JSON.stringify(obj));
        }
      } catch (e) {}
    });
  } catch (e) {}

  var rest = m[2] ? '#' + decodeURIComponent(m[2]) : '';
  try { history.replaceState(null, '', location.pathname + location.search + rest); }
  catch (e) { location.hash = rest; }
})();
