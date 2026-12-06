/* =====================================================================
   script.js — cinematic romantic site (vanilla JS, no libraries)

   PART 1  ► EDIT THIS: all your photos, words and settings
   PART 2  ► Engine: utilities, music, background, cursor, confetti
   PART 3  ► Scenes: gate → bloom → words → balloons → memories →
                      timeline → envelope → finale
   ===================================================================== */
'use strict';

/* =====================================================================
   PART 1 — YOUR CONTENT (edit freely)
   ===================================================================== */

/* Replace the files inside /images (keep the names) or change the paths.
   Add or remove lines — any number of photos works. */
const photos = [
  "WhatsApp Image 2026-10-01 at 9.43.46 AM (1).jpeg",  "WhatsApp Image 2026-10-01 at 9.43.46 AM.jpeg",  "WhatsApp Image 2026-10-01 at 9.43.47 AM (1).jpeg",  "WhatsApp Image 2026-10-01 at 9.43.47 AM (2).jpeg",  "WhatsApp Image 2026-10-01 at 9.43.47 AM (3).jpeg",
  "WhatsApp Image 2026-10-01 at 9.43.47 AM.jpeg",  "WhatsApp Image 2026-10-01 at 9.43.48 AM.jpeg",  "WhatsApp Image 2026-10-01 at 10.12.40 AM (1).jpeg",  "WhatsApp Image 2026-10-01 at 10.12.40 AM.jpeg",  "WhatsApp Image 2026-10-01 at 10.12.41 AM (1).jpeg",
  "WhatsApp Image 2026-10-01 at 10.12.41 AM (2).jpeg", "WhatsApp Image 2026-10-01 at 10.12.41 AM.jpeg", "WhatsApp Image 2026-10-01 at 10.12.42 AM.jpeg"
];

/* Handwritten captions under the photos (they repeat in order) and the
   quote cards inside the timeline. */
const captions = [
  "You are my happiest place ❤️",
  "Every memory with you is precious.",
  "I'll choose you every single day.",
  "My favourite person forever.",
  "Our story has only just begun."
];

/* The balloons. One balloon per line — keep it to 3–6 for the best look. */
const reasons = [
  "Nobody listens to me the way you do 💗",
  "You make bad days feel lighter ✨",
  "You make ordinary days feel special 🌙",
  "You always know what to say 🫶",
  "Home is wherever you are 🏡"
];

/* The love timeline. Change dates, titles and stories. */
const timelineEvents = [
  { date: "The day we met",     title: "Hello, you",           text: "I didn't know it yet, but my life had just changed." },
  { date: "Our first date",     title: "Nervous and happy",    text: "I remember smiling the whole way home." },
  { date: "The first 'I love you'", title: "Three little words", text: "I said it quietly. It was the loudest thing I've ever said." },
  { date: "Our first trip",     title: "Somewhere new, together", text: "Every place looked better with you next to me." },
  { date: "Today",              title: "Still choosing you",   text: "And tomorrow. And the day after that." }
];

/* Typed lines in the "words" scene. */
const introLines = [
  "Before anything else…",
  "I wanted you to know something.",
  "Out of everyone, everywhere…",
  "it's always been you. ❤️"
];

/* The handwritten letter. Use \n for new lines. */
const letterText =
`Dear {bhopuu},

I still don't know how someone like you came into my life, but I'm grateful for it every single day.

Thank you for your patience, your laugh, and the little things you do without even noticing.

You are my peace, my favourite person, and my best adventure.

Forever yours ❤️`;

/* General settings */
const CONFIG = {
  herName: "bhopuu",              // shown on the gift card and envelope
  yourName: "lord aman",           // signs the finale
  gateNote: "Made with all my heart. Sound on, please.",
  bloomText: "Every petal is a moment with you.",
  finaleSign: "— with all my love",
  slideSeconds: 6,                 // seconds per photo
  musicVolume: 0.55,               // 0 – 1
  musicFadeMs: 4000,               // fade-in length
  preloadCount: 4                  // photos preloaded behind the loading screen
};

/* =====================================================================
   PART 2 — ENGINE
   ===================================================================== */

/* ---------- Tiny helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp  = (a, b, t) => a + (b - a) * t;
const rand  = (a, b) => a + Math.random() * (b - a);
const pick  = arr => arr[(Math.random() * arr.length) | 0];
const easeOutBack = t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isSmall = () => Math.min(innerWidth, innerHeight) < 560;

/* One heart shape, used by every canvas (Material "favorite" geometry, 24×24) */
const HEART_PATH = new Path2D(
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
);
function drawHeart(ctx, x, y, size, rot = 0) {
  const k = size / 24;
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.scale(k, k);
  ctx.translate(-12, -12);
  ctx.fill(HEART_PATH);
  ctx.restore();
}

