/* ==========================================================
   LANDING FILM
   Plays the clips in window.FIREHAWK_HERO (js/media.js) one after
   another behind the headline, with a caption and a tab per clip.
   If a clip has no video (or it fails to load), its poster image
   is shown for the same length of time instead.
   ========================================================== */
(function () {
  var SHOTS = window.FIREHAWK_HERO || [];
  var film = document.getElementById("heroFilm");
  var tabsEl = document.getElementById("reelTabs");
  if (!film || !tabsEl || !SHOTS.length) return;

  var placeEl = document.getElementById("reelPlace");
  var metaEl = document.getElementById("reelMeta");
  var captionEl = placeEl ? placeEl.parentNode.parentNode : null;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STILL_SECONDS = 6;

  var current = -1, onScreen = true, started = false, stillStart = 0, rafId = 0;

  // One <video> per shot, stacked; only the active one is visible and playing.
  var videos = SHOTS.map(function (s, i) {
    var v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.preload = i === 0 ? "auto" : "none";
    // The poster is only a fallback: clips show their own first frame
    if (s.video) v.src = s.video; else if (s.poster) v.poster = s.poster;
    v.addEventListener("ended", function () { if (i === current) next(); });
    v.addEventListener("error", function () { v.dataset.failed = "1"; if (s.poster) v.poster = s.poster; });
    film.appendChild(v);
    return v;
  });

  var tabs = SHOTS.map(function (s, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "reel__tab"; b.setAttribute("role", "tab");
    b.innerHTML = "<i><b></b></i>" + s.tab;
    b.addEventListener("click", function () { play(i); });
    tabsEl.appendChild(b);
    return b;
  });

  function hasVideo(i) { return SHOTS[i].video && !videos[i].dataset.failed; }

  function play(i) {
    if (i === current) return;
    var prev = current;
    current = i;
    videos.forEach(function (v, k) {
      v.classList.toggle("is-on", k === i);
      if (k !== i && k !== prev) v.pause();
    });
    if (prev >= 0) setTimeout(function () { if (current !== prev) videos[prev].pause(); }, 1400);

    tabs.forEach(function (t, k) {
      t.classList.toggle("active", k === i);
      t.classList.toggle("done", k < i);
      t.setAttribute("aria-selected", k === i ? "true" : "false");
      t.querySelector("b").style.transform = "scaleX(" + (k < i ? 1 : 0) + ")";
    });

    if (placeEl) placeEl.textContent = SHOTS[i].place;
    if (metaEl) metaEl.textContent = SHOTS[i].meta;
    if (captionEl) { captionEl.classList.remove("swap"); void captionEl.offsetWidth; captionEl.classList.add("swap"); }

    var v = videos[i];
    stillStart = performance.now();
    if (hasVideo(i)) {
      try { v.currentTime = 0; } catch (e) {}
      if (started && !reduce && onScreen) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    // Warm up the next clip while this one plays
    var n = videos[(i + 1) % videos.length];
    if (n.preload === "none") { n.preload = "auto"; if (SHOTS[(i + 1) % videos.length].video) n.load(); }
  }

  function next() { play((current + 1) % SHOTS.length); }

  // Progress bar and timing for clips without video
  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (current < 0 || !started || !onScreen || reduce) return;
    var v = videos[current], f;
    if (hasVideo(current) && v.duration) {
      f = v.currentTime / v.duration;
    } else {
      f = (now - stillStart) / (STILL_SECONDS * 1000);
      if (f >= 1) { next(); return; }
    }
    tabs[current].querySelector("b").style.transform = "scaleX(" + Math.min(f, 1).toFixed(4) + ")";
  }

  // Pause when the hero is off screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      var v = videos[current];
      if (!v || reduce || !started) return;
      if (onScreen && hasVideo(current)) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else if (!onScreen) v.pause();
    }, { threshold: 0.15 }).observe(film);
  }

  // Show the first shot now, start the clock when the preloader lifts
  function start() {
    if (started) return;
    started = true; stillStart = performance.now();
    var v = videos[current];
    if (hasVideo(current) && !reduce && onScreen) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  }
  play(0);
  if (document.body.classList.contains("loaded")) start();
  else new MutationObserver(function (m, mo) {
    if (document.body.classList.contains("loaded")) { mo.disconnect(); start(); }
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  rafId = requestAnimationFrame(tick);
})();
