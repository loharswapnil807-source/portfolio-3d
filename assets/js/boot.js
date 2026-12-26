/* boot.js — tier detection (§4.6), preloader choreography (§3.11),
   nav + mobile menu, clocks, frame readouts, progress line,
   synthesized sound (§5.8). Loads motion.js (GSAP) and field.js
   (Three.js, dynamic, only after the WebGL2 test passes). */

export function detectTier() {
  const q = new URLSearchParams(location.search).get('field');
  const forced = q && ['full', 'reduced', 'static'].includes(q) ? q : null;
  if (forced) return { tier: forced, forced: true };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { tier: 'static', forced: false, reason: 'reduced-motion' };
  }
  if (navigator.connection && navigator.connection.saveData) {
    return { tier: 'static', forced: false, reason: 'save-data' };
  }
  let webgl2 = false;
  try { webgl2 = !!document.createElement('canvas').getContext('webgl2'); } catch { webgl2 = false; }
  if (!webgl2) return { tier: 'static', forced: false, reason: 'no-webgl2' };
  const finePointer = matchMedia('(pointer: fine)').matches;
  const wide = innerWidth >= 1024;
  const memOk = 'deviceMemory' in navigator ? navigator.deviceMemory >= 4 : false;
  if (finePointer && wide && memOk) return { tier: 'full', forced: false };
  return { tier: 'reduced', forced: false };
}

export const POINTS_BY_TIER = { full: 6000, reduced: 3000, static: 0 };

const { tier, forced } = detectTier();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.dataset.tier = tier;
window.__portfolioTier = tier;
window.__portfolioTierForced = forced;

const bootField = document.getElementById('boot-field');
const frameField = document.getElementById('frame-field');
const points = POINTS_BY_TIER[tier];
const tierLabel = tier === 'static' ? 'FIELD: POSTER' : `FIELD: ${tier.toUpperCase()} · ${points} PTS`;
const shownLabel = forced ? `${tierLabel} (FORCED)` : tierLabel;
if (bootField) bootField.textContent = `> field: ${tier === 'static' ? 'poster' : `${tier} · ${points} points`}`;
if (frameField) frameField.textContent = shownLabel;

if (tier === 'static') {
  const poster = document.getElementById('field-poster');
  if (poster) poster.hidden = false;
} else {
  const loadField = () => {
    import('./field.js')
      .then((m) => m.initField && m.initField(tier))
      .catch((err) => {
        console.warn('[portfolio] field failed, poster fallback:', err);
        const poster = document.getElementById('field-poster');
        if (poster) poster.hidden = false;
        document.documentElement.dataset.tier = 'static';
        window.__portfolioTier = 'static';
        if (frameField) frameField.textContent = 'FIELD: POSTER';
      });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(loadField, { timeout: 1200 });
  else setTimeout(loadField, 300);
}

/* ---------- synthesized sound (§5.8): OFF by default, gesture-started ---------- */
const soundState = { on: localStorage.getItem('p3-sound') === '1', ctx: null, last: 0 };
const ensureCtx = () => {
  if (!soundState.ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) soundState.ctx = new AC();
  }
  if (soundState.ctx && soundState.ctx.state === 'suspended') soundState.ctx.resume();
  return soundState.ctx;
};
const tone = (freq, { type = 'square', dur = 0.12, gain = 0.12, delay = 0, bypassCooldown = false } = {}) => {
  if (!soundState.on) return;
  const now = performance.now();
  if (!bypassCooldown && now - soundState.last < 120) return;
  soundState.last = now;
  const ctx = ensureCtx();
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
};
const ROW_FREQS = [440, 494, 523, 587, 659];
window.__p3Sound = {
  enabled: () => soundState.on,
  nav: () => tone(880),
  primary: () => { tone(660); if (navigator.vibrate) navigator.vibrate(15); },
  row: (i) => tone(ROW_FREQS[Math.max(0, Math.min(4, i || 0))]),
  confirm: () => { tone(660, { bypassCooldown: true }); tone(990, { delay: 0.09, bypassCooldown: true }); },
  error: () => tone(160, { type: 'triangle', dur: 0.14, bypassCooldown: true }),
  toggle: () => {
    soundState.on = !soundState.on;
    localStorage.setItem('p3-sound', soundState.on ? '1' : '0');
    if (soundState.on) { ensureCtx(); window.__p3Sound.confirm(); }
    syncSoundButton();
    return soundState.on;
  },
};
function syncSoundButton() {
  document.querySelectorAll('#sound-toggle').forEach((b) => {
    b.setAttribute('aria-pressed', String(soundState.on));
    b.textContent = soundState.on ? 'SOUND: ON' : 'SOUND: OFF';
  });
}
syncSoundButton();
document.getElementById('sound-toggle')?.addEventListener('click', () => {
  window.__p3Sound.toggle();
  if (navigator.vibrate) navigator.vibrate(15);
});

/* ---------- nav sounds on click (gesture-started blips) ---------- */
document.querySelectorAll('.nav-link, .button-primary, .text-link').forEach((el) => {
  el.addEventListener('click', () => {
    if (el.classList.contains('button-primary')) window.__p3Sound.primary();
    else window.__p3Sound.nav();
  });
});

