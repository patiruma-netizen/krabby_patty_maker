/* System map on the Schematic page: tap a block to explain it and highlight it on the real schematic.
   Highlight rectangles are in schematic-sheet millimetres, generated from the KiCad file. */
(function () {
  "use strict";
  var RECTS = {"start":[[255.34,24.2,5.45,12.56],[254.32,16.58,4.44,10.02],[255.34,22.17,10.02,6.46],[93.84,67.95,10.7,2.4],[241.16,23.5,10.7,2.4],[108.62,68.75,10,2.2]],"season":[[218.51,76.27,5.45,12.56],[217.49,68.65,4.44,10.02],[218.51,74.24,10.02,6.46],[204.33,75.57,10.7,2.4],[139.3,65.41,10.7,2.4],[125.22,66.21,10,2.2]],"knob":[[208.6,99.13,7.23,10.02],[139.3,83.19,9.6,2.4],[219.31,102.24,9.6,2.4],[125.22,83.99,10,2.2]],"sensors":[[215.97,57.22,10.02,10.02],[215.97,47.06,10.02,10.02],[215.97,36.9,10.02,10.02],[215.97,26.74,10.02,10.02],[139.3,62.87,9.6,2.4],[195.27,62.87,9.6,2.4],[194.17,52.71,10.7,2.4],[139.3,60.33,10.7,2.4],[139.3,57.79,7.4,2.4],[197.47,42.55,7.4,2.4],[97.14,70.49,7.4,2.4],[197.47,32.39,7.4,2.4],[125.22,63.67,10,2.2],[125.22,61.13,10,2.2],[125.22,58.59,10,2.2],[108.62,71.29,10,2.2]],"brain":[[108.02,43.25,27.8,55.74],[105.99,45.79,6.46,10.02],[105.99,78.81,6.46,10.02],[113.1,94.56,10.02,6.46]],"reset":[[161.36,44.52,16.37,15.1],[148.66,35.63,5.45,12.56],[133.42,34.61,10.02,4.44],[140.02,28.01,4.44,10.02],[141.04,43.76,10.02,6.46],[125.22,45.89,10,2.2],[125.22,53.51,10,2.2],[125.22,56.05,10,2.2]],"leds":[[20.9,135.96,10.78,5.96],[20.9,146.12,10.78,5.96],[20.9,156.28,10.78,5.96],[20.9,166.44,10.78,5.96],[29.28,136.21,10.02,4.44],[29.28,146.37,10.02,4.44],[29.28,156.53,10.02,4.44],[29.28,166.69,10.02,4.44],[139.3,67.95,10.7,2.4],[42.78,136.53,10.7,2.4],[139.3,70.49,11.8,2.4],[42.78,146.69,11.8,2.4],[139.3,75.57,8.5,2.4],[42.78,156.85,8.5,2.4],[42.78,167.01,8.5,2.4],[139.3,73.03,8.5,2.4],[125.22,68.75,10,2.2],[125.22,71.29,10,2.2],[125.22,73.83,10,2.2],[125.22,76.37,10,2.2]],"booster":[[109.29,116.91,20.18,27.8],[114.37,144.09,10.02,6.46],[95.87,120.02,7.4,2.4],[97.14,60.33,7.4,2.4],[94.77,125.1,8.5,2.4],[96.04,62.87,8.5,2.4],[94.77,130.18,8.5,2.4],[139.3,88.27,8.5,2.4],[92.57,135.26,10.7,2.4],[139.3,90.81,10.7,2.4],[135.49,125.1,9.6,2.4],[139.3,80.65,9.6,2.4],[135.49,130.18,9.6,2.4],[139.3,78.11,9.6,2.4],[135.49,140.34,14.0,2.4],[90.54,65.41,14.0,2.4],[135.49,135.26,11.8,2.4],[139.3,85.73,11.8,2.4],[108.62,61.13,10,2.2],[108.62,63.67,10,2.2],[125.22,89.07,10,2.2],[125.22,91.61,10,2.2],[125.22,81.45,10,2.2],[125.22,78.91,10,2.2],[108.62,66.21,10,2.2],[125.22,86.53,10,2.2]],"screen":[[166.44,121.99,11.29,15.1]],"buzzer":[[38.17,99.77,8.1,8.74],[27.29,99.7,7.4,2.4],[95.87,132.72,7.4,2.4]],"dials":[[20.39,29.53,17.64,10.4],[20.39,43.5,17.64,10.4],[20.39,58.74,17.64,10.4],[49.6,25.98,10.02,6.46],[49.6,39.95,10.02,6.46],[49.6,55.19,10.02,6.46],[135.49,137.8,12.9,2.4],[38.97,34.93,12.9,2.4],[91.47,122.56,11.8,2.4],[38.97,48.9,11.8,2.4],[91.47,127.64,11.8,2.4],[38.97,64.14,11.8,2.4]],"dispense":[[20.39,73.98,17.64,10.41],[49.6,70.43,10.02,6.46],[87.07,137.8,16.2,2.4],[38.97,79.38,16.2,2.4]],"power":[[238.83,121.99,8.75,10.02]],"servopower":[[238.83,139.77,8.75,7.48],[49.6,25.98,10.02,6.46],[49.6,39.95,10.02,6.46],[49.6,55.19,10.02,6.46],[49.6,70.43,10.02,6.46]]};
  var SHEET = [0, 0, 297.0, 210.0];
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
    var minW = 90, minH = 64;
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
