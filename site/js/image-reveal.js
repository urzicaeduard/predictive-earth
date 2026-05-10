/* =====================================================
   PREDICTIVE EARTH — Image Reveal (cursor spotlight)
   Vanilla port of the React radial-mask reveal.
   ===================================================== */

(() => {
  'use strict';

  const stage = document.getElementById('lensStage');
  const overlay = document.getElementById('lensOverlay');
  const halo = document.getElementById('lensHalo');
  if (!stage || !overlay) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getValues() {
    const w = window.innerWidth;
    let baseRadius;
    if (w < 768) baseRadius = 70 + (w / 768) * 30;
    else if (w < 1440) baseRadius = 90 + ((w - 768) / (1440 - 768)) * 25;
    else baseRadius = 130 + ((Math.min(w, 2560) - 1440) / (2560 - 1440)) * 30;
    return {
      MAX_RADIUS: Math.round(baseRadius),
      SOFT_EDGE: Math.round(60 * (baseRadius / 100)),
      LERP: 0.18,
      RADIUS_LERP: 0.13,
    };
  }

  let values = getValues();
  let mouse = null;
  let lerped = null;
  let radius = 0;
  let target = 0;
  let hovered = false;
  const isTouch = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;

  function applyMask() {
    if (!lerped || radius < 1) {
      overlay.style.webkitMaskImage = 'none';
      overlay.style.maskImage = 'none';
      if (halo) halo.style.background = '';
      return;
    }
    const { x, y } = lerped;
    const SOFT = values.SOFT_EDGE;
    const m = `radial-gradient(circle ${radius}px at ${x}px ${y}px,
      transparent 0 ${Math.max(0, radius - SOFT - 20)}px,
      rgba(0,0,0,0.10) ${radius - SOFT}px,
      rgba(0,0,0,0.25) ${radius - SOFT / 1.5}px,
      rgba(0,0,0,0.45) ${radius - SOFT / 2}px,
      rgba(0,0,0,0.78) ${radius}px,
      black 100%)`;
    overlay.style.webkitMaskImage = m;
    overlay.style.maskImage = m;

    if (halo) {
      halo.style.background = `radial-gradient(circle ${radius + 30}px at ${x}px ${y}px,
        rgba(255, 107, 53, 0.18) 0,
        rgba(255, 107, 53, 0.08) 60%,
        transparent 100%)`;
    }
  }

  function tick() {
    if (hovered && mouse) {
      if (!lerped) lerped = { x: mouse.x, y: mouse.y };
      else {
        const dx = mouse.x - lerped.x;
        const dy = mouse.y - lerped.y;
        if (Math.hypot(dx, dy) > 0.5) {
          lerped.x += dx * values.LERP;
          lerped.y += dy * values.LERP;
        } else {
          lerped.x = mouse.x;
          lerped.y = mouse.y;
        }
      }
    }
    if (Math.abs(radius - target) > 0.5) {
      radius += (target - radius) * values.RADIUS_LERP;
    } else {
      radius = target;
    }
    applyMask();
    requestAnimationFrame(tick);
  }

  stage.addEventListener('pointerenter', () => {
    if (isTouch || reduceMotion) return;
    hovered = true;
    target = values.MAX_RADIUS;
  });
  stage.addEventListener('pointerleave', () => {
    hovered = false;
    target = 0;
    mouse = null;
    setTimeout(() => { if (!hovered) lerped = null; }, 400);
  });
  stage.addEventListener('pointermove', (e) => {
    if (isTouch) return;
    const rect = stage.getBoundingClientRect();
    mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  });

  // Touch support
  stage.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (!t) return;
    const rect = stage.getBoundingClientRect();
    mouse = { x: t.clientX - rect.left, y: t.clientY - rect.top };
    lerped = mouse;
    hovered = true;
    target = values.MAX_RADIUS;
  }, { passive: true });
  stage.addEventListener('touchend', () => {
    hovered = false;
    target = 0;
    setTimeout(() => { mouse = null; lerped = null; }, 400);
  });

  window.addEventListener('resize', () => { values = getValues(); });

  if (!reduceMotion) requestAnimationFrame(tick);
})();
