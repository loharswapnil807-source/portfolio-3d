/* index-rows.js — expanding numbered project index (§3.5).
   Contract: ol > li > h3 > button[aria-expanded][aria-controls] +
   sibling panel. No nested interactives. Panels ship visible in HTML
   (no-JS readers see everything); JS collapses on boot. One open row
   at a time; hash deep-links (#work/<slug>); arrows/Esc keyboard. */
import gsap from 'gsap';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const rows = [...document.querySelectorAll('.index-row')];
const buttons = rows.map((r) => r.querySelector('.index-row__head button'));
const panels = rows.map((r) => r.querySelector('.index-row__panel'));
const slugs = rows.map((r) => r.id.replace(/^work-/, ''));

let openIndex = -1;

function setColumn(i) {
  dispatchEvent(new CustomEvent('p3:column', { detail: { index: i } }));
}

function openRow(i, { focus = false, hash = true } = {}) {
  if (i === openIndex) return;
  const doOpen = () => {
    openIndex = i;
    const panel = panels[i];
    const btn = buttons[i];
    btn.setAttribute('aria-expanded', 'true');
    rows[i].classList.add('is-open');
    panel.hidden = false;
    if (!reducedMotion) {
      gsap.fromTo(panel, { height: 0, opacity: 0.4 }, {
        height: panel.scrollHeight, opacity: 1, duration: 0.52, ease: 'power3.inOut',
        onComplete: () => {
          panel.style.height = ''; panel.style.opacity = '';
          rows[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        },
      });
    }
    setColumn(i);
    window.__p3Sound?.row(i);
    if (hash) history.pushState(null, '', `#work/${slugs[i]}`);
    if (focus) btn.focus({ preventScroll: true });
  };
  // Sequenced transitions (live-review fix): the previous row finishes
  // closing before the next opens, so rows never overlap mid-animation.
  if (openIndex >= 0 && openIndex !== i) {
    closeRow(openIndex, { instant: reducedMotion, duration: 0.28, hash: false, onDone: doOpen });
  } else {
    doOpen();
  }
}

function closeRow(i, { instant = false, hash = true, duration = 0.52, onDone = null } = {}) {
  const panel = panels[i];
  const btn = buttons[i];
  btn.setAttribute('aria-expanded', 'false');
  rows[i].classList.remove('is-open');
  if (openIndex === i) openIndex = -1;
  const finish = () => { panel.hidden = true; panel.style.height = ''; panel.style.opacity = ''; if (onDone) onDone(); };
  if (instant || reducedMotion) {
    finish();
  } else {
    gsap.to(panel, {
      height: 0, opacity: 0.4, duration, ease: 'power3.inOut',
      onComplete: finish,
    });
  }
  if (openIndex === -1 && !onDone) setColumn(-1);
  if (hash) history.replaceState(null, '', '#work');
}

function closeAll() {
  rows.forEach((_, i) => {
    buttons[i].setAttribute('aria-expanded', 'false');
    rows[i].classList.remove('is-open');
    panels[i].hidden = true;
    panels[i].style.height = '';
  });
  openIndex = -1;
  setColumn(-1);
}

// Preload panel images before expand completes (item 13).
{
  const workEl = document.getElementById('work');
  if (workEl) {
    new IntersectionObserver((es, ob) => {
      if (!es[0].isIntersecting) return;
      ob.disconnect();
      document.querySelectorAll('.panel-figure img').forEach((img) => {
        img.loading = 'eager';
        if (img.decode) img.decode().catch(() => {});
      });
    }, { rootMargin: '600px' }).observe(workEl);
  }
}

// Boot: collapse everything except a deep-linked row.
function rowFromHash() {
  const m = location.hash.match(/^#work\/(.+)$/);
  if (!m) return -1;
  return slugs.indexOf(decodeURIComponent(m[1]));
}
closeAll();
{
  const start = rowFromHash();
  if (start >= 0) {
    // open instantly (no animation) so deep link lands settled
    openIndex = start;
    buttons[start].setAttribute('aria-expanded', 'true');
    rows[start].classList.add('is-open');
    panels[start].hidden = false;
    setColumn(start);
  }
}

buttons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    if (openIndex === i) closeRow(i);
    else openRow(i);
  });
  btn.addEventListener('mouseenter', () => { if (openIndex !== i) setColumn(i); });
  btn.addEventListener('focus', () => { if (openIndex !== i) setColumn(i); });
  btn.addEventListener('mouseleave', () => { if (openIndex === -1) setColumn(-1); });
  btn.addEventListener('keydown', (e) => {
    const last = buttons.length - 1;
    if (e.key === 'ArrowDown') { e.preventDefault(); buttons[Math.min(last, i + 1)].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); buttons[Math.max(0, i - 1)].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); buttons[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); buttons[last].focus(); }
  });
});

document.getElementById('work')?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && openIndex >= 0) {
    const i = openIndex;
    closeRow(i);
    buttons[i].focus();
  }
});

addEventListener('popstate', () => {
  const i = rowFromHash();
  if (i >= 0) openRow(i, { hash: false });
  else if (openIndex >= 0) closeRow(openIndex, { hash: false });
});

/* ---------- cursor-following thumbnail (§3.5, desktop enhancement) ---------- */
if (finePointer && !reducedMotion) {
  const thumb = document.createElement('img');
  thumb.className = 'row-thumb';
  thumb.alt = '';
  thumb.setAttribute('aria-hidden', 'true');
  document.body.appendChild(thumb);
  let tx = 0, ty = 0, cx = 0, cy = 0, lastX = 0, shown = false, rafOn = false;
  const loop = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    const vel = Math.max(-4, Math.min(4, (tx - lastX) * 0.02));
    lastX = tx;
    thumb.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -130%) rotate(${vel}deg) scale(1)`;
    if (shown) requestAnimationFrame(loop);
    else rafOn = false;
  };
  const showFor = (row, x, y) => {
    const img = row.querySelector('.panel-figure img');
    if (!img) return;
    const src = img.currentSrc || img.src;
    if (thumb.getAttribute('src') !== src) thumb.src = src;
    tx = x; ty = y;
    if (!shown) { cx = x; cy = y; }
    shown = true;
    thumb.classList.add('on');
    if (!rafOn) { rafOn = true; requestAnimationFrame(loop); }
  };
  const hide = () => { shown = false; thumb.classList.remove('on'); };
  rows.forEach((row) => {
    const head = row.querySelector('.index-row__head button');
    head.addEventListener('pointermove', (e) => showFor(row, e.clientX, e.clientY));
    head.addEventListener('pointerleave', hide);
    head.addEventListener('focus', () => {
      const r = head.getBoundingClientRect();
      showFor(row, r.left + r.width * 0.7, r.top + r.height / 2);
    });
    head.addEventListener('blur', hide);
  });
  addEventListener('scroll', hide, { passive: true });
}
