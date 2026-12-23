# Get Home overnight run, Sun Dec 20 -> Mon Dec 21, 2026
Gerry, 12:00 AM ET Dec 21: "Same procedure for tonight" as last overnight. Builds 12, 13, ... one at a time, staged then deployed. Check usage before every Build (t313u); stop at 85%. Then publish, then ONE report with everything to review, decisions made, testing list.

Procedure (from Dec 19 overnight):
- First finish the pending patch (v16.1) on staging.
- Build by build strictly from the Full Game Script / per-build scripts; push each to staging; keep 2 most recent backups; no publish between builds.
- Quiet overnight; no status updates; one report at completion.
- Make reasonable assumptions when in doubt; log every decision not in the script for the morning report.
- If completely stuck, set aside, mark for discussion, go to next item.
- Reuse art already generated earlier where possible.
- Report as Word .docx.

Leg 5 order (deck): Build 12 Every Gram Counts, Build 13 Keep It Upright, Build 14 Climb to Orbit, Build 15 Go / No-Go, then the ending.
Script file numbering is offset by one: docs/scripts/build11-script = Build 12 Every Gram Counts; build12-script = Build 13 Keep It Upright; build13-script = Build 14 Climb to Orbit; build14-script = Build 15 Go / No-Go; ending-script = ending. Cross-check with authoring-inbox/rev2-full-script-digest.md sections BUILD 12 to 15 and docs/CHANGELOG-SCRIPT-MASTER.md.

Leg 5 art (Gerry 11:58 PM): generous prominent art; modern ships; Earth rendezvous "shuttle" = crewed Starship lookalike, not NASA Shuttle.

Usage at 12:01 AM: 12.5% weekly.

## Morning report format (Gerry, 12:03 AM Dec 21)
Model it on the Dec 19 9:36 AM report (v13.5). Gerry: "this was a good morning report."
Include EVERYTHING not yet reviewed, because he has "largely NOT reviewed" that work. Carry forward:
- Saturday's v13.5 items: Build 3 STORM grow lights mismatch; Hermes "shaves six sols" vs 14; Build 7 pop-up IDs R-06-NONE / R-06-KESTREL; art touch-ups hm_resupply_landing.jpg (no US flag) and b6_yo_jumper.jpg (bare hand); Leg 2/Leg 3 recap text style; banned-word wording; playtest spots for Builds 3 to 8, Hermes, Leg 3 Recap.
- Sunday's v15.0 items: Build 9/10 assumptions (Tank Lab split, numbers, Hermes spares, digging reuse, R-04 WORSE text, Build 10 toy split, DRY RUN button, ABORT buttons, step 3 layout, Engine Bench numbers, resonance numbers, Option C "FILM-COOLED THROAT", 150-char test limit, BACK wrap, reload step 5 panel); the v15 review list.
- v16.0 Build 11 choices: M11 decoys, bypass valve on step 5, Option B "Feed risk", RISK LOG panel; KAY feed choice (fixed in v16.1).
- v16.1 patch items and anything open (Lost Memories count truncation at 1180x820).
- Tonight's Leg 5 work, decisions, script holes, testing list.
Tag each review item, so he can answer by tag. One numbering scheme across the whole report.

## Build 16 decision (Gerry, 12:10 AM Dec 21, t318u)
"yes will go with that. if you get to it, flesh it out, stage it, then publish once all done." Build 16 = the space stuff, draft /workspace/get-home/overnight-dec21/build16-script.md approved with its proposals:
title "All the Way Home" (proposal); aerobraking into Earth orbit, not skip entry; Build 15 ends at launch; Leg 5 gets a fifth row Build 16, Leg 5 Recap after it; spin explanation (stuck thruster on Gemini, lighter ship spins faster); Rev 2 pizza/airlock lines as in draft.
Order: finish v16.1, Builds 12, 13, 14, 15, 16 (+ ending beats are inside 16), Leg 5 Recap if scripted pattern applies, publish once all done. Reasonable assumptions; set aside stumps.
- Assumption logged: Build 16 Dad beat does not light the white Message lamp (Rev 2 digest: Dad memory beats never light it), although the Dec 17 ending script said it does.
- Rev 2 Got It for the old Build 15 spans both: "Verify every anomaly with independent data, multiply independent backups in a fault tree, and manage energy cleanly all the way into orbit." Energy part belongs to Build 16.