/* Canvas that is crisp on retina screens (DPR capped at 2 for 60 FPS) */
function fitCanvas(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = cv.clientWidth, h = cv.clientHeight;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h, dpr };
}

/* Text placeholders: <span data-bind="herName"> */
$$('[data-bind]').forEach(el => { el.textContent = CONFIG[el.dataset.bind] ?? ''; });
$('#gateNote').textContent = CONFIG.gateNote;

/* ---------- Image preloading (lazy + cached) ---------- */
const imgCache = new Map();
function placeholderFor(i) {   // shown if a photo file is missing
  const hue = (i * 37) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},70%,62%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360},65%,38%)"/></linearGradient></defs><rect width="800" height="1000" fill="url(#g)"/><text x="400" y="540" font-size="110" text-anchor="middle" fill="rgba(255,255,255,.85)" font-family="Georgia,serif" font-style="italic">photo ${i + 1}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
function preload(i) {
  const idx = ((i % photos.length) + photos.length) % photos.length;
  if (imgCache.has(idx)) return imgCache.get(idx);
  const p = new Promise(res => {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => res(photos[idx]);
    im.onerror = () => res(placeholderFor(idx));
    im.src = photos[idx];
  });
  imgCache.set(idx, p);
  return p;
}

/* ---------- Music: fade in, loop, mute/unmute ---------- */
const Music = (() => {
  const audio = $('#bgm'), btn = $('#musicBtn');
  let started = false, muted = false, raf = 0;

  /* NOTE: iOS Safari ignores audio.volume (always 1), so we also toggle
     audio.muted — the fade works everywhere else, mute works everywhere. */
  function fadeTo(v, ms) {
    cancelAnimationFrame(raf);
    const from = audio.volume, t0 = performance.now();
    const step = t => {
      const k = clamp((t - t0) / ms, 0, 1);
      audio.volume = clamp(lerp(from, v, k), 0, 1);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function ui() {
    btn.setAttribute('aria-pressed', String(muted));
    btn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
    btn.classList.toggle('playing', started && !audio.paused);
  }
  function start() {
    if (started) return;
    started = true;
    audio.volume = 0;
    audio.play().then(() => { if (!muted) fadeTo(CONFIG.musicVolume, CONFIG.musicFadeMs); ui(); })
                .catch(() => { started = false; ui(); });   // blocked or missing file → retry on next tap
  }
  function toggle() {
    if (!started) { muted = false; audio.muted = false; start(); return; }
    muted = !muted;
    if (muted) { fadeTo(0, 500); setTimeout(() => { if (muted) audio.muted = true; }, 520); }
    else { audio.muted = false; fadeTo(CONFIG.musicVolume, 1200); }
    ui();
  }
  btn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  audio.addEventListener('error', () => { btn.title = 'Add your song at music/song.mp3'; });
  audio.addEventListener('play', ui); audio.addEventListener('pause', ui);
  document.addEventListener('visibilitychange', () => {
    if (!started) return;
    if (document.hidden) audio.pause(); else if (!muted) audio.play().catch(() => {});
  });
  addEventListener('keydown', e => { if (e.key.toLowerCase() === 'm') toggle(); });
  return { start, toggle };
})();

/* ---------- Background: stars, fireflies, dust, floating hearts ----------
   One canvas, sprites pre-rendered once, so thousands of draws stay cheap. */
const Backdrop = (() => {
  const cv = $('#fx');
  let ctx, w = 0, h = 0, finale = false, last = 0;
  const stars = [], flies = [], dust = [], hearts = [];
  const pointer = { x: -999, y: -999 };

  /* sprites */
  const mk = (size, draw) => { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); return c; };
  const glow = mk(64, (g, s) => {
    const r = g.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
    r.addColorStop(0, 'rgba(255,240,200,1)'); r.addColorStop(.25, 'rgba(255,200,120,.55)'); r.addColorStop(1, 'rgba(255,170,90,0)');
    g.fillStyle = r; g.fillRect(0, 0, s, s);
  });
  const star = mk(32, (g, s) => {          // 4-point sparkle
    const c = s / 2; g.fillStyle = '#fff'; g.shadowColor = '#ffd9e6'; g.shadowBlur = 6;
    g.beginPath(); g.moveTo(c, 2); g.quadraticCurveTo(c, c, s - 2, c); g.quadraticCurveTo(c, c, c, s - 2);
    g.quadraticCurveTo(c, c, 2, c); g.quadraticCurveTo(c, c, c, 2); g.fill();
  });
  const heartColors = ['#ff6f91', '#ff8fab', '#ffb3c6', '#f25c85', '#ffd0dc', '#f5c27a'];
  const heartSprites = heartColors.map(col => mk(48, (g, s) => {
    g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 8; g.save(); g.scale(s / 28, s / 28); g.translate(2, 2); g.fill(HEART_PATH); g.restore();
  }));

  const count = () => {
    const area = w * h, base = clamp(area / 24000, 28, 90) * (reduced ? .4 : 1);
    return { stars: base | 0, flies: (base * .28) | 0, dust: (base * .5) | 0, hearts: (base * .2) | 0 };
  };
  const newStar = () => ({ x: rand(0, w), y: rand(0, h), s: rand(.25, .8), p: rand(0, 6.28), v: rand(.6, 1.8) });
  const newFly = () => ({ x: rand(0, w), y: rand(0, h), vx: rand(-10, 10), vy: rand(-10, 10), p: rand(0, 6.28), s: rand(.5, 1) });
  const newDust = () => ({ x: rand(0, w), y: rand(0, h), vy: -rand(4, 14), s: rand(.8, 2), a: rand(.15, .5), p: rand(0, 6.28) });
  const newHeart = (anywhere = false) => ({
    x: rand(0, w), y: anywhere ? rand(0, h) : h + rand(10, 80),
    vy: -rand(18, 52), sw: rand(8, 26), p: rand(0, 6.28), f: rand(.4, 1.1),
    s: finale ? rand(10, 34) : rand(9, 26), a: rand(.28, .75), sp: pick(heartSprites), r: rand(-.3, .3)
  });

  function resize() {
    ({ ctx, w, h } = fitCanvas(cv));
    const n = count();
    const fit = (arr, target, make) => { while (arr.length < target) arr.push(make(true)); arr.length = Math.min(arr.length, Math.max(target, 0)); };
    fit(stars, n.stars, newStar); fit(flies, n.flies, newFly); fit(dust, n.dust, newDust);
  }

  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = t; return; }
    const dt = Math.min((t - last) / 1000 || .016, .05); last = t;
    const time = t / 1000;
    ctx.clearRect(0, 0, w, h);

    /* additive layer: stars, dust, fireflies */
    ctx.globalCompositeOperation = 'lighter';
    for (const s of stars) {
      const a = .35 + .65 * (.5 + .5 * Math.sin(time * s.v + s.p));
      ctx.globalAlpha = a * .9;
      const size = 10 * s.s + 4;
      ctx.drawImage(star, s.x - size / 2, s.y - size / 2, size, size);
    }
    for (const d of dust) {
      d.y += d.vy * dt; d.x += Math.sin(time * .5 + d.p) * 6 * dt;
      if (d.y < -5) { d.y = h + 5; d.x = rand(0, w); }
      ctx.globalAlpha = d.a * (.6 + .4 * Math.sin(time + d.p));
      ctx.fillStyle = '#ffe3c2';
      ctx.beginPath(); ctx.arc(d.x, d.y, d.s, 0, 6.283); ctx.fill();
    }
    for (const f of flies) {
      f.vx += rand(-18, 18) * dt; f.vy += rand(-18, 18) * dt;
      const dx = pointer.x - f.x, dy = pointer.y - f.y, dist = Math.hypot(dx, dy);
      if (dist < 200 && dist > 1) { f.vx += (dx / dist) * 14 * dt; f.vy += (dy / dist) * 14 * dt; }  // drawn to your cursor
      const sp = Math.hypot(f.vx, f.vy); if (sp > 26) { f.vx *= 26 / sp; f.vy *= 26 / sp; }
      f.x += f.vx * dt; f.y += f.vy * dt;
      if (f.x < -20) f.x = w + 20; if (f.x > w + 20) f.x = -20;
      if (f.y < -20) f.y = h + 20; if (f.y > h + 20) f.y = -20;
      ctx.globalAlpha = .35 + .65 * (.5 + .5 * Math.sin(time * 2.2 + f.p));
      const size = 30 * f.s + 14;
      ctx.drawImage(glow, f.x - size / 2, f.y - size / 2, size, size);
    }

    /* hearts: normal blend */
    ctx.globalCompositeOperation = 'source-over';
    const target = finale ? (isSmall() ? 140 : 260) : count().hearts;
    if (hearts.length < target && Math.random() < (finale ? 28 : 2) * dt * 4) hearts.push(newHeart(finale && hearts.length < target * .5));
    for (let i = hearts.length - 1; i >= 0; i--) {
      const hh = hearts[i];
      hh.y += hh.vy * dt; hh.p += hh.f * dt;
      const x = hh.x + Math.sin(hh.p) * hh.sw;
      const fade = clamp(hh.y / (h * .25), 0, 1);
      if (hh.y < -40 || (hearts.length > target + 12 && fade < .05)) { hearts.splice(i, 1); continue; }
      ctx.globalAlpha = hh.a * fade;
      ctx.save(); ctx.translate(x, hh.y); ctx.rotate(hh.r + Math.sin(hh.p) * .25);
      ctx.drawImage(hh.sp, -hh.s / 2, -hh.s / 2, hh.s, hh.s); ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  resize();
  for (let i = 0; i < count().hearts; i++) hearts.push(newHeart(true));
  requestAnimationFrame(frame);

  return { setFinale(on) { finale = on; } };
})();

/* ---------- Mouse parallax (feeds CSS vars --px / --py) ---------- */
(() => {
  if (!finePointer || reduced) return;
  let tx = 0, ty = 0, x = 0, y = 0;
  addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  (function loop() {
    x = lerp(x, tx, .06); y = lerp(y, ty, .06);
    const s = document.documentElement.style;
    s.setProperty('--px', x.toFixed(3)); s.setProperty('--py', y.toFixed(3));
    requestAnimationFrame(loop);
  })();
})();

/* ---------- Heart cursor, sparkle trail and hearts on click ---------- */
const Hearts = (() => {
  const cursor = $('#cursor');
  let cx = -99, cy = -99, tx = -99, ty = -99, lastSpark = 0, live = 0;

  function burst(x, y, n = 6) {
    for (let i = 0; i < n && live < 70; i++) {
      const el = document.createElement('i');
      el.className = 'float-heart';
      el.style.cssText = `--x:${x - 10}px;--y:${y - 10}px;--s:${rand(14, 30).toFixed(0)}px;--dx:${rand(-70, 70).toFixed(0)}px;--rise:${rand(90, 220).toFixed(0)}px;--rot:${rand(-50, 50).toFixed(0)}deg;--t:${rand(1.4, 2.4).toFixed(2)}s`;
      live++;
      el.addEventListener('animationend', () => { el.remove(); live--; });
      document.body.appendChild(el);
    }
  }
  function spark(x, y) {
    const el = document.createElement('i');
    el.className = 'spark';
    el.style.cssText = `--x:${x - 7}px;--y:${y - 7}px;--dx:${rand(-16, 16).toFixed(0)}px`;
    el.addEventListener('animationend', () => el.remove());
    document.body.appendChild(el);
  }

  addEventListener('pointerdown', e => {
    Music.start();                          // any first interaction can start the music
    if (!e.target.closest('.music')) burst(e.clientX, e.clientY, 6);
    cursor.classList.add('down');
  });
  addEventListener('pointerup', () => cursor.classList.remove('down'));

  if (finePointer) {
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY; cursor.classList.add('on');
      const now = performance.now();
      if (now - lastSpark > 90 && !reduced) { lastSpark = now; spark(tx, ty); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => cursor.classList.remove('on'));
    (function loop() {
      cx = lerp(cx, tx, .28); cy = lerp(cy, ty, .28);
      cursor.style.translate = `${cx}px ${cy}px`;   // 'translate' property, so it doesn't fight the CSS heartbeat animation
      requestAnimationFrame(loop);
    })();
  }
  return { burst };
})();

/* ---------- Confetti (hearts + paper), runs only while pieces exist ---------- */
const Confetti = (() => {
  const cv = $('#confetti');
  let ctx, w, h, pieces = [], running = false;
  const colors = ['#ff6f91', '#ff8fab', '#ffd0dc', '#f5c27a', '#ffe7b8', '#c9a6ff', '#ffffff'];
  const size = () => ({ ctx, w, h } = fitCanvas(cv));
  size(); addEventListener('resize', size);

  function burst(x, y, n = 90) {
    if (reduced) n = 24;
    for (let i = 0; i < n; i++) {
      const a = rand(0, 6.283), sp = rand(180, 620);
      pieces.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 260, g: rand(420, 700), s: rand(7, 15), r: rand(0, 6.28), vr: rand(-8, 8), c: pick(colors), heart: Math.random() < .5, life: rand(2.6, 4.6), age: 0 });
    }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
  }
  function rain(n = 26) {
    for (let i = 0; i < n; i++) pieces.push({ x: rand(0, w), y: -20, vx: rand(-30, 30), vy: rand(60, 160), g: 40, s: rand(7, 13), r: rand(0, 6.28), vr: rand(-4, 4), c: pick(colors), heart: Math.random() < .6, life: 7, age: 0 });
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
  }
  let last = 0;
  function loop(t) {
    const dt = Math.min((t - last) / 1000, .05); last = t;
    ctx.clearRect(0, 0, w, h);
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.age += dt; p.vy += p.g * dt; p.vx *= (1 - .6 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      if (p.age > p.life || p.y > h + 30) { pieces.splice(i, 1); continue; }
      ctx.globalAlpha = clamp((p.life - p.age) / .8, 0, 1);
      ctx.fillStyle = p.c;
      if (p.heart) drawHeart(ctx, p.x, p.y, p.s * 1.5, p.r * .3);
      else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }
    }
    ctx.globalAlpha = 1;
    if (pieces.length) requestAnimationFrame(loop); else { running = false; ctx.clearRect(0, 0, w, h); }
  }
  return { burst, rain };
})();

