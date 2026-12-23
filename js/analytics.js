// Google Analytics 4 (property "wemakelearning.com"). Loaded at the top of every page.
// Google's script is fetched only after the page has finished loading, so it can't slow it down.
(function () {
  if (!/(^|\.)wemakelearning\.com$/.test(location.hostname)) return;   // skip previews and local copies
  var ID = 'G-WM4GS709KR', tag = (location.search.match(/[?&]from=(\w+)/) || [])[1], media = tag === 'media';
  try { if (!tag) media = sessionStorage.getItem('siteAudience') === 'media'; } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  // Content group = which version of the site they saw (see js/audience.js)
  var opts = { content_group: media ? 'Communications version' : 'Learning version' };
  // Arrived through mccroreymedia.com: shows as its own traffic source
  if (tag === 'media') { opts.campaign_source = 'mccroreymedia.com'; opts.campaign_medium = 'referral'; }
  gtag('config', ID, opts);

  function load() {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
