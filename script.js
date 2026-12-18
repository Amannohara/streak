/* ============================
   AMAN KUMAR PORTFOLIO — script.js
   ============================ */

'use strict';

// ============================
// PAGE LOADER
// ============================
(function initLoader() {
  const loader    = document.getElementById('loader');
  const progress  = document.getElementById('loaderProgress');
  const loaderTxt = document.getElementById('loaderText');
  const stages    = [
    { pct: 20,  text: 'Loading assets...' },
    { pct: 45,  text: 'Compiling shaders...' },
    { pct: 70,  text: 'Initializing UI...' },
    { pct: 90,  text: 'Almost there...' },
    { pct: 100, text: 'Ready.' },
  ];

  document.body.classList.add('loading');

  let i = 0;
  const run = () => {
    if (i >= stages.length) {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        triggerHeroReveal();
      }, 400);
      return;
    }
    const { pct, text } = stages[i++];
    progress.style.width = pct + '%';
    loaderTxt.textContent = text;
    setTimeout(run, 300 + Math.random() * 200);
  };
  setTimeout(run, 300);
})();

// ============================
// HERO REVEAL AFTER LOAD
// ============================
function triggerHeroReveal() {
  const heroEls = document.querySelectorAll('.hero .reveal-fade');
  heroEls.forEach((el, idx) => {
    setTimeout(() => el.classList.add('visible'), idx * 160);
  });
}

// ============================
// CUSTOM CURSOR
// ============================
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  const lerp = (a, b, n) => a + (b - a) * n;
  (function animateRing() {
    rx = lerp(rx, mx, 0.12);
    ry = lerp(ry, my, 0.12);
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  const hoverTargets = document.querySelectorAll(
    'a, button, .magnetic, .tilt-card, .skill-category, .project-card'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();

// ============================
// SCROLL PROGRESS BAR
// ============================
(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  const update = () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((scrolled / total) * 100) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
})();

// ============================
// NAV: SCROLL STATE & ACTIVE LINKS
// ============================
(function initNav() {
  const nav   = document.getElementById('nav');
  const links = document.querySelectorAll('.nav-link');
  const sects = document.querySelectorAll('section[id]');

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);

    let current = '';
    sects.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ============================
// HAMBURGER / MOBILE MENU
// ============================
(function initMobileMenu() {
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const mobs = document.querySelectorAll('.mob-link');

  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    menu.classList.toggle('open');
  });
  mobs.forEach(l => l.addEventListener('click', () => {
    ham.classList.remove('open');
    menu.classList.remove('open');
  }));
})();

// ============================
// HERO CANVAS — PARTICLES
// ============================
(function initParticles() {
  const canvas  = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  let W, H, particles = [];

  const resize = () => {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.a  = Math.random() * 0.5 + 0.1;
      this.col = Math.random() > 0.5 ? '0,212,255' : '155,93,229';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.col},${this.a})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  // connections
  const drawConnections = () => {
    const maxDist = 100;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - dist / maxDist) * 0.12;
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  };

  (function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  })();
})();

// ============================
// TYPING EFFECT
// ============================
(function initTyping() {
  const el   = document.getElementById('typingText');
  if (!el) return;
  const words = [
    'Full Stack Developer',
    'Competitive Programmer',
    'DSA Enthusiast',
    'Problem Solver',
    'ML Explorer',
  ];
  let wi = 0, ci = 0, deleting = false;

  const type = () => {
    const word    = words[wi];
    const current = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    el.textContent = current;

    let delay = deleting ? 60 : 90;

    if (!deleting && ci > word.length) {
      deleting = true; delay = 1800;
    } else if (deleting && ci < 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
      ci = 0; delay = 400;
    }
    setTimeout(type, delay);
  };
  setTimeout(type, 1800);
})();

// ============================
// INTERSECTION OBSERVER — REVEALS
// ============================
(function initReveal() {
  const els = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-fade'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = parseInt(el.getAttribute('data-delay') || 0);
        setTimeout(() => el.classList.add('visible'), delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
})();

// ============================
// ANIMATED COUNTERS
// ============================
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1800;
    const start    = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const prog    = Math.min(elapsed / duration, 1);
      const eased   = 1 - Math.pow(1 - prog, 3);
      el.textContent = Math.floor(eased * target);
      if (prog < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// ============================
// SKILL BAR ANIMATIONS
// ============================
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill[data-w]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.getAttribute('data-w') + '%';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(b => observer.observe(b));
})();

// ============================
// ACHIEVEMENT RATING BARS
// ============================
(function initAchBars() {
  const bars = document.querySelectorAll('.ach-rating-fill[data-w]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.width = e.target.getAttribute('data-w') + '%';
        }, 300);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(b => observer.observe(b));
})();

// ============================
// 3D TILT EFFECT ON PROJECT CARDS
// ============================
(function initTilt() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = e.clientX - cx;
      const dy     = e.clientY - cy;
      const maxTilt = 10;
      const rx     = (-dy / (rect.height / 2)) * maxTilt;
      const ry     = (dx  / (rect.width  / 2)) * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;

      // Move glow
      const glow = card.querySelector('.project-glow');
      if (glow) {
        const gx = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
        const gy = ((e.clientY - rect.top ) / rect.height * 100).toFixed(1);
        glow.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(0,212,255,0.12), transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glow = card.querySelector('.project-glow');
      if (glow) glow.style.background = '';
    });
  });
})();

// ============================
// MAGNETIC BUTTONS
// ============================
(function initMagnetic() {
  const els = document.querySelectorAll('.magnetic');

  els.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const dx   = e.clientX - (rect.left + rect.width  / 2);
      const dy   = e.clientY - (rect.top  + rect.height / 2);
      el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

// ============================
// CONTACT FORM
// ============================
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Sending...';

    setTimeout(() => {
      success.classList.add('show');
      btn.querySelector('span').textContent = 'Send Message';
      btn.disabled = false;
      form.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
  });
})();

// ============================
// SMOOTH SCROLL FOR NAV LINKS
// ============================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ============================
// PARALLAX ON BLOBS
// ============================
(function initParallax() {
  const blobs = document.querySelectorAll('.blob');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    blobs.forEach((b, i) => {
      const speed = (i + 1) * 0.06;
      b.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });
})();

// ============================
// SECTION ENTRANCE GLOW PULSE
// ============================
(function initGlowPulse() {
  const achievCards = document.querySelectorAll('.achievement-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.boxShadow = '0 0 0 1px rgba(0,212,255,0.15)';
        setTimeout(() => {
          e.target.style.boxShadow = '';
        }, 800);
      }
    });
  }, { threshold: 0.3 });
  achievCards.forEach(c => observer.observe(c));
})();

// ============================
// NOISE TEXTURE OVERLAY (subtle)
// ============================
(function addNoiseOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(Math.random() * 255);
    img.data[i] = img.data[i+1] = img.data[i+2] = v;
    img.data[i+3] = 6; // very subtle
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL();

  const style = document.createElement('style');
  style.textContent = `body::after {
    content:'';
    position:fixed;inset:0;z-index:99999;
    pointer-events:none;
    background-image:url(${url});
    background-size:256px 256px;
    opacity:0.35;
    mix-blend-mode:overlay;
  }`;
  document.head.appendChild(style);
})();
