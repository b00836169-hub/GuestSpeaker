// Brand ident bumper: plays once per browser tab, like a short network
// ident before a show starts. Skips entirely for repeat navigations in
// the same session and for reduced-motion.
(function () {
  var seen;
  try { seen = sessionStorage.getItem('ident-seen'); } catch (e) { seen = '1'; }
  if (seen) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { sessionStorage.setItem('ident-seen', '1'); } catch (e) {}
  if (reduced) return;
  window.__identPlayed = true;

  var el = document.createElement('div');
  el.className = 'brand-ident';
  el.innerHTML =
    '<div class="brand-ident-dot"></div>' +
    '<div class="brand-ident-word"></div>' +
    '<div class="brand-ident-tag mono">SEASON 01 &middot; DIGITAL PLATFORMS</div>';
  document.body.appendChild(el);

  var wordEl = el.querySelector('.brand-ident-word');
  var words = 'My Semester, in Scenes'.split(' ');
  wordEl.innerHTML = words
    .map(function (w, i) { return '<span style="--i:' + i + '">' + w + '</span>'; })
    .join(' ');

  requestAnimationFrame(function () {
    requestAnimationFrame(function () { el.classList.add('is-in'); });
  });

  setTimeout(function () {
    el.classList.add('is-out');
    el.addEventListener('transitionend', function () { el.remove(); }, { once: true });
    setTimeout(function () { if (el.parentNode) el.remove(); }, 900);
  }, 1500);
})();
