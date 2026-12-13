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
  window.__identWillPlay = true;

  var el = document.createElement('div');
  el.className = 'brand-ident';
  el.innerHTML =
    '<video class="brand-ident-video" muted autoplay playsinline></video>' +
    '<div class="brand-ident-dot"></div>' +
    '<div class="brand-ident-word"></div>' +
    '<div class="brand-ident-tag mono">SEASON 01 &middot; DIGITAL PLATFORMS</div>';
  document.body.appendChild(el);

  var wordEl = el.querySelector('.brand-ident-word');
  var words = 'My Semester, in Scenes'.split(' ');
  wordEl.innerHTML = words
    .map(function (w, i) { return '<span style="--i:' + i + '">' + w + '</span>'; })
    .join(' ');

  function reveal() {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.classList.add('is-in'); });
    });
  }
  function dismiss(after) {
    setTimeout(function () {
      el.classList.add('is-out');
      window.dispatchEvent(new Event('brand-ident:clearing'));
      el.addEventListener('transitionend', function () { el.remove(); }, { once: true });
      setTimeout(function () { if (el.parentNode) el.remove(); }, 900);
    }, after);
  }

  // Optional intro video: assets/intro.mp4. If it is not there yet, or
  // the browser can't play it, this silently falls back to the plain
  // dot-and-wordmark ident above with its own fixed timing.
  var video = el.querySelector('.brand-ident-video');
  var settled = false;
  function fallback() {
    if (settled) return;
    settled = true;
    el.classList.add('no-video');
    reveal();
    dismiss(1500);
  }
  video.addEventListener('error', fallback);
  video.addEventListener('loadedmetadata', function () {
    if (settled) return;
    settled = true;
    el.classList.add('has-video');
    var durationMs = (isFinite(video.duration) ? video.duration : 8) * 1000;
    setTimeout(reveal, Math.max(0, durationMs - 2200));
    dismiss(durationMs + 300);
  });
  video.src = 'assets/intro.mp4';
  // If neither event fires quickly (slow network, odd format), don't
  // leave the page covered forever.
  setTimeout(fallback, 2500);
})();
