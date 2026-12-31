# Mysore Dasara: code-drawn technical art direction

## Recommendation

Build a **warm, hand-inked festival atlas**, not a miniature European town or a generic “Indian” skyline. The distinctive image should be pale sandstone architecture, deep teal/plum shadows, restrained vermilion and marigold accents, and elephants whose caparisons supply the richest ornament. Borrow only the supplied Izlune Town craft principles: economical contours, translucent washes, layered depth, tiny purposeful inhabitants, and crisp zoomable vectors. Change the identity through Mysuru’s architecture, planting, clothing, processional spacing, palette, and asymmetric compositions. No verifiable primary Izlune source surfaced; treat those principles as the brief, not as claims about its implementation.

Use a **seeded 2.5D scene graph with painterly rendering**, not fluid-simulated watercolor or imported sprites. The same generator should emit resolution-independent paths and semantic metadata (`landmark`, `arch`, `elephant`, `person`, `light`) to the HTML preview and, later, Blood. This makes the preview a real test of the art system while leaving production rendering free to change.

## What code can generate

- **Deterministic construction:** A seeded RNG creates plot jitter, masonry, trees, market goods, costume colors, gait phases, and wash variation. The same seed must reproduce a scene exactly. Authored landmark proportions remain fixed; randomness affects detail, not recognition.
- **Projection and depth:** Use an orthographic 3/4 view on 2:1 ground axes, with explicit height. Separate sky, distant hill, rear architecture, ground, props, actors, foreground occluders, and light/atmosphere. Avoid faux perspective and rotation; depth comes from overlap, scale, occlusion, and restrained parallax.
- **Vector tiling:** Partition the world into cached spatial tiles at several detail levels. LOD0 keeps silhouettes and rooflines; LOD1 adds bays, arches, and costume shapes; LOD2 adds masonry, jewelry, and howdah ornament. Clamp ink to screen space rather than scaling it indefinitely. Cache static paint by seed/tile/LOD/lighting; redraw actors and lights separately.
- **Procedural paint:** Generate paper and pigment at runtime. For static areas, rasterize the procedural result into an offscreen cache; this is still asset-free. Reserve per-frame filters for a few hero objects. SVG `feTurbulence` can prototype grain and edge displacement, but should not become a full-screen animated filter stack ([MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence)).
- **Living detail:** Give each person a head, torso, articulated limbs, optional garment/umbrella/basket, and seeded skin/cloth colors. Use short pose sequences for walking, standing, talking, carrying, and cheering; vary speed and phase. Crowds should form loose family/vendor/spectator clusters, not uniform marching dots. Elephants use an articulated body rig with independent ear, trunk, tail, leg, cloth, and rider motion.

## Architecture and elephants must read first

