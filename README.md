# A City Drawn Open

Research and an interactive concept for a Mysore Dasara picture-world, proposed as a Blood project in the spirit of [Izlune Town](https://github.com/kevintngo/izlune-town).

**Status: research and interaction concept only. No Blood source has been written.** The preview exists to test composition, motion, palette, and navigation before a separate build decision.

## What is here

- `preview/`: a self-contained HTML, SVG, CSS, and JavaScript concept. Every mark is drawn at runtime. No photograph is embedded, traced, or used as a texture.
- `research/raw/dasara-history.md`: what the historical record supports and where popular claims overreach.
- `research/raw/dasara-visuals.md`: a fourteen-picture visual ledger, from palace illumination and the golden howdah to folk troupes, markets, and lamps.
- `research/raw/izlune-teardown.md`: how Izlune Town actually works, including its Blood, WebAssembly, Canvas 2D, and audio pieces.
- `research/raw/blood-platform.md`: Blood's maturity, targets, and the practical setup risks for this project.
- `research/raw/technical-art.md`: composition, procedural art direction, depth strategy, and prototype risks.
- `research/raw/experience-concept.md`: the concept exploration. Its "Nine Wicks" idea was not selected; only its light and lamp thinking carried into the final proposal.

## The proposed picture

One continuous 6000 × 1500 panorama runs from before sunrise on Chamundi Hill, through Amba Vilas Palace and the golden howdah, along the Jamboo Savari procession, to the Torchlight Parade at Bannimantap and the illuminated palace reflected in a pond.

Six windows open onto that single scroll:

1. **Hill:** the gopuram, stair, Nandi, and mist before the city wakes.
2. **Palace:** the rooms and arches of the civic stage.
3. **Howdah:** the gold waiting on the caparisoned elephant.
4. **Procession:** drums, flags, horses, and the moving route.
5. **Torchlight:** the arena at night, built from flame pools, smoke, and repeating bodies.
6. **Lights:** the palace answered by bulbs and reflections.

The preview supports drag and touch pan, wheel and pinch zoom, six chapter stops, clickable hotspots, a guided reel, a minimap, keyboard control, reduced-motion behavior, and an optional synthesized ambience. A visible label and caption state that this is an art and interaction concept, not a Blood build.

## Research findings that shaped the design

- **Inheritance, not an unchanged tradition.** The festival borrows ceremony from Vijayanagara Mahanavami practice, and a 1648 court poem documents a 1647 Wadiyar celebration. Claims that the same festival has run unchanged since 1610 do not hold. See [Simmons](https://repository.arizona.edu/bitstream/handle/10150/631038/History_Heritage_and_Myth.pdf?sequence=1) and [Rao's 1936 history](https://archive.org/details/in.ernet.dli.2015.181403).
- **The hill predates the festival as a sacred place.** The earliest cited pilgrimage evidence is a twelfth-century Hoysala inscription to Shiva as Sri Mahabala, not a Hoysala-era Dasara. The goddess Chamundeshwari's victory over Mahishasura is living sacred narrative, not demonstrated political history ([Karnataka Tourism](https://karnatakatourism.org/en/attractions/chamundeshwari-temple/) and [Simmons](https://repository.arizona.edu/bitstream/handle/10150/631038/History_Heritage_and_Myth.pdf?sequence=1)).
- **The howdah changed hands.** The goddess replaced the king in the howdah during the 1970s. The present palace was built between 1897 and 1912, and the golden howdah uses about 80 kg of gold sheets over a wooden core, roughly 750 kg in total ([Palace history](https://mysorepalace.karnataka.gov.in/Kan_Palace.pdf), [Golden Howdah](https://mysorepalace.karnataka.gov.in/golden_howdah.html)).
- **Two Dasaras run in parallel.** The royal household's Navaratri observances and the state and civic Dasara share a city and a calendar without being the same institution. State sponsorship dates from 1975, and the Chamundi Hill inauguration from 1984 ([Deccan Herald](https://www.deccanherald.com/amp/story/india/karnataka/mysuru/the-lasting-romance-of-mysuru-dasara-3736549)).
- **The official 2026 calendar runs 11 to 21 October.** On 21 October, the official programme lists Nandi Dhwaja puja at 1:36 pm, Pushparchane at 4:10 pm, Jamboo Savari afterward, and the Torchlight Parade at 7 pm ([Mysuru Dasara schedule](https://mysoredasara.gov.in/schedule)). The same programme calls the festival ten days and nine nights despite listing eleven dates; the preview flags this wording instead of silently resolving it.
- **Visual grammar comes from fourteen references.** Palace bulbs, the deep red and gold of the durbar, turmeric and ochre on the hill, the caparisoned elephant, and the torchlit arena recur as drawn motifs rather than illustrated copies ([official gallery](https://mysoredasara.gov.in/gallery), [illumination](https://mysoredasara.gov.in/illumination)).

## What the Blood build could borrow from Izlune Town

[Izlune Town](https://github.com/kevintngo/izlune-town) is a rendered little town with ray-lit, baked scenes, a WebAssembly module for re-inking 512 px tiles on Canvas 2D, a 12 Hz animation cadence, and a generated film and soundtrack. Its full bake took roughly fifteen minutes on an 18-core Mac and produced a payload of about 75 MiB, according to the teardown in this repo.

Blood is early pre-alpha: the public repository appeared in December 2026, the latest release is [v0.0.28](https://github.com/anomalyco/blood/releases/tag/v0.0.28), and the project makes no backward-compatibility promise before 1.0. The installed local compiler was 0.0.25, and a browser WebAssembly build will need a working `wasm-ld` from LLVM's `lld` package.

The proposed route is a time-boxed 3 to 5 day spike, not an open-ended rewrite:

1. Reproduce Izlune's native park page without WebAssembly.
2. Install the WebAssembly linker and reproduce its ink build.
3. Test a short film and a CC0-based soundtrack pipeline.
4. Build one Dasara vertical slice: one palace arch, one elephant, one procession group, 512 px tiles, and a ten-second film.
5. Compare a depth-sorted 2.5D renderer against custom ray lighting before choosing.

Keep the JavaScript shell, WebAudio synthesis, and the existing browser renderer as fallback. Pin every Blood version. Treat browser performance, accessibility, and payload size as release gates.

## Run the preview

From the repository root:

```sh
python3 -m http.server 8123 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8123/preview/`.

The preview was checked at 1440 px desktop and 390 px mobile, including touch pan, pinch zoom, chapter stops, hotspot dialogs, the guided reel, keyboard controls, reduced motion, and offscreen animation pause. It makes no network requests beyond the two Google Fonts stylesheets; all artwork and sound are generated locally.

## Decision requested

Approve the direction, request changes, or stop. If approved, the next step is the five-day Blood feasibility spike above, not a promise of a finished Blood port.

## License

MIT. See `LICENSE`.
