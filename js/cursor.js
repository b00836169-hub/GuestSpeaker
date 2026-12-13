// A small festival-wristband tag that trails the real pointer instead of
// the system arrow. Desktop/trackpad only (pointer: fine) — touch devices
// keep their native pointer untouched, and we never hijack this on a
// screen that can't hover in the first place.
(function () {
  if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="custom-cursor-string"></span><span class="custom-cursor-tag"><img src="assets/cursor-wristband.webp" alt="" width="240" height="240"></span>';
  document.documentElement.classList.add('has-custom-cursor');

  var mx = -100, my = -100; // real pointer target
  var cx = -100, cy = -100; // eased position actually drawn
  var vx = 0;
  var ready = false;

  function onMove(e) {
    mx = e.clientX; my = e.clientY;
    if (!ready) { cx = mx; cy = my; ready = true; document.body.appendChild(cursor); }
  }
  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('mouseleave', function () { cursor.classList.add('is-hidden'); });
  window.addEventListener('mouseenter', function () { cursor.classList.remove('is-hidden'); });

  function tick() {
    var dx = mx - cx, dy = my - cy;
    cx += dx * 0.18;
    cy += dy * 0.18;
    vx = vx * 0.8 + dx * 0.2;
    var tilt = Math.max(-18, Math.min(18, vx * 0.5));
    cursor.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
    cursor.style.setProperty('--tilt', tilt.toFixed(1) + 'deg');
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  var hoverables = 'a, button, .btn, [role="button"], input, textarea, select, .lineup-card, .showdown-card';
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest && e.target.closest(hoverables)) cursor.classList.add('is-active');
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest && e.target.closest(hoverables)) cursor.classList.remove('is-active');
  });
})();
