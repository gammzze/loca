/* LOCA - Mekanlar (Birimlerimiz): şehir filtresi + mekandaki etkinlikler */
(function ($) {
  "use strict";
  var venues = Store.venues.all();
  var events = Store.events.all();
  var cities = venues.map(function (v) { return v.city; })
    .filter(function (c, i, a) { return a.indexOf(c) === i; });
  var city = "hepsi";

  function card(v) {
    var evs = events.filter(function (e) { return e.venueId === v.id; });
    var q = encodeURIComponent(v.name + " " + v.address + " " + v.city);
    return '<div class="col-lg-4 col-md-6 mb-4"><div class="loca-card loca-venue">' +
      '<div class="thumb"><img src="' + v.image + '" alt="' + v.name + '" loading="lazy"><span class="loca-badge">' + v.city + '</span></div>' +
      '<div class="body"><h4>' + v.name + '</h4>' +
      '<div class="info"><i class="fa fa-map-marker"></i>' + v.address + '</div>' +
      '<div class="info"><i class="fa fa-users"></i>Kapasite: ' + v.capacity.toLocaleString("tr-TR") + ' kişi</div>' +
      '<div class="info"><i class="fa fa-ticket"></i>' + evs.length + ' etkinlik</div>' +
      (evs.length ? '<ul class="chips">' + evs.map(function (e) { return '<li><a href="event-detail.html?id=' + e.id + '">' + e.title + '</a></li>'; }).join("") + '</ul>' : "") +
      '<div class="foot"><a class="loca-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + q + '"><i class="fa fa-location-arrow"></i> Haritada Gör</a></div>' +
      '</div></div></div>';
  }

  function render() {
    var list = venues.filter(function (v) { return city === "hepsi" || v.city === city; });
    $("#venueGrid").html(list.map(card).join(""));
    $("#cityFilter button").removeClass("active").filter(function () { return $(this).data("city") === city; }).addClass("active");
  }

  $("#cityFilter").html('<button data-city="hepsi">Tümü</button>' + cities.map(function (c) {
    return '<button data-city="' + c + '">' + c + "</button>";
  }).join("")).on("click", "button", function () { city = $(this).data("city"); render(); });

  render();
})(jQuery);