/* mound.js — Glyph Mound voice input, vanilla port (owner paste, 2026-12-26).
   Source: glyph-mound-voice-input.tsx (React/shadcn form), ported to plain
   ES modules per Rev 3 stack rules. Glyph variant only (dots variant
   omitted — recorded deviation); phosphor palette instead of the
   component's always-white grains. Simulated take: no microphone is used;
   the landing transcript is handed to the contact terminal
   (p3:mound-transcript event, wired in boot.js). Pauses off-screen and
   in hidden tabs; prefers-reduced-motion renders settled words. */
const PHRASE = 'Games, systems, and open-source proof — built on a 2nd-gen i3 in Solapur.';
const PLACEHOLDER = 'Tap the key and speak';
const LISTENING_LABEL = 'Listening…';

const T = {
  firstWord: 1.4, perWord: 0.3, flight: 0.62, resolve: 0.5,
  thinkAfter: 0.3, think: 2.3, hold: 3.1,
  clearStagger: 0.02, clearDur: 0.4, emptyGap: 0.45, restBeforeTap: 1.0,
};
const clearSpan = (words) => (words - 1) * T.clearStagger + T.clearDur;
function makeTimeline(words, tap, preClear, loop) {
  const spawns = Array.from({ length: words }, (_, i) => tap + T.firstWord + i * T.perWord);
  const last = spawns[spawns.length - 1] ?? tap + T.firstWord;
  const think = last + T.thinkAfter;
  const done = think + T.think;
  const clear = loop ? done + T.hold : Infinity;
  const placeholder = clear + clearSpan(words) + T.emptyGap;
  return { preClear, tap, spawns, fall: think - 0.9, think, done, clear, placeholder, next: placeholder + T.restBeforeTap };
}
function phaseAt(tl, t) {
  if (t < tl.tap) return tl.preClear ? 'clearing' : 'idle';
  if (t < tl.think) return 'listening';
  if (t < tl.done) return 'thinking';
  if (t < tl.clear) return 'done';
  if (t < tl.placeholder) return 'clearing';
  return 'idle';
}
function stopEarly(tl, t, loop) {
  if (t < tl.tap || t >= tl.think) return tl;
  const spawns = tl.spawns.map((s, i) => {
    if (s <= t) return s;
    const k = tl.spawns.slice(0, i).filter((x) => x > t).length;
    return t + 0.05 + k * 0.07;
  });
  const last = spawns[spawns.length - 1];
  const think = Math.max(t + 0.05, last + 0.15);
  const done = think + T.think;
  const clear = loop ? done + T.hold : Infinity;
  const placeholder = clear + clearSpan(spawns.length) + T.emptyGap;
  return { ...tl, spawns, fall: Math.min(tl.fall, t), think, done, clear, placeholder, next: placeholder + T.restBeforeTap };
}
const hn = (a, b, c) => {
  const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v) => { const x = clamp01(v); return x * x * (3 - 2 * x); };
const TIER_FAINT = ".,:;~-=+'";
const TIER_LOW = '()/|1?ijltfrxvnuczj';
const TIER_MID = 'JUYXCLQ0Zmwqpdbkhao';
const TIER_HIGH = '*#%&8$BMW@';
function pickChar(v) {
  const tier = v < 0.12 ? TIER_FAINT : v < 0.38 ? TIER_LOW : v < 0.62 ? TIER_MID : TIER_HIGH;
  return tier[(Math.random() * tier.length) | 0];
}
const COLOR = '61,255,122'; // phosphor, adapted from component white grains

