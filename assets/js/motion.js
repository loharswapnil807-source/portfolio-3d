/* motion.js — GSAP motion layer (Phase 2, §5).
   Reveals, hero glyph-axis entry, mono scramble, nav pill glide + letter
   roll, magnetic primary, cursor annotation ring, section stacking,
   scroll-velocity axis breathing, pointer-proximity glyph weight.
   All animation is transform/opacity/clip-path; height only in Phase 4
   index rows. Reduced-motion / Static tier: instant designed states. */
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tier = window.__portfolioTier || 'static';
const finePointer = matchMedia('(pointer: fine)').matches;
const sound = () => window.__p3Sound;

export function initMotion() {
  if (reducedMotion || tier === 'static') return; // designed instant rendering
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const ready = () => window.__p3Ready === true;
  const onReady = (fn) => {
    if (ready()) fn();
    else addEventListener('p3:ready', fn, { once: true });
  };

  /* ---------- mono scramble-decode (§5.3, labels only) ---------- */
  const CHARSET = '01<>/\\#=+*·—';
  const scramble = (el) => {
    if (!el || el.dataset.scrambled) return;
    el.dataset.scrambled = '1';
    const original = el.textContent;
    el.setAttribute('aria-label', original);
    const totalMs = 480;
    const stepMs = 28;
    const steps = Math.max(6, Math.round(totalMs / stepMs));
    const revealPerStep = original.length / steps;
    let step = 0;
    const tick = () => {
      step += 1;
      const revealed = Math.floor(revealPerStep * step);
      let out = original.slice(0, revealed);
      for (let i = revealed; i < original.length; i++) {
        out += original[i] === ' ' || original[i] === '·' ? original[i] : CHARSET[(Math.random() * CHARSET.length) | 0];
      }
      el.textContent = out;
      if (step < steps) setTimeout(tick, stepMs);
      else el.textContent = original;
    };
    tick();
  };

  /* ---------- hero: glyph split + axis compression (§2.6) ---------- */
  const REST = {
    S: [880, 112], W: [830, 104], A: [860, 110], P: [845, 107],
    N: [855, 109], I: [820, 100], L: [850, 107], O: [875, 112],
    H: [840, 105], R: [835, 103],
  };
  const glyphs = [];
  document.querySelectorAll('.name-word').forEach((word) => {
    const text = word.textContent;
    word.setAttribute('aria-hidden', 'true');
    word.textContent = '';
    [...text].forEach((ch) => {
      const s = document.createElement('span');
      s.className = 'glyph';
      s.textContent = ch;
      const [wght, wdth] = REST[ch] || [850, 108];
      s.dataset.restWght = wght;
      s.dataset.restWdth = wdth;
      s.style.fontVariationSettings = `"wght" 300, "wdth" 70`;
      word.appendChild(s);
      glyphs.push(s);
    });
  });

  const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  // Per-glyph axis tween (each glyph has its own authored rest target).
  const glyphState = glyphs.map(() => ({ wght: 300, wdth: 70 }));
  glyphs.forEach((g, i) => {
    const st = glyphState[i];
    heroTl.to(st, {
      wght: +g.dataset.restWght, wdth: +g.dataset.restWdth,
      duration: 0.9, ease: 'power4.out',
      onUpdate: () => { g.style.fontVariationSettings = `"wght" ${st.wght.toFixed(0)}, "wdth" ${st.wdth.toFixed(1)}`; },
    }, 0);
  });
  heroTl
    .from('.name-line', { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.9, stagger: 0.09 }, 0.05)
    .from('.hero-lead', { y: 24, opacity: 0, duration: 0.7 }, 0.25)
    .from('.hero-actions', { y: 16, opacity: 0, duration: 0.6, stagger: 0.06 }, 0.35)
    .from('.hero-status', { opacity: 0, duration: 0.5 }, 0.5)
    .from('.hero-bottom', { opacity: 0, duration: 0.5 }, 0.55);
  onReady(() => {
    scramble(document.querySelector('.eyebrow'));
    heroTl.play();
  });

  /* pointer-proximity glyph weight (hero only, fine pointer, Full) */
  if (finePointer && tier === 'full' && glyphs.length) {
    const hero = document.getElementById('hero');
    let heroVisible = true;
    let rafPending = false;
    let px = -9999, py = -9999;
    new IntersectionObserver((es) => { heroVisible = es[0].isIntersecting; }, { threshold: 0.1 }).observe(hero);
    hero.addEventListener('pointermove', (e) => {
      px = e.clientX; py = e.clientY;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        if (!heroVisible) return;
        glyphs.forEach((g) => {
          const r = g.getBoundingClientRect();
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          const d = Math.hypot(px - cx, py - cy);
          const t = Math.max(0, 1 - d / 180);
          const q = Math.round(t * 6) / 6; // 7-step quantised
          const base = +g.dataset.restWght;
          g.style.fontVariationSettings = `"wght" ${Math.min(900, base + q * 90)}, "wdth" ${g.dataset.restWdth}`;
        });
      });
    });
    hero.addEventListener('pointerleave', () => {
      glyphs.forEach((g) => { g.style.fontVariationSettings = `"wght" ${g.dataset.restWght}, "wdth" ${g.dataset.restWdth}`; });
    });
  }

  /* ---------- headline reveals (§5.3) ---------- */
  document.querySelectorAll('.headline').forEach((h) => {
    const lines = h.querySelectorAll('.line-inner');
    if (!lines.length) return;
    gsap.from(lines, {
      yPercent: 110, rotate: 1.2, transformOrigin: 'left top',
      duration: 0.85, ease: 'power4.out', stagger: 0.09,
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
      onComplete: () => gsap.set(lines, { clearProps: 'transform' }),
    });
  });
  gsap.utils.toArray('.fact-row, .exp-row').forEach((row) => {
    gsap.from(row, {
      opacity: 0, y: 12, duration: 0.55, ease: 'power4.out',
      scrollTrigger: { trigger: row, start: 'top 88%', once: true },
    });
  });
  const paper = document.getElementById('paper-panel');
  if (paper) {
    const finalRot = innerWidth >= 1024 ? -0.4 : 0;
    gsap.fromTo(paper, { y: 40, rotation: -1.6 }, {
      y: 0, rotation: finalRot, duration: 0.8, ease: 'power4.out',
      scrollTrigger: { trigger: paper, start: 'top 85%', once: true },
      onComplete: () => gsap.set(paper, { clearProps: 'transform' }),
    });
  }

  /* section-index scramble on enter (labels only) */
  document.querySelectorAll('.section-index').forEach((el) => {
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => scramble(el),
    });
  });

  /* ---------- stacking sections (§3.4, desktop only) ---------- */
  const sections = gsap.utils.toArray('.section');
  if (finePointer && innerWidth >= 1024) {
    for (let i = 0; i < sections.length - 1; i++) {
      gsap.to(sections[i], {
        scale: 0.985, opacity: 0.6, transformOrigin: 'center top',
        ease: 'none',
        scrollTrigger: { trigger: sections[i + 1], start: 'top bottom', end: 'top 35%', scrub: true },
      });
    }
  }

  /* ---------- nav pill glide + letter roll (§5.8) ---------- */
  const navLinksWrap = document.querySelector('.nav-links');
  const pill = document.getElementById('nav-pill');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  if (navLinksWrap && pill && navLinks.length) {
    gsap.set(pill, { yPercent: -50 });
    const movePill = (link) => {
      if (!link) { pill.classList.remove('on'); return; }
      const wr = navLinksWrap.getBoundingClientRect();
      const lr = link.getBoundingClientRect();
      pill.classList.add('on');
      gsap.to(pill, { x: lr.left - wr.left, width: lr.width, duration: 0.26, ease: 'power3.inOut', overwrite: 'auto' });
    };
    const activeLink = () => navLinks.find((l) => l.classList.contains('is-active')) || null;
    addEventListener('p3:nav-active', (e) => {
      const id = e.detail?.id;
      const link = navLinks.find((l) => l.dataset.nav === id);
      if (link) movePill(link);
    });
    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => movePill(link));
      link.addEventListener('focus', () => movePill(link));
    });
    navLinksWrap.addEventListener('mouseleave', () => movePill(activeLink()));
    addEventListener('resize', () => movePill(activeLink()));
    requestAnimationFrame(() => movePill(activeLink()));
    // letter roll: duplicate label, per-char stagger on hover/focus
    navLinks.forEach((link) => {
      const text = link.textContent.trim();
      const wrap = document.createElement('span');
      wrap.className = 'roll-wrap';
      wrap.setAttribute('aria-hidden', 'true');
      const col = document.createElement('span');
      col.className = 'roll-col';
      [text, text].forEach((copy, ci) => {
        const row = document.createElement('span');
        row.className = 'roll-row';
        [...copy].forEach((ch) => {
          const s = document.createElement('span');
          s.className = 'roll-char';
          s.style.display = 'inline-block';
          s.textContent = ch === ' ' ? ' ' : ch;
          row.appendChild(s);
        });
        if (ci === 1) row.setAttribute('aria-hidden', 'true');
        col.appendChild(row);
      });
      link.textContent = '';
      link.appendChild(wrap);
      wrap.appendChild(col);
      const rows = col.querySelectorAll('.roll-char');
      const roll = (dir) => {
        gsap.to(col, { yPercent: dir === 'in' ? -50 : 0, duration: 0.24, ease: 'power3.out', overwrite: 'auto' });
        void rows;
      };
      link.addEventListener('mouseenter', () => roll('in'));
      link.addEventListener('focus', () => roll('in'));
      link.addEventListener('mouseleave', () => roll('out'));
      link.addEventListener('blur', () => roll('out'));
    });
  }

  /* ---------- magnetic primary buttons (§5.4, sole elastic use) ---------- */
  if (finePointer) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const relX = (e.clientX - (r.left + r.width / 2)) / r.width;
        const relY = (e.clientY - (r.top + r.height / 2)) / r.height;
        xTo(Math.max(-1, Math.min(1, relX)) * 6);
        yTo(Math.max(-1, Math.min(1, relY)) * 6);
      });
      el.addEventListener('pointerleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.42, ease: 'elastic.out(1, 0.55)', overwrite: 'auto' });
      });
      el.addEventListener('click', () => sound()?.primary());
    });
  }

  /* ---------- cursor annotation ring (§5.8, Full only) ---------- */
  if (finePointer && tier === 'full') {
    const ring = document.getElementById('cursor-ring');
    const label = document.getElementById('cursor-label');
    if (ring && label) {
      let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty, shown = false;
      let typeTimer = null;
      const typeLabel = (text) => {
        if (typeTimer) clearInterval(typeTimer);
        label.textContent = '';
        if (!text) return;
        let i = 0;
        typeTimer = setInterval(() => {
          i += 1;
          label.textContent = text.slice(0, i);
          if (i >= text.length) clearInterval(typeTimer);
        }, 24);
      };
      const loop = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        ring.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
        requestAnimationFrame(loop);
      };
      loop();
      addEventListener('pointermove', (e) => {
        tx = e.clientX; ty = e.clientY;
        if (!shown) { shown = true; ring.classList.add('on'); cx = tx; cy = ty; }
      }, { passive: true });
      const labelFor = (el) => {
        if (el.closest('#copy-email')) return 'COPY';
        if (el.closest('input')) return 'TYPE';
        if (el.closest('.index-row__head')) return 'OPEN';
        return 'OPEN';
      };
      document.addEventListener('pointerover', (e) => {
        const t = e.target.closest('a, button, input');
        if (t) { ring.classList.add('is-open'); typeLabel(labelFor(t)); }
      });
      document.addEventListener('pointerout', (e) => {
        if (e.target.closest('a, button, input')) { ring.classList.remove('is-open'); typeLabel(''); }
      });
      addEventListener('pointerdown', () => ring.classList.add('is-press'), { passive: true });
      addEventListener('pointerup', () => ring.classList.remove('is-press'), { passive: true });
    }
  }

  /* ---------- scroll-velocity axis breathing (§2.6, Full only) ---------- */
  if (tier === 'full') {
    const headlines = [...document.querySelectorAll('main .headline')];
    let lastY = scrollY, lastT = performance.now(), vel = 0, current = null;
    let rafId = null;
    const applyAxis = () => {
      rafId = null;
      if (current) {
        const t = Math.min(1, Math.abs(vel) / 2600);
        const wght = 850 + Math.round(t * 30);
        const wdth = 108 + Math.round(t * 4);
        current.style.fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}`;
      }
      if (Math.abs(vel) > 4) rafId = requestAnimationFrame(applyAxis);
      else if (current) { current.style.fontVariationSettings = ''; current = null; }
    };
    const pickCurrent = () => {
      let best = null, bestD = 1e9;
      headlines.forEach((h) => {
        const r = h.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const d = Math.abs(r.top + r.height / 2 - innerHeight / 2);
        if (d < bestD) { bestD = d; best = h; }
      });
      return best;
    };
    addEventListener('scroll', () => {
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      vel = (scrollY - lastY) / dt * 1000;
      lastY = scrollY; lastT = now;
      if (current && current !== pickCurrent()) current.style.fontVariationSettings = '';
      current = pickCurrent();
      if (!rafId) rafId = requestAnimationFrame(applyAxis);
    }, { passive: true });
  }

  /* ---------- A1: name folds like paper on hero exit (§5.9) ---------- */
  {
    const mm = gsap.matchMedia();
    const fold = (targets) => gsap.to(targets, {
      rotationX: -72, transformOrigin: '50% 0%', stagger: 0.06, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
    });
    mm.add('(min-width: 640px)', () => fold(gsap.utils.toArray('.name-line')));
    mm.add('(max-width: 639px)', () => fold(gsap.utils.toArray('.name-line--2')));
  }

  /* ---------- A2: cursor stamps Paper Fury words (§5.9) ---------- */
  if (finePointer) {
    const trail = document.getElementById('word-trail');
    const WORDS = ['HIT', 'JAB', 'ZIP', 'SNAP', 'FLASH', 'STRIKE', 'COMBO', 'DASH'];
    if (trail) {
      let heroVis = true, workVis = false;
      const watch = (id, set) => {
        const el = document.getElementById(id);
        if (el) new IntersectionObserver((es) => set(es[0].isIntersecting), { threshold: 0.05 }).observe(el);
      };
      watch('hero', (v) => { heroVis = v; });
      watch('work', (v) => { workVis = v; });
      const pool = [];
      let lastX = null, lastY = null, acc = 0;
      const stamp = (x, y) => {
        let slot = pool.find((p) => !p.busy);
        if (!slot) {
          if (pool.length >= 6) return;
          const el = document.createElement('span');
          trail.appendChild(el);
          slot = { el, busy: false };
          pool.push(slot);
        }
        slot.busy = true;
        slot.el.textContent = WORDS[(Math.random() * WORDS.length) | 0];
        slot.el.style.left = `${x + 14}px`;
        slot.el.style.top = `${y - 10}px`;
        gsap.fromTo(slot.el, { opacity: 1, y: 0 }, {
          opacity: 0, y: -14, duration: 0.9, ease: 'power2.out',
          onComplete: () => { slot.busy = false; slot.el.style.opacity = '0'; },
        });
      };
      addEventListener('pointermove', (e) => {
        if (e.target.closest && e.target.closest('input, textarea')) { lastX = e.clientX; lastY = e.clientY; return; }
        if (lastX !== null) {
          acc += Math.hypot(e.clientX - lastX, e.clientY - lastY);
          if (acc >= 140) {
            acc = 0;
            if (heroVis || workVis) stamp(e.clientX, e.clientY);
          }
        }
        lastX = e.clientX; lastY = e.clientY;
      }, { passive: true });
    }
  }

  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
