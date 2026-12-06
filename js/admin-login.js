/* LOCA Admin - Giriş (DEMO: kimlik bilgisi istemcide, gerçek güvenlik değildir) */
(function ($) {
  "use strict";
  var USER = "admin", PASS = "loca2026";
  if (sessionStorage.getItem("loca_admin") === "1") { location.replace("dashboard.html"); return; }

  $("#loginForm").on("submit", function (e) {
    e.preventDefault();
    if ($("#user").val().trim() === USER && $("#pass").val() === PASS) {
      sessionStorage.setItem("loca_admin", "1");
      location.href = "dashboard.html";
    } else {
      $("#loginErr").show(); $("#pass").val("").focus();
    }
  });
})(jQuery);