/* ---------- preloader (§3.11): hard cap 1.2s, skippable, session-shortened ---------- */
const pre = document.getElementById('preloader');
const fireReady = () => {
  if (window.__p3Ready) return;
  window.__p3Ready = true;
  dispatchEvent(new CustomEvent('p3:ready'));
};
let preDone = false;
const finishPreloader = (mode) => {
  if (preDone || !pre) return;
  preDone = true;
  try { sessionStorage.setItem('p3-seen', '1'); } catch { /* private mode */ }
  if (mode === 'wipe') {
    pre.classList.add('wipe');
    setTimeout(() => { pre.style.display = 'none'; }, 700);
  } else {
    pre.classList.add('done');
    setTimeout(() => { pre.style.display = 'none'; }, 350);
  }
  fireReady();
};
if (pre) {
  if (reducedMotion || tier === 'static') {
    finishPreloader('done');
  } else {
    let repeat = false;
    try { repeat = sessionStorage.getItem('p3-seen') === '1'; } catch { repeat = false; }
    if (repeat) {
      setTimeout(() => finishPreloader('done'), 300);
    } else {
      const skip = () => finishPreloader('done');
      addEventListener('pointerdown', skip, { once: true, passive: true });
      addEventListener('keydown', skip, { once: true });
      addEventListener('wheel', skip, { once: true, passive: true });
      setTimeout(() => { fireReady(); finishPreloader('wipe'); }, 500);
      setTimeout(() => finishPreloader('done'), 1150); // hard cap < 1.2s
    }
  }
} else {
  fireReady();
}

/* ---------- load motion layer (GSAP) ---------- */
import('./motion.js')
  .then((m) => m.initMotion && m.initMotion())
  .catch((err) => console.warn('[portfolio] motion layer unavailable, static rendering:', err));

/* ---------- clocks (Asia/Kolkata, §2.1 correction #5) ---------- */
const clockFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
});
const tickClock = () => {
  if (document.hidden) return; // pause when tab hidden (§4.6 pause rules)
  const t = 'IST ' + clockFmt.format(new Date());
  const a = document.getElementById('frame-clock');
  const b = document.getElementById('hero-clock');
  if (a) a.textContent = t;
  if (b) b.textContent = t;
};
tickClock();
setInterval(tickClock, 1000);

/* ---------- frame readouts + progress + nav state (§3.10, A3, A8) ---------- */
const SECTION_LABELS = {
  hero: '01 / HERO', about: '02 / ABOUT', experience: '03 / EXPERIENCE',
  work: '04 / WORK', research: '05 / RESEARCH', stack: '06 / STACK',
  gsoc: '07 / GSOC', contact: '08 / CONTACT',
};
const frameSection = document.getElementById('frame-section');
const frameDepth = document.getElementById('frame-depth');
const progressFill = document.getElementById('progress-fill');
const nav = document.getElementById('site-nav');
const visits = {};
const wasIn = {};
const sectionIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const id = e.target.id;
    if (e.isIntersecting) {
      if (!wasIn[id]) {
        wasIn[id] = true;
        visits[id] = (visits[id] || 0) + 1;
        let label = SECTION_LABELS[id] || id.toUpperCase();
        if (visits[id] === 2) label += ' — AGAIN.';
        else if (visits[id] === 3) label += ' — STILL HERE.';
        else if (visits[id] > 3) label += ' — LOOPING.';
        if (frameSection) frameSection.textContent = label;
        document.querySelectorAll('.nav-link').forEach((l) => {
          l.classList.toggle('is-active', l.dataset.nav === id);
        });
        dispatchEvent(new CustomEvent('p3:nav-active', { detail: { id } }));
      }
    } else {
      wasIn[id] = false;
    }
  }
}, { threshold: 0, rootMargin: '-38% 0px -55% 0px' });
// NOTE: spec §3.1 says threshold 0.35, but that ratio is unreachable for
// sections taller than ~2.8x viewport height. The middle-band rootMargin
// above implements the same "section crossed viewport centre" intent.
document.querySelectorAll('main .section').forEach((s) => sectionIO.observe(s));

let ticking = false;
const onScrollFrame = () => {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  const pct = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  if (progressFill) progressFill.style.transform = `scaleX(${pct})`;
  if (frameDepth) {
    frameDepth.textContent = `DEPTH ${Math.round(scrollY).toLocaleString('en-IN')} LINES · SIGNAL ${Math.round(pct * 100)}%`;
  }
  if (nav) nav.classList.toggle('scrolled', scrollY > 24);
};
addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); }
}, { passive: true });
onScrollFrame();

/* ---------- mobile menu: trap, Esc, scroll lock ---------- */
const menuBtn = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
let lastFocus = null;
const setMenu = (open) => {
  if (!mobileMenu || !menuBtn) return;
  mobileMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuBtn.querySelector('span')?.replaceChildren(document.createTextNode(open ? '×' : '+'));
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) {
    lastFocus = document.activeElement;
    mobileMenu.querySelector('a')?.focus();
  } else {
    (lastFocus || menuBtn)?.focus?.();
  }
};
menuBtn?.addEventListener('click', () => setMenu(mobileMenu.hidden));
mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => {
  if (!mobileMenu || mobileMenu.hidden) return;
  if (e.key === 'Escape') { setMenu(false); return; }
  if (e.key === 'Tab') {
    const items = [menuBtn, ...mobileMenu.querySelectorAll('a')];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- console greeting (§3.12, truthful) ---------- */
console.log(
  '%cSL—26\n%cportfolio-3d · field tier: %s · no trackers · view source, steal the system.',
  'color:#3DFF7A;font-weight:bold;font-size:16px',
  'color:#A9BFAE',
  tier.toUpperCase() + (forced ? ' (FORCED)' : ''),
);