/* =====================================================================
   PART 3 — SCENES
   ===================================================================== */

const order = ['gate', 'bloom', 'words', 'balloons', 'memories', 'timeline', 'envelope', 'finale'];
const progressFill = $('#progressFill');
let current = -1;
let token = 0;                                  // changes on every scene switch → stale timers stop themselves

/* sleep() resolves true if we're still in the same scene, false if we left */
const sleep = (ms, t = token) => new Promise(res => setTimeout(() => res(t === token), reduced ? Math.min(ms, 400) : ms));

async function typeInto(el, text, speed, t) {
  el.textContent = '';
  for (const ch of Array.from(text)) {
    if (t !== token) return false;
    el.textContent += ch;
    const pause = ',.…—'.includes(ch) ? 260 : 0;
    if (!(await sleep((reduced ? 8 : speed) + pause, t))) return false;
  }
  return true;
}

function go(name) {
  const idx = order.indexOf(name);
  if (idx < 0 || idx === current) return;
  const prev = order[current];
  if (prev) { $('#scene-' + prev).classList.remove('active'); scenes[prev].exit?.(); }
  current = idx; token++;
  const t = token;
  document.body.dataset.scene = name;
  document.body.classList.toggle('bloom-light', name === 'bloom');
  progressFill.style.width = (idx / (order.length - 1) * 100) + '%';
  setTimeout(() => {                             // overlap: old scene blurs out, new one blooms in
    if (t !== token) return;
    $('#scene-' + name).classList.add('active');
    scenes[name].enter?.(t);
  }, prev ? 700 : 0);
}

