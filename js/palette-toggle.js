// Day/night toggle for the festival palette. Default is Night Valley;
// clicking switches to Golden Hour and remembers the choice.
(function () {
  function isDay() {
    return document.documentElement.getAttribute('data-palette') === 'golden-hour';
  }
  function render(btn) {
    btn.textContent = isDay() ? 'Night mode' : 'Day mode';
    btn.setAttribute('aria-pressed', String(isDay()));
  }
  document.querySelectorAll('[data-palette-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = isDay() ? 'night-valley' : 'golden-hour';
      document.documentElement.setAttribute('data-palette', next);
      try { localStorage.setItem('palette-mode', isDay() ? 'day' : 'night'); } catch (e) {}
      render(btn);
    });
    render(btn);
  });
})();
