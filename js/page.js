/* LOCA - Kurumsal sayfalar: data-store="about.content" gibi alanları Store'dan doldurur */
(function ($) {
  "use strict";
  var pages = Store.pages.all();
  $("[data-store]").each(function () {
    var p = $(this).data("store").split(".");
    if (pages[p[0]] && pages[p[0]][p[1]]) $(this).text(pages[p[0]][p[1]]);
  });
})(jQuery);