/* ==========================================================
   ABOUT: "From drawing board to front line"
   Five clickable steps, each with an animated line illustration.
   Edit the text in STEPS below. Auto-advances until a step is clicked.
   ========================================================== */
(function () {
  "use strict";
  var root = document.getElementById("journey");
  if (!root) return;
  var rail = root.querySelector(".journey__rail");
  var fill = document.getElementById("journeyFill");
  var art = document.getElementById("journeyArt");
  var head = document.getElementById("journeyHead");
  var body = document.getElementById("journeyBody");
  var facts = document.getElementById("journeyFacts");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICON = {
    design: '<path d="M4 20 20 4M14 4h6v6"/><path d="M4 14v6h6"/>',
    build: '<path d="M3 21V10l5 3V10l5 3V7l8 4v10Z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
    test: '<path d="M12 3s5.5 6.5 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 9.5 12 3 12 3Z"/><path d="M9.5 14l2 2 3.5-4"/>',
    deploy: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
    support: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5Z"/>'
  };

  var STEPS = [
    {
      id: "design", label: "Design",
      head: "Tailored to the mission",
      body: "Every programme starts with the mission: terrain, temperature, mounting and software. Our engineers tailor the screen, battery, docks and connectors to fit it.",
      facts: ["Custom builds", "Vehicle docks", "Accessories"],
      art: '<svg viewBox="0 0 240 180" class="art art--design">' +
        '<defs><pattern id="bp" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="rgba(124,196,255,.14)"/></pattern></defs>' +
        '<rect width="240" height="180" fill="url(#bp)"/>' +
        '<rect class="draw" x="58" y="42" width="124" height="88" rx="12"/>' +
        '<rect class="draw d2" x="70" y="53" width="100" height="66" rx="3"/>' +
        '<path class="draw d3 hot" d="M58 60V54a12 12 0 0 1 12-12h8M182 60V54a12 12 0 0 0-12-12h-8M58 112v6a12 12 0 0 0 12 12h8M182 112v6a12 12 0 0 1-12 12h-8"/>' +
        '<path class="draw d4 dim" d="M58 146h124M58 141v10M182 141v10M196 42v88M191 42h10M191 130h10"/>' +
        '<g class="spin" style="transform-origin:34px 34px"><circle class="dim" cx="34" cy="34" r="14"/><path class="hot" d="M34 22l4 12-4 12-4-12Z"/></g>' +
        '</svg>'
    },
    {
      id: "build", label: "Build",
      head: "Made in India, in our own plant",
      body: "Devices are assembled and quality-checked in our facility at the Koba Special Economic Zone in Gandhinagar, under Make in India.",
      facts: ["Gandhinagar SEZ", "Make in India", "Quality checked"],
      art: '<svg viewBox="0 0 240 180" class="art art--build">' +
        '<path class="dim" d="M20 70l30-20v20l30-20v20l30-20v20h110v74H20Z"/>' +
        '<path class="line" d="M20 144h200"/>' +
        '<g class="belt"><rect class="hot" x="40" y="114" width="26" height="18" rx="3"/><rect class="hot" x="100" y="114" width="26" height="18" rx="3"/><rect class="hot" x="160" y="114" width="26" height="18" rx="3"/></g>' +
        '<path class="line" d="M30 134h180"/>' +
        '<g class="roll"><circle cx="45" cy="139" r="4"/><circle cx="85" cy="139" r="4"/><circle cx="125" cy="139" r="4"/><circle cx="165" cy="139" r="4"/><circle cx="205" cy="139" r="4"/></g>' +
        '<g class="arm" style="transform-origin:150px 64px"><path class="line" d="M150 64l-24 28"/><path class="hot" d="M126 92l-6 8M126 92l6 6"/><circle class="line" cx="150" cy="64" r="5"/></g>' +
        '<path class="line" d="M150 59V40h20"/>' +
        '</svg>'
    },
    {
      id: "test", label: "Test",
      head: "Proven before it ships",
      body: "Drop, vibration, heat, cold, dust and water tests to MIL-STD-810G, with IP65 to IP68 sealing depending on the model.",
      facts: ["MIL-STD-810G", "IP65 to IP68", "Drop & vibration"],
      link: { href: "#testlab", text: "Watch the Test Lab" },
      art: '<svg viewBox="0 0 240 180" class="art art--test">' +
        '<path class="line" d="M30 150h180"/>' +
        '<path class="dim" d="M40 150l10-8M70 150l10-8M100 150l10-8M130 150l10-8M160 150l10-8M190 150l10-8"/>' +
        '<g class="fall"><rect class="line" x="92" y="104" width="56" height="40" rx="6"/><rect class="hot" x="99" y="110" width="42" height="28" rx="2"/></g>' +
        '<g class="impact"><path class="hot" d="M84 148l-12-6M80 140l-14-2M156 148l12-6M160 140l14-2"/></g>' +
        '<path class="dim dash" d="M200 30v110M195 30h10M195 140h10"/>' +
        '</svg>'
    },
    {
      id: "deploy", label: "Deploy",
      head: "In service in 25+ countries",
      body: "Armies, navies, police forces, drone makers and utilities run Firehawk devices, from Himalayan posts to ships at sea.",
      facts: ["25+ countries", "Defence & police", "Since 2016"],
      art: '<svg viewBox="0 0 240 180" class="art art--deploy">' +
        '<g class="orbit" style="transform-origin:120px 90px"><ellipse class="dim dash" cx="120" cy="90" rx="96" ry="30"/><circle class="hot" cx="216" cy="90" r="4"/></g>' +
        '<circle class="line" cx="120" cy="90" r="56"/>' +
        '<ellipse class="dim mer" cx="120" cy="90" rx="22" ry="56"/><ellipse class="dim mer m2" cx="120" cy="90" rx="44" ry="56"/>' +
        '<path class="dim" d="M64 90h112M72 62h96M72 118h96"/>' +
        '<g class="pin" style="--x:104px;--y:62px"><circle class="hot" cx="104" cy="62" r="3"/><circle class="ping" cx="104" cy="62" r="3"/></g>' +
        '<g class="pin p2"><circle class="hot" cx="140" cy="96" r="3"/><circle class="ping" cx="140" cy="96" r="3"/></g>' +
        '<g class="pin p3"><circle class="hot" cx="92" cy="110" r="3"/><circle class="ping" cx="92" cy="110" r="3"/></g>' +
        '</svg>'
    },
    {
      id: "support", label: "Support",
      head: "Looked after for its whole life",
      body: "Long-term spares, repairs, software updates and responsible e-waste handling keep fleets running for years.",
      facts: ["Spares & repairs", "Updates", "E-waste handled"],
      art: '<svg viewBox="0 0 240 180" class="art art--support">' +
        '<g class="gear" style="transform-origin:100px 92px"><circle class="line" cx="100" cy="92" r="30"/><circle class="dim" cx="100" cy="92" r="10"/>' +
        '<path class="line" d="M100 54v10M100 120v10M62 92h10M128 92h10M73 65l7 7M120 112l7 7M73 119l7-7M120 72l7-7"/></g>' +
        '<g class="gear g2" style="transform-origin:156px 62px"><circle class="hot" cx="156" cy="62" r="16"/><path class="hot" d="M156 40v6M156 78v6M134 62h6M172 62h6"/></g>' +
        '<g class="cycle" style="transform-origin:120px 90px"><path class="dim dash" d="M120 22a68 68 0 1 1-60 36"/><path class="hot" d="M56 50l4 8 8-3"/></g>' +
        '<path class="draw tick hot" d="M146 118l8 8 16-18"/>' +
        '</svg>'
    }
  ];

  // Build the rail
  STEPS.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "journey__step"; b.setAttribute("role", "tab");
    b.innerHTML = '<span class="journey__dot"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[s.id] + '</svg></span>' +
      '<small>0' + (i + 1) + '</small><b>' + s.label + '</b>';
    b.addEventListener("click", function () { userPicked = true; show(i); });
    rail.appendChild(b);
  });
  var steps = Array.prototype.slice.call(rail.querySelectorAll(".journey__step"));
  var current = -1, userPicked = false, timer = null;

  function show(i) {
    if (i === current) return;
    current = i;
    var s = STEPS[i];
    steps.forEach(function (b, k) {
      b.classList.toggle("active", k === i);
      b.classList.toggle("done", k < i);
      b.setAttribute("aria-selected", k === i ? "true" : "false");
    });
    if (fill) fill.style.transform = "scaleX(" + (i / (STEPS.length - 1)) + ")";
    art.innerHTML = s.art;
    head.textContent = s.head;
    body.textContent = s.body;
    facts.innerHTML = s.facts.map(function (f) { return '<span class="chip">' + f + "</span>"; }).join("") +
      (s.link ? ' <a class="journey__link" href="' + s.link.href + '">' + s.link.text + "</a>" : "");
    var panel = root.querySelector(".journey__panel");
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
  }

  function auto() {
    clearInterval(timer);
    if (reduce) return;
    timer = setInterval(function () { if (!userPicked && !document.hidden) show((current + 1) % STEPS.length); }, 5200);
  }

  show(0);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) auto(); else clearInterval(timer); }, { threshold: 0.3 }).observe(root);
  } else auto();
})();
