// Early theme initializer loaded in <head> before first paint to prevent light/dark FOUC.
(function () {
  try {
    var saved = localStorage.getItem('dshub-theme');
    var dark = saved ? saved === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
