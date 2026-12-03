/*
 * Applies the stored theme before first paint so the wall screen never flashes the wrong
 * theme (TODO-231). Loaded as a blocking <script src> in <head>, before style.css, rather
 * than inline, so it keeps working under a Content-Security-Policy without 'unsafe-inline'.
 * Must use the same key as THEME_KEY in app.js (checked by theme.test.js).
 */
(function () {
  try {
    var stored = localStorage.getItem('ops-theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
    }
  } catch (e) { /* storage unavailable: keep the dark default from <html> */ }
})();
