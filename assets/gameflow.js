/* Home page: "What a game is like" step-through. Without JS the steps show as a plain list. */
(function () {
  var root = document.getElementById("play");
  if (!root) return;
  var steps = Array.prototype.slice.call(root.querySelectorAll(".gf-step"));
  var chips = Array.prototype.slice.call(root.querySelectorAll(".gf-chip"));
  var svg = root.querySelector(".gf-svg");
  var msgEl = root.querySelector(".gf-msg");
  var prev = root.querySelector(".gf-prev"), next = root.querySelector(".gf-next");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  var FOCUS = {
    start: [62, 296, 28], season: [152, 296, 29], knob: [244, 296, 28], slide: [340, 293, 33],
    "tok-patty": [70, 214, 31], "tok-cheese": [157, 214, 31], "tok-veggies": [244, 214, 31], "tok-buns": [331, 214, 31]
  };
  var LEDNAME = { patty: "patty", cheese: "cheese", veggies: "veggies", buns: "buns" };
  var cur = -1, timers = [], anim = null;

  root.classList.add("js");

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function every(fn, ms) { timers.push(setInterval(fn, ms)); }
  function clearAll() {
    timers.forEach(function (t) { clearTimeout(t); clearInterval(t); });
    timers = [];
    if (anim) { anim.cancel(); anim = null; }
  }

  function needle(cls, deg) {
    var n = svg.querySelector(".gf-dial." + cls + " .needle");
    n.style.transform = "rotate(" + deg + "deg)";
  }
  function heat(deg) {
    needle("cur", deg);
    svg.querySelector("#gf-knob .rot").style.transform = "rotate(" + (-135 + deg * 1.5) + "deg)";
  }

  function focus(list) {
    Array.prototype.slice.call(svg.querySelectorAll(".gf-focus")).forEach(function (c) { c.remove(); });
    list.split(" ").forEach(function (k) {
      var f = FOCUS[k];
      if (!f) return;
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("class", "gf-focus");
      c.setAttribute("cx", f[0]); c.setAttribute("cy", f[1]); c.setAttribute("r", f[2]);
      svg.appendChild(c);
    });
  }

  // Scroll each message across the display in turn, like the real LED matrix
  function scroll(msgs, k) {
    var text = msgs[k % msgs.length];
    msgEl.textContent = text;
    msgEl.removeAttribute("textLength");
    msgEl.removeAttribute("lengthAdjust");
    var w = msgEl.getComputedTextLength ? msgEl.getComputedTextLength() : 300;
    if (reduce || !msgEl.animate) {
      msgEl.setAttribute("x", 28);
      if (w > 344) { msgEl.setAttribute("textLength", 344); msgEl.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
      if (msgs.length > 1) later(function () { scroll(msgs, k + 1); }, 2600);
      return;
    }
    msgEl.setAttribute("x", 380);
    var dist = 356 + w;
    anim = msgEl.animate([{ transform: "translateX(0)" }, { transform: "translateX(-" + dist + "px)" }],
      { duration: dist / 75 * 1000, easing: "linear" });
    anim.onfinish = function () { anim = null; scroll(msgs, k + 1); };
  }

  function pick(prevDeg) {
    var d;
    do { d = 25 + Math.round(Math.random() * 137); } while (Math.abs(d - prevDeg) < 26);
    return d;
  }

  function show(i, keepHash) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    if (i === cur) return;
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
    Array.prototype.slice.call(svg.querySelectorAll(".gf-led")).forEach(function (g) {
      g.classList.toggle("on", g.getAttribute("data-k") === d.led);
    });
    focus(d.focus || "");
    var slide = svg.querySelector("#gf-slide"), seas = svg.querySelector("#gf-season");
    slide.classList.remove("go");
    seas.classList.remove("down");

    var msgs = d.msg.split("|");
    scroll(msgs, 0);
    svg.setAttribute("aria-label", "Simplified drawing of the machine front. The display shows " +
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
})();
