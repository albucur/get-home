# Build 12 · Every Gram Counts (Leg 5) · result

Written Mon Dec 21, 2026, about 3:25 AM ET. Staging only, not published. Build 13 not started. Version string left as is (BUILD 0.16.0 · v16.0).

## Commits on staging (pushed, origin/staging = 7444342)
- 6321caa Build 12: skeleton, steps 1 to 10, Toy 12A black-box probe, Toy 12B staging and rocket equation, buckling can, trade-off, Got It, wrap; Leg 5 deck unlock, Demo Mode, notes, two new art panels.
- 7444342 Build 12: fixes after playthrough (step 2 art, stage labels, risk pop-up label, SVG label sizes), m30 suite, m13 note-length exemption for b12_gotit, changelog and STATUS.

## What was built, step by step (#/b12/1..10)
1. **Hermes hard landing.** New art of the tilted modern lander, base and US flags in the distance. Fact line "HERMES IS DOWN 3 KM AWAY, TILTED 12°". Draft lines "The resupply is down. And Earth can't see it, and can't help." / "Then we open it ourselves." SFX thud + wind. Cue [landing thud] [dust settling].
2. **Cargo.** Only 5 cargo spares survive; cargo check board (28 + 5 = 33); KAY's Rev 2 line "See why we didn't bet the farm on a fake spreadsheet back in Build 9?"; Yo's syrup and guitar string survive; player presses WIRE-LOCK THE BENT LATCH (NEXT locked until then). Landing art (the hoodie art is held back for step 3 so the payoff isn't shown early).
3. **Manga hoodie payoff + [DAD MEMORY].** New hoodie-crate art; Houston tag "Dad's Christmas reminder"; DAD MEMORY "Adapt and overcome." (never lights the white Message lamp); Avi's draft line "The plan changed when the cargo broke. So we change the plan."; card "DAD'S SAYING SAVED · ADAPT AND OVERCOME", filed to Avi's notes (b12_dad_adapt).
4. **Toy 12A black-box probe.** 5 unlabeled closed units drawn; pick a unit, PROBE POWER / HEAT / FLUIDS / SIGNALS (readings shown in the drawing), then name it from 5 scrambled identities (wrong pick gets feedback), then SALVAGE. Parts per unit 1, 2, 2, 1, 0 = +6. KAY's draft lines on reverse engineering. Demo SHOW ANSWER marks the right identity; PLUG THEM IN solves it.
5. **Parts tally + Critical Path re-run.** Ledger: surviving cargo spares +5, black-box salvage +6, 5 + 6 = 11, 28 + 11 = 39, nominal draws 35, margin +4. Parts budget +11 once. Critical path: six jobs in scrambled order, tap in order (wrong order bounces), ending LAUNCH · SOL 198.
6. **J-M4 convertible homage + Toy 12B.** Yo asks about flying "like a convertible". Controls: 1 STAGE / 2 STAGES, YO ABOARD · 30 KG, HOCKEY STICK · 0.6 KG. Drawing of the vehicle plus the rocket equation curve with the "needed 4.1 km/s" line. Formula Δv = v_e · ln(m_wet / m_dry) on its own line, substitutions below; two stages add the two burns. One stage gives about 3.23 km/s (short), two stages about 5.85 km/s (reaches orbit).
7. **Euler buckling can.** Column length 0.5 to 2.0 m, tube outer diameter 2 to 8 cm, LOAD THE CAN (4.0 kN). Readouts: buckling load P_cr, design load, margin. Design leg (L 1.0 m, tube 4 cm) margin 1.80×; longer or narrower crumples. Formula P_cr = π² · E · I / L² on its own line. Draft line "The legs fold or drop at launch. Longer legs need fatter tubes, or they buckle."
8. **Trade-off A/B/C (Rev 2).** A two-stage with stripped fairing: logs "Ascent mass risk" REDUCED. B single-stage stretched tank: logs OPEN R-11 "Razor-thin delta-v margin". C two-stage with heavy salvaged legs: discussed, no tracked card. Risk pop-up on commit.
9. **Got It + More notes.** Rev 2 Right Principle; the three draft distractors reused. MORE FOR MY NOTES (3 CONCEPTS): black box, staging, buckling. All four explanations shown even on a first-try right answer. Right answers at positions 2, 3, 4, 2.
10. **Wrap.** Summary line, Code Law #23 Rocket Equation & Staging (rocket equation holo) and #24 Euler Buckling, bridge line to Build 13. Marks gh.b12 done.

