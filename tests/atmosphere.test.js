import test from 'node:test';
import assert from 'node:assert/strict';
import { sectionAtmosphere, ATMOSPHERE_KEYS } from '../src/atmosphere.js';
import { createSiliconWorld } from '../src/silicon-world.js';

const palette = { bg: '#080c0e', accent: '#b8e8ef', highlight: '#e7f7fa', metal: '#52666d' };

test('atmosphere matches its section keys at both endpoints and stays bounded between', () => {
  const start = sectionAtmosphere(0);
  const end = sectionAtmosphere(4);
  assert.equal(start.fog, ATMOSPHERE_KEYS[0].fog);
  assert.equal(start.rim, ATMOSPHERE_KEYS[0].rim);
  assert.equal(start.ambient, ATMOSPHERE_KEYS[0].ambient);
  assert.equal(end.fog, ATMOSPHERE_KEYS[4].fog);
  assert.equal(end.rim, ATMOSPHERE_KEYS[4].rim);
  assert.equal(end.ambient, ATMOSPHERE_KEYS[4].ambient);
  let previous = start;
  for (let step = 1; step <= 400; step += 1) {
    const value = sectionAtmosphere(step / 100);
    assert.ok(value.fog > .014 && value.fog < .032, `fog bounded at ${step / 100}`);
    assert.ok(value.rim > 2 && value.rim < 5, `rim bounded at ${step / 100}`);
    assert.ok(value.ambient > 1 && value.ambient < 1.6, `ambient bounded at ${step / 100}`);
    assert.ok(Math.abs(value.fog - previous.fog) < .0006, 'fog changes smoothly');
    previous = value;
  }
});

test('atmosphere is clamped, finite, and reversible for extreme inputs', () => {
  for (const invalid of [NaN, Infinity, -20]) {
    const value = sectionAtmosphere(invalid);
    assert.ok(Object.values(value).every(Number.isFinite));
    assert.deepEqual(value, sectionAtmosphere(0));
  }
  assert.deepEqual(sectionAtmosphere(20), sectionAtmosphere(4), 'overshoot clamps to the final section');
  const forward = [];
  for (let step = 0; step <= 300; step += 1) forward.push({ ...sectionAtmosphere(step / 75) });
  for (let step = 300; step >= 0; step -= 1) {
    assert.deepEqual(sectionAtmosphere(step / 75), forward[step], `reversible at ${step / 75}`);
  }
  const out = {};
  assert.equal(sectionAtmosphere(1.5, out), out, 'accepts an output object');
});

test('gate rings flare as the camera approaches and settle when it is far', () => {
  const world = createSiliconWorld({ colors: palette, compact: false });
  world.update(1, .016, 40);
  const far = world.gateGlow;
  assert.ok(far >= 0 && far < .05, 'no glow when far from every gate');
  world.update(1, .016, -24);
  const atGate = world.gateGlow;
  assert.ok(atGate > .9, 'gate flares at pass-through');
  world.update(1, .016);
  assert.ok(Number.isFinite(world.gateGlow), 'omitted camera position is safe');
  world.dispose();
});
