"use strict";

(function () {
  const hourTensEl = document.getElementById("hour-tens");
  const hourUnitsEl = document.getElementById("hour-units");
  const minTensEl = document.getElementById("min-tens");
  const minUnitsEl = document.getElementById("min-units");
  const secTensEl = document.getElementById("sec-tens");
  const secUnitsEl = document.getElementById("sec-units");
  const greetingEl = document.getElementById("greeting-text");
  const dateEl = document.getElementById("date-text");

  const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  function getDigitImagePath(digit) {
    return `images/0${digit}.gif`;
  }

  function setDigit(imgEl, digit) {
    const nextSrc = getDigitImagePath(digit);
    if (imgEl.getAttribute("src") !== nextSrc) {
      imgEl.setAttribute("src", nextSrc);
      imgEl.setAttribute("alt", String(digit));
    }
  }

  function getGreeting(hours) {
    if (hours < 12) {
      return "Chào buổi sáng";
    }
    if (hours < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigit(hourTensEl, Math.floor(hours / 10));
    setDigit(hourUnitsEl, hours % 10);
    setDigit(minTensEl, Math.floor(minutes / 10));
    setDigit(minUnitsEl, minutes % 10);
    setDigit(secTensEl, Math.floor(seconds / 10));
    setDigit(secUnitsEl, seconds % 10);

    const greeting = getGreeting(hours);
    if (greetingEl.textContent !== greeting) {
      greetingEl.textContent = greeting;
    }

    const formattedDate = dateFormatter.format(now);
    const capitalizedDate =
      formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    if (dateEl.textContent !== capitalizedDate) {
      dateEl.textContent = capitalizedDate;
    }
  }

  updateClock();
  const timerId = window.setInterval(updateClock, 1000);

  window.addEventListener("beforeunload", function () {
    window.clearInterval(timerId);
  });
})();