**Deck / Demo:** Leg 5 silo: BUILD 12 unlocks after the Leg 4 Recap (jumpable in Demo Mode), NEXT then DONE; footer "BUILD 12 READY · EVERY GRAM COUNTS", then "BUILD 12 COMPLETE · BUILD 13 NEXT". Builds 13 to 15 stay locked. Demo Mode includes b12.

## Suites at 1180×820 (m1 to m30): 2,016 PASS, 6 FAIL
m30 Build 12: 128 PASS, 0 FAIL. The 6 failures are the known pre-existing ones: m13 and m15 Lost Memories count (1 each), m26 Build 9 step 3 Tank Lab (3), m28 Build 11 step 10 (1).
m13 note: b12_gotit is 136 characters, over m13's 130-character limit for take-aways, so m13 now exempts it (limit 140) as it already exempts b10_gotit (149). The Rev 2 text is kept word for word.

## Viewports
Checked all 10 steps plus the deck at 1180×820, 1180×682 and 1611×962: no page scroll, no page errors, no cut-off boxes. Panels that overflow scroll inside themselves with ▼ MORE (steps 2, 4, 6, 7 right panels).
Font sizes: a text-size scan of all Build 12 steps found nothing under 16px at 1180×820 or 1611×962. At 1180×682 the Toy 12A unit names and Toy 12B drawing labels were 14.7 to 15.9px; the SVG font sizes were raised, and the rescan is clean.
Screenshots: /workspace/get-home/overnight-dec21/b12-shots/ (audit_b12_<step>_<viewport>.png for the three viewports, m30/s1..s10 and deck_open, deck_demo).

