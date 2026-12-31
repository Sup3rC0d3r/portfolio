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

  // Line icons shown left of each section title (phones).
  var I = {
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14.5c2.5.3 4 2 4 4.5"/>',
    mountain: '<path d="M2 20l7-12 4 6 3-4 6 10z"/><circle cx="17" cy="5" r="2"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    heart: '<path d="M12 20s-7.5-4.5-9-9.5C2 6.5 6 4 9 5.5c1.3.6 2.2 1.6 3 2.7.8-1.1 1.7-2.1 3-2.7 3-1.5 7 1 6 5-1.5 5-9 9.5-9 9.5z"/>',
    mega: '<path d="M3 10v4h4l7 5V5L7 10z"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/>',
    video: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 2l4 4 4-4"/><path d="M10 10l5 2.5-5 2.5z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>',
    code: '<path d="M8 8l-5 4 5 4"/><path d="M16 8l5 4-5 4"/><path d="M14 5l-4 14"/>',
    tools: '<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5"/><path d="M14.5 6.5L17 4"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
  };
  var MAP = [[/designer, builder/i, 'spark'], [/education/i, 'cap'], [/community/i, 'people'], [/personal/i, 'mountain'],
    [/lowdown|short of it/i, 'list'], [/change lives|transformative/i, 'heart'], [/instructional/i, 'cap'], [/communications/i, 'mega'],
    [/video/i, 'video'], [/branding/i, 'palette'], [/technology|ai strategy/i, 'chip'], [/web design/i, 'code'],
    [/^tools/i, 'tools'], [/^skills/i, 'star']];
  function icon($h) {
    var t = $.trim($h.text()), k = null;
    MAP.some(function (m) { if (m[0].test(t)) { k = m[1]; return true; } });
    if (k) $h.find('.acc-btn').prepend('<svg class="acc-ic" viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>');
  }

  var page = location.pathname.split('/').pop();
  if (/^(about|skills)\.html$/.test(page)) {
    var $col = $('.about-copy').length ? $('.about-copy') : $('main .col.span_2_of_3').first();
    $col.addClass('acc-wrap'); $('body').addClass('acc-page');
    $col.children('h2').each(function () { make($(this), $(this).nextUntil('h2')); });
    // Sidebar sections (At a glance, Tools, Skills, The Lowdown); the name heading stays put.
    $('.side-panel > h2.side-name').each(function () {
      var $h = $(this);
      if ($h.next().is('.side-role, .m-role')) return;
      if (/at a glance/i.test($h.text())) { $h.add($h.next('ul')).addClass('m-hide'); return; }
      make($h, $h.nextUntil('h2, .side-linkedin'), 'acc-side');
    });
    $('.side-panel').addClass('acc-wrap');
    $col.add('.side-panel').find('.acc > h2').each(function () { icon($(this)); });
    // Phones: one list of dropdowns. The Short of It opens the list on Who I Am; on
    // What I Do the sidebar sections (Tools, Skills) join the end.
    if (window.innerWidth <= 800) {
      $('.side-panel .acc-side')[/^about/.test(page) ? 'prependTo' : 'appendTo']($col);
      // The "See more" dropdown (built by nav.js) joins the end of the same list.
      (function grab(tries) {
        var $sm = $('.see-more').first();
        if (!$sm.length) { if (tries < 40) setTimeout(function () { grab(tries + 1); }, 100); return; }
        $sm.addClass('acc-more').css({ width: '', marginLeft: '', marginRight: '' }).appendTo($col);
        $sm.find('.see-more-btn').prepend('<svg class="acc-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>');
      })(0);
    }
    document.documentElement.classList.remove('acc-wait');   // set in the page head; hides the list until it is built
  }
  // Work page cards (phones): the card stays as is, but its description folds into
  // a "Learn more" dropdown at the bottom of the card (his call).
  if (page === 'examples.html' && window.innerWidth <= 800) {
    $('.work-group .col p.demo').each(function (k) {
      var $p = $(this), $box = $p.parent(), id = 'lm-' + k;
      var $lm = $('<div class="learn-more"><button type="button" class="lm-btn" aria-expanded="false" aria-controls="' + id + '">Learn more<span class="lm-caret" aria-hidden="true"></span></button><div class="lm-body" id="' + id + '"></div></div>');
      $box.append($lm); $lm.find('.lm-body').append($p);
    });
    // Tiles like Start Here: title laid over the bottom of the card image, second half in gold
    $('.work-group .col').each(function () {
      var $c = $(this), $h = $c.find('h2').first(), $m = $c.children('a:has(img)').first();
      if (!$m.length) $m = $c.children('.video-frame').first();
      if (!$h.length || !$m.length) return;
      $m.wrap('<div class="wc-tile"></div>');
      var t = $h.text().split('|');
      if (t.length > 1) $h.html($('<span>').text($.trim(t[0])).html() + ' <b>' + $('<span>').text($.trim(t.slice(1).join('|'))).html() + '</b>');
      $m.parent().append($h.addClass('wc-title'));
      $c.addClass('wc-card');
    });
    // Two tiles per row like Start Here; an odd one out spans the full row (no gaps)
    $('.work-group').each(function () {
      var $cards = $(this).find('.wc-card');
      if (!$cards.length) return;
      var $grid = $('<div class="wc-grid"></div>').insertBefore($cards.first().closest('.section.group, .comms-grid'));
      $cards.each(function () { $grid.append(this); });
      if ($cards.length % 2) $cards.first().addClass('wc-wide');
      $(this).find('.section.group, .comms-grid').filter(function () { return !$(this).children().length || !$.trim($(this).text()) && !$(this).find('img, iframe').length; }).remove();
    });
    // Tapping a card's picture opens it in a popup: picture + title, full description, and its button
    var $pop = $('<dialog class="card-pop" aria-label="Project details"><button type="button" class="cp-close" aria-label="Close">&times;</button><div class="cp-inner"></div></dialog>').appendTo('body');
    function closePop() { if ($pop[0].open) $pop[0].close(); $('body').removeClass('cp-lock'); }
    $pop.on('click', '.cp-close', closePop);
    $pop.on('click', function (e) { if (e.target === this) closePop(); });
    $pop.on('close', function () { $('body').removeClass('cp-lock'); $pop.find('.cp-video').remove(); if (lastTile && !goingOut) { var f = $(lastTile).find('a, button, [tabindex]').first()[0] || lastTile; try { f.focus({ preventScroll: true }); setTimeout(function () { if (document.activeElement === document.body) f.focus({ preventScroll: true }); }, 400); } catch (e) {} } goingOut = false; });
    var lastTile = null, goingOut = false;
    document.addEventListener('click', function (e) {
      if (window.innerWidth > 800) return;
      var tile = e.target.closest && e.target.closest('.wc-card .wc-tile');
      if (!tile || tile._bypass || $pop[0].contains(tile)) return;
      e.preventDefault(); e.stopPropagation();
      if (tile._opening) return; tile._opening = true; tile.classList.add('pressed');
      setTimeout(function () { tile.classList.remove('pressed'); tile._opening = false; openPop(tile); }, 220);
    }, true);
    function openPop(tile) {
      lastTile = tile;
      var $c = $(tile).closest('.wc-card'), $in = $pop.find('.cp-inner').empty();
      var $t = $(tile).clone(); $t.find('[id]').removeAttr('id'); $t.find('a, button').attr('tabindex', '-1'); $t.find('img[srcset]').attr('sizes', '100vw');
      $in.append($t);
      $c.find('p.demo').first().clone().removeAttr('id').addClass('cp-desc').appendTo($in);
      var $orig = $c.find('.button').first();
      function ytSrc() {
        var y = $c.find('.yt-lite')[0];
        if (y) return y.getAttribute('data-list') ? 'https://www.youtube-nocookie.com/embed/videoseries?list=' + y.getAttribute('data-list') : 'https://www.youtube-nocookie.com/embed/' + y.getAttribute('data-yt');
        var h = $orig.attr('href') || $(tile).find('a[href]').attr('href') || '', m;
        if ((m = h.match(/youtube\.com\/playlist\?list=([\w-]+)/))) return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + m[1];
        if ((m = h.match(/(?:youtu\.be\/|[?&]v=)([\w-]{6,})/))) return 'https://www.youtube-nocookie.com/embed/' + m[1];
        return null;
      }
      function go() {
        // Videos play right here in the popup, in the page (no YouTube app, no full screen)
        var yt = ytSrc();
        if (yt) {
          var f = document.createElement('iframe');
          f.src = yt + (yt.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&playsinline=1';
          f.title = $.trim($c.find('h2').first().text()) || 'Video';
          f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
          f.allowFullscreen = true; f.className = 'cp-video'; f.referrerPolicy = 'strict-origin-when-cross-origin';
          $t.replaceWith(f); $in.find('.cp-go').remove(); return;
        }
        var lh = ($orig.attr('href') || $(tile).find('a[href]').attr('href') || '');
        if (/\.(mp4|webm|m4v)(\?|$)/i.test(lh)) {
          var v = document.createElement('video');
          v.src = lh; v.controls = true; v.autoplay = true; v.setAttribute('playsinline', ''); v.className = 'cp-video';
          $t.replaceWith(v); $in.find('.cp-go').remove(); try { v.play(); } catch (e) {}
          // The Workday mp4 goes full screen on tap (his call)
          try { if (v.requestFullscreen) v.requestFullscreen(); else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen(); } catch (e) {}
          v.addEventListener('play', function () { if (document.fullscreenElement || document.webkitFullscreenElement) return; try { if (v.requestFullscreen) v.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); } catch (e) {} });
          if (!v.requestFullscreen && v.webkitEnterFullscreen) v.addEventListener('loadedmetadata', function () { try { v.webkitEnterFullscreen(); } catch (e) {} }, { once: true });
          return;
        }
        // A link to a demo or site: go straight there; the popup stays until the new page loads
        var link = $orig.length ? $orig[0] : $(tile).find('a[href]')[0];
        if (link && link.tagName === 'A' && link.getAttribute('href') && link.getAttribute('href').charAt(0) !== '#' && !link.hasAttribute('data-open') && !/\.(png|jpe?g|gif|webp|svg)(\?|$)/i.test(link.getAttribute('href'))) {
          goingOut = true;
          if (link.target === '_blank') window.open(link.href, '_blank', 'noopener'); else location.href = link.href;
          return;
        }
        // Anything else (gallery, script, press release): close the popup, then open it
        goingOut = true; closePop();
        setTimeout(function () { if ($orig.length) { $orig[0].click(); return; } var el = $(tile).find('a, .yt-lite, .video-frame').first()[0]; if (!el) return; tile._bypass = true; el.click(); tile._bypass = false; }, 50);
      }
      if ($orig.length) $('<button type="button" class="button cp-go"></button>').text($.trim($orig.text())).on('click', go).appendTo($in);
      $t.attr({ role: 'button', tabindex: '0', 'aria-label': 'Open ' + $.trim($c.find('h2').first().text()) }).on('click', go);
      $('body').addClass('cp-lock'); $pop[0].showModal(); $pop.find('.cp-inner').scrollTop(0);
    }
    // Press feedback on nav tiles too (pop + green border), phones
    document.addEventListener('touchstart', function (e) {
      var t = e.target.closest && e.target.closest('.m-tile, .see-more .sm-tile');
      if (!t) return; t.classList.add('pressed');
      setTimeout(function () { t.classList.remove('pressed'); }, 350);
    }, { passive: true });
    $(document).on('click', '.lm-btn', function () {
      var $l = $(this).closest('.learn-more').toggleClass('open');
      $(this).attr('aria-expanded', $l.hasClass('open'));
    });
  }
})();

