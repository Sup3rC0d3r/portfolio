$.getScript('js/nav.js');
// custom.js uses equalize, so it has to wait for equalize.js to finish loading
$.getScript('js/equalize.js').done(function () { $.getScript('js/custom.js'); });
$.getScript('js/contact.js');

$.getScript('js/sun.js');
$.getScript('js/acc.js');
