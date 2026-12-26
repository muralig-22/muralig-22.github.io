(function () {
  "use strict";

  /* Mobile navigation toggle */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Scroll-spy: highlight the nav link for the section in view */
  var sections = document.querySelectorAll("main section[id]");
  var linkMap = {};
  document.querySelectorAll(".nav-links a[href^='#']").forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    linkMap[id] = link;
  });

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = linkMap[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            Object.values(linkMap).forEach(function (l) { l.classList.remove("active"); });
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }
})();

/* Scroll reveal and hero scope */
(function () {
  "use strict";
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section-head,.project,.more-grid,.skills-grid,.timeline-item,.ach-grid,.edu-card,.process-card,.contact-list").forEach(function (el) {
      el.classList.add("reveal"); io.observe(el);
    });
  }

  var c = document.getElementById("scope");
  if (!c) return;
  var g = c.getContext("2d"), wave = "ecg", t = 0;
  function bump(x, at, w, h) { return h * Math.exp(-Math.pow((x - at) / w, 2)); }
  function sample(x) {
    var p = ((x % 1) + 1) % 1;
    if (wave === "ecg") return bump(p,.18,.04,.12) - bump(p,.36,.012,.15) + bump(p,.4,.014,.9) - bump(p,.44,.014,.25) + bump(p,.68,.06,.25) - .2;
    if (wave === "ppg") return bump(p,.3,.1,.75) + bump(p,.58,.11,.3) - .35;
    return .35 * Math.sin(x * 38) * Math.sin(x * 3.1) + .15 * Math.sin(x * 91);
  }
  function draw() {
    var r = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
    g.setTransform(r, 0, 0, r, 0, 0);
    g.clearRect(0, 0, w, h);
    g.beginPath();
    for (var i = 0; i <= w; i++) {
      var y = h * .55 - sample(i / 170 + t) * h * .55;
      if (i) g.lineTo(i, y); else g.moveTo(i, y);
    }
    g.strokeStyle = "#6fe0d8"; g.lineWidth = 2; g.stroke();
  }
  var visible = true, last = 0;
  function loop(now) {
    if (visible) { t += Math.min(now - last, 50) / 2200; draw(); }
    last = now;
    requestAnimationFrame(loop);
  }
  document.querySelectorAll(".scope-keys button").forEach(function (b) {
    b.addEventListener("click", function () {
      wave = b.dataset.wave;
      document.querySelectorAll(".scope-keys button").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      draw();
    });
  });
  window.addEventListener("resize", draw);
  if (still) { draw(); return; }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(c);
  requestAnimationFrame(loop);
})();
