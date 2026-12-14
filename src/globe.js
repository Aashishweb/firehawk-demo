// DEPLOYMENTS: bright photoreal Earth with an animated "ops" overlay
// (graticule scan, orbiting satellites with uplinks, HQ radar, convoys along arcs)
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { softTexture } from "./fx.js";
import dayUrl from "../assets/tex/earth-day.jpg";
import nightUrl from "../assets/tex/earth-night.jpg";
import waterUrl from "../assets/tex/earth-water.jpg";
import cloudUrl from "../assets/tex/earth-clouds.jpg";

/* Edit deployments here. lat/lon in degrees. */
export const MISSIONS = [
  { id: "hq", lat: 23.15, lon: 72.65, name: "Gandhinagar, India", task: "Firehawk HQ & SEZ factory", device: "Design · build · test", hq: true },
  { id: "ladakh", lat: 34.15, lon: 77.58, name: "Ladakh, India", task: "High-altitude battlefield management", device: "FT-101 rugged tablet" },
  { id: "thar", lat: 26.9, lon: 70.9, name: "Thar Desert, India", task: "Artillery fire-control in desert heat", device: "FT-810 + vehicle dock" },
  { id: "vizag", lat: 17.69, lon: 83.22, name: "Bay of Bengal", task: "Submarine & naval fleet operations", device: "FS-2U rugged server" },
  { id: "blr", lat: 12.97, lon: 77.59, name: "Bengaluru, India", task: "Drone ground control & radar integration", device: "FT-810 UAV GCS" },
  { id: "ne", lat: 27.1, lon: 93.6, name: "North-East India", task: "Border surveillance network", device: "FW-16 rugged switch" },
  { id: "israel", lat: 31.5, lon: 34.8, name: "Israel", task: "Defence systems integration", device: "FT-151 Windows tablet" },
  { id: "uae", lat: 24.4, lon: 54.4, name: "UAE", task: "Oil & gas field inspection", device: "FP-660 handheld" },
  { id: "ph", lat: 14.6, lon: 121.0, name: "Philippines", task: "Disaster response & emergency dispatch", device: "FP-601 handheld" }
];

export function latLon(lat, lon, r = 1) {
  const u = (lon + 180) / 360, v = (90 - lat) / 180;
  return new THREE.Vector3(-Math.cos(2 * Math.PI * u) * Math.sin(Math.PI * v), Math.cos(Math.PI * v), Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * v)).multiplyScalar(r);
}

