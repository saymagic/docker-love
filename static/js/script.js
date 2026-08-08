(function () {
  "use strict";

  var LOVE_START_SECONDS = 1368890800;
  var PREGNANCY_START = { year: 2026, month: 1, day: 23 };
  var PREGNANCY_TOTAL_DAYS = 280;
  var SECOND_MS = 1000;
  var DAY_SECONDS = 24 * 60 * 60;
  var DAY_MS = DAY_SECONDS * SECOND_MS;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function dayStamp(year, month, day) {
    return Date.UTC(year, month, day);
  }

  function getPregnancyDay(now) {
    var today = dayStamp(now.getFullYear(), now.getMonth(), now.getDate());
    var start = dayStamp(PREGNANCY_START.year, PREGNANCY_START.month, PREGNANCY_START.day);
    return Math.max(0, Math.floor((today - start) / DAY_MS));
  }

  function updateLoveCounter(now) {
    var elapsed = Math.max(0, Math.floor(now.getTime() / SECOND_MS) - LOVE_START_SECONDS);
    var days = Math.floor(elapsed / DAY_SECONDS);
    var dayRemainder = elapsed % DAY_SECONDS;
    var hours = Math.floor(dayRemainder / 3600);
    var minutes = Math.floor((dayRemainder % 3600) / 60);
    var seconds = dayRemainder % 60;

    document.getElementById("love-days").textContent = days;
    document.getElementById("love-clock").textContent =
      pad(hours) + " 小时 " + pad(minutes) + " 分 " + pad(seconds) + " 秒";
  }

  function updatePregnancyCounter(now) {
    var elapsedDays = getPregnancyDay(now);
    var weeks = Math.floor(elapsedDays / 7);
    var days = elapsedDays % 7;
    var remainingDays = Math.max(0, PREGNANCY_TOTAL_DAYS - elapsedDays);
    var progress = Math.min(100, (elapsedDays / PREGNANCY_TOTAL_DAYS) * 100);

    document.getElementById("pregnancy-weeks").textContent = weeks;
    document.getElementById("pregnancy-days").textContent = days;
    document.getElementById("days-until-due").textContent =
      remainingDays > 0 ? "距离相见还有 " + remainingDays + " 天" : "期待与你相见";
    document.getElementById("pregnancy-progress").style.width = progress.toFixed(2) + "%";
  }

  function updateCounters() {
    var now = new Date();
    updateLoveCounter(now);
    updatePregnancyCounter(now);
  }

  function initRain() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof window.RainyDay !== "function") {
      return;
    }

    try {
      var engine = new window.RainyDay("canvas", "background", window.innerWidth, window.innerHeight);
      engine.gravity = engine.GRAVITY_NON_LINEAR;
      engine.trail = engine.TRAIL_DROPS;
      engine.VARIABLE_GRAVITY_ANGLE = Math.PI / 8;
      engine.rain([
        engine.preset(0, 2, 0.5),
        engine.preset(4, 4, 1)
      ], 50);
    } catch (error) {
      document.documentElement.classList.add("rain-fallback");
    }
  }

  updateCounters();
  window.setInterval(updateCounters, SECOND_MS);
  window.addEventListener("load", initRain, { once: true });
})();
