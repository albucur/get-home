# Get Home v16.1 result (staging only, not published)

Written Mon Dec 21, 2026, about 2:35 AM ET. Leg 5 was not started.

## Commits on staging (pushed, origin/staging = 100b447)
- 508c0f8 item 1: KAY feed-system line on Build 11 step 8
- cb62f32 item 5: Leg 4 Recap #/recap/ascent, m29 suite
- 92e2d20 item 4: cut-off boxes scroll with visible MORE
- 752ee39 item 6: Main Deck and drawers; 304d514 tests m5/m9 updated for item 6
- 0523a36 item 3: bracketed sound cues
- fc989a6: Hermes step 1 SCENE line and Yo's Interlude step 1 caption removed (approved by Gerry)
- 2510f0b: PATCH-LIST Leg 5 art direction
- f1f90f2 item 2: font floor 16px (CSS overrides plus post-render pass; cue lines 16px and brighter)
- e46a518 item 2 fix: THE CODE filter bar keeps 16px labels on screen (letter spacing .04em, padding 6px)
- f4d8a7f item 2 fixes: locked THE CODE labels 16px without clipping (line-height 1.1, letter spacing 0); log pop-ups ln and log 3px scroll (KEY PROPERTIES bottom margin 6px to 2px); Hermes step 2 risk-spare crates overflow 4px (line-height 1.1). Tests: m21 expects 6 scene lines on Hermes step 1 (fc989a6); m26 and m27 expect the bracketed cue labels from item 3.
- 100b447 docs: changelog, STATUS, PATCH-LIST, assembly README

## Suites m1 to m29 at 1180×820 (after the fixes): 1,888 PASS, 6 FAIL
All 6 failures also happen on 2510f0b, before item 2:
- m13 and m15 (1 each): Lost Memories drawer count "0 of 19 recovered" is 163px wide in 161px at 1180×820 ("0 of 19 recover…"). Caused by item 6 setting drawer subtitles to 16px. Fits at 1180×682 and 1611×962. Left for Gerry.
- m26 Build 9 (3): step 3 Tank Lab controls #b9sun and #b9proof past the bottom (713 and 756 against 695). Already failing on v16.0.
- m28 Build 11 (1): step 10 cavitation law line flagged clipped. Already failing on v16.0.

## Font audit after the fixes (all routes, Demo Mode, with clicks)
- 1180×820: only SVG labels under 16px: Build 9 step 3 relief valve 9.6px; Build 7 step 2 "VENTING +5 CO₂" 10.5px and mass-conserved label 11.5px; Build 4 step 2 "P1: 6°C" 11.3px and "3 HEAT PATHS" 11.3px; Build 6 step 2 "WORK = 36,000 J" 11.8px and winch gears 12.8px; Build 6 step 4 "2:1 WATER ELECTROLYSIS CELL" 12.8px; Build 9 step 4 "FROST CAMERA: NOT CHECKED" 12.3px. The locked THE CODE labels are no longer listed.
- 1180×682 (rerun once; the first run's browser closed): Build 9 step 3 relief valve label 11.6 to 11.7px; Build 3 step 3 instruction text 13px.
- 1611×962: Build 9 step 3 relief valve 11.3px; Build 4 step 2 "3 HEAT PATHS" 13.4px; Tool Bench rocket labels "Earth → low orbit ≈ 9.4 km/s" and "Δv" 11.8px.
- No page errors in any run. Files: /workspace/patch161-shots/ff_b_1180x820.run, ff_c_1180x682.run, ff_b_1611x962.run.
- The audit skips KaTeX, so THE CODE formula sizes come from the earlier separate measurement below.

## Left under 16px or flagged for Gerry
- SVG labels left under 16px because raising them pushes the text outside its drawing: the labels listed in the audit above.
- Build 3 step 3 instruction text stays 13px at 1180×682; forced to 16px it overlaps the version string. Screenshot: /workspace/patch161-shots/fix/b3_3_bottom_1180x682.png
- THE CODE list-card formulas stay 10.8 to 15.3px (Finite State Machine, Gear Ratio, One-Way Diodes, Build 11 Pascal/Pressure Head/Series 10.8; Resonance 12; Knapsack 13.1; Garden scrubber 14.2; Cable Tension 15.3). At 16px several cards grew past 148px and formulas grew wider than the 276px card.
- KaTeX subscripts and superscripts keep their natural smaller size (7.6 to 14.6px). Decision logged.
- Top-left kicker is 16px but cut off with "…" on several Build 1 and Build 2 steps at 1180×820 (already cut off at 13px). Screenshot: /workspace/patch161-shots/fix/kicker_hab1_1_1180x820.png
- Lost Memories drawer count "0 of 19 recovered" cut off at 1180×820; drawer padding not touched, Gerry decides. Screenshot: /workspace/patch161-shots/fix/deck_libbar_crop_1180x820.png
- Build 9 step 3 Tank Lab controls and Build 11 step 10 cavitation line: test failures already present in v16.0, not redesigned.

## Screenshots
- Fixed screens at 1180×820, 1180×682, 1611×962: /workspace/patch161-shots/fix/sheet_code.png, sheet_hm2.png, sheet_ln.png
- Locked THE CODE cards: /workspace/patch161-shots/fix/code_locked_crop.png
- Earlier item 2 screens (SVG labels, cues, digging cues): /workspace/patch161-shots/i2/
- Suite output: /workspace/patch161-shots/suites_v161b.txt

## Docs
Changelog, STATUS (staging, not published), PATCH-LIST and assembly/patch-v16.1/README.md updated in 100b447. Assembly folder copied to the store: /cursor/stores/store-49ca7d78-569e-4998-ae6a-7e1337241c96/get-home/assembly/patch-v16.1/
