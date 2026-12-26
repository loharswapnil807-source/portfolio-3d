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
    // Asteroid belt planet background (owner override): independent module;
    // its failure never takes the point-field down with it.
    import('./planet.js')
      .then((m) => {
        const c = document.getElementById('planet');
        const dispose = m.initPlanet && m.initPlanet(c);
        if (!dispose && c) c.remove();
      })
      .catch((err) => {
        console.warn('[portfolio] planet failed, background removed:', err);
        document.getElementById('planet')?.remove();
      });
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
      // First load only per session (live-review fix): no delay on reload.
      pre.style.display = 'none';
      preDone = true;
      fireReady();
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
const planetCanvas = document.getElementById('planet');
const heroEl = document.getElementById('hero');
const onScrollFrame = () => {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  const pct = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  if (progressFill) progressFill.style.transform = `scaleX(${pct})`;
  if (frameDepth) {
    frameDepth.textContent = `DEPTH ${Math.round(scrollY).toLocaleString('en-IN')} LINES · SIGNAL ${Math.round(pct * 100)}%`;
  }
  if (nav) nav.classList.toggle('scrolled', scrollY > 24);
  // Planet layering fix (live review): full presence in hero, faded ghost
  // beyond it so body text stays readable at every scroll position.
  if (planetCanvas && heroEl) {
    const hp = Math.min(1, Math.max(0, scrollY / Math.max(1, heroEl.offsetHeight)));
    planetCanvas.style.opacity = (1 - hp * 0.86).toFixed(3); // -> 0.14 ghost
    planetCanvas.style.transform = `scale(${(1 - hp * 0.07).toFixed(3)})`;
    planetCanvas.style.transformOrigin = '66% 47%';
  }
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

/* ---------- copy email (§5.6 state matrix: loading -> success/error) ---------- */
const copyBtn = document.getElementById('copy-email');
const copyLabel = document.getElementById('copy-label');
async function copyEmail() {
  if (!copyBtn || copyBtn.getAttribute('aria-busy') === 'true') return;
  const email = 'loharswapnil807@gmail.com';
  copyBtn.setAttribute('aria-busy', 'true');
  copyBtn.classList.remove('is-success', 'is-error');
  copyLabel.textContent = 'WORKING…';
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      if (!ok) throw new Error('copy failed');
    }
    copyLabel.textContent = 'COPIED';
    copyBtn.classList.add('is-success');
    window.__p3Sound.confirm();
  } catch {
    copyLabel.textContent = 'FAILED';
    copyBtn.classList.add('is-error');
    window.__p3Sound.error();
  }
  setTimeout(() => {
    copyLabel.textContent = 'COPY';
    copyBtn.classList.remove('is-success', 'is-error');
    copyBtn.removeAttribute('aria-busy');
  }, 1600);
}
copyBtn?.addEventListener('click', copyEmail);

/* mound transcript handoff: simulated take lands in the terminal */
addEventListener('p3:mound-transcript', (e) => {
  const text = e.detail && e.detail.text;
  if (text) printLine(`mound heard: ${text}`, 'term-result');
});

/* ---------- GSoC timeline runtime states (§3.8, truthful dates) ---------- */
{
  const tl = document.getElementById('gsoc-timeline');
  if (tl) {
    const now = new Date();
    const parse = (s) => new Date(`${s}T23:59:59+05:30`);
    const nodes = [...tl.querySelectorAll('.tl-node')];
    let firstStart = null, lastEnd = null;
    nodes.forEach((node) => {
      const raw = node.dataset.date || '';
      const [a, b] = raw.split('/');
      const start = parse(a);
      const end = b ? parse(b) : start;
      if (!firstStart) firstStart = start;
      lastEnd = end;
      if (end < now) node.classList.add('is-past');
      else if (start <= now && now <= end) node.classList.add('is-current');
    });
    if (firstStart && lastEnd && lastEnd > firstStart) {
      const frac = Math.min(1, Math.max(0, (now - firstStart) / (lastEnd - firstStart)));
      tl.style.setProperty('--tl-progress', `${(frac * 100).toFixed(1)}%`);
    }
  }
}

/* ---------- terminal (§3.9 static lines + §5.9 A4 working input) ---------- */
const termOutput = document.getElementById('term-output');
const termForm = document.getElementById('term-form');
const termInput = document.getElementById('term-input');
const POINTS_LOCAL = { full: 6000, reduced: 3000, static: 0 };

function printLine(text, cls = '') {
  if (!termOutput) return null;
  const p = document.createElement('p');
  p.className = `term-line ${cls}`.trim();
  p.textContent = text;
  termOutput.appendChild(p);
  termOutput.scrollTop = termOutput.scrollHeight;
  return p;
}
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  return true;
}

