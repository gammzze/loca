/* LOCA - İletişim formu: doğrulama + e-posta ile iletme (sunucusuz) */
(function ($) {
  "use strict";
  var CRM_EMAIL = "destek@loca.com.tr";   // müşteri ilişkileri temsilcisi
  var $f = $("#contactForm");

  $("#fMsg").on("input", function () { $("#cnt").text(this.value.length); });

  function check($el, ok, errId) {
    $el.attr("aria-invalid", ok ? "false" : "true");
    $("#" + errId).toggle(!ok);
    return ok;
  }

  function validate() {
    var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("#fMail").val().trim());
    var r = [
      check($("#fName"), $("#fName").val().trim().length >= 3, "eName"),
      check($("#fMail"), mailOk, "eMail"),
      check($("#fTitle"), $("#fTitle").val().trim().length >= 5, "eTitle"),
      check($("#fMsg"), $("#fMsg").val().trim().length >= 20, "eMsg"),
      check($("#fKvkk"), $("#fKvkk").is(":checked"), "eKvkk")
    ];
    return r.every(Boolean);
  }

  $f.on("submit", function (ev) {
    ev.preventDefault();
    if (!validate()) { $f.find("[aria-invalid=true]").first().focus(); return; }

    var data = {
      type: $("input[name=type]:checked").val(),
      name: $("#fName").val().trim(),
      email: $("#fMail").val().trim(),
      title: $("#fTitle").val().trim(),
      message: $("#fMsg").val().trim(),
      date: new Date().toISOString()
    };

    /* 1) Admin paneli (Faz 8) görebilsin diye kaydet */
    var list = [];
    try { list = JSON.parse(localStorage.getItem("loca_messages")) || []; } catch (e) {}
    data.id = list.length + 1;
    list.push(data);
    localStorage.setItem("loca_messages", JSON.stringify(list));

    /* 2) Müşteri temsilcisine e-posta: kullanıcının e-posta uygulaması hazır dolu açılır */
    var body = "Mesaj türü: " + data.type + "\nGönderen: " + data.name + " <" + data.email + ">\n\n" + data.message;
    var url = "mailto:" + CRM_EMAIL + "?subject=" + encodeURIComponent("[" + data.type + "] " + data.title) +
      "&body=" + encodeURIComponent(body);

    $("#okBox").text("Teşekkürler " + data.name + "! Mesajınız müşteri ilişkileri temsilcimize iletilmek üzere hazırlandı.").fadeIn();
    $f[0].reset(); $("#cnt").text(0);
    window.location.href = url;
  });
})(jQuery);