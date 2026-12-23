# GET HOME · READ ME FIRST

**Current version: BUILD 0.19.0 · v19.0 (Wed Dec 23 2026).** New bot? Start with **[HANDOVER.md](HANDOVER.md) (START HERE)**, then [STATUS.md](STATUS.md), [handover/WORKFLOW-RULES.md](handover/WORKFLOW-RULES.md), [handover/CODE-ART-TOYS-MAP.md](handover/CODE-ART-TOYS-MAP.md) (every build, toy, art folder and drawer) and [handover/teaser/README.md](handover/teaser/README.md) (trailer assets and re-render map).

A Mars survival game in which Avi (Avram), 14, wakes alone in a damaged hab and engineers his way home. Plain HTML, CSS and JavaScript: no build step, no server, no keys. Live: https://albucur.github.io/get-home/ (BUILD 0.5.0 · M13, published from `main` with GitHub Pages). Owner: Gerry (Eastern Time).

**New here, taking over from another bot? Read in this order:**
1. **HANDOVER.md**: the complete zero-start guide (Gerry's working rules, hard workflow and publish steps, story and decisions, art and voice rules, open questions, queued patches).
2. **STATUS.md**: what is live, test results, what waits on Gerry, the please-test list, queued patches.
3. **docs/MASTER-FILE.docx** (same text in docs/MASTER-FILE.md): THE master content file (called Content Review until Dec 17 2026). It is an evolving record: when a build departs from it, rerun its review loops and update it.
4. **LAYOUT-SPEC.md**: screen layout and the exact pixel size to make new art at.
5. **PLANTS.md**: every planted clue and its payoff. **PATCH-LIST.md**: patches to reused code, and planned items.
6. **AUTHORING/README.md**: how to write dialogue, make art, use the character kit, story bank, plants, voices and UI standard, plus markdown exports of the earlier online Pages.
7. **handover/README.md**: supporting files (plans, review packs, voice samples, milestone notes, scripts, test logs).

## Run it locally
```
git clone https://github.com/albucur/get-home.git && cd get-home
python3 -m http.server 8000        # then open http://localhost:8000/ in Chrome
```
Opening `index.html` straight from disk also works in Chrome. Target screen: iPad landscape, 2360x1640 px = 1180x820 CSS px. The page never scrolls; long text scrolls inside its own panel.

## Run the tests
Tests use Node (built with Node 24; Node 20 or newer is fine) and Playwright with Google Chrome.
```
cd tests
npm install                                   # installs playwright-core
# if Chrome is missing:  npx playwright install chrome   (or set CHROME=/path/to/chrome)
for n in 1 2 3 4 5 6 7 8 9 10 11 12 13; do node m$n.test.mjs; done
node m4.test.mjs --shots                      # --shots writes screenshots to shots/mN/
URL0=https://albucur.github.io/get-home/ node m1.test.mjs   # URL0 tests the live site (works on every suite)
```
Every suite prints PASS/FAIL lines and a total. Release checks (v0.5): m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15, m8 22, m9 27, m10 19, m11 14, m12 19, m13 42.

## Folder map
| Path | What |
|---|---|
| README.md | This file |
| HANDOVER.md | Zero-start guide for the next bot |
| STATUS.md | Live build, tests, waiting on Gerry, please-test, queued patches |
| LAYOUT-SPEC.md | Layout, art slots, render sizes, UI standards |
| PLANTS.md | Plants and payoffs |
| PATCH-LIST.md | Patches to reused code; planned items |
| docs/ | Master File (MASTER-FILE.docx + .md, formerly Content Review); outline Draft 8 (superseded, kept for the record) |
| index.html, assets/, chapters/, data/ | The app (see below) |
| tests/ | Playwright test suites m1 to m13 |
| tools/ | Voice generation (tools/voice), sound effects (tools/sfx), layout and patch helpers |
| shots/ | Screenshots from the test runs |
| AUTHORING/ | Authoring guides, character kit, exported Pages |
| handover/ | Supporting files for takeover (see handover/README.md) |
| archives/ | SHA-256 files of the release archives (site-v04, site-v05). The .tar.gz archives themselves are kept outside git (see HANDOVER.md) |

### App files
| Path | What |
|---|---|
| `index.html` | Loads everything, then `GH.start()`. Routes are hashes: `#/title`, `#/intro/<1-10>`, `#/hab/<1-2>/<stage>`, `#/deck` (Main Deck, last leg), `#/deck/<intro|hab|bench>`, `#/code`, `#/code/<card id>`, `#/blueprints`, `#/stories`, `#/memories`, `#/draw/<beam\|hydraulic\|circuit\|gate>`, `#/story/comet`, `#/tradeoff`, `#/hint`, `#/kay`, `#/blocks`, `#/typed`, `#/calc` |
| `assets/js/core/app.js` | Stage sizing, router, navigation trail (`GH.back()`, sessionStorage `gh.trail`), the permanent control strip (`#ghstrip`: back, MAIN DECK, sound), screen frame, scrolling text panels (`GH.scroller`), cards overlay (`GH.openCard`), player name (`GH.NAME`, `{P}` in data), KAY line, swipe, test hooks (`window.GH_HOOKS`) |
| `assets/js/core/sourcecode*.js, store.js` | THE CODE engine and law cards, reused from Build the Suit via the Get Home vault (copies in handover/ui-kit). Patched, see PATCH-LIST.md |
| `assets/js/kit/tools-extra.js` | New math pop-ups: hoop stress, hole shape (stress concentration), partial pressure, balance (three chemistry cards) |
| `assets/js/engines/drawings.js` | Drawing screens. JSXGraph (beam, hydraulic), netlistsvg + elkjs + our skin (circuit, replays a saved layout), logidrom (gates) |
| `assets/js/kit/deck.js`, `data/deck.js` | Main Deck (tabs, legs, drawers), library screens, Lost Memories (sources, Evening Stream videos, corrupted descent-log fragments) |
| `assets/js/kit/screens-a.js, screens-b.js` | Title, deck, THE CODE vault, story slider, trade-off, light-delay hints, KAY holo panel, code blocks, typed code, ROCKET EQ calculator |
| `assets/css/` | Get Home tokens and kit CSS (from the UI kit; copies in handover/ui-kit), vault skin, `app.css` (shell), `kit.css` (screens and pop-ups) |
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
- Colours: navy, rust for Mars; orange for the active/next step, primary actions, action prompts and Close buttons; amber warnings; red critical; cyan only for KAY. No green, except the Main Deck "Completed" label and checkmark (approved for v06, not built yet).
- The page never scrolls (text panels may scroll inside); art panels are about half the width; the version sits discreetly bottom right; the control strip sits top right.
- Content lives in `data/` and the chapter data files, never in screen code.
- Banned words anywhere, docs included: the five course words listed in the banned regex in tests/m1.test.mjs. Say "build". Never "Chapter" for players: say "Leg".
- No secrets in the repo, ever.
