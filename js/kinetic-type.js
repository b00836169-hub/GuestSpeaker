// Kinetic typography for the two "title sequence" moments: the
// homepage trailer title and each episode's title. Splits the text
// into per-word spans with a staggered delay; the episode titles ride
// the site's existing reveal-on-scroll class, the homepage title (which
// is on screen from the first frame, so has no scroll reveal) gets its
// own small timer, synced to run just after the brand ident clears.
(function () {
  function splitWords(el) {
    var i = 0;
    var nodes = Array.prototype.slice.call(el.childNodes);
    var frag = document.createDocumentFragment();
    nodes.forEach(function (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        var parts = node.textContent.split(/(\s+)/);
        parts.forEach(function (part) {
          if (part.trim() === '') {
            if (part) frag.appendChild(document.createTextNode(part));
            return;
          }
          var span = document.createElement('span');
          span.className = 'kinetic-word';
          span.style.setProperty('--i', i++);
          span.textContent = part;
          frag.appendChild(span);
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        node.classList.add('kinetic-word');
        node.style.setProperty('--i', i++);
        frag.appendChild(node);
      }
    });
    el.innerHTML = '';
    el.appendChild(frag);
  }

  var epTitle = document.querySelector('.ep-title');
  if (epTitle) {
    epTitle.classList.add('kinetic-host');
    splitWords(epTitle);
  }

  var heroH1 = document.querySelector('.hero-title h1');
  if (heroH1) {
    heroH1.classList.add('kinetic-host', 'kinetic-onload');
    splitWords(heroH1);
    var show = function () {
      requestAnimationFrame(function () { heroH1.classList.add('is-in'); });
    };
    if (window.__identWillPlay) {
      window.addEventListener('brand-ident:clearing', show, { once: true });
    } else {
      setTimeout(show, 150);
    }
  }
})();
