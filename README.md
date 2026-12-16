# GET HOME · the app

A Mars survival game where a 14-year-old engineers his way home. Plain HTML, CSS and JavaScript: no build step, no server, no keys. Open `index.html` in a browser (Safari on iPad, or Chrome). Target screen: iPad landscape, 2360x1640 pixels = 1180x820 CSS px. The stage is 820 logical px tall and as wide as the screen (at least 1180), scaled to fit, so the page never scrolls; long text scrolls inside its own panel (`GH.scroller`). Art slot sizes and the pixel size to render new art at: **LAYOUT-SPEC.md** (for Gerry: `/workspace/get-home/layout-spec.docx`).

## Where things are
| Path | What |
|---|---|
| `index.html` | Loads everything, then `GH.start()`. Routes are hashes: `#/title`, `#/intro/<1-10>`, `#/hab/<1-2>/<stage>`, `#/deck` (Main Deck, last leg), `#/deck/<intro|hab|bench>`, `#/code`, `#/code/<card id>`, `#/blueprints`, `#/stories`, `#/memories`, `#/draw/<beam\|hydraulic\|circuit\|gate>`, `#/story/comet`, `#/tradeoff`, `#/hint`, `#/kay`, `#/blocks`, `#/typed`, `#/calc` |
| `assets/js/core/app.js` | Stage sizing, router, navigation trail (`GH.back()`, sessionStorage `gh.trail`), the permanent control strip (`#ghstrip`: back, MAIN DECK, sound), screen frame, scrolling text panels (`GH.scroller`), cards overlay (`GH.openCard`), player name (`GH.NAME`, `{P}` in data), KAY line, swipe, test hooks (`window.GH_HOOKS`) |
| `assets/js/core/sourcecode*.js, store.js` | THE CODE engine and law cards, reused from Build the Suit via the Get Home vault (`/workspace/get-home/vault`). Patched, see PATCH-LIST.md |
| `assets/js/kit/tools-extra.js` | New math pop-ups: hoop stress, hole shape (stress concentration), partial pressure, balance (three chemistry cards) |
| `assets/js/engines/drawings.js` | Drawing screens. JSXGraph (beam, hydraulic), netlistsvg + elkjs + our skin (circuit, replays a saved layout), logidrom (gates) |
| `assets/js/kit/deck.js`, `data/deck.js` | Main Deck (tabs, legs, drawers), library screens, Lost Memories (sources, Evening Stream videos, corrupted descent-log fragments) |
| `assets/js/kit/screens-a.js, screens-b.js` | Title, deck, THE CODE vault, story slider, trade-off, light-delay hints, KAY holo panel, code blocks, typed code, ROCKET EQ calculator |
| `assets/css/` | Get Home tokens and kit CSS (from `/workspace/get-home/ui-kit`), vault skin, `app.css` (shell), `kit.css` (screens and pop-ups) |
| `data/` | All words and numbers: `code-cards.js` (drawing cards, pop-up wiring), `drawings.js`, `stories.js`, `kit.js` (trade-off, hints, KAY, blocks, typed, calculator), `layouts/circuits.js` (saved circuit layouts) |
| `chapters/intro/` | The intro (M2): `beats.js` (every line and step, as data), `intro.js` (beat player, hands-on widgets, KAY's sol holo panel), `intro.css` |
| `chapters/hab/` | Leg 1, the hab (M3): `builds.js` (every stage of builds 1 and 2, as data), `hab.js` (stage player, one renderer per stage kind, the fan sim), `hab.css` |
| `assets/art/` | Existing art only (title background and patch, KAY, Comet story panels, hab deck). Nothing new was generated for M1, M2 or M3; `assets/art/hab/` and `assets/art/story/` hold reused swatches and the five hab stories' panels; `assets/art/intro/` holds reused teaser frames and inventory tiles |
| data/notes.js, assets/js/kit/notes.js, assets/css/notes.css | M13 Avi's Notes: note data, the board (#/notes) and the end-of-Leg recap (#/recap/<leg>) |
| tests/m13.test.mjs | M13 Avi's Notes: filing, toast, board, recap checks, Leg completed |
| assets/js/kit/ui.js | M9 to M11: pop-up standard (GH.dialog), GH.toast, GH.picker, unit pop-ups |
| data/units.js, data/parts.js | Units section and tap-to-explain units (M10); picker items (M11) |
| tests/m8.test.mjs to tests/m12.test.mjs | v0.5 checks per milestone |
| `tests/m7.test.mjs` | M7 intro voices: every line has a clip, sync with auto-play, tap skips, mute, name variable |
| `tools/voice/make_voices.mjs`, `assets/audio/voice/`, `chapters/intro/voice.js` | Intro voice clips (Edge neural TTS) and the script that regenerates them from the beat text |
| `tests/m6.test.mjs` | M6 intro feel: wipe nudge, KAY glitch, auto-play/skip/PAUSE, sounds per beat, mute |
| `assets/js/core/audio.js`, `assets/audio/sfx/`, `tools/sfx/make_sfx.py` | Sound engine (Web Audio, iOS unlock, mute) and the synthesized CC0 sound effects |
| `tests/m5.test.mjs` | M5 navigation: deck tabs, leg filtering, libraries, every Back/Close returns to its origin, Next on last screens, MAIN DECK on every screen and overlay, player name |
| `tests/m4.test.mjs` | M4 layout: full width at 1180x820 and 1180x740, fonts, icons, bars, art sizes, scrolling panels, MAIN DECK on every screen and overlay; `--shots` writes `shots/m4/` |
| `tests/m3.test.mjs` | Plays builds 1 and 2, every branch; `--shots` writes `shots/m3/` |
| `tests/m2.test.mjs` | Plays the whole intro end to end with real taps and drags; `--shots` writes `shots/m2/` |
| `tests/m1.test.mjs` | Playwright PASS/FAIL test of every screen. `cd tests && npm install && node m1.test.mjs --shots` (needs Chrome at /usr/bin/google-chrome or `CHROME=`) |
| `tools/` | `dump_layout.mjs` (make the saved circuit layouts), `patch_sourcecode.py` (record of the engine patch), `analog-gh.svg` (circuit skin source) |
| `shots/m1/`, `shots/m2/`, `shots/m3/` | One screenshot per screen type (M1, M3) and per intro beat (M2) |

## Rules this code follows
- Colours: navy, rust for Mars, orange only for primary actions, amber warnings, red critical, cyan only for KAY. No green (the test checks).
- The page never scrolls (text panels may scroll inside); art panels are about half the width (LAYOUT-SPEC.md); the version sits discreetly bottom right; the control strip sits top right on every screen.
- Content lives in `data/`, never in screen code. Every toy has a test hook in `GH_HOOKS` (math pop-ups: `_set`/`_get` on `#sc-tool`).
- Words never used anywhere: Gerry's banned course words (list: the banned regex in tests/m1.test.mjs). Use "build".
- No secrets in the repo, ever.

## Live site
Published from main with GitHub Pages: https://albucur.github.io/get-home/ (BUILD 0.5.0 · M13). Run tests with: cd tests && node mN.test.mjs; set URL0 to test the live site.
