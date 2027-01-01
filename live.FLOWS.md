# Main flows

## Overview opens all ten leaves
- Start: live/index.html
- Steps: wait for the canvas to finish loading and the ink status to settle
- Expect: canvas shows ten painted leaves in a 5 by 2 grid on desktop or 3 by 4 on narrow portrait screens, the DASARA header, the tagline "Ten nights, painted open.", and the bottom day strip. The overview runs an ink sweep on all ten leaves, finishes in about 5.3 seconds and reports `data-ink="inked"`. No console errors.

## Open a leaf from the canvas
- Start: live/index.html in overview
- Steps: click the Day 7 Kalaratri leaf
- Expect: camera moves to the leaf; a low-resolution Blood ink reveal runs for 1.9 seconds and settles to the full leaf; panel shows "KALARATRI", "LEAF 07 / 10", the lede, facts, and sources; wasm fireflies and petals drift over the painted arch; URL hash becomes #day-7; Escape or "All ten" returns to all ten leaves. Standard displays use the 750 by 960 full tier; wide pixel-ratio-2 displays use 1000 by 1280.

## Step between leaves
- Start: live/index.html focused on a leaf
- Steps: click the next and previous arrows, then press ArrowRight and ArrowLeft
- Expect: selected leaf advances or retreats, the ink reveal replays for the new leaf, panel title and hash follow it, and selection wraps from Day 10 to Day 1 and back. Rapid switching settles on the last selected leaf with no stale render.

## Tour plays through the ten leaves
- Start: live/index.html
- Steps: click "Tour"
- Expect: button reads "Pause tour"; tour focuses Day 1, each leaf reveals and settles inked with motes, advances a leaf every seven seconds through Day 10, progress line fills, and footer reads "TOUR PLAYING · LEAF N OF 10". Clicking again pauses.

## Motion toggle
- Start: live/index.html
- Steps: click "Motion on"
- Expect: button reads "Motion off", canvas dataset motion is "off", ambient motion stops, any running ink sweep or reveal bakes to its finished state, motes clear, and the art remains fully inked. Clicking again restores "Motion on" and resumes ink/motes where relevant.

## Sound toggle
- Start: live/index.html
- Steps: click "Sound off"
- Expect: button reads "Sound on", canvas dataset sound is "on"; clicking again returns to "Sound off". No audio asset is fetched or played until the user opts in.

## Notes and sources
- Start: live/index.html
- Steps: click "Notes"
- Expect: notes overlay opens with the title "Notes and sources" and source list; ArrowDown scrolls; motes pause while notes are open and resume on close; Escape closes and returns to the previous view.

## Deep link opens a chosen day
- Start: live/index.html#day-7
- Steps: load the page
- Expect: focuses Day 7 Kalaratri directly with panel, reveal and #day-7 hash; #day-10 focuses Chamundeshwari. A deep link loads without preparing the overview first; returning to the overview bakes all ten leaves.

## Drag, zoom, and refit
- Start: live/index.html
- Steps: drag the canvas, scroll to zoom, then click "All ten"
- Expect: camera pans and zooms smoothly without replaying the ink sweep; "All ten" returns to the fitted overview with all ten leaves still baked.

## Mobile layout fits
- Start: live/index.html at 390 by 844 touch
- Steps: load the overview, toggle controls, tap a leaf, swipe and pinch, tap "All ten" or press Escape
- Expect: header buttons fit in two rows, bottom strip stays on screen with no horizontal overflow, leaf panel becomes a bottom sheet, touch targets work, pinch zoom works, and all controls remain reachable. Leaf labels sit between rows on small and short landscape viewports.

## Live Blood ink in overview
- Start: live/index.html
- Steps: wait for loading to finish
- Expect: the overview prepares all ten fields at the adaptive tier (500 by 640, 375 by 480 or 250 by 320), sweeps the wasm ink wash in sequence, and settles with all ten leaves baked at phase 1. No image file is fetched.

## Live Blood ink on a focused leaf
- Start: live/index.html
- Steps: open any day, including Day 7
- Expect: the focused leaf prepares a 500 by 640 low field and runs a wasm ink wash reveal to the full tier, wasm fireflies and petals drift over it, and the panel remains readable. Opening another day replays the wash for that leaf. Only Day 7 leaf art comes from native Blood; all ten leaf images are code-painted SVG rasterised at runtime, and the wasm supplies the shared ink passes and motes.

## Reduced motion
- Start: live/index.html with prefers-reduced-motion reduce
- Steps: load the page and open a leaf
- Expect: leaves show finished baked art; the ink sweep and motes do not autoplay; the motion toggle starts off; the user can still switch motion on manually. A live change to reduced motion while the page is open settles the canvas and stops motes until the system preference changes back. All content and controls still work.

## WebAssembly unavailable
- Start: live/index.html with WebAssembly.instantiate set to reject
- Steps: load the page, open a leaf with Enter, return with Escape
- Expect: the page does not throw; the static overview and focused leaf remain usable; motes stay off; `data-ink` reports the error state; one expected "Blood ink engine unavailable" warning appears in the console.

## Resize while running
- Start: live/index.html at 1600 by 900
- Steps: resize to 390 by 844 during the overview sweep, then back to 1600 by 900, open a leaf, and resize to 1024 by 768
- Expect: the canvas resizes to the viewport, the sweep completes and stays baked, focused art remains full and contained, no horizontal overflow appears, and the console stays clean.
