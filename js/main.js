/* ==========================================================
   FIREHAWK — interactions & animations (no dependencies)
   ========================================================== */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Preloader ---------- */
  document.body.classList.add("loading");
  const finishLoading = () => {
    $("#preloader").classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
  };
  window.addEventListener("load", () => setTimeout(finishLoading, reduceMotion ? 0 : 1500));
  setTimeout(finishLoading, 4000); // safety net if an external asset hangs

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header + mobile nav ---------- */
  const header = $("#header");
  const progress = $("#scrollProgress");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger"), nav = $("#nav");
  const toggleNav = (open) => {
    nav.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleNav(!nav.classList.contains("open")));
  $$(".nav__link").forEach((a) => a.addEventListener("click", () => toggleNav(false)));

  /* Active link while scrolling */
  const links = $$(".nav__link");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const id = e.target.dataset.nav || e.target.id;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- 3D globe: load its bundle only when it is needed ----------
     js/firehawk3d.js is large, so it loads after the landing film has
     started, or as soon as the visitor scrolls towards the globe. */
  let globeLoaded = false;
  const loadGlobe = () => {
    if (globeLoaded) return;
    globeLoaded = true;
    const s = document.createElement("script");
    s.src = "js/firehawk3d.js";
    document.body.appendChild(s);
  };
  const deploy = $("#deployments");
  if (deploy && "IntersectionObserver" in window) {
    new IntersectionObserver((entries, ob) => { if (entries[0].isIntersecting) { ob.disconnect(); loadGlobe(); } }, { rootMargin: "300px 0px" }).observe(deploy);
  }
  window.addEventListener("load", () => setTimeout(loadGlobe, 2500));

  /* ---------- Reveal on scroll (with stagger) ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  const setupReveal = (root = document) => {
    $$(".reveal:not(.in)", root).forEach((el) => {
      const siblings = $$(":scope > .reveal", el.parentElement);
      el.style.setProperty("--d", Math.min(siblings.indexOf(el), 6) * 0.08 + "s");
      revealObs.observe(el);
    });
  };
  setupReveal();

  /* ---------- Counters ---------- */
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      const isYear = end > 1900, start = isYear ? end - 40 : 0, dur = 1800, t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 4);
        el.textContent = pre + Math.round(start + (end - start) * eased) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      reduceMotion ? (el.textContent = pre + end + suf) : requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countObs.observe(el));

  /* ---------- Hero ember particles ---------- */
  const canvas = $("#embers");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let w, h, dpr, particles = [], running = true;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const count = () => Math.round(Math.min(90, w / 16));
    const spawn = (initial) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 10,
      r: Math.random() * 1.8 + 0.4,
      vy: -(Math.random() * 0.6 + 0.25),
      vx: (Math.random() - 0.5) * 0.25,
      life: Math.random() * 0.6 + 0.4,
      hue: 18 + Math.random() * 25,
      wob: Math.random() * Math.PI * 2
    });
    resize();
    particles = Array.from({ length: count() }, () => spawn(true));
    window.addEventListener("resize", () => { resize(); particles = Array.from({ length: count() }, () => spawn(true)); });
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) requestAnimationFrame(draw); }).observe(canvas);
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      particles.forEach((p, i) => {
        p.wob += 0.02; p.x += p.vx + Math.sin(p.wob) * 0.25; p.y += p.vy;
        const fade = Math.max(0, Math.min(1, p.y / h)) * p.life;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        g.addColorStop(0, `hsla(${p.hue},100%,62%,${fade})`);
        g.addColorStop(1, `hsla(${p.hue},100%,50%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2); ctx.fill();
        if (p.y < -20) particles[i] = spawn(false);
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- Hero: fade copy on scroll ---------- */
  const hero = $("#home");
  if (hero) {
    let ticking = false;
    const scrollFx = () => { hero.style.setProperty("--p", Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.9), 0), 1).toFixed(3)); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(scrollFx); } }, { passive: true });
    scrollFx();
  }

  /* ---------- Magnetic buttons + cursor glow ---------- */
  if (finePointer && !reduceMotion) {
    const bindMagnetic = (root = document) => $$(".magnetic", root).forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener("mouseleave", () => (b.style.transform = ""));
    });
    bindMagnetic();
    const glow = $(".cursor-glow");
    let gx = 0, gy = 0, tx = 0, ty = 0;
    window.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function follow() { gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12; glow.style.transform = `translate(${gx}px, ${gy}px)`; requestAnimationFrame(follow); })();
  }

  /* ---------- Products ----------
     The series explorer lives in js/series.js. This file keeps the
     "Full specs" popup, opened with window.FH_openProduct(id). */
  const products = window.FIREHAWK_PRODUCTS || [];
  const illus = window.FIREHAWK_ILLUSTRATION || {};
  const media = (p) => {
    const fallback = `<div class="illu">${illus[p.category] || ""}</div>`;
    const src = p.render || p.image;
    if (!src) return fallback;
    const second = p.render && p.image ? p.image : "";
    return `<img src="${src}" alt="Firehawk ${p.name}" data-next="${second}" onerror="if(this.dataset.next){this.src=this.dataset.next;this.dataset.next='';}else{this.outerHTML=this.dataset.fb}" data-fb='${fallback.replace(/'/g, "&#39;")}' />`;
  };

  /* Product modal */
  const modal = $("#modal");
  let lastFocus = null;
  const openModal = (id) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    $("#modalMedia").innerHTML = media(p);
    $("#modalCat").textContent = "// " + p.label;
    $("#modalTitle").textContent = p.name;
    $("#modalDesc").textContent = p.desc;
    $("#modalSpecs").innerHTML = Object.entries(p.specs).map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join("");
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal__close", modal).focus();
  };
  const closeModal = () => {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  };
  window.FH_openProduct = openModal;
  $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  /* ---------- Missions rail: drag, buttons, progress ---------- */
  const rail = $("#missionRail"), bar = $("#railProgress");
  if (rail) {
    const update = () => { const max = rail.scrollWidth - rail.clientWidth; bar.style.width = (max > 0 ? (rail.scrollLeft / max) * 100 : 100) + "%"; };
    rail.addEventListener("scroll", update, { passive: true }); update();
    $$(".rail-btn").forEach((b) => b.addEventListener("click", () => rail.scrollBy({ left: +b.dataset.dir * (rail.querySelector(".mission").offsetWidth + 22), behavior: "smooth" })));
    let down = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft; rail.classList.add("dragging"); });
    window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 4) moved = true; rail.scrollLeft = startLeft - dx; });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; rail.classList.remove("dragging"); });
    rail.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ---------- Timeline fill ---------- */
  const tl = $("#timeline"), fill = $("#timelineFill");
  if (tl) new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    if (window.matchMedia("(max-width: 1024px)").matches) fill.style.height = "100%"; else fill.style.width = "100%";
    o.disconnect();
  }, { threshold: 0.3 }).observe(tl);

  /* ---------- Contact form ----------
     DEMO ONLY: the form validates and shows a success animation but
     does not send anything. See README.md to connect it to email. */
  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const field = f.closest(".field");
      const valid = f.value.trim() !== "" && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      field.classList.toggle("error", !valid);
      if (!valid) ok = false;
    });
    if (!ok) { const first = $(".field.error [required]", form); first && first.focus(); return; }
    const btn = $("button[type=submit]", form);
    btn.classList.add("loading"); $(".btn__label", btn).textContent = "Transmitting";
    setTimeout(() => {
      form.classList.add("sent");
      btn.classList.remove("loading"); $(".btn__label", btn).textContent = "Send Message";
      setTimeout(() => { form.reset(); form.classList.remove("sent"); }, 5000);
    }, 1100);
  });
  $$("[required]", form).forEach((f) => f.addEventListener("input", () => f.closest(".field").classList.remove("error")));
})();
