# GET HOME: fundamentals audit

Draft for Gerry's review, 15 Dec 2026. Scope: the 14 builds plus Resupply (R) in draft 7, the draft 6 mission map, the teaching-tracks page and the story bank.

**Governing principle (from Gerry's steer):** the big story scenarios stay as they are. Each missing fundamental goes INTO a problem the story already poses, as a sub-step. For example, "resolve the cable tension" becomes one step of "rig the crater lift". I propose a new scenario only where a fundamental has no natural home, and none needed one.

## 1. What the audit found

The tracks page has four ladders: Electrical, Code, Chemistry and Math. **There is no mechanical, structures, fluids or thermal ladder.** Pressure and hoop stress (builds 1 and 8) and heat leak (build 4) are strong one-offs, but statics, machines, hydraulics, flow, formal strength of materials and heat capacity never appear as fundamentals. That is the main gap, and Gerry's examples (brace and rope forces, a hydraulic cylinder ratio) sit right in it.

The electrical ladder is solid. The code ladder skips the simple programming basics (variables, conditionals, functions) and never names the hard-problem idea, even though build 11's "forty thousand routes" already is one: 8! = 40,320. Chemistry is enough. Don't add to it.

### Top gaps, ranked
1. **Statics: force vectors, cable tension, moments, braces and trusses.** Missing. This is first-year core.
2. **Fluids beyond static pressure: Pascal and hydraulics, pressure head, flow and pressure drop.** Missing. Build 10 brushes past it.
3. **Strength of materials, done formally: stress and strain, elastic vs plastic, factor of safety, buckling, beam bending.** Thin. It is implied in the build 8 stress test but never named.
4. **Machines and energy: torque, gear ratio, work against gravity, efficiency.** Missing.
5. **Thermal: heat capacity, latent heat, thermal expansion, engine efficiency.** Thin. Build 4 teaches heat flow but not heat storage.
6. **Code basics: variables, conditionals, functions, plus a taste of hard (NP-hard) problems.** Thin.
7. **Measurement: uncertainty, calibration, sensor resolution and sampling (ADC).** Thin.
8. **Trig arrives too late.** M8 (vectors and trig) sits at builds 12–13, but tension needs sin and cos by build 6. **Reorder:** introduce trig at 6.

## 2. Fundamentals checklist: sources (all URLs opened 15 Dec 2026)

| Area | Anchor (verified) |
|---|---|
| Mechanics, applied | AP Physics C: Mechanics. Units 1–7: Kinematics; Force and Translational Dynamics; Work, Energy and Power; Linear Momentum; Torque and Rotational Dynamics; Energy and Momentum of Rotating Systems; Oscillations. https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics |
| Statics and elasticity | OpenStax University Physics Vol. 1, ch. 12 (Static Equilibrium and Elasticity; 12.3 Stress, Strain and Elastic Modulus). https://openstax.org/books/university-physics-volume-1/pages/12-introduction · open statics text https://engineeringstatics.org/ |
| Strength of materials | MIT 2.001 Mechanics & Materials I https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/ · MIT 16.001 Unified Engineering: Materials and Structures https://ocw.mit.edu/courses/16-001-unified-engineering-materials-and-structures-fall-2021/ |
| Torque and machines | OpenStax UP1 10.6 Torque https://openstax.org/books/university-physics-volume-1/pages/10-6-torque · OpenStax Physics 9.3 Simple Machines https://openstax.org/books/physics/pages/9-3-simple-machines |
| Oscillation and resonance | OpenStax UP1 15.6 Forced Oscillations https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations |
| Fluids | OpenStax UP1 ch. 14 Fluid Mechanics https://openstax.org/books/university-physics-volume-1/pages/14-introduction · 14.3 Pascal's Principle and Hydraulics https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics · 14.7 Viscosity and Turbulence https://openstax.org/books/university-physics-volume-1/pages/14-7-viscosity-and-turbulence |
| Thermo and heat transfer | OpenStax UP2 1.3 Thermal Expansion https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion · 1.5 Phase Changes https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes · 4.2 Heat Engines https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines · MIT 2.051 Introduction to Heat Transfer https://ocw.mit.edu/courses/2-051-introduction-to-heat-transfer-fall-2015/ |
| Circuits and digital logic | Already anchored on the tracks page (Make: Electronics 3e, MIT 6.002, Petzold's Code) · Nand2Tetris https://www.nand2tetris.org/course |
| Batteries | OpenStax Chemistry 2e 17.5 Batteries and Fuel Cells https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells |
| Controls | Already anchored (WPILib PID) · MIT 2.14 Feedback Control Systems https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/ (ordering check only; too deep to teach from) |
| Measurement, units and error | OpenStax UP1 ch. 1 Units and Measurement https://openstax.org/books/university-physics-volume-1/pages/1-introduction · NIST Technical Note 1297 (uncertainty) https://www.nist.gov/pml/nist-technical-note-1297 |
| Margins and safety factors | NASA-STD-5001, Structural Design and Test Factors of Safety for Spaceflight Hardware https://standards.nasa.gov/standard/NASA/NASA-STD-5001 |
| Design process | NGSS HS Engineering Design https://www.nextgenscience.org/topic-arrangement/hsengineering-design · already in the plan's method table (Polya, NASA BEST, Petroski, Feynman, Musk) |
| Fermi estimation | Already threaded through builds 1–12 (draft 7 Fermi table) |
| Code | Already anchored (Nand2Tetris, CS50x Week 0, CS50 AI Search, MIT 6.006, CS Unplugged) |

## 3. Coverage matrix

Status: COVERED, THIN or MISSING. Tags: **KEEP-INTERACTIVE** (a toy or step he manipulates), **KEEP-LIGHT** (a CODE card or a short calculation), **VIDEO** (a linked existing video), **CUT**. "Video TBD" means no URL has been verified yet; I invented none.

### Mechanics and statics
| Fundamental | Current coverage | Status | Proposed fold-in (sub-step of an existing story problem) | Tag | Build |
|---|---|---|---|---|---|
| Force, mass vs weight (Mars g = 3.71 m/s²) | Reach-back only | THIN | First step of the crater lift: "the sled is 300 kg. What does it weigh HERE?" (illustrative number) | KEEP-LIGHT. One number field, high payoff | 6 |
| Free-body diagram | Implied in the σ = pr/t cut | THIN | Make the FBD the CODE card's diagram, used at 1 (hull cut), 6 (A-frame), 9 (stand) | KEEP-LIGHT. A diagram card is exactly THE CODE's format | 1, 6, 9 |
| Resolving vectors, cable tension | None | MISSING | **Rig the crater lift (build 6):** hauling ice out of the crater over an A-frame, he drags the cable angle and watches tension climb as the angle flattens (T = W / 2 sin θ). The stress test: the cable snaps at a shallow angle. | KEEP-INTERACTIVE. One slider, a vector diagram, a big "aha" | 6 |
| Moments and torque, lever | "Forces and torque" at 12 (reach-back) | THIN | Same lift: the winch drum radius sets cable force vs motor torque | KEEP-INTERACTIVE. Rides the lift toy | 6 |
| Gears: mechanical advantage, speed vs force | None | MISSING | Same lift: choose a winch gear ratio. More force means slower; the motor can't stall and the battery has to last. Trade: fast and weak vs slow and strong | KEEP-INTERACTIVE. A ratio choice inside the lift | 6 |
| Work, energy, power (mechanical) | Electrical power at 3 | THIN | Same lift: work = m·g·h, then hours on the battery. Ties back to the build 3 energy budget | KEEP-LIGHT. One calculation | 6 |
| Friction and traction | None | MISSING | One line inside the lift: the sled drags, so friction adds to the load. Optionally, wheels slip on dust | KEEP-LIGHT. A card only; no friction sim | 6 |
| Braces and trusses (tension vs compression members) | None | MISSING | **Test stand (build 9):** thrust has to go into the ground through a braced frame. He taps each member to predict pull or push, then the stand loads it and colors the members. Only the symmetric two-member joints get solved with trig; the rest come as given colors. **Story candidate:** Hyatt Regency walkway (1981), where a hanger-rod change doubled the load on one connection. | KEEP-INTERACTIVE. Predict-then-reveal; no matrix maths | 9 |
| Beam bending (depth matters, stiffness grows as depth cubed) | None | MISSING | Same stand: pick the main beam as a flat plate, a tube or an I-section of equal mass, and watch the deflection | KEEP-LIGHT. One comparison, scaling as a given value | 9 |
| Buckling of columns | None | MISSING | **Landing legs decision (ascent build):** keep longer legs and they need fatter tubes, because strength falls as 1/L². This adds a mass argument to carry-vs-fold. **Story candidate:** Quebec Bridge (1907), compression chords | KEEP-LIGHT. A curve card; Euler's formula handed over | 11 |
| Momentum, thrust = ṁ·vₑ | Reach-back at 9 and 11 | COVERED | No change. Flag as a Build the Suit prerequisite | n/a | 9, 11 |
| Rotation and moment of inertia | Gimbal at 12; legs inertia | THIN | One line in the legs decision (mass far from the center is hard to turn), and the gimbal at 12 | KEEP-LIGHT | 11, 12 |
| Oscillation and resonance | Build 9 "rattles"; cavitation at 10 | THIN | Name it: the rattle is combustion instability, and pogo at 10 is the feed line coupling to the structure. A one-slider card where forcing frequency matches natural frequency. **Story candidates:** Tacoma Narrows (1940), pogo oscillation | KEEP-LIGHT + VIDEO (video TBD) | 9, 10 |
| Kinematics | Reach-back for 12–13 | COVERED (prerequisite) | Flag as a Build the Suit prerequisite | n/a | 12, 13 |

### Strength of materials and materials
| Fundamental | Current coverage | Status | Proposed fold-in | Tag | Build |
|---|---|---|---|---|---|
| Stress = force/area; hoop vs axial | Build 1 Pressure Balloon; build 8 | COVERED | No change | n/a | 1, 8 |
| Stress concentration | Build 1 corners; the Comet | COVERED | No change | n/a | 1 |
| Stress–strain curve, elastic vs plastic, yield | Build 8 "bulge or crack" | THIN | Tank Lab stress test plots the run on a σ–ε curve: steel stretches first, composite cracks. It becomes a CODE card | KEEP-INTERACTIVE. The curve is drawn from his own run | 8 |
| Ductile vs brittle in the cold | Build 8; Liberty ships and Tipper | COVERED | No change | n/a | 8 |
| Factor of safety (formal) | "Margin" at 4, 11 and 14, informal | THIN | Tank proof test at 8: define FoS = failure load / working load. KAY: "how much margin would you put your mother inside?" Point to NASA-STD-5001 without quoting a number until checked | KEEP-LIGHT | 8 |
| Fatigue | Comet story at 1 | COVERED (story) | No change | n/a | 1 |
| Specific strength, density in material choice | Build 8 trades | COVERED | No change | n/a | 8 |
| Thermal expansion and mismatch at a seal | A day–night beat in d6 (story only) | THIN | Tank flange at 8: steel bolts on an aluminum flange shrink by different amounts at cryogenic temperature, so the seal leaks. Feeds the leak-alarm Bayes beat already in build 8. The Challenger cold O-ring is already in the bank | KEEP-LIGHT | 8 |
| Tolerances and fits | "Joint fit" in d6, one line | THIN | Same flange: a clearance that fits warm binds or gaps cold. Apollo 13's square peg is already a bank story on interface fit | KEEP-LIGHT | 8 |
| Corrosion | Cut in d6 | CUT | Too slow to make dramatic | CUT | n/a |

### Fluids
| Fundamental | Current coverage | Status | Proposed fold-in | Tag | Build |
|---|---|---|---|---|---|
| Static pressure, gas pressure | 1, 2, 8 | COVERED | No change | n/a | 1, 8 |
| Pascal's law and the hydraulic jack (piston ratio: force up, stroke down) | None | MISSING | **Build 10 opener:** the pump skid has to be jacked up and mated under the tanks. He sizes the cylinder diameter ratio, sees the force multiply and the stroke shrink, and counts the pumps. That leads straight into the core idea: a pressurant pushing on propellant is Pascal too | KEEP-INTERACTIVE. Two sliders; Gerry's own example | 10 |
| Pressure head (ρ·g·h), even in Mars gravity and under thrust | None | MISSING | Same build: inlet pressure is tank pressure plus head. That links to the cavitation stress test already in build 10 | KEEP-LIGHT | 10 |
| Flow rate, continuity (A·v) | Nozzle at 9, implied | THIN | 9: narrowing the throat speeds the flow. Supersonic flow speeding up again in the bell is shown as a given visual | KEEP-LIGHT | 9 |
| Pressure drop in a line (pipe diameter, length) | None | MISSING | 10: choose line diameter. Thin lines are light but starve the engine. Drop grows sharply as diameter shrinks, given as a curve | KEEP-INTERACTIVE. One slider against the engine's demand | 10 |
| Pumps and cavitation | Build 10 | COVERED | No change | n/a | 10 |
| Bernoulli | None | THIN | A short KAY card at 10 only: speed up, pressure down, and why the pump inlet cavitates | KEEP-LIGHT | 10 |
| Buoyancy | None | CUT | No natural home on Mars; tangential | CUT | n/a |

### Thermal
| Fundamental | Current coverage | Status | Proposed fold-in | Tag | Build |
|---|---|---|---|---|---|
| Conduction, convection, radiation | Build 4 Heat Leak | COVERED | No change | n/a | 4 |
| Heat balance and radiators | Build 4 | COVERED | No change | n/a | 4 |
| Heat capacity (m·c·ΔT): thermal mass buys time | Build 4 stress test asks "hours until it freezes" | THIN | Same stress test: the answer IS heat capacity ÷ heat leak. Water tanks as a heat battery become a free option | KEEP-INTERACTIVE. Rides Heat Leak | 4 |
| Latent heat and phase change | Boil-off at 8 | THIN | 8: heat leak ÷ latent heat = kg boiled off per night. Fermi first | KEEP-LIGHT | 8 |
| Engine and conversion efficiency (second-law taste) | None | MISSING | 3: the RTG turns only a small fraction of its heat into electricity, and the rest is the build 4 heater. Use the real figure from NASA's MMRTG page, to be checked before use | KEEP-LIGHT | 3 |
| Energy budget, efficiency chain | Build 3 Sol Simulator | COVERED | Add one efficiency step per conversion in 3 and 7 (electrolysis) | KEEP-LIGHT | 3, 7 |

### Electrical (existing ladder is strong)
| Fundamental | Current coverage | Status | Proposed fold-in | Tag | Build |
|---|---|---|---|---|---|
| Loop, Ohm, KVL/KCL, series and parallel, power | E1–E4 | COVERED | No change | n/a | 1, 3 |
| Wire loss (I²R), why higher voltage | None | MISSING | String Builder at 3: a long cable to the solar field. A thin wire heats up and wastes power, and doubling the voltage cuts the loss | KEEP-INTERACTIVE. Rides the existing toy | 3 |
| Batteries: Wh, depth of discharge, cold derating | "Weak in the cold" trade line | THIN | A card at 3 that ties to build 4 cold | KEEP-LIGHT | 3 |
| Divider and sensors | E5 at 4 | COVERED | No change | n/a | 4 |
| ADC: resolution and sampling rate | None | MISSING | 12: the sensor is "noisy and late". Show a step-quantized trace and a sample-rate slider. Too slow a sample rate and the controller chases ghosts | KEEP-LIGHT | 12 |
| Transistor switch, gates, diodes, capacitor | E6–E9 | COVERED | No change | n/a | 5, 6, 9 |
| Motors | None | THIN | Covered by the winch gear ratio at 6 (torque vs speed). No H-bridge | KEEP-LIGHT | 6 |
| AC vs DC | Cut | CUT | The hab is DC. One KAY line at 3 on why Earth's grid is AC (transformers); no toy | CUT (one line) | n/a |
| Op-amps, amplifier | Cut / video-only | CUT/VIDEO | No change | n/a | n/a |

### Control, measurement, method
| Fundamental | Current coverage | Status | Proposed fold-in | Tag | Build |
|---|---|---|---|---|---|
| Open vs closed loop; bang-bang and hysteresis | C2 at 2 | COVERED | No change | n/a | 2 |
| P, PD, then I | C8 at 12 | COVERED | No change | n/a | 12 |
| Units and dimensional checks | M1 at 1–2; Mars Climate Orbiter | COVERED | No change | n/a | 1, 2 |
| Uncertainty and error bars | None (only calibration at 8) | THIN | The prediction log (method step 6) records a range, not a point. Each stress test shows predicted ± vs measured | KEEP-LIGHT. A UI rule, not content | all, from 4 |
| Calibration | 8 leak sensor | COVERED | No change | n/a | 8 |
| Fermi estimation | Threaded through | COVERED | No change | n/a | 1–12 |
| Design process | Method table | COVERED | No change | n/a | all |
| Reliability and risk | Risk thread | COVERED | No change | n/a | all |
| Margins and safety factors | 4, 11, 14 + FoS at 8 | COVERED after fix | See FoS above | n/a | 8 |
| Orbital mechanics | 3, 5, R, 13, 14 | COVERED | No change | n/a | n/a |
| Chemistry for life support and propellant | K1–K10 | COVERED | Don't add | n/a | n/a |

## 4. Code fundamentals ladder (Gerry's addition)

No typing. Each rung is one of four interactions: **reorder blocks** (Parsons), **pick or fill a rule** (IF-card with a number field), **swap a block** in a fixed program, or **watch it run** with a step trace after he locks in a prediction (PRIMM).

| Rung | Fundamental | Fold-in (existing story problem) | Interaction | Tag | Build |
|---|---|---|---|---|---|
| C0 (new) | Sequence | The fried airlock controller at 1: after the gate logic, order five cycle cards (seal inner, pump down, check, open outer...). The wrong order vents the cabin in the sim | Reorder blocks | KEEP-INTERACTIVE (small) | 1 |
| C1 | Boolean logic | Gate grid (existing) | Gate grid | COVERED | 1 |
| C2+ | Variables and conditionals | Scrubber fan at 2: thresholds become named variables (FAN_ON_AT, FAN_OFF_AT) in IF/ELSE cards. One variable gives chatter; two give hysteresis | Fill a rule | KEEP-INTERACTIVE. Rides the existing C2 toy | 2 |
| C3 | State machines | Power manager at 3 (existing), reused at 9 | Draw transitions | COVERED | 3, 9 |
| C4 | Loops | Dish scan at 5 (existing) | Reorder blocks + watch | COVERED | 5 |
| C5+C6 (merged) | Functions and abstraction, BFS to Dijkstra to A* | **Fold BFS from 6 into 7.** One fixed search loop, where he swaps ONE block, "pick next square": oldest first (BFS), then cheapest so far (Dijkstra), then cheapest plus guess (A*). The takeaway: a function is a swappable part | Swap a block + watch frontier | KEEP-INTERACTIVE | 7 |
| C7a (new) | Optimization, greedy heuristic, knapsack | **Resupply manifest (R):** the speed slider sets the cargo mass cap. He picks a packing rule (most valuable first, lightest first, best value per kg) and watches it fill. On the planted manifest, greedy misses the best load by one item. KAY: 30 items is about a billion combinations (2³⁰) | Pick a rule + watch | KEEP-INTERACTIVE | R |
| C7b | Traveling salesman, a taste of NP-hard | **Sample run at 11 (existing):** 8 sites is 8! = 40,320 orders (the plan's "forty thousand"). Nearest-neighbor greedy runs first, then he drags crossing paths apart (the 2-opt idea) to beat it. KAY names it: no known fast method always gets the best answer, and it's an open million-dollar question (P vs NP, Clay prize) | Watch + drag to uncross | KEEP-INTERACTIVE | 11 |
| C8 | Feedback | Balance Bot (existing) | Sliders | COVERED | 12 |
| C9 | Guidance capstone | Ascent Planner (existing) | Runs his machines | COVERED | 13 |

**Code load:** touchpoints go 1, 2, 3, 5, 6, 7, 11, 12, 13 → 1, 2, 3, 5, 7, R, 11, 12, 13. That is still 9, but build 6 is freed for the mechanical work and no build carries more than one code rung. C0 and C2+ ride existing screens, so they add minutes, not toys. To get back to the agreed 8, the cleanest cut is to fold build 3's state machine into build 9's ignition sequencer. That loses the storm-crash hook, so it's Gerry's call.

## 5. Ladders across the builds

- **Mechanical:** pressure and hoop stress (1) → weight and cable tension, vectors (6) → torque and gears, work (6) → stress–strain and FoS (8) → truss and brace, then beam (9) → buckling (11).
- **Fluids:** gas pressure (1–2) → gas law (8) → continuity in the nozzle (9) → Pascal and the jack → pressure head → pressure drop → pumps and cavitation (all 10).
- **Thermal:** heat flow, radiation, heat capacity (4) → RTG efficiency, looking back (3) → latent heat and boil-off, thermal expansion at the seal (8) → combustion energy (9).
- **Electrical (+):** existing E1–E9, plus I²R and batteries (3) and ADC sampling (12).
- **Code:** sequence (1) → variables and conditionals (2) → state machines (3) → loops (5) → functions and search (7) → knapsack greedy (R) → TSP and NP-hard (11) → feedback (12) → guidance (13).

## 6. Physics prerequisites (Build the Suit or an in-world refresher)
Newton's three laws, weight vs mass, vectors as arrows, energy conservation, momentum (9, 11), kinematics (12–13), Kepler (5, 13; already flagged), and torque basics. **Trig (sin/cos) moves to build 6**, earlier than M8's current 12–13. If Build the Suit didn't cover trig, build 6 needs a short KAY refresher. Shadow-length framing works well.

## 7. Heavy-math flags (show visually, hand over as a given value)
- Beam deflection: stiffness ∝ depth³. Show it as a comparison, not a derivation.
- Buckling: Euler P = π²EI/L². Show it as a 1/L² curve.
- Trusses: only symmetric two-member joints by trig; general trusses as given colored output, since they need simultaneous equations.
- Pipe pressure drop: the d⁴ or d⁵ dependence (Hagen–Poiseuille / Darcy) as a given curve.
- Resonance natural frequency: given.
- Supersonic nozzle: given visual.
- T⁴ radiation and Kepler: already given values.
- The combinatorics at R and 11 (2ⁿ, n!) are within the ceiling and actually reinforce the exponential and log thread.

## 8. Load balance
| Build | Adds | Removes | Net |
|---|---|---|---|
| 1 | Sequence cards (C0) | none | **Already the most crowded.** Keep C0 to five cards; make the K1 particle toggle optional |
| 3 | I²R step, battery card, RTG efficiency line | none | Medium. All three ride String Builder or the Sol Simulator |
| 4 | Heat capacity inside the stress test | none | Light build gets one real rung. Good |
| 6 | Crater lift: tension, torque, gears, work, friction card, trig | BFS (moves to 7) | Becomes the mechanics build; roughly even |
| 7 | BFS folded in | none | Slightly heavier, but it's one toy |
| 8 | σ–ε curve, FoS, thermal expansion and fit, latent heat | none | **Watch.** Keep FoS, expansion and latent heat as cards, not toys |
| 9 | Test-stand truss + beam card, continuity, resonance card | none | Medium. One new toy (the stand) |
| 10 | Pascal jack, head, pressure drop, Bernoulli card | none | Was "light on purpose"; now the fluids build. One toy, three steps |
| R | Knapsack packing rule | none | Rides the cargo screen |
| 11 | Buckling card (legs), explicit TSP | none | **Watch.** It's already a red flag for mass closure; keep buckling to a card |
| 12 | ADC card | none | Light add |
| 2, 5, 13, 14 | none or variables cards | none | Unchanged |

**Reordering:** BFS moves from 6 to 7, trig moves from 12 to 6, and the legs buckling card needs the legs decision fixed at 11 (it's currently "the ascent build"; confirm 11 vs 13).

## 9. Video-only and cut
- **CUT:** buoyancy (no home), corrosion (too slow; already cut), AC vs DC as a toy (the hab is DC; one KAY line instead), op-amps and motor drivers (already cut), general truss solving and transfer functions (math too heavy for the payoff).
- **VIDEO (TBD, none verified yet):** resonance (Tacoma Narrows, pogo), full engine cycles (already video), transistor amplifier (already). All URLs still to be found and verified. None invented.

## 10. New story candidates (pass the bank test: important principle + memorable). Facts to verify before writing.
- Hyatt Regency walkway, 1981: load path and connection design. https://en.wikipedia.org/wiki/Hyatt_Regency_walkway_collapse
- Quebec Bridge, 1907: buckling of a compression member. https://en.wikipedia.org/wiki/Quebec_Bridge
- Tacoma Narrows, 1940: wind-driven oscillation, often (loosely) called resonance. https://en.wikipedia.org/wiki/Tacoma_Narrows_Bridge_(1940)
- Pogo oscillation (Saturn V, Titan). https://en.wikipedia.org/wiki/Pogo_oscillation
