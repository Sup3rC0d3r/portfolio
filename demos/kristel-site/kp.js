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
      f.title = 'A message from Kristel';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      b.replaceWith(f);
    });
  });
})();
