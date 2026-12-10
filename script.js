// Pradyumna R N — portfolio behaviour.
// Progressive enhancement: the page works fully without JavaScript.

(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Live GitHub counts (static fallbacks remain if the request fails)
  fetch("https://api.github.com/users/Pradyumna-RN", {
    headers: { Accept: "application/vnd.github+json" },
  })
    .then(function (res) {
      if (!res.ok) throw new Error("GitHub API " + res.status);
      return res.json();
    })
    .then(function (user) {
      document.querySelectorAll("[data-gh]").forEach(function (el) {
        var key = el.getAttribute("data-gh");
        if (user && typeof user[key] === "number") el.textContent = String(user[key]);
      });
    })
    .catch(function () {
      /* Keep the static fallbacks rendered in the HTML. */
    });

  // Project filter
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));
  var noResults = document.getElementById("noResults");

  function applyFilter(filter) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = filter === "all" || card.getAttribute("data-category") === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (noResults) noResults.hidden = visible !== 0;
    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  // Copy email
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    var state = btn.querySelector("[data-copy-state]");
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      function done(ok) {
        if (!state) return;
        state.textContent = ok ? "Copied" : "Copy manually";
        window.setTimeout(function () { state.textContent = "Copy"; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  });
})();
