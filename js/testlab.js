/* ==========================================================
   MISSION TEST LAB — plays a clip per scenario with live
   telemetry that follows the footage. Clips are listed in
   js/media.js.
   ========================================================== */
(function () {
  "use strict";
  const list = window.FIREHAWK_TESTS || [];
  const rail = document.getElementById("scenarios");
  if (!rail || !list.length) return;
  const A = document.getElementById("labVideoA"), B = document.getElementById("labVideoB");
  const title = document.getElementById("labTitle"), desc = document.getElementById("labDesc");
  const tele = document.getElementById("labTelemetry"), bar = document.getElementById("labProgress"), clock = document.getElementById("labTime");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let front = A, back = B, current = -1, autoTimer = null, userPicked = false;

  rail.innerHTML = list.map((t, i) => `
    <li><button class="scenario" role="tab" aria-selected="false" data-i="${i}">
      <span class="scenario__thumb" data-bg="${t.poster}"></span>
      <span class="scenario__txt"><b>${t.title}</b><small>${t.spec}</small></span>
      <span class="scenario__bar"><i></i></span>
    </button></li>`).join("");
  const buttons = Array.from(rail.querySelectorAll(".scenario"));

  // Load the thumbnail images only when the Test Lab gets close to the screen
  new IntersectionObserver((entries, ob) => {
    if (!entries[0].isIntersecting) return;
    rail.querySelectorAll("[data-bg]").forEach((el) => { el.style.backgroundImage = `url('${el.dataset.bg}')`; });
    ob.disconnect();
  }, { rootMargin: "900px 0px" }).observe(rail);

  function play(i) {
    if (i === current) return;
    current = i;
    const t = list[i];
    buttons.forEach((b, k) => { b.classList.toggle("active", k === i); b.setAttribute("aria-selected", k === i); b.querySelector(".scenario__bar i").style.transform = "scaleX(0)"; });
    title.textContent = t.title; desc.textContent = t.desc;
    tele.innerHTML = t.telemetry.map((r) => `<div><dt>${r.label}</dt><dd data-from="${r.from ?? ""}" data-to="${r.to ?? ""}" data-unit="${r.unit || ""}" data-fixed="${r.fixed ?? 0}">${r.value ?? ""}</dd></div>`).join("");
    back.poster = t.poster;
    if (back.getAttribute("src") !== t.video) back.src = t.video;
    back.currentTime = 0;
    const p = reduce ? Promise.resolve() : back.play();
    (p && p.catch ? p.catch(() => {}) : null);
    back.classList.add("is-on"); front.classList.remove("is-on");
    const old = front; front = back; back = old;
    setTimeout(() => back.pause(), 700);
  }

  buttons.forEach((b) => b.addEventListener("click", () => { userPicked = true; play(+b.dataset.i); }));

  // Telemetry + progress follow the clip time
  let onScreen = false;
  function tick() {
    requestAnimationFrame(tick);
    if (current < 0 || !onScreen) return;
    const v = front, d = v.duration || 6, k = Math.min(1, (v.currentTime || 0) / d);
    bar.style.transform = `scaleX(${k})`;
    const active = buttons[current] && buttons[current].querySelector(".scenario__bar i");
    if (active) active.style.transform = `scaleX(${k})`;
    const s = Math.floor(v.currentTime || 0), f = Math.floor(((v.currentTime || 0) % 1) * 24);
    clock.textContent = `00:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
    tele.querySelectorAll("dd[data-to]").forEach((dd) => {
      if (dd.dataset.to === "") return;
      const a = +dd.dataset.from, b = +dd.dataset.to, val = a + (b - a) * k;
      dd.textContent = val.toFixed(+dd.dataset.fixed) + dd.dataset.unit;
    });
  }
  tick();

  // Auto-advance through scenarios until the visitor picks one
  function scheduleAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => { if (!userPicked && !document.hidden) play((current + 1) % list.length); }, 6000);
  }

  // Start only when the section is on screen
  const mon = document.getElementById("monitor");
  let started = false;
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (e.isIntersecting) { if (!started) { started = true; play(0); if (!reduce) scheduleAuto(); } else front.play().catch(() => {}); }
    else { A.pause(); B.pause(); }
  }, { threshold: 0.25 }).observe(mon);
})();
