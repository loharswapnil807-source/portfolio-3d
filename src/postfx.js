import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// Display-space finishing: a soft vignette and fine animated grain.
// Runs after OutputPass so grain and falloff are perceptually correct.
const FilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: .34 },
    uGrain: { value: .028 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    varying vec2 vUv;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7)) + uTime * 1.7) * 43758.5453);
    }
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float edge = distance(vUv, vec2(0.5));
      color.rgb *= 1.0 - uVignette * smoothstep(0.38, 0.92, edge);
      float grain = (hash(vUv * vec2(1920.0, 1080.0)) - 0.5) * uGrain * (0.4 + 0.6 * smoothstep(0.1, 0.8, edge));
      gl_FragColor = vec4(color.rgb + grain, color.a);
    }
  `,
};

/**
 * HDR bloom chain for the scene: render -> bloom -> tone map -> film finish.
 * The host owns sizing and calls render(time) once per frame.
 */
export function createPostFX(renderer, scene, camera, { strength = .72, radius = .55, threshold = .8 } = {}) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), strength, radius, threshold);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const film = new ShaderPass(FilmShader);
  composer.addPass(film);
  let disposed = false;
  return {
    get bloomStrength() { return bloom.strength; },
    setStrength(value) { if (!disposed && Number.isFinite(value)) bloom.strength = value; },
    render(time = 0) {
      if (disposed) return;
      film.uniforms.uTime.value = time;
      composer.render();
    },
    setSize(width, height, pixelRatio) {
      if (disposed) return;
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      composer.passes.forEach((pass) => pass.dispose?.());
      composer.dispose();
    },
  };
}
