"use strict";

(() => {
  const form = document.getElementById("frmClb");
  const resultEl = document.getElementById("ketQua");
  const fullNameInput = document.getElementById("hoTen");
  const studentIdInput = document.getElementById("maSv");
  const classSelect = document.getElementById("lop");

  if (!form || !resultEl) return;

  const getSelectedSkill = () => {
    const checked = form.querySelector('input[name="kn"]:checked');
    return checked ? checked.value : "HTML5 / CSS3";
  };

  const showResult = (message, isSuccess) => {
    resultEl.textContent = message;
    resultEl.classList.toggle("theme-success", isSuccess);
    resultEl.classList.toggle("theme-danger", !isSuccess);
    resultEl.classList.remove("d-none");
  };

  const hideResult = () => {
    resultEl.textContent = "";
    resultEl.classList.add("d-none");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      showResult("Vui lòng kiểm tra và điền đầy đủ các thông tin bắt buộc.", false);
      return;
    }

    const fullName = fullNameInput.value.trim();
    const studentId = studentIdInput.value.trim();
    const className = classSelect.value;
    const skill = getSelectedSkill();

    showResult(
      `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`,
      true
    );
  });

  form.addEventListener("reset", () => {
    hideResult();
  });
})();
