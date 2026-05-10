/* =====================================================
   PREDICTIVE EARTH — Landing Page Interactions
   ===================================================== */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== Smooth-scroll handled by CSS ===== //

  // ===== Nav scroll progress bar =====
  const progress = document.getElementById('navProgress');
  if (progress) {
    const updateProgress = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      progress.style.width = (scrolled * 100).toFixed(2) + '%';
    };
    document.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // ===== Reveal-on-scroll =====
  const revealEls = document.querySelectorAll(
    '.problem .gap-card, .access .level, .verticals .vert, .fusion .fcol, .command .terminal, .cta-form, .h2'
  );
  revealEls.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // ===== Number count-up =====
  const counters = document.querySelectorAll('.num[data-count]');
  const animateCount = (el) => {
    if (reduceMotion) {
      el.textContent = el.dataset.count + (el.dataset.suffix || '');
      return;
    }
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      const value = Math.round(target * eased);
      el.textContent = value.toLocaleString('en-US') + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('en-US') + suffix;
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCount(e.target);
            cio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach(animateCount);
  }

  // ===== Forecast Ticker — periodic refresh of values (mock) =====
  const verbs = ['Conviction', 'Anomaly', 'Risk', 'Stress', 'Drift'];
  const horizons = ['T-3d', 'T-7d', 'T-12d', 'T-19d', 'T-22d', 'T-43d', 'T-58d', 'T-90d'];
  const places = ['Volgograd', 'Manila Bay', 'Long Beach', 'Cushing', 'Cerrado', 'Hormuz', 'Atacama', 'Druzhba', 'Singapore', 'Mumbai'];
  const tags = ['WHEAT', 'FLOOD', 'PORT', 'OIL', 'DROUGHT', 'VESSEL', 'SOLAR', 'GRAIN', 'GAS', 'HEAT'];

  const tickerRail = document.getElementById('tickerRail');
  if (tickerRail && !reduceMotion) {
    setInterval(() => {
      const ticks = tickerRail.querySelectorAll('.tick');
      // Randomly mutate one tick's number to simulate live updates
      const randomTick = ticks[Math.floor(Math.random() * ticks.length)];
      if (randomTick) {
        const tag = tags[Math.floor(Math.random() * tags.length)];
        const place = places[Math.floor(Math.random() * places.length)];
        const conv = Math.floor(50 + Math.random() * 45);
        const horizon = horizons[Math.floor(Math.random() * horizons.length)];
        randomTick.innerHTML = `<b>${tag}</b> ${place} · ${conv}% · ${horizon}`;
      }
    }, 3500);
  }

  // ===== Form submission (concept LP — no backend) =====
  const form = document.getElementById('ctaForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Transmission received ✓';
      btn.disabled = true;
      btn.style.background = 'transparent';
      btn.style.color = 'var(--accent)';
      setTimeout(() => {
        form.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.background = '';
        btn.style.color = '';
      }, 4000);
    });
  }

  // ============================================================
  // CINEMATIC UPGRADES (Codex review additions)
  // ============================================================

  // ----- 1. BOOT SEQUENCE -----
  const boot = document.getElementById('boot');
  const bootLog = document.getElementById('bootLog');
  const bootBar = document.getElementById('bootBar');
  const heroH1 = document.getElementById('heroH1');

  const bootLines = [
    { t: 'INITIALIZING SAT-MESH....................... ', tag: 'ok', val: '5,000 NODES ONLINE' },
    { t: 'FIRECRAWL OPEN-WEB COLLECTOR................ ', tag: 'ok', val: '11.4M SOURCES' },
    { t: 'CORRELATION ENGINE.......................... ', tag: 'ok', val: 'READY' },
    { t: 'FORECAST MODEL.............................. ', tag: 'ok', val: 'ARMED' },
    { t: 'OPERATOR HANDSHAKE.......................... ', tag: 'ok', val: 'AUTHORIZED' },
  ];

  const skipBoot = sessionStorage.getItem('pe_boot_done') === '1' || reduceMotion;

  if (skipBoot && boot) {
    boot.classList.add('boot--out');
    if (heroH1) heroH1.classList.remove('scrambling');
  } else if (boot && bootLog) {
    heroH1?.classList.add('scrambling');

    let idx = 0;
    const total = bootLines.length;
    const lineDelay = 220;

    const tick = () => {
      if (idx < total) {
        const l = bootLines[idx];
        bootLog.innerHTML += `<span class="dim">[${String(idx + 1).padStart(2, '0')}]</span> ${l.t}<span class="ok">${l.val}</span>\n`;
        idx++;
        const pct = (idx / total) * 100;
        if (bootBar) bootBar.style.width = pct + '%';
        setTimeout(tick, lineDelay);
      } else {
        setTimeout(() => {
          boot.classList.add('boot--out');
          sessionStorage.setItem('pe_boot_done', '1');
          scrambleHeroHeadline();
        }, 350);
      }
    };
    setTimeout(tick, 280);
  }

  // ----- 2. HEADLINE SCRAMBLE -----
  function scrambleHeroHeadline() {
    if (!heroH1) return;
    heroH1.classList.remove('scrambling');
    const lines = heroH1.querySelectorAll('.hero__h1-line');
    const chars = '!<>-_\\/[]{}—=+*^?#________';

    lines.forEach((line, lineIdx) => {
      const original = line.textContent;
      const queue = [];
      for (let i = 0; i < original.length; i++) {
        const from = chars[Math.floor(Math.random() * chars.length)];
        const to = original[i];
        const start = Math.floor(Math.random() * 18);
        const end = start + Math.floor(Math.random() * 18) + 8;
        queue.push({ from, to, start, end, char: '' });
      }

      let frame = 0;
      const update = () => {
        let output = '';
        let complete = 0;
        for (let i = 0; i < queue.length; i++) {
          const q = queue[i];
          if (frame >= q.end) {
            complete++;
            output += q.to;
          } else if (frame >= q.start) {
            if (!q.char || Math.random() < 0.28) {
              q.char = chars[Math.floor(Math.random() * chars.length)];
            }
            output += q.char;
          } else {
            output += q.from;
          }
        }
        line.textContent = output;
        if (complete < queue.length) {
          frame++;
          setTimeout(() => requestAnimationFrame(update), 30);
        }
      };
      setTimeout(update, lineIdx * 200);
    });
  }

  // ----- 3. CURSOR RADAR (canvas) -----
  const radar = document.getElementById('radar');
  if (radar && !reduceMotion) {
    const ctx = radar.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, mouseX = 0, mouseY = 0, t = 0;

    const pings = [];
    for (let i = 0; i < 18; i++) {
      pings.push({
        x: Math.random(),
        y: Math.random(),
        phase: Math.random() * Math.PI * 2,
      });
    }

    const resize = () => {
      const rect = radar.getBoundingClientRect();
      w = rect.width; h = rect.height;
      radar.width = w * dpr;
      radar.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mouseX = w * 0.55;
      mouseY = h * 0.5;
    };
    resize();
    window.addEventListener('resize', resize);

    document.querySelector('.hero')?.addEventListener('pointermove', (e) => {
      const rect = radar.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 0.012;

      // Faint horizontal/vertical sweep lines through cursor
      ctx.strokeStyle = 'rgba(255, 107, 53, 0.18)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(0, mouseY); ctx.lineTo(w, mouseY);
      ctx.moveTo(mouseX, 0); ctx.lineTo(mouseX, h);
      ctx.stroke();
      ctx.setLineDash([]);

      // Sweep arc (rotating)
      const sweepRadius = 220;
      const sweepAngle = t % (Math.PI * 2);
      const grad = ctx.createConicGradient
        ? ctx.createConicGradient(sweepAngle, mouseX, mouseY)
        : null;
      if (grad) {
        grad.addColorStop(0.0, 'rgba(255, 107, 53, 0)');
        grad.addColorStop(0.05, 'rgba(255, 107, 53, 0.35)');
        grad.addColorStop(0.18, 'rgba(255, 107, 53, 0)');
        grad.addColorStop(1.0, 'rgba(255, 107, 53, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, sweepRadius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(255, 107, 53, 0.4)';
        ctx.beginPath();
        ctx.moveTo(mouseX, mouseY);
        ctx.lineTo(
          mouseX + Math.cos(sweepAngle) * sweepRadius,
          mouseY + Math.sin(sweepAngle) * sweepRadius
        );
        ctx.stroke();
      }

      // Concentric range rings
      ctx.strokeStyle = 'rgba(255, 107, 53, 0.08)';
      ctx.lineWidth = 1;
      [60, 120, 200].forEach((r) => {
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Pings near cursor
      pings.forEach((p) => {
        const px = p.x * w;
        const py = p.y * h;
        const dist = Math.hypot(px - mouseX, py - mouseY);
        if (dist < 240) {
          const fade = 1 - dist / 240;
          const pulse = (Math.sin(t * 3 + p.phase) + 1) / 2;
          ctx.fillStyle = `rgba(255, 107, 53, ${0.6 * fade * pulse})`;
          ctx.beginPath();
          ctx.arc(px, py, 2 + pulse * 1.5, 0, Math.PI * 2);
          ctx.fill();

          if (dist < 90) {
            ctx.strokeStyle = `rgba(255, 107, 53, ${0.3 * fade})`;
            ctx.beginPath();
            ctx.arc(px, py, 8 + pulse * 6, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(draw);
    };
    draw();
  }

  // ----- 4. CLASSIFIED REDACTION REVEAL -----
  const redactSelectors = [
    '.level__meta',
    '.vert__lead',
    '.cta-form__note',
    '.fcol__credit',
    '.terminal__title',
  ];
  const redactEls = document.querySelectorAll(redactSelectors.join(','));
  redactEls.forEach((el) => el.classList.add('redact', 'text-redact'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const rio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = parseInt(e.target.dataset.redactDelay || '0', 10);
            setTimeout(() => e.target.classList.add('in'), delay);
            rio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    redactEls.forEach((el) => rio.observe(el));
  } else {
    redactEls.forEach((el) => el.classList.add('in'));
  }

  // ----- 5. SATELLITE → ANOMALY BEAMS + HUD updates -----
  const beamSvg = document.getElementById('beams');
  const heroEarth = document.querySelector('.hero__earth');

  const beamTargets = [
    { sel: '.earth__anomaly--1', city: 'Volgograd', tag: 'WHEAT', conf: 91, horizon: 43 },
    { sel: '.earth__anomaly--2', city: 'Manila Bay', tag: 'FLOOD', conf: 81, horizon: 19 },
    { sel: '.earth__anomaly--3', city: 'Cerrado', tag: 'DROUGHT', conf: 64, horizon: 58 },
    { sel: '.earth__anomaly--4', city: 'Hormuz', tag: 'VESSEL', conf: 78, horizon: 7 },
    { sel: '.earth__anomaly--1', city: 'Long Beach', tag: 'PORT', conf: 72, horizon: 12 },
    { sel: '.earth__anomaly--2', city: 'Cushing', tag: 'OIL', conf: 69, horizon: 22 },
  ];
  let beamIdx = 0;

  function fireBeam() {
    if (!beamSvg || !heroEarth) return;
    const sats = document.querySelectorAll('.orbit .satellite');
    if (!sats.length) return;
    const sat = sats[beamIdx % sats.length];
    const target = beamTargets[beamIdx % beamTargets.length];
    beamIdx++;

    const targetEl = document.querySelector(target.sel);
    if (!targetEl) return;

    const earthRect = heroEarth.getBoundingClientRect();
    const satRect = sat.getBoundingClientRect();
    const tgtRect = targetEl.getBoundingClientRect();

    const sx = ((satRect.left + satRect.width / 2) - earthRect.left) / earthRect.width * 600;
    const sy = ((satRect.top + satRect.height / 2) - earthRect.top) / earthRect.height * 600;
    const tx = ((tgtRect.left + tgtRect.width / 2) - earthRect.left) / earthRect.width * 600;
    const ty = ((tgtRect.top + tgtRect.height / 2) - earthRect.top) / earthRect.height * 600;

    if (Number.isNaN(sx) || Number.isNaN(tx)) return;

    const cx = (sx + tx) / 2 + (Math.random() - 0.5) * 60;
    const cy = (sy + ty) / 2 + (Math.random() - 0.5) * 60;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${sx} ${sy} Q ${cx} ${cy} ${tx} ${ty}`);
    path.setAttribute('class', 'beam');

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', tx); dot.setAttribute('cy', ty);
    dot.setAttribute('r', '4');
    dot.setAttribute('class', 'beam-target');
    dot.style.transformBox = 'fill-box';
    dot.style.transformOrigin = 'center';

    beamSvg.appendChild(path);
    beamSvg.appendChild(dot);

    setTimeout(() => { path.remove(); dot.remove(); }, 1700);

    // Update HUD synced
    const hudConv = document.querySelector('[data-hud="conviction"]');
    const hudHor = document.querySelector('[data-hud="horizon"]');
    const hudSig = document.querySelector('[data-hud="signal"]');
    if (hudConv) {
      hudConv.textContent = `+${target.conf}% conviction`;
      hudConv.classList.remove('flash'); void hudConv.offsetWidth; hudConv.classList.add('flash');
    }
    if (hudHor) {
      hudHor.textContent = `T-${target.horizon} days`;
      hudHor.classList.remove('flash'); void hudHor.offsetWidth; hudHor.classList.add('flash');
    }
    if (hudSig) {
      hudSig.textContent = `${target.tag} anomaly · ${target.city}`;
      hudSig.classList.remove('flash'); void hudSig.offsetWidth; hudSig.classList.add('flash');
    }
  }
  if (!reduceMotion) {
    setTimeout(() => {
      fireBeam();
      setInterval(fireBeam, 3400);
    }, skipBoot ? 600 : 2400);
  }

  // ----- 6. ASCII EARTH (toggled on hover) -----
  const ascii = document.getElementById('asciiEarth');
  if (ascii && !reduceMotion) {
    const palette = ' ·:-=+*░▒▓█';
    const COLS = 64, ROWS = 32;
    let phase = 0;

    const renderAscii = () => {
      let out = '';
      const cx = (COLS - 1) / 2;
      const cy = (ROWS - 1) / 2;
      const r = Math.min(cx, cy) - 0.5;

      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const dx = (x - cx) / r;
          const dy = (y - cy) / (r * 0.55);
          const d2 = dx * dx + dy * dy;
          if (d2 > 1) { out += ' '; continue; }
          // sphere shading: brightness based on dot product with light
          const z = Math.sqrt(1 - d2);
          const longitude = Math.atan2(dx, z) + phase;
          const latitude = Math.asin(dy);
          const noise = Math.sin(longitude * 5) * Math.cos(latitude * 4) * 0.5;
          const brightness = z * 0.7 + noise * 0.3;
          const idx = Math.max(0, Math.min(palette.length - 1, Math.floor(brightness * palette.length)));
          out += palette[idx];
        }
        out += '\n';
      }
      ascii.textContent = out;
      phase += 0.04;
    };
    renderAscii();
    setInterval(renderAscii, 140);
  }

  // ----- 7. TERMINAL CLI QUERY PLAYBACK -----
  const cliCmd = document.getElementById('cliCmd');
  const cliOut = document.getElementById('cliOut');
  const terminal = document.querySelector('.terminal');

  const cliQueries = [
    {
      cmd: 'forecast --asset wheat --region volgograd --horizon 43d',
      out: [
        '<span class="out-key">>></span> querying orbital signals (36 spectral bands)......... <span class="out-acc">OK</span>',
        '<span class="out-key">>></span> firecrawl // open-web crawl (govt + regional)......... <span class="out-acc">OK</span>',
        '<span class="out-key">>></span> correlation engine // 11.4M signals................... <span class="out-acc">OK</span>',
        '<span class="out-key">>></span> forecast: <span class="out-acc">+91% conviction</span> · soil moisture drop · biomass anomaly',
        '<span class="out-dim">// ready · alert routed to operator console</span>',
      ],
    },
    {
      cmd: 'expose --flood manila --portfolio assets --window 30d',
      out: [
        '<span class="out-key">>></span> ingesting maritime + meteorological feeds............ <span class="out-acc">OK</span>',
        '<span class="out-key">>></span> matching policy holders against flood basin.......... <span class="out-acc">OK</span>',
        '<span class="out-key">>></span> exposure: <span class="out-acc">12,840 assets</span> · USD <span class="out-val">2.1B</span> · T-19d horizon',
        '<span class="out-dim">// claim surge probability: 81% · re-price triggered</span>',
      ],
    },
  ];

  let cliIdx = 0;
  function typeText(el, text, speed) {
    return new Promise((resolve) => {
      el.textContent = '';
      let i = 0;
      const step = () => {
        if (i >= text.length) return resolve();
        el.textContent += text[i++];
        setTimeout(step, speed);
      };
      step();
    });
  }
  async function streamLines(el, lines, lineDelay) {
    el.innerHTML = '';
    for (const line of lines) {
      const div = document.createElement('div');
      div.innerHTML = line;
      div.style.opacity = '0';
      div.style.transform = 'translateY(4px)';
      div.style.transition = 'opacity 0.3s, transform 0.3s';
      el.appendChild(div);
      requestAnimationFrame(() => {
        div.style.opacity = '1';
        div.style.transform = 'translateY(0)';
      });
      await new Promise((r) => setTimeout(r, lineDelay));
    }
  }
  async function playCli() {
    if (!cliCmd || !cliOut) return;
    while (true) {
      const q = cliQueries[cliIdx % cliQueries.length];
      cliIdx++;
      await typeText(cliCmd, q.cmd, 32);
      await new Promise((r) => setTimeout(r, 350));
      await streamLines(cliOut, q.out, 360);
      await new Promise((r) => setTimeout(r, 4500));
    }
  }
  if (terminal && cliCmd && !reduceMotion) {
    const tio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            playCli();
            tio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    tio.observe(terminal);
  }

  // ----- 8. SCRAMBLE BUTTON HOVER (CTA marquee port) -----
  const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

  function attachScramble(btn) {
    const original = btn.dataset.scramble;
    if (!original) return;
    let scrambling = false;
    let arrow = btn.querySelector('span[aria-hidden="true"]');
    let arrowText = arrow ? arrow.outerHTML : '';
    // Find/cache text node
    btn.dataset.original = original;

    btn.addEventListener('mouseenter', () => {
      if (scrambling || reduceMotion) return;
      scrambling = true;
      let iter = 0;
      const max = original.length;
      const id = setInterval(() => {
        const text = original
          .split('')
          .map((c, i) => (i < iter ? original[i] : scrambleChars[Math.floor(Math.random() * scrambleChars.length)]))
          .join('');
        btn.innerHTML = text + arrowText;
        if (iter >= max) {
          clearInterval(id);
          btn.innerHTML = original + arrowText;
          scrambling = false;
        }
        iter += 1 / 3;
      }, 28);
    });
  }
  document.querySelectorAll('.btn[data-scramble]').forEach(attachScramble);

  // ----- 9. SCROLL-TO-TOP (footer pill button) -----
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  // ===== GSAP scroll-pin for Access Levels (when GSAP loads) =====
  // Light enhancement only — fallback gracefully if GSAP missing.
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle parallax on hero earth
    const earth = document.querySelector('.hero__earth');
    if (earth) {
      gsap.to(earth, {
        y: -80,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }

    // Stagger-in for level cards
    gsap.utils.toArray('.level').forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: i * 0.08,
        scrollTrigger: { trigger: el, start: 'top 85%' },
      });
    });

    // Cell bars animate width on enter
    gsap.utils.toArray('.cell__bar span').forEach((bar) => {
      const finalWidth = bar.style.width;
      bar.style.width = '0%';
      ScrollTrigger.create({
        trigger: bar,
        start: 'top 85%',
        once: true,
        onEnter: () => { bar.style.width = finalWidth; },
      });
    });
  }
})();
