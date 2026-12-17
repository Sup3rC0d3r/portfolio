$("nav").load("nav.html", function () {
  var $nav = $(this), $menu = $nav.find('#menu');
  // mark the current page
  var here = location.pathname.split('/').pop() || 'index.html', hash = location.hash;
  $menu.find('a').each(function () {
    var h = $(this).attr('href'), page = h.split('#')[0], hh = h.indexOf('#') > -1 ? '#' + h.split('#')[1] : '';
    if (page === here && (!hh || hh === hash || (here === 'demos.html' && !hash && hh === '#learning'))) $(this).attr('aria-current', 'page').parent().addClass('current');
  });
  // phone menu toggle
  var label = ($menu.find('.current a').text() || 'Menu');
  var $btn = $('<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="menu"><span class="mt-label">Menu</span><span class="mt-here"></span><span class="mt-icon" aria-hidden="true"><i></i><i></i><i></i></span></button>');
  if ($menu.find('.current').length) $btn.find('.mt-here').text(label);
  $nav.prepend($btn);
  function setOpen(open) { $nav.toggleClass('open', open); $btn.attr('aria-expanded', open ? 'true' : 'false'); }
  $btn.on('click', function () { setOpen(!$nav.hasClass('open')); });
  $menu.on('click', 'a', function () { setOpen(false); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape' && $nav.hasClass('open')) { setOpen(false); $btn.focus(); } });
  $(window).on('hashchange', function () { setOpen(false); });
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
    ['resume.html', 'What I', 'Do', 'images/idea.png'],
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
