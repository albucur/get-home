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
