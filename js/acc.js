// Tap-to-open dropdowns on phones: the prose sections and sidebars on Who I Am and
// What I Do, and the Learning Experiences cards. Desktop looks the same as before.
(function () {
  var n = 0;
  function make($h, $body, extra) {
    if (!$h.length || !$body.length) return;
    var id = 'acc-' + (n++);
    $body = $body.wrapAll('<div class="acc-body"></div>').parent().attr('id', id);
    $h.wrapInner('<button type="button" class="acc-btn" aria-expanded="false" aria-controls="' + id + '"></button>');
    $h.add($body).wrapAll('<div class="acc' + (extra ? ' ' + extra : '') + '"></div>');
  }
  $(document).on('click', '.acc-btn', function () {
    var $a = $(this).closest('.acc').toggleClass('open');
    $(this).attr('aria-expanded', $a.hasClass('open'));
  });

  var page = location.pathname.split('/').pop();
  if (/^(about|resume)\.html$/.test(page)) {
    var $col = $('.about-copy').length ? $('.about-copy') : $('main .col.span_2_of_3').first();
    $col.addClass('acc-wrap');
    $col.children('h2').each(function () { make($(this), $(this).nextUntil('h2')); });
    // Sidebar sections (At a glance, Tools, Skills, The Lowdown); the name heading stays put.
    $('.side-panel > h2.side-name').each(function () {
      var $h = $(this);
      if ($h.next().is('.side-role')) return;
      make($h, $h.nextUntil('h2, .side-linkedin'), 'acc-side');
    });
    $('.side-panel').addClass('acc-wrap');
  }
  // Learning Experiences cards: the title opens the description and the demo button (phones only,
  // because desktop card layout lines the buttons up along the bottom of each row).
  if (page === 'demos.html' && window.innerWidth <= 800) {
    $('#learning .col').each(function () {
      var $h = $(this).children('h2').first();
      if ($h.length) make($h, $h.nextAll(), 'acc-card');
    });
  }
})();
