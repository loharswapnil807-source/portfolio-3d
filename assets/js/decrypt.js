/* decrypt.js — Decrypt Text vanilla port (Motiq MIT; plain ES modules,
   phosphor tokens; React/clsx/tailwind-merge not needed in this stack). */
function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const POOL = '#%&@$?!*+=/{}[]<>~^';
const HOVER_COOLDOWN = 1500;
const CYCLE_SPREAD = 35;

export function initDecrypt(el, opts = {}) {
  if (!el) return;
  const {
    speed = 45, stagger = 55, startDelay = 350, jitter = 120,
    seed = 1, retriggerOnHover = true,
  } = opts;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return; // static real text, untouched

  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.classList.add('decrypt-text');

  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  const layer = document.createElement('span');
  layer.className = 'decrypt-glyphs';
  layer.setAttribute('aria-hidden', 'true');

  const cells = [];
  for (const word of text.split(' ')) {
    const w = document.createElement('span');
    w.className = 'decrypt-word';
    for (const ch of Array.from(word)) {
      const s = document.createElement('span');
      s.dataset.mkChar = ch;
      s.dataset.state = 'plain';
      s.textContent = ch;
      w.appendChild(s);
      cells.push(s);
    }
    layer.appendChild(w);
    layer.appendChild(document.createTextNode(' '));
  }
  el.textContent = '';
  el.appendChild(sr);
  el.appendChild(layer);

  let raf = null;
  let timer = null;
  let lastStart = -Infinity;
  let played = false;
  let runId = 0;
  let visible = false;

  const stop = () => {
    if (raf != null) cancelAnimationFrame(raf);
    raf = null;
    if (timer != null) clearTimeout(timer);
    timer = null;
  };
  const resolveAll = () => {
    for (const c of cells) {
      c.textContent = c.dataset.mkChar;
      c.dataset.state = 'plain';
    }
  };

  const play = () => {
    const rng = makeRng(seed + runId * 7919);
    runId += 1;
    stop();
    if (!cells.length) return;
    lastStart = performance.now();
    played = true;
    const lockAt = new Float64Array(cells.length);
    const nextAt = new Float64Array(cells.length);
    const locked = new Uint8Array(cells.length);
    cells.forEach((c, idx) => {
      lockAt[idx] = startDelay + idx * stagger + (rng() * 2 - 1) * jitter;
      c.dataset.state = 'scramble';
      c.textContent = POOL.charAt((rng() * POOL.length) | 0);
    });
    let remaining = cells.length;
    const t0 = performance.now();
    const frame = () => {
      const now = performance.now() - t0;
      for (let idx = 0; idx < cells.length; idx++) {
        if (locked[idx]) continue;
        const c = cells[idx];
        if (now >= (lockAt[idx] ?? 0)) {
          c.textContent = c.dataset.mkChar ?? '';
          c.dataset.state = 'lock';
          locked[idx] = 1;
          remaining -= 1;
        } else if (now >= (nextAt[idx] ?? 0)) {
          c.textContent = POOL.charAt((rng() * POOL.length) | 0);
          nextAt[idx] = now + speed + rng() * CYCLE_SPREAD;
        }
      }
      if (remaining <= 0) {
        raf = null;
        cells.forEach((c) => { if (c.dataset.state === 'lock') c.dataset.state = 'plain'; });
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  };

  new IntersectionObserver((es) => {
    visible = es[0].isIntersecting;
    if (!visible) { stop(); return; }
    if (!played) play();
    else if (raf == null && cells.some((c) => c.dataset.state === 'scramble')) play();
  }, { threshold: 0.12 }).observe(el);

  if (retriggerOnHover) {
    el.addEventListener('pointerenter', () => {
      if (raf != null) return;
      if (performance.now() - lastStart < HOVER_COOLDOWN) return;
      if (visible) play();
    });
  }
}
