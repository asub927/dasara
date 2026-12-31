(() => {
  "use strict";

  const W = 1000;
  const H = 1280;
  const LOW_W = 500;
  const LOW_H = 640;
  const FULL_PIXELS = W * H;
  const LOW_PIXELS = LOW_W * LOW_H;
  const FULL_BYTES = FULL_PIXELS * 4;
  const LOW_BYTES = LOW_PIXELS * 4;
  const FULL_FIELD_BYTES = FULL_PIXELS * 8;
  const LOW_FIELD_BYTES = LOW_PIXELS * 8;
  const REVEAL_DURATION = 1900;
  const EXPECTED_VERSION = 8;

  const $ = (id) => document.getElementById(id);
  const leafCanvas = $("leaf");
  const motesCanvas = $("motes");
  const veil = $("veil");
  const veilText = $("veil-text");
  const statusEl = $("status");
  const replayBtn = $("replay");
  const inkToggle = $("ink-toggle");
  const phaseInput = $("phase");
  const phaseOut = $("phase-out");
  const motesToggle = $("motes-toggle");
  const motesLabel = $("motes-label");
  const motionNote = $("motion-note");
  const captionMode = $("caption-mode");
  const mWasm = $("m-wasm");
  const mSvg = $("m-svg");
  const mPrepare = $("m-prepare");
  const mFinal = $("m-final");
  const mReveal = $("m-reveal");
  const mMotes = $("m-motes");

  const leafCtx = leafCanvas.getContext("2d");
  const motesCtx = motesCanvas.getContext("2d");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const now = () => performance.now();
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const cubicEase = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const smooth = (a, b, x) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  const state = {
    reduced: motionQuery.matches,
    inkOn: true,
    motesOn: !motionQuery.matches,
    phase: 0,
    revealTimes: [],
    moteTimes: [],
    motesTime: 4.2,
    lastMoteNow: 0,
    moteRaf: 0,
    revealRaf: 0,
    autoRunning: false,
    wasm: null,
    mem: null,
    images: null,
    canvases: null,
    metrics: {
      wasmBytes: 0,
      svgBytes: 0,
      prepareFullMs: 0,
      prepareLowMs: 0,
      finalBakeMs: 0
    }
  };

  function setControlsDisabled(disabled) {
    replayBtn.disabled = disabled;
    inkToggle.disabled = disabled;
    phaseInput.disabled = disabled;
    motesToggle.disabled = disabled;
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function setPhaseUi(p) {
    const v = Math.round(clamp01(p) * 100);
    phaseInput.value = String(v);
    phaseOut.textContent = `${v}%`;
  }

  function phaseLabel(p) {
    if (!state.inkOn) return "Blood SVG base";
    if (p <= 0.01) return "Sepia draft";
    if (p < 0.45) return "Draft under wash";
    if (p < 0.995) return "Mineral colour and gold";
    return "Mineral colour and ink";
  }

  function drawLettering(ctx, alpha) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";

    ctx.font = '500 20px "Noto Serif Kannada", "Kannada Sangam MN", Georgia, serif';
    ctx.fillStyle = "#d6ad58";
    ctx.letterSpacing = "1px";
    ctx.fillText("ಕಾಳರಾತ್ರಿ", 500, 1148);

    ctx.font = '600 35px "Cormorant Garamond", Georgia, "Times New Roman", serif';
    ctx.fillStyle = "#f2e4ca";
    ctx.letterSpacing = "2.4px";
    ctx.fillText("DAY 07 · KALARATRI", 500, 1185);

    ctx.font = 'italic 500 19px "Cormorant Garamond", Georgia, "Times New Roman", serif';
    ctx.fillStyle = "#cdb995";
    ctx.letterSpacing = "0px";
    ctx.fillText("Saptami · 17 October 2026 · The dark night", 500, 1211);
    ctx.restore();
  }

  function enableInkMode() {
    if (state.inkOn) return;
    state.inkOn = true;
    inkToggle.setAttribute("aria-pressed", "true");
    inkToggle.textContent = "Ink and wash";
    updateMoteVisibility();
  }

  function renderFinalFull() {
    state.phase = 1;
    setPhaseUi(1);
    captionMode.textContent = phaseLabel(1);
    if (!state.canvases) return;
    leafCtx.clearRect(0, 0, W, H);
    leafCtx.drawImage(state.canvases.final, 0, 0, W, H);
    drawLettering(leafCtx, 1);
  }

  function renderBaseFull() {
    captionMode.textContent = phaseLabel(state.phase);
    if (!state.canvases) return;
    leafCtx.clearRect(0, 0, W, H);
    leafCtx.drawImage(state.canvases.base, 0, 0, W, H);
    drawLettering(leafCtx, 1);
  }

  // Draws one wash frame at 500 by 640 from the prepared low-resolution field.
  // Returns the wasm call time in milliseconds. At phase 1 it bakes the full
  // 1000 by 1280 leaf instead of running the fast path.
  function renderPhase(p) {
    const phase = clamp01(p);
    state.phase = phase;
    setPhaseUi(phase);
    captionMode.textContent = phaseLabel(phase);
    if (!state.inkOn || !state.wasm) return 0;

    if (phase >= 0.995) {
      renderFinalFull();
      return 0;
    }

    const e = state.wasm;
    const m = state.mem;
    const t0 = now();
    const ret = e.ink_wash(m.lowFieldPtr, LOW_FIELD_BYTES, m.lowOutPtr, LOW_BYTES, LOW_PIXELS, phase);
    const ms = now() - t0;
    if (ret !== LOW_PIXELS) throw new Error("ink_wash returned " + ret + " for low field");

    state.canvases.lowCtx.putImageData(state.images.low, 0, 0);
    leafCtx.clearRect(0, 0, W, H);
    leafCtx.imageSmoothingEnabled = true;
    leafCtx.imageSmoothingQuality = "high";
    leafCtx.drawImage(state.canvases.low, 0, 0, W, H);
    drawLettering(leafCtx, smooth(0.72, 1, phase));
    return ms;
  }

  function stopReveal() {
    state.autoRunning = false;
    if (state.revealRaf) {
      cancelAnimationFrame(state.revealRaf);
      state.revealRaf = 0;
    }
    replayBtn.disabled = !state.wasm || state.reduced;
  }

  function summarize(times) {
    if (!times.length) return null;
    const sorted = times.slice().sort((a, b) => a - b);
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
    return { avg, p95, max: sorted[sorted.length - 1], n: times.length };
  }

  function updateMetric(dd, prefix, times) {
    const s = summarize(times);
    if (!s) return;
    dd.textContent = `${prefix} ${s.avg.toFixed(1)} ms`;
    dd.title = `${s.n} samples; p95 ${s.p95.toFixed(1)} ms; max ${s.max.toFixed(1)} ms`;
  }

  function startReveal() {
    if (!state.wasm || state.reduced) return;
    stopReveal();
    enableInkMode();
    state.revealTimes = [];
    state.phase = 0;
    renderPhase(0);
    state.autoRunning = true;
    replayBtn.disabled = true;
    setStatus("Wash in progress");

    const start = now();
    const tick = (t) => {
      if (!state.autoRunning) return;
      const k = clamp01((t - start) / REVEAL_DURATION);
      if (k >= 1) {
        state.autoRunning = false;
        state.revealRaf = 0;
        renderFinalFull();
        replayBtn.disabled = false;
        updateMetric(mReveal, "avg", state.revealTimes);
        setStatus("Wash complete");
        return;
      }
      const eased = cubicEase(k);
      const ms = renderPhase(eased);
      if (state.revealTimes.length < 120) state.revealTimes.push(ms);
      state.revealRaf = requestAnimationFrame(tick);
    };
    state.revealRaf = requestAnimationFrame(tick);
  }

  function clearMotes() {
    if (state.canvases) state.canvases.motesCtx.clearRect(0, 0, W, H);
  }

  function motesAllowed() {
    return Boolean(state.wasm && !state.reduced && state.inkOn && state.motesOn);
  }

  function updateMoteVisibility() {
    motesCanvas.classList.toggle("hidden", !motesAllowed());
  }

  function stopMotes() {
    if (state.moteRaf) {
      cancelAnimationFrame(state.moteRaf);
      state.moteRaf = 0;
    }
    clearMotes();
    updateMoteVisibility();
  }

  function scheduleMotes() {
    updateMoteVisibility();
    if (!motesAllowed()) {
      clearMotes();
      return;
    }
    if (state.moteRaf) return;
    state.lastMoteNow = now();
    state.moteRaf = requestAnimationFrame(moteTick);
  }

  function moteTick(t) {
    state.moteRaf = 0;
    if (!motesAllowed() || document.hidden) {
      if (!motesAllowed()) clearMotes();
      return;
    }
    const dt = Math.min(Math.max((t - state.lastMoteNow) / 1000, 0), 0.05);
    state.lastMoteNow = t;
    state.motesTime += dt;

    const e = state.wasm;
    const m = state.mem;
    const t0 = now();
    const ret = e.ink_motes(m.motesPtr, FULL_BYTES, W, H, state.motesTime);
    const ms = now() - t0;
    if (ret !== 20) throw new Error("ink_motes returned " + ret);
    state.canvases.motesCtx.putImageData(state.images.motes, 0, 0);

    if (state.moteTimes.length >= 60) state.moteTimes.shift();
    if (ms < 100) state.moteTimes.push(ms);
    if (state.moteTimes.length === 20 || state.moteTimes.length === 40 || state.moteTimes.length === 60) {
      updateMetric(mMotes, "avg", state.moteTimes);
    }
    state.moteRaf = requestAnimationFrame(moteTick);
  }

  function setMotesEnabled(on) {
    state.motesOn = on && !state.reduced;
    motesToggle.checked = state.motesOn;
    if (state.motesOn) {
      if (!state.moteRaf) {
        state.lastMoteNow = now();
        scheduleMotes();
      } else {
        updateMoteVisibility();
      }
    } else {
      stopMotes();
    }
  }

  function setInkMode(on) {
    const next = Boolean(on);
    if (state.inkOn === next) return;
    state.inkOn = next;
    inkToggle.setAttribute("aria-pressed", String(next));
    inkToggle.textContent = next ? "Ink and wash" : "Base raster";
    if (!next) {
      stopReveal();
      stopMotes();
      renderBaseFull();
      setStatus("Showing Blood SVG base");
    } else {
      updateMoteVisibility();
      if (state.phase >= 0.995) renderFinalFull();
      else renderPhase(state.phase);
      scheduleMotes();
      setStatus("Showing ink and wash");
    }
  }

  function showError(err) {
    console.error(err);
    veil.classList.remove("done");
    veil.classList.add("error");
    veilText.textContent =
      "The wasm stage could not start. " +
      (err && err.message ? err.message : String(err)) +
      " Run ./build.sh in spike/day7, serve the folder over HTTP, then reload.";
    setStatus("Ink stage failed");
    setControlsDisabled(true);
  }

  async function waitForFonts() {
    if (!document.fonts) return;
    const loads = Promise.allSettled([
      document.fonts.load('500 20px "Noto Serif Kannada"', "ಕಾಳರಾತ್ರಿ"),
      document.fonts.load('600 35px "Cormorant Garamond"', "DAY 07 · KALARATRI"),
      document.fonts.load('italic 500 19px "Cormorant Garamond"', "Saptami · 17 October 2026")
    ]);
    const timeout = new Promise((resolve) => setTimeout(resolve, 1400));
    await Promise.race([loads, timeout]);
  }

  async function loadRaster(svgResponse) {
    const svgText = await svgResponse.text();
    state.metrics.svgBytes = new Blob([svgText]).size;
    const url = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml" }));
    const img = new Image();
    img.decoding = "async";
    try {
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("The Blood SVG could not be decoded"));
        img.src = url;
      });
      try {
        await img.decode();
      } catch (_) {
        // Some browsers decode SVG synchronously on load; the onload path is enough.
      }
    } finally {
      URL.revokeObjectURL(url);
    }

    const base = document.createElement("canvas");
    base.width = W;
    base.height = H;
    const baseCtx = base.getContext("2d", { willReadFrequently: true });
    baseCtx.fillStyle = "#171219";
    baseCtx.fillRect(0, 0, W, H);
    baseCtx.drawImage(img, 0, 0, W, H);

    const low = document.createElement("canvas");
    low.width = LOW_W;
    low.height = LOW_H;
    const lowCtx = low.getContext("2d", { willReadFrequently: true });
    lowCtx.fillStyle = "#171219";
    lowCtx.fillRect(0, 0, LOW_W, LOW_H);
    lowCtx.imageSmoothingEnabled = true;
    lowCtx.imageSmoothingQuality = "high";
    lowCtx.drawImage(base, 0, 0, LOW_W, LOW_H);

    const final = document.createElement("canvas");
    final.width = W;
    final.height = H;
    const finalCtx = final.getContext("2d", { willReadFrequently: true });

    state.canvases = { base, low, lowCtx, final, finalCtx, motesCtx };
    return {
      fullBase: baseCtx.getImageData(0, 0, W, H).data,
      lowBase: lowCtx.getImageData(0, 0, LOW_W, LOW_H).data
    };
  }

  function alloc(e, bytes, label) {
    const ptr = e.blood_alloc(bytes, 16) >>> 0;
    if (!ptr) throw new Error("blood_alloc failed for " + label + " (" + bytes + " bytes)");
    return ptr;
  }

  function setupMemory(e) {
    const fullBasePtr = alloc(e, FULL_BYTES, "full base");
    const fullFieldPtr = alloc(e, FULL_FIELD_BYTES, "full field");
    const fullOutPtr = alloc(e, FULL_BYTES, "full output");
    const lowBasePtr = alloc(e, LOW_BYTES, "low base");
    const lowFieldPtr = alloc(e, LOW_FIELD_BYTES, "low field");
    const lowOutPtr = alloc(e, LOW_BYTES, "low output");
    const motesPtr = alloc(e, FULL_BYTES, "motes overlay");
    return {
      fullBasePtr, fullFieldPtr, fullOutPtr,
      lowBasePtr, lowFieldPtr, lowOutPtr, motesPtr
    };
  }

  function setupImages(e, m) {
    const buffer = e.memory.buffer;
    return {
      fullBase: new Uint8Array(buffer, m.fullBasePtr, FULL_BYTES),
      lowBase: new Uint8Array(buffer, m.lowBasePtr, LOW_BYTES),
      low: new ImageData(new Uint8ClampedArray(buffer, m.lowOutPtr, LOW_BYTES), LOW_W, LOW_H),
      motes: new ImageData(new Uint8ClampedArray(buffer, m.motesPtr, FULL_BYTES), W, H)
    };
  }

  function prepareAndBake(e, m, rasters) {
    state.images.fullBase.set(rasters.fullBase);
    state.images.lowBase.set(rasters.lowBase);

    let t0 = now();
    let ret = e.ink_prepare(m.fullBasePtr, FULL_BYTES, m.fullFieldPtr, FULL_FIELD_BYTES, W, H);
    state.metrics.prepareFullMs = now() - t0;
    if (ret !== FULL_PIXELS) throw new Error("ink_prepare failed for the full leaf");

    t0 = now();
    ret = e.ink_prepare(m.lowBasePtr, LOW_BYTES, m.lowFieldPtr, LOW_FIELD_BYTES, LOW_W, LOW_H);
    state.metrics.prepareLowMs = now() - t0;
    if (ret !== LOW_PIXELS) throw new Error("ink_prepare failed for the low leaf");

    t0 = now();
    ret = e.ink_wash(m.fullFieldPtr, FULL_FIELD_BYTES, m.fullOutPtr, FULL_BYTES, FULL_PIXELS, 1);
    state.metrics.finalBakeMs = now() - t0;
    if (ret !== FULL_PIXELS) throw new Error("ink_wash failed for the final bake");

    const pixels = new Uint8ClampedArray(e.memory.buffer, m.fullOutPtr, FULL_BYTES).slice();
    state.canvases.finalCtx.putImageData(new ImageData(pixels, W, H), 0, 0);
  }

  function showMetrics() {
    const mt = state.metrics;
    mWasm.textContent = `${(mt.wasmBytes / 1024).toFixed(1)} KB`;
    mSvg.textContent = `${Math.round(mt.svgBytes / 1024)} KB`;
    mPrepare.textContent = `${mt.prepareFullMs.toFixed(0)} ms`;
    mPrepare.title = `Full 1000 by 1280 field ${mt.prepareFullMs.toFixed(1)} ms; 500 by 640 field ${mt.prepareLowMs.toFixed(1)} ms`;
    mFinal.textContent = `${mt.finalBakeMs.toFixed(0)} ms`;
    mFinal.title = "ink_wash at 1000 by 1280, phase 1";
  }

  function wireControls() {
    replayBtn.addEventListener("click", () => {
      startReveal();
      scheduleMotes();
    });

    inkToggle.addEventListener("click", () => {
      setInkMode(!state.inkOn);
    });

    phaseInput.addEventListener("input", () => {
      stopReveal();
      enableInkMode();
      const p = Number(phaseInput.value) / 100;
      renderPhase(p);
      scheduleMotes();
      setStatus(`Wash phase ${Math.round(p * 100)}%`);
    });

    motesToggle.addEventListener("change", () => {
      setMotesEnabled(motesToggle.checked);
      setStatus(state.motesOn ? "Drifting motes on" : "Drifting motes off");
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopMotes();
      } else {
        scheduleMotes();
      }
    });

    motionQuery.addEventListener("change", (event) => {
      state.reduced = event.matches;
      if (state.reduced) {
        stopReveal();
        state.motesOn = false;
        motesToggle.checked = false;
        motesToggle.disabled = true;
        motesLabel.classList.add("off");
        motionNote.hidden = false;
        replayBtn.disabled = true;
        stopMotes();
        enableInkMode();
        renderFinalFull();
        setStatus("Reduced motion: finished leaf shown");
      } else {
        motesToggle.disabled = false;
        motesLabel.classList.remove("off");
        motionNote.hidden = true;
        replayBtn.disabled = false;
        setMotesEnabled(true);
        scheduleMotes();
        setStatus("Reduced motion off");
      }
    });
  }

  async function boot() {
    setControlsDisabled(true);
    if (location.protocol === "file:") {
      throw new Error("Open this page over HTTP, not from a file URL.");
    }
    wireControls();
    document.documentElement.dataset.inkVersion = String(EXPECTED_VERSION);

    const [svgResponse, wasmResponse] = await Promise.all([
      fetch("../out/day7-art.svg", { cache: "no-store" }),
      fetch("../out/day7-ink.wasm", { cache: "no-store" })
    ]);
    if (!svgResponse.ok) throw new Error("Missing ../out/day7-art.svg (" + svgResponse.status + "). Run ./build.sh first.");
    if (!wasmResponse.ok) throw new Error("Missing ../out/day7-ink.wasm (" + wasmResponse.status + "). Run ./build.sh first.");
    const wasmBytes = await wasmResponse.arrayBuffer();
    state.metrics.wasmBytes = wasmBytes.byteLength;

    const [{ instance }, rasters] = await Promise.all([
      WebAssembly.instantiate(wasmBytes, {}),
      loadRaster(svgResponse)
    ]);
    const e = instance.exports;
    if (typeof e.__wasm_call_ctors === "function") e.__wasm_call_ctors();
    if (typeof e.ink_version !== "function") throw new Error("The wasm module does not export ink_version.");
    const version = e.ink_version() >>> 0;
    if (version !== EXPECTED_VERSION) throw new Error("Expected ink module version " + EXPECTED_VERSION + ", got " + version + ".");

    state.wasm = e;
    state.mem = setupMemory(e);
    state.images = setupImages(e, state.mem);
    prepareAndBake(e, state.mem, rasters);
    await waitForFonts();
    showMetrics();

    setControlsDisabled(false);
    if (state.reduced) {
      motesToggle.checked = false;
      motesToggle.disabled = true;
      motesLabel.classList.add("off");
      motionNote.hidden = false;
      state.motesOn = false;
      replayBtn.disabled = true;
      mReveal.textContent = "Skipped";
      mMotes.textContent = "Skipped";
      updateMoteVisibility();
      clearMotes();
      renderFinalFull();
      setStatus("Reduced motion: finished leaf shown");
    } else {
      motesToggle.disabled = false;
      motesLabel.classList.remove("off");
      motionNote.hidden = true;
      state.motesOn = true;
      motesToggle.checked = true;
      replayBtn.disabled = false;
      startReveal();
      scheduleMotes();
    }

    veil.classList.add("done");
    veil.setAttribute("aria-hidden", "true");
  }

  boot().catch(showError);
})();
