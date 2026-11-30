(function () {
  "use strict";

  var storageKey = "fcaj-report:visited:v2";
  var visited = new Set();

  function readHistory() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(storageKey) || "[]");
      if (Array.isArray(saved)) {
        saved.forEach(function (path) {
          if (typeof path === "string" && path.startsWith("/")) visited.add(path);
        });
      }
    } catch (_) {
      // Current-page marking still works if browser storage is unavailable.
    }
  }

  function render() {
    document.querySelectorAll("#sidebar li[data-nav-id]").forEach(function (item) {
      var link = item.querySelector(":scope > a[href]");
      if (link) item.classList.toggle("visited", visited.has(new URL(link.href).pathname));
    });
  }

  readHistory();
  visited.add(location.pathname);
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(Array.from(visited)));
  } catch (_) {
    // Keep this page marked even without session storage.
  }
  render();

  // Run before the theme's existing clear-history handler reloads the page.
  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-clear-history-toggle]")) {
      try {
        sessionStorage.removeItem(storageKey);
      } catch (_) {}
      visited.clear();
      render();
    }
  }, true);
}());
