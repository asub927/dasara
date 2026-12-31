# Izlune teardown: reusable ideas for a Dasara picture-world

Primary sources: [kevintngo/izlune-town](https://github.com/kevintngo/izlune-town) at commit `03e7022` and the [live page](https://kevintngo.github.io/izlune-town/). The deployed `index.html`, `moving.js`, `rooms.js`, and `ink.js` match the repository copies inspected.

## 1. Repo shape and build flow

The repo is MIT-licensed Blood source plus a checked-in browser build: 286 `.blood` files, including 206 under `src/rooms/`; `page/` holds 30 room/countryside scripts and 31 `*-cast.js` scripts, about 75 MiB total. Runtime JavaScript and generated art are committed, while `.tools/`, samples, WAV, and MP4 are ignored ([tree](https://github.com/kevintngo/izlune-town/tree/main), [.gitignore](https://github.com/kevintngo/izlune-town/blob/main/.gitignore)).

```text
index.html             # one canvas + loading ring; loads moving/town/rooms
build.sh               # tools | ink | page [places] | pictures | music | film
package.blood/.lock    # Blood 0.0.26; image dependency pinned by commit
src/                   # renderer, scene kit, rooms/, music/
src/sheet.blood        # plot widths/gaps, room factory, drawing pipeline
src/casts.blood        # room name -> animated Stage
src/bake.blood         # native offline baker/CLI
src/web.blood          # exported wasm runtime (ink_*)
src/tile.blood         # 512px tile rasterizer; src/pack.blood = stroke codec
page/                  # generated room/cast payloads + 4 runtime scripts
page/rooms.js          # generated world manifest
page/ink.js            # base64 wasm module, not handwritten JS
tools/serve.mjs        # tiny static server, port 5830
```

`build.sh` first builds the native `town.bake.main`, then either builds `town.web` to wasm and wraps it as `ink.js`, or bakes selected places. A full page build processes two places concurrently; `page park inn` rebuilds only those places. Film generation reuses the baked page files rather than rerendering source scenes ([build.sh](https://github.com/kevintngo/izlune-town/blob/main/build.sh), [bake.blood](https://github.com/kevintngo/izlune-town/blob/main/src/bake.blood)).

## 2. Scene structure and data layout

The world is a horizontal sequence, not a free-roaming 3D scene: `plots()` supplies each place's width and gap, while `make()` maps names to room constructors and `stage_of()` maps them to cast constructors. `rooms.js` is generated from those constructors and records world `x/y/w/h`, extra sky height, and a sampled ground `skirt` polygon. Five street-only cast chunks and four bare countryside sheets complete the strip ([sheet.blood](https://github.com/kevintngo/izlune-town/blob/main/src/sheet.blood), [casts.blood](https://github.com/kevintngo/izlune-town/blob/main/src/casts.blood), [rooms.js](https://github.com/kevintngo/izlune-town/blob/main/page/rooms.js)).

A `Room` is static triangle geometry, material looks, lighting, bounds, optional cutaway `Front`s, and moving parts. A place can be split across files such as `park.blood`, `park_low.blood`, and `park_high.blood`; `park()` assembles terrain, tree, hut, den, lighting, then two viewing frusta, while `park_folk()` declares actor bodies, clothes, actions, positions, cel counts, and holds ([room.blood](https://github.com/kevintngo/izlune-town/blob/main/src/room.blood), [park.blood](https://github.com/kevintngo/izlune-town/blob/main/src/rooms/park.blood)).

Each place therefore has two independently loadable payloads:

- `town.room(name, size, deflatedLines, jpegWash)`: static strokes plus a quarter-resolution 4:2:0 JPEG wash.
- `town.cast(name, size, deflatedCast)`: packed pre-rendered character cels, per-actor 12-byte track entries, shade cels, and a 32-pixel-block visibility/depth index. The cast binary layout is explicit in both the baker and parser ([bake.blood](https://github.com/kevintngo/izlune-town/blob/main/src/bake.blood), [cast.blood](https://github.com/kevintngo/izlune-town/blob/main/src/cast.blood), [moving.js](https://github.com/kevintngo/izlune-town/blob/main/page/moving.js)).

Base64 is only a transport wrapper; payloads are raw-deflated before encoding. Static strokes are spatially bucketed into 256-unit patches with bounds, quantized delta points and widths, allowing a tile to request only intersecting patches ([pack.blood](https://github.com/kevintngo/izlune-town/blob/main/src/pack.blood)).

## 3. Rendering, zoom, and lazy loading

This is **Canvas 2D, not WebGL or SVG**. Native Blood ray-traces/lights the static 3D scene and converts contours, creases, hatching, and washes into resolution-independent stroke data. At runtime, wasm re-inks 512x512 tiles at the current zoom; workers return `ImageBitmap`s, and the main thread composites tiles and animated cels. `web.blood` exports the small `ink_*` API used by workers ([web.blood](https://github.com/kevintngo/izlune-town/blob/main/src/web.blood), [town.js](https://github.com/kevintngo/izlune-town/blob/main/page/town.js), [tile.blood](https://github.com/kevintngo/izlune-town/blob/main/src/tile.blood)).

Navigation is a clamped 2D camera: drag with inertial release, wheel/pinch zoom around the pointer, arrow-key velocity, `+`/`-` zoom, and double-tap 2.2x zoom. The opening view fits `location.hash` or a default central room. Zoom creates a new tile level; old levels remain stretched until replacements arrive, with at most three levels retained. Tiles are sorted by distance and capped at 34 on phones or 120 elsewhere ([town.js](https://github.com/kevintngo/izlune-town/blob/main/page/town.js)).

Loading is proximity-driven, with at most three script fetches in flight. A room loads its sheet before its cast; far rooms are evicted when more than 5 phone/9 desktop places are open. Low-resolution `FAR = 0.16` previews cover loading gaps. Wash images have four mip levels, while cast cels are packed into roughly 700k-pixel atlas lots and evicted by a 16M/50M-pixel budget. Actor occlusion uses the baked depth/visibility blocks rather than runtime scene collision ([moving.js](https://github.com/kevintngo/izlune-town/blob/main/page/moving.js), [town.js](https://github.com/kevintngo/izlune-town/blob/main/page/town.js)).

## 4. Animation cadence and reveal

People sample at **12 Hz** (`BEAT = 1000/12`), selecting a cel plus position/depth from each actor's track; poses can be held for multiple beats, and shared cels are deduplicated. Static line work has a separate three-frame boil, advanced every 170 ms (about 5.9 Hz), so the picture feels hand-inked without moving at actor rate. Camera and fades run at display rate. Reduced-motion mode disables these autonomous changes ([moving.js](https://github.com/kevintngo/izlune-town/blob/main/page/moving.js), [town.js](https://github.com/kevintngo/izlune-town/blob/main/page/town.js)).

On first visibility, washes bloom through spatially varying thresholds, strokes arrive by their packed `when` values, and actors fade in over 600 ms with staggered delays. Initial loading uses a sketch-to-color house whose conic mask tracks estimated bytes, a strong alternative to a generic spinner ([index.html](https://github.com/kevintngo/izlune-town/blob/main/index.html), [bake.blood](https://github.com/kevintngo/izlune-town/blob/main/src/bake.blood)).

## 5. Sound and film

The live page has no audio element or runtime music loader; it is silent. Sound belongs to the offline film: `film.blood` defines 27 takes and cuts them on waltz bars, reusing `page/` art at 1200x1200 and 60 fps. Actor cels advance every five output frames (12 fps), while camera pans use a wider resampling kernel. Raw RGB frames pipe directly to ffmpeg; separately mixed 48 kHz music comes from CC0 single-note samples in `.tools/notes`, using violin, piano, cello, and harp. Neither samples nor finished WAV/MP4 are in the repo ([index.html](https://github.com/kevintngo/izlune-town/blob/main/index.html), [film.blood](https://github.com/kevintngo/izlune-town/blob/main/src/film.blood), [README](https://github.com/kevintngo/izlune-town/blob/main/README.md), [build.sh](https://github.com/kevintngo/izlune-town/blob/main/build.sh)).

## 6. What to adapt vs reject for Dasara

**Adapt**

1. Use a **route-based world manifest**: procession route, palace threshold, market, and exhibition grounds as bounded scenes with world rectangles, ground silhouettes, and deep-linkable anchors; replace the town fiction with Dasara's sequence and landmarks.
2. Separate **static scene art from performers**. A Dasara scene can rebake architecture/landscape rarely while elephants, musicians, dancers, and crowds use small cel tracks with depth, facing, shadow, and visibility metadata.
3. Keep **fixed meters and pixels-per-meter** plus a low-resolution preview, distance-sorted jobs, bounded caches, and staggered reveal. These are more valuable than the rendering algorithm.
4. Borrow the cadence: 60 fps camera, 12 fps performers, roughly 6 fps ambient line/water/flag movement, and a true reduced-motion still mode.
5. Treat the film as another renderer over the same scene/timeline data, with cuts tied to musical bars and ffmpeg as an encoder, not the scene format.

**Reject or simplify**

1. Do not start with the full ray-traced/cloth-collision toolchain. For a first Dasara release, depth-sorted 2.5D sprites/WebP tiles plus a few hand-authored occlusion masks capture most of the effect.
2. Do not commit 75 MiB of generated JavaScript or use base64 script tags as the long-term asset format. Prefer versioned binary/AVIF/WebP files, HTTP caching, explicit preload priorities, and a small manifest; base64 adds about one third transport overhead and complicates caching.
3. Do not copy the single-canvas accessibility model unchanged. Add focusable scene links, captions/descriptions, visible keyboard controls, and user-controlled audio; retain the existing progress semantics and reduced-motion support.
4. Do not assume film audio solves interaction. Design a separate, consented Web Audio layer with mute, mixing, and graceful degradation if Dasara needs sound.

The strongest transferable idea is the **content pipeline**, not the town: deterministic offline scene baking, a tiny world manifest, independent static/dynamic payloads, and progressive display at several cadences.