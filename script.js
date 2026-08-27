// מזג — script.js
// Small, page-agnostic behaviors. Every function checks that its elements
// exist before wiring up, since this one file is shared by all three pages.

(function () {
  "use strict";

  /* ---------- nav drawer (all pages) ---------- */

  function setupNavDrawer() {
    var toggle = document.getElementById("menu-toggle");
    var close = document.getElementById("menu-close");
    var drawer = document.getElementById("nav-drawer");
    if (!toggle || !drawer) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      var firstLink = drawer.querySelector("a");
      if (firstLink) firstLink.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }

    toggle.addEventListener("click", function () {
      var isOpen = drawer.classList.contains("is-open");
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (close) close.addEventListener("click", closeDrawer);

    drawer.addEventListener("click", function (event) {
      if (event.target === drawer) closeDrawer();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ---------- daily forecast: save + share ---------- */

  function setupDailyForecastActions() {
    var saveButton = document.getElementById("save-button");
    var saveLabel = document.getElementById("save-label");
    if (saveButton) {
      saveButton.addEventListener("click", function () {
        var isSaved = saveButton.getAttribute("aria-pressed") === "true";
        saveButton.setAttribute("aria-pressed", String(!isSaved));
        if (saveLabel) saveLabel.textContent = isSaved ? "שמור" : "נשמר";
      });
    }

    var shareButton = document.getElementById("share-button");
    if (shareButton) {
      shareButton.addEventListener("click", function () {
        var shareData = {
          title: document.title,
          text: "התחזית של היום, ממזג",
          url: window.location.href,
        };
        if (navigator.share) {
          navigator.share(shareData).catch(function () {
            /* user cancelled the share sheet — nothing to do */
          });
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(shareData.url).then(function () {
            shareButton.setAttribute("data-copied", "true");
            window.setTimeout(function () {
              shareButton.removeAttribute("data-copied");
            }, 2000);
          });
        }
      });
    }
  }

  /* ---------- behind the scenes: edit mode ---------- */

  function setupEditMode() {
    var editToggle = document.getElementById("edit-toggle");
    var cancelButton = document.getElementById("cancel-button");
    var saveChangesButton = document.getElementById("save-changes-button");
    if (!editToggle) return;

    function setEditing(isEditing) {
      document.body.classList.toggle("is-editing", isEditing);
      editToggle.setAttribute("aria-pressed", String(isEditing));
      editToggle.textContent = isEditing ? "עריכה פעילה" : "עריכה";
    }

    editToggle.addEventListener("click", function () {
      var isEditing = editToggle.getAttribute("aria-pressed") === "true";
      setEditing(!isEditing);
    });

    if (cancelButton) {
      cancelButton.addEventListener("click", function () {
        setEditing(false);
      });
    }

    if (saveChangesButton) {
      saveChangesButton.addEventListener("click", function () {
        setEditing(false);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupNavDrawer();
    setupDailyForecastActions();
    setupEditMode();
  });
})();
