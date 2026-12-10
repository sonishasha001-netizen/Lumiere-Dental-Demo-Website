(function () {
  var STORAGE_KEY = 'lumiere_theme';
  var root = document.documentElement;
  var toggleBtn = document.getElementById('themeToggle');

  function applyTheme(theme) {
    var next = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
      toggleBtn.setAttribute('title', next === 'light' ? 'Switch to Dark Luxury theme' : 'Switch to Light Luxury theme');
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}
  }

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved);
    } else {
      applyTheme(root.getAttribute('data-theme') || 'dark');
    }
  } catch (e) {
    applyTheme('dark');
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
})();
