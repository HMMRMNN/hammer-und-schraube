// Live-Uhrzeit München (inkl. GMT+1 / GMT+2) und aktuelles Jahr
(function () {
  var el = document.getElementById('clock');
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  if (!el) return;

  var time = new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit'
  });
  var offset;
  try {
    offset = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Berlin', timeZoneName: 'shortOffset'
    });
  } catch (e) { offset = null; }

  function tick() {
    var now = new Date();
    var tz = 'GMT+1';
    if (offset) {
      var part = offset.formatToParts(now).find(function (p) { return p.type === 'timeZoneName'; });
      if (part) tz = part.value;
    }
    el.textContent = time.format(now) + ' ' + tz;
  }
  tick();
  setInterval(tick, 15000);
})();
