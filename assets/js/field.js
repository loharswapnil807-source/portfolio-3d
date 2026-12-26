/* field.js — Three.js phosphor point-field (§4). One fixed canvas, one
   draw call for points + one LineSegments grid. CPU holds per-state
   position arrays; GPU holds only aFrom/aTo. A transition controller
   re-bases from interpolated positions on interruption (§4.3).
   Tiers (§4.6): boot.js already proved WebGL2 exists before importing
   this module; unknown/weak devices start Reduced; the FPS guard may
   downgrade Full -> Reduced -> Static, never escalate. */
import * as THREE from 'three';

const GROUND = 0x050807;
const STATE = { HERO: 0, ABOUT: 1, WORK: 2, RESEARCH: 3, STACK: 4, GSOC: 5, CONTACT: 6, WORDMARK: 7 };

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const gauss = (rnd) => (rnd() + rnd() + rnd() - 1.5) * 0.8165;

export function initField(initialTier) {
  const canvas = document.getElementById('field');
  if (!canvas || canvas.dataset.fieldInit) return;
  canvas.dataset.fieldInit = '1';

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tier = initialTier === 'full' ? 'full' : 'reduced';
  let count = tier === 'full' ? 6000 : 3000;
  let dprCap = tier === 'full' ? 1.5 : 1.25;

  // alpha:true + clearAlpha 0 (owner override 2026-12-26): the planet canvas
  // is now the opaque ground layer beneath the field; an opaque field canvas
  // would paint over it entirely. Body --ground remains the final fallback.
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: false, alpha: true,
    powerPreference: 'high-performance', stencil: false, depth: false,
  });
  renderer.setClearColor(GROUND, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, dprCap));
  renderer.setSize(innerWidth, innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 60);
  camera.position.set(0, 0.4, 14);
  camera.lookAt(0, 0, 0);

  const group = new THREE.Group();
  scene.add(group);

  /* ---------- state generators ---------- */
  function genStates(n, rnd) {
    const seeds = new Float32Array(n);
    const sizes = new Float32Array(n);
    const cols = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      seeds[i] = rnd();
      sizes[i] = 1.5 + rnd() * 1.3;
      cols[i] = i < n * 0.6 ? (i % 5) : -1; // explicit column data (§4.3)
    }
    const out = new Array(7).fill(null);
    const make = () => new Float32Array(n * 3);

    { // 0 HERO — ellipsoid shell, right-biased (centred on touch widths)
      const a = make();
      const cx = 2.2;
      for (let i = 0; i < n; i++) {
        let x = 0, y = 0, z = 0, len = 0;
        do {
          x = gauss(rnd); y = gauss(rnd) * 0.6; z = gauss(rnd) * 0.35;
          len = Math.hypot(x, y, z);
        } while (len < 0.001);
        const t = 0.62 + rnd() * 0.55;
        a[i * 3] = cx + (x / len) * 7.5 * t;
        a[i * 3 + 1] = (y / len) * 3.6 * t;
        a[i * 3 + 2] = (z / len) * 1.6 * t;
      }
      out[STATE.HERO] = { pos: a, gx: 0, gy: 0, rotX: 0, rotZ: 0, scale: 1, alpha: 1, lines: 0 };
    }
    { // 1 ABOUT (+ EXPERIENCE shares this array) — topographic wave plane
      const a = make();
      for (let i = 0; i < n; i++) {
        const x = -7 + rnd() * 14;
        const y = -3.2 + rnd() * 6.4;
        a[i * 3] = x;
        a[i * 3 + 1] = y;
        a[i * 3 + 2] = Math.sin(x * 0.8) * 0.35 + Math.cos(y * 1.15) * 0.22;
      }
      out[STATE.ABOUT] = { pos: a, gx: 0, gy: -1.8, rotX: -0.5, rotZ: 0, scale: 1.15, alpha: 0.55, lines: 0.18 };
    }
    { // 2 WORK — five index columns (aColumn) + dim scatter
      const a = make();
      for (let i = 0; i < n; i++) {
        if (cols[i] >= 0) {
          a[i * 3] = -4 + cols[i] * 2 + (rnd() - 0.5) * 0.08;
          a[i * 3 + 1] = -3.4 + rnd() * 6.8;
          a[i * 3 + 2] = (rnd() - 0.5) * 1.0;
        } else {
          a[i * 3] = -6 + rnd() * 12;
          a[i * 3 + 1] = -3.4 + rnd() * 6.8;
          a[i * 3 + 2] = -1.5 + rnd() * 1.5;
        }
      }
      out[STATE.WORK] = { pos: a, gx: 3.4, gy: 0, rotX: 0, rotZ: 0, scale: 0.9, alpha: 0.5, lines: 0 };
    }
    { // 3 RESEARCH — sparse dust
      const a = make();
      for (let i = 0; i < n; i++) {
        a[i * 3] = -8 + rnd() * 16;
        a[i * 3 + 1] = -4 + rnd() * 8;
        a[i * 3 + 2] = -2 + rnd() * 4;
      }
      out[STATE.RESEARCH] = { pos: a, gx: 0, gy: 0, rotX: 0, rotZ: 0, scale: 1.3, alpha: 0.22, lines: 0 };
    }
    { // 4 STACK — exact 0.5-unit lattice
      const a = make();
      for (let i = 0; i < n; i++) {
        const gx = -6 + (i % 25) * 0.5;
        const gy = -3 + (Math.floor(i / 25) % 13) * 0.5;
        a[i * 3] = gx;
        a[i * 3 + 1] = gy;
        a[i * 3 + 2] = 0;
      }
      out[STATE.STACK] = { pos: a, gx: 0, gy: 0, rotX: 0, rotZ: 0, scale: 1, alpha: 0.45, lines: 0.18 };
    }
    { // 5 GSOC — ring/orbit + centre cluster (dial)
      const a = make();
      for (let i = 0; i < n; i++) {
        if (rnd() < 0.75) {
          const ang = rnd() * Math.PI * 2;
          const R = 2.6 + gauss(rnd) * 0.3;
          a[i * 3] = Math.cos(ang) * R + gauss(rnd) * 0.3;
          a[i * 3 + 1] = Math.sin(ang) * R + gauss(rnd) * 0.3;
          a[i * 3 + 2] = gauss(rnd) * 0.35;
        } else {
          const ang = rnd() * Math.PI * 2;
          const rr = Math.sqrt(rnd()) * 1.1;
          a[i * 3] = Math.cos(ang) * rr;
          a[i * 3 + 1] = Math.sin(ang) * rr;
          a[i * 3 + 2] = gauss(rnd) * 0.3;
        }
      }
      out[STATE.GSOC] = { pos: a, gx: 2.6, gy: 0, rotX: 0, rotZ: 0, scale: 1, alpha: 0.85, lines: 0 };
    }
    { // 6 CONTACT — horizon line + cursor cluster at left
      const a = make();
      const cluster = Math.floor(n * 0.02);
      for (let i = 0; i < n; i++) {
        if (i < cluster) {
          a[i * 3] = -6.8 + rnd() * 0.6;
          a[i * 3 + 1] = rnd() * 0.5;
          a[i * 3 + 2] = (rnd() - 0.5) * 0.2;
        } else {
          a[i * 3] = -7 + rnd() * 14;
          a[i * 3 + 1] = gauss(rnd) * 0.09;
          a[i * 3 + 2] = (rnd() - 0.5) * 0.8;
        }
      }
      out[STATE.CONTACT] = { pos: a, gx: 0, gy: -2.6, rotX: 0, rotZ: 0, scale: 1, alpha: 0.6, lines: 0 };
    }
    return { states: out, seeds, sizes, cols };
  }

  /* ---------- shaders (§4.3: ascending smoothstep only) ---------- */
  const vertexShader = /* glsl */`
    attribute vec3 aFrom;
    attribute vec3 aTo;
    attribute float aSeed;
    attribute float aSize;
    attribute float aColumn;
    uniform float uMorph;
    uniform float uTime;
    uniform float uBreath;
    uniform float uPixelRatio;
    uniform float uPointerRadius;
    uniform float uPointerStrength;
    uniform float uActiveColumn;
    uniform vec3 uPointer;
    varying float vSeed;
    varying float vGlow;
    varying float vCol;
    varying float vFade;
    void main() {
      vSeed = aSeed;
      float stagger = smoothstep(aSeed * 0.35, 0.65 + aSeed * 0.35, uMorph);
      vec3 pos = mix(aFrom, aTo, stagger);
      pos.x += cos(uTime * 0.32 + aSeed * 6.2831) * 0.03;
      pos.y += sin(uTime * 0.35 + aSeed * 6.2831) * 0.045;
      vec2 dxy = pos.xy - uPointer.xy;
      float dist = length(dxy);
      float fall = 1.0 - smoothstep(0.0, uPointerRadius, dist);
      vec2 dir = dist > 0.0001 ? dxy / dist : vec2(1.0, 0.0);
      pos.xy += dir * fall * 0.55 * uPointerStrength;
      vGlow = fall * uPointerStrength;
      vCol = (uActiveColumn > -0.5 && abs(aColumn - uActiveColumn) < 0.5) ? 1.0 : 0.0;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      float size = aSize * uBreath * uPixelRatio * (14.0 / max(0.1, -mv.z));
      gl_PointSize = clamp(size, 1.0, 5.0);
      gl_Position = projectionMatrix * mv;
      vFade = 0.55 + aSeed * 0.4;
    }`;
  const fragmentShader = /* glsl */`
    uniform float uAlpha;
    varying float vSeed;
    varying float vGlow;
    varying float vCol;
    varying float vFade;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float a = 1.0 - smoothstep(0.38, 0.5, d);
      if (a < 0.01) discard;
      float m = clamp(vSeed * 0.75 + vGlow * 0.55 + vCol * 0.5, 0.0, 1.0);
      vec3 dim = vec3(0.118, 0.478, 0.243);
      vec3 phosphor = vec3(0.239, 1.0, 0.478);
      vec3 bright = vec3(0.549, 1.0, 0.682);
      vec3 col = m < 0.5 ? mix(dim, phosphor, m * 2.0) : mix(phosphor, bright, (m - 0.5) * 2.0);
      float alpha = a * vFade * uAlpha * (0.75 + vGlow * 0.45 + vCol * 0.35);
      gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
    }`;

  /* ---------- build / rebuild ---------- */
  let points = null;
  let lines = null;
  let geo = null;
  let mat = null;
  let bundle = null;
  let wordmarkState = null;

  const lineMat = new THREE.LineBasicMaterial({ color: 0x1E7A3E, transparent: true, opacity: 0 });
  {
    const lp = [];
    for (let x = -6; x <= 6; x += 1) lp.push(x, -3.5, -0.6, x, 3.5, -0.6);
    for (let y = -3; y <= 3; y += 1) lp.push(-6.5, y, -0.6, 6.5, y, -0.6);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lp), 3));
    lines = new THREE.LineSegments(lg, lineMat);
    lines.frustumCulled = false;
    group.add(lines);
  }

  function build(n) {
    const rnd = mulberry32(1337);
    bundle = genStates(n, rnd);
    if (geo) { geo.dispose(); group.remove(points); }
    geo = new THREE.BufferGeometry();
    const from = new Float32Array(bundle.states[STATE.HERO].pos);
    const attr = (arr, dyn) => {
      const b = new THREE.BufferAttribute(arr, 3);
      if (dyn) b.setUsage(THREE.DynamicDrawUsage);
      return b;
    };
    geo.setAttribute('position', attr(new Float32Array(from), true));
    geo.setAttribute('aFrom', attr(from, true));
    geo.setAttribute('aTo', attr(new Float32Array(from), true));
    const seedAttr = new THREE.BufferAttribute(bundle.seeds, 1);
    const sizeAttr = new THREE.BufferAttribute(bundle.sizes, 1);
    const colAttr = new THREE.BufferAttribute(bundle.cols, 1);
    geo.setAttribute('aSeed', seedAttr);
    geo.setAttribute('aSize', sizeAttr);
    geo.setAttribute('aColumn', colAttr);
    // Conservative bounding volume covering every state + displacement (§2.1#3)
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 40);
    mat = new THREE.ShaderMaterial({
      uniforms: {
        uMorph: { value: 1 }, uTime: { value: 0 }, uBreath: { value: 1 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uPointerRadius: { value: pointerRadiusWorld(140) },
        uPointerStrength: { value: 0 },
        uActiveColumn: { value: -1 },
        uAlpha: { value: 1 },
        uPointer: { value: new THREE.Vector3(999, 999, 0) },
      },
      vertexShader, fragmentShader,
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.NormalBlending,
    });
    points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    group.add(points);
    return bundle;
  }

  function pointerRadiusWorld(px) {
    const visibleH = 2 * Math.tan(THREE.MathUtils.degToRad(21)) * 14;
    return px * visibleH / Math.max(1, innerHeight);
  }

  /* ---------- transition controller (§4.3) ---------- */
  const ctrl = {
    current: STATE.HERO, target: STATE.HERO, progress: 1,
    fromPos: null, toPos: null, tweenStart: 0, tweenDur: 0,
    fromGroup: null, toGroup: null, linesFrom: 0, linesTo: 0,
  };
  const groupSnap = () => ({
    x: group.position.x, y: group.position.y,
    rotX: group.rotation.x, rotZ: group.rotation.z,
    scale: group.scale.x, alpha: mat ? mat.uniforms.uAlpha.value : 1,
  });
  const stateGroup = (s) => ({ x: s.gx, y: s.gy, rotX: s.rotX, rotZ: s.rotZ, scale: s.scale, alpha: s.alpha });
  const heroMobileBoost = () => (ctrl.target === STATE.HERO && innerWidth < 1024 ? 0.6 : 1);

  function interpolatedInto(out) {
    const seeds = bundle.seeds;
    const p = ctrl.progress;
    for (let i = 0; i < count; i++) {
      const stag = ss(seeds[i] * 0.35, 0.65 + seeds[i] * 0.35, p);
      const j = i * 3;
      out[j] = ctrl.fromPos[j] + (ctrl.toPos[j] - ctrl.fromPos[j]) * stag;
      out[j + 1] = ctrl.fromPos[j + 1] + (ctrl.toPos[j + 1] - ctrl.fromPos[j + 1]) * stag;
      out[j + 2] = ctrl.fromPos[j + 2] + (ctrl.toPos[j + 2] - ctrl.fromPos[j + 2]) * stag;
    }
  }

  function beginTransition(toIdx, dur = 800) {
    const targetState = toIdx === STATE.WORDMARK ? wordmarkState : bundle.states[toIdx];
    if (!targetState) return;
    const cur = new Float32Array(count * 3);
    if (ctrl.progress >= 1 && ctrl.fromPos == null) {
      cur.set(bundle.states[ctrl.current].pos);
    } else if (ctrl.progress >= 1) {
      cur.set(ctrl.toPos);
    } else {
      interpolatedInto(cur);
    }
    const aFrom = geo.getAttribute('aFrom');
    const aTo = geo.getAttribute('aTo');
    const aPos = geo.getAttribute('position');
    aFrom.array.set(cur); aFrom.needsUpdate = true;
    aTo.array.set(targetState.pos); aTo.needsUpdate = true;
    aPos.array.set(cur); aPos.needsUpdate = true;
    ctrl.fromPos = cur;
    ctrl.toPos = targetState.pos;
    ctrl.fromGroup = groupSnap();
    ctrl.toGroup = stateGroup(targetState);
    ctrl.linesFrom = lineMat.opacity;
    ctrl.linesTo = targetState.lines || 0;
    ctrl.target = toIdx;
    ctrl.progress = 0;
    ctrl.tweenStart = performance.now();
    ctrl.tweenDur = dur;
    mat.uniforms.uMorph.value = 0;
  }

  function stepTween(now) {
    if (ctrl.tweenDur === 0) return;
    const t = Math.min(1, (now - ctrl.tweenStart) / ctrl.tweenDur);
    const e = easeInOut(t);
    ctrl.progress = e;
    mat.uniforms.uMorph.value = e;
    const f = ctrl.fromGroup, g = ctrl.toGroup;
    group.position.x = f.x + (g.x - f.x) * e;
    group.position.y = f.y + (g.y - f.y) * e;
    group.rotation.x = f.rotX + (g.rotX - f.rotX) * e;
    group.rotation.z = f.rotZ + (g.rotZ - f.rotZ) * e;
    const sc = f.scale + (g.scale - f.scale) * e;
    group.scale.set(sc, sc, sc);
    mat.uniforms.uAlpha.value = (f.alpha + (g.alpha - f.alpha) * e) * heroMobileBoost();
    lineMat.opacity = ctrl.linesFrom + (ctrl.linesTo - ctrl.linesFrom) * e;
    if (t >= 1) {
      ctrl.current = ctrl.target;
      ctrl.tweenDur = 0;
      ctrl.progress = 1;
    }
  }

  /* ---------- wordmark state 08 (§4.8) ---------- */
  function sampleWordmark(n) {
    const W = 1024, H = 288;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.clearRect(0, 0, W, H); // transparent bg: alpha marks glyph pixels only
    ctx.fillStyle = '#fff';
    ctx.font = '900 190px Archivo, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SL—26', W / 2, H / 2 + 8);
    const data = ctx.getImageData(0, 0, W, H).data;
    const pts = [];
    for (let y = 0; y < H; y += 2) {
      for (let x = 0; x < W; x += 2) {
        if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
      }
    }
    const out = new Float32Array(n * 3);
    const rnd = mulberry32(42);
    for (let i = 0; i < n; i++) {
      const [px, py] = pts.length ? pts[(rnd() * pts.length) | 0] : [W / 2, H / 2];
      out[i * 3] = ((px + (rnd() - 0.5) * 6) / W - 0.5) * 12;
      out[i * 3 + 1] = -(((py + (rnd() - 0.5) * 6) / H - 0.5) * 3.4);
      out[i * 3 + 2] = (rnd() - 0.5) * 0.24;
    }
    return { pos: out, gx: 0, gy: 0, rotX: 0, rotZ: 0, scale: 1, alpha: 0.95, lines: 0 };
  }

  let wordmarkUntil = 0;
  let wordmarkReturn = STATE.HERO;
  let lastInput = performance.now();
  let wordmarkConsumed = false;
  for (const ev of ['pointerdown', 'keydown', 'touchstart']) {
    addEventListener(ev, () => {
      lastInput = performance.now();
      wordmarkConsumed = false;
      if (wordmarkUntil && performance.now() < wordmarkUntil) {
        wordmarkUntil = 0;
        beginTransition(wordmarkReturn === STATE.WORDMARK ? STATE.HERO : wordmarkReturn, 700);
      }
    }, { passive: true });
  }
  function triggerWordmark() {
    if (reducedMotion) return;
    const go = () => {
      if (!wordmarkState) wordmarkState = sampleWordmark(count);
      wordmarkReturn = ctrl.current === STATE.WORDMARK ? STATE.HERO : ctrl.current;
      wordmarkUntil = performance.now() + 6000;
      wordmarkConsumed = true;
      beginTransition(STATE.WORDMARK, 1200);
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    else go();
  }
  addEventListener('p3:wordmark', triggerWordmark);

  /* ---------- pointer (§4.1: canvas never receives events) ---------- */
  const pointerWorld = new THREE.Vector3(999, 999, 0);
  const pointerLocal = new THREE.Vector3(999, 999, 0);
  let pointerActive = false;
  let lastPointerMove = 0;
  let pointerRadiusPx = 140;
  addEventListener('pointermove', (e) => {
    if (tier === 'reduced' && e.pointerType === 'mouse') return; // Reduced: touch-drag only (§4.6)
    pointerRadiusPx = e.pointerType === 'touch' ? 90 : 140;
    const ndc = new THREE.Vector3((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1, 0.5);
    ndc.unproject(camera);
    const dir = ndc.sub(camera.position).normalize();
    const dist = -camera.position.z / dir.z;
    pointerWorld.copy(camera.position).addScaledVector(dir, dist);
    pointerActive = true;
    lastPointerMove = performance.now();
    if (mat) mat.uniforms.uPointerRadius.value = pointerRadiusWorld(pointerRadiusPx);
  }, { passive: true });

  /* ---------- section morphs + column brightening ---------- */
  const STATE_BY_ID = { hero: 0, about: 1, experience: 1, work: 2, research: 3, stack: 4, gsoc: 5, contact: 6 };
  const stateIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const idx = STATE_BY_ID[e.target.id];
      if (idx === undefined) continue;
      if (wordmarkUntil && performance.now() < wordmarkUntil) continue;
      if (idx !== ctrl.target) beginTransition(idx, 800);
    }
  }, { threshold: 0, rootMargin: '-38% 0px -55% 0px' });
  document.querySelectorAll('main .section').forEach((s) => stateIO.observe(s));

  addEventListener('p3:column', (e) => {
    if (mat) mat.uniforms.uActiveColumn.value = (e.detail && typeof e.detail.index === 'number') ? e.detail.index : -1;
  });

  /* paper coverage pause (§4.6) */
  let paperCovered = false;
  const paper = document.getElementById('paper-panel');
  if (paper) {
    new IntersectionObserver((es) => { paperCovered = es[0].isIntersecting; }, { threshold: 0.92 }).observe(paper);
  }

  /* ---------- tiers: FPS guard (§4.6, never escalates) ---------- */
  let guardStage = 0; // 0 watching full, 1 watching reduced, 2 done/static
  let guardWarmUntil = performance.now() + 2000;
  let frameSamples = [];
  let staticFallbackDone = false;

  function toStatic(reason) {
    if (staticFallbackDone) return;
    staticFallbackDone = true;
    tier = 'static';
    document.documentElement.dataset.tier = 'static';
    window.__portfolioTier = 'static';
    canvas.style.display = 'none';
    const poster = document.getElementById('field-poster');
    if (poster) poster.hidden = false;
    const ff = document.getElementById('frame-field');
    if (ff) ff.textContent = 'FIELD: POSTER';
    console.warn('[portfolio] field tier -> STATIC (' + reason + ')');
  }

  function downgradeToReduced() {
    tier = 'reduced';
    count = 3000;
    dprCap = 1.25;
    const keepState = ctrl.target === STATE.WORDMARK ? STATE.HERO : ctrl.target;
    wordmarkState = null;
    build(count);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, dprCap));
    renderer.setSize(innerWidth, innerHeight, false);
    mat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    ctrl.current = keepState;
    ctrl.target = keepState;
    ctrl.progress = 1;
    ctrl.tweenDur = 0;
    ctrl.fromPos = bundle.states[keepState].pos;
    ctrl.toPos = bundle.states[keepState].pos;
    const aFrom = geo.getAttribute('aFrom');
    const aTo = geo.getAttribute('aTo');
    const aPos = geo.getAttribute('position');
    aFrom.array.set(bundle.states[keepState].pos); aFrom.needsUpdate = true;
    aTo.array.set(bundle.states[keepState].pos); aTo.needsUpdate = true;
    aPos.array.set(bundle.states[keepState].pos); aPos.needsUpdate = true;
    const g = stateGroup(bundle.states[keepState]);
    group.position.set(g.x, g.y, 0);
    group.rotation.set(g.rotX, 0, g.rotZ);
    group.scale.set(g.scale, g.scale, g.scale);
    mat.uniforms.uAlpha.value = g.alpha * heroMobileBoost();
    mat.uniforms.uMorph.value = 1;
    lineMat.opacity = bundle.states[keepState].lines || 0;
    const ff = document.getElementById('frame-field');
    if (ff) ff.textContent = 'FIELD: REDUCED · 3000 PTS';
    console.warn('[portfolio] field tier -> REDUCED (fps guard)');
    guardStage = 1;
    frameSamples = [];
    guardWarmUntil = performance.now() + 2000;
  }

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); toStatic('context-lost'); });

  /* ---------- resize (§4.2 + §6.2) ---------- */
  let resizeTimer = null;
  let lastW = innerWidth, lastH = innerHeight;
  addEventListener('resize', () => {
    const coarse = matchMedia('(pointer: coarse)').matches;
    if (coarse && innerWidth === lastW && Math.abs(innerHeight - lastH) < 120) return;
    lastW = innerWidth; lastH = innerHeight;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      if (mat) mat.uniforms.uPointerRadius.value = pointerRadiusWorld(pointerRadiusPx);
    }, 150);
  });

  /* ---------- render loop ---------- */
  build(count);
  ctrl.fromPos = bundle.states[STATE.HERO].pos;
  ctrl.toPos = bundle.states[STATE.HERO].pos;
  {
    const g = stateGroup(bundle.states[STATE.HERO]);
    group.position.set(g.x, g.y, 0);
    mat.uniforms.uAlpha.value = g.alpha * heroMobileBoost();
  }

  let raf = 0;
  let lastT = performance.now();
  let elapsed = 0;
  let frameNo = 0;
  const camTarget = new THREE.Vector2();

  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dtMs = now - lastT;
    lastT = now;
    if (dtMs <= 0 || dtMs > 250) return;
    const dt = dtMs / 1000;
    elapsed += dt;
    frameNo += 1;

    /* FPS guard sampling (after warm-up, 90-frame rolling average) */
    if (!staticFallbackDone && now > guardWarmUntil) {
      frameSamples.push(dtMs);
      if (frameSamples.length > 90) frameSamples.shift();
      if (frameSamples.length >= 90) {
        const avg = frameSamples.reduce((a, b) => a + b, 0) / frameSamples.length;
        if (guardStage === 0 && tier === 'full' && avg > 22) {
          downgradeToReduced();
        } else if (guardStage <= 1 && tier === 'reduced' && avg > 26) {
          toStatic('fps-guard');
          return;
        }
        if (guardStage === 0 && tier === 'full' && avg <= 22) guardStage = 99; // proven full, stop watching
        else if (guardStage === 1 && tier === 'reduced' && avg <= 26) guardStage = 99;
      }
    }

    if (paperCovered) return; // paused while paper covers >92% (§4.6)
    const settledHalfRate = ctrl.tweenDur === 0 && (ctrl.current === STATE.RESEARCH || ctrl.current === STATE.STACK);
    if (settledHalfRate && frameNo % 2 === 1) return; // 30fps cap in quiet states

    stepTween(now);

    /* idle wordmark (§3.12): 45s idle in hero, Full/Reduced only */
    if (!reducedMotion && !wordmarkConsumed && ctrl.current === STATE.HERO && ctrl.target === STATE.HERO
        && now - lastInput > 45000) {
      triggerWordmark();
    }
    if (wordmarkUntil && now > wordmarkUntil) {
      wordmarkUntil = 0;
      beginTransition(wordmarkReturn, 900);
    }

    /* ring rotation: sole continuous rotation, GSoC state only */
    if (ctrl.current === STATE.GSOC) group.rotation.z += dt * 0.02;

    /* pointer -> group-local + strength easing (attack .25 / release .06) */
    if (mat) {
      const u = mat.uniforms;
      if (pointerActive) {
        group.updateMatrixWorld();
        pointerLocal.copy(pointerWorld);
        group.worldToLocal(pointerLocal);
        u.uPointer.value.copy(pointerLocal);
      }
      const target = (pointerActive && now - lastPointerMove < 160) ? 1 : 0;
      const cur = u.uPointerStrength.value;
      u.uPointerStrength.value = cur + (target - cur) * (target > cur ? 0.25 : 0.06);

      /* camera parallax: Full only, lerped 0.04 */
      if (tier === 'full' && !reducedMotion && pointerActive) {
        const ndcX = (pointerWorld.x / 9.6) || 0;
        const ndcY = (pointerWorld.y / 5.4) || 0;
        camTarget.x += (Math.max(-1, Math.min(1, ndcX)) * 0.35 - camTarget.x) * 0.04;
        camTarget.y += (Math.max(-1, Math.min(1, ndcY)) * 0.22 - camTarget.y) * 0.04;
        camera.position.x = camTarget.x;
        camera.position.y = 0.4 + camTarget.y;
        camera.lookAt(0, 0, 0);
      }
      u.uTime.value = elapsed;
      u.uBreath.value = 1.075 + 0.075 * Math.sin(elapsed * (Math.PI * 2 / 4));
    }

    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(loop);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else if (!staticFallbackDone) {
      lastT = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }
  });

  console.warn(`[portfolio] field tier: ${tier.toUpperCase()} · ${count} points`);
}