const scenes = {};

/* ---------- 1. GATE ---------- */
scenes.gate = {
  enter() {},
  init() {
    $('#openBtn').addEventListener('click', e => {
      Music.start();
      const r = e.currentTarget.getBoundingClientRect();
      Hearts.burst(r.left + r.width / 2, r.top + r.height / 2, 14);
      go('bloom');
    });
  }
};

/* ---------- 2. BLOOM: a heart tree grows ---------- */
scenes.bloom = (() => {
  const cv = $('#treeCanvas');
  let raf = 0, segs = [], leaves = [], petals = [], geo = {}, t0 = 0, ctx, w, h;

  function seeded(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

  function build() {
    ({ ctx, w, h } = fitCanvas(cv));
    const R = seeded(11);
    const cx = w / 2;
    const s = Math.min(w * .78, h * .46) / 34;            // heart-crown scale
    const cy = h * .34;                                   // crown centre
    const baseY = h * .86, topY = cy + s * 8, L = baseY - topY;
    segs = [];
    (function grow(x, y, a, len, wd, d, start) {
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      const dur = .5 + len * .004;
      segs.push({ x, y, x2, y2, wd, start, dur });
      if (d <= 0) return;
      grow(x2, y2, a + (R() - .5) * .2, len * .72, wd * .7, d - 1, start + dur);
      grow(x2, y2, a + (R() < .5 ? -1 : 1) * (.45 + R() * .35), len * .6, wd * .55, d - 1, start + dur);
    })(cx, baseY, -Math.PI / 2, L * .5, Math.max(6, w * .016), 4, 0);

    const total = segs.reduce((m, q) => Math.max(m, q.start + q.dur), 0);
    const N = isSmall() ? 170 : 270;
    const palette = ['#ff8fab', '#ff6f91', '#ffb3c6', '#f25c85', '#ffd0dc', '#e84a78', '#ff9eb8'];
    leaves = [];
    for (let i = 0; i < N; i++) {
      const th = rand(0, 6.283), r = Math.sqrt(Math.random());
      const hx = 16 * Math.pow(Math.sin(th), 3);
      const hy = -(13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th));
      leaves.push({
        x: cx + hx * s * r, y: cy + hy * s * r + s * 1.5,
        size: rand(9, 20) * (s / 8), c: pick(palette), rot: rand(-.6, .6),
        delay: total * .72 + (1 - r) * 1.2 + Math.random() * 2.4, ph: rand(0, 6.28)
      });
    }
    leaves.sort((a, b) => a.y - b.y);
    geo = { cx, cy, s, total };
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);
    /* trunk + branches draw themselves */
    ctx.lineCap = 'round'; ctx.strokeStyle = '#6b2d3e';
    for (const q of segs) {
      const p = clamp((t - q.start) / q.dur, 0, 1);
      if (p <= 0) continue;
      ctx.lineWidth = q.wd;
      ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(lerp(q.x, q.x2, p), lerp(q.y, q.y2, p)); ctx.stroke();
    }
    /* hearts pop in like blossoms, then sway */
    let done = 0;
    for (const l of leaves) {
      const p = clamp((t - l.delay) / .9, 0, 1);
      if (p <= 0) continue;
      if (p >= 1) done++;
      const sz = l.size * easeOutBack(p);
      ctx.globalAlpha = Math.min(1, p * 1.6);
      ctx.fillStyle = l.c;
      drawHeart(ctx, l.x + Math.sin(t * .9 + l.ph) * 1.6, l.y + Math.cos(t * .7 + l.ph) * 1.2, sz, l.rot + Math.sin(t + l.ph) * .08);
    }
    ctx.globalAlpha = 1;
    /* a few petals drift down once it's in bloom */
    if (done > leaves.length * .6) {
      if (Math.random() < .08 && petals.length < 26) { const l = pick(leaves); petals.push({ x: l.x, y: l.y, vy: rand(22, 48), vx: rand(-14, 14), r: rand(0, 6), c: l.c, s: l.size * .6, ph: rand(0, 6) }); }
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.y += p.vy * .016; p.x += Math.sin(t * 1.3 + p.ph) * .5 + p.vx * .016; p.r += .01;
        if (p.y > h * .9) { petals.splice(i, 1); continue; }
        ctx.fillStyle = p.c; ctx.globalAlpha = .8; drawHeart(ctx, p.x, p.y, p.s, p.r);
      }
      ctx.globalAlpha = 1;
    }
  }

  return {
    enter(t) {
      $('#bloomText').textContent = CONFIG.bloomText;
      $('#bloomText').classList.remove('show');
      petals = []; build();
      t0 = performance.now();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
      (async () => {
        if (!(await sleep(geo.total * 1000 + 2800, t))) return;
        $('#bloomText').classList.add('show');
        if (!(await sleep(4200, t))) return;
        go('words');
      })();
    },
    exit() { setTimeout(() => cancelAnimationFrame(raf), 1100); }
  };
})();

