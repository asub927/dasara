/* Code-drawn Mysore painting panels for the ten days.
   No bitmap, traced image or external artwork is used. */
(function () {
  'use strict';

  const INK = '#241b17';
  const GOLD = '#c18d2f';
  const GOLD_L = '#f2d58e';
  const GOLD_D = '#7c541f';
  const CREAM = '#f4e6ca';

  const ARCH_D = 'M 124 1092 L 124 346 C 124 254 186 194 274 168 C 352 145 422 136 462 114 C 480 104 491 98 500 88 C 509 98 520 104 538 114 C 578 136 648 145 726 168 C 814 194 876 254 876 346 L 876 1092 Z';
  const ROSETTES = [
    [124, 346], [131, 299], [151, 252], [184, 212], [228, 182], [280, 162],
    [334, 150], [388, 140], [436, 124], [474, 106], [494, 93]
  ];

  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const f = (v) => Math.round(v * 100) / 100;
  const pad2 = (v) => String(v).padStart(2, '0');
  const qpt = (p0, p1, p2, t) => ({
    x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x,
    y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y
  });

  function gstroke(d, w, extra) {
    extra = extra || '';
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${f(w + 2.4)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
      + `<path d="${d}" fill="none" stroke="url(#gold)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
      + `<path d="${d}" fill="none" stroke="#fae4ad" stroke-width="${f(Math.max(0.6, w * 0.24))}" stroke-linecap="round" opacity=".75" ${extra}/>`;
  }

  function sparkPath(cx, cy, r) {
    return `M ${cx} ${f(cy - r)} L ${f(cx + r * 0.24)} ${f(cy - r * 0.24)} L ${f(cx + r)} ${cy} L ${f(cx + r * 0.24)} ${f(cy + r * 0.24)} L ${cx} ${f(cy + r)} L ${f(cx - r * 0.24)} ${f(cy + r * 0.24)} L ${f(cx - r)} ${cy} L ${f(cx - r * 0.24)} ${f(cy - r * 0.24)} Z`;
  }

  function rosette(x, y, r, goldFirst) {
    const petals = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * 60) * Math.PI / 180;
      petals.push(`<circle cx="${f(x + Math.cos(a) * r * 0.58)}" cy="${f(y + Math.sin(a) * r * 0.58)}" r="${f(r * 0.28)}" fill="${goldFirst ? '#b7822e' : '#7b2c22'}" stroke="${INK}" stroke-width="1.2"/>`);
    }
    return `<g>${petals}<circle cx="${x}" cy="${y}" r="${f(r * 0.5)}" fill="${goldFirst ? '#8f3227' : 'url(#gold)'}" stroke="${INK}" stroke-width="1.6"/>`
      + `<circle cx="${x}" cy="${y}" r="${f(r * 0.16)}" fill="${goldFirst ? '#f0cb75' : '#8f3227'}"/></g>`;
  }

  function crownFlower(x, y, r) {
    let s = `<g transform="translate(${x} ${y})">`;
    for (let i = 0; i < 8; i++) {
      const a = i * 45;
      s += `<ellipse cx="0" cy="${f(-r * 0.62)}" rx="${f(r * 0.3)}" ry="${f(r * 0.52)}" transform="rotate(${a})" fill="${i % 2 ? '#b9832f' : '#8f3529'}" stroke="${INK}" stroke-width="1.4"/>`;
    }
    s += `<circle r="${f(r * 0.34)}" fill="url(#gold)" stroke="${INK}" stroke-width="1.5"/><circle r="${f(r * 0.12)}" fill="#8f3227"/></g>`;
    return s;
  }

  function defs(day) {
    const t = day.theme;
    return `<defs>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7b5320"/><stop offset=".3" stop-color="#c8963c"/>
        <stop offset=".52" stop-color="#f6dc97"/><stop offset=".78" stop-color="#c18d2f"/><stop offset="1" stop-color="#875a20"/>
      </linearGradient>
      <linearGradient id="pillar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#7f5624"/><stop offset=".3" stop-color="#d3a552"/>
        <stop offset=".55" stop-color="#f0d28c"/><stop offset=".82" stop-color="#b78738"/><stop offset="1" stop-color="#76501f"/>
      </linearGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.skyTop}"/><stop offset=".52" stop-color="${t.skyMid}"/><stop offset="1" stop-color="${t.skyBot}"/>
      </linearGradient>
      <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#e57625"/><stop offset=".55" stop-color="#f3ad38"/><stop offset="1" stop-color="#fbe19a"/>
      </linearGradient>
      <clipPath id="archClip"><path d="${ARCH_D}"/></clipPath>
      <pattern id="wallPat" width="72" height="72" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#f0cf89" stroke-width="1.2" opacity=".34">
          <path d="M 36 10 C 48 22 48 34 36 44 C 24 34 24 22 36 10 Z"/>
          <path d="M 8 58 C 16 50 24 50 30 58 C 24 66 16 66 8 58 Z"/>
          <path d="M 42 58 C 50 50 58 50 64 58 C 58 66 50 66 42 58 Z"/>
          <circle cx="36" cy="58" r="2.6"/><circle cx="36" cy="10" r="2"/>
        </g>
      </pattern>
      <pattern id="band" width="32" height="22" patternUnits="userSpaceOnUse">
        <rect width="32" height="22" fill="#17120f"/>
        <path d="M 16 2 L 30 11 L 16 20 L 2 11 Z" fill="none" stroke="#c5953a" stroke-width="2"/>
        <circle cx="16" cy="11" r="2.7" fill="#e0b352"/>
        <path d="M 0 0 L 6 5 M 32 0 L 26 5 M 0 22 L 6 17 M 32 22 L 26 17" stroke="#8e672a" stroke-width="1.2" fill="none"/>
      </pattern>
      <pattern id="redVine" width="58" height="58" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#d1a552" stroke-width="1.7" opacity=".7">
          <path d="M 4 42 C 18 14 38 50 54 20"/><path d="M 14 28 C 8 18 18 10 24 20 C 26 26 18 32 14 28 Z"/>
          <path d="M 42 36 C 36 26 46 18 52 28 C 54 34 46 40 42 36 Z"/><circle cx="32" cy="8" r="2.2"/><circle cx="10" cy="52" r="2.2"/>
        </g>
      </pattern>
      <pattern id="pDots" width="26" height="26" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#f4d991" stroke-width="1.3" opacity=".62">
          <circle cx="7" cy="7" r="2.1" fill="#f4d991" stroke="none"/><circle cx="19" cy="19" r="2.1" fill="#f4d991" stroke="none"/>
          <path d="M 19 4 v 5 M 16.5 6.5 h 5 M 7 17 v 5 M 4.5 19.5 h 5"/>
        </g>
      </pattern>
      <pattern id="pLattice" width="28" height="28" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#f1d48c" stroke-width="1.2" opacity=".55">
          <path d="M 0 14 L 14 0 L 28 14 L 14 28 Z"/><circle cx="14" cy="14" r="2" fill="#f1d48c" stroke="none"/>
          <path d="M 14 8 v 12 M 8 14 h 12"/>
        </g>
      </pattern>
      <pattern id="pChecks" width="24" height="24" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#f1d48c" stroke-width="1.1" opacity=".46">
          <path d="M 0 0 L 24 24 M 24 0 L 0 24"/><circle cx="12" cy="12" r="2" fill="#f1d48c" stroke="none"/>
        </g>
      </pattern>
      <pattern id="rug" width="64" height="30" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#efcf87" stroke-width="1.4" opacity=".5">
          <path d="M 32 3 L 54 15 L 32 27 L 10 15 Z"/><path d="M 0 15 L 10 15 M 54 15 L 64 15"/>
          <circle cx="32" cy="15" r="3" fill="#efcf87" stroke="none"/><path d="M 32 3 v 24 M 10 15 h 44"/>
        </g>
      </pattern>
      <pattern id="grain" width="42" height="42" patternUnits="userSpaceOnUse">
        <g opacity=".5">
          <circle cx="5" cy="8" r="0.9" fill="#fff5dd"/><circle cx="24" cy="18" r="0.8" fill="#150e0b"/>
          <circle cx="35" cy="33" r="0.8" fill="#fff5dd"/><circle cx="14" cy="31" r="0.7" fill="#150e0b"/>
          <path d="M 0 36 h 13 M 26 5 h 9" stroke="#150e0b" stroke-width="0.8" opacity=".45"/>
        </g>
      </pattern>
    </defs>`;
  }

  function drawBack(day) {
    return `<rect width="1000" height="1280" fill="#171210"/>
      <rect x="22" y="22" width="956" height="1236" fill="#6e2b22" stroke="${INK}" stroke-width="5"/>
      <rect x="22" y="22" width="956" height="1236" fill="url(#redVine)"/>
      <rect x="33" y="33" width="934" height="1214" fill="none" stroke="#d8ae5c" stroke-width="2"/>
      <rect x="42" y="42" width="916" height="1196" fill="none" stroke="${INK}" stroke-width="2"/>
      <rect x="50" y="50" width="900" height="1180" fill="#171210" stroke="${INK}" stroke-width="3"/>
      <rect x="54" y="54" width="892" height="1192" fill="url(#band)"/>
      <rect x="70" y="70" width="860" height="1042" fill="${day.theme.wall}" stroke="${INK}" stroke-width="3.5"/>
      <rect x="70" y="70" width="860" height="1042" fill="url(#wallPat)"/>`;
  }

  function drawFrameFront(day) {
    const t = day.theme;
    return `<g pointer-events="none">
      <rect x="70" y="1112" width="860" height="116" fill="#17120f" stroke="${INK}" stroke-width="3.5"/>
      <rect x="80" y="1122" width="840" height="96" fill="none" stroke="url(#gold)" stroke-width="1.8"/>
      <rect x="70" y="1228" width="860" height="18" fill="url(#band)"/>
      <rect x="70" y="1228" width="860" height="18" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <path d="M 490 1237 L 500 1230 L 510 1237 L 500 1244 Z" fill="url(#gold)" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="462" cy="1237" r="3" fill="#c5953a"/><circle cx="538" cy="1237" r="3" fill="#c5953a"/>
      ${crownFlower(86, 86, 12)}
      ${crownFlower(914, 86, 12)}
      <rect x="60" y="60" width="880" height="1160" fill="none" stroke="${INK}" stroke-width="2" opacity=".8"/>
    </g>`;
  }

  function drawPlaque(day) {
    const title = `DAY ${pad2(day.n)} · ${day.name.toUpperCase()}`;
    const sub = `${day.tithi} · ${day.dateLong} · ${day.meaning}`;
    return `<g>
      <text x="500" y="1148" text-anchor="middle" fill="#d6ad58" font-family="'Noto Serif Kannada', Georgia, serif" font-size="20" letter-spacing="1">${esc(day.kannada)}</text>
      <text x="500" y="1185" text-anchor="middle" fill="#f2e4ca" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-size="35" letter-spacing="2.4">${esc(title)}</text>
      <text x="500" y="1211" text-anchor="middle" fill="#cdb995" font-family="'Cormorant Garamond', Georgia, serif" font-style="italic" font-size="19">${esc(sub)}</text>
      <g fill="url(#gold)" stroke="${INK}" stroke-width="1.2">
        <path d="M 96 1175 l 5 -6 l 5 6 l -5 6 Z"/><path d="M 894 1175 l 5 -6 l 5 6 l -5 6 Z"/>
        <circle cx="116" cy="1175" r="2.5"/><circle cx="884" cy="1175" r="2.5"/>
      </g>
      <path d="M 126 1175 h 42 M 832 1175 h 42" stroke="#c5953a" stroke-width="1.4" opacity=".8"/>
    </g>`;
  }

  function drawPillar(cx) {
    return `<g>
      <rect x="${cx - 34}" y="316" width="68" height="20" rx="4" fill="url(#gold)" stroke="${INK}" stroke-width="3.5"/>
      <path d="M ${cx - 28} 316 Q ${cx - 22} 302 ${cx - 8} 308 Q ${cx} 296 ${cx + 8} 308 Q ${cx + 22} 302 ${cx + 28} 316 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3"/>
      <rect x="${cx - 27}" y="336" width="54" height="20" rx="2" fill="#d2a04a" stroke="${INK}" stroke-width="3"/>
      <path d="M ${cx - 18} 343 h 36 M ${cx - 18} 350 h 36" stroke="${INK}" stroke-width="1.2" opacity=".55"/>
      <rect x="${cx - 18}" y="356" width="36" height="706" fill="url(#pillar)" stroke="${INK}" stroke-width="3.5"/>
      <path d="M ${cx - 9} 366 v 686 M ${cx} 366 v 686 M ${cx + 9} 366 v 686" stroke="${INK}" stroke-width="1.2" opacity=".34"/>
      <rect x="${cx - 21}" y="422" width="42" height="15" rx="3" fill="url(#gold)" stroke="${INK}" stroke-width="2.4"/>
      <rect x="${cx - 21}" y="1016" width="42" height="15" rx="3" fill="url(#gold)" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="${cx}" cy="429.5" r="3.4" fill="#8f3227" stroke="${INK}" stroke-width="1"/>
      <path d="M ${cx - 22} 362 Q ${cx - 34} 342 ${cx - 17} 342 M ${cx + 22} 362 Q ${cx + 34} 342 ${cx + 17} 342" fill="none" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="${cx - 27}" y="1062" width="54" height="15" rx="2" fill="#c89842" stroke="${INK}" stroke-width="3"/>
      <path d="M ${cx - 34} 1077 Q ${cx - 36} 1090 ${cx - 26} 1094 L ${cx + 26} 1094 Q ${cx + 36} 1090 ${cx + 34} 1077 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.2"/>
      <path d="M ${cx - 24} 1088 h 48" stroke="${INK}" stroke-width="1.3" opacity=".55"/>
    </g>`;
  }

  function drawArchOverlay(day) {
    let s = `<path d="${ARCH_D}" fill="none" stroke="${INK}" stroke-width="19" stroke-linejoin="round"/>`
      + `<path d="${ARCH_D}" fill="none" stroke="url(#gold)" stroke-width="12.5" stroke-linejoin="round"/>`
      + `<path d="${ARCH_D}" fill="none" stroke="#f8e2a9" stroke-width="2" opacity=".62" stroke-linejoin="round"/>`;
    for (const [x, y] of ROSETTES) {
      s += rosette(x, y, 9, false);
      s += rosette(1000 - x, y, 9, false);
    }
    s += crownFlower(500, 81, 15);
    s += drawPillar(100) + drawPillar(900);
    return s;
  }

  function lotusFlower(x, y, s, c1, c2) {
    let p = `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">`;
    for (let i = 0; i < 8; i++) {
      p += `<ellipse cx="0" cy="-22" rx="10" ry="25" transform="rotate(${i * 45})" fill="${c1}" stroke="${INK}" stroke-width="2.6"/>`;
    }
    for (let i = 0; i < 8; i++) {
      p += `<ellipse cx="0" cy="-13" rx="6.5" ry="17" transform="rotate(${i * 45 + 22.5})" fill="${c2}" stroke="${INK}" stroke-width="2.2"/>`;
    }
    p += `<circle r="9" fill="#b9822e" stroke="${INK}" stroke-width="2.4"/><circle r="4" fill="${CREAM}"/></g>`;
    return p;
  }

  const ATTRS = {
    trident() {
      return `<g>
        <path d="M 0 56 L 0 -92" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
        <path d="M 0 56 L 0 -92" stroke="url(#gold)" stroke-width="5" stroke-linecap="round"/>
        <path d="M 0 -120 L 0 -74 M -21 -101 Q -34 -80 -21 -64 M 21 -101 Q 34 -80 21 -64" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <path d="M 0 -120 L 0 -74 M -21 -101 Q -34 -80 -21 -64 M 21 -101 Q 34 -80 21 -64" fill="none" stroke="url(#gold)" stroke-width="6" stroke-linecap="round"/>
        <path d="M -11 60 L 0 43 L 11 60 Z" fill="#8c3227" stroke="${INK}" stroke-width="2.5"/>
        <path d="M -14 -45 Q 0 -29 14 -45" fill="none" stroke="#b5372b" stroke-width="4"/>
        <circle cx="0" cy="-45" r="4.5" fill="#f1cf7c" stroke="${INK}" stroke-width="1.8"/>
      </g>`;
    },
    lotus() {
      return `<g>
        <path d="M 0 34 Q 9 4 0 -20" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <path d="M 0 34 Q 9 4 0 -20" fill="none" stroke="#4d7450" stroke-width="4" stroke-linecap="round"/>
        <path d="M 2 16 Q 22 4 25 -10 Q 10 -4 2 10" fill="#4d7450" stroke="${INK}" stroke-width="2.2"/>
        ${lotusFlower(0, -46, 0.72, '#dfa29d', '#f1d995')}
      </g>`;
    },
    mace() {
      return `<g>
        <path d="M 0 48 L 0 -44" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
        <path d="M 0 48 L 0 -44" stroke="url(#gold)" stroke-width="6" stroke-linecap="round"/>
        <circle cx="0" cy="-67" r="23" fill="url(#gold)" stroke="${INK}" stroke-width="3.4"/>
        <path d="M -27 -67 Q -35 -74 -28 -83 M 27 -67 Q 35 -74 28 -83 M -27 -67 Q -36 -60 -28 -52 M 27 -67 Q 36 -60 28 -52 M 0 -92 Q 4 -104 8 -95 M 0 -92 Q -4 -104 -8 -95" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M -27 -67 Q -35 -74 -28 -83 M 27 -67 Q 35 -74 28 -83 M -27 -67 Q -36 -60 -28 -52 M 27 -67 Q 36 -60 28 -52" fill="none" stroke="url(#gold)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-67" r="7" fill="#8c3227" stroke="${INK}" stroke-width="2"/>
        <path d="M -5 38 h 10 M -5 31 h 10" stroke="#8c3227" stroke-width="3"/>
      </g>`;
    },
    sword() {
      return `<g>
        <path d="M -8 14 L -8 -82 L 0 -108 L 9 -82 L 9 14 Z" fill="#e8e1d4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M 0 -94 L 0 8" stroke="#b8b1a4" stroke-width="2"/>
        <path d="M -20 14 h 40" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M -20 14 h 40" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 0 14 L 0 38" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M 0 14 L 0 38" stroke="#8c3227" stroke-width="5" stroke-linecap="round"/>
        <circle cx="0" cy="42" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>
      </g>`;
    },
    shield() {
      return `<g>
        <ellipse cx="0" cy="-7" rx="30" ry="36" fill="#23565a" stroke="${INK}" stroke-width="3.5"/>
        <ellipse cx="0" cy="-7" rx="23" ry="29" fill="none" stroke="url(#gold)" stroke-width="5"/>
        <ellipse cx="0" cy="-7" rx="14" ry="18" fill="#8c3227" stroke="${INK}" stroke-width="2"/>
        <circle cx="0" cy="-7" r="5" fill="url(#gold)" stroke="${INK}" stroke-width="1.6"/>
        <g fill="#f1d58e"><circle cx="0" cy="-33" r="2.2"/><circle cx="0" cy="19" r="2.2"/><circle cx="-18" cy="-7" r="2.2"/><circle cx="18" cy="-7" r="2.2"/></g>
      </g>`;
    },
    bow() {
      return `<g>
        <path d="M -19 -70 Q 40 0 -19 70" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <path d="M -19 -70 Q 40 0 -19 70" fill="none" stroke="url(#gold)" stroke-width="6" stroke-linecap="round"/>
        <path d="M -19 -70 L -2 0 L -19 70" fill="none" stroke="#f3e4ca" stroke-width="1.8"/>
        <rect x="-6" y="-12" width="12" height="24" rx="4" fill="#8c3227" stroke="${INK}" stroke-width="2"/>
      </g>`;
    },
    arrow() {
      return `<g>
        <path d="M 0 46 L 0 -78" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M 0 46 L 0 -78" stroke="url(#gold)" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M 0 -98 L -11 -72 L 0 -78 L 11 -72 Z" fill="#e7dfd2" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M 0 36 L -13 50 L 0 46 L 13 50 Z" fill="#a4382c" stroke="${INK}" stroke-width="2"/>
        <path d="M 0 24 L -11 36 L 0 32 L 11 36 Z" fill="#eadfca" stroke="${INK}" stroke-width="2"/>
      </g>`;
    },
    bell() {
      return `<g>
        <path d="M 0 38 Q -12 22 0 6 Q 12 22 0 38" fill="none" stroke="url(#gold)" stroke-width="4" stroke-linecap="round"/>
        <circle cx="0" cy="6" r="5" fill="none" stroke="url(#gold)" stroke-width="3"/>
        <path d="M -26 -16 Q -25 -60 0 -68 Q 25 -60 26 -16 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.2"/>
        <path d="M -27 -16 Q 0 -27 27 -16 Q 25 -8 20 -8 L -20 -8 Q -25 -8 -27 -16 Z" fill="#a57528" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="8" r="7" fill="#7d5622" stroke="${INK}" stroke-width="2.4"/>
        <path d="M -10 -46 Q 0 -54 10 -46 M -16 -26 Q 0 -34 16 -26" fill="none" stroke="${INK}" stroke-width="1.5" opacity=".55"/>
        <circle cx="0" cy="-68" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>
      </g>`;
    },
    kamandalu() {
      return `<g>
        <path d="M 14 -36 Q 34 -48 46 -34" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <path d="M 14 -36 Q 34 -48 46 -34" fill="none" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M -18 -28 C -25 -44 -8 -54 -4 -40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <path d="M -18 -28 C -25 -44 -8 -54 -4 -40" fill="none" stroke="url(#gold)" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="0" cy="-2" rx="22" ry="27" fill="#b27a33" stroke="${INK}" stroke-width="3.2"/>
        <rect x="-9" y="-38" width="18" height="15" rx="3" fill="url(#gold)" stroke="${INK}" stroke-width="2.8"/>
        <ellipse cx="0" cy="-39" rx="11" ry="4" fill="#8c3227" stroke="${INK}" stroke-width="2"/>
        <path d="M -19 -3 Q 0 10 19 -3" fill="none" stroke="url(#gold)" stroke-width="4"/>
        <path d="M -10 -14 v 13 M 0 -16 v 16 M 10 -14 v 13" stroke="${INK}" stroke-width="1.3" opacity=".4"/>
      </g>`;
    },
    rosary() {
      let beads = '';
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        beads += `<circle cx="${f(Math.cos(a) * 25)}" cy="${f(-12 + Math.sin(a) * 34)}" r="4.1" fill="${i % 3 === 0 ? '#ad7d31' : '#7a5029'}" stroke="${INK}" stroke-width="1.6"/>`;
      }
      return `<g>
        ${beads}
        <path d="M 0 -46 L 0 -22" stroke="url(#gold)" stroke-width="3"/>
        <circle cx="0" cy="-52" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
        <path d="M 0 22 L 0 42" stroke="url(#gold)" stroke-width="3.2"/>
        <path d="M -8 44 L 0 60 L 8 44 Z" fill="#a4382c" stroke="${INK}" stroke-width="2"/>
      </g>`;
    },
    honey() {
      return `<g>
        <path d="M 0 -8 L 28 -64" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
        <path d="M 0 -8 L 28 -64" stroke="url(#gold)" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="29" cy="-66" r="9" fill="url(#gold)" stroke="${INK}" stroke-width="2.4"/>
        <path d="M -25 -24 Q 0 -36 25 -24 L 27 12 Q 0 33 -27 12 Z" fill="#c58d34" stroke="${INK}" stroke-width="3.2"/>
        <ellipse cx="0" cy="-23" rx="24" ry="8" fill="#e7b34d" stroke="${INK}" stroke-width="2.8"/>
        <path d="M -25 -7 Q 0 5 25 -7 M -25 9 Q 0 21 25 9" fill="none" stroke="#f0cb77" stroke-width="3"/>
        <circle cx="0" cy="-29" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>
      </g>`;
    },
    chakra() {
      let teeth = '';
      for (let i = 0; i < 12; i++) {
        teeth += `<path d="M -4 -29 L 0 -37 L 4 -29 Z" transform="rotate(${i * 30})" fill="url(#gold)" stroke="${INK}" stroke-width="1.8"/>`;
      }
      let spokes = '';
      for (let i = 0; i < 8; i++) {
        spokes += `<path d="M 0 -6 L 0 -21" transform="rotate(${i * 45})" stroke="${INK}" stroke-width="2.5"/>`;
      }
      return `<g class="spin-slow">
        ${teeth}
        <circle r="23" fill="none" stroke="${INK}" stroke-width="8"/>
        <circle r="23" fill="none" stroke="url(#gold)" stroke-width="5"/>
        <circle r="19" fill="none" stroke="#f0cb77" stroke-width="1.3"/>
        ${spokes}<circle r="7" fill="url(#gold)" stroke="${INK}" stroke-width="2.8"/><circle r="2.7" fill="#8c3227"/>
      </g>`;
    },
    conch() {
      return `<g transform="rotate(-18)">
        <path d="M 0 38 C -32 20 -32 -28 0 -50 C 32 -28 32 20 0 38 Z" fill="#efe4cf" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 0 26 C -17 14 -18 -10 0 -28 C 13 -13 12 7 0 15 C -8 8 -8 -5 0 -13" fill="none" stroke="#b09a76" stroke-width="3" stroke-linecap="round"/>
        <path d="M -12 31 Q -22 16 -24 0 M 12 31 Q 22 16 24 0" fill="none" stroke="#b09a76" stroke-width="1.8"/>
        <path d="M -18 -40 Q 0 -60 18 -40" fill="none" stroke="url(#gold)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="0" cy="-52" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>
      </g>`;
    },
    vajra() {
      const prongs = (dir) => `<g transform="scale(1 ${dir})">
        <path d="M 0 30 L 0 68 M -13 34 Q -24 52 -9 68 M 13 34 Q 24 52 9 68" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
        <path d="M 0 30 L 0 68 M -13 34 Q -24 52 -9 68 M 13 34 Q 24 52 9 68" fill="none" stroke="url(#gold)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="0" cy="72" r="5" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
      </g>`;
      return `<g>
        ${prongs(1)}${prongs(-1)}
        <rect x="-6" y="-34" width="12" height="68" rx="4" fill="url(#gold)" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="0" cy="0" r="9" fill="url(#gold)" stroke="${INK}" stroke-width="2.6"/><circle cx="0" cy="0" r="3.4" fill="#8c3227"/>
      </g>`;
    },
    scimitar() {
      return `<g>
        <path d="M -5 26 L -7 -12 Q 22 -46 6 -96 Q 34 -56 14 -8 L 8 26 Z" fill="#e8e1d4" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 3 -14 Q 20 -48 10 -82" fill="none" stroke="#b7b0a4" stroke-width="2"/>
        <path d="M -17 26 h 34" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M -17 26 h 34" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 0 26 L 0 48" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M 0 26 L 0 48" stroke="#8c3227" stroke-width="5" stroke-linecap="round"/>
        <circle cx="0" cy="52" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>
      </g>`;
    },
    cup() {
      return `<g>
        <path d="M -28 -22 Q -25 8 0 12 Q 25 8 28 -22 Z" fill="#5b2430" stroke="${INK}" stroke-width="3.4"/>
        <ellipse cx="0" cy="-22" rx="28" ry="9" fill="#21151a" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="0" cy="-22" rx="28" ry="9" fill="none" stroke="url(#gold)" stroke-width="3.4"/>
        <path d="M -5 11 L -5 32 M 5 11 L 5 32" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
        <path d="M -5 11 L -5 32 M 5 11 L 5 32" stroke="url(#gold)" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M -19 36 Q 0 45 19 36" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <path d="M -19 36 Q 0 45 19 36" fill="none" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M -11 -2 Q -5 4 0 -2 Q 5 4 11 -2" fill="none" stroke="#d8ad5d" stroke-width="2.4"/>
        <circle cx="-8" cy="-14" r="2.7" fill="#d8ad5d"/><circle cx="8" cy="-14" r="2.7" fill="#d8ad5d"/>
      </g>`;
    },
    damaru() {
      return `<g>
        <path d="M -27 -31 L 27 -31 L 0 0 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M -27 31 L 27 31 L 0 0 Z" fill="#a4382c" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M -27 -31 L 27 -31 M -27 31 L 27 31" stroke="#f0cf83" stroke-width="3.2"/>
        <path d="M -30 -31 Q -53 -10 -43 22 M 30 -31 Q 53 -10 43 22" fill="none" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="-42" cy="24" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2"/><circle cx="42" cy="24" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
        <path d="M -34 -31 C -43 -61 -27 -75 -15 -55" fill="none" stroke="#a4382c" stroke-width="3.2"/>
      </g>`;
    },
    abhaya() {
      return `<g>
        <circle cx="0" cy="-34" r="47" fill="none" stroke="url(#gold)" stroke-width="3" stroke-dasharray="2 7" opacity=".9"/>
        ${[0, 1, 2, 3].map(i => `<line x1="${-15 + i * 10}" y1="-60" x2="${-18 + i * 11}" y2="-92" stroke="url(#gold)" stroke-width="2" opacity=".55"/>`).join('')}
        <path d="M -8 -12 Q 0 -4 8 -12 L 10 -44 Q 0 -50 -10 -44 Z" fill="#a4382c" stroke="${INK}" stroke-width="2"/>
        <ellipse cx="0" cy="-53" rx="17" ry="23" fill="${daySkinAbhaya}" stroke="${INK}" stroke-width="3"/>
        <rect x="-21" y="-88" width="8" height="34" rx="4" fill="${daySkinAbhaya}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="-11" y="-95" width="8" height="39" rx="4" fill="${daySkinAbhaya}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="0" y="-94" width="8" height="38" rx="4" fill="${daySkinAbhaya}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="10" y="-86" width="8" height="31" rx="4" fill="${daySkinAbhaya}" stroke="${INK}" stroke-width="2.6"/>
        <ellipse cx="-23" cy="-52" rx="7" ry="15" transform="rotate(-28 -23 -52)" fill="${daySkinAbhaya}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="0" cy="-48" r="8" fill="none" stroke="#a4382c" stroke-width="2.6"/><circle cx="0" cy="-48" r="2.6" fill="#a4382c"/>
      </g>`;
    }
  };

  let daySkinAbhaya = '#d99a6c';

  function attr(name, x, y, scale, rot) {
    if (!ATTRS[name]) return '';
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot || 0}) scale(${scale || 0.86})">${ATTRS[name]()}</g>`;
  }

  function drawHalo(day) {
    const t = day.theme;
    let petals = '';
    for (let i = 0; i < 24; i++) {
      petals += `<ellipse cx="0" cy="-144" rx="11" ry="30" transform="rotate(${i * 15})" fill="${i % 2 ? t.haloAccent : '#f0d493'}" stroke="${INK}" stroke-width="1.7"/>`;
      petals += `<path d="M 0 -166 L 0 -120" transform="rotate(${i * 15})" stroke="${INK}" stroke-width="1" opacity=".35"/>`;
    }
    let dots = '';
    for (let i = 0; i < 32; i++) {
      dots += `<circle cx="0" cy="-101" r="2.3" transform="rotate(${i * 11.25})" fill="#f0cf86" opacity=".85"/>`;
    }
    return `<g transform="translate(500 392)">
      <circle cx="4" cy="6" r="186" fill="#1a100d" opacity=".3"/>
      ${petals}
      <circle r="178" fill="none" stroke="${INK}" stroke-width="9"/>
      <circle r="178" fill="none" stroke="url(#gold)" stroke-width="5.5"/>
      <circle r="112" fill="${t.haloCore}" stroke="${INK}" stroke-width="4"/>
      <circle r="102" fill="${t.haloFill}" stroke="url(#gold)" stroke-width="3"/>
      <circle r="92" fill="none" stroke="#efd28c" stroke-width="1.4" stroke-dasharray="1 7"/>
      ${dots}
    </g>`;
  }

  function toranaHalf(x1, y1, x2, y2, sag) {
    const p0 = { x: x1, y: y1 }, p1 = { x: (x1 + x2) / 2, y: Math.max(y1, y2) + sag }, p2 = { x: x2, y: y2 };
    let s = `<path d="M ${x1} ${y1} Q ${p1.x} ${p1.y} ${x2} ${y2}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`
      + `<path d="M ${x1} ${y1} Q ${p1.x} ${p1.y} ${x2} ${y2}" fill="none" stroke="#a77a32" stroke-width="2.8"/>`;
    for (let i = 1; i < 16; i++) {
      const t = i / 16;
      const a = qpt(p0, p1, p2, t - 0.015), b = qpt(p0, p1, p2, t + 0.015);
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      const p = qpt(p0, p1, p2, t);
      if (i % 2 === 0) {
        s += `<ellipse cx="${f(p.x)}" cy="${f(p.y + 2)}" rx="5.2" ry="13.5" transform="rotate(${f(ang - 90)} ${f(p.x)} ${f(p.y + 2)})" fill="${i % 4 === 0 ? '#4e7a50' : '#2f5b42'}" stroke="${INK}" stroke-width="1.5"/>`;
      } else {
        s += `<ellipse cx="${f(p.x)}" cy="${f(p.y + (i % 4 === 1 ? 13 : -9))}" rx="4.5" ry="10.5" transform="rotate(${f(ang + 90)} ${f(p.x)} ${f(p.y)})" fill="#385f43" stroke="${INK}" stroke-width="1.3"/>`;
      }
      if (i % 2 === 0) {
        s += `<circle cx="${f(p.x)}" cy="${f(p.y + 15)}" r="7.2" fill="${i % 4 === 0 ? '#e0a139' : '#d58a2d'}" stroke="${INK}" stroke-width="1.8"/>`
          + `<circle cx="${f(p.x - 2)}" cy="${f(p.y + 13)}" r="2.1" fill="#f3d17e" opacity=".8"/>`;
      }
    }
    return s;
  }

  function dropBell(x, y, len) {
    const ey = y + len;
    return `<g>
      <path d="M ${x} ${y} L ${x} ${f(ey - 10)}" stroke="${INK}" stroke-width="5"/><path d="M ${x} ${y} L ${x} ${f(ey - 10)}" stroke="url(#gold)" stroke-width="2.2"/>
      <path d="M ${x - 11} ${f(ey - 4)} Q ${x - 10} ${f(ey - 24)} ${x} ${f(ey - 26)} Q ${x + 10} ${f(ey - 24)} ${x + 11} ${f(ey - 4)} Z" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="${x}" cy="${f(ey + 3)}" r="4" fill="#8d3227" stroke="${INK}" stroke-width="1.4"/>
      <path d="M ${x} ${f(ey + 7)} l -4 12 l 8 0 Z" fill="#b4382b" stroke="${INK}" stroke-width="1.3"/>
    </g>`;
  }

  function drawTorana(day) {
    if (day.frieze) return '';
    return `<g>
      ${toranaHalf(172, 148, 500, 145, 64)}
      ${toranaHalf(500, 145, 828, 148, 64)}
      ${dropBell(172, 148, 26)}${dropBell(500, 145, 32)}${dropBell(828, 148, 26)}
      <g transform="translate(500 202)">
        ${lotusFlower(0, 0, 0.53, '#dca09b', '#f1d995')}
      </g>
    </g>`;
  }

  function drawPedestal(day) {
    const top = day.stand ? 922 : 886;
    const base = top + 48;
    let s = `<g>
      <ellipse cx="500" cy="${base + 50}" rx="142" ry="15" fill="#1a100d" opacity=".32"/>`;
    for (let i = 0; i < 9; i++) {
      const x = 500 + (i - 4) * 28;
      const rot = (i - 4) * 5;
      s += `<ellipse cx="${x}" cy="${top + 12}" rx="23" ry="31" transform="rotate(${rot} ${x} ${top + 12})" fill="${i % 2 ? '#e7b75a' : day.theme.sari2}" stroke="${INK}" stroke-width="3"/>`;
      s += `<path d="M ${x} ${top + 26} Q ${x + (i - 4) * 2} ${top + 8} ${x} ${top - 5}" stroke="${INK}" stroke-width="1.4" opacity=".38" fill="none"/>`;
    }
    for (let i = 0; i < 9; i++) {
      const x = 500 + (i - 4) * 30;
      const rot = (i - 4) * 4;
      s += `<ellipse cx="${x}" cy="${top + 28}" rx="29" ry="25" transform="rotate(${rot} ${x} ${top + 28})" fill="${i % 2 ? '#f0deb8' : '#dca550'}" stroke="${INK}" stroke-width="3.2"/>`;
      s += `<circle cx="${x}" cy="${top + 31}" r="4.5" fill="#a4382c" stroke="${INK}" stroke-width="1.3"/>`;
    }
    s += `<ellipse cx="500" cy="${top + 2}" rx="118" ry="16" fill="${day.theme.sari2}" stroke="${INK}" stroke-width="3.4"/>`
      + `<ellipse cx="500" cy="${top + 2}" rx="118" ry="16" fill="url(#pDots)"/>`
      + `<path d="M 386 ${top + 2} Q 500 ${top - 18} 614 ${top + 2}" fill="none" stroke="url(#gold)" stroke-width="3.2"/>`
      + `<path d="M 386 ${top + 2} Q 500 ${top + 22} 614 ${top + 2}" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".55"/>`
      + `<rect x="380" y="${base}" width="240" height="46" rx="4" fill="#752b22" stroke="${INK}" stroke-width="3.8"/>
         <rect x="386" y="${base + 6}" width="228" height="34" fill="url(#pChecks)" opacity=".8"/>
         <path d="M 382 ${base + 7} H 618 M 382 ${base + 39} H 618" stroke="url(#gold)" stroke-width="3.2"/>
         <path d="M 494 ${base + 23} L 500 ${base + 10} L 506 ${base + 23} L 500 ${base + 36} Z" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
         <circle cx="500" cy="${base + 23}" r="5" fill="#8c3227" stroke="${INK}" stroke-width="1.4"/>
         <circle cx="418" cy="${base + 23}" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="1.8"/>
         <circle cx="582" cy="${base + 23}" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="1.8"/>
         <path d="M 412 ${base + 23} h 12 M 576 ${base + 23} h 12" stroke="${INK}" stroke-width="1.8"/>`;
    return s + '</g>';
  }

  function armLayout(n) {
    if (n === 2) return [
      { ex: 104, ey: 524, hx: 110, hy: 608, sc: 0.92 }
    ];
    if (n === 4) return [
      { ex: 108, ey: 502, hx: 136, hy: 548, sc: 0.86 },
      { ex: 72, ey: 598, hx: 72, hy: 660, sc: 0.74 }
    ];
    if (n === 8) return [
      { ex: 120, ey: 392, hx: 166, hy: 354, sc: 0.8 },
      { ex: 121, ey: 470, hx: 160, hy: 448, sc: 0.78 },
      { ex: 106, ey: 558, hx: 148, hy: 574, sc: 0.76 },
      { ex: 74, ey: 634, hx: 84, hy: 688, sc: 0.68 }
    ];
    return [
      { ex: 123, ey: 382, hx: 174, hy: 334, sc: 0.74 },
      { ex: 125, ey: 442, hx: 176, hy: 402, sc: 0.72 },
      { ex: 117, ey: 516, hx: 164, hy: 502, sc: 0.72 },
      { ex: 101, ey: 600, hx: 146, hy: 618, sc: 0.68 },
      { ex: 73, ey: 650, hx: 82, hy: 692, sc: 0.62 }
    ];
  }

  function armSpecs(day) {
    const base = armLayout(day.arms);
    const perSide = base.length;
    const specs = [];
    for (let side = -1; side <= 1; side += 2) {
      base.forEach((b, i) => {
        const idx = (side === -1 ? 0 : perSide) + i;
        const name = day.attrs[idx] || 'none';
        let sc = b.sc;
        if (['trident', 'bow', 'arrow', 'sword', 'scimitar'].indexOf(name) >= 0) sc *= 0.9;
        if (name === 'abhaya') sc *= 0.92;
        specs.push({ s: side, ex: b.ex, ey: b.ey, hx: b.hx, hy: b.hy, attr: name, sc: sc });
      });
    }
    return specs;
  }

  function drawArm(spec, theme) {
    const p0 = { x: 500 + spec.s * 43, y: 438 };
    const p1 = { x: 500 + spec.s * spec.ex, y: spec.ey };
    const p2 = { x: 500 + spec.s * spec.hx, y: spec.hy };
    const d = `M ${f(p0.x)} ${f(p0.y)} Q ${f(p1.x)} ${f(p1.y)} ${f(p2.x)} ${f(p2.y)}`;
    const armlet = qpt(p0, p1, p2, 0.36);
    const wristA = qpt(p0, p1, p2, 0.8);
    const wristB = qpt(p0, p1, p2, 0.9);
    let s = `<path d="${d}" fill="none" stroke="${INK}" stroke-width="21.5" stroke-linecap="round"/>`
      + `<path d="${d}" fill="none" stroke="${theme.skin}" stroke-width="16" stroke-linecap="round"/>`
      + `<path d="${d}" fill="none" stroke="#fff2da" stroke-width="2" stroke-linecap="round" opacity=".2"/>`
      + `<circle cx="${f(armlet.x)}" cy="${f(armlet.y)}" r="9.2" fill="url(#gold)" stroke="${INK}" stroke-width="2.4"/>`
      + `<circle cx="${f(wristA.x)}" cy="${f(wristA.y)}" r="8.8" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>`
      + `<circle cx="${f(wristB.x)}" cy="${f(wristB.y)}" r="8.8" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/>`
      + `<circle cx="${f(p2.x)}" cy="${f(p2.y)}" r="10.8" fill="${theme.skin}" stroke="${INK}" stroke-width="3"/>`
      + `<path d="M ${f(p2.x - 4)} ${f(p2.y)} q 4 4 8 0" fill="none" stroke="${INK}" stroke-width="1.4" opacity=".55"/>`;
    if (spec.attr !== 'none' && spec.attr !== 'hold') {
      s += attr(spec.attr, p2.x, p2.y, spec.sc, 0);
    }
    return s;
  }

  function drawHairBack(day) {
    const hair = day.fierce ? '#15121b' : '#211814';
    let s = `<g>`;
    if (day.fierce) {
      const locks = [
        'M 455 296 Q 408 276 402 230 Q 432 252 452 264',
        'M 448 326 Q 398 324 380 286 Q 418 300 446 302',
        'M 454 358 Q 410 378 392 352 Q 424 356 450 342',
        'M 465 382 Q 436 420 416 400 Q 438 390 458 368',
        'M 545 296 Q 592 276 598 230 Q 568 252 548 264',
        'M 552 326 Q 602 324 620 286 Q 582 300 554 302',
        'M 546 358 Q 590 378 608 352 Q 576 356 550 342',
        'M 535 382 Q 564 420 584 400 Q 562 390 542 368'
      ];
      locks.forEach((d, i) => {
        s += `<path d="${d}" fill="${i % 2 ? '#1b1722' : hair}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
      });
      s += `<path d="M 408 240 Q 396 214 420 220 M 592 240 Q 604 214 580 220" fill="none" stroke="${hair}" stroke-width="7" stroke-linecap="round"/>`;
    }
    s += `<path d="M 442 334 C 428 282 450 245 500 243 C 550 245 572 282 558 334 C 569 376 553 402 538 399 L 462 399 C 447 402 431 376 442 334 Z" fill="${hair}" stroke="${INK}" stroke-width="3.8"/>`;
    if (day.fierce) {
      s += `<path d="M 446 286 Q 430 264 438 244 M 554 286 Q 570 264 562 244" fill="none" stroke="#8e3b2d" stroke-width="4" opacity=".65"/>`;
    } else {
      s += `<path d="M 443 344 Q 428 378 438 402 M 557 344 Q 572 378 562 402" fill="none" stroke="${hair}" stroke-width="9" stroke-linecap="round"/>`;
    }
    return s + '</g>';
  }

  function drawCrown(day) {
    const t = day.theme;
    return `<g>
      <path d="M 461 286 L 478 248 L 489 228 L 500 194 L 511 228 L 522 248 L 539 286 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M 466 284 L 440 264 Q 428 240 442 224 Q 458 242 470 266 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 534 284 L 560 264 Q 572 240 558 224 Q 542 242 530 266 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 482 276 L 490 246 M 518 276 L 510 246 M 500 276 V 212" stroke="${INK}" stroke-width="1.5" opacity=".5" fill="none"/>
      <path d="M 489 254 Q 500 242 511 254 M 481 272 Q 500 258 519 272" fill="none" stroke="#f2d792" stroke-width="1.8" opacity=".85"/>
      <circle cx="500" cy="228" r="5.8" fill="${t.sari}" stroke="${INK}" stroke-width="2"/>
      <circle cx="500" cy="194" r="8.5" fill="url(#gold)" stroke="${INK}" stroke-width="2.8"/>
      <path d="M 500 185 Q 489 174 504 165 Q 512 176 500 185" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
      <rect x="456" y="278" width="88" height="19" rx="8" fill="url(#gold)" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="473" cy="287.5" r="4.5" fill="${t.sari}" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="500" cy="287.5" r="5.8" fill="${t.haloFill}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="527" cy="287.5" r="4.5" fill="${t.sari}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M 465 282 H 535" stroke="#fae4ad" stroke-width="1.4" opacity=".7"/>
      <g fill="#c7953b" stroke="${INK}" stroke-width="1.3">
        <circle cx="441" cy="262" r="5"/><circle cx="442" cy="278" r="4"/><circle cx="559" cy="262" r="5"/><circle cx="558" cy="278" r="4"/>
      </g>
    </g>`;
  }

  function drawFace(day) {
    const t = day.theme;
    const skin = t.skin;
    const fierce = day.fierce;
    const browY = 314;
    return `<g>
      <ellipse cx="459" cy="334" rx="8.5" ry="15" fill="${skin}" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="541" cy="334" rx="8.5" ry="15" fill="${skin}" stroke="${INK}" stroke-width="3"/>
      <g>
        <path d="M 452 346 Q 435 344 438 330 Q 445 334 452 334 Z" fill="#d59a3b" stroke="${INK}" stroke-width="2.4"/>
        <path d="M 455 346 Q 446 364 454 372" fill="none" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="454" cy="374" r="5.2" fill="#f1d58e" stroke="${INK}" stroke-width="1.5"/>
        <path d="M 548 346 Q 565 344 562 330 Q 555 334 548 334 Z" fill="#d59a3b" stroke="${INK}" stroke-width="2.4"/>
        <path d="M 545 346 Q 554 364 546 372" fill="none" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="546" cy="374" r="5.2" fill="#f1d58e" stroke="${INK}" stroke-width="1.5"/>
      </g>
      <ellipse cx="500" cy="334" rx="40" ry="50" fill="${skin}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 463 320 Q 471 287 500 286 Q 529 287 537 320 Q 526 299 500 297 Q 474 299 463 320 Z" fill="${day.fierce ? '#17131b' : '#241915'}"/>
      <path d="M 472 ${browY} Q 484 ${browY - (fierce ? 9 : 6)} 494 ${browY} M 506 ${browY} Q 516 ${browY - (fierce ? 9 : 6)} 528 ${browY}" fill="none" stroke="${INK}" stroke-width="${fierce ? 3.4 : 2.5}" stroke-linecap="round"/>
      <path d="M 473 330 Q 484 323 495 330 Q 484 336 473 330 Z" fill="#f4e7ce" stroke="${INK}" stroke-width="2.4"/>
      <path d="M 505 330 Q 516 323 527 330 Q 516 336 505 330 Z" fill="#f4e7ce" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="485" cy="330" r="4.1" fill="${fierce ? '#8b2d21' : '#33201a'}"/><circle cx="515" cy="330" r="4.1" fill="${fierce ? '#8b2d21' : '#33201a'}"/>
      <circle cx="484" cy="329" r="1.2" fill="#fff3da"/><circle cx="514" cy="329" r="1.2" fill="#fff3da"/>
      <path d="M 500 320 Q 496 341 493 350 Q 499 355 506 350" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="492" cy="351" r="4" fill="none" stroke="url(#gold)" stroke-width="2.2"/><circle cx="493" cy="353" r="1.5" fill="#b4382b"/>
      <path d="M 487 362 Q 496 358 500 361 Q 505 358 514 362 Q 506 370 500 368 Q 494 370 487 362 Z" fill="${fierce ? '#71383a' : '#a84c48'}" stroke="${INK}" stroke-width="2"/>
      <path d="M 500 368 Q 500 373 496 375" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
      ${day.thirdEye
        ? `<path d="M 492 306 Q 500 297 508 306 Q 500 312 492 306 Z" fill="#f2e4c8" stroke="${INK}" stroke-width="2.2"/><circle cx="500" cy="305.5" r="3.1" fill="${fierce ? '#8b2d21' : '#33201a'}"/>`
        : `<path d="M 500 299 Q 505 306 500 312 Q 495 306 500 299 Z" fill="#a4382c" stroke="${INK}" stroke-width="1.4"/>`}
      ${fierce ? `<path d="M 488 340 Q 495 345 500 341 Q 505 345 512 340" fill="none" stroke="#d8c5bb" stroke-width="1.2" opacity=".5"/>` : ''}
    </g>`;
  }

  function clothPattern(day) {
    const arr = ['pDots', 'pLattice', 'pChecks'];
    return arr[(day.n - 1) % 3];
  }

  function drawNeckAndBeads(day) {
    const t = day.theme;
    return `<g>
      <path d="M 484 371 L 484 413 Q 500 428 516 413 L 516 371 Z" fill="${t.skin}" stroke="${INK}" stroke-width="3.1"/>
      <path d="M 487 396 Q 500 404 513 396 M 487 405 Q 500 413 513 405" fill="none" stroke="${INK}" stroke-width="1.3" opacity=".35"/>
      <path d="M 470 417 Q 500 437 530 417" fill="none" stroke="${INK}" stroke-width="6.5"/>
      <path d="M 470 417 Q 500 437 530 417" fill="none" stroke="url(#gold)" stroke-width="3.6"/>
      <path d="M 462 430 Q 500 464 538 430" fill="none" stroke="${INK}" stroke-width="6.5"/>
      <path d="M 462 430 Q 500 464 538 430" fill="none" stroke="url(#gold)" stroke-width="3.8"/>
      ${[-24, -12, 0, 12, 24].map((dx, i) => `<circle cx="${500 + dx}" cy="${449 - Math.abs(dx) * 0.28}" r="${i === 2 ? 5.5 : 4.2}" fill="${i % 2 ? '#a4382c' : '#1f5c58'}" stroke="${INK}" stroke-width="1.5"/>`).join('')}
      <path d="M 477 453 Q 500 486 523 453" fill="none" stroke="${INK}" stroke-width="6"/>
      <path d="M 477 453 Q 500 486 523 453" fill="none" stroke="url(#gold)" stroke-width="3.4"/>
      <circle cx="500" cy="491" r="10" fill="url(#gold)" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="500" cy="491" r="4.2" fill="#a4382c"/>
      <path d="M 500 502 l -6 9 l 6 12 l 6 -12 Z" fill="url(#gold)" stroke="${INK}" stroke-width="1.7"/>
    </g>`;
  }

  function drawGarland(day) {
    const t = day.theme;
    let s = `<g>`;
    for (let side = -1; side <= 1; side += 2) {
      const x0 = 500 + side * 46, x1 = 500 + side * 32;
      const d = `M ${x0} 446 Q ${500 + side * 76} 560 ${x1} 690`;
      s += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.4" opacity=".8"/>`;
      for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * (500 + side * 76) + u * u * x1;
        const y = (1 - u) * (1 - u) * 446 + 2 * (1 - u) * u * 560 + u * u * 690;
        const isMarigold = i % 3 !== 0;
        s += `<circle cx="${f(x)}" cy="${f(y)}" r="${isMarigold ? 7.2 : 6}" fill="${isMarigold ? (i % 2 ? '#e2a037' : '#d78b2e') : '#f0e1c6'}" stroke="${INK}" stroke-width="1.9"/>`
          + `<circle cx="${f(x - 1.5)}" cy="${f(y - 1.5)}" r="2" fill="${isMarigold ? '#f4d487' : '#b98f53'}" opacity=".85"/>`;
      }
    }
    return s + '</g>';
  }

  function drawChild(day) {
    const t = day.theme;
    const heads = [
      [482, 618, 12.5], [500, 608, 13.5], [518, 618, 12.5],
      [474, 640, 12.5], [500, 632, 14], [526, 640, 12.5]
    ];
    let s = `<g>
      <path d="M 452 686 Q 500 650 548 686 L 556 744 Q 500 770 444 744 Z" fill="#dca43d" stroke="${INK}" stroke-width="3.5"/>
      <path d="M 452 686 Q 500 650 548 686 L 556 744 Q 500 770 444 744 Z" fill="url(#pDots)"/>
      <path d="M 446 734 Q 500 762 554 734 L 556 746 Q 500 774 444 746 Z" fill="${t.blouse}" stroke="${INK}" stroke-width="2.8"/>
      <path d="M 446 734 Q 500 762 554 734" fill="none" stroke="url(#gold)" stroke-width="4"/>`;
    heads.forEach(([x, y, r], i) => {
      s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${t.skin}" stroke="${INK}" stroke-width="2.6"/>
        <path d="M ${x - r + 2} ${y - 3} Q ${x - 4} ${y - r - 5} ${x} ${y - r - 1} Q ${x + 5} ${y - r - 5} ${x + r - 2} ${y - 3} Q ${x} ${y - r + 3} ${x - r + 2} ${y - 3} Z" fill="#231915" stroke="${INK}" stroke-width="1.5"/>
        <path d="M ${x - 8} ${y - 2} Q ${x - 4} ${y - 8} ${x - 1} ${y - 3} Q ${x + 4} ${y - 8} ${x + 8} ${y - 2}" fill="none" stroke="url(#gold)" stroke-width="3"/>
        <circle cx="${x - 3.5}" cy="${y}" r="1.4" fill="${INK}"/><circle cx="${x + 3.5}" cy="${y}" r="1.4" fill="${INK}"/>
        <path d="M ${x - 2} ${y + 5} Q ${x} ${y + 7} ${x + 2} ${y + 5}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
    });
    s += `<path d="M 500 656 L 500 600" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M 500 656 L 500 600" stroke="url(#gold)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 500 600 L 490 584 L 500 590 L 510 584 Z" fill="#e5dfd1" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="470" cy="716" rx="11" ry="8" fill="${t.skin}" stroke="${INK}" stroke-width="2.2"/><ellipse cx="530" cy="716" rx="11" ry="8" fill="${t.skin}" stroke="${INK}" stroke-width="2.2"/>
    </g>`;
    return s;
  }

  function drawFigure(day) {
    const t = day.theme;
    daySkinAbhaya = t.skin;
    const pat = clothPattern(day);
    let s = '<g>';
    const specs = armSpecs(day);
    specs.forEach((sp) => { s += drawArm(sp, t); });

    if (day.stand) {
      s += `<g>
        <ellipse cx="475" cy="922" rx="25" ry="12" fill="${t.skin}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="525" cy="922" rx="25" ry="12" fill="${t.skin}" stroke="${INK}" stroke-width="3"/>
        <path d="M 452 917 Q 475 927 498 917 M 502 917 Q 525 927 548 917" fill="none" stroke="url(#gold)" stroke-width="4"/>
        <g fill="${t.skin}" stroke="${INK}" stroke-width="1.9"><circle cx="460" cy="919" r="5"/><circle cx="469" cy="914" r="5"/><circle cx="479" cy="911" r="5"/><circle cx="489" cy="912" r="4.5"/>
        <circle cx="511" cy="912" r="4.5"/><circle cx="521" cy="911" r="5"/><circle cx="531" cy="914" r="5"/><circle cx="540" cy="919" r="5"/></g>
      </g>`;
    }

    // Sari skirt: standing or seated.
    if (day.stand) {
      s += `<path d="M 458 566 Q 500 584 542 566 C 560 668 574 808 580 902 Q 500 926 420 902 C 426 808 440 668 458 566 Z" fill="${t.sari}" stroke="${INK}" stroke-width="3.8"/>
        <path d="M 458 566 Q 500 584 542 566 C 560 668 574 808 580 902 Q 500 926 420 902 C 426 808 440 668 458 566 Z" fill="url(#${pat})"/>
        <path d="M 480 590 C 468 688 453 806 444 908 M 492 594 C 488 708 482 824 480 918 M 508 594 C 512 708 518 824 520 918 M 520 590 C 532 688 547 806 556 908" fill="none" stroke="${INK}" stroke-width="1.7" opacity=".36"/>
        <path d="M 420 902 Q 500 926 580 902 L 580 919 Q 500 946 420 919 Z" fill="${t.sari2}" stroke="${INK}" stroke-width="3.2"/>
        <path d="M 420 902 Q 500 926 580 902 L 580 919 Q 500 946 420 919 Z" fill="url(#pChecks)"/>
        <path d="M 422 909 Q 500 934 578 909 M 420 919 Q 500 946 580 919" fill="none" stroke="url(#gold)" stroke-width="3.2"/>`;
    } else {
      s += `<path d="M 456 566 Q 500 584 544 566 C 566 655 586 770 602 862 Q 500 892 398 862 C 414 770 434 655 456 566 Z" fill="${t.sari}" stroke="${INK}" stroke-width="3.8"/>
        <path d="M 456 566 Q 500 584 544 566 C 566 655 586 770 602 862 Q 500 892 398 862 C 414 770 434 655 456 566 Z" fill="url(#${pat})"/>
        <path d="M 479 592 C 462 674 438 788 424 864 M 492 596 C 486 698 478 808 476 878 M 508 596 C 514 698 522 808 524 878 M 521 592 C 538 674 562 788 576 864" fill="none" stroke="${INK}" stroke-width="1.7" opacity=".36"/>
        <path d="M 398 862 Q 500 892 602 862 L 600 878 Q 500 908 400 878 Z" fill="${t.sari2}" stroke="${INK}" stroke-width="3.2"/>
        <path d="M 398 862 Q 500 892 602 862 L 600 878 Q 500 908 400 878 Z" fill="url(#pChecks)"/>
        <path d="M 401 870 Q 500 900 599 870 M 400 878 Q 500 908 600 878" fill="none" stroke="url(#gold)" stroke-width="3.2"/>`;
    }

    // Blouse, midriff and pallu.
    s += `<path d="M 454 420 Q 500 401 546 420 L 540 484 Q 500 498 460 484 Z" fill="${t.blouse}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 454 420 Q 500 401 546 420 L 540 484 Q 500 498 460 484 Z" fill="url(#${pat})" opacity=".75"/>
      <path d="M 474 419 Q 500 468 526 419 L 514 406 Q 500 420 486 406 Z" fill="${t.skin}" stroke="${INK}" stroke-width="3.1"/>
      <path d="M 460 484 Q 500 496 540 484 L 538 558 L 462 558 Z" fill="${t.skin}" stroke="${INK}" stroke-width="3.3"/>
      <path d="M 494 534 Q 500 541 506 534" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".65"/>
      <path d="M 548 416 C 528 462 497 520 452 566 L 474 582 C 521 533 552 478 570 430 Z" fill="${t.sari}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M 548 416 C 528 462 497 520 452 566 L 474 582 C 521 533 552 478 570 430 Z" fill="url(#${pat})"/>
      ${gstroke('M 546 418 C 526 464 496 520 455 564', 2.8)}
      ${gstroke('M 570 431 C 552 478 521 533 476 580', 2.8)}
      <path d="M 460 454 Q 470 452 478 458 M 510 476 Q 520 474 528 480" fill="none" stroke="#f0cf83" stroke-width="2.1" opacity=".75"/>
      <path d="M 456 552 Q 500 568 544 552 L 546 570 Q 500 588 454 570 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.1"/>
      <circle cx="477" cy="569" r="4.7" fill="#a4382c" stroke="${INK}" stroke-width="1.6"/><circle cx="500" cy="574" r="5.6" fill="#1f5c58" stroke="${INK}" stroke-width="1.6"/><circle cx="523" cy="569" r="4.7" fill="#a4382c" stroke="${INK}" stroke-width="1.6"/>
      <path d="M 464 580 q -3 8 0 14 q 3 -6 0 -14 M 500 586 q -4 9 0 17 q 4 -8 0 -17 M 536 580 q -3 8 0 14 q 3 -6 0 -14" fill="#c28f32" stroke="${INK}" stroke-width="1.5"/>`;

    if (day.child) s += drawChild(day);
    s += drawNeckAndBeads(day);
    s += drawHairBack(day);
    s += drawCrown(day);
    s += drawFace(day);
    s += drawGarland(day);
    return s + '</g>';
  }

  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawStars(seed, count, yMin, yMax) {
    const r = rng(seed);
    let s = '<g>';
    for (let i = 0; i < count; i++) {
      const x = 128 + r() * 744;
      const y = yMin + r() * (yMax - yMin);
      if (x > 350 && x < 650 && y > 190) continue;
      const rad = 1.3 + r() * 2.1;
      const big = r() > 0.82;
      const dur = (2.2 + r() * 2.8).toFixed(2);
      const del = (r() * 3).toFixed(2);
      if (big) {
        const p = sparkPath(x, y, 6 + r() * 4);
        s += `<path d="${p}" class="twinkle" style="--dur:${dur}s;--delay:${del}s" fill="#f7e7b8" opacity=".9"/>`;
      } else {
        s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" class="twinkle" style="--dur:${dur}s;--delay:${del}s" fill="#f6e7bd" opacity=".85"/>`;
      }
    }
    return s + '</g>';
  }

  function bull(type) {
    const white = type === 'nandi';
    const body = white ? '#e9dfcb' : '#d6d1c9';
    const shade = white ? '#cbbfa6' : '#b1aaa0';
    const muzzle = white ? '#e9b9a3' : '#c9b3a8';
    const horn = white ? 'url(#gold)' : '#cfc4ac';
    return `
      <ellipse cx="-6" cy="-4" rx="130" ry="13" fill="#1a100d" opacity=".3"/>
      <path d="M -106 -72 Q -138 -56 -128 -22 Q -124 -12 -114 -18" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
      <path d="M -106 -72 Q -138 -56 -128 -22" fill="none" stroke="${body}" stroke-width="5" stroke-linecap="round"/>
      <path d="M -126 -26 Q -136 -6 -122 -2 Q -112 -8 -116 -24 Z" fill="#3d2c22" stroke="${INK}" stroke-width="2.4"/>
      <path d="M -70 -44 L -72 -6 L -48 -6 L -46 -42 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -18 -42 L -20 -6 L 6 -6 L 4 -40 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="-34" cy="-68" rx="86" ry="42" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="-84" cy="-54" rx="38" ry="36" fill="${shade}" stroke="${INK}" stroke-width="3.2"/>
      <path d="M -72 -44 Q -60 -20 -42 -18 Q -22 -22 -8 -42" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".5"/>
      <path d="M 34 -84 Q 62 -102 100 -100 L 116 -58 Q 90 -32 46 -42 Z" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M 20 -52 Q 46 -8 48 -4 L 70 -4 Q 62 -28 48 -54 Z" fill="${body}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 56 -42 Q 64 -20 62 -6 L 86 -6 Q 80 -24 76 -44 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="38" cy="-86" rx="44" ry="22" fill="${body}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="112" cy="-102" rx="37" ry="42" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="136" cy="-82" rx="25" ry="22" fill="${muzzle}" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="98" cy="-122" rx="10" ry="17" fill="${shade}" stroke="${INK}" stroke-width="2.8"/>
      <path d="M 106 -136 Q 82 -166 94 -182 Q 112 -166 122 -140" fill="${horn}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 124 -140 Q 146 -168 136 -184 Q 156 -170 142 -136" fill="${horn}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 100 -124 Q 84 -140 86 -150" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="123" cy="-108" r="5.8" fill="${INK}"/><circle cx="121.5" cy="-110" r="1.8" fill="#fff3da"/>
      <path d="M 128 -116 Q 138 -120 146 -114" fill="none" stroke="${INK}" stroke-width="2.3"/>
      <ellipse cx="146" cy="-80" rx="5.8" ry="4.4" fill="#5a3a34" stroke="${INK}" stroke-width="1.8"/>
      <path d="M 122 -128 L 132 -118 L 122 -110" fill="none" stroke="url(#gold)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 152 -70 Q 160 -58 154 -46" fill="none" stroke="${INK}" stroke-width="2" opacity=".55"/>
      <path d="M 52 -94 C 78 -118 104 -128 116 -126 M 54 -78 C 78 -100 102 -110 112 -116" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".5"/>
      <g>
        <path d="M 62 -86 Q 56 -54 66 -40" fill="none" stroke="#a4382c" stroke-width="2.6"/>
        <circle cx="66" cy="-38" r="9" fill="url(#gold)" stroke="${INK}" stroke-width="2.4"/><circle cx="66" cy="-38" r="3" fill="#8d3227"/>
        <path d="M 66 -29 l -4 10 l 8 0 Z" fill="#a4382c" stroke="${INK}" stroke-width="1.3"/>
      </g>
      <path d="M -56 -106 Q -28 -114 2 -106 L 14 -60 Q -20 -44 -58 -56 Z" fill="#a4382c" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -56 -106 Q -28 -114 2 -106 L 14 -60 Q -20 -44 -58 -56 Z" fill="url(#pChecks)"/>
      <path d="M -58 -56 Q -20 -44 14 -60 M -56 -100 Q -28 -108 2 -100" fill="none" stroke="url(#gold)" stroke-width="3.6"/>
      <path d="M -50 -52 l -2 12 M -30 -48 l 0 13 M -8 -50 l 2 13 M 10 -56 l 4 12" stroke="url(#gold)" stroke-width="3.2"/>
    `;
  }

  function bigCat(kind) {
    const tiger = kind === 'tiger';
    const body = tiger ? '#d08732' : '#d3a041';
    const shade = tiger ? '#a96124' : '#ab7a2b';
    const stripe = tiger ? '#2a1f1a' : '#8d5f20';
    let stripes = '';
    if (tiger) {
      const arr = [
        'M -96 -88 L -84 -58 M -76 -104 L -68 -64 M -52 -108 L -50 -72 M -26 -108 L -26 -80 M 0 -106 L -4 -76 M 26 -102 L 20 -76',
        'M -92 -52 L -74 -34 M -62 -50 L -50 -36 M -26 -48 L -26 -36 M 2 -50 L 4 -34'
      ];
      arr.forEach(d => { stripes += `<path d="${d}" fill="none" stroke="${stripe}" stroke-width="6" stroke-linecap="round"/>`; });
    }
    const mane = tiger ? '' : `
      <g fill="${shade}" stroke="${INK}" stroke-width="3">
        ${Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return `<circle cx="${f(108 + Math.cos(a) * 30)}" cy="${f(-88 + Math.sin(a) * 30)}" r="20"/>`;
        }).join('')}
      </g>`;
    return `
      <ellipse cx="0" cy="-4" rx="132" ry="13" fill="#1a100d" opacity=".3"/>
      <path d="M -100 -74 Q -142 -92 -136 -48 Q -132 -28 -114 -24" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      <path d="M -100 -74 Q -142 -92 -136 -48 Q -132 -28 -114 -24" fill="none" stroke="${body}" stroke-width="6" stroke-linecap="round"/>
      <path d="M -116 -30 Q -124 -6 -106 -6 Q -94 -12 -100 -28 Z" fill="${stripe}" stroke="${INK}" stroke-width="2.6"/>
      <path d="M -76 -48 L -78 -8 L -50 -8 L -50 -44 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -8 -44 L -10 -8 L 18 -8 L 16 -42 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 30 -46 L 36 -8 L 62 -8 L 54 -44 Z" fill="${body}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 58 -50 L 84 -10 L 102 -14 L 82 -54 Z" fill="${body}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="-26" cy="-70" rx="88" ry="40" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      ${stripes}
      <ellipse cx="-82" cy="-58" rx="34" ry="34" fill="${shade}" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="-2" cy="-70" rx="34" ry="23" fill="${shade}" opacity=".55"/>
      <path d="M 30 -84 Q 54 -110 88 -100 L 98 -58 Q 72 -34 42 -42 Z" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      ${mane}
      <circle cx="74" cy="-118" r="13" fill="${body}" stroke="${INK}" stroke-width="3"/>
      <path d="M 64 -126 Q 74 -138 84 -126 Q 74 -130 64 -126 Z" fill="${stripe}" stroke="${INK}" stroke-width="2"/>
      <circle cx="108" cy="-88" r="36" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="130" cy="-72" rx="23" ry="19" fill="#f0ddbd" stroke="${INK}" stroke-width="3.1"/>
      <path d="M 124 -62 Q 130 -58 136 -62" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 140 -82 Q 152 -78 148 -68 Q 140 -66 136 -74 Z" fill="#8d3a33" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 98 -108 Q 108 -116 120 -108 M 100 -118 Q 109 -124 120 -116" fill="none" stroke="${stripe}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="117" cy="-97" r="5.6" fill="#2d2119"/><circle cx="115.6" cy="-99" r="1.7" fill="#fff3da"/>
      <path d="M 122 -88 L 140 -84 M 122 -84 L 139 -76 M 120 -80 L 135 -68" stroke="${INK}" stroke-width="1.4" opacity=".65"/>
      <path d="M 118 -114 Q 132 -120 144 -112" fill="none" stroke="url(#gold)" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M 132 -102 q -8 6 -2 14" fill="none" stroke="#a4382c" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="133" cy="-86" r="4.4" fill="url(#gold)" stroke="${INK}" stroke-width="1.8"/>
      <path d="M -46 -104 Q -20 -112 6 -104 L 20 -58 Q -14 -40 -54 -56 Z" fill="#1f5c58" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -46 -104 Q -20 -112 6 -104 L 20 -58 Q -14 -40 -54 -56 Z" fill="url(#pDots)"/>
      <path d="M -54 -56 Q -14 -40 20 -58 M -46 -98 Q -20 -106 6 -98" fill="none" stroke="url(#gold)" stroke-width="3.6"/>
      <path d="M -44 -52 l -2 12 M -22 -46 l 0 13 M 2 -50 l 2 13 M 18 -58 l 4 11" stroke="url(#gold)" stroke-width="3"/>
    `;
  }

  function donkey() {
    const body = '#8f857c', shade = '#6f665e', dark = '#3a302a';
    return `
      <ellipse cx="0" cy="-4" rx="126" ry="13" fill="#1a100d" opacity=".3"/>
      <path d="M -92 -70 Q -130 -64 -132 -26" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
      <path d="M -92 -70 Q -130 -64 -132 -26" fill="none" stroke="${body}" stroke-width="5" stroke-linecap="round"/>
      <path d="M -132 -26 Q -140 -8 -128 -6 Q -118 -12 -122 -26 Z" fill="${dark}" stroke="${INK}" stroke-width="2.4"/>
      <path d="M -70 -44 L -72 -7 L -47 -7 L -46 -42 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -16 -42 L -18 -7 L 8 -7 L 6 -40 Z" fill="${shade}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="-30" cy="-66" rx="80" ry="38" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="-78" cy="-54" rx="30" ry="30" fill="${shade}" stroke="${INK}" stroke-width="3"/>
      <path d="M 28 -82 Q 52 -108 86 -98 L 96 -58 Q 72 -34 42 -42 Z" fill="${body}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M 30 -46 L 34 -8 L 58 -8 L 52 -44 Z" fill="${body}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 58 -50 L 80 -10 L 98 -14 L 80 -54 Z" fill="${body}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 54 -96 L 70 -88 L 66 -70 L 48 -74 Z" fill="${dark}" stroke="${INK}" stroke-width="3"/>
      <path d="M 86 -108 L 108 -146 L 120 -140 L 108 -94 Z" fill="${body}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M 94 -110 L 108 -140" stroke="#e3b5aa" stroke-width="5" stroke-linecap="round"/>
      <path d="M 114 -100 L 142 -132 L 150 -124 L 128 -84 Z" fill="${body}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M 123 -98 L 140 -123" stroke="#e3b5aa" stroke-width="5" stroke-linecap="round"/>
      <path d="M 88 -112 Q 108 -122 128 -90 L 134 -62 Q 112 -42 88 -58 Z" fill="${body}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <ellipse cx="138" cy="-66" rx="24" ry="18" fill="#b7aaa0" stroke="${INK}" stroke-width="3.1"/>
      <ellipse cx="152" cy="-64" rx="4.6" ry="3.6" fill="${dark}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M 128 -56 Q 135 -50 144 -54" fill="none" stroke="${INK}" stroke-width="2"/>
      <circle cx="113" cy="-94" r="5.4" fill="${INK}"/><circle cx="111.6" cy="-96" r="1.7" fill="#fff3da"/>
      <path d="M 104 -80 Q 116 -76 128 -82" fill="none" stroke="url(#gold)" stroke-width="4" stroke-linecap="round"/>
      <path d="M 118 -116 L 124 -102 L 116 -94" fill="none" stroke="url(#gold)" stroke-width="4" stroke-linecap="round"/>
      <path d="M 84 -130 Q 88 -112 82 -98 M 90 -128 Q 96 -112 90 -98" fill="none" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 42 -102 Q 68 -120 92 -114 M 44 -86 Q 66 -100 86 -98" fill="none" stroke="#a4382c" stroke-width="2.4"/>
      <circle cx="52" cy="-102" r="7.5" fill="url(#gold)" stroke="${INK}" stroke-width="2.2"/><circle cx="52" cy="-102" r="2.6" fill="#8d3227"/>
      <path d="M -50 -102 Q -24 -110 4 -102 L 16 -58 Q -16 -42 -54 -56 Z" fill="#742b32" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -50 -102 Q -24 -110 4 -102 L 16 -58 Q -16 -42 -54 -56 Z" fill="url(#pDots)"/>
      <path d="M -54 -56 Q -16 -42 16 -58 M -50 -96 Q -24 -104 4 -96" fill="none" stroke="url(#gold)" stroke-width="3.6"/>
      <path d="M -46 -52 l -2 12 M -24 -47 l 0 13 M 0 -48 l 2 13 M 14 -56 l 4 11" stroke="url(#gold)" stroke-width="3"/>
    `;
  }

  function vahanaArt(day) {
    const k = day.vahanaKey;
    if (k === 'none' || k === 'lotus') return '';
    let body = '';
    if (k === 'nandi' || k === 'ox') body = bull(k);
    else if (k === 'tiger' || k === 'lion') body = bigCat(k);
    else if (k === 'donkey') body = donkey();
    if (!body) return '';
    const scale = 0.78;
    return `<g transform="translate(500 1084) scale(${scale})"><g class="vahana-breathe">${body}</g></g>`;
  }

  function miniElephant() {
    return `<g>
      <ellipse cx="0" cy="28" rx="34" ry="6" fill="#1a100d" opacity=".3"/>
      <rect x="-20" y="6" width="9" height="24" rx="3" fill="#b08b4a" stroke="${INK}" stroke-width="2.2"/>
      <rect x="4" y="6" width="9" height="24" rx="3" fill="#a17e42" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="-2" cy="0" rx="27" ry="20" fill="#c69a4c" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="22" cy="-6" r="15" fill="#c69a4c" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 33 2 Q 44 14 40 28" fill="none" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/><path d="M 33 2 Q 44 14 40 28" fill="none" stroke="#c69a4c" stroke-width="4" stroke-linecap="round"/>
      <path d="M 20 -18 Q 6 -24 4 -4 Q 8 8 20 4 Z" fill="#d8b26a" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 33 4 Q 40 8 42 2" fill="none" stroke="#f2e6ce" stroke-width="3" stroke-linecap="round"/>
      <circle cx="26" cy="-9" r="2.2" fill="${INK}"/>
      <path d="M -26 0 Q -36 -4 -34 8" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M -6 -18 Q 0 -32 8 -18 Z" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
      <path d="M -2 20 l 0 10 M 12 20 l 0 10" stroke="#f1d58e" stroke-width="2.4"/>
    </g>`;
  }

  function miniHorse() {
    return `<g>
      <ellipse cx="0" cy="28" rx="34" ry="6" fill="#1a100d" opacity=".3"/>
      <path d="M -22 4 L -26 30 M 12 4 L 18 30 M -6 4 L -6 30 M 24 0 L 28 28" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M -22 4 L -26 30 M 12 4 L 18 30 M -6 4 L -6 30 M 24 0 L 28 28" fill="none" stroke="#e5d8bd" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="26" ry="17" fill="#e5d8bd" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 14 -8 Q 24 -30 36 -40 L 46 -34 Q 36 -20 30 -2 Z" fill="#e5d8bd" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 34 -42 Q 44 -52 52 -42 L 54 -28 Q 44 -20 36 -28 Z" fill="#e5d8bd" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 38 -42 L 36 -52 L 42 -44 M 46 -44 L 50 -52 L 50 -42" fill="#e5d8bd" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 30 -38 Q 20 -30 18 -10" fill="none" stroke="#7c4b2a" stroke-width="5" stroke-linecap="round"/>
      <path d="M -24 -4 Q -36 -8 -34 8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="44" cy="-36" r="2.2" fill="${INK}"/>
      <path d="M 38 -24 Q 44 -22 48 -26" fill="none" stroke="url(#gold)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M -14 -12 Q 4 -20 18 -10 L 16 6 Q 0 2 -14 2 Z" fill="#a4382c" stroke="${INK}" stroke-width="2.2"/>
      <path d="M 16 -8 l 0 -10" stroke="url(#gold)" stroke-width="2.6"/>
    </g>`;
  }

  function veena() {
    return `<g transform="rotate(-18)">
      <ellipse cx="-22" cy="20" rx="22" ry="20" fill="#c48d3a" stroke="${INK}" stroke-width="3"/>
      <circle cx="-22" cy="20" r="9" fill="#8d3227" stroke="${INK}" stroke-width="2"/>
      <path d="M -8 8 L 56 -58 L 66 -48 L 0 20 Z" fill="#b57c33" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M -4 14 L 58 -48" stroke="#f1d58e" stroke-width="1.2"/>
      <path d="M -8 0 L 44 -60 Q 56 -72 64 -58 Q 52 -48 40 -44 Z" fill="#c48d3a" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="58" cy="-58" r="6" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
      <path d="M 10 -10 l 8 8 M 20 -20 l 8 8 M 30 -30 l 8 8" stroke="#f1d58e" stroke-width="1.4"/>
    </g>`;
  }

  function palmBook() {
    return `<g transform="rotate(8)">
      <rect x="-38" y="-28" width="76" height="16" rx="3" fill="#c49a51" stroke="${INK}" stroke-width="2.8"/>
      <rect x="-42" y="-12" width="82" height="16" rx="3" fill="#d7b06a" stroke="${INK}" stroke-width="2.8"/>
      <rect x="-38" y="4" width="78" height="16" rx="3" fill="#c9a058" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-31" cy="-6" r="3" fill="#8d3227" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="-31" cy="11" r="3" fill="#1f5c58" stroke="${INK}" stroke-width="1.2"/>
      <path d="M -22 -20 H 30 M -26 -4 H 32 M -22 12 H 30" stroke="#5a3b23" stroke-width="1.8" stroke-dasharray="2 4"/>
      <path d="M -38 20 Q 0 26 40 20" fill="none" stroke="url(#gold)" stroke-width="3.4"/>
    </g>`;
  }

  function drawEmblems(day) {
    let s = '<g>';
    const ring = (x, y) => `<circle cx="${x}" cy="${y}" r="47" fill="none" stroke="url(#gold)" stroke-width="2.2" stroke-dasharray="2 7" opacity=".75"/>`;
    if (day.n === 6) {
      s += ring(200, 992) + ring(800, 992)
        + `<g transform="translate(200 1000) scale(0.82)">${veena()}</g>`
        + `<g transform="translate(800 1000) scale(0.82)">${palmBook()}</g>`;
    } else if (day.n === 9) {
      s += ring(200, 990) + ring(800, 990)
        + `<g transform="translate(198 1002) scale(0.88)">${miniElephant()}</g>`
        + `<g transform="translate(802 1002) scale(0.88)">${miniHorse()}</g>`;
    } else {
      const map = {
        1: ['trident', 'lotus'], 2: ['rosary', 'kamandalu'], 3: ['bell', 'lotus'],
        4: ['honey', 'chakra'], 5: ['lotus', 'lotus'], 7: ['vajra', 'cup'], 8: ['damaru', 'lotus']
      };
      const pair = map[day.n];
      if (pair) {
        s += ring(200, 984) + ring(800, 984)
          + attr(pair[0], 200, 1012, pair[0] === 'lotus' ? 0.68 : 0.62, 0)
          + attr(pair[1], 800, 1012, pair[1] === 'lotus' ? 0.68 : 0.62, 0);
      }
    }
    return s + '</g>';
  }

  function drawRug(day) {
    if (day.stand) return '';
    const t = day.theme;
    return `<g>
      <path d="M 262 986 L 738 986 L 856 1092 L 144 1092 Z" fill="#782c24" stroke="${INK}" stroke-width="4"/>
      <path d="M 262 986 L 738 986 L 856 1092 L 144 1092 Z" fill="url(#rug)"/>
      <path d="M 278 996 L 722 996 L 824 1082 L 176 1082 Z" fill="none" stroke="url(#gold)" stroke-width="3.2"/>
      <path d="M 288 1002 L 712 1002 L 808 1076 L 192 1076 Z" fill="none" stroke="#f1d796" stroke-width="1.3" stroke-dasharray="3 6"/>
      <path d="M 500 1003 L 528 1040 L 500 1078 L 472 1040 Z" fill="${t.haloCore}" stroke="url(#gold)" stroke-width="2.6" opacity=".9"/>
      <path d="M 500 1015 L 516 1040 L 500 1066 L 484 1040 Z" fill="none" stroke="#f1d796" stroke-width="1.5"/>
      <g stroke="url(#gold)" stroke-width="3" stroke-linecap="round">
        ${Array.from({ length: 24 }, (_, i) => {
          const x = 158 + i * 30;
          return `<path d="M ${x} 1092 l ${i % 2 ? 2 : -2} 8"/>`;
        }).join('')}
      </g>
    </g>`;
  }

  function lotusPond(x, y, s, flip) {
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <ellipse cx="0" cy="0" rx="62" ry="16" fill="#2d6a63" stroke="${INK}" stroke-width="2.8"/>
      <path d="M 0 0 L 54 -8" stroke="${INK}" stroke-width="2.2"/>
      <path d="M -42 4 Q -30 -20 -4 -12 Q 10 -32 34 -14 Q 50 -10 44 4 Z" fill="#3d7b5c" stroke="${INK}" stroke-width="2.6"/>
      ${lotusFlower(6, -34, 0.55, '#e2a7a2', '#f2daa0')}
      <path d="M -70 12 Q -40 22 -10 14 M 14 16 Q 42 24 72 12" fill="none" stroke="#bfe0d3" stroke-width="1.8" opacity=".65"/>
    </g>`;
  }

  function peacockFeather(x, y, rot, s) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M 0 0 Q -24 -90 0 -176" fill="none" stroke="${INK}" stroke-width="5"/><path d="M 0 0 Q -24 -90 0 -176" fill="none" stroke="#3a8b76" stroke-width="2.6"/>
      ${Array.from({ length: 9 }, (_, i) => {
        const yy = -30 - i * 15;
        const side = i % 2 ? 1 : -1;
        return `<path d="M ${-4 - i * 1.2} ${yy} q ${side * 24} -8 ${side * 30} -24" fill="none" stroke="${i % 2 ? '#4f9d6d' : '#2f857c'}" stroke-width="3" stroke-linecap="round"/>`;
      }).join('')}
      <ellipse cx="0" cy="-184" rx="28" ry="36" fill="#1e6a64" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="0" cy="-184" rx="19" ry="26" fill="#d8a844" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="0" cy="-184" rx="11" ry="16" fill="#232c5c" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="0" cy="-184" r="4.5" fill="#78c1b6"/>
    </g>`;
  }

  function drawMotifs(day) {
    let s = '';
    const sc = day.scene;
    if (sc === 'mountains') {
      s += `<circle cx="760" cy="196" r="46" fill="#f1d493" stroke="${INK}" stroke-width="3" opacity=".95"/>
        <circle cx="760" cy="196" r="60" fill="none" stroke="#f1d493" stroke-width="2" stroke-dasharray="2 8" opacity=".7"/>
        <path d="M 110 765 Q 205 620 318 732 Q 382 660 462 748 L 462 1010 L 110 1010 Z" fill="#678c7b" stroke="${INK}" stroke-width="3.6"/>
        <path d="M 890 765 Q 795 620 682 732 Q 618 660 538 748 L 538 1010 L 890 1010 Z" fill="#678c7b" stroke="${INK}" stroke-width="3.6"/>
        <path d="M 110 850 Q 190 758 288 826 Q 360 790 450 848 L 450 1010 L 110 1010 Z" fill="#3f6356" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 890 850 Q 810 758 712 826 Q 640 790 550 848 L 550 1010 L 890 1010 Z" fill="#3f6356" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 215 690 Q 222 730 210 760 M 240 682 Q 250 724 238 760 M 770 690 Q 778 730 766 760 M 795 682 Q 804 724 792 760" fill="none" stroke="#d8e5d4" stroke-width="2.6" opacity=".6"/>
        <g fill="#2c5045" stroke="${INK}" stroke-width="2.4">
          <path d="M 182 930 L 196 872 L 210 930 Z"/><path d="M 172 958 L 196 906 L 220 958 Z"/>
          <path d="M 802 930 L 816 872 L 830 930 Z"/><path d="M 792 958 L 816 906 L 840 958 Z"/>
        </g>
        <path d="M 118 1010 Q 156 968 170 936 M 882 1010 Q 844 968 830 936" fill="none" stroke="#8e5f3a" stroke-width="8" stroke-linecap="round"/>`;
    } else if (sc === 'path') {
      s += `<circle cx="742" cy="196" r="44" fill="#f3d79c" stroke="${INK}" stroke-width="3"/>
        <path d="M 110 790 Q 205 700 318 780 Q 392 726 452 792 L 452 1010 L 110 1010 Z" fill="#b7cbb0" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 890 790 Q 795 700 682 780 Q 608 726 548 792 L 548 1010 L 890 1010 Z" fill="#b7cbb0" stroke="${INK}" stroke-width="3.4"/>
        <g fill="#4f7a5c" stroke="${INK}" stroke-width="2.6">
          <circle cx="190" cy="690" r="48"/><circle cx="152" cy="736" r="36"/><circle cx="232" cy="736" r="38"/>
          <circle cx="810" cy="690" r="48"/><circle cx="848" cy="736" r="36"/><circle cx="768" cy="736" r="38"/>
        </g>
        <path d="M 190 790 L 190 960 M 810 790 L 810 960" stroke="#7d5235" stroke-width="16" stroke-linecap="round"/>
        <path d="M 190 854 Q 166 832 150 840 M 190 884 Q 214 862 230 870 M 810 854 Q 834 832 850 840 M 810 884 Q 786 862 770 870" fill="none" stroke="#2f5944" stroke-width="4" stroke-linecap="round"/>
        <path d="M 118 980 Q 150 950 176 952 Q 160 992 118 1004 Z" fill="#6ea2a0" stroke="${INK}" stroke-width="2.8"/>
        <path d="M 136 976 Q 152 962 168 962 M 130 990 Q 146 976 160 976" fill="none" stroke="#d6eee7" stroke-width="2" opacity=".8"/>
        <path d="M 882 980 Q 850 950 824 952 Q 840 992 882 1004 Z" fill="#6ea2a0" stroke="${INK}" stroke-width="2.8"/>`;
    } else if (sc === 'fort') {
      s += `<rect x="100" y="80" width="800" height="930" fill="url(#band)" opacity=".16"/>
        <path d="M 110 720 L 110 590 L 148 590 L 148 612 L 186 612 L 186 590 L 224 590 L 224 612 L 262 612 L 262 590 L 300 590 L 300 612 L 338 612 L 338 590 L 376 590 L 376 720 Q 330 760 300 800 L 300 1010 L 110 1010 Z" fill="#b47a55" stroke="${INK}" stroke-width="3.8"/>
        <path d="M 890 720 L 890 590 L 852 590 L 852 612 L 814 612 L 814 590 L 776 590 L 776 612 L 738 612 L 738 590 L 700 590 L 700 612 L 662 612 L 662 590 L 624 590 L 624 720 Q 670 760 700 800 L 700 1010 L 890 1010 Z" fill="#b47a55" stroke="${INK}" stroke-width="3.8"/>
        <path d="M 130 650 H 356 M 644 650 H 870 M 130 690 H 356 M 644 690 H 870" stroke="${INK}" stroke-width="1.6" opacity=".3"/>
        <g fill="#7a3a2c" stroke="${INK}" stroke-width="2.4">
          <path d="M 150 800 V 742 Q 170 720 190 742 V 800 Z"/><path d="M 230 800 V 742 Q 250 720 270 742 V 800 Z"/>
          <path d="M 730 800 V 742 Q 750 720 770 742 V 800 Z"/><path d="M 810 800 V 742 Q 830 720 850 742 V 800 Z"/>
        </g>
        <path d="M 190 590 L 190 530 M 810 590 L 810 530" stroke="${INK}" stroke-width="5"/>
        <g transform="translate(190 532)"><g class="sway" style="--dur:3.6s"><path d="M 0 0 L 54 16 L 0 34 Z" fill="#d38a2f" stroke="${INK}" stroke-width="2.6"/></g></g>
        <g transform="translate(810 532)"><g class="sway" style="--dur:4.1s;--delay:.5s"><path d="M 0 0 L 54 16 L 0 34 Z" fill="#d38a2f" stroke="${INK}" stroke-width="2.6"/></g></g>
        <circle cx="744" cy="192" r="48" fill="#e9b05a" stroke="${INK}" stroke-width="3" opacity=".92"/>`;
    } else if (sc === 'cosmos') {
      s += `<g fill="none" stroke="#e2bd76" opacity=".42">
          <circle cx="500" cy="392" r="214" stroke-width="1.8" stroke-dasharray="2 9"/>
          <circle cx="500" cy="392" r="268" stroke-width="1.6" stroke-dasharray="2 12"/>
          <circle cx="500" cy="392" r="322" stroke-width="1.6" stroke-dasharray="2 14"/>
        </g>
        <g class="spin-slow" style="transform-box:view-box;transform-origin:500px 392px;animation-duration:44s">
          <circle cx="287" cy="272" r="9" fill="#e8b458" stroke="${INK}" stroke-width="2"/>
          <circle cx="731" cy="580" r="7" fill="#b65b49" stroke="${INK}" stroke-width="2"/>
          <circle cx="562" cy="93" r="6" fill="#d9d3c7" stroke="${INK}" stroke-width="2"/>
        </g>
        <circle cx="228" cy="212" r="37" fill="#e7b14f" stroke="${INK}" stroke-width="3"/>
        <circle cx="228" cy="212" r="49" fill="none" stroke="#e7b14f" stroke-width="2.4" stroke-dasharray="3 7" opacity=".8"/>
        <path d="M 788 168 A 42 42 0 1 0 820 226 A 34 34 0 1 1 788 168 Z" fill="#f0dba9" stroke="${INK}" stroke-width="2.6"/>
        ${drawStars(404, 44, 96, 420)}`;
    } else if (sc === 'peacock') {
      s += `<circle cx="742" cy="194" r="44" fill="#f0d38d" opacity=".9" stroke="${INK}" stroke-width="2.6"/>
        ${peacockFeather(174, 958, 10, 1.12)}${peacockFeather(232, 964, -2, 0.96)}${peacockFeather(286, 966, -14, 0.8)}
        ${peacockFeather(826, 958, -10, 1.12)}${peacockFeather(768, 964, 2, 0.96)}${peacockFeather(714, 966, 14, 0.8)}
        <path d="M 120 1010 Q 180 960 240 978 Q 300 952 350 1002 L 350 1012 L 120 1012 Z" fill="#2e6a5f" stroke="${INK}" stroke-width="3"/>
        <path d="M 880 1010 Q 820 960 760 978 Q 700 952 650 1002 L 650 1012 L 880 1012 Z" fill="#2e6a5f" stroke="${INK}" stroke-width="3"/>`;
    } else if (sc === 'forest') {
      s += `<circle cx="752" cy="190" r="42" fill="#efd391" opacity=".85"/>
        <g stroke="${INK}" stroke-width="3.2">
          <path d="M 162 952 L 162 650 Q 176 610 162 580" fill="none" stroke="#6f4a31" stroke-width="20" stroke-linecap="round"/>
          <path d="M 838 952 L 838 650 Q 824 610 838 580" fill="none" stroke="#6f4a31" stroke-width="20" stroke-linecap="round"/>
        </g>
        <g fill="#3e6f4f" stroke="${INK}" stroke-width="3">
          <circle cx="150" cy="560" r="66"/><circle cx="224" cy="592" r="54"/><circle cx="108" cy="636" r="54"/><circle cx="192" cy="662" r="44"/>
          <circle cx="850" cy="560" r="66"/><circle cx="776" cy="592" r="54"/><circle cx="892" cy="636" r="54"/><circle cx="808" cy="662" r="44"/>
        </g>
        <g fill="#5b8b5b" opacity=".75">
          <circle cx="138" cy="540" r="28"/><circle cx="224" cy="572" r="22"/><circle cx="862" cy="540" r="28"/><circle cx="776" cy="572" r="22"/>
        </g>
        <g fill="none" stroke="#2d5e45" stroke-width="3" stroke-linecap="round">
          <path d="M 176 640 Q 204 700 186 746 Q 176 780 198 814"/>
          <path d="M 228 640 Q 254 676 240 716"/>
          <path d="M 824 640 Q 796 700 814 746 Q 824 780 802 814"/>
          <path d="M 772 640 Q 746 676 760 716"/>
        </g>
        ${lotusPond(192, 968, 0.84, false)}${lotusPond(808, 968, 0.84, true)}
        <g transform="translate(258 900)">
          <ellipse cx="0" cy="0" rx="24" ry="13" fill="#b07a45" stroke="${INK}" stroke-width="2.4"/>
          <path d="M 18 -6 L 30 -32 L 38 -28 L 26 4 Z" fill="#b07a45" stroke="${INK}" stroke-width="2.4"/>
          <path d="M 24 -32 Q 34 -44 42 -34" fill="#b07a45" stroke="${INK}" stroke-width="2.4"/>
          <path d="M 32 -38 q -6 -10 2 -18 M 38 -40 q 6 -8 0 -16" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 8 10 L 6 30 M -10 10 L -12 30 M 20 8 L 24 28" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="35" cy="-34" r="2" fill="${INK}"/>
          <path d="M -8 -12 Q 4 -14 14 -8" fill="none" stroke="#f0d798" stroke-width="2"/>
        </g>`;
    } else if (sc === 'night') {
      s += `<circle cx="262" cy="224" r="48" fill="#f0e3bd" stroke="${INK}" stroke-width="3"/>
        <circle cx="282" cy="210" r="42" fill="#1a2139"/>
        ${drawStars(707, 40, 100, 460)}
        <g fill="#2e2947" opacity=".85">
          <path d="M 110 610 Q 140 566 196 574 Q 238 548 290 578 Q 330 576 350 614 Q 314 648 252 638 Q 190 664 140 636 Q 110 634 110 610 Z"/>
          <path d="M 890 520 Q 858 480 810 492 Q 770 470 726 498 Q 690 500 676 530 Q 710 558 764 550 Q 818 574 864 548 Q 888 544 890 520 Z"/>
        </g>
        ${lotusPond(188, 972, 0.78, false)}${lotusPond(812, 972, 0.78, true)}
        <g fill="#f1cf7c">
          ${Array.from({ length: 12 }, (_, i) => {
            const r = rng(900 + i);
            return `<circle cx="${f(150 + r() * 700)}" cy="${f(700 + r() * 230)}" r="${f(2 + r() * 2)}" class="twinkle" style="--dur:${(2 + r() * 2).toFixed(2)}s;--delay:${(r() * 3).toFixed(2)}s" opacity=".85"/>`;
          }).join('')}
        </g>`;
    } else if (sc === 'moon') {
      s += `<circle cx="744" cy="212" r="94" fill="#e9e6d6" opacity=".12"/>
        <circle cx="744" cy="212" r="74" fill="#e9e6d6" opacity=".18"/>
        <circle cx="744" cy="212" r="56" fill="#f0ead6" stroke="${INK}" stroke-width="3"/>
        <circle cx="726" cy="196" r="11" fill="#d8d0b8" opacity=".7"/><circle cx="760" cy="228" r="15" fill="#d8d0b8" opacity=".55"/><circle cx="752" cy="190" r="6" fill="#d8d0b8" opacity=".6"/>
        ${drawStars(801, 34, 100, 440)}
        <g fill="#c5d9df" opacity=".55">
          <path d="M 110 590 Q 150 566 200 578 Q 250 558 306 586 Q 336 596 340 614 Q 280 636 220 622 Q 160 640 112 618 Z"/>
          <path d="M 890 610 Q 850 584 800 596 Q 748 574 694 602 Q 662 612 660 630 Q 722 652 782 638 Q 842 656 888 634 Z"/>
        </g>
        ${lotusPond(188, 972, 0.78, false)}${lotusPond(812, 972, 0.78, true)}
        <g fill="none" stroke="#cfe2e2" stroke-width="2.2" opacity=".65">
          <path d="M 170 846 Q 182 830 196 846 Q 208 830 220 846 M 790 858 Q 802 842 816 858 Q 828 842 840 858"/>
        </g>`;
    } else if (sc === 'lotus') {
      s += `<circle cx="754" cy="194" r="46" fill="#eed18e" stroke="${INK}" stroke-width="2.8" opacity=".9"/>
        <path d="M 110 846 Q 250 812 390 834 Q 500 850 610 834 Q 750 812 890 846 L 890 1010 L 110 1010 Z" fill="#2b6f71" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 130 872 Q 232 852 322 872 M 678 872 Q 768 852 870 872 M 154 902 Q 232 888 298 902 M 702 902 Q 768 888 846 902" fill="none" stroke="#bfe0d3" stroke-width="2" opacity=".6"/>
        <g fill="#3f825c" stroke="${INK}" stroke-width="2.8">
          <ellipse cx="196" cy="894" rx="58" ry="21" transform="rotate(-8 196 894)"/><ellipse cx="306" cy="932" rx="48" ry="18" transform="rotate(6 306 932)"/>
          <ellipse cx="804" cy="894" rx="58" ry="21" transform="rotate(8 804 894)"/><ellipse cx="694" cy="932" rx="48" ry="18" transform="rotate(-6 694 932)"/>
        </g>
        ${lotusFlower(196, 884, 0.8, '#e3a39e', '#f2d998')}
        ${lotusFlower(804, 884, 0.8, '#e3a39e', '#f2d998')}
        ${lotusFlower(306, 926, 0.55, '#edd0b6', '#f2d998')}
        ${lotusFlower(694, 926, 0.55, '#edd0b6', '#f2d998')}`;
    } else if (sc === 'procession') {
      s += `<circle cx="270" cy="424" r="62" fill="#eda64d" opacity=".82"/>
        <circle cx="270" cy="424" r="86" fill="#eda64d" opacity=".18"/>
        <path d="M 110 610 Q 190 556 270 590 Q 350 540 430 586 Q 500 552 580 592 Q 660 548 742 590 Q 820 560 890 612 L 890 860 L 110 860 Z" fill="#232a4a" stroke="${INK}" stroke-width="3"/>
        <g fill="#322c52" stroke="${INK}" stroke-width="3" stroke-linejoin="round">
          <rect x="196" y="470" width="608" height="240" rx="3"/>
          <rect x="210" y="486" width="580" height="14" rx="4" fill="#3f3763"/>
          <path d="M 350 470 L 376 424 Q 500 386 624 424 L 650 470 Z"/>
          <rect x="360" y="404" width="280" height="22" rx="8"/>
          <path d="M 454 404 Q 446 360 500 334 Q 554 360 546 404 Z"/>
          <rect x="466" y="336" width="68" height="16" rx="6"/>
          <path d="M 490 336 Q 492 310 500 300 Q 508 310 510 336 Z"/>
          <circle cx="500" cy="298" r="9"/>
          <path d="M 266 470 Q 266 426 302 418 Q 338 426 338 470 Z"/><rect x="300" y="404" width="4" height="24"/>
          <path d="M 662 470 Q 662 426 698 418 Q 734 426 734 470 Z"/><rect x="696" y="404" width="4" height="24"/>
          <path d="M 390 470 Q 392 438 420 438 Q 448 438 450 470 Z"/><path d="M 550 470 Q 552 438 580 438 Q 608 438 610 470 Z"/>
        </g>
        <g fill="#f0b658">
          ${Array.from({ length: 22 }, (_, i) => {
            const col = i % 11, row = Math.floor(i / 11);
            return `<path d="M ${222 + col * 52} ${512 + row * 78} v 38 q 12 -17 24 0 v -38 z" opacity="${0.55 + (i % 3) * 0.15}"/>`;
          }).join('')}
        </g>
        <path d="M 500 520 V 650 M 400 560 V 690 M 600 560 V 690" stroke="#f0b658" stroke-width="4" opacity=".55"/>
        <g fill="none" stroke="#1b1c36" stroke-width="3.4" stroke-linecap="round">
          <path d="M 150 330 q 12 -14 24 0 q 12 -14 24 0 M 192 356 q 10 -12 20 0 q 10 -12 20 0 M 736 320 q 12 -14 24 0 q 12 -14 24 0 M 784 348 q 10 -12 20 0 q 10 -12 20 0"/>
        </g>
        <path d="M 110 712 Q 172 676 226 706 Q 268 682 310 712 L 310 860 L 110 860 Z" fill="#202642" stroke="${INK}" stroke-width="3"/>
        <path d="M 726 716 Q 780 684 830 710 Q 856 700 890 720 L 890 860 L 726 860 Z" fill="#202642" stroke="${INK}" stroke-width="3"/>
        ${drawStars(1010, 24, 96, 280)}`;
    }
    return s;
  }

  function mahisha() {
    return `
      <ellipse cx="0" cy="-2" rx="86" ry="11" fill="#1a100d" opacity=".32"/>
      <path d="M -68 -54 Q -102 -60 -106 -24" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <path d="M -68 -54 Q -102 -60 -106 -24" fill="none" stroke="#3f3d55" stroke-width="5" stroke-linecap="round"/>
      <path d="M -106 -24 Q -112 -6 -100 -6 Q -90 -14 -94 -26 Z" fill="#17161f" stroke="${INK}" stroke-width="2.4"/>
      <path d="M -50 -40 L -52 -4 L -28 -4 L -28 -38 Z" fill="#2c2b3c" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 10 -38 L 8 -4 L 32 -4 L 30 -36 Z" fill="#2c2b3c" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="-6" cy="-56" rx="62" ry="38" fill="#44425c" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="-40" cy="-48" rx="30" ry="28" fill="#333247" stroke="${INK}" stroke-width="3"/>
      <path d="M 30 -70 Q 52 -92 82 -86 L 88 -48 Q 64 -26 38 -34 Z" fill="#44425c" stroke="${INK}" stroke-width="3.8"/>
      ${Array.from({ length: 7 }, (_, i) => {
        const x = 28 + i * 10;
        return `<path d="M ${x} -76 L ${x - 5} -96 L ${x + 6} -86 Z" fill="#1d1c2a" stroke="${INK}" stroke-width="2.2"/>`;
      }).join('')}
      <circle cx="64" cy="-60" r="31" fill="#4a4864" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="84" cy="-44" rx="22" ry="17" fill="#6a6782" stroke="${INK}" stroke-width="3"/>
      <path d="M 76 -36 Q 84 -31 92 -36" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="84" cy="-46" r="3" fill="${INK}"/><circle cx="97" cy="-46" r="3" fill="${INK}"/>
      <path d="M 58 -76 Q 56 -112 14 -128 Q 40 -106 48 -74 Z" fill="#e3d6bb" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 70 -80 Q 92 -114 130 -104 Q 100 -102 84 -76 Z" fill="#e3d6bb" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <ellipse cx="44" cy="-84" rx="9" ry="14" fill="#3f3d55" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 62 -86 Q 74 -96 88 -84" fill="none" stroke="url(#gold)" stroke-width="4.6" stroke-linecap="round"/>
      <circle cx="74" cy="-63" r="4.6" fill="#e7b24f" stroke="${INK}" stroke-width="1.8"/><circle cx="74" cy="-63" r="1.8" fill="${INK}"/>
      <circle cx="96" cy="-30" r="8" fill="none" stroke="url(#gold)" stroke-width="3.2"/>
      <path d="M -36 -88 Q -12 -96 10 -86 L 18 -46 Q -12 -32 -42 -46 Z" fill="#8d2f2a" stroke="${INK}" stroke-width="3.2"/>
      <path d="M -36 -88 Q -12 -96 10 -86 L 18 -46 Q -12 -32 -42 -46 Z" fill="url(#pChecks)"/>
      <path d="M -42 -46 Q -12 -32 18 -46 M -36 -82 Q -12 -90 10 -80" fill="none" stroke="url(#gold)" stroke-width="3.4"/>
    `;
  }

  function processionalElephant(withMahout) {
    const grey = '#9598a2', shade = '#787b86', ear = '#b99a92';
    let s = `
      <ellipse cx="0" cy="-2" rx="86" ry="10" fill="#1a100d" opacity=".34"/>
      <rect x="-58" y="-48" width="22" height="48" rx="7" fill="${shade}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="-12" y="-48" width="23" height="48" rx="7" fill="${shade}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="26" y="-48" width="22" height="48" rx="7" fill="${grey}" stroke="${INK}" stroke-width="3.2"/>
      <rect x="56" y="-46" width="22" height="46" rx="7" fill="${grey}" stroke="${INK}" stroke-width="3.2"/>
      <g fill="#e9ddc2" stroke="${INK}" stroke-width="1.6">
        <path d="M -54 0 h 6 v -7 h 6 v 7 h 6 v -7 h 6 v 7 h 6 v -6 h 6 v 6 z" transform="translate(-14 0)"/>
        <path d="M 30 0 h 6 v -7 h 6 v 7 h 6 v -7 h 6 v 7 h 6 v -6 h 6 v 6 z" transform="translate(-8 0)"/>
      </g>
      <path d="M -68 -74 Q -92 -70 -92 -36" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
      <path d="M -68 -74 Q -92 -70 -92 -36" fill="none" stroke="${grey}" stroke-width="5.4" stroke-linecap="round"/>
      <path d="M -92 -36 Q -100 -12 -86 -8 Q -76 -16 -80 -36 Z" fill="#2c2320" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="-6" cy="-66" rx="74" ry="45" fill="${grey}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M -62 -50 Q -16 -20 52 -46 Q 12 -24 -50 -34 Z" fill="${shade}" opacity=".8"/>
      <path d="M -44 -100 Q -10 -110 22 -98 L 30 -44 Q -6 -22 -54 -44 Z" fill="#a4382c" stroke="${INK}" stroke-width="3.4"/>
      <path d="M -44 -100 Q -10 -110 22 -98 L 30 -44 Q -6 -22 -54 -44 Z" fill="url(#pDots)"/>
      <path d="M -54 -44 Q -6 -22 30 -44 M -44 -94 Q -10 -104 22 -92" fill="none" stroke="url(#gold)" stroke-width="3.8"/>
      <path d="M -48 -38 l -4 14 M -28 -30 l -2 15 M -6 -28 l 2 15 M 16 -34 l 6 14 M 28 -44 l 8 12" stroke="url(#gold)" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 42 -92 Q 76 -110 94 -78 L 90 -40 Q 58 -24 36 -46 Z" fill="${grey}" stroke="${INK}" stroke-width="3.8"/>
      <ellipse cx="70" cy="-74" rx="31" ry="35" fill="${grey}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M 44 -98 Q 82 -120 98 -88 Q 100 -52 64 -40 Q 40 -56 44 -98 Z" fill="${ear}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M 56 -90 Q 78 -102 86 -84 Q 84 -66 66 -58" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".55"/>
      <path d="M 90 -58 Q 120 -44 114 -12 Q 112 4 100 0" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
      <path d="M 90 -58 Q 120 -44 114 -12 Q 112 4 100 0" fill="none" stroke="${grey}" stroke-width="9.5" stroke-linecap="round"/>
      <path d="M 90 -58 Q 120 -44 114 -12 Q 112 4 100 0" fill="none" stroke="#c9b9b3" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
      <path d="M 84 -48 Q 104 -34 118 -46" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
      <path d="M 84 -48 Q 104 -34 118 -46" fill="none" stroke="#f2e4c8" stroke-width="5.4" stroke-linecap="round"/>
      <circle cx="78" cy="-82" r="5.8" fill="${INK}"/><circle cx="76" cy="-84" r="1.8" fill="#fff3da"/>
      <path d="M 70 -94 Q 82 -100 92 -92" fill="none" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 84 -66 Q 92 -62 96 -70" fill="none" stroke="${INK}" stroke-width="2" opacity=".6"/>
      <circle cx="68" cy="-102" r="12" fill="url(#gold)" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="68" cy="-102" r="4.6" fill="#8d3227"/>
      <path d="M 54 -96 Q 68 -110 82 -96" fill="none" stroke="url(#gold)" stroke-width="5" stroke-linecap="round"/>
      <path d="M 56 -94 l -4 12 M 68 -106 l 0 14 M 80 -94 l 4 12" stroke="url(#gold)" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="-46" y="-116" width="76" height="15" rx="4" fill="url(#gold)" stroke="${INK}" stroke-width="3.2"/>
      <rect x="-38" y="-142" width="7" height="28" fill="url(#gold)" stroke="${INK}" stroke-width="2.6"/>
      <rect x="15" y="-142" width="7" height="28" fill="url(#gold)" stroke="${INK}" stroke-width="2.6"/>
      <path d="M -48 -140 Q -8 -172 32 -140 Z" fill="url(#gold)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M -28 -142 Q -8 -164 12 -142 M -10 -166 V -183" fill="none" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-10" cy="-171" r="5" fill="url(#gold)" stroke="${INK}" stroke-width="2"/>
      <path d="M -46 -140 v 14 M -32 -140 v 18 M -7 -152 v 14 M 18 -140 v 18 M 31 -140 v 14" stroke="#f1d58e" stroke-width="1.8"/>
      <g fill="#f1d58e" stroke="${INK}" stroke-width="1.2">
        <circle cx="-46" cy="-124" r="3.4"/><circle cx="-32" cy="-120" r="3.4"/><circle cx="-7" cy="-136" r="3.4"/><circle cx="18" cy="-120" r="3.4"/><circle cx="31" cy="-124" r="3.4"/>
      </g>
      <path d="M -10 -183 L -10 -206" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(-10 -190)"><g class="sway" style="--dur:3.2s"><path d="M 0 -14 L 32 -4 L 0 6 Z" fill="#e6a23c" stroke="${INK}" stroke-width="2.2"/></g></g>
    `;
    if (withMahout) {
      s += `<g>
        <path d="M 30 -118 Q 36 -140 48 -140 Q 58 -132 54 -114 Z" fill="#e7dcc4" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="44" cy="-146" r="9" fill="#b98257" stroke="${INK}" stroke-width="2.4"/>
        <path d="M 34 -150 Q 44 -164 54 -150 Q 44 -154 34 -150 Z" fill="#d58a2f" stroke="${INK}" stroke-width="2.2"/>
        <path d="M 52 -128 Q 62 -120 64 -108" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M 64 -108 Q 72 -116 70 -126" fill="none" stroke="url(#gold)" stroke-width="3" stroke-linecap="round"/>
      </g>`;
    }
    return `<g class="procession" style="--dur:${withMahout ? '5.4s' : '4.6s'};--delay:${withMahout ? '0s' : '.6s'}">${s}</g>`;
  }

  function flagBearer(color) {
    return `
      <ellipse cx="0" cy="-2" rx="24" ry="6" fill="#1a100d" opacity=".3"/>
      <path d="M -12 0 L -10 -34 L -2 -34 L 0 0 Z M 2 0 L 4 -34 L 12 -34 L 14 0 Z" fill="#173c42" stroke="${INK}" stroke-width="2.8"/>
      <path d="M -15 -34 Q -17 -66 0 -70 Q 17 -66 15 -34 Z" fill="#c53a2d" stroke="${INK}" stroke-width="3"/>
      <path d="M -14 -36 Q 0 -28 14 -36" fill="none" stroke="url(#gold)" stroke-width="3"/>
      <path d="M 10 -62 Q 18 -50 24 -60" fill="none" stroke="#d5a075" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="0" cy="-80" r="10" fill="#d5a075" stroke="${INK}" stroke-width="2.6"/>
      <path d="M -11 -84 Q 0 -104 12 -84 Q 0 -90 -11 -84 Z" fill="#e0a23c" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 20 -128 L 20 -8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 20 -128 L 20 -8" stroke="url(#gold)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20" cy="-130" r="5.4" fill="url(#gold)" stroke="${INK}" stroke-width="1.8"/>
      <g transform="translate(20 -122)"><g class="sway" style="--dur:3.4s">
        <path d="M 0 -2 L 56 14 L 0 36 Z" fill="${color}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M 6 8 L 30 14 L 6 24 Z" fill="none" stroke="#f1d58e" stroke-width="1.8"/>
        <circle cx="18" cy="15" r="4" fill="#f1d58e" stroke="${INK}" stroke-width="1.2"/>
        <path d="M 0 -2 L 0 36" stroke="url(#gold)" stroke-width="2.4"/>
      </g></g>`;
  }

  function torchBearer() {
    return `
      <ellipse cx="0" cy="-2" rx="24" ry="6" fill="#1a100d" opacity=".3"/>
      <path d="M -12 0 L -10 -34 L -2 -34 L 0 0 Z M 2 0 L 4 -34 L 12 -34 L 14 0 Z" fill="#1e4d58" stroke="${INK}" stroke-width="2.8"/>
      <path d="M -15 -34 Q -17 -66 0 -70 Q 17 -66 15 -34 Z" fill="#e0a23c" stroke="${INK}" stroke-width="3"/>
      <path d="M -14 -36 Q 0 -28 14 -36" fill="none" stroke="#8d3227" stroke-width="3"/>
      <path d="M 8 -60 Q 18 -52 22 -38" fill="none" stroke="#d5a075" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="0" cy="-80" r="10" fill="#d5a075" stroke="${INK}" stroke-width="2.6"/>
      <path d="M -11 -84 Q 0 -102 11 -84 Q 0 -90 -11 -84 Z" fill="#b4382b" stroke="${INK}" stroke-width="2.6"/>
      <path d="M 22 -106 L 22 -20" stroke="${INK}" stroke-width="6"/><path d="M 22 -106 L 22 -20" stroke="#9d7134" stroke-width="3"/>
      <path d="M 12 -106 L 32 -106 L 27 -94 L 17 -94 Z" fill="url(#gold)" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="22" cy="-106" r="22" fill="#f1b44c" class="glow" style="--dur:2.8s;--delay:.3s" opacity=".22"/>
      <g transform="translate(22 -104)"><g class="flicker" style="--dur:1.1s">
        <path d="M 0 0 Q -12 -14 -1 -30 Q 2 -18 6 -22 Q 13 -10 0 0 Z" fill="url(#flame)" stroke="${INK}" stroke-width="2.2"/>
      </g></g>`;
  }

  function diya(x, dur, delay) {
    return `<g transform="translate(${x} 1082) scale(0.74)">
      <circle cx="0" cy="-12" r="19" fill="#f1b44c" class="glow" style="--dur:${dur}s;--delay:${delay}s" opacity=".22"/>
      <path d="M -15 0 Q -12 8 0 9 Q 12 8 15 0 Q 0 -5 -15 0 Z" fill="#b46a33" stroke="${INK}" stroke-width="2.2"/>
      <path d="M -13 0 Q 0 -4 13 0" fill="none" stroke="#e7b24f" stroke-width="2"/>
      <g transform="translate(0 -1)"><g class="flicker" style="--dur:${dur}s;--delay:${delay}s">
        <path d="M 0 0 Q -7 -8 0 -20 Q 7 -8 0 0 Z" fill="url(#flame)" stroke="${INK}" stroke-width="1.7"/>
      </g></g>
    </g>`;
  }

  function drawFrieze(day) {
    let s = `<g>`;
    s += `<g transform="translate(310 1080) scale(0.36)"><g class="procession" style="--dur:5.8s;--delay:.4s">${bigCat('lion')}</g></g>`;
    s += `<g transform="translate(684 1080) scale(-0.36 0.36)"><g class="procession" style="--dur:6.2s;--delay:.2s">${mahisha()}</g></g>`;
    s += `<g transform="translate(156 1080) scale(0.66)">${flagBearer('#c88a2c')}</g>
      <g transform="translate(844 1080) scale(-0.66 0.66)">${flagBearer('#1f6b60')}</g>
      <g transform="translate(236 1080) scale(0.66)">${torchBearer()}</g>
      <g transform="translate(764 1080) scale(-0.66 0.66)">${torchBearer()}</g>
      <g transform="translate(500 1080) scale(0.55)">${processionalElephant(true)}</g>`;
    const diyas = [[140, 1.2, 0], [206, 1.4, 0.2], [282, 1.1, 0.4], [364, 1.35, 0.1], [438, 1.2, 0.3], [500, 1.45, 0.5], [562, 1.15, 0.15], [636, 1.3, 0.35], [718, 1.25, 0.05], [794, 1.4, 0.25], [860, 1.1, 0.45]];
    diyas.forEach(([x, d, dly]) => { s += diya(x, d, dly); });
    return s + '</g>';
  }

  function drawFloor(day) {
    const t = day.theme;
    if (day.stand) {
      return `<g>
        <rect x="100" y="986" width="800" height="110" fill="${t.floor}"/>
        <rect x="100" y="986" width="800" height="110" fill="url(#band)" opacity=".22"/>
        <path d="M 396 1092 Q 432 1034 466 998 Q 480 978 492 958 L 508 958 Q 520 978 534 998 Q 568 1034 604 1092 Z" fill="#d7c19a" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 396 1092 Q 432 1034 466 998 Q 480 978 492 958 L 508 958 Q 520 978 534 998 Q 568 1034 604 1092 Z" fill="url(#pDots)" opacity=".5"/>
        <g fill="#b99f78" stroke="${INK}" stroke-width="2">
          <ellipse cx="454" cy="1062" rx="26" ry="10"/><ellipse cx="492" cy="1036" rx="22" ry="8"/><ellipse cx="474" cy="1008" rx="18" ry="7"/><ellipse cx="500" cy="984" rx="14" ry="6"/>
        </g>
        <path d="M 130 1084 Q 250 1064 372 1086 M 628 1086 Q 750 1064 870 1084" fill="none" stroke="#f1d58e" stroke-width="2.4" opacity=".5"/>
      </g>`;
    }
    return `<g>
      <rect x="100" y="986" width="800" height="110" fill="${t.floor}"/>
      <rect x="100" y="986" width="800" height="110" fill="url(#pChecks)" opacity=".35"/>
      ${drawRug(day)}
    </g>`;
  }

  function drawPetals(day) {
    const r = rng(500 + day.n * 97);
    const cols = [day.theme.sari2, '#f0d491', '#e7b3a2', '#f4e6ca'];
    let s = '<g pointer-events="none">';
    for (let i = 0; i < 10; i++) {
      const x = 146 + r() * 708;
      const y = 214 + r() * (day.frieze ? 540 : 630);
      if (x > 408 && x < 592 && y > 214 && y < 740) continue;
      const sz = 6.5 + r() * 4;
      const dur = (9 + r() * 7).toFixed(2);
      const del = (-r() * 12).toFixed(2);
      const sway = Math.round(r() * 70 - 35);
      const drift = Math.round(210 + r() * 90);
      const spin = Math.round(r() * 240 - 120);
      const col = cols[Math.floor(r() * cols.length)];
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r() * 140 - 70)})">
        <g class="petal" style="--dur:${dur}s;--delay:${del}s;--sway:${sway}px;--drift:${drift}px;--spin:${spin}deg">
          <path d="M 0 0 Q ${f(sz)} ${f(-sz * 1.15)} ${f(sz * 0.28)} ${f(-sz * 2.3)} Q ${f(-sz * 0.95)} ${f(-sz * 1.05)} 0 0 Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/>
          <path d="M 0 -2 Q ${f(sz * 0.2)} ${f(-sz * 1.1)} ${f(sz * 0.25)} ${f(-sz * 2)}" fill="none" stroke="${INK}" stroke-width="0.9" opacity=".45"/>
        </g>
      </g>`;
    }
    return s + '</g>';
  }

  function drawScene(day) {
    let s = `<g clip-path="url(#archClip)">`;
    s += `<rect x="100" y="80" width="800" height="1016" fill="url(#sky)"/>`;
    s += drawMotifs(day);
    if (!day.frieze) {
      s += drawTorana(day);
      s += drawHalo(day);
      s += drawFloor(day);
      s += drawPedestal(day);
      s += vahanaArt(day);
      s += drawEmblems(day);
      s += drawFigure(day);
    } else {
      s += drawFloor(day);
      s += `<g transform="translate(100 182) scale(0.8)">`;
      s += drawHalo(day);
      s += drawPedestal(day);
      s += drawFigure(day);
      s += `</g>`;
      s += drawFrieze(day);
    }
    s += drawPetals(day);
    return s + '</g>';
  }

  function render(day, opts) {
    let s = `<title id="pattaTitle">Day ${day.n}, ${esc(day.name)}: a code-drawn Mysore painting</title>`;
    s += `<desc id="pattaDesc">${esc('Day ' + day.n + ' of ten, ' + day.name + ', ' + day.tithi + '. ' + day.vahana + ' vahana, ' + day.arms + ' arms, ' + day.hill + ' alankara at Chamundi Hill. ' + day.scene + ' setting. Drawn entirely in code as a Mysore painting with gold relief, a cusped arch and a pillared frame.')}</desc>`;
    s += defs(day);
    s += drawBack(day);
    s += drawScene(day);
    s += `<rect x="70" y="70" width="860" height="1042" fill="url(#grain)" pointer-events="none"/>`;
    s += drawArchOverlay(day);
    s += drawFrameFront(day);
    if (!opts || !opts.noPlaque) s += drawPlaque(day);
    return s;
  }

  function motifPlate() {
    const ink = '#241b17';
    const sans = "Manrope, Arial, sans-serif";
    let s = `<g>
      <rect x="8" y="8" width="584" height="624" rx="4" fill="#f2e5cb" stroke="${ink}" stroke-width="4"/>
      <rect x="18" y="18" width="564" height="604" fill="none" stroke="#b9852c" stroke-width="2.4"/>
      <rect x="24" y="24" width="552" height="592" fill="none" stroke="#1c1815" stroke-width="8"/>
      <rect x="32" y="32" width="536" height="576" fill="none" stroke="#d9b25f" stroke-width="1.4"/>
      <text x="48" y="66" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-size="30" fill="#241b17">Grammar of a leaf</text>
      <text x="552" y="66" text-anchor="end" font-family="${sans}" font-size="9.5" letter-spacing="1.8" fill="#7c541f">CODE-DRAWN</text>
      <path d="M 48 78 H 552" stroke="#8d3a2b" stroke-width="1.6"/>
      <g>
        <rect x="38" y="92" width="286" height="492" fill="#e7d6b5" stroke="${ink}" stroke-width="3"/>
        <rect x="46" y="100" width="270" height="476" fill="#1e5b48" stroke="${ink}" stroke-width="2.4"/>
        <g transform="translate(181 306) scale(0.86) translate(-213 -300)">
        <path d="M 60 552 L 60 300 C 60 232 104 196 168 176 C 208 164 246 152 272 130 C 280 142 288 152 300 160 C 340 180 366 220 366 300 L 366 552 Z" fill="#f0dfbc" stroke="${ink}" stroke-width="3"/>
        <path d="M 60 300 C 60 232 104 196 168 176 C 208 164 246 152 272 130" fill="none" stroke="#1b1815" stroke-width="10"/>
        <path d="M 60 300 C 60 232 104 196 168 176 C 208 164 246 152 272 130" fill="none" stroke="#c18d2f" stroke-width="6"/>
        <path d="M 60 300 C 60 232 104 196 168 176 C 208 164 246 152 272 130" fill="none" stroke="#f8e2a9" stroke-width="1.2"/>
        <path d="M 272 130 C 280 142 288 152 300 160 C 340 180 366 220 366 300" fill="none" stroke="#1b1815" stroke-width="10"/>
        <path d="M 272 130 C 280 142 288 152 300 160 C 340 180 366 220 366 300" fill="none" stroke="#c18d2f" stroke-width="6"/>
        <g fill="#7b2c22" stroke="${ink}" stroke-width="1.2">
          <circle cx="62" cy="300" r="7"/><circle cx="78" cy="262" r="7"/><circle cx="106" cy="228" r="7"/><circle cx="146" cy="202" r="7"/><circle cx="190" cy="186" r="7"/><circle cx="234" cy="172" r="7"/><circle cx="262" cy="152" r="7"/><circle cx="278" cy="138" r="7"/>
          <circle cx="366" cy="300" r="7"/><circle cx="350" cy="262" r="7"/><circle cx="322" cy="228" r="7"/><circle cx="282" cy="202" r="7"/><circle cx="238" cy="186" r="7"/><circle cx="194" cy="172" r="7"/><circle cx="166" cy="152" r="7"/><circle cx="150" cy="138" r="7"/>
        </g>
        <path d="M 78 182 Q 151 220 272 144 Q 340 220 350 182" fill="none" stroke="#1b1815" stroke-width="5"/>
        ${Array.from({ length: 17 }, (_, i) => {
          const t = i / 16, left = t <= 0.5, tt = left ? t * 2 : (t - 0.5) * 2;
          const a = left ? qpt({ x: 78, y: 182 }, { x: 175, y: 240 }, { x: 272, y: 144 }, tt) : qpt({ x: 272, y: 144 }, { x: 320, y: 240 }, { x: 350, y: 182 }, tt);
          return `<circle cx="${f(a.x)}" cy="${f(a.y + 5)}" r="5" fill="${i % 2 ? '#e0a139' : '#d58a2d'}" stroke="${ink}" stroke-width="1.4"/>`;
        }).join('')}
        ${[1, 3, 5, 7, 9, 11, 13, 15].map((i) => {
          const t = i / 16, left = t <= 0.5, tt = left ? t * 2 : (t - 0.5) * 2;
          const a = left ? qpt({ x: 78, y: 182 }, { x: 175, y: 240 }, { x: 272, y: 144 }, tt) : qpt({ x: 272, y: 144 }, { x: 320, y: 240 }, { x: 350, y: 182 }, tt);
          const rot = left ? -18 + 30 * tt : 12 - 24 * tt;
          return `<g transform="translate(${f(a.x)} ${f(a.y + 15)}) rotate(${f(rot)})"><ellipse rx="4.4" ry="9.5" fill="#2a7263" stroke="${ink}" stroke-width="1.2"/><path d="M 0 -6 L 0 6" stroke="#e7c77c" stroke-width=".9"/></g>`;
        }).join('')}
        <g transform="translate(213 298)">
          ${Array.from({ length: 16 }, (_, i) => `<ellipse cx="0" cy="-72" rx="8" ry="19" transform="rotate(${i * 22.5})" fill="${i % 2 ? '#2a7263' : '#e7c77c'}" stroke="${ink}" stroke-width="1.5"/>`).join('')}
          <circle r="56" fill="#236253" stroke="${ink}" stroke-width="3"/>
          <circle r="46" fill="none" stroke="#e4be6e" stroke-width="1.8" stroke-dasharray="2 6"/>
          <circle r="28" fill="#1e5b48" stroke="#e4be6e" stroke-width="1.6"/>
        </g>
        <g transform="translate(213 352)">
          <path d="M 0 70 L 0 -58" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="M 0 70 L 0 -58" stroke="#c99a42" stroke-width="5" stroke-linecap="round"/>
          <path d="M 0 -84 L 0 -48 M -17 -70 Q -27 -52 -17 -38 M 17 -70 Q 27 -52 17 -38" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
          <path d="M 0 -84 L 0 -48 M -17 -70 Q -27 -52 -17 -38 M 17 -70 Q 27 -52 17 -38" fill="none" stroke="#c99a42" stroke-width="5.4" stroke-linecap="round"/>
          <path d="M -9 72 L 0 58 L 9 72 Z" fill="#8c3227" stroke="${ink}" stroke-width="2"/>
        </g>
        <g transform="translate(213 508)">
          ${Array.from({ length: 7 }, (_, i) => {
            const x = (i - 3) * 22;
            return `<ellipse cx="${x}" cy="0" rx="21" ry="22" transform="rotate(${(i - 3) * 5} ${x} 0)" fill="${i % 2 ? '#e8c77d' : '#d78f8a'}" stroke="${ink}" stroke-width="2.2"/>`;
          }).join('')}
          <ellipse cx="0" cy="-14" rx="84" ry="12" fill="#a4382c" stroke="${ink}" stroke-width="2.4"/>
          <rect x="-76" y="16" width="152" height="26" fill="#722a22" stroke="${ink}" stroke-width="2.6"/>
          <path d="M -76 22 H 76 M -76 36 H 76" stroke="#c99a42" stroke-width="2"/>
          <path d="M -6 29 L 0 18 L 6 29 L 0 40 Z" fill="#c99a42" stroke="${ink}" stroke-width="1.2"/>
        </g>
        </g>
      </g>
      <g font-family="${sans}" fill="#241b17">
        <g transform="translate(344 98)">
          <circle cx="14" cy="14" r="14" fill="#8d3a2b" stroke="${ink}" stroke-width="2.2"/><text x="14" y="19" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="18" font-weight="700" fill="#f4e6ca">A</text>
          <text x="38" y="12" font-size="12.5" font-weight="700">Cusped prabhavali</text>
          <text x="38" y="30" font-size="10" fill="#5b4a3d">A scalloped arch with a lobe</text>
          <text x="38" y="44" font-size="10" fill="#5b4a3d">at each shoulder, rosettes on</text>
          <text x="38" y="58" font-size="10" fill="#5b4a3d">the curve. Drawn in ink, gold and</text>
          <text x="38" y="72" font-size="10" fill="#5b4a3d">a cream highlight.</text>
        </g>
        <path d="M 344 184 H 558" stroke="#c7a267" stroke-width="1.2"/>
        <g transform="translate(344 196)">
          <circle cx="14" cy="14" r="14" fill="#1e5b48" stroke="${ink}" stroke-width="2.2"/><text x="14" y="19" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="18" font-weight="700" fill="#f4e6ca">B</text>
          <text x="38" y="12" font-size="12.5" font-weight="700">Torana and lotus seat</text>
          <text x="38" y="30" font-size="10" fill="#5b4a3d">Leaf pairs and marigold beads</text>
          <text x="38" y="44" font-size="10" fill="#5b4a3d">hang from a string between the</text>
          <text x="38" y="58" font-size="10" fill="#5b4a3d">pillars. Her feet rest on two</text>
          <text x="38" y="72" font-size="10" fill="#5b4a3d">rows of lotus petals above a</text>
          <text x="38" y="86" font-size="10" fill="#5b4a3d">checked plinth.</text>
        </g>
        <path d="M 344 298 H 558" stroke="#c7a267" stroke-width="1.2"/>
        <g transform="translate(344 310)">
          <circle cx="14" cy="14" r="14" fill="#7c541f" stroke="${ink}" stroke-width="2.2"/><text x="14" y="19" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="18" font-weight="700" fill="#f4e6ca">C</text>
          <text x="38" y="12" font-size="12.5" font-weight="700">Three pattern fields</text>
          <text x="38" y="30" font-size="10" fill="#5b4a3d">Border diamonds, cloth checks</text>
          <text x="38" y="44" font-size="10" fill="#5b4a3d">and a rug lattice. Patterns stay</text>
          <text x="38" y="58" font-size="10" fill="#5b4a3d">quiet so faces and hands lead.</text>
          <g transform="translate(0 72)">
            <rect x="0" y="0" width="64" height="34" fill="#17120f" stroke="${ink}" stroke-width="2"/>
            <path d="M 32 5 L 55 17 L 32 29 L 9 17 Z" fill="none" stroke="#c99a42" stroke-width="2.4"/><circle cx="32" cy="17" r="4" fill="#c99a42"/>
            <rect x="72" y="0" width="64" height="34" fill="#9d3a2b" stroke="${ink}" stroke-width="2"/>
            <path d="M 72 0 L 104 34 M 104 0 L 136 34 M 88 0 L 132 42 M 72 10 L 108 34" stroke="#e8c77d" stroke-width="1.2" opacity=".8"/>
            <rect x="144" y="0" width="64" height="34" fill="#7a2d24" stroke="${ink}" stroke-width="2"/>
            <path d="M 176 5 L 198 17 L 176 29 L 154 17 Z" fill="none" stroke="#e8c77d" stroke-width="1.6"/><circle cx="176" cy="17" r="3" fill="#e8c77d"/>
            <text x="0" y="48" font-size="8.8" fill="#5b4a3d">band</text><text x="72" y="48" font-size="8.8" fill="#5b4a3d">cloth</text><text x="144" y="48" font-size="8.8" fill="#5b4a3d">rug</text>
          </g>
        </g>
        <path d="M 344 444 H 558" stroke="#c7a267" stroke-width="1.2"/>
        <g transform="translate(344 458)">
          <text x="0" y="12" font-size="10" fill="#5b4a3d">Low relief belongs only on gold:</text>
          <text x="0" y="26" font-size="10" fill="#5b4a3d">crowns, jewellery, weapons, the</text>
          <text x="0" y="40" font-size="10" fill="#5b4a3d">arch and the seat. Faces, hands</text>
          <text x="0" y="54" font-size="10" fill="#5b4a3d">and cloth stay flat pigment under</text>
          <text x="0" y="68" font-size="10" fill="#5b4a3d">one fine dark line.</text>
        </g>
      </g>
      <text x="48" y="608" font-family="${sans}" font-size="9" letter-spacing="1.4" fill="#7c541f">THE DASARA PATTAM · PREVIEW 02</text>
    </g>`;
    return s;
  }

  window.DASARA_PAINTINGS = { render: render, motifPlate: motifPlate };
})();
