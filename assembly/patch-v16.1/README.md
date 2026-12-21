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
