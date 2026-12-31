# Day 7 Blood feasibility spike

Branch: `spike/day7-blood`, based on the frozen concept baseline `main` at `3351fc6`.

This spike rebuilds one leaf, Day 7 Kalaratri for Saptami, as native Blood source. It does not edit or replace the published ten-leaf canvas preview. The existing preview remains the design baseline.

## What is in this spike

- `src/art.blood` composes the complete 1000 by 1280 Day 7 leaf in Blood. It emits an SVG string and draws every mark itself. There are no supplied images, bitmaps, base64 assets, or external references.
- `src/main.blood` writes `day7.svg`, rasterises the same SVG with Blood's native `pkg/svg`, and encodes `day7.png` with `pkg/image`.
- `src/day7_tests.blood` checks dimensions, code-drawn layers, the four attributes, and palette probes in the native raster.
- `package.blood` pins toolchain `0.0.28`. `package.lock` pins the four Blood standard package dependencies.
- `build.sh` builds and runs the spike with that pinned compiler. Generated files go to `out/`, which is ignored by git.

The leaf keeps the baseline composition and palette: the cusped gold arch, twin pillars, torana and bells, lotus medallion, eclipse and lotus ponds, halo, Kalaratri with a fierce third eye, four arms carrying trident, vajra, scimitar and cup, marigold garlands, lotus pedestal, donkey vahana, rug, emblems, and the dark plaque. It is static; motion, particles, sound, and the other nine leaves are out of scope for this first pass.

## Toolchain and host

| Item | Value |
| --- | --- |
| Compiler | Blood 0.0.28, build `#43475fb3`, store vintage `#b6a0044a` |
| Host | macOS 26.5.1, Darwin arm64 |
| Native C linker | Apple clang 21.0.0 (only used by Blood's native link step) |
| Locked packages | `svg` and `image` at Blood tag `v0.0.28`, commit `c3b7430d145ebedb7248e0b92a86780d14c8c211`; transitive `xml` and `color` at commit `c3b7430d145ebedb7248e0b92a86780d14c8c211` |
| WebAssembly linker | Not installed. Apple clang has no wasm32 backend. |

Blood 0.0.28 is installed under `~/.blood/toolchains/v0.0.28`. The default `~/.blood/bin/blood` still points at 0.0.25, so the build script uses the explicit pinned binary.

## Reproduce

```sh
cd spike/day7
./build.sh
```

The script runs the pinned compiler and leaves `out/day7`, `out/day7.svg`, and `out/day7.png` in place. To re-run checks:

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
| `blood test` | 4 tests executed, 4 passed, 0 failed |
| Native smoke build | `ok: built day7.main` |

## Measurements

Observed on the host above. Build timing includes Blood's shared compiler cache, so the first number is the first build in this session and the second is an incremental rebuild after a source edit.

| Measurement | Result |
| --- | --- |
| First native build in session | 26.9 s wall |
| Incremental native build | 15.5 s wall |
| Fully cached rebuild | 3.4 s wall |
| Native executable | 812 KB |
| Generated SVG | 191 KB, 1000 by 1280 |
| Native PNG | 297 KB, 1000 by 1280 |
| Native run, including SVG write, CPU raster, PNG encode | 0.8 to 1.0 s wall (0.07 s user) |

No network requests happen at runtime. The outputs contain no embedded images.

## Renderer findings

The same SVG markup was rendered by Blood's native rasteriser and by headless Google Chrome. Excluding the plaque text band, the native raster and Chrome differ by 0.19 percent mean absolute error and 0.87 percent root mean square error. The contiguous shapes, gradients, strokes, and transforms agree. The difference is concentrated in antialiasing edges.

Supported and used successfully by Blood `pkg/svg`:

- Paths with line, quadratic, cubic, and arc segments
- Circles, ellipses, and rectangles
- Nested groups, `translate`, `rotate`, and `scale`
- Linear gradients in object bounding box and user space units
- Fills, strokes, line caps and joins, and opacity

Not supported or avoided for the native render:

- Text. The native PNG has the plaque panel and ornaments but no lettering. The SVG includes text for browser display.
- SVG patterns, clip paths, masks, filters, radial gradients, dash arrays, CSS, and external resources. Texture that the baseline drew with patterns is written as explicit dots, checks, cells, and repeated primitives so both renderers agree.
- Web fonts. The standalone SVG depends on system fonts. The preview shell loads its webfonts separately.

## Parity against the frozen baseline

The browser render of the Blood SVG was compared with a 1000 by 1280 render of the baseline `preview/art.js` Day 7 leaf, both with plaque lettering omitted. Mean absolute error is 4.2 percent, root mean square error is 12.0 percent, and PSNR is 18.4 dB. This is a recognisable recreation, not pixel parity.

Intentional differences from the baseline:

- Cloth dots, wall vines, border cells, and rug motifs are explicit geometry rather than SVG patterns. The density is lower, especially on the wall, rug, and sari.
- The grain overlay, dashed ornament rings, and a few torana strands are omitted because they rely on unsupported filter or dash features or would add little to the feasibility result.
- Petals are a fixed drift rather than animated elements. The baseline scene motion and petal drift are not ported.
- A small number of subpixel positions differ after avoiding unsupported dash and pattern constructs.

The pose, proportions, palette, silhouette, attributes, and reading order match the baseline.

## Wasm stage status

The next route from the Izlune pattern is a wasm32 ink or wash module loaded by the JS shell. That stage is blocked on the local linker, not on this Blood source. A probe with a single exported function compiled to `wasm32-unknown-unknown` was run with:

```sh
blood build probe.web --target wasm32-unknown-unknown --emit cdylib -o out.wasm
```

Blood rejects it with:

> `clang` (`/Library/Developer/CommandLineTools/usr/bin/clang`) cannot target `wasm32-unknown-unknown`: its LLVM build does not include the `wasm32` WebAssembly backend

Blood's own hint names the fix: `brew install llvm lld`, then point `BLOOD_CC` at `/opt/homebrew/opt/llvm/bin/clang` and `BLOOD_WASM_LD` at `/opt/homebrew/opt/lld/bin/wasm-ld`. Neither `wasm-ld` nor those Homebrew packages exist on this machine. Installing them changes system packages and needs approval before the wasm texture pass can start.

## Recommendation

Continue for the static leaf path. Blood 0.0.28 can author and rasterise a full Day 7 composition at very small source and binary sizes, with sub-1 second native rendering and good renderer agreement. The native SVG raster is not a replacement for the browser's plaque typography or CSS effects, so the JS shell should still own text, layout, focus, and motion orchestration, as it does in the reference project.

Hold the wasm ink and wash pass pending the LLVM and LLD install decision. Until then, keep the existing Canvas preview as the runtime baseline and treat this leaf as a feasible native art pipeline rather than a finished animation engine.
