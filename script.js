/* =========================================================
   AMAN KUMAR: WESTERN PORTFOLIO. script.js
   Vanilla JS, no libraries. Modules (IIFE-style functions):
   config, utils, loader, nav, parallax, reveal, typewriter,
   cursor, ambient canvas, audio, links, form, init
   ========================================================= */
'use strict';

/* ---------- CONFIG: fill in your real URLs here ---------- */
const LINKS = {
  profiles: { github: '', leetcode: '', codeforces: '', linkedin: '' },
  projects: {
    'yojna-setu': { live: '', github: '' },
    hotshotz: { live: '', github: '' }
  },
  email: 'amankumar40305@gmail.com'
};

/* ---------- UTILITIES ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = (a, b) => a + Math.random() * (b - a);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/** Run fn at most once per animation frame. */
function rafThrottle(fn) {
  let ticking = false;
  return (...args) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { fn(...args); ticking = false; });
  };
}

/* ---------- LOADER ---------- */
function initLoader(onDone) {
  const loader = $('#loader'), bar = $('#loader-bar'), label = $('#loader-percent');
  const MIN = reduceMotion ? 0 : 1100;   // shortest the loader may show (ms)
  const MAX = 2000;                      // never make the visitor wait longer than this
  const start = performance.now();
  let pageReady = document.readyState === 'complete';
  window.addEventListener('load', () => { pageReady = true; });

  (function tick(now) {
    const elapsed = now - start;
    // Held at 90% until the page is ready, but never past MAX.
    const finish = elapsed >= MIN && (pageReady || elapsed >= MAX);
    const pct = finish ? 100 : clamp(elapsed / (MIN || 1) * 100, 0, 90);
    bar.style.width = pct + '%';
    label.textContent = Math.floor(pct);
    if (!finish) return requestAnimationFrame(tick);
    setTimeout(() => {
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      onDone();
    }, 250);
  })(start);
}

/* ---------- NAVIGATION ---------- */
function initNav() {
  const nav = $('#nav'), toggle = $('#nav-toggle');
  const links = $$('.map-nav__list a');
  let lastY = window.scrollY;

  const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });

  // Smooth scroll for every in-page anchor.
  $$('a[href^="#"]').forEach(a => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    a.addEventListener('click', e => {
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', id);
      closeMenu();
    });
  });

  // Hide the map when riding down, bring it back when riding up.
  window.addEventListener('scroll', rafThrottle(() => {
    const y = window.scrollY;
    const open = toggle.getAttribute('aria-expanded') === 'true';
    nav.classList.toggle('is-hidden', y > lastY && y > 200 && !open);
    lastY = y;
  }), { passive: true });

  // Mark the section currently in view.
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => io.observe(s));
}

/* ---------- PARALLAX ---------- */
function initParallax() {
  if (reduceMotion) return;
  const layers = $$('[data-depth]');
  const hero = $('#home');
  const update = rafThrottle(() => {
    const y = window.scrollY;
    if (y > hero.offsetHeight * 1.2) return;
    layers.forEach(l => { l.style.transform = `translate3d(0,${y * parseFloat(l.dataset.depth) * 0.35}px,0)`; });
  });
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- SCROLL REVEAL ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-visible');
      obs.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.08 + 's'; // slight stagger so nothing lands at once
    io.observe(el);
  });
}

/* ---------- TYPEWRITER ---------- */
function initTypewriter() {
  $$('[data-typewriter]').forEach(el => {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.textContent = reduceMotion ? text : '';
    if (reduceMotion) return;
    const io = new IntersectionObserver(([en], obs) => {
      if (!en.isIntersecting) return;
      obs.disconnect();
      let i = 0;
      el.classList.add('is-typing');
      el.setAttribute('aria-hidden', 'true');
      (function type() {
        el.textContent = text.slice(0, ++i);
        if (i < text.length) {
          setTimeout(type, /[.,]/.test(text[i - 1]) ? 180 : rand(18, 48));
        } else {
          el.classList.remove('is-typing');
          el.removeAttribute('aria-hidden');
        }
      })();
    }, { threshold: 0.5 });
    io.observe(el);
  });
}

