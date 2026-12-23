# PATCH-LIST

Current version: **BUILD 0.19.0 · v19.0** (Wed Dec 23 2026). For a new bot: [HANDOVER.md](HANDOVER.md) (START HERE), [handover/CODE-ART-TOYS-MAP.md](handover/CODE-ART-TOYS-MAP.md), [handover/WORKFLOW-RULES.md](handover/WORKFLOW-RULES.md), [handover/teaser/README.md](handover/teaser/README.md). Queued (not built, waits on Gerry): the Mars opening card replacement, see STATUS.md.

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

## Queued for v06 (approved, not built; build only on Gerry's go)
The list as of Thu Dec 17 2026 (ET). Nothing is built. Show a proposal or samples and wait for his go.
1. **Main Deck: "Completed" and its checkmark in green.** The one approved exception to the no-green rule, only for this label and checkmark.
2. **Every unit tappable or hoverable wherever it appears.** The unit cards already exist (data/units.js).
3. **Title page:** no redraw. Slide the art up 10–15% so the horizon sits at about mid-page, and fill the bottom strip with black so the buttons sit on dark ground.
4. **Seal the Seam: TRADE-OFF wording.** The "LATER:" label becomes "TRADE-OFF", and each option is reworded in-world. A: "Uses 3 panels. Those are the same panels the fuel tanks are built from." B: "The liner is also our storm shelter. Use it here and the dust storm hits harder." C: "Cheapest now. The oxygen-rich air raises the fire risk all the way to launch." (chapters/hab/builds.js around lines 56–60, data/kit.js lines 10–12.)
5. **Seal the Seam pacing:** KAY walks through the options one at a time, each with a Socratic question, then a side-by-side compare, then "Commit to A?" with KAY reacting. No new art.
6. **Dad beat in build 1:** "Work the problem" as Avi's memory in Dad's voice (Kokoro am_santa 0.88), kept as a card.
7. **Risk Log**, first used at the Seal the Seam commit: the chosen option's downside becomes an amber Risk card that carries forward.
8. **Build 2 brought up to the Master File:** Avi's garden eureka plus the plant-area Fermi (830 g O2 a day, 12–94 m² per person, BIOS-3 8 m², Biosphere 2 at 14.5%; a garden helps but can't replace the scrubbers). Fix the sleepers line: torpor cuts only 20–30%, so three sleepers are about two resting adults, and the current "Slowly. Mostly it's you." is wrong. Give the scrubber pick the same TRADE-OFF wording, pacing and Risk Log. Replace the generic breathe ending.
9. **The teaser's leak alarm** sound plus the hab line "Pressure loss alert. Two kilopascals per minute." in build 1.
10. **Top bar lamps:** Master Warning (red), Master Caution (amber) and Message (white). No steady nominal light; an "All systems nominal" line after fixes.
11. **Mission patch top-left and a bigger Earth** showing the light delay.
12. **Notes drawer tabs** (Got It, Doesn't Add Up, Clues and so on), with notes reworded as fundamentals, including the airlock note.
13. **Got It quiz for builds 1 and 2.**
14. **Remove the "optional" note** in Origin Stories.
15. **Finish effect** when a build completes.
16. **KAY's US flag arm patch**, and edit the boot-sequence poses that show the old patch. All six kt poses and kay_neutral.jpg show a plain crescent-moon chest patch: edit them, don't regenerate.

## Queued for the next patch round (Gerry, Sun Dec 20 2026, 9:32 PM ET; not built, show proposal first)
17. **Minimum font size audit, whole app.** Still failing in many places. Example: the SFX cue line under the art (`.b8-sfx`, `chapters/fuel/b8.css`) is 13px. Audit every rendered text size on every screen at 1180×820 and raise anything under the floor Gerry set (art badges were earlier flagged at 13px, to go to at least 15 to 16px).
    - **Update (Gerry, 9:42 PM ET):** no text anywhere in the app may be 13px or smaller. Repeated, recognizable buttons and labels (speaker names such as KAY/YO/AVI, LISTEN, ▼ MORE and similar) may be 16px. Other text goes to its normal size (dialogue 22px). On the Build 9 tank-yard screen measured at 9:35 PM ET, the 13px items were the speaker names, LISTEN, the SCENE label, the "YO'S TESTING BEAT" and "DUCTILE → BRITTLE" headers, the SFX cue line and the lower badge line.
    - Where raising a size would break a page layout, bring that screen to Gerry before changing it. Cutting verbosity is allowed to make room, e.g. on the Main Deck the Legs 2 to 5 headers don't need the line "Build 3–5" and similar, and certainly shouldn't add lines like "Medical Interlude".
18. **Drop written-out sound descriptions.** Lines such as "Frost plumes hissing off twin storage vessels · night wind across the tank yard" describe what the player can see or hear and are not needed. Remove descriptive scene-sound captions.
19. **Audible SFX labels:** where a sound cue stays on screen, never write "SFX CUE (MUTED PLAY)" or "Sound:". Show only a short bracketed label, e.g. `[Master Warning Alarm]`, `[Master Caution]`, `[tank exploding sound]`. Affects Builds 4 to 11 cue lines (`SFX CUE (MUTED PLAY):` in Builds 8 to 11, `SFX:` in Build 7, `Sound:` in Build 5 and Medical).
20. **Script reading rule:** when reading the Full Game Script, separate direction instructions (scene, SFX and stage directions, design notes) from literal on-screen text, and do not print directions as player text.

## Build 11 review decisions (Gerry, Sun Dec 20 2026, 10:02 PM ET)
- Approved as built: three decoy parts in the M11 picker; bypass valve beat on step 5; Option B card label "Feed risk"; RISK LOG panel on the blackout screen.
- Trade-off step 8: the script says "KAY lays out the feed-system choice", but gives KAY no words. Gerry: the feed-system choice should be presented by KAY. Proposed KAY line, APPROVED as written by Gerry at 10:08 PM ET (not built yet; goes in the next milestone, needs a new KAY voice clip and a layout check): "Here's the feed-system choice. Option A is the gas-generator turbopump: high performance, but a complex series chain. Option B is the simpler electric-battery pump: fewer moving parts, but heavier battery launch mass. Option C is the high-pressure blowdown tank: the simplest chain, but with thick, heavy tanks." Needs a new KAY voice clip.
- Standing: hunt for script holes like this and raise them.

## Added to the next milestone (Gerry, Sun Dec 20 2026, 10:08 PM ET)
21. **Green status boxes cut off at the bottom of the screen.** Example (Build 11, attached screenshot): the green STATUS GREEN box under the art (PASCAL HYDRAULIC JACK LOCKED / ENGINE MOUNTED ON FLIGHT FRAME) runs past the bottom edge. Gerry says there are quite a few of these. Find every screen at 1180×820 where a status box or panel is clipped, and fix it (or bring it to Gerry if the fix would crowd the layout).
22. **Leg 4 Recap** (Gerry, 10:09 PM ET: he meant Leg 4, not Leg 3). On the Main Deck the Leg 4 silo footer reads "BUILD 11 COMPLETE · BUILD 12 NEXT" where Legs 1 to 3 have a LEG N RECAP button. Deck data puts Builds 9 to 11 in Leg 4 and Builds 12 to 15 in Leg 5, so Leg 4 is complete after Build 11. The script contents page instead lists Leg 4 as Builds 9 to 12 and Leg 5 as 13 to 15; confirm which grouping holds. The script has no Leg 4 recap text, so the recap would follow the Leg 3 recap pattern (pinned Leg 4 notes, Avi's recap, two scrambled quick checks).
- Also in this milestone: approved KAY feed-system choice line on Build 11 step 8; items 17 to 20 (font floor, sound descriptions, bracketed SFX labels, script direction rule).
- Leg grouping (Gerry, 10:10 PM ET): "counting grams is not making fuel, so Build 11 completes Leg 4." Leg 4 = Builds 9 to 11; the Leg 4 Recap unlocks after Build 11. Leg 4 recap layout same as Legs 1 to 3 (pinned notes left; Avi's recap and two quick checks right).
- Later decision (Gerry, 10:11 PM ET): possibly add an interlude in each of Leg 3 and Leg 4, since those Legs seem thinner and are dense in physics and engineering. Not decided, not built.

- Leg 5 art direction (Gerry, Sun Dec 20, 2026, 11:58 PM ET): art thinned out in the later builds compared with early Build 1. Fixing that in earlier builds may wait for a later revision, but when building Leg 5, give art generous, prominent space, especially the launch, the two rendezvous, the spin and the Earth arrival. New art not already made should give ships and vehicles a more modern look. For the Earth rendezvous, do not use an old NASA Space Shuttle: the script's "shuttle" means a vehicle that shuttles between Earth and low Earth orbit, so draw a lookalike of a crewed SpaceX Starship.

## v16.1 status (staging, not published, Dec 21, 2026)
- Viewport rule for this milestone: clipping, font and screenshot checks run at 1180×820, 1180×682 (iPad Safari full screen) and 1611×962 (desktop).
- Item 17 (font floor): built as item 2 (f1f90f2, fixes e46a518, f4d8a7f). Text left under 16px is listed for Gerry in assembly/patch-v16.1/README.md.
- Item 18 and 19 (sound descriptions, bracketed SFX labels): built as item 3 (0523a36).
- Item 20 (script direction vs literal text): applied in item 3 and in fc989a6.
- Item 6 Main Deck and drawers built (752ee39). Item 21 built as item 4 (92e2d20). Item 22 Leg 4 Recap built as item 5 (cb62f32). KAY feed-system line built as item 1 (508c0f8).
- Open for Gerry: Lost Memories drawer count "0 of 19 recovered" cut by 2px at 1180×820 (drawer padding not changed); top-left kicker cut off on some Build 1 and Build 2 steps at 1180×820.
