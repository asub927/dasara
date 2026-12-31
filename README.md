# The Dasara Pattam

Research and a ten-leaf interactive concept for Mysuru Dasara, proposed as a Blood project in the spirit of [Izlune Town](https://github.com/kevintngo/izlune-town).

**Status: research and interaction concept only. No Blood source has been written.** The preview is a single-canvas study of ten discrete paintings, one for each ritual day, drawn from the grammar of native Mysore painting.

## What is here

- `preview/`: the single-canvas concept. One HTML page and three scripts: `chapters.js` for the ten-day data, `art.js` for the code-drawn SVG paintings and `stage.js` for the canvas world, camera, tour, notes, sound and accessibility. Every mark is generated at runtime. There is no image file, traced artwork, bitmap texture or Blood source.
- `research/raw/dasara-ten-days.md`: the three 2026 ritual lists side by side, the calendar conflicts, and the iconography for each of the ten days.
- `research/raw/mysore-ten-day-rituals.md`: what is distinct about each day, separating tithi, named observance, local ritual and modern 2026 programming.
- `research/raw/mysore-art-grammar.md`: the native Mysore painting idiom translated into drawable rules, plus the boundary against Tanjore and the palace's oil murals.
- `research/raw/ten-day-experience.md`: the concept study that recommended ten painted panels over the six-window panorama.
- `research/raw/dasara-history.md`: what the historical record supports and where popular claims overreach.
- `research/raw/dasara-visuals.md`: the earlier fourteen-picture visual ledger. It remains background and does not drive the canvas layout.
- `research/raw/izlune-teardown.md`: how Izlune Town actually works, including its Blood, WebAssembly, Canvas 2D and audio pieces.
- `research/raw/blood-platform.md`: Blood's maturity, targets and practical setup risks.
- `research/raw/technical-art.md`: earlier composition and procedural art direction.
- `research/raw/experience-concept.md`: the first concept exploration. Its "Nine Wicks" idea was not selected.

## The ten leaves

The festival is presented as a devotional pattam of ten painted leaves on one continuous canvas. The first nine follow the widely published Navadurga sequence: Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri and Siddhidatri. Each leaf carries a vertical 1000 × 1280 icon panel in a cusped prabhavali with pillars, torana, halo, lotus seat or vahana, and emblems drawn in code. Day 10 is not a tenth Navadurga. It is Vijayadashami, when the eight-armed Utsava Murti of Chamundeshwari rides out from the palace. Its leaf shows a horizontal processional frieze with flag bearers, torch bearers, the lion, Mahishasura, a lead elephant carrying the golden howdah, and lamps.

The pattam treats the 2026 calendar as reference data, not as a single tidy list:

- Leaves 1 to 9 occupy 11 to 20 October 2026. Leaf 9 covers both 19 and 20 October because the official palace calendar gives two Ashtami observances and places Mahagauri on 20 October.
- Leaf 10 is 21 October, Vijayadashami, the climax of the official eleven-date civic programme.
- The palace row, the Chamundi Hill alankara row and the standard Navadurga form are shown as separate fields in every panel and in the ten-day ledger. Where the 2026 palace table places Siddhidhatri on 17 October and Mahagauri on 20 October, the page says so rather than forcing agreement.
- Colours follow the 2026 Navaratri observance list published by Udayavani. They are labelled as contemporary colour cues, not timeless iconographic law.

## Native grammar, not live pictures

Each leaf is built from the documented traits of Mysore painting: a fine dark line, flat mineral or vegetable colour, a calm frontal figure, a pillared pavilion or cusped arch, a black and yellow border, and low-relief gold confined to crowns, jewellery, weapons, pillars, seats and frames. Faces, hands and cloth stay flat pigment. The palace's Kalyana Mantapa murals are oil on canvas, painted from photographs in the 1930s and 1940s, and are deliberately not imitated.

Only atmosphere moves: petals, flames, stars, flags, torchlight, faint halos and processional sway, with a garland swinging over the hanging leaves. Faces, eyes, hands, weapons and vahanas stay still. Motion follows the visitor's system setting, can be switched off with one control, and pauses when the tab is hidden.

## One canvas, after Izlune Town

Opening and playing [Izlune Town](https://kevintngo.github.io/izlune-town/) showed a different architecture from scrolling sections. A single fullscreen canvas holds the world, the camera moves over it with drag, wheel, pinch, keyboard and inertia, nearby artwork is prepared on demand, and reduced-motion visitors get a still scene. The Dasara study follows that shape rather than a page of stacked HTML panels:

- **One world, one canvas.** Ten leaves hang beneath a marigold and mango-leaf garland. Overview fits all ten on one pattam; desktop uses five columns and two rows, narrow portrait screens use three columns and four rows with Day 10 centred. Drag or swipe to pan, scroll or pinch to zoom, and use arrow keys, the bottom minimap or the previous and next controls to move between leaves.
- **Focus is a museum label.** Choosing a leaf flies the camera into it and opens a label panel with the Kannada name, meaning, lede, date, colour cue, vahana, arms and weapons, hill alankara, palace row, notes and linked sources. At desktop sizes the panel sits on the right; on portrait screens it becomes a bottom sheet. Short landscape windows use a compact label with the title, lede and sources.
- **Tour and deep links.** The seven-second-per-leaf tour pauses on interaction, advances through all ten leaves, announces progress and completion, and wraps to Leaf 1 when restarted from Day 10. Links such as `#day-7` open a leaf directly.
- **Notes and sources.** A canvas-drawn notes sheet explains the calendar seams, ritual pattern, colour cues, native grammar, the Izlune and Blood plan, and carries eleven clickable sources.
- **Code-painted, not bitmap.** Each painting is generated as SVG by `art.js` and rasterised through a Blob URL at load. Thumbnails are 750 × 960, and the focused leaf is prepared lazily at 1600 × 2048. A pre-rendered card, cached backdrop and cached static world layer keep the camera and ambient garland smooth.
- **Keyboard and screen readers.** The canvas is focusable and has an application label, instructions, and a polite live region that announces every leaf, tour step and panel change. Tab reaches the canvas controls and source links, Enter or Space activates them, ArrowLeft and ArrowRight step leaves, Escape returns to overview, Space toggles the tour, M toggles motion, S toggles sound and N opens notes.
- **Sound is opt-in.** A soft WebAudio tanpura drone and a bell on leaf changes start only after Sound is chosen and create no audio context before that.

## Research findings that shaped the design

- **Ten ritual days, eleven civic dates.** The 2026 programme runs 11 to 21 October. The ten-day frame is an editorial and devotional scaffold, not a claim that the public schedule has ten dates ([official calendar](https://mysoredasara.gov.in/navaratri), [Drik Panchang Mysore 2026](https://www.drikpanchang.com/dasara/mysore/mysore-dasara-calendar.html)).
- **The palace, the hill and the standard list do not always agree.** The palace panchanga, the hill temple's alankaras and the widely published Navadurga list diverge after the first six days. The hill sequence follows Sapta Matrika forms such as Brahmi, Maheshwari, Kaumari, Vaishnavi, Varahi and Indrani, and its order varies by year ([Star of Mysore, 10 October 2026](https://starofmysore.com/dasara-is-here/), [2022 hill alankaras](https://starofmysore.com/dasara-alankara-at-hill-temple/), [City Hilights, 2025](https://www.cityhilights.com/news/chamundi-hill-all-set-to-host-dasara-inauguration-today)).
- **Rituals repeat more than popular retellings suggest.** Rao's 1936 account groups Days 2 to 8 into a recurring rhythm of evening Durbar and private worship. Distinctiveness comes from the tithi, the named goddess or observance, the local emphasis and clearly labelled 2026 programming ([Rao, The Dasara in Mysore, 1936](https://archive.org/stream/in.ernet.dli.2015.181403/2015.181403.The-Dasara-In-Mysore_djvu.txt)).
- **Day 10 belongs to Chamundeshwari.** The city carries her eight-armed Utsava Murti in the golden howdah, a role the goddess took from the king in the 1970s. The teak howdah carries about 80 kg of gold sheets, roughly 750 kg in total, over a route of about five kilometres from the palace to Bannimantap ([Golden Howdah](https://mysorepalace.karnataka.gov.in/golden_howdah.html), [The Hindu](https://www.thehindu.com/news/national/karnataka/an-innovation-that-became-a-tradition/article70118188.ece), [official procession](https://mysoredasara.gov.in/procession)).
- **The local visual language is Mysore painting.** Fine line, flat muted colour, frontal iconic composition, selective gesso relief and gold foil, and the black and yellow border are the documented traits this preview follows ([Government of India handicrafts](https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Miscellaneous/Folk_Painting/Mysore_Painting/Mysore_Paintingwebpage.html), [Karnataka Tourism](https://karnatakatourism.org/en/experiences/mysore-painting/), [D'source process](https://www.dsource.in/resource/mysore-painting/mysore-painting-process), [Impart](https://imp-art.org/articles/mysore-painting/), [Met collection](https://www.metmuseum.org/art/collection/search/909611)).
- **The palace murals are a different idiom.** The Kalyana Mantapa panels are oil on canvas, painted from photographs in the 1930s and 1940s. This project borrows the native painting grammar instead and says so on the page ([The Hindu](https://www.thehindu.com/news/national/karnataka/mysuru-dasara-a-peep-into-documentation-of-a-living-heritage/article68736119.ece), [Deccan Herald](https://www.deccanherald.com/content/593951/murals-depict-history-faith.html)).

## What the Blood build could borrow from Izlune Town

[Izlune Town](https://github.com/kevintngo/izlune-town) is a rendered little town with ray-lit, baked scenes, a WebAssembly module for re-inking 512 px tiles on Canvas 2D, a 12 Hz animation cadence, and a generated film and soundtrack. Its full bake took roughly fifteen minutes on an 18-core Mac and produced a payload of about 75 MiB, according to the teardown in this repo.

Blood is early pre-alpha. The public repository appeared in December 2026, the latest release is [v0.0.28](https://github.com/anomalyco/blood/releases/tag/v0.0.28), and the project makes no backward-compatibility promise before 1.0. The installed local compiler was 0.0.25, and a browser WebAssembly build needs a working `wasm-ld` from LLVM's `lld` package.

The proposed route is a time-boxed 3 to 5 day spike on one leaf, not a full rewrite:

1. Pin the Blood compiler and record the toolchain, including `wasm-ld`.
2. Reproduce one static leaf as native Blood SVG or page output, with the same palette, line and gold as this preview.
3. Reproduce one textured ink pass as a WebAssembly tile bake on Canvas 2D and record bake time, payload and visual parity.
4. Choose Day 7, Kalaratri, for a dark palette and third-eye discipline, or Day 10, Vijayadashami, for the full processional frieze.
5. Keep the JavaScript shell, Canvas fallback and WebAudio as the outer product, then generalise to ten leaves only if the slice earns its place.

Pin every Blood version. Treat browser performance, accessibility and payload size as release gates.

## Run the preview

From the repository root:

```sh
python3 -m http.server 8123 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8123/preview/`.

The canvas was checked in headless Chromium across desktop, portrait, small and short landscape viewports from 320 to 1440 pixels wide, all ten leaves and source links, with zero console errors. It makes no network requests beyond the Google Fonts stylesheet and stylesheet fonts; all artwork and sound are generated locally.

## Decision requested

Approve the single-canvas direction, request changes, or stop. If approved, the next step is the short Blood feasibility spike on one leaf, not a promise of a finished Blood port. No Blood source exists until this concept is approved.

## License

MIT. See `LICENSE`.
