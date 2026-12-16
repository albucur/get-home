# LAYOUT SPEC · GET HOME (iPad landscape)

For bots that make screens or art. Written from the finished M4 layout (BUILD 0.4.0). **All new art is generated once, at the pixel size in the last column, never cropped, never as a sheet.**

## The stage
- Target: iPad landscape, 2360x1640 physical = **1180x820 CSS px** at 2x. With Safari's toolbars the visible area is about 1180x740; the app keeps 820 logical px of height and widens the stage instead (up to about 1310 logical px), so there are no black side stripes.
- Rows: top bar 64 px, body (padding 14/20), bottom bar 64 px. Usable body height: about **668 px**.
- Top right, on every screen and over every overlay: the **control strip** (◀ BACK TO <where you came from> when there is one, MAIN DECK always, sound on/off). Leave about 340 px free at the right of any top bar.
- Left column (art, prompts, choices): **640 px** fixed. Right column: the rest (about 482 px at 1180, more on wider screens). Text panels scroll inside themselves with a fade and a ▼ MORE button.
- Fonts: dialogue 21 px, prompts 19 px, choice buttons 18-19 px, small mono labels 13-14 px. Never smaller than 12 px.
- Art pixel rule: **render size = CSS size x 2**.

## Screen types and art slots
| Screen | Art slot (CSS px) | Render art at (px) | Where text, prompts and controls go |
|---|---|---|---|
| Title | full screen, cover (1180x820 visible, up to 1310 wide) | 2360x1640 (or 2560x1440 16:9, shown with cover) | Logo lock-up bottom left; MAIN DECK and TAP TO START bottom right (fixed, do not move); control strip top right |
| Intro card (scene) | 640x360 (16:9), left column top | 1280x720 | Hands-on widget under the art (about 300 px tall); dialogue panel right, full height; NEXT bottom right, BACK bottom left; count n/10 top |
| Intro wide widget (breaker, call Earth) | small art 270x360 (3:4) top of the right column | 540x720 | Widget fills the 640 px left column |
| Intro inventory icons | square tiles, 4 across the left column: about 171x171 at 1180 wide, up to about 200 on wider screens | 400x400 (existing sources are 1024x1024) | Bars above the tiles; slider and KAY button top of the right column; dialogue under them |
| Story slider (Origin Stories) | 566x566 (1:1) | 1132x1132 | Arrows and dots under the art; title, chips and the panel's lines on the right (scrolls inside); NEXT PANEL / next thing bottom right |
| Build: art + question | landscape 16:9 at 640x360, 4:3 at 533x400, portrait 3:4 at 300x400 (height capped at 400) | 1280x720 / 1066x800 / 600x800 | Question and answer buttons under the art on the left; dialogue on the right at full height |
| Build: art only (design review, talk without choices) | landscape 640 wide (16:9 640x360, 4:3 640x480); portrait 420x560 | 1280x720 / 1280x960 / 840x1120 | Extras (first-guess panel, decrypt button) under the art or on the right |
| Build: trade-off (seal the seam, scrubber pick) | 533x300 (16:9) | 1066x600 | KAY line, COMMIT and dialogue under the art on the left; big time/material bars and the option cards on the right (cards scroll) |
| Pick a design (#/tradeoff) | **640x480 (4:3)** | **1280x960** (art_hab_deck.jpg is this size) | Short intro line and the KAY prompt under the art; bars and options on the right |
| Build: ballpark (Fermi) | small art, 200 tall (portrait 150x200, 16:9 356x200) beside the question | 300x400 / 712x400 | Guess buttons and the check under it; dialogue right |
| Evening Stream | portrait 420x560 (3:4) left | 840x1120 | Dialogue, the video links and OPEN THE CODE on the right; next build bottom right |
| KAY portrait in a KAY line | 48x60 | 96x120 | Inline with her line |
| KAY holo panel (intro boot) | 180x240 | 360x480 | Boot log beside it |
| Pop-up / card overlay | no art; diagrams are SVG/JSXGraph | n/a | Up to 1120 wide, two columns; big ✕ CLOSE top right of the card; control strip stays above it |
| Main Deck / libraries | story thumbnails in tiles (see M5 notes in README) | use the story panel art (1132x1132) | Tabs across the top; chapter list left; chapter page right (scrolls); wide library buttons at the bottom |

## Colours (unchanged)
Navy, rust for Mars; orange only for primary actions; amber warnings; red critical; cyan only for KAY; no green.

## v0.5 standards (BUILD 0.5.0)
- Body text standard 21 px for right-hand text boxes, pop-ups and law cards.
- Bottom bar = instructions board: the current step with an orange Go ring (#ff7a1a) and pulse when it needs the player; plain when passive. Passive notes ("Avi filed a note") use GH.toast: no orange, no pulse.
- Orange means the next or active action, and CLOSE. Every pop-up has an orange CLOSE.
- Back buttons carry the left triangle symbol.
- Drawer subtitles must fit whole: keep them short ("Laws · 0 of 10"). Five drawers fit in the bottom row.
- Avi's notes: paper notes, muted amber (take-aways) and rust (clues) on navy, slightly rotated, handwritten-style text at 20 px (18 px on the recap). No green.
- Formulas sit on their own line.
