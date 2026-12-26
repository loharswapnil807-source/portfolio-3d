/* boot.js — tier detection (§4.6, conservative by default), poster swap,
   field dynamic import. Phase 0 stub; nav/clock/preloader land in Phase 2. */

export function detectTier() {
  const q = new URLSearchParams(location.search).get('field');
  const forced = q && ['full', 'reduced', 'static'].includes(q) ? q : null;
  if (forced) return { tier: forced, forced: true };
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return { tier: 'static', forced: false, reason: 'reduced-motion' };
  if (navigator.connection && navigator.connection.saveData) {
    return { tier: 'static', forced: false, reason: 'save-data' };
  }
  // Explicit WebGL2 test: Three.js r163+ has no WebGL1 path.
  let webgl2 = false;
  try {
    webgl2 = !!document.createElement('canvas').getContext('webgl2');
  } catch { webgl2 = false; }
  if (!webgl2) return { tier: 'static', forced: false, reason: 'no-webgl2' };
  const finePointer = matchMedia('(pointer: fine)').matches;
  const wide = innerWidth >= 1024;
  const memOk = !('deviceMemory' in navigator) ? false : navigator.deviceMemory >= 4;
  if (finePointer && wide && memOk) return { tier: 'full', forced: false };
  return { tier: 'reduced', forced: false };
}

export const POINTS_BY_TIER = { full: 6000, reduced: 3000, static: 0 };

const { tier, forced } = detectTier();
document.documentElement.dataset.tier = tier;
window.__portfolioTier = tier;
window.__portfolioTierForced = forced;

const bootField = document.getElementById('boot-field');
const frameField = document.getElementById('frame-field');
const points = POINTS_BY_TIER[tier];
const label = tier === 'static'
  ? 'FIELD: POSTER'
  : `FIELD: ${tier.toUpperCase()} · ${points} PTS`;
const shown = forced ? `${label} (FORCED)` : label;
if (bootField) bootField.textContent = `> field: ${tier === 'static' ? 'poster' : `${tier} · ${points} points`}`;
if (frameField) frameField.textContent = shown;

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
        if (frameField) frameField.textContent = 'FIELD: POSTER';
      });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(loadField, { timeout: 1200 });
  else setTimeout(loadField, 300);
}

// Phase 0: release preloader quickly (full choreography in Phase 2).
requestAnimationFrame(() => {
  const pre = document.getElementById('preloader');
  if (pre) pre.classList.add('done');
});