**Palace:** model Amba Vilas as a three-storey horizontal mass with a taller central tower, domed square towers, repeated arched bays, continuous cornices, and small rooftop pavilions. These features distinguish it from a generic fort ([Mysuru district administration](https://mysore.nic.in/en/tourist-place/mysuru-palace/)). At wide zoom, preserve the long roofline, central tower, and dome rhythm; only close LODs need carved brackets and bulb strings. Keep the facade warm and relatively quiet so elephants and people remain visible.

**Temple:** Chamundeshwari needs a different grammar: a stepped, seven-tier gopuram with a strong central spine, diminishing horizontal registers, sculptural niches, and kalasha finials; the smaller sanctum vimana sits behind it ([Karnataka Tourism](https://karnatakatourism.org/en/attractions/chamundeshwari-temple/)). Never substitute an onion dome or a generic North Indian shikhara. On Chamundi Hill, exaggerate the vertical separation and use the steps as a scale ruler.

**Elephant:** establish anatomy before decoration. Use a high-shouldered, heavy torso, large ear, convincing skull-to-trunk transition, four offset legs, and a slow weight shift. A human should be roughly 55–60% of shoulder height. Build the caparison as separate draped cloth with a broad border and a few large motifs; reserve fine pattern for close zoom. The golden howdah is a small architectural pavilion, not a box. In every wide shot, check three reads: elephant silhouette, bright caparison edge, and howdah/lead-elephant position. Only the lead elephant carries the golden howdah; the official procession travels from Balarama Gate to Bannimantap ([Mysuru Dasara](https://mysoredasara.gov.in/procession)).

## Ink, wash, and palette

Use aubergine ink (`#302A36`) rather than pure black. Major contours are 1.1–1.5 screen px, interior marks 0.45–0.8 px, with slightly broken joins and almost no wobble on sacred icons. Ink should describe structure; washes should not have to rescue weak silhouettes.

Core colors: paper `#F2E6CB`, sandstone `#B79A73`, terracotta `#A6533C`, leaf `#62714B`, peacock teal `#26636A`, marigold `#D69A35`, vermilion `#C6543D`, and night indigo `#192B46`. Aim for roughly 70% paper/stone/foliage, 25% muted costume and shadow color, and 5% high-chroma ritual accents. Gold is a focal signal, not an overall filter.

For each wash, clip two or three low-alpha color passes to a gently deformed silhouette, add a sparse dry-edge and a darker rim, then leave small paper reserves. Generate fine grain and a few fibers in screen-space paper so zoom does not shimmer. Keep faces and hands cleaner than walls. Avoid uniform noise, rainbow crowds, heavy outlines around every ornament, and “wet” distortion on animation.

## Lighting as four color scripts

Lighting should be art-directed compositing, not promised global illumination:

1. **Day:** warm upper-left light, short umber shadows, open paper highlights, moderate saturation.
2. **Dusk:** teal/plum distance, low amber side/rim light, longer shadows; retain local costume color.
3. **Palace illumination:** indigo architecture and ground, warm contour bulbs, restrained pools below arches. Bulbs become dashed/continuous strokes at distance; never issue one draw call per physical bulb.
4. **Torchlight:** small amber radial pools, warm rim segments, translucent smoke washes, and deep but not black surroundings. Slow irregular intensity variation is enough; no strobe and no full-screen bloom.

## Six scene compositions

1. **Chamundi Hill, early morning: vertical pilgrimage.** A tall 3/4 composition: city and mist at the bottom, an S-curve of steps through the middle, monolithic Nandi on a shelf, and the seven-tier gopuram on the summit. Pilgrims shrink uphill; monkeys and trees are optional secondary life. Interaction: follow the steps upward, revealing shrines and changing city scale.

2. **Amba Vilas forecourt, clear day: the civic stage.** Wide, nearly frontal palace with a shallow side return. Keep the central tower on the upper-right third; elephants rehearse low-left, vendors and families cross the foreground, and galleries make horizontal crowd bands. This establishes geography and the contrast between still architecture and loose human movement.

3. **Caparisoning courtyard, late afternoon: elephant portrait.** Place one lead elephant in near-profile, occupying half the frame, with a stable arch behind and the golden howdah catching the highest-value accent. A mahout and two attendants provide scale; visitors remain soft background shapes. Zooming in reveals cloth weave, head ornament, ear motion, and howdah joinery without changing the silhouette.

4. **Jumboo Savari on Sayyaji Rao Road: compressed journey.** A diagonal road enters beneath palace/Balarama Gate imagery and bends toward a distant Bannimantap marker. The lead elephant turns the corner; following elephants, cavalry, band, and folk troupes overlap in depth. Barricades and dense spectators frame the route. Use day-to-dusk grading along the camera path rather than pretending the whole 5 km is geographically exact.

5. **Palace illumination, blue hour: symmetrical spectacle.** A broad, calm frontal view with the palace occupying the middle 70%, dark garden/crowd silhouettes below, and generous indigo sky. Arches and domes carry warm dotted contours; reflections and ground pools are broad washes. Tiny camera movements and drifting people prevent a postcard freeze. Selecting a dome or arch isolates its procedural construction.

6. **Bannimantap torchlight, night: closing rhythm.** Low viewpoint across the grounds: a dark audience wedge in front, diagonal band/cavalry movement through the center, and a rear elephant three-quarter view turning away. Two or three torch pools illuminate faces and instruments; smoke softens the distant stands. End on sparse embers and the banni/processional marker, not a fireworks-filled sky.

## HTML concept preview: proof and limits

Ship one self-contained, offline HTML file with **no external images, fonts, libraries, or network calls**. It should provide:

- All six fixed compositions plus free pan and wheel/pinch zoom; at least 4× inspection of the palace and elephant.
- Day/dusk/illumination/torch looks where compositionally appropriate, pause/reduced-motion controls, and a visible deterministic seed.
- Ink/wash/paper/LOD toggles and a construction view showing massing → wash → ink → inhabitants → light.
- Clickable landmark, elephant, and person metadata; a small map/camera list; measured FPS, visible tiles, and cache status, clearly labeled as preview measurements.
- Two hero-polished views (elephant courtyard and illuminated palace); the other four may be labeled **composition studies**, not passed off as finished content.

The title must read **“Art and interaction concept, not a Blood build.”** It can demonstrate visual grammar, procedural feasibility, camera behavior, and representative life. It cannot demonstrate Blood’s final renderer, production performance, content volume, full geographic accuracy, fluid simulation, global illumination, gameplay, AI, UI, audio, or accessibility. Those remain explicit Blood work items. A short handoff panel should list what is reused (scene graph, generators, palette, rigs, compositions) and what must be revalidated in Blood.