/* Home page: "What a game is like" step-through. Without JS the steps show as a plain list. */
(function () {
  var root = document.getElementById("play");
  if (!root) return;
  var steps = Array.prototype.slice.call(root.querySelectorAll(".gf-step"));
  var chips = Array.prototype.slice.call(root.querySelectorAll(".gf-chip"));
  var svgs = Array.prototype.slice.call(root.querySelectorAll(".gf-svg"));
  var verBtns = Array.prototype.slice.call(root.querySelectorAll(".gf-ver button"));
  var prev = root.querySelector(".gf-prev"), next = root.querySelector(".gf-next");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  var LEDNAME = { patty: "patty", cheese: "cheese", veggies: "veggies", buns: "buns" };
  var SPEED = 80; // display scroll speed, drawing units per second
  var cur = -1, timers = [], anim = null, svg = null, msgEl = null;

  root.classList.add("js");

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function every(fn, ms) { timers.push(setInterval(fn, ms)); }
  function clearAll() {
    timers.forEach(function (t) { clearTimeout(t); clearInterval(t); });
    timers = [];
    if (anim) { anim.cancel(); anim = null; }
  }
  function q(sel) { return svg.querySelector(sel); }
  function qa(sel) { return Array.prototype.slice.call(svg.querySelectorAll(sel)); }

  function needle(cls, deg) {
    q(".gf-dial." + cls + " .needle").style.transform = "rotate(" + deg + "deg)";
  }
  function heat(deg) {
    needle("cur", deg);
    q(".gf-knob .rot").style.transform = "rotate(" + (-135 + deg * 1.5) + "deg)";
  }

  // Dashed ring around each control the player should look at
  function focus(list) {
    qa(".gf-focus").forEach(function (c) { c.remove(); });
    list.split(" ").forEach(function (k) {
      var el = k && q('[data-f="' + k + '"]');
      if (!el) return;
      var b = el.getBBox(), pad = 6;
      var c = document.createElementNS(NS, "rect");
      c.setAttribute("class", "gf-focus");
      c.setAttribute("x", b.x - pad);
      c.setAttribute("y", b.y - pad);
      c.setAttribute("width", b.width + 2 * pad);
      c.setAttribute("height", b.height + 2 * pad);
      c.setAttribute("rx", Math.min(b.width, b.height) / 2 + pad);
      svg.appendChild(c);
    });
  }

  // Scroll each message across the display in turn, like the real LED matrix
  function scroll(msgs, k) {
    var scr = svg.getAttribute("data-scr").split(" ").map(Number), x0 = scr[0], x1 = scr[1];
    var text = msgs[k % msgs.length];
    msgEl.textContent = text;
    msgEl.removeAttribute("textLength");
    msgEl.removeAttribute("lengthAdjust");
    var w = msgEl.getComputedTextLength ? msgEl.getComputedTextLength() : 300;
    if (reduce || !msgEl.animate) {
      msgEl.setAttribute("x", x0);
      if (w > x1 - x0) { msgEl.setAttribute("textLength", x1 - x0); msgEl.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
      if (msgs.length > 1) later(function () { scroll(msgs, k + 1); }, 2600);
      return;
    }
    msgEl.setAttribute("x", x1);
    var dist = (x1 - x0) + w;
    anim = msgEl.animate([{ transform: "translateX(0)" }, { transform: "translateX(-" + dist + "px)" }],
      { duration: dist / SPEED * 1000, easing: "linear" });
    anim.onfinish = function () { anim = null; scroll(msgs, k + 1); };
  }

  function pick(prevDeg) {
    var d;
    do { d = 25 + Math.round(Math.random() * 137); } while (Math.abs(d - prevDeg) < 26);
    return d;
  }

  function show(i, keepHash, force) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    if (i === cur && !force) return;
    cur = i;
    clearAll();
    var s = steps[i], d = s.dataset;
    steps.forEach(function (el, j) { el.hidden = j !== i; });
    chips.forEach(function (c, j) {
      if (j === i) c.setAttribute("aria-current", "step"); else c.removeAttribute("aria-current");
    });
    prev.disabled = i === 0;
    next.disabled = i === steps.length - 1;

    var c = +d.cur, t = +d.tgt;
    needle("tgt", t);
    needle("clk", +d.clk);
    svg.classList.toggle("slow", d.anim === "cook");
    heat(c);
    qa(".gf-led").forEach(function (g) {
      g.classList.toggle("on", g.getAttribute("data-k") === d.led);
    });
    focus(d.focus || "");
    var slide = q(".gf-slide"), seas = q(".gf-season");
    slide.classList.remove("go");
    seas.classList.remove("down");

    var msgs = d.msg.split("|");
    scroll(msgs, 0);
    svg.setAttribute("aria-label", "Drawing of the machine front. The display shows " +
      msgs.join(", then ") + (d.led ? ". The " + LEDNAME[d.led] + " light is on." : "."));

    if (!reduce) {
      if (d.anim === "follow") {
        var tg = t;
        every(function () {
          tg = pick(tg);
          needle("tgt", tg);
          var mine = tg;
          later(function () { heat(mine); }, 550);
        }, 2000);
      } else if (d.anim === "press") {
        var cycle = function () {
          [0, 420, 840].forEach(function (ms) {
            later(function () { seas.classList.add("down"); }, ms);
            later(function () { seas.classList.remove("down"); }, ms + 180);
          });
        };
        later(cycle, 600);
        every(cycle, 4200);
      } else if (d.anim === "treat") {
        var drop = function () {
          slide.classList.remove("go");
          later(function () { slide.classList.add("go"); }, 60);
        };
        later(drop, 900);
        every(drop, 4000);
      }
    }
    if (!keepHash && history.replaceState) history.replaceState(null, "", "#" + s.id);
  }

  // Two drawing styles while we choose one; only the visible one is animated
  function useVersion(v, redraw) {
    // SVG elements have no .hidden property, so set the attribute itself
    svgs.forEach(function (el) {
      if (el.getAttribute("data-v") === v) el.removeAttribute("hidden"); else el.setAttribute("hidden", "");
    });
    verBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === v ? "true" : "false"); });
    svg = svgs.filter(function (el) { return el.getAttribute("data-v") === v; })[0] || svgs[0];
    msgEl = svg.querySelector(".gf-msg");
    try { localStorage.setItem("gf-ver", v); } catch (e) {}
    if (redraw) show(cur, true, true);
  }
  var saved = null;
  try { saved = localStorage.getItem("gf-ver"); } catch (e) {}
  useVersion(saved === "b" ? "b" : "a", false);
  verBtns.forEach(function (b) { b.addEventListener("click", function () { useVersion(b.getAttribute("data-v"), true); }); });

  chips.forEach(function (c, j) { c.addEventListener("click", function () { show(j); }); });
  prev.addEventListener("click", function () { show(cur - 1); });
  next.addEventListener("click", function () { show(cur + 1); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { show(cur + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { show(cur - 1); e.preventDefault(); }
  });

  var start = 0;
  steps.forEach(function (el, j) { if (location.hash === "#" + el.id) start = j; });
  show(start, true);
  if (start > 0) root.scrollIntoView();
  // Re-measure the display text once the web font has loaded
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { show(cur, true, true); });
})();
