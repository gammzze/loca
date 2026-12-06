/* LOCA Admin - Duyuru CRUD (başlık, içerik, resim, PDF, Word) */
(function ($) {
  "use strict";
  var UI = AdminUI, editingId = null, f = {};   // f: seçilen yeni dosyalar
  var MAX = 1024 * 1024;                        // ek başına 1 MB

  function render() {
    var list = Store.announcementsSorted();
    $("#count").text("(" + list.length + ")");
    $("#tbody").html(list.map(function (a) {
      return '<tr><td>' + (a.image ? '<img src="' + UI.src(a.image) + '" alt="">' : "-") + "</td><td>" + Store.formatDate(a.date) + "</td><td><b>" + UI.esc(a.title) + "</b></td>" +
        "<td>" + (a.image ? '<span class="abadge">Resim</span>' : "") + (a.pdf ? '<span class="abadge r">PDF</span>' : "") + (a.word ? '<span class="abadge y">Word</span>' : "") + "</td>" +
        '<td class="text-nowrap"><button class="abtn" data-edit="' + a.id + '"><i class="fa fa-pencil"></i> Düzenle</button> <button class="abtn red" data-del="' + a.id + '"><i class="fa fa-trash"></i></button></td></tr>';
    }).join("") || '<tr><td colspan="5" class="text-center hint">Kayıt yok</td></tr>');
  }

  function openForm(id) {
    editingId = id || null; f = {};
    var a = id ? Store.announcements.get(id) : { title: "", date: UI.today(), content: "", image: "", pdf: "", word: "" };
    $("#annTitle").text(id ? "Duyuruyu Düzenle" : "Yeni Duyuru");
    $("#aTitle").val(a.title); $("#aDate").val(a.date); $("#aContent").val(a.content);
    $("#aImg,#aPdf,#aWord").val("");
    $("#aPrev").attr("src", a.image ? UI.src(a.image) : "").prop("hidden", !a.image);
    $("#aPdfInfo").text(a.pdf ? "Mevcut: " + a.pdf : ""); $("#aWordInfo").text(a.word ? "Mevcut: " + a.word : "");
    $("#annErr").hide(); $("#annModal").modal("show");
  }
  $("#newBtn").on("click", function () { openForm(); });
  $("#tbody").on("click", "[data-edit]", function () { openForm($(this).data("edit")); });
  $("#tbody").on("click", "[data-del]", function () {
    var a = Store.announcements.get($(this).data("del"));
    if (confirm("\"" + a.title + "\" duyurusu silinsin mi? Bu işlem geri alınamaz.")) { Store.announcements.remove(a.id); render(); UI.toast("Duyuru silindi."); }
  });

  /* Dosya seçimleri */
  $("#aImg").on("change", function () {
    if (!this.files[0]) return;
    UI.readImage(this.files[0], 900).then(function (d) { f.image = d; $("#aPrev").attr("src", d).prop("hidden", false); }).catch(function () { alert("Geçersiz resim dosyası."); });
  });
  function docPick(sel, info, key, okExt) {
    $(sel).on("change", function () {
      var file = this.files[0]; if (!file) return;
      if (!okExt.test(file.name)) { alert("Bu alan için geçerli dosya türü seçin."); this.value = ""; return; }
      UI.readFile(file, MAX).then(function (r) {
        f[key] = r; $(info).text(r.big ? r.name + " (1 MB'tan büyük: sadece adı kaydedilir)" : r.name + " seçildi.");
      });
    });
  }
  docPick("#aPdf", "#aPdfInfo", "pdf", /\.pdf$/i);
  docPick("#aWord", "#aWordInfo", "word", /\.(docx?|DOCX?)$/);

  $("#annForm").on("submit", function (e) {
    e.preventDefault();
    var errs = [], title = UI.clean($("#aTitle").val()), content = UI.clean($("#aContent").val());
    if (title.length < 3) errs.push("• Başlık en az 3 karakter olmalı.");
    if (!$("#aDate").val()) errs.push("• Tarih seçin.");
    if (content.length < 10) errs.push("• İçerik en az 10 karakter olmalı.");
    if (errs.length) { $("#annErr").text(errs.join("\n")).show(); return; }

    var old = editingId ? Store.announcements.get(editingId) : {};
    var data = {
      title: title, date: $("#aDate").val(), content: content,
      image: f.image || old.image || "",
      pdf: f.pdf ? f.pdf.name : (old.pdf || ""), pdfData: f.pdf ? f.pdf.data : (old.pdfData || ""),
      word: f.word ? f.word.name : (old.word || ""), wordData: f.word ? f.word.data : (old.wordData || "")
    };
    var ok;
    if (editingId) ok = Store.announcements.update(editingId, data);
    else { var it = Store.announcements.add(data); ok = !!Store.announcements.get(it.id); }
    if (!ok) { $("#annErr").text("Kayıt yapılamadı: tarayıcı depolama alanı dolu. Daha küçük dosyalar deneyin.").show(); return; }
    $("#annModal").modal("hide"); render(); UI.toast(editingId ? "Duyuru güncellendi." : "Duyuru eklendi.");
  });

  render();
})(jQuery);