/* ---------- 3. WORDS: heartbeat + typing ---------- */
scenes.words = {
  async enter(t) {
    const el = $('#typedLine');
    for (let i = 0; i < introLines.length; i++) {
      if (!(await typeInto(el, introLines[i], 62, t))) return;
      if (!(await sleep(i === introLines.length - 1 ? 2200 : 1300, t))) return;
      if (i < introLines.length - 1) { el.style.transition = 'opacity .5s'; el.style.opacity = 0; if (!(await sleep(520, t))) return; el.style.opacity = 1; }
    }
    go('balloons');
  }
};

/* ---------- 4. BALLOONS ---------- */
scenes.balloons = (() => {
  const field = $('#balloonField'), list = $('#reasonList'), sub = $('#balloonSub'), next = $('#balloonNext');
  const colors = ['#ff8fab', '#f7b267', '#b8a1ff', '#7fd1c7', '#ffd166', '#ff6f91'];
  let popped = 0;

  function pop(b, text) {
    if (b.classList.contains('pop')) return;
    b.classList.add('pop');
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (let i = 0; i < 12; i++) {
      const bit = document.createElement('i');
      bit.className = 'bit';
      bit.style.cssText = `left:${x}px;top:${y}px;--c:${b.style.getPropertyValue('--c')};--dx:${rand(-70, 70).toFixed(0)}px;--dy:${rand(-70, 70).toFixed(0)}px`;
      bit.addEventListener('animationend', () => bit.remove());
      document.body.appendChild(bit);
    }
    const li = document.createElement('li'); li.textContent = text; list.appendChild(li);
    popped++;
    sub.textContent = popped < reasons.length ? `${reasons.length - popped} left. Each one is a reason you're loved.` : 'Every single one is true.';
    if (popped === reasons.length) next.classList.remove('hidden');
  }

  next.addEventListener('click', () => go('memories'));
  return {
    enter() {
      field.innerHTML = ''; list.innerHTML = ''; popped = 0; next.classList.add('hidden');
      sub.textContent = `${reasons.length} balloons. Each one holds a reason you're loved.`;
      reasons.forEach((text, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'balloon'; b.setAttribute('aria-label', 'Pop balloon ' + (i + 1));
        b.style.setProperty('--c', colors[i % colors.length]);
        b.style.setProperty('--dl', (-i * .7) + 's');
        b.addEventListener('click', () => pop(b, text));
        field.appendChild(b);
      });
    }
  };
})();

