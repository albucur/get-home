<!-- Exported from the online Page https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/3dac1979-b8e6-49c1-b65c-b9d24ba62519 on Dec 16 2026. Images embedded in the page are saved beside this file; images stored as page assets could not be exported and are named in brackets. -->

# GET HOME: teaching tracks

*Companion to the mission map. For electrical, code, chemistry and math: the proven order of ideas from respected courses, the misconceptions to build toys around, where each rung lands in the 14 builds, and what the teaching research says to steal.*

## Headlines

> **The spine holds** The plan's ladders mostly match how the best sources sequence these ideas. Gates first, transistors inside later, is exactly what Petzold's Code and MIT 6.002 do. The gaps are a few missing rungs, a couple of sources that need fixing, and one chemistry puzzle we were leaving on the table.

1. Add six missing rungs: relays (build 1), sensors and the voltage divider (4), loops as dish-scan cards (5), the particle model and mass conservation (1 and 2), the gas law (8), and units plus vectors and trig (1 and 12).
2. Split the transistor amplifier off into a video. Teach control as P, then PD, then I, as WPILib does. Re-source state machines to CS Unplugged.
3. Build 7's best puzzle is pure stoichiometry: the full Sabatier loop gives 2 kg of oxygen per kg of methane, but burning it all needs 4. Who fills the gap?
4. Method: open each build with Avram's own attempt (productive failure), lock a prediction before every toy, and make KAY's bank repairs run on his recall (retrieval practice).

## Load across the builds

Builds 1 and 2 run hot (8 and 7 rungs), so the new rungs there ride on existing toys. Builds 4 and 10 carry one each, and 14 none: the late builds are about judgment, not new content.

## The tracks

Spine: Make: Electronics 3rd ed. (hands-on order) and OpenStax Physics ch. 19 (Ohm, series, parallel, power). Ordering checks: MIT 6.002 teaches the digital abstraction (L4) and the MOS switch (L5) right after resistive networks and long before amplifiers (L8 to L12). Petzold's Code builds gates from relays (ch. 6 to 8) and only reveals transistors in ch. 15, 'Is This for Real?'. That backs the plan's gates first, transistors inside later.

| Rung | Build | Toy | Filter | Where KAY bites | Drawn from |
|---|---|---|---|---|---|


| Misconception to design against | Evidence | Toy that exposes it |
|---|---|---|


Steal the UW bulb-ranking task: Avram ranks lamp brightness before every circuit change, then sees the truth. Steal Make's order of 'blow a fuse first, theory after'.

