"use strict";

(function () {
  const toggleBtn = document.getElementById("theme-toggle");
  const statusEl = document.getElementById("theme-status");

  function applyTheme(isDark) {
    document.body.classList.toggle("toi", isDark);
    document.body.classList.toggle("sang", !isDark);
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  toggleBtn.addEventListener("click", function () {
    const nextIsDark = !document.body.classList.contains("toi");
    applyTheme(nextIsDark);
  });

  applyTheme(false);
})();
