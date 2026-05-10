/* =====================================================
   PREDICTIVE EARTH — Scroll-Stop Frame Sequence
   Hero canvas plays through extracted JPEG frames as user scrolls.
   ===================================================== */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroSection = document.getElementById('hero');
  const canvas = document.getElementById('frameCanvas');
  const loader = document.getElementById('frameLoader');
  const loaderBar = document.getElementById('frameLoaderBar');
  const heroContent = document.getElementById('heroContent');
  const stageBar = document.getElementById('stageBar');
  const stageLabel = document.getElementById('stageLabel');
  const hud = document.getElementById('hud');

  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  const frameCount = parseInt(heroSection.dataset.frames, 10) || 121;
  const framePath = (i) => `assets/frames/frame_${String(i + 1).padStart(4, '0')}.jpg`;
  const images = new Array(frameCount);

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let viewportW = 0, viewportH = 0;
  let currentFrame = -1;
  let loaded = 0;

  // ===== Scroll progress mapping ===== //
  // Stage = the .hero section (300vh tall). Progress = how far we've scrolled
  // through the stage's scrollable range (stage height - viewport height).
  const stageLabels = [
    { p: 0.00, label: 'ACCESS LEVEL 00 · ENTRY POINT' },
    { p: 0.18, label: 'ACCESS LEVEL 01 · OBSERVATION' },
    { p: 0.40, label: 'ACCESS LEVEL 02 · CORRELATION' },
    { p: 0.62, label: 'ACCESS LEVEL 03 · PREDICTION' },
    { p: 0.85, label: 'ACCESS LEVEL 04 · ACTION' },
  ];
  const hudPresets = [
    { p: 0.00, conv: '+91% conviction', hor: 'T-43 days', sig: 'Wheat anomaly · Volgograd' },
    { p: 0.20, conv: '+78% conviction', hor: 'T-19 days', sig: 'Flood signal · Manila Bay' },
    { p: 0.42, conv: '+72% conviction', hor: 'T-22 days', sig: 'Storage anomaly · Cushing' },
    { p: 0.65, conv: '+81% conviction', hor: 'T-12 days', sig: 'Port dwell · Long Beach' },
    { p: 0.88, conv: '+88% conviction', hor: 'T-7 days', sig: 'Vessel anomaly · Hormuz' },
  ];
  let lastLabelIdx = -1;
  let lastHudIdx = -1;

  // ===== Canvas sizing ===== //
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    viewportW = rect.width;
    viewportH = rect.height;
    canvas.width = Math.round(viewportW * dpr);
    canvas.height = Math.round(viewportH * dpr);
    if (currentFrame >= 0) drawFrame(currentFrame, true);
  }

  // ===== Cover-fit drawing ===== //
  function drawFrame(idx, force) {
    if (!force && idx === currentFrame) return;
    const img = images[idx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const canvasRatio = cw / ch;
    const imgRatio = iw / ih;

    let dw, dh, dx, dy;
    if (canvasRatio > imgRatio) {
      // Canvas wider than image — fit width, crop top/bottom
      dw = cw;
      dh = cw / imgRatio;
      dx = 0;
      dy = (ch - dh) / 2;
    } else {
      // Canvas taller — fit height, crop sides
      dh = ch;
      dw = ch * imgRatio;
      dx = (cw - dw) / 2;
      dy = 0;
    }

    ctx.fillStyle = '#0A0B0D';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
    currentFrame = idx;
  }

  // ===== Frame preloader ===== //
  function preload() {
    return new Promise((resolve) => {
      let firstReady = false;
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.decoding = 'async';
        img.loading = i < 8 ? 'eager' : 'auto';
        img.onload = img.onerror = () => {
          loaded++;
          if (loaderBar) loaderBar.style.width = ((loaded / frameCount) * 100).toFixed(1) + '%';
          if (!firstReady && loaded >= 4 && images[0] && images[0].complete) {
            firstReady = true;
            drawFrame(0, true);
          }
          if (loaded >= frameCount) resolve();
        };
        img.src = framePath(i);
        images[i] = img;
      }
    });
  }

  // ===== Stage progress ===== //
  function getStageProgress() {
    const rect = heroSection.getBoundingClientRect();
    const total = heroSection.offsetHeight - window.innerHeight;
    if (total <= 0) return 0;
    const scrolled = -rect.top;
    return Math.max(0, Math.min(1, scrolled / total));
  }

  function updateStageMeta(progress) {
    // Active label
    let labelIdx = 0;
    for (let i = stageLabels.length - 1; i >= 0; i--) {
      if (progress >= stageLabels[i].p) { labelIdx = i; break; }
    }
    if (labelIdx !== lastLabelIdx) {
      lastLabelIdx = labelIdx;
      if (stageLabel) stageLabel.textContent = stageLabels[labelIdx].label;
    }

    // HUD preset
    let hudIdx = 0;
    for (let i = hudPresets.length - 1; i >= 0; i--) {
      if (progress >= hudPresets[i].p) { hudIdx = i; break; }
    }
    if (hudIdx !== lastHudIdx) {
      lastHudIdx = hudIdx;
      const h = hudPresets[hudIdx];
      const c = document.querySelector('[data-hud="conviction"]');
      const o = document.querySelector('[data-hud="horizon"]');
      const s = document.querySelector('[data-hud="signal"]');
      if (c) { c.textContent = h.conv; flashHud(c); }
      if (o) { o.textContent = h.hor; flashHud(o); }
      if (s) { s.textContent = h.sig; flashHud(s); }
    }

    // Bar
    if (stageBar) stageBar.style.transform = `scaleX(${progress})`;

    // Hero content fade out — fade between progress 0.06 and 0.20
    if (heroContent) {
      const fade = Math.max(0, Math.min(1, (progress - 0.06) / 0.14));
      heroContent.style.opacity = String(1 - fade);
      heroContent.style.transform = `translateY(${-30 * fade}px)`;
      heroContent.style.pointerEvents = fade > 0.5 ? 'none' : 'auto';
    }
  }

  function flashHud(el) {
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
  }

  // ===== rAF scroll loop ===== //
  let needsUpdate = true;
  function tick() {
    if (needsUpdate) {
      needsUpdate = false;
      const p = getStageProgress();
      const idx = Math.max(0, Math.min(frameCount - 1, Math.floor(p * (frameCount - 1))));
      drawFrame(idx);
      updateStageMeta(p);
    }
    requestAnimationFrame(tick);
  }

  function onScroll() { needsUpdate = true; }

  // ===== Init ===== //
  function start() {
    resize();
    preload().then(() => {
      if (loader) {
        loader.classList.add('frame-loader--out');
        setTimeout(() => loader.remove(), 700);
      }
    });
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { resize(); needsUpdate = true; });
    requestAnimationFrame(tick);
  }

  if (reduceMotion) {
    // Just show first frame, no scroll-pinned playback
    const img = new Image();
    img.onload = () => {
      images[0] = img;
      resize();
      drawFrame(0, true);
      if (loader) loader.remove();
    };
    img.src = framePath(0);
    if (heroSection) heroSection.style.minHeight = '100vh';
  } else {
    start();
  }
})();
