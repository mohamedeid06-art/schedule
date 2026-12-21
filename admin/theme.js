// Applies the saved theme before the page paints (no flash). 'auto' follows the device.
(function () {
  var t = 'auto';
  try { t = localStorage.getItem('m30-theme') || 'auto'; } catch (e) { /* private mode */ }
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
})();
