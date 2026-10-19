// Section-driven atmosphere: fog density and light energy along the journey.
// Pure and deterministic so the render loop can sample it every frame cheaply
// and tests can assert its behavior without a WebGL context.
const KEYS = [
  { fog: .016, rim: 2.5, ambient: 1.5 },
  { fog: .02, rim: 2.9, ambient: 1.35 },
  { fog: .0235, rim: 3.3, ambient: 1.2 },
  { fog: .019, rim: 3.8, ambient: 1.45 },
  { fog: .03, rim: 4.4, ambient: 1.05 },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

/** Interpolated { fog, rim, ambient } for a journey progress value in [0, 4]. */
export function sectionAtmosphere(value, output = {}) {
  const progress = clamp(Number.isFinite(value) ? value : 0, 0, KEYS.length - 1);
  const index = Math.min(KEYS.length - 2, Math.floor(progress));
  const blend = smooth(progress - index);
  const from = KEYS[index];
  const to = KEYS[index + 1];
  output.fog = lerp(from.fog, to.fog, blend);
  output.rim = lerp(from.rim, to.rim, blend);
  output.ambient = lerp(from.ambient, to.ambient, blend);
  return output;
}

/** Exported for tests and tuning; not used by the render loop directly. */
export const ATMOSPHERE_KEYS = KEYS;
