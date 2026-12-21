// Applies the saved theme before the page paints (no flash). Light unless the person picked dark or 'auto' (follow the device).
(function () {
  var t = 'light';
  try { t = localStorage.getItem('m30-theme') || 'light'; } catch (e) { /* private mode */ }
  document.documentElement.setAttribute('data-theme', t === 'dark' || t === 'auto' ? t : 'light');
})();
