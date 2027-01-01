# The Dasara Pattam live canvas

This folder is the live single-canvas build of the ten-day Mysuru Dasara pattam. It keeps the frozen concept baseline in `../preview/` untouched and adds a Blood WebAssembly ink layer to the same canvas world, camera, tour, notes, sound and accessibility model.

## Scope and honest limits

- All ten leaves are still painted in JavaScript. `art.js` emits SVG for each day from the Mysore painting grammar, `stage.js` rasterises that SVG through a Blob URL at runtime, and no supplied image, bitmap or image file is used anywhere in the page.
- The Blood source in `../spike/day7/` rebuilds only the Day 7 Kalaratri leaf natively. That spike supplies the shared wasm module used across the live canvas for ink preparation, the pigment wash and drifting motes. The other nine leaves have not been ported to native Blood, and the browser shell remains JavaScript.
- The wasm module is embedded in `ink-wasm.js` as base64 JavaScript. The page does not fetch a binary, call local storage or read a supplied image. The only external requests are the Google Fonts stylesheet and font files, as in the baseline.
- If WebAssembly is unavailable or the ink engine throws, the page falls back to the static code-painted leaves and keeps its focus view, controls, tour and notes working. The canvas reports the error state and the page logs one warning.

## Files

| File | Role |
| --- | --- |
| `index.html` | Static page with one fullscreen canvas, metadata, accessible help text and script order. |
| `chapters.js` | Ten-day ritual and 2026 calendar data, copied unchanged from `preview/`. |
| `art.js` | Code-drawn SVG source for all ten leaves, copied unchanged from `preview/`. |
| `ink-wasm.js` | Generated single-line base64 wrapper around the 17,051 byte Day 7 wasm module. Do not edit by hand. |
| `stage.js` | Canvas world, camera, tour, notes, sound, live ink orchestration, caching, fallbacks and accessibility. |
| `build_ink.sh` | Runs the Day 7 Blood build and regenerates `ink-wasm.js` from `../spike/day7/out/day7-ink.wasm`. |

## Run and rebuild

```sh
# From the repository root
python3 -m http.server 8123 --bind 127.0.0.1
```

Open `http://127.0.0.1:8123/live/`. Deep links such as `#day-7` and `#day-10` open a leaf directly.

To regenerate the embedded module after changing Blood source:

```sh
./live/build_ink.sh
```

The script calls `spike/day7/build.sh` with `spike/day7/out` as its output folder. It requires the pinned Blood 0.0.28 toolchain and Homebrew LLVM and LLD as described in `../spike/day7/README.md`. Generated spike artifacts stay in the ignored `spike/day7/out/` directory. The checked-in `ink-wasm.js` is the only generated file the live page needs.

## What the ink layer does

### Overview sweep

After the ten leaf images are painted, the engine prepares each leaf once at an adaptive resolution: 500 by 640 on wide screens, 375 by 480 on medium screens and 250 by 320 on narrow screens. `ink_prepare` stores a sepia draft, paper tooth, edge pooling, gold stipple and washed colour in the wasm field buffer. A staggered sweep then calls `ink_wash` for each leaf at up to 30 updates per second, moving from sepia to finished pigment across about 5.3 seconds. The finished fields are baked, so returning to the overview or resizing does not replay the sweep. With motion off or reduced motion, the overview bakes to the finished state immediately.

### Focused leaf reveal

Opening a leaf prepares a 500 by 640 low-resolution field first and runs a 1.9 second eased reveal over it. In parallel it prepares the full leaf and, when the reveal finishes, performs one `ink_wash` at phase 1 into the full canvas. Standard displays use a 750 by 960 full leaf, which covers the leaf's physical on-screen size on desktop at pixel ratio 1 and on mobile at pixel ratio 2. Wide displays that need more than that use 1000 by 1280. A preparation token is checked between steps so rapid leaf switching cancels stale work and settles on the last selection.

### Motes

While a leaf is focused with motion on and notes closed, `ink_motes` draws 8 fireflies and 12 petals into a 1000 by 1280 transparent overlay. The overlay is clipped to the painted arch and drawn above the leaf. Turning motion off, opening notes, leaving focus or using reduced motion clears the overlay.

### Rendering and performance

