/* Runs before paint: no flash of the wrong theme, no external requests.
   Daylight beige is the house default; after-dark choco is the alternative. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var theme = 'dark';
  var a11y = false;
  try {
    var storedTheme = localStorage.getItem('ch-theme');
    if (storedTheme === 'light' || storedTheme === 'dark') theme = storedTheme;
    a11y = localStorage.getItem('ch-a11y') === 'on';
  } catch (error) {
    /* Storage can be blocked; daylight is the intended default. */
  }

  root.setAttribute('data-theme', theme);
  if (a11y) root.setAttribute('data-a11y', 'on');

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#eadcc8' : '#1a120e');
})();
