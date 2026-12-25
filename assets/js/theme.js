/* Runs in <head> before first paint so the page never flashes the wrong theme. */
(function () {
  var t = null;
  try { t = localStorage.getItem('theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    var d = document.documentElement.getAttribute('data-default-theme');
    if (d === 'light' || d === 'dark') t = d;
    else t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
})();
