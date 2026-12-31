(function () {
  'use strict';

  const chapters = window.DASARA_CHAPTERS || [];
  const W = 6000, H = 1500;
  const stage = document.getElementById('stage');
  const svg = document.getElementById('world');
  const hotspotLayer = document.getElementById('hotspotLayer');
  const caption = document.getElementById('stageCaption');
  const tourProgress = document.getElementById('tourProgress');
  const tourBar = document.getElementById('tourBar');
  const tourCount = document.getElementById('tourCount');
  const hint = document.getElementById('stageHint');
  const minimapWindow = document.getElementById('minimapWindow');
  const dialog = document.getElementById('chapterDialog');
  const dialogContent = document.getElementById('dialogContent');
  const playBtn = document.getElementById('playBtn');
  const stopButtons = Array.from(document.querySelectorAll('.stop'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    cx: 1650,
    cy: 805,
    w: 2260,
    aspect: 1.88,
    active: 1,
    dragging: false,
    tour: null,
    camTween: null
  };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function bounds() {
    const h = state.w / state.aspect;
    return {
      minCx: Math.min(state.cx, state.w / 2),
      maxCx: Math.max(state.cx, W - state.w / 2),
      minCy: H / 2,
      maxCy: H / 2,
      h: h
    };
  }

  function clampCamera() {
    const minW = state.aspect < 1.35 ? 760 : 620;
    const maxW = state.aspect < 1.35 ? 2600 : 4300;
    state.w = clamp(state.w, minW, maxW);
    const halfW = state.w / 2;
    const halfH = state.w / state.aspect / 2;
    state.cx = clamp(state.cx, halfW, W - halfW);
    state.cy = clamp(state.cy, halfH, H - halfH);
  }

  function applyCamera() {
    clampCamera();
    const h = state.w / state.aspect;
    const x = state.cx - state.w / 2;
    const y = state.cy - h / 2;
    svg.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${state.w.toFixed(2)} ${h.toFixed(2)}`);
    updateOverlays();
  }

  function updateOverlays() {
    const rect = stage.getBoundingClientRect();
    const w = rect.width || 1, h = rect.height || 1;
    const vh = state.w / state.aspect;
    const vx = state.cx - state.w / 2;
    const vy = state.cy - vh / 2;
    const sx = w / state.w;
    const fade = 0.1;
    for (const btn of hotspotButtons) {
      const wx = +btn.dataset.x, wy = +btn.dataset.y;
      const px = (wx - vx) * sx;
      const py = (wy - vy) * sx;
      btn.style.left = px + 'px';
      btn.style.top = py + 'px';
      const vis = px > 12 && px < w - 12 && py > 42 && py < h - 68;
      btn.style.opacity = vis ? '1' : '0';
      btn.style.pointerEvents = vis ? 'auto' : 'none';
      btn.setAttribute('aria-hidden', vis ? 'false' : 'true');
      btn.tabIndex = vis ? 0 : -1;
    }
    if (minimapWindow) {
      const left = clamp((state.cx - state.w / 2) / W, 0, 1) * 100;
      const width = clamp(state.w / W, 0.035, 1) * 100;
      minimapWindow.style.left = left + '%';
      minimapWindow.style.width = width + '%';
    }
    // gentle fade of edge captions when far from active scene
    caption.style.opacity = '';
  }

  // ---------- hotspots ----------
  const hotspotLayerEl = hotspotLayer;
  const hotspotButtons = chapters.map(function (c, i) {
    const b = document.createElement('button');
    b.className = 'hotspot' + (c.id === 'torch' || c.id === 'lights' ? ' is-night' : '');
    b.type = 'button';
    b.dataset.x = c.hotspot.x;
    b.dataset.y = c.hotspot.y;
    b.setAttribute('aria-label', `Open picture ${c.roman}: ${c.title}`);
    b.innerHTML = `<span class="label">${c.hotspot.label}</span><span class="dot" aria-hidden="true"></span>`;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      openChapter(i, true);
    });
    hotspotLayerEl.appendChild(b);
    return b;
  });

  // ---------- camera tween ----------
  function easeInOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function tweenCamera(target, duration) {
    if (state.camTween) cancelAnimationFrame(state.camTween.id);
    return new Promise(function (resolve) {
      const from = { cx: state.cx, cy: state.cy, w: state.w };
      const t0 = performance.now();
      const dur = reduceMotion ? 1 : (duration == null ? 1500 : duration);
      const id = { raf: 0, cancelled: false };
      state.camTween = id;
      function frame(now) {
        if (id.cancelled) { resolve(false); return; }
        const t = clamp((now - t0) / dur, 0, 1);
        const k = easeInOut(t);
        state.cx = from.cx + (target.cx - from.cx) * k;
        state.cy = from.cy + (target.cy - from.cy) * k;
        state.w = from.w + (target.w - from.w) * k;
        applyCamera();
        if (t < 1) id.raf = requestAnimationFrame(frame);
        else { state.camTween = null; resolve(true); }
      }
      id.raf = requestAnimationFrame(frame);
    });
  }

  function cancelCameraTween() {
    if (state.camTween) {
      state.camTween.cancelled = true;
      cancelAnimationFrame(state.camTween.raf);
      state.camTween = null;
    }
  }

  function focusCameraFor(i, duration) {
    const c = chapters[i];
    const f = Object.assign({}, c.focus);
    // adapt effective view width for portrait screens
    if (state.aspect < 1.35) f.w = Math.max(f.w * 0.86, 880);
    if (state.aspect > 2.2) f.w = f.w * 1.05;
    return tweenCamera(f, duration);
  }

  function setActive(i) {
    state.active = i;
    stopButtons.forEach(function (b, k) {
      const on = k === i;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-current', on ? 'true' : 'false');
    });
    hotspotButtons.forEach(function (b, k) {
      b.style.zIndex = k === i ? '4' : '';
    });
  }

  // ---------- chapter dialog ----------
  function renderDialog(i) {
    const c = chapters[i];
    const facts = c.facts.map(function (f) {
      return `<article><h3>${f.k}</h3><p>${f.t}${f.url ? ` <a href="${f.url}" target="_blank" rel="noopener">Source</a>` : ''}</p></article>`;
    }).join('');
    dialogContent.innerHTML = `
      <button class="dialog-close" type="button" aria-label="Close picture" data-close>&times;</button>
      <span class="dialog-roman">Picture ${c.roman} &middot; ${c.kicker}</span>
      <h2>${c.title}</h2>
      <p class="dialog-lede">${c.lede}</p>
      <p>${c.body}</p>
      <div class="dialog-facts">${facts}</div>
      <div class="dialog-actions">
        <a href="${c.sourceUrl}" target="_blank" rel="noopener">Read the source behind this picture &nearr;</a>
        <div class="dialog-nav">
          <button type="button" data-step="-1">&larr; Previous</button>
          <button type="button" data-step="1">Next &rarr;</button>
        </div>
      </div>`;
    dialogContent.querySelector('[data-close]').addEventListener('click', function () { dialog.close(); });
    dialogContent.querySelectorAll('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        const next = (i + Number(b.dataset.step) + chapters.length) % chapters.length;
        dialog.close();
        openChapter(next, true);
      });
    });
  }

  function openChapter(i, moveCamera) {
    stopTour(false);
    setActive(i);
    renderDialog(i);
    if (!dialog.open) dialog.showModal();
    if (moveCamera !== false) focusCameraFor(i, 1300);
  }

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  // ---------- tour ----------
  function wait(ms, token) {
    return new Promise(function (resolve) {
      const t = setTimeout(function () { resolve(!token || !token.cancelled); }, ms);
      if (token) token.timers.push({ t: t, resolve: resolve });
    });
  }

  function showCaption(c) {
    caption.innerHTML = `<span class="cap-kicker">${c.roman} &middot; ${c.kicker}</span><strong>${c.title}</strong><span class="cap-text">${c.caption}</span>`;
    caption.classList.add('is-visible');
  }

  async function startTour() {
    if (state.tour) { stopTour(true); return; }
    dialog.close();
    const token = { cancelled: false, timers: [] };
    state.tour = token;
    playBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h4v12H7zM13 6h4v12h-4z"/></svg><span>Stop</span>';
    playBtn.setAttribute('aria-label', 'Stop the picture reel');
    tourProgress.classList.add('is-visible');
    hint.classList.add('is-hidden');
    if (sound.on && !sound.ctx) startSound();
    for (let i = 0; i < chapters.length; i++) {
      if (token.cancelled) break;
      setActive(i);
      tourCount.textContent = chapters[i].roman + ' / VI';
      tourBar.style.width = Math.round((i / chapters.length) * 100) + '%';
      showCaption(chapters[i]);
      await focusCameraFor(i, i === 0 ? 1900 : 1700);
      if (token.cancelled) break;
      tourBar.style.width = Math.round(((i + 0.7) / chapters.length) * 100) + '%';
      await wait(5200, token);
    }
    if (state.tour === token) {
      tourBar.style.width = '100%';
      await wait(500, token);
      if (state.tour === token) stopTour(false);
    }
  }

  function stopTour(clearCaption) {
    const token = state.tour;
    if (!token) return;
    state.tour = null;
    token.cancelled = true;
    token.timers.forEach(function (tm) { clearTimeout(tm.t); tm.resolve(false); });
    cancelCameraTween();
    playBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg><span>Play <span class="optional">the </span><span class="play-label-long">reel</span></span>';
    playBtn.setAttribute('aria-label', 'Play the guided picture reel');
    tourProgress.classList.remove('is-visible');
    if (clearCaption !== false) caption.classList.remove('is-visible');
  }

  playBtn.addEventListener('click', startTour);

  stopButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      stopTour(false);
      caption.classList.remove('is-visible');
      const i = Number(b.dataset.index);
      setActive(i);
      focusCameraFor(i, 1500);
    });
  });

  // ---------- pointer / wheel / keyboard ----------
  const pointers = new Map();
  let dragStart = null;
  let pinchStart = null;

  function pointerDistance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function pointerMid(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.controls') || e.target.closest('.hotspot') || e.target.closest('.minimap')) return;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stopTour(false);
    cancelCameraTween();
    if (pointers.size === 1) {
      state.dragging = true;
      stage.classList.add('is-dragging');
      dragStart = { x: e.clientX, y: e.clientY, cx: state.cx, cy: state.cy };
      hint.classList.add('is-hidden');
    } else if (pointers.size === 2) {
      const pts = Array.from(pointers.values());
      pinchStart = { dist: pointerDistance(pts[0], pts[1]), w: state.w, mid: pointerMid(pts[0], pts[1]), cx: state.cx, cy: state.cy };
      dragStart = null;
    }
  });

  stage.addEventListener('pointermove', function (e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const rect = stage.getBoundingClientRect();
    if (pointers.size === 2 && pinchStart) {
      const pts = Array.from(pointers.values());
      const dist = pointerDistance(pts[0], pts[1]);
      const mid = pointerMid(pts[0], pts[1]);
      const scale = pinchStart.dist / Math.max(20, dist);
      state.w = clamp(pinchStart.w * scale, 620, 4300);
      const dxMid = mid.x - pinchStart.mid.x;
      const dyMid = mid.y - pinchStart.mid.y;
      state.cx = pinchStart.cx - dxMid * (state.w / rect.width);
      state.cy = pinchStart.cy - dyMid * (state.w / rect.width);
      applyCamera();
      return;
    }
    if (state.dragging && dragStart) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      const unit = state.w / rect.width;
      state.cx = dragStart.cx - dx * unit;
      state.cy = dragStart.cy - dy * unit;
      applyCamera();
    }
  });

  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 0) {
      state.dragging = false;
      dragStart = null;
      stage.classList.remove('is-dragging');
    } else if (pointers.size === 1) {
      const p = Array.from(pointers.values())[0];
      dragStart = { x: p.x, y: p.y, cx: state.cx, cy: state.cy };
      state.dragging = true;
    }
  }
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  stage.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && e.buttons === 0) endPointer(e); });

  stage.addEventListener('wheel', function (e) {
    e.preventDefault();
    stopTour(false);
    cancelCameraTween();
    const rect = stage.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;
    const vh = state.w / state.aspect;
    const wx = state.cx - state.w / 2 + mx * state.w;
    const wy = state.cy - vh / 2 + my * vh;
    const factor = Math.exp(clamp(e.deltaY, -180, 180) * 0.0014);
    const newW = clamp(state.w * factor, 620, 4300);
    const newH = newW / state.aspect;
    state.cx = wx - (mx - .5) * newW;
    state.cy = wy - (my - .5) * newH;
    state.w = newW;
    applyCamera();
    hint.classList.add('is-hidden');
  }, { passive: false });

  stage.addEventListener('keydown', function (e) {
    const pan = state.w * 0.08;
    let handled = true;
    if (e.key === 'ArrowLeft') state.cx -= pan;
    else if (e.key === 'ArrowRight') state.cx += pan;
    else if (e.key === 'ArrowUp') state.cy -= pan;
    else if (e.key === 'ArrowDown') state.cy += pan;
    else if (e.key === '+' || e.key === '=') zoomBy(0.85);
    else if (e.key === '-' || e.key === '_') zoomBy(1.18);
    else if (e.key === 'Home') { state.cx = 1650; state.w = 2260; state.cy = 805; }
    else handled = false;
    if (handled) { e.preventDefault(); stopTour(false); applyCamera(); hint.classList.add('is-hidden'); }
  });

  function zoomBy(factor) {
    stopTour(false);
    cancelCameraTween();
    state.w *= factor;
    applyCamera();
  }

  document.getElementById('zoomIn').addEventListener('click', function () { zoomBy(0.82); });
  document.getElementById('zoomOut').addEventListener('click', function () { zoomBy(1.22); });
  document.getElementById('zoomReset').addEventListener('click', function () {
    stopTour(false);
    tweenCamera({ cx: 1650, cy: 805, w: 2260 }, 1100);
  });

  // double click to zoom in
  stage.addEventListener('dblclick', function (e) {
    if (e.target.closest('.controls') || e.target.closest('.hotspot')) return;
    const rect = stage.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;
    const vh = state.w / state.aspect;
    const wx = state.cx - state.w / 2 + mx * state.w;
    const wy = state.cy - vh / 2 + my * vh;
    const newW = clamp(state.w * 0.66, 620, 4300);
    const newH = newW / state.aspect;
    tweenCamera({ cx: wx - (mx - .5) * newW, cy: wy - (my - .5) * newH, w: newW }, 600);
  });

  // ---------- size ----------
  function resize() {
    const rect = stage.getBoundingClientRect();
    state.aspect = rect.width / Math.max(1, rect.height);
    if (state.aspect < 1.35) state.w = Math.max(state.w, 1050);
    applyCamera();
  }
  new ResizeObserver(resize).observe(stage);
  window.addEventListener('resize', resize);

  // ---------- living details ----------
  const ears = Array.from(document.querySelectorAll('.e-ear'));
  const trunks = Array.from(document.querySelectorAll('.e-trunk'));
  const tails = Array.from(document.querySelectorAll('.e-tail'));
  const howdahs = Array.from(document.querySelectorAll('.howdah'));
  const drumArms = Array.from(document.querySelectorAll('.drum-arm'));
  const dancers = Array.from(document.querySelectorAll('.dancer'));
  const drummers = Array.from(document.querySelectorAll('.drummer'));
  const horses = Array.from(document.querySelectorAll('.horse'));

  function phaseOf(el, fallback) {
    const host = el.closest('[data-phase]');
    return host ? Number(host.dataset.phase) || 0 : (fallback || 0);
  }

  let lastTick = 0;
  let stageVisible = true;
  new IntersectionObserver(function (entries) {
    stageVisible = entries[0].isIntersecting;
    stage.classList.toggle('is-paused', !stageVisible);
  }, { rootMargin: '80px' }).observe(stage);

  function animate(t) {
    // The picture is a hand-drawn stage, not a 60 fps game: twelve beats a second is plenty.
    if (!reduceMotion && stageVisible && !document.hidden) {
      if (t - lastTick < 78) {
        requestAnimationFrame(animate);
        return;
      }
      lastTick = t;
      const ts = t / 1000;
      ears.forEach(function (el, i) {
        const ph = phaseOf(el, i * 1.3);
        const a = Math.sin(ts * 1.45 + ph * 1.7) * 6 + Math.sin(ts * .42 + ph) * 2;
        el.setAttribute('transform', `${el.dataset.base} rotate(${a.toFixed(2)})`);
      });
      trunks.forEach(function (el, i) {
        const ph = phaseOf(el, i * .9);
        const a = Math.sin(ts * .95 + ph * 1.3) * 4.2;
        el.setAttribute('transform', `${el.dataset.base} rotate(${a.toFixed(2)})`);
      });
      tails.forEach(function (el, i) {
        const ph = phaseOf(el, i * .7);
        const a = Math.sin(ts * 1.15 + ph * .8) * 8;
        el.setAttribute('transform', `${el.dataset.base} rotate(${a.toFixed(2)})`);
      });
      howdahs.forEach(function (el, i) {
        const ph = phaseOf(el, i * .8);
        const a = Math.sin(ts * 1.05 + ph) * 1.15;
        el.setAttribute('transform', `${el.dataset.base} rotate(${a.toFixed(2)})`);
      });
      drumArms.forEach(function (el, i) {
        const ph = Number(el.dataset.phase) || 0;
        const side = el.dataset.side === 'L' ? 1 : -1;
        const beat = Math.pow(Math.max(0, Math.sin(ts * 3.4 + ph * 1.7 + (side > 0 ? 0 : Math.PI))), 3);
        const a = side * (24 + beat * 28);
        el.setAttribute('transform', `${el.dataset.base} rotate(${a.toFixed(2)})`);
      });
      dancers.forEach(function (el, i) {
        const a = Math.sin(ts * 1.6 + i) * 2.4;
        el.setAttribute('transform', `${el.dataset.base} rotate(${a.toFixed(2)})`);
      });
      drummers.forEach(function (el, i) {
        const ph = Number(el.dataset.phase) || 0;
        const b = Math.abs(Math.sin(ts * 1.7 + ph));
        el.setAttribute('transform', `${el.dataset.base} translate(0,${(-2.5 * b).toFixed(2)})`);
      });
      horses.forEach(function (el, i) {
        const ph = Number(el.dataset.phase) || i;
        const bob = Math.sin(ts * 5.3 + ph * 1.4) * 4.5;
        const tilt = Math.sin(ts * 5.3 + ph * 1.4 + .9) * 1.8;
        el.setAttribute('transform', `${el.dataset.base} translate(0,${bob.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      });
    }
    requestAnimationFrame(animate);
  }

  // add base transforms for dynamic groups that need them
  horses.forEach(function (el) { el.dataset.base = el.getAttribute('transform'); });

  // ---------- ambient sound (synthesized, opt-in) ----------
  const sound = { on: false, ctx: null, master: null, timers: [] };
  const soundBtn = document.getElementById('soundBtn');

  function buildReed(ctx, freq, gainVal, type) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.value = gainVal;
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.Q.value = .4;
    lfo.frequency.value = .07 + Math.random() * .04;
    lfoGain.gain.value = gainVal * .4;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(sound.master);
    osc.start();
    lfo.start();
    return { osc: osc, gain: gain };
  }

  function startSound() {
    if (sound.ctx) { sound.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    sound.ctx = ctx;
    sound.master = ctx.createGain();
    sound.master.gain.value = 0;
    sound.master.connect(ctx.destination);
    sound.master.gain.linearRampToValueAtTime(.22, ctx.currentTime + 1.8);

    // soft tanpura-like drone on A, E, A
    buildReed(ctx, 110, .028, 'triangle');
    buildReed(ctx, 164.81, .018, 'sine');
    buildReed(ctx, 220, .014, 'sine');
    buildReed(ctx, 330, .006, 'sine');

    // quiet wind
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const white = Math.random() * 2 - 1; last = (last + .02 * white) / 1.02; d[i] = last * 3.2; }
    const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 440;
    const ng = ctx.createGain(); ng.gain.value = .06;
    noise.connect(nf); nf.connect(ng); ng.connect(sound.master); noise.start();

    // distant temple bell every few seconds
    function bell() {
      if (!sound.on || !sound.ctx) return;
      const now = ctx.currentTime;
      [660, 990, 1320].forEach(function (f, i) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(i === 0 ? .055 : .022, now + .015);
        g.gain.exponentialRampToValueAtTime(.0001, now + 3.4 - i * .5);
        o.connect(g); g.connect(sound.master);
        o.start(now); o.stop(now + 3.6);
      });
      const next = 6500 + Math.random() * 5500;
      sound.timers.push(setTimeout(bell, next));
    }
    sound.timers.push(setTimeout(bell, 1800));
  }

  function stopSound() {
    sound.timers.forEach(clearTimeout);
    sound.timers = [];
    if (sound.ctx) sound.ctx.suspend();
  }

  soundBtn.addEventListener('click', function () {
    sound.on = !sound.on;
    soundBtn.setAttribute('aria-pressed', String(sound.on));
    soundBtn.textContent = sound.on ? 'Sound on' : 'Sound off';
    if (sound.on) startSound(); else stopSound();
  });

  // ---------- editorial cards ----------
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      const i = Number(b.dataset.open) || 0;
      if (reduceMotion) document.getElementById('picture').scrollIntoView({ block: 'start' });
      openChapter(i, true);
    });
  });

  // ---------- boot ----------
  resize();
  setActive(1);
  requestAnimationFrame(animate);

  // expose a few hooks for QA
  window.DASARA_APP = {
    state: state,
    chapters: chapters,
    goTo: function (i) { stopTour(false); setActive(i); return focusCameraFor(i, reduceMotion ? 1 : 1300); },
    openChapter: openChapter,
    stopTour: stopTour,
    startTour: startTour
  };
})();