export function initMound(slot) {
  if (!slot) return;
  const words = PHRASE.trim().split(/[ \t\r\n]+/).filter(Boolean);

  slot.innerHTML = `
    <div class="mound-card">
      <div class="mound-text" aria-live="polite">
        <span class="mound-ph mound-ph-idle">${PLACEHOLDER}</span>
        <span class="mound-ph mound-ph-listen" aria-hidden="true">${LISTENING_LABEL}</span>
        <p class="mound-words">${words.map((wd, i) => `<span class="mound-word">${wd}</span>${i < words.length - 1 ? ' ' : ''}`).join('')}</p>
      </div>
      <canvas class="mound-canvas" aria-hidden="true"></canvas>
      <div class="mound-status" aria-hidden="true"><span class="mound-status-dot"></span><span class="mound-status-text">0:00</span></div>
      <button type="button" class="mound-btn" aria-label="Start dictation">
        <span class="mound-icon mound-icon-mic on">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3.5"/></svg>
        </span>
        <span class="mound-icon mound-icon-stop"><span class="mound-stop-square"></span></span>
        <span class="mound-icon mound-icon-dots"><span class="mound-dots"><i></i><i></i><i></i></span></span>
      </button>
    </div>`;
  const card = slot.querySelector('.mound-card');
  const canvas = slot.querySelector('.mound-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const wordEls = [...slot.querySelectorAll('.mound-word')];
  const idlePh = slot.querySelector('.mound-ph-idle');
  const listenPh = slot.querySelector('.mound-ph-listen');
  const btn = slot.querySelector('.mound-btn');
  const statusBox = slot.querySelector('.mound-status');
  const statusDot = slot.querySelector('.mound-status-dot');
  const statusText = slot.querySelector('.mound-status-text');
  const micIcon = slot.querySelector('.mound-icon-mic');
  const stopIcon = slot.querySelector('.mound-icon-stop');
  const dotsIcon = slot.querySelector('.mound-icon-dots');

  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = mq.matches;
  const onMq = () => { reduced = mq.matches; };
  mq.addEventListener?.('change', onMq);

  const eng = {
    clock: 0, tl: null, t0: 0, spawned: 0, particles: [], chars: [],
    phase: 'idle', seconds: -1, reported: false,
  };
  const begin = (preClear, tap) => {
    eng.t0 = eng.clock;
    eng.tl = makeTimeline(words.length, tap, preClear, true);
    eng.spawned = 0;
    eng.particles = [];
    eng.reported = false;
  };
  begin(false, 0.55);

  const onPress = () => {
    const t = eng.clock - eng.t0;
    const p = eng.tl ? phaseAt(eng.tl, t) : 'idle';
    if (p === 'listening' && eng.tl) {
      eng.tl = stopEarly(eng.tl, t, true);
      return;
    }
    if (p === 'thinking') return;
    const hasText = p === 'done' || p === 'clearing';
    begin(hasText, hasText ? clearSpan(words.length) + 0.25 : 0.12);
  };
  btn.addEventListener('click', onPress);

  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    const r = card.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(card);

  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(card);

  const moundCentre = (t) => w * (0.52 + 0.035 * Math.sin(t * 0.9) + 0.02 * Math.sin(t * 2.3 + 1));
  const shape = (x, t, still) => {
    const c = still ? w * 0.52 : moundCentre(t);
    const dx = Math.abs(x - c) / (w * 0.33);
    const tri = dx < 1 ? (1 - dx) ** 1.15 : 0;
    const gau = Math.exp(-(((x - c) / (w * 0.15)) ** 2));
    const so = still ? w * 0.08 : w * 0.1 * Math.sin(t * 1.3 + 1);
    const sec = 0.3 * Math.exp(-(((x - c - so) / (w * 0.06)) ** 2));
    const so2 = still ? -w * 0.12 : -w * 0.14 * Math.sin(t * 0.7 + 2);
    const third = still ? 0 : 0.22 * Math.max(0, Math.sin(t * 1.9)) * Math.exp(-(((x - c - so2) / (w * 0.05)) ** 2));
    const loud = still
      ? 1
      : 0.7 + 0.22 * (0.5 + 0.5 * Math.sin(t * 8.3)) * (0.5 + 0.5 * Math.sin(t * 2.9 + 1)) + 0.08 * Math.sin(t * 11.3 + x * 0.035);
    return ((0.6 * tri + 0.4 * gau + sec + third) / 1.05) * loud;
  };

  let raf = 0;
  let last = performance.now();
  let lastStatus = '';
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible || document.hidden) return;
    eng.clock += dt;

    let tl = eng.tl;
    let t = eng.clock - eng.t0;
    if (tl && t >= tl.next) {
      begin(false, 0);
      tl = eng.tl;
      t = 0;
    }
    const ph = tl ? phaseAt(tl, t) : 'idle';
    if (ph !== eng.phase) {
      eng.phase = ph;
      const live = ph === 'listening' || ph === 'thinking';
      statusBox.style.opacity = live ? '1' : '0';
      micIcon.classList.toggle('on', !live);
      stopIcon.classList.toggle('on', ph === 'listening');
      dotsIcon.classList.toggle('on', ph === 'thinking');
      statusDot.classList.toggle('pulse', ph === 'thinking');
      btn.setAttribute('aria-label', ph === 'listening' ? 'Stop dictation' : ph === 'thinking' ? 'Transcribing' : 'Start dictation');
      if (ph === 'done' && !eng.reported) {
        eng.reported = true;
        dispatchEvent(new CustomEvent('p3:mound-transcript', { detail: { text: words.join(' ') } }));
      }
    }
    const secs = tl && ph === 'listening' ? Math.floor(Math.max(0, t - tl.tap)) : 0;
    if (secs !== eng.seconds) eng.seconds = secs;
    const status = ph === 'thinking' ? 'thinking' : ph === 'listening' ? `0:${String(Math.min(59, secs)).padStart(2, '0')}` : lastStatus;
    if (status !== lastStatus) { lastStatus = status; statusText.textContent = status; }

    const idleOp = !tl ? 1
      : t < tl.tap
        ? tl.preClear ? 0 : 1 - smooth((t - (tl.tap - 0.12)) / 0.12)
        : smooth((t - tl.placeholder) / 0.4);
    const firstSpawn = tl ? tl.spawns[0] ?? tl.think : 0;
    const listenOp = tl && t >= tl.tap && t < tl.think + 0.3
      ? smooth((t - tl.tap - 0.12) / 0.15) * (1 - smooth((t - firstSpawn - 0.05) / 0.3))
      : 0;
    idlePh.style.opacity = String(idleOp);
    listenPh.style.opacity = String(listenOp);

    for (let i = 0; i < words.length; i++) {
      const el = wordEls[i];
      if (!el) continue;
      let op = 0, blur = 0, lift = 0;
      if (tl) {
        if (t < tl.tap) {
          if (tl.preClear) {
            const c = clamp01((t - i * T.clearStagger) / T.clearDur);
            op = 1 - c; blur = 6 * c;
          }
        } else if (t >= tl.clear) {
          const c = clamp01((t - tl.clear - i * T.clearStagger) / T.clearDur);
          op = 1 - smooth(c); blur = 6 * c; lift = -3 * smooth(c);
        } else {
          const land = tl.spawns[i] + (reduced ? 0 : T.flight);
          const p = clamp01((t - land + 0.1) / T.resolve);
          op = reduced ? smooth(p * 2) : p <= 0 ? 0 : 0.3 + 0.7 * smooth(p);
          blur = reduced ? 0 : 7 * (1 - smooth(p));
        }
      }
      el.style.opacity = op.toFixed(3);
      el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
      el.style.transform = lift < -0.05 ? `translateY(${lift.toFixed(2)}px)` : '';
    }

    if (tl && !reduced) {
      const k = Math.exp(-(((t - tl.tap) / 0.07) ** 2));
      btn.style.transform = k > 0.01 ? `scale(${(1 - 0.08 * k).toFixed(3)})` : '';
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!tl || w === 0) return;

    let env = 0;
    if (t >= tl.tap && t < tl.done) env = smooth((t - tl.tap - 0.05) / 1.0) * (1 - 0.76 * smooth((t - tl.fall) / 1.1));
    else if (t >= tl.done) env = 0.24 * (1 - smooth((t - tl.done) / 0.6));
    const still = reduced;
    const base = h - 6;

    if (env > 0.005) {
      const cw = 5.0, rh = 7.6, rows = 12;
      const cols = Math.floor((w - 8) / cw);
      const x0 = (w - cols * cw) / 2;
      if (eng.chars.length !== cols * rows) eng.chars = new Array(cols * rows).fill('');
      ctx.font = '500 7.8px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const c = still ? w * 0.52 : moundCentre(t);
      for (let ci = 0; ci < cols; ci++) {
        const x = x0 + (ci + 0.5) * cw;
        const hp = env * 62 * shape(x, t, still);
        const floor = env * Math.exp(-(((x - c) / (w * 0.33)) ** 8));
        for (let r = 0; r < rows; r++) {
          const yc = r * rh + rh / 2;
          const d = hp - yc;
          let lv = d > 0 ? clamp01(d / (30 * Math.max(0.45, env)) + 0.3) : -1;
          if (r === 0 && floor > 0.2) lv = Math.max(lv, 0.18 + 0.3 * floor);
          let alpha;
          if (lv < 0) {
            if (d < -14 || still || Math.abs(x - c) > w * 0.34) continue;
            const idx = ci * rows + r;
            const seed = Math.sin(idx * 12.9898 + Math.floor(t * 9) * 78.233) * 43758.5453;
            if (seed - Math.floor(seed) > 0.1 * env) continue;
            lv = 0.05;
            alpha = 0.32 * env;
          } else {
            const n = still ? 0.7 : hn(ci, r, Math.floor(t * 12));
            if (r > 0 && n < 0.1 * (1 - lv)) continue;
            lv = clamp01(lv * (0.75 + 0.4 * n));
            alpha = (0.22 + 0.78 * lv) * Math.min(1, env * 3);
          }
          const idx = ci * rows + r;
          if (!eng.chars[idx] || (!still && Math.random() < 0.32)) eng.chars[idx] = pickChar(lv);
          ctx.fillStyle = `rgba(${COLOR},${alpha.toFixed(3)})`;
          ctx.fillText(eng.chars[idx], x, base - yc + 2);
        }
      }
    }

    if (!reduced) {
      while (eng.spawned < words.length && t >= tl.spawns[eng.spawned]) {
        const i = eng.spawned++;
        const el = wordEls[i];
        if (!el) continue;
        const cr = card.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const tx = r.left - cr.left;
        const ty = r.top - cr.top + r.height / 2;
        const n = Math.min(30, 14 + Math.round(words[i].length * 2));
        const c = moundCentre(t);
        for (let k = 0; k < n; k++) {
          const sx = c + (Math.random() - 0.5) * w * 0.13;
          const sy = base - env * 62 * shape(sx, t, false) + 4;
          const x1 = tx + Math.random() * r.width;
          const y1 = ty + (Math.random() - 0.5) * r.height * 0.7;
          eng.particles.push({
            born: tl.spawns[i] + Math.random() * 0.3,
            dur: 0.42 + Math.random() * 0.22,
            x0: sx, y0: sy,
            cx: (sx + x1) / 2 + (Math.random() - 0.3) * 50,
            cy: Math.min(sy, y1) - 6 - Math.random() * 26,
            x1, y1, size: 1.5 + Math.random() * 1.1,
          });
        }
      }
      const at = (p, u) => {
        const q = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
        const a = 1 - q;
        return [a * a * p.x0 + 2 * a * q * p.cx + q * q * p.x1, a * a * p.y0 + 2 * a * q * p.cy + q * q * p.y1];
      };
      const keep = [];
      for (const p of eng.particles) {
        const age = t - p.born;
        if (age < 0) { keep.push(p); continue; }
        const u = age / p.dur;
        if (u > 1.45) continue;
        keep.push(p);
        const fade = u <= 1 ? 1 : 1 - (u - 1) / 0.45;
        const [x, y] = at(p, Math.min(1, u));
        const jx = u > 1 ? (Math.random() - 0.5) * 1.6 : 0;
        const jy = u > 1 ? (Math.random() - 0.5) * 1.6 : 0;
        if (u > 0.04 && u < 1) {
          const [bx, by] = at(p, Math.max(0, u - 0.07));
          const g = ctx.createLinearGradient(bx, by, x, y);
          g.addColorStop(0, `rgba(${COLOR},0)`);
          g.addColorStop(1, `rgba(${COLOR},${(0.4 * fade).toFixed(3)})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = p.size * 0.7;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${COLOR},${(0.95 * fade).toFixed(3)})`;
        ctx.fillRect(x + jx - p.size / 2, y + jy - p.size / 2, p.size, p.size);
      }
      eng.particles = keep;
    }

    if ('filter' in ctx && (env > 0.005 || eng.particles.length)) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.7;
      ctx.filter = `blur(${(3 * dpr).toFixed(1)}px)`;
      ctx.drawImage(canvas, 0, 0);
      ctx.restore();
    }
  };
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    mq.removeEventListener?.('change', onMq);
    btn.removeEventListener('click', onPress);
  };
}

const slot = document.getElementById('mound-slot');
if (slot) initMound(slot);