The static world, backdrop, garland and leaf cards are cached on offscreen canvases. During the overview sweep and focused low-resolution reveal, only the changing leaf texture and plaque are drawn over the cached world layer, with small plaque sprites cached per day and glyph widths cached for tracked canvas text. This avoids redrawing every static leaf and label each frame.

### Reduced motion and fallback

Under `prefers-reduced-motion: reduce` the canvas starts with motion off and baked finished art, the toggle reads "Motion off", and the user can opt back into motion explicitly. A live change to the system preference follows the same rule until the user has chosen a motion setting. The fallback path is exercised by making `WebAssembly.instantiate` reject: the static overview and focused leaf remain usable, motes stay off, and only the expected warning appears in the console.

## Controls and accessibility

The canvas is the only DOM canvas and is focusable. It uses `role="application"`, an accessible label, hidden help text and polite live announcements. Controls: click or tap a leaf to open it, drag or swipe to pan, scroll or pinch to zoom, use the bottom minimap or previous and next buttons to move between leaves. Keyboard: ArrowLeft and ArrowRight step leaves and wrap, Enter opens or closes a leaf, Escape returns to the overview or closes notes, Home refits all ten, Space plays or pauses the seven-second tour, M toggles motion, S toggles sound and N opens notes. Tab reaches the canvas controls and source links. Sound is opt-in and creates no audio context before the visitor turns it on.

## Checks on 31 December 2026

Local headless Chromium validation against a local static server, all with zero uncaught errors on normal paths:

| Suite | Checks | Result |
| --- | --- | --- |
| Desktop, 1600 by 900 at pixel ratio 1 | 31 | Passed: overview inked and baked, one canvas, no unexpected resource requests, sound, notes, motion, tour advancing from Day 1 to Day 2 and pausing, click open, all ten leaves reveal and settle, keyboard wrap, rapid switching settles on last leaf, pan, zoom, refit, hash deep links and clearing |
| Mobile touch, 390 by 844 at pixel ratio 2 | 18 | Passed: narrow overview inked at 250 by 320, no overflow, one canvas, touch controls, Day 7 and Day 10 taps, swipe pan, pinch zoom, refit, clean console |
| Viewports | 15 | Passed across 844 by 390, 320 by 568, 1024 by 768, 1280 by 800 and 1440 by 900: expected overview tier, focus reveal and settle, no overflow, deep link `#day-9`, clean console |
| Edge cases | 23 | Passed: reduced-motion boot, user opt-in and opt-out, live media change, wasm failure fallback, resize during sweep and focused view, clean console |

Measured local behavior in headless Chromium at 1600 by 900, pixel ratio 1:

| Measurement | Observed |
| --- | --- |
| Overview sweep wall time | 5.29 to 5.40 seconds |
| Overview animation frame interval | 16.7 ms average, 16.7 ms p95, one frame at 33.4 ms in the latest timing run; earlier runs had zero frames over 33 ms |
| Overview draw and wash | about 0.9 ms draw average and 3.4 ms per wash call in the latest run |
| Focused reveal ink work | 3.3 to 4.2 ms average per frame over 1.9 seconds |
| Full leaf preparation | about 0.20 to 0.40 seconds, with a few frames over 33 ms while the low field, SVG decode, pixel copy and full field are prepared |
| Final full bake | about 8 to 27 ms at 750 by 960; about 16 ms in one 1000 by 1280 check |
| Motes frame | 0.7 to 1.0 ms average |
| Wasm module | 17,051 bytes raw, 22,861 bytes in the base64 JS wrapper |

Timings vary with host and browser state. The overview holds a steady 60 fps cadence in these runs, while opening a leaf still has short preparation stalls on some frames. This build does not claim a perfectly smooth full-resolution preparation step.

The Day 7 Blood source checks are recorded in `../spike/day7/README.md`: `blood check` reports ok, `blood lint` reports zero findings, `blood test` runs 11 tests with 11 passed, and native and wasm builds succeed.

## Provenance

`chapters.js` and `art.js` match the frozen concept baseline from `preview/`. The visual direction and single-canvas interaction were approved in the concept baseline `concept-baseline-v1`. The wasm module comes from the merged Day 7 spike in `spike/day7/`, whose Blood source and tests are tracked in git. `ink-wasm.js` is generated by `build_ink.sh`. The published concept baseline artifact is not modified by this folder.