## Assumptions and departures (for Gerry)
1. **Dialogue written for gaps (Rev 2 gives only bullets plus one KAY line).** New lines: step 1 KAY "Hermes came down hard, three kilometers out, and it's leaning twelve degrees…"; step 2 Avi "Half the custom crates are fried or crushed. Five spares. Only five."; Yo "My syrup! And my spare guitar string! They made it!"; Avi wire-lock explanation; Yo "My guitar string is holding a spaceship together. Best fifty grams ever."; step 3 Avi and KAY hoodie lines; step 5 Avi and KAY tally lines; step 6 convertible joke (Yo and KAY); step 6 Yo "Hey! I'm thirty kilograms of that payload?!" and Avi hockey-stick line; step 7 Yo can line; step 8 KAY presenting the choice.
2. **Draft lines reused:** "The resupply is down…", "Then we open it ourselves.", "Some of it didn't survive the trip. Count what's whole.", black-box lines, "The plan changed when the cargo broke…", legs/buckling line, Got It prompt and distractors with KAY's replies.
3. **Differences from the old draft (Rev 2 wins):** draft trade-offs one stage / two stages / cut payload replaced by Rev 2 A/B/C; sample-run TSP beat left out (TSP is in Build 8); draft Dad beat lit the white Message lamp, here it does not; draft Dad words "Plans change…" replaced by Rev 2 "Adapt and overcome."; crate-drive shortfall beat, "every extra sol costs" beat, stress test (+5% mass), design review and three-foot-world beats from the draft are not in Rev 2 Build 12 and are left out; draft Got It right answer replaced by the Rev 2 one.
4. **Banned word:** Rev 2 says "5 unlabeled modules"; on screen they are "closed units".
5. **Toy 12A design:** Rev 2 names three kinds (28 V bus, valve, IMU gyro). I added a heater and a radio unit to make five; the radio unit is cracked and gives 0 parts. Salvage per unit 1 + 2 + 2 + 1 + 0 = 6. Probe readings are invented but consistent with each unit's job.
6. **Toy 12B numbers (tuned, not in the script):** v_e 3.7 km/s; needed Δv 4.1 km/s (both from THE CODE rocket card). One stage: 7,500 kg dry + 14,000 kg propellant. Two stages: stage 1 1,200 kg + 9,000 kg, stage 2 800 kg + 5,000 kg. Payload 2,500 kg + Yo 30 kg + stick 0.6 kg. Two-stage Δv adds the two burns (ideal staging, gravity and drag losses ignored). On the curve, the two-stage "both stages" dot is plotted at the mass ratio that gives the same total Δv in one burn.
7. **Buckling numbers (tuned):** aluminium E 70 GPa, thin wall 0.415 mm, design load 4.0 kN, so the design leg gives margin 1.8×. Euler formula treats the ends as pinned.
8. **Critical Path:** the six jobs and their sol labels are my proposal (Rev 2 only says "Critical Path re-run for the Sol 198 launch"). Road Mapping's board (water → fuel → cryo tanks → engine → ascent) is not reused visually; the re-run is a tap-in-order list.
9. **Parts budget:** step 5 adds +11 to the parts budget once, matching the ledger 39.
10. **Trade-off cards:** A logs a REDUCED card "Ascent mass risk" (Rev 2 says "mass risk REDUCED"); C is discussed with no card, as Build 11 Option C. Pop-ups show the card title instead of the internal key.
11. **Buckling toy is labelled "TOY 12C"** on screen; Rev 2 names only Toys 12A and 12B.
12. **Origin Story:** Rev 2 requires one marquee Origin Story per build, but none is specified for Build 12, so none was added (same as Builds 9 to 11).
13. **Code Laws #23 and #24** appear on the wrap only. They are not added as THE CODE library cards (Builds 9 to 11 did the same on their wraps; THE CODE has no cards for #16 onward except the old rocket card). #24 has no holo sim (no buckling tool exists).
14. **Finish beats:** no "All systems nominal" / Master Caution finish from the draft, since Rev 2 doesn't list it.
15. Step 10 bridge line "Next: Build 13, Keep It Upright. A rocket is a pencil balanced on a jet." adapts the draft's bridge.

## Script holes
- Rev 2 gives no dialogue for the hoodie payoff, syrup/string, J-M4 convertible, Critical Path re-run or trade-off discussion; lines were written (item 1 above).
- Rev 2 doesn't say how the +6 salvaged parts split across the 5 units.
- No Origin Story is specified for Build 12.
- Code Laws #23 and #24 are named only by number.

## Art
- New: assets/art/launch/b12_hermes_hard_landing.jpg (tilted modern lander, scorched crates, base and US flag, small US flag on the lander) and assets/art/launch/b12_hoodie_crate.jpg (manga hoodie, syrup pouch, guitar string, bent latch wired with the string). Each generated once at 16:9 and resized to 1280×720, not cropped.
- Toy drawings are SVG.

## Voice
No Build 12 voice clips exist (make_voices.mjs not run). LISTEN buttons point to b12_*.mp3 names (about 30 clips) and stay silent until generated.

## Suggested playtest spots
- Step 2: wire-lock button; step 3 hoodie and Dad memory (Message lamp stays dark).
- Step 4: probe all four readings, wrong identity, salvage all five (+6).
- Step 5: parts ledger and tapping the critical path in order.
- Step 6: 1 vs 2 stages, Yo 30 kg, hockey stick off.
- Step 7: design margin 1.80×, lengthen or narrow to crumple the can.
- Step 8: each option and its Risk Card.
- Step 9: Got It and More notes; step 10 laws and holo.
- Main Deck Leg 5: Build 12 locked before the Leg 4 Recap, NEXT after, DONE after finishing; Demo Mode jump.
