// Shared helpers: procedural textures + a lightweight GPU particle system
import * as THREE from "three";

export function softTexture(size = 128, inner = "rgba(255,255,255,1)") {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), r = size / 2;
  const grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, inner); grd.addColorStop(0.35, "rgba(255,255,255,.55)"); grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function smokeTexture(size = 128) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), r = size / 2;
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2, d = Math.random() * r * 0.45;
    const x = r + Math.cos(a) * d, y = r + Math.sin(a) * d, rr = r * (0.25 + Math.random() * 0.35);
    const grd = g.createRadialGradient(x, y, 0, x, y, rr);
    grd.addColorStop(0, "rgba(255,255,255,0.09)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, size, size);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function noiseTexture(size = 512, base = 40, spread = 26, repeat = 6) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), img = g.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = base + (Math.random() - 0.5) * spread;
    img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v + 2; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // subtle cracks / seams for concrete
  g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 1;
  for (let k = 0; k < 14; k++) { g.beginPath(); let x = Math.random() * size, y = Math.random() * size; g.moveTo(x, y); for (let j = 0; j < 8; j++) { x += (Math.random() - .5) * 60; y += (Math.random() - .5) * 60; g.lineTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Particles {
  constructor(max, texture, { additive = true, scale = 300 } = {}) {
    this.max = max; this.list = [];
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
    this.alpha = new Float32Array(max); this.size = new Float32Array(max);
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(this.col, 3));
    g.setAttribute("aAlpha", new THREE.BufferAttribute(this.alpha, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1));
    this.material = new THREE.ShaderMaterial({
      uniforms: { uTex: { value: texture }, uScale: { value: scale } },
      vertexShader: `uniform float uScale; attribute vec3 aColor; attribute float aAlpha; attribute float aSize; varying vec3 vC; varying float vA;
        void main(){ vC=aColor; vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aSize*uScale/-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform sampler2D uTex; varying vec3 vC; varying float vA;
        void main(){ vec4 t=texture2D(uTex,gl_PointCoord); gl_FragColor=vec4(vC*t.rgb, t.a*vA); if(gl_FragColor.a<0.003) discard; }`,
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    this.points = new THREE.Points(g, this.material); this.points.frustumCulled = false;
    this.geometry = g;
  }
  emit(o) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ p: o.p.clone(), v: o.v ? o.v.clone() : new THREE.Vector3(), age: 0, life: o.life || 1,
      s0: o.s0 ?? 0.2, s1: o.s1 ?? 0.4, a0: o.a0 ?? 1, a1: o.a1 ?? 0,
      c0: new THREE.Color(o.c0 ?? 0xffffff), c1: new THREE.Color(o.c1 ?? o.c0 ?? 0xffffff),
      drag: o.drag ?? 0, grav: o.grav ?? 0, floor: o.floor });
  }
  clear() { this.list.length = 0; }
  update(dt) {
    const tmp = new THREE.Color();
    this.list = this.list.filter((q) => (q.age += dt) < q.life);
    for (let i = 0; i < this.max; i++) {
      const q = this.list[i];
      if (!q) { this.alpha[i] = 0; this.size[i] = 0; continue; }
      q.v.y += q.grav * dt; q.v.multiplyScalar(1 - q.drag * dt); q.p.addScaledVector(q.v, dt);
      if (q.floor !== undefined && q.p.y < q.floor) { q.p.y = q.floor; q.v.y *= -0.3; q.v.x *= 0.6; q.v.z *= 0.6; }
      const k = q.age / q.life;
      this.pos.set([q.p.x, q.p.y, q.p.z], i * 3);
      tmp.copy(q.c0).lerp(q.c1, k); this.col.set([tmp.r, tmp.g, tmp.b], i * 3);
      this.alpha[i] = (q.a0 + (q.a1 - q.a0) * k) * Math.min(1, k / 0.1);
      this.size[i] = q.s0 + (q.s1 - q.s0) * k;
    }
    for (const n of ["position", "aColor", "aAlpha", "aSize"]) this.geometry.attributes[n].needsUpdate = true;
  }
}

export const rand = (a, b) => a + Math.random() * (b - a);
