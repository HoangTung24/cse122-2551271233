"use strict";

(() => {
  const form = document.getElementById("frmClb");
  const resultEl = document.getElementById("ketQua");
  const fullNameInput = document.getElementById("hoTen");
  const studentIdInput = document.getElementById("maSv");
  const classSelect = document.getElementById("lop");

  if (!form || !resultEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) return;

    const checked = form.querySelector('input[name="kn"]:checked');
    const skill = checked ? checked.value : "HTML5 / CSS3";

    resultEl.textContent = `Đăng ký thành công: ${fullNameInput.value.trim()} (${studentIdInput.value.trim()} - ${classSelect.value}) | Kỹ năng: ${skill}`;
    resultEl.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    resultEl.textContent = "";
    resultEl.classList.add("d-none");
  });
})();