/* gravity (A5) */
let gravityActive = false;
let gravityRaf = 0;
const gravityState = new Map();
function gravityReset() {
  cancelAnimationFrame(gravityRaf);
  gravityActive = false;
  gravityState.forEach((st) => {
    st.el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1), opacity .6s';
    st.el.style.transform = '';
    st.el.style.opacity = '';
  });
  gravityState.clear();
  const rb = document.getElementById('gravity-reset');
  if (rb) rb.hidden = true;
}
function gravityFlip() {
  if (reducedMotion) { printLine('GRAVITY: OFF (REDUCED MOTION)'); return; }
  if (gravityActive) { printLine('gravity already on — reset to restore.'); return; }
  const targets = [...document.querySelectorAll('.index-row, #paper-panel, .terminal, .fact-rail, .panel-figure, .stack-group')].slice(0, 18);
  if (!targets.length) { printLine('GRAVITY: NOTHING TO DROP.'); return; }
  gravityActive = true;
  document.getElementById('gravity-reset')?.removeAttribute('hidden');
  const items = targets.map((el, i) => {
    const floor = 320 + (i % 6) * 46 + Math.random() * 60;
    gravityState.set(el, { el, y: 0, vy: 0, rot: 0, vr: (Math.random() - 0.5) * 2, floor, bounces: 0 });
    el.style.transition = 'none';
    return gravityState.get(el);
  });
  let last = performance.now();
  const step = (now) => {
    if (!gravityActive) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let moving = false;
    for (const it of items) {
      if (it.bounces >= 3 && Math.abs(it.vy) < 24) {
        it.el.style.transform = `translateY(${it.y}px) rotate(${it.rot}deg)`;
        continue;
      }
      moving = true;
      it.vy += 1900 * dt;
      it.y += it.vy * dt;
      it.rot += it.vr * dt * 8;
      it.rot = Math.max(-8, Math.min(8, it.rot));
      if (it.y >= it.floor) {
        it.y = it.floor;
        it.vy = -it.vy * 0.42;
        it.vr *= 0.5;
        it.bounces += 1;
        if (Math.abs(it.vy) < 28) it.vy = 0;
      }
      it.el.style.transform = `translateY(${it.y}px) rotate(${it.rot}deg)`;
    }
    if (moving) gravityRaf = requestAnimationFrame(step);
  };
  gravityRaf = requestAnimationFrame(step);
  printLine('gravity on. type reset, or press ESC / RESET GRAVITY.');
}
document.getElementById('gravity-reset')?.addEventListener('click', () => {
  gravityReset();
  printLine('gravity reset. everything back where it belongs.');
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && gravityActive) gravityReset();
});

/* barrel roll (A6) */
function barrelRoll() {
  if (reducedMotion) { printLine('ROLL: REFUSED (REDUCED MOTION)'); return; }
  const main = document.querySelector('main');
  if (!main || main.dataset.rolling) return;
  main.dataset.rolling = '1';
  printLine('roll.');
  main.animate(
    [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
    { duration: 4000, easing: 'cubic-bezier(.65,0,.35,1)' },
  ).finished.then(() => { delete main.dataset.rolling; }).catch(() => { delete main.dataset.rolling; });
}

const COMMANDS = ['help', 'work', 'research', 'gsoc', 'contact', 'clear', 'gravity', 'roll', 'sound', 'whoami --field', 'sudo hire-swapnil', 'reset'];
const history = [];
let histIdx = -1;

function runCommand(raw) {
  const cmd = (raw || '').trim().toLowerCase();
  if (!cmd) return;
  printLine(`> ${raw.trim()}`);
  history.unshift(raw.trim());
  if (history.length > 50) history.pop();
  histIdx = -1;
  if (cmd === 'clear') {
    if (termOutput) termOutput.innerHTML = '';
    printLine('> cleared. try help.');
    return;
  }
  if (cmd === 'reset') {
    if (gravityActive) { gravityReset(); printLine('gravity reset.'); }
    else printLine('nothing to reset. gravity is off.');
    return;
  }
  if (cmd === 'help') {
    printLine('commands: help · work · research · gsoc · contact · clear · gravity · roll · sound · whoami --field · sudo hire-swapnil · reset');
    return;
  }
  if (['work', 'research', 'gsoc', 'contact'].includes(cmd)) {
    printLine(`opening #${cmd} …`);
    scrollToId(cmd);
    window.__p3Sound.confirm();
    return;
  }
  if (cmd === 'gravity') { gravityFlip(); return; }
  if (cmd === 'roll') { barrelRoll(); return; }
  if (cmd === 'sound') {
    const on = window.__p3Sound.toggle();
    printLine(`sound: ${on ? 'ON' : 'OFF'}`);
    return;
  }
  if (cmd === 'whoami --field' || cmd === 'whoami') {
    const t = window.__portfolioTier || tier;
    printLine(`swapnil.lohar — solapur, in · field tier: ${t.toUpperCase()} · ${POINTS_LOCAL[t] || 0} points`);
    if (cmd === 'whoami --field') dispatchEvent(new CustomEvent('p3:wordmark'));
    return;
  }
  if (cmd === 'sudo hire-swapnil') {
    printLine('permission granted.');
    printLine('loharswapnil807@gmail.com · github.com/loharswapnil807-source');
    window.__p3Sound.confirm();
    scrollToId('contact');
    return;
  }
  printLine(`unknown command: ${cmd} — try help`);
  window.__p3Sound.error();
}

termForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = termInput.value;
  termInput.value = '';
  runCommand(v);
  termInput.focus();
});
termInput?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (histIdx < history.length - 1) { histIdx += 1; termInput.value = history[histIdx] || ''; }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (histIdx > 0) { histIdx -= 1; termInput.value = history[histIdx] || ''; }
    else { histIdx = -1; termInput.value = ''; }
  } else if (e.key === 'Tab') {
    e.preventDefault();
    const cur = termInput.value.toLowerCase();
    if (!cur) return;
    const matches = COMMANDS.filter((c) => c.startsWith(cur));
    if (matches.length === 1) termInput.value = matches[0];
    else if (matches.length > 1) {
      let prefix = matches[0];
      for (const m of matches) {
        let i = 0;
        while (i < prefix.length && prefix[i] === m[i]) i += 1;
        prefix = prefix.slice(0, i);
      }
      termInput.value = prefix;
      printLine(matches.join(' · '));
    }
  }
});
document.querySelectorAll('.term-buttons button[data-cmd]').forEach((b) => {
  b.addEventListener('click', () => runCommand(b.dataset.cmd));
});

