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

  // Section headings get a scroll-scrubbed version: instead of a single
  // timed reveal, each word's opacity/position is driven directly by how
  // far the heading has travelled through the viewport, so the type
  // visibly animates as you scroll rather than firing once and stopping.
  // There's no audio track on the site to sync to a beat, so this ties
  // the motion to scroll position, which is the rhythm we actually have.
  var scrollHosts = Array.prototype.slice.call(
    document.querySelectorAll('.lineup-title, .showdown-title, .companies-title, .footer-line')
  );
  if (scrollHosts.length) {
    scrollHosts.forEach(function (el) {
      el.classList.add('kinetic-host', 'kinetic-scroll');
      splitWords(el);
    });

    var vh = window.innerHeight;
    var ticking = false;

    function update() {
      ticking = false;
      scrollHosts.forEach(function (el) {
        var r = el.getBoundingClientRect();
        // Progress climbs from 0 (heading just entering the bottom of the
        // viewport) to 1 (heading has reached the upper third) and eases
        // back down slightly if it scrolls further up, so it only ever
        // looks "finished" while roughly in reading position.
        var p = (vh * 0.92 - r.top) / (vh * 0.55);
        if (p < 0) p = 0;
        if (p > 1) p = 1;
        el.style.setProperty('--p', p.toFixed(3));
      });
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      vh = window.innerHeight;
      onScroll();
    });
    update();
  }
})();
