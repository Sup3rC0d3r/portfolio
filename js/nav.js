// A browser that saved a page before Dec 23, 2026 can keep showing that old copy.
// Every current page links main.css with a ?v= number. If this one doesn't, it's an old copy:
// get the fresh page and reload, once per page and visit, so it can never loop.
(function () {
  if (document.querySelector('link[href*="main.css?v="]') || !window.fetch) return;
  var key = 'fresh:' + location.pathname;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) { return; }
  fetch(location.href, { cache: 'reload' }).then(function (r) { if (r.ok) location.reload(); }).catch(function () {});
})();

// the ?v= number skips a menu the browser saved earlier
$("nav").load("nav.html?v=20270102a", function () {
  var $nav = $(this), $menu = $nav.find('#menu');
  if (window.siteAudience) siteAudience.reorder($menu.find('.wt'));   // visitors from mccroreymedia.com (audience.js)
  // small line icons for each menu item
  var ICONS = {
    'index.html': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    'about.html': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    'skills.html': '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    'examples.html#learning': '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
    'examples.html#communications': '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    'examples.html#videos': '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 2l4 4 4-4"/><path d="M10 10l5 2.5-5 2.5z"/>',
    'examples.html#web': '<path d="M8 8l-5 4 5 4"/><path d="M16 8l5 4-5 4"/><path d="M14 5l-4 14"/>',
    'examples.html#writing': '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
    'numbers.html': '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    'connect.html': '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6"/><path d="M8 7.5v.01"/><path d="M12 17v-6"/><path d="M12 13.5c0-1.5 1-2.5 2.5-2.5S17 12 17 13.5V17"/>'
  };
  $menu.find('a').each(function () { var d = ICONS[$(this).attr('href')]; if (!d || $(this).find('.mi').length) return; var svg = '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; var $s = $(this).children('span'); ($s.length ? $s : $(this)).prepend(svg); });
  // phones call the connect item "Let's Connect"; desktop keeps "Connect With Me"
  $menu.find('li.connect a').contents().filter(function () { return this.nodeType === 3 && $.trim(this.nodeValue); }).replaceWith('<span class="lbl-d"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>Connect With Me</span><span class="lbl-m">Let\'s Connect</span>');
  // "Work Examples" picture menu: click/tap toggles it (hover and keyboard focus open it on desktop through CSS)
  var $work = $menu.find('li.work'), $wb = $work.find('.work-btn');
  function setWork(open) { $work.toggleClass('open', open); $wb.attr('aria-expanded', open ? 'true' : 'false'); }
  $wb.on('click', function (e) { e.stopPropagation(); setWork(!$work.hasClass('open')); });
  $(document).on('click', function (e) { if (!$(e.target).closest('li.work').length) setWork(false); });
  $work.on('click', 'a', function () { setWork(false); $work.addClass('hush'); $(this).blur(); });
  $work.on('mouseleave', function () { $work.removeClass('hush'); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape' && $work.hasClass('open')) { setWork(false); $wb.focus(); } });
  var $btn = $('<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="menu"><span class="mt-label">Menu</span><span class="mt-here"></span><span class="mt-icon" aria-hidden="true"><i></i><i></i><i></i></span></button>');
  $nav.prepend($btn);
  // mark the current page (re-run when the hash changes on the same page)
  function mark() {
    var here = location.pathname.split('/').pop() || 'index.html', hash = location.hash;
    $menu.find('a').removeAttr('aria-current').parent().removeClass('current');
    $menu.find('a').each(function () {
      var h = $(this).attr('href'), page = h.split('#')[0], hh = h.indexOf('#') > -1 ? '#' + h.split('#')[1] : '';
      if (page === here && (!hh || hh === hash || (here === 'examples.html' && !hash && hh === '#learning'))) $(this).attr('aria-current', 'page').parent().addClass('current');
    });
    $menu.find('li.work').toggleClass('current', $menu.find('.wt[aria-current]').length > 0);
    $btn.find('.mt-here').text('');
    // phones: the menu bar shows the page's block label instead of "Menu" (his call); Start Here keeps "Menu"
    $('.in-bar').removeClass('in-bar');
    var $lab = $('#pageHeader').not('.group-title');
    if (!$lab.length) {
      var id = (location.hash || '').slice(1), $g = id ? $('.work-group#' + id) : $();
      if (!$g.length || $g.is('[hidden]')) $g = $('.work-group').not('[hidden]').first();
      $lab = $g.children('h1.group-title').first();
    }
    if ($lab.length) { $lab.addClass('in-bar'); $btn.find('.mt-label').html($lab.html()).addClass('mt-page'); }
    else $btn.find('.mt-label').text('Menu').removeClass('mt-page');
  }
  mark();
  // equalize sets inline heights on the nav; clear them so the phone menu can open fully
  function unheight() { $nav.add($nav.children()).css('height', ''); }
  unheight();
  function setOpen(open) { unheight(); $nav.toggleClass('open', open); $btn.attr('aria-expanded', open ? 'true' : 'false'); }
  $btn.on('click', function () { setOpen(!$nav.hasClass('open')); });
  $menu.on('click', 'a', function () { setOpen(false); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape' && $nav.hasClass('open')) { setOpen(false); $btn.focus(); } });
  $(window).on('hashchange pageshow', function () { setOpen(false); mark(); });
  $(window).on('load resize', unheight);
});

// "See more" dropdown above the footer (every page except Connect With Me)
$(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  if (here === 'connect.html') return;
  var $foot = $('footer.footer').first().closest('.section.group');
  if (!$foot.length) return;
  var items = [
    ['index.html', 'Start', 'Here', 'images/logo-ridge.svg', ' sm-logo'],
    ['about.html', 'Who', 'I Am', 'images/web/profile-2025-560.webp'],
    ['skills.html', 'What I', 'Do', 'images/web/idea-media-560.webp'],
    ['examples.html#learning', 'Learning', 'Experiences', 'images/web/YamahaPoster-800.webp', '', 'background:#000'],
    ['examples.html#communications', 'Branding &amp; Visual', 'Design', 'images/web/card-kristel-brand-560.webp'],
    ['examples.html#videos', 'Video', 'Production', 'images/web/Intro-800.webp', '', 'background:#fff'],
    ['examples.html#web', 'Web', 'Design', 'images/web/card-website-560.webp'],
    ['examples.html#writing', 'Writing &amp;', 'Copy', 'images/web/card-press-560.webp']
  ];
  var cur = here + (location.hash || '');
  var html = '<div class="see-more"><button type="button" class="see-more-btn" aria-expanded="false" aria-controls="seeMorePanel"><span class="sm-txt">See more<span class="sm-ext"> of my work</span></span> <span class="sm-caret" aria-hidden="true"></span></button>' +
    '<div class="see-more-panel" id="seeMorePanel" hidden><div class="sm-grid">';
  items.forEach(function (it) {
    if (it[0] === cur || (it[0] === 'index.html' && here === 'index.html')) return;
    html += '<a class="sm-tile' + (it[4] || '') + '" href="' + it[0] + '"><img src="' + it[3] + '" alt="" loading="lazy"' + (it[5] ? ' style="object-fit:contain;object-position:top;' + it[5] + '"' : '') + '><span>' + it[1] + ' <b>' + it[2] + '</b></span></a>';
  });
  html += '<a class="sm-tile sm-li" href="connect.html"><span>Connect <b>With Me</b></span></a></div></div></div>';
  var $sm = $(html).insertBefore($foot), $b = $sm.find('.see-more-btn'), $p = $sm.find('.see-more-panel');
  if (window.siteAudience) siteAudience.reorder($sm.find('.sm-tile'));
  var $f = $('footer.footer').first();
  function fit() { if ($sm.hasClass('acc-more')) { $sm.css({ width: '', marginLeft: '', marginRight: '' }); return; } var pl = $sm.parent().offset().left; $sm.css({ width: $f.outerWidth() + 'px', marginLeft: ($f.offset().left - pl) + 'px', marginRight: 0 }); }
  fit(); $(window).on('resize load', fit);
  $b.on('click', function () {
    var open = $b.attr('aria-expanded') !== 'true';
    $b.attr('aria-expanded', open ? 'true' : 'false'); $sm.toggleClass('open', open);
    if (open) { $p.prop('hidden', false); } else { $p.prop('hidden', true); }
  });
  $(window).on('hashchange', function () { $b.attr('aria-expanded', 'false'); $sm.removeClass('open'); $p.prop('hidden', true); });
});

// Fill gaps: in a 3-column card grid, stretch the last card so no row is left with empty space
$(function () {
  function fill() {
    $('.comms-grid').each(function () {
      var g = this;
      $(g).children('.auto-span').removeClass('auto-span span-all span-two');
      if (g.offsetParent === null) return;
      var cols = getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length;
      if (cols !== 3) return;
      var kids = $(g).children('.col').filter(function () { return this.offsetParent !== null; }).get();
      var units = 0;
      kids.forEach(function (k) { units += k.classList.contains('span-two') ? 2 : (k.classList.contains('span-all') ? 3 : 1); });
      var r = units % 3, last = kids[kids.length - 1];
      if (!r || !last || last.classList.contains('span-all') || last.classList.contains('video-card')) return;
      $(last).addClass(r === 2 ? 'auto-span span-all span-two' : 'auto-span span-all');
    });
  }
  setTimeout(fill, 50);
  $(window).on('resize hashchange', function () { setTimeout(fill, 60); });
  $(document).on('click', '.picker-list [role="option"]', function () { setTimeout(fill, 60); });
});
