/* A City Drawn Open: code-generated concept art for the HTML preview.
   Everything below is drawn at runtime. No image files, no external art. */
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const W = 6000;
  const H = 1500;
  const svg = document.getElementById('world');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-labelledby', 'worldTitle worldDesc');

  const ink = '#342b2a';
  const inkSoft = '#5c4b44';
  const paper = '#f3e6cd';
  const gold = '#d2a13d';
  const goldLight = '#f1ca70';
  const rose = '#a84a36';
  const teal = '#25565c';
  const indigo = '#1a2942';

  let seed = 20261012;
  function rand() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function rr(a, b) { return a + rand() * (b - a); }
  function pick(arr) { return arr[Math.floor(rand() * arr.length)]; }

  function E(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) {
      if (attrs[k] === undefined || attrs[k] === null) continue;
      e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  function G(transform, attrs, parent) {
    const a = Object.assign({}, attrs || {});
    if (transform) a.transform = transform;
    return E('g', a, parent);
  }
  function P(d, fill, stroke, sw, parent, attrs) {
    const a = Object.assign({ d, fill: fill || 'none', stroke: stroke || 'none', 'stroke-width': sw || 0 }, attrs || {});
    a['stroke-linecap'] = a['stroke-linecap'] || 'round';
    a['stroke-linejoin'] = a['stroke-linejoin'] || 'round';
    return E('path', a, parent);
  }
  function R(x, y, w, h, fill, stroke, sw, parent, attrs) {
    const a = Object.assign({ x, y, width: w, height: h, fill: fill || 'none', stroke: stroke || 'none', 'stroke-width': sw || 0 }, attrs || {});
    return E('rect', a, parent);
  }
  function C(cx, cy, r, fill, stroke, sw, parent, attrs) {
    const a = Object.assign({ cx, cy, r, fill: fill || 'none', stroke: stroke || 'none', 'stroke-width': sw || 0 }, attrs || {});
    return E('circle', a, parent);
  }
  function L(x1, y1, x2, y2, stroke, sw, parent, attrs) {
    return E('line', Object.assign({ x1, y1, x2, y2, stroke, 'stroke-width': sw, 'stroke-linecap': 'round' }, attrs || {}), parent);
  }
  function T(x, y, text, size, fill, parent, attrs) {
    const e = E('text', Object.assign({ x, y, 'font-family': "'Cormorant Garamond', Georgia, serif", 'font-size': size, 'font-style': 'italic', fill: fill || ink }, attrs || {}), parent);
    e.textContent = text;
    return e;
  }

  // ---------- defs ----------
  const defs = E('defs', null, svg);
  defs.innerHTML = `
    <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#dbc6bd"/><stop offset=".07" stop-color="#efd9c2"/>
      <stop offset=".16" stop-color="#f6e7cb"/><stop offset=".34" stop-color="#f7ebd1"/>
      <stop offset=".52" stop-color="#f3deb9"/><stop offset=".64" stop-color="#eac89a"/>
      <stop offset=".7" stop-color="#b67a6c"/><stop offset=".76" stop-color="#453a59"/>
      <stop offset=".82" stop-color="#1a2943"/><stop offset="1" stop-color="#111a2f"/>
    </linearGradient>
    <linearGradient id="groundGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ead7b6"/><stop offset=".32" stop-color="#ecd9b7"/>
      <stop offset=".56" stop-color="#e7cda2"/><stop offset=".68" stop-color="#d2aa83"/>
      <stop offset=".76" stop-color="#80675e"/><stop offset=".85" stop-color="#3b3444"/>
      <stop offset="1" stop-color="#1a2238"/>
    </linearGradient>
    <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#52706b"/><stop offset=".55" stop-color="#7a8d75"/><stop offset="1" stop-color="#c9a986"/>
    </linearGradient>
    <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9bb0b2"/><stop offset="1" stop-color="#d5c4b1"/>
    </linearGradient>
    <linearGradient id="palaceWash" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8bb8a"/><stop offset=".52" stop-color="#d79a6b"/><stop offset="1" stop-color="#b97457"/>
    </linearGradient>
    <linearGradient id="palaceLight" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#edc79a"/><stop offset=".55" stop-color="#f0d1a8"/><stop offset="1" stop-color="#dca77a"/>
    </linearGradient>
    <linearGradient id="domeGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f1d4a7"/><stop offset=".6" stop-color="#d8aa79"/><stop offset="1" stop-color="#b6755c"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe39a"/><stop offset=".45" stop-color="#dfa93f"/><stop offset="1" stop-color="#9a681e"/>
    </linearGradient>
    <linearGradient id="clothRed" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#bd4d38"/><stop offset=".65" stop-color="#9d372f"/><stop offset="1" stop-color="#702a2b"/>
    </linearGradient>
    <linearGradient id="clothGreen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3f7564"/><stop offset="1" stop-color="#244c4b"/>
    </linearGradient>
    <linearGradient id="elephantSkin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a9186"/><stop offset=".55" stop-color="#80786f"/><stop offset="1" stop-color="#625a55"/>
    </linearGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0f1930"/><stop offset=".55" stop-color="#1a2944"/><stop offset="1" stop-color="#473a49"/>
    </linearGradient>
    <linearGradient id="nightFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#141a2c" stop-opacity="0"/><stop offset=".42" stop-color="#141a2c" stop-opacity=".74"/>
      <stop offset="1" stop-color="#10182b" stop-opacity=".97"/>
    </linearGradient>
    <linearGradient id="arenaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#51404b"/><stop offset=".45" stop-color="#6d5346"/><stop offset="1" stop-color="#342b39"/>
    </linearGradient>
    <linearGradient id="pondGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#263654"/><stop offset=".55" stop-color="#192846"/><stop offset="1" stop-color="#101c34"/>
    </linearGradient>
    <linearGradient id="nightPalaceWash" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#243957"/><stop offset="1" stop-color="#131f35"/>
    </linearGradient>
    <radialGradient id="sunGlow"><stop offset="0" stop-color="#f5ce8b" stop-opacity=".8"/><stop offset=".55" stop-color="#efc27e" stop-opacity=".35"/><stop offset="1" stop-color="#efc27e" stop-opacity="0"/></radialGradient>
    <radialGradient id="torchGlow"><stop offset="0" stop-color="#ffd07c" stop-opacity=".8"/><stop offset=".35" stop-color="#f39a49" stop-opacity=".38"/><stop offset="1" stop-color="#f39a49" stop-opacity="0"/></radialGradient>
    <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffe7aa" stop-opacity=".95"/><stop offset=".42" stop-color="#f5bd58" stop-opacity=".4"/><stop offset="1" stop-color="#f5bd58" stop-opacity="0"/></radialGradient>
    <radialGradient id="moonGlow"><stop offset="0" stop-color="#fff4d6" stop-opacity=".45"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient>
    <filter id="washA" x="-8%" y="-10%" width="116%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency=".008 .014" numOctaves="2" seed="8" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="washB" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency=".018 .026" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="roughen" x="-3%" y="-3%" width="106%" height="106%">
      <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="1" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <clipPath id="pondClip"><rect x="4880" y="1218" width="1080" height="238" rx="96"/></clipPath>
    <clipPath id="torchClip"><rect x="3800" y="0" width="1020" height="1500"/></clipPath>
    <clipPath id="nightClip"><rect x="4820" y="0" width="1180" height="1500"/></clipPath>
  `;

  const root = G('', { id: 'artRoot' }, svg);
  const layers = {};
  ['sky', 'distance', 'base', 'hill', 'palace', 'procession', 'torch', 'night', 'front'].forEach(function (name) {
    layers[name] = G('', { id: 'layer-' + name, 'data-layer': name }, root);
  });

  // ---------- shared landscape ----------
  function drawSky() {
    const g = layers.sky;
    R(0, 0, W, H, 'url(#skyGrad)', null, 0, g);
    // broad paper washes
    P('M0,0 L2100,0 C1960,180 1720,210 1540,150 C1280,70 1020,220 780,170 C560,120 310,210 0,130 Z', '#f7efdf', null, 0, g, { opacity: '.42', filter: 'url(#washA)' });
    P('M2200,0 L3900,0 C3800,150 3560,180 3340,120 C3110,60 2890,170 2670,128 C2510,98 2360,148 2200,90 Z', '#fbf1dc', null, 0, g, { opacity: '.36', filter: 'url(#washA)' });
    P('M0,440 C300,400 540,470 820,432 C1020,404 1170,450 1280,500 L1280,0 L0,0 Z', '#c3b5bd', null, 0, g, { opacity: '.22', filter: 'url(#washA)' });
    // sun at the hill
    C(230, 315, 190, 'url(#sunGlow)', null, 0, g);
    C(230, 315, 96, '#f0c786', null, 0, g, { opacity: '.76' });
    C(230, 315, 96, '#e6ad6b', null, 0, g, { opacity: '.2', filter: 'url(#washB)' });
    // birds near dawn
    const birds = G('', { class: 'birds' }, g);
    [[300, 250, 1], [350, 220, .7], [410, 268, .85], [560, 206, .6], [625, 248, .55], [760, 190, .45]].forEach(function (b) {
      P('M0,6 Q8,-4 16,4 Q23,-5 32,3', 'none', inkSoft, 1.6, birds, { transform: `translate(${b[0]},${b[1]}) scale(${b[2]})`, opacity: '.55' });
    });
    // clouds
    cloud(g, 640, 230, 1.2, .36);
    cloud(g, 1320, 190, 1.5, .28);
    cloud(g, 2120, 220, 1.0, .24);
    cloud(g, 2860, 180, 1.3, .26);
    cloud(g, 3490, 290, 1.0, .22);
  }

  function cloud(parent, x, y, s, opacity) {
    const g = G(`translate(${x},${y}) scale(${s})`, { opacity: opacity || .3, filter: 'url(#washA)' }, parent);
    P('M-120,20 C-110,-12 -66,-24 -36,-4 C-24,-38 34,-44 50,-10 C80,-28 126,-10 128,16 C76,34 -56,38 -120,20 Z', '#fbf4e6', null, 0, g);
    P('M-60,20 C-24,8 44,8 92,20 C40,30 -22,31 -60,20 Z', '#d9c5ad', null, 0, g, { opacity: '.5' });
  }

  function drawDistance() {
    const g = layers.distance;
    // far western ridge behind hill and palace
    P('M-50,900 C140,820 270,830 390,870 C530,790 680,780 830,840 C980,810 1100,830 1240,880 C1430,820 1600,840 1770,890 C1980,840 2190,850 2400,910 C2550,870 2700,880 2860,930 L2860,1130 L-50,1130 Z', 'url(#hillFar)', null, 0, g, { opacity: '.44', filter: 'url(#washA)' });
    P('M-50,960 C210,900 360,930 540,944 C760,890 930,900 1110,958 C1360,916 1590,930 1840,976 C2080,940 2300,962 2500,1000 L2500,1150 L-50,1150 Z', '#7f9691', null, 0, g, { opacity: '.28', filter: 'url(#washB)' });
    // distant tree line behind palace
    for (let x = 1060; x < 2360; x += 52) {
      C(x + rr(-12, 12), 1010 + rr(-20, 15), rr(26, 46), pick(['#6f8973', '#7e957a', '#5f7b6d']), null, 0, g, { opacity: '.48' });
    }
    // distant Mysuru skyline behind procession
    for (let x = 2280; x < 3800; x += 95) {
      const h = rr(34, 100);
      R(x, 1010 - h, rr(42, 80), h, pick(['#d9b99d', '#cba68e', '#e0c5a4']), null, 0, g, { opacity: '.38' });
      if (rand() > .45) C(x + 24, 1010 - h, rr(18, 28), '#b67d70', null, 0, g, { opacity: '.3' });
    }
    // grove at dusk edge
    for (let x = 3500; x < 3890; x += 46) {
      C(x, 1022 + rr(-16, 10), rr(28, 48), pick(['#56635d', '#4d5a58', '#655f60']), null, 0, g, { opacity: '.55' });
    }
    // distant low ridge at dusk
    P('M3480,980 C3610,920 3720,926 3840,960 C3930,905 4040,900 4150,950 L4150,1120 L3480,1120 Z', '#4e4a5e', null, 0, g, { opacity: '.6' });
  }

  function drawBaseGround() {
    // Drawn below every later scene so torchlight performers and the night pond stay in front of it.
    const g = layers.base;
    P('M0,1150 C800,1136 1600,1140 2400,1152 C3200,1162 3840,1160 4300,1170 C4900,1160 5520,1166 6000,1160 L6000,1500 L0,1500 Z', 'url(#groundGrad)', null, 0, g);
    P('M0,1174 C400,1158 760,1182 1060,1171 C1370,1160 1920,1166 2320,1179 C2740,1190 3300,1172 3820,1191 C4330,1204 4910,1178 6000,1198', 'none', 'rgba(65,48,38,.38)', 2.2, g, { 'stroke-dasharray': '9 12' });
    // ground washes and footpath flecks
    const wash = G('', { opacity: '.32', filter: 'url(#washA)' }, g);
    P('M0,1308 C540,1270 1050,1324 1640,1308 C2230,1290 2790,1320 3370,1304 C3500,1300 3600,1314 3770,1316 L3770,1438 C2880,1460 1920,1432 920,1454 C540,1462 240,1444 0,1450 Z', '#c79a72', null, 0, wash);
    P('M4700,1320 C5050,1292 5580,1326 6000,1304 L6000,1460 C5500,1468 5010,1440 4700,1456 Z', '#5d4d55', null, 0, wash);
    for (let i = 0; i < 150; i++) {
      const x = rr(20, 3760), y = rr(1190, 1470);
      L(x, y, x + rr(5, 18), y + rr(-2, 3), pick(['#9d7d5d', '#b68f68', '#7c6a58', '#f3e5ca']), rr(1, 2.2), g, { opacity: rr(.16, .44) });
    }
  }

  // ---------- small things ----------
  function tree(parent, x, y, s, palette) {
    const g = G(`translate(${x},${y}) scale(${s})`, null, parent);
    P('M-3,0 C-4,-40 -8,-72 -3,-104 C3,-72 4,-40 3,0 Z', '#6c5140', ink, 1.6, g);
    P('M0,-72 C-22,-95 -25,-118 -14,-116 M0,-82 C22,-102 32,-114 26,-120', 'none', '#6c5140', 5, g);
    const tone = palette || ['#6f856e', '#587264', '#7d9170'];
    [[-26, -122, 39], [25, -128, 34], [0, -148, 40], [-6, -112, 35]].forEach(function (c, i) {
      C(c[0], c[1], c[2], tone[i % tone.length], ink, 1.4, g, { opacity: '.92' });
      P(`M${c[0] - c[2] * .55},${c[1] - 6} Q${c[0] - 8},${c[1] + 15} ${c[0] + c[2] * .35},${c[1] + 13}`, 'none', '#354a45', 1.6, g, { opacity: '.42' });
    });
    return g;
  }

  function person(parent, x, y, s, opts) {
    const o = Object.assign({ top: pick(['#b8523d', '#2f6467', '#c18a35', '#e0c39a', '#6c4c76', '#27705f']), bottom: pick(['#d8b58a', '#e4c9a2', '#a84838', '#325d68', '#d5a23e']), skin: pick(['#9b6747', '#84543a', '#b77d58', '#704633']), style: rand() > .52 ? 'saree' : 'dhoti', pose: 'stand', turban: rand() > .7, arms: 'down' }, opts || {});
    const g = G(`translate(${x},${y}) scale(${s})`, null, parent);
    E('ellipse', { cx: 0, cy: 1, rx: 13, ry: 4, fill: '#3a2a23', opacity: '.17' }, g);
    if (o.style === 'saree') {
      P('M-8,-25 L8,-25 L12,0 L-12,0 Z', o.bottom, ink, 1.4, g);
      P('M-8,-25 C-3,-18 4,-16 9,-19 L8,-25 Z', o.top, ink, 1.1, g);
      P('M-5,-1 L-5,-26 L5,-26 L5,-1 Z', o.top, ink, 1.2, g);
      if (o.pose === 'walk') { P('M-8,-25 Q-1,-23 7,-26', 'none', goldLight, 2.2, g); }
    } else {
      L(-4, -24, -5, -1, o.bottom, 6, g); L(5, -24, 6, -1, o.bottom, 6, g);
      L(-5, -1, -8, 0, ink, 1.6, g); L(6, -1, 9, 0, ink, 1.6, g);
      P('M-8,-45 Q0,-49 8,-45 L9,-23 L-9,-23 Z', o.top, ink, 1.4, g);
      P('M-8,-25 L8,-25', 'none', goldLight, 1.8, g, { opacity: '.7' });
    }
    // arms
    if (o.arms === 'up') {
      P('M-8,-42 Q-17,-52 -18,-62', 'none', o.skin, 4.2, g); P('M8,-42 Q17,-52 19,-62', 'none', o.skin, 4.2, g);
    } else if (o.arms === 'drum') {
      P('M-8,-42 Q-17,-38 -15,-30', 'none', o.skin, 4.2, g); P('M8,-42 Q18,-48 17,-55', 'none', o.skin, 4.2, g);
    } else {
      P('M-8,-42 Q-13,-34 -12,-25', 'none', o.skin, 4.2, g); P('M8,-42 Q13,-34 12,-25', 'none', o.skin, 4.2, g);
    }
    C(0, -51, 6.4, o.skin, ink, 1.4, g);
    P('M-6.5,-53 C-5,-61 5,-62 6.5,-53 C2,-56 -2,-56 -6.5,-53 Z', '#282221', ink, 1, g);
    if (o.turban) P('M-7,-56 Q0,-65 8,-56 Q2,-59 -7,-56 Z', pick(['#cf8c2c', '#aa3e31', '#e8d3ad']), ink, 1, g);
    if (o.style === 'saree' && o.hair !== false) C(0, -50, 2.2, '#2a2220', null, 0, g, { cx: 0, cy: -49 });
    return g;
  }

  function crowd(parent, x1, x2, baseY, count, s, opts) {
    const o = opts || {};
    const g = G('', { class: o.cls || 'crowd' }, parent);
    for (let i = 0; i < count; i++) {
      const x = x1 + (x2 - x1) * ((i + rr(.15, .85)) / count);
      const y = baseY + rr(-9, 9) + (o.scatter == null ? 5 : o.scatter);
      const sc = s * rr(.86, 1.1);
      if (o.silhouette) {
        const p = person(g, x, y, sc, { top: '#1b2335', bottom: '#1b2335', skin: '#2a2c3a', arms: rand() > .72 ? 'up' : 'down', hair: false });
        p.setAttribute('opacity', rr(.72, .96));
      } else person(g, x, y, sc, o.person || {});
    }
    return g;
  }

  function garland(parent, x1, y1, x2, y2, sag, count) {
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag;
    P(`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, 'none', '#6d5b40', 1.6, parent);
    for (let i = 0; i < count; i++) {
      const t = (i + .5) / count, u = 1 - t;
      const x = u * u * x1 + 2 * u * t * cx + t * t * x2;
      const y = u * u * y1 + 2 * u * t * cy + t * t * y2;
      C(x, y, rr(4.5, 6.5), i % 4 === 0 ? '#e6a62f' : (i % 4 === 1 ? '#cb5734' : (i % 4 === 2 ? '#f0c659' : '#4f6e4f')), 'rgba(58,39,30,.45)', .8, parent);
    }
  }

  function flame(parent, x, y, s, phase) {
    const g = G(`translate(${x},${y}) scale(${s || 1})`, { class: 'flame', style: `--phase:${phase || rr(0, 4).toFixed(2)}s` }, parent);
    C(0, -15, 52, 'url(#torchGlow)', null, 0, g, { class: 'flame-glow', opacity: '.75' });
    const fire = G('', { class: 'fire' }, g);
    P('M0,5 C-14,0 -13,-18 -4,-29 C-2,-39 4,-45 8,-55 C10,-39 22,-30 17,-14 C15,-4 7,6 0,5 Z', '#e87730', ink, 1.6, fire);
    P('M1,2 C-7,-2 -6,-13 -1,-21 C1,-29 5,-33 7,-41 C8,-29 13,-23 10,-12 C9,-5 5,3 1,2 Z', '#ffd772', null, 0, fire);
    return g;
  }

  // ---------- rise: Chamundi Hill ----------
  function drawHill() {
    const g = layers.hill;
    // mist ribbons
    P('M-30,1030 C200,984 410,1014 640,990 C820,970 940,1000 1120,976 L1120,1020 C870,1044 680,1016 480,1044 C290,1068 130,1044 -30,1070 Z', '#f5e9d6', null, 0, g, { opacity: '.5', filter: 'url(#washA)' });
    // rear hill
    P('M-80,1190 C140,1090 250,882 390,812 C520,746 612,822 690,896 C765,968 866,1090 1110,1150 L1110,1230 L-80,1230 Z', '#899c8e', null, 0, g, { opacity: '.56', filter: 'url(#washA)' });
    // main hill
    P('M-60,1210 C140,1190 252,1052 326,930 C382,836 426,772 476,746 C546,710 624,764 665,856 C712,960 756,1060 858,1144 C928,1204 1030,1214 1110,1216 L1110,1270 L-60,1270 Z', 'url(#hillGrad)', '#3f4d46', 3, g, { filter: 'url(#washA)' });
    // rock contour strokes
    const contour = G('', { opacity: '.34' }, g);
    P('M192,1100 C270,1040 324,948 368,872 C418,788 474,770 520,788 C586,812 614,892 650,976 C692,1080 760,1136 838,1174', 'none', '#33433f', 2.3, contour, { 'stroke-dasharray': '14 11' });
    P('M274,1130 C326,1062 364,1000 404,926 M508,852 C544,872 566,922 592,982 M640,1082 C674,1126 722,1160 772,1180', 'none', '#33433f', 1.5, contour);
    // foliage clusters
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const x = 62 + t * 270 + rr(-26, 26), y = 1190 - t * 150 + rr(-22, 22);
      C(x, y, rr(18, 33), pick(['#526c5c', '#64806b', '#486158']), '#334840', 1.2, g, { opacity: '.74' });
    }
    for (let i = 0; i < 10; i++) {
      C(648 + i * 30 + rr(-16, 16), 1084 + rr(-84, 62), rr(18, 34), pick(['#55705f', '#69836c', '#425e57']), '#334840', 1.2, g, { opacity: '.7' });
    }

    // steps: S curve
    const steps = G('', null, g);
    P('M838,1180 C770,1130 706,1068 696,1006 C688,956 748,918 704,884 C664,854 590,850 566,802 C548,768 586,738 606,708', 'none', '#5b463c', 30, steps, { opacity: '.7' });
    P('M838,1180 C770,1130 706,1068 696,1006 C688,956 748,918 704,884 C664,854 590,850 566,802 C548,768 586,738 606,708', 'none', '#ecd7b3', 24, steps);
    P('M838,1180 C770,1130 706,1068 696,1006 C688,956 748,918 704,884 C664,854 590,850 566,802 C548,768 586,738 606,708', 'none', '#6e5b4a', 24, steps, { 'stroke-dasharray': '2.4 8', opacity: '.58' });

    // gopuram at the summit
    drawGopuram(g, 486, 752, 1.02);

    // Nandi mandapa at mid-hill
    drawNandiMandapa(g, 636, 874, .9);

    // trees
    tree(g, 322, 1082, .95, ['#456358', '#587567', '#3c5852']);
    tree(g, 864, 1140, 1.05, ['#577267', '#456358', '#688273']);
    tree(g, 94, 1192, 1.2, ['#4b6557', '#627c69', '#3f5a50']);
    // peacock on the slope
    drawPeacock(g, 274, 1014, .9);

    // pilgrims and sellers
    person(g, 802, 1168, .72, { style: 'saree', top: '#b5533c', bottom: '#d5a13b', pose: 'walk' });
    person(g, 762, 1125, .66, { style: 'dhoti', top: '#e6d2ae', bottom: '#e6d2ae', pose: 'walk' });
    person(g, 712, 1008, .62, { style: 'saree', top: '#2d6266', bottom: '#c3513d', pose: 'walk' });
    person(g, 696, 958, .58, { style: 'dhoti', top: '#c78a2f', bottom: '#e0c7a0', pose: 'walk' });
    person(g, 710, 900, .56, { style: 'saree', top: '#a33f35', bottom: '#e3c27d', pose: 'walk' });
    person(g, 588, 824, .5, { style: 'dhoti', top: '#2f6568', bottom: '#e5cfa8', pose: 'walk' });
    person(g, 570, 782, .47, { style: 'saree', top: '#be6a30', bottom: '#b64136', pose: 'walk' });
    // flower sellers at the foot
    drawBasket(g, 930, 1186, .85, '#df8e2f');
    drawBasket(g, 972, 1194, .75, '#d9b23d');
    person(g, 952, 1182, .8, { style: 'saree', top: '#b24633', bottom: '#d69b38' });
    person(g, 1016, 1192, .75, { style: 'saree', top: '#2c5a61', bottom: '#d7b270', arms: 'down' });
    // tiny shrine lamps
    for (let i = 0; i < 4; i++) {
      C(550 + i * 22, 742 + i * 4, 10, 'url(#lampGlow)', null, 0, g, { opacity: '.8' });
      R(548 + i * 22, 744 + i * 4, 4, 6, '#8b5821', null, 0, g);
    }
    // foreground plants
    for (let i = 0; i < 30; i++) {
      const x = rr(10, 1090), y = rr(1285, 1470);
      P(`M${x},${y} q${rr(-7, 7)},${rr(-22, -10)} ${rr(-10, 12)},${rr(-26, -14)}`, 'none', pick(['#65775e', '#8c8a62', '#4d6658']), rr(1.4, 2.6), g, { opacity: rr(.25, .55) });
    }
  }

  function drawGopuram(parent, cx, baseY, s) {
    const g = G(`translate(${cx},${baseY}) scale(${s})`, null, parent);
    // platform
    R(-92, -6, 184, 16, '#d8b288', ink, 2.2, g);
    R(-82, -20, 164, 14, '#ebcda0', ink, 2, g);
    // seven tiers
    const tiers = 7, tierH = 23, bottomW = 140;
    for (let i = 0; i < tiers; i++) {
      const w = bottomW - i * 9.5;
      const y = -28 - (i + 1) * tierH;
      R(-w / 2, y, w, tierH, i % 2 ? '#e7c99f' : '#f0d9b4', ink, 1.8, g);
      R(-w / 2, y + tierH - 4, w, 4, '#b86f58', ink, .8, g, { opacity: '.8' });
      const niches = Math.max(3, Math.round(w / 19));
      for (let j = 0; j < niches; j++) {
        const nx = -w / 2 + (j + .5) * (w / niches);
        P(`M${nx - 4},${y + tierH - 7} L${nx - 4},${y + 9} Q${nx},${y + 3} ${nx + 4},${y + 9} L${nx + 4},${y + tierH - 7} Z`, i % 2 ? '#7b5c50' : '#8d6450', ink, .9, g, { opacity: '.8' });
      }
    }
    const topY = -28 - tiers * tierH - 4;
    // barrel roof
    P(`M-22,${topY} Q0,${topY - 42} 22,${topY} Z`, '#c9865e', ink, 2, g);
    // kalashas
    for (const kx of [-14, 0, 14]) {
      L(kx, topY - 15, kx, topY - 44, ink, 2.4, g);
      C(kx, topY - 28, 5, gold, ink, 1.2, g);
      P(`M${kx - 4},${topY - 43} Q${kx},${topY - 56} ${kx + 4},${topY - 43} Z`, goldLight, ink, 1, g);
    }
    // flag
    P('M0,topY-50 C18,topY-56 26,topY-44 42,topY-48 L38,topY-32 C24,topY-28 14,topY-38 0,topY-34 Z', '#bf4a33', ink, 1.5, g, { class: 'flag' });
    // doorway
    P('M-16,-10 L-16,-48 Q0,-68 16,-48 L16,-10 Z', '#5a3b32', ink, 2, g);
    // gold door
    R(-5, -40, 10, 30, gold, ink, 1, g);
    // bells
    C(-70, -8, 4, gold, ink, 1, g); C(70, -8, 4, gold, ink, 1, g);
    return g;
  }

  function drawNandiMandapa(parent, cx, baseY, s) {
    const g = G(`translate(${cx},${baseY}) scale(${s})`, null, parent);
    R(-62, -8, 124, 12, '#cba27a', ink, 2.2, g);
    // pillars
    for (const px of [-48, -18, 18, 48]) R(px - 4, -74, 8, 66, '#e7c89d', ink, 1.6, g);
    // roof
    P('M-72,-72 L72,-72 L56,-96 L-56,-96 Z', '#b56450', ink, 2.2, g);
    P('M-56,-96 L56,-96 L0,-116 Z', '#d29468', ink, 2, g);
    C(0, -120, 4.5, gold, ink, 1, g);
    // Nandi (resting bull, facing right)
    P('M-38,-14 C-42,-30 -22,-40 2,-38 C26,-38 44,-32 46,-18 L40,-8 L-36,-8 Z', '#eee0c6', ink, 2, g);
    P('M24,-36 C34,-52 47,-54 53,-42 C57,-34 52,-24 42,-22 C34,-22 28,-28 24,-36 Z', '#eee0c6', ink, 2, g);
    P('M27,-48 C18,-57 26,-65 34,-55', 'none', ink, 2.6, g);
    P('M44,-46 C52,-52 60,-48 56,-38', 'none', ink, 2.4, g);
    C(45, -41, 1.9, ink, null, 0, g);
    P('M-30,-34 Q-8,-44 14,-38', 'none', '#b7a385', 1.8, g);
    // garland
    P('M8,-38 Q31,-24 44,-37', 'none', '#d08c2d', 4.4, g, { 'stroke-dasharray': '2 5', 'stroke-linecap': 'round' });
    return g;
  }

  function drawPeacock(parent, x, y, s) {
    const g = G(`translate(${x},${y}) scale(${s})`, null, parent);
    const fan = [];
    for (let i = -4; i <= 4; i++) fan.push(i * 14);
    fan.forEach(function (a, i) {
      const r = 76 - Math.abs(i - 4) * 3;
      const rad = (a - 90) * Math.PI / 180;
      const ex = Math.cos(rad) * r, ey = Math.sin(rad) * r;
      P(`M0,0 Q${ex * .55 + a * .2},${ey * .82} ${ex},${ey}`, 'none', i % 2 ? '#3a7b74' : '#2e6a69', 11, g, { opacity: '.9' });
      C(ex, ey, 7, '#d5a23f', '#1e4d52', 1.3, g);
      C(ex, ey, 2.6, '#224f58', null, 0, g);
    });
    P('M-6,0 C-12,-16 -4,-30 6,-28 C13,-25 14,-8 8,2 C2,11 -2,8 -6,0 Z', '#2d7170', ink, 1.5, g);
    C(8, -33, 6, '#2c6970', ink, 1.4, g);
    P('M12,-36 l9,-2 l-6,6 Z', '#d5a23f', ink, 1, g);
    L(-3, 4, -3, 26, '#5d5041', 2.4, g); L(4, 4, 5, 26, '#5d5041', 2.4, g);
    return g;
  }

  function drawBasket(parent, x, y, s, color) {
    const g = G(`translate(${x},${y}) scale(${s})`, null, parent);
    P('M-24,0 L24,0 L18,22 L-18,22 Z', '#a57b50', ink, 1.8, g);
    for (let i = 0; i < 9; i++) C(-17 + i * 4.2, -2 - Math.abs(i - 4) * 1.6, 5.2, i % 2 ? color : '#d65b38', ink, .8, g);
    P('M-25,1 Q0,15 25,1', 'none', ink, 1.2, g);
    return g;
  }

  // ---------- palace helpers ----------
  function archD(x, y, w, h) {
    return `M${x},${y + h} L${x},${y + h * .42} C${x},${y + h * .2} ${x + w * .32},${y} ${x + w / 2},${y} C${x + w * .68},${y} ${x + w},${y + h * .2} ${x + w},${y + h * .42} L${x + w},${y + h} Z`;
  }
  function cubicAt(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
  }
  function bulbsAlongPath(parent, x1, y1, x2, y2, n, step, attrs) {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      C(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 3.3, '#ffe6a6', null, 0, parent, Object.assign({ class: 'bulb', style: `animation-delay:${(-((i * step) % 3.4)).toFixed(2)}s` }, attrs || {}));
    }
  }
  function bulbsAlongCubic(parent, p0, p1, p2, p3, n, step) {
    for (let i = 0; i <= n; i++) {
      const pt = cubicAt(p0, p1, p2, p3, i / n);
      C(pt[0], pt[1], 3.3, '#ffe6a6', null, 0, parent, { class: 'bulb', style: `animation-delay:${(-((i + step) % 3.4)).toFixed(2)}s` });
    }
  }
  function bulbsAlongArch(parent, x, y, w, h, n, step) {
    // left curve, top/right curve
    bulbsAlongCubic(parent, [x, y + h * .42], [x, y + h * .2], [x + w * .32, y], [x + w / 2, y], Math.ceil(n / 2), step || 0);
    bulbsAlongCubic(parent, [x + w / 2, y], [x + w * .68, y], [x + w, y + h * .2], [x + w, y + h * .42], Math.ceil(n / 2), (step || 0) + 1);
  }

  function domeShape(parent, cx, baseY, w, h, night) {
    const path = `M${cx - w / 2},${baseY} C${cx - w * .62},${baseY - h * .34} ${cx - w * .31},${baseY - h * .68} ${cx},${baseY - h} C${cx + w * .31},${baseY - h * .68} ${cx + w * .62},${baseY - h * .34} ${cx + w / 2},${baseY} Z`;
    P(path, night ? 'url(#nightPalaceWash)' : 'url(#domeGrad)', night ? '#e6b85e' : ink, night ? 2.6 : 2.4, parent);
    if (night) {
      bulbsAlongCubic(parent, [cx - w / 2, baseY], [cx - w * .62, baseY - h * .34], [cx - w * .31, baseY - h * .68], [cx, baseY - h], 7, 0);
      bulbsAlongCubic(parent, [cx, baseY - h], [cx + w * .31, baseY - h * .68], [cx + w * .62, baseY - h * .34], [cx + w / 2, baseY], 7, 2);
    } else {
      P(`M${cx - w * .28},${baseY - 4} C${cx - w * .25},${baseY - h * .36} ${cx - w * .1},${baseY - h * .62} ${cx},${baseY - h * .82}`, 'none', '#f7e7c7', 4.5, parent, { opacity: '.34' });
      P(`M${cx - w / 2},${baseY - 2} Q${cx},${baseY + 5} ${cx + w / 2},${baseY - 2}`, 'none', '#a35e4e', 5, parent, { opacity: '.72' });
    }
    // finial
    L(cx, baseY - h, cx, baseY - h - 30, night ? '#ffd77d' : ink, 2.6, parent);
    C(cx, baseY - h - 13, 6, night ? '#ffd77d' : gold, night ? '#ffe7a8' : ink, 1.4, parent);
    P(`M${cx - 6},${baseY - h - 28} Q${cx},${baseY - h - 44} ${cx + 6},${baseY - h - 28} Z`, night ? '#ffd77d' : goldLight, night ? '#ffe7a8' : ink, 1.2, parent);
  }

  function arcade(parent, x0, y0, w, h, n, night) {
    const gap = 8, aw = (w - gap * (n + 1)) / n;
    for (let i = 0; i < n; i++) {
      const ax = x0 + gap + i * (aw + gap);
      P(archD(ax, y0, aw, h), night ? (i % 3 === 0 ? '#263c56' : '#15243d') : '#3d5658', night ? '#dfae55' : '#e8c69a', night ? 2 : 2.2, parent);
      if (!night) {
        P(archD(ax + aw * .17, y0 + h * .12, aw * .66, h * .82), '#273f48', '#b67e5d', 1.3, parent, { opacity: '.86' });
        L(ax + aw * .5, y0 + h * .14, ax + aw * .5, y0 + h * .92, '#d4a77c', 1.3, parent, { opacity: '.7' });
        L(ax + aw * .2, y0 + h * .55, ax + aw * .8, y0 + h * .55, '#d4a77c', 1.3, parent, { opacity: '.6' });
      } else {
        bulbsAlongArch(parent, ax, y0, aw, h, 9, i * .35);
        C(ax + aw * .5, y0 + h * .35, 4.5, '#ffe1a0', null, 0, parent, { class: 'bulb', style: `animation-delay:${(-i * .4).toFixed(2)}s` });
      }
    }
  }

  function palaceFacade(parent, cx, baseY, scale, night) {
    const g = G(`translate(${cx},${baseY}) scale(${scale})`, { class: night ? 'palace palace-night' : 'palace palace-day' }, parent);
    const wall = night ? 'url(#nightPalaceWash)' : 'url(#palaceWash)';
    const light = night ? '#263b58' : 'url(#palaceLight)';
    const trim = night ? '#e2b35a' : '#f0d6ad';
    const line = night ? '#d5a34d' : ink;
    const lineSoft = night ? '#d5a34d' : '#6a4338';

    // distant arcade slightly behind? none. platform
    R(-602, -28, 1204, 28, night ? '#1d2f49' : '#c89870', line, 2.6, g);
    R(-576, -10, 1152, 10, night ? '#1a2940' : '#dcb78d', line, 1.8, g);
    if (night) bulbsAlongPath(g, -592, -23, 592, -23, 38, .2);

    // wings
    for (const dir of [-1, 1]) {
      const x = dir === -1 ? -540 : 290;
      R(x, -305, 250, 293, wall, line, 2.8, g);
      R(x, -305, 250, 17, light, line, 2, g);
      R(x, -305, 250, 9, trim, null, 0, g, { opacity: night ? '.65' : '.9' });
      R(x, -159, 250, 10, night ? '#dfae55' : '#e9c095', line, 1.8, g);
      // arcade two storeys
      arcade(g, x + 16, -282, 218, 96, 3, night);
      arcade(g, x + 16, -142, 218, 104, 3, night);
      if (night) {
        bulbsAlongPath(g, x, -298, x + 250, -298, 8, .4);
        bulbsAlongPath(g, x, -150, x + 250, -150, 8, 1.1);
      }
      // roof balustrade
      for (let i = 0; i < 9; i++) R(x + 4 + i * 29.5, -322, 11, 17, night ? '#20334e' : '#ebc99e', line, 1.4, g);
      R(x - 5, -330, 260, 8, night ? '#29405e' : '#e5bc8f', line, 2, g);
      if (night) bulbsAlongPath(g, x - 4, -328, x + 254, -328, 8, .8);
      // roof pavilion
      if (dir === -1) {
        domeShape(g, -430, -425, 128, 105, night);
        R(-496, -425, 132, 100, wall, line, 2.4, g);
        P(archD(-468, -420, 76, 84), night ? '#14223a' : '#3a5255', line, 2, g);
        R(-496, -429, 132, 10, trim, null, 0, g);
        if (night) { bulbsAlongArch(g, -468, -420, 76, 84, 10, 1); bulbsAlongPath(g, -496, -422, -364, -422, 6, .6); }
      } else {
        domeShape(g, 430, -425, 128, 105, night);
        R(364, -425, 132, 100, wall, line, 2.4, g);
        P(archD(392, -420, 76, 84), night ? '#14223a' : '#3a5255', line, 2, g);
        R(364, -429, 132, 10, trim, null, 0, g);
        if (night) { bulbsAlongArch(g, 392, -420, 76, 84, 10, 1.5); bulbsAlongPath(g, 364, -422, 496, -422, 6, 1.1); }
      }
    }

    // main block
    R(-305, -372, 610, 360, wall, line, 3, g);
    R(-305, -372, 610, 24, light, line, 2.4, g);
    R(-305, -372, 610, 9, trim, null, 0, g, { opacity: night ? '.6' : '.95' });
    R(-305, -247, 610, 12, night ? '#d9a54e' : '#ecc79c', line, 1.8, g);
    R(-305, -122, 610, 12, night ? '#d9a54e' : '#ecc79c', line, 1.8, g);
    // top floor decorative blind arcade
    arcade(g, -296, -360, 592, 98, 5, night);
    // side arcades besides central bay on middle & lower floor
    arcade(g, -296, -230, 174, 94, 2, night);
    arcade(g, 122, -230, 174, 94, 2, night);
    arcade(g, -296, -106, 174, 92, 2, night);
    arcade(g, 122, -106, 174, 92, 2, night);

    // central bay frame (day cutaway, night lit arch)
    if (!night) {
      R(-122, -236, 244, 222, '#d9a476', line, 2.6, g);
      P(archD(-112, -228, 224, 200), '#23363e', line, 3, g);
    } else {
      R(-122, -236, 244, 222, wall, line, 2.6, g);
      P(archD(-112, -228, 224, 200), '#1d304b', '#e8b85d', 3, g);
      bulbsAlongArch(g, -112, -228, 224, 200, 22, 0);
      P(archD(-94, -206, 188, 168), '#263e59', '#d9a851', 2, g);
      bulbsAlongArch(g, -94, -206, 188, 168, 16, 1.2);
    }

    // corner towers
    for (const tx of [-270, 218]) {
      R(tx, -505, 52, 492, wall, line, 2.4, g);
      R(tx - 5, -512, 62, 12, trim, line, 1.8, g);
      domeShape(g, tx + 26, -512, 62, 62, night);
      if (night) bulbsAlongPath(g, tx, -498, tx + 52, -498, 3, .5);
      for (let k = 0; k < 2; k++) {
        P(archD(tx + 12, -470 + k * 116, 28, 68), night ? '#152640' : '#385054', line, 1.8, g);
      }
      if (night) { bulbsAlongPath(g, tx, -360, tx, -240, 4, .3); P(`M${tx + 24},-385 l0,20`, 'none', '#ffd77d', 3, g); }
    }

    // central tower
    R(-134, -600, 268, 235, night ? '#203552' : 'url(#palaceWash)', line, 2.8, g);
    R(-146, -610, 292, 18, trim, line, 2.3, g);
    R(-142, -600, 284, 8, night ? '#e0b15a' : '#eac197', null, 0, g);
    // tower arches
    arcade(g, -122, -584, 244, 96, 3, night);
    arcade(g, -122, -472, 244, 92, 3, night);
    // tower cusped windows row
    for (let i = 0; i < 6; i++) P(archD(-116 + i * 40, -375, 28, 68), night ? '#13233c' : '#3a5255', line, 1.8, g);
    if (night) bulbsAlongPath(g, -134, -604, 134, -604, 9, .3);
    // dome on top
    R(-128, -638, 256, 38, night ? '#203552' : 'url(#palaceWash)', line, 2.4, g);
    if (night) bulbsAlongPath(g, -124, -632, 124, -632, 9, .6);
    domeShape(g, 0, -636, 240, 154, night);
    // tiny corner minarets around dome
    for (const dx of [-134, 134]) {
      R(dx - 9, -704, 18, 88, night ? '#203552' : '#d79d6d', line, 1.8, g);
      domeShape(g, dx, -704, 26, 34, night);
    }
    if (night) {
      bulbsAlongPath(g, -305, -366, 305, -366, 20, .1);
      bulbsAlongPath(g, -305, -243, 305, -243, 20, .7);
      bulbsAlongPath(g, -305, -118, 305, -118, 20, 1.3);
    }

    // flag on central dome
    L(0, -820, 0, -866, night ? '#ffdc8d' : ink, 2.4, g);
    const flag = G('', { class: 'flag', transform: `translate(0,-858)` }, g);
    P('M0,0 C22,-10 40,5 62,-2 L54,20 C38,26 20,12 0,22 Z', night ? '#f0b95e' : '#bb4a33', night ? '#ffe2a0' : ink, 1.5, flag);
    C(27, 9, 4, night ? '#9e3c31' : goldLight, null, 0, flag);
    return g;
  }

  function drawPalace() {
    const g = layers.palace;

    // backdrop garden wall + trees
    for (let x = 1060; x <= 2310; x += 90) tree(g, x + rr(-20, 20), 1100, rr(.8, 1.1), ['#68806d', '#56705f', '#7d8c70']);
    R(1030, 1046, 1310, 97, '#d6b18b', '#735448', 2.2, g, { opacity: '.78' });
    R(1030, 1040, 1310, 11, '#ead0aa', '#735448', 1.8, g);
    for (let x = 1080; x < 2320; x += 132) R(x, 1060, 84, 68, '#c49777', '#8a6552', 1.4, g, { opacity: '.55' });

    // facade
    palaceFacade(g, 1660, 1138, 1.0, false);

    // ---- cutaway: durbar hall in the central bay (local coords -> world) ----
    const cut = G('translate(1660,1138)', null, g);
    // interior
    R(-108, -228, 216, 200, '#22363f', ink, 3, cut);
    // back arches in hall
    for (let i = 0; i < 3; i++) P(archD(-96 + i * 68, -215, 56, 132), '#1a2c36', '#c69a55', 2.4, cut);
    // warm glow inside
    C(0, -170, 120, '#e7b65a', null, 0, cut, { opacity: '.16' });
    // pillars
    for (const px of [-97, -12, 79]) {
      R(px, -226, 13, 197, '#e5c18b', ink, 2, cut);
      R(px - 3, -232, 19, 10, '#f3d8a9', ink, 1.6, cut);
      R(px - 3, -44, 19, 12, '#caa069', ink, 1.6, cut);
    }
    // upper gallery balustrade
    L(-104, -172, 104, -172, '#c89954', 4.5, cut);
    for (let i = 0; i < 12; i++) L(-98 + i * 17.5, -172, -98 + i * 17.5, -156, '#c89954', 2.2, cut);
    L(-104, -156, 104, -156, '#c89954', 2.4, cut);
    // chandeliers
    for (const [dx, dy, sw] of [[-60, -214, 1], [2, -230, 1.2], [62, -214, 1]]) {
      const ch = G('translate(' + dx + ',' + dy + ')', { class: 'chandelier' }, cut);
      L(0, 0, 0, 24, '#d9ad61', 2, ch);
      P('M-17,32 Q0,40 17,32 L12,25 L-12,25 Z', '#d9a84f', ink, 1.6, ch);
      C(0, 37, 4, '#ffe8aa', null, 0, ch);
      for (const lx of [-14, -7, 0, 7, 14]) { L(lx, 26, lx, 19, '#d9ad61', 1.6, ch); C(lx, 18, 2.6, '#ffe8aa', null, 0, ch, { class: 'bulb' }); }
    }
    // throne dais
    R(-40, -76, 80, 12, '#bf8332', ink, 1.8, cut);
    R(-34, -98, 68, 22, '#d39b3f', ink, 1.8, cut);
    R(-24, -142, 48, 46, '#dcab4f', ink, 2, cut);
    P('M-28,-142 Q0,-166 28,-142 Z', '#e7b960', ink, 1.8, cut);
    C(0, -168, 4.5, goldLight, ink, 1.2, cut);
    // seated royal figure
    person(cut, 0, -92, .68, { style: 'saree', top: '#a64836', bottom: '#b74431', hair: false });
    // court rows
    const rows = [[-82, -48, .52, '#c18b2f'], [-52, -44, .5, '#2d6064'], [48, -44, .5, '#8e4d71'], [80, -48, .52, '#b65435'], [-20, -42, .46, '#d0a144'], [22, -42, .46, '#d8b78f']];
    rows.forEach(function (r, i) { person(cut, r[0], r[1], r[2], { style: i % 2 ? 'saree' : 'dhoti', top: r[3], bottom: i % 2 ? '#d6ad6f' : '#e6d0ac', hair: false }); });
    // floor
    R(-108, -28, 216, 10, '#b77e4c', ink, 2.2, cut);

    // ---- side cutaways: garland room & howdah room (world coords) ----
    // left room in left wing
    const lr = G('translate(1156,878)', null, g);
    R(0, 0, 140, 138, '#24383e', ink, 2.6, lr);
    R(0, 124, 140, 10, '#b27a51', ink, 1.8, lr);
    for (let i = 0; i < 3; i++) garland(lr, 8, 12 + i * 15, 78, 12 + i * 15, 32 - i * 4, 12);
    person(lr, 36, 124, .74, { style: 'saree', top: '#b24b36', bottom: '#d6a13c', hair: false });
    person(lr, 92, 124, .74, { style: 'saree', top: '#2d6266', bottom: '#d2a36c', hair: false });
    drawBasket(lr, 114, 111, .55, '#e09a2e');
    drawBasket(lr, 70, 118, .5, '#d9b63e');
    R(0, -14, 140, 14, '#e9c397', ink, 2, lr);
    // right room: howdah room
    const rrG = G('translate(2020,878)', null, g);
    R(0, 0, 140, 138, '#24383e', ink, 2.6, rrG);
    R(0, 124, 140, 10, '#b27a51', ink, 1.8, rrG);
    R(28, 84, 86, 34, '#9c6b3c', ink, 1.8, rrG);
    drawHowdah(rrG, 70, 92, .62, true);
    person(rrG, 24, 124, .72, { style: 'dhoti', top: '#e6d1aa', bottom: '#e3c89d', hair: false });
    person(rrG, 116, 124, .72, { style: 'dhoti', top: '#c0583b', bottom: '#c8a77a', hair: false });
    R(0, -14, 140, 14, '#e9c397', ink, 2, rrG);
    // bulbs framing windows by day? none.

    // courtyard steps
    R(1490, 1138, 340, 16, '#e2bd90', ink, 2.4, g);
    R(1466, 1154, 388, 17, '#d5a97c', ink, 2.4, g);
    R(1442, 1171, 436, 19, '#c9976d', ink, 2.4, g);
    for (let i = 0; i < 15; i++) L(1498 + i * 22, 1138, 1498 + i * 22, 1190, '#8f634f', 1.1, g, { opacity: '.45' });

    // Nandi dhwaja on the left forecourt
    drawNandiDhwaja(g, 1260, 1192, .8, false);

    // hero elephant with golden howdah on the right
    elephant(g, 2040, 1196, .82, { howdah: true, facing: -1, phase: .4, cloth: 'red' });
    // mahout + attendants
    person(g, 1894, 1200, .82, { style: 'dhoti', top: '#e6d1aa', bottom: '#dcbd8d', arms: 'down', turban: true });
    person(g, 1856, 1204, .78, { style: 'dhoti', top: '#c6973f', bottom: '#e4c79d', turban: true });
    // garland makers at the left of the steps
    drawBasket(g, 1392, 1178, .9, '#da8d2e');
    drawBasket(g, 1436, 1192, .8, '#dbb03a');
    person(g, 1408, 1172, .86, { style: 'saree', top: '#b64c36', bottom: '#d69c3b' });
    person(g, 1454, 1180, .82, { style: 'saree', top: '#2c6266', bottom: '#d8b16d' });
    // visitors crossing forecourt
    person(g, 1566, 1222, .9, { style: 'saree', top: '#ab4033', bottom: '#d7aa5c', pose: 'walk' });
    person(g, 1608, 1228, .84, { style: 'dhoti', top: '#e7d3af', bottom: '#e3ca9e', pose: 'walk' });
    person(g, 1712, 1218, .8, { style: 'saree', top: '#365f6d', bottom: '#c04b38', pose: 'walk' });
    person(g, 1748, 1222, .74, { style: 'dhoti', top: '#c58f36', bottom: '#e4cda3', pose: 'walk' });
    // flower beds and pots
    for (let i = 0; i < 8; i++) {
      const px = 1108 + i * 38;
      drawPot(g, px, 1224, .62, i % 2 ? '#d96a3c' : '#e5ae33');
    }
    for (let i = 0; i < 7; i++) drawPot(g, 2190 + i * 34, 1222, .56, i % 2 ? '#e7b94a' : '#c2513c');
    // pigeons on dome
    for (const [px, py] of [[1602, 464], [1690, 445], [1716, 480], [1582, 510]]) {
      E('ellipse', { cx: px, cy: py, rx: 6, ry: 4, fill: '#f1ece2', stroke: ink, 'stroke-width': 1 }, g);
      C(px + 5, py - 4, 2.4, '#f1ece2', ink, .8, g);
    }
  }

  function drawNandiDhwaja(parent, x, baseY, s, night) {
    const g = G(`translate(${x},${baseY}) scale(${s})`, null, parent);
    R(-22, -12, 44, 12, night ? '#233651' : '#c79568', ink, 2, g);
    // pole
    L(0, -8, 0, -364, night ? '#e6b65d' : ink, 8, g);
    L(0, -8, 0, -364, night ? '#ffe3a0' : '#e3bb7d', 4.6, g);
    L(0, -364, 0, -404, night ? '#ffd47e' : ink, 4, g);
    // Nandi finial
    P('M-27,-392 C-30,-410 -14,-420 3,-419 C22,-419 35,-412 36,-400 L31,-387 L-25,-387 Z', night ? '#f0c76b' : '#d8d0b8', ink, 2.2, g);
    P('M14,-416 C23,-434 38,-431 41,-420 C42,-412 35,-408 27,-408', night ? '#f0c76b' : '#e5dcc4', ink, 2.2, g);
    C(28, -421, 1.8, ink, null, 0, g);
    // garland
    P('M-4,-342 Q22,-318 5,-292', 'none', '#d7862d', 4.5, g, { 'stroke-dasharray': '2 5', 'stroke-linecap': 'round' });
    P('M-4,-270 Q22,-246 5,-220', 'none', '#cf4d36', 4.5, g, { 'stroke-dasharray': '2 5', 'stroke-linecap': 'round' });
    // flag
    P('M2,-360 C34,-372 54,-352 82,-360 L74,-326 C50,-318 32,-338 2,-326 Z', night ? '#eeb54d' : '#bc4d36', night ? '#ffe3a0' : ink, 1.8, g, { class: 'flag' });
    C(42, -342, 5, night ? '#a83e31' : '#f1c95f', null, 0, g);
    return g;
  }

  function drawPot(parent, x, y, s, color) {
    const g = G(`translate(${x},${y}) scale(${s})`, null, parent);
    P('M-11,0 L11,0 L15,-23 L-15,-23 Z', '#b5644b', ink, 1.6, g);
    C(0, -30, 12, color || '#d05d3a', null, 0, g, { opacity: '.92' });
    C(-5, -35, 7, '#e8b43b', null, 0, g); C(5, -30, 6, '#c64733', null, 0, g); C(0, -40, 5, color || '#e1a333', null, 0, g);
    return g;
  }

  function drawHowdah(parent, x, y, s, night) {
    const g = G(`translate(${x},${y}) scale(${s})`, { class: 'howdah', 'data-base': `translate(${x},${y}) scale(${s})`, 'data-hx': x, 'data-hy': y, 'data-hs': s }, parent);
    const go = night ? '#ffd478' : 'url(#goldGrad)';
    const gl = night ? '#fff0bf' : goldLight;
    const st = night ? '#ffe2a0' : '#6e4b21';
    // base cushions/platform
    R(-54, -8, 108, 14, '#9e342e', ink, 2.4, g);
    R(-60, -16, 120, 10, go, st, 2, g);
    // pillars
    for (const px of [-48, -18, 18, 48]) R(px - 4, -62, 8, 48, go, st, 1.8, g);
    // arches between pillars
    for (const ax of [-44, -14, 16]) P(archD(ax, -56, 28, 28), night ? '#293d58' : '#8d372f', st, 1.5, g);
    // roof
    P('M-62,-60 Q0,-92 62,-60 L48,-46 L-48,-46 Z', go, st, 2.2, g);
    P('M-42,-46 L42,-46', 'none', gl, 2.2, g);
    // dome
    P('M-28,-82 C-28,-106 -12,-118 0,-126 C12,-118 28,-106 28,-82 Z', go, st, 2.2, g);
    L(0, -126, 0, -150, st, 2.4, g);
    C(0, -138, 4.6, gl, st, 1, g);
    P('M-4,-148 Q0,-160 4,-148 Z', gl, st, 1, g);
    // deity in the pavilion (small seated figure with trident)
    C(0, -52, 7.5, night ? '#ffe2a0' : '#f2c75c', st, 1.4, g);
    P('M-10,-36 L10,-36 L6,-20 L-6,-20 Z', night ? '#eeb54d' : '#cf3e33', st, 1.2, g);
    P('M14,-18 L14,-72 M9,-60 L19,-60 M9,-51 L19,-51', 'none', night ? '#ffe2a0' : '#7a5022', 2, g);
    // tassels
    for (const tx of [-54, -30, 30, 54]) { L(tx, -6, tx, 10, st, 1.5, g); C(tx, 12, 3.6, go, st, 1, g); }
    // hanging bells
    for (const bx of [-56, 56]) C(bx, -43, 4, gl, st, 1, g);
    return g;
  }

  function elephant(parent, x, baseline, s, opts) {
    const o = Object.assign({ howdah: false, facing: 1, phase: 0, cloth: 'red' }, opts || {});
    const sx = o.facing * s;
    const g = G(`translate(${x},${baseline}) scale(${sx},${s})`, { class: 'elephant', 'data-phase': o.phase, 'data-facing': o.facing }, parent);
    // shadow
    E('ellipse', { cx: 8, cy: 4, rx: 212, ry: 24, fill: '#2b211f', opacity: '.2' }, g);
    // far legs
    for (const [lx, off] of [[-106, 5], [82, 6]]) {
      P(`M${lx - 26},-142 C${lx - 28},-92 ${lx - 28 + off},-40 ${lx - 25 + off},-4 C${lx - 8 + off},4 ${lx + 18 + off},3 ${lx + 28 + off},-3 L${lx + 27},-142 Z`, '#6a625d', ink, 2.2, g);
    }
    // body
    P('M-194,-188 C-188,-246 -142,-294 -58,-305 C8,-316 82,-308 132,-282 C172,-262 196,-224 196,-190 C195,-154 170,-134 122,-124 C52,-110 -56,-112 -124,-128 C-166,-138 -194,-154 -194,-188 Z', 'url(#elephantSkin)', ink, 3, g);
    // rear haunch line
    P('M-158,-262 C-128,-244 -118,-184 -128,-138', 'none', '#514a47', 2.1, g, { opacity: '.6' });
    // near legs
    for (const [lx] of [[-134], [62]]) {
      P(`M${lx - 28},-142 C${lx - 30},-92 ${lx - 26},-44 ${lx - 24},-5 C${lx - 4},3 ${lx + 20},2 ${lx + 31},-4 L${lx + 31},-144 Z`, '#7c746c', ink, 3, g);
      P(`M${lx - 22},-11 Q${lx},-5 ${lx + 28},-11 M${lx - 21},-20 Q${lx},-14 ${lx + 28},-20`, 'none', '#4d4541', 1.8, g, { opacity: '.8' });
      // anklet
      P(`M${lx - 26},-30 Q${lx + 2},-22 ${lx + 30},-30`, 'none', '#d5a23e', 4.2, g);
      C(lx - 13, -24, 2.3, goldLight, null, 0, g); C(lx + 12, -24, 2.3, goldLight, null, 0, g);
    }
    // caparison cloth
    const clothFill = o.cloth === 'green' ? 'url(#clothGreen)' : 'url(#clothRed)';
    P('M-172,-286 C-104,-308 -6,-309 98,-289 L128,-160 L72,-148 C0,-162 -86,-160 -150,-144 L-182,-176 Z', clothFill, ink, 3, g);
    P('M-176,-282 C-104,-303 -8,-304 100,-284', 'none', goldLight, 8, g);
    P('M-180,-172 C-106,-158 -22,-168 72,-146 L128,-158', 'none', gold, 9, g);
    P('M-170,-274 C-98,-294 -8,-295 94,-276', 'none', '#f7d77f', 2.4, g, { 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' });
    // cloth pattern: round motifs and borders
    for (let i = 0; i < 5; i++) {
      const cx = -132 + i * 50, cy = -222 + (i % 2) * 4;
      C(cx, cy, 13, 'rgba(240,200,110,.18)', '#e6b650', 2.6, g);
      C(cx, cy, 4.5, '#eec264', null, 0, g);
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4, r = 19;
        C(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2, '#edc36b', null, 0, g);
      }
    }
    P('M-154,-158 C-100,-150 -62,-156 -28,-150 M6,-150 C42,-145 78,-140 108,-147', 'none', '#f2cb72', 5, g);
    // tail
    const tail = G('translate(-183,-214)', { class: 'e-tail', 'data-base': 'translate(-183,-214)' }, g);
    P('M0,0 C-24,28 -20,68 -30,94', 'none', '#6c645e', 8, tail);
    P('M-31,84 C-42,102 -26,118 -18,100 C-14,92 -22,84 -31,84 Z', '#514a46', ink, 1.8, tail);
    // head group
    const head = G('translate(146,-232)', null, g);
    // ear behind head
    const ear = G('translate(-4,0)', { class: 'e-ear', 'data-base': 'translate(-4,0)' }, head);
    P('M8,-52 C48,-78 92,-48 88,0 C86,42 54,70 14,58 C-18,46 -22,-6 8,-52 Z', '#877e75', ink, 3, ear);
    P('M18,-36 C46,-52 72,-30 68,0 C66,26 46,44 22,38 C2,30 2,-6 18,-36 Z', '#a08479', null, 0, ear, { opacity: '.55' });
    // head/skull
    P('M-22,-54 C8,-96 66,-102 104,-76 C138,-54 148,-8 136,40 C124,82 82,104 34,88 C-6,76 -28,46 -30,6 C-32,-18 -32,-38 -22,-54 Z', 'url(#elephantSkin)', ink, 3, g || head);
    P('M8,-68 C38,-86 78,-80 100,-56', 'none', '#b7aea2', 5, g || head, { opacity: '.34' });
    // trunk
    const trunk = G('translate(92,66)', { class: 'e-trunk', 'data-base': 'translate(92,66)' }, head);
    P('M0,-34 C34,-24 56,4 58,42 C60,72 46,106 30,132 C22,148 38,164 52,150 C48,176 14,176 -2,152 C-18,128 -8,96 2,68 C14,38 4,16 -10,4 Z', 'url(#elephantSkin)', ink, 3, trunk);
    P('M14,40 Q34,48 52,40 M8,64 Q30,72 50,64 M4,88 Q24,96 42,88 M2,112 Q18,120 34,112', 'none', '#4f4743', 1.9, trunk, { opacity: '.68' });
    // tusk
    P('M48,44 C80,44 104,58 116,78 C94,68 72,68 46,64 Z', '#eee2c8', ink, 2.4, head);
    P('M42,60 C68,58 88,64 102,74 C80,74 60,74 40,72 Z', '#f7ecd5', ink, 1.8, head);
    // eye
    C(44, -22, 5.2, '#2e2522', null, 0, head);
    C(42.5, -23.6, 1.5, '#f7ead2', null, 0, head);
    P('M30,-36 Q44,-44 58,-34', 'none', '#4f433e', 2.2, head);
    // forehead ornament (nettipattam)
    P('M-4,-64 C26,-82 66,-84 100,-62', 'none', gold, 12, head);
    P('M-4,-64 C26,-82 66,-84 100,-62', 'none', '#ffe29a', 3.4, head, { 'stroke-dasharray': '2 8', 'stroke-linecap': 'round' });
    for (let i = 0; i < 7; i++) {
      const t = i / 6, px = -2 + t * 98, py = -64 - Math.sin(t * Math.PI) * 15 + 4;
      L(px, py + 4, px, py + 15, gold, 2.4, head);
      C(px, py + 19, 4, pick(['#e8b450', '#c84b36', '#f3d07c']), ink, .8, head);
    }
    // head cloth side
    P('M-10,-30 C12,-8 24,22 28,52', 'none', '#b64132', 12, head, { opacity: '.92' });
    P('M-10,-30 C12,-8 24,22 28,52', 'none', goldLight, 2.4, head, { 'stroke-dasharray': '2 8' });
    // mahout
    if (o.mahout !== false) {
      const m = G('translate(66,-284)', null, g);
      person(m, 0, 0, .62, { style: 'dhoti', top: '#e3c9a0', bottom: '#d9b985', turban: true, arms: 'down' });
      P('M10,-28 Q34,-34 50,-10', 'none', '#75512f', 3, m);
    }
    // howdah
    if (o.howdah) drawHowdah(g, -35, -288, .9, false);
    return g;
  }

  function drawHorse(parent, x, baseY, s, facing, phase, torch) {
    const g = G(`translate(${x},${baseY}) scale(${facing * s},${s})`, { class: 'horse', 'data-phase': phase || 0 }, parent);
    E('ellipse', { cx: 0, cy: 2, rx: 72, ry: 11, fill: '#0b0e18', opacity: '.4' }, g);
    // legs (stylized gallop)
    const leg = (x1, y1, x2, y2, x3, y3, col) => P(`M${x1},${y1} Q${x2},${y2} ${x3},${y3}`, 'none', col, 7.5, g);
    leg(-38, -78, -66, -50, -92, -40, '#3a2d2c'); leg(30, -78, 60, -62, 86, -48, '#3a2d2c');
    leg(-30, -76, -40, -40, -76, -22, '#4c3831'); leg(38, -76, 36, -42, 64, -26, '#4c3831');
    // tail
    P('M-60,-98 C-98,-112 -106,-78 -124,-68 C-98,-70 -82,-88 -60,-86 Z', '#2d2224', ink, 2, g);
    // body
    P('M-68,-88 C-52,-124 18,-130 58,-108 C74,-100 72,-78 54,-68 C14,-46 -42,-50 -68,-68 Z', '#5a4036', ink, 2.6, g);
    // neck + head
    P('M38,-112 C58,-148 76,-162 92,-156 C112,-148 118,-124 108,-104 C94,-82 70,-70 52,-74 Z', '#64473a', ink, 2.6, g);
    P('M88,-156 C112,-172 132,-164 142,-146 L132,-134 C118,-140 106,-132 98,-124 Z', '#6f4f3f', ink, 2.6, g);
    P('M98,-162 l-8,-18 l18,10 Z', '#5a4036', ink, 2, g);
    C(110, -146, 2.4, '#f3d998', null, 0, g); C(110, -146, 1.2, '#1f1818', null, 0, g);
    // mane
    P('M64,-150 C46,-132 44,-112 44,-98 M72,-156 C54,-136 52,-118 52,-102', 'none', '#201b1e', 3.2, g);
    // saddle cloth
    P('M-44,-106 C-20,-120 16,-120 38,-108 L30,-72 C6,-64 -22,-66 -46,-78 Z', '#b34c35', gold, 3, g);
    P('M-34,-98 Q-4,-110 28,-100', 'none', '#f4d27e', 2, g, { 'stroke-dasharray': '2 6' });
    // rider
    const r = G('translate(-2,-112)', { class: 'rider' }, g);
    P('M-8,0 L8,0 L13,-42 L-6,-44 Z', '#d9a23e', ink, 2, g);
    C(0, -50, 7.5, '#8f5e42', ink, 1.8, r);
    P('M-8,-54 Q0,-64 8,-54 Q0,-58 -8,-54 Z', '#d6a13f', ink, 1.4, r);
    P('M2,-38 Q20,-46 32,-54', 'none', '#8f5e42', 4.2, r);
    if (torch) flame(r, 35, -58, .5, phase || 0);
    return g;
  }

  function drawHouse(parent, x, baseY, w, h, wall, roof, accent, storeys) {
    const g = G('', null, parent);
    // main wall
    R(x, baseY - h, w, h, wall, ink, 2.6, g);
    // side wash
    R(x, baseY - h, w * .28, h, '#3c2f2d', null, 0, g, { opacity: '.1' });
    // plinth
    R(x - 6, baseY - 10, w + 12, 12, '#b88a63', ink, 2, g);
    // roof
    P(`M${x - 22},${baseY - h + 2} L${x + w * .5},${baseY - h - 58} L${x + w + 22},${baseY - h + 2} Z`, roof, ink, 2.8, g);
    P(`M${x - 10},${baseY - h - 2} L${x + w * .5},${baseY - h - 48} L${x + w + 10},${baseY - h - 2}`, 'none', '#f0c699', 3.4, g, { opacity: '.5' });
    for (let i = 0; i < 6; i++) {
      const t = (i + 1) / 7, rx = x - 22 + (w + 44) * t;
      L(rx, baseY - h + 2, x + w * .5 + (rx - x - w * .5) * .42, baseY - h - 47, '#6a392d', 1.3, g, { opacity: '.38' });
    }
    // upper storeys
    const floorH = Math.min(140, (h - 86) / (storeys || 1));
    for (let s = 0; s < (storeys || 1); s++) {
      const fy = baseY - 18 - s * floorH;
      if (s > 0) R(x, fy - floorH, w, 9, '#edd1a8', ink, 1.8, g);
      // windows with arches
      const n = Math.max(2, Math.floor(w / 78));
      const aw = w / n;
      for (let i = 0; i < n; i++) {
        P(archD(x + i * aw + aw * .2, fy - 82, aw * .6, 62), '#315157', '#f0d5aa', 2.4, g);
        R(x + i * aw + aw * .2 - 5, fy - 22, aw * .6 + 10, 5, '#c59262', ink, 1.2, g);
        L(x + i * aw + aw * .5, fy - 80, x + i * aw + aw * .5, fy - 20, '#d9b388', 1.4, g, { opacity: '.7' });
      }
      // balcony on first floor
      if (s === 1) {
        R(x + 8, fy + 4, w - 16, 8, '#e1bd92', ink, 1.8, g);
        for (let k = 0; k < Math.floor((w - 20) / 18); k++) L(x + 18 + k * 18, fy + 12, x + 18 + k * 18, fy + 36, accent, 2.1, g);
        L(x + 8, fy + 36, x + w - 8, fy + 36, accent, 3.2, g);
        // tiny balcony watchers
        const watchers = Math.min(3, Math.floor(w / 100));
        for (let i = 0; i < watchers; i++) {
          person(g, x + 46 + i * ((w - 92) / Math.max(1, watchers - 1 || 1)), fy + 18, .58, { style: rand() > .5 ? 'saree' : 'dhoti' });
        }
      }
    }
    // ground-floor door and shop awning
    const doorX = x + w * .36;
    P(archD(doorX, baseY - 92, w * .28, 80), '#573e35', '#edd2aa', 2.4, g);
    // striped awning
    const ay = baseY - 98;
    P(`M${x + 8},${ay} L${x + w - 8},${ay} L${x + w - 24},${ay + 34} L${x + 24},${ay + 34} Z`, accent, ink, 2.2, g);
    for (let i = 0; i < 7; i++) {
      const ax1 = x + 8 + (w - 16) * i / 7, ax2 = x + 8 + (w - 16) * (i + 1) / 7;
      P(`M${ax1},${ay} L${ax2},${ay} L${x + w - 24 - (w - 40) * i / 7},${ay + 34} L${x + w - 24 - (w - 40) * (i + 1) / 7},${ay + 34} Z`, i % 2 ? '#f2dfbb' : accent, ink, .9, g, { opacity: i % 2 ? '.82' : '1' });
    }
    // signboard above awning (abstract, no invented text)
    R(x + w * .42, baseY - h + 28, w * .3, 30, '#f0d5a9', ink, 1.8, g);
    C(x + w * .5, baseY - h + 43, 9, gold, ink, 1.4, g); C(x + w * .5, baseY - h + 43, 3, accent, null, 0, g);
    return g;
  }

  function drawProcession() {
    const g = layers.procession;
    // background trees and a distant mantapa
    for (let i = 0; i < 12; i++) tree(g, 2300 + i * 140 + rr(-30, 30), 1064, rr(.62, .86), ['#68806d', '#56705f', '#809075']);
    drawShaikhMantapa(g, 3010, 1046, .52);
    // row of houses
    const houses = [
      [2288, 160, 430, '#d9ad75', '#a65a3d', '#b64935', 2],
      [2440, 150, 520, '#e4c08c', '#8e4d3c', '#2f6467', 2],
      [2586, 145, 405, '#c98366', '#9a4a3a', '#d19b3e', 2],
      [2728, 168, 610, '#e7cf9f', '#a4583e', '#ac3f34', 3],
      [2892, 152, 490, '#d5a184', '#8e4b3a', '#2c6065', 2],
      [3040, 172, 565, '#e9c995', '#a3573a', '#d09a36', 3],
      [3208, 148, 410, '#c99072', '#834638', '#b24834', 2],
      [3352, 160, 520, '#e4c08c', '#9a4e3a', '#2f6466', 2],
      [3508, 150, 440, '#d8a77c', '#8c4837', '#c18a32', 2],
      [3654, 170, 520, '#e5c595', '#a0553d', '#ad4234', 2]
    ];
    houses.forEach(function (h) { drawHouse(g, h[0], 1168, h[1], h[2], h[3], h[4], h[5], h[6]); });
    // strings of marigold across street
    garland(g, 2320, 792, 2870, 748, 70, 44);
    garland(g, 2870, 748, 3410, 782, 86, 42);
    garland(g, 3410, 782, 3820, 750, 58, 34);
    garland(g, 2400, 866, 3020, 846, 62, 48);
    garland(g, 3020, 846, 3760, 862, 74, 58);

    // crowd on the far pavement
    crowd(g, 2320, 3810, 1198, 48, .68);
    // street stalls
    drawStall(g, 2358, 1322, .92, '#2f6568');
    drawStall(g, 3722, 1310, .88, '#b95036');
    // Nandi dhwaja at the head
    drawNandiDhwaja(g, 2460, 1300, 1.04, false);
    person(g, 2488, 1322, .92, { style: 'dhoti', top: '#e6d0a8', bottom: '#d9b47d', turban: true, pose: 'walk' });
    person(g, 2422, 1328, .9, { style: 'saree', top: '#a94836', bottom: '#d8a544', pose: 'walk' });
    // lead elephant with howdah
    elephant(g, 2816, 1330, .96, { howdah: true, facing: 1, phase: .2, cloth: 'red' });
    // attendant
    person(g, 2640, 1342, .95, { style: 'dhoti', top: '#e4c89f', bottom: '#d7af78', turban: true, pose: 'walk' });
    // follower elephant, smaller, no howdah
    elephant(g, 3188, 1318, .72, { howdah: false, facing: 1, phase: 2.1, cloth: 'green', mahout: true });
    // cavalry
    drawHorse(g, 3346, 1322, .54, 1, .6, false);
    drawHorse(g, 3428, 1310, .5, 1, 2.2, false);
    // band
    for (let i = 0; i < 5; i++) {
      const bx = 3420 + i * 32, by = 1360 + (i % 2) * 6;
      const p = person(g, bx, by, .76, { style: 'dhoti', top: '#ece0c2', bottom: '#ece0c2', turban: true, arms: 'up' });
      // instrument hints
      if (i % 2 === 0) { R(bx - 11, by - 44, 22, 16, '#d3a13b', ink, 1.6, p.parentNode || g); }
    }
    drawTrumpet(g, 3592, 1352, .82);
    // veeragase dancer in foreground
    drawDancer(g, 3524, 1400, 1.08);
    // Dollu Kunitha drummers, foreground right
    drawDrummer(g, 3620, 1404, 1.05, 0);
    drawDrummer(g, 3692, 1408, 1.05, 1);
    drawDrummer(g, 3762, 1402, 1.05, 2);
    // near crowd, sparse at bottom edge
    crowd(g, 2302, 2620, 1468, 11, .92);
    crowd(g, 3180, 3400, 1472, 6, .9);
    // flower petals
    drawPetals(g, 2600, 3760, 880, 1400, 46);
    // stray flower sellers
    drawBasket(g, 3496, 1442, .85, '#df8e2f');
    person(g, 3458, 1440, .92, { style: 'saree', top: '#b14a35', bottom: '#d6a13b' });
  }

  function drawShaikhMantapa(parent, x, baseY, s) {
    const g = G(`translate(${x},${baseY}) scale(${s})`, null, parent);
    R(-150, -80, 300, 80, '#c99b78', ink, 2.2, g);
    for (let i = 0; i < 4; i++) R(-142 + i * 72, -108, 16, 100, '#e7c9a3', ink, 1.8, g);
    P('M-162,-102 L162,-102 L126,-142 L-126,-142 Z', '#b5644c', ink, 2.2, g);
    R(-130, -118, 260, 18, '#e9c9a0', ink, 1.8, g);
    return g;
  }

  function drawStall(parent, x, baseY, s, color) {
    const g = G(`translate(${x},${baseY}) scale(${s})`, null, parent);
    R(-70, -92, 140, 92, '#e7cda6', ink, 2.2, g);
    L(-64, -114, -64, -84, '#77583f', 4, g); L(64, -114, 64, -84, '#77583f', 4, g);
    P('M-84,-112 L84,-112 L68,-82 L-68,-82 Z', color, ink, 2.2, g);
    for (let i = 0; i < 6; i++) P(`M${-84 + i * 28},-112 l14,0 l-14,30 l-14,0 Z`, i % 2 ? '#f3dfb8' : color, ink, .7, g);
    R(-62, -48, 124, 42, '#b98658', ink, 1.8, g);
    for (let i = 0; i < 6; i++) {
      const cx = -50 + i * 20;
      P(`M${cx},-52 Q${cx + 7},-60 ${cx + 14},-52 L${cx + 16},-20 L${cx - 2},-20 Z`, i % 3 === 0 ? '#ad4a35' : (i % 3 === 1 ? '#d9a13a' : '#3d6b5c'), ink, 1.2, g);
    }
    garland(g, -72, -102, 72, -102, 26, 16);
    return g;
  }

  function drawTrumpet(parent, x, baseY, s) {
    const g = person(parent, x, baseY, s, { style: 'dhoti', top: '#e8d9bb', bottom: '#e8d9bb', turban: true, arms: 'up' });
    P('M8,-60 L58,-82 L64,-94 L56,-74 L10,-48 Z', '#d8a540', ink, 2, g);
    return g;
  }

  function drawDancer(parent, x, baseY, s) {
    // Veeragase-style dancer: red costume, raised knee, active arms, small sword and hourglass drum
    const g = G(`translate(${x},${baseY}) scale(${s})`, { class: 'dancer', 'data-base': `translate(${x},${baseY}) scale(${s})` }, parent);
    E('ellipse', { cx: 0, cy: 2, rx: 28, ry: 7, fill: '#2d211d', opacity: '.2' }, g);
    // legs
    P('M-8,-58 Q-26,-40 -36,-18 L-24,-10 Q-6,-30 5,-52 Z', '#b74532', ink, 2.4, g);
    P('M10,-56 Q24,-38 18,-22 L4,-12 L-3,-22 Q4,-36 -2,-50 Z', '#c95539', ink, 2.4, g);
    C(-24, -12, 6, '#d8a23c', ink, 1.8, g); C(-6, -18, 5.5, '#d8a23c', ink, 1.8, g);
    // torso
    P('M-14,-92 Q0,-104 15,-91 L22,-56 L-10,-52 Z', '#c64d36', ink, 2.6, g);
    P('M-12,-84 Q0,-92 13,-83', 'none', '#f0c76b', 4, g);
    // arms
    P('M-12,-88 Q-34,-98 -44,-118', 'none', '#8f5c3d', 7, g);
    P('M14,-88 Q38,-102 46,-82', 'none', '#8f5c3d', 7, g);
    P('M-46,-120 L-34,-158', 'none', '#d6d0c4', 5, g); C(-46, -120, 6, '#d8a43d', ink, 1.6, g);
    // hourglass drum hanging from other hand
    P('M38,-76 L52,-50 M52,-76 L38,-50', 'none', '#a33e31', 7, g); C(45, -86, 9, '#d9a23e', ink, 1.8, g);
    // head and tall crown
    C(0, -112, 12, '#966242', ink, 2.2, g);
    P('M-13,-120 Q0,-132 13,-120 L9,-126 L-9,-126 Z', '#d39d38', ink, 1.8, g);
    P('M-8,-129 Q0,-150 8,-129 Z', '#c44b35', ink, 1.6, g);
    P('M-11,-136 Q0,-166 11,-136', 'none', '#f0c66d', 3, g);
    // face tilak
    L(0, -120, 0, -109, '#f2e1bd', 2, g);
    // bells at waist
    C(-8, -54, 3.4, '#ecc264', ink, 1, g); C(8, -52, 3.4, '#ecc264', ink, 1, g);
    return g;
  }

  function drawDrummer(parent, x, baseY, s, phase) {
    // Dollu Kunitha: large barrel drum slung on shoulders, two curved sticks
    const g = G(`translate(${x},${baseY}) scale(${s})`, { class: 'drummer', 'data-base': `translate(${x},${baseY}) scale(${s})`, 'data-phase': phase }, parent);
    E('ellipse', { cx: 0, cy: 2, rx: 30, ry: 7, fill: '#2d211d', opacity: '.2' }, g);
    // legs in dhoti
    P('M-12,-46 L-14,-8 L-3,-2 L2,-44 Z', '#e7d1aa', ink, 2.2, g);
    P('M4,-45 L8,-3 L20,-6 L14,-48 Z', '#e7d1aa', ink, 2.2, g);
    P('M-14,-10 L-3,-5 M8,-5 L20,-9', 'none', '#a23e31', 5, g);
    // torso
    P('M-17,-96 Q0,-108 18,-95 L20,-48 L-13,-46 Z', '#2e6265', ink, 2.5, g);
    P('M-16,-94 Q0,-102 17,-93', 'none', '#e8b44c', 4, g);
    // arms
    const armL = G('translate(-14,-90)', { class: 'drum-arm', 'data-phase': phase, 'data-base': 'translate(-14,-90)', 'data-side': 'L' }, g);
    P('M0,0 Q-20,-8 -26,-28', 'none', '#906040', 7, armL); P('M-26,-28 L-34,-6', 'none', '#e6bd65', 4, armL);
    const armR = G('translate(15,-90)', { class: 'drum-arm', 'data-phase': phase, 'data-base': 'translate(15,-90)', 'data-side': 'R' }, g);
    P('M0,0 Q22,-16 27,-34', 'none', '#906040', 7, armR); P('M27,-34 L18,-56', 'none', '#e6bd65', 4, armR);
    // drum hanging across chest
    const d = G('translate(0,-66) rotate(-12)', { class: 'drum' }, g);
    E('ellipse', { cx: -31, cy: 0, rx: 10, ry: 23, fill: '#f1e3c7', stroke: ink, 'stroke-width': 2.6 }, d);
    P('M-30,-23 L30,-23 L30,23 L-30,23 Z', '#9e5e35', ink, 2.8, d);
    E('ellipse', { cx: 31, cy: 0, rx: 10, ry: 23, fill: '#f1e3c7', stroke: ink, 'stroke-width': 2.6 }, d);
    for (let i = 0; i < 5; i++) { L(-22, -17 + i * 8.5, 22, -17 + i * 8.5, '#d2a13d', 2, d); C(-15 + i * 8, -2, 2.4, '#f0c76b', null, 0, d); }
    // shoulder strap
    P('M-16,-96 Q-2,-76 16,-94', 'none', '#a84332', 4.2, g);
    // head + turban
    C(0, -115, 11.5, '#976444', ink, 2.2, g);
    P('M-13,-120 Q0,-137 13,-120 Q6,-125 -13,-120 Z', '#d09a39', ink, 1.8, g);
    P('M-13,-121 Q0,-127 13,-121', 'none', '#f2d184', 3.2, g);
    P('M11,-118 Q22,-112 26,-102', 'none', '#d09a39', 4, g);
    // face mark
    L(0, -120, 0, -110, '#f3e3c1', 2, g);
    return g;
  }

  function drawPetals(parent, x1, x2, y1, y2, count) {
    const g = G('', { class: 'petal-field' }, parent);
    for (let i = 0; i < count; i++) {
      const x = rr(x1, x2), y = rr(y1, y2);
      E('ellipse', { cx: x, cy: y, rx: rr(3, 5.6), ry: rr(1.8, 3.2), fill: pick(['#f3c85e', '#e19a31', '#cf5d3c', '#f6e2b8']), opacity: rr(.55, .9), transform: `rotate(${rr(-50, 50)} ${x} ${y})`, class: 'petal', style: `--dur:${rr(8, 16).toFixed(1)}s;--delay:${(-rr(0, 16)).toFixed(1)}s;--dx:${rr(-40, 40).toFixed(0)}px;--dy:${rr(50, 130).toFixed(0)}px` }, g);
    }
    return g;
  }

  // ---------- torchlight at Bannimantap ----------
  function drawNightSkyBackdrop() {
    R(3610, 0, 2390, H, 'url(#nightFade)', null, 0, layers.sky);
    R(3820, 0, 1020, 1200, 'url(#nightSky)', null, 0, layers.torch);
    R(4820, 0, 1180, 1215, 'url(#nightSky)', null, 0, layers.night);
    // stars
    for (let i = 0; i < 120; i++) {
      const x = rr(3830, 5990), y = rr(20, 640), r = rr(.9, 2.3);
      C(x, y, r, '#fff4d9', null, 0, i % 3 === 0 ? layers.night : layers.torch, { opacity: rr(.3, .9), class: i % 5 === 0 ? 'star' : '' });
    }
    // moon in torch scene
    C(4100, 230, 130, 'url(#moonGlow)', null, 0, layers.torch);
    C(4100, 230, 58, '#f6e7c4', null, 0, layers.torch, { opacity: '.92' });
    C(4082, 216, 12, '#dfc9a2', null, 0, layers.torch, { opacity: '.55' });
    C(4118, 246, 17, '#dfc9a2', null, 0, layers.torch, { opacity: '.45' });
    // moon in palace scene
    C(5838, 242, 126, 'url(#moonGlow)', null, 0, layers.night);
    C(5838, 242, 49, '#f8eac9', null, 0, layers.night, { opacity: '.92' });
  }

  function drawTorchlight() {
    const g = layers.torch;
    // distant stadium stands
    P('M3800,1090 L3800,900 C3960,858 4200,842 4550,850 C4690,852 4790,872 4860,900 L4860,1090 Z', '#121c30', ink, 2.4, g);
    P('M3820,906 C4030,870 4400,858 4832,910', 'none', '#ddac5b', 4, g, { opacity: '.55' });
    for (let i = 0; i < 44; i++) {
      const x = 3860 + i * 21, y = 898 - Math.sin(i * .2) * 18 + rr(-6, 10);
      C(x, y, rr(1.8, 3.2), '#f5c56c', null, 0, g, { opacity: rr(.45, .9), class: i % 4 === 0 ? 'bulb' : '' });
    }
    // silhouetted crowd in stands
    for (let i = 0; i < 70; i++) {
      const x = 3830 + rr(0, 1000), y = 936 + rr(-14, 40);
      C(x, y, rr(5, 8), '#0b1324', null, 0, g, { opacity: '.9' });
      R(x - 6, y + 4, 12, rr(16, 26), '#0b1324', null, 0, g, { opacity: '.9' });
    }
    // arena ground
    P('M3800,1152 C4110,1094 4520,1096 4830,1144 L4830,1500 L3800,1500 Z', 'url(#arenaGrad)', '#0a111d', 2.4, g);
    // arena track arcs
    E('ellipse', { cx: 4318, cy: 1370, rx: 490, ry: 140, fill: 'none', stroke: '#d4a06a', 'stroke-width': 5, opacity: '.22', 'stroke-dasharray': '26 18' }, g);
    E('ellipse', { cx: 4318, cy: 1360, rx: 370, ry: 100, fill: 'none', stroke: '#d4a06a', 'stroke-width': 3, opacity: '.16' }, g);
    // smoke washes
    P('M3860,1040 C4020,950 4160,1060 4310,986 C4460,918 4580,1010 4720,960 L4720,1102 C4520,1146 4210,1104 3860,1130 Z', '#8c7684', null, 0, g, { opacity: '.13', filter: 'url(#washA)' });
    // torch pools
    for (const [px, py, sc] of [[4050, 1280, 1], [4200, 1320, 1.15], [4350, 1300, 1.2], [4510, 1336, 1.25], [4660, 1360, 1.1], [4470, 1430, 1.6]]) {
      E('ellipse', { cx: px, cy: py, rx: 160 * sc, ry: 90 * sc, fill: 'url(#torchGlow)', opacity: '.45' }, g);
    }
    // torch bearer line (marching)
    for (let i = 0; i < 8; i++) {
      const x = 3892 + i * 64, y = 1284 + (i % 2) * 8;
      const p = person(g, x, y, .88, { style: 'dhoti', top: '#e7cda3', bottom: '#cdb181', turban: true, arms: 'up' });
      P('M0,-60 L0,-100', 'none', '#73553a', 3, p);
      flame(p, 0, -98, .72, i * .37);
    }
    // bonfire / banni fire at right
    drawBonfire(g, 4588, 1420, 1.25);
    // galloping horsemen across the middle
    drawHorse(g, 4110, 1368, .72, 1, .3, true);
    drawHorse(g, 4260, 1392, .82, 1, 1.5, true);
    drawHorse(g, 4418, 1412, .92, 1, 2.6, true);
    drawHorse(g, 4580, 1432, 1.0, 1, 3.7, true);
    // torch bearers on foot foreground left
    for (let i = 0; i < 3; i++) {
      const p = person(g, 3872 + i * 46, 1452 + i * 6, 1.06, { style: 'dhoti', top: '#c99a42', bottom: '#e1c696', turban: true, arms: 'up' });
      P('M0,-60 L0,-102', 'none', '#73553a', 3, p); flame(p, 0, -100, .8, i * .5);
    }
    // acrobat pyramid at right edge
    drawAcrobats(g, 4716, 1448, 1.0);
    // sparks
    for (let i = 0; i < 52; i++) {
      C(rr(3900, 4760), rr(980, 1380), rr(1.5, 3.2), pick(['#ffd37c', '#f09a44', '#ffe3a3']), null, 0, g, { class: 'spark', style: `--dur:${rr(3.5, 7).toFixed(1)}s;--delay:${(-rr(0, 7)).toFixed(1)}s;--rise:${rr(90, 260).toFixed(0)}px;--dx:${rr(-30, 30).toFixed(0)}px;--x:0px`, opacity: rr(.5, .95) });
    }
    // foreground audience wedge, dark silhouettes
    P('M3800,1500 L3800,1418 C3930,1398 4036,1420 4120,1462 C4190,1492 4260,1500 4260,1500 Z', '#0b1322', null, 0, g);
    for (let i = 0; i < 16; i++) {
      const x = 3828 + i * 28, y = 1424 + Math.sin(i * .32) * 22;
      C(x, y, rr(11, 15), '#0a1120', null, 0, g);
      E('ellipse', { cx: x, cy: y + 10, rx: 19, ry: 26, fill: '#0a1120' }, g);
    }
  }

  function drawBonfire(parent, x, baseY, s) {
    const g = G(`translate(${x},${baseY}) scale(${s})`, null, parent);
    E('ellipse', { cx: 0, cy: 0, rx: 150, ry: 64, fill: 'url(#torchGlow)', opacity: '.7' }, g);
    for (let i = 0; i < 5; i++) {
      P(`M${-52 + i * 23},4 L${-28 + i * 14},-36`, 'none', '#241c22', 13, g);
    }
    flame(g, -22, -10, 1.25, .2); flame(g, 8, -24, 1.65, 1.1); flame(g, 34, -8, 1.15, 2.2);
    for (let i = 0; i < 12; i++) C(rr(-54, 54), rr(-90, -20), rr(2, 4), '#ffd37c', null, 0, g, { class: 'spark', style: `--dur:${rr(2.8, 5).toFixed(1)}s;--delay:${(-rr(0, 5)).toFixed(1)}s;--rise:${rr(80, 180).toFixed(0)}px;--dx:${rr(-36, 36).toFixed(0)}px` });
    return g;
  }

  function drawAcrobats(parent, x, baseY, s) {
    const g = G(`translate(${x},${baseY}) scale(${s})`, null, parent);
    // base pair
    person(g, -26, 0, .78, { style: 'dhoti', top: '#d2a13b', bottom: '#e3c99f', arms: 'up', turban: true });
    person(g, 24, 0, .78, { style: 'dhoti', top: '#b64734', bottom: '#e3c99f', arms: 'up', turban: true });
    person(g, -18, -45, .7, { style: 'dhoti', top: '#2d6266', bottom: '#e3c99f', arms: 'up', turban: true });
    person(g, 19, -45, .7, { style: 'dhoti', top: '#d2a13b', bottom: '#e3c99f', arms: 'up', turban: true });
    person(g, 0, -90, .62, { style: 'dhoti', top: '#b64734', bottom: '#e3c99f', arms: 'up', turban: false });
    P('M-14,-120 L0,-140 L14,-120', 'none', '#f0c66d', 4, g);
    return g;
  }

  // ---------- palace at night ----------
  function drawNightPalace() {
    const g = layers.night;
    // treeline behind palace
    for (let x = 4860; x <= 5990; x += 64) {
      C(x, 1080 + rr(-24, 18), rr(34, 54), pick(['#132037', '#0f1a2e', '#1b2a40']), null, 0, g, { opacity: '.88' });
    }
    // garden wall
    R(4820, 1114, 1180, 76, '#15243b', '#d4a24c', 2.2, g, { opacity: '.95' });
    R(4820, 1110, 1180, 8, '#dfae57', null, 0, g, { opacity: '.5' });
    // palace
    palaceFacade(g, 5400, 1120, .86, true);
    // courtyard glow and steps
    R(5240, 1120, 320, 14, '#233754', '#dcae57', 2.2, g);
    R(5216, 1134, 368, 15, '#20334f', '#dcae57', 2.2, g);
    R(5192, 1149, 416, 16, '#1c2f4a', '#dcae57', 2.2, g);
    if (true) for (let i = 0; i < 13; i++) C(5230 + i * 28, 1126, 3, '#ffe3a2', null, 0, g, { class: 'bulb', style: `animation-delay:${(-i * .23).toFixed(2)}s` });

    // pond
    R(4880, 1218, 1080, 238, 'url(#pondGrad)', '#d2a14a', 2.6, g, { rx: 96 });
    // reflection strokes clipped to pond
    const rf = G('clip-path="url(#pondClip)"', null, g);
    for (let i = 0; i < 42; i++) {
      const y = 1240 + i * 5.2, w = rr(40, 200), x = 5230 + rr(-210, 150) * (1 - i / 64);
      L(x, y, x + w, y, pick(['#ffd373', '#e9a94d', '#ffe2a0', '#bc8346']), rr(2, 5), rf, { opacity: rr(.16, .56), class: i % 4 === 0 ? 'ripple' : '', style: `animation-delay:${(-rr(0, 4)).toFixed(1)}s` });
    }
    for (let i = 0; i < 12; i++) {
      const y = 1258 + i * 14;
      E('ellipse', { cx: 5410 + rr(-100, 100), cy: y, rx: rr(24, 80), ry: rr(2, 4.5), fill: '#ffe2a0', opacity: rr(.16, .4), class: 'ripple', style: `animation-delay:${(-i * .4).toFixed(1)}s` }, rf);
    }
    // pond edge ripples
    for (let i = 0; i < 6; i++) P(`M${4950 + i * 180},1236 q40,-10 80,0`, 'none', '#7e9bb8', 2.2, rf, { opacity: '.3' });

    // foreground festival: families and food cart
    const fg = G('', null, g);
    crowd(fg, 5040, 5770, 1480, 20, .72, { silhouette: true, scatter: 0 });
    person(fg, 5110, 1478, 1.02, { style: 'saree', top: '#a74533', bottom: '#cc9836' });
    person(fg, 5156, 1484, .96, { style: 'dhoti', top: '#d7bc93', bottom: '#d7bc93' });
    person(fg, 5590, 1470, .9, { style: 'saree', top: '#2e6168', bottom: '#b64131' });
    drawFoodCart(g, 5840, 1462, .9);
    // water-side lamps
    for (let i = 0; i < 10; i++) {
      const lx = 4920 + i * 114;
      C(lx, 1210, 28, 'url(#lampGlow)', null, 0, g, { opacity: '.55' });
      R(lx - 3, 1208, 6, 10, '#f3c369', null, 0, g);
    }
    // fireworks
    drawFirework(g, 5050, 290, 1.0, 'fw-a', '#f3c768');
    drawFirework(g, 5660, 210, .82, 'fw-b', '#e88460');
    drawFirework(g, 5860, 420, .6, 'fw-c', '#84b7b3');
  }

  function drawFoodCart(parent, x, baseY, s) {
    const g = G(`translate(${x},${baseY}) scale(${s})`, null, parent);
    C(0, -68, 80, 'url(#lampGlow)', null, 0, g, { opacity: '.45' });
    R(-52, -66, 104, 42, '#2a3c53', '#e0af57', 2.2, g);
    E('circle', { cx: -32, cy: 2, r: 18, fill: '#121c2f', stroke: '#e0af57', 'stroke-width': 2.4 }, g);
    E('circle', { cx: 34, cy: 2, r: 18, fill: '#121c2f', stroke: '#e0af57', 'stroke-width': 2.4 }, g);
    L(-44, -66, -44, -104, '#e0af57', 2.6, g); L(44, -66, 44, -104, '#e0af57', 2.6, g);
    P('M-60,-102 L60,-102 L48,-84 L-48,-84 Z', '#b54b35', '#e0af57', 2.2, g);
    for (let i = 0; i < 4; i++) C(-28 + i * 19, -76, 6, i % 2 ? '#f0c568' : '#db8d3c', null, 0, g);
    R(-36, -112, 72, 7, '#e8ba5b', null, 0, g, { rx: 3 });
    C(-16, -120, 5, '#f7d179', null, 0, g, { class: 'flame-dot' }); C(16, -120, 5, '#f7d179', null, 0, g, { class: 'flame-dot' });
    return g;
  }

  function drawFirework(parent, x, y, s, cls, color) {
    const g = G(`translate(${x},${y}) scale(${s})`, { class: 'firework ' + cls }, parent);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + .1;
      const r1 = 22, r2 = 92 + (i % 3) * 18;
      L(Math.cos(a) * r1, Math.sin(a) * r1, Math.cos(a) * r2, Math.sin(a) * r2, i % 3 === 0 ? '#fff0c4' : color, 2.8, g, { class: 'fw-ray' });
      C(Math.cos(a) * (r2 + 12), Math.sin(a) * (r2 + 12), 3.5, color, null, 0, g, { class: 'fw-ray' });
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      L(Math.cos(a) * 12, Math.sin(a) * 12, Math.cos(a) * 48, Math.sin(a) * 48, color, 2.2, g, { opacity: '.8', class: 'fw-ray' });
    }
    return g;
  }

  // ---------- build all ----------
  drawSky();
  drawDistance();
  drawBaseGround();
  drawNightSkyBackdrop();
  drawHill();
  drawPalace();
  drawProcession();
  drawTorchlight();
  drawNightPalace();

  // Thin the shimmer: keep the palace alive without animating every fairy light.
  const allBulbs = Array.from(svg.querySelectorAll('.bulb'));
  allBulbs.forEach(function (b, i) {
    if (i % 11 !== 0) { b.classList.remove('bulb'); return; }
    b.style.animationDelay = (-((i % 19) * 0.18)).toFixed(2) + 's';
  });

  // subtle paper flecks over everything
  const flecks = G('', { id: 'flecks', opacity: '.4' }, root);
  for (let i = 0; i < 120; i++) {
    C(rr(0, W), rr(0, H), rr(.6, 1.6), pick(['#6a5140', '#fff4dd', '#98785c']), null, 0, flecks, { opacity: rr(.06, .2) });
  }

  window.DASARA_ART = { W: W, H: H, svg: svg, seed: 20261012 };
})();
