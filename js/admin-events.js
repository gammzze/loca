/* LOCA Admin - Etkinlik CRUD (Create-Read-Update-Delete) */
(function ($) {
  "use strict";
  var UI = AdminUI, cats = Store.categories(), editingId = null, newMain = null, newGal = null;
  var DEFAULT_IMG = "img/banner/bradcam_1.png";

  /* Select'leri doldur */
  $("#fCat").html(Object.keys(cats).map(function (k) { return '<option value="' + k + '">' + cats[k] + "</option>"; }).join(""));
  $("#fVenue").html(Store.venues.all().map(function (v) { return '<option value="' + v.id + '">' + UI.esc(v.name) + " (" + UI.esc(v.city) + ")</option>"; }).join(""));

  /* READ: liste */
  function render() {
    var list = Store.events.all().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    $("#count").text("(" + list.length + ")");
    $("#tbody").html(list.map(function (e) {
      var v = Store.venues.get(e.venueId);
      return "<tr><td><img src=\"" + UI.src(e.image) + "\" alt=\"\"></td><td><b>" + UI.esc(e.title) + "</b></td>" +
        '<td><span class="abadge y">' + cats[e.category] + "</span></td><td>" + Store.formatDate(e.date) + "</td>" +
        "<td>" + (v ? UI.esc(v.name) : "-") + "</td><td>" + Store.formatPrice(e.price) + "</td>" +
        "<td>" + e.sold + " / " + e.capacity + "</td><td>" + (e.featured ? '<span class="abadge">Evet</span>' : "-") + "</td>" +
        '<td class="text-nowrap"><button class="abtn" data-edit="' + e.id + '"><i class="fa fa-pencil"></i> Düzenle</button> ' +
        '<button class="abtn red" data-del="' + e.id + '"><i class="fa fa-trash"></i></button></td></tr>';
    }).join("") || '<tr><td colspan="9" class="text-center hint">Kayıt yok</td></tr>');
  }

  /* Bilet satırları */
  function tktRow(name, price) {
    return '<div class="a-tkt"><input type="text" class="form-control t-name" placeholder="Bilet adı (ör. VIP)" value="' + UI.esc(name || "") + '">' +
      '<input type="number" class="form-control t-price" placeholder="Fiyat ₺" min="0" style="max-width:140px" value="' + (price == null ? "" : price) + '">' +
      '<button type="button" class="abtn red t-del" aria-label="Bilet türünü sil">&times;</button></div>';
  }
  $("#addTkt").on("click", function () { $("#tktRows").append(tktRow()); });
  $("#tktRows").on("click", ".t-del", function () { if ($(".a-tkt").length > 1) $(this).closest(".a-tkt").remove(); });

  /* Form aç */
  function openForm(id) {
    editingId = id || null; newMain = null; newGal = null;
    var e = id ? Store.events.get(id) : { title: "", category: "konser", date: "", time: "20:00", venueId: Store.venues.all()[0].id, capacity: "", sold: 0,
      featured: false, summary: "", description: "", features: [], tickets: [{ name: "Genel Giriş", price: "" }], image: "", gallery: [] };
    $("#evTitle").text(id ? "Etkinliği Düzenle" : "Yeni Etkinlik");
    $("#fTitle").val(e.title); $("#fCat").val(e.category); $("#fDate").val(e.date); $("#fTime").val(e.time);
    $("#fVenue").val(e.venueId); $("#fCap").val(e.capacity); $("#fSold").val(e.sold); $("#fFeat").prop("checked", !!e.featured);
    $("#fSum").val(e.summary); $("#fDesc").val(e.description); $("#fFeats").val((e.features || []).join(", "));
    $("#tktRows").html((e.tickets || []).map(function (t) { return tktRow(t.name, t.price); }).join(""));
    $("#fImg").val(""); $("#fGal").val("");
    $("#imgPrev").attr("src", e.image ? UI.src(e.image) : "").prop("hidden", !e.image);
    $("#galInfo").text(id ? "Yeni dosya seçmezseniz mevcut galeri korunur." : "");
    $("#evErr").hide();
    $("#evModal").modal("show");
  }
  $("#newBtn").on("click", function () { openForm(); });
  $("#tbody").on("click", "[data-edit]", function () { openForm($(this).data("edit")); });

  /* DELETE */
  $("#tbody").on("click", "[data-del]", function () {
    var e = Store.events.get($(this).data("del"));
    if (confirm("\"" + e.title + "\" etkinliği silinsin mi? Bu işlem geri alınamaz.")) {
      Store.events.remove(e.id); render(); UI.toast("Etkinlik silindi.");
    }
  });

  /* Resim seçilince önizleme */
  $("#fImg").on("change", function () {
    var f = this.files[0]; if (!f) return;
    UI.readImage(f, 1000).then(function (d) { newMain = d; $("#imgPrev").attr("src", d).prop("hidden", false); })
      .catch(function () { alert("Geçersiz resim dosyası."); });
  });
  $("#fGal").on("change", function () {
    var files = Array.prototype.slice.call(this.files, 0, 4);
    Promise.all(files.map(function (f) { return UI.readImage(f, 800); })).then(function (arr) {
      newGal = arr; $("#galInfo").text(arr.length + " görsel seçildi.");
    }).catch(function () { alert("Geçersiz resim dosyası."); });
  });

  /* CREATE / UPDATE */
  $("#evForm").on("submit", function (ev) {
    ev.preventDefault();
    var errs = [], tickets = [];
    $(".a-tkt").each(function () {
      var n = UI.clean($(this).find(".t-name").val()), p = $(this).find(".t-price").val();
      if (n && p !== "" && Number(p) >= 0) tickets.push({ name: n, price: Number(p) });
    });
    var title = UI.clean($("#fTitle").val()), cap = Number($("#fCap").val()), sold = Number($("#fSold").val() || 0);
    if (title.length < 3) errs.push("• Başlık en az 3 karakter olmalı.");
    if (!$("#fDate").val()) errs.push("• Tarih seçin.");
    if (!(cap > 0)) errs.push("• Kapasite 0'dan büyük olmalı.");
    if (sold < 0 || sold > cap) errs.push("• Satılan bilet 0 ile kapasite arasında olmalı.");
    if (!tickets.length) errs.push("• En az bir bilet türü (ad + fiyat) girin.");
    if (errs.length) { $("#evErr").text(errs.join("\n")).show(); return; }

    var old = editingId ? Store.events.get(editingId) : null, venue = Store.venues.get($("#fVenue").val());
    var data = {
      title: title, category: $("#fCat").val(), date: $("#fDate").val(), time: $("#fTime").val() || "20:00",
      venueId: venue.id, city: venue.city, capacity: cap, sold: sold, featured: $("#fFeat").is(":checked"),
      summary: UI.clean($("#fSum").val()), description: UI.clean($("#fDesc").val()),
      features: UI.clean($("#fFeats").val()).split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      tickets: tickets, price: Math.min.apply(null, tickets.map(function (t) { return t.price; })),
      image: newMain || (old && old.image) || DEFAULT_IMG,
      gallery: newGal || (old && old.gallery) || []
    };

    var ok;
    if (editingId) { ok = Store.events.update(editingId, data); }
    else { var it = Store.events.add(data); ok = !!Store.events.get(it.id); }
    if (!ok) { $("#evErr").text("Kayıt yapılamadı: tarayıcı depolama alanı dolu olabilir. Daha küçük görseller deneyin.").show(); return; }

    $("#evModal").modal("hide"); render(); UI.toast(editingId ? "Etkinlik güncellendi." : "Etkinlik eklendi.");
  });

  render();
})(jQuery);