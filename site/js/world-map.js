/* =====================================================
   PREDICTIVE EARTH — World Network (vanilla port)
   Originally a React/Aceternity component using `dotted-map` + framer-motion.
   Vanilla port: dynamic ESM import of dotted-map for the dotted world bg,
   then animated SVG curves between forecast nodes.
   ===================================================== */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mapEl = document.getElementById('worldMap');
  const pathsSvg = document.getElementById('worldPaths');
  if (!mapEl || !pathsSvg) return;

  // Forecast node pairs (lat/lng → projected onto 800×400 viewBox)
  const dots = [
    { start: { lat: 48.7,  lng: 44.5,    label: 'Volgograd' }, end: { lat: 51.5,  lng: -0.1,   label: 'London' } },
    { start: { lat: -15.7, lng: -47.8,   label: 'Brasilia'  }, end: { lat: 28.6,  lng: 77.2,   label: 'New Delhi' } },
    { start: { lat: 26.5,  lng: 56.2,    label: 'Hormuz'    }, end: { lat: 1.3,   lng: 103.8,  label: 'Singapore' } },
    { start: { lat: 35.9,  lng: -96.7,   label: 'Cushing'   }, end: { lat: 29.7,  lng: -95.4,  label: 'Houston' } },
    { start: { lat: -23.5, lng: -68.2,   label: 'Atacama'   }, end: { lat: 38.7,  lng: -9.1,   label: 'Lisbon' } },
    { start: { lat: 37.8,  lng: -122.4,  label: 'San Francisco' }, end: { lat: 35.7, lng: 139.7, label: 'Tokyo' } },
  ];

  const projectPoint = (lat, lng) => ({
    x: (lng + 180) * (800 / 360),
    y: (90 - lat) * (400 / 180),
  });

  const curvedPath = (s, e) => {
    const midX = (s.x + e.x) / 2;
    const midY = Math.min(s.y, e.y) - 50;
    return `M ${s.x} ${s.y} Q ${midX} ${midY} ${e.x} ${e.y}`;
  };

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function buildPaths() {
    dots.forEach((d, i) => {
      const s = projectPoint(d.start.lat, d.start.lng);
      const e = projectPoint(d.end.lat, d.end.lng);
      const pathD = curvedPath(s, e);

      // Curved path
      const pathEl = document.createElementNS(SVG_NS, 'path');
      pathEl.setAttribute('d', pathD);
      pathEl.setAttribute('fill', 'none');
      pathEl.setAttribute('stroke', 'url(#worldPathGrad)');
      pathEl.setAttribute('stroke-width', '1.4');
      pathEl.setAttribute('stroke-linecap', 'round');
      pathEl.setAttribute('class', 'world-path');
      pathEl.style.setProperty('--delay', `${i * 0.45}s`);
      pathsSvg.appendChild(pathEl);

      // Start node
      [
        { cx: s.x, cy: s.y, label: d.start.label },
        { cx: e.x, cy: e.y, label: d.end.label },
      ].forEach((p, j) => {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('class', 'world-node');

        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', p.cx);
        dot.setAttribute('cy', p.cy);
        dot.setAttribute('r', '3');
        dot.setAttribute('fill', '#FF6B35');
        dot.setAttribute('filter', 'url(#worldGlow)');

        const ring = document.createElementNS(SVG_NS, 'circle');
        ring.setAttribute('cx', p.cx);
        ring.setAttribute('cy', p.cy);
        ring.setAttribute('r', '3');
        ring.setAttribute('fill', '#FF6B35');
        ring.setAttribute('opacity', '0.5');

        const animR = document.createElementNS(SVG_NS, 'animate');
        animR.setAttribute('attributeName', 'r');
        animR.setAttribute('from', '3'); animR.setAttribute('to', '13');
        animR.setAttribute('dur', '2.4s'); animR.setAttribute('begin', `${j * 0.5 + i * 0.2}s`);
        animR.setAttribute('repeatCount', 'indefinite');
        const animO = document.createElementNS(SVG_NS, 'animate');
        animO.setAttribute('attributeName', 'opacity');
        animO.setAttribute('from', '0.55'); animO.setAttribute('to', '0');
        animO.setAttribute('dur', '2.4s'); animO.setAttribute('begin', `${j * 0.5 + i * 0.2}s`);
        animO.setAttribute('repeatCount', 'indefinite');
        ring.appendChild(animR);
        ring.appendChild(animO);

        g.appendChild(ring);
        g.appendChild(dot);

        // Label
        const fo = document.createElementNS(SVG_NS, 'foreignObject');
        fo.setAttribute('x', p.cx - 50);
        fo.setAttribute('y', p.cy - 32);
        fo.setAttribute('width', 100);
        fo.setAttribute('height', 24);
        fo.innerHTML = `<div xmlns="http://www.w3.org/1999/xhtml" class="world-label">${p.label}</div>`;
        g.appendChild(fo);

        pathsSvg.appendChild(g);
      });
    });

    // Animate path stroke draw-in (pathLength 0 → 1) using stroke-dasharray
    pathsSvg.querySelectorAll('.world-path').forEach((path) => {
      try {
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        path.style.animation = `worldDraw 4.5s cubic-bezier(0.7, 0, 0.3, 1) var(--delay) infinite`;
      } catch (e) { /* getTotalLength may fail before layout */ }
    });
  }

  // Try to load dotted-map via ESM CDN; fall back to a starfield background if it fails.
  async function loadDottedMap() {
    try {
      const mod = await import('https://esm.sh/dotted-map@2.2.3');
      const DottedMap = mod.default || mod.DottedMap;
      const map = new DottedMap({ height: 60, grid: 'diagonal' });
      const svg = map.getSVG({
        radius: 0.32,
        color: 'rgba(155, 151, 162, 0.5)',
        shape: 'circle',
        backgroundColor: 'transparent',
      });
      mapEl.innerHTML = svg;
      mapEl.classList.add('world__map--ready');
    } catch (err) {
      // Fallback: stylized starfield grid via CSS (already rendered via class fallback)
      mapEl.classList.add('world__map--fallback');
    }
  }

  // Init
  loadDottedMap();
  buildPaths();
})();
