"use strict";

(function () {
  const EFFECT_META = {
    gray: { label: "Gray", rule: "filter: grayscale(1)" },
    xray: { label: "Xray", rule: "filter: grayscale(1) invert(1) contrast(1.25)" },
    invert: { label: "Invert", rule: "filter: invert(1)" },
    fliph: { label: "FlipH", rule: "transform: scaleX(-1)" },
    flipv: { label: "FlipV", rule: "transform: scaleY(-1)" },
    glow: { label: "Glow", rule: "filter: drop-shadow(0 0 14px #facc15) brightness(1.12)" },
    shadow: { label: "Shadow", rule: "filter: drop-shadow(8px 8px 6px rgba(0,0,0,0.75))" },
    "bold-shadow": { label: "Bold Shadow", rule: "filter: drop-shadow(12px 12px 0 rgba(0,0,0,0.85))" },
    "drop-shadow": { label: "DropShadow", rule: "filter: drop-shadow(0 16px 14px rgba(13,110,253,0.65))" },
    blur: { label: "Blur", rule: "filter: blur(4px)" },
    wave: { label: "Wave", rule: 'filter: url("#song") (SVG feTurbulence + feDisplacementMap)' },
    mask: { label: "Mask", rule: "filter: sepia(1) hue-rotate(175deg) saturate(2.5)" },
    alpha: { label: "Alpha", rule: "filter: opacity(0.45)" },
  };

  const previewImage = document.getElementById("preview-image");
  const controlsEl = document.getElementById("effect-controls");
  const statusEl = document.getElementById("effect-status");
  const buttons = Array.from(controlsEl.querySelectorAll(".effect-btn"));

  function applyEffect(effectKey) {
    const meta = EFFECT_META[effectKey];
    if (!meta) return;

    previewImage.className = `preview-image effect-${effectKey}`;

    buttons.forEach(function (btn) {
      const isSelected = btn.dataset.effect === effectKey;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    statusEl.textContent = "";
    statusEl.append("Hiệu ứng đang bật: ");
    const strong = document.createElement("strong");
    strong.textContent = meta.label;
    statusEl.append(strong, " (");
    const code = document.createElement("code");
    code.textContent = meta.rule;
    statusEl.append(code, ")");
  }

  controlsEl.addEventListener("click", function (event) {
    const btn = event.target.closest(".effect-btn");
    if (!btn) return;
    applyEffect(btn.dataset.effect);
  });

  applyEffect("gray");
})();
