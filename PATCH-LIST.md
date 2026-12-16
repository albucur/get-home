# PATCH-LIST

Targeted changes to reused or vendored code. Re-apply if a file is replaced.

| # | File | Change | Why |
|---|---|---|---|
| P1 | assets/js/core/sourcecode.js (Build the Suit engine via the Get Home vault) | ROOT regex accepts `assets/js/core/`; KIND gains `draw: 'DRAWING CARD'`; `mathTool` wraps `mathTool0` and calls `PW_TOOL_LAYOUT`; tools may define `build(T,d,h)`; decrypt text says THE CODE and links to `#/code/<id>`; `detail` calls `PW_DETAIL_LAYOUT`. Script: tools/patch_sourcecode.py (applies to an unpatched copy) | Two-column pop-ups and card details so nothing scrolls; data-driven pop-ups; app routes |
| P2 | assets/vendor/diagrams/netlistsvg.bundle.js (1.0.2) | `render(skin, netlist, done, elkData)`: an optional saved ELK layout skips auto layout; the last layout is kept in `window.GH_NLSVG_LAST_LAYOUT` (marked "GH PATCH 1") | Saved, tuned layout per circuit diagram |
| P3 | assets/vendor/diagrams/logidrom.js (1.3.0) | The published build has a misplaced quote in its last line (syntax error); fixed copy from /workspace/get-home/diagrams-poc/vendor | Gates render at all |
| P4 | assets/vendor/diagrams/skin.js | Get Home circuit skin (from analog-gh.svg): GH colours, IBM Plex Mono labels, added switch symbols | Circuits in the Get Home look |
| P5 | data/kit.js | Trade-off option B text: "damaged section" (was a banned word) | Banned-word rule |
| P6 | assets/js/kit/screens-a.js (our code, changed for M2) | `GH.bars(st,pv,lab)` takes label overrides; the title tap starts the intro (`#/intro/2`), DEMO DECK button opens the deck; the deck's intro slot is now a live tile | The intro reuses the bars with sol and panel labels |
| P7 | assets/js/core/app.js (our code, changed for M3) | `GH.ret()`: a screen opened from a hab build shows a BUILD button back to it instead of DECK (sessionStorage `gh.ret`, cleared on deck, title and intro) | Stories, drawings and THE CODE can be visited mid-build without losing the place |
| P8 | assets/js/kit/screens-a.js (our code) | Story slider bar shows BACK TO BUILD when opened from a build; the deck's hab slot is a live tile to `#/hab/1/1` | Same |
| P9 | assets/css/kit.css (override of the vault engine's sourcecode.css) | `#sc-holo` LAW DECRYPTED panel: 940 px wide, cards in two columns, no internal scroll; JSXGraph info box hidden | Build 1 decrypts six cards at once; nothing may scroll |
| P10 | assets/js/engines/drawings.js, data/drawings.js, data/code-cards.js | New drawing card d_hyst (hysteresis, JSXGraph), decrypted with build 2 | Build 2's drawing card |
| P11 | chapters/intro/intro.js | Beat 10 hand-off now opens build 1 (`#/hab/1/1`) | M3 |
| P12 | assets/css/*.css (incl. vendor-derived sourcecode.css, components.css) | Every font size +2 px (rem sizes +0.125rem), M4 | Gerry: fonts too small on the iPad |
| P13 | assets/js/core/app.js | Stage width follows the screen; control strip; navigation trail replaces gh.ret (P7 retired); PW_TOOL_LAYOUT adds a big ✕ CLOSE and hides the old small CLOSE | M4/M5 navigation |
| P14 | assets/js/engines/drawings.js | The drawing's left column scrolls inside (GH.scroller) | Bigger fonts must not spill |
| P15 | assets/js/kit/screens-a.js, assets/js/kit/deck.js (new), data/deck.js (new) | M5: the old demo index becomes the TOOL BENCH inside the Main Deck; Main Deck with tabs and leg pages; library screens (#/blueprints, #/stories, #/memories); THE CODE lists law cards only and scrolls; story slider scrolls inside and offers NEXT on the last panel | Gerry's navigation feedback |
| P16 | chapters/intro/intro.js, intro.css | M6: wipe nudge, bigger KAY glitch, auto-play with tap-to-skip and PAUSE, per-beat sound effects | Gerry's intro feedback |
| P17 | assets/js/core/audio.js (new), assets/audio/sfx/ (new), tools/sfx/make_sfx.py (new) | M6: Web Audio engine (iOS unlock, mute), synthesized CC0 sound effects | Intro needs sound |
| P18 | chapters/intro/voice.js (new, generated), assets/audio/voice/ (new), tools/voice/make_voices.mjs (new) | M7: intro voice clips (Edge neural TTS), synced to auto-play | Gerry: voices for the intro |
| P19 | assets/js/core/app.js | v0.5: instructions board, units in running text, formula lines, trail fix for in-app links, back labels, notes library back label | Gerry's v05 patch list |
| P20 | assets/js/core/store.js | Fresh save starts with nothing decrypted | Gerry: fresh saves, yes |
| P21 | tools/voice/make_voices.mjs, tools/voice/kokoro_render.py (new) | Final cast; Kokoro for the narrator and Dad | Gerry's voice picks |
| P22 | chapters/intro/beats.js | Argo pun at beat 6; picker step at beat 10 | Argo is the one ship |

## Planned (not built)
- **Fifth drawer: built in v0.5 as AVI'S NOTES** (M13), with end-of-leg recaps.
- **Control strip: Save/Restore button** (upcoming). Goes in `#ghstrip` (app.js `strip()`), which is a flex row sized to its buttons; the top bar reserves its measured width (`--stripw`), so two more buttons fit. Today the strip is about 330 px with BACK showing; keep Save and Demo as compact icon buttons (about 56 px each) so the busiest top bar (intro: title, 10 dots, KAY) still fits at 1180 px.
- **Control strip: Demo Mode button** (upcoming): unlock everything, Show Answer and "Plug Them In" on every challenge, gated by a password or magic link. Same strip.

## Queued for v06 (not started, build only on Gerry's go)
1. **Main Deck: "Completed" and its checkmark in GREEN.** The one approved exception to the no-green rule, only for this label and checkmark.
2. **More unit explanations:** tap-to-explain for every unit except kg, m and s (newton, pascal, kPa, MPa, joule, watt, kelvin and so on).
3. **Title page:** no redraw. Slide the art up about 10–15% so the horizon sits about mid-page instead of below it; fill the bottom strip with black (it is already near-black) so the buttons sit on dark ground, clear of the rover.
More patches may follow. The earlier "answers already given from the airlock on" report was an old v04 save in the browser, not a bug; Gerry said to ignore it.
