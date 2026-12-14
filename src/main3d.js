// Entry: wires the 3D scenes to the page. Built into js/firehawk3d.js (see README).
import { initGlobe, MISSIONS } from "./globe.js";

function ready(fn) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn(); }
ready(() => {
  const gc = document.getElementById("globe");
  if (!gc) return;
  // Build the globe after the landing film has started (when the browser is
  // idle), or earlier if the visitor scrolls down to it first.
  let started = false;
  const go = () => { if (started) return; started = true; io && io.disconnect(); startGlobe(gc); };
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => { if (entries[0].isIntersecting) go(); }, { rootMargin: "0px 0px -40px 0px" })
    : null;
  if (io) io.observe(gc);
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200));
  const later = () => setTimeout(() => idle(go, { timeout: 2000 }), 3000);
  if (document.body.classList.contains("loaded")) later();
  else new MutationObserver((m, mo) => {
    if (document.body.classList.contains("loaded")) { mo.disconnect(); later(); }
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
});

function startGlobe(gc) {
  const card = document.getElementById("opsCard"), list = document.getElementById("opsList");
  if (list) list.innerHTML = MISSIONS.filter((m) => !m.hq).map((m) => `<button class="ops-chip" data-id="${m.id}">${m.name}</button>`).join("");
  let api;
  api = initGlobe(gc, {
    labelLayer: document.getElementById("globeLabels"),
    onSelect(m) {
      if (!card) return;
      card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
      card.querySelector("[data-f=name]").textContent = m.name;
      card.querySelector("[data-f=task]").textContent = m.task;
      card.querySelector("[data-f=device]").textContent = m.device;
      card.querySelector("[data-f=coords]").textContent = `${Math.abs(m.lat).toFixed(2)}°${m.lat >= 0 ? "N" : "S"}  ${Math.abs(m.lon).toFixed(2)}°${m.lon >= 0 ? "E" : "W"}`;
      list && list.querySelectorAll(".ops-chip").forEach((b) => b.classList.toggle("active", b.dataset.id === m.id));
    }
  });
  list && list.addEventListener("click", (e) => { const b = e.target.closest(".ops-chip"); if (b) api.select(MISSIONS.findIndex((m) => m.id === b.dataset.id), true); });
}
