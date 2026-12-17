$("nav").load("nav.html", function () {
  var $nav = $(this), $menu = $nav.find('#menu');
  var $btn = $('<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="menu"><span class="mt-label">Menu</span><span class="mt-here"></span><span class="mt-icon" aria-hidden="true"><i></i><i></i><i></i></span></button>');
  $nav.prepend($btn);
  // mark the current page (re-run when the hash changes on the same page)
  function mark() {
    var here = location.pathname.split('/').pop() || 'index.html', hash = location.hash;
    $menu.find('a').removeAttr('aria-current').parent().removeClass('current');
    $menu.find('a').each(function () {
      var h = $(this).attr('href'), page = h.split('#')[0], hh = h.indexOf('#') > -1 ? '#' + h.split('#')[1] : '';
      if (page === here && (!hh || hh === hash || (here === 'demos.html' && !hash && hh === '#learning'))) $(this).attr('aria-current', 'page').parent().addClass('current');
    });
    $btn.find('.mt-here').text($menu.find('.current a').first().text() || 'Start Here');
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
    ['index.html', 'Start', 'Here', 'images/logo-color.png', ' sm-logo'],
    ['about.html', 'Who I', 'Am', 'images/profile-2025.jpg'],
    ['resume.html', 'What I', 'Do', 'images/idea-media.png'],
    ['demos.html#learning', 'Learning', 'Experiences', 'images/HUD.png'],
    ['demos.html#communications', 'Branding &amp; Visual', 'Design', 'images/comms/card-kristel-brand.jpg'],
    ['demos.html#videos', 'Video', 'Production', 'images/comms/northside-poster.jpg'],
    ['demos.html#web', 'Web', 'Design', 'images/comms/card-website.jpg'],
    ['demos.html#writing', 'Writing &amp;', 'Copy', 'images/comms/card-press.jpg']
  ];
  var cur = here + (location.hash || '');
  var html = '<div class="see-more"><button type="button" class="see-more-btn" aria-expanded="false" aria-controls="seeMorePanel">See more <span class="sm-caret" aria-hidden="true"></span></button>' +
    '<div class="see-more-panel" id="seeMorePanel" hidden><div class="sm-grid">';
  items.forEach(function (it) {
    if (it[0] === cur || (it[0] === 'index.html' && here === 'index.html')) return;
    html += '<a class="sm-tile' + (it[4] || '') + '" href="' + it[0] + '"><img src="' + it[3] + '" alt="" loading="lazy"><span>' + it[1] + ' <b>' + it[2] + '</b></span></a>';
  });
  html += '<a class="sm-tile sm-li" href="connect.html"><span>Connect <b>With Me</b></span></a></div></div></div>';
  var $sm = $(html).insertBefore($foot), $b = $sm.find('.see-more-btn'), $p = $sm.find('.see-more-panel');
  var $f = $('footer.footer').first();
  function fit() { var pl = $sm.parent().offset().left; $sm.css({ width: $f.outerWidth() + 'px', marginLeft: ($f.offset().left - pl) + 'px', marginRight: 0 }); }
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
