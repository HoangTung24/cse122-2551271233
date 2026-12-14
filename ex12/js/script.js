"use strict";

(function () {
  const yearEl = document.getElementById("calendar-year");
  const monthEl = document.getElementById("calendar-month");
  const dayEl = document.getElementById("calendar-day");
  const weekdayEl = document.getElementById("calendar-weekday");
  const greetingEl = document.getElementById("greeting");
  const formEl = document.getElementById("calendar-form");
  const dayInput = document.getElementById("input-day");
  const monthInput = document.getElementById("input-month");
  const yearInput = document.getElementById("input-year");
  const errorEl = document.getElementById("form-error");

  const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
  });

  function getGreetingByHour(hour) {
    if (hour < 12) {
      return "Chào buổi sáng!";
    }
    if (hour < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function capitalizeFirst(text) {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function isValidCalendarDate(day, month, year) {
    if (
      !Number.isInteger(day) ||
      !Number.isInteger(month) ||
      !Number.isInteger(year)
    ) {
      return false;
    }
    if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }

    const candidate = new Date(0);
    candidate.setFullYear(year, month - 1, day);
    candidate.setHours(0, 0, 0, 0);

    return (
      candidate.getFullYear() === year &&
      candidate.getMonth() === month - 1 &&
      candidate.getDate() === day
    );
  }

  function renderCalendar(day, month, year) {
    const date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(0, 0, 0, 0);

    yearEl.textContent = String(year);
    monthEl.textContent = `Tháng ${month}`;
    dayEl.textContent = String(day);
    weekdayEl.textContent = capitalizeFirst(weekdayFormatter.format(date));
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const rawDay = dayInput.value.trim();
    const rawMonth = monthInput.value.trim();
    const rawYear = yearInput.value.trim();

    if (!rawDay || !rawMonth || !rawYear) {
      showError("Vui lòng nhập đầy đủ Ngày, Tháng và Năm.");
      return;
    }

    const day = Number(rawDay);
    const month = Number(rawMonth);
    const year = Number(rawYear);

    if (!isValidCalendarDate(day, month, year)) {
      showError(
        `Ngày ${rawDay}/${rawMonth}/${rawYear} không tồn tại trong dương lịch. Vui lòng kiểm tra lại.`
      );
      return;
    }

    clearError();
    renderCalendar(day, month, year);
  }

  function init() {
    const now = new Date();
    const todayDay = now.getDate();
    const todayMonth = now.getMonth() + 1;
    const todayYear = now.getFullYear();

    greetingEl.textContent = getGreetingByHour(now.getHours());
    dayInput.value = String(todayDay);
    monthInput.value = String(todayMonth);
    yearInput.value = String(todayYear);
    renderCalendar(todayDay, todayMonth, todayYear);

    formEl.addEventListener("submit", handleFormSubmit);
  }

  init();
})();
