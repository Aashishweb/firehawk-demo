/* ==========================================================
   FIREHAWK — Product series explorer
   Reads window.FIREHAWK_PRODUCTS (js/products.js) and builds:
   series tabs -> a stage with the selected model -> model rail.
   "Full specs" opens the popup from js/main.js (window.FH_openProduct).
   ========================================================== */
(function () {
  "use strict";
  var root = document.getElementById("series");
  var products = window.FIREHAWK_PRODUCTS || [];
  if (!root || !products.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var catLabel = window.FIREHAWK_CATEGORY_LABEL || {};
  var illus = window.FIREHAWK_ILLUSTRATION || {};

  /* Series order, names and icons */
  var SERIES = [
    { id: "phone", name: "Phones", icon: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>' },
    { id: "tablet", name: "Tablets", icon: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M19 10.5v3"/>' },
    { id: "laptop", name: "Laptops", icon: '<rect x="4.5" y="5" width="15" height="10" rx="1.5"/><path d="M2 19h20l-1.5-3h-17Z"/>' },
    { id: "server", name: "Servers", icon: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>' },
    { id: "switch", name: "Switches", icon: '<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6 12h.01M9 12h.01M12 12h.01M15 12h.01M18 12h.01M6 8V5M18 8V5"/>' }
  ].filter(function (s) { return products.some(function (p) { return p.category === s.id; }); });

  /* Icons for spec rows, picked by the spec name */
  var SPEC_ICON = {
    display: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21h8M12 17v4"/>',
    os: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    protection: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
    environment: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
    battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3M6.5 10v4M10 10v4"/>',
    power: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6Z"/>',
    camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
    connectivity: '<path d="M12 20v-8M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9.2 9.2 0 0 1 13 0"/><circle cx="12" cy="12" r="1.2"/>',
    input: '<path d="m4 20 1.2-4.6L16 4.6a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8Z"/><path d="m14 6.5 3.5 3.5"/>',
    security: '<path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3"/><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M12 15v2.5"/>',
    ports: '<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0ZM12 18v3"/>',
    connectors: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="1.3"/><circle cx="8.5" cy="10" r="1"/><circle cx="15.5" cy="10" r="1"/><circle cx="12" cy="16" r="1"/>',
    "form factor": '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M3 10h18M3 14h18"/>',
    storage: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
    cooling: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17"/><path d="m9.5 4 2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5"/>',
    compute: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    management: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    options: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>'
  };
  var DEFAULT_ICON = '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8.5"/>';
  var svg = function (body, cls) {
    return '<svg class="' + (cls || "ic") + '" viewBox="0 0 24 24" aria-hidden="true">' + body + "</svg>";
  };
  var esc = function (t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  };

  /* Image with fallbacks: render -> official photo -> line illustration */
  function picture(p, cls) {
    var srcs = [p.render, p.image].filter(Boolean);
    var box = document.createElement("div");
    box.className = cls;
    var showIllu = function () { box.innerHTML = '<div class="illu">' + (illus[p.category] || "") + "</div>"; };
    if (!srcs.length) { showIllu(); return box; }
    var img = new Image(), i = 0;
    img.alt = "Firehawk " + p.name + ", " + p.label;
    img.decoding = "async";
    img.onerror = function () { i += 1; if (i < srcs.length) img.src = srcs[i]; else showIllu(); };
    img.src = srcs[0];
    box.appendChild(img);
    return box;
  }

  /* ---------- Build the static parts ---------- */
  var tabsEl = root.querySelector(".series__tabs");
  var modelsEl = root.querySelector(".series__models");
  var stage = root.querySelector(".series__stage");
  var device = root.querySelector(".series__device");
  var ghost = root.querySelector(".series__ghost");
  var countEl = root.querySelector(".series__count");
  var info = root.querySelector(".series__info");
  var ink = root.querySelector(".series__ink");

  tabsEl.insertAdjacentHTML("afterbegin", SERIES.map(function (s, i) {
    var n = products.filter(function (p) { return p.category === s.id; }).length;
    return '<button class="series__tab" role="tab" type="button" data-series="' + s.id + '" aria-selected="false" tabindex="' + (i ? -1 : 0) + '">' +
      svg(s.icon) + "<span>" + s.name + "</span><sup>" + n + "</sup></button>";
  }).join(""));
  var tabs = Array.prototype.slice.call(tabsEl.querySelectorAll(".series__tab"));

  var current = { series: null, index: 0 };
  var list = [];

  function moveInk() {
    var t = tabsEl.querySelector('[aria-selected="true"]');
    if (!t || !ink) return;
    ink.style.width = t.offsetWidth + "px";
    ink.style.transform = "translateX(" + t.offsetLeft + "px)";
    /* keep the selected tab visible when the tab row scrolls (phones) */
    if (tabsEl.scrollWidth > tabsEl.clientWidth) {
      tabsEl.scrollTo({ left: t.offsetLeft - (tabsEl.clientWidth - t.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  function setSeries(id, opts) {
    if (current.series === id && !(opts && opts.force)) return;
    current.series = id;
    list = products.filter(function (p) { return p.category === id; });
    tabs.forEach(function (t) {
      var on = t.dataset.series === id;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    moveInk();
    modelsEl.innerHTML = "";
    list.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "series__model";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", p.name + ", " + p.label);
      b.appendChild(picture(p, "series__thumb"));
      b.insertAdjacentHTML("beforeend", "<span><b>" + esc(p.name) + "</b><small>" + esc(p.label) + "</small></span>");
      b.addEventListener("click", function () { show(i, i > current.index ? 1 : -1); });
      modelsEl.appendChild(b);
    });
    show(0, 1, true);
  }

  function show(i, dir, first) {
    if (!list.length) return;
    i = (i + list.length) % list.length;
    var p = list[i];
    current.index = i;
    Array.prototype.forEach.call(modelsEl.children, function (b, k) {
      b.classList.toggle("active", k === i);
      b.setAttribute("aria-selected", k === i);
    });
    countEl.textContent = String(i + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
    ghost.textContent = p.name;

    /* Device: old one slides out, new one slides in, scan line sweeps */
    var next = picture(p, "series__pic");
    var old = device.querySelector(".series__pic");
    stage.style.setProperty("--dir", dir || 1);
    if (old && !reduceMotion) {
      old.classList.add("out");
      setTimeout(function () { old.remove(); }, 520);
      next.classList.add("in");
    } else if (old) {
      old.remove();
    }
    device.appendChild(next);
    stage.dataset.cat = p.category;
    if (!reduceMotion && !first) {
      stage.classList.remove("scan");
      void stage.offsetWidth;
      stage.classList.add("scan");
    }

    /* Info panel */
    var specs = Object.keys(p.specs || {}).slice(0, 5).map(function (k, n) {
      return '<li style="--i:' + n + '">' + svg(SPEC_ICON[k.toLowerCase()] || DEFAULT_ICON) +
        "<b>" + esc(k) + "</b><span>" + esc(p.specs[k]) + "</span></li>";
    }).join("");
    info.innerHTML =
      '<p class="series__cat">' + esc(catLabel[p.category] || "") + "</p>" +
      '<h3 class="series__name">' + esc(p.name) + "</h3>" +
      '<p class="series__label">' + esc(p.label) + "</p>" +
      '<div class="series__hl">' + (p.highlights || []).map(function (h) { return "<span>" + esc(h) + "</span>"; }).join("") + "</div>" +
      '<p class="series__desc">' + esc(p.desc) + "</p>" +
      '<ul class="series__specs">' + specs + "</ul>" +
      (p.placeholder ? '<p class="series__note">Demo model. Name and specs to be confirmed by Firehawk.</p>' : "") +
      '<div class="series__cta"><button type="button" class="btn btn--ghost" data-specs="' + esc(p.id) + '">Full specs</button>' +
      '<a href="#contact" class="btn btn--fire" data-model="' + esc(p.name) + '">Request a quote</a></div>';
    info.classList.remove("swap");
    void info.offsetWidth;
    info.classList.add("swap");
  }

  /* ---------- Events ---------- */
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { setSeries(t.dataset.series); });
  });
  tabsEl.addEventListener("keydown", function (e) {
    var k = tabs.indexOf(document.activeElement);
    if (k < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      var n = tabs[(k + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      n.focus();
      setSeries(n.dataset.series);
    }
  });
  root.querySelector("[data-step='-1']").addEventListener("click", function () { show(current.index - 1, -1); });
  root.querySelector("[data-step='1']").addEventListener("click", function () { show(current.index + 1, 1); });

  info.addEventListener("click", function (e) {
    var specBtn = e.target.closest("[data-specs]");
    if (specBtn && window.FH_openProduct) window.FH_openProduct(specBtn.dataset.specs);
    var quote = e.target.closest("[data-model]");
    if (quote) {
      /* Pre-fill the contact form with the chosen model */
      var msg = document.querySelector("#contactForm textarea");
      if (msg && !msg.value.trim()) msg.value = "I'd like a quote for the Firehawk " + quote.dataset.model + ". ";
    }
  });

  /* Links elsewhere on the page can open a series: <a href="#products" data-open-series="tablet"> */
  document.querySelectorAll("[data-open-series]").forEach(function (a) {
    a.addEventListener("click", function () { setSeries(a.dataset.openSeries); });
  });

  /* Touch: swipe the stage to change model */
  var sx = null;
  stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) show(current.index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });

  /* Mouse: tilt the device and move the light */
  if (finePointer && !reduceMotion) {
    var raf = 0, tx = 0, ty = 0;
    stage.addEventListener("mousemove", function (e) {
      var r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(function () {
        stage.style.setProperty("--rx", (-ty * 10).toFixed(2) + "deg");
        stage.style.setProperty("--ry", (tx * 16).toFixed(2) + "deg");
        stage.style.setProperty("--lx", (50 + tx * 40).toFixed(1) + "%");
        raf = 0;
      });
    });
    stage.addEventListener("mouseleave", function () {
      stage.style.setProperty("--rx", "0deg");
      stage.style.setProperty("--ry", "0deg");
      stage.style.setProperty("--lx", "50%");
    });
  }

  /* First time the stage scrolls into view: scan the first device in */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      var pic = device.querySelector(".series__pic");
      if (pic) { pic.classList.remove("in"); void pic.offsetWidth; pic.classList.add("in"); }
      stage.classList.remove("scan"); void stage.offsetWidth; stage.classList.add("scan");
    }, { threshold: 0.45 });
    seen.observe(stage);
  }

  window.addEventListener("resize", moveInk);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInk);
  setSeries(SERIES[0].id, { force: true });
})();
