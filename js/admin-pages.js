/* LOCA Admin - Sayfa metinleri */
(function ($) {
  "use strict";
  var UI = AdminUI, pages = Store.pages.all();
  $("#pAbout").val(pages.about.content); $("#pMission").val(pages.mission.content);

  $("[data-save]").on("click", function () {
    var key = $(this).data("save"), txt = UI.clean($(key === "about" ? "#pAbout" : "#pMission").val());
    if (txt.length < 20) { alert("Metin en az 20 karakter olmalı."); return; }
    Store.pages.set(key, { title: pages[key].title, content: txt });
    UI.toast("Sayfa metni kaydedildi.");
  });

  $("#resetAll").on("click", function () {
    if (confirm("Tüm içerik başlangıç verisine dönecek. Emin misiniz?")) { Store.reset(); UI.toast("Veriler sıfırlandı."); setTimeout(function () { location.reload(); }, 800); }
  });
})(jQuery);