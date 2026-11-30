(function ($) {
  "use strict";
  $(function () {
    var button = document.getElementById("toc-menu");
    var panel = document.querySelector("#top-bar .progress");
    if (!button || !panel) return;

    // Replace the theme's hover toggle with one explicit, keyboard-accessible control.
    $(button).off("mouseenter mouseleave click");
    $(panel).off("mouseenter mouseleave click");
    panel.id = "report-toc-panel";
    button.setAttribute("role", "button");
    button.setAttribute("tabindex", "0");
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-label", document.documentElement.lang === "vi" ? "Mục lục" : "Table of contents");

    function setOpen(open) {
      $(panel).stop(true, true).toggle(open);
      button.setAttribute("aria-expanded", String(open));
      panel.setAttribute("aria-hidden", String(!open));
    }
    function toggle() {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    }
    setOpen(false);
    button.addEventListener("click", toggle);
    button.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a[href]")) setOpen(false);
    });
    document.addEventListener("click", function (event) {
      if (!button.contains(event.target) && !panel.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        button.focus();
      }
    });
  });
}(jQuery));
