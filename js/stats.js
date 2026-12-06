/* LOCA - Rakamlarla Loca: Chart.js grafikleri (neon tema) */
(function () {
  "use strict";
  if (typeof Chart === "undefined") {
    document.querySelectorAll(".cv").forEach(function (c) { c.innerHTML = '<p>Grafik kütüphanesi yüklenemedi (internet bağlantısını kontrol edin).</p>'; });
    return;
  }

  /* Tema */
  var C = { red: "#ff2e4d", green: "#2bff88", yellow: "#ffe600", orange: "#ff8a00", teal: "#19e3c1", pink: "#ff4fa3" };
  var PALETTE = [C.green, C.red, C.yellow, C.orange, C.teal, C.pink];
  Chart.defaults.color = "#a7a7ba";
  Chart.defaults.font.family = "Poppins, sans-serif";
  Chart.defaults.borderColor = "rgba(255,255,255,.08)";
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.tooltip.backgroundColor = "#0f0f1a";
  Chart.defaults.plugins.tooltip.borderColor = C.green;
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.maintainAspectRatio = false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;

  function alpha(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  /* Canlı veri (yönetim panelinden değişir) */
  var cats = Store.categories(), events = Store.events.all();
  var catKeys = Object.keys(cats);
  var catSales = catKeys.map(function (k) {
    return events.filter(function (e) { return e.category === k; }).reduce(function (s, e) { return s + e.sold; }, 0);
  });
  var fill = events.map(function (e) { return { t: e.title, p: Math.round(e.sold / e.capacity * 100) }; })
    .sort(function (a, b) { return b.p - a.p; });

  /* Grafik tanımları: görünür olunca oluşturulur (animasyon kaçmasın) */
  var defs = {
    cYear: { type: "line", data: { labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
      datasets: [{ label: "Satılan bilet (bin)", data: [12, 18, 55, 110, 190, 290, 390, 480], borderColor: C.green, backgroundColor: alpha(C.green, .18), fill: true, tension: .4, pointBackgroundColor: C.yellow, pointRadius: 5 }] },
      options: { scales: { y: { beginAtZero: true } } } },

    cCat: { type: "doughnut", data: { labels: catKeys.map(function (k) { return cats[k]; }),
      datasets: [{ data: catSales, backgroundColor: PALETTE, borderColor: "#14141f", borderWidth: 3 }] },
      options: { cutout: "62%", plugins: { legend: { position: "bottom" } } } },

    cCity: { type: "bar", data: { labels: ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Kocaeli"],
      datasets: [{ label: "Bin adet", data: [210, 95, 70, 40, 35, 30], backgroundColor: PALETTE, borderRadius: 8 }] },
      options: { indexAxis: "y", plugins: { legend: { display: false } } } },

    cMonth: { type: "bar", data: { labels: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
      datasets: [{ label: "Bin adet", data: [28, 31, 36, 40, 48, 55, 62, 58, 44, 38, 42, 0], backgroundColor: alpha(C.red, .85), borderColor: C.red, borderWidth: 1, borderRadius: 6 }] },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } },

    cPay: { type: "pie", data: { labels: ["Kredi Kartı", "Banka Kartı", "Havale/EFT", "Dijital Cüzdan"],
      datasets: [{ data: [58, 18, 9, 15], backgroundColor: [C.green, C.yellow, C.red, C.orange], borderColor: "#14141f", borderWidth: 3 }] },
      options: { plugins: { legend: { position: "bottom" } } } },

    cChan: { type: "polarArea", data: { labels: ["Mobil Uygulama", "Web Sitesi", "Satış Ofisi", "Çağrı Merkezi"],
      datasets: [{ data: [47, 38, 11, 4], backgroundColor: [alpha(C.green, .7), alpha(C.yellow, .7), alpha(C.red, .7), alpha(C.orange, .7)], borderColor: "#14141f" }] },
      options: { plugins: { legend: { position: "bottom" } }, scales: { r: { ticks: { display: false }, grid: { color: "rgba(255,255,255,.08)" } } } } },

    cAge: { type: "bar", data: { labels: ["18-24", "25-34", "35-44", "45-54", "55+"],
      datasets: [{ label: "Bin kullanıcı", data: [58, 82, 46, 21, 8], backgroundColor: C.yellow, borderRadius: 8 }] },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } },

    cFill: { type: "bar", data: { labels: fill.map(function (f) { return f.t; }),
      datasets: [{ label: "Doluluk %", data: fill.map(function (f) { return f.p; }),
        backgroundColor: fill.map(function (f) { return f.p >= 90 ? C.red : f.p >= 60 ? C.yellow : C.green; }), borderRadius: 8 }] },
      options: { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { min: 0, max: 100 } } } },

    cSat: { type: "radar", data: { labels: ["Bilet Alma Kolaylığı", "Fiyat", "Müşteri Hizmetleri", "Mobil Uygulama", "Etkinlik Çeşitliliği", "İade Süreci"],
      datasets: [{ label: "Puan", data: [9.4, 8.1, 9.0, 9.2, 8.8, 8.9], borderColor: C.green, backgroundColor: alpha(C.green, .25), pointBackgroundColor: C.yellow },
                 { label: "Sektör ortalaması", data: [7.8, 7.5, 7.2, 7.6, 7.9, 7.1], borderColor: C.red, backgroundColor: alpha(C.red, .15), pointBackgroundColor: C.red }] },
      options: { scales: { r: { min: 0, max: 10, ticks: { display: false }, angleLines: { color: "rgba(255,255,255,.1)" }, pointLabels: { color: "#f2f2f7" } } }, plugins: { legend: { position: "bottom" } } } }
  };

  function build(id) { new Chart(document.getElementById(id), defs[id]); }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { build(en.target.id); io.unobserve(en.target); }
      });
    }, { threshold: 0.25 });
    Object.keys(defs).forEach(function (id) { io.observe(document.getElementById(id)); });
  } else {
    Object.keys(defs).forEach(build);
  }
})();