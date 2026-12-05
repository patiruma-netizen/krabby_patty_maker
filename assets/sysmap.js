/* System map on the Schematic page: tap a block to explain it and highlight it on the real schematic.
   Highlight rectangles are in schematic-sheet millimetres, generated from the KiCad file. */
(function () {
  "use strict";
  var RECTS = {"start":[[45.12,75.6,4.25,11.36],[54.26,67.98,3.23,8.82],[63.41,75.6,5.26,8.82],[45.27,75.75,11.06,0.9],[55.43,75.75,11.06,0.9],[65.59,75.75,51.7,0.9],[116.39,75.75,0.9,36.46],[116.39,111.31,33.92,0.9],[70.82,74.2,10.14,2.2]],"season":[[45.12,106.08,4.25,11.36],[54.26,98.46,3.23,8.82],[63.41,106.08,5.26,8.82],[45.27,106.23,11.06,0.9],[55.43,106.23,11.06,0.9],[65.59,106.23,46.62,0.9],[111.31,106.23,0.9,16.14],[111.31,121.47,39.0,0.9],[70.82,104.68,10.14,2.2]],"knob":[[55.53,127.67,6.03,8.82],[60.51,131.63,89.8,0.9],[70.82,130.08,9.08,2.2]],"sensors":[[95.92,145.45,8.82,8.82],[95.92,155.61,8.82,8.82],[95.92,135.29,8.82,8.82],[95.92,165.77,8.82,8.82],[103.69,141.79,46.62,0.9],[103.69,151.95,46.62,0.9],[103.69,162.11,46.62,0.9],[103.69,172.27,46.62,0.9],[116.54,140.24,6.96,2.2],[116.54,150.4,9.08,2.2],[116.54,160.56,10.14,2.2],[116.54,170.72,6.96,2.2]],"brain":[[149.26,98.46,36.76,85.02],[142.15,93.38,5.26,8.82],[131.99,93.38,5.26,8.82],[170.09,182.28,5.26,8.82]],"reset":[[205.14,59.09,15.17,13.9],[132.75,60.36,4.25,11.36],[153.07,59.34,8.82,3.23],[152.05,52.74,3.23,8.82],[143.42,60.36,5.26,8.82],[162.11,60.51,0.9,39.0],[162.11,60.51,44.08,0.9],[169.73,68.13,0.9,31.38],[169.73,68.13,36.46,0.9],[174.81,70.67,0.9,28.84],[174.81,70.67,31.38,0.9],[160.84,60.51,2.17,0.9],[132.9,60.51,13.6,0.9],[145.6,60.51,8.52,0.9],[163.53,58.96,4.84,2.2],[171.15,66.58,3.78,2.2],[176.23,69.12,3.78,2.2]],"leds":[[211.49,108.87,9.58,4.76],[211.49,116.49,9.58,4.76],[211.49,101.25,9.58,4.76],[211.49,124.11,9.58,4.76],[198.79,110.14,8.82,3.23],[198.79,117.76,8.82,3.23],[198.79,102.52,8.82,3.23],[198.79,125.38,8.82,3.23],[184.97,103.69,14.87,0.9],[206.56,103.69,5.98,0.9],[219.26,103.69,4.71,0.9],[184.97,111.31,14.87,0.9],[206.56,111.31,5.98,0.9],[219.26,111.31,4.71,0.9],[184.97,118.93,14.87,0.9],[206.56,118.93,5.98,0.9],[219.26,118.93,4.71,0.9],[184.97,126.55,14.87,0.9],[206.56,126.55,5.98,0.9],[219.26,126.55,4.71,0.9],[223.07,103.69,0.9,8.52],[223.07,111.31,0.9,8.52],[223.07,118.93,0.9,8.52],[223.07,126.55,3.44,0.9],[186.39,102.14,8.02,2.2],[186.39,109.76,10.14,2.2],[186.39,117.38,11.2,2.2],[186.39,125.0,8.02,2.2]],"booster":[[230.54,126.4,21.52,59.62],[253.91,116.24,5.26,8.82],[184.97,134.17,46.62,0.9],[184.97,136.71,46.62,0.9],[184.97,139.25,46.62,0.9],[184.97,146.87,46.62,0.9],[184.97,154.49,46.62,0.9],[184.97,162.11,46.62,0.9],[184.97,169.73,46.62,0.9],[184.97,177.35,46.62,0.9],[186.39,132.62,8.02,2.2],[186.39,135.16,6.96,2.2],[186.39,137.7,8.02,2.2],[186.39,145.32,11.2,2.2],[186.39,152.94,10.14,2.2],[186.39,160.56,9.08,2.2],[186.39,168.18,9.08,2.2],[186.39,175.8,13.32,2.2]],"screen":[[327.06,127.67,10.09,13.9],[184.97,134.17,46.62,0.9],[184.97,136.71,46.62,0.9],[184.97,139.25,46.62,0.9],[251.01,134.17,77.1,0.9],[251.01,136.71,77.1,0.9],[251.01,139.25,77.1,0.9],[186.39,132.62,8.02,2.2],[186.39,135.16,6.96,2.2],[186.39,137.7,8.02,2.2],[252.43,132.62,3.78,2.2],[252.43,135.16,2.72,2.2],[252.43,137.7,3.78,2.2]],"buzzer":[[327.06,146.09,6.9,7.55],[184.97,146.87,46.62,0.9],[251.01,146.87,77.1,0.9],[186.39,145.32,11.2,2.2],[252.43,145.32,6.96,2.2]],"dials":[[329.6,157.52,16.44,9.2],[329.6,177.84,16.44,9.2],[329.6,198.16,16.44,9.2],[319.95,164.5,5.26,8.82],[319.95,184.82,5.26,8.82],[319.95,205.14,5.26,8.82],[184.97,154.49,46.62,0.9],[184.97,162.11,46.62,0.9],[184.97,169.73,46.62,0.9],[251.01,154.49,46.62,0.9],[296.73,154.49,0.9,5.98],[296.73,159.57,33.92,0.9],[251.01,162.11,41.54,0.9],[291.65,162.11,0.9,18.68],[291.65,179.89,39.0,0.9],[251.01,169.73,36.46,0.9],[286.57,169.73,0.9,31.38],[286.57,200.21,44.08,0.9],[186.39,152.94,10.14,2.2],[186.39,160.56,9.08,2.2],[186.39,168.18,9.08,2.2],[252.43,152.94,12.26,2.2],[252.43,160.56,11.2,2.2],[252.43,168.18,11.2,2.2]],"dispense":[[329.6,218.47,16.44,9.2],[319.95,225.46,5.26,8.82],[184.97,177.35,46.62,0.9],[251.01,177.35,31.38,0.9],[281.49,177.35,0.9,44.08],[281.49,220.53,49.16,0.9],[186.39,175.8,13.32,2.2],[252.43,175.8,15.44,2.2]],"power":[[48.28,221.92,24.71,8.28]],"servopower":[[44.28,239.7,28.71,5.74],[319.95,164.5,5.26,8.82],[319.95,184.82,5.26,8.82],[319.95,205.14,5.26,8.82],[319.95,225.46,5.26,8.82]]};
  var SHEET = [0, 0, 420.0, 297.0];
  var root = document.getElementById("sysmap");
  if (!root) return;
  root.classList.add("js");
  var blocks = root.querySelectorAll(".blk");
  var wires = root.querySelectorAll(".wire");
  var infos = root.querySelectorAll(".blk-info");
  var prompt = root.querySelector(".info-prompt");
  var zoom = document.getElementById("schzoom");
  var hl = zoom.querySelector(".hl");
  var caption = document.getElementById("schzoom-cap");
  var reset = document.getElementById("schzoom-all");
  var NS = "http://www.w3.org/2000/svg";
  var cur = SHEET.slice(), anim = null, active = null;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setView(v) { zoom.setAttribute("viewBox", v.map(function (n) { return n.toFixed(2); }).join(" ")); cur = v; }
  function animateTo(target) {
    if (anim) cancelAnimationFrame(anim);
    if (reduce) { setView(target); return; }
    var from = cur.slice(), t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / 380), e = 1 - Math.pow(1 - k, 3);
      setView(from.map(function (a, i) { return a + (target[i] - a) * e; }));
      if (k < 1) anim = requestAnimationFrame(step);
    }
    anim = requestAnimationFrame(step);
  }
  function boxOf(rects) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    rects.forEach(function (r) { x0 = Math.min(x0, r[0]); y0 = Math.min(y0, r[1]); x1 = Math.max(x1, r[0] + r[2]); y1 = Math.max(y1, r[1] + r[3]); });
    var pad = 6, w = x1 - x0 + 2 * pad, h = y1 - y0 + 2 * pad;
    var minW = 120, minH = 85;
    if (w < minW) { x0 -= (minW - w) / 2; w = minW; }
    if (h < minH) { y0 -= (minH - h) / 2; h = minH; }
    return [x0 - pad, y0 - pad, w, h];
  }
  function draw(key) {
    while (hl.firstChild) hl.removeChild(hl.firstChild);
    (RECTS[key] || []).forEach(function (r) {
      var e = document.createElementNS(NS, "rect");
      e.setAttribute("x", r[0]); e.setAttribute("y", r[1]); e.setAttribute("width", r[2]); e.setAttribute("height", r[3]);
      e.setAttribute("rx", 0.8);
      hl.appendChild(e);
    });
  }
  function select(key) {
    active = key;
    var el = key && root.querySelector('.blk[data-k="' + key + '"]');
    var rails = el ? (el.getAttribute("data-feeds") || "").split(" ").filter(Boolean) : [];
    root.classList.toggle("has-sel", !!key);
    var linked = [];
    wires.forEach(function (w) {
      var ks = w.getAttribute("data-k").split(" ");
      var also = (w.getAttribute("data-also") || "").split(" ");
      if (key && (ks.indexOf(key) >= 0 || also.indexOf(key) >= 0)) linked = linked.concat(ks);
    });
    blocks.forEach(function (b) {
      var k = b.getAttribute("data-k");
      var on = k === key;
      var fed = linked.indexOf(k) >= 0 ||
        (rails.length && (b.getAttribute("data-rails") || "").split(" ").some(function (r) { return rails.indexOf(r) >= 0; }));
      b.classList.toggle("sel", on);
      b.classList.toggle("fed", !!fed && !on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    wires.forEach(function (w) {
      var ks = (w.getAttribute("data-k") + " " + (w.getAttribute("data-also") || "")).split(" ");
      w.classList.toggle("on", !!key && ks.indexOf(key) >= 0);
    });
    infos.forEach(function (i) { i.hidden = i.getAttribute("data-k") !== key; });
    prompt.hidden = !!key;
    draw(key);
    if (key) {
      caption.textContent = "Highlighted on the schematic: " + el.getAttribute("aria-label");
      animateTo(boxOf(RECTS[key]));
    } else {
      caption.textContent = "The whole schematic sheet. Tap a block above to zoom in on it.";
      animateTo(SHEET.slice());
    }
  }
  blocks.forEach(function (b) {
    b.addEventListener("click", function () { select(active === b.getAttribute("data-k") ? null : b.getAttribute("data-k")); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.dispatchEvent(new MouseEvent("click")); }
    });
  });
  reset.addEventListener("click", function () { select(null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && active) select(null); });
  var m = /^#part-([a-z]+)$/.exec(location.hash);
  select(m && RECTS[m[1]] ? m[1] : null);
})();