/* terminal intro typing (§3.9): once, skippable, instant under reduced motion */
{
  const lines = termOutput ? [...termOutput.querySelectorAll('.term-line')] : [];
  let skipTyping = false;
  if (termOutput && !reducedMotion && lines.length) {
    const rich = lines.map((l) => !!l.querySelector('a, button'));
    const finals = lines.map((l) => ({ html: l.innerHTML, text: l.textContent }));
    lines.forEach((l, i) => { if (!rich[i]) l.textContent = ''; else l.style.opacity = '0'; });
    const finishAll = () => {
      lines.forEach((l, i) => { l.innerHTML = finals[i].html; l.style.opacity = ''; });
    };
    const termEl = document.getElementById('terminal');
    termEl?.addEventListener('pointerdown', () => { skipTyping = true; }, { once: true });
    new IntersectionObserver((es, ob) => {
      if (!es[0].isIntersecting) return;
      ob.disconnect();
      (async () => {
        for (let i = 0; i < lines.length; i++) {
          if (skipTyping) { finishAll(); return; }
          const line = lines[i];
          if (rich[i]) {
            line.style.opacity = '';
            await new Promise((r) => setTimeout(r, 120));
            continue;
          }
          const text = finals[i].text;
          for (let c = 1; c <= text.length; c++) {
            if (skipTyping) { finishAll(); return; }
            line.textContent = text.slice(0, c);
            await new Promise((r) => setTimeout(r, 28));
          }
        }
      })();
    }, { threshold: 0.3 }).observe(termOutput);
  }
}

/* Konami code -> gravity (A5) */
{
  const SEQ = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let pos = 0;
  addEventListener('keydown', (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === SEQ[pos] ? pos + 1 : (k === SEQ[0] ? 1 : 0);
    if (pos === SEQ.length) { pos = 0; gravityFlip(); }
  });
}

/* evasive HIRE SOMEONE ELSE button (A7): dodges mouse 3x, then surrenders */
{
  const btn = document.getElementById('evasive-button');
  if (btn && !reducedMotion) {
    let dodges = 0;
    let surrendered = false;
    let dodgeX = 0, dodgeY = 0;
    const surrender = () => {
      surrendered = true;
      btn.textContent = 'FINE. HIRE SWAPNIL.';
      btn.style.transform = '';
      dodgeX = 0; dodgeY = 0;
      window.__p3Sound?.confirm();
    };
    btn.addEventListener('pointerenter', (e) => {
      if (surrendered || e.pointerType !== 'mouse') return;
      dodges += 1;
      if (dodges >= 3) { surrender(); return; }
      const r = btn.getBoundingClientRect(); // includes current transform
      const roomR = innerWidth - r.right - 12;
      const roomL = r.left - 12;
      const dir = roomR >= roomL ? 1 : -1;
      const room = dir > 0 ? roomR : roomL;
      if (room < 28) { surrender(); return; } // nowhere to run: concede early
      const mag = Math.min(room, 44 + Math.random() * 64, 120);
      let dy = (Math.random() - 0.5) * 56;
      if (r.top + dy < 76) dy = 76 - r.top;
      if (r.bottom + dy > innerHeight - 8) dy = innerHeight - 8 - r.bottom;
      dodgeX += dir * mag;
      dodgeY += dy;
      btn.style.transition = 'transform .45s cubic-bezier(.22,1,.36,1)';
      btn.style.transform = `translate(${dodgeX}px, ${dodgeY}px)`;
    });
  }
}

/* ---------- console greeting (§3.12, truthful) ---------- */
console.log(
  '%cSL—26\n%cportfolio-3d · field tier: %s · no trackers · view source, steal the system.',
  'color:#3DFF7A;font-weight:bold;font-size:16px',
  'color:#A9BFAE',
  tier.toUpperCase() + (forced ? ' (FORCED)' : ''),
);
