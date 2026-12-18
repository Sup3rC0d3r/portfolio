// Phones: turn the prose sections on Who I Am and What I Do into tap-to-open dropdowns.
(function () {
  var $col = $('.about-copy').length ? $('.about-copy') : $('main .col.span_2_of_3').first();
  if (!$col.length || !/about\.html|resume\.html/.test(location.pathname)) return;
  $col.addClass('acc-wrap');
  $col.children('h2').each(function (i) {
    var $h = $(this), $body = $h.nextUntil('h2').wrapAll('<div class="acc-body"></div>').parent();
    var id = 'acc-' + i;
    $body.attr('id', id);
    $h.wrapInner('<button type="button" class="acc-btn" aria-expanded="false" aria-controls="' + id + '"></button>');
    $h.add($body).wrapAll('<div class="acc' + '' + '"></div>');
  });
  $col.on('click', '.acc-btn', function () {
    var $a = $(this).closest('.acc').toggleClass('open');
    $(this).attr('aria-expanded', $a.hasClass('open'));
  });
})();
