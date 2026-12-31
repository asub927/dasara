# Mysore Dasara: a code-drawable grammar in the native painting idiom
## 1. Decision and evidence rules
Build a **ten-panel devotional icon series**, not a photorealistic or modern "live picture" of Dasara. Each panel should read first as a serene, frontal sacred image, second as a Mysore painting through fine line, muted colour, shallow relief cues and selective gold, and only third as a small narrative about Chamundi Hill, the palace and the festival. The Met's ca. 1884 Mysore *Durga Mahishasuramardini*, with its poised goddess, lion and multiple manifestations of Mahisha, is a stronger object-level model for this approach than a contemporary procession photograph ([Metropolitan Museum of Art](https://www.metmuseum.org/art/collection/search/909611)).

Use three evidence labels while implementing: **sourced trait** means documented in a cited source; **working convention** means one explicit choice among varying iconographic traditions; **design token** means an original implementation value, not a measured historical constant. No exact historical brush diameter, relief height, body ratio or universal Navadurga colour chart is asserted here. Museum descriptions also warn that Mysuru and Thanjavur objects can share arches, symmetry, gesso and gold, so treat the distinctions below as tendencies to art-direct, not a rigid authentication test ([V&A](https://www.vam.ac.uk/blog/museum-life/south-indian-gold-leaf-paintings)).

## 2. Native Mysore painting fundamentals
| Trait | Evidence to preserve | SVG consequence |
|---|---|---|
| Support | Use handmade paper, cloth on wood, paperboard, or cartridge/ivory sheet on mount board; the GI application describes a paper base on cloth or wood ([GI-1 application mirror](https://www.origin-gi.com/wp-content/uploads/2017/01/24-mysore-traditional-paintings.pdf); [D'source process](https://www.dsource.in/resource/mysore-painting/mysore-painting-process)). | Begin with a warm paper rectangle, not a glossy white digital canvas or wooden plank. Paper is the visible surface even when the conceptual support is board. |
| Preliminary drawing | The design is sketched before gesso and colour, with very fine brush contours and controlled ornament ([Government of India handicrafts](https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Miscellaneous/Folk_Painting/Mysore_Painting/Mysore_Paintingwebpage.html)). | Draw complete closed silhouettes first. Put ink above washes, with no sketchy random wobble on sacred faces, hands or attributes. |
| Colour | Traditional descriptions name mineral/vegetable or earth colours, including red, green, blue, yellow, black and white; Karnataka Tourism emphasizes muted elegance rather than saturated display ([Government of India handicrafts](https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Miscellaneous/Folk_Painting/Mysore_Painting/Mysore_Paintingwebpage.html); [Karnataka Tourism](https://karnatakatourism.org/en/experiences/mysore-painting/)). | Use low-chroma gouache-like fills, one base wash and at most one tonal side wash. Keep the pigment tokens below as interpretations, not claims to reproduce historical recipes. |
| Gesso and gold | Low-relief gesso picks out jewellery, textiles and architectural details; pure gold leaf is selective and comparatively soft, not a metallic flood ([Karnataka Tourism](https://karnatakatourism.org/en/experiences/mysore-painting/); [Impart Encyclopedia of Art](https://imp-art.org/articles/mysore-painting/)). | Suggest relief with a 1 to 2 unit warm highlight beside a 1 unit umber edge on selected beads and borders. Do not use bevels, extrusion, cast shadows or gemstones. |
| Makki safeda | The term has workshop variation: Impart describes ungilded white gesso passages, while D'source uses it for white/zinc-oxide shading over a base colour ([Impart](https://imp-art.org/articles/mysore-painting/); [D'source process](https://www.dsource.in/resource/mysore-painting/mysore-painting-process)). | Reserve a separate `gesso-white` detail layer for pearl-like dots and pale raised ornament. Do not silently turn every white highlight into gold or treat the term as one universal recipe. |
| Faces and eyes | Mysore descriptions include oval faces, rounded figures, fish-shaped eyes, rounded chins and a calm expression; the National Gallery of Victoria also documents lotus-petal eyes, arched brows, frontal faces and little modelling in the wider South Indian devotional idiom ([Impart](https://imp-art.org/articles/mysore-painting/); [D'source subjects](https://www.dsource.in/resource/mysore-painting/subjects-and-techniques); [NGV](https://www.ngv.vic.gov.au/essay/devotion-and-idolatry-the-conflicting-purposes-of-a-nineteenth-century-indian-deity/)). | Use long, quiet oval deity faces and slightly rounder attendant faces as a series distinction, not a quoted canonical rule. Eyes are narrow almond/ellipse arcs with the pupil near centre; no eyelashes, photographic irises or side-lit eye sockets. |
| Body and proportion | Figures are idealized rather than anatomically naturalistic, with rounded limbs, narrow waists and hierarchical scale; D'source identifies royal Mysore hair, jewellery and drapery models ([Smithsonian National Museum of Asian Art](https://asia-archive.si.edu/exhibition/gallery-guide-understanding-south-asian-art/); [D'source subjects](https://www.dsource.in/resource/mysore-painting/subjects-and-techniques)). | Deities dominate through scale and centrality, while attendants stay smaller and simpler. Favour smooth continuous contours and gentle bends over muscles, tendons and contrapposto. |
| Hands and feet | Abhaya is an outward raised palm of protection; varada is a lowered open gesture of giving. Multiple arms express divine power and should remain readable as pairs ([Smithsonian](https://asia-archive.si.edu/exhibition/gallery-guide-understanding-south-asian-art/)). Mysore goddesses may have a foot respectfully placed on a flower ([D'source subjects](https://www.dsource.in/resource/mysore-painting/subjects-and-techniques)). | Keep palms frontal where a mudra matters. Seated soles may turn upward; standing feet rest on lotus or pedestal. Avoid shoes on the goddess and avoid hidden hand silhouettes that merge attributes. |
| Jewellery and crowns | Royal crowns, necklaces, armlets, nose ornaments and patterned textiles are identifying parts of the figure, not incidental decoration ([D'source subjects](https://www.dsource.in/resource/mysore-painting/subjects-and-techniques)). | Use a fixed crown family and reusable bead, petal and pendant modules. Gold belongs on crowns, jewellery, weapon edges, halos and selected architecture, with the face and hands comparatively quiet. |
| Setting | Stylized arches, gardens, temple pavilions and palace-derived interiors are characteristic; D'source notes that architectural backgrounds often borrow Mysore Palace features ([Karnataka Tourism](https://karnatakatourism.org/en/experiences/mysore-painting/); [D'source subjects](https://www.dsource.in/resource/mysore-painting/subjects-and-techniques)). | Use a shallow stage: prabhavali behind the deity, one architectural or landscape register behind that, and a narrow lotus/textile foreground. No deep perspective corridor. |
| Border and finish | A black-and-yellow border is documented as a strong workshop convention, and principal figures may be separated from the ground by yellow emphasis ([Government of India handicrafts](https://handicrafts.nic.in/crafts/All_Crafts/Craft_Categories/Miscellaneous/Folk_Painting/Mysore_Painting/Mysore_Paintingwebpage.html); [D'source process](https://www.dsource.in/resource/mysore-painting/mysore-painting-process)). | Every panel gets the same ink/yellow frame. A thin warm-yellow contour may separate dark hair or garments from the ground, but never a neon outer glow. |

The opening of the deity's eyes, *netronmilana*, completes a religious painting in the account summarized by Impart ([Impart](https://imp-art.org/articles/mysore-painting/)). In code, make the pupil layer the final static detail and do not animate blinking, eye tracking or facial expression. A useful finish order is support, sketch, low-relief cues, gold, two restrained colour passes, fine line, eye pupils, border and nameplate.

## 3. Three visual traditions that must not be conflated
### Mysore versus Tanjore
| Dimension | Mysore choice | Tanjore contrast to exclude |
|---|---|---|
| Relief | Low, intricate gesso on selected details; jewels can be gold leaf and raised paint ([ROM](https://collections.rom.on.ca/objects/357461/vishnu-in-his-cosmic-form-visvarupa)). | Higher, more three-dimensional gesso and broader raised surfaces ([D'source comparison](https://www.dsource.in/resource/mysore-painting/tanjore-and-mysore-painting)). |
| Gold extent | Selective pure gold leaf on ornament, garments and architecture, with a soft lustre ([Karnataka Tourism](https://karnatakatourism.org/en/experiences/mysore-painting/)). | More extensive metallic display and gold-coated silver leaf in the National Museum comparison ([National Museum interpretation transcribed by WisdomLib](https://www.wisdomlib.org/gallery/tanjore-and-mysore-school-of-paintings/9809)). |
| Embedded ornament | No glass pieces or pearl-like embedded stones in the Mysore technique described by the GI application and National Museum comparison ([GI-1 application](https://www.origin-gi.com/wp-content/uploads/2017/01/24-mysore-traditional-paintings.pdf); [WisdomLib](https://www.wisdomlib.org/gallery/tanjore-and-mysore-school-of-paintings/9809)). | Coloured stones, mirrors or glass and a more jewel-like surface ([NIOS, lesson 9](https://nios.ac.in/media/documents/332-New/Book-1/lesson-09.pdf)). |
| Colour | Muted colour, delicate line and comparatively elaborate interior settings ([D'source comparison](https://www.dsource.in/resource/mysore-painting/tanjore-and-mysore-painting)). | More vivid, flat colour and prominent gold/stone ornament in the educational comparison ([NIOS](https://nios.ac.in/media/documents/332-New/Book-1/lesson-09.pdf)). |
| Digital material model | Matte pigment plus thin, selective gold shapes and 1 unit relief hints. | No embossed normal map, glass cabochons, mirror fragments, chrome gradient or deep drop shadow. |

### Kalyana Mantapa oil panels versus the selected idiom
Karnataka Tourism identifies the palace's 26 Kalyana Mantapa panels as Dasara paintings made between 1934 and 1945 from actual photographs ([Karnataka Tourism, Mysuru Palace](https://old.karnatakatourism.org/tour-item/mysuru-palace/)). Chandan Kashyap S K's peer-reviewed study explains their photographic basis, individualized faces, spontaneous activity, descriptive fidelity and linear perspective, in contrast to the conventional, repeated and flatter Mysore treatment ([Chitrolekha, 2021](https://chitrolekha.com/ns/v5n1/v5n106.pdf)). **The concept must therefore borrow from Mysore painting and temple iconography, not the oil murals' realism.**

The oil panels remain useful evidence for procession content, crowd spacing, regalia and the presence of a palace photographer, but translate any borrowed observation into flat iconic shapes. Do not copy their photographic chiaroscuro, individualized portraits, atmospheric recession or camera perspective. Earlier Jaganmohan Palace imagery belongs to other historical painting contexts; the exclusion here is specific to the Kalyana Mantapa series rather than a claim that every palace painting is photographic.

## 4. Shared panel construction
### Canvas, frame and nameplate tokens
- Use `viewBox="0 0 720 960"`, a 3:4 design choice for a responsive icon series, with `preserveAspectRatio="xMidYMid meet"`. It is not presented as a historical standard size. Export at 720 by 960 for review and at 1440 by 1920 for a high-density raster proof.
- Keep a 24 unit quiet paper margin. The outer frame is `x=24 y=24 width=672 height=912`; the image window is `x=56 y=56 width=608 height=744`; the nameplate is `x=56 y=816 width=608 height=88`. All ten panels use these coordinates.
- Draw the outer ink border at 8 units, a yellow keyline at 4 units inset by 10, and a 2 unit inner ink rule at `x=48 y=48 width=624 height=864`. Pattern sits between rules, never under text. The 16 unit gap between image and nameplate remains empty paper.
- Use a two-band textile/frame rhythm: a 12 unit outer ink band carrying 5 unit yellow diamonds at 24 unit pitch, then a 6 unit yellow band carrying 2 unit ink dots at 18 unit pitch. Corners use one eight-petal lotus, not a rotating mandala.
- The nameplate has a flat `ink-lampblack` field, a 2 unit `leaf-gold` inner rule, and a centred `paper` title. Put `DAY 01` in small capitals above the transliterated name; put a short form such as `SHAILAPUTRI · BULL · TRIDENT · LOTUS` below. Kannada or Devanagari may be added only with reviewed fonts and shaping.
- Reserve 12 units around all nameplate text. No text inside the sacred silhouette, no ribbon banner, no faux-stone plaque and no English title arched around the halo. Keep the same baseline and type scale across all ten days.

### Arch, prabhavali and spatial grid
```text
paper:       rect(0,0,720,960)
image clip:  rect(56,56,608,744), rx=0
arch outer:  M112 752 V560 C112 360 224 160 360 112
             C496 160 608 360 608 560 V752 Z
arch inner:  same path scaled about (360,434) by 0.94
halo centre: (360,304), r=118; petal ring: r=126 to 150
figure box:  x=196 y=184 width=328 height=500
arm reach:   x=136 to 584, y=336 to 610
mount box:   x=218 y=654 width=284 height=92
baseline:    y=748; horizon: y=612; safe inset from arch: 12
```

The arch is a rounded, slightly pointed *prabhavali* rather than a Gothic lancet. Its outer band is 12 units of ink and its inner band is 3 units of muted gold. Generate 24 lotus petals around the halo by rotating an ellipse with `rx=10 ry=24` about its lower tip; use 15 degree increments. A second 32-ray line ring is optional for Chandraghanta and Kushmanda only. Keep the deity's crown inside the halo ring and all weapons inside the arch.

Use three shallow depth bands. The rear band holds a hill, palace arcade, stars or rain at 25 to 40 percent contrast; the middle band holds arch and deity at full contrast; the front band holds a 28 unit lotus/textile plinth. Overlap, not vanishing-point perspective, creates depth. Side attendants, if ever needed, occupy the lower 180 units and never exceed 55 percent of the goddess's height.

### Figure, face and multiple-arm geometry
- A seated deity uses a 6.5-head design grid and a standing deity a 7.25-head grid. For the default seated figure, head height is 76 units, crown-to-seat is 380 and seat-to-foot is 114. These are layout ratios for consistency, not historical iconometric quotations.
- The deity face is an ellipse-like closed path `68 wide by 92 high`, width/height `0.739`; an attendant face is `64 by 78`, ratio `0.821`. Keep the chin softly pointed for the deity and rounder for humans. Do not make the deity face naturalistic merely because the body is elongated.
- Centre the default face at `(360,264)`. Eyes sit at `x=343` and `377`, `y=266`, each an almond path about `22 by 9`, with a 3 unit pupil. Brows are 2 unit arcs 8 units above; nose is one 14 unit path; mouth is `14 by 5`; ears are 12 by 22. Leave at least 12 units between features. Add a `4 by 7` vermilion bindu at `(360,246)`; a vertical third eye belongs only to the reviewed fierce forms, and chakra weapons are not generic forehead stamps.
- The crown spans `x=318 to 402`, `y=174 to 236`: a 6 unit gold base band, three rounded crests and a 12 unit lotus finial. Hair is one ink mass behind the face, not individually rendered photorealistic strands. Earrings align at `y=286`, no lower than the mouth by more than 24 units.
- Torso guides are shoulders `y=366`, width 138; waist `y=478`, width 74; hips `y=548`, width 152. Use one continuous outer silhouette and interior garment lines only. Neck is 28 wide, upper arms 20 to 22, forearms 15 to 17 and wrists 10 to 12 units.
- Arms are semantic pairs with two segments and one clear hand each, never a radial fan. The primary pair sits in front; secondary pairs sit behind at 44 unit shoulder offsets, with elbows alternating outside and inside. For eight arms use three secondary pairs; for ten use four; for eighteen use eight secondary pairs, distributed four per side across two depth rows.
- Deity right means viewer left. Default abhaya is a raised open palm on deity right, fingers up and palm outward; default varada is lowered on deity left, fingers down and palm outward. If the chosen form holds attributes instead, do not add mudras just to fill hands.
- Minimum clearance is 8 units between hands and 10 between an attribute and the halo/arch. Attributes must not cross the face, crown or another hand. Secondary arms may use 1.5 unit ink versus 2.2 for primary arms, but all hands remain fully closed shapes.
- Seated legs use two broad overlapping curves with upturned sole ovals no larger than `22 by 10`. Standing legs separate by at least 18 units and end on the lotus baseline. A vahana faces viewer left in three-quarter profile by default, with four legs visible where anatomically applicable and no human facial modelling.

### Reusable attribute grammar
| Attribute | Simple safe construction | Proportion warning |
|---|---|---|
| Trishula | A 4 unit shaft, three 18 unit prongs, two 8 unit side crescents and a 10 unit base triangle. | Keep the centre prong vertical and the whole head at least 54 units tall; tiny tridents become illegible forks. |
| Lotus | Eight petals around a 12 unit core, then an outer ring of eight offset petals; use two path variants only. | Held lotus head is 28 to 34 units, seat lotus 110 to 150. Do not reuse one symbol at every scale without simplifying it. |
| Chakra | Two concentric circles, 12 and 23 units, with eight 3 unit triangular teeth and eight short spokes. | Show it as a flat frontal disc. Avoid a toothed buzz-saw silhouette or a perspective ellipse unless the hand turns it deliberately. |
| Conch | A spiral path inside a 26 by 34 shell with a 6 unit mouth and three contour lines. | Keep the spiral open at thumbnail size; do not use a detailed photorealistic shell. |
| Sword and shield | Sword has a 6 by 70 straight blade and 18 unit guard; shield is a 44 by 52 oval with two inner bands. | Blade must remain subordinate to the arm line and never cut through the halo or nameplate. |
| Rosary and water pot | Rosary is 15 beads of radius 2.2 on a 30 unit loop; kamandalu is a 24 by 30 round pot with 8 unit neck and 14 unit handle. | Show one clear loop and handle. Beads below 2 units disappear at the review size. |
| Bow and arrow | Bow is one 70 unit arc with a 1.5 unit string; arrow is a 74 unit shaft with a 10 unit head. | Keep bow and arrow in one hand pair where specified, not floating independently. |
| Bell, drum, mace and vajra | Bell is a 26 unit dome with 5 unit clapper; damaru is two 14 unit triangles and two curved strikers; mace is a 62 unit shaft with a 20 unit head; vajra is a symmetric 30 unit three-lobed head. | Use bold silhouette before decorative interior lines. Do not substitute a European church bell, orchestral drum or spiked fantasy mace. |

## 5. Iconography matrix: one declared working convention
The sequence follows Britannica's Navadurga order, arm counts and mounts ([Encyclopaedia Britannica](https://www.britannica.com/topic/Durga)). The detailed attributes below follow the common devotional convention summarized with references to Nalini Ramachandran's *Nava Durga* and traditional dhyana descriptions ([Navadurga summary](https://en.wikipedia.org/wiki/Navadurga); [KaalPanchang iconography](https://kaalpanchang.com/devi/navadurga-iconography); [Penguin book record](https://www.penguin.co.in/book/nava-durga/)). These sources do not agree on every object, complexion or mount, so this is a **locked series convention**, not a claim of pan-Indian invariance. Review the final silhouettes with a qualified local practitioner before ritual or educational release.

| Day | Form, posture and arms | Locked identifying set and mount | SVG emphasis and risk |
|---|---|---|---|
| 1 | **Shailaputri**, seated frontally, two arms, gentle oval face and crescent in crown. | Trident in deity right, pink lotus in left; white bull in left-facing profile. | Easy primitives: trident, lotus, crescent and bull. Careful: bull's shoulder hump and calm face; do not turn Nandi into a generic cow. |
| 2 | **Brahmacharini**, standing or walking with feet on two small lotuses, two arms, no mount. | Rosary in deity right and kamandalu in left; simple white/ochre ascetic cloth, rudraksha-like beads and tied hair rather than a royal crown. | Easy: bead loop, pot and long cloth curves. Careful: ascetic identity must remain serene and dignified, not emaciated or dressed in bridal jewellery. |
| 3 | **Chandraghanta**, seated on a tiger, ten arms in primary pair plus four secondary pairs. | Moon-bell on the crown/forehead; nine hands carry trident, mace, bow, arrow, lotus, sword, water pot, conch and shield, while the tenth shows abhaya. | Simple individual weapons but high layout risk. Reserve the upper arc for the bow and trident; keep lower hands near the torso and never hide the tiger's face. |
| 4 | **Kushmanda**, seated on a lion, eight arms in primary pair plus three secondary pairs. | Chakra, mace, bow, arrow, kalasha and nectar vessel fill six hands; lotus and rosary fill the last pair. A small radiant solar disc sits behind, not in front of, the halo. | Moderate: repeated vessels need different silhouettes and labels in metadata. Avoid overcrowding all eight hands at equal height or using a literal cosmic-egg illustration. |
| 5 | **Skandamata**, seated on a lion, four arms, maternal but frontal posture. | Infant Skanda on the lap or supported by one hand, lotuses in two upper hands and one protective lower hand. Child has a smaller round face and no independent crown. | Moderate: lap, child and four hands need a clean overlap order. Avoid a naturalistic mother-and-child portrait or a tiny adult Skanda. |
| 6 | **Katyayani**, seated or standing on a lion, four arms, more active diagonal torso permitted. | Sword and shield on one diagonal, lotus and trident on the other; green/pink garment accents and a restrained flame prabhavali. | Simple attributes, careful silhouette: sword must not cross the face and shield must not obscure the lion. Avoid a battlefield scene or severed anatomy. |
| 7 | **Kalaratri**, seated on a donkey, four arms, dark complexion and unbound hair, fierce but not horror-styled. | Trident, curved scimitar, vajra and cup; three eyes and a small skull ornament are optional in this convention; abhaya may replace the cup only if the whole set is reviewed consistently. | Moderate: donkey ears, dark-on-dark hair and weapons need light edge separation. Avoid gore, exposed viscera, Halloween styling and an illegible pure-black face. |
| 8 | **Mahagauri**, seated on a white ox/bull, four arms, luminous white-and-gold scheme. | Trident, small damaru and pink lotus, with one abhaya; white garment and a pearl-like gesso-white necklace. | Easy primitives, careful value separation: use warm grey shadows so white cloth, ox and paper remain distinct. Do not reuse Shailaputri's two-arm pose. |
| 9 | **Siddhidhatri**, seated centrally in padmasana on a fully open lotus, four arms, no animal vahana. | Chakra, conch, lotus and mace; a second ring of lotus petals and small star points may frame but not crowd the figure. | Easiest architecturally, hardest symmetrically: align the four attributes on a stable diamond and keep all hands at different heights. Avoid generic zodiac or mandala clip-art. |
| 10 | **Chamundeshwari**, seated on a lion, eighteen arms as a Mysuru-specific working choice, with subdued Mahisha below. | Primary abhaya/varada pair, then trishula, chakra, sword, shield, bell, noose, bow and arrow in eight upper hands; the remaining eight hands repeat lotus and chakra quietly. Add golden kavacha-like chest ornament and a hill/gopuram cue. | Highest risk. Use nine arms per side, a primary pair and eight secondary pairs, with only eight to ten attributes visually dominant. Do not claim an exact sanctum replica. |

The day-ten arm count and lion seat follow the temple's own devotional description, which also places Mahisha at the goddess's feet ([Sri Chamundeshwari Devi Temple](https://www.srichamundeshwaridevi.in/about)). Broader Chamunda and Mahishasuramardini imagery varies, and the Met's Mysore painting shows several manifestations of Mahisha rather than one mandatory compositional template ([Met](https://www.metmuseum.org/art/collection/search/909611)). Keep the demon subdued and small, with no gore, and treat the eighteen-arm implementation as a local interpretation requiring review rather than an assertion about every Chamundeshwari image.

## 6. Palette and ten-day colour script
Do not use the popular annual Navratri dress-colour chart as fixed goddess doctrine. It is a recent, regional and often weekday-dependent custom, distinct from older iconographic complexions and garment associations ([KaalPanchang colour-custom overview](https://kaalpanchang.com/devi/navadurga-colours)). The daily accents below are **design interpretations** from the locked attributes, white ascetic/Mahagauri associations, Kalaratri's darkness and radiant Kushmanda/Katyayani descriptions. They are not sourced as a historical fixed nine-colour sequence. Gold remains a shared material accent, not the answer to every daily colour.

### Shared pigment and material tokens
| Token | Hex | Use |
|---|---|---|
| `paper-ivory` | `#F1E3C2` | Main support and reserved highlights. |
| `paper-shadow` | `#D8C49E` | Broad wash at panel edges and around, not inside, the dark nameplate. |
| `ink-lampblack` | `#28241F` | Primary contours and outer border; not pure black. |
| `ink-soft` | `#5A4638` | Secondary arms, rear architecture and fine textile lines. |
| `gesso-white` | `#E8DCC2` | Raised-looking dots, pale jewellery and Mahagauri cloth. |
| `gamboge-yellow` | `#C59A35` | Figure-separating contour, border keyline and under-gold cue. |
| `leaf-gold` | `#B8913D` | Flat selective gold shapes; use a second `#D2B46A` hairline, not a metallic gradient. |
| `sindoor-red` | `#A84636` | Ritual marks, lotus cores and restrained garment fields. |
| `leaf-green` | `#56664A` | Hills, foliage and secondary textile bands. |
| `mineral-blue` | `#3E5E67` | Rain, night accents and cool garment shadows. |
| `earth-umber` | `#76523A` | Low-relief shadow edge, skin shade and mount contours. |
| `night-plum` | `#302A38` | Kalaratri ground and nameplate variant, always with a lighter outline. |

Keep 65 to 75 percent of a panel in paper, muted ground and architecture; 20 to 28 percent in garment, mount and daily accent; and no more than 6 to 8 percent in visible gold. Flat fills may vary by plus or minus 3 percent lightness between adjacent wash shapes, but never by a global colour-noise filter. Body complexions are iconographic fields, not human skin-tone simulation; use warm ivory, muted gold or deep blue-charcoal with consistent umber contours.

| Day | Daily field and accent tokens | Traditional basis and explicit interpretation |
|---|---|---|
| 1 Shailaputri | `paper-ivory`, `gesso-white`, `sindoor-red`; accent `#B76B62` on robe border. | White bull and the common red/pink garment association support the direction; the exact muted hex values are design tokens. Background: three low Himalayan hill contours and a small white-lotus plinth. |
| 2 Brahmacharini | `gesso-white`, `gamboge-yellow`, `earth-umber`; accent `#C8B995` for ascetic cloth. | Ascetic and rudraksha associations support restraint; no saturated bridal red. Background: a sparse hermitage arch, two trees and fine vertical rain at the outer edges only. |
| 3 Chandraghanta | `gamboge-yellow`, `leaf-gold`, `sindoor-red`; accent `#C38338` for the tiger and radiance. | Golden/radiant warrior associations are interpreted as a warm field, not a canonical daily colour. Background: 16 short flame tongues on the outer prabhavali and a low hill band. |
| 4 Kushmanda | `gamboge-yellow`, `leaf-gold`, `mineral-blue`; accent `#D0A44E` for the solar disc. | The radiant/creative description supports a warm centre against a quiet cool field. Background: a thin solar ring, eight long rays and two kalasha silhouettes; avoid a literal exploding universe. |
| 5 Skandamata | `sindoor-red`, `leaf-green`, `gesso-white`; accent `#A96758` for the maternal garment. | Lotus and motherhood guide a warm, gentle interpretation rather than a claimed canonical robe colour. Background: palace-garden arch, two small trees and a child-scale lotus seat. |
| 6 Katyayani | `leaf-green`, `#B67A78` pink accent, `gamboge-yellow`; shield `#7B493D`. | Green/pink garment associations in the common depiction are translated into muted Mysore pigments. Background: restrained flame arch and a distant palace/temple roofline. |
| 7 Kalaratri | `night-plum`, `#34363A` charcoal, `mineral-blue`; accent `#A65B45` for eyes, cup and cloth edge. | Darkness belongs to the form's iconography, not to a modern weekday chart. Background: sparse stars, one thin rain band and a low flame rim; retain 3:1 separation between face, hair and ground. |
| 8 Mahagauri | `gesso-white`, `paper-ivory`, `leaf-gold`; accent `#D8B8B0` for the pink lotus. | White garment/complexion and white mount are the strongest daily basis. Background: clear stars, a pale hill and four-point glints; keep shadows warm grey, never blue-white. |
| 9 Siddhidhatri | `sindoor-red`, `leaf-gold`, `gesso-white`; accent `#B87578` for lotus and robe. | Lotus centrality and radiant sovereignty guide the scheme; do not call a red robe universal. Background: concentric lotus grid, eight small stars and no animal silhouette. |
| 10 Chamundeshwari | `sindoor-red`, `night-plum`, `leaf-gold`; accent `#8F3F35` for kavacha and hill shadow. | Red/gold royal-devotional emphasis plus the dark Mahisha narrative is an art-direction synthesis. Background: Chamundi Hill at left, seven-tier gopuram at upper right and a tiny palace plinth at the base. |

- **Gold accents, days 1 to 5:** crescent and lotus core on day 1; only the water-pot rim and frame on ascetic day 2; crown-bell, mace and weapon edges on day 3; kalasha rims, solar disc and chakra on day 4; crown, lotus cores and child's single bangle on day 5.
- **Gold accents, days 6 to 10:** sword/shield rims and crown on day 6; vajra, cup rim and one hair ornament on day 7; trident, damaru and pearl-like necklace on day 8; chakra, conch, mace edges and lotus core on day 9; kavacha, crown, weapon edges and gopuram finials on day 10. Keep day 2 visibly austere and day 7 sparse rather than making every surface metallic.

## 7. Backgrounds, textile bands, paper and grain
- **Hill:** use three closed Bézier silhouettes with maximum heights 64, 104 and 156 units. The highest ridge sits behind the arch, never through the face. Chamundi Hill is a broad layered landform, not an alpine triangle.
- **Palace:** use one frontal arcade module 96 units wide: two 8 unit columns, a 56 unit cusped arch and a 12 unit cornice. Repeat at most four times at 30 percent contrast. A small central dome is optional; do not shrink the entire modern palace façade behind the icon.
- **Temple:** for day ten only, place a seven-register gopuram in the upper-right rear band. Each register shrinks by 8 percent, with one 12 unit kalasha group at the top. Keep it under 120 units tall so the sacred figure remains dominant.
- **Lotus grid:** use an 8-column by 6-row lattice with 56 unit horizontal and 48 unit vertical pitch inside the plinth. Alternate an open eight-petal flower and a closed bud; clip at the image window. This is a drawn seat/border system, not a full-panel mandala.
- **Flames:** build each flame from two cubic curves, 18 to 30 units high and 8 to 12 wide. Use 12 to 16 separated tongues on fierce days, with static gamboge-yellow cores and muted red outer paths. Never use realistic fire simulation.
- **Rain:** use 24 to 36 short parallel strokes, 10 to 18 units long, confined to two rear-side strips. Avoid rain over the eyes and hands. Stars are four-point 5 to 9 unit marks, at most 18 per panel.
- **Textile band:** the lower plinth is 28 units high: 3 unit ink rule, 8 unit daily-colour field, 6 unit gold zari line, 7 unit patterned field and 4 unit ink rule. Pattern repeat is 28 units: one 8-petal flower, two 3 unit leaves and one 2 unit dot.
- **Garments:** one large saree field receives a 10 unit contrasting border and a separate 18 unit shoulder pallu. Use no more than two small motifs per 96 square units. Jewellery sits above cloth lines, and cloth lines never cross an attribute.
- **Paper:** overlay a static raster or cached SVG tile at 160 by 160 units with 0.7 percent warm fibres and 1.2 percent low-amplitude grain. Keep the centre of the face at half that strength and the nameplate grain below 0.5 percent.
- **Pigment:** clip one broad low-opacity wash and one dry-edge stroke to each major colour field. Reserve 2 to 4 percent paper-coloured gaps at selected edges. No global displacement map, wet bloom, coffee stain or animated turbulence.
- **Gold:** use flat `leaf-gold`, a sparse `#D2B46A` top-edge hairline and occasional 2 unit gesso dots. Do not use a moving specular gradient. The gold should feel like a quiet material insert within a matte painting.

## 8. Living-painting motion contract
Motion belongs to *aura and atmosphere*, never to iconographic identity. Keep face, pupils, crown silhouette, hands, weapons, vahana pose and nameplate completely still. Use independent slow loops so the result breathes like a painted surface rather than advancing through slideshow states. CSS `transform` and `opacity` are the default; `stroke-dashoffset` may reveal a border once. MDN documents `transform-box: fill-box` for element-local SVG pivots and `prefers-reduced-motion` for reducing non-essential movement ([MDN transform-box](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-box); [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)).

```css
.sacred, .nameplate { animation: none; }
.motion-part {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation-duration: 12s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}
.halo-glint { animation-name: gold-breathe; animation-duration: 16s; }
.flame-inner { animation-name: flame-sway; animation-duration: 7s; }
.rain-line { animation-name: rain-drift; animation-duration: 18s; }
.star-glint, .tassel { animation-name: small-breathe; animation-duration: 10s; }
.petal-lift { animation-name: petal-breathe; animation-duration: 20s; }
@keyframes gold-breathe { from { opacity: .68; } to { opacity: .94; } }
@keyframes flame-sway {
  from { transform: translateY(0) rotate(-1deg) scaleY(.97); }
  to   { transform: translateY(-3px) rotate(1deg) scaleY(1.03); }
}
@keyframes rain-drift {
  from { transform: translate3d(0,-4px,0); opacity: .28; }
  to   { transform: translate3d(-5px,10px,0); opacity: .52; }
}
@keyframes small-breathe { from { opacity: .55; } to { opacity: .88; } }
@keyframes petal-breathe {
  from { transform: translateY(0); } to { transform: translateY(-2px); }
}
[data-paused="true"] .motion-part { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .motion-part { animation: none; }
}
```

- Limit each panel to 18 animated stars, 24 rain lines, 16 flame groups and 6 halo glints. Offset phase with negative delays, but never make the whole arch pulse.
- Gold shimmer changes opacity only within the specified range. A 2 unit movement is enough for petals and tassels; flames may rotate 1 degree and move 3 units. No bouncing goddess, blinking eyes, rippling face, camera zoom or crossfaded day transitions.
- Keep paper and pigment grain static and cached. Do not animate a full-screen `feTurbulence`, displacement, blur or glow filter. Pause off-screen panels and provide a visible keyboard-accessible pause control.
- A one-time 900 ms border-line reveal may use `stroke-dashoffset`, ending at zero. Under reduced motion it must render the finished border immediately. Do not loop drawing and undrawing sacred attributes.
- Day changes should be explicit navigation with an immediate finished panel, or a very short 120 ms paper-opacity transition. The deity never dissolves into particles or morphs into the next form.

## 9. Do-not-do list
1. No photorealistic deity faces, skin pores, photographic eyes, individualized Ravi-Varma-like modelling or live-action photo textures. The Kalyana Mantapa panels are documentary references, not the selected rendering mode.
2. No Western-fantasy armour, crowns, unicorn-like mounts, winged weapons, Gothic arches or neoclassical cloud perspective. Use the Mysore crown, lotus, prabhavali, local hill and restrained textile vocabulary.
3. No 3D-render look: no ambient occlusion, bevelled type, glossy plastic skin, ray-traced jewellery, depth-of-field blur, normal-mapped gesso or cinematic rim lighting.
4. No Tanjore-heavy embossing, mirror chips, coloured glass gems or broad gold coverage. Low relief is a cue at selected details, not a geometry extrusion.
5. No generic mandala clip-art, zodiac wheel, Paisley wallpaper, random Om symbols or sacred symbols used as filler. Every lotus, chakra and flame needs an iconographic or compositional role.
6. No culturally mismatched Mughal jharokha, North Indian shikhara, onion dome or Rajasthani palace substituted for the Mysuru hill/temple/palace setting. The arch may be stylized but must remain within the South Indian painting family.
7. No incorrect vahana, arm count, extra elbows, weapons floating without hands, mirrored mudras without review, high-heeled feet or a naturalistic buffalo slaughter. The matrix is a single convention and needs expert review.
8. No universal claim for annual Navratri dress colours. Do not replace the declared daily accents with a year-specific chart while calling it ancient scripture.
9. No illegible micro-ornament, all-gold text on yellow paper, low-contrast white-on-white Mahagauri, or nameplates that crop Kannada, Devanagari and Latin text differently.
10. No gore, skull piles, horror lighting, sexualized anatomy or comic-book action poses. Fierce forms remain auspicious, composed and readable.
11. No heavy full-screen animation, autoplaying audio, strobing palace lights, slideshow zoom, animated grain or moving facial features. Living means subtle atmospheric change within a stable icon.
12. No direct tracing of editorial or government photographs. Draw original geometry, preserve the distinction between research reference and reusable asset, and record the convention used for every sacred attribute.

## 10. Implementation and review checklist
1. Build shared `Paper`, `Frame`, `Prabhavali`, `Halo`, `Face`, `Crown`, `ArmPair`, `Hand`, `Lotus`, `Vahana`, `Attribute` and `Nameplate` components with the coordinates above. Each attribute receives a semantic ID and a text alternative.
2. Render day one first in wireframe, flat pigment, relief/gold and final-line passes. Reject the construction if the bull, trident and lotus are not identifiable at 240 by 320 without labels.
3. Test days three, four, seven and ten at 360 by 480 and 720 by 960. There must be no hand/attribute collisions, no hidden mount face and no arm count ambiguity at the intended display size.
4. Check every panel at 100, 200 and 400 percent. Minimum painted detail is 1.5 units at the base viewBox; simplify rather than allowing hair, beads and textile patterns to shimmer.
5. Run an iconographic review against the locked matrix: posture, arm count, mount, objects, mudras, palm direction, foot support and crown. Then obtain review from a Mysuru-tradition artist or qualified practitioner, especially for Chamundeshwari and Kalaratri.
6. Run a material review beside the cited Mysore objects: fine line and matte colour dominate, gold is selective, relief stays shallow and the border is consistent. Reject the image if it reads first as Tanjore, oil painting or 3D jewellery.
7. Test nameplates with the longest transliteration and any reviewed Indic script. Preserve 12 unit text insets and ensure all text meets the product's contrast requirement; decorative gold is not body-text colour.
8. Verify reduced-motion and paused states show exactly the same finished composition, with no missing stroke or transparent attribute. Test off-screen pausing and ensure the animation does not drive layout.
9. Compare the set as a contact sheet. Shared frame and face geometry should make one family, while mount, attribute silhouette, daily accent and background motif must distinguish each day without reading its title.
10. Final acceptance criterion: the series should look like a newly painted, quietly living Mysore devotional sequence with Dasara-specific sacred geography, not a photograph, a palace-mural reproduction, a generic goddess generator or an animated slideshow.