// Phone/browser Back closes an open popup (card popup, gallery lightbox, logo story, script dialogs) instead of leaving the page.
(function () {
  function openOnes() {
    return [].slice.call(document.querySelectorAll('dialog[open], .lightbox.open, .story-box.in'));
  }
  var depth = 0, skip = 0, t = null;
  function sync() {
    var n = openOnes().length;
    if (n > depth) { while (depth < n) { history.pushState({ popup: true }, ''); depth++; } }
    else if (n < depth) { var k = depth - n; depth = n; skip += k; history.go(-k); }
  }
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(sync, 150); })
    .observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open', 'class'] });
  window.addEventListener('popstate', function () {
    if (skip > 0) { skip--; return; }
    var all = openOnes();
    if (!all.length) { depth = 0; return; }
    depth = Math.max(0, depth - 1);
    var top = all[all.length - 1];
    if (top.tagName === 'DIALOG') top.close();
    else { var c = top.querySelector(top.classList.contains('story-box') ? '.story-close' : '.lightbox-close'); if (c) c.click(); else top.classList.remove('open'); }
  });
})();

// "Hover over the site logo" button: scroll up and play the logo animation.
$(document).on('click', '.fun-label', function () {
  var pop = document.querySelector('dialog.card-pop[open]'), wait = pop ? 350 : 0;
  if (pop) pop.close();
  setTimeout(function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }, wait);
  setTimeout(function () { if (window.sunRun) window.sunRun(); }, wait + 650);
});

