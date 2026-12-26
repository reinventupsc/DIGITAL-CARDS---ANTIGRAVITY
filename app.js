/* ==========================================================================
   MeowPages — Interactive Digital Gift Card Studio & Unboxing Experience
   Pure Vanilla JS · Zero external runtime dependencies
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Curated Data: Palettes, Seals, Memory Art & Templates
     ------------------------------------------------------------------------ */
  const PALETTES = {
    rose: {
      id: 'rose',
      name: 'Rose Ivory',
      bg: '#FAF5EE',
      card: '#FFFDF9',
      ink: '#2B1E23',
      soft: '#6B5A60',
      accent: '#C74B62',
      accentSoft: '#FCEAED',
      env: '#F2E5D7',
      envDark: '#E5D3C0',
      border: 'rgba(43, 30, 35, 0.11)',
    },
    sage: {
      id: 'sage',
      name: 'Matcha Sage',
      bg: '#F1F5EE',
      card: '#FCFEFA',
      ink: '#223026',
      soft: '#56685B',
      accent: '#4F7D63',
      accentSoft: '#E3EFE5',
      env: '#DDE8DB',
      envDark: '#CBD9C8',
      border: 'rgba(34, 48, 38, 0.11)',
    },
    peach: {
      id: 'peach',
      name: 'Honey Peach',
      bg: '#FDF3EA',
      card: '#FFFDF9',
      ink: '#36241B',
      soft: '#745B4D',
      accent: '#CC6B3D',
      accentSoft: '#FDE8DC',
      env: '#F4DFCC',
      envDark: '#E6CCB4',
      border: 'rgba(54, 36, 27, 0.11)',
    },
    lavender: {
      id: 'lavender',
      name: 'Lavender Mist',
      bg: '#F4F0F8',
      card: '#FEFCFF',
      ink: '#2B2338',
      soft: '#665A78',
      accent: '#7A5B9A',
      accentSoft: '#ECE4F5',
      env: '#E4DBEE',
      envDark: '#D3C7E0',
      border: 'rgba(43, 35, 56, 0.11)',
    },
    twilight: {
      id: 'twilight',
      name: 'Warm Butter',
      bg: '#FCF7E8',
      card: '#FFFEFA',
      ink: '#302819',
      soft: '#6B604A',
      accent: '#B97E22',
      accentSoft: '#F9EED2',
      env: '#EFE3C4',
      envDark: '#E1D1AC',
      border: 'rgba(48, 40, 25, 0.11)',
    },
  };

  const SEALS = {
    heart: '♥',
    star: '✦',
    paw: '🐾',
    blossom: '✿',
  };

  const DEFAULT_MEMORIES = [
    { src: 'assets/memory-cafe.jpg', caption: 'our Sunday coffee' },
    { src: 'assets/memory-picnic.jpg', caption: 'sunny meadow walk' },
    { src: 'assets/memory-sunset.jpg', caption: 'golden hour talks' },
  ];

  const TEMPLATES = [
    {
      id: 'birthday-cake',
      category: 'birthday',
      tag: 'Birthday',
      title: 'Strawberry Cake Wish',
      desc: 'A cozy tabby and glowing candles — built for making wishes across any distance.',
      price: 'Free',
      image: 'assets/card-birthday.jpg',
      palette: 'peach',
      font: 'editorial',
      seal: 'star',
      surprise: 'candles',
      chips: ['Blowable Candles', 'Confetti', 'Voucher'],
      defaults: {
        recipient: 'Ananya',
        sender: 'Riya',
        ribbon: 'Birthday Delivery',
        headline: 'Happy Birthday, favorite human',
        date: 'December 26, 2026',
        message:
          'Wishing you slow mornings, unexpectedly good coffee, playlists that hit just right, and laughter so loud it hurts a little.\n\nThank you for making every ordinary week brighter just by being in it.',
        secret: 'Surprise dinner is booked at 8 PM — wear your favorite jacket!',
        voucher: 'One cake slice & late-night ice cream run, on me',
        askQuestion: 'Ready for the best birthday week ever?',
        memories: [
          { src: 'assets/memory-cafe.jpg', caption: 'birthday chai ritual' },
          { src: 'assets/memory-picnic.jpg', caption: 'best afternoon ever' },
          { src: 'assets/memory-sunset.jpg', caption: 'to many more years' },
        ],
      },
    },
    {
      id: 'rooftop-moon',
      category: 'love',
      tag: 'Anniversary',
      title: 'Moonlit Rooftop',
      desc: 'Two cats beneath paper lanterns and a crescent moon for your favorite person.',
      price: 'Free',
      image: 'assets/card-anniversary.jpg',
      palette: 'rose',
      font: 'editorial',
      seal: 'heart',
      surprise: 'scratch',
      chips: ['Scratch-Off Foil', 'Polaroids', 'Love Letter'],
      defaults: {
        recipient: 'Kabir',
        sender: 'Meera',
        ribbon: 'For My Person',
        headline: 'Still my favorite view',
        date: 'December 26, 2026',
        message:
          'Another lap around the sun with you, and somehow the quiet moments still feel like magic — splitting desserts, missing turns on purpose, and laughing about nothing at midnight.\n\nHere is to keeping every tiny ritual.',
        secret: 'Check the top drawer on Friday — two tickets are waiting for us.',
        voucher: 'One weekend road trip with you controlling the playlist',
        askQuestion: 'Will you keep being my rooftop partner forever?',
        memories: [
          { src: 'assets/memory-sunset.jpg', caption: 'that seaside evening' },
          { src: 'assets/memory-cafe.jpg', caption: 'our corner table' },
          { src: 'assets/memory-picnic.jpg', caption: 'strawberries & film' },
        ],
      },
    },
    {
      id: 'rose-bouquet',
      category: 'love',
      tag: 'Love & Dates',
      title: 'Blush Rose Note',
      desc: 'A plump calico bearing roses and a cheeky question where “Maybe” hops away.',
      price: 'Free',
      image: 'assets/card-valentine.jpg',
      palette: 'rose',
      font: 'handwritten',
      seal: 'heart',
      surprise: 'dateask',
      chips: ['Playful Ask', 'Wax Envelope', 'Chime'],
      defaults: {
        recipient: 'Aarav',
        sender: 'Diya',
        ribbon: 'Secret Admirer Note',
        headline: 'A tiny question for you',
        date: 'December 26, 2026',
        message:
          'I tried to write something cool and casual, then gave up and decided to send you a cat holding roses instead.\n\nYou have been my favorite notification all month — so I wanted to ask properly.',
        secret: 'I already know the cute little cafe we should try first.',
        voucher: 'One coffee & bookstore date, zero rushing',
        askQuestion: 'Will you go on a cozy coffee date with me?',
        memories: [
          { src: 'assets/memory-cafe.jpg', caption: 'imagined first date' },
          { src: 'assets/memory-picnic.jpg', caption: 'maybe a picnic too' },
          { src: 'assets/memory-sunset.jpg', caption: 'staying till sunset' },
        ],
      },
    },
    {
      id: 'matcha-besties',
      category: 'friendship',
      tag: 'Friendship',
      title: 'Matcha & Milk Toast',
      desc: 'Two giggling best friends clinking cups — perfect for gratitude and long-distance hugs.',
      price: 'Free',
      image: 'assets/card-friendship.jpg',
      palette: 'sage',
      font: 'editorial',
      seal: 'blossom',
      surprise: 'hug',
      chips: ['Warm Hug Meter', 'Polaroids', 'Voucher'],
      defaults: {
        recipient: 'Neha',
        sender: 'Priya',
        ribbon: 'Best Friend Mail',
        headline: 'Cheers to my comfort person',
        date: 'December 26, 2026',
        message:
          'Distance is rude, schedules are chaotic, and yet one voice note from you fixes my entire week.\n\nSending you a pocket-sized hug and a reminder that I am endlessly proud of who you are becoming.',
        secret: 'Next matcha and gossip marathon is officially on my tab.',
        voucher: 'One uninterrupted 2-hour catch-up + dessert delivery',
        askQuestion: 'Besties for another fifty years?',
        memories: [
          { src: 'assets/memory-cafe.jpg', caption: '3-hour iced latte talk' },
          { src: 'assets/memory-picnic.jpg', caption: 'laughing on the grass' },
          { src: 'assets/memory-sunset.jpg', caption: 'summer vacation vibes' },
        ],
      },
    },
    {
      id: 'daisy-sorry',
      category: 'sorry',
      tag: 'Apologies',
      title: 'Little Daisy Peace',
      desc: 'A shy kitten offering a daisy and an origami heart when words alone feel too stiff.',
      price: 'Free',
      image: 'assets/card-sorry.jpg',
      palette: 'lavender',
      font: 'editorial',
      seal: 'paw',
      surprise: 'dateask',
      chips: ['Playful Peace', 'Soft Note', 'Voucher'],
      defaults: {
        recipient: 'Siddharth',
        sender: 'Tanya',
        ribbon: 'Peace Offering',
        headline: 'I messed up — truly sorry',
        date: 'December 26, 2026',
        message:
          'Sending over a very shy kitten because I hate leaving things awkward between us. I am genuinely sorry for being stubborn earlier.\n\nYou matter way more to me than winning a silly argument.',
        secret: 'Your favorite chocolate is already on its way as backup.',
        voucher: 'One peace-offering momos & movie night, your pick',
        askQuestion: 'Can we call a truce over warm chai?',
        memories: [
          { src: 'assets/memory-cafe.jpg', caption: 'better when we laugh' },
          { src: 'assets/memory-sunset.jpg', caption: 'favorite calm moments' },
          { src: 'assets/memory-picnic.jpg', caption: 'more good days ahead' },
        ],
      },
    },
    {
      id: 'golden-crown',
      category: 'celebration',
      tag: 'Celebrations',
      title: 'Starlight Crown',
      desc: 'A proud crowned tabby tossing stars for graduations, new jobs, and huge wins.',
      price: 'Free',
      image: 'assets/card-congrats.jpg',
      palette: 'twilight',
      font: 'editorial',
      seal: 'star',
      surprise: 'scratch',
      chips: ['Scratch-Off Foil', 'Confetti', 'Keepsake PNG'],
      defaults: {
        recipient: 'Arjun',
        sender: 'The Gang',
        ribbon: 'Big Cheers',
        headline: 'Look at you, shining bright',
        date: 'December 26, 2026',
        message:
          'You put in the late nights, stayed kind through the stress, and pulled it off with style. We always knew this moment was yours.\n\nTake a deep breath and celebrate properly — you earned every star.',
        secret: 'First round of celebratory treats is officially on us tonight!',
        voucher: 'One full celebratory brunch, no checking emails allowed',
        askQuestion: 'Officially proud of yourself yet?',
        memories: [
          { src: 'assets/memory-cafe.jpg', caption: 'study session fuels' },
          { src: 'assets/memory-sunset.jpg', caption: 'cheering from afar' },
          { src: 'assets/memory-picnic.jpg', caption: 'victory weekend soon' },
        ],
      },
    },
  ];

  const STORAGE_KEY = 'meowpages_drafts_v1';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     2. Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTemplate(id) {
    return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
  }

  function getPalette(id) {
    return PALETTES[id] || PALETTES.rose;
  }

  function paletteCssVars(paletteId) {
    const p = getPalette(paletteId);
    return `--g-bg:${p.bg};--g-card:${p.card};--g-ink:${p.ink};--g-soft:${p.soft};--g-accent:${p.accent};--g-accent-soft:${p.accentSoft};--g-env:${p.env};--g-env-dark:${p.envDark};--g-border:${p.border};`;
  }

  function cloneGift(gift) {
    return {
      ...gift,
      memories: (gift.memories || DEFAULT_MEMORIES).map((m) => ({ ...m })),
    };
  }

  function giftFromTemplate(tplId) {
    const tpl = getTemplate(tplId);
    return {
      templateId: tpl.id,
      palette: tpl.palette,
      font: tpl.font,
      seal: tpl.seal,
      surprise: tpl.surprise,
      confetti: true,
      chime: true,
      lockEnabled: false,
      lockClue: 'Where we first grabbed coffee',
      lockAnswer: 'cafe',
      recipient: tpl.defaults.recipient,
      sender: tpl.defaults.sender,
      ribbon: tpl.defaults.ribbon,
      headline: tpl.defaults.headline,
      date: tpl.defaults.date,
      message: tpl.defaults.message,
      secret: tpl.defaults.secret,
      voucher: tpl.defaults.voucher,
      askQuestion: tpl.defaults.askQuestion,
      memories: tpl.defaults.memories.map((m) => ({ ...m })),
    };
  }

  function showToast(message) {
    const stack = $('#toast-stack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    stack.appendChild(el);
    window.setTimeout(() => {
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      window.setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     3. URL-Safe Base64 Gift Encoder / Decoder (Real Shareable Links!)
     ------------------------------------------------------------------------ */
  function encodeGiftToHash(gift) {
    const payload = {
      t: gift.templateId,
      p: gift.palette,
      f: gift.font,
      s: gift.seal,
      x: gift.surprise,
      c: gift.confetti ? 1 : 0,
      m: gift.chime ? 1 : 0,
      le: gift.lockEnabled ? 1 : 0,
      lc: gift.lockClue,
      la: gift.lockAnswer,
      r: gift.recipient,
      fr: gift.sender,
      rb: gift.ribbon,
      h: gift.headline,
      d: gift.date,
      msg: gift.message,
      sc: gift.secret,
      v: gift.voucher,
      q: gift.askQuestion,
      cap: (gift.memories || []).map((mem) => mem.caption),
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeGiftFromHash(hashStr) {
    try {
      const b64 = hashStr.replace(/-/g, '+').replace(/_/g, '/');
      const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      const binary = atob(padded);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const payload = JSON.parse(new TextDecoder().decode(bytes));
      const base = giftFromTemplate(payload.t || 'birthday-cake');
      return {
        ...base,
        templateId: payload.t || base.templateId,
        palette: PALETTES[payload.p] ? payload.p : base.palette,
        font: ['editorial', 'handwritten', 'clean'].includes(payload.f) ? payload.f : base.font,
        seal: SEALS[payload.s] ? payload.s : base.seal,
        surprise: ['scratch', 'candles', 'dateask', 'hug'].includes(payload.x) ? payload.x : base.surprise,
        confetti: payload.c !== 0,
        chime: payload.m !== 0,
        lockEnabled: payload.le === 1,
        lockClue: String(payload.lc || ''),
        lockAnswer: String(payload.la || ''),
        recipient: String(payload.r || base.recipient),
        sender: String(payload.fr || base.sender),
        ribbon: String(payload.rb || base.ribbon),
        headline: String(payload.h || base.headline),
        date: String(payload.d || base.date),
        message: String(payload.msg || base.message),
        secret: String(payload.sc || base.secret),
        voucher: String(payload.v || base.voucher),
        askQuestion: String(payload.q || base.askQuestion),
        memories: base.memories.map((mem, idx) => ({
          src: mem.src,
          caption: (payload.cap && payload.cap[idx]) ? String(payload.cap[idx]) : mem.caption,
        })),
      };
    } catch {
      return null;
    }
  }

  /* ------------------------------------------------------------------------
     4. Web Audio API Music-Box Chime Engine (Zero external audio assets)
     ------------------------------------------------------------------------ */
  const SoundBox = {
    ctx: null,
    loopTimer: null,
    isPlaying: false,

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    playNote(freq, startOffset = 0, duration = 0.85, gainPeak = 0.055) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.18, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.05);
      overtone.stop(now + duration + 0.05);
    },

    playRevealChime() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((n, i) => this.playNote(n, i * 0.085, 0.9, 0.05));
    },

    playPop() {
      this.playNote(740, 0, 0.24, 0.04);
      this.playNote(988, 0.06, 0.28, 0.035);
    },

    playMelodyPhrase() {
      const phrase = [
        [523.25, 0], [659.25, 0.45], [783.99, 0.9], [659.25, 1.35],
        [587.33, 1.85], [739.99, 2.3], [880.0, 2.75], [783.99, 3.25],
      ];
      phrase.forEach(([freq, t]) => this.playNote(freq, t, 1.05, 0.028));
    },

    toggleAmbient() {
      this.isPlaying = !this.isPlaying;
      const btn = $('#audio-toggle-btn');
      if (btn) {
        btn.classList.toggle('is-playing', this.isPlaying);
        btn.setAttribute('aria-pressed', String(this.isPlaying));
      }
      if (this.isPlaying) {
        this.playMelodyPhrase();
        this.loopTimer = window.setInterval(() => {
          if (this.isPlaying) this.playMelodyPhrase();
        }, 4400);
        showToast('Music-box melody playing');
      } else {
        window.clearInterval(this.loopTimer);
        this.loopTimer = null;
        showToast('Music-box muted');
      }
    },
  };

  /* ------------------------------------------------------------------------
     5. Crisp High-DPI Confetti & Petal Burst Engine
     ------------------------------------------------------------------------ */
  const Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    raf: null,

    init() {
      this.canvas = $('#confetti-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },

    resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = window.innerWidth * dpr;
      this.canvas.height = window.innerHeight * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    burst(count = 72, originX = 0.5, originY = 0.45, paletteColors = null) {
      if (prefersReducedMotion || !this.ctx) return;
      const colors = paletteColors || ['#D65A6F', '#E8A348', '#F2B8C0', '#7BA68F', '#FFFDF9', '#C9A8D9'];
      const x0 = window.innerWidth * originX;
      const y0 = window.innerHeight * originY;

      for (let i = 0; i < count; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 5 + Math.random() * 10.5;
        this.particles.push({
          x: x0 + (Math.random() - 0.5) * 40,
          y: y0 + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.22,
          color: colors[i % colors.length],
          shape: i % 3 === 0 ? 'circle' : 'rect',
          alpha: 1,
          life: 0,
          maxLife: 95 + Math.random() * 55,
        });
      }

      if (!this.raf) this.loop();
    },

    loop() {
      this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      this.particles = this.particles.filter((p) => p.life < p.maxLife);

      this.particles.forEach((p) => {
        p.life += 1;
        p.vy += 0.21;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.alpha = p.life > p.maxLife - 28 ? Math.max(0, (p.maxLife - p.life) / 28) : 1;

        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rot);
        this.ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          this.ctx.fill();
        } else {
          this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        this.ctx.restore();
      });

      if (this.particles.length > 0) {
        this.raf = requestAnimationFrame(() => this.loop());
      } else {
        this.raf = null;
      }
    },
  };

  /* ------------------------------------------------------------------------
     6. Application State
     ------------------------------------------------------------------------ */
  const state = {
    activeFilter: 'all',
    previewMode: 'phone', // 'phone' | 'letter'
    studioGift: giftFromTemplate('birthday-cake'),
    playerGift: null,
    playerOpened: false,
    previewOpened: false,
  };

  /* ------------------------------------------------------------------------
     7. Shared Interactive Gift Renderer (Live Studio & Full-Screen Player)
     ------------------------------------------------------------------------ */
  function buildSurpriseMarkup(gift, scope) {
    const sid = `${scope}-${gift.surprise}`;

    if (gift.surprise === 'scratch') {
      return `
        <div class="keepsake-section-card">
          <h4 class="mini-section-title">A secret tucked under gold foil</h4>
          <p class="mini-section-sub">Rub gently across the shimmer below to reveal it</p>
          <div class="scratch-box" data-scratch-wrap="${sid}">
            <p class="scratch-secret-text">${escapeHtml(gift.secret || 'You are deeply loved, today and always.')}</p>
            <canvas class="scratch-canvas" id="scratch-canvas-${sid}" aria-label="Scratch off gold foil to reveal secret message"></canvas>
          </div>
          <div class="scratch-footer">
            <span id="scratch-status-${sid}">Keep scratching to uncover</span>
            <button type="button" class="text-btn" data-reset-scratch="${sid}">Reset foil</button>
          </div>
        </div>
      `;
    }

    if (gift.surprise === 'candles') {
      return `
        <div class="keepsake-section-card">
          <h4 class="mini-section-title">Make a wish &amp; tap each candle</h4>
          <p class="mini-section-sub">Blow out all three flames to unlock a sparkle burst</p>
          <div class="candles-stage" data-candles-wrap="${sid}">
            <div class="candles-row">
              ${[1, 2, 3]
                .map(
                  (num) => `
                <button type="button" class="candle-btn" data-candle="${sid}" aria-label="Blow out candle ${num}">
                  <span class="candle-flame"></span>
                  <span class="candle-wick"></span>
                  <span class="candle-stick"></span>
                </button>`
                )
                .join('')}
            </div>
            <div class="cake-top-bar" aria-hidden="true"></div>
            <p class="candles-status" id="candles-status-${sid}">3 candles glowing — make a wish</p>
            <button type="button" class="text-btn" data-relight-candles="${sid}" style="margin-top:6px;">Relight candles</button>
          </div>
        </div>
      `;
    }

    if (gift.surprise === 'dateask') {
      return `
        <div class="keepsake-section-card" data-ask-wrap="${sid}">
          <p class="ask-prompt">${escapeHtml(gift.askQuestion || 'Will you go on a cozy coffee date with me?')}</p>
          <div class="ask-arena" id="ask-arena-${sid}">
            <button type="button" class="ask-yes-btn" id="ask-yes-${sid}">Yes, absolutely ♥</button>
            <button type="button" class="ask-no-btn" id="ask-no-${sid}">Maybe later</button>
          </div>
          <p class="ask-result" id="ask-result-${sid}" hidden></p>
        </div>
      `;
    }

    // Default fallback: hug meter
    return `
      <div class="keepsake-section-card" data-hug-wrap="${sid}">
        <h4 class="mini-section-title">Send a warm digital hug</h4>
        <p class="mini-section-sub">Press &amp; hold (or tap) the heart to fill it to 100%</p>
        <div class="hug-meter-wrap">
          <button type="button" class="hug-hold-btn" id="hug-btn-${sid}" aria-label="Press and hold to send a hug">♥</button>
          <div class="hug-track" aria-hidden="true"><div class="hug-fill" id="hug-fill-${sid}"></div></div>
          <p class="hug-caption" id="hug-caption-${sid}">Hug meter: 0%</p>
        </div>
      </div>
    `;
  }

  function renderGiftEnvelopeHTML(gift, scope) {
    const sealChar = SEALS[gift.seal] || '♥';
    const hasLock = gift.lockEnabled && gift.lockAnswer.trim().length > 0;
    return `
      <div class="gift-surface font-${escapeHtml(gift.font)} envelope-stage" style="${paletteCssVars(gift.palette)}">
        <p class="env-to-label">${escapeHtml(gift.ribbon || 'Special Delivery')}</p>
        <h3 class="env-recipient">For ${escapeHtml(gift.recipient || 'You')},</h3>

        <div class="envelope-3d" id="env-3d-${scope}" role="button" tabindex="0" aria-label="Tap wax seal to open envelope">
          <div class="env-back"></div>
          <div class="env-letter-peek">
            <span>${escapeHtml(gift.headline || 'Open me')}</span>
            <small>a little keepsake inside</small>
          </div>
          <div class="env-pocket"></div>
          <div class="env-pocket-lines"></div>
          <div class="env-flap"></div>
          <button type="button" class="env-wax-btn" id="env-open-btn-${scope}" aria-label="Break wax seal and open card">${sealChar}</button>
        </div>

        ${
          hasLock
            ? `
          <div class="passcode-gate" id="passcode-gate-${scope}">
            <p class="passcode-clue">Clue: ${escapeHtml(gift.lockClue || 'Our secret word')}</p>
            <div class="passcode-row">
              <input type="text" class="passcode-input" id="passcode-input-${scope}" placeholder="Type secret word..." aria-label="Secret word to unlock envelope">
              <button type="button" class="btn btn-primary btn-sm" id="passcode-submit-${scope}">Unlock</button>
            </div>
            <p class="passcode-err" id="passcode-err-${scope}" hidden>Close! Try another guess.</p>
          </div>
        `
            : `<p class="env-hint">Tap the wax seal to unseal your gift</p>`
        }

        <p class="env-from">with love, from ${escapeHtml(gift.sender || 'Someone special')}</p>
      </div>
    `;
  }

  function renderGiftInsideHTML(gift, scope, isFull = false) {
    const tpl = getTemplate(gift.templateId);
    const memories = (gift.memories && gift.memories.length === 3 ? gift.memories : DEFAULT_MEMORIES);
    return `
      <div class="gift-surface font-${escapeHtml(gift.font)}" style="${paletteCssVars(gift.palette)}; min-height:100%;">
        <div class="keepsake-page ${isFull ? 'is-full' : ''}">
          <article class="keepsake-sheet">
            <div class="keepsake-hero-art">
              <img src="${escapeHtml(tpl.image)}" alt="${escapeHtml(tpl.title)} illustration">
              <span class="keepsake-ribbon">${escapeHtml(gift.ribbon || 'Special Delivery')}</span>
            </div>
            <div class="keepsake-letter-body">
              <p class="keepsake-date">${escapeHtml(gift.date || '')}</p>
              <h3 class="keepsake-headline gift-display">${escapeHtml(gift.headline || 'Made just for you')}</h3>
              <p class="keepsake-message">${escapeHtml(gift.message || '')}</p>
              <p class="keepsake-signoff">— ${escapeHtml(gift.sender || 'With love')}</p>
            </div>
          </article>

          <div class="keepsake-section-card">
            <h4 class="mini-section-title">Little moments we kept</h4>
            <p class="mini-section-sub">Tap any polaroid to bring it closer</p>
            <div class="polaroid-row">
              ${memories
                .map(
                  (mem, idx) => `
                <button type="button" class="polaroid-tile" data-polaroid-tile aria-label="View memory: ${escapeHtml(mem.caption || 'Memory ' + (idx + 1))}">
                  <img src="${escapeHtml(mem.src)}" alt="${escapeHtml(mem.caption || 'Polaroid memory')}">
                  <span>${escapeHtml(mem.caption || '')}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>

          ${buildSurpriseMarkup(gift, scope)}

          <div class="voucher-card" id="voucher-card-${scope}">
            <div>
              <p class="voucher-label">Keepsake Voucher</p>
              <p class="voucher-text">${escapeHtml(gift.voucher || 'One cozy coffee treat, on me')}</p>
            </div>
            <button type="button" class="voucher-btn" data-redeem-voucher="voucher-card-${scope}">Redeem</button>
            <span class="voucher-stamp" aria-hidden="true">REDEEMED</span>
          </div>

          <div class="keepsake-footer-bar">
            <button type="button" class="btn btn-primary btn-sm" data-send-hug-back>Send a Hug Back ♥</button>
            ${
              isFull
                ? `<button type="button" class="btn btn-paper btn-sm" id="inside-replay-btn">Seal &amp; Replay</button>`
                : `<button type="button" class="btn btn-paper btn-sm" id="preview-reseal-btn">View Envelope</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  /* Bind interactive widgets inside a rendered container */
  function bindGiftInsideInteractions(container, gift, scope) {
    // 1. Polaroid zoom toggle
    $$('[data-polaroid-tile]', container).forEach((tile) => {
      tile.addEventListener('click', () => {
        const wasZoomed = tile.classList.contains('is-zoomed');
        $$('[data-polaroid-tile]', container).forEach((t) => t.classList.remove('is-zoomed'));
        if (!wasZoomed) {
          tile.classList.add('is-zoomed');
          if (gift.chime) SoundBox.playPop();
        }
      });
    });

    // 2. Redeemable voucher stamp
    $$('[data-redeem-voucher]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = container.querySelector(`#${btn.dataset.redeemVoucher}`);
        if (!card || card.classList.contains('redeemed')) return;
        card.classList.add('redeemed');
        if (gift.chime) SoundBox.playPop();
        Confetti.burst(42, 0.5, 0.65);
        showToast('Voucher stamped & saved!');
      });
    });

    // 3. Send a hug back
    $$('[data-send-hug-back]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        Confetti.burst(55, 0.5, 0.6, ['#D65A6F', '#F2B8C0', '#E8A348', '#FFFDF9']);
        if (gift.chime) SoundBox.playRevealChime();
        showToast(`Big hug sent back to ${gift.sender || 'them'}!`);
      });
    });

    // 4. Surprise: Gold Scratch-Off Canvas
    const sid = `${scope}-${gift.surprise}`;
    if (gift.surprise === 'scratch') {
      initScratchCard(container, sid, gift);
    }

    // 5. Surprise: Blow Out Candles
    if (gift.surprise === 'candles') {
      const candleBtns = $$(`[data-candle="${sid}"]`, container);
      const statusEl = container.querySelector(`#candles-status-${sid}`);
      const updateStatus = () => {
        const left = candleBtns.filter((c) => !c.classList.contains('blown')).length;
        if (left === 0) {
          statusEl.textContent = 'Wish made! May every dream come true';
          Confetti.burst(80, 0.5, 0.5);
          if (gift.chime) SoundBox.playRevealChime();
        } else {
          statusEl.textContent = `${left} candle${left > 1 ? 's' : ''} glowing — tap to blow out`;
        }
      };
      candleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('blown')) return;
          btn.classList.add('blown');
          if (gift.chime) SoundBox.playNote(587 + Math.random() * 180, 0, 0.25, 0.03);
          updateStatus();
        });
      });
      const relightBtn = container.querySelector(`[data-relight-candles="${sid}"]`);
      if (relightBtn) {
        relightBtn.addEventListener('click', () => {
          candleBtns.forEach((c) => c.classList.remove('blown'));
          updateStatus();
        });
      }
    }

    // 6. Surprise: Playful Yes / Maybe Question
    if (gift.surprise === 'dateask') {
      const yesBtn = container.querySelector(`#ask-yes-${sid}`);
      const noBtn = container.querySelector(`#ask-no-${sid}`);
      const resultEl = container.querySelector(`#ask-result-${sid}`);
      let dodgeCount = 0;
      const noTexts = ['Wait, really?', 'Nice try!', 'Still hopping...', 'Just press yes!'];

      if (noBtn) {
        const hopAway = () => {
          dodgeCount += 1;
          const dx = (Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 48);
          const dy = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 20);
          noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
          noBtn.textContent = noTexts[dodgeCount % noTexts.length];
          if (yesBtn) {
            yesBtn.style.transform = `scale(${Math.min(1.24, 1 + dodgeCount * 0.06)})`;
          }
        };
        noBtn.addEventListener('mouseenter', hopAway);
        noBtn.addEventListener('click', (e) => {
          e.preventDefault();
          hopAway();
        });
      }

      if (yesBtn && resultEl) {
        yesBtn.addEventListener('click', () => {
          resultEl.hidden = false;
          resultEl.textContent = 'Best answer ever — screenshot this and send it back!';
          if (noBtn) noBtn.style.display = 'none';
          yesBtn.style.transform = 'scale(1.06)';
          Confetti.burst(90, 0.5, 0.55);
          if (gift.chime) SoundBox.playRevealChime();
        });
      }
    }

    // 7. Surprise: Hold-to-Send-a-Hug Meter
    if (gift.surprise === 'hug') {
      const hugBtn = container.querySelector(`#hug-btn-${sid}`);
      const fillEl = container.querySelector(`#hug-fill-${sid}`);
      const capEl = container.querySelector(`#hug-caption-${sid}`);
      let progress = 0;
      let timer = null;

      const setProgress = (val) => {
        progress = Math.max(0, Math.min(100, val));
        if (fillEl) fillEl.style.width = `${progress}%`;
        if (capEl) {
          capEl.textContent = progress >= 100
            ? 'Hug delivered! Maximum warmth unlocked'
            : `Hug meter: ${Math.round(progress)}%`;
        }
        if (progress >= 100) {
          clearInterval(timer);
          timer = null;
          if (hugBtn) hugBtn.classList.remove('pressing');
          Confetti.burst(75, 0.5, 0.55, ['#D65A6F', '#F2B8C0', '#E8A348', '#FFFDF9']);
          if (gift.chime) SoundBox.playRevealChime();
        }
      };

      const startHold = (e) => {
        e.preventDefault();
        if (progress >= 100) {
          setProgress(0);
        }
        hugBtn.classList.add('pressing');
        if (!timer) {
          timer = window.setInterval(() => setProgress(progress + 6), 55);
        }
      };

      const stopHold = () => {
        hugBtn.classList.remove('pressing');
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        // Gentle tap bump so single taps also delight users
        if (progress > 0 && progress < 100) {
          setProgress(Math.min(100, progress + 18));
        }
      };

      if (hugBtn) {
        hugBtn.addEventListener('pointerdown', startHold);
        hugBtn.addEventListener('pointerup', stopHold);
        hugBtn.addEventListener('pointerleave', () => {
          hugBtn.classList.remove('pressing');
          if (timer) {
            clearInterval(timer);
            timer = null;
          }
        });
      }
    }

    // 8. Reseal / Replay buttons
    const replayBtn = container.querySelector('#inside-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => openGiftPlayer(gift, true));
    }
    const resealBtn = container.querySelector('#preview-reseal-btn');
    if (resealBtn) {
      resealBtn.addEventListener('click', () => {
        state.previewMode = 'phone';
        state.previewOpened = false;
        syncPreviewModeUI();
        renderStudioPreview();
      });
    }
  }

  /* Real HTML5 Canvas Gold Foil Scratch-Off */
  function initScratchCard(container, sid, gift) {
    const canvas = container.querySelector(`#scratch-canvas-${sid}`);
    const statusEl = container.querySelector(`#scratch-status-${sid}`);
    const resetBtn = container.querySelector(`[data-reset-scratch="${sid}"]`);
    if (!canvas) return;

    const paintFoil = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, rect.width || 300);
      const h = Math.max(96, rect.height || 112);
      canvas.width = w;
      canvas.height = h;
      canvas.classList.remove('revealed');
      const ctx = canvas.getContext('2d');
      ctx.globalCompositeOperation = 'source-over';

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#E8C57B');
      grad.addColorStop(0.35, '#F6E0AA');
      grad.addColorStop(0.68, '#D7A755');
      grad.addColorStop(1, '#F1D494');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle foil grain speckles
      for (let i = 0; i < 160; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(130,86,25,0.12)';
        ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }

      ctx.fillStyle = '#5E4014';
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✦  SCRATCH HERE TO REVEAL  ✦', w / 2, h / 2);

      if (statusEl) statusEl.textContent = 'Rub gently with your finger or cursor';
    };

    requestAnimationFrame(paintFoil);

    let isScratching = false;
    let revealed = false;

    const scratchAt = (clientX, clientY) => {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = (clientX - rect.left) * (canvas.width / rect.width);
      const y = (clientY - rect.top) * (canvas.height / rect.height);
      const ctx = canvas.getContext('2d');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    };

    const checkReveal = () => {
      if (revealed) return;
      const ctx = canvas.getContext('2d');
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const total = data.length / 4;
      for (let i = 3; i < data.length; i += 32) {
        if (data[i] === 0) cleared += 1;
      }
      const pct = cleared / (total / 8);
      if (pct > 0.44) {
        revealed = true;
        canvas.classList.add('revealed');
        if (statusEl) statusEl.textContent = 'Secret revealed!';
        Confetti.burst(55, 0.5, 0.55);
        if (gift.chime) SoundBox.playPop();
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      isScratching = true;
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isScratching) return;
      scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => {
      if (isScratching) {
        isScratching = false;
        checkReveal();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        revealed = false;
        paintFoil();
      });
    }
  }

  /* Bind envelope opening animation & optional passcode gate */
  function bindEnvelopeInteractions(container, gift, scope, onOpened) {
    const env3d = container.querySelector(`#env-3d-${scope}`);
    const openBtn = container.querySelector(`#env-open-btn-${scope}`);
    const gate = container.querySelector(`#passcode-gate-${scope}`);
    const hasLock = gift.lockEnabled && gift.lockAnswer.trim().length > 0;
    let unlocked = !hasLock;
    let opening = false;

    const triggerOpen = () => {
      if (opening) return;
      if (!unlocked) {
        const input = container.querySelector(`#passcode-input-${scope}`);
        if (input) input.focus();
        showToast('Guess the secret word first!');
        return;
      }
      opening = true;
      if (env3d) env3d.classList.add('opening');
      if (gift.chime) SoundBox.playRevealChime();
      if (gift.confetti) Confetti.burst(88, 0.5, 0.45);
      window.setTimeout(() => onOpened(), 780);
    };

    if (openBtn) {
      openBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerOpen();
      });
    }

    if (env3d) {
      env3d.addEventListener('click', () => triggerOpen());
      env3d.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerOpen();
        }
      });
    }

    if (hasLock && gate) {
      const submitBtn = container.querySelector(`#passcode-submit-${scope}`);
      const input = container.querySelector(`#passcode-input-${scope}`);
      const err = container.querySelector(`#passcode-err-${scope}`);
      const checkCode = () => {
        const guess = (input.value || '').trim().toLowerCase();
        const target = gift.lockAnswer.trim().toLowerCase();
        if (guess === target) {
          unlocked = true;
          err.hidden = true;
          gate.innerHTML = `<p class="passcode-clue" style="color:var(--g-accent);font-weight:700;margin:0;">Unlocked! Tap the wax seal to open ♥</p>`;
          if (gift.chime) SoundBox.playPop();
        } else {
          err.hidden = false;
        }
      };
      submitBtn.addEventListener('click', checkCode);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkCode();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Full-Screen Interactive Gift Player Modal
     ------------------------------------------------------------------------ */
  function openGiftPlayer(gift, startClosed = true) {
    const modal = $('#gift-player-modal');
    const stage = $('#player-stage');
    const label = $('#player-modal-title');
    state.playerGift = cloneGift(gift);
    state.playerOpened = !startClosed;

    if (label) {
      label.textContent = `For ${gift.recipient || 'You'} · ${gift.ribbon || 'Gift Delivery'}`;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    if (startClosed) {
      stage.innerHTML = renderGiftEnvelopeHTML(state.playerGift, 'player');
      bindEnvelopeInteractions(stage, state.playerGift, 'player', () => {
        state.playerOpened = true;
        stage.innerHTML = renderGiftInsideHTML(state.playerGift, 'player', true);
        bindGiftInsideInteractions(stage, state.playerGift, 'player');
        modal.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      stage.innerHTML = renderGiftInsideHTML(state.playerGift, 'player', true);
      bindGiftInsideInteractions(stage, state.playerGift, 'player');
    }
  }

  function closeGiftPlayer() {
    const modal = $('#gift-player-modal');
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     9. Render Template Gallery & Filtering
     ------------------------------------------------------------------------ */
  function renderTemplates(filter = 'all') {
    const grid = $('#templates-grid');
    const list = filter === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.category === filter);

    grid.innerHTML = list
      .map(
        (tpl, idx) => `
      <article class="template-card" style="animation-delay:${idx * 55}ms">
        <div class="template-media">
          <img src="${escapeHtml(tpl.image)}" alt="${escapeHtml(tpl.title)} watercolor illustration" loading="lazy" width="1152" height="864">
          <span class="template-tag">${escapeHtml(tpl.tag)}</span>
        </div>
        <div class="template-body">
          <div class="template-title-row">
            <h3 class="template-title">${escapeHtml(tpl.title)}</h3>
            <span class="template-price">${escapeHtml(tpl.price)}</span>
          </div>
          <p class="template-desc">${escapeHtml(tpl.desc)}</p>
          <div class="template-meta">
            ${tpl.chips.map((c) => `<span class="meta-chip">${escapeHtml(c)}</span>`).join('')}
          </div>
          <div class="template-actions">
            <button type="button" class="btn btn-paper btn-sm" data-preview-tpl="${escapeHtml(tpl.id)}" id="btn-preview-${escapeHtml(tpl.id)}">Preview</button>
            <button type="button" class="btn btn-primary btn-sm" data-customize-tpl="${escapeHtml(tpl.id)}" id="btn-customize-${escapeHtml(tpl.id)}">Customize</button>
          </div>
        </div>
      </article>`
      )
      .join('');

    $$('[data-preview-tpl]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        openGiftPlayer(giftFromTemplate(btn.dataset.previewTpl), true);
      });
    });

    $$('[data-customize-tpl]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        loadGiftIntoStudio(giftFromTemplate(btn.dataset.customizeTpl));
        $('#studio').scrollIntoView({ behavior: 'smooth' });
        showToast(`Loaded "${getTemplate(btn.dataset.customizeTpl).title}" into Studio`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Live Gift Studio Logic
     ------------------------------------------------------------------------ */
  function populateStudioControls() {
    const select = $('#input-template');
    select.innerHTML = TEMPLATES.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.tag)} — ${escapeHtml(t.title)}</option>`).join('');

    const palGrid = $('#palette-grid');
    palGrid.innerHTML = Object.values(PALETTES)
      .map(
        (p) => `
      <button type="button" class="palette-option" data-palette="${p.id}" id="palette-${p.id}">
        <span class="swatch-pair" style="background:linear-gradient(135deg, ${p.bg} 48%, ${p.accent} 52%);"></span>
        <span>${escapeHtml(p.name)}</span>
      </button>`
      )
      .join('');

    $$('[data-palette]', palGrid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioGift.palette = btn.dataset.palette;
        syncStudioFormUI();
        renderStudioPreview();
      });
    });
  }

  function renderMemoryInputs() {
    const wrap = $('#memory-inputs');
    wrap.innerHTML = state.studioGift.memories
      .map(
        (mem, i) => `
      <div class="memory-slot">
        <img src="${escapeHtml(mem.src)}" alt="Polaroid memory ${i + 1}" class="memory-thumb" id="mem-thumb-${i}">
        <div class="memory-slot-fields">
          <input type="text" class="memory-caption-input" data-mem-caption="${i}" value="${escapeHtml(mem.caption)}" maxlength="28" placeholder="Polaroid caption">
        </div>
        <label class="upload-label-btn" for="mem-upload-${i}">Photo</label>
        <input type="file" accept="image/*" class="visually-hidden" id="mem-upload-${i}" data-mem-upload="${i}">
      </div>`
      )
      .join('');

    $$('[data-mem-caption]', wrap).forEach((input) => {
      input.addEventListener('input', () => {
        const idx = Number(input.dataset.memCaption);
        state.studioGift.memories[idx].caption = input.value;
        renderStudioPreview();
      });
    });

    $$('[data-mem-upload]', wrap).forEach((fileInput) => {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const idx = Number(fileInput.dataset.memUpload);
        const reader = new FileReader();
        reader.onload = () => {
          state.studioGift.memories[idx].src = String(reader.result);
          const thumb = $(`#mem-thumb-${idx}`);
          if (thumb) thumb.src = String(reader.result);
          renderStudioPreview();
          showToast('Memory photo added!');
        };
        reader.readAsDataURL(file);
      });
    });
  }

  function syncStudioFormUI() {
    const g = state.studioGift;
    $('#input-template').value = g.templateId;
    $('#input-recipient').value = g.recipient;
    $('#input-sender').value = g.sender;
    $('#input-headline').value = g.headline;
    $('#input-date').value = g.date;
    $('#input-message').value = g.message;
    $('#message-char-count').textContent = `${g.message.length} / 550`;
    $('#input-secret').value = g.secret;
    $('#input-voucher').value = g.voucher;
    $('#input-ribbon').value = g.ribbon;
    $('#input-ask-question').value = g.askQuestion;
    $('#toggle-confetti').checked = !!g.confetti;
    $('#toggle-chime').checked = !!g.chime;
    $('#toggle-lock').checked = !!g.lockEnabled;
    $('#lock-fields').hidden = !g.lockEnabled;
    $('#input-lock-clue').value = g.lockClue || '';
    $('#input-lock-answer').value = g.lockAnswer || '';

    $$('[data-palette]').forEach((b) => b.classList.toggle('active', b.dataset.palette === g.palette));
    $$('[data-font]').forEach((b) => b.classList.toggle('active', b.dataset.font === g.font));
    $$('[data-seal]').forEach((b) => b.classList.toggle('active', b.dataset.seal === g.seal));
    $$('[data-surprise]').forEach((b) => b.classList.toggle('active', b.dataset.surprise === g.surprise));
    renderMemoryInputs();
  }

  function syncPreviewModeUI() {
    $$('[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.previewMode);
    });
  }

  function loadGiftIntoStudio(gift) {
    state.studioGift = cloneGift(gift);
    state.previewMode = 'letter';
    syncStudioFormUI();
    syncPreviewModeUI();
    renderStudioPreview();
  }

  function renderStudioPreview() {
    const viewport = $('#studio-preview-viewport');
    if (!viewport) return;
    if (state.previewMode === 'phone') {
      viewport.innerHTML = renderGiftEnvelopeHTML(state.studioGift, 'preview');
      bindEnvelopeInteractions(viewport, state.studioGift, 'preview', () => {
        state.previewMode = 'letter';
        syncPreviewModeUI();
        renderStudioPreview();
      });
    } else {
      viewport.innerHTML = renderGiftInsideHTML(state.studioGift, 'preview', false);
      bindGiftInsideInteractions(viewport, state.studioGift, 'preview');
    }
  }

  function bindStudioListeners() {
    // Tabs
    $$('.studio-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        $$('.studio-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        $$('.studio-tab-body').forEach((panel) => {
          const match = panel.id === `tab-${target}`;
          panel.classList.toggle('active', match);
          panel.hidden = !match;
        });
      });
    });

    // Template switch inside Studio
    $('#input-template').addEventListener('change', (e) => {
      const next = giftFromTemplate(e.target.value);
      state.studioGift.templateId = next.templateId;
      state.studioGift.palette = next.palette;
      state.studioGift.ribbon = next.ribbon;
      syncStudioFormUI();
      renderStudioPreview();
    });

    // Text inputs -> live update
    const bindField = (id, key, onChange) => {
      const el = $(id);
      el.addEventListener('input', () => {
        state.studioGift[key] = el.value;
        if (onChange) onChange(el.value);
        renderStudioPreview();
      });
    };
    bindField('#input-recipient', 'recipient');
    bindField('#input-sender', 'sender');
    bindField('#input-headline', 'headline');
    bindField('#input-date', 'date');
    bindField('#input-message', 'message', (v) => {
      $('#message-char-count').textContent = `${v.length} / 550`;
    });
    bindField('#input-secret', 'secret');
    bindField('#input-voucher', 'voucher');
    bindField('#input-ribbon', 'ribbon');
    bindField('#input-ask-question', 'askQuestion');
    bindField('#input-lock-clue', 'lockClue');
    bindField('#input-lock-answer', 'lockAnswer');

    // Reset photos
    $('#reset-photos-btn').addEventListener('click', () => {
      const tpl = getTemplate(state.studioGift.templateId);
      state.studioGift.memories = tpl.defaults.memories.map((m) => ({ ...m }));
      renderMemoryInputs();
      renderStudioPreview();
      showToast('Restored watercolor memory scenes');
    });

    // Typography mood
    $$('[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioGift.font = btn.dataset.font;
        syncStudioFormUI();
        renderStudioPreview();
      });
    });

    // Seal choice
    $$('[data-seal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioGift.seal = btn.dataset.seal;
        syncStudioFormUI();
        renderStudioPreview();
      });
    });

    // Surprise picker
    $$('[data-surprise]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioGift.surprise = btn.dataset.surprise;
        state.previewMode = 'letter';
        syncStudioFormUI();
        syncPreviewModeUI();
        renderStudioPreview();
      });
    });

    // Toggles
    $('#toggle-confetti').addEventListener('change', (e) => {
      state.studioGift.confetti = e.target.checked;
    });
    $('#toggle-chime').addEventListener('change', (e) => {
      state.studioGift.chime = e.target.checked;
    });
    $('#toggle-lock').addEventListener('change', (e) => {
      state.studioGift.lockEnabled = e.target.checked;
      $('#lock-fields').hidden = !e.target.checked;
      renderStudioPreview();
    });

    // Preview mode switch
    $$('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.previewMode = btn.dataset.view;
        syncPreviewModeUI();
        renderStudioPreview();
      });
    });

    // Full-screen preview
    $('#studio-fullscreen-btn').addEventListener('click', () => {
      openGiftPlayer(state.studioGift, true);
    });

    // Share link
    $('#studio-share-btn').addEventListener('click', openShareModal);

    // Save draft
    $('#studio-save-btn').addEventListener('click', saveCurrentDraft);

    // Download PNG keepsake
    $('#studio-download-btn').addEventListener('click', downloadKeepsakePNG);
  }

  /* ------------------------------------------------------------------------
     11. Shareable Link Modal
     ------------------------------------------------------------------------ */
  function openShareModal() {
    const hash = encodeGiftToHash(state.studioGift);
    const baseUrl = window.location.href.split('#')[0];
    const url = `${baseUrl}#gift=${hash}`;

    const hasCustomPhoto = state.studioGift.memories.some((m) => m.src.startsWith('data:'));
    $('#share-photo-note').hidden = !hasCustomPhoto;

    $('#share-url-input').value = url;
    const shareText = encodeURIComponent(`I made a little interactive gift page for you, ${state.studioGift.recipient || 'friend'}! Open it here: ${url}`);
    $('#share-whatsapp-btn').href = `https://wa.me/?text=${shareText}`;
    $('#share-email-btn').href = `mailto:?subject=${encodeURIComponent(`A little gift page for ${state.studioGift.recipient || 'you'}`)}&body=${shareText}`;
    $('#share-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeShareModal() {
    $('#share-modal').hidden = true;
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     12. Saved Drafts (localStorage)
     ------------------------------------------------------------------------ */
  function readDrafts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeDrafts(drafts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
    } catch {
      showToast('Storage full — try removing an old draft or large photo.');
    }
    updateSavedBadge();
  }

  function updateSavedBadge() {
    const count = readDrafts().length;
    const badge = $('#saved-count');
    if (!badge) return;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  function saveCurrentDraft() {
    const drafts = readDrafts();
    const entry = {
      id: `draft-${Date.now()}`,
      savedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      gift: cloneGift(state.studioGift),
    };
    drafts.unshift(entry);
    writeDrafts(drafts.slice(0, 12));
    renderSavedList();
    showToast(`Saved draft for ${state.studioGift.recipient || 'your gift'}`);
  }

  function renderSavedList() {
    const listEl = $('#saved-list');
    const drafts = readDrafts();
    if (drafts.length === 0) {
      listEl.innerHTML = `<div class="saved-empty">No saved drafts yet.<br>Customize a card in the Live Studio and hit <strong>Save Draft</strong>.</div>`;
      return;
    }

    listEl.innerHTML = drafts
      .map((d) => {
        const tpl = getTemplate(d.gift.templateId);
        return `
        <article class="saved-item">
          <img src="${escapeHtml(tpl.image)}" alt="${escapeHtml(tpl.title)}">
          <div class="saved-item-body">
            <strong>For ${escapeHtml(d.gift.recipient || 'Someone special')}</strong>
            <small>${escapeHtml(tpl.title)} · ${escapeHtml(d.savedAt)}</small>
            <div class="saved-item-actions">
              <button type="button" class="btn btn-paper btn-sm" data-draft-load="${d.id}" style="padding:6px 12px;font-size:0.76rem;">Edit</button>
              <button type="button" class="btn btn-primary btn-sm" data-draft-open="${d.id}" style="padding:6px 12px;font-size:0.76rem;">Open</button>
              <button type="button" class="text-btn" data-draft-del="${d.id}" style="margin-left:auto;font-size:0.76rem;color:var(--ink-muted);">Delete</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    $$('[data-draft-load]', listEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = readDrafts().find((x) => x.id === btn.dataset.draftLoad);
        if (!found) return;
        loadGiftIntoStudio(found.gift);
        closeSavedDrawer();
        $('#studio').scrollIntoView({ behavior: 'smooth' });
        showToast('Draft loaded into Studio');
      });
    });

    $$('[data-draft-open]', listEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = readDrafts().find((x) => x.id === btn.dataset.draftOpen);
        if (!found) return;
        closeSavedDrawer();
        openGiftPlayer(found.gift, true);
      });
    });

    $$('[data-draft-del]', listEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = readDrafts().filter((x) => x.id !== btn.dataset.draftDel);
        writeDrafts(next);
        renderSavedList();
        showToast('Draft removed');
      });
    });
  }

  function openSavedDrawer() {
    renderSavedList();
    $('#saved-drawer-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSavedDrawer() {
    $('#saved-drawer-backdrop').hidden = true;
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     13. Download High-Res Printable Keepsake Card PNG
     ------------------------------------------------------------------------ */
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const paragraphs = String(text || '').split('\n');
    let curY = y;
    paragraphs.forEach((para) => {
      const words = para.split(/\s+/);
      let line = '';
      words.forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, curY);
          line = word;
          curY += lineHeight;
        } else {
          line = test;
        }
      });
      if (line) {
        ctx.fillText(line, x, curY);
        curY += lineHeight;
      }
      curY += lineHeight * 0.35;
    });
    return curY;
  }

  async function downloadKeepsakePNG() {
    const g = state.studioGift;
    const p = getPalette(g.palette);
    const tpl = getTemplate(g.templateId);
    const W = 1200;
    const H = 1520;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    // Background paper
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, W, H);

    // Outer card sheet
    const pad = 64;
    ctx.save();
    ctx.shadowColor = 'rgba(43, 30, 35, 0.12)';
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = p.card;
    roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 42);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = p.border;
    ctx.lineWidth = 2;
    roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 42);
    ctx.stroke();

    // Load illustration safely
    const artX = pad + 44;
    const artY = pad + 44;
    const artW = W - (pad + 44) * 2;
    const artH = 660;
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = tpl.image;
      });
      ctx.save();
      roundRect(ctx, artX, artY, artW, artH, 28);
      ctx.clip();
      const ratio = Math.max(artW / img.width, artH / img.height);
      const dw = img.width * ratio;
      const dh = img.height * ratio;
      ctx.drawImage(img, artX + (artW - dw) / 2, artY + (artH - dh) / 2, dw, dh);
      ctx.restore();
    } catch {
      ctx.fillStyle = p.accentSoft;
      roundRect(ctx, artX, artY, artW, artH, 28);
      ctx.fill();
    }

    // Ribbon badge
    ctx.fillStyle = 'rgba(255, 253, 249, 0.94)';
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    const ribText = (g.ribbon || 'SPECIAL DELIVERY').toUpperCase();
    const ribW = ctx.measureText(ribText).width + 54;
    roundRect(ctx, W / 2 - ribW / 2, artY + 26, ribW, 48, 24);
    ctx.fill();
    ctx.fillStyle = p.accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ribText, W / 2, artY + 50);

    // Date stamp
    let cursorY = artY + artH + 74;
    ctx.fillStyle = p.soft;
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText((g.date || '').toUpperCase(), W / 2, cursorY);

    // Headline
    cursorY += 72;
    ctx.fillStyle = p.ink;
    ctx.font = g.font === 'handwritten'
      ? '700 78px "Caveat", cursive'
      : '500 58px "Fraunces", Georgia, serif';
    cursorY = wrapCanvasText(ctx, g.headline || `For ${g.recipient}`, W / 2, cursorY, 860, 68);

    // Letter body
    cursorY += 24;
    ctx.fillStyle = p.soft;
    ctx.font = '400 28px "Plus Jakarta Sans", sans-serif';
    cursorY = wrapCanvasText(ctx, g.message || '', W / 2, cursorY, 820, 44);

    // Signature
    ctx.fillStyle = p.accent;
    ctx.font = '600 58px "Caveat", cursive';
    ctx.fillText(`— ${g.sender || 'With love'}`, W / 2, Math.min(H - 172, Math.max(cursorY + 34, 1270)));

    // Tiny footer watermark
    ctx.fillStyle = p.soft;
    ctx.globalAlpha = 0.65;
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Made with MeowPages · Interactive Digital Keepsake', W / 2, H - 108);
    ctx.globalAlpha = 1;

    const link = document.createElement('a');
    link.download = `meowpages-${(g.recipient || 'gift').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Keepsake PNG downloaded!');
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ------------------------------------------------------------------------
     14. Global UI Bindings (Hero, Header, Filters, FAQ, Modals, Hash Load)
     ------------------------------------------------------------------------ */
  function bindGlobalUI() {
    // Sticky header glass transition
    const header = $('#site-header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });

    // Mobile drawer
    const mobileBtn = $('#mobile-menu-btn');
    const mobileDrawer = $('#mobile-drawer');
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    $$('.mobile-nav-link, .mobile-cta', mobileDrawer).forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Audio toggle
    $('#audio-toggle-btn').addEventListener('click', () => SoundBox.toggleAmbient());
    $('#footer-chime-btn').addEventListener('click', () => SoundBox.toggleAmbient());

    // Hero 3D tilt parallax
    const heroStage = $('#hero-stage');
    const heroCard = $('#hero-art-card');
    if (heroStage && heroCard && !prefersReducedMotion) {
      heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroCard.style.transform = `rotateY(${nx * 7}deg) rotateX(${-ny * 6}deg)`;
      });
      heroStage.addEventListener('mouseleave', () => {
        heroCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    // Hero interactive wax seal click
    $('#hero-seal-btn').addEventListener('click', () => {
      const note = $('#hero-secret-note');
      note.hidden = !note.hidden;
      if (!note.hidden) {
        Confetti.burst(60, 0.72, 0.42);
        SoundBox.playPop();
      }
    });
    $('#hero-note-open-btn').addEventListener('click', () => {
      $('#hero-secret-note').hidden = true;
      openGiftPlayer(giftFromTemplate('rooftop-moon'), true);
    });
    $('#hero-polaroid-btn').addEventListener('click', () => {
      openGiftPlayer(giftFromTemplate('matcha-besties'), true);
    });

    // Demo gift triggers
    const openDemo = () => openGiftPlayer(giftFromTemplate('birthday-cake'), true);
    $('#hero-demo-btn').addEventListener('click', openDemo);
    $('#closing-demo-btn').addEventListener('click', openDemo);
    $('#footer-demo-btn').addEventListener('click', openDemo);

    // Filter pills
    $$('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const f = pill.dataset.filter;
        state.activeFilter = f;
        $$('.filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderTemplates(f);
      });
    });

    // Footer quick filter links
    $$('[data-quick-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        const f = link.dataset.quickFilter;
        const targetPill = $(`#filter-${f}`);
        if (targetPill) targetPill.click();
      });
    });

    // FAQ accordion
    $$('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const panel = $(`#${trigger.getAttribute('aria-controls')}`);
        const willOpen = panel.hidden;
        $$('.faq-item').forEach((other) => {
          other.classList.remove('open');
          const ot = $('.faq-trigger', other);
          const op = $('.faq-panel', other);
          if (ot) ot.setAttribute('aria-expanded', 'false');
          if (op) op.hidden = true;
        });
        if (willOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });

    // Gift player controls
    $('#player-close-btn').addEventListener('click', closeGiftPlayer);
    $('#player-replay-btn').addEventListener('click', () => {
      if (state.playerGift) openGiftPlayer(state.playerGift, true);
    });
    $('#player-customize-btn').addEventListener('click', () => {
      if (state.playerGift) {
        loadGiftIntoStudio(state.playerGift);
        closeGiftPlayer();
        $('#studio').scrollIntoView({ behavior: 'smooth' });
        showToast('Loaded into Live Studio');
      }
    });

    // Share modal controls
    $('#share-close-btn').addEventListener('click', closeShareModal);
    $('#share-modal').addEventListener('click', (e) => {
      if (e.target.id === 'share-modal') closeShareModal();
    });
    $('#copy-share-url-btn').addEventListener('click', async () => {
      const val = $('#share-url-input').value;
      try {
        await navigator.clipboard.writeText(val);
        showToast('Gift link copied to clipboard!');
      } catch {
        $('#share-url-input').select();
        document.execCommand('copy');
        showToast('Gift link copied!');
      }
    });
    $('#share-open-btn').addEventListener('click', () => {
      closeShareModal();
      openGiftPlayer(state.studioGift, true);
    });

    // Saved drafts drawer controls
    $('#open-saved-btn').addEventListener('click', openSavedDrawer);
    $('#footer-saved-btn').addEventListener('click', openSavedDrawer);
    $('#saved-close-btn').addEventListener('click', closeSavedDrawer);
    $('#saved-drawer-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'saved-drawer-backdrop') closeSavedDrawer();
    });

    // Escape closes active modal/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!$('#saved-drawer-backdrop').hidden) closeSavedDrawer();
      else if (!$('#share-modal').hidden) closeShareModal();
      else if (!$('#gift-player-modal').hidden) closeGiftPlayer();
      else if (!$('#hero-secret-note').hidden) $('#hero-secret-note').hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     15. Boot Application
     ------------------------------------------------------------------------ */
  function init() {
    Confetti.init();
    renderTemplates('all');
    populateStudioControls();
    syncStudioFormUI();
    syncPreviewModeUI();
    renderStudioPreview();
    bindStudioListeners();
    bindGlobalUI();
    updateSavedBadge();

    // Auto-open shared gift link if present (#gift=...)
    const hash = window.location.hash || '';
    if (hash.startsWith('#gift=')) {
      const decoded = decodeGiftFromHash(hash.slice(6));
      if (decoded) {
        loadGiftIntoStudio(decoded);
        openGiftPlayer(decoded, true);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