/* ---------- CUSTOM CURSOR (crosshair) ---------- */
const pointer = { x: -100, y: -100 };
function initCursor() {
  window.addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  const cur = $('#cursor');
  if (!finePointer || !cur) return;
  const ring = $('.cursor__ring', cur);
  let rx = pointer.x, ry = pointer.y;

  const loop = () => {
    rx += (pointer.x - rx) * 0.22;
    ry += (pointer.y - ry) * 0.22;
    cur.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0)`;
    ring.style.left = (rx - pointer.x) + 'px';
    ring.style.top = (ry - pointer.y) + 'px';
    requestAnimationFrame(loop);
  };
  loop();

  const hoverSel = 'a,button,input,textarea,.item,.pin-card,.poster';
  document.addEventListener('pointerover', e => cur.classList.toggle('is-hover', !!e.target.closest(hoverSel)));
  document.addEventListener('pointerdown', () => cur.classList.add('is-down'));
  document.addEventListener('pointerup', () => cur.classList.remove('is-down'));
}

/* ---------- AMBIENT CANVAS: dust, leaves, fire sparks ---------- */
function initAmbient() {
  const canvas = $('#ambient');
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d');
  const ending = $('#ending'), fireSpot = $('.ending__scene');
  let w, h, dpr, running = true, wind = 0, sparksOn = false;
  const dust = [], leaves = [], sparks = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
  };
  const makeDust = () => ({ x: rand(0, w), y: rand(0, h), r: rand(.6, 2.2) * dpr, vx: rand(.1, .5) * dpr, vy: rand(-.15, .15) * dpr, a: rand(.15, .5) });
  const makeLeaf = () => ({ x: rand(-50, w), y: rand(-h, 0), s: rand(5, 10) * dpr, rot: rand(0, 6.28), vr: rand(-.03, .03), vx: rand(.6, 1.6) * dpr, vy: rand(.5, 1.2) * dpr, c: Math.random() < .5 ? '#8a4a1c' : '#6b5a1e' });
  resize();
  const count = innerWidth < 700 ? 40 : 90;
  for (let i = 0; i < count; i++) dust.push(makeDust());
  for (let i = 0; i < (innerWidth < 700 ? 5 : 12); i++) leaves.push(makeLeaf());

  new IntersectionObserver(([en]) => { sparksOn = en.isIntersecting; }, { threshold: 0.2 }).observe(ending);
  window.addEventListener('resize', rafThrottle(resize));
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });
  window.addEventListener('scroll', rafThrottle(() => { wind = 1.5; }), { passive: true });

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    wind *= 0.96;
    const mx = pointer.x * dpr, my = pointer.y * dpr;

    // Dust motes drift with the wind and scatter away from the cursor.
    dust.forEach(p => {
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy, rad = 120 * dpr;
      if (d2 < rad * rad) { const f = (1 - Math.sqrt(d2) / rad) * 2; p.x += dx / 60 * f * dpr; p.y += dy / 60 * f * dpr; }
      p.x += p.vx + wind * dpr; p.y += p.vy;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      ctx.fillStyle = `rgba(230,200,140,${p.a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    });

    // Falling leaves tumble across the screen.
    leaves.forEach(l => {
      l.x += l.vx + wind * 2 * dpr; l.y += l.vy; l.rot += l.vr;
      if (l.y > h + 20 || l.x > w + 20) Object.assign(l, makeLeaf(), { x: rand(-100, 0), y: rand(-60, 0) });
      ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.rot); ctx.fillStyle = l.c; ctx.globalAlpha = .75;
      ctx.beginPath(); ctx.ellipse(0, 0, l.s, l.s * .45, 0, 0, 6.283); ctx.fill(); ctx.restore();
    });

    // Fire sparks rise from the campfire in the footer.
    if (sparksOn) {
      const r = fireSpot.getBoundingClientRect();
      if (Math.random() < .5) sparks.push({ x: (r.left + r.width / 2 + rand(-16, 16)) * dpr, y: (r.bottom - 90) * dpr, vx: rand(-.6, .6) * dpr, vy: rand(-2.4, -.8) * dpr, life: 1 });
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx + Math.sin(s.life * 12) * .3 * dpr; s.y += s.vy; s.life -= .012;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,${Math.floor(120 + 100 * s.life)},40,${s.life})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, 1.8 * dpr * s.life + .4, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
}

/* ---------- AUDIO: wind synthesised with Web Audio (no files needed) ---------- */
function initAudio() {
  const btn = $('#audio-toggle');
  let ac, master, started = false;

  function build() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    // Brown noise buffer shaped into wind by a moving low-pass filter.
    const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const white = Math.random() * 2 - 1; last = (last + .02 * white) / 1.02; d[i] = last * 3.5; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
    const lfo = ac.createOscillator(), lfoGain = ac.createGain();
    lfo.frequency.value = .12; lfoGain.gain.value = 260; lfo.connect(lfoGain); lfoGain.connect(lp.frequency);
    src.connect(lp); lp.connect(master); src.start(); lfo.start();
    started = true;
  }
  function set(on) {
    if (on && !started) build();
    if (!ac) return;
    if (on) ac.resume();
    master.gain.linearRampToValueAtTime(on ? .35 : 0, ac.currentTime + 1.2);
    btn.setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('ak-sound', on ? '1' : '0'); } catch (e) { /* storage may be blocked */ }
  }
  btn.addEventListener('click', () => set(btn.getAttribute('aria-pressed') !== 'true'));
  return { enable: () => { if (btn.getAttribute('aria-pressed') !== 'true') set(true); } };
}

/* ---------- EXTERNAL LINKS ---------- */
function initLinks() {
  const wire = (a, url) => {
    if (url) { a.href = url; return; }
    // No URL set yet: keep the card visible but make it clear it is not live.
    a.setAttribute('aria-disabled', 'true');
    a.title = 'Link not added yet';
    a.addEventListener('click', e => e.preventDefault());
  };
  $$('[data-profile]').forEach(a => wire(a, LINKS.profiles[a.dataset.profile]));
  $$('[data-project]').forEach(a => wire(a, (LINKS.projects[a.dataset.project] || {})[a.dataset.type]));
}

/* ---------- TELEGRAM FORM ---------- */
function initForm() {
  const form = $('#telegram-form'), status = $('#form-status'), card = $('.telegram');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
    if (!name || !msg || !/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = 'STOP. NAME, VALID EMAIL AND MESSAGE REQUIRED. STOP.';
      (!name ? form.name : !/^\S+@\S+\.\S+$/.test(email) ? form.email : form.message).focus();
      return;
    }
    // No back-end: open the visitor's mail app with the telegram pre-written.
    const body = `${msg}\n\nSTOP\nFrom: ${name} (${email})`;
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('Telegram from ' + name)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'MESSAGE DISPATCHED. STOP. AWAITING YOUR MAIL APP. STOP.';
    card.classList.remove('is-sent'); void card.offsetWidth; card.classList.add('is-sent');
    form.reset();
  });
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  const audio = initAudio();
  initCursor(); initLinks(); initForm(); initNav(); initParallax();
  initLoader(() => { initReveal(); initTypewriter(); initAmbient(); });

  // "Begin The Journey": start the wind and ride to the camp.
  $('#begin-btn').addEventListener('click', () => {
    audio.enable();
    $('#story').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});
