"use strict";

(function () {
  const formEl = document.getElementById("register-form");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirm-password");
  const statusEl = document.getElementById("form-status");

  const feedbackEls = {
    fullName: document.getElementById("full-name-feedback"),
    email: document.getElementById("email-feedback"),
    password: document.getElementById("password-feedback"),
    confirmPassword: document.getElementById("confirm-password-feedback"),
  };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldState(inputEl, feedbackEl, isValid, message) {
    inputEl.classList.toggle("is-valid", isValid);
    inputEl.classList.toggle("is-invalid", !isValid);
    inputEl.setAttribute("aria-invalid", String(!isValid));

    feedbackEl.classList.toggle("is-valid", isValid);
    feedbackEl.classList.toggle("is-invalid", !isValid);
    feedbackEl.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
  }

  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      setFieldState(fullNameInput, feedbackEls.fullName, false, "Vui lòng nhập họ và tên");
      return false;
    }
    if (value.length < 2) {
      setFieldState(
        fullNameInput,
        feedbackEls.fullName,
        false,
        "Họ và tên phải có ít nhất 2 ký tự"
      );
      return false;
    }
    setFieldState(fullNameInput, feedbackEls.fullName, true, "");
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      setFieldState(emailInput, feedbackEls.email, false, "Vui lòng nhập địa chỉ email");
      return false;
    }
    if (!value.includes("@")) {
      setFieldState(emailInput, feedbackEls.email, false, "Email không hợp lệ (thiếu ký tự @)");
      return false;
    }
    const parts = value.split("@");
    if (parts.length !== 2 || !parts[0]) {
      setFieldState(emailInput, feedbackEls.email, false, "Email không hợp lệ (sai định dạng)");
      return false;
    }
    if (!parts[1] || !parts[1].includes(".") || !EMAIL_REGEX.test(value)) {
      setFieldState(emailInput, feedbackEls.email, false, "Email không hợp lệ (thiếu tên miền)");
      return false;
    }
    setFieldState(emailInput, feedbackEls.email, true, "");
    return true;
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
      setFieldState(passwordInput, feedbackEls.password, false, "Vui lòng nhập mật khẩu");
      return false;
    }
    if (value.length < 6) {
      setFieldState(
        passwordInput,
        feedbackEls.password,
        false,
        "Mật khẩu phải có ít nhất 6 ký tự"
      );
      return false;
    }
    setFieldState(passwordInput, feedbackEls.password, true, "");
    return true;
  }

  function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    if (!value) {
      setFieldState(
        confirmPasswordInput,
        feedbackEls.confirmPassword,
        false,
        "Vui lòng nhập lại mật khẩu"
      );
      return false;
    }
    if (value !== passwordInput.value) {
      setFieldState(
        confirmPasswordInput,
        feedbackEls.confirmPassword,
        false,
        "Mật khẩu xác nhận không khớp"
      );
      return false;
    }
    setFieldState(confirmPasswordInput, feedbackEls.confirmPassword, true, "");
    return true;
  }

  function hideStatus() {
    statusEl.hidden = true;
    statusEl.textContent = "";
  }

  fullNameInput.addEventListener("input", function () {
    hideStatus();
    validateFullName();
  });

  emailInput.addEventListener("input", function () {
    hideStatus();
    validateEmail();
  });

  passwordInput.addEventListener("input", function () {
    hideStatus();
    validatePassword();
    if (confirmPasswordInput.value.length > 0) {
      validateConfirmPassword();
    }
  });

  confirmPasswordInput.addEventListener("input", function () {
    hideStatus();
    validateConfirmPassword();
  });

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();

    const checks = [
      { valid: validateFullName(), input: fullNameInput },
      { valid: validateEmail(), input: emailInput },
      { valid: validatePassword(), input: passwordInput },
      { valid: validateConfirmPassword(), input: confirmPasswordInput },
    ];

    const firstInvalid = checks.find(function (item) {
      return !item.valid;
    });

    if (firstInvalid) {
      hideStatus();
      firstInvalid.input.focus();
      return;
    }

    statusEl.textContent = `✓ Đăng ký thành công! Chào mừng ${fullNameInput.value.trim()}.`;
    statusEl.hidden = false;
  });
})();
