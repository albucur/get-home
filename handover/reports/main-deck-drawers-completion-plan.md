# Get Home v18.2 — Main Deck Drawers Audit & Independent Completion Plan

**Date:** December 22, 2026 (ET)  
**Baseline Audited:** Get Home `v18.2` (`/workspace/get-home/app`, read-only audit — zero game files modified)  
**Scope:** Exhaustive verification of all six Main Deck drawers plus Units Glossary, Evening Streams, Math Pop-ups, and unlock triggers across Intro, Builds 1 to 16, and all Interludes.

---

## Executive Summary & Audit Verdict

Your status summary of `v18.2` was **spot-on for 5 of the 6 Main Deck drawers**, and our exhaustive codebase audit uncovered **1 important correction** plus **9 concrete wiring bugs and dangling promises** in the live code:

1. **Origin Stories (`data/stories.js`):** **Confirmed.** Only 5 stories exist — all in Builds 1 to 2 (`comet`, `tea-leaves`, `apollo13`, `bios3`, `biosphere2`). Builds 3 to 16 and all Interludes have **zero**. In addition, Build 16's wrap screen (`b16-data.js`) announces *"NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY"*, yet no Nostos Bonus story exists in `GH_STORIES`.
2. **Kay's Lost Memories (`kit/deck.js` + `data/deck.js`):** **Confirmed.** Dynamically harvests 13 sources from the 5 Origin Stories (Builds 1 to 2), 4 YouTube links from Builds 1 to 2 Evening Stream stages (`chapters/hab/builds.js`), plus 2 static `GH_MEMORIES.corrupted` Descent Log placeholders hardcoded `rec: false` that **never unlock** anywhere in the codebase. Total = 19 entries; nothing exists for Builds 3 to 16 or Interludes.
3. **Blueprints / Live Drawings (`data/drawings.js` + `engines/drawings.js`):** **Confirmed, plus 1 misattribution bug.** Only 5 live drawings exist (`d_hydraulic`, `d_circuit`, `d_gate` in Build 1; `d_hyst` in Build 2; `d_beam` tagged `ch: 9 · BUILD 9 · STRUCTURES`). In `v18.2`, Build 9 is *Cold Storage* while Build 10 (*Light the Fire*) is the beam/truss build — so `d_beam` unlocks one build early under a stale label. Nothing exists for Builds 3 to 8, 10 to 16, or Interludes.
4. **The Code / Laws (`sourcecode-data.js` + `data/code-cards.js`):** **Important Correction + 5 Bugs Found.**
   - *Correction:* The earlier summary (3 each for Builds 1 to 2, plus 1 each for Builds 3, 7, 11, and Reference = 10 laws) described `sourcecode-data.js` alone. In `v18.2`, `data/code-cards.js` adds **17 more laws**, bringing the live vault to **27 laws** covering Builds 1 to 11 plus Hermes.
   - *Missing:* **All of Leg 5 (Builds 12 to 16)** and **all Interludes (Medical, Human Factors, KAY Hatch, Road Mapping, Yo's Interlude)** have **zero** cards in `PW_SC`. Notably, Builds 12 to 16 already render **Code Laws #23 to #30** inline on their wrap screens (`b12-data.js` to `b16-data.js`), but they were never added to `data/code-cards.js` or wired to `PW_STORE.done(12..16)`.
   - *5 Live Bugs in The Code:*
     - **Bug 1 (Unreachable Law):** `rocket` (*The rocket equation*) has `ch: 11` (numeric), while `b11.js` calls `PW_STORE.done('B11')` (string). It **never decrypts** in normal play (and belongs in Build 12).
     - **Bug 2 (Unreachable Law):** `ellipse` (*Orbits are ellipses*) has `ch: 'R'` (`RESUPPLY`). Nothing in the codebase ever calls `PW_STORE.done('R')` (Hermes calls `PW_STORE.done('H')`). Completely unreachable outside Admin mode.
     - **Bug 3 (11 Laws Hidden from Topic Filters):** `PW_SC_TOPICS` only lists 8 topics, while 11 cards in `data/code-cards.js` use 9 unlisted topic strings (`Thermal`, `Comms`, `Mechanics`, `Thermodynamics`, `Materials`, `Propulsion & Structures`, `Vibration & Logic`, `Fluids`, `Reliability`). Clicking any topic filter hides them.
     - **Bug 4 (Broken Card Badge):** Build 5 cards `b5_invsq` and `b5_loop` omit `kind: 'law'`, rendering `"undefined"` on their card badges.
     - **Bug 5 (Missing Build 4 Metadata):** `ch: 4` (`heat_paths`) is absent from `PW_SC_BUILDS` and `PW_SC_ORDER`, so Tool Bench's "Finish Next Build" skips Build 4.
5. **Notes (`data/notes.js`, 54 notes):** **Mostly complete, 1 orphan bug found.** All 5 Legs and all 16 Builds + Interludes have Got-It / Clue / Dad notes (14 clues, 29 Got-Its, 11 Dad notes). However, `b8_dad_ahead` (Build 8 Dad note) is marked `at: { manual: true }` and **never referenced** in `b8.js` or anywhere else — it can never be filed.
6. **Risk Cards (`app.js` + chapters):** **Verified Complete.** Wired across Builds 1 to 14, Hermes, Human Factors (`R-HF`), and KAY Hatch (`R-AI`), with Formal Risk Reviews #1 (Road Mapping), #2 (Hermes), and #3 (Build 15), plus the Risk Log Summary in Build 16. Medical Interlude intentionally logs no Risk Card.
7. **Exhaustive Check — Additional Drawers & Sub-Systems:**
   - **Units Glossary (`data/units.js`, inside THE CODE):** 28 units are defined in `GH_UNITS.u`, but only 17 appear in `GH_UNITS.order` (11 units including `A`, `Ω`, `Wh`, `kWh`, `dB`, `AU` are hidden from the Units tab). Leg 3 to 5 units (`m/s`, `km/s`, `m/s²`, `g`, `K`, `Hz`, `mol`, `bar`, `L/min`) are missing entirely.
   - **Evening Streams:** Only implemented in Builds 1 to 2 (`chapters/hab/builds.js` `kind: 'watch'`, 4 YouTube links). Zero wiring in Builds 3 to 16.
   - **Math Pop-ups (`tools-extra.js`):** 11 interactive holo pop-ups exist in Tool Bench; Builds 12 to 16 wrap screens only reference `rocket` on Build 12 and empty `tools: []` on Builds 13 to 16.

---

## Part 1 — Exhaustive v18.2 Coverage Matrix

| Build / Interlude | Leg | Origin Stories | Kay's Memories | Evening Stream | Blueprints (Live) | The Code (Laws) | Notes (Clue / Got-It / Dad) | Risk Cards |
|---|---|---|---|---|---|---|---|---|
| **Intro · Wake, Alone** | Prol. | N/A | N/A | N/A | N/A | N/A | LIVE (4 clues) | N/A |
| **Build 1 · Hull Breach** | Leg 1 | LIVE (2) | LIVE (5 src + 2 vid) | LIVE (2 vids) | LIVE (3: hyd, circ, gate) | LIVE (3) | LIVE (1c, 4t, 1d) | LIVE (R-01A/B/C) |
| **Road Mapping** | Leg 1 | N/A | N/A | N/A | N/A | N/A | LIVE (2t, 1d) | LIVE (Review #1) |
| **Yo's Interlude** | Leg 1 | MISSING (opt.) | N/A | N/A | N/A | MISSING (opt.) | LIVE (1c, 1t) | N/A |
| **Build 2 · Breathe** | Leg 1 | LIVE (3) | LIVE (8 src + 2 vid + 2 corrupt) | LIVE (2 vids) | LIVE (1: hyst) | LIVE (3) | LIVE (2c, 3t) | LIVE (B2 options) |
| **Build 3 · Keep the Lights On** | Leg 2 | MISSING | MISSING | MISSING | MISSING | LIVE (3) | LIVE (1c, 2t, 1d) | LIVE |
| **Build 4 · Don't Freeze** | Leg 2 | MISSING | MISSING | MISSING | MISSING | PARTIAL (1 · Bugs #3,#5) | LIVE (1t) | LIVE |
| **Medical Interlude · The Fever** | Leg 2 | MISSING | MISSING | N/A | N/A | MISSING | LIVE (1t) | N/A (by design) |
| **Build 5 · Phone Home** | Leg 2 | MISSING | MISSING | MISSING | MISSING | PARTIAL (2 · Bugs #3,#4) | LIVE (2c, 1t) | LIVE |
| **Hermes Manifest** | Leg 2 | N/A (per Master) | N/A | N/A | N/A | LIVE (1 · Bug #2 on `R`) | LIVE (1t) | LIVE (Review #2) |
| **Build 6 · Find Water** | Leg 3 | MISSING | MISSING | MISSING | MISSING | PARTIAL (3 · Bug #3) | LIVE (1t, 1d) | LIVE (R-05) |
| **Build 7 · Fuel Factory** | Leg 3 | MISSING | MISSING | MISSING | MISSING | LIVE (1) | LIVE (1c, 1t) | LIVE (R-06) |
| **Interlude · The Human Factor** | Leg 3 | MISSING | MISSING | N/A | MISSING | MISSING | LIVE (1t) | LIVE (R-HF) |
| **Build 8 · Code the Rover Brain** | Leg 3 | MISSING | MISSING | MISSING | MISSING | LIVE (1) | BUG (1t, `b8_dad_ahead` orphan) | LIVE (R-07) |
| **Build 9 · Cold Storage** | Leg 4 | MISSING | MISSING | MISSING | BUG (`d_beam` wrong build) | PARTIAL (2 · Bug #3) | LIVE (1c, 1t, 1d) | LIVE (R-08, R-01, R-04) |
| **Build 10 · Light the Fire** | Leg 4 | MISSING | MISSING | MISSING | MISSING (needs `d_beam`) | PARTIAL (2 · Bug #3) | LIVE (1c, 1t, 1d) | LIVE (R-09, R-01C) |
| **Interlude · KAY, Open the Hatch** | Leg 4 | MISSING | MISSING | N/A | MISSING | MISSING | LIVE (1t) | LIVE (R-AI) |
| **Build 11 · Feed the Beast** | Leg 4 | MISSING | MISSING | MISSING | MISSING | PARTIAL (3 live; `rocket` Bug #1) | LIVE (1t) | LIVE (R-10) |
| **Build 12 · Every Gram Counts** | Leg 5 | MISSING | MISSING | MISSING | MISSING | MISSING (#23–24 inline only) | LIVE (1t, 1d) | LIVE (R-11) |
| **Build 13 · Keep It Upright** | Leg 5 | MISSING | MISSING | MISSING | MISSING | MISSING (#25–26 inline only) | LIVE (1t, 1d) | LIVE (R-12) |
| **Build 14 · Climb to Orbit** | Leg 5 | MISSING | MISSING | MISSING | MISSING | MISSING (#27–28 inline only) | LIVE (1t, 1d) | LIVE (R-13, R-14) |
| **Build 15 · Go / No-Go** | Leg 5 | MISSING | MISSING | MISSING | MISSING | MISSING (#29 inline only) | LIVE (1t) | LIVE (Review #3) |
| **Build 16 · All the Way Home** | Leg 5 | MISSING (+Nostos!) | MISSING | MISSING | MISSING | MISSING (#30 inline only) | LIVE (1t, 1d) | LIVE (Summary) |

---

## Part 2 — Source Docs Audit (What Was Outlined vs. Left Blank)

We inspected `app/docs/MASTER-FILE.md` (Sections 19, 20, 22), `authoring-inbox/rev2-master-file-digest.md`, `authoring-inbox/rev2-full-script-digest.md`, `authoring-inbox/rev2-art-guide-audit.md`, `app/docs/CHANGELOG-SCRIPT-MASTER.md`, and `app/docs/scripts/build3-script.md` through `build14-script.md`.

| Drawer / System | Already Outlined in Source Docs | Left Blank or Outdated in Source Docs |
|---|---|---|
| **Origin Stories** | `MASTER-FILE.md` Section 22 has a 14-row Top Pick / BACK / FORWARD table (Opportunity, Yakhchāl, Venera 7, Lavoisier, Dijkstra, Constance Tipper, Goddard, *Turbinia*, Moon landers, Minorsky, Gemini 4, Challenger). Rev 5 states 1 marquee story per build is mandatory; Hermes has none. | **No story scripts written** for Builds 3+. Table still uses **old 14-build numbering** (before Rover Brain split out and before Build 16 was added). **Zero stories** outlined for Build 16, Medical Interlude, Human Factors Interlude, KAY Hatch Interlude, or the promised **Nostos Bonus** story. |
| **Kay's Lost Memories & Descent Log** | `MASTER-FILE.md` Section 20 defines the complete **5-step Descent-Log mystery** (B2 corrupted fragment -> B5 impossible timestamps -> B9 Ada backup clock -> B13 `COMM_RELAY_SLOT_09` flush -> B15 Flight Director reveal & *"Do not write noted"*). | Never wired into `GH_MEMORIES.corrupted`. The 2 placeholders in `data/deck.js` are static strings with `rec: false` forever. |
| **Evening Streams** | `MASTER-FILE.md` Section 22 says videos are optional linked YouTube content between builds; Draft 6 checked channel names for early picks. | No curated video URLs or verified channel picks exist for Builds 3 to 16; no `watch` stage exists outside `chapters/hab/builds.js`. |
| **Blueprints (Live Drawings)** | `MASTER-FILE.md` Section 19 describes Blueprints as basic live engineering drawings (beam, hydraulic, circuit, hysteresis, gate). | **Zero Blueprint specs** exist in any doc for Builds 3 to 16 or Interludes. |
| **The Code (Laws)** | `b12-data.js` to `b16-data.js` already contain canonical **Code Laws #23 to #30** text and formulas on wrap screens; Rev 2 script specifies the physics for every build. | Laws #23 to #30 were never mirrored into `data/code-cards.js`. No Code Laws were specified for Medical, Human Factors, or KAY Hatch interludes. |
| **Art Guide** | `02-art-rules-and-style.md` + Dec 22 locked canonical vehicle/character rules (canonical Avi, bright deep-space skies, no duplicate US flags, stars forward on hulls). | No Origin Story panel art briefs exist for Builds 3 to 16 or Interludes. |

---

## Part 3 — Independent Comprehensive Completion Plan

### 3A. Origin Stories Plan (18 New Stories -> 23 Total)

**Design Rule:** 1 tight, high-impact **Marquee Origin Story** per Build (Builds 3 to 16), plus **3 Interlude stories** (Medical, Human Factors, KAY Hatch) and **1 Nostos Bonus story** unlocked at Build 16. Each story uses the existing Story Slider (3 to 4 panels, 2 to 3 real historical sources that automatically populate **Kay's Lost Memories**). Hermes Resupply intentionally has no Origin Story per Master File Rev 5.

| Build / Interlude | Proposed Origin Story | Real-World Anchor | Source Basis | Unlock Beat | Panels |
|---|---|---|---|---|---|
| **Build 3 · Lights On** | *"My Battery Is Low and It's Getting Dark"* | NASA Opportunity rover (2004 to 2018): 90-sol design life, 5,352 sols lived, global dust storm shutdown | Master File (kept & sharpened with I²R/power shedding angle) | Step 7 wrap | 3 |
| **Build 4 · Don't Freeze** | *Skylab's Emergency Parasol (and Desert Ice)* | Skylab (1973) jammed shield & astronaut-deployed gold sunshade, contrasted with Persian *Yakhchāl* thermal mass | Master File (fused BACK + Top Pick into one tight thermal story) | Step 7 wrap | 3 |
| **Build 5 · Phone Home** | *Venera 7: The Signal Found Weeks Later* | Soviet Venera 7 (1970): 1% signal buried in Venusian noise, recovered weeks later from tape — plus NASA Psyche's 2023 deep-space laser cat video | Master File (kept, upgraded with Psyche laser link) | Step 7 wrap | 3 |
| **Build 6 · Find Water** | *Lavoisier & MOXIE: Splitting Molecules on Two Worlds* | Antoine & Marie-Anne Lavoisier proving water is H₂ + O₂ (1783) paired with NASA's MOXIE making breathable O₂ on Mars (2021 to 2023) | Master File (dropped Biosphere 2 repeat already live in B2) | Step 8 wrap | 3 |
| **Build 7 · Fuel Factory** | *Paul Sabatier's Nickel Tube & Mars Direct* | Paul Sabatier's 1912 Nobel catalytic methanation + Robert Zubrin's 1990 *Mars Direct* ISRU testbed + SpaceX Raptor methalox | Master File (split cleanly from old B7 into B7 Fuel) | Step 8 wrap | 3 |
| **Interlude · Medical** | *Dr. Leonid Rogozov: Diagnosing Yourself at the End of the World* | Novolazarevskaya Station, Antarctica (1961): isolated doctor running structured differential diagnosis & self-surgery with a mirror | **Independent addition** (blank in docs; mirrors MED's calm 7-step isolation diagnosis) | Wrap step | 3 |
| **Interlude · Human Factors** | *The 1935 Bomber Crash That Invented the Checklist* | Boeing Model 299 (B-17) fatal gust-lock crash (1935) -> birth of the flight checklist, paired with Tenerife (1977) & Crew Resource Management | **Independent addition** (blank in docs; anchors Yo's challenge-response checklist & Swiss Cheese) | Step 7 wrap | 4 |
| **Build 8 · Rover Brain** | *Dijkstra's Twenty-Minute Coffee-Shop Algorithm* | Edsger Dijkstra (1956) inventing shortest-path search in an Amsterdam café without paper + Voyager's Golay error-correcting checksums | Master File (split cleanly from old B7 into B8 Rover Brain + checksum tie-in) | Step 8 wrap | 3 |
| **Build 9 · Cold Storage** | *Constance Tipper and the Ships That Snapped at the Dock* | WWII Liberty Ships fracturing in freezing North Atlantic water & metallurgist Constance Tipper proving ductile-to-brittle transition | Master File (remapped from old B8 -> B9 Cold Storage) | Step 8 wrap | 4 |
| **Build 10 · Light the Fire** | *Robert Goddard and the 49-Year Apology* | Goddard's 1926 liquid rocket, the NYT's 1920 ridicule, the 1969 Apollo 11 retraction, plus Saturn V F-1 combustion-instability "bombs" | Master File (remapped from old B9 -> B10 Light the Fire) | Step 8 wrap | 4 |
| **Interlude · KAY Hatch** | *IBM 7094's "Daisy Bell" & Air France 447* | Bell Labs' 1961 IBM 7094 singing *Daisy Bell* (inspiring HAL 9000) paired with Mars Climate Orbiter (1999) unit-scale fault & AF447 automation surprise | **Independent addition** (blank in docs; anchors KAY's Daisy Bell loop & 10× scale fault) | Step 7 wrap | 4 |
| **Build 11 · Feed the Beast** | *Turbinia: The Fastest Ship, Beaten by Bubbles* | Charles Parsons' 1897 *Turbinia* crashing the Spithead naval review after solving propeller cavitation — same physics that eats rocket turbopumps | Master File (remapped from old B10 -> B11 Feed the Beast) | Step 8 wrap | 3 |
| **Build 12 · Every Gram Counts** | *Moon Landers Had No Seats* | Grumman Apollo LM weight-reduction crusade (standing crew, chemical-milled foil walls, unpainted Shuttle External Tank saving 272 kg) | Master File (remapped from old B11 -> B12 Every Gram Counts) | Step 10 wrap | 3 |
| **Build 13 · Keep It Upright** | *Minorsky's Helmsmen & Apollo 11's 1202 Alarm* | Nicolas Minorsky deriving PID by watching battleship helmsmen (1922) + Margaret Hamilton's priority executive saving Apollo 11's landing (1969) | Master File (remapped from old B12 -> B13 Keep It Upright) | Step 9 wrap | 4 |
| **Build 14 · Climb to Orbit** | *Gemini 4: Chasing a Rocket Stage and Losing* | Jim McDivitt trying to catch his Titan II upper stage by thrusting straight at it (1965) — discovering orbital mechanics' lower-is-faster paradox | Master File (remapped from old B13 -> B14 Climb to Orbit) | Step 9 wrap | 3 |
| **Build 15 · Go / No-Go** | *Challenger: The Cold Everyone Knew About* | Allan McDonald & Roger Boisjoly arguing for a NO-GO on the 36°F O-ring launch (Jan 1986) — why independent verification and speaking up save lives | Master File (remapped from old B14 -> B15 Go / No-Go; handled with gravity) | Step 9 wrap | 4 |
| **Build 16 · All the Way Home** | *Walter Hohmann's 1925 Orbit & Mars Aerobraking* | City architect Walter Hohmann computing minimum-energy interplanetary ellipses in his spare time (1925) + Mars Reconnaissance Orbiter's 426 aerobraking passes (2006) | **Independent addition** (Build 16 had no story in docs) | Step 12 wrap | 4 |
| **Build 16 · Nostos Bonus** | *Nostos: Why We Named the Mission After a Homecoming* | Homer's *Odyssey* (*nostos* = homecoming), Apollo 8's *Earthrise*, and Carl Sagan's *Pale Blue Dot* — closing the emotional arc | **Fulfills live promise** in `b16-data.js` (`"NOSTOS BONUS UNLOCKED"`) | Step 12 finale | 3 |

**Total New Origin Story Art:** 18 stories (8 in Legs 2 to 3 = 25 panels; 10 in Legs 4 to 5 + Nostos = 36 panels) = **61 panels**.

---

### 3B. Kay's Lost Memories, Descent-Log Arc & Evening Streams Plan

1. **Automatic Source Recovery:** `GH.memories()` automatically harvests `s.sources` from every entry in `GH_STORIES`. Adding 18 Origin Stories with 2 to 3 verified historical sources each automatically adds **45 to 50 new recoverable entries** to Kay's Lost Memories across all 5 Legs.
2. **Upgrading the 2 Static Descent-Log Placeholders into a Live 5-Beat Decryption Arc:** Upgrade `GH_MEMORIES` to support progressive states (`corrupt` -> `partial` -> `recovered`) driven by existing save flags (`gh.b5`, `gh.b9`, `gh.kh`, `gh.b13`, `gh.b15`):
   - **Descent Log · Fragment 1 (Wave-Off Telemetry):** Corrupted at Build 2 -> `PARTIAL` at Build 5 (17-min light-delay paradox) & Build 9 (Ada's backup clock) -> `RECOVERED` at Build 15.
   - **Descent Log · Fragment 2 (Voice Line: "Noted. Proceed."):** Corrupted at Build 2 -> `PARTIAL` at Build 13 (`COMM_RELAY_SLOT_09` queued deorbit reply) -> `RECOVERED` at Build 15 (Flight Director signature repaired; ties to KAY's *"Do not write noted."*).
   - **Descent Log · Fragment 3 (NEW · Scale-Fault Core Dump):** Surfaces as `CORRUPTED` during Leg 4 KAY Hatch lockout (`101.325 ÷ 10 = 10.1325 kPa`) -> `RECOVERED` on Hardware Soft Reset.
3. **Evening Streams Strategy (Builds 3 to 16):**
   - **Option A (Recommended — Zero Art Cost, High Value):** Add a compact *"Evening Stream · Watch Next"* card on each Build 3 to 16 wrap screen (reusing the build's existing exit art) with **2 curated, verified real YouTube videos per build** (28 videos total). Wire `GH.memories()` to a single `GH_EVENING_STREAMS` table in `data/deck.js` so all 28 videos recover automatically.
   - **Option B (Full Hab-Evening Stage):** Dedicated full-screen Evening Stream stage with custom hab-night art for Builds 3 to 16 (+14 art panels).
   - **Option C (Stories + Logs Only):** Keep Evening Streams exclusive to Leg 1 (Builds 1 to 2) and feed Builds 3 to 16 Memories purely from Origin Story sources + Descent Log fragments.

---

### 3C. Blueprints (Live Drawings) Plan (15 New + 1 Fix -> 20 Total)

All 5 existing Blueprints (`beam`, `hydraulic`, `circuit`, `hyst`, `gate`) are live, interactive JSXGraph / SVG / logic schematics where dragging a control updates live physics readouts and KaTeX equations. We fix `d_beam`'s stale Build 9 label (moving it to **Build 10**) and propose **15 focused, zero-fluff new Live Drawings** (7 in Legs 2 to 3 + HF; 8 in Legs 4 to 5 + KH):

| Build / Interlude | Blueprint ID | Title & Interactive Mechanic | Engine |
|---|---|---|---|
| **Build 3** | `d_wire_loss` | **High-Voltage Power Line (P_loss = I²R):** Drag bus voltage (12 V to 240 V); watch current drop, cable glow shift from red-hot to cool blue, and delivered hab power climb. | JSXGraph |
| **Build 4** | `d_heat_paths` | **Three Heat Paths & Thermal Mass:** Adjust insulation thickness, radiation emissivity, and thermal-mass battery; watch hab overnight temperature curve stay above freezing. | JSXGraph |
| **Build 5** | `d_invsq` | **Inverse-Square Dish Beam (1/r²):** Drag distance (0.5 AU to 2.5 AU) and dish diameter; watch signal cone spread, received dBm drop, and light-delay timer climb. | JSXGraph |
| **Build 6** | `d_aframe` | **A-Frame Cable Tension & Gear Ratio:** Drag apex angle (15° to 80°) and winch gear teeth; watch cable tension spike near flat angles while torque multiplies. | JSXGraph |
| **Build 7** | `d_sabatier` | **Sabatier Reactor & Limiting Reagent:** Slide CO₂ and H₂ feed valves; watch balanced CH₄ + 2H₂O output stall when either reactant hits the limit. | Interactive SVG |
| **Interlude · HF** | `d_swiss_cheese` | **Swiss Cheese Defense Layers:** Slide 4 barrier slices (Sleep, Checklist, Cross-Check, Interlock) and fire hazard beam to see aligned holes vs. blocked path. | Interactive SVG |
| **Build 8** | `d_bfs_grid` | **Shortest-Path Frontier vs. Greedy Trap:** Toggle BFS vs. Greedy on a Mars crater grid with a canyon wall; watch BFS expand ring-by-ring and find the shortest route. | Interactive SVG |
| **Build 9** | `d_cryo_tank` | **Cryo Tank (PV = nRT) & Stress–Strain Curve:** Drag temperature (90 K to 300 K) and wall thickness; watch pressure climb and operating point move against Factor of Safety. | JSXGraph |
| **Build 10** | `d_beam` *(FIX)* | **Reassign existing `d_beam`** from `ch: 9 · BUILD 9 · STRUCTURES` to `ch: 10 · BUILD 10 · LIGHT THE FIRE`, and add a 42 Hz resonance-margin readout bar. | JSXGraph *(existing)* |
| **Interlude · KH** | `d_sensor_vote` | **Black-Box Scale Fault vs. Physical Gauge:** Toggle a 10× ADC scale fault on KAY's digital sensor while comparing against the brass gauge (101 kPa). | Interactive SVG |
| **Build 11** | `d_bernoulli` | **Venturi Pressure Head & Series Reliability:** Drag pipe throat constriction to watch velocity rise and static pressure drop (cavitation warning!), paired with a 3-valve series chain. | JSXGraph |
| **Build 12** | `d_rocket_eq` | **Tsiolkovsky Staging & Euler Buckling:** Drag payload mass and toggle 1-stage vs. 2-stage drop; watch Δv jump logarithmically alongside column buckling limit P_cr ∝ 1/L². | JSXGraph |
| **Build 13** | `d_pid` | **PID Rocket Balance Scope:** Tune Kp, Ki, Kd sliders live and watch the pitch-angle step-response curve oscillate, damp cleanly, or suffer integrator windup. | JSXGraph |
| **Build 14** | `d_orbit_phase` | **Newton's Cannonball & Lower-Faster Phasing:** Drag launch sideways speed from suborbital crash to 3.4 km/s Mars orbit; toggle lower chasing orbit to catch the ship ahead. | JSXGraph |
| **Build 15** | `d_fault_tree` | **Fault-Tree Probability Multiplier:** Toggle single-string vs. dual-independent valves and drag failure probability p; watch P(A and B) = pA × pB plunge. | Interactive SVG |
| **Build 16** | `d_hohmann` | **Mars-to-Earth Hohmann Ellipse & Re-entry Heat:** Drag departure phase angle and entry speed v; watch Day 259 intercept and re-entry heating scale as KE = ½mv². | JSXGraph |

---

### 3D. The Code (Laws), Units Glossary & Notes Plan

1. **Fix All 5 Existing Vault Bugs:**
   - Merge unreachable `rocket` (`ch: 11`) into Build 12 Law #23 (`ch: 12`).
   - Relocate unreachable `ellipse` (`ch: 'R'`) to Build 16 (`ch: 16`).
   - Add missing `kind: 'law'` to `b5_invsq` and `b5_loop`.
   - Register `4`, `12..16`, `med`, `hf`, `kh` in `PW_SC_BUILDS` and `PW_SC_ORDER`.
   - Normalize `PW_SC_TOPICS` to 10 crisp topic tabs so zero cards are ever hidden by filters.
2. **Wire Builds 12 to 16 Laws (#23 to #30 — Already Written Inline!):** Mirror `b12-data.js` to `b16-data.js` into `data/code-cards.js` and call `PW_STORE.done(12..16)`:
   - **B12:** `c23_rocket` (Rocket Equation & Staging), `c24_buckling` (Euler Buckling)
   - **B13:** `c25_pid` (PID Feedback Control), `c26_voting` (2-of-3 Sensor Voting & Aliasing)
   - **B14:** `c27_orbit` (Circular Orbit & Gravity Turn), `c28_phasing` (Kepler Phasing)
   - **B15:** `c29_faulttree` (Independent Fault Trees)
   - **B16:** `c30_ke_heat` (Kinetic Energy & Re-entry Heat) + relocated `ellipse`
3. **Add 3 Interlude Code Cards (37 Laws Total):**
   - `c_med_7step` (Medical: Structured 7-Step Elimination)
   - `c_hf_crm` (Human Factors: Swiss Cheese Model & CRM)
   - `c_kh_auto` (KAY Hatch: Automation Error Amplification & Sensor Cross-Check)
4. **Expand Units Glossary (`data/units.js`):** Expose all 11 hidden existing units in `GH_UNITS.order` (`A`, `Ω`, `Wh`, `kWh`, `Ah`, `mA`, `dB`, `dBm`, `AU`, `tonne`, `sol`) and add 9 missing Leg 3 to 5 units (`m/s`, `km/s`, `m/s²`, `g`, `K`, `Hz`, `mol`, `bar`, `L/min`).
5. **Notes & Risk Cards Polish:** Wire orphaned `b8_dad_ahead` into `chapters/fuel/b8.js`. Risk Cards require zero additions.

---

## Part 4 — Phased Rollout Plan & Effort Estimate

| Phase | Target | Scope | New Art | Effort | Player Impact |
|---|---|---|---|---|---|
| **Phase 1: Vault Fixes, Leg 5 + Interlude Laws, Descent Log Arc & Units** | `v18.3` | Fix all 9 bugs; wire Laws #23 to #30 + 3 Interlude Laws into `THE CODE`; fix `d_beam` & `b8_dad_ahead`; live 5-step Descent Log decryption; expand Units Glossary (+20 visible units). | **0** | **1 session** | **THE CODE hits 100%** (37 laws); all broken badges, unreachable cards, orphan notes, and stuck Descent Logs resolved immediately. |
| **Phase 2A: Blueprints (Legs 2 to 3 + HF)** | `v18.4` | Build 7 new live interactive schematics (`d_wire_loss` through `d_bfs_grid`). | **0** | **1 to 2 sessions** | Blueprints drawer jumps 5 -> **12 live schematics**. |
| **Phase 2B: Blueprints (Legs 4 to 5 + KH)** | `v18.5` | Build 8 new live interactive schematics (`d_cryo_tank` through `d_hohmann`) + polish `d_beam`. | **0** | **1 to 2 sessions** | **BLUEPRINTS hits 100%** (20 live interactive schematics). |
| **Phase 3A: Origin Stories (Legs 2 to 3 + Med + HF)** | `v18.6` | Write & illustrate 8 Origin Stories (25 panels) + ~22 verified sources auto-populating Kay's Memories. | **25 panels** | **1 overnight batch** | Origin Stories jumps 5 -> **13**; Kay's Memories covers Legs 1 to 3. |
| **Phase 3B: Origin Stories (Legs 4 to 5 + KH + Nostos)** | `v18.7` | Write & illustrate 10 Origin Stories (36 panels) + ~28 verified sources auto-populating Kay's Memories. | **36 panels** | **1 overnight batch** | **ORIGIN STORIES hits 100%** (23 stories, fulfilling Nostos Bonus); **KAY'S MEMORIES** sources 100%. |
| **Phase 4: Evening Streams & Final Polish** | `v18.8` | Wire 28 curated YouTube Evening Stream links (Builds 3 to 16, Option A) feeding Kay's Memories + full 3-viewport & Demo Mode verification. | **0** *(Opt. A)* | **1 short session** | All 6 Main Deck drawers + Units + Evening Streams **100% complete** across all 5 Legs. |

---

## Key Decisions for Gerry (Reply with Tag + Choice)

- **`P1` — Phase 1 Go-Ahead (`v18.3`):** Approve rolling Phase 1 immediately (fixing all 9 bugs, wiring Leg 5 Laws #23 to #30 + 3 Interlude Laws, live 5-step Descent Log decryption, `d_beam` fix, `b8_dad_ahead` fix, Units Glossary expansion — zero new art, fast win)?
- **`P2` — Origin Story Slate (18 new stories):** Approve the proposed 18-story list (1 per Build 3 to 16 + Medical, Human Factors, KAY Hatch + Build 16 Nostos Bonus), or swap any specific historical story before we write scripts / generate panels?
- **`P3` — Evening Streams (Builds 3 to 16):** Choose **Option A** (recommended: 2 curated real YouTube links on each build wrap screen reusing existing exit art -> zero art cost, feeds Kay's Memories), **Option B** (full new hab-night art stages, +14 panels), or **Option C** (keep Evening Streams in Builds 1 to 2 only)?
- **`P4` — Blueprints Scope (15 new Live Drawings):** Approve building all 15 new interactive schematics (total 20 across all builds + HF/KH interludes) in Phases 2A/2B, or trim to a smaller subset?
- **`P5` — Origin Story Art Approval Cadence:** Show panel previews per Leg before wiring (same as `v18.1`), or batch-review all panels in a PDF contact sheet before wiring?
- **`P6` — Rollout Order:** Prefer **Phase 1 -> Phase 2 (Blueprints) -> Phase 3 (Origin Stories) -> Phase 4 (Evening Streams)** (fastest code-only wins first), or jump straight from **Phase 1 -> Phase 3 (Origin Stories)** so the narrative drawers fill up sooner?
