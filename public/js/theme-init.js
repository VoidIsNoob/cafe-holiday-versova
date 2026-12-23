/* Runs before paint: no flash of the wrong theme, no external requests.
   After-dark choco is the house default; daylight beige is the opt-in.
   The key names and default must match KEYS and initToggles in main.js. */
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
