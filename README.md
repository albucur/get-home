# GET HOME · the app

A Mars survival game where a 14-year-old engineers his way home. Plain HTML, CSS and JavaScript: no build step, no server, no keys. Open `index.html` in a browser (Safari on iPad, or Chrome). Target screen: iPad landscape, 2360x1640 pixels = 1180x820 CSS px. The whole app sits on one fixed 1180x820 stage that scales to fit, so no screen can scroll.

## Where things are
| Path | What |
|---|---|
| `index.html` | Loads everything, then `GH.start()`. Routes are hashes: `#/title`, `#/intro/<1-10>`, `#/hab/<1-2>/<stage>`, `#/deck`, `#/code`, `#/code/<card id>`, `#/draw/<beam\|hydraulic\|circuit\|gate>`, `#/story/comet`, `#/tradeoff`, `#/hint`, `#/kay`, `#/blocks`, `#/typed`, `#/calc` |
| `assets/js/core/app.js` | Stage scaling, router, screen frame (top bar, body, bottom bar with the version bottom right), KAY line, swipe, test hooks (`window.GH_HOOKS`) |
| `assets/js/core/sourcecode*.js, store.js` | THE CODE engine and law cards, reused from Build the Suit via the Get Home vault (`/workspace/get-home/vault`). Patched, see PATCH-LIST.md |
| `assets/js/kit/tools-extra.js` | New math pop-ups: hoop stress, hole shape (stress concentration), partial pressure, balance (three chemistry cards) |
| `assets/js/engines/drawings.js` | Drawing screens. JSXGraph (beam, hydraulic), netlistsvg + elkjs + our skin (circuit, replays a saved layout), logidrom (gates) |
| `assets/js/kit/screens-a.js, screens-b.js` | Title, deck, THE CODE vault, story slider, trade-off, light-delay hints, KAY holo panel, code blocks, typed code, ROCKET EQ calculator |
| `assets/css/` | Get Home tokens and kit CSS (from `/workspace/get-home/ui-kit`), vault skin, `app.css` (shell), `kit.css` (screens and pop-ups) |
| `data/` | All words and numbers: `code-cards.js` (drawing cards, pop-up wiring), `drawings.js`, `stories.js`, `kit.js` (trade-off, hints, KAY, blocks, typed, calculator), `layouts/circuits.js` (saved circuit layouts) |
| `chapters/intro/` | The intro (M2): `beats.js` (every line and step, as data), `intro.js` (beat player, hands-on widgets, KAY's sol holo panel), `intro.css` |
| `chapters/hab/` | The hab chapter (M3): `builds.js` (every stage of builds 1 and 2, as data), `hab.js` (stage player, one renderer per stage kind, the fan sim), `hab.css` |
| `assets/art/` | Existing art only (title background and patch, KAY, Comet story panels, hab deck). Nothing new was generated for M1, M2 or M3; `assets/art/hab/` and `assets/art/story/` hold reused swatches and the five hab stories' panels; `assets/art/intro/` holds reused teaser frames and inventory tiles |
| `tests/m3.test.mjs` | Plays builds 1 and 2, every branch; `--shots` writes `shots/m3/` |
| `tests/m2.test.mjs` | Plays the whole intro end to end with real taps and drags; `--shots` writes `shots/m2/` |
| `tests/m1.test.mjs` | Playwright PASS/FAIL test of every screen. `cd tests && npm install && node m1.test.mjs --shots` (needs Chrome at /usr/bin/google-chrome or `CHROME=`) |
| `tools/` | `dump_layout.mjs` (make the saved circuit layouts), `patch_sourcecode.py` (record of the engine patch), `analog-gh.svg` (circuit skin source) |
| `shots/m1/`, `shots/m2/`, `shots/m3/` | One screenshot per screen type (M1, M3) and per intro beat (M2) |

## Rules this code follows
- Colours: navy, rust for Mars, orange only for primary actions, amber warnings, red critical, cyan only for KAY. No green (the test checks).
- Nothing scrolls; art panels are about half the width; the version sits discreetly bottom right.
- Content lives in `data/`, never in screen code. Every toy has a test hook in `GH_HOOKS` (math pop-ups: `_set`/`_get` on `#sc-tool`).
- Words never used anywhere: Gerry's banned course words (list: the banned regex in tests/m1.test.mjs). Use "build".
- No secrets in the repo, ever.

## Live site
Published from main with GitHub Pages (pending enablement): https://albucur.github.io/get-home/
