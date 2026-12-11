// A running on-screen clock, like the old cable weather channels.
// Each page starts it at its own hour (data-clock="17:00:00").
(function () {
  var el = document.querySelector("[data-clock]");
  if (!el) return;
  var p = el.getAttribute("data-clock").split(":");
  var start = (+p[0]) * 3600 + (+p[1]) * 60 + (+p[2]);
  var t0 = Date.now();
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var s = (start + Math.floor((Date.now() - t0) / 1000)) % 86400;
    var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
    var h12 = h % 12 || 12;
    el.textContent = h12 + ":" + pad(m) + ":" + pad(sec) + (h < 12 ? " AM" : " PM");
  }
  tick();
  setInterval(tick, 1000);
})();
