// Google Analytics 4 (property "wemakelearning.com"). Loaded at the top of every page.
// Google's script is fetched only after the page has finished loading, so it can't slow it down.
(function () {
  if (!/(^|\.)wemakelearning\.com$/.test(location.hostname)) return;   // skip previews and local copies
  var ID = 'G-WM4GS709KR', tag = (location.search.match(/[?&]from=(\w+)/) || [])[1], media = tag === 'media';
  try { if (!tag) media = sessionStorage.getItem('siteAudience') === 'media'; } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  // Visitors who get the communications-first version (see js/audience.js) also send this event on
  // every page, so they can be told apart in Analytics. (Extra settings on 'config' are ignored by Google.)
  if (media) gtag('event', 'communications_version_view', { arrived_from: 'mccroreymedia.com' });

  function load() {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
