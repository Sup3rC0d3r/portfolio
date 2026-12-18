// Match card heights in a row on wider screens. On phones the columns stack,
// so heights are cleared (forcing them left big empty gaps between sections).
function eqSections() {
  if (window.innerWidth <= 800) { $(".section").children().css('height', ''); return; }
  $(".section").equalize('outerHeight');
}
eqSections();
$(window).resize(eqSections);
