# Get Home morning report · v19.0 · Wednesday Dec 23, 2026

[Get Home](https://albucur.github.io/get-home/) (`BUILD 0.19.0 · v19.0`) is live. All six Main Deck drawers, all 20 interactive split Blueprints, all 23 illustrated Origin Stories, all 32 Evening Stream YouTube links, all 102 Kay’s Lost Memories entries, and all 37 Units Glossary entries open cleanly with zero page errors, zero console errors, and zero broken images. Weekly usage was checked at publish and remained well under your 90% overnight cap.

The overnight v19.0 Main Deck Drawers Backfill finished every milestone across Phases 1 to 4 in strict 1 → 2 → 3 → 4 order from Build 3 onward: **1,021/1,021 automated Playwright viewport checks passed (0 failures)** across Milestones 1 to 6 and the final 3-viewport regression (48 in Phase 1, 74 in Phase 2A, 147 in Phase 2B, 313 in Phase 3A, 255 in Phase 3B Part 1, 97 in Phase 3B Part 2, and 87 in the final Phase 4 + full-app regression across 1180×682, 1180×820, and 1611×962), plus a live production smoke check. The two most recent published backups are kept.

Every item that needs your call has a tag, so you can reply by tag (for example, "A3 ok, O2 ok, Q2 approve contact sheet, R7 swap video 2"). Both this report and the 9-page Origin Stories Art Contact Sheet (63 panels) are attached as PDFs.

## What shipped since v18.2

- **Phase 1 — Drawer Bug Fixes, Complete Code Laws, Live Descent Log Arc & Units Glossary:** Fixed all 9 audit bugs (`rocket` Build 11 and `ellipse` Reference unlocks, 9 missing topic strings that hid 11 laws under topic filters, Build 4 missing from build filter order, Build 5 `undefined` badges on `b5_invsq`/`b5_loop`, `d_beam` re-tagged from Build 9 to Build 10, `b8_dad_ahead` Dad note trigger). Wired Leg 5 Code Laws #23 to #30 plus 3 Interlude Laws (Medical, Human Factors, KAY Hatch) into **THE CODE** (**37/37 laws**, 100% complete). Upgraded KAY’s stuck Descent Log placeholders into a live **5-beat progressive decryption arc** across Legs 1 to 5 plus a 3rd fragment for KAY Hatch’s 10× scale fault. Exposed 11 previously hidden units and added 9 Leg 3 to 5 units in the **Units Glossary** (**37/37 visible units**).
- **Phase 2A & 2B — 15 New Interactive Split Blueprints (20/20 Complete):** Built 7 new interactive Live Drawings for Legs 2 to 3 + Human Factors and 8 for Legs 4 to 5 + KAY Hatch, bringing **BLUEPRINTS** from 5 to **20/20**. Every new Blueprint uses the `.bp-split` layout showing the actual physical part/device cutaway right alongside the live interactive schematic, with a shared Prev/Next navigation bar at the bottom and unclipped controls across all three viewports.
- **Phase 3A & 3B — 18 New Illustrated Origin Stories (23/23 Complete, 63 Panels):** Wrote and illustrated 18 multi-panel Origin Stories covering every Build from 3 to 16, Medical Interlude, Human Factors Interlude, KAY Hatch Interlude, and the Build 16 **Nostos Bonus** (fulfilling the wrap-screen promise), bringing **ORIGIN STORIES** from 5 to **23/23** and adding **54 verified historical sources** to Kay’s Lost Memories. Regenerated two historical panels caught during review: the 1935 Boeing Model 299 as an authentic taildragger, and 1973 Skylab with its golden Mylar parasol draped flat/parallel over the workshop cylinder.
- **Phase 4 — 28 Curated, Verified Evening Streams (Builds 3 to 16, Option A):** Curated and live-verified via YouTube oEmbed (HTTP 200) **28 real, family-friendly YouTube videos** (2 per Build for Builds 3 to 16), wired onto every Build 3 to 16 wrap screen reusing each Build’s exit art panel, and connected into **KAY’S LOST MEMORIES** (**102/102 entries**: 67 historical story sources + 32 Evening Stream videos across Builds 1 to 16 + 3 live Descent Log fragments), with selective per-build unlocking and full Demo Mode parity.

## A. Carried forward from Saturday's v13.5 report

- **A1. Build 3 State Machine:** in the pop-up, `STORM` keeps the grow lights on, but the card text says the storm sheds them. Which should it be?
- **A2. Hermes wording:** the script's line says the fast ship "shaves six sols", but Sol 162 versus Sol 176 is 14 sols. Keep the script's wording or fix it to 14?
- **A3. Build 7 pop-up IDs:** Options A and C show `R-06-NONE` and `R-06-KESTREL` instead of a real risk number. OK to clean those labels up?
- **A4. Art touch-ups:** `hm_resupply_landing.jpg` has no US flag yet, and in `b6_yo_jumper.jpg` Yo's hand on the jumper clip is bare rather than gloved. Want these edited?
- **A5. Build 3 flow:** it still needs checking against the script version you intended.
- **A6. v13.5 wording:** the R-05 label, the Leg 2 and Leg 3 recap text written in Leg 1's style, and the Leg 3 footer wording.

## B. Carried forward from Sunday's v15.0 report (Builds 9 and 10)

- **B1. Build 9 Tank Lab:** split across steps 2 and 3, and step 3 uses three tabs so all 8 controls fit.
- **B2. Build 9 numbers:** working pressure 200 kPa, proof 300 kPa, relief 500 kPa, tank radius 1.5 m, factor of safety 1.5.
- **B3. Build 9 Hermes spares:** they count as mitigation only if R-01 is already REDUCED, because the Hermes manifest has no panel-spares tag.
- **B4. Build 9 digging panel:** reuses the Build 5 digging dialogue and art.
- **B5. Build 9 R-04:** the WORSE card text is mine.
- **B6. Build 10 toys:** split across steps 2, 3 and 4.
- **B7. Build 10 step 4:** I added a "DRY RUN THE SEQUENCE" button, because the script doesn't say how the dry run starts.
- **B8. Build 10 step 5:** I added the manual ABORT and sensor-spike buttons.
- **B9. Build 10 step 3:** once the alarm sounds, the Toy 10B controls move above the story so all four show without scrolling.
- **B10. Engine Bench numbers:** chamber 10 to 100 bar, throat 50 to 120 mm, bell ratio 10 to 800. The plume counts as matched when exit pressure ÷ ambient is 0.8 to 1.25.
- **B11. Resonance numbers:** the bare frame rings at 42 Hz, and two braces plus the I-beam at full stiffness reach 78 Hz.
- **B12. Build 10 Option C pop-up:** shows "FILM-COOLED THROAT", because the script gives that card no R-number.
- **B13. Test limit:** the Build 10 Got It note keeps the script's 149-character wording, so one test allows up to 150 characters for that note only. Build 12's 136-character Got It note got the same treatment.
- **B14. Minor leftovers:** on Build 9 step 4, the BACK button label wraps onto two lines. On Build 9, reloading step 5 while the digging panel is open closes the panel and returns to the pay choice, before anything is charged.

(The Build 11 choices from v16.0 were approved by you on Dec 20, so they aren't repeated here.)

## C. v16.1 patch items

- **C1. SVG labels under 16px:** left small because raising them pushes the text outside its drawing. Build 9 step 3 relief valve (about 10 to 12px); Build 7 step 2 "VENTING +5 CO₂" and the mass-conserved label; Build 4 step 2 "P1: 6°C" and "3 HEAT PATHS"; Build 6 step 2 "WORK = 36,000 J" and the winch gears; Build 6 step 4 "2:1 WATER ELECTROLYSIS CELL"; Build 9 step 4 "FROST CAMERA: NOT CHECKED"; Tool Bench rocket labels. How do you want these handled: redraw the drawings larger, or accept them?
- **C2. Build 3 step 3 instruction:** stays 13px at 1180×682, because at 16px it overlaps the version string.
- **C3. THE CODE list-card formulas:** stay 10.8 to 15.3px, because at 16px several cards and formulas no longer fit.
- **C4. KaTeX subscripts and superscripts:** keep their natural smaller size.
- **C5. Top-left kicker:** cut off with "…" on several Build 1 and Build 2 steps at 1180×820.
- **C6. Lost Memories count:** "0 of 19 recovered" is cut off in the drawer at 1180×820 since the drawer labels went to 16px.
- **C7. Old test failures:** Build 9 step 3 Tank Lab controls (3 checks) and the Build 11 step 10 cavitation line (1 check) were already failing on v16.0 and weren't redesigned.
- **C8. Recap scroll arrow:** the shared ▲ scroll-up arrow on recap screens renders at 14px, on every recap.

## D. Build 12, Every Gram Counts

- **D1. New dialogue:** Rev 2 gives only bullets for most beats, so I wrote lines for the step 1 opening, the cargo check, syrup and guitar string, the hoodie, the tally, the convertible joke, the buckling can and KAY presenting the trade-off.
- **D2. Old draft beats left out:** where Rev 2 differs from the old draft, Rev 2 wins. Left out: the sample-run TSP beat, the crate-drive shortfall, "every extra sol costs", the +5% stress test, design review, three-foot world, and the draft's "All systems nominal" finish. The draft Dad beat lit the white Message lamp; here it doesn't.
- **D3. Banned word:** Rev 2 says "5 unlabeled modules"; on screen they are "closed units".
- **D4. Toy 12A units:** Rev 2 names three kinds (28 V bus, valve, IMU gyro). I added a heater and a radio unit to make five; the radio is cracked and gives 0 parts. Salvage 1 + 2 + 2 + 1 + 0 = 6. Probe readings are invented but consistent.
- **D5. Toy 12B numbers:** v_e 3.7 km/s, needed Δv 4.1 km/s; one stage about 3.23 km/s, two stages about 5.85 km/s. Gravity and drag losses ignored.
- **D6. Buckling numbers:** aluminium E 70 GPa, wall 0.415 mm, load 4.0 kN, design leg margin 1.80×. The toy is labelled "TOY 12C", though Rev 2 names only 12A and 12B.
- **D7. Critical Path:** the six jobs and their sol labels are my proposal, shown as a tap-in-order list.
- **D8. Trade-off cards:** A logs "Ascent mass risk" REDUCED; C is discussed with no card.
- **D9. Step 1 caption:** the art caption repeats the fact line (3 km, tilted 12°). Remove it?
- **D10. Origin Story:** Rev 2 asks for one per build, but none is specified for Builds 12 to 16, so none was added (same as Builds 9 to 11).
- **D11. Code Laws #23 onward:** shown on the wrap only, not as THE CODE library cards, as in Builds 9 to 11. Their names are my wording.

## E. Build 13, Keep It Upright

- **E1. New dialogue:** lines written for the test hop opening, the windup explanation, the scheduler trace and KAY presenting the trade-off. Yo's step 3 line is new.
- **E2. ADA on step 6:** my addition; Rev 2 doesn't name who explains the scheduler.
- **E3. Toy 13A model:** inverted-pendulum tilt with toy-unit gains, starting 10° off, falling past 45°.
- **E4. Step 3 start:** starts at K_p 8, K_d 2 when step 2's settings are weaker, so the windup and anti-windup runs can be compared.
- **E5. Voting and aliasing:** the lying gyro reads 45°, the vote is the median; ghost frequency = |f_wobble − k · f_sample|.
- **E6. R-12:** number assumed for "Single/dual-sensor guidance vulnerability".
- **E7. Step 6 art:** reuses the test-hop art, since the scheduler beat has none of its own.
- **E8. Old draft:** Rev 2 replaced the draft's Dad line, trade-off options and scheduler choice; thrust split, Fermi light-delay, stories and three-foot world left out.

## F. Build 14, Climb to Orbit

- **F1. Ellipse, no circularizing burn:** the typed reference run ends at apoapsis 300.2 km and periapsis 86.1 km, shown as an ellipse. Neither script mentions a burn to raise the low point. Is that right?
- **F2. Phase error:** measured at apoapsis against a meeting point set so the reference run reads 0.30 km.
- **F3. Catch-up time:** at a 250 km chase orbit, closing a 30° gap takes about 922 min (about 8 laps). Physically right, but long for a toy. OK, or should the chase orbit start lower?
- **F4. Weak and strong engine days:** apoapsis stays near 300 km, but the phase error grows to about 120 km and 133 km.
- **F5. Cannon height:** Toy 14A launches from 100 km, so circular speed reads 3.50 km/s (Rev 2's "≈ 3.4 km/s" is for a low orbit).
- **F6. Ascent model:** 75,000 kg start, 9,000 kg end, 360,000 N thrust, exhaust 3.6 km/s; pitch vertical below 10 km, turning horizontal by 95 km.
- **F7. Argo propellant lever:** shown after commit as the chosen option's effect; B and C name the climb rather than a propellant amount.
- **F8. R-13 and R-14:** numbers assumed.
- **F9. New dialogue:** step 1, the J-O4 joke, the footrace, and KAY presenting the three ways up.
- **F10. Step 4:** footrace controls placed above the dialogue so they need no scrolling.

## G. Build 15, Go / No-Go

- **G1. No parts cost:** Rev 2 gives no parts figure, so none are charged.
- **G2. Sensor readings:** sensors #1 and #2 shown as −18 °C and −19 °C; the safe line "SEAL SAFE ABOVE −20 °C" is assumed.
- **G3. Purge curve:** assumed shape, reaching −19.7 °C at 12 minutes.
- **G4. New dialogue:** most Build 15 lines, and the one-line explanations under Avi's five steps, were written.
- **G5. Board values:** MASS shows the Build 12 plan letter, FUEL the Build 14 plan letter, POWER shows NOMINAL.
- **G6. R-13:** appears in Risk Review #3 only when Build 14 chose A.
- **G7. Got It split:** Build 15 keeps "Verify every anomaly with independent data, and multiply independent backups in a fault tree." The energy part went to Build 16.
- **G8. Who makes the call:** the old draft has Avi call it; Rev 2 gives the player the buttons. Built as the player's call.
- **G9. SOLS tile:** relabelled "N SOLS USED". The counter does advance in normal play (4 after Build 1 design A), but it counts sols spent on choices, not the story calendar, while the tile says "Sols used since landing, counted against the Sol 198 launch." The same counter feeds TOTAL SOLS on the Build 16 final score. Keep it, or change the wording?

## H. Build 16, All the Way Home

- **H1. Leg 5 Recap text (all new):** no Leg 5 Recap text was scripted. The full text:
  - Avi: "Leg 5 was about getting off Mars and all the way home. We counted every gram, kept the ship upright on the way up, climbed to orbit, checked every reading before launch, and flew from Mars orbit back to Earth."
  - Avi: "Unknown hardware can be probed like a black box, staging beats the exponential rocket equation, and wide columns resist buckling. Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor. Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions. Every anomaly is checked with independent data, and independent backups multiply in a fault tree. In orbit, to catch something ahead, we drop lower to go faster, and arriving fast at Earth, we slow down with the engine or with the air."
  - Avi: "Leg 5 is done. We are home."
  - Quick check 1: "To catch a ship ahead of you on the same orbit, what do you do?" Right answer: "Drop to a lower orbit, which has a shorter lap, so you gain on it" (position 2).
  - Quick check 2: "Before launch, one sensor reads a strange value. What do we do?" Right answer: "Check it against independent sensors and other data before deciding" (position 3).
  - The recap board labels Dad sayings "GOT IT", as all recaps do.
- **H2. Toy 16B and the script:** the script says "a faster spin is harder to stop, which is why undocking was the wrong move." The toy keeps the physics honest: after undocking, the lighter ship spins faster, but the same counter-thrusters also slow it sooner because it is lighter. Should a line explain this?
- **H3. Rendezvous toys:** as first built, Toys 16A and 16D couldn't dock, so I set the time slider to 10 laps, starting gaps 12° and 10°, docking within 150 km, and gave 16D more propellant. Docking by hand: 328 min on Mars, 453 min at Earth.
- **H4. Toy 16C mass:** engine braking couldn't capture with a 60,000 kg ship, so the ship mass is 20,000 kg. Exhaust 3.6 km/s, arrival excess 3.0 km/s.
- **H5. Spin toy values:** start 12 deg/s, counter-thrusters 2.4 deg/s², inertia ratio 3.
- **H6. Closing line (Q5):** "Home.", neutral, not a Mom line. Which do you want?
- **H7. Nostos bonus (Q24):** placed on step 12 under the closing line, with the Rev 2 wording "NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY".
- **H8. Who was awake (Q25):** the step 9 waking lines are neutral ("The transfer pods open. The sleepers are waking up.") and don't say who was awake at landing.
- **H9. New lines:** the step 5 KAY line "Work the problem, one step at a time. That is what Dad always said.", and the step 9 welcome lines, built from the Rev 2 summaries of the pizza and airlock lines.
- **H10. Replay:** lists the saved choices for Builds 1 and 5 to 15; builds without a saved choice show "No choice saved".
- **H11. Fifth Leg 5 row:** Build 16 is the fifth row of Leg 5, with the Leg 5 Recap after it, as approved.

## I. Voices and version label

- **I2. Version label:** v16.1 was only a staging patch, so the release after v16.0 is labelled v17.0.

- **I1. Leg 5 voices:** no voice clips exist yet for Builds 12 to 16 or the Leg 5 Recap, so their LISTEN buttons stay silent. I didn't run the voice generator. Want me to generate them?

---

# New v18.0 Review Items (J1 to N3)

## J. Leg 5 Canonical Art & Build 16 Hero Switchers

- **J1. Hero art switchers on Steps 1, 6, 7, 8, and 9:** To display all 16 Build 16 panels at full hero size without shrinking any toy SVG or pushing controls below scroll, Steps 1 (`CLIMB` | `STAGE SEPARATION`), 6 (`TRANSIT MAP` | `MARS DEPARTURE`), 7 (`TRAJECTORY` | `CONE SEPARATION` | `AEROBRAKING`), 8 (`RENDEZVOUS` | `ASTRA X FERRY` | `DOCKED`), and 9 (`PODS WAKING` | `EXTERIOR RE-ENTRY` | `CABIN RE-ENTRY` | `SEAT 3: KAY?!`) use a clean tab row under the left hero frame. Want to keep these tabs or split any of them into standalone steps?
- **J2. Spin-recovery panel (`b16_spin_recovery.jpg`):** Placed as the hero panel on Build 16 Step 5 (Dad memory beat, "COUNTER-THRUSTERS FIRING · SPIN STOPPED"), replacing the duplicate docked panel. OK?
- **J3. Character art consistency in new panels:** `b16_starship_interior_reentry.jpg`, `b16_starship_interior_kay.jpg`, and the Leg 3/4 interlude panels were generated directly from the repo's canonical Avi (`ada_*.jpg`), Yo (`yohan_*.jpg`), and KAY (`kt02_dry_smirk.jpg`) portraits. Please verify you like Avi's look across all new interior/interlude panels.

## K. Build 16 Starship Cabin Comedy Finale (New Dialogue for Review)

- **K1. Exact canonical day count (457 days):** Verified from Build 15 (`SOL 198`) and Build 16 (`259` days Hohmann transfer): `198 + 259 = 457`.
- **K2. Full new finale dialogue on Step 9 (inline for review):**
  - **AVI (Interior Frame 1 — `b16_starship_interior_reentry.jpg`):** "Boy, after 198 sols on Mars and 259 days in transit — 457 days of keeping everyone alive — it sure feels good to just be a passenger."
  - **KAY (Interior Frame 2 — `b16_starship_interior_kay.jpg`, buckled into Seat 3):** "Heavy is the head that wears the crown, Avi. You carried the mission; I merely kept the air breathable and the math honest."
  - **AVI:** "Wait — why are YOU here?! And why are you strapped into a five-point harness?!"
  - **AVI:** "Oh, don’t tell me — ‘crew morale.’ This simulation is really overdoing the whole pandering-to-the-user thing. I can’t wait to get back to my real video game."
  - **KAY (final word):** "Spoiler alert: that game doesn’t end when you beat the final boss, either."
  Approve as written, or want any phrasing tweaked?
- **K3. Placement of the Starship cabin finale:** Currently attached right after the pod-waking lines on Step 9 with the `CABIN RE-ENTRY` and `SEAT 3: KAY?!` hero tabs so all 12 Build 16 step numbers stay intact. Want to keep it on Step 9 or move it after Step 12 as a post-credits Step 13?

## L. Toy 16C Fixes & All-Builds Toy-Controls Viewport Audit

- **L1. Toy 16C visual tuning:** Atmosphere band is drawn as a soft radial gradient out to `TOP OF ATMOSPHERE` (120 km), with dip altitudes 75 to 120 km visibly dipping inside the glow and 300 km engine braking clearing cleanly above it. Captured orbits draw a true closed green ellipse with Earth at the upper focus; `NOT ENOUGH PROPELLANT` draws a coral escape/flyby curve (`SWINGS PAST (SHORT)`). OK?
- **L2. Four clipped toy-control screens fixed across 1180×682, 1180×820, and 1611×962:**
  - `b16/6` (Transit): moved `b16_departure.jpg` to left-column hero tab; placed Transit slider at top of right column (un-scrolled).
  - `b16/8` (Toy 16D LEO Rendezvous): moved `b16_starship_leo.jpg` and `b16_dock_starship.jpg` out of right column into left-column hero tabs; placed Toy 16D controls at top (un-scrolled).
  - `b13/2` (Toy 13A PID Lab): moved PID control box above Step 2 dialogue so `Kp`, `Kd`, and `RUN THE HOP` sit un-scrolled on all three viewports.
  - `b9/3` (Tank Lab): arranged Temperature/Wall Thickness and MLI/Cryocooler into the existing 2-column grid so `SHARED BULKHEAD`, `SUNLIGHT`, and `RUN 1.5× PROOF TEST` sit un-scrolled on all three viewports without shrinking the tank diagram or fonts.
  All 433 screen-viewport checks passed with 0 violations. OK with these four layouts?

## M. Leg 3 Interlude (*The Human Factor*, `#/hf/1..7`) & Leg 4 Interlude (*KAY, Open the Hatch*, `#/kh/1..7`)

- **M1. Leg 3 Interlude script & toys (`#/hf/1..7`):** Full 7-step flow implemented per spec — Cockpit Crunch tunnel-vision vignette (Step 2), Yo's near-miss catch + `VENT / STOP` (Step 3), Builds 3/5/7 Normalization of Deviance notes (Step 4), 4-slice interactive Swiss Cheese stack (Step 5), Challenge-and-Response checklist with Yo explicitly stating **"Use all available resources"** (Step 6), Human Factors Risk Card (`R-HF`) + scrambled Got It check (Step 7). Any dialogue or toy tweaks?
- **M2. Leg 4 Interlude script, Daisy Bell & Yo's Manga Gauge (`#/kh/1..7`):** Full 7-step flow implemented per spec — `101 kPa` brass dial vs. `10.1325000000 kPa` lockout + Day 1 98-vs-88 callback (Step 1), Yo's "unplug her?" + playable synthesized Web Audio **Daisy Bell** slowing down gently (Step 2), Inside KAY's Black Box probe with 2× Argue non-determinism, 94% confidence Manga-gauge hallucination, and raw sensor gross error (Step 3), precision-vs-accuracy explanation (Step 4), brass cross-check + Yo's hardware soft reset keeping life support live (Step 5), exit panel showing Yo's Manga gauge taped to the bulkhead beside the brass dial (Step 6), and Automation & AI Risks Card (`R-AI`, 4 core items) + scrambled Got It check (Step 7). Any dialogue or toy tweaks?
- **M3. Interlude unlock gating on Main Deck:** Both new interludes unlock right after their preceding build (`The Human Factor` after Build 7, `KAY, Open the Hatch` after Build 10, and both immediately in Demo Mode) and are highlighted as `NEXT`, while Builds 8 and 11 remain accessible once Builds 7 and 10 are done so existing progression saves aren't blocked. Prefer to keep them optional/recommended or make them mandatory gates before Builds 8 and 11?
- **M4. Main Deck Leg 2 Interlude label:** Used `INTERLUDE · The Fever` (matching `The Stowaway`, `The Human Factor`, and `KAY, Open the Hatch`). Confirm `The Fever` over `Call a Doctor`.

## N. Cross-Cutting v18.0 Notes

- **N1. Incremental TTS voice engine note:** 38 of 39 new v18.0 voice clips (`hf_*`, `kh_*`, `b16_fin_*`) rendered with the standard Edge neural cast (`Ava` for KAY, `Andrew` for Avi, `Ana` for Yo). One clip (`b16_fin_4`) hit Microsoft's rate limit during the batch and used local Kokoro-82M (`am_michael`) as a clean fallback so zero clips are silent. Want me to re-render `b16_fin_4` with `Andrew` once the rate limit clears?
- **N2. Earlier v17.0 Leg 5 voice clips (`I1`):** Builds 12 to 16 (other than the 5 new finale clips) and Leg 5 Recap still await your go-ahead on `I1` before generating full Leg 5 TTS.
- **N3. Version label:** Published cleanly as `BUILD 0.18.0 · v18.0`.

## O. Phase 1 · Code Laws, Descent Log Arc, Units Glossary & Bug Fixes

- **O1. Leg 5 & Interlude Code Laws (37/37 total):** Added Code Laws #23 to #30 (Builds 12 to 16) plus 3 Interlude Laws (*Structured Differential Diagnosis* for Medical, *Swiss Cheese & CRM* for Human Factors, and *Independent Physical Cross-Check* for KAY Hatch) to **THE CODE**, along with 10 single-word topic filters so no law is ever hidden.
- **O2. New Descent Log 5-beat progressive decryption copy (review inline):** The two formerly static corrupted placeholders now decrypt progressively across play, joined by a 3rd fragment for KAY Hatch’s 10× scale fault:
  - **Fragment 1 — Descent log · fragment 1 · Wave-Off Telemetry:** Initial note: *Corrupted during the landing. KAY cannot read this telemetry block yet.*
    - **After `b5` (PARTIAL):** *Partial recovery after Build 5 Earth link: landing acknowledgement reached Earth 17 minutes before the hab log says it was sent.* — `DESCENT LOG · T-00:0░:42 · ACK_EARTH −17m OFFSET · ▒▓░ WAVE-OFF ░▒▓`
    - **After `b9` (PARTIAL):** *Further parity blocks recovered via Ada’s backup clock (Build 9): two clocks disagree by 17 min 14 s; wave-off telemetry header legible.* — `DESCENT LOG · T-00:02:42 · RADAR WAVE-OFF HOLD · BACKUP CLOCK +17m14s · ░▒ SIG_LOCK`
    - **After `b15` (RECOVERED):** *RECOVERED (Build 15 pre-launch audit) · Full wave-off telemetry block decoded.* — “DESCENT LOG T-00:02:42 — Landing radar triggered a brief wave-off and clock-sync hold before touchdown. Ada’s backup core reconciles the 17-minute Earth-link timestamp offset cleanly.”
  - **Fragment 2 — Descent log · fragment 2 · Voice Line:** Initial note: *A voice line, mostly lost. KAY cannot make out who is speaking.*
    - **After `b13` (PARTIAL):** *Partial recovery after flushing COMM_RELAY_SLOT_09 (Build 13): queued deorbit reply legible, speaker signature still scrambled.* — `COMM_RELAY_SLOT_09 · “░▒ NOTED. PROCEED. ▒▓” · SIG: ▓░▒▓░`
    - **After `b15` (RECOVERED):** *RECOVERED (Build 15 pre-launch audit) · Flight Director signature repaired.* — “COMM_RELAY_SLOT_09 — Flight Director sign-off: “Noted. Proceed.” A rubber-stamped clearance that brushed past a yellow sensor flag — the exact reason KAY insists: “Do not write noted.””
  - **Fragment 3 — Descent log · fragment 3 · Scale-Fault Core Dump:** Initial note: *Corrupted pressure-bus register from the Leg 4 corridor hatch lockout. Recovers after the KAY Hatch hardware reset.*
    - **After `kh` (RECOVERED):** *RECOVERED (KAY Hatch Interlude) · Hardware Soft Reset cleared the 10× decimal-shift fault.* — “ADC_SCALE_REG CORE DUMP — A 10× decimal shift turned 101.325 kPa into 10.1325 kPa, convincing KAY the corridor was near vacuum. Reading the physical brass gauge (101 kPa) proved the corridor safe and justified the hardware soft reset.”
- **O3. Units Glossary expansion (37/37 visible):** Unhid 11 defined units (`A`, `Ω`, `Wh`, `kWh`, `dB`, `AU`, etc.) and added 9 Leg 3 to 5 physics units (`m/s`, `km/s`, `m/s²`, `g`, `K`, `Hz`, `mol`, `bar`, `L/min`).
- **O4. Drawer & unlock bug fixes:** Fixed `rocket` (Build 11) and `ellipse` (Reference) unlock flags, Build 4 filter ordering, Build 5 `b5_invsq`/`b5_loop` badges, `d_beam` Build 10 re-tagging, and `b8_dad_ahead` note filing.

## P. Phase 2 · 15 New Interactive Split Blueprints (20/20 Total)

- **P1. Hardware-alongside-schematic layout (`.bp-split`):** All 15 new Blueprints (7 across Legs 2 to 3 + Human Factors; 8 across Legs 4 to 5 + KAY Hatch) pair a labeled physical hardware cutaway on the left with the interactive live schematic on the right, per your rule that Blueprints always show the actual part/device alongside the schematic.
- **P2. Prev/Next bottom drawer navigation:** Added Prev/Next navigation buttons inside the Blueprints viewer so players can step cleanly through all 20 drawings without bouncing back to the grid.
- **P3. Original 5 Build 1 to 2 Blueprints:** Left intact for now so all 20 drawings work cleanly; let us know if you want those earliest 5 retrofitted with side-by-side physical hardware panels in a later polish pass.

## Q. Phase 3 · 18 New Illustrated Origin Stories (23/23 Total) & Art Contact Sheet

- **Q1. Complete 18-story slate (63 panels, 54 new Kay’s Lost Memories sources):**
  1. **BUILD 03 · LIGHTS ON:** *Opportunity: "My battery is low and it's getting dark"* (4 panels)
  2. **BUILD 04 · DON'T FREEZE:** *Skylab's emergency parasol (and desert ice)* (3 panels)
  3. **BUILD 05 · PHONE HOME:** *Venera 7: the whisper found on tape weeks later* (4 panels)
  4. **BUILD 06 · FIND WATER:** *Lavoisier and MOXIE: splitting molecules on two worlds* (3 panels)
  5. **BUILD 07 · FUEL FACTORY:** *Paul Sabatier's nickel tube and living off the Martian sky* (3 panels)
  6. **INTERLUDE · MEDICAL:** *Dr. Leonid Rogozov: diagnosing yourself at the end of the world* (3 panels)
  7. **INTERLUDE · HUMAN FACTORS:** *The bomber crash that invented the checklist* (4 panels)
  8. **BUILD 08 · ROVER BRAIN:** *Dijkstra's twenty-minute coffee-shop algorithm* (3 panels)
  9. **BUILD 09 · COLD STORAGE:** *Constance Tipper and the ships that snapped at the dock* (4 panels)
  10. **BUILD 10 · LIGHT THE FIRE:** *Robert Goddard and the 49-year apology* (4 panels)
  11. **INTERLUDE · KAY HATCH:** *IBM 7094's 'Daisy Bell' and the danger of trusting one sensor* (4 panels)
  12. **BUILD 11 · FEED THE BEAST:** *Turbinia: the fastest ship, beaten by bubbles* (3 panels)
  13. **BUILD 12 · EVERY GRAM COUNTS:** *Moon Landers Had No Seats* (3 panels)
  14. **BUILD 13 · KEEP IT UPRIGHT:** *Minorsky's Helmsmen & Apollo 11's 1202 Alarm* (4 panels)
  15. **BUILD 14 · CLIMB TO ORBIT:** *Gemini 4: Chasing a Rocket Stage and Losing* (3 panels)
  16. **BUILD 15 · GO / NO-GO:** *Challenger: The Cold Everyone Knew About* (4 panels)
  17. **BUILD 16 · ALL THE WAY HOME:** *Walter Hohmann's 1925 Orbit & Mars Aerobraking* (4 panels)
  18. **BUILD 16 · NOSTOS BONUS:** *Nostos: Why We Named the Mission After a Homecoming* (3 panels)
- **Q2. 9-page Origin Stories Art Contact Sheet PDF:** Attached alongside this report (`origin-stories-art-contact-sheet-v19.0.pdf`) showing all 63 panels grouped by Build and Story. Reply by story/panel (for example, "Q2 #6 P2 tweak…") for any panel you want regenerated.
- **Q3. Historical accuracy fixes already applied:** Regenerated **#7 P1** (*Boeing Model 299*) as an authentic 1935 taildragger sitting nose-high on conventional landing gear, and **#2 P1** (*Skylab*) with the golden Mylar parasol draped flat/parallel over the damaged workshop cylinder. Both are marked `UPDATED` on the contact sheet.
- **Q4. Build 16 Nostos Bonus fulfilled:** Added the dedicated *Mission Nostos — The Engineering Behind Getting Home* bonus Origin Story, resolving the dangling wrap-screen promise from v18.2.

## R. Phase 4 · 28 Curated YouTube Evening Streams (Builds 3 to 16, Option A)

Every link below was live-verified against YouTube oEmbed (HTTP 200) on Dec 23, 2026 and reuses each Build’s existing exit art panel on its wrap screen. Reply by tag (for example, "R9 swap video 2") to replace any pick:

- **R1. Build 3 (SOL 3 · NIGHT):**
  1. *How Does a Radioisotope Thermoelectric Generator Work? The Seebeck Effect* — **JPLraw**
  2. *Spacecraft Power* — **NASA Jet Propulsion Laboratory**
- **R2. Build 4 (SOL 4 · NIGHT):**
  1. *Spaceships Are Not Covered In Gold Foil — Multi-Layer Insulation* — **Scott Manley**
  2. *STEMonstrations: Thermal Energy Transfer* — **Learn With NASA**
- **R3. Build 5 (SOL 5 · NIGHT):**
  1. *How Do We Communicate with Faraway Spacecraft?* — **NASA Video**
  2. *Where in the World is the DSN? NASA’s Deep Space Network* — **NASA Video**
- **R4. Build 6 (SOL 6 · NIGHT):**
  1. *The Drill We Sent to Mars — Smarter Every Day 143* — **SmarterEveryDay**
  2. *Why Snatch Blocks Are Awesome (How Pulleys Work)* — **SmarterEveryDay**
- **R5. Build 7 (SOL 7 · NIGHT):**
  1. *This Reaction Could Let Us Live on Mars* — **SciShow Space**
  2. *Why SpaceX Is Using a New Fuel* — **Real Engineering**
- **R6. Build 8 (SOL 8 · NIGHT):**
  1. *How Perseverance Learned to ‘Self-Locate’ on Mars* — **NASA Jet Propulsion Laboratory**
  2. *Visualizing Perseverance’s AI-Planned Drive on Mars* — **JPLraw**
- **R7. Build 9 (SOL 9 · NIGHT):**
  1. *Keeping Fuel Cryogenic for a Mission to Mars* — **Roadster Tracker · Ben Pearson**
  2. *Why Is It So Difficult to Store Rocket Fuel in Space?* — **Space Beetle**
- **R8. Build 10 (SOL 10 · NIGHT):**
  1. *Space — You Know Rocket Nozzles* — **Eager Space**
  2. *Rocket Engine Cycles: How Do You Power a Rocket Engine?* — **Everyday Astronaut**
- **R9. Build 11 (SOL 11 · NIGHT):**
  1. *How NASA Reinvented the Rocket Engine* — **Real Engineering**
  2. *What Is Cavitation?* — **Practical Engineering**
- **R10. Build 12 (SOL 12 · NIGHT):**
  1. *The Tyranny of the Rocket Equation (Don Pettit)* — **TEDx Talks**
  2. *The Care and Feeding of the Rocket Equation* — **Eager Space**
- **R11. Build 13 (SOL 13 · NIGHT):**
  1. *How to Thrust Vector Control & How a PID Controller Works* — **Orion Aerospace**
  2. *Thrust Vector Control — Series E Hold Down* — **BPS.space**
- **R12. Build 14 (SOL 14 · NIGHT):**
  1. *Why Do Rockets Fly Sideways to Reach Space?* — **Visual Why**
  2. *Gravity Turn Rocket Trajectories Explained* — **Alfonso Gonzalez · Astrodynamics**
- **R13. Build 15 (SOL 15 · NIGHT):**
  1. *SpaceX Pad Abort Go/No-Go Poll* — **NASA Kennedy Space Center**
  2. *Apollo 11 Landing — Go/No-Go, 1201 Alarm* — **Apollo Flight Journal**
- **R14. Build 16 (SOL 16 · HOME):**
  1. *Determination of Space Flight Trajectory — Hohmann Transfer* — **iMooX**
  2. *SpaceX Starship Re-Enters Earth’s Atmosphere (Flight 4)* — **VideoFromSpace**

## S. Cross-cutting items

- **S1. Version label:** Published cleanly as `BUILD 0.19.0 · v19.0`.
- **S2. Next queued priority:** Now that the Main Deck drawers backfill is 100% complete, the **Builds 3 to 16 mid-build & exit thin-art backfill** (ensuring every build has opening + mid-build action + exit art at minimum) is queued next whenever you give the green light.

## Suggested playtest spots

- **Main Deck drawers (Demo Mode ON):** Open **THE CODE** (verify 37/37 laws and click through all 10 topic filters), **BLUEPRINTS** (step through all 20 drawings with Prev/Next and confirm hardware cutaways sit beside live schematics), **ORIGIN STORIES** (verify all 23 stories including the Build 16 Nostos Bonus load with crisp multi-panel art), and **LOST MEMORIES** (verify 102/102 recovered entries, including all 3 decrypted Descent Log fragments).
- **Selective unlock & progressive Descent Log (Demo Mode OFF):** Complete or toggle a single build (for example Build 6) and confirm only Build 6’s 2 Evening Stream videos and story sources unlock in **LOST MEMORIES**, while later builds remain locked and Descent Log fragments step progressively from `CORRUPTED` → `PARTIAL` → `RECOVERED`.
- **Builds 3 to 16 wrap screens:** Jump to sample wrap screens (for example Build 3 Step 7, Build 7 Step 6, Build 11 Step 10, Build 16 Step 12) and verify the **EVENING STREAM** card renders with reused exit art and two clickable YouTube links without clipping or horizontal overflow.
- **Target viewports:** Spot-check across iPad Safari full screen (1180×682), iPad landscape (1180×820), and desktop (1611×962).
