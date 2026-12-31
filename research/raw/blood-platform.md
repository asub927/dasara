# Blood platform for a Dasara picture-world

Research date: **31 December 2026**. Primary revisions inspected: [anomalyco/blood `dev`](https://github.com/anomalyco/blood/tree/f27cad552d87260870dc0c8517da6c21b07d8474), release `v0.0.28`, and [kevintngo/izlune-town `03e7022`](https://github.com/kevintngo/izlune-town/tree/03e702273ddb3777e4b5ad9b3f12dcceb51aae65). No software was installed during this research.

## Recommendation

**Conditional go for a time-boxed prototype, not yet for a date-critical production commitment.** Blood is an unusually good conceptual fit: native code can generate resolution-independent artwork, the same language can emit WebAssembly for browser re-rendering, and offline frames can be piped to ffmpeg. Izlune is direct proof of the exact zoomable-world-plus-film shape proposed for Dasara.

The counterweight is maturity. Blood's public repository was created on **12 December 2026**; the latest release is **v0.0.28 (30 December)**, after 28 releases in 19 days. It is explicitly **early pre-alpha, with no backward compatibility before 1.0** ([README warning](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/README.md), [v0.0.28 release](https://github.com/anomalyco/blood/releases/tag/v0.0.28)). Adopt it as an art/research toolchain with pinned versions and a fallback renderer, not as a stable platform dependency.

Use Blood where it is differentiated: **offline scene generation, stroke packing, wasm tile inking, and film rendering**. Keep the browser shell in small JavaScript modules. Treat music as offline sample/DSP work plus ffmpeg/Web Audio playback. Do not make SVG import, a general 3D engine, or GPU ray tracing foundational assumptions.

## Version and this Mac

- Latest: `v0.0.28`, released 30 Dec 2026; `v0.0.26` (Izlune's pin) is dated 28 Dec. Releases ship for macOS arm64, Linux x64/arm64, and experimental Windows x64 ([releases](https://github.com/anomalyco/blood/releases)).
- `which blood` returns nothing in the current shell: `~/.blood/bin` is not on `PATH`. Blood **is installed**: `~/.blood/bin/blood --version` reports **0.0.25**, with `default -> toolchains/v0.0.25` (installed 28 Dec).
- Host: macOS 26.5.1, Apple M2, 8 cores, 8 GB RAM. Apple Clang 21 Command Line Tools and ffmpeg 9.0.1 are present; full Xcode is not. General requirements are macOS 15+ Apple Silicon and Command Line Tools; native `ui` asks for CLT 16.3+ ([platform table](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/README.md), [ui requirements](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/ui/README.md)).
- **No `wasm-ld` was found** (`xcrun --find wasm-ld` fails; no LLVM/LLD Homebrew package). WebAssembly links require `wasm32` Clang and `wasm-ld`; the docs suggest `brew install llvm lld` or `BLOOD_CC`/`BLOOD_WASM_LD` ([targets](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/docs/targets.md)).

## Language model

Blood compiles to native code and WebAssembly. Its distinguishing features are compile-time ownership without GC or lifetime parameters; typed effects (`needs`/`fails`) with `provide` substitution for tests; structured concurrency (`all`, `race`, `scope`, `fork`); compile-time `@derive`; property tests, model checking, refinement types, and explicit SIMD. The compiler is self-hosted in Blood with an LLVM backend and incremental checking ([README](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/README.md), [compiler map](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/compiler/README.md)).

First-party packages cover math, image codecs, SVG, GPU primitives, shaders, UI, audio, fonts, compression, and many data/network formats. They are versioned with the compiler, not an independently stable ecosystem ([package catalog](https://github.com/anomalyco/blood/tree/f27cad552d87260870dc0c8517da6c21b07d8474/pkg)).

## Graphics, vector, shaders, and 3D

- **Math/3D:** `pkg/math` supplies f32/f64 vectors, matrices, quaternions, transforms, AABBs, and rays. These are primitives, not a scene graph, renderer, physics, rigging, or ray-tracing engine ([math README](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/math/README.md)).
- **2D/UI:** native GPU `ui` includes canvas line/quadratic/cubic/arc strokes, filled triangles, text, images, controls, animation, and headless PNG rendering ([canvas source](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/ui/canvas.blood)).
- **SVG:** `pkg/svg` is an alpha, pure-Blood SVG 1.1 parser and analytic CPU rasterizer. It supports paths/shapes, transforms, gradients (linear only), fills and strokes, but **no `<text>`, radial gradients, masks, filters, dash arrays, or CSS stylesheets** ([support matrix](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/svg/README.md)). It can validate/import constrained vector assets; it is not a complete illustration interchange layer.
- **Shaders:** `pkg/shader` treats one WGSL fragment shader as data, reflects controls/uniforms, interprets a restricted subset on the CPU for deterministic images, and emits WGSL or standalone MSL 3.x. The CPU subset excludes matrices, arrays, textures, and user structs; MSL requires safe-math compilation ([shader README](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/shader/README.md)).
- **GPU:** `pkg/gpu` supplies handles, resource lifetimes, caches, command contracts, and a simulator; hardware drivers remain in hosts. `ui.web` has WebGPU and Canvas 2D browser paths, while the Blood site also demonstrates WebGL2 fluid/shader work ([gpu README](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/gpu/README.md), [WebGPU host](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/ui/web/js/host.js)).

There is **no documented general ray tracer or 3D content pipeline**. Izlune's lighting, BVH, contours, cloth clearance, and hatching are bespoke Blood source, not a reusable standard renderer.

## WebAssembly and browser output

Targets include `wasm32-unknown-unknown` (`wasm32`) and WASI, with `exe`, `cdylib`, and `ir` outputs; linking needs `wasm-ld` ([targets](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/docs/targets.md)). The browser model is wasm exports plus handwritten JavaScript, not direct DOM access. `ui.web` supplies a reusable `ui.App` host, accessibility projection, input/editor bridge, WebGPU path, and Canvas 2D fallback ([ui.web README](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/ui/web/README.md)). Blood also claims small wasm output: its benchmark module was 25–27% smaller than Rust after gzip ([wasm benchmark](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/bench/wasm/README.md)). Since v0.0.27, trapped wasm instances are retired and must be recreated.

## Audio and music

`pkg/audio` is substantial **offline** DSP: oscillators/synths, filters, convolution, dynamics, samplers/SFZ, score DSL, stem bounces, WAV encode/decode, loudness and QA. Its kernel has `caps: []` and no device-playback layer; no CoreAudio/AudioUnit backend was found ([audio README](https://github.com/anomalyco/blood/blob/f27cad552d87260870dc0c8517da6c21b07d8474/pkg/audio/README.md)). Plan on files/ffmpeg for films and a JavaScript Web Audio layer for interactive sound.

## How Izlune uses Blood

Izlune is not a `pkg/ui` demo. `package.blood` pins **Blood 0.0.26** and depends only on `image` ([manifest](https://github.com/kevintngo/izlune-town/blob/03e702273ddb3777e4b5ad9b3f12dcceb51aae65/package.blood)). Native `town.bake.main` models rooms in 3D, ray-lights them, and converts contours/creases/hatching into strokes and washes into JPEG. `town.web` is compiled as `wasm32-unknown-unknown --emit cdylib`; JavaScript workers call exported `ink_*` functions to rasterize 512px tiles at the current zoom. The main thread composites `ImageBitmap`s on **Canvas 2D**, not SVG/WebGL ([how it works](https://github.com/kevintngo/izlune-town/blob/03e702273ddb3777e4b5ad9b3f12dcceb51aae65/README.md), [tile worker](https://github.com/kevintngo/izlune-town/blob/03e702273ddb3777e4b5ad9b3f12dcceb51aae65/page/town.js)).

People are pre-rendered at 12 Hz with depth/visibility metadata; ambient line boil, lazy proximity loading, wash mips, and packed spatial stroke patches control cost. `./build.sh page park` rebuilds one place; a full bake reportedly takes ~15 minutes on an 18-core Mac. The 75.12-second film reuses page assets at 1200×1200/60 fps, cuts on waltz bars, and pipes raw RGB plus a separately mixed WAV into ffmpeg ([build.sh](https://github.com/kevintngo/izlune-town/blob/03e702273ddb3777e4b5ad9b3f12dcceb51aae65/build.sh), [film.blood](https://github.com/kevintngo/izlune-town/blob/03e702273ddb3777e4b5ad9b3f12dcceb51aae65/src/film.blood)). Its score is note-by-note Blood using CC0 piano/violin/cello/harp samples and custom DSP; the live page itself is silent ([README](https://github.com/kevintngo/izlune-town/blob/03e702273ddb3777e4b5ad9b3f12dcceb51aae65/README.md)).

## Unknowns and principal risks

1. Whether Izlune builds unchanged on 0.0.28, and how much migration each release requires.
2. Compiler correctness and debugging cost; the ownership checker has acknowledged gaps, and the public project is days old.
3. Full-build memory/time on this 8 GB/8-core M2; Izlune's published timing uses a larger machine.
4. Browser memory and payload budgets. Izlune's checked-in `page/` is roughly 75 MiB, much of it base64 wasm/art.
5. WebGPU/browser compatibility and fallback behavior for our chosen effects; shader/MSL paths have substantial restrictions.
6. Interactive audio: no first-party device backend was identified, so Web Audio integration remains custom.
7. Content cost. Dasara still needs original geometry, materials, rigs/cels, composition, and a timeline; Blood supplies no editor or ready-made pipeline.

## Exact first technical spikes

Run these in order, time-boxed to 3–5 days, with install approval where noted.

**1. Native reproduction, no wasm (half day).** Clone Izlune to `/tmp`. With `PATH="$HOME/.blood/bin:$PATH"`, run `./build.sh page park`. This tests the pinned-toolchain auto-download and native baker without needing `wasm-ld`. Pass: one room rebuilds and serves correctly, repeat build is cached/incremental, and peak memory stays within 8 GB.

**2. Browser inking (half day, after `brew install llvm lld`).** Set `BLOOD_WASM_LD="$(brew --prefix lld)/bin/wasm-ld"`; run `./build.sh ink`; serve with `node tools/serve.mjs`. Pass: `.tools/ink.wasm` builds, workers return tiles, lines remain crisp through deep zoom, and pan/zoom is smooth on this M2. Separately test the checked-in page before building to isolate toolchain failures from runtime failures.

**3. Film and music path (one day).** Supply the CC0 samples exactly as Izlune's README describes, then run `./build.sh music` and `./build.sh film`; ffprobe the MP4 and inspect cuts/audio sync. Then make a 5–10 second Dasara-only shot with two cuts and one music stem to measure iteration cost.

**4. Dasara vertical slice (2–3 days).** In a new package pinned to one exact compiler, author one palace arch, one elephant, and one small procession group. Reuse Izlune's architectural ideas, not its whole renderer: static strokes plus JPEG/PNG washes, 512px wasm tiles, 12 Hz performer cels, and a 10-second ffmpeg render. Compare a simple depth-sorted 2.5D version against a minimal custom BVH/ray-lit version before committing to ray tracing.

**Go/no-go:** proceed only if both compiler versions are reproducible, one-room iteration is comfortably interactive, browser memory remains bounded on target phones, and the vertical slice produces both a crisp zoomable scene and a synchronized film without compiler workarounds dominating the work. Otherwise keep the content/timeline design and implement the renderer in the existing web stack or Rust.