(function () {
  'use strict';

  var DAYS = window.DASARA_CHAPTERS || [];
  var PAINT = window.DASARA_PAINTINGS || {};
  var TOTAL = DAYS.length;
  var LEAF_MS = 7000;

  if (!TOTAL || typeof PAINT.render !== 'function') {
    return;
  }

  var $ = function (id) { return document.getElementById(id); };
  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  var cap = function (s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }

  var el = {
    body: document.body,
    band: $('pattam'),
    stage: $('pattamStage'),
    patta: $('patta'),
    pattaMat: $('pattaMat'),
    pattaFrame: $('pattaFrame'),
    stageCount: $('stageCount'),
    stageTithi: $('stageTithi'),
    stageTone: $('stageTone'),
    prevBtn: $('prevBtn'),
    nextBtn: $('nextBtn'),
    motionBtn: $('motionBtn'),
    motionStatus: $('motionStatus'),
    soundBtn: $('soundBtn'),
    playBtn: $('playBtn'),
    playLabel: $('playLabel'),
    playTrack: $('playTrack'),
    playProgress: $('playProgress'),
    playNote: $('playNote'),
    leafGrid: $('leafGrid'),
    dayRail: $('dayRail'),
    ledgerBody: $('ledgerBody'),
    dayPanel: $('dayPanel'),
    announcer: $('dayAnnouncer'),
    motifPlate: $('motifPlate'),
    day10Link: null
  };

  var current = 0;
  var rendered = false;
  var leafButtons = [];
  var railButtons = [];

  /* ------------------------------------------------------------------ */
  /* Data formatting                                                     */
  /* ------------------------------------------------------------------ */

  function weaponText(day) {
    var text = String(day.weapons || '').replace(/^Eight arms:\s*/i, '');
    return cap(text);
  }

  function finePrint(day) {
    var parts = [];
    if (day.frieze) {
      parts.push('Vermilion and gold is the festival palette for Dashami; the 2026 Navaratri colour list stops at nine nights and does not name a colour for Day 10.');
      parts.push('Chamundeshwari is not a tenth Navadurga. The lion is her vahana; the elephant and golden howdah belong to the Jamboo Savari.');
    } else {
      if (day.n === 9) {
        parts.push('Day 9 holds 19 and 20 October: the nine-form Navadurga list reaches Siddhidatri on 19 October, while the official calendar gives a second Ashtami on 20 October.');
      }
      parts.push(day.colorName + ' is the 2026 Navaratri colour cue from published guides; the palace calendar lists rites, not colours.');
    }
    return parts.join(' ');
  }

  /* ------------------------------------------------------------------ */
  /* Static decks: hero leaves, day rail, ledger                         */
  /* ------------------------------------------------------------------ */

  function leafArch() {
    return '<svg viewBox="0 0 44 54" aria-hidden="true" focusable="false">'
      + '<path class="leaf-arch" d="M 4 52 L 4 23 Q 4 14 11 11 Q 17 8 20 4 Q 22 2 22 1 Q 22 2 24 4 Q 27 8 33 11 Q 40 14 40 23 L 40 52 Z"/>'
      + '<path class="leaf-inner" d="M 9 49 L 9 25 Q 9 18 15 15 Q 19 13 22 9 Q 25 13 29 15 Q 35 18 35 25 L 35 49 Z"/>'
      + '<circle class="leaf-dot" cx="22" cy="27" r="4.2"/>'
      + '</svg>';
  }

  function buildLeaves() {
    if (!el.leafGrid) return;
    var html = '';
    DAYS.forEach(function (d, i) {
      html += '<button class="leaf-btn" type="button" data-open-day="' + i + '" style="--leaf:' + esc(d.colorHex) + '" aria-label="Open Day ' + d.n + ', ' + esc(d.name) + '">'
        + leafArch()
        + '<span class="leaf-num">' + pad2(d.n) + '</span>'
        + '<span class="leaf-name">' + esc(d.shortName) + '</span>'
        + '</button>';
    });
    el.leafGrid.innerHTML = html;
    leafButtons = Array.prototype.slice.call(el.leafGrid.querySelectorAll('.leaf-btn'));
  }

  function buildRail() {
    if (!el.dayRail) return;
    var html = '';
    DAYS.forEach(function (d, i) {
      html += '<button class="rail-btn" type="button" data-day="' + i + '" style="--accent:' + esc(d.colorHex) + '" aria-label="Day ' + d.n + ', ' + esc(d.name) + ', ' + esc(d.tithi) + '">'
        + '<span class="rail-num">' + pad2(d.n) + '</span>'
        + '<span class="rail-name">' + esc(d.shortName) + '</span>'
        + '<span class="rail-tithi">' + esc(d.tithi) + '</span>'
        + '</button>';
    });
    el.dayRail.innerHTML = html;
    railButtons = Array.prototype.slice.call(el.dayRail.querySelectorAll('.rail-btn'));
  }

  function buildLedger() {
    if (!el.ledgerBody) return;
    var html = '';
    DAYS.forEach(function (d, i) {
      html += '<tr' + (d.frieze ? ' class="ledger-day10"' : '') + '>'
        + '<td><button class="ledger-jump" type="button" data-day="' + i + '" aria-label="Open Day ' + d.n + ', ' + esc(d.name) + ' in the pattam">'
        + '<strong>Day ' + pad2(d.n) + '</strong><span>' + esc(d.tithi) + '</span><em>' + esc(d.date) + '</em></button></td>'
        + '<td class="ledger-form"><strong>' + esc(d.name) + '</strong><span>' + esc(d.meaning) + '</span></td>'
        + '<td class="ledger-cell"><b>' + esc(d.vahana) + '</b><small>' + esc(weaponText(d)) + '</small></td>'
        + '<td class="ledger-cell"><b>' + esc(d.hill) + '</b><small>' + esc(d.hillNote) + '</small></td>'
        + '<td class="ledger-cell"><b>' + esc(d.palaceLabel) + '</b><small>' + esc(d.palaceNote) + '</small></td>'
        + '</tr>';
    });
    el.ledgerBody.innerHTML = html;
    el.day10Link = el.ledgerBody.querySelector('.ledger-day10 .ledger-jump');
  }

  /* ------------------------------------------------------------------ */
  /* Day panel                                                           */
  /* ------------------------------------------------------------------ */

  function panelHTML(d) {
    var sources = (d.sources || []).map(function (s) {
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>';
    }).join('');

    return ''
      + '<div class="panel-top">'
      +   '<span class="panel-day">Day ' + pad2(d.n) + ' &middot; ' + esc(d.tithi) + '</span>'
      +   '<span class="panel-color"><span class="chip" style="background:' + esc(d.colorHex) + '"></span>' + esc(d.colorName) + '</span>'
      + '</div>'
      + '<div class="panel-title-row">'
      +   '<div><h3>' + esc(d.name) + '</h3><p class="panel-kn" lang="kn">' + esc(d.kannada) + '</p></div>'
      +   '<span class="panel-roman" aria-hidden="true">' + esc(d.roman) + '</span>'
      + '</div>'
      + '<p class="panel-meaning">' + esc(d.meaning) + '</p>'
      + '<p class="panel-lede">' + esc(d.lede) + '</p>'
      + '<div class="panel-block">'
      +   '<h4>In Mysuru</h4>'
      +   '<dl class="panel-rows">'
      +     '<div class="panel-row"><dt>Chamundi Hill</dt><dd><strong>' + esc(d.hill) + '</strong><span>' + esc(d.hillNote) + '</span></dd></div>'
      +     '<div class="panel-row"><dt>Palace and city</dt><dd><strong>' + esc(d.palaceLabel) + '</strong><span>' + esc(d.palaceNote) + '</span></dd></div>'
      +   '</dl>'
      + '</div>'
      + '<div class="panel-anchor">'
      +   '<h4>' + esc(d.anchorTitle) + '</h4>'
      +   '<p>' + esc(d.anchorText) + '</p>'
      + '</div>'
      + '<div class="panel-symbols">'
      +   '<div><span class="sym-label">Vahana and mount</span><span class="sym-val">' + esc(d.vahana) + '</span></div>'
      +   '<div><span class="sym-label">Emblems and weapons</span><span class="sym-val">' + esc(weaponText(d)) + '</span></div>'
      +   '<div><span class="sym-label">Form in the painting</span><span class="sym-val">' + esc(cap(d.posture)) + '; ' + d.arms + ' arms</span></div>'
      +   '<div><span class="sym-label">Date in 2026</span><span class="sym-val">' + esc(d.dateLong) + '</span></div>'
      + '</div>'
      + '<div class="panel-src" aria-label="Sources for this day">' + sources + '</div>'
      + '<p class="panel-fine">' + esc(finePrint(d)) + '</p>'
      + '<div class="panel-foot">'
      +   '<button type="button" class="panel-turn" id="panelPrev">Previous leaf</button>'
      +   '<span class="panel-count">' + pad2(d.n) + ' / ' + pad2(TOTAL) + '</span>'
      +   '<button type="button" class="panel-turn" id="panelNext">Next leaf</button>'
      + '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* Rendering a day                                                     */
  /* ------------------------------------------------------------------ */

  function showDay(index, opts) {
    opts = opts || {};
    var d = DAYS[index];
    if (!d) return;
    current = index;

    el.patta.innerHTML = PAINT.render(d);

    if (el.pattaFrame && rendered && opts.dir && motionOn && el.pattaFrame.animate) {
      el.pattaFrame.animate(
        [
          { opacity: 0.45, transform: 'translateX(' + (opts.dir > 0 ? 12 : -12) + 'px)' },
          { opacity: 1, transform: 'translateX(0)' }
        ],
        { duration: 300, easing: 'cubic-bezier(.2, .8, .2, 1)' }
      );
    }

    if (el.stage) el.stage.style.setProperty('--day-color', d.colorHex);
    if (el.stageCount) el.stageCount.textContent = 'Leaf ' + pad2(d.n) + ' / ' + pad2(TOTAL);
    if (el.stageTithi) el.stageTithi.textContent = d.tithi + ' \u00b7 ' + d.dateLong;
    if (el.stageTone) el.stageTone.textContent = d.colorName;

    railButtons.forEach(function (btn, i) {
      var on = i === index;
      btn.classList.toggle('is-active', on);
      if (on) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    leafButtons.forEach(function (btn, i) {
      if (i === index) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    if (el.day10Link) {
      if (index === TOTAL - 1) el.day10Link.setAttribute('aria-current', 'true');
      else el.day10Link.removeAttribute('aria-current');
    }

    if (el.dayPanel) el.dayPanel.innerHTML = panelHTML(d);
    if (el.announcer && opts.announce !== false) {
      el.announcer.textContent = 'Day ' + d.n + ', ' + d.name + ', ' + d.tithi + ', ' + d.dateLong + '.';
    }

    if (opts.focus) {
      var target = document.getElementById(opts.focus);
      if (target) target.focus({ preventScroll: true });
    }

    rendered = true;
    if (soundOn) ringBell();
  }

  function jumpToStage() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el.band) el.band.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (el.prevBtn) el.prevBtn.focus({ preventScroll: true });
  }

  function userGo(index, opts) {
    opts = opts || {};
    var next = ((index % TOTAL) + TOTAL) % TOTAL;
    stopPlay();
    showDay(next, { announce: true, dir: opts.dir || 0, focus: opts.focus });
    if (opts.scroll) jumpToStage();
  }

  /* ------------------------------------------------------------------ */
  /* Motion preference                                                   */
  /* ------------------------------------------------------------------ */

  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var motionOn = !(reduceQuery && reduceQuery.matches);
  var motionUser = false;

  function applyMotion() {
    if (el.body) el.body.classList.toggle('motion-off', !motionOn);
    if (el.motionBtn) {
      el.motionBtn.textContent = motionOn ? 'Motion on' : 'Motion off';
      el.motionBtn.classList.toggle('is-on', motionOn);
      el.motionBtn.setAttribute('aria-label', motionOn ? 'Turn decorative motion off' : 'Turn decorative motion on');
    }
    if (el.motionStatus) {
      el.motionStatus.textContent = motionOn
        ? 'Motion is on: flames, petals and stars move; faces, hands and vahanas stay still.'
        : 'Motion is off: paintings are held still.';
    }
  }

  if (el.motionBtn) {
    el.motionBtn.addEventListener('click', function () {
      motionOn = !motionOn;
      motionUser = true;
      applyMotion();
    });
  }
  if (reduceQuery) {
    var onReduceChange = function (event) {
      if (motionUser) return;
      motionOn = !event.matches;
      applyMotion();
    };
    if (typeof reduceQuery.addEventListener === 'function') reduceQuery.addEventListener('change', onReduceChange);
    else if (typeof reduceQuery.addListener === 'function') reduceQuery.addListener(onReduceChange);
  }

  /* ------------------------------------------------------------------ */
  /* Sound: opt-in ambient tanpura drone and soft bell                   */
  /* ------------------------------------------------------------------ */

  var soundOn = false;
  var soundSupported = !!(window.AudioContext || window.webkitAudioContext);
  var audio = null;
  var suspendTimer = 0;

  function makeNoiseBuffer(ctx) {
    var len = Math.floor(ctx.sampleRate * 3);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buf;
  }

  function buildAudio() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    var ctx = new Ctx();
    var master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    var droneGain = ctx.createGain();
    droneGain.gain.value = 0.45;
    droneGain.connect(master);

    var lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 680;
    lowpass.Q.value = 0.4;
    lowpass.connect(droneGain);

    var voices = [
      [110.0, 'sine', 0.035, -4],
      [110.0, 'triangle', 0.015, 3],
      [165.0, 'sine', 0.025, 2],
      [220.0, 'sine', 0.02, -2],
      [330.0, 'sine', 0.01, 4]
    ];
    voices.forEach(function (v) {
      var osc = ctx.createOscillator();
      osc.type = v[1];
      osc.frequency.value = v[0];
      osc.detune.value = v[3];
      var gain = ctx.createGain();
      gain.gain.value = v[2];
      osc.connect(gain);
      gain.connect(lowpass);
      osc.start();
    });

    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain);
    lfoGain.connect(droneGain.gain);
    lfo.start();

    var noise = ctx.createBufferSource();
    noise.buffer = makeNoiseBuffer(ctx);
    noise.loop = true;
    var bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 420;
    bandpass.Q.value = 0.6;
    var windGain = ctx.createGain();
    windGain.gain.value = 0.018;
    noise.connect(bandpass);
    bandpass.connect(windGain);
    windGain.connect(master);
    noise.start();

    var windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.09;
    var windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 0.006;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windGain.gain);
    windLfo.start();

    return { ctx: ctx, master: master };
  }

  function rampMaster(value, seconds) {
    if (!audio) return;
    var now = audio.ctx.currentTime;
    var param = audio.master.gain;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(value, now + seconds);
  }

  function ringBell() {
    if (!audio || !soundOn || audio.ctx.state !== 'running') return;
    var ctx = audio.ctx;
    var t = ctx.currentTime + 0.02;
    var scale = [1, 1.125, 1.25, 1.3333, 1.5, 1.6667, 1.7778, 1.875, 2, 2.25];
    var base = 440 * (scale[current] || 1);
    [
      [base, 0.035, 2.6],
      [base * 2, 0.012, 1.7],
      [base * 3, 0.005, 1.2]
    ].forEach(function (p) {
      var osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = p[0];
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(p[1], t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
      osc.connect(gain);
      gain.connect(audio.master);
      osc.start(t);
      osc.stop(t + p[2] + 0.06);
    });
  }

  function updateSoundUI() {
    if (!el.soundBtn) return;
    if (!soundSupported) {
      el.soundBtn.disabled = true;
      el.soundBtn.textContent = 'Sound unavailable';
      el.soundBtn.setAttribute('aria-pressed', 'false');
      el.soundBtn.setAttribute('aria-label', 'Ambient sound is not available in this browser');
      return;
    }
    el.soundBtn.textContent = soundOn ? 'Sound on' : 'Sound off';
    el.soundBtn.setAttribute('aria-pressed', String(soundOn));
    el.soundBtn.setAttribute('aria-label', soundOn ? 'Turn ambient sound off' : 'Turn ambient sound on');
  }

  function toggleSound() {
    if (!soundSupported) return;
    if (!audio) {
      try {
        audio = buildAudio();
      } catch (err) {
        soundSupported = false;
        updateSoundUI();
        return;
      }
    }
    soundOn = !soundOn;
    updateSoundUI();
    if (soundOn) {
      if (suspendTimer) { clearTimeout(suspendTimer); suspendTimer = 0; }
      var startPromise = audio.ctx.resume();
      var begin = function () {
        if (!soundOn) return;
        rampMaster(0.9, 0.6);
        ringBell();
      };
      if (startPromise && typeof startPromise.then === 'function') startPromise.then(begin).catch(function () {});
      else begin();
    } else {
      rampMaster(0, 0.25);
      suspendTimer = setTimeout(function () {
        suspendTimer = 0;
        if (!soundOn && audio && audio.ctx.state === 'running') {
          try { audio.ctx.suspend(); } catch (err) {}
        }
      }, 320);
    }
  }

  if (el.soundBtn) el.soundBtn.addEventListener('click', toggleSound);
  updateSoundUI();

  /* ------------------------------------------------------------------ */
  /* Ten-night playback                                                  */
  /* ------------------------------------------------------------------ */

  var playWanted = false;
  var playElapsed = 0;
  var playLast = 0;
  var rafId = 0;
  var stageVisible = true;

  function setProgress(p) {
    p = Math.max(0, Math.min(1, p));
    if (el.playProgress) el.playProgress.style.width = (p * 100).toFixed(2) + '%';
    if (el.playTrack) el.playTrack.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  }

  function setPlayUI(playing) {
    if (!el.playBtn) return;
    el.playBtn.classList.toggle('is-playing', playing);
    el.playBtn.setAttribute('aria-pressed', String(playing));
    if (el.playLabel) el.playLabel.textContent = playing ? 'Pause tour' : 'Play ten nights';
    el.playBtn.setAttribute('aria-label', playing ? 'Pause the ten-night tour' : 'Play the ten-night tour');
  }

  function noteForCurrent() {
    if (el.playNote) el.playNote.textContent = 'Leaf ' + pad2(current + 1) + ' of ' + pad2(TOTAL) + ' \u00b7 7 seconds a leaf';
  }

  function pauseTick() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    playLast = 0;
  }

  function resumeTick() {
    if (!playWanted || rafId) return;
    if (document.hidden || !stageVisible) return;
    playLast = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stopPlay(message, keepProgress) {
    var wasPlaying = playWanted;
    playWanted = false;
    pauseTick();
    playElapsed = 0;
    setPlayUI(false);
    if (message) {
      if (el.playNote) el.playNote.textContent = message;
      setProgress(keepProgress ? 1 : 0);
    } else {
      if (wasPlaying || (el.playNote && el.playNote.textContent !== '7 seconds a leaf')) {
        if (el.playNote) el.playNote.textContent = '7 seconds a leaf';
        setProgress(0);
      }
    }
  }

  function tick(now) {
    rafId = 0;
    if (!playWanted) return;
    if (document.hidden || !stageVisible) {
      playLast = 0;
      return;
    }
    if (!playLast) playLast = now;
    playElapsed += now - playLast;
    playLast = now;
    var p = Math.min(playElapsed / LEAF_MS, 1);
    setProgress(p);
    if (p >= 1) {
      if (current >= TOTAL - 1) {
        stopPlay('Tour complete', true);
        return;
      }
      showDay(current + 1, { announce: true, dir: 1 });
      playElapsed = 0;
      setProgress(0);
      noteForCurrent();
    }
    rafId = requestAnimationFrame(tick);
  }

  function startPlay() {
    if (current === TOTAL - 1) {
      showDay(0, { announce: true, dir: 0 });
    }
    playWanted = true;
    playElapsed = 0;
    playLast = 0;
    setProgress(0);
    setPlayUI(true);
    noteForCurrent();
    resumeTick();
  }

  if (el.playBtn) {
    el.playBtn.addEventListener('click', function () {
      if (playWanted) stopPlay();
      else startPlay();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Offscreen and tab visibility pausing                                */
  /* ------------------------------------------------------------------ */

  function pauseArt() {
    if (el.band) el.band.classList.add('is-paused');
  }

  function resumeArt() {
    if (el.band && stageVisible && !document.hidden) el.band.classList.remove('is-paused');
  }

  if ('IntersectionObserver' in window && el.stage) {
    var io = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      stageVisible = !!entry.isIntersecting;
      if (document.hidden) return;
      if (stageVisible) {
        resumeArt();
        if (playWanted) resumeTick();
      } else {
        pauseArt();
        pauseTick();
      }
    }, { threshold: 0.08 });
    io.observe(el.stage);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      pauseArt();
      pauseTick();
      if (audio && audio.ctx.state === 'running') {
        try { audio.ctx.suspend(); } catch (err) {}
      }
    } else {
      resumeArt();
      if (playWanted) resumeTick();
      if (soundOn && audio) {
        try {
          var p = audio.ctx.resume();
          if (p && typeof p.then === 'function') p.catch(function () {});
        } catch (err) {}
      }
    }
  });

  /* ------------------------------------------------------------------ */
  /* Navigation handlers                                                 */
  /* ------------------------------------------------------------------ */

  if (el.leafGrid) {
    el.leafGrid.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('.leaf-btn') : null;
      if (!btn) return;
      var index = parseInt(btn.getAttribute('data-open-day'), 10);
      if (isNaN(index)) return;
      userGo(index, { announce: true, scroll: true });
    });
  }

  if (el.dayRail) {
    el.dayRail.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('.rail-btn') : null;
      if (!btn) return;
      var index = parseInt(btn.getAttribute('data-day'), 10);
      if (isNaN(index)) return;
      userGo(index, { announce: true, scroll: true });
    });
  }

  if (el.ledgerBody) {
    el.ledgerBody.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('.ledger-jump') : null;
      if (!btn) return;
      var index = parseInt(btn.getAttribute('data-day'), 10);
      if (isNaN(index)) return;
      userGo(index, { announce: true, scroll: true });
    });
  }

  if (el.prevBtn) {
    el.prevBtn.addEventListener('click', function () {
      userGo(current - 1, { announce: true, dir: -1 });
    });
  }
  if (el.nextBtn) {
    el.nextBtn.addEventListener('click', function () {
      userGo(current + 1, { announce: true, dir: 1 });
    });
  }

  if (el.dayPanel) {
    el.dayPanel.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('button') : null;
      if (!btn) return;
      if (btn.id === 'panelPrev') {
        userGo(current - 1, { announce: true, dir: -1, focus: 'panelPrev' });
      } else if (btn.id === 'panelNext') {
        userGo(current + 1, { announce: true, dir: 1, focus: 'panelNext' });
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    var target = event.target;
    if (target && target.closest && target.closest('input, textarea, select, .ledger-scroll, [contenteditable="true"]')) return;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    event.preventDefault();
    var delta = event.key === 'ArrowRight' ? 1 : -1;
    var inPanel = target && target.closest && target.closest('#dayPanel');
    var focusId = null;
    if (inPanel) focusId = delta > 0 ? 'panelNext' : 'panelPrev';
    userGo(current + delta, { announce: true, dir: delta, focus: focusId });
  });

  /* ------------------------------------------------------------------ */
  /* Swipe and drag on the painting                                      */
  /* ------------------------------------------------------------------ */

  (function initSwipe() {
    if (!el.pattaMat || !el.pattaFrame) return;
    var drag = null;
    var suppressClick = false;

    function resetFrame(animate) {
      if (!el.pattaFrame) return;
      el.pattaFrame.style.transition = animate ? '' : 'none';
      el.pattaFrame.style.transform = '';
      el.pattaFrame.style.opacity = '';
    }

    el.pattaMat.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target && event.target.closest && event.target.closest('button')) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dy: 0, moved: false };
      suppressClick = false;
      resetFrame(false);
      try { el.pattaMat.setPointerCapture(event.pointerId); } catch (err) {}
    });

    el.pattaMat.addEventListener('pointermove', function (event) {
      if (!drag || event.pointerId !== drag.id) return;
      var dx = event.clientX - drag.x;
      var dy = event.clientY - drag.y;
      drag.dx = dx;
      drag.dy = dy;
      if (!drag.moved) {
        if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          drag.moved = true;
        } else if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
          drag = null;
          resetFrame(true);
          return;
        }
      }
      if (drag.moved) {
        if (event.cancelable) event.preventDefault();
        if (motionOn) {
          var clamped = Math.max(-120, Math.min(120, dx));
          el.pattaFrame.style.transform = 'translateX(' + (clamped * 0.16).toFixed(2) + 'px) rotate(' + (clamped * 0.006).toFixed(3) + 'deg)';
          el.pattaFrame.style.opacity = String(Math.max(0.62, 1 - Math.abs(clamped) / 340));
        }
      }
    }, { passive: false });

    function finishDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      var dx = drag.dx;
      var dy = drag.dy;
      var moved = drag.moved;
      drag = null;
      try { el.pattaMat.releasePointerCapture(event.pointerId); } catch (err) {}
      resetFrame(true);
      if (moved && Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        suppressClick = true;
        var delta = dx < 0 ? 1 : -1;
        userGo(current + delta, { announce: true, dir: delta });
        setTimeout(function () { suppressClick = false; }, 60);
      }
    }

    el.pattaMat.addEventListener('pointerup', finishDrag);
    el.pattaMat.addEventListener('pointercancel', function (event) {
      if (!drag || event.pointerId !== drag.id) return;
      drag = null;
      resetFrame(true);
    });
    el.pattaMat.addEventListener('click', function (event) {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  })();

  /* ------------------------------------------------------------------ */
  /* First paint                                                         */
  /* ------------------------------------------------------------------ */

  buildLeaves();
  buildRail();
  buildLedger();
  if (el.motifPlate) el.motifPlate.innerHTML = PAINT.motifPlate ? PAINT.motifPlate() : '';
  applyMotion();
  updateSoundUI();
  setPlayUI(false);
  setProgress(0);
  if (el.playTrack) el.playTrack.setAttribute('aria-valuetext', 'Not playing');
  showDay(0, { announce: false });

  // Keep the progress description meaningful for assistive tech.
  var progressObserver = setInterval(function () {
    if (!el.playTrack) return;
    el.playTrack.setAttribute('aria-valuetext', playWanted
      ? 'Leaf ' + pad2(current + 1) + ' of ' + pad2(TOTAL) + ', ' + Math.round((playElapsed / LEAF_MS) * 100) + ' percent of this leaf'
      : 'Not playing');
  }, 500);
  window.addEventListener('pagehide', function () { clearInterval(progressObserver); }, { once: true });
})();
