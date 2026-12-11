/* CyberCityHelp.in — Shared Navigation & Helper Interactions */
(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav-menu]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy-text");
      if (!val || !navigator.clipboard) return;
      navigator.clipboard.writeText(val).then(function () {
        var orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = orig; }, 1600);
      });
    });
  });

  document.querySelectorAll("[data-print-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () { window.print(); });
  });
})();
