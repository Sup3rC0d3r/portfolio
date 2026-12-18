// Menu button (phones), Issues submenu, and click-to-play video.
(function () {
  var bar = document.querySelector('.topbar'), mb = document.querySelector('.menu-btn');
  if (mb) mb.addEventListener('click', function () {
    var open = bar.classList.toggle('open'); mb.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.sub-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.parentNode, open = li.classList.toggle('open'); b.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.has-sub.open').forEach(function (li) { li.classList.remove('open'); li.querySelector('.sub-btn').setAttribute('aria-expanded', 'false'); });
    if (bar.classList.contains('open')) { bar.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.focus(); }
  });
  document.querySelectorAll('.nav a[href^="#"], .hero-btns a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () { bar.classList.remove('open'); if (mb) mb.setAttribute('aria-expanded', 'false'); });
  });
  document.querySelectorAll('.yt-play').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-id') + '?autoplay=1&playsinline=1&rel=0';
      f.title = (b.getAttribute('aria-label') || 'Video').replace('Play video: ', '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      b.replaceWith(f);
    });
  });
  // supporters slider: arrows, dots, swipe, arrow keys
  document.querySelectorAll('.slider').forEach(function (sl) {
    var slides = sl.querySelectorAll('.slide'), dots = sl.querySelectorAll('.dot'), cur = 0, x0 = null;
    function show(i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.hidden = k !== cur; });
      dots.forEach(function (d, k) { if (k === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    }
    sl.querySelector('.s-prev').addEventListener('click', function () { show(cur - 1); });
    sl.querySelector('.s-next').addEventListener('click', function () { show(cur + 1); });
    dots.forEach(function (d) { d.addEventListener('click', function () { show(+d.getAttribute('data-i')); }); });
    sl.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    sl.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    sl.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
  });
  // issue pages: hero buttons work as tabs; each shows its section(s), one at a time
  var tabs = document.querySelector('.hero-btns.tabs');
  if (tabs) {
    var btns = [].slice.call(tabs.querySelectorAll('a[href^="#"]'));
    var secs = [].slice.call(document.querySelectorAll('main > .sec'));
    var starts = btns.map(function (b) { return document.getElementById(b.getAttribute('href').slice(1)); });
    var groupOf = {}, cur = null;
    secs.forEach(function (s) {
      var i = starts.indexOf(s); if (i > -1) cur = i;
      if (cur !== null) { groupOf[cur] = groupOf[cur] || []; groupOf[cur].push(s); }
    });
    var show = function (i, scroll) {
      btns.forEach(function (b, k) {
        if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
        (groupOf[k] || []).forEach(function (s) { s.hidden = k !== i; });
      });
      if (scroll && starts[i]) starts[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    btns.forEach(function (b, i) {
      b.addEventListener('click', function (e) {
        e.preventDefault(); show(i, true);
        if (history.replaceState) history.replaceState(null, '', b.getAttribute('href'));
      });
    });
    var fromHash = starts.findIndex(function (s) { return s && '#' + s.id === location.hash; });
    var def = tabs.getAttribute('data-default');
    var di = def ? starts.findIndex(function (s) { return s && s.id === def; }) : 0;
    show(fromHash > -1 ? fromHash : (di > -1 ? di : 0), fromHash > -1);
  }
})();