/* ---------- 5. MEMORIES: polaroid slideshow ---------- */
scenes.memories = (() => {
  const root = $('#scene-memories'), stage = $('#polaroids'), count = $('#memCount'), fill = $('#memFill');
  const layers = $$('.mem-bg-layer');
  let idx = -1, layer = 0, anim = null, paused = false, busy = false, active = false, swipeX = null;

  async function show(i, dir = 1) {
    if (busy) return; busy = true;
    const n = photos.length;
    idx = ((i % n) + n) % n;
    const src = await preload(idx);
    preload(idx + 1); preload(idx + 2);               // lazy-load just ahead

    /* build the polaroid */
    const card = document.createElement('figure');
    card.className = 'polaroid';
    const rot = rand(-3.5, 3.5);
    card.style.setProperty('--r', rot.toFixed(2) + 'deg');
    card.style.setProperty('--kb', (CONFIG.slideSeconds + 2.5) + 's');
    card.style.setProperty('--rot', rand(-1.8, 1.8).toFixed(2) + 'deg');
    card.style.setProperty('--ox', rand(25, 75).toFixed(0) + '%');
    card.style.setProperty('--oy', rand(25, 75).toFixed(0) + '%');
    const frame = document.createElement('div'); frame.className = 'photo';
    const img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = src; frame.appendChild(img);
    const cap = document.createElement('figcaption'); cap.className = 'p-cap'; cap.textContent = captions[idx % captions.length];
    card.append(frame, cap);

    const old = stage.querySelector('.polaroid.in');
    stage.appendChild(card);
    await (img.decode ? img.decode().catch(() => {}) : Promise.resolve());
    requestAnimationFrame(() => requestAnimationFrame(() => {
      card.classList.add('in');
      if (old) { old.classList.remove('in'); old.classList.add('out'); setTimeout(() => old.remove(), 1700); }
    }));

    /* blurred ambient background crossfade */
    layer = 1 - layer;
    layers[layer].style.backgroundImage = `url("${src.replace(/"/g, '%22')}")`;
    layers[layer].classList.add('on'); layers[1 - layer].classList.remove('on');

    count.textContent = `${idx + 1} / ${n}`;
    startTimer();
    setTimeout(() => { busy = false; }, 650);
  }

  /* One animation drives both the progress bar and the autoplay timing */
  function startTimer() {
    anim?.cancel();
    anim = fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: CONFIG.slideSeconds * 1000, fill: 'forwards', easing: 'linear' });
    if (paused) anim.pause();
    anim.onfinish = () => { if (!active) return; if (idx >= photos.length - 1) go('timeline'); else show(idx + 1); };
  }
  function setPaused(p) {
    paused = p; root.classList.toggle('paused', p);
    $('#memPause').textContent = p ? '▶' : '❚❚';
    $('#memPause').setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
    if (anim) p ? anim.pause() : anim.play();
  }

  $('#memNext').addEventListener('click', () => show(idx + 1));
  $('#memPrev').addEventListener('click', () => show(idx - 1, -1));
  $('#memPause').addEventListener('click', () => setPaused(!paused));
  $('#memSkip').addEventListener('click', () => go('timeline'));
  addEventListener('keydown', e => {
    if (!active) return;
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1, -1);
    if (e.key === ' ') { e.preventDefault(); setPaused(!paused); }
  });
  stage.addEventListener('pointerdown', e => { swipeX = e.clientX; });
  stage.addEventListener('pointerup', e => {
    if (swipeX === null) return;
    const dx = e.clientX - swipeX; swipeX = null;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
  });

  return {
    enter() {
      active = true; busy = false; paused = false; setPaused(false);
      stage.innerHTML = ''; idx = -1;
      show(0);
    },
    exit() { active = false; anim?.cancel(); }
  };
})();

