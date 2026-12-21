# Get Home patch v16.1 (staging only, not published)

Approved by Gerry, Dec 20, 2026, 10:13 PM ET. Base: staging 22d9795 (live v16.0).

Items:
1. KAY feed-system choice line on Build 11 step 8 (approved as written), LISTEN -> b11_s8_kay1.mp3.
2. Font floor: nothing rendered at 13px or smaller; repeated labels/buttons 16px; other small text >= 16px.
3. Sound cues: drop written-out descriptions; audible cues become short bracketed labels.
4. Cut-off boxes (green STATUS GREEN and click-scan flags on Build 5 step 5, Build 6 step 6).
5. Leg 4 Recap #/recap/ascent (Build 11 completes Leg 4).

Out of scope: possible Leg 3 / Leg 4 interludes (later decision).

## Log
- 22:14 KAY voice clip b11_s8_kay1.mp3 recorded (en-US-AvaNeural, 20.8 s) by the earlier worker; before-survey in /workspace/patch161-shots.
- 22:31 Item 1: KAY feed-system line added on #/b11/8 above the option cards (chapters/fuel/b11-data.js stage8.kay, b11.js step 8). LISTEN plays b11_s8_kay1.mp3 (request confirmed). Text 22px. Right panel scrolls (738 vs 607 px) with visible ▼ MORE; screenshots kay_b11_8.png, kay_b11_8_scrolled.png.
- Item 5 Leg 4 Recap: #/recap/ascent on the Leg 3 pattern (data/deck.js ascent.recap, approved Avi text and checks; notes.js files the manual Leg 4 clue/dad notes like Leg 3; deck.js legDone('ascent') requires the recap, Leg 4 footer shows LEG 4 RECAP ▸ once Build 11 is done or in Demo Mode, then ✓ LEG 4 RECAP · COMPLETED, and Leg 5 gets NEXT). New suite tests/m29_leg4recap.spec.js: 44 PASS, 0 FAIL. Screenshots l4_deck_recap_ready.png, l4_recap_check1.png, l4_recap_complete.png, l4_deck_completed.png.
- Item 4 cut-off boxes (checked at 1180x820, 1180x682, 1611x962, plus 1366x768 and 1440x810):
  - Viewport rule (Gerry, 10:39 PM ET): fit() scales the stage by min(innerWidth/1180, innerHeight/820) and widens it to innerWidth/k, so wide short windows (iPad Safari full screen 1180x682, desktop 1611x962) get a stage wider than 1180 logical px, art grows taller and content below is pushed past overflow-hidden columns. Every clipping, font and screenshot check in this milestone runs at 1180x820, 1180x682 and 1611x962.
  - Build 5 step 5 after the dish plan is locked: left column .b5-col.L becomes scrollable with the visible ▼ MORE (GH.scroller) when its content is taller than the column. KAY's "Seventeen minutes backwards in time..." line is reachable.
  - Build 6 step 6 after the quiz is answered: left column becomes scrollable with visible ▼ MORE; the DRY GOOFY option is reachable. At 1180x682 and 1611x962 it fits fully.
  - Build 11 step 3 (jack lifted): the STATUS GREEN box IS cut off at 1180x682 and 1611x962 (Gerry's correction); fully visible at 1180x820. Fix: the left column becomes scrollable with a sticky ▼ MORE when content overflows; art unchanged. Step 5 green box checked: fully visible at all three viewports.
  - Build 8 step 2 (new find from the wide-viewport rescan): after testing, the CHECKED / TERRAIN COST / SAND PITS / VS BFS readouts were cut at the bottom of the left column at 1180x682, 1611x962, 1366x768 and 1440x810. Fix: left column scrolls with sticky ▼ MORE; grid unchanged.
  - Full rescan of all routes (fresh + progressed) at 5 viewports and interaction states at 3 viewports: no other real cutoffs. Remaining hits are scroll panels with ▼ MORE, screen-reader-only text (.sr) and hidden KaTeX MathML.
- 23:56 Scene descriptions: removed the Hermes step 1 SCENE line and the Yo's Interlude step 1 caption, which only described the art (approved by Gerry 23:55). Kept scene lines that carry facts the art can't show. Screenshots /workspace/scene/hm_1_after.png, yi_1_after.png.
- Item 6 Main Deck and drawers (752ee39): top menu removed from the Main Deck and drawer pages, no silo subtitles, Leg 1 title break, aligned silo headers, larger deck fonts, orange LEGS buttons, THE CODE LEGS bottom left. m5 and m9 updated to expect this (304d514).
- Item 3 sound cues (0523a36): cue lines are short bracketed labels; "SFX CUE (MUTED PLAY)" prefixes and written-out sound descriptions removed; Build 3 scene descriptions removed.
- Item 2 font floor (f1f90f2): CSS overrides (assets/css/v161-fonts.css) plus post-render pass (assets/js/kit/fontfloor.js) for inline styles and SVG text. KaTeX skipped. An element is not raised if the raise would clip it or push it out of its drawing. Cue lines 16px and brighter, including the Build 9 and Build 5 digging [CLANG!]. Kicker and version string 16px.
- Item 2 fixes: e46a518 THE CODE filter bar (16px labels, tighter letter spacing .04em and padding 6px, fits at all three viewports). f4d8a7f locked THE CODE card labels (line-height 1.1, letter spacing 0; all 16px, no clipping), log pop-ups ln and log (item 2 made them scroll 3px; KEY PROPERTIES bottom margin 6px to 2px), Hermes step 2 risk-spare crates (item 2 made scrub, horn and cryo overflow 4px; line-height 1.1). Screenshots /workspace/patch161-shots/fix/sheet_code.png, sheet_hm2.png, sheet_ln.png, code_locked_crop.png.
- Test updates (f4d8a7f): m21 expects 6 scene lines on Hermes step 1 (SCENE line removed in fc989a6); m26 and m27 expect the bracketed cue labels from item 3.
- Suites m1 to m29 at 1180×820: 1,888 PASS, 6 FAIL. Failures predating item 2 (same on 2510f0b): m13 and m15 Lost Memories count "0 of 19 recovered" 163/161 at 1180×820 (item 6 raised drawer subtitles to 16px; Gerry decides); m26 ×3 Build 9 step 3 Tank Lab controls #b9sun and #b9proof past the bottom (already on v16.0); m28 Build 11 step 10 cavitation law line flagged clipped (already on v16.0).
- Decisions and flags for Gerry:
  - KaTeX subscripts and superscripts keep their natural smaller size (7.6 to 14.6px), decision logged.
  - THE CODE list-card main formulas stay 10.8 to 15.3px: raised to 16px, several cards grew past 148px and formulas wider than the 276px card.
  - SVG labels left under 16px because raising pushes them outside the drawing: Build 9 step 3 "RED RELIEF VALVE AT 500 kPa" 9.6px; Build 7 step 2 "VENTING +5 CO₂" 10.5px and mass-conserved label 11.5px; Build 4 step 2 "P1: 6°C" and "3 HEAT PATHS" 11.3px; Build 6 step 2 work label 11.8px and winch gears 12.8px; Build 6 step 4 "2:1 WATER ELECTROLYSIS CELL" 12.8px; Build 9 step 4 "FROST CAMERA: NOT CHECKED" 12.3px; Tool Bench rocket labels 11.8px at 1611×962.
  - Build 3 step 3 instruction text stays 13px at 1180×682; at 16px it overlaps the version string. /workspace/patch161-shots/fix/b3_3_bottom_1180x682.png
  - Top-left kicker at 16px is cut off with "…" on several Build 1 and Build 2 steps at 1180×820 (already cut off at 13px). /workspace/patch161-shots/fix/kicker_hab1_1_1180x820.png
  - Lost Memories drawer count cut off at 1180×820; drawer padding untouched. /workspace/patch161-shots/fix/deck_libbar_crop_1180x820.png
- Font audit after the fixes (all routes, Demo Mode, with clicks): 1180×820 only SVG labels under 16px (Build 9 step 3, Build 7 step 2, Build 4 step 2, Build 6 steps 2 and 4, Build 9 step 4); 1180×682 Build 9 step 3 relief valve label 11.6 to 11.7px and Build 3 step 3 instruction 13px; 1611×962 Build 9 step 3 relief valve 11.3px, Build 4 step 2 "3 HEAT PATHS" 13.4px, Tool Bench rocket labels 11.8px. No page errors.
