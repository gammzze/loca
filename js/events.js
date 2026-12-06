/* LOCA - Etkinlik listesi: kategori + arama + sıralama */
(function ($) {
  "use strict";
  var cats = Store.categories();
  var venues = {};
  Store.venues.all().forEach(function (v) { venues[v.id] = v; });

  var state = {
    cat: new URLSearchParams(location.search).get("kategori") || "hepsi",
    q: "",
    sort: "date"
  };
  if (state.cat !== "hepsi" && !cats[state.cat]) state.cat = "hepsi";

  function card(e) {
    var soldOut = e.sold >= e.capacity;
    return '<div class="col-lg-4 col-md-6 mb-4"><div class="loca-card">' +
      '<div class="thumb"><img src="' + e.image + '" alt="' + e.title + '" loading="lazy"><span class="loca-badge">' + cats[e.category] + '</span></div>' +
      '<div class="body"><h4><a href="event-detail.html?id=' + e.id + '">' + e.title + '</a></h4>' +
      '<div class="info"><i class="fa fa-calendar"></i>' + Store.formatDate(e.date) + ' · ' + e.time + '</div>' +
      '<div class="info"><i class="fa fa-map-marker"></i>' + (venues[e.venueId] ? venues[e.venueId].name + ', ' : '') + e.city + '</div>' +
      '<div class="foot"><span class="price">' + Store.formatPrice(e.price) + '</span>' +
      (soldOut ? '<span class="loca-sold">TÜKENDİ</span>' : '<a class="loca-btn loca-btn-green" href="event-detail.html?id=' + e.id + '">Detay</a>') +
      '</div></div></div></div>';
  }

  function render() {
    var list = Store.events.all().filter(function (e) {
      if (state.cat !== "hepsi" && e.category !== state.cat) return false;
      var hay = (e.title + " " + e.city + " " + (venues[e.venueId] ? venues[e.venueId].name : "")).toLocaleLowerCase("tr");
      return hay.indexOf(state.q.toLocaleLowerCase("tr")) !== -1;
    });
    list.sort(function (a, b) {
      if (state.sort === "priceAsc") return a.price - b.price;
      if (state.sort === "priceDesc") return b.price - a.price;
      return new Date(a.date) - new Date(b.date);
    });
    $("#eventGrid").html(list.map(card).join("") ||
      '<div class="col-12 loca-empty"><i class="fa fa-frown-o fa-2x"></i><p>Aramanıza uygun etkinlik bulunamadı.</p></div>');
    $("#pageTitle").text(state.cat === "hepsi" ? "Etkinlikler" : cats[state.cat] + " Etkinlikleri");
  }

  var fb = '<button data-cat="hepsi">Tümü</button>' + Object.keys(cats).map(function (k) {
    return '<button data-cat="' + k + '">' + cats[k] + "</button>";
  }).join("");
  $("#eventFilter").html(fb).on("click", "button", function () {
    state.cat = $(this).data("cat"); mark(); render();
  });
  function mark() { $("#eventFilter button").removeClass("active").filter('[data-cat="' + state.cat + '"]').addClass("active"); }

  $("#searchBox").on("input", function () { state.q = this.value; render(); });
  $("#sortBtns").on("click", "button", function () {
    state.sort = $(this).data("sort");
    $(this).addClass("active").siblings().removeClass("active"); render();
  });

  mark(); render();
})(jQuery);