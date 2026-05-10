/* =====================================================
   PREDICTIVE EARTH — Entropy particles (vanilla port)
   Originally a React component; ported to vanilla JS.
   Order/chaos split: left half = ordered grid, right = chaos.
   Used as ambient bg in the Access Levels section.
   ===================================================== */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const canvas = document.getElementById('entropyBg');
  if (!canvas) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 520;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const particleColor = '#FF6B35';

  class Particle {
    constructor(x, y, order) {
      this.x = x;
      this.y = y;
      this.originalX = x;
      this.originalY = y;
      this.size = 1.4;
      this.order = order;
      this.velocity = {
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
      };
      this.influence = 0;
      this.neighbors = [];
    }

    update() {
      if (this.order) {
        const dx = this.originalX - this.x;
        const dy = this.originalY - this.y;
        const chaosInfluence = { x: 0, y: 0 };
        this.neighbors.forEach((n) => {
          if (!n.order) {
            const distance = Math.hypot(this.x - n.x, this.y - n.y);
            const strength = Math.max(0, 1 - distance / 100);
            chaosInfluence.x += n.velocity.x * strength;
            chaosInfluence.y += n.velocity.y * strength;
            this.influence = Math.max(this.influence, strength);
          }
        });
        this.x += dx * 0.05 * (1 - this.influence) + chaosInfluence.x * this.influence;
        this.y += dy * 0.05 * (1 - this.influence) + chaosInfluence.y * this.influence;
        this.influence *= 0.99;
      } else {
        this.velocity.x += (Math.random() - 0.5) * 0.5;
        this.velocity.y += (Math.random() - 0.5) * 0.5;
        this.velocity.x *= 0.95;
        this.velocity.y *= 0.95;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        if (this.x < size / 2 || this.x > size) this.velocity.x *= -1;
        if (this.y < 0 || this.y > size) this.velocity.y *= -1;
        this.x = Math.max(size / 2, Math.min(size, this.x));
        this.y = Math.max(0, Math.min(size, this.y));
      }
    }

    draw(ctx) {
      const alpha = this.order ? 0.7 - this.influence * 0.4 : 0.7;
      ctx.fillStyle = `${particleColor}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Build particle grid
  const particles = [];
  const gridSize = 22;
  const spacing = size / gridSize;
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const x = spacing * i + spacing / 2;
      const y = spacing * j + spacing / 2;
      const order = x < size / 2;
      particles.push(new Particle(x, y, order));
    }
  }

  function updateNeighbors() {
    particles.forEach((p) => {
      p.neighbors = particles.filter((o) => {
        if (o === p) return false;
        const d = Math.hypot(p.x - o.x, p.y - o.y);
        return d < 100;
      });
    });
  }

  let time = 0;
  let running = false;

  function animate() {
    if (!running) return;
    ctx.clearRect(0, 0, size, size);

    if (time % 30 === 0) updateNeighbors();

    particles.forEach((p) => {
      p.update();
      p.draw(ctx);
      p.neighbors.forEach((n) => {
        const d = Math.hypot(p.x - n.x, p.y - n.y);
        if (d < 50) {
          const a = 0.18 * (1 - d / 50);
          ctx.strokeStyle = `${particleColor}${Math.round(a * 255).toString(16).padStart(2, '0')}`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      });
    });

    // Center divider (subtle)
    ctx.strokeStyle = `${particleColor}33`;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.stroke();

    time++;
    requestAnimationFrame(animate);
  }

  // Only animate when entropy section is visible (perf)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !running) {
            running = true;
            animate();
          } else if (!e.isIntersecting) {
            running = false;
          }
        });
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);
  } else {
    running = true;
    animate();
  }
})();
