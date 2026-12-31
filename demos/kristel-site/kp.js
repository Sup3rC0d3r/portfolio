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
  // issue pages: hero buttons work as tabs; each shows its section(s) in place, one at a time, with no scrolling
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
    // inside a tab, every section after the first folds under its red band; click the band to open it
    Object.keys(groupOf).forEach(function (k) {
      groupOf[k].slice(1).forEach(function (s) {
        var h = s.querySelector(':scope > .band'); if (!h) return;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'band-toggle'; b.setAttribute('aria-expanded', 'false');
        while (h.firstChild) b.appendChild(h.firstChild);
        var ic = document.createElement('span'); ic.className = 'bt-ic'; ic.setAttribute('aria-hidden', 'true'); b.appendChild(ic);
        h.appendChild(b); s.classList.add('fold', 'is-closed');
        b.addEventListener('click', function () {
          var closed = s.classList.toggle('is-closed'); b.setAttribute('aria-expanded', String(!closed));
        });
      });
    });
    // phones get one dropdown in place of the button stack
    var pick = document.createElement('label'), sel = document.createElement('select');
    pick.className = 'tab-pick'; pick.appendChild(document.createTextNode('Choose a section'));
    btns.forEach(function (b, k) { var o = document.createElement('option'); o.value = k; o.textContent = b.textContent.trim(); sel.appendChild(o); });
    pick.appendChild(sel); tabs.parentNode.insertBefore(pick, tabs.nextSibling); tabs.classList.add('has-pick');
    sel.addEventListener('change', function () {
      show(+sel.value);
      if (history.replaceState) history.replaceState(null, '', btns[+sel.value].getAttribute('href'));
    });
    var show = function (i, scroll) {
      sel.value = i;
      btns.forEach(function (b, k) {
        if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
        (groupOf[k] || []).forEach(function (s) { s.hidden = k !== i; });
      });
    };
    btns.forEach(function (b, i) {
      b.addEventListener('click', function (e) {
        e.preventDefault(); show(i);
        if (history.replaceState) history.replaceState(null, '', b.getAttribute('href'));
      });
    });
    var fromHash = starts.findIndex(function (s) { return s && '#' + s.id === location.hash; });
    var def = tabs.getAttribute('data-default');
    var di = def ? starts.findIndex(function (s) { return s && s.id === def; }) : 0;
    show(fromHash > -1 ? fromHash : (di > -1 ? di : 0));
  }
  // back to the portfolio: return to the section the visitor came from, with the website card in view
  var back = document.querySelector('.back-pf');
  if (back) {
    try { var from = sessionStorage.getItem('kpFrom'); if (from) back.setAttribute('href', '../../examples.html#' + from); } catch (e) {}
    back.addEventListener('click', function () { try { sessionStorage.setItem('kpReturn', sessionStorage.getItem('kpFrom') || 'web'); } catch (e) {} });
  }
  // back to top, once the page has been scrolled a screen or so
  var top = document.createElement('button'); top.type = 'button'; top.className = 'to-top'; top.hidden = true;
  top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15V6M5.5 10 10 5.5 14.5 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(top);
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); var m = document.getElementById('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); } });
  window.addEventListener('scroll', function () { top.hidden = window.pageYOffset < 700; }, { passive: true });
  // press: show the first six, the rest behind one button
  document.querySelectorAll('.press').forEach(function (ul) {
    var items = [].slice.call(ul.children), keep = 6;
    if (items.length <= keep + 1) return;
    items.slice(keep).forEach(function (li) { li.hidden = true; });
    var wrap = document.createElement('p'), b = document.createElement('button');
    wrap.className = 'press-more'; b.type = 'button'; b.className = 'btn';
    b.textContent = 'Show all ' + items.length + ' press items';
    b.addEventListener('click', function () {
      items.forEach(function (li) { li.hidden = false; });
      wrap.remove(); var a = items[keep].querySelector('a'); if (a) a.focus();
    });
    wrap.appendChild(b); ul.parentNode.insertBefore(wrap, ul.nextSibling);
  });
})();