/* ---------- 6. TIMELINE + QUOTE CARDS ---------- */
scenes.timeline = (() => {
  const box = $('#timeline'), scroller = $('#timelineScroll'), fill = $('#tlFill');
  let io = null, built = false;

  function build() {
    if (built) return; built = true;
    timelineEvents.forEach((ev, i) => {
      const item = document.createElement('article');
      item.className = 'tl-item';
      item.innerHTML = `<div class="glass tl-card"><p class="tl-date"></p><h3 class="tl-title"></h3><p class="tl-text"></p></div>`;
      $('.tl-date', item).textContent = ev.date;
      $('.tl-title', item).textContent = ev.title;
      $('.tl-text', item).textContent = ev.text;
      box.appendChild(item);
      if (i % 2 === 1) {                                         // a quote card after every second memory
        const q = document.createElement('blockquote');
        q.className = 'quote-card'; q.textContent = captions[((i - 1) / 2 | 0) % captions.length].replace(/\s*❤️?$/, '');
        box.appendChild(q);
      }
    });
  }
  function progress() {
    const r = box.getBoundingClientRect();
    const k = clamp((innerHeight * .62 - r.top) / r.height, 0, 1);
    fill.style.height = (k * 100) + '%';
  }
  scroller.addEventListener('scroll', progress, { passive: true });
  $('#timelineNext').addEventListener('click', () => go('envelope'));

  return {
    enter() {
      build(); scroller.scrollTop = 0; progress();
      io?.disconnect();
      io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }),
        { root: scroller, threshold: .2, rootMargin: '0px 0px -8% 0px' });
      $$('.tl-item, .quote-card', box).forEach(el => { el.classList.remove('show'); io.observe(el); });
    },
    exit() { io?.disconnect(); }
  };
})();