- [Make: Electronics 3rd ed., contents](https://www.oreilly.com/library/view/make-electronics-3rd/9781680456868/xhtml/toc.xhtml)
- [Code 2e, contents (Petzold)](https://www.oreilly.com/library/view/code-the-hidden/9780137909261/toc.xhtml)
- [MIT 6.002 calendar](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/)
- [OpenStax Physics ch. 19, Electrical Circuits](https://openstax.org/books/physics/pages/19-introduction)
- [Practical Electronics for Inventors 4e, contents](https://www.oreilly.com/library/view/practical-electronics-for/9781259587559/xhtml/08_Contents.xhtml)
- [The Art of Electronics 3e, contents](https://artofelectronics.net/wp-content/uploads/2015/01/AoE_3e_table-of-contents.pdf)
- [Lessons in Electric Circuits Vol. I (DC)](https://www.ibiblio.org/kuphaldt/electricCircuits/DC/index.html)
- [McDermott & Shaffer 1992, introductory electricity](https://pubs.aip.org/aapt/ajp/article-abstract/60/11/994/1054059/Research-as-a-guide-for-curriculum-development-An?redirectedFrom=fulltext)
- [Engelhardt & Beichner 2004, DC circuits (DIRECT)](https://export.arxiv.org/pdf/physics/0304040v2.pdf)

## Method: what the research says

| Idea | Finding | Evidence | In Get Home |
|---|---|---|---|
| Interactive engagement | Hake 1998: 62 physics courses, 6,542 students; average normalized gain 0.48 with interactive engagement vs 0.23 traditional. Freeman et al. 2014: 225 studies; lecture-only students were 1.5 times as likely to fail. | text: Strong, but not randomized; tone: success | The whole design: every concept arrives through a toy Avram operates. |
| Predict, then observe | Crouch et al. 2004: students who only watched a demo understood it no better than those who never saw it; predicting first did significantly better. | Moderate: one well-run study | Every toy locks a prediction before it runs. Cheap and the biggest win. |
| Productive failure | Kapur 2008; Sinha & Kapur 2021 meta-analysis of 53 studies: problem first, then instruction, beat instruction first on conceptual knowledge and transfer (g = 0.36), more so when done faithfully. | Moderate: depends on design | Each build opens with Avram's own try on the problem card; KAY then compares it with the canonical answer. |
| Unguided discovery fails | Alfieri et al. 2011: unassisted discovery did worse than explicit teaching (d = -0.38 over 108 studies); guided discovery did better. Kirschner, Sweller & Clark 2006 make the same case. | text: Strong; tone: success | No blank sandboxes. Every toy has a goal, limits and KAY's scaffolds. Struggle is short, then explained. |
| Worked examples, then fading | Sweller & Cooper 1985 (worked examples in algebra); Atkinson, Renkl & Merrill 2003 (remove solved steps one by one). Expertise reversal (Kalyuga et al. 2003): the same help hurts once you know it. | text: Strong for novices; tone: success | The previous crew's solved log entry shows the first case; steps vanish each time; skip it once he's shown mastery. |
| Retrieval practice | Roediger & Karpicke 2006: being tested on a text beat re-reading it on delayed tests. | text: Strong; tone: success | KAY's damaged banks are restored when Avram recalls earlier principles. Retrieval becomes the repair mechanic. |
| Spacing | Cepeda et al. 2006 review: spreading practice out improves retention; the best gap grows with how long you need to remember. | text: Strong; tone: success | Ideas return at growing gaps: pressure 1 to 8, gates 1 to 5, feedback 2 to 12. |
| Interleaving | Rohrer & Taylor 2007: shuffled math problem sets beat blocked sets on a delayed test. | Moderate: mostly math | Stress-test failures mix causes from different tracks, so he has to diagnose which principle bit. |
| Desirable difficulties | Bjork 1994: conditions that slow learning now (spacing, variation, testing) can improve long-term retention. | Framework | Don't polish the struggle away; vary the conditions in each stress test. |
| Concreteness fading | Fyfe et al. 2014 review: start concrete, then fade step by step to the abstract symbol. | Moderate: mostly lab studies | Relay picture, then gate symbol, then truth table; balloon, then free-body cut, then σ = p·r / t. |
| Modeling Instruction cycle | Jackson, Dukerich & Hestenes 2008: teach in model-building cycles (develop the model, then deploy it). | Moderate: quasi-experimental | Toy = build the model; real build = deploy it; stress test = find where it breaks. |
| Simulation design | Wieman, Adams & Perkins 2008 (PhET, Science): sims help when students actively engage, through implicit scaffolding rather than instructions. | Practitioner research | Toy rules: few controls, instant feedback, the hidden variable made visible. |

- [Hake 1998, six-thousand-student survey](https://doi.org/10.1119/1.18809)
- [Freeman et al. 2014, active learning](https://www.pnas.org/doi/10.1073/pnas.1319030111)
- [Crouch et al. 2004, classroom demonstrations](https://mazur.harvard.edu/publications/classroom-demonstrations-learning-tools-or-entertainment)
- [Kapur 2008, productive failure](https://www.tandfonline.com/doi/full/10.1080/07370000802212669)
- [Sinha & Kapur 2021, meta-analysis](https://journals.sagepub.com/doi/full/10.3102/00346543211019105)
- [Alfieri et al. 2011, discovery-based instruction](https://doi.org/10.1037/a0021017)
- [Kirschner, Sweller & Clark 2006](https://www.tandfonline.com/doi/abs/10.1207/s15326985ep4102_1)
- [Sweller & Cooper 1985, worked examples](https://www.tandfonline.com/doi/abs/10.1207/s1532690xci0201_3)
- [Atkinson, Renkl & Merrill 2003, fading](https://doi.org/10.1037/0022-0663.95.4.774)
- [Kalyuga et al. 2003, expertise reversal](https://www.tandfonline.com/doi/abs/10.1207/S15326985EP3801_4)
- [Roediger & Karpicke 2006, test-enhanced learning](https://pubmed.ncbi.nlm.nih.gov/16507066/)
- [Cepeda et al. 2006, distributed practice](https://www.yorku.ca/ncepeda/publications/CPVWR2006.html)
- [Rohrer & Taylor 2007, shuffled problems](https://link.springer.com/article/10.1007/s11251-007-9015-8)
- [Bjork 1994, memory and metamemory](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/RBjork_1994a.pdf)
- [Fyfe et al. 2014, concreteness fading](https://link.springer.com/article/10.1007/s10648-014-9249-3)
- [Jackson, Dukerich & Hestenes 2008, Modeling Instruction](https://files.eric.ed.gov/fulltext/EJ851867.pdf)
- [Wieman, Adams & Perkins 2008, PhET](https://www.science.org/doi/10.1126/science.1161948)

## Where the plan should change

| Plan now | What the sources show | Recommendation |
|---|---|---|
| E5 bundles transistor switch and amplifier at build 5 | 6.002 teaches the switch (L5) well before amplifiers (L8 to L12); Petzold never needs amplification | Split. Switch stays at 5; amplifier becomes a video |
| Ladder note: sources teach transistors before gates | True for Make: Electronics, but Petzold (relays, ch. 6 to 8; transistors ch. 15) and 6.002 (L4 before L5) go gates first | Keep the order; cite Petzold and 6.002 as backing |
| No relays | Petzold and Make both go relay to gate | Relay skin on the build-1 gate grid; AND is series, OR is parallel |
| Make: Electronics cited by 1st-edition chapter names | The 3rd edition (2021) is organized by Section and Experiment | Re-cite to the 3rd edition |
| C3 state machines cite Nand2Tetris Project 3 | Project 3 is now 'Memory'; state machines aren't a Nand2Tetris topic | Cite CS Unplugged's Finite State Automata |
| Code jumps from state machines to BFS | CS50 and PRIMM put sequence, loops and conditions first | Add C4, the dish scan, at build 5 |
| C6 exact optimization via dynamic programming, from 6.006 | 6.006 covers DP (L15 to 18) but not this routing problem | Brute force vs greedy on screen; DP is KAY's given value |
| C7 'PID' | WPILib teaches P, then D, adds I last, warns of windup, prefers feedforward | P, then PD, then I; windup as the stress test |
| Chemistry starts at partial pressure | Modeling Instruction starts with particles and energy before stoichiometry | Add K1 particles (build 1) and K3 mass conservation (build 2) |
| Build 8 has no chemistry | OpenStax 9.2, ideal gas law | Add K9: why store propellant cold |
| Fuel factory as one recipe | Full loop gives 2:1 oxygen to methane by mass; complete burn needs 4:1 | Make the oxygen gap the build-7 puzzle; MOXIE as the third way |
| Math ladder lacks units and vectors | The brief lists both; builds 12 and 13 need thrust components | Add M1 units and M8 vectors and trig |
| Build 1 already carries the most | With the additions it holds 8 rungs | K1 and E2 ride on existing toys as overlays and skins, not new toys |

## Still to verify

1. Exact Make: Electronics 3rd-edition experiment that introduces diodes (Section Three, near Experiment 13).
2. Garnett & Treagust 1992: exact wording of the 'electrons through the electrolyte' finding.
3. Sinha & Kapur 2021: the effect size under high fidelity (secondary sources disagree, so it's left out).
4. Toy feasibility ratings are judgment against Build the Suit's toy level, not prototypes.

## The tracks: every track

### Electrical

Spine: Make: Electronics 3rd ed. (hands-on order) and OpenStax Physics ch. 19 (Ohm, series, parallel, power). Ordering checks: MIT 6.002 teaches the digital abstraction (L4) and the MOS switch (L5) right after resistive networks and long before amplifiers (L8 to L12). Petzold's Code builds gates from relays (ch. 6 to 8) and only reveals transistors in ch. 15, 'Is This for Real?'. That backs the plan's gates first, transistors inside later.

| Rung | Build | Toy | Filter | Where KAY bites | Drawn from |
|---|---|---|---|---|---|
| E1 Closed loop: current, voltage, resistance, short circuit | 1 | Circuit Bench: lamp with an ammeter on each side; light it with one wire first; short it and the fuse goes | Keep | The lamp is lit. Is less current coming out the far side, or less of something else? | Make 3e Exp. 1 to 3 · OpenStax Physics 19.1 · 6.002 L1 (KVL, KCL) |
| E2 Switches and relays as logic: AND is series, OR is parallel (new) | 1 | Relay skin on the gate grid: click a coil, the contact snaps, the door logic follows | Simplify | Two switches in a row. What has to be true for the door to open? | Petzold, Code 2e ch. 6 to 8 · Make 3e Exp. 7, Investigating a Relay |
| E3 Series vs parallel, with numbers | 3 | String Builder: shade one panel, watch a series string sag; predict lamp brightness before each change | Keep | You added a second battery. Did you buy more voltage or more hours? | OpenStax Physics 19.2 to 19.3 · Lessons in Electric Circuits Vol. I ch. 5 |
| E4 Power and the energy budget, P = V × I | 3 | Inside the Sol Simulator | Keep | Which load do you unplug first, and who pays for it? | OpenStax Physics 19.4 |
| E5 Voltage divider and sensors (new) | 4 | Thermistor Probe: drag the temperature, watch the divider voltage and the reading; a broken wire reads a 'perfect' value | Simplify | Your sensor says minus 20. How would you know it's lying? | Art of Electronics 3e §1.2.3, Voltage dividers · Practical Electronics for Inventors 4e ch. 6, Sensors |
| E6 Transistor as a switch | 5 | Tap and Flow: a tiny current opens a big one | Keep | The relay worked. Why replace it? | Make 3e Exp. 10, Transistor Switching · 6.002 L5, MOS switch |
| E7 Gates from transistors: the reveal | 5 | The sol-1 gate, opened: relays swapped for transistors, same truth table | Keep | Same truth table, no clicking. What actually changed? | Petzold ch. 15 · Nand2Tetris Project 1 · 6.002 L4 to L5 |
| E8 Diodes as one-way valves | 6 | Diode overlay on String Builder: reverse-polarity harness, bypass diode on a dusty panel | Keep | One panel is dusty. Why does the whole string suffer, and what lets the current walk around it? | Make 3e Section Three (diodes near Exp. 13; exact page to verify) |
| E9 Capacitors and time: the igniter charge (new) | 9 | Charge curve as a given shape; one timing slider | Simplify | The spark has to arrive within a few milliseconds. What stores it until then? | Make 3e Exp. 9, Time and Capacitors; Exp. 22, Flipping and Bouncing |
| E10 Transistor as an amplifier | 5 | Split off from the switch; link a video | Video-only | None | 6.002 L8 to L12 (after digital) · Art of Electronics ch. 2 |
| Motor drivers, op-amps, AC | None | Too much build effort for the payoff | Cut | None | PEI 4e ch. 8, 15 · AoE ch. 4 |

| Misconception to design against | Evidence | Toy that exposes it |
|---|---|---|
| Current gets used up by the lamp | McDermott & Shaffer 1992; Engelhardt & Beichner 2004 (PER studies) | E1: ammeters on both sides of the lamp |
| The battery pushes out a fixed current, whatever is attached | Same two studies; the most-used wrong idea in DIRECT | E3: add a parallel lamp and predict the brightness first |
| The order of parts, or the direction of flow, changes the brightness | McDermott & Shaffer 1992 | E3: swap-order toggle |
| Parallel branches never affect each other | McDermott & Shaffer 1992 | E3 stress test: a branch not wired straight to the battery |
| Potential and potential difference are the same thing | McDermott & Shaffer 1992 | E1, E5: wires colored by voltage, as OpenStax 19.2 draws them |
| A bulb lights with one wire to one terminal | McDermott & Shaffer 1992 | E1 opening challenge |

Steal the UW bulb-ranking task: Avram ranks lamp brightness before every circuit change, then sees the truth. Steal Make's order of 'blow a fuse first, theory after'.

Links: [Make: Electronics 3rd ed., contents](https://www.oreilly.com/library/view/make-electronics-3rd/9781680456868/xhtml/toc.xhtml); [Code 2e, contents (Petzold)](https://www.oreilly.com/library/view/code-the-hidden/9780137909261/toc.xhtml); [MIT 6.002 calendar](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/); [OpenStax Physics ch. 19, Electrical Circuits](https://openstax.org/books/physics/pages/19-introduction); [Practical Electronics for Inventors 4e, contents](https://www.oreilly.com/library/view/practical-electronics-for/9781259587559/xhtml/08_Contents.xhtml); [The Art of Electronics 3e, contents](https://artofelectronics.net/wp-content/uploads/2015/01/AoE_3e_table-of-contents.pdf); [Lessons in Electric Circuits Vol. I (DC)](https://www.ibiblio.org/kuphaldt/electricCircuits/DC/index.html); [McDermott & Shaffer 1992, introductory electricity](https://pubs.aip.org/aapt/ajp/article-abstract/60/11/994/1054059/Research-as-a-guide-for-curriculum-development-An?redirectedFrom=fulltext); [Engelhardt & Beichner 2004, DC circuits (DIRECT)](https://export.arxiv.org/pdf/physics/0304040v2.pdf)

### Code

Spine: Nand2Tetris and Petzold for hardware logic; CS50 for first programs; MIT 6.006 (BFS L9, Dijkstra L13, dynamic programming L15 to 18) and CS50 AI Lecture 0 (DFS, BFS, greedy best-first, A*) for search; WPILib for control. No free-form typing: cards, grids, diagrams and sliders.

| Rung | Build | Toy | Filter | Where KAY bites | Drawn from |
|---|---|---|---|---|---|
| C1 Boolean logic and truth tables | 1 | Gate grid with the relay skin | Keep | Say the rule in words first. Now, which row of the table kills him? | Nand2Tetris Project 1 · Petzold ch. 6 to 8 |
| C2 Memory and feedback: latch, hysteresis, bang-bang | 2 | Gate grid plus a memory cell; on and off thresholds for the fan | Keep | The fan obeys you perfectly. So why is it chattering? | Nand2Tetris Project 3, Memory · Petzold ch. 17 · WPILib bang-bang |
| C3 State machines | 3, 9 | State diagram editor: fixed states, Avram draws the transitions | Simplify | It's night and a storm. Which state are you in, and who decided? | CS Unplugged, Finite State Automata |
| C4 Sequence, loops, conditions: the dish scan (new) | 5 | Command cards in Parsons style: sweep the dish, keep the strongest bearing | Simplify | Predict where the dish stops before you press run. | CS50x Week 0 · PRIMM · Parsons problems |
| C5 Breadth-first search | 6 | Rover grid with the frontier glowing | Keep | Is the first path you found the shortest? How do you know? | MIT 6.006 L9 · CS50 AI Lecture 0 |
| C6 Dijkstra, then greedy best-first, then A* | 7 | Terrain costs; greedy races A* into a crater on a purpose-built map | Keep | Your guess pointed straight at the plant. Why did it walk you into the crater? | MIT 6.006 L11, L13 · CS50 AI Lecture 0 |
| C7 Exact optimization vs greedy | 11 | Sample run: greedy vs brute force with a routes-checked counter; DP named by KAY as a given | Simplify | Greedy came out a bit worse. Is that worth checking forty thousand routes? | MIT 6.006 L15 to 18 (DP; the sample-run problem itself isn't in the list) |
| C8 Feedback: P, then PD, I last | 12 | Balance Bot tuning sliders; setpoint jump as the stress test | Keep | You doubled the gain. Why is it worse? | WPILib, Introduction to PID; Common Control Loop Tuning Issues |
| C9 Closed-loop guidance capstone | 13 | Ascent Planner flies his state machine, planner and controller | Keep | Which of your three machines is in charge right now? | Capstone of C3, C6, C8 |

| Misconception to design against | Evidence | Toy that exposes it |
|---|---|---|
| The computer understands what I meant | Pea 1986: intentionality, egocentrism and parallelism 'superbugs' | KAY runs his cards literally, with a step trace |
| No picture of what the machine does step by step | du Boulay 1986, the 'notional machine' | Every toy shows its state: latch value, current state, frontier |
| All the lines run at once | Pea 1986 (parallelism) | C3: the state machine ticks visibly |
| A good-looking guess is the best route | CS50 AI shows greedy best-first is not optimal | C6, C7: greedy loses on a map built to fool it |
| More gain is always better; the integral term fixes everything | WPILib: oscillation, integral windup | C8 stress test |

PRIMM (Predict, Run, Investigate, Modify, Make) for every card set. Use-Modify-Create as the arc from build 1 to 13. Parsons problems (arrange given cards) match writing or fixing code for learning, in less time (Ericson et al. 2017).

Links: [Nand2Tetris projects](https://www.nand2tetris.org/course); [CS50x Week 0, Scratch](https://cs50.harvard.edu/x/weeks/0/); [CS50 AI Lecture 0, Search](https://cs50.harvard.edu/ai/notes/0/); [MIT 6.006 Spring 2020 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/); [Introduction to PID](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/introduction-to-pid.html); [Common Control Loop Tuning Issues](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/common-control-issues.html); [Bang-bang control](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/controllers/bang-bang.html); [Finite State Automata (Treasure Hunt)](https://classic.csunplugged.org/activities/finite-state-automata/); [PRIMM (Sentance, Waite, Kallia 2019)](https://www.tandfonline.com/doi/full/10.1080/08993408.2019.1608781); [Use-Modify-Create (Lee et al. 2011)](https://dl.acm.org/doi/10.1145/1929887.1929902); [Parsons vs fixing and writing code (Ericson et al. 2017)](https://dl.acm.org/doi/10.1145/3141880.3141895); [Pea 1986, conceptual bugs in novice programming](https://web.stanford.edu/~roypea/RoyPDF%20folder/A28_Pea_86.pdf); [du Boulay 1986, difficulties of learning to program](https://journals.sagepub.com/doi/10.2190/3LFX-9RRF-67T8-UVK9)

### Chemistry

Spine: the AMTA Modeling Instruction chemistry storyline (simple particle, particles in motion, energy, compounds, mass, rearranging atoms, stoichiometry, then equilibrium), with OpenStax Chemistry 2e for content. Central Science and Atkins' Chemical Principles follow the same broad order; Atkins is too deep for this age, so ordering only.

| Rung | Build | Toy | Filter | Where KAY bites | Drawn from |
|---|---|---|---|---|---|
| K1 Particle model: gas pressure is collisions (new) | 1 | Particle toggle on the Pressure Balloon, about 100 dots | Keep | Nothing is touching the wall from inside. So what's pushing it? | Modeling Chemistry Units 1 to 2 · OpenStax Chemistry 2e 9.1, 9.5 |
| K2 Partial pressure | 1, 2 | Mix bars in the Crew Air Tank | Keep | Same pressure, less oxygen. Can you still breathe? | OpenStax 9.3 |
| K3 Conservation of mass; balancing equations (new) | 2 | Atom tiles balance LiOH and CO2; the used canister sits on a scale | Keep | The canister got heavier. Where did that come from? | OpenStax 4.1 · Modeling Unit 7 |
| K4 Moles and stoichiometry | 2 | Canister calculator: crew-sols per kilogram | Keep | Ballpark first: how many canisters for 30 sols? | OpenStax 3.1, 4.3 · Modeling Units 5, 8 to 9 |
| K5 Electrolysis: energy in, ratios out | 6 | Electrolyzer: power in, gas out at 2 to 1 by volume | Simplify | Twice the hydrogen bubbles. Twice the hydrogen mass? | OpenStax 17.7 |
| K6 Sabatier and the oxygen gap | 7 | Recipe board: the full loop gives 2 kg of oxygen per kg of methane; burning it all needs 4 | Keep | Your recipe is short of oxygen. Which machine fills the gap, and what does it cost? | OpenStax 4.3 to 4.4 · arithmetic in the note below |
| K7 Oxygen straight from CO2 (MOXIE) (new) | 7 | A third way on the option board | Simplify | Oxygen from thin air. Why not do only this? | NASA MOXIE (solid oxide electrolysis) |
| K8 Equilibrium yield (a given value) | 7 | Pull water out, watch the yield bar rise | Simplify | You can't change the rule. What can you change? | OpenStax 13.1, 13.3, Le Châtelier |
| K9 Gas law and density: why store it cold (new) | 8 | Tank Lab: same mass as gas or as liquid; volume from PV = nRT | Keep | Why not just keep it as gas? | OpenStax 9.2 · Modeling Unit 2 (phase energy) |
| K10 Energy in reactions: breaking bonds costs, making them pays | 9 | Energy bar graph, Modeling Instruction style | Keep | Breaking bonds releases the energy. True? | OpenStax 5.3, 7.5 · Modeling Unit 3 |

| Misconception to design against | Evidence | Toy that exposes it |
|---|---|---|
| Burning destroys mass; gases weigh nothing | RSC 'Beyond appearances'; middle-school combustion study (EJMSTE) | K3, K10: weigh it in a sealed vs open box |
| Breaking bonds releases energy | Boo 1998, J. Res. Sci. Teaching | K10: bar graph makes the cost and payback visible |
| Electrons travel through the solution in electrolysis | Garnett & Treagust 1992 (finding wording to verify) | K5: electrons stay in the wires, ions move in the water |
| Mole ratio equals mass ratio | Design hunch, not from a study | K5, K6: bubbles vs scale |
| Overload from switching between what you see, particles and symbols | Johnstone 1991, three levels | Every chem toy shows all three, linked, one at a time first |

Modeling Instruction's energy bar graphs are cheap and slick on screen. POGIL's explore, invent, apply cycle fits the toys; its research is positive but uneven (J. Chem. Ed. 2020 review).

Links: [Chemistry 2e](https://openstax.org/details/books/chemistry-2e); [Chemistry Storylines](https://www.modelinginstruction.org/wp-content/uploads/2022/03/chemistry-storylines-2.pdf); [Unit 2 sample: energy bar graphs](https://www.modelinginstruction.org/wp-content/uploads/2017/08/unit-2-sample.pdf); [Chemistry: The Central Science](https://www.pearson.com/en-us/subject-catalog/p/chemistry-the-central-science/P200000006933/9780137542970); [Chemical Principles (Atkins, Jones, Laverman)](https://books.google.com/books/about/Loose_Leaf_Version_for_Chemical_Principl.html?id=CtZbCwAAQBAJ); [A review of research on POGIL](https://doi.org/10.1021/acs.jchemed.0c00355); [Johnstone 1991, why science is difficult to learn](https://onlinelibrary.wiley.com/doi/10.1111/j.1365-2729.1991.tb00230.x); [Boo 1998, bonds and energetics](https://onlinelibrary.wiley.com/doi/10.1002/(SICI)1098-2736(199805)35:5%3C569::AID-TEA6%3E3.0.CO;2-N); [Garnett & Treagust 1992, electrochemistry](https://doi.org/10.1002/tea.3660290204); [Conservation of mass during combustion](https://doi.org/10.29333/ejmste/91664); [MOXIE](https://science.nasa.gov/resource/moxie-all-tucked-in/)

### Math

Spine: Common Core high-school standards for order, Art of Problem Solving's sequence (Prealgebra, Introduction to Algebra, then Counting & Probability) for depth, Polya for the habit. Ceiling: logs at the rocket equation; anything harder is a visual plus KAY's given value.

| Rung | Build | Toy | Filter | Where KAY bites | Drawn from |
|---|---|---|---|---|---|
| M1 Units and ratios (new) | 1, 2 | Unit chips on every calculator; mismatched units won't snap | Keep | Pounds or newtons? Mars Climate Orbiter asked too late. | Common Core HSN-Q.A.1 |
| M2 Formulas as tools: rearranging | 1 | Hull sliders on σ = p·r / t | Keep | Which knob do you actually control? | Common Core HSA-CED.A.4 |
| M3 Estimation and orders of magnitude | 2 | The ballpark ritual: guess logged before the toy | Keep | Ten, a hundred or a thousand? | Polya, How to Solve It |
| M4 Independence and compounding risk | 1, 2, 10 | Risk ledger | Keep | One percent a sol. Safe for 500 sols? | Common Core HSS-CP.A.2 |
| M5 Conditional probability | 5 | Link reliability tree | Keep | Given the beacon is silent, how likely is the dish broken? | Common Core HSS-CP.A.3 |
| M6 Bayes with natural frequencies | 7, 8, 9 | Tree of 1,000 imagined test firings | Keep | Out of 1,000 good valves, how many would fail this test anyway? | Gigerenzer & Hoffrage 1995 |
| M7 Exponentials and logs (the ceiling) | 11 | Rocket-equation slider; log from the old table | Keep | Twice the fuel. Twice the speed? | Common Core HSF-LE.A.4 |
| M8 Vectors and basic trig (new) | 12, 13 | Thrust arrow splits into up and sideways; sin and cos from KAY's table | Keep | You tilted 10 degrees. How much of your push still fights gravity? | Common Core HSN-VM.A.1 · Build the Suit's sine table |

| Misconception to design against | Evidence | Toy that exposes it |
|---|---|---|
| Mixing up P(A given B) with P(B given A); ignoring base rates | Gigerenzer & Hoffrage 1995: frequency formats improved Bayesian answers without instruction | M6: counts, never percentages, until the end |
| Adding small risks instead of compounding them | Design hunch | M4: ledger shows both and lets the sols run |
| Numbers without units | Mars Climate Orbiter (story, not a study) | M1: unit chips |
| Everything scales linearly | Design hunch | M3, M7: double it and see |

Polya's four steps are already the plan's method. AoPS books suit optional 'hard mode' problems for a strong kid.

Links: [AoPS curriculum recommendations](https://artofproblemsolving.com/store/recommendations); [Polya's four steps (How to Solve It)](https://www.ms.uky.edu/~carl/ma310/spring03/polya/Polya.htm); [HSN-Q.A.1, units](https://www.thecorestandards.org/Math/Content/HSN/Q/A/1/); [HSF-LE.A.4, logarithms](https://tasks.illustrativemathematics.org/content-standards/HSF/LE/A/4); [HSN-VM.A.1, vectors](https://tasks.illustrativemathematics.org/content-standards/HSN/VM/A/1); [Gigerenzer & Hoffrage 1995, frequency formats](https://library.mpib-berlin.mpg.de/ft/gg/GG_How_1995.pdf)
