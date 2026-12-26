/* Birthday world — app logic. Content lives in js/content.js. */
(() => {
  'use strict';

  const C = window.BIRTHDAY || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLocalPreview = location.protocol === 'file:' ||
    ['localhost', '127.0.0.1', ''].includes(location.hostname);

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const filled = (v) => typeof v === 'string' ? v.trim() !== '' : v != null;
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
  const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];

  const PAGES = [
    { id: 'welcome',    label: 'Welcome' },
    { id: 'memories',   label: 'Our Memories' },
    { id: 'friendship', label: 'Our Friendship' },
    { id: 'letter',     label: 'Your Letter' },
    { id: 'reasons',    label: 'Why You’re Special' },
    { id: 'wish',       label: 'Make a Wish' },
  ];

  /* ---------------- text binding ---------------- */
  function bindText() {
    const derived = {
      brand: `for ${C.name || 'you'}`,
      yearsWord: NUMBER_WORDS[C.years] || String(C.years || ''),
    };
    $$('[data-bind]').forEach((el) => {
      const key = el.dataset.bind;
      const val = key in derived ? derived[key] : get(key);
      if (filled(val)) el.textContent = val;
      else el.hidden = true;
    });
    if (C.name) document.title = `Happy Birthday, ${C.name} ♡`;
  }

  /* ---------------- cakes ---------------- */
  function cakeHTML(count) {
    const n = Math.max(1, Math.min(9, Number(count) || 5));
    const candles = Array.from({ length: n }, (_, i) =>
      `<span class="candle" style="--i:${i}"><span class="flame"></span><span class="smoke"></span></span>`).join('');
    const sprinkles = Array.from({ length: 14 }, (_, i) =>
      `<i style="--x:${(i * 37) % 100}%;--y:${20 + ((i * 53) % 60)}%;--a:${(i * 47) % 180}deg"></i>`).join('');
    return `
      <div class="cake" aria-hidden="true">
        <div class="candles">${candles}</div>
        <div class="tier tier-top"><span class="drip"></span><span class="berries">♥ ♥ ♥</span></div>
        <div class="tier tier-bottom"><span class="drip"></span><span class="sprinkles">${sprinkles}</span></div>
        <div class="plate"></div>
      </div>`;
  }

  /* ---------------- gallery ---------------- */
  const LAYOUTS = ['polaroid', 'scrapbook', 'collage'];
  const LAYOUT_TITLES = {
    polaroid: ['little polaroids', 'snapshots of us'],
    scrapbook: ['the scrapbook', 'taped in with love'],
    collage: ['our collage', 'all the in-betweens'],
  };
  let galleryList = [];

  function renderGallery() {
    const root = $('#gallery');
    const photos = (C.photos || []).filter((p) => p && (filled(p.src) || filled(p.video)));

    if (!photos.length) {
      root.innerHTML = isLocalPreview
        ? draftNote('No photos yet. Put your photos in <b>images/photos/</b> and list them under <b>photos</b> in <b>js/content.js</b>.')
        : '';
      return;
    }

    // Explicit layouts win; the rest are spread evenly across the three styles in order.
    const groups = { polaroid: [], scrapbook: [], collage: [] };
    const auto = photos.filter((p) => !LAYOUTS.includes(p.layout));
    photos.forEach((p) => { if (LAYOUTS.includes(p.layout)) groups[p.layout].push(p); });
    const per = Math.ceil(auto.length / 3);
    auto.forEach((p, i) => groups[LAYOUTS[Math.min(2, Math.floor(i / Math.max(per, 1)))]].push(p));

    galleryList = [...groups.polaroid, ...groups.scrapbook, ...groups.collage];
    let idx = 0;
    root.innerHTML = LAYOUTS.filter((l) => groups[l].length).map((layout) => {
      const items = groups[layout].map((p, i) => photoFigure(p, idx++, layout, i)).join('');
      const [title, sub] = LAYOUT_TITLES[layout];
      return `
        <section class="gallery-block">
          <h3 class="block-title">${title} <span>${sub}</span></h3>
          <div class="g-${layout}" style="--cols:${Math.min(3, groups[layout].length)}">${items}</div>
        </section>`;
    }).join('');
  }

  function photoFigure(p, index, layout, i) {
    const rot = [-3.5, 2.5, -1.5, 3, -2.5, 1.8][i % 6];
    const cap = filled(p.caption) ? `<span class="cap">${esc(p.caption)}</span>` : '';
    const date = filled(p.date) ? `<time>${esc(p.date)}</time>` : '';
    const thumb = [p.thumb, p.poster, p.src].find(filled);
    const kind = filled(p.video) ? 'video' : 'photo';
    return `
      <figure class="ph ph-${layout}${kind === 'video' ? ' is-video' : ''}" style="--r:${rot}deg;--d:${(i % 8) * 60}ms">
        <button class="ph-btn" type="button" data-gallery="${index}" aria-label="${kind === 'video' ? 'Play video' : 'Open photo'}${p.caption ? ': ' + esc(p.caption) : ''}">
          <img src="${esc(thumb)}" alt="${esc(p.caption || (kind === 'video' ? 'a video of us' : 'a photo of us'))}" loading="lazy" decoding="async">
          ${kind === 'video' ? '<span class="play-badge" aria-hidden="true">▶</span>' : ''}
        </button>
        ${cap || date ? `<figcaption>${cap}${date}</figcaption>` : ''}
      </figure>`;
  }

  /* ---------------- timeline ---------------- */
  const KINDS = {
    milestone: { icon: '⭐', label: 'milestone' },
    funny:     { icon: '😂', label: 'funny memory' },
    adventure: { icon: '🗺️', label: 'adventure' },
    memory:    { icon: '💗', label: 'favorite memory' },
  };
  let timelineList = [];

  function renderTimeline() {
    const root = $('#timeline');
    const entries = (C.timeline || []).filter(Boolean);
    const real = entries.filter((e) => filled(e.title) || filled(e.story));
    timelineList = real.filter((e) => filled(e.photo)).map((e) => ({ src: e.photo, caption: e.title, date: e.when }));

    if (!real.length && !isLocalPreview) {
      root.outerHTML = '<p class="page-intro" style="text-align:center">…and a whole lot more stories still to write. ♡</p>';
      return;
    }

    let photoIdx = 0;
    root.innerHTML = entries.map((e, i) => {
      const kind = KINDS[e.kind] || KINDS.memory;
      const isReal = filled(e.title) || filled(e.story);
      if (!isReal) {
        if (!isLocalPreview) return '';
        return `
          <li class="tl-item tl-draft reveal">
            <span class="tl-dot">${kind.icon}</span>
            <div class="tl-card">
              <span class="tl-kind">${kind.label}</span>
              <p class="draft-text">✎ Your story #${i + 1} goes here — fill in <b>timeline</b> in <b>js/content.js</b>.<br><small>(This reminder only shows on your computer, never on the live site.)</small></p>
            </div>
          </li>`;
      }
      const photo = filled(e.photo)
        ? `<button class="tl-photo" type="button" data-timeline="${photoIdx++}" aria-label="Open photo"><img src="${esc(e.photo)}" alt="${esc(e.title || 'memory')}" loading="lazy" decoding="async"></button>`
        : '';
      return `
        <li class="tl-item reveal kind-${esc(e.kind || 'memory')}">
          <span class="tl-dot">${kind.icon}</span>
          <div class="tl-card">
            <div class="tl-meta">${filled(e.when) ? `<span class="tl-when">${esc(e.when)}</span>` : ''}<span class="tl-kind">${kind.label}</span></div>
            ${filled(e.title) ? `<h3 class="tl-title">${esc(e.title)}</h3>` : ''}
            ${photo}
            ${filled(e.story) ? `<p class="tl-story">${esc(e.story).replace(/\n/g, '<br>')}</p>` : ''}
          </div>
        </li>`;
    }).join('');
  }

  /* ---------------- letter ---------------- */
  function renderLetter() {
    const paras = ((C.letter && C.letter.paragraphs) || []).filter(filled);
    $('#letter-body').innerHTML = paras.map((p, i) => `<p style="--d:${400 + i * 350}ms">${esc(p)}</p>`).join('');
    const env = $('#envelope');
    env.addEventListener('click', () => {
      if (env.classList.contains('open')) return;
      env.classList.add('open');
      $('#envelope-hint').textContent = '♡';
      setTimeout(() => {
        $('#envelope-stage').classList.add('done');
        const paper = $('#letter-paper');
        paper.hidden = false;
        requestAnimationFrame(() => paper.classList.add('show'));
        paper.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        hearts(innerWidth / 2, innerHeight * 0.35, 14);
      }, reduceMotion ? 50 : 1700);
    });
  }

  /* ---------------- reasons ---------------- */
  function renderReasons() {
    const reasons = (C.reasons || []).filter((r) => r && (filled(r.title) || filled(r.message)));
    const root = $('#reasons');
    root.innerHTML = reasons.map((r, i) => `
      <button class="reason mood-${esc(r.mood || 'sweet')}" type="button" aria-pressed="false" style="--d:${i * 60}ms">
        <span class="reason-inner">
          <span class="reason-face reason-front">
            <span class="reason-num">no. ${i + 1}</span>
            <span class="reason-emoji">${esc(r.emoji || '💗')}</span>
            <span class="reason-title">${esc(r.title)}</span>
            <span class="reason-tap">tap to flip</span>
          </span>
          <span class="reason-face reason-back"><span class="reason-msg">${esc(r.message)}</span></span>
        </span>
      </button>`).join('');

    const seen = new Set();
    const count = $('#reasons-count');
    const update = () => {
      count.textContent = seen.size === reasons.length
        ? `You found all ${reasons.length}… but honestly, there are a million more. 💗`
        : `${reasons.length} little reasons — you've opened ${seen.size}.`;
    };
    update();
    $$('.reason', root).forEach((card, i) => card.addEventListener('click', () => {
      const on = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', on);
      if (on && !seen.has(i)) {
        seen.add(i);
        const r = card.getBoundingClientRect();
        hearts(r.left + r.width / 2, r.top + r.height / 2, 6);
        if (seen.size === reasons.length) confettiShower(1800);
        update();
      }
    }));
  }

  /* ---------------- finale ---------------- */
  function setupFinale() {
    const btn = $('#wish-btn');
    const card = $('#finale-card');
    const cake = $('[data-cake="finale"] .cake');
    btn.addEventListener('click', () => {
      btn.disabled = true;
      $('#wish-hint').textContent = 'Wishing… 🌬️';
      $$('.candle', cake).forEach((c, i) => setTimeout(() => c.classList.add('out'), 250 + i * 220));
      const delay = 400 + $$('.candle', cake).length * 220;
      setTimeout(() => {
        $('#wish-hint').textContent = 'Your wish is on its way. ✨';
        btn.hidden = true;
        confettiShower(4500);
        card.hidden = false;
        requestAnimationFrame(() => card.classList.add('show'));
        setTimeout(() => card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 500);
      }, delay);
    });
    $('#relight-btn').addEventListener('click', () => {
      $$('.candle', cake).forEach((c) => c.classList.remove('out'));
      card.classList.remove('show');
      card.hidden = true;
      btn.hidden = false;
      btn.disabled = false;
      $('#wish-hint').textContent = 'Make another wish — birthdays deserve two. ✨';
      cake.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }

  /* ---------------- router & page transitions ---------------- */
  let current = null;

  function renderNav() {
    $('#dots').innerHTML = PAGES.map((p, i) =>
      `<a href="#${p.id}" class="dot" data-to="${p.id}" aria-label="${i + 1}. ${p.label}"><span class="dot-label">${p.label}</span></a>`).join('');
  }

  function renderPager(id) {
    const i = PAGES.findIndex((p) => p.id === id);
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    $('#pager').innerHTML = `
      ${prev ? `<a class="btn btn-soft" href="#${prev.id}">← <span class="lbl-full">${prev.label}</span><span class="lbl-short">Back</span></a>` : '<span></span>'}
      ${next ? `<a class="btn" href="#${next.id}">${next.label} →</a>` : ''}`;
    $('#pager').hidden = id === 'welcome';
  }

  function show(id, instant = false) {
    if (!PAGES.some((p) => p.id === id)) id = 'welcome';
    if (id === current) return;
    const next = $(`.page[data-page="${id}"]`);
    const prev = current && $(`.page[data-page="${current}"]`);
    current = id;

    $$('.dot').forEach((d) => d.toggleAttribute('aria-current', d.dataset.to === id));
    document.body.dataset.page = id;

    const enter = () => {
      next.hidden = false;
      renderPager(id);
      window.scrollTo(0, 0);
      next.classList.remove('leaving');
      void next.offsetWidth; // restart animation
      next.classList.add('entering');
      setTimeout(() => next.classList.remove('entering'), 900);
      observeReveals(next);
    };

    if (prev && !instant && !reduceMotion) {
      prev.classList.add('leaving');
      setTimeout(() => { prev.hidden = true; prev.classList.remove('leaving'); enter(); }, 380);
    } else {
      if (prev) prev.hidden = true;
      enter();
    }
  }

  function route(instant) { show(location.hash.replace(/^#\/?/, '') || 'welcome', instant); }

  /* reveal-on-scroll */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((ents) => ents.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: 0.15 })
    : null;
  function observeReveals(scope) {
    $$('.reveal:not(.in)', scope).forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
  }

  /* ---------------- lightbox ---------------- */
  const LB = { list: [], i: 0, lastFocus: null };

  function openLightbox(list, i) {
    if (!list.length) return;
    LB.list = list; LB.lastFocus = document.activeElement;
    const box = $('#lightbox');
    box.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => box.classList.add('show'));
    showSlide(i);
    $('#lb-close').focus();
  }
  function showSlide(i) {
    const n = LB.list.length;
    LB.i = (i + n) % n;
    const p = LB.list[LB.i];
    const img = $('#lb-img');
    const vid = $('#lb-video');
    stopVideo();
    if (filled(p.video)) {
      img.hidden = true;
      vid.hidden = false;
      vid.poster = p.poster || '';
      vid.src = p.video;
      vid.play().catch(() => {}); // fine if the browser waits for a tap
    } else {
      vid.hidden = true;
      img.hidden = false;
      img.classList.remove('loaded');
      img.onload = () => img.classList.add('loaded');
      img.src = p.src;
      img.alt = p.caption || 'a photo of us';
    }
    $('#lb-caption').textContent = p.caption || '';
    $('#lb-date').textContent = p.date || '';
    $('#lb-count').textContent = n > 1 ? `${LB.i + 1} / ${n}` : '';
    $('#lb-prev').hidden = $('#lb-next').hidden = n < 2;
    // preload neighbour
    const nb = LB.list[(LB.i + 1) % n];
    if (n > 1 && filled(nb.src)) new Image().src = nb.src;
  }
  function stopVideo() {
    const vid = $('#lb-video');
    if (!vid.hidden) { vid.pause(); vid.removeAttribute('src'); vid.load(); }
    resumeMusicAfterVideo();
  }
  // Background music steps aside while a video plays, then comes back.
  let musicWasOn = false;
  function resumeMusicAfterVideo() { if (musicWasOn) { musicWasOn = false; Music.play(); } }
  function closeLightbox() {
    const box = $('#lightbox');
    box.classList.remove('show');
    stopVideo();
    document.body.classList.remove('no-scroll');
    setTimeout(() => { box.hidden = true; }, 250);
    if (LB.lastFocus) LB.lastFocus.focus();
  }
  function setupLightbox() {
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-gallery]');
      if (g) return openLightbox(galleryList, Number(g.dataset.gallery));
      const t = e.target.closest('[data-timeline]');
      if (t) return openLightbox(timelineList, Number(t.dataset.timeline));
    });
    $('#lb-close').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', () => showSlide(LB.i - 1));
    $('#lb-next').addEventListener('click', () => showSlide(LB.i + 1));
    $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if ($('#lightbox').hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showSlide(LB.i - 1);
      else if (e.key === 'ArrowRight') showSlide(LB.i + 1);
      else if (e.key === 'Tab') { // keep focus inside
        const f = $$('#lightbox button:not([hidden])');
        const at = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    const vid = $('#lb-video');
    vid.addEventListener('play', () => { if (Music.playing) { musicWasOn = true; Music.pause(); } });
    vid.addEventListener('pause', resumeMusicAfterVideo);

    let x0 = null;
    const box = $('#lightbox');
    box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) showSlide(LB.i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------------- music ---------------- */
  const Music = {
    playing: false, audio: null, ctx: null, timer: null, nextAt: 0,

    async play() {
      const file = C.music && C.music.file;
      if (filled(file) && this.audio !== false) {
        try {
          if (!this.audio) { this.audio = new Audio(file); this.audio.loop = true; this.audio.volume = 0.6; }
          await this.audio.play();
          return this.set(true);
        } catch (err) {
          console.warn('Could not play music file, using the music box instead:', err);
          this.audio = false;
        }
      }
      this.playSynth();
      this.set(true);
    },
    pause() {
      if (this.audio) this.audio.pause();
      if (this.ctx) this.ctx.suspend();
      this.set(false);
    },
    toggle() { this.playing ? this.pause() : this.play(); },
    set(on) {
      this.playing = on;
      const b = $('#music-btn');
      b.setAttribute('aria-pressed', on);
      b.classList.toggle('on', on);
      $('.music-label', b).textContent = on ? 'Pause music' : 'Play music';
      $('.music-icon', b).textContent = on ? '❚❚' : '♪';
    },

    /* A gentle original music-box arrangement of "Happy Birthday" (public domain melody). */
    playSynth() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (this.ctx) { this.ctx.resume(); return; }
      const ctx = this.ctx = new AC();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2);
      // soft dreamy echo
      const delay = ctx.createDelay(); delay.delayTime.value = 0.32;
      const fb = ctx.createGain(); fb.gain.value = 0.32;
      const wet = ctx.createGain(); wet.gain.value = 0.3;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      master.connect(ctx.destination);
      master.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(ctx.destination);

      const beat = 0.62;
      const MEL = [[0,67,.75],[.75,67,.25],[1,69,1],[2,67,1],[3,72,1],[4,71,2],
        [6,67,.75],[6.75,67,.25],[7,69,1],[8,67,1],[9,74,1],[10,72,2],
        [12,67,.75],[12.75,67,.25],[13,79,1],[14,76,1],[15,72,1],[16,71,1],[17,69,1],
        [18,77,.75],[18.75,77,.25],[19,76,1],[20,72,1],[21,74,1],[22,72,3]];
      const BASS = [[1,48],[2,55],[3,52],[4,43],[5,50],[7,43],[8,47],[9,50],[10,48],[11,52],
        [13,48],[14,52],[15,55],[16,41],[17,45],[19,48],[20,52],[21,43],[22,48],[23,55],[24,52]];
      const LOOP = 27;
      const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

      const tine = (t, midi, len, vol) => {
        const f = freq(midi);
        [[1, vol], [2.01, vol * 0.18], [3.98, vol * 0.06]].forEach(([mult, v], k) => {
          const o = ctx.createOscillator(); const g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = f * mult;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(v, t + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, t + len * (k ? 0.5 : 1));
          o.connect(g); g.connect(master);
          o.start(t); o.stop(t + len + 0.05);
        });
      };
      const scheduleLoop = (t0) => {
        MEL.forEach(([b, m, d]) => tine(t0 + b * beat, m + 12, Math.max(1.1, d * beat * 2), 0.16));
        BASS.forEach(([b, m]) => tine(t0 + b * beat, m + 12, 1.4, 0.05));
      };
      this.nextAt = ctx.currentTime + 0.15;
      const tick = () => {
        if (this.nextAt - ctx.currentTime < 1.5) { scheduleLoop(this.nextAt); this.nextAt += LOOP * beat; }
      };
      tick();
      this.timer = setInterval(tick, 300);
    },
  };

  /* ---------------- ambient floaters ---------------- */
  function ambient() {
    const root = $('#ambient');
    const glyphs = ['♡', '✿', '✦', '❀', '✧', '♥', '🌸', '✨', '💗'];
    const n = reduceMotion ? 0 : (innerWidth < 600 ? 14 : 24);
    root.innerHTML = Array.from({ length: n }, (_, i) => {
      const g = glyphs[i % glyphs.length];
      const size = 12 + Math.random() * 18;
      return `<span style="left:${Math.random() * 100}%;font-size:${size}px;--dur:${14 + Math.random() * 16}s;--delay:${-Math.random() * 30}s;--sway:${(Math.random() * 60 - 30).toFixed(0)}px;--o:${(0.25 + Math.random() * 0.4).toFixed(2)}">${g}</span>`;
    }).join('') + Array.from({ length: reduceMotion ? 0 : 10 }, () =>
      `<b class="twinkle" style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;--delay:${-Math.random() * 4}s">✦</b>`).join('');
  }

  /* ---------------- confetti & hearts (canvas) ---------------- */
  const FX = { parts: [], running: false };
  const COLORS = ['#f7a8c4', '#fcd5e3', '#c9b6f0', '#ffe9b8', '#ffffff', '#e889ab', '#b9e3d6'];
  const canvas = $('#confetti');
  const cx = canvas.getContext('2d');
  function sizeCanvas() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn(x, y, opts = {}) {
    const shapes = opts.shapes || ['rect', 'circle', 'heart'];
    FX.parts.push({
      x, y,
      vx: opts.vx ?? (Math.random() - 0.5) * 10,
      vy: opts.vy ?? (-Math.random() * 11 - 3),
      g: opts.g ?? 0.22,
      size: opts.size ?? (6 + Math.random() * 7),
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      color: opts.color || COLORS[(Math.random() * COLORS.length) | 0],
      shape: shapes[(Math.random() * shapes.length) | 0],
      life: 0, max: opts.max ?? (140 + Math.random() * 60),
    });
    if (!FX.running) { FX.running = true; requestAnimationFrame(frame); }
  }
  function drawHeart(s) {
    cx.beginPath();
    cx.moveTo(0, s * 0.3);
    cx.bezierCurveTo(-s, -s * 0.4, -s * 0.4, -s * 1.1, 0, -s * 0.45);
    cx.bezierCurveTo(s * 0.4, -s * 1.1, s, -s * 0.4, 0, s * 0.3);
    cx.fill();
  }
  function frame() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    FX.parts = FX.parts.filter((p) => p.life < p.max && p.y < innerHeight + 40);
    FX.parts.forEach((p) => {
      p.life++; p.vy += p.g; p.vx *= 0.99; p.vy = Math.min(p.vy, 6);
      p.x += p.vx + Math.sin(p.life / 12) * 0.6; p.y += p.vy; p.rot += p.vr;
      cx.save();
      cx.globalAlpha = Math.max(0, 1 - Math.max(0, p.life - p.max * 0.7) / (p.max * 0.3));
      cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.color;
      if (p.shape === 'rect') cx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      else if (p.shape === 'circle') { cx.beginPath(); cx.arc(0, 0, p.size / 2.6, 0, 7); cx.fill(); }
      else drawHeart(p.size * 0.7);
      cx.restore();
    });
    if (FX.parts.length) requestAnimationFrame(frame);
    else { FX.running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function confettiBurst(x, y, n = 80) { for (let i = 0; i < n; i++) spawn(x, y); }
  function confettiShower(ms = 3000) {
    if (reduceMotion) return confettiBurst(innerWidth / 2, innerHeight / 2, 40);
    confettiBurst(innerWidth * 0.2, innerHeight * 0.75, 70);
    confettiBurst(innerWidth * 0.8, innerHeight * 0.75, 70);
    const end = performance.now() + ms;
    (function rain() {
      for (let i = 0; i < 4; i++) spawn(Math.random() * innerWidth, -20, { vx: (Math.random() - 0.5) * 2, vy: Math.random() * 2, g: 0.06, max: 400 });
      if (performance.now() < end) setTimeout(rain, 60);
    })();
  }
  function hearts(x, y, n = 10) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) spawn(x, y, { shapes: ['heart'], g: -0.04, vy: -Math.random() * 3 - 1, vx: (Math.random() - 0.5) * 5, size: 10 + Math.random() * 10, max: 90, color: ['#f7a8c4', '#e889ab', '#c9b6f0'][i % 3] });
  }

  /* ---------------- local-preview checklist ---------------- */
  function draftNote(html) { return `<div class="draft-note">✎ ${html}<br><small>(Only you see this note while previewing on your computer.)</small></div>`; }
  function checklist() {
    if (!isLocalPreview) return;
    const todo = [];
    const media = (C.photos || []).filter((p) => p && (filled(p.src) || filled(p.video)));
    if (!media.length) todo.push('add photos');
    const empty = (C.timeline || []).filter((e) => e && !filled(e.title) && !filled(e.story)).length;
    if (empty) todo.push(`${empty} timeline stor${empty === 1 ? 'y' : 'ies'} to write`);
    if (!todo.length) return;
    const el = document.createElement('div');
    el.className = 'checklist';
    el.innerHTML = `<b>Preview only · still to do:</b> ${todo.map(esc).join(' · ')} <small>(edit js/content.js)</small>`;
    document.body.appendChild(el);
  }

  /* ---------------- boot ---------------- */
  function init() {
    bindText();
    $$('.cake-slot').forEach((s) => { s.innerHTML = cakeHTML(C.candles); });
    renderNav();
    renderGallery();
    renderTimeline();
    renderLetter();
    renderReasons();
    setupFinale();
    setupLightbox();
    ambient();
    sizeCanvas();
    checklist();
    addEventListener('resize', sizeCanvas);
    addEventListener('hashchange', () => route(false));

    $('#music-btn').addEventListener('click', () => Music.toggle());
    $('#open-surprise').addEventListener('click', () => {
      if (!Music.playing) Music.play();
      const r = $('#open-surprise').getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, r.top, 60);
      setTimeout(() => { location.hash = 'memories'; }, reduceMotion ? 0 : 650);
    });
    document.addEventListener('keydown', (e) => {
      if (!$('#lightbox').hidden || e.target.closest('input,textarea')) return;
      const i = PAGES.findIndex((p) => p.id === current);
      if (e.key === 'ArrowRight' && PAGES[i + 1]) location.hash = PAGES[i + 1].id;
      if (e.key === 'ArrowLeft' && PAGES[i - 1]) location.hash = PAGES[i - 1].id;
    });

    route(true);
    document.body.classList.add('ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
