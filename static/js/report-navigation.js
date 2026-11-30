(function ($) {
  "use strict";
  $(function () {
    // Preserve navigation on the first click, then allow an open section to collapse.
    document.querySelectorAll("#sidebar li.dd-item").forEach(function (item, index) {
      var link = item.querySelector(":scope > a[href]");
      var children = item.querySelector(":scope > ul");
      if (!link || !children) return;

      children.id = "report-sidebar-children-" + index;
      link.setAttribute("aria-controls", children.id);
      function isOpen() {
        return window.getComputedStyle(children).display !== "none";
      }
      function setOpen(open) {
        children.style.display = open ? "block" : "none";
        link.setAttribute("aria-expanded", String(open));
        item.dataset.reportToggled = "true";
      }
      link.setAttribute("aria-expanded", String(isOpen()));
      link.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        var target = new URL(link.href);
        var currentPage = target.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "");
        if (isOpen() || currentPage || item.dataset.reportToggled === "true") {
          event.preventDefault();
          setOpen(!isOpen());
        }
      });
    });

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
