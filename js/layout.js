/* LOCA - Ortak Header & Footer (tüm sayfalarda aynı) */
(function () {
  "use strict";
  var page = location.pathname.split("/").pop() || "index.html";

  var menu = [
    { t: "Ana Sayfa", h: "index.html" },
    { t: "Etkinlikler", h: "events.html", sub: [
      { t: "Konser", h: "events.html?kategori=konser" },
      { t: "Tiyatro", h: "events.html?kategori=tiyatro" },
      { t: "Festival", h: "events.html?kategori=festival" },
      { t: "Spor", h: "events.html?kategori=spor" } ] },
    { t: "Birimlerimiz", h: "#", sub: [
      { t: "Mekanlar", h: "venues.html" },
      { t: "Satış Ofisleri", h: "offices.html" },
      { t: "Müşteri Hizmetleri", h: "support.html" } ] },
    { t: "Hakkımızda", h: "about.html" },
    { t: "Misyon-Vizyon", h: "mission.html" },
    { t: "Duyurular", h: "announcements.html" },
    { t: "Rakamlarla Loca", h: "stats.html" },
    { t: "İletişim", h: "contact.html" }
  ];

  function li(m) {
    var active = (m.h === page) ? ' class="active"' : "";
    var a = '<a href="' + m.h + '"' + active + '>' + m.t + (m.sub ? ' <i class="ti-angle-down"></i>' : "") + "</a>";
    if (m.sub) {
      a += '<ul class="submenu">' + m.sub.map(function (s) { return '<li><a href="' + s.h + '">' + s.t + "</a></li>"; }).join("") + "</ul>";
    }
    return "<li>" + a + "</li>";
  }

  var header =
    '<a class="skip-link" href="#main">Ana içeriğe geç</a>' +
    '<header><div class="header-area"><div id="sticky-header" class="main-header-area"><div class="container-fluid" style="max-width:1500px">' +
    '<div class="row align-items-center">' +
    '<div class="col-xl-2 col-lg-2 col-6"><a class="loca-logo" href="index.html" aria-label="Loca ana sayfa">LOCA</a></div>' +
    '<div class="col-xl-8 col-lg-8"><div class="main-menu d-none d-lg-block"><nav aria-label="Ana menü"><ul id="navigation">' +
    menu.map(li).join("") + '</ul></nav></div></div>' +
    '<div class="col-xl-2 col-lg-2 d-none d-lg-block"><div class="buy_tkt"><div class="book_btn"><a href="events.html">Bilet Al</a></div></div></div>' +
    '<div class="col-12"><div class="mobile_menu d-block d-lg-none"></div></div>' +
    "</div></div></div></div></header>";

  var footer =
    '<footer class="footer"><div class="loca-footer-top"><div class="container"><div class="row">' +
    '<div class="col-lg-4 col-md-6 mb-4"><h5>Loca</h5><p>Loca; konser, tiyatro, festival ve spor etkinlikleri için güvenli, hızlı ve kolay bilet satış platformudur.</p>' +
    '<div class="loca-social"><a href="#" aria-label="Instagram"><i class="fa fa-instagram"></i></a><a href="#" aria-label="Twitter"><i class="fa fa-twitter"></i></a><a href="#" aria-label="Facebook"><i class="fa fa-facebook"></i></a><a href="#" aria-label="YouTube"><i class="fa fa-youtube-play"></i></a></div></div>' +
    '<div class="col-lg-3 col-md-6 mb-4"><h5>Hızlı Erişim</h5><ul>' +
    '<li><a href="events.html">Etkinlikler</a></li><li><a href="announcements.html">Duyurular</a></li><li><a href="stats.html">Rakamlarla Loca</a></li><li><a href="contact.html">İletişim</a></li><li><a href="admin/login.html">Yönetim Paneli</a></li></ul></div>' +
    '<div class="col-lg-5 col-md-12 mb-4"><h5>İletişim</h5><ul>' +
    '<li><i class="fa fa-map-marker"></i>Maslak Mah. Sahne Sk. No:1, Sarıyer / İstanbul</li>' +
    '<li><i class="fa fa-phone"></i><a href="tel:+902125550123">+90 (212) 555 01 23</a></li>' +
    '<li><i class="fa fa-envelope"></i><a href="mailto:destek@loca.com.tr">destek@loca.com.tr</a></li></ul></div>' +
    '</div></div></div>' +
    '<div class="loca-designer">Web Tasarım: <strong>Gamze Ayar</strong> · Kocaeli Üniversitesi BSM · TBL303 Web Tasarımı Projesi</div>' +
    '<div class="copy-right_text"><div class="container"><div class="row"><div class="col-xl-12"><p class="copy_right text-center">' +
    '<!-- Link back to Colorlib can\'t be removed. Template is licensed under CC BY 3.0. -->' +
    'Copyright &copy;' + new Date().getFullYear() + ' Loca - Tüm hakları saklıdır | Template by <a href="https://colorlib.com" target="_blank" rel="noopener">Colorlib</a>' +
    "</p></div></div></div></div></footer>";

  var h = document.getElementById("site-header"), f = document.getElementById("site-footer");
  if (h) h.innerHTML = header;
  if (f) f.innerHTML = footer;
})();