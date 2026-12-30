/* sections3.js — FIXES-3 behaviours + FIXES-4 pinned work gallery. */
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* Item 2 spotlight */
if (finePointer) { // glow spotlight: pointer-driven feedback, tier/reduced independent (FIXES-5)
  document.querySelectorAll('.info-row').forEach((row) => {
    let rect = null, raf = 0, px = 0, py = 0;
    const setVars = () => { raf = 0; row.style.setProperty('--mx', `${px.toFixed(0)}px`); row.style.setProperty('--my', `${py.toFixed(0)}px`); };
    row.addEventListener('pointerenter', (e) => { rect = row.getBoundingClientRect(); px = e.clientX - rect.left; py = e.clientY - rect.top; if (!raf) raf = requestAnimationFrame(setVars); });
    row.addEventListener('pointermove', (e) => {
      if (!rect) rect = row.getBoundingClientRect();
      px = e.clientX - rect.left; py = e.clientY - rect.top;
      if (!raf) raf = requestAnimationFrame(setVars);
    });
    row.addEventListener('pointerleave', () => { rect = null; });
  });
}

/* Item 5 readout: real IST clock/viewport/tier */
{
  const clock = document.getElementById('stack-clock');
  const vwEl = document.getElementById('stack-vw');
  const tierEl = document.getElementById('stack-tier');
  if (clock && vwEl && tierEl) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 1000);
    tierEl.textContent = (document.documentElement.dataset.tier || window.__portfolioTier || '').toUpperCase();
    const setVW = () => { vwEl.textContent = String(innerWidth); };
    setVW(); addEventListener('resize', setVW, { passive: true });
  }
}

/* Item 4 research sheets */
document.querySelectorAll('.research-entry').forEach((entry) => {
  let openT = 0, closeT = 0;
  const openNow = () => { clearTimeout(closeT); entry.classList.add('is-open'); };
  const scheduleOpen = () => {
    clearTimeout(closeT);
    if (entry.classList.contains('is-open')) return;
    clearTimeout(openT); openT = setTimeout(openNow, 100); // <=120ms open delay
  };
  const scheduleClose = () => {
    clearTimeout(openT); clearTimeout(closeT);
    closeT = setTimeout(() => entry.classList.remove('is-open'), 120); // <=150ms close delay
  };
  entry.addEventListener('pointerenter', scheduleOpen);
  entry.addEventListener('pointerleave', scheduleClose);
  entry.addEventListener('focusin', openNow);
  entry.addEventListener('focusout', (e) => { if (!entry.contains(e.relatedTarget)) scheduleClose(); });
  entry.addEventListener('click', (e) => {
    if (e.target.closest('a')) return; // download links always follow
    if (matchMedia('(hover: none)').matches) entry.classList.toggle('is-open');
  });
});
addEventListener('pointerdown', (e) => {
  if (!e.target.closest || e.target.closest('.research-entry')) return;
  document.querySelectorAll('.research-entry.is-open').forEach((el) => el.classList.remove('is-open'));
});

