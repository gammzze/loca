/* LOCA - Tüm duyurular (yeniden eskiye) + modal */
(function ($) {
  "use strict";
  var list = Store.announcementsSorted();           // en yeni en üstte
  var limit = Date.now() - 14 * 24 * 3600 * 1000;   // son 14 gün = "YENİ"

  $("#annCount").text(list.length + " duyuru listeleniyor (en yeniden eskiye).");
  $("#annAll").html(list.map(function (a) {
    var isNew = new Date(a.date).getTime() > limit;
    return '<button type="button" class="loca-news" data-id="' + a.id + '" data-toggle="modal" data-target="#annModal">' +
      '<div class="img" style="background-image:url(\'' + a.image + '\')" role="img" aria-label="' + a.title + '"></div>' +
      '<div class="txt"><span class="date">' + Store.formatDate(a.date) + '</span>' + (isNew ? '<span class="new">YENİ</span>' : "") +
      '<h4>' + a.title + '</h4><p>' + a.content + '</p>' +
      (a.pdf ? '<span class="att"><i class="fa fa-file-pdf-o"></i> PDF</span>' : "") +
      (a.word ? '<span class="att"><i class="fa fa-file-word-o"></i> Word</span>' : "") +
      '<span class="att">Detay <i class="ti-angle-right"></i></span></div></button>';
  }).join(""));

  $("#annAll").on("click", ".loca-news", function () {
    var a = Store.announcements.get($(this).data("id"));
    $("#annModalTitle").text(a.title);
    var files = "";
    if (a.pdf) files += '<a href="' + (a.pdfData || "uploads/" + a.pdf) + '" download="' + a.pdf + '"><i class="fa fa-file-pdf-o"></i> ' + a.pdf + "</a>";
    if (a.word) files += '<a href="' + (a.wordData || "uploads/" + a.word) + '" download="' + a.word + '"><i class="fa fa-file-word-o"></i> ' + a.word + "</a>";
    $("#annModalBody").html((a.image ? '<img src="' + a.image + '" alt="' + a.title + '">' : "") +
      '<p class="text-warning mb-2">' + Store.formatDate(a.date) + "</p><p>" + a.content + "</p>" +
      (files ? '<div class="loca-files">' + files + "</div>" : ""));
  });
})(jQuery);