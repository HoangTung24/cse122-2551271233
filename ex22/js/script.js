"use strict";

(function () {
  const STORAGE_KEY = "cse122_ex22_theme";
  const toggleBtn = document.getElementById("theme-toggle");
  const statusEl = document.getElementById("theme-status");

  function applyTheme(isDark) {
    document.body.classList.toggle("toi", isDark);
    document.body.classList.toggle("sang", !isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  function loadInitialTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark") return true;
      if (saved === "light") return false;
    } catch (_err) {
      // Ignore storage access errors
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function saveTheme(isDark) {
    try {
      window.localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch (_err) {
      // Ignore storage access errors
    }
  }

  toggleBtn.addEventListener("click", function () {
    const nextIsDark = !document.body.classList.contains("toi");
    applyTheme(nextIsDark);
    saveTheme(nextIsDark);
  });

  applyTheme(loadInitialTheme());
})();