export function initGlobe(canvas, ui) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.22;
  const scene = new THREE.Scene(); scene.background = backdrop();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200); camera.position.set(0, 0, 9);

  const loader = new THREE.TextureLoader();
  const tex = (u, srgb = true) => { const t = loader.load(u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const sun = new THREE.Vector3(-0.3, 0.32, 0.9).normalize();

  // Stars
  const sg = new THREE.BufferGeometry(), N = 5000, sp = new Float32Array(N * 3), ss = new Float32Array(N);
  for (let i = 0; i < N; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(60 + Math.random() * 40); sp.set([v.x, v.y, v.z], i * 3); ss[i] = Math.random() ** 3 * 2.2 + 0.25; }
  sg.setAttribute("position", new THREE.BufferAttribute(sp, 3)); sg.setAttribute("aSize", new THREE.BufferAttribute(ss, 1));
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float aSize; varying float vS; void main(){ vS=aSize; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aSize*${(devicePixelRatio || 1).toFixed(1)}; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying float vS; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d); gl_FragColor=vec4(vec3(.85,.9,1.),a*min(1.,vS*.6)); }`
  }));
  scene.add(stars);

  // Earth
  const world = new THREE.Group(); scene.add(world);
  const tilt = new THREE.Group(); tilt.rotation.z = THREE.MathUtils.degToRad(-12); world.add(tilt);
  const earth = new THREE.Group(); tilt.add(earth);
  const earthMat = new THREE.ShaderMaterial({
    uniforms: { uDay: { value: tex(dayUrl) }, uNight: { value: tex(nightUrl) }, uWater: { value: tex(waterUrl, false) }, uSun: { value: sun } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vW;
      void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform sampler2D uDay,uNight,uWater; uniform vec3 uSun; varying vec2 vUv; varying vec3 vN; varying vec3 vW;
      void main(){
        vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vW); float l=dot(N,uSun);
        float dayMix=smoothstep(-.4,.15,l);
        vec3 day=texture2D(uDay,vUv).rgb; vec3 night=texture2D(uNight,vUv).rgb;
        night=pow(night,vec3(1.4))*vec3(1.6,1.15,.75)*2.2;
        vec3 col=mix(night+day*.12, day*(.34+1.05*max(l,0.)), dayMix);
        col=mix(vec3(dot(col,vec3(.299,.587,.114))),col,1.18);
        float water=texture2D(uWater,vUv).r; vec3 H=normalize(uSun+V);
        col+=vec3(1.,.9,.75)*pow(max(dot(N,H),0.),110.)*water*.4*dayMix;
        float fres=pow(1.-max(dot(N,V),0.),3.);
        col+=vec3(.3,.6,1.)*fres*(.4+1.1*dayMix);
        col+=vec3(1.,.45,.15)*smoothstep(.25,0.,abs(l))*.08;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  });
  earth.add(new THREE.Mesh(new THREE.SphereGeometry(1, 160, 160), earthMat));

  const cloudMat = new THREE.ShaderMaterial({
    uniforms: { uC: { value: tex(cloudUrl, false) }, uSun: { value: sun } }, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUv; varying vec3 vN; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D uC; uniform vec3 uSun; varying vec2 vUv; varying vec3 vN;
      void main(){ float c=texture2D(uC,vUv).r; float l=dot(normalize(vN),uSun); float lit=smoothstep(-.15,.35,l);
        gl_FragColor=vec4(vec3(1.)*(.15+.95*lit), c*(.12+.7*lit)); }`
  });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.008, 128, 128), cloudMat); earth.add(clouds);

  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.17, 96, 96), new THREE.ShaderMaterial({
    uniforms: { uSun: { value: sun } }, side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 uSun; varying vec3 vN; varying vec3 vW;
      void main(){ vec3 V=normalize(cameraPosition-vW); float i=pow(smoothstep(0.,.55,-dot(normalize(vN),V)),2.4);
        float l=clamp(dot(normalize(vW),uSun)*.8+.45,0.,1.); gl_FragColor=vec4(vec3(.34,.64,1.)*i*l*2.2, i); }`
  }));
  tilt.add(atmo);

  // Illustrated overlay: lat/long grid with a scanning band
  const grid = new THREE.Mesh(new THREE.SphereGeometry(1.014, 96, 96), new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vW; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float uT; varying vec2 vUv; varying vec3 vN; varying vec3 vW;
      void main(){
        vec2 g=vec2(vUv.x*24.,vUv.y*12.); vec2 d=(.5-abs(fract(g)-.5))/fwidth(g); float line=1.-min(min(d.x,d.y),1.);
        float scan=fract(uT*.06); float band=smoothstep(.07,0.,abs(vUv.y-scan));
        float face=clamp(dot(normalize(vN),normalize(cameraPosition-vW)),0.,1.);
        vec3 c=mix(vec3(.45,.8,1.),vec3(1.,.55,.2),band);
        float a=line*(.16+.7*band)*(.25+.75*face)+band*.05*face;
        gl_FragColor=vec4(c*a,a); }`
  }));
  earth.add(grid);

  // Markers + arcs
  const glowTex = softTexture(128);
  const hqPos = latLon(MISSIONS[0].lat, MISSIONS[0].lon, 1.003);
  const markers = MISSIONS.map((m) => {
    const p = latLon(m.lat, m.lon, 1.003), n = p.clone().normalize();
    const g = new THREE.Group(); g.position.copy(p); g.lookAt(p.clone().multiplyScalar(2)); earth.add(g);
    const color = m.hq ? 0xffc23d : 0xff6a1f;
    const dot = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    dot.scale.setScalar(m.hq ? 0.09 : 0.06); g.add(dot);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.018, 0.024, 48), new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    g.add(ring);
    const beamGeo = new THREE.CylinderGeometry(0.0025, 0.0025, 0.16, 8, 1, true); beamGeo.translate(0, 0.08, 0); beamGeo.rotateX(Math.PI / 2);
    const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
    g.add(beam);
    let arc = null, head = null, radar = null;
    if (!m.hq) {
      const mid = hqPos.clone().add(p).multiplyScalar(0.5); const d = hqPos.distanceTo(p);
      mid.normalize().multiplyScalar(1 + d * 0.38);
      const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, p);
      arc = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.0028, 6), new THREE.ShaderMaterial({
        uniforms: { uT: { value: Math.random() * 5 }, uC: { value: new THREE.Color(0xff7a2a) }, uHi: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
        fragmentShader: `uniform float uT,uHi; uniform vec3 uC; varying vec2 vUv;
          void main(){ float x=vUv.x; float head=fract(uT*.35); float trail=smoothstep(head-.35,head,x)*step(x,head);
            float a=.18+.25*uHi+trail*(1.2+uHi); gl_FragColor=vec4(uC*(1.+uHi),a*smoothstep(0.,.05,x)*smoothstep(1.,.95,x)); }`
      }));
      earth.add(arc);
      arc.userData.curve = curve;
      head = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe2b0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      head.scale.setScalar(0.045); earth.add(head);
    }
    if (m.hq) {
      // Radar sweep around HQ
      radar = new THREE.Mesh(new THREE.CircleGeometry(0.16, 64), new THREE.ShaderMaterial({
        uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        vertexShader: `varying vec2 vP; void main(){ vP=position.xy/.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
        fragmentShader: `uniform float uT; varying vec2 vP;
          void main(){ float r=length(vP); if(r>1.) discard; float ang=atan(vP.y,vP.x)/6.2832+.5; float s=fract(ang-uT*.22);
            float sweep=pow(s,7.)*.75; float rings=smoothstep(.03,0.,abs(fract(r*3.)-.5)-.47)*.25; float edge=smoothstep(.04,0.,abs(r-.98))*.6;
            float a=(sweep+rings+edge)*smoothstep(1.,.85,r)+edge*.3; gl_FragColor=vec4(vec3(1.,.55,.18)*a,a); }`
      }));
      radar.position.z = 0.002; g.add(radar);
    }
    return { m, g, dot, ring, beam, arc, head, radar, normal: n, local: p };
  });

  // Orbiting satellites with blinking uplinks to HQ
  const satTex = satelliteTexture();
  const orbits = [
    { r: 1.34, tilt: [0.5, 0, 0.35], speed: 0.16, phase: 0 },
    { r: 1.5, tilt: [-0.35, 0, -0.55], speed: -0.11, phase: 2.2 },
    { r: 1.66, tilt: [1.2, 0, 0.15], speed: 0.08, phase: 4.1 }
  ].map((o) => {
    const grp = new THREE.Group(); grp.rotation.set(...o.tilt); world.add(grp);
    const pts = new THREE.EllipseCurve(0, 0, o.r, o.r).getPoints(160).map((v) => new THREE.Vector3(v.x, 0, v.y));
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: 0x7cc4ff, dashSize: 0.03, gapSize: 0.025, transparent: true, opacity: 0.22, depthWrite: false }));
    line.computeLineDistances(); grp.add(line);
    const sat = new THREE.Sprite(new THREE.SpriteMaterial({ map: satTex, transparent: true, depthWrite: false })); sat.scale.set(0.16, 0.08, 1); grp.add(sat);
    const linkGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const link = new THREE.Line(linkGeo, new THREE.LineBasicMaterial({ color: 0xffb36b, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    link.frustumCulled = false; scene.add(link);
    return { ...o, grp, sat, link };
  });

  // Composer
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.6, 0.5, 0.72); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // Layout
  let mobile = false;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    mobile = w < 860;
    world.position.set(mobile ? 0 : 0.9, mobile ? -0.95 : -0.02, 0);
  }
  addEventListener("resize", resize); resize();

  // Focus / auto-cycle
  const focusRot = (m) => { const p = latLon(m.lat, m.lon); return { y: -Math.atan2(p.x, p.z), x: THREE.MathUtils.degToRad(m.lat * 0.55) }; };
  let active = 1, target = focusRot(MISSIONS[active]), cycleTimer = 0, userHold = 0;
  earth.rotation.y = target.y + 1.6; earth.rotation.x = target.x;
  function select(i, byUser) {
    active = i; target = focusRot(MISSIONS[i]); cycleTimer = 0; if (byUser) userHold = 12;
    ui && ui.onSelect && ui.onSelect(MISSIONS[i], i);
  }
  select(active);

  // Drag to spin
  let dragging = false, lx = 0, ly = 0, spinV = 0;
  canvas.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; userHold = 12; });
  addEventListener("pointerup", () => (dragging = false));
  addEventListener("pointermove", (e) => {
    if (!dragging) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    target.y += dx * 0.006; target.x = THREE.MathUtils.clamp(target.x + dy * 0.004, -0.8, 0.8); spinV = dx * 0.0004;
  });

  // Click markers
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    let best = -1, bd = 0.06;
    markers.forEach((k, i) => {
      const wp = k.g.getWorldPosition(new THREE.Vector3()); const proj = wp.clone().project(camera);
      const d = Math.hypot(proj.x - ndc.x, (proj.y - ndc.y) / camera.aspect * 1);
      const facing = wp.clone().sub(world.position).normalize().dot(camera.position.clone().sub(wp).normalize()) > 0.1;
      if (facing && d < bd) { bd = d; best = i; }
    });
    if (best >= 0) select(best, true);
  });

  // HTML labels
  const labels = ui && ui.labelLayer ? MISSIONS.map((m, i) => {
    const el = document.createElement("button"); el.className = "gl-label" + (m.hq ? " gl-label--hq" : "");
    el.innerHTML = `<span>${icon(m)}<em>${m.name}</em></span>`; el.setAttribute("aria-label", m.name); el.addEventListener("click", () => select(i, true));
    ui.labelLayer.appendChild(el); return el;
  }) : [];

  // Loop
  const clock = new THREE.Clock(); let visible = true, intro = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  const v = new THREE.Vector3(), camDir = new THREE.Vector3(), hqW = new THREE.Vector3(), satW = new THREE.Vector3();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    intro = Math.min(intro + dt / 3.2, 1); const ei = 1 - Math.pow(1 - intro, 4);
    camera.position.z = THREE.MathUtils.lerp(10, mobile ? 6.2 : 5.1, ei);
    if (!reduce) {
      if (userHold > 0) userHold -= dt; else { cycleTimer += dt; if (cycleTimer > 5.5) select((active % (MISSIONS.length - 1)) + 1); }
      if (!dragging) { target.y += spinV; spinV *= 0.95; }
      earth.rotation.y += (target.y - earth.rotation.y) * 0.035; earth.rotation.x += (target.x - earth.rotation.x) * 0.035;
      clouds.rotation.y += dt * 0.006; stars.rotation.y += dt * 0.002;
      grid.material.uniforms.uT.value = t;
    } else { earth.rotation.y = target.y; earth.rotation.x = target.x; }
    markers.forEach((k, i) => {
      const on = i === active; const s = (t * 0.8 + i * 0.37) % 1;
      k.ring.scale.setScalar(1 + s * (on ? 4 : 2.2)); k.ring.material.opacity = (1 - s) * (on ? 1 : 0.6);
      k.dot.scale.setScalar((k.m.hq ? 0.09 : 0.06) * (on ? 1.6 + Math.sin(t * 6) * 0.15 : 1));
      k.beam.scale.z = on ? 1.6 : 0.7; k.beam.material.opacity = on ? 0.95 : 0.45;
      if (k.radar) k.radar.material.uniforms.uT.value = t;
      if (k.head) { const h = (k.arc.material.uniforms.uT.value * 0.35) % 1; k.head.position.copy(k.arc.userData.curve.getPoint(h)); k.head.material.opacity = Math.sin(h * Math.PI) * (on ? 1 : 0.7); }
      if (k.arc) { k.arc.material.uniforms.uT.value += dt; k.arc.material.uniforms.uHi.value += ((on ? 1 : 0) - k.arc.material.uniforms.uHi.value) * 0.08; }
      if (labels[i]) {
        k.g.getWorldPosition(v); camDir.copy(camera.position).sub(v).normalize();
        const facing = v.clone().sub(world.position).normalize().dot(camDir);
        const p = v.project(camera);
        labels[i].style.transform = `translate(${(p.x * 0.5 + 0.5) * canvas.clientWidth}px, ${(-p.y * 0.5 + 0.5) * canvas.clientHeight}px)`;
        labels[i].classList.toggle("hidden", facing < 0.25 || intro < 1);
        labels[i].classList.toggle("active", on);
      }
    });
    // satellites + uplinks
    markers[0].g.getWorldPosition(hqW);
    const hqFacing = hqW.clone().sub(world.position).normalize().dot(camera.position.clone().sub(hqW).normalize()) > 0.15;
    orbits.forEach((o, i) => {
      const a = o.phase + t * o.speed; o.sat.position.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r);
      o.sat.getWorldPosition(satW);
      const front = satW.z > world.position.z - 0.2;
      o.sat.material.opacity = front ? 1 : 0.35;
      const pos = o.link.geometry.attributes.position; pos.setXYZ(0, satW.x, satW.y, satW.z); pos.setXYZ(1, hqW.x, hqW.y, hqW.z); pos.needsUpdate = true;
      const pulse = (Math.sin(t * 2.2 + i * 2.1) + 1) / 2;
      o.link.material.opacity = hqFacing && front && intro >= 1 ? 0.15 + pulse * 0.55 : 0;
    });
    composer.render();
  }
  frame();
  return { select };
}

// Deep-space backdrop: a soft blue glow behind the globe
function backdrop() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const x = c.getContext("2d"); const g = x.createRadialGradient(340, 128, 10, 340, 128, 300);
  g.addColorStop(0, "#14365f"); g.addColorStop(0.35, "#0a1d36"); g.addColorStop(1, "#03060c");
  x.fillStyle = g; x.fillRect(0, 0, 512, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Small illustrated satellite (body, solar panels, beacon) drawn on a canvas
function satelliteTexture() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d");
  const panel = (px) => {
    x.fillStyle = "#1d4f8f"; x.strokeStyle = "#8cc8ff"; x.lineWidth = 3; x.fillRect(px, 44, 78, 40); x.strokeRect(px, 44, 78, 40);
    x.beginPath(); for (let i = 1; i < 4; i++) { x.moveTo(px + i * 19.5, 44); x.lineTo(px + i * 19.5, 84); } x.moveTo(px, 64); x.lineTo(px + 78, 64); x.lineWidth = 1.5; x.stroke();
  };
  panel(10); panel(168);
  x.strokeStyle = "#c9d3da"; x.lineWidth = 3; x.beginPath(); x.moveTo(88, 64); x.lineTo(104, 64); x.moveTo(152, 64); x.lineTo(168, 64); x.stroke();
  x.fillStyle = "#d9dee2"; x.fillRect(104, 46, 48, 36); x.fillStyle = "#ffb020"; x.fillRect(104, 46, 48, 8);
  x.strokeStyle = "#e8ecef"; x.lineWidth = 2.5; x.beginPath(); x.arc(128, 40, 12, Math.PI, 0); x.stroke();
  const glow = x.createRadialGradient(128, 26, 0, 128, 26, 14); glow.addColorStop(0, "rgba(255,120,40,1)"); glow.addColorStop(1, "rgba(255,120,40,0)");
  x.fillStyle = glow; x.fillRect(110, 10, 36, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Label icon by device type
function icon(m) {
  const d = (m.device || "").toLowerCase();
  const p = m.hq ? '<path d="M3 21V10l5 3V10l5 3V7l8 4v10Z"/>'
    : /server/.test(d) ? '<rect x="4" y="4" width="16" height="7" rx="1"/><rect x="4" y="13" width="16" height="7" rx="1"/><path d="M8 7.5h.01M8 16.5h.01"/>'
    : /switch/.test(d) ? '<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 12h1M10 12h1M13 12h1M16 12h1"/>'
    : /handheld|phone/.test(d) ? '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'
    : /uav|drone/.test(d) ? '<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/><rect x="10" y="10" width="4" height="4"/>'
    : '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10v6H7z"/>';
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
}
