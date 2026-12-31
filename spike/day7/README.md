# Day 7 Blood feasibility spike

Branch: `spike/day7-blood`, based on the frozen concept baseline `main` at `3351fc6`.

This spike rebuilds one leaf, Day 7 Kalaratri for Saptami, as native Blood source and a wasm32 ink pass loaded by a browser shell. It does not edit or replace the published ten-leaf canvas preview. The existing preview remains the design baseline.

## What is in this spike

- `src/art.blood` composes the complete 1000 by 1280 Day 7 leaf in Blood. It emits an SVG string and draws every mark itself. There are no supplied images, bitmaps, base64 assets, or external references.
- `src/main.blood` writes `day7.svg`, writes `day7-art.svg` without plaque lettering, rasterises the full SVG with Blood's native `pkg/svg`, and encodes `day7.png` with `pkg/image`.
- `src/ink.blood` holds the pure Blood pixel work for the ink draft, pigment wash, paper tooth, edge pooling, gold stipple, fireflies, and drifting petals.
- `src/web.blood` exposes the wasm surface: `ink_version`, `ink_reveal`, `ink_prepare`, `ink_wash`, and `ink_motes`.
- `src/day7_tests.blood` and `src/ink_tests.blood` hold 11 tests covering dimensions, code-drawn layers, attributes, palette probes, phase transitions, deterministic output, buffer validation, and mote colour.
- `web/index.html`, `web/style.css`, and `web/stage.js` are the browser harness. It loads the generated art SVG and wasm module, rasterises the SVG through a Blob URL, draws typography with Canvas, and exposes the wash and motes controls.
- `package.blood` pins toolchain `0.0.28` and declares `ffi: Ffi { symbols: ["ink_*"] }`. `package.lock` pins the four Blood standard package dependencies.
- `build.sh` builds and runs the native spike and builds the wasm module with the pinned compiler and the Homebrew LLVM and LLD tools. Generated files go to `out/`, which is ignored by git.

The leaf keeps the baseline composition and palette: the cusped gold arch, twin pillars, torana and bells, lotus medallion, eclipse and lotus ponds, halo, Kalaratri with a fierce third eye, four arms carrying trident, vajra, scimitar and cup, marigold garlands, lotus pedestal, donkey vahana, rug, emblems, and the dark plaque. The native leaf is static. The wasm shell adds the sepia draft, pigment wash, drifting fireflies and petals, a phase scrubber, a base-raster toggle, and reduced-motion handling.

## Toolchain and host