/* Item 3 gallery */
const track = document.getElementById('gallery-track');
if (track) {
  const panels = [...track.querySelectorAll('.gallery-panel')];
  const opens = panels.map((p) => p.querySelector('.gallery-open'));
  const details = [...document.querySelectorAll('.work-detail-panel')];
  const counter = document.getElementById('gallery-counter');
  const fill = document.getElementById('gallery-progress-fill');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const slugs = panels.map((p) => p.dataset.slug);
  const list = track.querySelector('.gallery-list');
  let active = -1, suppressClick = false, settleT = 0, progRaf = 0;
  // Pinned mode (desktop): vertical scroll drives the track via transform.
  const pinMQ = matchMedia('(min-width: 1024px)');
  let pinnedMode = false, workST = null, travelNow = 0;
  const travelMax = () => { const last = panels[panels.length - 1]; return Math.max(0, last.offsetLeft + last.offsetWidth - track.clientWidth); };
  const currentPos = () => (pinnedMode ? travelNow : track.scrollLeft);
  function applyTravel(px) { travelNow = px; list.style.transform = `translate3d(${-px}px,0,0)`; }

  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const nearest = () => {
    const pos = currentPos();
    let best = 0, bd = Infinity;
    panels.forEach((p, i) => { const d = Math.abs(p.offsetLeft - pos); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  function paint(i) {
    counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
    prevBtn.disabled = i <= 0;
    nextBtn.disabled = i >= panels.length - 1;
    prevBtn.setAttribute('aria-label', i <= 0 ? 'Previous project (none — first project)' : 'Previous project');
    nextBtn.setAttribute('aria-label', i >= panels.length - 1 ? 'Next project (none — last project)' : 'Next project');
    const ms = pinnedMode ? travelMax() : maxScroll();
    fill.style.width = `${ms > 0 ? (currentPos() / ms) * 100 : ((i + 1) / panels.length) * 100}%`;
  }
  function activate(i, hashMode = 'replace') {
    if (i === active) return;
    active = i;
    panels.forEach((p, j) => p.classList.toggle('is-active', j === i));
    details.forEach((d) => { d.hidden = d.dataset.slug !== slugs[i]; });
    opens.forEach((b, j) => { if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    paint(i);
    dispatchEvent(new CustomEvent('p3:column', { detail: { index: i } }));
    window.__p3Sound?.row?.(i);
    if (hashMode === 'push') history.pushState(null, '', `#work/${slugs[i]}`);
    else if (hashMode === 'replace' && (!location.hash || location.hash.startsWith('#work'))) history.replaceState(null, '', `#work/${slugs[i]}`);
  }
  function goTo(i, instant = false) {
    const t = Math.min(panels.length - 1, Math.max(0, i));
    if (pinnedMode && workST) { // travel to the panel's pin position; scrub drives the track
      const max = travelMax();
      const frac = max > 0 ? Math.min(panels[t].offsetLeft, max) / max : 0;
      window.scrollTo({ top: workST.start + frac * (workST.end - workST.start), behavior: instant || reduced ? 'auto' : 'smooth' });
      return;
    }
    track.scrollTo({ left: panels[t].offsetLeft, behavior: instant || reduced ? 'auto' : 'smooth' });
  }
  function stepTo(i) { const t = Math.min(panels.length - 1, Math.max(0, i)); activate(t, 'replace'); goTo(t); }

  opens.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (suppressClick) { suppressClick = false; return; }
      activate(i, 'push'); goTo(i);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); const n = Math.min(panels.length - 1, i + 1); stepTo(n); opens[n].focus({ preventScroll: true }); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); const n = Math.max(0, i - 1); stepTo(n); opens[n].focus({ preventScroll: true }); }
      else if (e.key === 'Home') { e.preventDefault(); stepTo(0); opens[0].focus({ preventScroll: true }); }
      else if (e.key === 'End') { e.preventDefault(); stepTo(panels.length - 1); opens[panels.length - 1].focus({ preventScroll: true }); }
    });
  });
  prevBtn.addEventListener('click', () => stepTo(active - 1));
  nextBtn.addEventListener('click', () => stepTo(active + 1));
  track.addEventListener('keydown', (e) => {
    const moves = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: panels.length - 1 };
    if (e.key in moves) { e.preventDefault(); stepTo(moves[e.key]); }
  });

  // Drag scroll (mouse/pen); touch uses native swipe; >6px drags suppress click
  let drag = null;
  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (pinnedMode || e.pointerType === 'touch' || (e.button !== undefined && e.button !== 0)) return;
    drag = { x: e.clientX, sl: track.scrollLeft, moved: 0 };
    track.classList.add('is-dragging');
  });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    track.scrollLeft = drag.sl - dx;
  }, { passive: true });
  const endDrag = () => {
    if (!drag) return;
    if (drag.moved > 6) suppressClick = true;
    drag = null; track.classList.remove('is-dragging');
  };
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  track.addEventListener('scroll', () => {
    if (pinnedMode) return; // pinned travel syncs via ScrollTrigger onUpdate
    if (!progRaf) progRaf = requestAnimationFrame(() => { progRaf = 0; paint(nearest()); });
    clearTimeout(settleT);
    settleT = setTimeout(() => { const i = nearest(); if (i !== active) activate(i, 'replace'); }, reduced ? 60 : 140);
  }, { passive: true });
  addEventListener('resize', () => paint(active < 0 ? 0 : active), { passive: true });

  function syncFromHash(scrollSection) {
    const byId = panels.findIndex((p) => p.id === location.hash.slice(1));
    if (byId >= 0) { goTo(byId, true); activate(byId, null); return; }
    const m = location.hash.match(/^#work\/(.+)$/);
    const i = m ? slugs.indexOf(decodeURIComponent(m[1])) : -1;
    if (i < 0) return;
    if (scrollSection) document.getElementById('work')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    goTo(i, true); activate(i, null);
  }
  addEventListener('hashchange', () => syncFromHash(true));
  addEventListener('popstate', () => syncFromHash(false));

  // Pinned travel: vertical scroll scrubs the track transform (desktop only).
  function setupPin() {
    if (workST) { workST.kill(); workST = null; }
    pinnedMode = pinMQ.matches; // width-gated only (FIXES-5: pin must work on owner machine)
    track.classList.toggle('is-pinned', pinnedMode);
    if (!pinnedMode) { list.style.transform = ''; travelNow = 0; paint(active < 0 ? 0 : active); return; }
    applyTravel(Math.min(panels[Math.max(0, active)].offsetLeft, travelMax()));
    workST = ScrollTrigger.create({
      trigger: '#work-gallery-stage', start: 'top 96px', end: () => '+=' + travelMax(),
      pin: '#work-gallery-stage', pinType: 'transform', scrub: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (self) => {
        applyTravel(self.progress * travelMax());
        const i = nearest(); paint(i);
        clearTimeout(settleT);
        settleT = setTimeout(() => { if (i !== active) activate(i, 'replace'); }, 140);
      },
      onRefresh: () => paint(active < 0 ? 0 : active),
    });
    ScrollTrigger.refresh();
  }
  if (pinMQ.addEventListener) pinMQ.addEventListener('change', setupPin); else pinMQ.addListener(setupPin);
  setupPin();
  addEventListener('load', () => ScrollTrigger.refresh());

  // Boot: deep-linked panel instant + settled, otherwise panel 1 active.
  const startM = location.hash.match(/^#work\/(.+)$/);
  const start = startM ? slugs.indexOf(decodeURIComponent(startM[1])) : -1;
  if (start >= 0) { goTo(start, true); activate(start, null); }
  else activate(0, null);
}

/* Magnetic buttons (FIXES-5 Item 2): vanilla rAF pull, pointer devices only. */
if (finePointer) {
  document.querySelectorAll('.magnetic').forEach((el) => {
    let raf = 0, tx = 0, ty = 0;
    const apply = () => { raf = 0; el.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`; };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    el.addEventListener('pointerenter', () => { el.style.transition = 'transform .12s cubic-bezier(.22,1,.36,1)'; });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2))) * 6;
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2))) * 4;
      queue();
    });
    el.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      el.style.transition = 'transform .45s cubic-bezier(.22,1,.36,1)';
      queue();
      setTimeout(() => { el.style.transition = ''; }, 480);
    });
    el.addEventListener('click', () => window.__p3Sound?.primary());
  });
}

/* GSoC seal-and-peel (FIXES-5 Item 4): computed diagonal X, scroll-scrub */
{
  const gsocEl = document.getElementById('gsoc');
  const straps = gsocEl ? gsocEl.querySelectorAll('.tape-strap') : [];
  if (gsocEl && straps.length) {
    const setAngle = () => {
      const a = Math.atan2(gsocEl.clientHeight, gsocEl.clientWidth) * 180 / Math.PI;
      gsocEl.style.setProperty('--tape-angle', `${a.toFixed(2)}deg`);
    };
    setAngle();
    addEventListener('resize', setAngle, { passive: true });
    const mm = gsap.matchMedia();
    mm.add('(min-width: 640px)', () => {
      if (location.hash === '#gsoc') { // hash landing stays settled/open
        gsap.set(straps, { clipPath: 'inset(0% 50% 0% 50%)' });
        return;
      }
      gsap.set(straps, { clipPath: 'inset(0% 0% 0% 0%)' });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: gsocEl, start: 'top 72px', end: '+=50%', pin: true, pinType: 'transform', scrub: true, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(straps[0], { clipPath: 'inset(0% 50% 0% 50%)', ease: 'none' }, 0)
        .to(straps[1], { clipPath: 'inset(0% 50% 0% 50%)', ease: 'none' }, 0);
      return () => gsap.set(straps, { clearProps: 'clipPath' });
    });
  }
}
