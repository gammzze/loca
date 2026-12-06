/* LOCA - Ana sayfa mantığı: slider, etkinlik kartları, duyurular, modal */
(function ($) {
  "use strict";
  var cats = Store.categories();

  /* 1) Hero slider (öne çıkan etkinlikler, otomatik, tıklanabilir) */
  var slides = Store.featuredEvents().map(function (e) {
    var v = Store.venues.get(e.venueId);
    return '<a class="item" href="event-detail.html?id=' + e.id + '" style="background-image:url(\'' + e.image + '\')" aria-label="' + e.title + ' detay sayfası">' +
      '<div class="container"><div class="content">' +
      '<span class="loca-badge">' + cats[e.category] + '</span><h1>' + e.title + '</h1>' +
      '<div class="meta"><i class="fa fa-calendar"></i> ' + Store.formatDate(e.date) + ' · ' + e.time + '</div>' +
      '<div class="meta"><i class="fa fa-map-marker"></i> ' + (v ? v.name + ', ' : '') + e.city + '</div>' +
      '<div class="price">' + Store.formatPrice(e.price) + '\'den başlayan fiyatlarla</div>' +
      '<span class="loca-btn">Bileti İncele</span></div></div></a>';
  }).join("");
  $("#heroSlider").html(slides).owlCarousel({
    items: 1, loop: true, autoplay: true, autoplayTimeout: 4500, autoplayHoverPause: true,
    smartSpeed: 800, animateOut: "fadeOut", dots: true, nav: true,
    navText: ['<i class="ti-angle-left"></i>', '<i class="ti-angle-right"></i>']
  });

  /* 2) Etkinlik kartları + kategori filtresi */
  function card(e) {
    var soldOut = e.sold >= e.capacity;
    return '<div class="col-lg-4 col-md-6 mb-4 wow fadeInUp" data-wow-duration="1s"><div class="loca-card">' +
      '<div class="thumb"><img src="' + e.image + '" alt="' + e.title + '" loading="lazy"><span class="loca-badge">' + cats[e.category] + '</span></div>' +
      '<div class="body"><h4><a href="event-detail.html?id=' + e.id + '">' + e.title + '</a></h4>' +
      '<div class="info"><i class="fa fa-calendar"></i>' + Store.formatDate(e.date) + ' · ' + e.time + '</div>' +
      '<div class="info"><i class="fa fa-map-marker"></i>' + e.city + '</div>' +
      '<div class="foot"><span class="price">' + Store.formatPrice(e.price) + '</span>' +
      (soldOut ? '<span class="loca-sold">TÜKENDİ</span>' : '<a class="loca-btn loca-btn-green" href="event-detail.html?id=' + e.id + '">Detay</a>') +
      '</div></div></div></div>';
  }
  var all = Store.events.all().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
  function renderEvents(cat) {
    var list = cat === "hepsi" ? all : all.filter(function (e) { return e.category === cat; });
    $("#eventGrid").html(list.map(card).join("") || '<p class="text-center w-100">Bu kategoride etkinlik yok.</p>');
  }
  var fb = '<button class="active" data-cat="hepsi">Tümü</button>' + Object.keys(cats).map(function (k) { return '<button data-cat="' + k + '">' + cats[k] + "</button>"; }).join("");
  $("#eventFilter").html(fb).on("click", "button", function () {
    $(this).addClass("active").siblings().removeClass("active");
    renderEvents($(this).data("cat"));
  });
  renderEvents("hepsi");

  /* 3) Duyurular (son 5) + modal */
  var anns = Store.announcementsSorted(5);
  $("#annList").html(anns.map(function (a) {
    return '<button type="button" class="loca-ann" data-id="' + a.id + '" data-toggle="modal" data-target="#annModal">' +
      '<span class="date">' + Store.formatDate(a.date) + '</span><span class="ttl">' + a.title + '</span><span class="more">Detay <i class="ti-angle-right"></i></span></button>';
  }).join(""));
  $("#annList").on("click", ".loca-ann", function () {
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