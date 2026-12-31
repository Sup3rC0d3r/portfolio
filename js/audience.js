// Communications-first version of the site for people who arrive from mccroreymedia.com.
// That domain redirects to wemakelearning.com/?from=media. The tag is remembered for the
// rest of the visit (this tab only), so every page they open matches. Everyone else sees
// the site as written in the HTML. To switch it off while testing: add ?from=learning
(function () {
  var KEY = 'siteAudience', root = document.documentElement, media = false;
  var tag = (location.search.match(/[?&]from=(\w+)/) || [])[1];
  try {
    if (tag === 'media') sessionStorage.setItem(KEY, 'media');
    else if (tag) sessionStorage.removeItem(KEY);
    media = sessionStorage.getItem(KEY) === 'media';
  } catch (e) { media = tag === 'media'; }
  if (!media) return;

  // Order of the work sections everywhere they are listed
  var ORDER = ['communications', 'videos', 'writing', 'web', 'learning'];
  function rank(href) { return ORDER.indexOf((href || '').split('#')[1]); }

  // Put the examples.html#... links (or menu items) inside a list into that order, in place
  function reorder(links) {
    links = [].slice.call(links).filter(function (a) { return rank(a.getAttribute('href')) > -1; });
    if (links.length < 2) return;
    var parent = links[0].parentNode, mark = document.createComment('');
    parent.insertBefore(mark, links[0]);
    links.sort(function (a, b) { return rank(a.getAttribute('href')) - rank(b.getAttribute('href')); })
      .forEach(function (a) { parent.insertBefore(a, mark); });
    parent.removeChild(mark);
  }
  // Used by nav.js, which builds the menu and the "See more" panel
  window.siteAudience = { reorder: reorder };

  // The work page opens on Branding & Visual Design instead of Learning Experiences
  if (/\/examples\.html$/.test(location.pathname) && !location.hash) {
    history.replaceState(null, '', location.pathname + location.search + '#communications');
  }

  // Phones: Branding & Visual Design becomes the big first tile on the homepage, so ask for its picture
  // right away. Keep the two lists the same as that tile's srcset and sizes in index.html.
  if (/\/(index\.html)?$/.test(location.pathname)) {
    var pre = document.createElement('link'), pic = 'images/web/card-kristel-brand-';
    pre.rel = 'preload';
    pre.as = 'image';
    pre.media = '(max-width: 650px)';
    pre.setAttribute('imagesrcset', pic + '560.webp 560w, ' + pic + '900.webp 900w, ' + pic + '1200.webp 1200w');
    pre.setAttribute('imagesizes', '67vw');
    pre.setAttribute('fetchpriority', 'high');
    document.head.appendChild(pre);
  }

  // Keep the page hidden for the instant it takes to swap, so nobody sees it change
  root.className += ' from-media aud-wait';
  var css = document.createElement('style');
  css.textContent = '.aud-wait body{visibility:hidden}' +
    '@media only screen and (min-width:651px){' +
    '.two-up>.col.aud-wide{width:100%;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr;column-gap:3.2%}' +
    '.aud-wide>h1{grid-column:1/-1}.aud-wide>a:not(.button){grid-row:2/4}' +
    '.two-up>.col.aud-wide>.button{align-self:end}}';
  document.head.appendChild(css);
  function ready() { root.className = root.className.replace(' aud-wait', ''); }
  setTimeout(ready, 2500);

  function all(sel, fn) { [].forEach.call(document.querySelectorAll(sel), fn); }
  function swapTitle(s) {
    return s.replace(/Learning Experience Designer|Communications Strategist/g, function (t) {
      return t.charAt(0) === 'L' ? 'Communications Strategist' : 'Learning Experience Designer';
    });
  }

  function home() {
    if (!document.body.classList.contains('home-page')) return;
    var cols = {};
    all('.two-up > .col', function (c) { cols[c.querySelector('a.button').getAttribute('href').replace(/^examples\.html#/, '')] = c; });
    var who = cols['about.html'], what = cols['skills.html'], brand = cols.communications,
      video = cols.videos, web = cols.web, learning = cols.learning;
    if (!who || !what || !brand || !video || !web || !learning) return;

    who.querySelector('p').textContent = "I'm Matthew. I'm a communications strategist and multimedia storyteller. I create video, branding, visual design, websites, social media content, and digital learning, and I help organizations develop a strategy that brings it all together.";
    what.querySelector('p').textContent = 'Every project starts with people: what they need to know, feel, and do. From there, I shape the message, choose the right mix of media and channels, and measure what works. The result is campaigns that move people to act and learning that sticks.';
    document.querySelector('.sectionHeader').innerHTML = 'Featured Communications <span class="hl">Work.</span>';

    var writing = document.createElement('div');
    writing.className = 'col span_1_of_2';
    writing.innerHTML = '<h1>Writing &amp; <span class="hl">Copy.</span></h1>' +
      '<a href="examples.html#writing"><img src="images/web/card-press-900.webp" srcset="images/web/card-press-560.webp 560w, images/web/card-press-900.webp 900w, images/web/card-press-1200.webp 1200w" sizes="(min-width: 1220px) 595px, 50vw" width="1200" height="900" alt="Press release for the Sunday Assembly launch" class="mainPhoto" loading="lazy" decoding="async"></a>' +
      '<p>Press releases, scripts, and campaign copy. I find the story, say it plainly, and write for the people who will read it, hear it, or share it.</p>' +
      '<a class="button" href="examples.html#writing"> See my writing </a>';

    var row1 = brand.parentNode, row2 = video.parentNode, row3 = row1.cloneNode(false);
    row1.appendChild(brand); row1.appendChild(video);
    row2.appendChild(writing); row2.appendChild(web);
    row3.appendChild(learning); learning.classList.add('aud-wide');
    row2.parentNode.insertBefore(row3, row2.nextSibling);

    // Phones: the picture tiles, with the first one across the full row
    var tiles = document.querySelectorAll('.m-home .m-tile[href^="examples.html#"]');
    reorder(tiles);
    if (window.matchMedia('(max-width: 650px)').matches) all('.m-home .m-tile[href$="#communications"] img', function (i) { i.loading = 'eager'; });
    all('.m-home .m-tile[href^="examples.html#"]', function (t) { t.classList.toggle('wide', /#communications$/.test(t.getAttribute('href'))); });
  }

  // What I Do: Instructional Designer moves below the communications sections
  function whatIDo() {
    var from, to;
    all('main .col > h2', function (h) {
      if (/^Instructional Designer/.test(h.textContent)) from = h;
      if (/^Learning Technology/.test(h.textContent)) to = h;
    });
    if (!from || !to) return;
    var next, n = from;
    do { next = n.nextElementSibling; to.parentNode.insertBefore(n, to); n = next; } while (n && n.tagName !== 'H2');
  }

  // The homepage calls this right after its content, before jQuery, so the page shows sooner.
  // Every other page gets it once the HTML is ready. It only ever runs once.
  var done = false;
  function swap() {
    if (done) return;
    done = true;
    try {
      document.title = swapTitle(document.title);
      all('#siteHeader .sub, .footer-brand p, .side-role, .m-role, .li-head', function (el) { el.innerHTML = swapTitle(el.innerHTML); });
      all('main a[href="examples.html"]', function (a) { a.setAttribute('href', 'examples.html#communications'); });
      all('.m-role', function (el) { if (/^Courses, video/.test(el.textContent)) el.textContent = 'Video, branding, websites, campaigns, and courses'; });
      home();
      whatIDo();
    } finally { ready(); }
  }
  window.siteAudience.swap = swap;
  document.addEventListener('DOMContentLoaded', swap);
})();
