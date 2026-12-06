/* LOCA Admin - Dashboard */
(function ($) {
  "use strict";
  var UI = AdminUI, ev = Store.events.all(), cats = Store.categories();
  var sold = ev.reduce(function (s, e) { return s + e.sold; }, 0);
  var revenue = ev.reduce(function (s, e) { return s + e.sold * e.price; }, 0);
  var msgs = UI.messages();

  var kpi = [
    ["fa-ticket", ev.length, "Etkinlik"],
    ["fa-users", sold.toLocaleString("tr-TR"), "Satılan Bilet"],
    ["fa-try", Math.round(revenue / 1000).toLocaleString("tr-TR") + " B", "Tahmini Ciro (₺)"],
    ["fa-bullhorn", Store.announcements.all().length, "Duyuru"],
    ["fa-envelope", msgs.length, "Gelen Mesaj"]
  ];
  $("#kpis").html(kpi.map(function (k) {
    return '<div class="col-lg col-md-4 col-6"><div class="a-card a-kpi"><i class="fa ' + k[0] + '"></i><div class="n">' + k[1] + '</div><div class="l">' + k[2] + "</div></div></div>";
  }).join(""));

  /* Son mesajlar */
  var last = msgs.slice(-4).reverse();
  $("#lastMsgs").html(last.length ? last.map(function (m) {
    return '<div class="a-msg"><h6>' + UI.esc(m.title) + '</h6><div class="meta">' + UI.esc(m.name) + " · " + UI.esc(m.type) + "</div></div>";
  }).join("") : '<p class="hint">Henüz mesaj yok.</p>');

  /* Son duyurular */
  $("#lastAnn").html(Store.announcementsSorted(4).map(function (a) {
    return "<tr><td>" + Store.formatDate(a.date) + "</td><td>" + UI.esc(a.title) + "</td></tr>";
  }).join(""));

  /* Grafik */
  if (typeof Chart !== "undefined") {
    Chart.defaults.color = "#a7a7ba"; Chart.defaults.borderColor = "rgba(255,255,255,.08)"; Chart.defaults.maintainAspectRatio = false;
    var keys = Object.keys(cats);
    new Chart(document.getElementById("dCat"), {
      type: "bar",
      data: { labels: keys.map(function (k) { return cats[k]; }),
        datasets: [{ label: "Satılan bilet", borderRadius: 8, backgroundColor: ["#2bff88", "#ff2e4d", "#ffe600", "#ff8a00"],
          data: keys.map(function (k) { return ev.filter(function (e) { return e.category === k; }).reduce(function (s, e) { return s + e.sold; }, 0); }) }] },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });
  }
})(jQuery);