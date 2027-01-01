/* The Dasara Pattam: a live single-canvas pattam.
   Ten leaves are rasterised at runtime from the code-generated SVG in art.js.
   A Blood ink and wash module compiled to WebAssembly adds the overview wash,
   focused leaf reveal and drifting motes. No bitmap image files are used. */
(function () {
  'use strict';

  const DAYS = window.DASARA_CHAPTERS || [];
  const ART = window.DASARA_PAINTINGS;
  const canvas = document.getElementById('stage');
  const mainCtx = canvas.getContext('2d', { alpha: false });
  let ctx = mainCtx;
  const sr = document.getElementById('sr');
  if (!DAYS.length || !ART || !mainCtx) return;

  const FONT_SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
  const FONT_SANS = 'Manrope, "Helvetica Neue", Arial, sans-serif';
  const FONT_KANNADA = '"Noto Serif Kannada", "Noto Sans Kannada", "Tunga", serif';

  const PAPER = '#e8d8ba';
  const INK = '#241b17';
  const MADDER = '#8d3a2b';
  const MADDER_D = '#6e261d';
  const GOLD = '#c18d2f';
  const GOLD_L = '#f2d58e';
  const CREAM = '#f6ead2';
  const MUTED = '#6b4a35';

  const LW = 1000;
  const LH = 1280;
  const TOP_MARGIN = 190;
  const BOTTOM_MARGIN = 140;
  const LABEL_ZONE = 160;
  const GAP_X = 96;
  const GAP_Y = 200;
  const ROPE_Y = 98;
  const MAX_ZOOM = 1.15;

  const ARCH_CLIP = new Path2D('M 124 1092 L 124 346 C 124 254 186 194 274 168 C 352 145 422 136 462 114 C 480 104 491 98 500 88 C 509 98 520 104 538 114 C 578 136 648 145 726 168 C 814 194 876 254 876 346 L 876 1092 Z');
  const NOTES_URLS = [
    { label: 'Mysuru Dasara: Navaratri', url: 'https://mysoredasara.gov.in/navaratri', meta: 'mysoredasara.gov.in' },
    { label: 'Mysuru Dasara: Jamboo Savari procession', url: 'https://mysoredasara.gov.in/procession', meta: 'mysoredasara.gov.in' },
    { label: 'Golden Howdah, Mysore Palace', url: 'https://mysorepalace.karnataka.gov.in/golden_howdah.html', meta: 'mysorepalace.karnataka.gov.in' },
    { label: 'Star of Mysore: Dasara is here', url: 'https://starofmysore.com/dasara-is-here/', meta: 'starofmysore.com' },
    { label: 'Star of Mysore: Dasara alankara at hill temple', url: 'https://starofmysore.com/dasara-alankara-at-hill-temple/', meta: 'starofmysore.com' },
    { label: 'Rao, The Dasara in Mysore (1936)', url: 'https://archive.org/stream/in.ernet.dli.2015.181403/2015.181403.The-Dasara-In-Mysore_djvu.txt', meta: 'archive.org' },
    { label: 'Mysore painting, Government of India', url: 'https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Miscellaneous/Folk_Painting/Mysore_Painting/Mysore_Paintingwebpage.html', meta: 'handicrafts.nic.in' },
    { label: "Mysore painting process, D'source", url: 'https://www.dsource.in/resource/mysore-painting/mysore-painting-process', meta: 'dsource.in' },
    { label: 'The Hindu: documenting a living heritage', url: 'https://www.thehindu.com/news/national/karnataka/mysuru-dasara-a-peep-into-documentation-of-a-living-heritage/article68736119.ece', meta: 'thehindu.com' },
    { label: 'Izlune Town, Kevin Ngo (MIT)', url: 'https://github.com/kevintngo/izlune-town', meta: 'github.com' },
    { label: 'Blood compiler release v0.0.28', url: 'https://github.com/anomalyco/blood/releases/tag/v0.0.28', meta: 'github.com' }
  ];

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad2 = (v) => String(v).padStart(2, '0');

  function roundRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  }

  function archPath(c, cx, top, w, h) {
    const r = w / 2;
    const spring = top + Math.min(h * 0.42, r * 1.05);
    c.beginPath();
    c.moveTo(cx - r, top + h);
    c.lineTo(cx - r, spring);
    c.bezierCurveTo(cx - r, top + (spring - top) * 0.28, cx - r * 0.42, top, cx, top);
    c.bezierCurveTo(cx + r * 0.42, top, cx + r, top + (spring - top) * 0.28, cx + r, spring);
    c.lineTo(cx + r, top + h);
    c.closePath();
  }

  function pointInRect(p, r) {
    return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
  }

  const glyphWidthCache = new Map();

  function charWidth(ch) {
    const font = ctx.font;
    let map = glyphWidthCache.get(font);
    if (!map) {
      map = new Map();
      glyphWidthCache.set(font, map);
    }
    let w = map.get(ch);
    if (w === undefined) {
      w = ctx.measureText(ch).width;
      map.set(ch, w);
    }
    return w;
  }

  function measureTracked(text, spacing) {
    const chars = Array.from(String(text));
    let total = 0;
    for (const ch of chars) total += charWidth(ch);
    total += Math.max(0, chars.length - 1) * spacing;
    return total;
  }

  function drawTracked(text, x, y, spacing, align) {
    const chars = Array.from(String(text));
    if (!chars.length) return 0;
    const widths = chars.map(charWidth);
    let total = widths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * spacing;
    let cx = x;
    if (align === 'center') cx = x - total / 2;
    else if (align === 'right') cx = x - total;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += widths[i] + spacing;
    }
    ctx.textAlign = prevAlign;
    return total;
  }

  function wrapText(text, maxW, maxLines, font) {
    const prev = ctx.font;
    if (font) ctx.font = font;
    const words = String(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (line && ctx.measureText(test).width > maxW) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    let cut = false;
    if (maxLines && lines.length > maxLines) {
      lines.length = maxLines;
      cut = true;
    }
    if (cut && lines.length) {
      let last = lines[lines.length - 1];
      while (last.length > 1 && ctx.measureText(last + '...').width > maxW) last = last.slice(0, -1);
      lines[lines.length - 1] = last.replace(/\s+$/, '') + '...';
    }
    ctx.font = prev;
    return lines;
  }

  /* ------------------------------------------------------------------ */
  /* State                                                               */
  /* ------------------------------------------------------------------ */

  let W = 0;
  let H = 0;
  let DPR = 1;
  let narrow = false;
  let TOP_H = 64;
  let BOTTOM_H = 66;

  let layout = null;
  let mode = 'loading';
  let selected = 0;
  let notesOpen = false;
  let notesScroll = 0;
  let notesMax = 0;
  let notesRect = { x: 0, y: 0, w: 0, h: 0 };
  let loadError = '';
  let loadedCount = 0;

  const reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let motionUser = false;
  let motionOn = !(reducedQuery && reducedQuery.matches);
  let ambient = 0;
  let dirty = true;

  let cam = { x: 0, y: 0, zoom: 0.2 };
  let goal = null;
  let inertia = null;

  let tour = { active: false, idx: 0, elapsed: 0, done: false };

  const mouse = { x: -1, y: -1 };
  const pointers = new Map();
  let press = null;
  let drag = null;
  let dragActive = false;
  let pinch = null;
  let lastMove = { x: 0, y: 0, t: 0, vx: 0, vy: 0 };

  let hits = [];
  let tabKeys = [];
  let focusKey = null;
  let hoverHit = null;
  let hoverLeaf = -1;
  let cursorNow = '';

  const leafImgs = new Array(DAYS.length).fill(null);
  const leafCards = new Array(DAYS.length).fill(null);
  const hiCache = new Map();
  const hiLoading = new Set();
  let shadowSprite = null;

  let paperTexture = null;
  let backdropCanvas = null;
  let worldLayer = null;
  let worldLayerCtx = null;
  let worldLayerKey = '';

  /* ------------------------------------------------------------------ */
  /* Sound: opt-in tanpura drone and small bell                          */
  /* ------------------------------------------------------------------ */

  const soundSupported = !!(window.AudioContext || window.webkitAudioContext);
  let soundOn = false;
  let audio = null;
  let suspendTimer = 0;

  function makeNoiseBuffer(actx) {
    const len = Math.floor(actx.sampleRate * 3);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buf;
  }

  function buildAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const actx = new Ctx();
    const master = actx.createGain();
    master.gain.value = 0;
    master.connect(actx.destination);

    const droneGain = actx.createGain();
    droneGain.gain.value = 0.45;
    droneGain.connect(master);

    const lowpass = actx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 680;
    lowpass.Q.value = 0.4;
    lowpass.connect(droneGain);

    const voices = [
      [110.0, 'sine', 0.035, -4],
      [110.0, 'triangle', 0.015, 3],
      [165.0, 'sine', 0.025, 2],
      [220.0, 'sine', 0.02, -2],
      [330.0, 'sine', 0.01, 4]
    ];
    voices.forEach((v) => {
      const osc = actx.createOscillator();
      osc.type = v[1];
      osc.frequency.value = v[0];
      osc.detune.value = v[3];
      const gain = actx.createGain();
      gain.gain.value = v[2];
      osc.connect(gain);
      gain.connect(lowpass);
      osc.start();
    });

    const lfo = actx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = actx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain);
    lfoGain.connect(droneGain.gain);
    lfo.start();

    const noise = actx.createBufferSource();
    noise.buffer = makeNoiseBuffer(actx);
    noise.loop = true;
    const bandpass = actx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 420;
    bandpass.Q.value = 0.6;
    const windGain = actx.createGain();
    windGain.gain.value = 0.018;
    noise.connect(bandpass);
    bandpass.connect(windGain);
    windGain.connect(master);
    noise.start();

    const windLfo = actx.createOscillator();
    windLfo.frequency.value = 0.09;
    const windLfoGain = actx.createGain();
    windLfoGain.gain.value = 0.006;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windGain.gain);
    windLfo.start();

    return { ctx: actx, master: master };
  }

  function rampMaster(value, seconds) {
    if (!audio) return;
    const now = audio.ctx.currentTime;
    const param = audio.master.gain;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(value, now + seconds);
  }

  function ringBell() {
    if (!audio || !soundOn || audio.ctx.state !== 'running') return;
    const actx = audio.ctx;
    const t = actx.currentTime + 0.02;
    const scale = [1, 1.125, 1.25, 1.3333, 1.5, 1.6667, 1.7778, 1.875, 2, 2.25];
    const base = 440 * (scale[selected] || 1);
    [[base, 0.035, 2.6], [base * 2, 0.012, 1.7], [base * 3, 0.005, 1.2]].forEach((p) => {
      const osc = actx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = p[0];
      const gain = actx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(p[1], t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
      osc.connect(gain);
      gain.connect(audio.master);
      osc.start(t);
      osc.stop(t + p[2] + 0.06);
    });
  }

  function toggleSound() {
    if (!soundSupported) {
      announce('Ambient sound is not available in this browser.');
      return;
    }
    if (!audio) {
      try {
        audio = buildAudio();
      } catch (err) {
        announce('Ambient sound could not start in this browser.');
        return;
      }
    }
    soundOn = !soundOn;
    if (soundOn) {
      if (suspendTimer) { clearTimeout(suspendTimer); suspendTimer = 0; }
      const startPromise = audio.ctx.resume();
      const begin = () => {
        if (!soundOn) return;
        rampMaster(0.9, 0.6);
        ringBell();
      };
      if (startPromise && typeof startPromise.then === 'function') startPromise.then(begin).catch(() => {});
      else begin();
      announce('Ambient sound on. A soft tanpura drone and a bell on each leaf.');
    } else {
      rampMaster(0, 0.25);
      suspendTimer = setTimeout(() => {
        suspendTimer = 0;
        if (!soundOn && audio && audio.ctx.state === 'running') {
          try { audio.ctx.suspend(); } catch (err) {}
        }
      }, 320);
      announce('Ambient sound off.');
    }
    syncState();
    dirty = true;
  }

  /* ------------------------------------------------------------------ */
  /* Canvas sizing, layout and camera                                    */
  /* ------------------------------------------------------------------ */

  function computeLayout() {
    narrow = W < 760;
    TOP_H = narrow ? 96 : 64;
    BOTTOM_H = 66;
    const cols = W / Math.max(1, H) > 1.12 ? 5 : 3;
    const rows = Math.ceil(DAYS.length / cols);
    const worldW = cols * LW + (cols - 1) * GAP_X + 180 * 2;
    const worldH = TOP_MARGIN + rows * LH + (rows - 1) * GAP_Y + LABEL_ZONE + BOTTOM_MARGIN;
    const leaves = [];
    for (let i = 0; i < DAYS.length; i++) {
      const row = Math.floor(i / cols);
      const col = i % cols;
      const inRow = row === rows - 1 ? DAYS.length - row * cols : cols;
      const rowW = inRow * LW + (inRow - 1) * GAP_X;
      const startX = (worldW - rowW) / 2;
      leaves.push({
        x: startX + col * (LW + GAP_X),
        y: TOP_MARGIN + row * (LH + GAP_Y)
      });
    }
    layout = { cols, rows, leaves, worldW, worldH };
  }

  function overviewView() {
    const ax = 14;
    const ay = TOP_H + 2;
    const aw = W - 28;
    const ah = H - TOP_H - 2 - BOTTOM_H - 6;
    const z = Math.min(aw / layout.worldW, ah / layout.worldH) * 0.985;
    return {
      x: layout.worldW / 2 - (ax + aw / 2 - W / 2) / z,
      y: layout.worldH / 2 - (ay + ah / 2 - H / 2) / z,
      zoom: z
    };
  }

  function minZoom() {
    return overviewView().zoom * 0.86;
  }

  function panelDims() {
    if (!narrow) {
      const panelW = Math.min(420, Math.max(340, W * 0.34));
      const rect = {
        x: W - panelW - 20,
        y: TOP_H + 12,
        w: panelW,
        h: H - TOP_H - BOTTOM_H - 24
      };
      const stage = {
        x: 14,
        y: TOP_H + 2,
        w: W - panelW - 60,
        h: H - TOP_H - BOTTOM_H - 8
      };
      return { rect, stage, sheet: false };
    }
    const sh = Math.min(318, Math.max(228, H * 0.36));
    const rect = { x: 10, y: H - BOTTOM_H - sh - 6, w: W - 20, h: sh };
    const stage = { x: 6, y: TOP_H + 2, w: W - 12, h: rect.y - TOP_H - 10 };
    return { rect, stage, sheet: true };
  }

  function focusView() {
    const pd = panelDims();
    const stage = pd.stage;
    const fz = Math.min(stage.w * 0.94 / LW, stage.h * 0.94 / LH);
    const leaf = layout.leaves[selected];
    const scx = stage.x + stage.w / 2;
    const scy = stage.y + stage.h / 2;
    return {
      x: leaf.x + LW / 2 - (scx - W / 2) / fz,
      y: leaf.y + LH / 2 - (scy - H / 2) / fz,
      zoom: fz
    };
  }

  function clampCam(v) {
    const viewW = W / v.zoom;
    const viewH = H / v.zoom;
    const mx = viewW * 0.35;
    const my = viewH * 0.35;
    v.x = clamp(v.x, -mx, layout.worldW + mx);
    v.y = clamp(v.y, -my, layout.worldH + my);
    return v;
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - W / 2) / cam.zoom + cam.x,
      y: (sy - H / 2) / cam.zoom + cam.y
    };
  }

  function leafAt(sx, sy) {
    if (!layout || mode === 'loading') return -1;
    const w = screenToWorld(sx, sy);
    for (let i = 0; i < layout.leaves.length; i++) {
      const l = layout.leaves[i];
      if (w.x >= l.x && w.x <= l.x + LW && w.y >= l.y && w.y <= l.y + LH) return i;
    }
    return -1;
  }

  function pointInPanel(sx, sy) {
    if (mode !== 'focus' || notesOpen) return false;
    return pointInRect({ x: sx, y: sy }, panelDims().rect);
  }

  function resize() {
    W = Math.max(280, window.innerWidth || document.documentElement.clientWidth || 360);
    H = Math.max(320, window.innerHeight || document.documentElement.clientHeight || 640);
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    rebuildBackdrop();
    computeLayout();
    if (mode === 'overview') {
      cam = overviewView();
      goal = null;
    } else if (mode === 'focus') {
      cam = focusView();
      goal = null;
    }
    notesScroll = clamp(notesScroll, 0, Math.max(0, notesMax));
    dirty = true;
  }

  /* ------------------------------------------------------------------ */
  /* Code-drawn leaves, rasterised at runtime                            */
  /* ------------------------------------------------------------------ */

  function svgMarkupFor(i, w, h) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1280" width="' + w + '" height="' + h + '">'
      + ART.render(DAYS[i], { noPlaque: true })
      + '</svg>';
  }

  function rasterizeSvg(i, w, h) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgMarkupFor(i, w, h)], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        const done = () => {
          URL.revokeObjectURL(url);
          resolve(img);
        };
        if (img.decode) img.decode().then(done, done);
        else done();
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Leaf ' + (i + 1) + ' could not be painted.'));
      };
      img.src = url;
    });
  }

  const CARD = { w: 930, h: 1190, leafX: 88, leafY: 84, leafW: 750, leafH: 960, scale: 0.75 };

  function buildShadowSprite() {
    if (shadowSprite) return shadowSprite;
    const c = document.createElement('canvas');
    c.width = 440;
    c.height = 560;
    const g = c.getContext('2d');
    if (!g) return null;
    g.save();
    g.shadowColor = 'rgba(40,18,12,0.42)';
    g.shadowBlur = 18;
    g.shadowOffsetY = 14;
    g.fillStyle = 'rgba(43,20,16,0.6)';
    g.fillRect(40, 34, 360, 461);
    g.restore();
    shadowSprite = c;
    return c;
  }

  function buildLeafCard(img) {
    const shadow = buildShadowSprite();
    const c = document.createElement('canvas');
    c.width = CARD.w;
    c.height = CARD.h;
    const g = c.getContext('2d');
    if (!g) return null;
    if (shadow) {
      const sx = CARD.leafW / 360;
      const sy = CARD.leafH / 461;
      g.drawImage(shadow, CARD.leafX - 40 * sx, CARD.leafY - 34 * sy, 440 * sx, 560 * sy);
    }
    g.drawImage(img, CARD.leafX, CARD.leafY, CARD.leafW, CARD.leafH);
    return c;
  }

  function touchHi(i) {
    if (hiCache.has(i)) {
      const img = hiCache.get(i);
      hiCache.delete(i);
      hiCache.set(i, img);
    }
  }

  async function ensureHi(i) {
    if (hiCache.has(i) || hiLoading.has(i)) return;
    hiLoading.add(i);
    try {
      const img = await rasterizeSvg(i, 1600, 2048);
      if (hiCache.has(i)) hiCache.delete(i);
      hiCache.set(i, img);
      while (hiCache.size > 2) {
        const first = hiCache.keys().next().value;
        if (first === selected) break;
        hiCache.delete(first);
      }
      dirty = true;
    } catch (err) {
      /* fall back to the 750 x 960 leaf */
    } finally {
      hiLoading.delete(i);
    }
  }

  function preloadHi(i) {
    if (i < 0 || i >= DAYS.length) return;
    if (hiCache.has(i) || hiLoading.has(i)) return;
    const run = () => ensureHi(i);
    if ('requestIdleCallback' in window && !tour.active) window.requestIdleCallback(run, { timeout: 900 });
    else run();
  }

  /* ------------------------------------------------------------------ */
  /* Blood ink engine (WebAssembly)                                      */
  /* ------------------------------------------------------------------ */

  const WASM_W = 1000;
  const WASM_H = 1280;
  const WASM_PIXELS = WASM_W * WASM_H;
  const FULL_BYTES = WASM_PIXELS * 4;
  const FULL_FIELD_BYTES = WASM_PIXELS * 8;
  const LOW_W = 500;
  const LOW_H = 640;
  const LOW_PIXELS = LOW_W * LOW_H;
  const LOW_BYTES = LOW_PIXELS * 4;
  const LOW_FIELD_BYTES = LOW_PIXELS * 8;
  const FULL_TIER_W = 750;
  const FULL_TIER_H = 960;
  const MOTES_W = 1000;
  const MOTES_H = 1280;
  const REVEAL_MS = 1850;
  const SWEEP_DELAY = 0.35;
  const SWEEP_STEP = 0.46;
  const SWEEP_DUR = 0.85;
  const SWEEP_INTERVAL_MS = 1000 / 30;

  const LIVE = {
    ready: false,
    error: '',
    exports: null,
    memory: null,
    mem: null,
    views: null,
    viewsFullKey: '',
    overW: 0,
    overH: 0,
    overPixels: 0,
    overBytes: 0,
    overFieldBytes: 0,
    overTex: [],
    fullW: FULL_TIER_W,
    fullH: FULL_TIER_H,
    fullPixels: FULL_TIER_W * FULL_TIER_H,
    fullBytes: FULL_TIER_W * FULL_TIER_H * 4,
    fullFieldBytes: FULL_TIER_W * FULL_TIER_H * 8,
    overPrepared: false,
    overPreparing: false,
    overToken: 0,
    overWashed: false,
    overEvents: [],
    sweep: { active: false, t: 0, lastPaint: -1, finished: false },
    focus: {
      idx: -1,
      token: 0,
      ready: false,
      display: null,
      phase: 0,
      start: 0,
      playing: false,
      finalized: false,
      lowCanvas: null,
      lowCtx: null,
      fullCanvas: null,
      fullCtx: null
    },
    motes: { canvas: null, ctx: null, time: 12.4, painted: false, lastMs: 0 },
    scratch: new Map(),
    version: 0,
    stats: {
      overPrepMs: 0,
      sweepStartMs: 0,
      sweepEndMs: 0,
      focusPrepMs: 0,
      focusLowMs: 0,
      focusRasterMs: 0,
      focusPixelsMs: 0,
      focusPrepareFullMs: 0,
      revealAvgMs: 0,
      revealFrames: 0,
      finalMs: 0,
      motesAvgMs: 0,
      motesFrames: 0,
      drawAvgMs: 0,
      drawFrames: 0,
      stepAvgMs: 0,
      stepFrames: 0,
      sweepWashMs: 0,
      sweepWashCalls: 0
    }
  };

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function decodeInkBase64(text) {
    const bin = window.atob(text);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function inkAlloc(e, bytes, label) {
    const ptr = e.blood_alloc(bytes, 16) >>> 0;
    if (!ptr) throw new Error('blood_alloc failed for ' + label + ' (' + bytes + ' bytes).');
    return ptr;
  }

  function makeWorkCanvas(w, h, readback) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d', readback ? { willReadFrequently: true } : undefined);
    if (!g) throw new Error('A 2D canvas for the ink engine could not be created.');
    return { canvas: c, ctx: g };
  }

  function scratchFor(w, h) {
    const key = w + 'x' + h;
    let work = LIVE.scratch.get(key);
    if (!work) {
      work = makeWorkCanvas(w, h, true);
      LIVE.scratch.set(key, work);
    }
    return work;
  }

  function pixelsFromImage(img, w, h) {
    const work = scratchFor(w, h);
    const g = work.ctx;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#171210';
    g.fillRect(0, 0, w, h);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, w, h);
    return g.getImageData(0, 0, w, h).data;
  }

  function refreshInkViews() {
    if (!LIVE.exports || !LIVE.mem) return;
    const buf = LIVE.exports.memory.buffer;
    const fullKey = LIVE.fullW + 'x' + LIVE.fullH;
    if (buf === LIVE.memory && LIVE.views && LIVE.viewsFullKey === fullKey) return;
    LIVE.memory = buf;
    LIVE.viewsFullKey = fullKey;
    const m = LIVE.mem;
    LIVE.views = {
      overBase: new Uint8Array(buf, m.overBasePtr, LIVE.overBytes),
      lowBase: new Uint8Array(buf, m.lowBasePtr, LOW_BYTES),
      fullBase: new Uint8Array(buf, m.fullBasePtr, LIVE.fullBytes),
      lowImage: new ImageData(new Uint8ClampedArray(buf, m.lowOutPtr, LOW_BYTES), LOW_W, LOW_H),
      fullImage: new ImageData(new Uint8ClampedArray(buf, m.fullOutPtr, LIVE.fullBytes), LIVE.fullW, LIVE.fullH),
      motesImage: new ImageData(new Uint8ClampedArray(buf, m.motesPtr, FULL_BYTES), MOTES_W, MOTES_H),
      overImage: LIVE.overTex.map((tex) => new ImageData(new Uint8ClampedArray(buf, tex.outPtr, LIVE.overBytes), LIVE.overW, LIVE.overH))
    };
  }

  function setupInkMemory(e) {
    let ow;
    let oh;
    if (W >= 1000) { ow = 500; oh = 640; }
    else if (W >= 700) { ow = 375; oh = 480; }
    else { ow = 250; oh = 320; }
    LIVE.overW = ow;
    LIVE.overH = oh;
    LIVE.overPixels = ow * oh;
    LIVE.overBytes = LIVE.overPixels * 4;
    LIVE.overFieldBytes = LIVE.overPixels * 8;

    const m = {
      overBasePtr: inkAlloc(e, LIVE.overBytes, 'overview base'),
      lowBasePtr: inkAlloc(e, LOW_BYTES, 'focus low base'),
      lowFieldPtr: inkAlloc(e, LOW_FIELD_BYTES, 'focus low field'),
      lowOutPtr: inkAlloc(e, LOW_BYTES, 'focus low output'),
      fullBasePtr: inkAlloc(e, FULL_BYTES, 'focus full base'),
      fullFieldPtr: inkAlloc(e, FULL_FIELD_BYTES, 'focus full field'),
      fullOutPtr: inkAlloc(e, FULL_BYTES, 'focus full output'),
      motesPtr: inkAlloc(e, FULL_BYTES, 'motes overlay')
    };

    LIVE.overTex = DAYS.map((day, i) => {
      const work = makeWorkCanvas(LIVE.overW, LIVE.overH, false);
      return {
        idx: i,
        canvas: work.canvas,
        ctx: work.ctx,
        fieldPtr: inkAlloc(e, LIVE.overFieldBytes, 'overview field ' + (i + 1)),
        outPtr: inkAlloc(e, LIVE.overBytes, 'overview output ' + (i + 1)),
        fieldReady: false,
        painted: false,
        baked: false,
        phase: -1
      };
    });

    LIVE.mem = m;
    LIVE.memory = null;
    LIVE.views = null;
    refreshInkViews();
  }

  async function initInk() {
    try {
      const b64 = window.DASARA_INK_WASM_BASE64;
      if (typeof b64 !== 'string' || !b64.length) throw new Error('The embedded Blood ink module is missing.');
      const bytes = decodeInkBase64(b64);
      const compiled = await WebAssembly.instantiate(bytes, {});
      const e = compiled.instance.exports;
      if (typeof e.__wasm_call_ctors === 'function') e.__wasm_call_ctors();
      if (typeof e.ink_version !== 'function') throw new Error('The ink module has no ink_version export.');
      const version = e.ink_version() >>> 0;
      if (version !== 8) throw new Error('Unsupported ink module version ' + version + '.');
      if (typeof e.ink_prepare !== 'function' || typeof e.ink_wash !== 'function' || typeof e.ink_motes !== 'function' || typeof e.blood_alloc !== 'function') {
        throw new Error('The ink module is missing a required export.');
      }
      LIVE.exports = e;
      setupInkMemory(e);
      const low = makeWorkCanvas(LOW_W, LOW_H, false);
      LIVE.focus.lowCanvas = low.canvas;
      LIVE.focus.lowCtx = low.ctx;
      const full = makeWorkCanvas(FULL_TIER_W, FULL_TIER_H, false);
      LIVE.focus.fullCanvas = full.canvas;
      LIVE.focus.fullCtx = full.ctx;
      const motes = makeWorkCanvas(MOTES_W, MOTES_H, false);
      LIVE.motes.canvas = motes.canvas;
      LIVE.motes.ctx = motes.ctx;
      LIVE.ready = true;
      LIVE.version += 1;
      syncState();
      dirty = true;
      return true;
    } catch (err) {
      LIVE.ready = false;
      LIVE.error = err && err.message ? err.message : String(err);
      console.warn('Blood ink engine unavailable:', err);
      syncState();
      dirty = true;
      return false;
    }
  }

  function disableInk(err) {
    if (!LIVE.ready && LIVE.error) return;
    LIVE.ready = false;
    LIVE.error = err && err.message ? err.message : String(err);
    LIVE.sweep.active = false;
    LIVE.focus.playing = false;
    LIVE.motes.painted = false;
    LIVE.overToken += 1;
    LIVE.overPreparing = false;
    console.warn('Blood ink engine stopped:', err);
    if (mode === 'focus' && !hiCache.has(selected) && !hiLoading.has(selected)) ensureHi(selected);
    syncState();
    dirty = true;
  }

  function renderOverviewPhase(i, phase) {
    const tex = LIVE.overTex[i];
    if (!tex) return;
    refreshInkViews();
    const tw = performance.now();
    const ret = LIVE.exports.ink_wash(tex.fieldPtr, LIVE.overFieldBytes, tex.outPtr, LIVE.overBytes, LIVE.overPixels, phase) >>> 0;
    LIVE.stats.sweepWashMs += performance.now() - tw;
    LIVE.stats.sweepWashCalls += 1;
    if (ret !== LIVE.overPixels) throw new Error('ink_wash returned ' + ret + ' on overview leaf ' + (i + 1) + '.');
    tex.ctx.putImageData(LIVE.views.overImage[i], 0, 0);
    tex.painted = true;
    tex.phase = phase;
    if (phase >= 1) tex.baked = true;
    LIVE.version += 1;
  }

  function startOverviewSweep() {
    if (!LIVE.ready || !LIVE.overPrepared || LIVE.overWashed) return;
    LIVE.overWashed = true;
    LIVE.sweep.active = true;
    LIVE.sweep.finished = false;
    LIVE.sweep.t = 0;
    LIVE.sweep.lastPaint = -1;
    LIVE.stats.sweepStartMs = performance.now();
    LIVE.stats.sweepEndMs = 0;
    syncState();
    dirty = true;
  }

  function finalizeOverviewSweep() {
    if (!LIVE.ready) return;
    if (!LIVE.overPrepared) {
      LIVE.sweep.active = false;
      return;
    }
    const wasActive = LIVE.sweep.active;
    LIVE.sweep.active = false;
    try {
      for (let i = 0; i < LIVE.overTex.length; i++) {
        const tex = LIVE.overTex[i];
        if (!tex || !tex.fieldReady) continue;
        if (!tex.baked || tex.phase < 1) renderOverviewPhase(i, 1);
        tex.baked = true;
        tex.painted = true;
      }
    } catch (err) {
      disableInk(err);
      return;
    }
    LIVE.overWashed = true;
    LIVE.sweep.finished = true;
    if (wasActive && LIVE.stats.sweepStartMs && !LIVE.stats.sweepEndMs) LIVE.stats.sweepEndMs = performance.now();
    syncState();
    dirty = true;
  }

  function cancelOverviewPrep() {
    if (!LIVE.overPreparing) return;
    LIVE.overToken += 1;
    LIVE.overPreparing = false;
  }

  async function ensureOverviewInk() {
    if (!LIVE.ready || LIVE.overPrepared || LIVE.overPreparing) return;
    LIVE.overPreparing = true;
    const token = ++LIVE.overToken;
    try {
      const e = LIVE.exports;
      const m = LIVE.mem;
      const t0 = performance.now();
      for (let i = 0; i < LIVE.overTex.length; i++) {
        if (token !== LIVE.overToken || !LIVE.ready) return;
        const tex = LIVE.overTex[i];
        if (!tex) continue;
        if (!tex.fieldReady) {
          if (!leafImgs[i]) throw new Error('Leaf ' + (i + 1) + ' is not painted yet.');
          refreshInkViews();
          const pixels = pixelsFromImage(leafImgs[i], LIVE.overW, LIVE.overH);
          LIVE.views.overBase.set(pixels);
          const ret = e.ink_prepare(m.overBasePtr, LIVE.overBytes, tex.fieldPtr, LIVE.overFieldBytes, LIVE.overW, LIVE.overH) >>> 0;
          if (ret !== LIVE.overPixels) throw new Error('ink_prepare returned ' + ret + ' on overview leaf ' + (i + 1) + '.');
          tex.fieldReady = true;
          LIVE.overEvents.push({ leaf: i + 1, ms: Number((performance.now() - t0).toFixed(1)) });
        }
        if (i % 2 === 1) await new Promise((resolve) => setTimeout(resolve, 0));
      }
      if (token !== LIVE.overToken || !LIVE.ready) return;
      LIVE.overPrepared = true;
      LIVE.overPreparing = false;
      LIVE.stats.overPrepMs = performance.now() - t0;
      if (mode === 'overview' && !LIVE.overWashed) {
        if (motionOn) startOverviewSweep();
        else finalizeOverviewSweep();
      }
      syncState();
      dirty = true;
    } catch (err) {
      if (token === LIVE.overToken) disableInk(err);
    } finally {
      if (token === LIVE.overToken) LIVE.overPreparing = false;
    }
  }

  function kickOverviewInk() {
    if (!LIVE.ready || mode !== 'overview') return;
    if (!LIVE.overPrepared) {
      ensureOverviewInk();
      return;
    }
    if (!LIVE.overWashed && !LIVE.sweep.active) {
      if (motionOn) startOverviewSweep();
      else finalizeOverviewSweep();
    }
  }

  function updateOverviewSweep(now, dt) {
    if (!LIVE.ready || !LIVE.sweep.active) return false;
    LIVE.sweep.t += dt;
    if (LIVE.sweep.lastPaint >= 0 && now - LIVE.sweep.lastPaint < SWEEP_INTERVAL_MS) return false;
    LIVE.sweep.lastPaint = now;
    let allDone = true;
    for (let i = 0; i < LIVE.overTex.length; i++) {
      const tex = LIVE.overTex[i];
      if (!tex || !tex.fieldReady) { allDone = false; continue; }
      if (tex.baked) continue;
      const start = SWEEP_DELAY + i * SWEEP_STEP;
      if (LIVE.sweep.t < start) { allDone = false; continue; }
      const raw = clamp((LIVE.sweep.t - start) / SWEEP_DUR, 0, 1);
      const phase = raw >= 1 ? 1 : easeInOutCubic(raw);
      if (raw < 1 && phase === tex.phase) { allDone = false; continue; }
      renderOverviewPhase(i, phase);
      if (raw >= 1) tex.baked = true;
      else allDone = false;
    }
    if (allDone) {
      LIVE.sweep.active = false;
      LIVE.sweep.finished = true;
      LIVE.overWashed = true;
      LIVE.stats.sweepEndMs = now;
      syncState();
    }
    return true;
  }

  function renderFocusPhase(phase, token) {
    const f = LIVE.focus;
    if (!LIVE.ready || token !== f.token || f.idx !== selected) return;
    refreshInkViews();
    const t0 = performance.now();
    const ret = LIVE.exports.ink_wash(LIVE.mem.lowFieldPtr, LOW_FIELD_BYTES, LIVE.mem.lowOutPtr, LOW_BYTES, LOW_PIXELS, phase) >>> 0;
    if (ret !== LOW_PIXELS) throw new Error('ink_wash returned ' + ret + ' on the focused leaf.');
    f.lowCtx.putImageData(LIVE.views.lowImage, 0, 0);
    f.display = 'low';
    f.phase = phase;
    const ms = performance.now() - t0;
    LIVE.stats.revealFrames += 1;
    LIVE.stats.revealAvgMs += (ms - LIVE.stats.revealAvgMs) / LIVE.stats.revealFrames;
    LIVE.version += 1;
    dirty = true;
  }

  function chooseFocusFullTier() {
    const z = focusView().zoom;
    const needW = Math.ceil(LW * z * DPR);
    const needH = Math.ceil(LH * z * DPR);
    if (needW > FULL_TIER_W || needH > FULL_TIER_H) return { w: WASM_W, h: WASM_H };
    return { w: FULL_TIER_W, h: FULL_TIER_H };
  }

  function bakeFocusFull(i, token) {
    const f = LIVE.focus;
    if (!LIVE.ready || token !== f.token || i !== f.idx || i !== selected) return;
    refreshInkViews();
    if (!f.fullCanvas || f.fullCanvas.width !== LIVE.fullW || f.fullCanvas.height !== LIVE.fullH) {
      throw new Error('The full ink canvas does not match its tier.');
    }
    const t0 = performance.now();
    const ret = LIVE.exports.ink_wash(LIVE.mem.fullFieldPtr, LIVE.fullFieldBytes, LIVE.mem.fullOutPtr, LIVE.fullBytes, LIVE.fullPixels, 1) >>> 0;
    if (ret !== LIVE.fullPixels) throw new Error('ink_wash returned ' + ret + ' on the full focused leaf.');
    f.fullCtx.putImageData(LIVE.views.fullImage, 0, 0);
    f.display = 'full';
    f.phase = 1;
    f.playing = false;
    f.finalized = true;
    LIVE.stats.finalMs = performance.now() - t0;
    LIVE.version += 1;
    syncState();
    dirty = true;
  }

  async function prepareFocusLeaf(i, token) {
    const f = LIVE.focus;
    try {
      const t0 = performance.now();
      if (!leafImgs[i]) throw new Error('Leaf ' + (i + 1) + ' is not painted yet.');
      const tier = chooseFocusFullTier();
      LIVE.fullW = tier.w;
      LIVE.fullH = tier.h;
      LIVE.fullPixels = tier.w * tier.h;
      LIVE.fullBytes = LIVE.fullPixels * 4;
      LIVE.fullFieldBytes = LIVE.fullPixels * 8;
      refreshInkViews();
      const lowPixels = pixelsFromImage(leafImgs[i], LOW_W, LOW_H);
      if (token !== f.token || !LIVE.ready) return;
      LIVE.views.lowBase.set(lowPixels);
      let ret = LIVE.exports.ink_prepare(LIVE.mem.lowBasePtr, LOW_BYTES, LIVE.mem.lowFieldPtr, LOW_FIELD_BYTES, LOW_W, LOW_H) >>> 0;
      if (ret !== LOW_PIXELS) throw new Error('ink_prepare returned ' + ret + ' on the low focused leaf.');
      LIVE.stats.focusLowMs = performance.now() - t0;
      if (token !== f.token || !LIVE.ready) return;

      let img = hiCache.get(i) || null;
      if (!img) {
        const tr = performance.now();
        img = await rasterizeSvg(i, LIVE.fullW, LIVE.fullH);
        LIVE.stats.focusRasterMs = performance.now() - tr;
      }
      if (token !== f.token || !LIVE.ready) return;
      refreshInkViews();
      const tp = performance.now();
      const fullPixels = pixelsFromImage(img, LIVE.fullW, LIVE.fullH);
      if (token !== f.token || !LIVE.ready) return;
      LIVE.views.fullBase.set(fullPixels);
      LIVE.stats.focusPixelsMs = performance.now() - tp;
      if (f.fullCanvas.width !== LIVE.fullW || f.fullCanvas.height !== LIVE.fullH) {
        f.fullCanvas.width = LIVE.fullW;
        f.fullCanvas.height = LIVE.fullH;
        f.fullCtx = f.fullCanvas.getContext('2d');
      }
      const tf = performance.now();
      ret = LIVE.exports.ink_prepare(LIVE.mem.fullBasePtr, LIVE.fullBytes, LIVE.mem.fullFieldPtr, LIVE.fullFieldBytes, LIVE.fullW, LIVE.fullH) >>> 0;
      if (ret !== LIVE.fullPixels) throw new Error('ink_prepare returned ' + ret + ' on the full focused leaf.');
      LIVE.stats.focusPrepareFullMs = performance.now() - tf;
      if (token !== f.token || !LIVE.ready) return;

      LIVE.stats.focusPrepMs = performance.now() - t0;
      f.ready = true;
      if (!motionOn) {
        bakeFocusFull(i, token);
      } else {
        f.playing = true;
        f.finalized = false;
        f.start = performance.now();
        f.phase = 0;
        f.display = null;
        renderFocusPhase(0, token);
        syncState();
      }
      dirty = true;
    } catch (err) {
      if (token === f.token) disableInk(err);
    }
  }

  function updateFocusInk(now) {
    const f = LIVE.focus;
    if (!LIVE.ready || mode !== 'focus') return;
    if (f.idx !== selected || !f.ready || !f.playing) return;
    const k = clamp((now - f.start) / REVEAL_MS, 0, 1);
    if (k >= 1) {
      bakeFocusFull(selected, f.token);
      return;
    }
    const phase = easeInOutCubic(k);
    if (f.display === null || phase - f.phase > 0.0004) renderFocusPhase(phase, f.token);
    dirty = true;
  }

  function startFocusInk(i) {
    if (!LIVE.ready) return;
    cancelOverviewPrep();
    stopMotes();
    const f = LIVE.focus;
    f.token += 1;
    f.idx = i;
    f.ready = false;
    f.display = null;
    f.phase = 0;
    f.start = 0;
    f.playing = false;
    f.finalized = false;
    if (LIVE.overPrepared && !LIVE.overWashed) finalizeOverviewSweep();
    syncState();
    dirty = true;
    prepareFocusLeaf(i, f.token);
  }

  function updateMotes(dt) {
    if (!LIVE.ready || mode !== 'focus' || !motionOn || notesOpen) return false;
    const f = LIVE.focus;
    if (f.idx !== selected || !f.ready || !f.display) return false;
    refreshInkViews();
    LIVE.motes.time += dt;
    const t0 = performance.now();
    const ret = LIVE.exports.ink_motes(LIVE.mem.motesPtr, FULL_BYTES, MOTES_W, MOTES_H, LIVE.motes.time) >>> 0;
    if (ret !== 20) throw new Error('ink_motes returned ' + ret + '.');
    LIVE.motes.ctx.putImageData(LIVE.views.motesImage, 0, 0);
    const wasPainted = LIVE.motes.painted;
    LIVE.motes.painted = true;
    const ms = performance.now() - t0;
    LIVE.motes.lastMs = ms;
    LIVE.stats.motesFrames += 1;
    LIVE.stats.motesAvgMs += (ms - LIVE.stats.motesAvgMs) / LIVE.stats.motesFrames;
    LIVE.version += 1;
    if (!wasPainted) syncState();
    return true;
  }

  function stopMotes() {
    if (!LIVE.motes.painted) return;
    LIVE.motes.painted = false;
    if (LIVE.motes.ctx) LIVE.motes.ctx.clearRect(0, 0, MOTES_W, MOTES_H);
    LIVE.version += 1;
    syncState();
  }

  function settleLiveStill() {
    if (!LIVE.ready) return;
    if (LIVE.overPrepared && (LIVE.sweep.active || !LIVE.overWashed)) finalizeOverviewSweep();
    else if (LIVE.sweep.active) {
      LIVE.sweep.active = false;
      LIVE.sweep.finished = true;
    }
    const f = LIVE.focus;
    if (mode === 'focus' && f.idx === selected && f.ready && (f.playing || !f.finalized)) {
      bakeFocusFull(selected, f.token);
    }
    stopMotes();
    syncState();
    dirty = true;
  }

  function stepLive(now, dt) {
    if (!LIVE.ready || mode === 'loading') return;
    try {
      if (mode === 'overview' && LIVE.sweep.active && motionOn) {
        if (updateOverviewSweep(now, dt)) dirty = true;
      } else if (mode === 'focus') {
        updateFocusInk(now);
        if (motionOn) updateMotes(dt);
      }
    } catch (err) {
      disableInk(err);
    }
  }

  function renderGameToText() {
    const f = LIVE.focus;
    return JSON.stringify({
      mode,
      selected: selected + 1,
      day: DAYS[selected] ? DAYS[selected].name : null,
      hash: location.hash,
      motion: motionOn ? 'on' : 'off',
      sound: soundOn ? 'on' : 'off',
      notes: notesOpen ? 'open' : 'closed',
      tour: tour.active ? 'playing' : (tour.done ? 'done' : 'idle'),
      ink: {
        status: inkStatusLabel(),
        ready: LIVE.ready,
        error: LIVE.error || null,
        overview: {
          prepared: LIVE.overPrepared,
          washed: LIVE.overWashed,
          sweeping: LIVE.sweep.active,
          size: LIVE.overW + 'x' + LIVE.overH,
          leaves: LIVE.overTex.map((tex) => ({ day: tex.idx + 1, ready: tex.fieldReady, painted: tex.painted, baked: tex.baked, phase: Number(tex.phase.toFixed(3)) }))
        },
        focus: {
          day: f.idx >= 0 ? f.idx + 1 : 0,
          display: f.display,
          fullSize: LIVE.fullW + 'x' + LIVE.fullH,
          phase: Number(f.phase.toFixed(3)),
          playing: f.playing,
          finalized: f.finalized
        },
        motes: !!(LIVE.ready && LIVE.motes.painted && motionOn && mode === 'focus' && f.display),
        version: LIVE.version
      },
      camera: { x: Math.round(cam.x), y: Math.round(cam.y), zoom: Number(cam.zoom.toFixed(3)) },
      timings: {
        overviewPrepMs: Number(LIVE.stats.overPrepMs.toFixed(1)),
        sweepMs: LIVE.stats.sweepStartMs && LIVE.stats.sweepEndMs ? Number((LIVE.stats.sweepEndMs - LIVE.stats.sweepStartMs).toFixed(1)) : 0,
        focusPrepMs: Number(LIVE.stats.focusPrepMs.toFixed(1)),
        focusLowMs: Number(LIVE.stats.focusLowMs.toFixed(1)),
        focusRasterMs: Number(LIVE.stats.focusRasterMs.toFixed(1)),
        focusPixelsMs: Number(LIVE.stats.focusPixelsMs.toFixed(1)),
        focusPrepareFullMs: Number(LIVE.stats.focusPrepareFullMs.toFixed(1)),
        revealAvgMs: Number(LIVE.stats.revealAvgMs.toFixed(2)),
        revealFrames: LIVE.stats.revealFrames,
        finalMs: Number(LIVE.stats.finalMs.toFixed(1)),
        motesAvgMs: Number(LIVE.stats.motesAvgMs.toFixed(2)),
        motesFrames: LIVE.stats.motesFrames,
        drawAvgMs: Number(LIVE.stats.drawAvgMs.toFixed(2)),
        stepAvgMs: Number(LIVE.stats.stepAvgMs.toFixed(2)),
        sweepWashAvgMs: LIVE.stats.sweepWashCalls ? Number((LIVE.stats.sweepWashMs / LIVE.stats.sweepWashCalls).toFixed(2)) : 0,
        sweepWashCalls: LIVE.stats.sweepWashCalls
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Sound-independent UI state                                          */
  /* ------------------------------------------------------------------ */

  function inkStatusLabel() {
    if (LIVE.error) return 'error';
    if (!LIVE.ready) return mode === 'loading' ? 'loading' : 'unavailable';
    if (mode === 'loading') return 'ready';
    if (mode === 'overview') {
      if (LIVE.sweep.active) return 'sweeping';
      if (LIVE.overWashed) return 'inked';
      return LIVE.overPrepared ? 'ready' : 'preparing';
    }
    if (mode === 'focus') {
      const f = LIVE.focus;
      if (f.idx !== selected) return 'preparing';
      if (f.playing) return 'washing';
      if (f.finalized) return 'inked';
      return f.ready ? 'ready' : 'preparing';
    }
    return 'ready';
  }

  function syncState() {
    canvas.dataset.mode = mode;
    canvas.dataset.selected = String(selected + 1);
    canvas.dataset.notes = notesOpen ? 'open' : 'closed';
    canvas.dataset.motion = motionOn ? 'on' : 'off';
    canvas.dataset.sound = soundOn ? 'on' : 'off';
    canvas.dataset.tour = tour.active ? 'playing' : (tour.done ? 'done' : 'idle');
    canvas.dataset.loaded = String(loadedCount);
    canvas.dataset.ink = inkStatusLabel();
    canvas.dataset.motes = (LIVE.ready && LIVE.motes.painted && motionOn && mode === 'focus') ? 'on' : 'off';
  }

  function announce(text) {
    if (!sr) return;
    sr.textContent = '';
    setTimeout(() => { sr.textContent = text; }, 30);
  }

  function updateHash() {
    try {
      const base = location.pathname + location.search;
      if (mode === 'focus') history.replaceState(null, '', base + '#day-' + DAYS[selected].n);
      else history.replaceState(null, '', base);
    } catch (err) {}
  }

  /* ------------------------------------------------------------------ */
  /* Navigation actions                                                  */
  /* ------------------------------------------------------------------ */

  function pauseTour(silent) {
    if (!tour.active) return;
    tour.active = false;
    if (!silent) announce('Tour paused.');
    syncState();
    dirty = true;
  }

  function userTouched() {
    if (tour.active) pauseTour(true);
    if (tour.done) tour.done = false;
    focusKey = null;
    syncState();
  }

  function focusLeaf(i, opts) {
    opts = opts || {};
    if (!opts.tour) {
      if (tour.active) pauseTour(true);
      tour.done = false;
    }
    if (notesOpen) closeNotes(true);
    selected = ((i % DAYS.length) + DAYS.length) % DAYS.length;
    mode = 'focus';
    const v = focusView();
    if (opts.snap) {
      cam = { x: v.x, y: v.y, zoom: v.zoom };
      goal = null;
    } else {
      goal = v;
    }
    inertia = null;
    touchHi(selected);
    if (!LIVE.ready) {
      ensureHi(selected);
      preloadHi((selected + 1) % DAYS.length);
    }
    updateHash();
    if (LIVE.ready) startFocusInk(selected);
    if (opts.silent !== true) {
      const day = DAYS[selected];
      announce('Day ' + day.n + ', ' + day.name + '. ' + day.tithi + ', ' + day.dateLong + '. ' + day.vahana + ' vahana. Leaf ' + day.n + ' of 10. Press Escape for all ten leaves.');
    }
    syncState();
    dirty = true;
  }

  function exitFocus(opts) {
    opts = opts || {};
    if (tour.active) pauseTour(true);
    tour.done = false;
    if (notesOpen) closeNotes(true);
    mode = 'overview';
    inertia = null;
    const v = overviewView();
    if (opts.snap) {
      cam = { x: v.x, y: v.y, zoom: v.zoom };
      goal = null;
    } else {
      goal = v;
    }
    updateHash();
    if (LIVE.ready) {
      stopMotes();
      LIVE.focus.token += 1;
      LIVE.focus.idx = -1;
      LIVE.focus.ready = false;
      LIVE.focus.display = null;
      LIVE.focus.playing = false;
      LIVE.focus.finalized = false;
      kickOverviewInk();
    }
    if (!opts.silent) announce('All ten leaves of the Dasara Pattam. Use arrow keys to choose a leaf and Enter to open it.');
    syncState();
    dirty = true;
  }

  function stepLeaf(delta) {
    if (mode === 'loading') return;
    userTouched();
    const next = ((selected + delta) % DAYS.length + DAYS.length) % DAYS.length;
    focusLeaf(next, { user: true });
    if (soundOn) ringBell();
  }

  function startTour() {
    if (mode === 'loading') return;
    if (tour.active) {
      pauseTour(false);
      return;
    }
    if (notesOpen) closeNotes(true);
    let start = mode === 'focus' ? selected : 0;
    if (start === DAYS.length - 1) start = 0;
    tour.idx = start;
    tour.elapsed = 0;
    tour.done = false;
    tour.active = true;
    focusLeaf(start, { tour: true });
    if (soundOn) ringBell();
    announce('Tour playing. Day ' + DAYS[start].n + ', ' + DAYS[start].name + '. One leaf every seven seconds. Press Space to pause.');
    syncState();
    dirty = true;
  }

  function stepTour(dt) {
    if (!tour.active) return;
    tour.elapsed += dt;
    if (tour.elapsed >= 7) {
      if (tour.idx < DAYS.length - 1) {
        tour.idx += 1;
        tour.elapsed = 0;
        focusLeaf(tour.idx, { tour: true });
        if (soundOn) ringBell();
        const day = DAYS[tour.idx];
        announce('Tour, leaf ' + day.n + ' of 10. ' + day.name + '. ' + day.tithi + '.');
      } else {
        tour.elapsed = 7;
        tour.active = false;
        tour.done = true;
        announce('Tour complete. Leaf 10, ' + DAYS[DAYS.length - 1].name + ', remains open. Press Escape for all ten leaves.');
        syncState();
      }
      dirty = true;
    } else {
      dirty = true;
    }
  }

  function toggleMotion() {
    motionOn = !motionOn;
    motionUser = true;
    if (!motionOn) settleLiveStill();
    else if (mode === 'overview') kickOverviewInk();
    announce(motionOn ? 'Motion on. The garland, the Blood ink wash and drifting motes move gently; faces, hands, weapons and vahanas stay still.' : 'Motion off. The canvas holds still except for your own camera moves.');
    syncState();
    dirty = true;
  }

  function openNotes() {
    if (notesOpen) return;
    notesOpen = true;
    if (tour.active) pauseTour(true);
    notesScroll = 0;
    press = null;
    drag = null;
    dragActive = false;
    pinch = null;
    inertia = null;
    focusKey = null;
    dirty = true;
    syncState();
    announce('Notes and sources open. Scroll, swipe or drag to read. Press Escape to close.');
  }

  function closeNotes(silent) {
    if (!notesOpen) return;
    notesOpen = false;
    focusKey = null;
    press = null;
    drag = null;
    dragActive = false;
    dirty = true;
    syncState();
    if (!silent) announce(mode === 'focus' ? 'Notes closed. Leaf ' + DAYS[selected].n + ' remains open.' : 'Notes closed. All ten leaves.');
  }

  function toggleNotes() {
    if (notesOpen) closeNotes(false);
    else openNotes();
  }

  function openLink(url) {
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {}
  }

  /* ------------------------------------------------------------------ */
  /* Hit regions                                                         */
  /* ------------------------------------------------------------------ */

  function addHit(hit) {
    hits.push(hit);
  }

  function hitAt(x, y) {
    for (let i = hits.length - 1; i >= 0; i--) {
      const h = hits[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  }

  function activateHit(hit) {
    if (!hit) return;
    focusKey = null;
    hit.run();
  }

  function cycleFocus(back) {
    if (!tabKeys.length) return;
    const idx = tabKeys.indexOf(focusKey);
    const next = idx < 0 ? (back ? tabKeys.length - 1 : 0) : (idx + (back ? -1 : 1) + tabKeys.length) % tabKeys.length;
    focusKey = tabKeys[next];
    const h = hits.find((x) => x.key === focusKey);
    if (h) announce(h.label || focusKey);
    dirty = true;
  }

  /* ------------------------------------------------------------------ */
  /* Pointer interactions                                                */
  /* ------------------------------------------------------------------ */

  function eventPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const p = eventPos(e);
    try { canvas.focus({ preventScroll: true }); } catch (err) {}
    pointers.set(e.pointerId, { x: p.x, y: p.y });
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    if (e.pointerType !== 'touch') { mouse.x = p.x; mouse.y = p.y; }
    focusKey = null;

    if (!notesOpen && pointers.size === 2 && mode !== 'loading') {
      press = null;
      drag = null;
      dragActive = false;
      inertia = null;
      goal = null;
      if (tour.active) pauseTour(true);
      if (tour.done) tour.done = false;
      const pts = Array.from(pointers.values());
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const w = screenToWorld(mid.x, mid.y);
      pinch = {
        d: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
        zoom: cam.zoom,
        wx: w.x,
        wy: w.y
      };
      dirty = true;
      return;
    }

    const hit = hitAt(p.x, p.y);
    if (hit) {
      press = { kind: 'hit', hit: hit, id: e.pointerId, startX: p.x, startY: p.y };
      dragActive = false;
      dirty = true;
      return;
    }

    if (notesOpen) {
      if (pointInRect(p, notesRect)) {
        press = { kind: 'notes-scroll', id: e.pointerId, startY: p.y, startScroll: notesScroll, moved: false };
      } else {
        press = { kind: 'outside-notes', id: e.pointerId, startX: p.x, startY: p.y, moved: false };
      }
      dirty = true;
      return;
    }

    if (pointInPanel(p.x, p.y) || p.y < TOP_H || p.y > H - BOTTOM_H + 4) {
      press = { kind: 'none', id: e.pointerId };
      return;
    }

    goal = null;
    inertia = null;
    if (tour.active) pauseTour(true);
    if (tour.done) tour.done = false;
    press = { kind: 'pan', id: e.pointerId, leaf: leafAt(p.x, p.y), startX: p.x, startY: p.y, moved: false };
    drag = { x: p.x, y: p.y, cx: cam.x, cy: cam.y };
    dragActive = false;
    lastMove = { x: p.x, y: p.y, t: e.timeStamp, vx: 0, vy: 0 };
    dirty = true;
  }

  function onPointerMove(e) {
    const p = eventPos(e);
    const rec = pointers.get(e.pointerId);
    if (rec) { rec.x = p.x; rec.y = p.y; }
    if (e.pointerType !== 'touch') {
      mouse.x = p.x;
      mouse.y = p.y;
      dirty = true;
    }
    if (pinch && pointers.size >= 2) {
      const pts = Array.from(pointers.values()).slice(0, 2);
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (d > 0 && pinch.d > 0) {
        const z = clamp(pinch.zoom * d / pinch.d, minZoom(), MAX_ZOOM);
        const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        cam.zoom = z;
        cam.x = pinch.wx - (mid.x - W / 2) / z;
        cam.y = pinch.wy - (mid.y - H / 2) / z;
        clampCam(cam);
        dirty = true;
      }
      return;
    }
    if (!press) return;
    if (press.kind === 'pan' && press.id === e.pointerId && drag) {
      const dx = p.x - drag.x;
      const dy = p.y - drag.y;
      if (!press.moved && Math.hypot(dx, dy) > 5) {
        press.moved = true;
        dragActive = true;
      }
      if (press.moved) {
        cam.x = drag.cx - dx / cam.zoom;
        cam.y = drag.cy - dy / cam.zoom;
        clampCam(cam);
        const now = e.timeStamp;
        const dtm = Math.max(1, now - lastMove.t);
        lastMove.vx = (p.x - lastMove.x) / dtm;
        lastMove.vy = (p.y - lastMove.y) / dtm;
        lastMove.x = p.x;
        lastMove.y = p.y;
        lastMove.t = now;
        dirty = true;
      }
    } else if (press.kind === 'notes-scroll' && press.id === e.pointerId) {
      const dy = p.y - press.startY;
      if (Math.abs(dy) > 3) press.moved = true;
      notesScroll = clamp(press.startScroll - dy, 0, Math.max(0, notesMax));
      dirty = true;
    } else if (press.kind === 'outside-notes' && press.id === e.pointerId) {
      if (Math.hypot(p.x - press.startX, p.y - press.startY) > 6) press.moved = true;
    }
  }

  function endPointer(e) {
    const p = eventPos(e);
    const pr = press && press.id === e.pointerId ? press : null;
    pointers.delete(e.pointerId);
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}

    if (pinch) {
      if (pointers.size < 2) {
        pinch = null;
        press = null;
        drag = null;
        dragActive = false;
      }
      dirty = true;
      return;
    }

    press = null;
    drag = null;
    dragActive = false;
    dirty = true;
    if (!pr || e.type === 'pointercancel') return;

    if (pr.kind === 'hit') {
      const hit = hitAt(p.x, p.y);
      if (hit && hit.key === pr.hit.key) activateHit(hit);
    } else if (pr.kind === 'pan') {
      if (pr.moved) {
        const now = e.timeStamp;
        const idle = now - lastMove.t;
        const speed = Math.hypot(lastMove.vx, lastMove.vy);
        if (motionOn && idle < 90 && speed > 0.08) {
          inertia = {
            vx: -lastMove.vx * 1000 / cam.zoom,
            vy: -lastMove.vy * 1000 / cam.zoom
          };
        }
      } else if (pr.leaf >= 0) {
        if (mode === 'overview' || selected !== pr.leaf) {
          userTouched();
          focusLeaf(pr.leaf, { user: true });
        }
      } else if (mode === 'focus') {
        userTouched();
        exitFocus();
      }
    } else if (pr.kind === 'outside-notes' && !pr.moved) {
      closeNotes(false);
    }
  }

  function onWheel(e) {
    if (mode === 'loading') return;
    e.preventDefault();
    if (notesOpen) {
      const unit = e.deltaMode === 1 ? 32 : (e.deltaMode === 2 ? H : 1);
      const dy = e.deltaY * unit;
      notesScroll = clamp(notesScroll + dy, 0, Math.max(0, notesMax));
      dirty = true;
      return;
    }
    userTouched();
    goal = null;
    inertia = null;
    pinch = null;
    const unit = e.deltaMode === 1 ? 32 : (e.deltaMode === 2 ? W : 1);
    const dx = e.deltaX * unit;
    const dy = e.deltaY * unit;
    if (Math.abs(dx) > Math.abs(dy) * 1.2 || (e.shiftKey && Math.abs(dx) < 1)) {
      const d = Math.abs(dx) > Math.abs(dy) * 1.2 ? dx : dy;
      cam.x += d / cam.zoom;
      clampCam(cam);
      dirty = true;
    } else {
      zoomAt(e.clientX, e.clientY, Math.exp(-dy * (e.ctrlKey ? 0.0018 : 0.0012)));
    }
  }

  function zoomAt(sx, sy, factor) {
    if (mode === 'loading') return;
    const z = clamp(cam.zoom * factor, minZoom(), MAX_ZOOM);
    if (Math.abs(z - cam.zoom) < 1e-5) return;
    const w = screenToWorld(sx, sy);
    cam.zoom = z;
    cam.x = w.x - (sx - W / 2) / z;
    cam.y = w.y - (sy - H / 2) / z;
    clampCam(cam);
    dirty = true;
  }

  /* ------------------------------------------------------------------ */
  /* Keyboard                                                            */
  /* ------------------------------------------------------------------ */

  function onKeyDown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;

    if (notesOpen) {
      if (k === 'Escape' || k === 'n' || k === 'N') {
        e.preventDefault();
        closeNotes(false);
      } else if (k === 'ArrowDown' || k === 'PageDown') {
        e.preventDefault();
        notesScroll = clamp(notesScroll + (k === 'PageDown' ? Math.max(140, notesRect.h * 0.7) : 64), 0, Math.max(0, notesMax));
        dirty = true;
      } else if (k === 'ArrowUp' || k === 'PageUp') {
        e.preventDefault();
        notesScroll = clamp(notesScroll - (k === 'PageUp' ? Math.max(140, notesRect.h * 0.7) : 64), 0, Math.max(0, notesMax));
        dirty = true;
      } else if (k === 'Home') {
        e.preventDefault();
        notesScroll = 0;
        dirty = true;
      } else if (k === 'End') {
        e.preventDefault();
        notesScroll = Math.max(0, notesMax);
        dirty = true;
      } else if (k === 'Tab') {
        e.preventDefault();
        cycleFocus(e.shiftKey);
      } else if ((k === 'Enter' || k === ' ') && focusKey) {
        const h = hits.find((x) => x.key === focusKey);
        if (h) {
          e.preventDefault();
          activateHit(h);
        }
      }
      return;
    }

    if (k === 'Tab') {
      e.preventDefault();
      cycleFocus(e.shiftKey);
      return;
    }
    if ((k === 'Enter' || k === ' ') && focusKey) {
      const h = hits.find((x) => x.key === focusKey);
      if (h) {
        e.preventDefault();
        activateHit(h);
        return;
      }
    }
    if (mode === 'loading') return;

    if (k === 'ArrowLeft') {
      e.preventDefault();
      stepLeaf(-1);
    } else if (k === 'ArrowRight') {
      e.preventDefault();
      stepLeaf(1);
    } else if (k === 'ArrowUp' || k === '+' || k === '=') {
      e.preventDefault();
      userTouched();
      goal = null;
      inertia = null;
      zoomAt(W / 2, H / 2, 1.18);
    } else if (k === 'ArrowDown' || k === '-' || k === '_') {
      e.preventDefault();
      userTouched();
      goal = null;
      inertia = null;
      zoomAt(W / 2, H / 2, 1 / 1.18);
    } else if (k === 'Escape') {
      if (notesOpen) closeNotes(false);
      else if (focusKey) { focusKey = null; dirty = true; }
      else if (mode === 'focus') exitFocus();
      else { cam = overviewView(); goal = null; dirty = true; }
    } else if (k === 'Home') {
      e.preventDefault();
      exitFocus();
    } else if (k === 'Enter') {
      if (mode === 'overview') focusLeaf(selected, { user: true });
      else if (mode === 'focus') exitFocus();
    } else if (k === ' ') {
      e.preventDefault();
      startTour();
    } else if (k === 'm' || k === 'M') {
      toggleMotion();
    } else if (k === 's' || k === 'S') {
      toggleSound();
    } else if (k === 'n' || k === 'N') {
      toggleNotes();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Drawing: shared paper and chrome                                    */
  /* ------------------------------------------------------------------ */

  function buildPaperTexture() {
    if (paperTexture) return paperTexture;
    const c = document.createElement('canvas');
    c.width = 180;
    c.height = 180;
    const g = c.getContext('2d');
    if (!g) return null;
    let seed = 20261011;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 460; i++) {
      const x = rnd() * 180;
      const y = rnd() * 180;
      const r = 0.4 + rnd() * 1.1;
      g.fillStyle = rnd() > 0.45 ? 'rgba(74,44,28,' + (0.03 + rnd() * 0.05).toFixed(3) + ')' : 'rgba(255,248,230,' + (0.04 + rnd() * 0.07).toFixed(3) + ')';
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    for (let i = 0; i < 22; i++) {
      const x = rnd() * 180;
      const y = rnd() * 180;
      g.strokeStyle = 'rgba(84,54,34,' + (0.025 + rnd() * 0.03).toFixed(3) + ')';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 8 + rnd() * 10, y + rnd() * 6 - 3, x + 16 + rnd() * 16, y + rnd() * 8 - 4);
      g.stroke();
    }
    paperTexture = c;
    return c;
  }

  function rebuildBackdrop() {
    const tex = buildPaperTexture();
    const c = document.createElement('canvas');
    c.width = Math.round(W * DPR);
    c.height = Math.round(H * DPR);
    const g = c.getContext('2d');
    if (!g) { backdropCanvas = null; return; }
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    const grad = g.createRadialGradient(W * 0.5, H * 0.43, Math.min(W, H) * 0.1, W * 0.5, H * 0.48, Math.max(W, H) * 0.78);
    grad.addColorStop(0, 'rgba(255,246,226,0.58)');
    grad.addColorStop(0.55, 'rgba(244,230,203,0.18)');
    grad.addColorStop(1, 'rgba(92,53,35,0.26)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
    if (tex) {
      const pat = g.createPattern(tex, 'repeat');
      if (pat) {
        g.save();
        g.globalAlpha = 0.8;
        g.fillStyle = pat;
        g.fillRect(0, 0, W, H);
        g.restore();
      }
    }
    backdropCanvas = c;
  }

  function drawBackdrop() {
    if (backdropCanvas) {
      ctx.drawImage(backdropCanvas, 0, 0, W, H);
    } else {
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function drawGopuramMark(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = MADDER;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.lineTo(0, 20);
    ctx.lineTo(6, 20);
    ctx.lineTo(6, 12);
    ctx.lineTo(12, 12);
    ctx.lineTo(12, 5);
    ctx.lineTo(18, 5);
    ctx.lineTo(18, 0);
    ctx.lineTo(24, 5);
    ctx.lineTo(30, 5);
    ctx.lineTo(30, 12);
    ctx.lineTo(36, 12);
    ctx.lineTo(36, 20);
    ctx.lineTo(42, 20);
    ctx.lineTo(42, 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = GOLD_L;
    archPath(ctx, 21, 20, 12, 14);
    ctx.fill();
    ctx.strokeStyle = '#6a241a';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const half = 15 - i * 3.4;
      const yy = 25 - i * 5;
      ctx.beginPath();
      ctx.moveTo(21 - half, yy);
      ctx.lineTo(21 + half, yy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function pillMetrics(label, font) {
    ctx.font = font || ('700 10px ' + FONT_SANS);
    const tw = measureTracked(label, 1.1);
    return { w: Math.ceil(tw + (narrow ? 22 : 28)), tw };
  }

  function drawButton(key, label, run, opts) {
    opts = opts || {};
    const visual = opts.visual || { x: 0, y: 0, w: 0, h: 0 };
    const hit = opts.hit || visual;
    const active = !!opts.active;
    const disabled = !!opts.disabled;
    const hovered = hoverHit && hoverHit.key === key;
    const labelY = visual.y + visual.h / 2 + 3.4;
    ctx.save();
    roundRectPath(ctx, visual.x, visual.y, visual.w, visual.h, 4);
    if (disabled) ctx.globalAlpha = 0.44;
    ctx.fillStyle = active ? MADDER_D : (hovered ? 'rgba(255,247,230,0.96)' : 'rgba(250,241,223,0.74)');
    ctx.fill();
    ctx.lineWidth = active ? 1.4 : 1.1;
    ctx.strokeStyle = active ? GOLD_L : (hovered ? MADDER : 'rgba(66,40,28,0.62)');
    ctx.stroke();
    ctx.fillStyle = active ? '#fff1d4' : INK;
    ctx.font = '700 10px ' + FONT_SANS;
    drawTracked(label, visual.x + visual.w / 2, labelY, 1.1, 'center');
    ctx.restore();
    if (!disabled) {
      addHit({
        key: key,
        x: hit.x, y: hit.y, w: hit.w, h: hit.h,
        tab: true,
        label: opts.ariaLabel || label,
        run: run
      });
    }
  }

  function drawHeader(register) {
    const g = ctx.createLinearGradient(0, 0, 0, TOP_H + 26);
    g.addColorStop(0, 'rgba(235,222,194,0.985)');
    g.addColorStop(0.62, 'rgba(235,222,194,0.9)');
    g.addColorStop(1, 'rgba(235,222,194,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, TOP_H + 26);

    const markScale = narrow ? 0.6 : 0.68;
    const markX = narrow ? 14 : 20;
    const markY = narrow ? 10 : 15;
    drawGopuramMark(markX, markY, markScale);
    const tx = narrow ? 48 : 60;
    ctx.fillStyle = INK;
    ctx.font = '700 ' + (narrow ? 20 : 23) + 'px ' + FONT_SERIF;
    drawTracked('DASARA', tx, narrow ? 29 : 34, narrow ? 2.2 : 3.0, 'left');
    ctx.fillStyle = MUTED;
    ctx.font = '700 ' + (narrow ? 7.2 : 8.4) + 'px ' + FONT_SANS;
    drawTracked('MYSURU · TEN PAINTED NIGHTS', tx, narrow ? 42 : 48, narrow ? 1.15 : 1.6, 'left');

    if (!narrow && W >= 1120) {
      ctx.fillStyle = MADDER;
      ctx.font = 'italic 600 27px ' + FONT_SERIF;
      ctx.textAlign = 'center';
      ctx.fillText('Ten nights, painted open.', W / 2, 40);
      ctx.textAlign = 'left';
    }

    if (register) {
      addHit({
        key: 'brand',
        x: 6, y: 4, w: narrow ? 190 : 250, h: narrow ? 46 : 56,
        tab: false, label: 'The Dasara Pattam, back to all ten leaves',
        run: () => { userTouched(); if (mode === 'focus') exitFocus(); else { cam = overviewView(); goal = null; dirty = true; } }
      });
    }

    const defs = [
      { key: 'all', label: 'All ten', active: false, off: false, run: () => { userTouched(); exitFocus(); }, aria: 'Fit all ten leaves, same as Escape or Home' },
      { key: 'tour', label: tour.active ? 'Pause tour' : 'Tour', active: tour.active, off: false, run: startTour, aria: tour.active ? 'Pause the seven-second leaf tour' : 'Play the tour, one leaf every seven seconds' },
      { key: 'motion', label: motionOn ? 'Motion on' : 'Motion off', active: motionOn, off: false, run: toggleMotion, aria: motionOn ? 'Turn ambient motion off' : 'Turn ambient motion on' },
      { key: 'sound', label: soundOn ? 'Sound on' : 'Sound off', active: soundOn, off: !soundSupported, run: toggleSound, aria: soundOn ? 'Turn ambient sound off' : 'Turn ambient sound on' },
      { key: 'notes', label: 'Notes', active: false, off: false, run: toggleNotes, aria: 'Open notes and sources' }
    ];
    ctx.font = '700 10px ' + FONT_SANS;

    if (narrow) {
      const rowH = 32;
      const hitH = 40;
      const row1Y = 12;
      const row2Y = 52;
      const allM = pillMetrics('All ten');
      const notesM = pillMetrics('Notes');
      const gap = 6;
      const x2 = W - 12 - notesM.w;
      const x1 = x2 - gap - allM.w;
      drawButton('all', 'All ten',
        defs[0].run,
        { visual: { x: x1, y: row1Y, w: allM.w, h: rowH }, hit: { x: x1, y: row1Y - 4, w: allM.w, h: hitH }, ariaLabel: defs[0].aria });
      drawButton('notes', 'Notes',
        defs[4].run,
        { visual: { x: x2, y: row1Y, w: notesM.w, h: rowH }, hit: { x: x2, y: row1Y - 4, w: notesM.w, h: hitH }, ariaLabel: defs[4].aria });
      const mids = [defs[1], defs[2], defs[3]].map((d) => Object.assign({}, d, pillMetrics(d.label)));
      const total = mids.reduce((a, b) => a + b.w, 0) + gap * (mids.length - 1);
      let mx = (W - total) / 2;
      mids.forEach((d) => {
        drawButton(d.key, d.label, d.run, {
          visual: { x: mx, y: row2Y, w: d.w, h: rowH },
          hit: { x: mx, y: row2Y - 4, w: d.w, h: hitH },
          active: d.active, disabled: d.off, ariaLabel: d.aria
        });
        mx += d.w + gap;
      });
    } else {
      const y = 17;
      const h = 34;
      const gap = 8;
      const items = defs.map((d) => Object.assign({}, d, pillMetrics(d.label)));
      const total = items.reduce((a, b) => a + b.w, 0) + gap * (items.length - 1);
      let x = W - 20 - total;
      items.forEach((d) => {
        drawButton(d.key, d.label, d.run, {
          visual: { x: x, y: y, w: d.w, h: h },
          hit: { x: x, y: y - 2, w: d.w, h: h + 4 },
          active: d.active, disabled: d.off, ariaLabel: d.aria
        });
        x += d.w + gap;
      });
    }
  }

  function drawFooterHint() {
    let text;
    if (narrow) {
      if (tour.active) text = 'TOUR · LEAF ' + DAYS[tour.idx].n + ' OF 10';
      else if (tour.done) text = 'TOUR COMPLETE · LEAF 10 HELD';
      else if (mode === 'overview') text = 'DRAG TO EXPLORE · TAP A LEAF';
      else text = 'DRAG TO LOOK · ALL TEN TO REFIT';
    } else {
      if (tour.active) text = 'TOUR PLAYING · LEAF ' + DAYS[tour.idx].n + ' OF 10';
      else if (tour.done) text = 'TOUR COMPLETE · LEAF 10 HELD';
      else if (mode === 'overview') text = 'DRAG TO WALK · SCROLL TO ZOOM · CLICK A LEAF TO STEP IN';
      else text = 'DRAG TO LOOK AROUND · ESC OR ALL TEN FOR THE WHOLE PATTAM';
    }
    ctx.fillStyle = MUTED;
    ctx.font = '700 ' + (narrow ? 8.4 : 9.2) + 'px ' + FONT_SANS;
    drawTracked(text, W / 2, H - 48, narrow ? 0.8 : 1.1, 'center');
  }

  function drawMiniArch(cx, top, w, h, day, isSel, hovered) {
    archPath(ctx, cx, top, w, h);
    ctx.fillStyle = day.colorHex || day.theme.haloFill;
    ctx.fill();
    ctx.lineWidth = isSel ? 1.8 : 1.2;
    ctx.strokeStyle = isSel ? MADDER_D : (hovered ? MADDER : 'rgba(50,29,20,0.78)');
    ctx.stroke();
    if (isSel) {
      roundRectPath(ctx, cx - w / 2 - 4, top - 4, w + 8, h + 8, 3);
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  function drawBottom(register) {
    const g = ctx.createLinearGradient(0, H - BOTTOM_H - 22, 0, H);
    g.addColorStop(0, 'rgba(235,222,194,0)');
    g.addColorStop(0.45, 'rgba(235,222,194,0.9)');
    g.addColorStop(1, 'rgba(235,222,194,0.985)');
    ctx.fillStyle = g;
    ctx.fillRect(0, H - BOTTOM_H - 22, W, BOTTOM_H + 22);

    if (tour.active) {
      ctx.fillStyle = 'rgba(193,141,47,0.28)';
      ctx.fillRect(0, H - BOTTOM_H, W, 2);
      ctx.fillStyle = MADDER_D;
      ctx.fillRect(0, H - BOTTOM_H, W * clamp(tour.elapsed / 7, 0, 1), 2);
    }

    drawFooterHint();

    const step = narrow ? Math.min(25, Math.floor((W - 106) / DAYS.length)) : 27;
    const iconW = narrow ? 13 : 14;
    const iconH = narrow ? 17 : 18;
    const total = step * DAYS.length;
    const startX = (W - total) / 2;
    const rowTop = H - 40;
    const cy = rowTop + 9;

    if (register) {
      const arrowY = H - 44;
      const arrowW = 34;
      const arrowH = 38;
      const prevX = startX - 10 - arrowW;
      const nextX = startX + total + 10;
      const drawArrow = (key, x, dir, label, aria) => {
        const hovered = hoverHit && hoverHit.key === key;
        ctx.save();
        roundRectPath(ctx, x, arrowY, arrowW, arrowH, 4);
        ctx.fillStyle = hovered ? 'rgba(255,247,230,0.94)' : 'rgba(250,241,223,0.68)';
        ctx.fill();
        ctx.strokeStyle = hovered ? MADDER : 'rgba(66,40,28,0.55)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        const mx = x + arrowW / 2;
        const my = arrowY + arrowH / 2;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(mx + (dir > 0 ? -3.5 : 3.5), my - 6);
        ctx.lineTo(mx + (dir > 0 ? 2.5 : -2.5), my);
        ctx.lineTo(mx + (dir > 0 ? -3.5 : 3.5), my + 6);
        ctx.stroke();
        ctx.restore();
        addHit({ key: key, x: x - 2, y: arrowY - 2, w: arrowW + 4, h: arrowH + 4, tab: true, label: label, run: () => { stepLeaf(dir); } });
      };
      drawArrow('prev', prevX, -1, 'Previous leaf', 'Previous leaf');
      drawArrow('next', nextX, 1, 'Next leaf', 'Next leaf');
    }

    for (let i = 0; i < DAYS.length; i++) {
      const day = DAYS[i];
      const cx = startX + i * step + step / 2;
      const isSel = i === selected;
      const hov = hoverHit && hoverHit.key === 'day:' + i;
      const top = cy - iconH / 2;
      drawMiniArch(cx, top, iconW, iconH, day, isSel, hov);
      ctx.fillStyle = isSel ? MADDER_D : MUTED;
      ctx.font = '700 ' + (narrow ? 8 : 8.6) + 'px ' + FONT_SANS;
      ctx.textAlign = 'center';
      ctx.fillText(String(day.n), cx, rowTop + 36);
      ctx.textAlign = 'left';
      if (register) {
        addHit({
          key: 'day:' + i,
          x: cx - step / 2,
          y: rowTop - 6,
          w: step,
          h: 46,
          tab: true,
          label: 'Day ' + day.n + ', ' + day.name,
          run: () => { userTouched(); focusLeaf(i, { user: true }); if (soundOn) ringBell(); }
        });
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Drawing: the world, garland, leaves and petals                      */
  /* ------------------------------------------------------------------ */

  function drawGarlandStrings() {
    const ropeY = ROPE_Y;
    ctx.save();
    for (let i = 0; i < layout.leaves.length; i++) {
      const leaf = layout.leaves[i];
      for (const off of [130, 870]) {
        const sx = leaf.x + off;
        ctx.strokeStyle = 'rgba(49,31,21,0.8)';
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(sx, ropeY + 2);
        ctx.lineTo(sx, leaf.y + 4);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(193,141,47,0.9)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx, ropeY + 2);
        ctx.lineTo(sx, leaf.y + 4);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(sx, leaf.y + 6, 6, 0, Math.PI * 2);
        ctx.fillStyle = GOLD;
        ctx.fill();
        ctx.strokeStyle = 'rgba(36,27,23,0.8)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawGarland(t) {
    const ropeY = ROPE_Y;
    const worldW = layout.worldW;
    if (mode === 'focus' && cam.zoom > 0.4) {
      drawGarlandStrings();
      return;
    }
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(40, ropeY);
    ctx.lineTo(worldW - 40, ropeY);
    ctx.stroke();
    ctx.strokeStyle = '#7a5a35';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(40, ropeY);
    ctx.lineTo(worldW - 40, ropeY);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(242,213,142,0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(40, ropeY - 2);
    ctx.lineTo(worldW - 40, ropeY - 2);
    ctx.stroke();

    const swing = motionOn ? Math.sin(t * 1.05) * 0.054 : 0;
    const fine = cam.zoom >= 0.36;

    /* mango leaves, hung in pairs between flowers */
    for (let x = 80; x < worldW - 60; x += 96) {
      const s = swing * Math.sin(x * 0.011 + 0.8);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(x, ropeY + 7);
        ctx.rotate(side * 0.36 + s);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-11, 10, -10, 28, 0, 40);
        ctx.bezierCurveTo(10, 28, 11, 10, 0, 0);
        ctx.closePath();
        ctx.fillStyle = side < 0 ? '#2f6b4a' : '#3d7a55';
        ctx.fill();
        ctx.strokeStyle = 'rgba(20,24,18,0.75)';
        ctx.lineWidth = 2;
        ctx.stroke();
        if (fine) {
          ctx.strokeStyle = 'rgba(210,224,170,0.4)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(0, 5);
          ctx.lineTo(0, 33);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    /* marigold beads */
    for (let x = 44; x < worldW - 30; x += 46) {
      const r = 16.5;
      const tilt = swing * Math.sin(x * 0.004 + 1.7) * 14;
      const cx = x + tilt;
      const cy = ropeY + 10;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = (Math.round(x / 46) % 2 === 0) ? '#dd8a2f' : '#cf7428';
      ctx.fill();
      ctx.strokeStyle = 'rgba(36,25,18,0.72)';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (fine) {
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5 + x * 0.01;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * 7.2, cy + Math.sin(a) * 7.2, 4.1, 0, Math.PI * 2);
          ctx.fillStyle = '#f2b948';
          ctx.fill();
        }
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, 9.6, 0, Math.PI * 2);
        ctx.fillStyle = '#e8a23a';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = '#8f3227';
      ctx.fill();
    }

    drawGarlandStrings();
    ctx.restore();
  }

  function drawLeafPlaque(leaf, day) {
    if (cam.zoom < 0.165) return;
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d6ad58';
    ctx.font = '600 20px ' + FONT_KANNADA;
    ctx.fillText(day.kannada, 500, 1147);
    const title = 'DAY ' + pad2(day.n) + ' · ' + day.name.toUpperCase();
    ctx.font = '600 35px ' + FONT_SERIF;
    ctx.fillStyle = '#f2e4ca';
    let spacing = 2.4;
    const maxTitleW = 800;
    let tw = measureTracked(title, spacing);
    if (tw > maxTitleW) {
      spacing = Math.max(0.6, spacing * (maxTitleW / tw));
      tw = measureTracked(title, spacing);
    }
    if (tw > maxTitleW) {
      ctx.font = '600 30px ' + FONT_SERIF;
      spacing = 1.6;
    }
    drawTracked(title, 500, 1185, spacing, 'center');
    ctx.font = 'italic 500 19px ' + FONT_SERIF;
    ctx.fillStyle = '#cdb995';
    const sub = day.tithi + ' · ' + day.dateLong + ' · ' + day.meaning;
    ctx.fillText(sub, 500, 1211, 820);
    ctx.restore();
  }

  let plaqueSprites = null;

  function drawLeafPlaqueSprite(leaf, day) {
    if (cam.zoom < 0.165) return;
    if (!plaqueSprites) plaqueSprites = new Map();
    let sprite = plaqueSprites.get(day.n);
    if (!sprite) {
      sprite = document.createElement('canvas');
      sprite.width = 1000;
      sprite.height = 140;
      const g = sprite.getContext('2d');
      if (g) {
        const prev = ctx;
        ctx = g;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        drawLeafPlaque({ x: 0, y: -1100 }, day);
        ctx = prev;
      }
      plaqueSprites.set(day.n, sprite);
    }
    ctx.drawImage(sprite, leaf.x, leaf.y + 1100, 1000, 140);
  }

  function drawLeafFocusFrame(leaf) {
    ctx.save();
    roundRectPath(ctx, leaf.x - 10, leaf.y - 10, LW + 20, LH + 20, 2);
    ctx.strokeStyle = 'rgba(193,141,47,0.9)';
    ctx.lineWidth = 3.2 / Math.max(0.5, cam.zoom);
    ctx.stroke();
    ctx.restore();
  }

  function drawLeafHoverFrame(leaf) {
    ctx.save();
    roundRectPath(ctx, leaf.x - 8, leaf.y - 8, LW + 16, LH + 16, 2);
    ctx.strokeStyle = 'rgba(141,58,43,0.62)';
    ctx.lineWidth = 3 / Math.max(0.5, cam.zoom);
    ctx.stroke();
    ctx.restore();
  }

  function drawPetals(day, leaf, t) {
    if (!motionOn || cam.zoom < 0.26) return;
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.clip(ARCH_CLIP);
    const dur = 9.5;
    for (let k = 0; k < 6; k++) {
      const cycle = ((t / dur) + k * 0.167 + day.n * 0.117) % 1;
      const alpha = Math.sin(Math.PI * cycle) * 0.82;
      if (alpha < 0.02) continue;
      const x = 230 + ((k * 149 + day.n * 61) % 520) + Math.sin(cycle * Math.PI * 2 + k * 1.4) * 36;
      const y = 190 + cycle * 760;
      const rot = cycle * Math.PI * 2 + k * 1.3;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = k % 3 === 0 ? '#f0d9ac' : (k % 3 === 1 ? day.theme.sari2 : '#e9a3a0');
      ctx.strokeStyle = 'rgba(36,27,23,0.58)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.bezierCurveTo(9, -7, 9, 7, 0, 12);
      ctx.bezierCurveTo(-9, 7, -9, -7, 0, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawLeafShadowAt(leaf) {
    if (!shadowSprite) return;
    const sx = 1222.22 / 440;
    const sy = 1554.97 / 560;
    ctx.drawImage(shadowSprite, leaf.x - 40 * sx, leaf.y - 34 * sy, 1222.22, 1554.97);
  }

  function drawWorldLeaves() {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    const viewW = W / cam.zoom;
    const viewH = H / cam.zoom;
    const minX = cam.x - viewW / 2 - 120;
    const maxX = cam.x + viewW / 2 + 120;
    const minY = cam.y - viewH / 2 - 120;
    const maxY = cam.y + viewH / 2 + 120;

    for (let i = 0; i < layout.leaves.length; i++) {
      const leaf = layout.leaves[i];
      if (leaf.x + LW < minX || leaf.x > maxX || leaf.y + LH < minY || leaf.y > maxY) continue;
      const day = DAYS[i];
      const card = leafCards[i];
      const isFocusLeaf = mode === 'focus' && i === selected;
      const hi = isFocusLeaf ? hiCache.get(i) : null;
      const f = LIVE.focus;
      const focusLive = LIVE.ready && isFocusLeaf && f.idx === i && (f.display === 'full' || f.display === 'low');
      const over = LIVE.ready && LIVE.overTex[i] && LIVE.overTex[i].painted ? LIVE.overTex[i] : null;

      if (focusLive) {
        drawLeafShadowAt(leaf);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(f.display === 'full' ? f.fullCanvas : f.lowCanvas, leaf.x, leaf.y, LW, LH);
      } else if (hi) {
        drawLeafShadowAt(leaf);
        ctx.drawImage(hi, leaf.x, leaf.y, LW, LH);
      } else if (over) {
        drawLeafShadowAt(leaf);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(over.canvas, leaf.x, leaf.y, LW, LH);
      } else if (card) {
        const left = leaf.x - CARD.leafX / CARD.scale;
        const top = leaf.y - CARD.leafY / CARD.scale;
        ctx.drawImage(card, left, top, CARD.w / CARD.scale, CARD.h / CARD.scale);
      } else if (leafImgs[i]) {
        ctx.drawImage(leafImgs[i], leaf.x, leaf.y, LW, LH);
      }

      drawLeafPlaque(leaf, day);

      if (mode === 'focus' && i === selected) drawLeafFocusFrame(leaf);
      else if (hoverLeaf === i && !notesOpen) drawLeafHoverFrame(leaf);
    }
    ctx.restore();
  }

  function drawLiveOverlay() {
    if (!LIVE.ready || !layout) return;
    if (mode === 'focus') {
      const f = LIVE.focus;
      if (f.idx !== selected || f.display !== 'low' || !f.lowCanvas) return;
      const leaf = layout.leaves[selected];
      if (!leaf) return;
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.scale(cam.zoom, cam.zoom);
      ctx.translate(-cam.x, -cam.y);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(f.lowCanvas, leaf.x, leaf.y, LW, LH);
      drawLeafPlaqueSprite(leaf, DAYS[selected]);
      ctx.restore();
      return;
    }
    if (mode !== 'overview' || !LIVE.sweep.active) return;
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);
    const viewW = W / cam.zoom;
    const viewH = H / cam.zoom;
    const minX = cam.x - viewW / 2 - 20;
    const maxX = cam.x + viewW / 2 + 20;
    const minY = cam.y - viewH / 2 - 20;
    const maxY = cam.y + viewH / 2 + 20;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (let i = 0; i < layout.leaves.length; i++) {
      const tex = LIVE.overTex[i];
      if (!tex || !tex.painted) continue;
      const leaf = layout.leaves[i];
      if (leaf.x + LW < minX || leaf.x > maxX || leaf.y + LH < minY || leaf.y > maxY) continue;
      ctx.drawImage(tex.canvas, leaf.x, leaf.y, LW, LH);
      drawLeafPlaqueSprite(leaf, DAYS[i]);
    }
    ctx.restore();
  }

  function drawWorldPetals(t) {
    if (mode !== 'focus' || !motionOn || cam.zoom < 0.26) return;
    const leaf = layout.leaves[selected];
    const f = LIVE.focus;
    const useWasmMotes = LIVE.ready && LIVE.motes.painted && f.idx === selected && !!f.display;
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);
    if (useWasmMotes) {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.clip(ARCH_CLIP);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(LIVE.motes.canvas, 0, 0, LW, LH);
      ctx.restore();
    } else if (!LIVE.ready) {
      drawPetals(DAYS[selected], leaf, t);
    }
    ctx.restore();
  }

  function buildWorldLayer(key) {
    if (!worldLayer) {
      worldLayer = document.createElement('canvas');
      worldLayerCtx = worldLayer.getContext('2d');
    }
    if (!worldLayerCtx) return;
    if (worldLayer.width !== canvas.width || worldLayer.height !== canvas.height) {
      worldLayer.width = canvas.width;
      worldLayer.height = canvas.height;
    }
    const wc = worldLayerCtx;
    wc.setTransform(1, 0, 0, 1, 0, 0);
    wc.clearRect(0, 0, worldLayer.width, worldLayer.height);
    wc.setTransform(DPR, 0, 0, DPR, 0, 0);
    const prev = ctx;
    ctx = wc;
    drawWorldLeaves();
    wc.setTransform(DPR, 0, 0, DPR, 0, 0);
    drawLeafLabels();
    ctx = prev;
    worldLayerKey = key;
  }

  function drawLeafLabels() {
    if (!layout) return;
    const z = cam.zoom;
    const rowGap = GAP_Y * z;
    const spacingBase = narrow ? 0.8 : 1.1;
    for (let i = 0; i < layout.leaves.length; i++) {
      const leaf = layout.leaves[i];
      const day = DAYS[i];
      if (mode === 'focus' && i === selected) continue;
      const row = Math.floor(i / layout.cols);
      let baseSize = narrow ? 8.4 : 9.6;
      if (row < layout.rows - 1) baseSize = Math.min(baseSize, Math.max(6.6, rowGap - 3.2));
      let offset = narrow ? 13 : 16;
      if (row < layout.rows - 1) offset = Math.min(offset, Math.max(5, (rowGap + baseSize * 0.62) / 2));
      const sx = W / 2 + (leaf.x + LW / 2 - cam.x) * z;
      const sy = H / 2 + (leaf.y + LH - cam.y) * z + offset;
      if (sx < -90 || sx > W + 90) continue;
      if (sy < TOP_H + 4 || sy > H - BOTTOM_H - 2) continue;

      const cx = clamp(sx, 52, W - 52);
      const centerGap = (LW + GAP_X) * z;
      const maxW = Math.max(42, centerGap - (narrow ? 9 : 14));
      const abbr = day.n === 10 ? 'Chamundi' : (day.n === 8 ? 'Gauri' : day.shortName);
      const full = pad2(day.n) + ' · ' + day.name.toUpperCase();
      const short = pad2(day.n) + ' · ' + abbr.toUpperCase();

      let label = full;
      let size = baseSize;
      let spacing = spacingBase;
      ctx.font = '700 ' + size + 'px ' + FONT_SANS;
      if (measureTracked(label, spacing) > maxW) {
        label = short;
        if (measureTracked(label, spacing) > maxW) {
          size = baseSize - 1;
          ctx.font = '700 ' + size + 'px ' + FONT_SANS;
          if (measureTracked(label, spacing) > maxW) {
            size = baseSize - 1.5;
            spacing = 0.4;
            ctx.font = '700 ' + size + 'px ' + FONT_SANS;
            if (measureTracked(label, spacing) > maxW) {
              label = pad2(day.n);
              spacing = 0.6;
              size = baseSize;
              ctx.font = '700 ' + size + 'px ' + FONT_SANS;
            }
          }
        }
      }
      const isHover = hoverLeaf === i && !notesOpen;
      const isSel = i === selected;
      ctx.fillStyle = isHover || isSel ? MADDER : '#543d30';
      const tw = drawTracked(label, cx, sy, spacing, 'center');
      if (isSel || isHover) {
        ctx.strokeStyle = isSel ? 'rgba(193,141,47,0.9)' : 'rgba(141,58,43,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - Math.min(tw / 2, 46), sy + 4);
        ctx.lineTo(cx + Math.min(tw / 2, 46), sy + 4);
        ctx.stroke();
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Drawing: museum label panel                                         */
  /* ------------------------------------------------------------------ */

  function drawSwatch(x, y, hex, r) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r || 4, 0, Math.PI * 2);
    ctx.fillStyle = hex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(244,230,202,0.65)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function drawCloseButton(x, y, size, key, label, run) {
    const hovered = hoverHit && hoverHit.key === key;
    ctx.save();
    ctx.strokeStyle = hovered ? '#f7e6c2' : 'rgba(242,213,142,0.8)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    const c = size / 2;
    const d = 5;
    ctx.beginPath();
    ctx.moveTo(x + c - d, y + c - d);
    ctx.lineTo(x + c + d, y + c + d);
    ctx.moveTo(x + c + d, y + c - d);
    ctx.lineTo(x + c - d, y + c + d);
    ctx.stroke();
    ctx.restore();
    addHit({ key: key, x: x - 4, y: y - 4, w: size + 8, h: size + 8, tab: true, label: label, run: run });
  }

  function drawSourceRow(label, x, y, maxW, font, color, hovered, url, key, register, underlineBase) {
    ctx.font = font;
    ctx.fillStyle = hovered ? '#ffe8b0' : color;
    ctx.textAlign = 'left';
    ctx.fillText(label, x, y, maxW);
    const tw = Math.min(ctx.measureText(label).width, maxW);
    if (hovered) {
      ctx.strokeStyle = 'rgba(255,232,176,0.75)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, underlineBase || (y + 3));
      ctx.lineTo(x + tw, underlineBase || (y + 3));
      ctx.stroke();
    }
    if (register) {
      addHit({
        key: key,
        x: x - 4, y: y - 13, w: Math.min(maxW + 8, tw + 12), h: 20,
        tab: true,
        label: 'Source: ' + label,
        run: () => openLink(url)
      });
    }
  }

  function drawPanelDesktop(day, rect, register) {
    const pad = 26;
    const innerX = rect.x + pad;
    const innerW = rect.w - pad * 2;
    const innerR = innerX + innerW;

    ctx.save();
    ctx.shadowColor = 'rgba(20,8,6,0.4)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 14;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 4);
    ctx.fillStyle = 'rgba(30,17,14,0.965)';
    ctx.fill();
    ctx.restore();
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 4);
    ctx.strokeStyle = 'rgba(193,141,47,0.82)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    roundRectPath(ctx, rect.x + 5, rect.y + 5, rect.w - 10, rect.h - 10, 2);
    ctx.strokeStyle = 'rgba(242,213,142,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    let y = rect.y + 34;
    ctx.textAlign = 'left';
    ctx.fillStyle = GOLD_L;
    ctx.font = '700 9px ' + FONT_SANS;
    drawTracked('LEAF ' + pad2(day.n) + ' / 10 · ' + day.tithi.toUpperCase(), innerX, y, 1.5, 'left');

    if (register) {
      drawCloseButton(rect.x + rect.w - 44, rect.y + 16, 28, 'close-panel', 'Close leaf label, back to all ten', () => { userTouched(); exitFocus(); });
    }

    y += 38;
    ctx.fillStyle = CREAM;
    ctx.font = '600 40px ' + FONT_SERIF;
    const nameW = ctx.measureText(day.name).width;
    ctx.fillText(day.name, innerX, y);
    ctx.font = '600 20px ' + FONT_KANNADA;
    const kanW = ctx.measureText(day.kannada).width;
    let meaningY = y + 25;
    if (nameW + kanW + 14 <= innerW) {
      ctx.fillStyle = '#e3bb69';
      ctx.textAlign = 'right';
      ctx.fillText(day.kannada, innerR, y - 2);
      ctx.textAlign = 'left';
    } else {
      y += 25;
      ctx.fillStyle = '#e3bb69';
      ctx.fillText(day.kannada, innerX, y);
      meaningY = y + 23;
    }
    ctx.fillStyle = '#d7bf96';
    ctx.font = 'italic 500 17px ' + FONT_SERIF;
    ctx.fillText(day.meaning, innerX, meaningY);

    y = meaningY + 18;
    ctx.strokeStyle = 'rgba(193,141,47,0.36)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(innerX, y);
    ctx.lineTo(innerR, y);
    ctx.stroke();
    y += 24;

    /* lede */
    ctx.fillStyle = '#f3e6ce';
    ctx.font = '500 17.5px ' + FONT_SERIF;
    const ledeMax = rect.h < 520 ? 2 : (rect.h < 620 ? 3 : (rect.h < 700 ? 4 : 5));
    const ledeLines = wrapText(day.lede, innerW, ledeMax, '500 17.5px ' + FONT_SERIF);
    ctx.fillStyle = '#f3e6ce';
    ctx.font = '500 17.5px ' + FONT_SERIF;
    for (const line of ledeLines) {
      ctx.fillText(line, innerX, y);
      y += 22;
    }

    /* ledger grid: three rows, two columns */
    y += 8;
    ctx.font = '700 8.4px ' + FONT_SANS;
    const colGap = 16;
    const cellW = (innerW - colGap) / 2;
    const facts = [
      { label: 'DATE', value: day.date + ' · ' + day.tithi },
      { label: 'COLOUR CUE', value: day.colorName, swatch: day.colorHex },
      { label: 'VAHANA', value: day.vahana },
      { label: 'ARMS', value: day.arms + ' arms · ' + day.weapons },
      { label: 'HILL ALANKARA', value: day.hill },
      { label: 'PALACE ROW', value: day.palaceLabel }
    ];
    for (let r = 0; r < 3; r++) {
      let rowH = 0;
      for (let c = 0; c < 2; c++) {
        const f = facts[r * 2 + c];
        const cx = innerX + c * (cellW + colGap);
        const lines = wrapText(f.value, cellW - (f.swatch ? 14 : 0), 3, '600 11.2px ' + FONT_SANS);
        rowH = Math.max(rowH, 13 + lines.length * 14.5 + 8);
        if (y + rowH > rect.y + rect.h - 40) continue;
        ctx.fillStyle = '#c9a35b';
        ctx.font = '700 8.2px ' + FONT_SANS;
        drawTracked(f.label, cx, y, 1.25, 'left');
        let vy = y + 16;
        let vx = cx;
        if (f.swatch) {
          drawSwatch(cx + 4, vy - 4, f.swatch, 4);
          vx = cx + 14;
        }
        ctx.fillStyle = '#f3e6ce';
        ctx.font = '600 11.2px ' + FONT_SANS;
        for (const line of lines) {
          ctx.fillText(line, vx, vy);
          vy += 14.5;
        }
      }
      y += Math.max(34, rowH);
    }

    /* source footer reserved at the bottom */
    const visibleSources = day.sources.slice(0, 3);
    const sourceRowH = 19;
    const footerH = 18 + visibleSources.length * sourceRowH;
    const footerTop = rect.y + rect.h - 16 - footerH;

    /* notes in the flexible middle */
    const noteW = innerW;
    ctx.font = '500 10.9px ' + FONT_SANS;
    const hillLines = wrapText(day.hillNote, noteW, 3, '500 10.9px ' + FONT_SANS);
    const palaceLines = wrapText(day.palaceNote, noteW, 3, '500 10.9px ' + FONT_SANS);
    const noteGap = 12;
    let ny = y + 5;
    const tryNote = (label, lines) => {
      if (ny >= footerTop - 16) return;
      const need = 15 + lines.length * 15 + noteGap;
      if (ny + need > footerTop - 8) return;
      ctx.fillStyle = '#c9a35b';
      ctx.font = '700 8.2px ' + FONT_SANS;
      drawTracked(label, innerX, ny, 1.25, 'left');
      ny += 15;
      ctx.fillStyle = '#cdbca6';
      ctx.font = '500 10.9px ' + FONT_SANS;
      for (const line of lines) {
        ctx.fillText(line, innerX, ny);
        ny += 15;
      }
      ny += noteGap;
    };
    tryNote('AT THE HILL', hillLines);
    tryNote('AT THE PALACE', palaceLines);

    /* sources */
    ctx.strokeStyle = 'rgba(193,141,47,0.3)';
    ctx.beginPath();
    ctx.moveTo(innerX, footerTop - 8);
    ctx.lineTo(innerR, footerTop - 8);
    ctx.stroke();
    ctx.fillStyle = '#c9a35b';
    ctx.font = '700 8.2px ' + FONT_SANS;
    drawTracked('SOURCES', innerX, footerTop + 9, 1.25, 'left');
    let sy = footerTop + 28;
    visibleSources.forEach((src, idx) => {
      const key = 'panel-link:' + day.n + ':' + idx;
      const hov = hoverHit && hoverHit.key === key;
      drawSourceRow(src.label, innerX, sy, innerW, '600 10.6px ' + FONT_SANS, '#e4bd6d', hov, src.url, key, register, sy + 2.5);
      ctx.fillStyle = 'rgba(242,213,142,0.65)';
      ctx.font = '600 10.6px ' + FONT_SANS;
      ctx.textAlign = 'right';
      ctx.fillText('↗', innerR, sy);
      ctx.textAlign = 'left';
      sy += sourceRowH;
    });
  }

  function drawPanelShort(day, rect, register) {
    const pad = 22;
    const innerX = rect.x + pad;
    const innerW = rect.w - pad * 2;
    const innerR = innerX + innerW;

    ctx.save();
    ctx.shadowColor = 'rgba(20,8,6,0.4)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 4);
    ctx.fillStyle = 'rgba(30,17,14,0.965)';
    ctx.fill();
    ctx.restore();
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 4);
    ctx.strokeStyle = 'rgba(193,141,47,0.82)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    roundRectPath(ctx, rect.x + 5, rect.y + 5, rect.w - 10, rect.h - 10, 2);
    ctx.strokeStyle = 'rgba(242,213,142,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const srcs = day.sources.slice(0, rect.h >= 200 ? 2 : 1);
    const rowH = 16;
    const footerH = 12 + srcs.length * rowH;
    const footerTop = rect.y + rect.h - 10 - footerH;

    let y = rect.y + 25;
    ctx.textAlign = 'left';
    ctx.fillStyle = GOLD_L;
    ctx.font = '700 8.4px ' + FONT_SANS;
    drawTracked('LEAF ' + pad2(day.n) + ' / 10 · ' + day.tithi.toUpperCase(), innerX, y, 1.25, 'left');

    if (register) {
      drawCloseButton(rect.x + rect.w - 40, rect.y + 12, 26, 'close-panel', 'Close leaf label, back to all ten', () => { userTouched(); exitFocus(); });
    }

    y += 30;
    ctx.fillStyle = CREAM;
    ctx.font = '600 30px ' + FONT_SERIF;
    const nameW = ctx.measureText(day.name).width;
    ctx.fillText(day.name, innerX, y);
    ctx.font = '600 16px ' + FONT_KANNADA;
    const kanW = ctx.measureText(day.kannada).width;
    let meaningY = y + 19;
    if (nameW + kanW + 10 <= innerW) {
      ctx.fillStyle = '#e3bb69';
      ctx.textAlign = 'right';
      ctx.fillText(day.kannada, innerR, y - 1);
      ctx.textAlign = 'left';
    } else {
      y += 21;
      ctx.fillStyle = '#e3bb69';
      ctx.fillText(day.kannada, innerX, y);
      meaningY = y + 19;
    }
    ctx.fillStyle = '#d7bf96';
    ctx.font = 'italic 500 15.5px ' + FONT_SERIF;
    ctx.fillText(day.meaning, innerX, meaningY);

    const dividerY = meaningY + 12;
    ctx.strokeStyle = 'rgba(193,141,47,0.36)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(innerX, dividerY);
    ctx.lineTo(innerR, dividerY);
    ctx.stroke();

    const ledeTop = dividerY + 19;
    const ledeLineH = 18.5;
    const maxLede = Math.max(0, Math.min(6, Math.floor((footerTop - 12 - ledeTop) / ledeLineH) + 1));
    if (maxLede > 0) {
      const ledeFont = '500 15px ' + FONT_SERIF;
      const ledeLines = wrapText(day.lede, innerW, maxLede, ledeFont);
      ctx.fillStyle = '#f3e6ce';
      ctx.font = ledeFont;
      let ly = ledeTop;
      for (const line of ledeLines) {
        ctx.fillText(line, innerX, ly);
        ly += ledeLineH;
      }
    }

    ctx.strokeStyle = 'rgba(193,141,47,0.3)';
    ctx.beginPath();
    ctx.moveTo(innerX, footerTop);
    ctx.lineTo(innerR, footerTop);
    ctx.stroke();
    ctx.fillStyle = '#c9a35b';
    ctx.font = '700 8.2px ' + FONT_SANS;
    drawTracked('SOURCES', innerX, footerTop + 12, 1.25, 'left');
    let sy = footerTop + 28;
    srcs.forEach((src, idx) => {
      const key = 'panel-link:' + day.n + ':' + idx;
      const hov = hoverHit && hoverHit.key === key;
      drawSourceRow(src.label, innerX, sy, innerW - 14, '600 9.8px ' + FONT_SANS, '#e4bd6d', hov, src.url, key, register, sy + 2.5);
      ctx.fillStyle = 'rgba(242,213,142,0.65)';
      ctx.font = '600 10.6px ' + FONT_SANS;
      ctx.textAlign = 'right';
      ctx.fillText('↗', innerR, sy);
      ctx.textAlign = 'left';
      sy += rowH;
    });
  }

  function drawPanelSheet(day, rect, register) {
    const pad = 17;
    const innerX = rect.x + pad;
    const innerW = rect.w - pad * 2;
    const innerR = innerX + innerW;
    const compact = rect.h < 280;

    ctx.save();
    ctx.shadowColor = 'rgba(20,8,6,0.36)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = -4;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 4);
    ctx.fillStyle = 'rgba(30,17,14,0.97)';
    ctx.fill();
    ctx.restore();
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 4);
    ctx.strokeStyle = 'rgba(193,141,47,0.82)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    /* source footer reserved first */
    const srcs = day.sources.slice(0, compact ? 1 : 2);
    const srcRowH = 15;
    const srcFooterH = 14 + srcs.length * srcRowH;
    const footerTop = rect.y + rect.h - 10 - srcFooterH;

    let y = rect.y + 23;
    ctx.textAlign = 'left';
    ctx.fillStyle = GOLD_L;
    ctx.font = '700 8.4px ' + FONT_SANS;
    drawTracked('LEAF ' + pad2(day.n) + ' / 10 · ' + day.tithi.toUpperCase(), innerX, y, 1.25, 'left');
    if (register) {
      drawCloseButton(rect.x + rect.w - 36, rect.y + 8, 26, 'close-panel', 'Close leaf label, back to all ten', () => { userTouched(); exitFocus(); });
    }

    y += 28;
    ctx.fillStyle = CREAM;
    ctx.font = '600 29px ' + FONT_SERIF;
    const nameW = ctx.measureText(day.name).width;
    ctx.fillText(day.name, innerX, y);
    ctx.font = '600 16px ' + FONT_KANNADA;
    const kanW = ctx.measureText(day.kannada).width;
    let meaningY = y + 20;
    if (nameW + kanW + 10 <= innerW) {
      ctx.fillStyle = '#e3bb69';
      ctx.textAlign = 'right';
      ctx.fillText(day.kannada, innerR, y - 1);
      ctx.textAlign = 'left';
    } else {
      y += 19;
      ctx.fillStyle = '#e3bb69';
      ctx.font = '600 14px ' + FONT_KANNADA;
      ctx.fillText(day.kannada, innerX, y);
      ctx.textAlign = 'left';
      meaningY = y + 19;
    }
    ctx.fillStyle = '#d7bf96';
    ctx.font = 'italic 500 14.5px ' + FONT_SERIF;
    ctx.fillText(day.meaning, innerX, meaningY);
    y = meaningY + 16;

    /* lede and facts share the room between the heading and the source footer */
    const ledeFont = '500 14.2px ' + FONT_SERIF;
    const factsFont = '500 10.1px ' + FONT_SANS;
    const factsStr = day.date + ' · ' + day.colorName + ' cue · ' + day.vahana + ' · ' + day.arms + ' arms, ' + day.weapons + ' · Hill: ' + day.hill + ' · Palace: ' + day.palaceLabel;
    const avail = Math.max(0, footerTop - y - 6);
    const gapLF = rect.h < 260 ? 2 : 4;
    let ledeLines = wrapText(day.lede, innerW, 5, ledeFont);
    let factLines = wrapText(factsStr, innerW, 0, factsFont);
    while (ledeLines.length > 1 && (ledeLines.length * 17.5 + gapLF + factLines.length * 13.8) > avail) {
      ledeLines = wrapText(day.lede, innerW, ledeLines.length - 1, ledeFont);
    }
    while (factLines.length > 1 && (ledeLines.length * 17.5 + gapLF + factLines.length * 13.8) > avail) {
      factLines = wrapText(factsStr, innerW, factLines.length - 1, factsFont);
    }

    ctx.fillStyle = '#f3e6ce';
    ctx.font = ledeFont;
    for (const line of ledeLines) {
      ctx.fillText(line, innerX, y);
      y += 17.5;
    }
    y += gapLF;

    ctx.fillStyle = '#e4d6c0';
    ctx.font = factsFont;
    for (const line of factLines) {
      ctx.fillText(line, innerX, y);
      y += 13.8;
    }
    y += 5;

    /* one short hill note if there is real room */
    const noteRoom = footerTop - y - 4;
    ctx.font = '500 9.9px ' + FONT_SANS;
    const noteLines = wrapText(day.hillNote, innerW, 2, '500 9.9px ' + FONT_SANS);
    const noteNeed = 13 + noteLines.length * 13;
    if (noteRoom >= noteNeed) {
      ctx.fillStyle = '#c9a35b';
      ctx.font = '700 7.8px ' + FONT_SANS;
      drawTracked('AT THE HILL', innerX, y, 1.2, 'left');
      y += 13;
      ctx.fillStyle = '#cdbca6';
      ctx.font = '500 9.9px ' + FONT_SANS;
      for (const line of noteLines) {
        ctx.fillText(line, innerX, y);
        y += 13;
      }
    }

    /* sources */
    ctx.strokeStyle = 'rgba(193,141,47,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(innerX, footerTop - 4);
    ctx.lineTo(innerR, footerTop - 4);
    ctx.stroke();
    let sy = footerTop + 10;
    srcs.forEach((src, idx) => {
      const key = 'panel-link:' + day.n + ':' + idx;
      const hov = hoverHit && hoverHit.key === key;
      drawSourceRow(src.label, innerX, sy, innerW, '600 9.6px ' + FONT_SANS, '#e4bd6d', hov, src.url, key, register, sy + 2);
      ctx.fillStyle = 'rgba(242,213,142,0.65)';
      ctx.font = '600 9.6px ' + FONT_SANS;
      ctx.textAlign = 'right';
      ctx.fillText('↗', innerR, sy);
      ctx.textAlign = 'left';
      sy += srcRowH;
    });
  }

  function drawPanel(register) {
    if (mode !== 'focus') return;
    const day = DAYS[selected];
    const pd = panelDims();
    if (pd.sheet) drawPanelSheet(day, pd.rect, register);
    else if (pd.rect.h < 430) drawPanelShort(day, pd.rect, register);
    else drawPanelDesktop(day, pd.rect, register);
  }

  /* ------------------------------------------------------------------ */
  /* Drawing: notes sheet                                                */
  /* ------------------------------------------------------------------ */

  function drawNotesBody(startY, clip, register, doDraw) {
    const isNarrow = narrow;
    const padX = isNarrow ? 18 : 46;
    const innerX = notesRect.x + padX;
    const innerW = notesRect.w - padX * 2;
    const textW = Math.min(innerW, isNarrow ? innerW : 690);
    const bodySize = isNarrow ? 11.2 : 12.6;
    const bodyLH = isNarrow ? 17.2 : 19.5;
    let y = startY;
    const linkHits = [];

    const drawText = (text, font, lh, color, maxW) => {
      ctx.font = font;
      const lines = wrapText(text, maxW || textW, 0, font);
      if (doDraw) {
        ctx.fillStyle = color;
        ctx.font = font;
        ctx.textAlign = 'left';
        for (const line of lines) {
          if (y > clip.y - lh && y < clip.y + clip.h + lh) ctx.fillText(line, innerX, y);
          y += lh;
        }
      } else {
        y += lines.length * lh;
      }
      return lines.length;
    };
    const section = (title) => {
      y += isNarrow ? 16 : 22;
      if (doDraw) {
        ctx.fillStyle = GOLD_L;
        ctx.font = '700 ' + (isNarrow ? 8.2 : 9) + 'px ' + FONT_SANS;
        drawTracked(title.toUpperCase(), innerX, y, 1.5, 'left');
      }
      y += isNarrow ? 15 : 18;
    };

    const introFont = '500 ' + (isNarrow ? 15.5 : 20) + 'px ' + FONT_SERIF;
    drawText('This live canvas pairs ten code-painted Mysore leaves with an ink and wash engine written in Blood and compiled to WebAssembly. Every image is still drawn in code; no supplied bitmap is used.', introFont, isNarrow ? 22 : 27.5, CREAM);

    section('Ten leaves, one pattam');
    drawText('Nine painted leaves follow the Navadurga forms from Shailaputri to Siddhidatri. The tenth is not a tenth Navadurga: it is Vijayadashami, when the eight-armed Utsava Murti of Chamundeshwari rides out in the golden howdah. Leaf 9 covers 19 and 20 October 2026 because the official palace calendar keeps two Ashtami observances, while the civic programme runs 11 to 21 October.', '500 ' + bodySize + 'px ' + FONT_SANS, bodyLH, '#e6d8c3');

    section('Three calendars do not agree');
    drawText('The palace panchanga, the Chamundi Hill alankaras and the standard Navadurga list diverge after the sixth day. Hill alankaras follow Matrika forms such as Brahmi, Maheshwari, Kaumari, Vaishnavi, Varahi and Indrani, and their order varies by year. Colours are 2026 observance cues, not timeless iconography. Each leaf shows the palace row and the hill alankara separately instead of forcing agreement.', '500 ' + bodySize + 'px ' + FONT_SANS, bodyLH, '#e6d8c3');

    section('Native Mysore grammar');
    drawText('Fine dark line, flat mineral and vegetable colour, frontal calm, a cusped prabhavali, torana, lotus seat or vahana, and low-relief gold only on crowns, jewellery, weapons, arches, pillars and seats. The palace Kalyana Mantapa oil murals are a later idiom and are not imitated. No photograph, traced painting, bitmap or image generator is used. Every leaf is original code drawing.', '500 ' + bodySize + 'px ' + FONT_SANS, bodyLH, '#e6d8c3');

    section('How this canvas works');
    drawText('All ten leaves live in one continuous world on one canvas. Drag or swipe to move, use the wheel or pinch to zoom, click a leaf to open its museum label, and press All ten, Escape or Home to fit the overview. The tour moves through one leaf every seven seconds. On load, a Blood ink wash sweeps across the ten leaves; opening a leaf replays it as a closer wash while fireflies and petals drift inside the arch. Motion is atmosphere only: faces, hands, weapons and vahanas stay still. Sound is off until you choose it.', '500 ' + bodySize + 'px ' + FONT_SANS, bodyLH, '#e6d8c3');

    section('Under the paint');
    drawText('Like Izlune Town, this canvas keeps the drawing procedural and adds WebAssembly ink over a thin JavaScript shell. The ten leaf paintings are still generated as SVG in JavaScript and rasterised at runtime; the Day 7 Kalaratri leaf has also been ported to native Blood in the spike folder. The Blood module contributes the overview wash, focused leaf reveal and drifting motes, not the line art for all ten leaves.', '500 ' + bodySize + 'px ' + FONT_SANS, bodyLH, '#e6d8c3');

    section('Sources and working papers');
    const rowH = isNarrow ? 34 : 30;
    ctx.font = '500 ' + bodySize + 'px ' + FONT_SANS;
    if (doDraw) {
      ctx.fillStyle = '#cdbca6';
      ctx.font = '500 ' + (isNarrow ? 10.4 : 11.4) + 'px ' + FONT_SANS;
      ctx.fillText('Full working papers live in research/raw in the repository. External links open in a new tab.', innerX, y);
    }
    y += isNarrow ? 24 : 26;
    NOTES_URLS.forEach((src, idx) => {
      const key = 'note-link:' + idx;
      if (doDraw) {
        const hov = hoverHit && hoverHit.key === key;
        ctx.font = '600 ' + (isNarrow ? 10.8 : 11.8) + 'px ' + FONT_SANS;
        ctx.fillStyle = hov ? '#ffe8b0' : '#e4bd6d';
        ctx.textAlign = 'left';
        ctx.fillText(src.label, innerX, y, innerW - 24);
        if (!isNarrow) {
          ctx.font = '500 9.6px ' + FONT_SANS;
          ctx.fillStyle = 'rgba(205,188,166,0.75)';
          ctx.textAlign = 'right';
          ctx.fillText(src.meta, notesRect.x + notesRect.w - padX, y);
          ctx.textAlign = 'left';
        }
        ctx.fillStyle = 'rgba(242,213,142,0.65)';
        ctx.font = '600 10.5px ' + FONT_SANS;
        ctx.textAlign = 'right';
        ctx.fillText('↗', innerX + innerW, y);
        ctx.textAlign = 'left';
        if (hov) {
          ctx.strokeStyle = 'rgba(255,232,176,0.65)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(innerX, y + 3);
          ctx.lineTo(innerX + Math.min(innerW, ctx.measureText(src.label).width + 4), y + 3);
          ctx.stroke();
        }
      }
      if (register && y > clip.y - 4 && y < clip.y + clip.h + 4) {
        addHit({
          key: key,
          x: innerX - 4, y: Math.max(clip.y, y - 15), w: innerW + 8, h: rowH - 4,
          tab: true,
          label: 'Source: ' + src.label + '. Opens in a new tab.',
          run: () => openLink(src.url)
        });
      }
      y += rowH;
    });

    y += isNarrow ? 10 : 14;
    if (doDraw) {
      ctx.fillStyle = 'rgba(205,188,166,0.72)';
      ctx.font = '500 ' + (isNarrow ? 9.6 : 10.4) + 'px ' + FONT_SANS;
      ctx.fillText('Study text and drawings: MIT. The Dasara Pattam, live canvas, 2026.', innerX, y);
    }
    y += isNarrow ? 26 : 30;
    if (!doDraw && register) {
      for (const h of linkHits) addHit(h);
    }
    return y;
  }

  function drawNotes(register) {
    ctx.fillStyle = 'rgba(15,9,7,0.72)';
    ctx.fillRect(0, 0, W, H);

    notesRect = narrow
      ? { x: 10, y: 12, w: W - 20, h: H - 24 }
      : { x: (W - Math.min(880, W - 48)) / 2, y: 28, w: Math.min(880, W - 48), h: H - 56 };

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    roundRectPath(ctx, notesRect.x, notesRect.y, notesRect.w, notesRect.h, 4);
    ctx.fillStyle = 'rgba(28,16,13,0.985)';
    ctx.fill();
    ctx.restore();
    roundRectPath(ctx, notesRect.x, notesRect.y, notesRect.w, notesRect.h, 4);
    ctx.strokeStyle = 'rgba(193,141,47,0.85)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    roundRectPath(ctx, notesRect.x + 6, notesRect.y + 6, notesRect.w - 12, notesRect.h - 12, 2);
    ctx.strokeStyle = 'rgba(242,213,142,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const padX = narrow ? 18 : 46;
    const innerX = notesRect.x + padX;
    let hy = notesRect.y + (narrow ? 34 : 44);
    ctx.textAlign = 'left';
    ctx.fillStyle = GOLD_L;
    ctx.font = '700 ' + (narrow ? 8 : 9) + 'px ' + FONT_SANS;
    drawTracked('THE DASARA PATTAM · CANVAS STUDY', innerX, hy, 1.5, 'left');
    hy += narrow ? 27 : 34;
    ctx.fillStyle = CREAM;
    ctx.font = '600 ' + (narrow ? 26 : 34) + 'px ' + FONT_SERIF;
    ctx.fillText('Notes on this study', innerX, hy);
    hy += 8;
    ctx.strokeStyle = 'rgba(193,141,47,0.36)';
    ctx.beginPath();
    ctx.moveTo(innerX, hy);
    ctx.lineTo(notesRect.x + notesRect.w - padX, hy);
    ctx.stroke();

    const closeSize = narrow ? 28 : 32;
    if (register) {
      drawCloseButton(notesRect.x + notesRect.w - padX - closeSize + 4, notesRect.y + (narrow ? 14 : 18), closeSize, 'close-notes', 'Close notes', () => closeNotes(false));
    }

    const clip = {
      x: notesRect.x + 4,
      y: hy + 14,
      w: notesRect.w - 8,
      h: notesRect.y + notesRect.h - 14 - (hy + 14)
    };

    /* measure total height, then draw the scrolled body */
    const contentTop = clip.y + 34;
    const totalEnd = drawNotesBody(contentTop, clip, false, false);
    const totalH = totalEnd - contentTop;
    notesMax = Math.max(0, totalH - clip.h + 52);
    notesScroll = clamp(notesScroll, 0, notesMax);
    if (notesMax <= 0) notesScroll = 0;

    ctx.save();
    ctx.beginPath();
    ctx.rect(clip.x, clip.y, clip.w, clip.h);
    ctx.clip();
    drawNotesBody(contentTop - notesScroll, clip, register, true);
    ctx.restore();

    /* subtle top and bottom fades */
    const fadeTop = ctx.createLinearGradient(0, clip.y, 0, clip.y + 16);
    fadeTop.addColorStop(0, 'rgba(28,16,13,1)');
    fadeTop.addColorStop(1, 'rgba(28,16,13,0)');
    ctx.fillStyle = fadeTop;
    ctx.fillRect(clip.x, clip.y, clip.w, 16);
    const fadeBot = ctx.createLinearGradient(0, clip.y + clip.h - 16, 0, clip.y + clip.h);
    fadeBot.addColorStop(0, 'rgba(28,16,13,0)');
    fadeBot.addColorStop(1, 'rgba(28,16,13,1)');
    ctx.fillStyle = fadeBot;
    ctx.fillRect(clip.x, clip.y + clip.h - 16, clip.w, 16);

    if (notesMax > 0) {
      const trackX = notesRect.x + notesRect.w - 9;
      const trackY = clip.y + 8;
      const trackH = Math.max(30, clip.h - 16);
      ctx.fillStyle = 'rgba(242,213,142,0.14)';
      roundRectPath(ctx, trackX, trackY, 3.4, trackH, 2);
      ctx.fill();
      const thumbH = Math.max(34, trackH * clip.h / totalH);
      const thumbY = trackY + (trackH - thumbH) * (notesScroll / notesMax);
      ctx.fillStyle = 'rgba(242,213,142,0.72)';
      roundRectPath(ctx, trackX, thumbY, 3.4, thumbH, 2);
      ctx.fill();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Drawing: loading state                                              */
  /* ------------------------------------------------------------------ */

  function drawLoading() {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);
    const cx = W / 2;
    const cy = H * 0.43;
    const markScale = Math.min(2.2, Math.max(1.4, W / 300));
    const mw = 42 * markScale;
    drawGopuramMark(cx - mw / 2, cy - 86, markScale);

    ctx.textAlign = 'center';
    ctx.fillStyle = INK;
    ctx.font = '600 ' + (narrow ? 40 : 58) + 'px ' + FONT_SERIF;
    ctx.fillText('The Dasara Pattam', cx, cy + 8);
    ctx.fillStyle = MUTED;
    ctx.font = '700 ' + (narrow ? 8.5 : 9.5) + 'px ' + FONT_SANS;
    drawTracked(LIVE.error ? 'TEN LEAVES · ONE CANVAS · CODE-DRAWN' : 'TEN LEAVES · ONE CANVAS · BLOOD INK', cx, cy + 34, narrow ? 1.2 : 1.8, 'center');

    const step = Math.min(34, (W - 80) / DAYS.length);
    const startX = cx - step * DAYS.length / 2;
    const rowY = cy + 66;
    for (let i = 0; i < DAYS.length; i++) {
      const ix = startX + i * step + step / 2;
      const done = !!leafImgs[i];
      const active = i === loadedCount && loadedCount < DAYS.length;
      ctx.save();
      ctx.globalAlpha = done ? 1 : (active ? 0.75 : 0.3);
      archPath(ctx, ix, rowY, 12, 16);
      ctx.fillStyle = done ? (DAYS[i].colorHex || DAYS[i].theme.haloFill) : 'rgba(60,35,25,0.18)';
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = done ? MADDER_D : 'rgba(66,40,28,0.5)';
      ctx.stroke();
      ctx.restore();
    }

    if (loadError) {
      ctx.fillStyle = MADDER_D;
      ctx.font = '600 15px ' + FONT_SANS;
      ctx.fillText(loadError + ' Reload to paint the leaves again.', cx, rowY + 54, W - 40);
    } else {
      let msg;
      if (loadedCount < DAYS.length) msg = 'Painting leaf ' + Math.min(loadedCount + 1, DAYS.length) + ' of 10 in code...';
      else if (LIVE.error) msg = 'Laying out the ten painted leaves...';
      else if (!LIVE.ready) msg = 'Starting the Blood ink engine on WebAssembly...';
      else msg = 'Inking the pattam in WebAssembly...';
      ctx.fillStyle = MUTED;
      ctx.font = '600 ' + (narrow ? 11.5 : 12.5) + 'px ' + FONT_SANS;
      ctx.fillText(msg, cx, rowY + 50, W - 30);
    }
    ctx.fillStyle = 'rgba(107,74,53,0.86)';
    ctx.font = '600 ' + (narrow ? 9.4 : 10.2) + 'px ' + FONT_SANS;
    ctx.fillText(LIVE.error ? 'Blood ink engine unavailable. Showing code-painted leaves.' : (LIVE.ready ? 'Ten leaves · one canvas · Blood wasm ink' : 'Ten leaves · one canvas · code-drawn'), cx, rowY + 76, W - 30);
  }

  /* ------------------------------------------------------------------ */
  /* Frame drawing                                                       */
  /* ------------------------------------------------------------------ */

  function drawFocusRing() {
    if (!focusKey) return;
    const h = hits.find((x) => x.key === focusKey);
    if (!h) { focusKey = null; return; }
    ctx.save();
    roundRectPath(ctx, h.x - 3, h.y - 3, h.w + 6, h.h + 6, 5);
    ctx.strokeStyle = '#f2d58e';
    ctx.lineWidth = 2;
    ctx.stroke();
    roundRectPath(ctx, h.x - 5, h.y - 5, h.w + 10, h.h + 10, 6);
    ctx.strokeStyle = 'rgba(110,38,29,0.85)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function updateHover() {
    const wasHit = hoverHit ? hoverHit.key : null;
    const wasLeaf = hoverLeaf;
    hoverHit = null;
    hoverLeaf = -1;
    const dragging = (dragActive && pointers.size > 0) || !!pinch;
    if (!dragging && mouse.x >= 0 && mouse.y >= 0) {
      const hit = hitAt(mouse.x, mouse.y);
      if (hit) hoverHit = hit;
      else if (!notesOpen && mode !== 'loading' &&
        !pointInPanel(mouse.x, mouse.y) &&
        mouse.y > TOP_H - 2 && mouse.y < H - BOTTOM_H + 4) {
        hoverLeaf = leafAt(mouse.x, mouse.y);
      }
    }
    const wantCursor = dragging ? 'grabbing' : (notesOpen ? (hoverHit ? 'pointer' : 'default') : ((hoverHit || hoverLeaf >= 0) ? 'pointer' : 'grab'));
    if (wantCursor !== cursorNow) {
      cursorNow = wantCursor;
      canvas.style.cursor = wantCursor;
    }
    return wasHit !== (hoverHit ? hoverHit.key : null) || wasLeaf !== hoverLeaf;
  }

  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);

    if (mode === 'loading') {
      drawLoading();
      hits = [];
      tabKeys = [];
      return;
    }

    drawBackdrop();
    const cameraMoving = !!(goal || inertia || dragActive || pinch || (press && press.kind === 'pan' && press.moved));
    if (cameraMoving) {
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.scale(cam.zoom, cam.zoom);
      ctx.translate(-cam.x, -cam.y);
      drawGarland(ambient);
      ctx.restore();
      drawWorldLeaves();
      drawWorldPetals(ambient);
      drawLeafLabels();
    } else {
      const cardCount = leafCards.reduce((n, c) => n + (c ? 1 : 0), 0);
      const liveKey = !LIVE.ready
        ? 'off'
        : (mode === 'focus'
          ? 'focus:' + LIVE.focus.idx + ':' + (LIVE.focus.display === 'full' ? 'full' : 'live')
          : 'over:' + (LIVE.sweep.active ? 'sweep' : 'still') + ':' + (LIVE.overPrepared ? 'p' : 'n') + ':' + (LIVE.overWashed ? 'w' : 'n'));
      const layerKey = W + 'x' + H + '@' + DPR + '|' + cam.x.toFixed(2) + ',' + cam.y.toFixed(2) + ',' + cam.zoom.toFixed(4)
        + '|' + mode + '|' + selected + '|' + hoverLeaf + '|' + (notesOpen ? 1 : 0) + '|' + cardCount
        + '|' + (mode === 'focus' && hiCache.has(selected) ? 1 : 0)
        + '|' + liveKey;
      if (layerKey !== worldLayerKey || !worldLayerCtx) buildWorldLayer(layerKey);
      if (worldLayerCtx) {
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-cam.x, -cam.y);
        drawGarland(ambient);
        ctx.restore();
        ctx.drawImage(worldLayer, 0, 0, W, H);
        drawLiveOverlay();
        drawWorldPetals(ambient);
      } else {
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-cam.x, -cam.y);
        drawGarland(ambient);
        ctx.restore();
        drawWorldLeaves();
        drawWorldPetals(ambient);
        drawLeafLabels();
      }
    }

    hits = [];
    const registerBase = !notesOpen;
    drawHeader(registerBase);
    drawBottom(registerBase);
    if (mode === 'focus' && !notesOpen) drawPanel(true);
    if (notesOpen) {
      drawNotes(true);
      hits = hits.filter((h) => h.key === 'close-notes' || h.key.indexOf('note-link:') === 0);
    }

    tabKeys = [];
    for (const h of hits) {
      if (h.tab && tabKeys.indexOf(h.key) === -1) tabKeys.push(h.key);
    }
    if (focusKey && tabKeys.indexOf(focusKey) === -1) focusKey = null;

    if (updateHover()) dirty = true;
    drawFocusRing();
  }

  /* ------------------------------------------------------------------ */
  /* Animation loop                                                      */
  /* ------------------------------------------------------------------ */

  function stepGoal(dt) {
    if (!goal) return;
    const k = 1 - Math.exp(-dt * 8.5);
    cam.x += (goal.x - cam.x) * k;
    cam.y += (goal.y - cam.y) * k;
    cam.zoom += (goal.zoom - cam.zoom) * k;
    const closeEnough = Math.abs(goal.x - cam.x) < 0.2 && Math.abs(goal.y - cam.y) < 0.2 && Math.abs(goal.zoom - cam.zoom) < 0.0006;
    if (closeEnough) {
      cam.x = goal.x;
      cam.y = goal.y;
      cam.zoom = goal.zoom;
      goal = null;
    }
    dirty = true;
  }

  function stepInertia(dt) {
    if (!inertia) return;
    cam.x += inertia.vx * dt;
    cam.y += inertia.vy * dt;
    clampCam(cam);
    const decay = Math.exp(-dt * 4.0);
    inertia.vx *= decay;
    inertia.vy *= decay;
    if (Math.hypot(inertia.vx, inertia.vy) < 18) inertia = null;
    dirty = true;
  }

  let lastTime = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) {
      lastTime = now;
      return;
    }
    const rawDt = Math.max(0, (now - lastTime) / 1000);
    const dt = Math.min(0.05, rawDt);
    lastTime = now;
    const liveDPR = Math.min(2, window.devicePixelRatio || 1);
    if (liveDPR !== DPR) resize();
    if (mode === 'loading') {
      if (dirty) { dirty = false; draw(); }
      return;
    }
    if (motionOn) ambient += dt;
    if (goal) stepGoal(dt);
    if (inertia) stepInertia(dt);
    if (tour.active) stepTour(Math.min(0.25, rawDt));
    const ts = performance.now();
    stepLive(now, dt);
    const stepMs = performance.now() - ts;
    LIVE.stats.stepFrames += 1;
    LIVE.stats.stepAvgMs += (stepMs - LIVE.stats.stepAvgMs) / LIVE.stats.stepFrames;
    const needsFrame = dirty || motionOn || goal || inertia || tour.active;
    if (needsFrame) {
      dirty = false;
      const td = performance.now();
      draw();
      const drawMs = performance.now() - td;
      LIVE.stats.drawFrames += 1;
      LIVE.stats.drawAvgMs += (drawMs - LIVE.stats.drawAvgMs) / LIVE.stats.drawFrames;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */

  async function loadFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const wanted = [
      '500 18px "Cormorant Garamond"',
      '600 40px "Cormorant Garamond"',
      'italic 500 17px "Cormorant Garamond"',
      '700 10px Manrope',
      '600 11px Manrope',
      '600 20px "Noto Serif Kannada"'
    ];
    const jobs = wanted.map((f) => document.fonts.load(f).catch(() => []));
    try {
      await Promise.race([
        Promise.all(jobs),
        new Promise((resolve) => setTimeout(resolve, 1800))
      ]);
    } catch (err) {}
    if (document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(() => { dirty = true; }).catch(() => {});
    }
  }

  function parseHashDay() {
    const m = /^#(?:day-?)?(\d{1,2})$/i.exec(location.hash || '');
    if (!m) return -1;
    const n = parseInt(m[1], 10);
    if (n < 1 || n > DAYS.length) return -1;
    return n - 1;
  }

  async function boot() {
    resize();
    notesMax = 0;
    lastTime = performance.now();
    requestAnimationFrame(frame);
    draw();

    const fontsPromise = loadFonts();
    const inkPromise = initInk();
    const leafPromises = DAYS.map((day, i) => rasterizeSvg(i, 750, 960).then((img) => {
      leafImgs[i] = img;
      leafCards[i] = buildLeafCard(img);
      loadedCount += 1;
      syncState();
      dirty = true;
      return img;
    }).catch((err) => {
      loadError = err && err.message ? err.message : 'A leaf could not be painted.';
      loadedCount += 1;
      syncState();
      dirty = true;
      return null;
    }));

    const results = await Promise.all(leafPromises);
    await Promise.all([fontsPromise, inkPromise]);
    const failed = results.some((r) => !r);
    if (failed) {
      loadError = loadError || 'A leaf could not be painted.';
      dirty = true;
      return;
    }
    loadError = '';
    const hashDay = parseHashDay();
    if (hashDay >= 0) {
      focusLeaf(hashDay, { snap: true, silent: true });
      const day = DAYS[hashDay];
      announce('The Dasara Pattam. Loaded on leaf ' + day.n + ', ' + day.name + '. Press Escape for all ten leaves.');
    } else {
      exitFocus({ snap: true, silent: true });
      announce('The Dasara Pattam. Ten painted leaves on one canvas, washed in Blood ink on WebAssembly. Drag to walk, scroll to zoom, or click a leaf to step in. Use arrow keys to move between leaves and Tab for controls.');
    }
    syncState();
    dirty = true;
    try { canvas.focus({ preventScroll: true }); } catch (err) {}
  }

  /* ------------------------------------------------------------------ */
  /* Events                                                              */
  /* ------------------------------------------------------------------ */

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch') return;
    if (!pointers.size) {
      mouse.x = -1;
      mouse.y = -1;
      dirty = true;
    }
  });
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('keydown', onKeyDown);

  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      const prevSelected = selected;
      resize();
      if (mode === 'focus') {
        const v = focusView();
        cam = { x: v.x, y: v.y, zoom: v.zoom };
        goal = null;
        if (!LIVE.ready) ensureHi(prevSelected);
      }
      dirty = true;
    });
  });

  window.addEventListener('hashchange', () => {
    if (mode === 'loading') return;
    const idx = parseHashDay();
    if (idx >= 0) {
      if (mode !== 'focus' || idx !== selected) focusLeaf(idx, { user: true });
    } else if (mode === 'focus') {
      exitFocus();
    }
  });

  if (reducedQuery) {
    const onReduced = (e) => {
      if (motionUser) return;
      motionOn = !e.matches;
      if (!motionOn) settleLiveStill();
      else if (mode === 'overview') kickOverviewInk();
      syncState();
      dirty = true;
    };
    if (reducedQuery.addEventListener) reducedQuery.addEventListener('change', onReduced);
    else if (reducedQuery.addListener) reducedQuery.addListener(onReduced);
  }

  document.addEventListener('visibilitychange', () => {
    lastTime = performance.now();
    if (!document.hidden) dirty = true;
  });

  window.addEventListener('pagehide', () => {
    if (audio && audio.ctx && audio.ctx.state === 'running') {
      try { audio.ctx.suspend(); } catch (err) {}
    }
  });

  window.render_game_to_text = renderGameToText;
  boot();
})();
