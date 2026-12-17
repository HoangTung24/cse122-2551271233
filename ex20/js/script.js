"use strict";

(function () {
  const previewImage = document.getElementById("preview-image");
  const controlsEl = document.getElementById("effect-controls");
  const buttons = Array.from(controlsEl.querySelectorAll(".effect-btn"));

  function applyEffect(effectKey) {
    if (!effectKey) return;
    previewImage.className = `preview-image effect-${effectKey}`;

    buttons.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.effect === effectKey);
    });
  }

  controlsEl.addEventListener("click", function (event) {
    const btn = event.target.closest(".effect-btn");
    if (!btn) return;
    applyEffect(btn.dataset.effect);
  });

  applyEffect("gray");
})();