| Item | Value |
| --- | --- |
| Compiler | Blood 0.0.28, build `#43475fb3`, store vintage `#b6a0044a` |
| Host | macOS 26.5.1, Darwin arm64 |
| Native C linker | Apple clang 21.0.0 (only used by Blood's native link step) |
| Wasm C compiler | `/opt/homebrew/opt/llvm/bin/clang`, Homebrew clang 23.1.8 |
| Wasm linker | `/opt/homebrew/opt/lld/bin/wasm-ld`, Homebrew LLD 23.1.8 |
| Homebrew install | `brew install llvm lld`; also installed `z3` 5.5.0 and upgraded `lz4` from 1.11.1 to 1.12.0 |
| Locked packages | `svg` and `image` at Blood tag `v0.0.28`, commit `c3b7430d145ebedb7248e0b92a86780d14c8c211`; transitive `xml` and `color` at commit `c3b7430d145ebedb7248e0b92a86780d14c8c211` |
| Browser validation | Chrome for Testing 161.0.8219.4, headless, Playwright Chromium build 1260 |

Blood 0.0.28 is installed under `~/.blood/toolchains/v0.0.28`. The default `~/.blood/bin/blood` still points at 0.0.25, so the build script uses the explicit pinned binary.

Homebrew installs LLVM and LLD keg-only. `build.sh` resolves their prefixes with `brew --prefix` and exports `BLOOD_CC` and `BLOOD_WASM_LD` unless the caller has already set them.

## Reproduce

```sh
cd spike/day7
./build.sh
```

The script builds `out/day7`, runs it to write `out/day7.svg`, `out/day7-art.svg`, and `out/day7.png`, then builds `out/day7-ink.wasm`. To view the wasm stage, serve the package directory over HTTP:

```sh
python3 -m http.server 8130 --bind 127.0.0.1 --directory spike/day7
```

Open `http://127.0.0.1:8130/web/`. The page uses `fetch`, so it must be served over HTTP rather than opened from a `file:` URL. To re-run checks:

```sh
BLOOD="$HOME/.blood/toolchains/v0.0.28/blood"
"$BLOOD" check
"$BLOOD" lint
"$BLOOD" test
```

Checks on 31 December 2026:

| Check | Result |
| --- | --- |
| `blood check` | `ok: check` |
| `blood lint` | `ok: 0 lint findings` |
| `blood test` | 11 tests executed, 11 passed, 0 failed |
| Native build | `ok: built day7.main -> out/day7` |
| Wasm build | `ok: built day7 -> out/day7-ink.wasm` |
| Browser QA | 44 of 44 checks passed across 1440 by 900 desktop, 390 by 844 mobile, and reduced motion |

## Wasm stage

The wasm build uses the package directory as its build target:

```sh
BLOOD_CC=/opt/homebrew/opt/llvm/bin/clang \
BLOOD_WASM_LD=/opt/homebrew/opt/lld/bin/wasm-ld \
"$BLOOD" build . --target wasm32-unknown-unknown --emit cdylib -o out/day7-ink.wasm
```

`--emit cdylib` adds `--export-memory`. The module exports `blood_alloc`, `blood_free`, `__wasm_call_ctors`, the three `ink_*` functions, and memory. The package entry remains `day7.main`; targeting the package directory includes the exported functions in `src/web.blood`. Passing `day7.web` directly fails with `not found: definition day7.web` because it is not the package entry.

| Export | JS call shape | Work |
| --- | --- | --- |
| `ink_version()` | no arguments | Returns version 8 for the browser handshake |
| `ink_prepare(base, field, w, h)` | pointer and length for base, pointer and length for field, width, height | Builds the per-pixel look once and returns the pixel count or 0 on bad input |
| `ink_wash(field, out, pixels, phase)` | pointer and length for field, pointer and length for out, pixel count, phase 0 to 1 | Blends draft and washed colour for one frame and returns the pixel count or 0 on bad input |
| `ink_motes(out, w, h, time)` | pointer and length for out, width, height, seconds | Clears the RGBA overlay, draws 8 fireflies and 12 petals, and returns 20 or 0 on bad input |
| `ink_reveal(base, out, w, h, phase)` | pointer and length for base and out, width, height, phase | One-call compatibility path for tests and fallback; the browser hot loop uses prepare then wash |

The prepared field uses 8 bytes per pixel: sepia draft RGB, a threshold byte, washed RGB with grain, edge pooling and gold stipple, and an opaque marker. At 1000 by 1280 the field is 10.24 MB; at 500 by 640 it is 2.56 MB. `ink_wash` reads that field, applies a smoothstep between the threshold and the advancing wash front, darkens the wet rim slightly, and writes opaque RGBA. The browser's reveal animation calls `ink_wash` at 500 by 640, scales that frame to 1000 by 1280, and switches to the full-resolution final bake when phase reaches 100 percent. Motes paint directly into a full-resolution 1000 by 1280 transparent overlay.

The colour model is deliberately light on the finished leaf. `ink_prepare` keeps the drawn hue of the base SVG and adds sepia underpainting, paper tooth, low-frequency mottle, slight pooling along strong luminance edges, and sparse gold stipple only in already gold pixels. The more visible change is the animated wash: the leaf begins as a warm sepia drawing and colour blooms outward through a two-octave noise field. Motes use additive gold light for fireflies and source-over tapered petals in marigold, dark gold, dusty rose, and cream.

The browser flow is:

1. Fetch `../out/day7-art.svg` and `../out/day7-ink.wasm`.
2. Rasterise the SVG through a Blob URL into a 1000 by 1280 canvas. The art SVG deliberately has no `<text>` nodes.
3. Draw the plaque lettering with Canvas text: Kannada title in Noto Serif Kannada, English title and subtitle in Cormorant Garamond, with Georgia and system fallbacks.
4. Instantiate wasm, call `__wasm_call_ctors`, allocate the seven buffers once with `blood_alloc`, and copy the full and downsampled base RGBA into wasm memory.
5. Call `ink_prepare` for the full and half resolutions, then `ink_wash` once at phase 1 for the final bake.
6. Auto-play the wash once unless `prefers-reduced-motion: reduce`, then run the motes loop at display refresh. The overlay is paused when hidden, when motes are off, when base raster mode is showing, or when reduced motion is active.

Controls: `Replay wash` restarts the 1.9 second reveal; `Ink and wash` toggles between the wasm final and the rasterised Blood SVG base; the phase slider scrubs 0 to 100 percent and switches to the full-resolution final at 100; the checkbox toggles the drifting motes. Under reduced motion the finished leaf is shown immediately, the replay button and checkbox are disabled, the overlay stays empty, and the note explains that the wash can still be scrubbed by hand. The base raster toggle keeps the plaque lettering from Canvas so both views share typography.

No image files are stored in `web/` or anywhere in source. The only image on screen is generated at runtime from Blood-authored SVG and Blood wasm pixel code. Screenshots and comparison renders used during review live under `out/` and are ignored by git.

## Measurements

Observed on the host and browser above on 31 December 2026. Browser timings vary with machine state and are reported as ranges across the desktop, mobile, replay, and reduced-motion runs.

| Measurement | Result |
| --- | --- |
| Wasm module, raw | 17,051 bytes (16.7 KiB) |
| Wasm module, gzip | 7,397 bytes (7.2 KiB) |
| Generated SVG with plaque text | 195,513 bytes (191 KiB) |
| Generated art SVG without text | 195,082 bytes (191 KiB) |
| Wasm buffers allocated once | 30,720,000 bytes (29.3 MiB), plus the wasm stack |
| Full resolution field prepare, 1000 by 1280 | 89 to 246 ms |
| Full resolution final bake, 1000 by 1280, phase 1 | 11 to 43 ms |
| Reveal frame, 500 by 640, average | 3.2 to 7.4 ms per frame |
| Reveal animation wall time | 1.9 s, 1900 ms eased cubic |
| Motes frame, 1000 by 1280 overlay, average | 0.5 to 1.3 ms per frame |
| Page requests at runtime | Local HTML, CSS, JS, art SVG, wasm; Google Fonts CSS and four font files |
| Supplied bitmap elements in the page | 0 `<img>` elements; 2 canvases |

The native stage measurements remain useful for comparison:

| Native measurement | Result |
| --- | --- |
| First native build in session | 26.9 s wall |
| Incremental native build | 15.5 s wall |
| Fully cached rebuild | 3.4 s wall |
| Native executable | 813,873 bytes (795 KiB) |
| Native PNG | 304,264 bytes (297 KiB), 1000 by 1280 |
| Native run, including SVG write, CPU raster, PNG encode | 0.8 to 1.0 s wall, 0.07 s user |

## Renderer findings

The same SVG markup was rendered by Blood's native rasteriser and by headless Google Chrome. Excluding the plaque text band, the native raster and Chrome differ by 0.19 percent mean absolute error and 0.87 percent root mean square error. The contiguous shapes, gradients, strokes, and transforms agree. The difference is concentrated in antialiasing edges.

Supported and used successfully by Blood `pkg/svg`:

- Paths with line, quadratic, cubic, and arc segments
- Circles, ellipses, and rectangles
- Nested groups, `translate`, `rotate`, and `scale`
- Linear gradients in object bounding box and user space units
- Fills, strokes, line caps and joins, and opacity

Not supported or avoided for the native render:

- Text. The native PNG has the plaque panel and ornaments but no lettering. `day7.svg` includes text for browser display, `day7-art.svg` omits it for the wasm shell, and the wasm shell draws its own plaque lettering with Canvas text.
- SVG patterns, clip paths, masks, filters, radial gradients, dash arrays, CSS, and external resources. Texture that the baseline drew with patterns is written as explicit dots, checks, cells, and repeated primitives so both renderers agree.
- Web fonts. The standalone SVG depends on system fonts. The wasm shell loads Google Fonts for display and falls back to Georgia or system Kannada fonts if they are unavailable.

## Parity

The finished wasm leaf was compared with the browser raster of the Blood art SVG at the same 1000 by 1280 size, with the same Canvas plaque lettering. This measures how far the ink pass moves the approved Blood drawing.

| Pair | Scope | MAE | RMSE | PSNR |
| --- | --- | --- | --- | --- |
| Wasm final ink leaf vs browser Blood base raster | Full 1000 by 1280 | 0.464% | 1.055% | 39.54 dB |
| Wasm final ink leaf vs browser Blood base raster | Top 1100 rows, plaque text band excluded | 0.497% | 1.088% | 39.26 dB |
| Wasm final ink leaf vs native Blood PNG | Full 1000 by 1280, lettering and renderer differ | 0.840% | 3.354% | 29.49 dB |
| Wasm final ink leaf vs frozen baseline render | Full frame | 4.27% | 11.22% | 19.00 dB |

The finished leaf stays close to the Blood base because the ink pass is a painterly treatment, not a replacement drawing. The mid-wash frame moves farther from the base by design. Reduced-motion mode shows the same final leaf as normal mode, with byte-identical PNG output in browser QA.

Intentional differences from the frozen preview baseline remain as recorded for the native stage:

- Cloth dots, wall vines, border cells, and rug motifs are explicit geometry rather than SVG patterns. The density is lower, especially on the wall, rug, and sari.
- The grain overlay, dashed ornament rings, and a few torana strands are omitted because they rely on unsupported filter or dash features or would add little to the feasibility result.
- Petals are a fixed drift rather than animated elements in the baseline comparison. In the wasm shell, motes are procedural fireflies and petals rather than a port of the baseline petal code.
- A small number of subpixel positions differ after avoiding unsupported dash and pattern constructs.

The pose, proportions, palette, silhouette, attributes, and reading order match the baseline.

## Browser QA

Headless Chrome for Testing 161.0.8219.4 passed 44 of 44 checks on 31 December 2026:

- Desktop 1440 by 900: boot, wasm version 8, initial wash to 100 percent, six populated metrics, replay enabled, ink toggle pressed, motes on, no supplied images, no horizontal overflow, slider scrub to 52 percent and 100 percent, base raster toggle and return, motes off and on, replay from the start to the same final pixels, no exceptions, no console errors, no failed requests, and only the expected local assets and fonts requested.
- Mobile 390 by 844: boot, wash completion, no horizontal overflow, stage presented first and fitting the viewport, no exceptions, no console errors.
- Reduced motion 1440 by 900: immediate final leaf, replay and motes disabled, checkbox off, overlay empty, explanatory note visible, byte-identical final leaf, no exceptions, no console errors.

Only Chromium was tested. Safari and Firefox were not exercised.

## Limits

- This is still a one-leaf spike. The other nine days, the published preview camera, notes, tour, sound, and navigation are not rebuilt in Blood.
- The ink pass expects a 1000 by 1280 drawn leaf and the Day 7 night motif for its motes. Generalising it to ten leaves would mean treating the SVG as runtime input per leaf and making the particle set a parameter rather than fixed firefly and petal positions.
- The page holds about 29.3 MiB of wasm linear memory for full resolution fields, low resolution frames, and the overlay. That is comfortable on desktop and was fine in mobile viewport emulation, but it was not tested on a physical low-memory phone.
- The browser fetches Google Fonts for the intended typography. Offline, the page uses fallback fonts and the artwork and wasm still run.
- The reveal runs at half resolution for speed and switches to the full-resolution final at completion. That softness during washing is intentional, but it is not a full-resolution per-frame simulation.
- The wasm toolchain depends on Homebrew LLVM and LLD installed at keg-only paths. `build.sh` handles the paths, but a new machine needs `brew install llvm lld` first.
- The native leaf and the wasm final are separate render paths. Pixel equality between them is not expected because the native PNG has no lettering and uses Blood's own rasteriser.

## Recommendation

The wasm stage is feasible and small: a 17 KB module, a short prepare step, an 11 to 43 ms final bake, sub-10 ms reveal frames at half resolution, and sub-1.5 ms motes frames at full resolution. Keep the approved Canvas preview as the runtime baseline and land this spike through a review pull request on `spike/day7-blood` before deciding whether to expand Blood to the full ten-leaf project.

If the project proceeds past the spike, the sensible next step is to generalise the ink module so each leaf supplies its own Blood SVG and optional motes recipe, then port the remaining nine leaves one at a time and compare each against the frozen baseline. Merging or replacing the published preview is a separate decision.

## References

- [Blood v0.0.28 release](https://github.com/anomalyco/blood/releases/tag/v0.0.28)
- [Izlune Town, the web canvas and wasm reference](https://github.com/kevintngo/izlune-town)
- [Dasara repository](https://github.com/asub927/dasara)