// Footer "Learn more" (examples.html?card=site#web): bring up the This Portfolio Site card.
(function () {
  if (!/[?&]card=site\b/.test(location.search)) return;
  setTimeout(function () {
    var c = document.getElementById('site-card'); if (!c) return;
    c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var tile = window.innerWidth <= 800 && c.querySelector('.wc-tile');
    if (tile) setTimeout(function () { tile.click(); }, 500);
    else { c.classList.add('card-flash'); setTimeout(function () { c.classList.remove('card-flash'); }, 2200); }
  }, 700);
})();

// Wide screens, popup close button (his call): its right edge lines up with the right edge of the images, its middle with the
// middle of the tilted title banner's right end. Single photos: inside the photo's top right corner.
// Videos: just above the corner, clear of the player. Phones keep the fixed top-right spot from the CSS (his call).
(function () {
  var SIZE = 44, GAP = 12, EDGE = 12;
  // How far the middle of a banner's right end (blue plus gold shadow) sits from the banner's own middle once it is tilted.
  // Matches rotate(-2deg) and the box-shadow offset in examples.html; the animated transform can't be read while it plays.
  function endOffset(banner, shadow) { var a = 2 * Math.PI / 180; return shadow / 2 * Math.cos(a) - (banner.offsetWidth / 2 + shadow) * Math.sin(a); }
  function shown(el) { return el.getClientRects().length > 0; }
  // width of the picture as seen: object-fit:contain leaves empty bands inside the image box
  function seen(im, w, h) { var c = getComputedStyle(im); return im.naturalWidth && c.objectFit === 'contain' && !parseFloat(c.paddingRight) ? Math.min(w, h * im.naturalWidth / im.naturalHeight) : w; }
  function place(box) {
    var btn = box.querySelector('.lightbox-close'); if (!btn) return;
    if (window.innerWidth <= 800 || !box.classList.contains('open')) { btn.style.left = btn.style.top = btn.style.right = ''; return; }
    var grid = box.querySelector('.merch-grid'), isGrid = !!grid && box.classList.contains('grid');
    var pics = [].filter.call(box.querySelectorAll(isGrid ? '.merch-grid li, .merch-grid .cmp-row img' : 'figure img, figure video'), shown);
    if (!pics.length) return;
    var right = 0, picTop = Infinity;
    pics.forEach(function (el) {
      var x;
      if (el.tagName === 'LI') { // layout sizes: hovering a tile lifts and scales it
        var tile = el.firstElementChild, im = tile.querySelector('img'), w = tile.offsetWidth, h = im.offsetHeight;
        x = el.getBoundingClientRect().left + tile.offsetLeft - (tile.offsetParent === el ? 0 : el.offsetLeft) + w / 2 + seen(im, w, h) / 2;
      } else { var r = el.getBoundingClientRect(); x = r.left + r.width / 2 + seen(el, r.width, r.height) / 2; }
      right = Math.max(right, x);
    });
    var vw = document.documentElement.clientWidth, left = right - SIZE, top;
    if (isGrid) {
      // layout sizes, so the banner's entrance animation doesn't count
      var t = grid.querySelector('h2'), g = grid.getBoundingClientRect();
      var mid = g.top + t.offsetTop - (t.offsetParent === grid ? 0 : grid.offsetTop) + t.offsetHeight / 2 - grid.scrollTop + endOffset(t, 7);
      var bannerRight = g.left + grid.clientWidth / 2 + t.offsetWidth / 2 + t.offsetHeight * .02 + 8; // + tilt and gold shadow
      if (left < bannerRight + 4) left = bannerRight + 4; // never on the banner
      top = Math.max(EDGE, mid - SIZE / 2);
      // scrolled: step aside before a picture slides under the button
      if ([].some.call(grid.querySelectorAll('li, .cmp-row img, .inline-story'), function (el) {
        var r = el.getBoundingClientRect(); return r.width && r.right > left && r.left < left + SIZE && r.top < top + SIZE + 6 && r.bottom > top;
      })) left = right + GAP;
    } else {
      pics.forEach(function (el) { picTop = Math.min(picTop, el.getBoundingClientRect().top); });
      top = picTop - SIZE - GAP;
      if (pics[0].tagName === 'IMG') { var b = pics[0].clientLeft; left = right - b - SIZE - GAP; top = Math.max(EDGE, picTop + b + GAP); }
      else if (top < EDGE) { top = EDGE; if (picTop < EDGE + SIZE && vw - right > SIZE + GAP) left = right + GAP; }
    }
    btn.style.right = 'auto';
    btn.style.left = Math.round(Math.min(left, vw - SIZE - 6)) + 'px'; btn.style.top = Math.round(top) + 'px';
  }
  // The logo story's own close button, level with the end of its name banner (it scrolls with the panel)
  function placeStory(name) {
    var btn = name.parentNode.querySelector('.story-close');
    btn.style.top = window.innerWidth <= 800 || !shown(name) ? '' : Math.round(name.offsetTop + name.offsetHeight / 2 + endOffset(name, 6) - SIZE / 2) + 'px';
  }
  [].forEach.call(document.querySelectorAll('.story-name'), function (name) {
    var go = function () { placeStory(name); };
    window.addEventListener('resize', go);
    if (window.ResizeObserver) new ResizeObserver(go).observe(name);
  });
  [].forEach.call(document.querySelectorAll('.lightbox'), function (box) {
    var go = function () { place(box); }, grid = box.querySelector('.merch-grid');
    new MutationObserver(go).observe(box, { attributes: true, attributeFilter: ['class'] });
    box.addEventListener('load', go, true); // pictures that arrive later
    box.addEventListener('loadedmetadata', go, true);
    window.addEventListener('resize', go);
    if (grid) grid.addEventListener('scroll', go, { passive: true });
    if (window.ResizeObserver) { var ro = new ResizeObserver(go); [].forEach.call(box.querySelectorAll('.merch-grid, .merch-grid ul, figure img, figure video'), function (el) { ro.observe(el); }); }
    go();
  });
})();

// Gallery popups without a scroll bar still scroll from the keyboard
document.addEventListener('keydown', function (e) {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  var g = document.querySelector('.lightbox.open.grid .merch-grid'), st = document.querySelector('.story-box:not([hidden])');
  if (!g || st || g.scrollHeight <= g.clientHeight) return;
  var page = g.clientHeight * .85, to = { ArrowDown: 60, ArrowUp: -60, PageDown: page, PageUp: -page, Home: -g.scrollHeight, End: g.scrollHeight }[e.key];
  if (!to) return;
  e.preventDefault(); g.scrollBy(0, to);
});

// Keep keyboard focus inside an open gallery/video popup (Tab cycles its buttons)
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Tab') return;
  var boxes = document.querySelectorAll('.lightbox.open'); if (!boxes.length) return;
  var box = boxes[boxes.length - 1];
  var f = Array.prototype.filter.call(box.querySelectorAll('button, a[href], iframe, [tabindex]:not([tabindex="-1"])'), function (el) { return el.offsetParent !== null; });
  if (!f.length) return;
  var first = f[0], last = f[f.length - 1];
  if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
