/* LOCA Admin - ortak: oturum kontrolü, kenar menü, yardımcı fonksiyonlar */
(function (w) {
  "use strict";
  var page = location.pathname.split("/").pop();

  /* Oturum kontrolü (DEMO: istemci taraflı, gerçek güvenlik değildir) */
  if (page !== "login.html" && sessionStorage.getItem("loca_admin") !== "1") {
    location.replace("login.html");
    return;
  }

  var AdminUI = {
    /* Veri içindeki "img/..." yolu admin klasöründen "../img/..." olmalı */
    src: function (p) { return (!p || /^(https?:|data:|\/|\.\.)/.test(p)) ? p : "../" + p; },
    /* Basit temizlik: HTML etiketi sokulmasını engeller */
    clean: function (s) { return String(s || "").replace(/[<>]/g, "").trim(); },
    esc: function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); },
    toast: function (msg) {
      var t = document.getElementById("aToast");
      if (!t) { t = document.createElement("div"); t.id = "aToast"; t.className = "a-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
      t.textContent = msg; t.style.display = "block";
      clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = "none"; }, 2600);
    },
    /* Resmi küçültüp (canvas) dataURL'e çevirir: localStorage'a sığsın diye */
    readImage: function (file, maxW) {
      return new Promise(function (res, rej) {
        var fr = new FileReader();
        fr.onload = function () {
          var img = new Image();
          img.onload = function () {
            var s = Math.min(1, maxW / img.width), c = document.createElement("canvas");
            c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            res(c.toDataURL("image/jpeg", 0.78));
          };
          img.onerror = function () { rej(new Error("Geçersiz resim dosyası")); };
          img.src = fr.result;
        };
        fr.onerror = rej; fr.readAsDataURL(file);
      });
    },
    /* PDF/Word: 1 MB'a kadar dataURL olarak saklar, büyükse sadece adını tutar */
    readFile: function (file, maxBytes) {
      return new Promise(function (res, rej) {
        if (file.size > maxBytes) { res({ name: file.name, data: "", big: true }); return; }
        var fr = new FileReader();
        fr.onload = function () { res({ name: file.name, data: fr.result, big: false }); };
        fr.onerror = rej; fr.readAsDataURL(file);
      });
    },
    today: function () { return new Date().toISOString().slice(0, 10); },
    messages: function () { try { return JSON.parse(localStorage.getItem("loca_messages")) || []; } catch (e) { return []; } }
  };
  w.AdminUI = AdminUI;

  /* Kenar menü */
  var items = [
    ["dashboard.html", "fa-tachometer", "Dashboard"],
    ["events.html", "fa-ticket", "Etkinlikler"],
    ["announcements.html", "fa-bullhorn", "Duyurular"],
    ["pages.html", "fa-file-text-o", "Sayfa İçerikleri"],
    ["messages.html", "fa-envelope-o", "Gelen Mesajlar"]
  ];
  var side = document.getElementById("adminSide");
  if (side) {
    var n = AdminUI.messages().length;
    side.innerHTML = '<a class="a-logo" href="dashboard.html">LOCA</a><div class="a-sub">Yönetim Paneli</div><nav class="a-nav" aria-label="Yönetim menüsü">' +
      items.map(function (i) {
        return '<a href="' + i[0] + '"' + (i[0] === page ? ' class="active" aria-current="page"' : "") + '><i class="fa ' + i[1] + '"></i>' + i[2] +
          (i[0] === "messages.html" && n ? '<span class="badge">' + n + "</span>" : "") + "</a>";
      }).join("") +
      '<hr><a href="../index.html" target="_blank" rel="noopener"><i class="fa fa-external-link"></i>Siteyi Gör</a>' +
      '<a href="#" id="logout"><i class="fa fa-sign-out"></i>Çıkış</a></nav>';
    document.getElementById("logout").addEventListener("click", function (e) {
      e.preventDefault(); sessionStorage.removeItem("loca_admin"); location.href = "login.html";
    });
  }
})(window);