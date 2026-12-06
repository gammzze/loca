/* LOCA Admin - Gelen şikayet/öneri mesajları */
(function ($) {
  "use strict";
  var UI = AdminUI;
  var COLORS = { "Şikayet": "r", "Öneri": "y", "Teşekkür": "" };

  function render() {
    var list = UI.messages().slice().reverse();
    $("#count").text("(" + list.length + ")");
    $("#list").html(list.map(function (m) {
      var mail = "mailto:" + encodeURIComponent(m.email) + "?subject=" + encodeURIComponent("Re: " + m.title);
      return '<article class="a-msg"><h6>' + UI.esc(m.title) + ' <span class="abadge ' + (COLORS[m.type] || "") + '">' + UI.esc(m.type) + "</span></h6>" +
        '<div class="meta">' + UI.esc(m.name) + " &lt;" + UI.esc(m.email) + "&gt; · " + new Date(m.date).toLocaleString("tr-TR") + "</div>" +
        "<p style=\"color:var(--text);white-space:pre-line\">" + UI.esc(m.message) + "</p>" +
        '<a class="abtn" href="' + mail + '" style="text-decoration:none"><i class="fa fa-reply"></i> Yanıtla</a> ' +
        '<button class="abtn red" data-del="' + m.id + '"><i class="fa fa-trash"></i> Sil</button></article>';
    }).join("") || '<div class="a-card text-center hint">Henüz mesaj yok.</div>');
  }

  $("#list").on("click", "[data-del]", function () {
    var id = Number($(this).data("del"));
    if (!confirm("Bu mesaj silinsin mi?")) return;
    localStorage.setItem("loca_messages", JSON.stringify(UI.messages().filter(function (m) { return m.id !== id; })));
    render(); UI.toast("Mesaj silindi.");
  });
  render();
})(jQuery);