/* ---------- 7. ENVELOPE + LETTER ---------- */
scenes.envelope = (() => {
  const env = $('#envelope'), letter = $('#letter'), text = $('#letterText'), next = $('#letterNext'), paper = $('#paper'), hint = $('#envHint');
  let opened = false;

  env.addEventListener('click', async () => {
    if (opened) return; opened = true;
    const t = token;
    env.classList.add('open'); hint.style.opacity = 0;
    if (!(await sleep(1700, t))) return;
    letter.classList.add('show');
    if (!(await sleep(1100, t))) return;
    const full = letterText.replace('{NAME}', CONFIG.herName);
    const lines = full.split('\n');
    text.textContent = '';
    for (const ln of lines) {                                // type line by line so it can wrap + scroll naturally
      for (const ch of Array.from(ln)) {
        if (t !== token) return;
        text.textContent += ch;
        paper.scrollTop = paper.scrollHeight;
        if (!(await sleep((reduced ? 6 : 38) + (',.'.includes(ch) ? 160 : 0), t))) return;
      }
      text.textContent += '\n';
    }
    next.classList.remove('hidden');
    paper.scrollTop = paper.scrollHeight;
  });
  next.addEventListener('click', () => go('finale'));

  return {
    enter() { reset(); },
    exit() { setTimeout(reset, 1200); }
  };
  function reset() { opened = false; env.classList.remove('open'); letter.classList.remove('show'); text.textContent = ''; next.classList.add('hidden'); hint.style.opacity = 1; }
})();

/* ---------- 8. FINALE ---------- */
scenes.finale = (() => {
  const title = $('#finaleTitle'), sub = $('#finaleSub'), sign = $('#finaleSign'), replay = $('#replayBtn');
  let built = false;

  function build() {
    if (built) return; built = true;
    /* "I Love You ❤" — letters animate in one by one */
    const words = ['I', 'Love', 'You'];
    let i = 0;
    words.forEach((word, wi) => {
      const wEl = document.createElement('span');
      wEl.style.whiteSpace = 'nowrap';
      Array.from(word).forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = ch; wEl.appendChild(s); });
      title.appendChild(wEl); title.appendChild(document.createTextNode(' '));
    });
    const hg = document.createElement('span'); hg.className = 'ch heart-glyph'; hg.style.setProperty('--i', i++); hg.textContent = '❤';
    title.appendChild(hg);
    sign.textContent = `${CONFIG.finaleSign} ${CONFIG.yourName}`.trim();
  }

  replay.addEventListener('click', () => go('bloom'));

  return {
    async enter(t) {
      build();
      Backdrop.setFinale(true);
      title.classList.remove('show'); sub.classList.remove('show'); sign.classList.remove('show'); replay.classList.add('hidden');
      Confetti.burst(innerWidth * .5, innerHeight * .55, 140);
      if (!(await sleep(120, t))) return;
      title.classList.add('show');
      if (!(await sleep(1800, t))) return;
      Confetti.burst(innerWidth * .2, innerHeight * .7, 80); Confetti.burst(innerWidth * .8, innerHeight * .7, 80);
      if (!(await sleep(900, t))) return;
      sub.classList.add('show');
      if (!(await sleep(1800, t))) return;
      sign.classList.add('show');
      if (!(await sleep(1600, t))) return;
      replay.classList.remove('hidden');
      while (await sleep(2600, t)) Confetti.rain(isSmall() ? 14 : 26);     // gentle confetti rain until you leave
    },
    exit() { Backdrop.setFinale(false); }
  };
})();

/* ---------- Boot: loading screen → gate ---------- */
(async function boot() {
  Object.values(scenes).forEach(s => s.init?.());
  const fillBar = $('#loaderFill');
  const need = Math.min(CONFIG.preloadCount, photos.length);
  let done = 0;
  const tick = () => { fillBar.style.width = Math.round((++done / (need + 1)) * 100) + '%'; };
  const loads = Array.from({ length: need }, (_, i) => preload(i).then(tick));
  const minWait = new Promise(r => setTimeout(r, reduced ? 300 : 2000)).then(tick);
  const fonts = document.fonts?.ready ?? Promise.resolve();
  await Promise.race([Promise.all([...loads, minWait, fonts]), new Promise(r => setTimeout(r, 6000))]);
  fillBar.style.width = '100%';
  setTimeout(() => { document.body.classList.remove('is-loading'); go('gate'); }, 350);
})();
