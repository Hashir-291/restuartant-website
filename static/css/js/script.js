document.addEventListener("DOMContentLoaded", function () {

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Menu category tabs
  var tabs = document.querySelectorAll(".menu-tab");
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        document.querySelectorAll(".menu-panel").forEach(function (p) {
          p.classList.remove("active");
        });
        tab.classList.add("active");
        var target = document.getElementById(tab.dataset.target);
        if (target) target.classList.add("active");
      });
    });
  }

  // Auth tabs (login / register)
  var authTabs = document.querySelectorAll(".auth-tab");
  if (authTabs.length) {
    authTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        authTabs.forEach(function (t) { t.classList.remove("active"); });
        document.querySelectorAll(".auth-form").forEach(function (f) {
          f.classList.remove("active");
        });
        tab.classList.add("active");
        var target = document.getElementById(tab.dataset.target);
        if (target) target.classList.add("active");
      });
    });
  }

  // Dismiss flash messages
  document.querySelectorAll(".flash-close").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.closest(".flash").remove();
    });
  });

  // Auto-dismiss flash messages after 6 seconds
  setTimeout(function () {
    document.querySelectorAll(".flash").forEach(function (flash) {
      flash.style.transition = "opacity 0.4s ease";
      flash.style.opacity = "0";
      setTimeout(function () { flash.remove(); }, 400);
    });
  }, 6000);

  // Set minimum date on reservation date input to today
  var dateInput = document.querySelector('input[name="date"]');
  if (dateInput) {
    var today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
});