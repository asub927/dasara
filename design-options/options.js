(function () {
  "use strict";

  var DAYS = window.DASARA_CHAPTERS || [];
  var ART = window.DASARA_PAINTINGS;
  if (DAYS.length !== 10 || !ART || typeof ART.render !== "function") return;

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function prefersReduced() {
    return !!(reduceQuery && reduceQuery.matches);
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function hexToRgba(hex, alpha) {
    var clean = String(hex || "").replace("#", "");
    if (clean.length === 3) {
      clean = clean.charAt(0) + clean.charAt(0) + clean.charAt(1) + clean.charAt(1) + clean.charAt(2) + clean.charAt(2);
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "rgba(137, 101, 187, " + alpha + ")";
    var num = parseInt(clean, 16);
    return "rgba(" + ((num >> 16) & 255) + ", " + ((num >> 8) & 255) + ", " + (num & 255) + ", " + alpha + ")";
  }

  var leafUrls = [];

  function rasterizeLeaf(day) {
    return new Promise(function (resolve, reject) {
      try {
        var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1280" width="640" height="819">' +
          ART.render(day) + "</svg>";
        var blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var probe = new Image();
        probe.decoding = "async";
        probe.onload = function () {
          var done = function () { resolve(url); };
          if (typeof probe.decode === "function") {
            probe.decode().then(done, done);
          } else {
            done();
          }
        };
        probe.onerror = function () {
          URL.revokeObjectURL(url);
          reject(new Error("Leaf " + day.n + " failed to rasterize."));
        };
        probe.src = url;
      } catch (err) {
        reject(err);
      }
    });
  }

  /* ------------------------------------------------------------------
     Option A: Worlds over the Pattam
     ------------------------------------------------------------------ */

  var WORLDS = {
    painted: {
      label: "As painted",
      paper: "#e8d8ba",
      ink: "#241b17",
      muted: "#5b473c",
      panel: "#f7eedf",
      line: "rgba(36, 27, 23, 0.22)",
      accent: "#a63d25",
      wash: "none",
      washAlpha: 0,
      f: { b: 1, c: 1, s: 1, h: 0, sep: 0 }
    },
    dawn: {
      label: "Dawn on Chamundi",
      paper: "#ead4c2",
      ink: "#2f2228",
      muted: "#6d4c47",
      panel: "#f8e7da",
      line: "rgba(47, 34, 40, 0.22)",
      accent: "#a53f32",
      wash: "linear-gradient(135deg, rgba(255, 186, 140, 0.92), rgba(142, 126, 180, 0.58))",
      washAlpha: 0.42,
      f: { b: 1.06, c: 0.94, s: 0.92, h: -14, sep: 0.08 }
    },
    golden: {
      label: "Golden hour",
      paper: "#e6c691",
      ink: "#2a1c12",
      muted: "#644326",
      panel: "#f3e1bd",
      line: "rgba(42, 28, 18, 0.24)",
      accent: "#9a4a1c",
      wash: "linear-gradient(135deg, rgba(255, 183, 75, 0.9), rgba(173, 62, 30, 0.52))",
      washAlpha: 0.45,
      f: { b: 1.05, c: 1.05, s: 1.15, h: -7, sep: 0.22 }
    },
    durbar: {
      label: "Durbar",
      paper: "#d8bf94",
      ink: "#24160f",
      muted: "#5c4530",
      panel: "#efe0c2",
      line: "rgba(36, 22, 15, 0.24)",
      accent: "#8d2e1f",
      wash: "linear-gradient(160deg, rgba(92, 43, 20, 0.78), rgba(205, 151, 60, 0.48))",
      washAlpha: 0.44,
      f: { b: 0.93, c: 1.12, s: 0.94, h: -5, sep: 0.18 }
    },
    lamplight: {
      label: "Lamplight",
      paper: "#141a2e",
      ink: "#f3dfb8",
      muted: "#c2b6a3",
      panel: "#1b2238",
      line: "rgba(243, 223, 184, 0.24)",
      accent: "#e6b25d",
      wash: "radial-gradient(circle at 50% 48%, rgba(255, 176, 70, 0.72), rgba(34, 42, 92, 0.46) 54%, rgba(11, 17, 44, 0.72))",
      washAlpha: 0.5,
      dark: true,
      f: { b: 0.66, c: 1.12, s: 0.82, h: 8, sep: 0 }
    },
    monsoon: {
      label: "Monsoon",
      paper: "#c9d0c7",
      ink: "#1c2a2c",
      muted: "#3e514c",
      panel: "#e6ebe4",
      line: "rgba(28, 42, 44, 0.22)",
      accent: "#2d6b6a",
      wash: "linear-gradient(150deg, rgba(61, 112, 118, 0.66), rgba(209, 218, 206, 0.46))",
      washAlpha: 0.42,
      f: { b: 0.97, c: 0.93, s: 0.78, h: 9, sep: 0 }
    },
    vijaya: {
      label: "Vijayadashami",
      paper: "#dab08e",
      ink: "#2a1412",
      muted: "#5e3029",
      panel: "#f1d9c1",
      line: "rgba(42, 20, 18, 0.22)",
      accent: "#b03420",
      wash: "radial-gradient(circle at 72% 30%, rgba(255, 182, 74, 0.9), transparent 44%), linear-gradient(130deg, rgba(156, 39, 30, 0.72), rgba(234, 169, 78, 0.5))",
      washAlpha: 0.45,
      f: { b: 1.03, c: 1.1, s: 1.22, h: -4, sep: 0.12 }
    }
  };

  var MOODS = {
    painted: {
      label: "As painted",
      swatches: ["#e8d8ba", "#b78735", "#a63d25", "#2b2e4a", "#241b17"],
      filter: ""
    },
    sandalwood: {
      label: "Sandalwood",
      swatches: ["#d9b48f", "#b97a4a", "#8f5634", "#5e3b2a", "#f0dfc6"],
      filter: "sepia(0.16) saturate(0.94)"
    },
    turmeric: {
      label: "Turmeric",
      swatches: ["#f2d675", "#e0b23c", "#c78b24", "#8f5d17", "#fff0bd"],
      filter: "sepia(0.1) saturate(1.14) hue-rotate(-7deg)"
    },
    indigo: {
      label: "Indigo",
      swatches: ["#28305c", "#3b4a82", "#5f70a6", "#aeb8d9", "#e7e2d1"],
      filter: "hue-rotate(16deg) saturate(0.84) brightness(0.97)"
    },
    mono: {
      label: "Monochrome",
      swatches: ["#f2ece1", "#c9c0b2", "#8c857b", "#4b4742", "#161513"],
      filter: "grayscale(1) contrast(1.04)"
    }
  };

  var worldsStage = $("#worlds-stage");
  var worldsGrid = $("#worlds-grid");
  var worldsPanel = $("#worlds-panel");
  var worldsOpen = $("#worlds-open");
  var worldsHint = $("#worlds-hint");
  var worldsCloseX = $("#worlds-close-x");
  var worldsClose = $("#worlds-close");
  var worldsReset = $("#worlds-reset");
  var worldsMotion = $("#worlds-motion");
  var worldGrid = $("#world-grid");
  var moodList = $("#mood-list");
  var strengthInput = $("#world-strength");
  var strengthOut = $("#world-strength-out");
  var warmthInput = $("#world-warmth");
  var warmthOut = $("#world-warmth-out");
  var worldWash = $("#world-wash");
  var worldMotes = $("#world-motes");
  var worldStatus = $("#world-status");
  var worldViewPattam = $("#worlds-view-pattam");
  var worldViewNight = $("#worlds-view-night");
  var nightLens = $("#night-lens");
  var nightFrame = $("#night-frame");
  var nightImg = $("#night-img");
  var nightEyebrow = $("#night-eyebrow");
  var nightName = $("#night-name");
  var nightKannada = $("#night-kannada");
  var nightTithi = $("#night-tithi");
  var nightLede = $("#night-lede");
  var nightVahana = $("#night-vahana");
  var nightColour = $("#night-colour");
  var nightPlay = $("#night-play");
  var nightNext = $("#night-next");
  var nightRail = $("#night-rail");
  var nightAnnounce = $("#night-announce");

  var worldOrder = Object.keys(WORLDS);
  var moodOrder = Object.keys(MOODS);
  var worldButtons = {};
  var moodButtons = {};
  var nightButtons = [];
  var panelOpen = false;
  var worldView = "pattam";
  var nightDay = 7;
  var nightPlaying = false;
  var nightTimer = null;
  var nightSwapTimer = null;
  var washTimer = null;
  var worldsState = {
    world: "painted",
    mood: "painted",
    strength: 100,
    warmth: 0,
    motion: !prefersReduced()
  };

  function filterFor(world, strength, warmth, moodKey) {
    var s = clamp(strength, 0, 100) / 100;
    var w = clamp(warmth, -100, 100) / 100;
    var f = world.f || {};
    var b = 1 + (((f.b == null ? 1 : f.b) - 1) * s) + (w * 0.025);
    var c = 1 + (((f.c == null ? 1 : f.c) - 1) * s) + (w * 0.012);
    var sat = Math.max(0, 1 + (((f.s == null ? 1 : f.s) - 1) * s) + (w * 0.06));
    var hue = ((f.h || 0) * s) - (w * 6);
    var sep = Math.max(0, ((f.sep || 0) * s) + (Math.max(w, 0) * 0.16) + (Math.max(-w, 0) * 0.015));
    var parts = [
      "brightness(" + b.toFixed(3) + ")",
      "contrast(" + c.toFixed(3) + ")",
      "saturate(" + sat.toFixed(3) + ")",
      "hue-rotate(" + hue.toFixed(1) + "deg)",
      "sepia(" + sep.toFixed(3) + ")"
    ];
    var mood = MOODS[moodKey] && MOODS[moodKey].filter;
    if (mood) parts.push(mood);
    return parts.join(" ");
  }

  function buildWorlds() {
    DAYS.forEach(function (d) {
      var cell = document.createElement("div");
      cell.className = "leaf-cell";
      cell.dataset.day = String(d.n);

      var frame = document.createElement("span");
      frame.className = "leaf-frame";
      var img = document.createElement("img");
      img.dataset.leafDay = String(d.n);
      img.alt = "Day " + d.n + ", " + d.name + ". Code-painted pattam leaf.";
      img.decoding = "async";
      img.draggable = false;
      frame.appendChild(img);

      var open = document.createElement("button");
      open.type = "button";
      open.className = "leaf-open";
      open.setAttribute("aria-label", "Open Day " + d.n + ", " + d.name + " in the night lens");
      open.appendChild(frame);
      open.addEventListener("click", function () {
        nightDay = d.n;
        setWorldsView("night");
        if (nightButtons[d.n - 1]) nightButtons[d.n - 1].focus({ preventScroll: true });
      });

      var label = document.createElement("span");
      label.className = "leaf-label";
      var full = document.createElement("span");
      full.className = "leaf-full";
      full.textContent = pad2(d.n) + " · " + d.name.toUpperCase();
      var shortLabel = document.createElement("span");
      shortLabel.className = "leaf-short";
      shortLabel.textContent = pad2(d.n) + " · " + (d.shortName || d.name).toUpperCase();
      label.appendChild(full);
      label.appendChild(shortLabel);

      cell.appendChild(open);
      cell.appendChild(label);
      worldsGrid.appendChild(cell);
    });

    for (var i = 0; i < 14; i += 1) {
      var mote = document.createElement("b");
      mote.style.left = (5 + ((i * 37 + 11) % 90)) + "%";
      mote.style.top = (38 + ((i * 23 + 7) % 55)) + "%";
      mote.style.setProperty("--size", (2 + (i % 4)) + "px");
      mote.style.setProperty("--dur", (9 + ((i * 1.7) % 9)).toFixed(1) + "s");
      mote.style.setProperty("--delay", "-" + (i * 1.3).toFixed(1) + "s");
      mote.style.setProperty("--dx", ((i % 2 ? 1 : -1) * (14 + ((i * 9) % 30))) + "px");
      worldMotes.appendChild(mote);
    }

    worldOrder.forEach(function (key) {
      var world = WORLDS[key];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "world-option";
      btn.dataset.world = key;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.setAttribute("aria-label", world.label);

      var wrap = document.createElement("span");
      wrap.className = "world-thumb-wrap";
      wrap.style.setProperty("--thumb-bg", world.paper);
      wrap.style.setProperty("--thumb-wash", world.wash || "none");
      wrap.style.setProperty("--thumb-alpha", String(world.washAlpha || 0));
      wrap.style.setProperty("--thumb-filter", key === "painted" ? "none" : filterFor(world, 100, 0, "painted"));

      var img = document.createElement("img");
      img.dataset.leafDay = "7";
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      wrap.appendChild(img);

      var label = document.createElement("span");
      label.textContent = world.label;

      btn.appendChild(wrap);
      btn.appendChild(label);
      btn.addEventListener("click", function () { setWorld(key); });
      worldGrid.appendChild(btn);
      worldButtons[key] = btn;
    });

    moodList.setAttribute("role", "radiogroup");
    moodList.setAttribute("aria-label", "Colour mood");
    moodOrder.forEach(function (key) {
      var mood = MOODS[key];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood-option";
      btn.dataset.mood = key;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.setAttribute("aria-label", mood.label + " colour mood");

      var name = document.createElement("span");
      name.className = "mood-name";
      var dot = document.createElement("span");
      dot.className = "radio-dot";
      dot.setAttribute("aria-hidden", "true");
      name.appendChild(dot);
      name.appendChild(document.createTextNode(mood.label));

      var swatches = document.createElement("span");
      swatches.className = "swatches";
      swatches.setAttribute("aria-hidden", "true");
      mood.swatches.forEach(function (colour) {
        var chip = document.createElement("b");
        chip.style.background = colour;
        swatches.appendChild(chip);
      });

      btn.appendChild(name);
      btn.appendChild(swatches);
      btn.addEventListener("click", function () { setMood(key); });
      moodList.appendChild(btn);
      moodButtons[key] = btn;
    });

    wireRadioKeys(worldGrid, worldOrder, worldButtons, setWorld);
    wireRadioKeys(moodList, moodOrder, moodButtons, setMood);
    buildNightRail();
  }

  function buildNightRail() {
    DAYS.forEach(function (d) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "night-lamp";
      btn.dataset.day = String(d.n);
      btn.style.setProperty("--lamp-cue", d.colorHex);
      btn.setAttribute("aria-label", "Night " + d.n + ", " + d.name + ". " + d.tithi + ".");
      btn.setAttribute("aria-pressed", "false");

      var diya = document.createElement("span");
      diya.className = "diya";
      diya.setAttribute("aria-hidden", "true");
      var flame = document.createElement("i");
      flame.setAttribute("aria-hidden", "true");
      diya.appendChild(flame);

      var num = document.createElement("span");
      num.className = "lamp-num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = pad2(d.n);

      btn.appendChild(diya);
      btn.appendChild(num);
      btn.addEventListener("click", function () {
        stopNightPlay();
        showNightDay(d.n, { announce: true });
      });
      nightRail.appendChild(btn);
      nightButtons.push(btn);
    });

    nightRail.addEventListener("keydown", function (e) {
      var btn = e.target.closest ? e.target.closest(".night-lamp") : null;
      if (!btn || !nightRail.contains(btn)) return;
      var index = parseInt(btn.dataset.day, 10) - 1;
      if (index < 0) return;
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % DAYS.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + DAYS.length) % DAYS.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = DAYS.length - 1;
      else return;
      e.preventDefault();
      stopNightPlay();
      var d = DAYS[next];
      showNightDay(d.n, { announce: true });
      nightButtons[next].focus();
    });
  }

  function wireRadioKeys(container, order, buttons, choose) {
    container.addEventListener("keydown", function (e) {
      var btn = e.target.closest ? e.target.closest('[role="radio"]') : null;
      if (!btn || !container.contains(btn)) return;
      var key = btn.dataset.world || btn.dataset.mood;
      var index = order.indexOf(key);
      if (index < 0) return;

      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % order.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + order.length) % order.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = order.length - 1;
      else return;

      e.preventDefault();
      var nextKey = order[next];
      choose(nextKey);
      if (buttons[nextKey]) buttons[nextKey].focus();
    });
  }

  function pulseWorldWash() {
    if (prefersReduced() || !worldsState.motion) return;
    worldsStage.classList.remove("is-washing");
    void worldsStage.offsetWidth;
    worldsStage.classList.add("is-washing");
    clearTimeout(washTimer);
    washTimer = setTimeout(function () {
      worldsStage.classList.remove("is-washing");
    }, 640);
  }

  function setWorld(key) {
    if (!WORLDS[key]) return;
    var changed = worldsState.world !== key;
    worldsState.world = key;
    if (changed) pulseWorldWash();
    applyWorlds();
  }

  function setMood(key) {
    if (!MOODS[key]) return;
    worldsState.mood = key;
    applyWorlds();
  }

  function updateWorldsHint() {
    if (worldView === "night") {
      worldsHint.textContent = panelOpen
        ? "Change the world over the selected night."
        : "Pick a lamp, or play the ten nights.";
    } else {
      worldsHint.textContent = panelOpen
        ? "Try a world, a colour mood and the sliders."
        : "Open Worlds, then change the night.";
    }
  }

  function setPanel(open, restoreFocus) {
    panelOpen = !!open;
    worldsPanel.hidden = !panelOpen;
    worldsStage.classList.toggle("panel-open", panelOpen);
    worldsOpen.setAttribute("aria-expanded", String(panelOpen));
    updateWorldsHint();
    if (!panelOpen && restoreFocus) worldsOpen.focus();
  }

  function updateNightPlayUI() {
    nightPlay.textContent = nightPlaying ? "Pause the nights" : "Play the ten nights";
    nightPlay.setAttribute("aria-pressed", String(nightPlaying));
  }

  function stopNightPlay() {
    clearTimeout(nightTimer);
    nightTimer = null;
    nightPlaying = false;
    updateNightPlayUI();
  }

  function scheduleNightPlay() {
    clearTimeout(nightTimer);
    nightTimer = setTimeout(function () {
      if (!nightPlaying) return;
      if (nightDay >= DAYS.length) {
        stopNightPlay();
        return;
      }
      showNightDay(nightDay + 1, { announce: true });
      if (nightDay >= DAYS.length) stopNightPlay();
      else scheduleNightPlay();
    }, 3600);
  }

  function startNightPlay() {
    clearTimeout(nightTimer);
    if (nightDay >= DAYS.length) showNightDay(1, { announce: true });
    nightPlaying = true;
    updateNightPlayUI();
    scheduleNightPlay();
  }

  function showNightDay(day, opts) {
    opts = opts || {};
    var target = clamp(Math.round(day), 1, DAYS.length);
    var d = DAYS[target - 1];
    nightDay = target;
    nightLens.dataset.day = String(target);
    nightLens.style.setProperty("--night-cue", d.colorHex);
    worldsStage.dataset.night = String(target);

    nightEyebrow.textContent = "Night " + pad2(target) + " of ten";
    nightName.textContent = d.name;
    nightKannada.textContent = d.kannada;
    nightTithi.textContent = d.tithi + " · " + d.dateLong;
    nightLede.textContent = d.lede;
    nightVahana.textContent = d.vahana;
    nightColour.textContent = d.colorName;
    nightImg.alt = "Day " + target + ", " + d.name + ". Code-painted pattam leaf.";
    if (leafUrls[target - 1]) nightImg.src = leafUrls[target - 1];
    nightImg.style.filter = filterFor(WORLDS[worldsState.world], worldsState.strength, worldsState.warmth, worldsState.mood);
    nightNext.textContent = target >= DAYS.length ? "First night →" : "Next night →";

    nightButtons.forEach(function (btn) {
      var on = parseInt(btn.dataset.day, 10) === target;
      btn.setAttribute("aria-pressed", String(on));
      btn.tabIndex = on ? 0 : -1;
    });

    var cells = worldsGrid.querySelectorAll(".leaf-cell");
    for (var i = 0; i < cells.length; i += 1) {
      cells[i].classList.toggle("is-selected", parseInt(cells[i].dataset.day, 10) === target);
    }

    if (!opts.instant) {
      nightFrame.classList.remove("is-swapping");
      void nightFrame.offsetWidth;
      nightFrame.classList.add("is-swapping");
      clearTimeout(nightSwapTimer);
      nightSwapTimer = setTimeout(function () {
        nightFrame.classList.remove("is-swapping");
      }, 480);
    }
    if (opts.announce) {
      nightAnnounce.textContent = "Night " + target + ", " + d.name + ". " + d.tithi + ". " + d.dateLong + ".";
    }
  }

  function setWorldsView(mode) {
    var next = mode === "night" ? "night" : "pattam";
    var changed = next !== worldView;
    worldView = next;
    var isNight = next === "night";
    worldsGrid.hidden = isNight;
    nightLens.hidden = !isNight;
    worldViewPattam.classList.toggle("is-active", !isNight);
    worldViewNight.classList.toggle("is-active", isNight);
    worldViewPattam.setAttribute("aria-pressed", String(!isNight));
    worldViewNight.setAttribute("aria-pressed", String(isNight));
    worldsStage.classList.toggle("night-view", isNight);
    worldsStage.dataset.view = next;
    if (!isNight) stopNightPlay();
    updateWorldsHint();
    applyWorlds();
    if (isNight) showNightDay(nightDay, { instant: !changed, announce: changed });
  }

  function applyWorlds() {
    var world = WORLDS[worldsState.world];
    var strength = clamp(worldsState.strength, 0, 100);
    var warmth = clamp(worldsState.warmth, -100, 100);
    var mood = MOODS[worldsState.mood];

    worldsStage.dataset.world = worldsState.world;
    worldsStage.dataset.mood = worldsState.mood;
    worldsStage.classList.toggle("is-dark", !!world.dark);
    worldsStage.classList.toggle("motion-off", !worldsState.motion);

    worldsStage.style.setProperty("--w-paper", world.paper);
    worldsStage.style.setProperty("--w-ink", world.ink);
    worldsStage.style.setProperty("--w-muted", world.muted);
    worldsStage.style.setProperty("--w-panel", world.panel);
    worldsStage.style.setProperty("--w-line", world.line);
    worldsStage.style.setProperty("--w-accent", world.accent);

    var filter = filterFor(world, strength, warmth, worldsState.mood);
    var images = worldsGrid.querySelectorAll("img");
    for (var i = 0; i < images.length; i += 1) images[i].style.filter = filter;
    if (nightImg) nightImg.style.filter = filter;

    var washRest = (world.washAlpha || 0) * (strength / 100);
    worldWash.style.background = world.wash || "none";
    worldWash.style.opacity = String(washRest);
    worldsStage.style.setProperty("--wash-rest", String(washRest));

    worldOrder.forEach(function (key) {
      var btn = worldButtons[key];
      var on = key === worldsState.world;
      btn.setAttribute("aria-checked", String(on));
      btn.tabIndex = on ? 0 : -1;
    });
    moodOrder.forEach(function (key) {
      var btn = moodButtons[key];
      var on = key === worldsState.mood;
      btn.setAttribute("aria-checked", String(on));
      btn.tabIndex = on ? 0 : -1;
    });

    strengthInput.value = String(strength);
    warmthInput.value = String(warmth);
    strengthOut.textContent = strength + "%";
    warmthOut.textContent = (warmth > 0 ? "+" : "") + warmth;
    strengthInput.setAttribute("aria-valuetext", strength + " percent");
    warmthInput.setAttribute("aria-valuetext", (warmth > 0 ? "+" : "") + warmth + " warmth");
    worldsMotion.checked = worldsState.motion;

    var status = strength === 0 ? "Painted base" : world.label;
    if (mood.label !== world.label) status += " · " + mood.label;
    if (!worldsState.motion) status += " · still";
    worldStatus.textContent = status;
  }

  function resetWorlds() {
    worldsState.world = "painted";
    worldsState.mood = "painted";
    worldsState.strength = 100;
    worldsState.warmth = 0;
    worldsState.motion = !prefersReduced();
    applyWorlds();
  }

  worldViewPattam.addEventListener("click", function () { setWorldsView("pattam"); });
  worldViewNight.addEventListener("click", function () { setWorldsView("night"); });
  nightPlay.addEventListener("click", function () {
    if (nightPlaying) stopNightPlay();
    else startNightPlay();
  });
  nightNext.addEventListener("click", function () {
    stopNightPlay();
    showNightDay(nightDay >= DAYS.length ? 1 : nightDay + 1, { announce: true });
  });

  worldsOpen.addEventListener("click", function () {
    setPanel(!panelOpen, false);
  });
  worldsCloseX.addEventListener("click", function () { setPanel(false, true); });
  worldsClose.addEventListener("click", function () { setPanel(false, true); });
  worldsReset.addEventListener("click", resetWorlds);
  worldsStage.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panelOpen) {
      e.preventDefault();
      setPanel(false, true);
    }
  });
  strengthInput.addEventListener("input", function () {
    worldsState.strength = clamp(parseInt(strengthInput.value, 10) || 0, 0, 100);
    applyWorlds();
  });
  warmthInput.addEventListener("input", function () {
    worldsState.warmth = clamp(parseInt(warmthInput.value, 10) || 0, -100, 100);
    applyWorlds();
  });
  worldsMotion.addEventListener("change", function () {
    worldsState.motion = worldsMotion.checked;
    applyWorlds();
  });

  function handleReduceChange() {
    if (prefersReduced() && worldsState.motion) {
      worldsState.motion = false;
      applyWorlds();
    }
  }
  if (reduceQuery) {
    if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", handleReduceChange);
    else if (reduceQuery.addListener) reduceQuery.addListener(handleReduceChange);
  }

  /* ------------------------------------------------------------------
     Option B: The Unrolled Procession
     ------------------------------------------------------------------ */

  var scrollViewport = $("#scroll-viewport");
  var scrollTrack = $("#scroll-track");
  var scrollCaption = $("#scroll-caption");
  var scrollDayLabel = $("#scroll-day-label");
  var scrollBar = $("#scroll-progress-bar");
  var scrollPrev = $("#scroll-prev");
  var scrollNext = $("#scroll-next");
  var scrollAnnounce = $("#scroll-announce");
  var scrollSky = $(".scroll-sky");
  var scrollCards = [];
  var scrollActive = 7;
  var scrollInitialized = false;
  var scrollIgnoreClick = false;
  var scrollProgrammaticUntil = 0;
  var scrollProgrammaticTimer = null;
  var scrollProgramTarget = 0;
  var scrollDrag = { active: false, x: 0, left: 0, moved: false, id: null };

  function buildScroll() {
    DAYS.forEach(function (d) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "scroll-card";
      card.dataset.day = String(d.n);
      card.setAttribute("aria-label", "Day " + d.n + ", " + d.name + ". " + d.tithi + ".");

      var wrap = document.createElement("span");
      wrap.className = "scroll-img-wrap";
      var img = document.createElement("img");
      img.dataset.leafDay = String(d.n);
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      wrap.appendChild(img);

      var label = document.createElement("span");
      label.className = "scroll-card-label";
      var cue = document.createElement("i");
      cue.style.setProperty("--cue", d.colorHex);
      cue.setAttribute("aria-hidden", "true");
      var number = document.createElement("span");
      number.className = "day";
      number.textContent = pad2(d.n);
      var name = document.createElement("span");
      name.className = "name";
      name.textContent = d.name;
      label.appendChild(cue);
      label.appendChild(number);
      label.appendChild(name);

      card.appendChild(wrap);
      card.appendChild(label);
      card.addEventListener("click", function (e) {
        if (scrollIgnoreClick) {
          e.preventDefault();
          return;
        }
        setScrollDay(d.n, { scroll: true, announce: true });
      });
      scrollTrack.appendChild(card);
      scrollCards.push(card);
    });
  }

  function updateScrollButtons(day) {
    scrollPrev.disabled = day <= 1;
    scrollNext.disabled = day >= DAYS.length;
  }

  function updateScrollCaption(day, announce) {
    var d = DAYS[day - 1];
    scrollDayLabel.textContent = "Day " + d.n + " · " + d.name;
    var strong = scrollCaption.querySelector("strong");
    var copy = scrollCaption.querySelector("span");
    if (strong) strong.textContent = "Day " + d.n + " · " + d.name;
    if (copy) copy.textContent = d.lede;
    scrollCards.forEach(function (card) {
      card.classList.toggle("is-active", +card.dataset.day === day);
    });
    var stage = scrollViewport.closest(".scroll-stage");
    if (stage) stage.dataset.day = String(day);
    if (scrollSky) {
      var skyPos = DAYS.length > 1 ? ((day - 1) / (DAYS.length - 1)) * 100 : 0;
      scrollSky.style.backgroundPosition = skyPos.toFixed(2) + "% 0";
    }
    updateScrollButtons(day);
    if (announce && scrollAnnounce) {
      scrollAnnounce.textContent = "Day " + d.n + ", " + d.name + ". " + d.tithi + ".";
    }
  }

  function updateScrollProgress() {
    var sw = scrollViewport.scrollWidth;
    var cw = scrollViewport.clientWidth;
    if (sw <= 0 || cw <= 0) return;
    var width = clamp((cw / sw) * 100, 0, 100);
    var max = sw - cw;
    var left = max > 0 ? (scrollViewport.scrollLeft / max) * (100 - width) : 0;
    scrollBar.style.width = width.toFixed(2) + "%";
    scrollBar.style.left = clamp(left, 0, 100 - width).toFixed(2) + "%";
  }

  function nearestScrollDay() {
    var vr = scrollViewport.getBoundingClientRect();
    var center = vr.left + (vr.width / 2);
    var best = scrollActive;
    var bestDist = Infinity;
    scrollCards.forEach(function (card) {
      var r = card.getBoundingClientRect();
      var dist = Math.abs((r.left + (r.width / 2)) - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = +card.dataset.day;
      }
    });
    return best;
  }

  function updateScrollFromView() {
    if (!scrollInitialized || scrollViewport.clientWidth < 2) return;
    var best = nearestScrollDay();
    if (best !== scrollActive) {
      scrollActive = best;
      updateScrollCaption(best, false);
    } else {
      updateScrollButtons(best);
    }
  }

  function scrollCardIntoView(day) {
    var card = scrollCards[day - 1];
    if (!card) return;
    var vr = scrollViewport.getBoundingClientRect();
    var cr = card.getBoundingClientRect();
    var max = Math.max(0, scrollViewport.scrollWidth - scrollViewport.clientWidth);
    var left = scrollViewport.scrollLeft + (cr.left - vr.left) - ((vr.width - cr.width) / 2);
    left = clamp(left, 0, max);
    if (typeof scrollViewport.scrollTo === "function") {
      scrollViewport.scrollTo({ left: left, behavior: prefersReduced() ? "auto" : "smooth" });
    } else {
      scrollViewport.scrollLeft = left;
    }
  }

  function scrollNow() {
    return window.performance ? performance.now() : Date.now();
  }

  function settleScrollProgrammatic() {
    scrollProgrammaticTimer = null;
    if (!scrollProgramTarget) return;
    var card = scrollCards[scrollProgramTarget - 1];
    var centered = false;
    if (card && scrollViewport.clientWidth >= 2) {
      var vr = scrollViewport.getBoundingClientRect();
      var cr = card.getBoundingClientRect();
      centered = Math.abs((cr.left + (cr.width / 2)) - (vr.left + (vr.width / 2))) < 1.25;
    }
    if (centered || scrollNow() >= scrollProgrammaticUntil) {
      scrollProgrammaticUntil = 0;
      scrollProgramTarget = 0;
      updateScrollFromView();
      return;
    }
    scrollProgrammaticTimer = setTimeout(settleScrollProgrammatic, prefersReduced() ? 40 : 70);
  }

  function setScrollDay(day, opts) {
    opts = opts || {};
    var target = clamp(Math.round(day), 1, DAYS.length);
    scrollActive = target;
    updateScrollCaption(target, !!opts.announce);
    if (opts.scroll) {
      scrollProgrammaticUntil = scrollNow() + (prefersReduced() ? 400 : 2600);
      scrollProgramTarget = target;
      clearTimeout(scrollProgrammaticTimer);
      scrollProgrammaticTimer = setTimeout(settleScrollProgrammatic, prefersReduced() ? 40 : 70);
      scrollCardIntoView(target);
    }
  }

  function stepScroll(delta) {
    var target = clamp(scrollActive + delta, 1, DAYS.length);
    if (target !== scrollActive) setScrollDay(target, { scroll: true, announce: true });
  }

  function stepScrollTo(day) {
    var target = clamp(day, 1, DAYS.length);
    if (target !== scrollActive) setScrollDay(target, { scroll: true, announce: true });
  }

  function clearScrollProgrammatic() {
    scrollProgrammaticUntil = 0;
    scrollProgramTarget = 0;
    clearTimeout(scrollProgrammaticTimer);
    scrollProgrammaticTimer = null;
  }

  function initializeScroll() {
    if (scrollInitialized) return;
    if (scrollViewport.clientWidth < 2) return;
    scrollInitialized = true;
    var card = scrollCards[scrollActive - 1];
    if (card) {
      var vr = scrollViewport.getBoundingClientRect();
      var cr = card.getBoundingClientRect();
      var max = Math.max(0, scrollViewport.scrollWidth - scrollViewport.clientWidth);
      scrollViewport.scrollLeft = clamp(
        scrollViewport.scrollLeft + (cr.left - vr.left) - ((vr.width - cr.width) / 2),
        0,
        max
      );
    }
    updateScrollProgress();
    scrollActive = nearestScrollDay();
    updateScrollCaption(scrollActive, false);
  }

  function activateScroll() {
    if (scrollInitialized) {
      requestAnimationFrame(updateScrollProgress);
      return;
    }
    requestAnimationFrame(function () {
      initializeScroll();
      if (!scrollInitialized) setTimeout(initializeScroll, 60);
    });
  }

  scrollViewport.addEventListener("scroll", function () {
    updateScrollProgress();
    if (scrollProgrammaticUntil && scrollNow() < scrollProgrammaticUntil) return;
    updateScrollFromView();
  }, { passive: true });

  scrollViewport.addEventListener("wheel", function () {
    clearScrollProgrammatic();
  }, { passive: true });

  scrollPrev.addEventListener("click", function () { stepScroll(-1); });
  scrollNext.addEventListener("click", function () { stepScroll(1); });

  scrollViewport.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepScroll(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepScroll(1);
    } else if (e.key === "Home") {
      e.preventDefault();
      stepScrollTo(1);
    } else if (e.key === "End") {
      e.preventDefault();
      stepScrollTo(DAYS.length);
    }
  });

  scrollViewport.addEventListener("pointerdown", function (e) {
    clearScrollProgrammatic();
    if (e.pointerType && e.pointerType !== "mouse") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    scrollDrag.active = true;
    scrollDrag.x = e.clientX;
    scrollDrag.left = scrollViewport.scrollLeft;
    scrollDrag.moved = false;
    scrollDrag.id = e.pointerId;
  });

  scrollViewport.addEventListener("pointermove", function (e) {
    if (!scrollDrag.active || e.pointerId !== scrollDrag.id) return;
    var dx = e.clientX - scrollDrag.x;
    if (!scrollDrag.moved && Math.abs(dx) > 4) {
      scrollDrag.moved = true;
      scrollViewport.classList.add("dragging");
      try { scrollViewport.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    if (scrollDrag.moved) {
      e.preventDefault();
      scrollViewport.scrollLeft = scrollDrag.left - dx;
    }
  });

  function endScrollDrag(e) {
    if (!scrollDrag.active) return;
    if (e && e.pointerId != null && scrollDrag.id != null && e.pointerId !== scrollDrag.id) return;
    var moved = scrollDrag.moved;
    var id = scrollDrag.id;
    scrollDrag.active = false;
    scrollDrag.moved = false;
    scrollDrag.id = null;
    scrollViewport.classList.remove("dragging");
    if (id != null) {
      try {
        if (scrollViewport.hasPointerCapture && scrollViewport.hasPointerCapture(id)) {
          scrollViewport.releasePointerCapture(id);
        }
      } catch (err) { /* ignore */ }
    }
    if (moved) {
      scrollIgnoreClick = true;
      setTimeout(function () { scrollIgnoreClick = false; }, 90);
    }
  }

  scrollViewport.addEventListener("pointerup", endScrollDrag);
  scrollViewport.addEventListener("pointercancel", endScrollDrag);
  window.addEventListener("pointerup", endScrollDrag);

  /* ------------------------------------------------------------------
     Option C: Ten Nights, One Lamp
     ------------------------------------------------------------------ */

  var lampStage = $("#lamp-stage");
  var lampRail = $("#lamp-rail");
  var lampPetals = $(".lamp-petals");
  var lampArt = $(".lamp-art");
  var lampImg = $("#lamp-img");
  var lampEyebrow = $("#lamp-eyebrow");
  var lampName = $("#lamp-name");
  var lampKannada = $("#lamp-kannada");
  var lampTithi = $("#lamp-tithi");
  var lampLede = $("#lamp-lede");
  var lampVahana = $("#lamp-vahana");
  var lampColour = $("#lamp-colour");
  var lampPlay = $("#lamp-play");
  var lampNext = $("#lamp-next");
  var lampAnnounce = $("#lamp-announce");
  var lampButtons = [];
  var lampDay = 7;
  var lampPlaying = false;
  var lampTimer = null;
  var lampSwapTimer = null;

  function buildLamps() {
    DAYS.forEach(function (d) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lamp-btn";
      btn.dataset.day = String(d.n);
      btn.setAttribute("aria-label", "Night " + d.n + ", " + d.name);
      btn.setAttribute("aria-pressed", "false");
      var num = document.createElement("span");
      num.textContent = pad2(d.n);
      btn.appendChild(num);
      btn.addEventListener("click", function () {
        stopLampPlay();
        showLampDay(d.n, { announce: true });
      });
      lampRail.appendChild(btn);
      lampButtons.push(btn);
    });

    for (var i = 0; i < 12; i += 1) {
      var petal = document.createElement("i");
      petal.style.setProperty("--x", (6 + ((i * 29 + 11) % 88)) + "%");
      petal.style.setProperty("--dur", (11 + ((i % 5) * 1.7)).toFixed(1) + "s");
      petal.style.setProperty("--delay", "-" + (i * 1.9).toFixed(1) + "s");
      petal.style.setProperty("--dx", ((i % 2 ? 1 : -1) * (18 + ((i * 11) % 50))) + "px");
      lampPetals.appendChild(petal);
    }
  }

  function showLampDay(day, opts) {
    opts = opts || {};
    var n = clamp(Math.round(day), 1, DAYS.length);
    var d = DAYS[n - 1];
    lampDay = n;

    lampStage.dataset.day = String(n);
    lampEyebrow.textContent = "Night " + pad2(n) + " of ten";
    lampName.textContent = d.name;
    lampKannada.textContent = d.kannada;
    lampTithi.textContent = d.tithi + " · " + d.dateLong;
    lampLede.textContent = d.lede;
    lampVahana.textContent = d.vahana;
    lampColour.textContent = d.colorName;

    var theme = d.theme || {};
    var accent = theme.haloAccent || "#e9b64d";
    lampStage.style.setProperty("--lamp-a", theme.skyTop || "#2b2c55");
    lampStage.style.setProperty("--lamp-b", theme.skyMid || "#4e3566");
    lampStage.style.setProperty("--lamp-accent", accent);
    lampStage.style.setProperty("--lamp-glow", hexToRgba(theme.skyMid || "#4e3566", 0.42));
    lampStage.style.setProperty("--petal", accent);

    lampImg.alt = "Day " + n + ", " + d.name + ". Code-painted Mysore Dasara leaf.";

    lampButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(+btn.dataset.day === n));
    });

    if (opts.announce && lampAnnounce) {
      lampAnnounce.textContent = "Night " + n + ", " + d.name + ". " + d.tithi + ".";
    }

    var applyImage = function () {
      if (leafUrls[n - 1]) lampImg.src = leafUrls[n - 1];
    };

    clearTimeout(lampSwapTimer);
    if (opts.instant || prefersReduced()) {
      lampArt.classList.remove("swapping");
      applyImage();
    } else {
      lampArt.classList.add("swapping");
      lampSwapTimer = setTimeout(function () {
        applyImage();
        lampArt.classList.remove("swapping");
      }, 180);
    }
  }

  function updateLampPlayUI() {
    lampPlay.textContent = lampPlaying ? "Pause the nights" : "Play the ten nights";
    lampPlay.setAttribute("aria-pressed", String(lampPlaying));
    lampStage.classList.toggle("is-playing", lampPlaying);
  }

  function clearLampTimer() {
    if (lampTimer) {
      clearTimeout(lampTimer);
      lampTimer = null;
    }
  }

  function stopLampPlay() {
    lampPlaying = false;
    clearLampTimer();
    updateLampPlayUI();
  }

  function scheduleLampNext() {
    clearLampTimer();
    if (!lampPlaying) return;
    lampTimer = setTimeout(function () {
      lampTimer = null;
      if (!lampPlaying) return;
      if (lampDay >= DAYS.length) {
        stopLampPlay();
        return;
      }
      showLampDay(lampDay + 1, { announce: true });
      if (lampDay >= DAYS.length) {
        stopLampPlay();
        return;
      }
      scheduleLampNext();
    }, 3600);
  }

  function startLampPlay() {
    if (lampDay >= DAYS.length) showLampDay(1, { announce: true });
    lampPlaying = true;
    updateLampPlayUI();
    scheduleLampNext();
  }

  lampPlay.addEventListener("click", function () {
    if (lampPlaying) stopLampPlay();
    else startLampPlay();
  });

  lampNext.addEventListener("click", function () {
    stopLampPlay();
    showLampDay(lampDay >= DAYS.length ? 1 : lampDay + 1, { announce: true });
  });

  /* ------------------------------------------------------------------
     Tabs and shared image sources
     ------------------------------------------------------------------ */

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".option-tab"));
  var tabList = $(".option-tabs");
  var panels = {
    worlds: $("#panel-worlds"),
    scroll: $("#panel-scroll"),
    lamp: $("#panel-lamp")
  };

  function selectOption(name, focusTab) {
    if (!panels[name]) return;
    if (name !== "lamp") stopLampPlay();
    if (name !== "worlds") stopNightPlay();
    tabs.forEach(function (tab) {
      var on = tab.dataset.option === name;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focusTab) tab.focus();
    });
    Object.keys(panels).forEach(function (key) {
      var on = key === name;
      panels[key].hidden = !on;
      panels[key].classList.toggle("is-active", on);
    });
    if (name === "scroll") activateScroll();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectOption(tab.dataset.option, false);
    });
  });

  if (tabList) {
    tabList.addEventListener("keydown", function (e) {
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else return;
      e.preventDefault();
      selectOption(tabs[next].dataset.option, true);
    });
  }

  function applyLeafSources() {
    var images = document.querySelectorAll("img[data-leaf-day]");
    for (var i = 0; i < images.length; i += 1) {
      var idx = parseInt(images[i].dataset.leafDay, 10) - 1;
      if (leafUrls[idx]) images[i].src = leafUrls[idx];
    }
    if (leafUrls[lampDay - 1]) lampImg.src = leafUrls[lampDay - 1];
    if (leafUrls[nightDay - 1]) nightImg.src = leafUrls[nightDay - 1];
  }

  function init() {
    worldStatus.setAttribute("role", "status");
    worldStatus.setAttribute("aria-live", "polite");
    worldsGrid.setAttribute("role", "group");
    scrollViewport.setAttribute("role", "region");

    buildWorlds();
    buildScroll();
    buildLamps();

    showNightDay(7, { instant: true });
    setWorldsView("pattam");
    showLampDay(7, { instant: true });
    setScrollDay(7, { announce: false });
    updateLampPlayUI();

    setPanel(window.innerWidth >= 1280, false);
    applyWorlds();
    selectOption("worlds", false);

    Promise.all(DAYS.map(function (day) {
      return rasterizeLeaf(day).catch(function (err) {
        if (window.console && console.warn) console.warn(err.message || err);
        return "";
      });
    })).then(function (urls) {
      leafUrls = urls;
      applyLeafSources();
    });
  }

  init();
})();
