/* LOCA - Etkinlik detay sayfası (?id=3) */
(function ($) {
  "use strict";
  var cats = Store.categories();
  var id = new URLSearchParams(location.search).get("id");
  var e = Store.events.get(id);
  var root = $("#detailRoot");

  if (!e) {
    root.html('<div class="loca-empty"><h3>Etkinlik bulunamadı</h3><a class="loca-btn mt-3" href="events.html">Etkinliklere Dön</a></div>');
    $("#eventGrid").closest("section").hide();
    return;
  }
  document.title = e.title + " | Loca";
  $("#crumbName").text(e.title);
  $("#pageTitle").text(e.title);
  var v = Store.venues.get(e.venueId);
  var pct = Math.min(100, Math.round(e.sold / e.capacity * 100));
  var soldOut = e.sold >= e.capacity;

  var gallery = [e.image].concat(e.gallery || []).map(function (g) {
    return '<div class="col-4 col-md-3 loca-gallery"><a class="popup-image" href="' + g + '"><img src="' + g + '" alt="' + e.title + ' görseli" loading="lazy"></a></div>';
  }).join("");

  var tickets = (e.tickets || []).map(function (t, i) {
    return '<label class="loca-tkt' + (i === 0 ? " sel" : "") + '"><span><input type="radio" name="tkt" value="' + i + '"' + (i === 0 ? " checked" : "") + '>' + t.name + '</span><span class="p">' + Store.formatPrice(t.price) + "</span></label>";
  }).join("");

  root.html(
    '<div class="row">' +
    '<div class="col-lg-8 loca-detail">' +
      '<img class="loca-detail-img" src="' + e.image + '" alt="' + e.title + '">' +
      '<div class="mt-4"><span class="loca-badge">' + cats[e.category] + '</span></div>' +
      '<h2>' + e.title + '</h2><p>' + e.summary + '</p>' +
      '<h5>Etkinlik Bilgileri</h5><ul class="loca-meta">' +
        '<li><i class="fa fa-calendar"></i>' + Store.formatDate(e.date) + '</li>' +
        '<li><i class="fa fa-clock-o"></i>Saat: ' + e.time + '</li>' +
        '<li><i class="fa fa-map-marker"></i>' + (v ? v.name + ' — ' + v.address + ', ' : '') + e.city + '</li>' +
        '<li><i class="fa fa-users"></i>Kapasite: ' + e.capacity.toLocaleString("tr-TR") + ' kişi</li></ul>' +
      '<h5>Doluluk</h5><div>' + e.sold.toLocaleString("tr-TR") + ' / ' + e.capacity.toLocaleString("tr-TR") + ' bilet satıldı (%' + pct + ')</div>' +
        '<div class="loca-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + pct + '%"></span></div>' +
      '<h5>Açıklama</h5><p>' + e.description + '</p>' +
      '<h5>Özellikler</h5><ul class="loca-feat">' + (e.features || []).map(function (f) { return "<li>" + f + "</li>"; }).join("") + '</ul>' +
      '<h5>Görseller</h5><div class="row">' + gallery + '</div>' +
    '</div>' +
    '<div class="col-lg-4"><div class="loca-buy">' +
      '<h4>Bilet Al</h4>' + (soldOut ? '<p class="loca-sold">Bu etkinliğin biletleri tükendi.</p>' :
      tickets +
      '<label>Adet</label><div class="loca-qty"><button type="button" id="qMinus" aria-label="Azalt">−</button><span id="qVal" aria-live="polite">1</span><button type="button" id="qPlus" aria-label="Artır">+</button></div>' +
      '<div class="loca-total"><span>Toplam</span><b id="total"></b></div>' +
      '<button type="button" class="loca-btn w-100" id="addCart" style="cursor:pointer">Sepete Ekle</button>' +
      '<div class="loca-msg" id="cartMsg" role="status"></div>') +
    '</div></div></div>'
  );

  /* Bilet seçimi + adet + toplam */
  var qty = 1;
  function sel() { return Number($("input[name=tkt]:checked").val() || 0); }
  function calc() {
    $("#qVal").text(qty);
    $("#total").text(Store.formatPrice(e.tickets[sel()].price * qty));
    $(".loca-tkt").removeClass("sel").has("input:checked").addClass("sel");
  }
  $(document).on("change", "input[name=tkt]", calc);
  $("#qPlus").on("click", function () { if (qty < 10) { qty++; calc(); } });
  $("#qMinus").on("click", function () { if (qty > 1) { qty--; calc(); } });
  if (!soldOut) calc();

  /* Sepet (localStorage): sunucusuz basit sepet mantığı */
  $("#addCart").on("click", function () {
    var t = e.tickets[sel()], cart = [];
    try { cart = JSON.parse(localStorage.getItem("loca_cart")) || []; } catch (x) {}
    cart.push({ eventId: e.id, title: e.title, ticket: t.name, price: t.price, qty: qty });
    localStorage.setItem("loca_cart", JSON.stringify(cart));
    $("#cartMsg").text(qty + " adet " + t.name + " bileti sepete eklendi (" + Store.formatPrice(t.price * qty) + ").").fadeIn();
  });

  /* Benzer etkinlikler */
  var rel = Store.events.all().filter(function (x) { return x.id !== e.id && x.category === e.category; });
  if (rel.length < 3) rel = rel.concat(Store.events.all().filter(function (x) { return x.id !== e.id && x.category !== e.category; }));
  $("#eventGrid").html(rel.slice(0, 3).map(function (x) {
    return '<div class="col-lg-4 col-md-6 mb-4"><div class="loca-card"><div class="thumb"><img src="' + x.image + '" alt="' + x.title + '" loading="lazy"><span class="loca-badge">' + cats[x.category] + '</span></div>' +
      '<div class="body"><h4><a href="event-detail.html?id=' + x.id + '">' + x.title + '</a></h4><div class="info"><i class="fa fa-calendar"></i>' + Store.formatDate(x.date) + '</div>' +
      '<div class="foot"><span class="price">' + Store.formatPrice(x.price) + '</span><a class="loca-btn loca-btn-green" href="event-detail.html?id=' + x.id + '">Detay</a></div></div></div></div>';
  }).join(""));
})(jQuery);