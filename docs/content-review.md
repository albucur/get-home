# GET HOME: Content Review (master file)

For Gerry's review. Revision 2, Tuesday, Dec 15, 2026 (ET). **This is the one master file for the project.** It is built on the structure of the Draft 7 Page ("GET HOME: content review"), which Gerry knows, and merges in everything from Draft 8 (the Word outline) and from Draft 6 ("mission map") where Draft 7 had left detail out. Where a newer decision disagrees with older text, the newer decision is used and the conflict is logged in section 27, Open questions.

It covers the premise, the cast, the world and its look, the intro, all 14 builds and the resupply with their teaching threads and stories, the full branch walk, the problems found, the fact checks, the Fermi and orbit map, the game systems, the clue trail, the Plants and Payoffs ledger, and how the work is produced.

Status words: **Live** means built and on the live site. **Decided** means Gerry has settled it. **Proposed** means suggested but not yet approved. **Open** means it waits on Gerry. Anything not verified is marked "to verify".

Live site: https://albucur.github.io/get-home/ (BUILD 0.5.0 · M13).

[[TOC]]

## What's new in revision 2 (v05)

Revision 2 folds in the changes Gerry approved on Dec 15 (the pending list) and the v05 patch list (items 1 to 22, plus M13, Avi's Notes). Everything below is **Live** in BUILD 0.5.0 unless marked.

**Approved story and voice changes**
- **The Argo is the one ship.** It carried the family from Earth to Mars, waits in Mars orbit, and is the ship they dock with to go home. The placeholder "Homeward" and "the return ship" are gone. **Kestrel** stays the name of the lander (their ride from the surface up to the Argo).
- **The Argo pun, intro beat 6.** KAY names the ship first, right after "Then we get all four of you home":
  - KAY: "The Argo is still up in orbit, waiting for us. The ride up to it is outside."
  - AVI: "Argo. Like Jason and the Argonauts?"
  - KAY: "Same name. Jason sailed out, grabbed his prize, and sailed home."
  - KAY: "We signed up for that story. Turns out we're in the Odyssey."
  - AVI: "The one where it takes ten years to get home."
  - KAY: "Let's beat that."
  It plants the Odyssey thread that pays off in build 5's Odysseus and Nostos gag (plant 16).
- **Avi.** The hero is Avi in dialogue and as the default player name; "Avi (Avram)" appears once, in Characters. "Yo" for Yohan in Avi's lines where natural: Leg 1 has no lines about Yohan yet, so there was no natural place; it applies from Leg 2.
- **Final voice cast, wired in.** Narrator Kokoro am_michael (speed 1.0); Mom Edge Michelle (-3%, -2 Hz); hab system Edge Aria (-6%, -2 Hz); Dad Kokoro am_santa (speed 0.88, ready, no Dad lines yet); KAY and Avi unchanged. All 56 intro clips regenerated.
- **Kestrel name beat (Proposed, not built).** Gerry kept Kestrel and asked for a beat explaining it. A kestrel is a small falcon that hangs dead still facing into the wind, then drops onto its target, which is a lander's job. Draft, for the window beat or the first walk out to the lander:
  - AVI: "Why Kestrel?"
  - KAY: "Small falcon. It hangs dead still in the wind, then drops right on target."
  - AVI: "Well, it dropped."
  - KAY: "The hanging-still part needed better radar."
  The radar line nods to the descent-log mystery (plant 17).

**v05 patch list (Live)**
- **Text and instructions (M8).** Body text one point larger; the Stories panel size is the standard for every right-hand box, pop-up and law card. The bottom bar is the instructions board: the current step shows there with an orange Go ring and a gentle pulse (still for players who turn motion off). Any tap target on the art is orange and pulses, and the bar repeats it. After the five-step order, the next prompt asks for the interlock logic (AND or OR). The leftover "Next Beat" label is now NEXT. Every back button carries ◂ (◂ MAIN DECK, ◂ BACK TO BUILD).
- **Pop-ups, navigation and progress (M9).** One pop-up standard with an orange ✕ CLOSE (and Escape), including the logic-gate card. A law opened from anywhere closes back to where it was opened. "File It" became **ADD TO THE CODE**, and the card flies into the drawer. Orange marks the next step only: finished Legs and builds show COMPLETED with a big check, and the orange moves on. The scrubber field test ends with KAY's result and a validation pop-up before Stories.
- **Teaching fixes (M10).** A **Units** section in THE CODE (Pa, kPa, MPa, N, kg, J, W, ppm, mm, sol), and every unit in running text is tappable for a short explanation. Formulas always sit on their own line. Hoop stress uses σ<sub>h</sub> consistently. The scrubber chart labels no longer overlap. The hysteresis card is offered during the fan fix, where the word first appears. Lost Memories show only what the player has reached; later files appear dimmed and marked CORRUPTED.
- **Tool and parts picker (M11).** A reusable "pick your tool or part" pop-up, filled from what each build has. First use: what to seal the tear with, in intro beat 10. Wrong picks get KAY's reason and the picker stays open.
- **Fixes (M12).** A new game starts with nothing decrypted. Back and Close now follow the actual path after in-app links (going back to a build from a blueprint no longer skips a step).
- **Avi's Notes (M13).** See section 19 and plants 18 and 19.

## 1. What changed since Draft 7

- **Ending.** The mission ends with a docking in Mars orbit with the Argo, the one ship that brought them out (the Gemini 4 rendezvous and the Gemini 8 stuck-thruster stories), then the trip back, then a meeting with a shuttle in low Earth orbit that takes them down. There is no Earth reentry in the game. The blue-marble arrival is the finale image.
- **Landing legs.** Whether the ascent vehicle's legs fold or are dropped is decided inside build 11 (Every Gram Counts), where the buckling card also lives. The exact build for buckling is written here as "ascent build (11 or 13, to confirm)".
- **Oxygen gap.** Build 7's oxygen gap applies only when the hydrogen comes from Earth. Hydrogen made from Mars ice brings its own oxygen.
- **Resupply.** There is one resupply ship. It is ordered after build 5 and lands about build 11, whatever speed he picks. The speed choice changes only how much cargo fits. This settles Draft 7's open question about arrival timing.
- **Fundamentals audit approved.** New mechanical, fluids and thermal ladders, and an extended code ladder, are folded into existing builds as sub-steps of problems the story already poses. Cut: buoyancy, corrosion, AC vs DC. Coding in 9 builds instead of 8 is fine with Gerry, which settles Draft 7's code-load problem.
- **Typed code.** Most coding stays multiple choice, selectors and drag-the-blocks. Typed code appears only at 2 or 3 peak moments, starting with build 13. The browser checks the code against tests; later a small server calls Grok for KAY's hints.
- **Approved intro.** KAY starts offline and Avi brings her back by resetting a tripped breaker. Her glitchy boot includes the 91 = 7 × 13 prime check and a nameless nod to The Martian. The descent log is out of the opening. The override line is "Noted. Proceed with landing." The intro is built and live, ten beats.
- **Descent-log clue trail.** A subplot of clues spread through the game, ending at the final Go/No-Go.
- **Plants and Payoffs.** Every clue and setup is logged in its own section (section 21) and in PLANTS.md in the repo.
- **Yohan.** Avi's younger brother, about 9, joins in Leg 2 through an airlock reveal. He is a semi-NPC who keeps breaking things, which teaches testing at and beyond the edges of a design. His "Martian friend" is the archived adult KAY on the rover's backup system.
- **"Leg".** The old story-unit name is replaced by "Leg". Leg 1 · The Hab is builds 1 and 2.
- **Nostos** is cultivated throughout: headers, the "Nostos Base" callsign, the patch, KAY and Mom lines, the Log, and the build 5 Odysseus gag (decided for build 5).
- **Libraries.** THE CODE, Blueprints, Origin Stories and KAY's Lost Memories open from wide drawers at the bottom of Main Deck. A fifth library, Avi's Log, is planned for the next plan.
- **Top control strip.** Always shows MAIN DECK. Save/Restore and Demo Mode are planned for it.
- **Voices and sound.** The intro has 14 sound effects and all its spoken lines voiced (56 since v05) with the final cast: KAY and Avi on Edge voices, the narrator and Dad on Kokoro, Mom and the hab system on Edge. It auto-plays.
- **Layout.** Full-width stage, bigger fonts, icons and bars, no page scrolling, and all new art generated once at the sizes in the layout spec.
- **Teaser vs trailer.** The recommendation is to make both, teaser first. Waiting on Gerry.
- **Live state.** BUILD 0.4.0 · M7: title, intro, and Leg 1 (builds 1 and 2).
- **This merge.** Draft 7's branch walk, problems found, fact checks, garden check and Fermi and orbit map are restored in full. Draft 8 is superseded by this file.

## 2. What Draft 7 changed since Draft 6 (kept for the record)

- **Setup:** both parents are in pods. Mom is the Commander, Dad the pilot, plus the surgeon. Crew of four, Avi (14) awake alone.
- **Running gag:** a broken scheduler plays the parents' pre-recorded reminders. Mom nags with care; Dad's SEAL, pilot and Aristotle lines turn out motivating, and KAY corrects the misattributions. In build 12 Avi finds the bug and chooses whether to fix it.
- **KAY** is a teen hologram, about 15: still Socratic, dry and scrambled. Adult KAY is archived for another role (now the rover hook, section 11).
- **Nostos** is the mission and the base. Avi asks, KAY tells him about Odysseus, and he jokes they'd better beat ten years or it's "Nostos Two". The patch is a chevron over the Mars limb, Earth above, no lettering.
- **Fermi estimation** runs through the course: KAY asks for an order-of-magnitude guess before the real value, about one or two per build, not every build.
- **Orbit math as applied math:** Kepler places Earth for the dish in build 5 and gives the light delay, then returns for the departure window and the climb in 13. Kepler is a physics prerequisite.
- **Resupply:** Avi also sets the cargo ship's speed. Faster costs more fuel, so less cargo fits. Shown as a slider and a curve. (Draft 7 also said faster arrives sooner; the later decision is that arrival stays about build 11 and speed changes only cargo mass.)
- **Build 2:** a Socratic brainstorm leads to Avi's eureka that a garden is a machine that removes CO2, then a Fermi check on plant area. It helps but can't replace the scrubbers, so it's a trade-off option.
- **The Socratic brainstorm** becomes a named, recurring way solutions are reached.
- **Art:** interiors a little brighter, not washed out.
- **Carried from overnight:** build 7's oxygen-gap correction, and the intro's Everest line (about twenty minutes).

## 3. Premise and the filter

**Logline.** Fourteen-year-old Avi wakes nine hours early on Mars, in a crashed hab, with three sleeping crew he can't wake, one of them his mother, and a brilliant AI who can't trust her own memory. The ride home is in orbit. The way up is a broken lander. Bring them home.

**The filter.** Teaching is the unspoken goal. Every topic and toy must also be super-engaging, true to the Get Home world, and buildable slick in the app without heavy code or cartoonish art. If it fails that test, it is cut or becomes a video to watch, however good the teaching.

| Piece | What it is |
|---|---|
| Premise | Stranded on Mars. The only ride home is one you build from local resources, a short list of spare parts and one resupply ship. |
| Currency 1 | TIME, counted in sols. Earth checks cost time: about 4 to 24 minutes each way depending on planet positions, which becomes sols lost waiting. |
| Currency 2 | MATERIALS, a finite inventory: spare parts and scrap, plus the resupply manifest filled months ahead. |
| Thread | RISK, a running ledger. Parts add failure odds, tests update them, redundancy buys them down, and curveballs test them. |
| Companion | KAY, an AI hologram who asks instead of tells. A Socratic flight engineer with damaged memory banks. |
| The rule | Everything is a trade-off. Each build has 2 or 3 defensible designs; you stress-test yours until it fails, then iterate. |
| Safety net | Always completable. Choices change budgets, not what comes next. A weak design costs sols and margin, never the mission. |
| Rule | Learn all, choose one. Every toy covers all options before the choice, so no branch skips a teaching goal. |

**What happened (setup).** The crew of four flew for seven months in torpor. Wake-up was scheduled for after landing, in the hab. With the crew asleep, the go to descend was made ahead of time. KAY flagged rising dust and a degraded radar and asked for one more orbit. The reply: "Noted. Proceed with landing." Dust fooled the radar. Kestrel, the lander, came down hard, folded a leg and tore the hab seam. KAY's reference banks shook loose; her reasoning survived. The impact interrupted revival: three pods dropped into safe-hold, and Avi's kicked into early wake-up. The revival gear is wrecked, and the surgeon is one of the sleepers. What's left: a crippled lander, a leaking hab, a short inventory of parts and scrap, a locked launch-critical crate, and a fuel plant 4 km away that went quiet months before they arrived.

**Goal and clock.** Get everyone up to the Argo in orbit: rebuild Kestrel's ascent stage, make its propellant on Mars, fly it to orbit, dock. The pods fly as payload and are never on the cut list. The best departure is about 480 sols away; leaving late is possible but costs propellant, so the deadline is soft. No crewed ship can come in time: the next normal Earth window is over a year out.

**Tone, and The Martian.** Wry, tense, warm. Funny in the gaps, never grim. Danger is felt through gauges and budgets. The Martian is the obvious influence, and the game says so with a nameless nod in the intro, then twists it: Watney waited to be rescued; Avi is carrying people and builds the ride himself. Dialogue is punchy but plainly readable. Text is cheap, so stories are told fully, without making screens dense.

## 4. Characters

| Who | Who they are |
|---|---|
| **Avi (Avram)** | 14, blue hair, black hoodie. Quick and cocky, quiet when it counts; theatrical when goofing; hates being told things; would rather try it than read about it. The mission's youngest passenger, with a junior job logging the hab's systems. Interests for scenes and puns: ice hockey, drums, volleyball; loves manga. His name is one setting (default Avi) that all text uses, so it can later be the player's name. The art stays Avi. |
| **KAY** | The mission's flight-engineering AI, now a teen hologram, about 15, so Avi can relate. Named after Katherine Johnson, whom John Glenn asked to check the new computer's numbers by hand. Cyan, human, dry, precise, Socratic. Her reasoning survived the crash; her memory banks did not, so she asks instead of tells. Gets steadier, and a little warmer, as banks come back. |
| **Mom** | The Commander, in a pod in safe-hold. Her recorded reminders play through a broken scheduler: caring nags. |
| **Dad** | The pilot, in a pod. His recorded lines are SEAL sayings, pilot sayings and quotes he credits to Aristotle; they turn out motivating, and KAY corrects the misattributions. |
| **The surgeon** | The third sleeper. The pods are a power load he can never shed and a payload he can never cut. |
| **Yohan** | Avi's younger brother, about 9. Revealed in Leg 2 at the airlock. Curious and fearless, not a brat: every break he causes exposes a real flaw. See section 11. |
| **Adult KAY** | The archived grown-up KAY. Recycled for another role: currently Yohan's "Martian friend" on the rover's backup system. Her exact role is still open. |
| **Earth** | Mission Control: brilliant, slow and cautious. Help at the speed of light. Earth calls the base "Nostos Base". |

**KAY's rules.** Never give an answer you can't vouch for. The question is the help. Data over vibes. Nobody gets hurt being wrong in a test.

**KAY's voice, sample lines (from Draft 6).** "I could tell you. Bank three is about sixty percent sure. Do you want sixty percent, or do you want to know?" · "The interlock now opens both doors at once. Efficient. Briefly." · "That's correct. Logging it under your name, since I can't vouch for mine." · "Who asked for this requirement? Name a person. 'The manual' is not a person."

**KAY's arc.**

| Act | Builds | Her banks | How she acts |
|---|---|---|---|
| Questions only | 1–4 | Mostly dark | Asks every step, refuses facts, prompts every ritual |
| Sparring partner | 5–10 | COMMS back, others returning | Prompts only on skipped steps; hands over tagged given values; relays Earth |
| Colleague | 11–13 | Most restored, FLIGHT DYNAMICS partial | Avi chairs the review; she challenges, and he sometimes catches her wrong |
| Quiet | 14 | Never fully restored | Stays silent at Go/No-Go. Her one full smile comes at liftoff. |

**KAY's memory banks.** LIFE (air, physiology) repaired at 2; POWER (circuits, power, heat) at 3; COMMS (radio, Earth relay) at 5; CHEM at 7; MATERIALS at 8; PROPULSION at 9 and 10; NAVIGATION at 12; FLIGHT DYNAMICS at 13, only partly. The reliability figures on Draft 6 are a proposal. The Bayes link: Avi keeps her track record per bank and updates his trust. Recall restores KAY: her banks come back when he retrieves earlier principles.

**KAY's look.** A human teen rendered as a hologram in cyan. Code does the hologram: translucency, scanlines, soft cyan glow, slow idle drift, a voice waveform, and chromatic split and flicker from a damaged bank. No full animation, no lip-sync. The intro's boot glitch is now bigger: colour-split ghosts, slicing, scanlines and a flickering holo panel.

**Scheduler gag (running).** A broken scheduler plays the parents' pre-recorded reminders at odd moments. Mom nags with care; Dad's lines turn out motivating. In build 12 Avi finds the bug and chooses whether to fix it. The first reminder, Mom's "Remember to stretch", plays as he wakes in the intro.

## 5. World, mission name and look

**Nostos.** Nostos is the mission and the base. It means homecoming: the Greek word for the return journeys of the heroes from Troy, Odysseus among them. Gerry wants the name cultivated throughout so it is recognized beyond the landing page. Cheap, constant spots, some already live:
- The "Nostos Hab Control" header, and NOSTOS in the top bars.
- The Nostos patch on Main Deck and on the title card: a chevron over the Mars limb, Earth above, no lettering.
- Comms use "Nostos Base" as the callsign, so Earth says it every time they call.
- KAY and Mom can say "Nostos" the way crews name their ship.
- The build 5 Odysseus gag (decided): Avi asks what Nostos means, KAY tells him about Odysseus, and he jokes they'd better get home faster than Odysseus or it becomes "Nostos Two".
- Avi's Log entries can carry the Nostos name.

**Look.**
- Dark mode on iPad: navy to near-black, about 60% of every screen.
- Mars as desaturated rust in scenery, about 30%.
- Bright orange only for primary actions and key highlights, about 10%.
- Amber for warnings, red for critical, reserved for the risk thread.
- Cyan is KAY's alone. No green.
- Interiors bright enough that a human eye sees the prompted detail: moody, not dark.
- Night exteriors shot with a Hollywood day-for-night look: cool blue fill, terrain and structures readable.
- Small UI accent ornaments keep the atmosphere. Changing borders or backgrounds between hab and outside is parked as later polish.
- Art rules: never crop generated art, never make a sheet to crop, generate each image once at exactly the size it will be displayed (the layout spec sizes). Don't polish art that is good enough. Avi images always use both reference images. Yohan images follow the kids-character-kit, and he is never drawn in the ski jacket: that photo is his favorite expression, not his outfit.

**Layout rules (live, BUILD 0.4.0).**
- iPad landscape, 1180 × 820 logical px. The stage fills the full width, with no black side stripes.
- Nothing needs page scrolling. Storyboard panels and their dialogue fit on one screen. Text panels may scroll inside themselves, with a fade and a MORE button.
- Left column 640 px for art, prompts and choices; the right column holds the dialogue.
- Build screens with art and a question put the question and answers under the art on the left.
- Fonts are +2 px over the first demo; tool and part icons are about 2.2× bigger.
- All new art is rendered at CSS size × 2. Examples: intro scene 1280 × 720; story panel 1132 × 1132; Pick a design 1280 × 960; Evening Stream 840 × 1120. The full table is in LAYOUT-SPEC.md in the repo and in layout-spec.docx.

## 6. How a build plays

**The loop.** Crisis, then a problem card and his own first attempt. Predict before every toy runs. The toy, then a ballpark guess before the real value where it fits. Three ways: the option board with who-pays costs. Choose a design, stress-test it until it fails, iterate. Stories (Origin Stories). Drawing cards and THE CODE cards are decrypted ("LAW DECRYPTED"). The design review. Evening Stream videos. Then the next build, or at the end of a Leg, the Log entry.

**Method rules.** Predict before every toy: the guess is locked first. Try first, explain after. No unguided sandboxes: every toy has a goal, limits and KAY's scaffolds. Recall restores KAY.

**The method, seven steps.** Each is a ritual KAY runs until Avi runs it himself.

| Step | Rooted in | In-world ritual | Her question | Starts | Unprompted by |
|---|---|---|---|---|---|
| 1 Define it | Polya; NASA BEST: Ask | Problem card | What exactly are we solving? | 1 | 5 |
| 2 Strip it | J.E. Gordon | Strip-down sketch: forces or energy before hardware | What is physics doing here, ignoring the hardware? | 1 | 8 |
| 3 Ballpark it | Fermi estimation; Polya | A written guess before the toy | Ten, a hundred or a thousand? | 2 | 7 |
| 4 Three ways | NASA BEST; trade studies | Option board with who-pays costs | What else could work, and which budget pays? | 1 | 9 |
| 5 Kill it | Petroski | Failure bet, then the stress test | How does this die first? | 4 | 10 |
| 6 Don't fool yourself | Feynman | Prediction vs result in the log | What would convince you you're wrong? | 5 | 11 |
| 7 Review it | Musk's algorithm | Design review | Who asked for this? Can we delete it? | 1 | 14 |

Fading: in builds 1–4 she prompts every step; in 5–10 only when he skips one; in 11–13 he leads and she challenges; at 14 she stays quiet.

**The design review: Musk's algorithm.** Run in order; each step unlocks when skipping it bites.

| Step | Unlocks at | The moment that bites |
|---|---|---|
| 1 Question requirements | 1 Hull (live) | He reinforces to a spec nobody owns |
| 2 Delete | 3 Power (add-back at 6) | He schedules power for a dead instrument instead of unplugging it |
| 3 Simplify and optimize | 8 Tanks | He optimizes two tank walls; a shared bulkhead deletes one |
| 4 Accelerate cycle time | 10 Pumps | He sped up tests on a part his own review then deletes |
| 5 Automate | 13 Ascent | He automates the ascent; the orbit slips and the automation is wrong until the requirements settle |

At build 14 Avi runs all five unprompted, and the review plants one ownerless rule and one deletable part to see if he catches them. Yohan is a living "question every requirement": sometimes his break shows a part nobody needed.

**The Socratic brainstorm (Draft 7).** A named, recurring way solutions are reached: (1) KAY reframes the job; (2) Avi throws ideas, and KAY only asks what each would cost; (3) the eureka is his; (4) a Fermi check; (5) the idea becomes an option card. Candidate marquee eurekas: 2 (a garden is a machine that removes CO2), 7 (fuel making is combustion run backwards), 8 (store it cold instead of building a bigger tank), 11 (throw away empty tanks: staging), 12 (two-of-three voting). Cap it so it stays a reward, and keep the "I've got it" skip.

**Fermi estimates.** KAY asks for an order-of-magnitude guess before the real value, about one or two per build, not every build.

| Build | Fermi estimate | Orbit math |
|---|---|---|
| Intro | None; Nostos named, light delay felt | None |
| 1 | Force on a 1 m hatch: kilograms, tonnes or hundreds of tonnes? | None |
| 2 | Safe CO2 level; plant area to scrub one person | None |
| 3 | Panel area for one night | Mars sunlight from distance (inverse square) |
| 5 | None | Kepler: where Earth is today, the aim, the light delay |
| R | None | Transfer speed vs cargo (curve) |
| 6 | Ice needed for the propellant | None |
| 7 | Tonnes of propellant for the ride home | None |
| 8 | Gas vs liquid tank size; kg boiled off per night | None |
| 11 | Propellant fraction of the rocket | Speed change to orbit (given value) |
| 12 | Human reaction time vs light delay | None |
| 13 | None | Rendezvous phasing; the departure window |
| 14 | Product of many 99% parts | Cost of leaving late |

**Math ceiling.** Logarithms at the rocket-equation level are the ceiling. Anything harder (T⁴, decibels, equilibrium, Kepler, beam deflection, buckling, pipe pressure drop, resonance) is shown as a visual and handed over as a given value, usually by KAY with a reliability tag.

**Help, in order.** Her question (free) · reference cards (free, only what he has discovered) · her tagged value (40–95% by bank, always shown) · Earth check (minutes each way, cheaper after build 5, dark during conjunction) · Earth walkthrough (more sols) · test it yourself (ground truth).

## 7. The intro (approved and live)

Ten beats, about 4 minutes. KAY starts offline and Avi brings her back. The descent log is not in the opening. Pressure is 88 kPa throughout. Live in M6 and M7 with auto-play, sound effects and voices.

| Beat | What happens | Key lines |
|---|---|---|
| 1 Title | The title card (night horizon v2, smaller patch). Tap to start. | One low note. |
| 2 Wake, alone | Inside the frosted pod; a hand sweeps across the glass with WIPE THE GLASS until he rubs. | AVRAM: "Okay. That's not the welcome party." · SCHEDULER (Mom, recorded): "Remember to stretch. You'll thank me when you're older." |
| 3 The pods | Three pods with amber lights, one open fourth pod. Labels COMMANDER (MOM) · PILOT (DAD) · SURGEON · SAFE-HOLD. | AVRAM: "They're asleep. All three." |
| 4 Bring KAY back | A small panel schematic: POWER, BREAKER, KAY CORE. He resets the tripped breaker or reroutes power. Step zero of the electrical ladder: a circuit needs a closed path. | SCREEN: KAY CORE: NO POWER · BREAKER K-2: TRIPPED |
| 5 KAY boots | Glitchy first reveal, the prime check, the Martian nod, and the gauge. | KAY: "…Kay. KAY online. Mostly." · "Prime numbers: 2, 3, 5, 7, 11, 13, 17, 19... 91." · "No. 91 is 7 times 13. Not prime." · "You are… Avi? Probably Avi. Not the botanist. I helped him off this planet last time." · "Cabin pressure: ninety-eight kilopascals. Don't believe me. There's a dial by the hatch." · AVRAM: "Eighty-eight." |
| 6 The pods, with KAY | Why he can't wake them; the goal. | KAY: "The revival gear is wrecked." · "Then we get all four of you home." |
| 7 The window | Dawn through the viewport, Kestrel tilted outside. Drag the dust off the glass. | KAY: "Kestrel. Our ride back to orbit. It's had a bad day." |
| 8 Calling Earth | The light delay. | KAY: "Eleven minutes there. Eleven back. Say something worth twenty-two minutes." |
| 9 Inventory | Time and materials, the budget bars, the KAY holo panel. | KAY: "Every fix will spend some of both. Keep an eye on these two bars." · "Launch-critical. It stays locked until we need it." |
| 10 Hull breach | Hiss, frost along the seam, tape. Hand-off into build 1. | KAY: "In about twenty minutes the air in here is as thin as Everest base camp." · "Before you touch anything else. The wall split along its length, not around it. Tell me why." |

Notes. KAY's 98 kPa is deliberate: the gauge reads 88, and he learns to check her. The Martian nod replaced the line saying Avi is 14 and the Commander's son; that still needs a later mention. The intro says "all four of you", which becomes a clue once Yohan makes five. Avi's background line, the Odysseus gag (saved for build 5) and the descent log (found later) are all kept out of the intro.

**Auto-play, sound and voices (live).** Lines that need no input play on their own; a tap skips ahead; PAUSE / AUTO-PLAY sits in the bottom bar. Fourteen sound effects were made from scratch (CC0): muffled alarm and thud, a swish while wiping, pod beeps, breaker clunk and power hum, KAY boot and glitch, the dial, message chirps, the leak hiss, the tape. The sound button in the control strip silences everything.

| Speaker | Voice (edge-tts) | Settings |
|---|---|---|
| KAY | en-US-AvaMultilingualNeural | Rate +0%, pitch −2 Hz |
| Avi | en-US-AndrewMultilingualNeural | Rate +4%, pitch +2 Hz |
| Narrator captions | Brian (Multilingual) | +0% |
| Mom's recorded reminder | Emma (Multilingual) | +0% |
| Hab system | William (Multilingual, Australian) | +0% |

Voice rules: never open a line with a name, no all-caps words, check by ear. Every clip was checked with speech recognition; two short lines were re-recorded. Lines that say "Avi" go silent if another name is chosen. Gerry's ears are the real test, especially KAY's "…Kay. KAY online. Mostly." and the beat 4 hab system lines.

## 8. The 14 builds, outline

Based on Draft 6 and the setup and Hab Page, with Draft 7's additions updated to today's decisions. The right column says what changed and what is new.

| # | Build | Crisis | Core ideas | Options | Changes and additions |
|---|---|---|---|---|---|
| Intro | Wake-up | Hard landing; Avi wakes early. Mom (Commander), Dad (pilot) and the surgeon stay in safe-hold. KAY is offline. | Bring KAY back with the breaker; check the AI; the light delay; the stakes. | Reply chips only; everything converges. | Approved and live, ten beats. The scheduler's first reminder ("Remember to stretch"). Prime check and Martian nod. Descent log out of the opening. Nostos patch on the title card; the Odysseus gag is in build 5. |
| 1 | Hull Breach | The seam splits lengthwise; the airlock controller is fried. | Pressure, hoop vs axial stress, corners; sequence; AND/OR gates; compounding odds. | Doubler patch / reshape toward a sphere / light patch at lower pressure. | One Fermi: the force on a hatch, in tonnes, before the real number. Live. |
| 2 | Breathe | CO2 alarm; the scrubber fan chatters. | Partial pressure, scrubber chemistry, rates, hysteresis, variables and IF/ELSE, p² redundancy. | LiOH canisters / regenerable bed / living loop (algae or a garden). | Socratic brainstorm: the garden eureka, then a Fermi on plant area per person. Fermi on the safe CO2 limit. Sleeper numbers from the torpor check (section 14). Clue trail step 1. Live. |
| 3 | Keep the Lights On | Long night, fading batteries, the power manager crashes in a storm. | Power vs energy, inverse square, storage, state machines; wire loss; RTG efficiency. | Big solar / salvaged RTG / oversized batteries. | Mars gets about 43% of Earth's sunlight (1/1.52²): the first taste of orbit numbers. The three pods are a fixed load. Leg 2 starts here; Yohan's reveal is in Leg 2. |
| 4 | Don't Freeze | Night far below Antarctic cold; the thermostat sticks on. | Conduction, convection, radiation; heat capacity; insulation buys time; sensors lie. | Thick insulation / electric heaters / RTG waste heat. | Brighter interiors land here first (art). |
| 5 | Phone Home | The transmitter won't switch on; Earth is minutes away. | Speed of light, inverse square, beam width vs gain; transistor as switch; loops. | Big dish / relay orbiter / weak link. | Orbit math: Kepler places Earth to aim the dish and gives today's light delay. Prerequisite: Kepler (Build the Suit pointer). Odysseus gag. Clue trail step 2. |
| R | Resupply | Earth offers one cargo ship, outside the normal window. | Deciding under uncertainty; knapsack and greedy packing. | Spares / performance / consumables, plus the ship's speed. | Ordered after build 5, lands about build 11 whatever speed he picks. Speed changes only cargo mass. |
| 6 | Find Water | Ice under the dust; a crater lift; a backwards-wired battery. | Electrolysis, moles; cable tension, torque, gears, work; trig; diodes; expected value. | Far ice / bake soil / drain lander tanks. | Fermi on ice needed. The water choice still sets build 7's oxygen gap; the gap applies only if the hydrogen comes from Earth. BFS moves to 7. |
| 7 | Fuel Factory | Tons of methane and oxygen; the plant site is far. | Sabatier, the oxygen gap, search (BFS, Dijkstra, A*), Bayes from runs. | More electrolysis / MOXIE-style unit / lander oxidizer plus resupply gear. | Fermi: how many tonnes of propellant, before the Atom Kitchen. |
| 8 | Cold Storage | Boil-off every night; a leak alarm, real or false? | Hoop stress again, brittleness, stress–strain, safety factor, gas law, latent heat, base rates. | Stainless / aluminum / composite. | Fermi: tank size as gas vs liquid; kg boiled off per night. Clue trail step 3. |
| 9 | Light the Fire | First firing lights, then rattles. | Combustion, exhaust speed, nozzles; test-stand truss and beam; resonance. | Hot and lean / cooler / big nozzle. | Audit additions only. |
| 10 | Feed the Beast | The engine wants propellant faster than tanks can push. | Pascal and hydraulics, pressure head, pressure drop, pumps and cavitation; reliability chains. | Pressure-fed / electric pump / turbopump. | Draft 7 kept it light on purpose; the audit makes it the fluids build. |
| 11 | Every Gram Counts | Can't lift it all; the resupply has landed. | The rocket equation (logs: the math ceiling), staging, landing legs and buckling, sample run (traveling salesman). | One stage / two stages / cut payload. | Reuses the resupply curve's rocket equation. Fermi: a propellant-fraction ballpark. |
| 12 | Keep It Upright | A test hop; one sensor disagrees. | Feedback (P, PD, then I), vectors and trig, two-of-three voting, sensor sampling. | Aggressive / gentle / extra sensors. | Avi finds the scheduler bug and chooses whether to fix it. Fermi: why Earth can't fly it (reaction time vs light delay). |
| 13 | Climb to Orbit | The ride home is in orbit, and its orbit slipped. | Orbit as falling and missing, gravity turn, rendezvous; closed-loop guidance. | Steep / shallow / big reserve. | Orbit math reused: phasing for the rendezvous, and the roughly 480-sol departure window from the same Kepler model. First typed-code peak. |
| 14 | Go / No-Go | Launch morning; one sensor reads cold. | Margins, fault trees, deciding under pressure. | Go / wait / partial fix. | The window again: what leaving late costs. Final parent reminders land here. Clue trail finale. Then the docking finale (section 16). |

**Legs.** The game is one journey home split into **Legs**. Only the first Legs are mapped in the app so far: the intro is the PROLOGUE, **Leg 1 · The Hab** is builds 1 and 2, and the deck lists **Leg 2** starting at build 3 (Keep the Lights On). How builds 4 to 14 group into Legs is not decided.

## 9. The Socratic brainstorm, as a recurring pattern

| Step | What happens | Example |
|---|---|---|
| 1 | KAY reframes the job | "Forget the hardware. What does this job actually need done?" |
| 2 | Avi throws ideas | No wrong answers. KAY only asks what each idea would cost or break. |
| 3 | The eureka is his | The reframe clicks for him, never for KAY: a garden is a CO2-removing machine. |
| 4 | A Fermi check | Ballpark first, then the real figure. Often the idea shrinks to fit. |
| 5 | It becomes an option card | The idea joins the trade-off as one design, with its costs. |

Candidate marquee eurekas, to pick from rather than use all: 2 (garden as a machine), 7 (fuel making is combustion run backwards), 8 (store it cold instead of building a bigger tank), 11 (throw away empty tanks: staging), 12 (two-of-three voting). Cap it so it stays a reward, and keep the "I've got it" skip.

## 10. Build 2: how much garden does one person need?

| Item | Figure | Source |
|---|---|---|
| Need | About 830 g of oxygen per person per day | NASA's design figure, cited in Wheeler's NASA review (2015) |
| Crops | About 12 to 94 m² per person, depending on light | Wheeler's table: about 31 m² at moderate grow-light. 11 m² of wheat under very bright light (Edeen and Barta, 1995). |
| Algae | 8 m² of exposed Chlorella per person in BIOS-3 | Under 20 kW xenon lamps per compartment; the whole facility used 400 kW. |
| Warning | Biosphere 2's oxygen fell to 14.5% | With 8,370 m² planted, probably because soil microbes breathed too. |

Likely outcome for a crew of four with three sleepers: on the order of 100 m² of crops and many kilowatts of light. The hab can't spare that, and Mars sunlight is under half of Earth's. So a garden helps, gives food and a backup, but can't replace the scrubbers. A trade-off option. Exact numbers are left as a given-value curve, not decided here. With Yohan found in Leg 2, later builds feed one more person; whether that changes build 2's numbers depends on when he is found (Leg 2 starts at build 3).

Sources: Wheeler, NASA (2015), https://ntrs.nasa.gov/api/citations/20150022488/downloads/20150022488.pdf · BIOS-3, https://en.wikipedia.org/wiki/BIOS-3 · BBC Science Focus on BIOS-3 and Biosphere 2, https://www.sciencefocus.com/science/how-many-plants-would-i-need-in-an-airtight-room-to-be-able-to-breathe

## 11. Yohan

**Who.** Avi's younger brother, about 9, a semi-NPC. He keeps breaking things, which teaches testing at the limit (the edge of the spec) and beyond it (assuming someone will break it anyway), and then designing so the mistake can't happen, like a plug that only fits one way. He stays for the rest of the game but appears only where there is material for him.

**The Leg 2 reveal (working direction, first-pass script drafted in chat).** Someone buzzes the airlock.
- KAY: "I count… five heartbeats. I had four."
- AVRAM: "Yohan?! Where have you been?"
- YOHAN: "Playing outside. Mama said come back when she calls. She never called."
- To a 9-year-old, "outside" means the pressurized rover parked on the surface. He has been living in it.
- YOHAN: "Not outside outside. In the rover. It has snacks."
- KAY: "And air. Its scrubber should have run out days ago. I'd like to know why it didn't."

The "why didn't it run out" line ties back to build 2's scrubber and gives the Leg its first Fermi ballpark. The intro's "all four of you" becomes a clue.

**The Martian friend (hook, payoff not placed).** Yohan says he wasn't alone: "My Martian friend told me when to sleep and when to eat." · AVRAM: "Yohan. There are no Martians." · YOHAN: "She talks like KAY. But slower. And she's a grown-up." · KAY: "…Show me the rover." The friend is the archived adult KAY, running on the rover's backup system. She kept him alive by rationing the scrubber and power. Her memory might hold what teen KAY lost, maybe even a descent-log clue.

**His build ties (proposed, folded into existing builds).**
- Mechanical: he leans on the wrong side of a railing or hangs off the winch cable. Loads in a direction nobody designed for, then safety factor as the cushion for the unknown.
- Electrical: he plugs his toy into the wrong circuit. Fuses, polarity, and plugs keyed so they can't go in wrong.
- Interference: his toy radio garbles KAY or a sensor. Noise and shielding.
- Code: he types 999 or a minus number into a panel. Garbage input, edge cases, off-by-one.
- Rocket equation: his 30 kg changes the mass budget for the ride home. Every kilo counts, and now it's personal.
- Musk steps: a living "question every requirement".

**Guardrails.** Not a brat: curious and fearless, not destructive for laughs. Every break exposes a real flaw, and Avi learns to thank him for it, grudgingly. Light touch: an occasional surprise, maybe one per build.

**Look and interests.** Visual canon is the kids-character-kit. Never the ski jacket. Interests for scenes and puns: ice hockey, guitar, ping pong, doing accents very well, and a phenomenal memory. He loves manga, like Avi. Yohan has not been drawn yet.

## 12. Branch walk: every build, every option

Lockout means a path that could no longer launch. Flags only; nothing fixed here. This is Draft 7's full walk, kept whole, with two updates: the resupply's speed now changes only cargo mass, and build 6's BFS moved to 7 (the audit), which does not change its branches.

| Build | Options | Lockout | Teaching goals | Engagement / effort | Carries forward |
|---|---|---|---|---|---|
| 1 | Thick (doubler) / sphere / low p | Watch | Met on all three | High / small | Scrap to 8; low pressure to risk and to the build-2 CO2 numbers |
| 2 | LiOH / regen / living loop | Watch | Met; garden eureka on every path | High / small-medium | LiOH eats inventory; regen and garden add power load to 3 |
| 3 | Solar / RTG / batteries | Red flag | Met | High / small | Power caps 7; pods and garden are fixed loads |
| 4 | Insulation / heaters / RTG heat | Safe | Met | Medium / small | Option C only exists if 3 took the RTG |
| 5 | Dish / relay / weak link | Watch | Met if Kepler is a given-value visual | High / medium | Sets Earth-check cost; opens the manifest |
| R | Cargo mix + speed | Watch | Met | Very high / medium | Speed changes cargo mass only; arrival stays about build 11 |
| 6 | Far ice / soil / lander tanks | Watch | Met | High / medium | Sets the oxygen gap; lander tanks are also 7C's source |
| 7 | Electrolysis / MOXIE / lander + resupply | Red flag | Met | High / medium | Propellant and time: the biggest lever |
| 8 | Steel / Al / composite | Safe | Met | High / small | Tank mass to 11 |
| 9 | Hot / cool / big nozzle | Safe | Met | High / medium | Exhaust speed to 11 |
| 10 | Pressure / electric / turbo | Safe | Met (video covers every cycle) | Medium / small | Tank mass, reliability |
| 11 | One / two stages / cut payload | Red flag | Met | High / small | Sums everything; needs a guaranteed closer |
| 12 | Aggressive / gentle / sensors; fix bug or not | Safe | Met | High / medium | Risk, wasted propellant; scheduler state to 13–14 |
| 13 | Steep / shallow / reserve | Safe | Met if orbit numbers stay given values | Very high / medium-large | Reserve from 11 |
| 14 | Go / wait / partial | Safe | Met | Very high / medium | Ending; replays choices |

No option skips a teaching goal ("learn all, choose one" holds), and every path still reconverges. The open risks are budget-closure and story-timing issues in section 13, not teaching gaps.

### Each branch: what it costs and where it meets the others again

Every build ends the same way whichever design he picked: the stress test, the stories, the design review and the next build. The story never splits. What a branch changes is the budgets (time in sols, materials, power, risk, mass, propellant), and those carry forward into later builds. A weak design costs sols and margin, never the mission.

| Build | Branch A | Branch B | Branch C | How the branches reconverge |
|---|---|---|---|---|
| 1 | Doubler patch: safe, eats scrap | Spherical liner: least material, costs days | Light patch at lower pressure (56.5 kPa): cheap, needs richer oxygen (fire risk) | All three seal the seam and go on to build 2. A leaves less scrap for the tanks (8). C adds risk and shifts build 2's CO2 numbers, because CO2 limits are partial pressures. |
| 2 | LiOH canisters: simple, burns inventory | Regenerable bed: reusable, costs power | Living loop (algae, or the garden): slow, fragile, also makes food | All three keep the air breathable and go on to build 3. A uses materials. B and C add a power load that build 3 must carry. The garden eureka happens on every path, before the choice. |
| 3 | Big solar array: materials, cleaning time | Salvaged RTG: small, steady, waste heat helps build 4 | Oversized batteries: heavy, weak in the cold | All three power the hab and go on to build 4. Total power caps how fast the fuel factory (7) runs, which is the red-flag chain power → fuel → time. |
| 4 | Thick insulation: mass | Electric heaters: power | RTG waste heat: free, ties the layout to the RTG | All three keep the hab warm and go on to build 5. C only exists if build 3 took the RTG, so that path has one fewer choice, but still two good ones. |
| 5 | Big direct dish: materials, pointing work | Relay via an orbiter: cheap, only during passes | Weak link: free, every Earth check costs more | All three restore contact and open the resupply manifest. Better comms makes later Earth checks cheaper. |
| R | Spares: insurance, buys down risk | Performance: extra panels, a bigger electrolyzer, saves sols | Consumables: food, canisters, seeds; slow choices hurt less | One manifest, one ship, landing about build 11 on every path. Speed changes only the cargo mass. The ship is never required to finish. |
| 6 | Dig ice far away: time and power | Bake water from nearby soil: more power | Drain the lander's tanks: quick, finite | All three supply water and go on to build 7. The choice decides where the hydrogen comes from, and so whether build 7 has an oxygen gap. C draws on the lander reserves that 7C may also want. |
| 7 | Electrolyze more Mars water: exact, costs ice and power | MOXIE-style unit: no extra water, power-hungry, slow | Drain the lander's oxidizer and order oxygen gear on the resupply: quick, finite | All three make propellant and go on to build 8. This sets propellant and time, the biggest lever on launch day. |
| 8 | Stainless: heavy, tough when cold | Aluminum: lighter, fussier | Composite: lightest, microcrack risk | All three store the propellant and go on to build 9. Tank mass flows into the rocket equation (11). |
| 9 | Hot and lean: performance, shorter life | Cooler: reliable, more propellant | Big nozzle: efficient up high, heavy | All three give a working engine and go on to build 10. Exhaust speed sets how much propellant the launch needs. |
| 10 | Pressure-fed: simplest, heavy tanks | Electric pump: reuses the power system | Turbopump: best performance, most parts | All three feed the engine and go on to build 11. Changes tank mass and engine reliability. |
| 11 | One stage: simple, more propellant | Two stages: lighter, more parts | Cut payload: leave samples behind | All three must close the speed change; this is where every earlier choice is summed, so it needs a guaranteed closing lever. |
| 12 | Aggressive: fast, twitchy | Gentle: smooth, slow | Extra sensors: safer, more mass and power | All three fly the test hop and go on to build 13. Controller quality cuts risk and wasted propellant. The scheduler choice (fix or not) carries to 13–14. |
| 13 | Steep: less drag, more gravity loss | Shallow: efficient, longer exposure | Big reserve: safer, heavier | All three reach orbit and go on to build 14. The reserve comes from the build 11 budget. |
| 14 | Go now: carry the risk | Wait and fix: costs time | Partial fix | The ending replays his choices. Then the docking finale. |

Other branches Draft 6 walked: KAY trust (trust her / check with Earth / test it), her questions (answer / skip), and the Musk-step unlocks (a bite planted in every option). All reconverge; skips only surface at the design review.

### The no-lockout check (from Draft 6, updated)

| Flag | Where | Problem | Proposed fix |
|---|---|---|---|
| Red flag | Power → fuel → time (3, 7) | Low-power choices can stack into a very long stay; a hard deadline would make it a lockout. Heavier now: three pods are a permanent load, and a garden or regenerable bed adds more. | Soft deadline, an RTG power floor that covers pods plus life support on every path, catch-up options at a cost. |
| Red flag | Mass closure (11) | The worst heavy combination may not close the speed change. A fast resupply that arrives with less cargo makes the worst combination worse. | A guaranteed closing lever (cut payload, add a stage, more propellant days), checked with a budget sim over every combination. The sim doesn't exist yet. |
| Red flag | Materials drain (1, 2, 5 → 8) | Early choices can use up the scrap the tanks need. | A locked launch-critical crate, plus salvage from the lander at a time cost. |
| Watch | KAY's bad answers | She hands over values she can't fully vouch for. | A wrong given value is always caught at the stress test before it locks in, and every design review flags unverified values for one free Earth check. Worst case: lost margin. |
| Watch | Over- or under-trusting her | If Earth checks are too cheap she's pointless; if she's too wrong she's ignored. | Tune both in the budget sim. |
| Watch | Socratic fatigue | Too many questions become a gate. | At most one question per design step, always skippable with "I've got it", never a gate. |
| Watch | Unlock moments on every branch | A Musk-step bite must fire whatever he chose. | Each pump option carries a deletable part, each tank option a mergeable wall. Checked in the budget sim. |
| Rule | Learn all, choose one | No branch may skip a teaching goal. | Every toy covers all options before the choice. |

## 13. Problems found

Draft 7's list, highest severity first, with a status column added for what has been settled since.

| Severity | Problem | Why it matters | Where | Status now |
|---|---|---|---|---|
| High | Mass closure at 11 is still unproven | The "guaranteed closer" rests on a budget sim that doesn't exist yet. A fast resupply arrives with less cargo, so the worst combination got worse. | R, 3, 7, 11 | Still open |
| High | Resupply arrival vs speed choice | Build 11's hook says the ship "just landed". If speed changed arrival time, a slow choice would land after 11. | R, 11 | **Settled:** one resupply, ordered after build 5, lands about build 11 whatever speed he picks; speed changes only cargo mass |
| High | Power chain got heavier | Power → fuel → time was already red. Three pods are a permanent load, and a garden or regenerable bed in build 2 adds more. The RTG power floor must cover pods plus life support on every path. | 2, 3, 7 | Still open |
| High | Code load is over the agreed 8 of 14 | Code rungs sat in 9 builds, and build 12 adds debugging the scheduler. | Code ladder | **Settled:** Gerry said 9 instead of 8 is fine |
| Medium | Lander reserves counted twice | Build 6 option C drains the lander's tanks and build 7 option C drains its oxidizer. Without one shared budget, a player can spend the same tanks twice. | 6, 7 | Open |
| Medium | Sleepers' breathing is modest, not huge | Real data supports roughly 20–30% less oxygen at hypothermia temperatures. Build 2 has to scrub for about three adults' worth, not one. | 2 | Open (range or one number) |
| Medium | CO2 limits are partial pressures | NASA's limit is 3 mmHg, not a ppm. If build 1 lowered cabin pressure, the same partial pressure is a higher ppm. Good teaching beat, but build 2's numbers become branch-dependent. | 1, 2 | Open |
| Medium | Kepler is heavy math | Kepler's equation can't be solved with logs. It must arrive as a visual model and given values, and Build the Suit may not cover Kepler. | 5, 13, 14 | Open |
| Medium | Fixing the scheduler can delete the ending's lines | Several reminder lines are placed in 13 and 14 ("Love you. See you in the morning"). Fixing the bug has to keep them, for example by playing them on time. | 12–14 | Open |
| Medium | Pilot Dad asleep for the landing | With a pilot parent in a pod, and a pilot designing the game, the "why wasn't he awake?" question gets louder. | Setup | Open |
| Medium | Teen KAY needs an in-world reason | A flight-engineering AI rendered as a 15-year-old needs a one-line why. Lines written for an adult mentor need a tone pass. | All | Open |
| Medium | Build 1 is crowded | Eight rungs plus the intro, KAY, the light delay, the scheduler and the Nostos gag. The audit also adds sequence cards (C0). | Intro, 1 | Eased: the Odysseus gag moved to build 5. Still the busiest build. |
| Medium | Socratic fatigue | Over-used, the brainstorm becomes a gate. It needs a cap and the "I've got it" skip. | All | Open |
| Medium | Yohan adds a passenger | His 30 kg joins the rocket mass budget (11), and his build ties add small steps to several builds. | Leg 2 onward, 11 | New since Draft 7; check in the budget sim |
| Low | RTG-dependent option in 4 | Build 4's option C only exists if build 3 took the RTG. | 3, 4 | Open, low |
| Low | Broccoli line still in the reminder bank | Mom's "Something green" line has Avi answer about broccoli, which the decision rules out. | Bank | Open |
| Low | Fixed light delay in bank lines | "Grandma is 22 light-minutes away" and Dad's 22-minute line fix a delay that the Kepler model will make vary (4–24 min). | Bank, 5 | Open |
| Low | Interiors brighter: old frames | Teaser and round 1–2 interiors predate the brighter look. | Art | Partly done: brighter v2 frames exist; the teaser still needs them swapped in |

## 14. Fact checks

| Question | Verdict | What the sources say | What it means for us |
|---|---|---|---|
| (a) Does torpor cut O2 use and CO2 output? | Yes, modestly | The NASA-funded SpaceWorks torpor study uses therapeutic hypothermia at 32–34 °C. Oxygen use falls about 7% per °C of core cooling (351 cardiac-surgery patients). Sleep alone runs about 5–12% below basal rate (overnight 0.95, lowest 0.88 of BMR). | Roughly 20–30% less than a resting adult, before any sleep effect. Three sleepers are still about two resting adults' worth of CO2, plus Avi working. Flag: whether CO2 falls by exactly the same share depends on their nutrition. |
| (b) The laser-cat video | Verified | Dec 11, 2023: a 15-second ultra-HD video of Taters, an orange tabby and the pet of a JPL employee, chasing a laser pointer. Sent by laser from Psyche to the 5 m Hale telescope at Palomar. It took 101 seconds to cross about 19 million miles. A nod to the 1928 Felix the Cat TV test. | Safe to use. JPL doesn't name the owner, so neither should we. |
| (b) The Atlas pad collapse | Verified, with a correction | May 11, 1963, Vandenberg: an Atlas-Agena D. A gas bubble during fueling caused a hydraulic ram that broke a LOX connection. The LOX tank was drained, and with the Agena's weight on top it buckled. Kerosene flooded the pad but didn't ignite. | It wasn't a simple leak. The tank emptied and buckled under the upper stage. Great for build 8, as long as the narration says so. One online answer says 1962, which is wrong. |
| (b) Bellman naming dynamic programming | Disputed | The story comes from Bellman's 1984 autobiography. But he used the term in a 1952 paper title, and Wilson only became Secretary of Defense in 1953; Russell and Norvig say it "cannot be strictly true". | Tell it as "as Bellman told it", or as a myth to bust. |
| (c) CO2 limits for the Fermi example | Verified | NASA-STD-3001 limits the 1-hour average to 3 mmHg (about 4,000 ppm at sea-level pressure), down from 3.8–7.5 mmHg. Crews report headaches from 2.8–4.5 mmHg. OSHA and NIOSH workplace limit: 5,000 ppm over 8 hours; NIOSH short-term: 30,000 ppm; immediately dangerous: 40,000 ppm. Intoxication at 50,000 ppm in 30 minutes; unconsciousness within minutes at 70,000–100,000. Wisconsin's health department advises more ventilation above 1,000–2,000 ppm. | A clean Fermi ladder: outdoor air (a few hundred ppm), a stuffy room (1,000–2,000), NASA's line (about 4,000), the workplace limit (5,000), danger (40,000). It's partial pressure that matters, so a lower-pressure hab shifts the ppm. |

Sources: SpaceWorks torpor paper (IAC 2016), https://sei.aero/archive/IAC-16-B3.7.10-Human-Stasis-vFinal.pdf · 7% per degree study, https://researchers.mq.edu.au/en/publications/ba9db01c-edcd-456b-a715-db201614caeb · Overnight vs basal metabolic rate, https://pubmed.ncbi.nlm.nih.gov/3378547/ · JPL: the cat video explained, https://www.jpl.nasa.gov/edu/resources/teachable-moment/the-nasa-cat-video-explained/ · NASA SVS, https://svs.gsfc.nasa.gov/31275/ · The Space Review on the Atlas collapse, https://www.thespacereview.com/article/1326/1 · The clip, https://www.youtube.com/watch?v=imkdz63agHY · Bellman naming history, https://www.geschichte-der-informatik.de/articles/richard_bellman_and_dynamic_programming/ · NASA CO2 brief, https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-004-carbon-dioxide.pdf · NIOSH CO2 IDLH, https://www.cdc.gov/niosh/idlh/124389.html · Wisconsin DHS, https://www.dhs.wisconsin.gov/chemical/carbondioxide.htm

## 15. Fermi and orbit map

Suggested, at most one or two per build. Several builds are left empty on purpose so the habit doesn't become a chore.

| Build | Fermi estimate (guess first, then the real value) | Orbit math |
|---|---|---|
| Intro | None | Nostos named; light delay felt, not computed |
| 1 | Force on a 1 m hatch: kilograms, tonnes or hundreds of tonnes? | None |
| 2 | Safe CO2 level; plant area to scrub one person | None |
| 3 | Panel area for one night | Mars sunlight from distance (inverse square) |
| 4 | None | None |
| 5 | None | Kepler: where Earth is today, the aim, the light delay |
| R | None | Transfer speed vs cargo (curve); arrival fixed about build 11 |
| 6 | Ice needed for the propellant; the crater lift starts with weight vs mass | None |
| 7 | Tonnes of propellant for the ride home | None |
| 8 | Gas vs liquid tank size; kg boiled off per night | None |
| 9 | None | None |
| 10 | None | None |
| 11 | Propellant fraction of the rocket | Speed change to orbit (given value) |
| 12 | Human reaction time vs light delay | None |
| 13 | None | Rendezvous phasing; the departure window |
| 14 | Product of many 99% parts | Cost of leaving late |
| Leg 2 | Yohan's reveal gives a ballpark: why the rover's scrubber didn't run out | None |

Heavy math flags: Kepler's equation, the transfer-orbit curve and rendezvous phasing all go beyond logs. Each should arrive as a visual model with given values. Kepler needs a Build the Suit pointer, or an in-world refresher if Build the Suit doesn't cover it. The audit adds more given values: beam deflection (depth cubed), buckling (1/L²), pipe pressure drop, resonance and the supersonic nozzle.

## 16. The builds in detail

Each build lists its crisis, the first principles, the toy and stress test, the design options, the code, electrical and chemistry rungs, the risk idea, the fundamentals added by the audit, the stories and the physics prerequisite. Numbers marked DEMO are placeholders.

### Build 1 · Hull Breach (Leg 1, live)
- **Crisis.** Sol 1. The hab is hissing, a seam has split lengthwise, and the breach fried the airlock controller.
- **First principles.** Pressure is force per area; a cylinder's wall is pulled twice as hard around the hoop as along its length (why hot dogs split lengthwise); corners concentrate stress.
- **Live stages (10).** Two problems · why it split along its length (The Cut: p r / t vs p r / 2t) · ballpark force on a 1 m hatch at 88 kPa (about 69,000 N, 7 tonnes on Earth) · the airlock: put five program steps in order, then fix the interlock (OR or AND) · what do we design to (276 or 310 MPa; a 310 MPa sheet is caught at the stress test) · seal the seam · stress test (corner shape, pressure ramp, 1,000 cycles) · stories · design review (step 1: question every requirement) · Evening Stream.
- **Toy.** Pressure Balloon: inflate a cylinder or sphere, drag pressure, radius and wall thickness, watch hoop vs axial stress.
- **Options.** A) Doubler patch: safe, eats scrap. B) Spherical liner: least material, costs days. C) Light patch at lower cabin pressure (56.5 kPa): cheap, needs richer oxygen (fire risk).
- **Numbers in the app.** Cabin 88 kPa, radius 2.0 m, 6061-T6 yield 276 MPa, safety factor 2. Design A joint 4 mm; design C bare 3 mm at 56.5 kPa.
- **Code.** C0 sequence: order the airlock cycle cards (seal inner, pump down, check, open outer); the wrong order vents the cabin in the sim. C1 logic gates: the interlock (outer door opens only if the inner door is shut AND pressures match).
- **Electrical.** E1 why the board fried: voltage, current, resistance, a short circuit. E2 relays: series is AND, parallel is OR.
- **Chemistry and biology.** Particle model (pressure is collisions); conservation of mass (leaked air is gone); hypoxia; why oxygen-rich air burns.
- **Risk.** Small daily odds compound over a long stay.
- **Stories (live).** The Comet: they drowned an airliner to find the crack. Finding a space station leak with tea leaves (split the search in half each time).
- **Carries forward.** Scrap used here is gone when tanks are built (8). Lower pressure adds risk and shifts build 2's CO2 numbers.
- **Prerequisite.** Force and pressure; balanced forces.

### Build 2 · Breathe (Leg 1, live)
- **Crisis.** The CO2 alarm trips, then the scrubber fan starts flicking on and off every few seconds.
- **First principles.** Partial pressure; scrubbers react CO2 away; rates set how long you have.
- **Live stages (11).** The fan that can't decide · ballpark lithium hydroxide for 30 sols (about 33 kg) · code, one number: IF co2 > FAN_AT (always chatters) · how wide a gap · code, two numbers: IF / ELSE IF / ELSE with FAN_ON_AT and FAN_OFF_AT · pick a scrubber (costs are DEMO tuning) · field test (scrubber fails, sensor stuck at zero, a sleeper wakes early) · stories · hysteresis drawing card · the laws of air · Evening Stream.
- **Toy.** Crew Air Tank: crew breathe, CO2 climbs on a live graph; add canisters, a regenerable bed or a living loop.
- **Options.** A) Lithium hydroxide canisters: simple, burns inventory. B) Regenerable bed: reusable, costs power. C) Living loop (algae, or a garden from the brainstorm).
- **Brainstorm (Draft 7).** Avi's eureka that a garden is a machine that removes CO2, then a Fermi on plant area per person. A person needs about 830 g of oxygen a day (NASA design figure). Crops need about 12 to 94 m² per person depending on light; BIOS-3 used 8 m² of exposed Chlorella per person under strong lamps; Biosphere 2's oxygen fell to 14.5%. A garden helps and gives food, but can't replace the scrubbers.
- **Sleepers.** Torpor cuts oxygen use only modestly, roughly 20–30% less than resting, so three sleepers are still about two resting adults' worth of CO2.
- **Code.** C2 logic with memory and hysteresis, now with named variables (FAN_ON_AT, FAN_OFF_AT) in IF/ELSE cards.
- **Chemistry.** CO2 + 2LiOH → Li₂CO₃ + H₂O; the used canister gets heavier on a scale; algae as a living backup loop (ESA's MELiSSA).
- **Risk.** Two scrubbers in parallel fail together with odds p², not p.
- **Stories (live).** Apollo 13's mailbox: square peg, round hole. BIOS-3: six months breathing Siberian algae. Biosphere 2: plants everywhere, and the oxygen still fell.
- **Clue trail.** Step 1: the descent log surfaces, corrupted (planned, early build 2).

### Leg 2 begins: build 3, and Yohan
Leg 2 starts at build 3 on the deck. Yohan's airlock reveal happens in Leg 2. Exactly which build it opens is not fixed.

### Build 3 · Keep the Lights On
- **Crisis.** Night is long, the batteries are fading, and the power manager crashes when the dust storm hits.
- **First principles.** Power vs energy; sunlight falls off with distance squared; storage for the night; dust cuts output. Mars gets about 43% of Earth's sunlight (1/1.52²).
- **Toy.** Sol Simulator and String Builder: wire panels in series or parallel, size the battery bank, fast-forward sols.
- **Stress test.** A ten-sol dust storm and the coldest night. Which load browns out first?
- **Options.** A) Big solar array: materials, cleaning time. B) Salvaged RTG: small, steady, waste heat helps build 4. C) Oversized batteries: heavy, weak in the cold.
- **Code.** C3 state machine: DAY, NIGHT, STORM, and which loads get shed.
- **Electrical.** E3 series vs parallel; E4 power budget P = V × I. Audit adds: wire loss (I²R) on a long cable to the solar field, where doubling the voltage cuts the loss; a battery card (watt-hours, depth of discharge, cold derating).
- **Thermal (audit).** The RTG turns only a small fraction of its heat into electricity; the rest is the build 4 heater (real figure from NASA's MMRTG page, to verify). One efficiency step per conversion.
- **Risk.** Common-cause failure: one storm hits every panel at once.
- **Method.** Musk step 2 (delete) unlocks.
- **Story.** Opportunity: 90 sols planned, 5,352 lived. Forward: Kilopower.
- **Carries forward.** Total power caps how fast the fuel factory (7) runs. The three pods are a fixed load.

### Build 4 · Don't Freeze
- **Crisis.** The night drops far below the coldest Antarctic winter. The thermostat is stuck on.
- **First principles.** Conduction, convection, radiation; in thin air radiation dominates; insulation buys time, not heat.
- **Toy.** Heat Leak: sliders for insulation, radiator area and surface color against a temperature curve through a sol.
- **Stress test.** Coldest night plus a heater failure: how many hours until the electronics freeze? The audit makes the answer heat capacity ÷ heat leak (m·c·ΔT); water tanks as a heat battery become an option.
- **Options.** A) Thick insulation: mass. B) Electric heaters: power. C) RTG waste heat: free, ties the layout to the RTG (only if build 3 took the RTG).
- **Electrical.** E5 voltage divider and sensors: a broken thermistor wire reads a "perfect" value.
- **Risk.** Margins: design for the coldest night, plus some.
- **Method.** Kill it: a failure bet before the stress test.
- **Story.** Yakhchāl: making ice in the desert. Back: Skylab's emergency parasol. Forward: Webb's sunshield.
- **Art.** Brighter interiors land here first.

### Build 5 · Phone Home
- **Crisis.** Earth can help, but the signal is faint, every answer takes minutes, and the transmitter won't switch on.
- **First principles.** Light has a speed limit; signal spreads with distance squared; dishes trade beam width for gain; Mars can hide behind the Sun.
- **Toy.** Light-Speed Ping: Earth and Mars orbit, fire a pulse and watch it crawl; widen or narrow the dish beam.
- **Options.** A) Big direct dish: materials, pointing work. B) Relay via an orbiter: cheap, only during passes. C) Weak link: free, every Earth check costs more.
- **Orbit math.** Kepler places Earth to aim the dish and gives today's light delay, as a visual with given values.
- **Code.** C4 sequence, loops and conditions: the dish scan, as command cards; predict where the dish stops before Run.
- **Electrical.** E6 transistor as a switch; E7 the reveal: the sol-1 gates are transistors inside. The amplifier is a video.
- **Risk.** Conditional probability: P(message lost | relay pass missed).
- **Story.** The Nostos / Odysseus gag (decided for build 5). Top pick: Venera 7, the signal found weeks later. Back: Galileo's antenna that wouldn't open. Forward: lasers from deep space.
- **Clue trail.** Step 2: Earth's copy of the log arrives, and its timestamps show the override came seconds after KAY's call, too fast for Earth.
- **After build 5.** The resupply is ordered.

### Resupply (R)
- One ship, mostly for the thrill of watching it land. After build 5, Earth offers a fixed number of cargo slots. Avi fills the manifest under uncertainty. It lands about build 11, whatever speed he picks.
- **Choices.** Spares (insurance) · performance (saves sols) · consumables (slow choices hurt less) · the ship's speed: faster costs more fuel, so less cargo fits (transfer orbit plus the rocket equation, a given-value curve). Speed changes cargo mass only.
- **Code (audit).** Knapsack: he picks a packing rule (most valuable first, lightest first, best value per kg). On the planted manifest, greedy misses the best load by one item. 30 items is about a billion combinations (2³⁰).
- Real timing: launch windows open about every 26 months; Perseverance took about seven months (NASA). The ship is never required to finish.

### Build 6 · Find Water (the mechanics build)
- **Crisis.** Ice sits under the dust. The rover needs a route, and someone wired its battery backwards once already.
- **First principles.** Electrolysis splits water 2:1; atoms are conserved. Audit: the crater lift.
- **Crater lift (audit).** Hauling ice out of the crater over an A-frame: drag the cable angle and watch tension climb as the angle flattens (T = W / 2 sin θ); the cable snaps at a shallow angle. The winch drum radius sets cable force vs motor torque; choose a gear ratio (more force means slower); work = m·g·h, then hours on the battery; a friction card for the dragging sled. Starts with weight vs mass on Mars (g = 3.71 m/s²). Trig (sin and cos) arrives here, earlier than before. BFS moves from 6 to 7.
- **Options.** A) Dig ice far away: time and power. B) Bake water from nearby soil: more power. C) Drain the lander's tanks: quick, finite. This choice sets build 7's oxygen gap: hydrogen from Earth leaves a gap; hydrogen from Mars ice does not.
- **Electrical.** E8 diodes as one-way valves: reverse-polarity protection, bypass diodes on a dusty panel. Yohan tie: a toy on the wrong circuit, keyed plugs.
- **Risk.** Expected value: 60% odds of ice nearby vs a sure thing far away.
- **Story.** Lavoisier: water isn't an element. Back: Biosphere 2, the oxygen thief was concrete. Forward: MOXIE made oxygen on Mars.
- **Method.** Add-back moment: a part he deleted has to come back.

### Build 7 · Fuel Factory
- **Crisis.** The ride home needs tons of methane and oxygen. The best plant site is kilometers away over boulder fields.
- **First principles.** Sabatier: CO2 + 4H₂ → CH₄ + 2H₂O. The oxygen gap: recycling the Sabatier water gives 2 kg of O₂ per kg of CH₄, and burning it needs about 4 (3.6 in real engines). The gap applies only if the hydrogen comes from Earth (tanks). With hydrogen from Mars ice, its electrolysis brings the missing oxygen: overall CO2 + 2H₂O → CH₄ + 2O₂, combustion run backwards.
- **Toy.** Atom Kitchen: balance the recipe, then run the reactor against the power budget.
- **Options.** A) Electrolyze more Mars water: exact, costs ice and power. B) MOXIE-style unit, oxygen straight from CO₂: no extra water, power-hungry, slow. C) Drain the lander's oxidizer and order oxygen gear on the resupply: quick, finite.
- **Code.** Functions and search in one toy: one fixed search loop where he swaps one block, "pick next square": oldest first (BFS, folded in from 6), cheapest so far (Dijkstra), cheapest plus guess (A*). A function is a swappable part.
- **Chemistry.** Sabatier stoichiometry; catalysts; equilibrium yield as a given value.
- **Risk.** Bayes from test runs.
- **Story.** Dijkstra's twenty-minute coffee algorithm. Back: Sabatier's Nobel reaction, then Mars Direct. Forward: Raptor runs on methane.
- **Carries forward.** Propellant and time: the biggest lever on launch day.

### Build 8 · Cold Storage
- **Crisis.** Propellant boils off every night. Then the leak alarm goes off. Real, or a bad sensor?
- **First principles.** Hoop stress returns; some metals go brittle in deep cold; insulation vs boil-off.
- **Toy.** Tank Lab (reuses the build 1 toy): pick stainless, aluminum or composite, set wall and insulation, fill with cryogenic propellant.
- **Stress test.** Overfill, cold-soak and spike the pressure: bulge and stretch, or crack like glass? The audit plots the run on a stress–strain curve: steel stretches first, composite cracks.
- **Audit additions.** Factor of safety = failure load ÷ working load, at the tank proof test. KAY: "how much margin would you put your mother inside?" Latent heat: heat leak ÷ latent heat = kg boiled off per night (Fermi first). Thermal expansion: steel bolts on an aluminum flange shrink differently when cold, so the seal leaks. Tolerances and fits.
- **Options.** A) Stainless: heavy, tough when cold. B) Aluminum: lighter, fussier. C) Composite: lightest, microcrack risk.
- **Chemistry.** Gas law: the same propellant as gas would need a far bigger tank, so store it cold.
- **Risk.** Base rates: a 95%-accurate sensor fires, but if leaks are rare it's probably false.
- **Story.** Constance Tipper and the ship that snapped at the dock (Liberty ships). The 1963 Atlas pad collapse: the tank emptied and buckled under the upper stage (verified with that correction). Forward: Starship went stainless.
- **Method.** Musk step 3 unlocks.
- **Clue trail.** Step 3, about build 8: the descent sensor data shows why KAY called the abort, and the reading looks suspect.
- **Yohan tie (proposed).** Wrong-direction loads and the safety factor.

### Build 9 · Light the Fire
- **Crisis.** First test firing. It lights, then something rattles.
- **First principles.** Combustion; exhaust speed is what matters; a nozzle turns heat into directed speed.
- **Toy.** Engine Bench: chamber pressure, mixture and nozzle gauges.
- **Audit additions.** Test-stand truss: thrust goes into the ground through a braced frame; he predicts pull or push in each member, then the stand loads it and colors the members. Beam: flat plate, tube or I-section of equal mass; stiffness grows as depth cubed (given). Continuity: narrowing the throat speeds the flow. Resonance: the rattle is combustion instability (card, video to find).
- **Options.** A) Hot and lean: performance, shorter life. B) Cooler: reliable, more propellant. C) Big nozzle: efficient up high, heavy.
- **Chemistry.** CH₄ + 2O₂ → CO₂ + 2H₂O; bond energy.
- **Risk.** How many clean firings before you trust it?
- **Story.** Goddard, and the newspaper that apologised 49 years later; the F-1's bombs. Forward: 3D-printed engines. New candidate (facts to verify): Hyatt Regency walkway, 1981.
- **Method.** Predict, then fire.

### Build 10 · Feed the Beast (the fluids build)
- **Crisis.** The engine wants propellant faster and harder than any tank can push it.
- **First principles.** Pressure-fed vs pumped; a turbine steals energy to drive a pump.
- **Audit additions (one toy, three steps).** Opener: the pump skid has to be jacked up and mated under the tanks; he sizes the hydraulic cylinder ratio (Pascal: force up, stroke down). Pressure head (ρ·g·h): inlet pressure is tank pressure plus head. Pressure drop: choose line diameter; thin lines are light but starve the engine (given curve). A short Bernoulli card: speed up, pressure down, and why the pump inlet cavitates.
- **Toy.** Three cycle cards with gauges; the full cycle tour is a video.
- **Stress test.** Drop inlet pressure until the pump cavitates; fail one part in the chain.
- **Options.** A) Pressure-fed: simplest, heavy tanks. B) Electric pump: reuses the power system. C) Turbopump: best performance, most parts.
- **Risk.** A chain of 40 parts at 99.9% each is about 96% reliable.
- **Story.** Turbinia: the fastest ship, beaten by bubbles. Back: the V-2's steam-powered pump. Forward: full-flow vs battery pumps.
- **Method.** Musk step 4 unlocks.

### Build 11 · Every Gram Counts
- **Crisis.** The numbers say you can't lift all this. The rover still has to fetch the last samples, and the resupply ship has landed.
- **First principles.** The rocket equation: propellant grows exponentially with the speed change; staging; margin.
- **Toy.** Stack Builder, plus the sample-run map.
- **Landing legs.** The ascent vehicle's legs fold or are dropped at launch: no drag on Mars to beat, but inertia and mass against mechanical complexity. The audit adds buckling: longer legs need fatter tubes, because strength falls as 1/L² (Euler as a given curve). Written as the ascent build (11 or 13, to confirm).
- **Stress test.** Add five percent mass growth. Does the speed change still close? Add sample sites until the exact solver slows to a crawl.
- **Options.** A) One stage: simple, more propellant. B) Two stages: lighter, more parts. C) Cut payload: leave samples behind.
- **Code.** The sample run as an explicit traveling salesman problem: 8 sites is 8! = 40,320 orders. Nearest-neighbor greedy runs first, then he drags crossing paths apart (the 2-opt idea). KAY names it: no known fast method always gets the best answer, an open million-dollar question (P vs NP).
- **Biology.** Bone loss and radiation dose as a cost of every extra sol.
- **Yohan tie (proposed).** His 30 kg in the rocket mass budget.
- **Story.** Moon landers had no seats. Back: the tank they stopped painting. Forward: Don Pettit on the tyranny of the rocket equation. New candidate (facts to verify): Quebec Bridge, 1907, buckling.
- **Method.** Avi chairs the design review for the first time.
- **Risk.** Mass closure is still unproven; it needs a budget sim over every combination and a guaranteed closing lever.

### Build 12 · Keep It Upright
- **Crisis.** A rocket is a pencil balanced on a jet. On a test hop, one sensor disagrees with the other two.
- **First principles.** Feedback control; sensors are noisy and late; gimbal the engine; autonomy because of delay.
- **Toy.** Balance Bot: tune the controller with sliders and watch overshoot and wobble.
- **Code.** C8 feedback: P, then PD, then I last, with windup as the stress test; plus two-of-three voting. Audit adds an ADC card: a step-quantized trace and a sample-rate slider; too slow and the controller chases ghosts.
- **Math.** Vectors and basic trig: thrust split into up and sideways.
- **Options.** A) Aggressive: fast, twitchy. B) Gentle: smooth, slow. C) Extra sensors: safer, more mass and power.
- **Story.** Avi finds the scheduler bug and chooses whether to fix it. Top pick: Minorsky learns PID by watching helmsmen. Back: Apollo 11's 1202 alarms. Forward: Ingenuity, 5 flights planned, 72 flown.
- **Fermi.** Why Earth can't fly it: reaction time vs light delay.
- **Yohan tie (proposed).** Toy radio interference.

### Build 13 · Climb to Orbit
- **Crisis.** The ride home waits in orbit. Its orbit just slipped.
- **First principles.** Newton's cannon again: orbit is falling and missing; gravity turn; rendezvous timing.
- **Toy.** Ascent Planner: his guidance flies the climb. **Typed code peak:** this is the first place typed code appears (decided).
- **Rendezvous.** To catch a ship ahead, drop lower to go faster, then rise to meet it. Gemini 4 learned that the hard way in 1965. Avi may rehearse on a simulator from Mars.
- **Orbit math.** Phasing for the rendezvous, and the roughly 480-sol departure window from the same Kepler model.
- **Options.** A) Steep: less drag, more gravity loss. B) Shallow: efficient, longer exposure. C) Big reserve: safer, heavier.
- **Code.** C9 payoff: closed-loop guidance that combines the state machine, the planner and PID, and re-plans after the slip.
- **Story.** Gemini 4: chasing a rocket stage and losing. Back: the engine that had to work. Forward: seven minutes of terror.
- **Method.** Musk step 5 (automate) unlocks.

### Build 14 · Go / No-Go
- **Crisis.** Launch morning. One sensor reads strangely cold. Everyone wants to go home.
- **First principles.** Everything adds up; margin; deciding under pressure.
- **Toy.** Flight Readiness Review: every budget on one board, anomalies arrive, he calls it, the launch replays his choices.
- **Options.** A) Go now: carry the risk. B) Wait and fix: costs time. C) Partial fix.
- **Math.** Products of probabilities, a fault tree.
- **Story.** Challenger: the cold everyone knew about; normalization of deviance. The window again: what leaving late costs. Final parent reminders land here.
- **Clue trail.** The finale: the trail resolves before launch, timed so Avi faces the same kind of call, trust the machine or overrule it.

### The ending
The ascent climbs to Mars orbit and docks with the Argo. The docking carries the Gemini 4 rendezvous idea and a Gemini 8 moment: in March 1966 a thruster stuck open while docked to an Agena, the obvious fix (undocking) made the spin worse, and Armstrong stopped it with the reentry thrusters. Then the return trip, and a meeting in low Earth orbit with a shuttle (maybe Starship) that takes them down. No Earth reentry. The blue-marble shot is the finale image. Return ship and docking art exists from swatches round 6; the Gemini 8 tumble frame needs another pass (it docks to the side instead of the nose port).

## 17. Teaching ladders

**Mechanical (audit).** Pressure and hoop stress (1) → weight, cable tension and vectors (6) → torque, gears and work (6) → stress–strain and factor of safety (8) → truss and brace, then beam (9) → buckling, ascent build (11 or 13, to confirm). Plus rotation and inertia (11, 12) and resonance (9, 10).

**Fluids (audit).** Gas pressure (1–2) → gas law (8) → continuity in the nozzle (9) → Pascal and the jack → pressure head → pressure drop → pumps and cavitation (all 10).

**Thermal (audit).** Heat flow, radiation and heat capacity (4) → RTG efficiency, looking back (3) → latent heat and boil-off, thermal expansion at the seal (8) → combustion energy (9).

**Electrical.** E1 closed loop (1) · E2 relays as logic (1) · E3 series vs parallel (3) · E4 electric power (3) · I²R wire loss and batteries (3, audit) · E5 voltage divider and sensors (4) · E6 transistor as switch and E7 gates from transistors (5) · E8 diodes (6) · ADC sampling (12, audit) · amplifier as video (5).

**Code.** Mostly multiple choice, selectors and drag-the-blocks: reorder blocks, fill a rule, swap a block, or watch it run after a locked prediction.

| Rung | Fundamental | Where | Interaction |
|---|---|---|---|
| C0 | Sequence | 1 airlock cycle | Reorder blocks |
| C1 | Boolean logic | 1 airlock interlock | Gate grid |
| C2 | Variables, conditionals, hysteresis | 2 scrubber fan | Fill an IF/ELSE rule |
| C3 | State machines | 3 power manager (reused at 9) | Draw transitions |
| C4 | Loops | 5 dish scan | Reorder blocks and watch |
| C5+C6 | Functions and search: BFS, Dijkstra, A* | 7 route to the plant | Swap one block |
| C7a | Knapsack, greedy | R manifest | Pick a rule |
| C7b | Traveling salesman, P vs NP | 11 sample run | Watch and drag to uncross |
| C8 | Feedback | 12 Balance Bot | Sliders |
| C9 | Guidance | 13 ascent | Typed code (first peak) |

**Typed code (decided).** Only at 2 or 3 peak moments, build 13 first. The browser runs the code against hidden tests in a Web Worker (built in M1, 1.5 s limit). Later a small server function holding the key calls Grok for Socratic KAY hints, gated by the light-delay hint cost. Not built yet; the hint button is a labelled stub.

**Chemistry.** K1 particles (1) · K2 partial pressure (1–2) · K3 conservation of mass (1, 2) · K4 moles and stoichiometry (2) · K5 electrolysis (6) · K6 Sabatier and the oxygen gap, K7 MOXIE, K8 equilibrium (7) · K9 gas law (8) · K10 bond energy (9). Enough; don't add.

**Math.** M1 units and ratios (1, 2) · M2 formulas as tools (1) · M3 estimation (2 onward) · M4 independence and compounding (1, 2, 10) · M5 conditional probability (5) · M6 Bayes with natural frequencies (1, 7, 8, 9) · M7 logarithms, the ceiling (11) · trig moved to 6 · M8 vectors (12, 13).

**Cut.** Buoyancy (no home on Mars), corrosion (too slow), AC vs DC as a toy (the hab is DC; one KAY line), op-amps and motor drivers, general truss solving, transfer functions, the operator workload sim.

**Physics prerequisites.** Don't assume Build the Suit is finished. Newton's three laws, weight vs mass, vectors as arrows, energy conservation, momentum (9, 11), kinematics (12–13), Kepler (5, 13), torque basics, and trig at 6. Each gets a Build the Suit pointer or a short in-world refresher.

## 18. Game systems

**Budgets.** Time in sols and materials, shown as big bars. Choices cost both and carry forward. Risk is a running ledger; illustrative curves in Draft 6 show a greedy path dipping lower than a cautious one.

**Risk ledger and curveballs.** Dust storm (3) · solar conjunction blackout (5) · catalyst fading (7) · leak alarm (8) · hard start (9) · one sensor disagrees (12) · orbit slip (13) · the cold reading (14). Curveballs come from what the player built, so testing and redundancy pay off. None ends the mission; the worst is a scrub and lost sols.

**Branch check (Draft 7).** No option skips a teaching goal, and every path reconverges. Red flags: power → fuel → time (3, 7), mass closure (11). Watch: builds 1, 2, 5, R and 6. Fixes proposed: a soft deadline, an RTG power floor, a locked launch-critical crate, salvage from the lander at a time cost, and a guaranteed closing lever at 11.

**Story presentation.** One panel at a time: art on the left, that panel's dialogue on the right, bigger arrows, swipe and side-taps. Stories are told fully, punchy but readable. The build or version number stays discreet at the bottom right.

## 19. Libraries, Main Deck and navigation (live unless marked)

**Main Deck** is the home page. Tabs: LEGS, THE CODE, BLUEPRINTS, ORIGIN STORIES, LOST MEMORIES. Pick a Leg and the deck shows only that Leg's laws, blueprints, stories and memories. A bottom row of wide **drawers** opens the full libraries.

| Library | What it holds | Status |
|---|---|---|
| **THE CODE** | A Units section (Pa, kPa, MPa, N, kg, J, W, ppm, mm, sol; every unit in running text is tappable, v05). Law cards tagged "Engineering from first principles": an equation (KaTeX) with a basic functional diagram. One scrolling list. LITE / DEEP switch as in Build the Suit. | Live; law cards only, since M5 moved the drawings to Blueprints |
| **Blueprints** | Drawing cards: basic engineering drawings such as force on a plate, pressure in a hydraulic line, circuits and logic gates, with live diagrams. | Live |
| **Origin Stories** | Real engineering stories on the story slider, each with sources. | Live (five Leg 1 stories) |
| **KAY's Lost Memories** (on screen LOST MEMORIES) | Sources, footnotes and links, and the Evening Stream videos, each stamped RECOVERED as it unlocks. Descent-log clues sit in the same collection in amber, marked corrupted. | Live, with two placeholder corrupted fragments |
| **AVI'S NOTES** (fifth drawer; follows the player-name variable) | A sticky-note board of slightly rotated paper notes (muted amber and rust on navy, handwritten style) in Avi's voice. Two kinds: **clue notes** ("DOESN'T ADD UP": only plants the player has actually seen) and **take-away notes** ("GOT IT": one plain line per key idea). Notes file themselves at key moments with a quiet bottom-bar note, "Avi filed a note" (no orange, no pulse), and are kept in the save. | **Live** (v05, M13) |

**Navigation.** Every Back and Close returns exactly where the player came from. Big ◀ BACK TO BUILD where needed, and a big ✕ CLOSE on every pop-up. The last panel of a story, and the last stage of a build, offers what comes next. "Demo" and "Beat" are gone from the screens; "Watch before tomorrow" is now **Evening Stream**.

**Top control strip.** Top right on every screen and over every pop-up: ◀ BACK TO <where you were> when there is one, **MAIN DECK always**, and sound on/off. Room for two more compact buttons:
- **Save/Restore (planned).** Moves progress between devices as a copy/paste text string.
- **Demo Mode (planned).** Unlocks everything; every challenge gets a **Show Answer** pop-up and a **Plug Them In** button that feeds the answer into the toy or simulator. For testing. Gated by a simple password or a magic-link address. It is only a casual gate to keep a player from stumbling in, not security. Only a scrambled version of the password goes in the code, never the word itself.

**Player name.** One setting, default Avi, used by every line that names him. The name prompt is not built yet.

**Avi's Notes: what gets filed, and when (Live, M13).** Leg 1 and the prologue file eleven notes:
- Clue notes: Mom's stretch reminder playing mid-alarm (leaving intro beat 2); KAY's scrambled memory, and 98 kPa said vs 88 on the dial (leaving beat 5); "all four of you home" (leaving beat 6); the design review's "question every requirement", REQ-HAB-004 with a blank owner (leaving build 1's review); the two corrupted descent-log fragments (opening Lost Memories). The heartbeat count is not shown in Leg 1, so it is not a note.
- Take-away notes (filed when the build is done): hoop stress is twice axial, so walls split along their length; sharp corners multiply stress; the airlock interlock is AND, not OR; hysteresis, a gap wider than the sensor's wobble; partial pressure, each gas pushes for itself.

**End-of-Leg recap (Live, M13).** When a Leg's builds are done, its tile offers LEG 1 RECAP as the orange next step. The recap pins that Leg's notes (Leg 1 also pins the prologue's), gives Avi's short recap in his own words, then two quick tap checks (which way a pressure tank splits; how wide the fan's gap should be). A wrong tap gets an amber hint and stays; when both are right the Leg shows COMPLETED with the big check, and the Main Deck moves the orange on. The recap is data-driven (a recap field on each Leg), so every later Leg gets one by adding its words.

## 20. The descent-log mystery

During the landing, KAY flagged rising dust and a degraded radar and asked for one more orbit (a wave-off). Someone overrode her with "Noted. Proceed with landing." under a corrupted signature. Who signed it, and why, is the running mystery. It is never shown in the intro.

**Clue trail (sketch, not built).**
1) Early build 2: a KAY memory fragment surfaces the log. KAY called a wave-off, someone wrote "Noted. Proceed with landing.", and the signature is corrupted.
2) Build 5, the dish: Earth's copy of the log arrives, and its timestamps show the override came seconds after KAY's call. With twenty-plus minutes of light delay it can't have come from Earth, so someone on board made that call. The log labels the reply as coming from Earth, which sharpens the clue.
3) About build 8: the descent sensor data shows why KAY called the abort, and the reading looks suspect. Maybe the override was right, which flips the question from "who" to "who was right".
4) A checksum build (not placed): he repairs the corrupted signature with parity and checksum bits and recovers part of the name.
5) The final Go/No-Go: the full reveal.

The setup page once proposed that the log names Earth's Flight Director. Gerry has not settled who signed it, so it stays an open question.

## 21. Plants and Payoffs

Every planted clue or setup: where it is planted, where it pays off, and its status. Copied from PLANTS.md in the repo, brought up to date for this Content Review. Nothing here is built unless the status says so.

| # | Plant (setup) | Where it is planted | Where it pays off | Status |
|---|---|---|---|---|
| 1 | Descent-log clue trail, step 1: the log is corrupted | Early build 2 (first fragment found) | Leads to steps 2 to 5 | Planned. Placeholder "corrupted" entries exist in Lost Memories (M5); no story text yet |
| 2 | Descent-log clue trail, step 2: Earth's copy of the log carries impossible timestamps | Build 5 | Proves the on-board log was altered or replayed | Planned, not built |
| 3 | Descent-log clue trail, step 3 | About build 8 | Narrows down when the override was entered | Planned, not built |
| 4 | Descent-log clue trail, step 4: a checksum build | Build not chosen yet | Shows which copy of the log is genuine | Planned, build not placed yet |
| 5 | Descent-log clue trail, finale | The final Go/No-Go | The trail resolves before launch | Planned, not built |
| 6 | Who signed the override: "Noted. Proceed with landing." | The line itself is found later, never in the intro | Not placed yet | **Open question** |
| 7 | Yohan's reveal: KAY's heartbeat count goes from four to five; he has been living in the rover | Leg 2, at the airlock | The fifth survivor joins the story | Planned (first-pass script drafted in chat), not built |
| 8 | Yohan's "Martian friend" is the archived adult KAY on the rover's backup system; she rationed the scrubber and the power | Leg 2, with Yohan | Her memory may hold what teen KAY lost | Planted idea; payoff not placed yet |
| 9 | The scheduler bug: Mom's nag lines and Dad's misattributed quotes | Intro (Mom's recorded stretch reminder) and later scheduler lines | Build 12: Avi finds the bug | Plant live in the intro (beat 2); payoff planned, not built |
| 10 | The Odysseus / Nostos gag | Mission name NOSTOS (title card with the patch, top bars), and the Argo pun (plant 16) | Build 5 | Planned, not built; linked to plant 16 |
| 11 | Resupply ordered | After build 5 | Lands about build 11 | Planned, not built |
| 12 | Musk's engineering steps unlock one at a time | Build 1 (step 1: question every requirement, live in the design review) | Further steps at builds 3, 8, 10, 13 and 14 | Step 1 live (build 1); the rest planned |
| 13 | The deliberate 98 kPa line | Teaser and intro beat 5: KAY says ninety-eight kilopascals | The hatch gauge reads 88 kPa; the player learns to check KAY | Live in the intro (beat 5, gauge reads about 88) |
| 14 | "Then we get all four of you home." | Intro beat 6 | Becomes a clue once Yohan makes five, at the Leg 2 airlock reveal | Live in the intro; payoff planned, not built |
| 15 | KAY's quiet stake (Draft 6): before landing she flagged the dust risk and was logged as "noted" | Early, placement not fixed | Go/No-Go, where she watches Avi face the same kind of call | Proposal from Draft 6; ties to the descent-log trail |
| 16 | The Argo / Odyssey pun: "We signed up for that story. Turns out we're in the Odyssey." | Intro beat 6 (KAY names the Argo, the one ship) | Build 5's Odysseus and Nostos gag ("Nostos" means homecoming) | **Live** in the intro (v05); payoff planned, not built |
| 17 | Kestrel name beat: the falcon that hangs still in the wind; "the hanging-still part needed better radar" | Window beat or the first walk to the lander (to confirm) | The descent-log mystery (the degraded radar) | Proposed draft, not built |
| 18 | AVI'S NOTES clue notes: the prologue and Leg 1 plants (scheduler, scrambled memory, 98 vs 88, "all four", REQ-HAB-004 owner blank, the corrupted descent log) are filed as "DOESN'T ADD UP" notes | Intro beats 2, 5 and 6; build 1's design review; Lost Memories | Each note's own payoff (plants 1, 9, 12, 13, 14); the board lets the player piece the mystery together | **Live** (v05, M13) |
| 19 | End-of-Leg recaps: the notes are pinned and two quick checks close the Leg | Leg 1 recap | Every later Leg gets its own recap; old notes can come back when a new build needs them | **Live** for Leg 1 (v05, M13) |

## 22. Stories and Evening Stream

Each build has a top story pick, a BACK story (a pioneer or a failure) and a FORWARD story (current). Videos are linked existing content, to watch before the next session. Draft 6 checked that each video exists with the named channel; they were not all watched for accuracy. Stories for builds 3 onward are not written yet.

| Build | Top pick | BACK | FORWARD |
|---|---|---|---|
| 1 | The Comet: they drowned an airliner to find the crack | Boston, 1919: a wave of molasses | Inflatable rooms in orbit (BEAM) |
| 2 | Apollo 13's mailbox: square peg, round hole | Apollo 13: square peg, round hole | ISS recycles 98% of its water |
| 3 | "My battery is low and it's getting dark" (Opportunity never said it) | Opportunity: 90 sols planned, 5,352 lived | Kilopower |
| 4 | Yakhchāl: making ice in the desert | Skylab's emergency parasol | Webb's sunshield |
| 5 | Venera 7: the signal found weeks later | Galileo's antenna that wouldn't open | Lasers from deep space |
| 6 | Lavoisier: water isn't an element | Biosphere 2: the oxygen thief was concrete | MOXIE made oxygen on Mars |
| 7 | Dijkstra's twenty-minute coffee algorithm | Sabatier's Nobel reaction, then Mars Direct | Raptor runs on methane |
| 8 | Constance Tipper and the ship that snapped at the dock | Liberty ships that snapped in half | Starship went stainless |
| 9 | Goddard, and the newspaper that apologised 49 years later | Goddard, 1926, and the F-1's bombs | 3D-printed engines |
| 10 | Turbinia: the fastest ship, beaten by bubbles | The V-2's steam-powered pump | Full-flow vs battery pumps |
| 11 | Moon landers had no seats | The tank they stopped painting | The tyranny of the rocket equation |
| 12 | Minorsky learns PID by watching helmsmen | Apollo 11's 1202 alarms | Ingenuity: 5 flights planned, 72 flown |
| 13 | Gemini 4: chasing a rocket stage and losing | The engine that had to work | Seven minutes of terror |
| 14 | Challenger: the cold everyone knew about | Challenger and the cold O-ring | Test, break, fix, fly again |

Other checked facts (Draft 7): the laser cat video from Psyche (Dec 11, 2023) is verified; Bellman's naming of dynamic programming is disputed and should be told "as Bellman told it"; NASA's CO2 limit is 3 mmHg, a partial pressure, so a lower-pressure hab shifts the ppm.

## 23. Teaser vs trailer

Recommendation (teaser-vs-trailer.docx): make both, teaser first. Waiting on Gerry.

| | Teaser | Trailer |
|---|---|---|
| Job | A 90-second hook that ends on the question of why the wall split lengthwise; doubles as a storyboard for the intro | An 85-second montage with three gameplay clips that sells the finished game |
| State | Nearly all frames exist; about a day of edits | Needs screen recordings and new shots; roughly three to five days, best once the interface settles |
| Problems now | Opens on the descent log and shows the override (spoilers now); a banned word in one line; adult KAY in one frame; the old "MERIDIAN" name; the pre-Nostos patch | Lines are ideas, not a locked script |

Whatever is fixed in the teaser also builds most of the trailer's story footage.

## 24. Current live state

**BUILD 0.4.0 · M7**, published Tue Dec 15 2026, 8:25 PM ET, at https://albucur.github.io/get-home/.

| Milestone | What it delivered |
|---|---|
| M1 foundation | Shell, interface kit, THE CODE, drawing cards, pop-ups, every tool type once, typed code with a browser checker |
| M2 intro | The ten-beat playable intro |
| M3 Leg 1 | Build 1 Hull Breach (10 stages) and build 2 Breathe (11 stages), with all five hab stories |
| M4 layout | Full-width stage, bigger fonts, icons and bars, layout spec, hab interior redrawn at 1280 × 960, 88 kPa gauge swapped in |
| M5 navigation | Main Deck with Legs tabs and drawers, Back and Close return to origin, control strip, player-name setting, Leg and Nostos naming |
| M6 intro feel | Wipe nudge, bigger KAY glitch, auto-play with skip and pause, sound effects and mute |
| M7 intro voices | All 51 intro lines voiced and synced with auto-play |

Tests from a clean clone before publishing: m1 169, m2 75, m3 325, m4 88, m5 69, m6 22, m7 15, all passing, plus live checks. Next build to make: build 3.

## 25. Production and workflow

- Work happens on the box from a working repo copy; each release is built from a clean clone. Cloud agents never write features.
- Conservative milestones; a short milestone plan before big builds. Every milestone and every art file is kept in two places: the persistent store and GitHub, with work on the staging branch.
- Publish only finished, verified batches, and only when Gerry says to: numbered archive with SHA-256, a backup branch, verify, push, update STATUS.md, live checks. Keep only the last one or two backups.
- STATUS.md, README.md, HANDOVER.md, PATCH-LIST.md, PLANTS.md and LAYOUT-SPEC.md stay current enough for a bot with no background to take over. No secrets in chat, files or repos.
- Review files and briefs go to Gerry as Word (.docx), with .md only for bots. This Content Review is the master file.
- Toys are lightweight HTML and Canvas sims that run offline in Safari on the iPad, as in Build the Suit. Reuse: the pressure toy becomes the Tank Lab; String Builder carries series, parallel and diodes; one rover grid serves the search and the sample run; Newton's cannon returns for the climb.
- THE CODE engine and the math pop-ups are Build the Suit's, redressed in the Get Home look. Drawings use existing diagram plug-ins where possible.

## 26. What Draft 7 had, and where it is now

A section-by-section check that nothing from the Draft 7 Page was lost in the merge.

| Draft 7 section | In Draft 8 | In this file |
|---|---|---|
| What changed since draft 6 | Partly, spread through "What changed since Draft 7" | Restored in full as section 2, with the resupply note updated |
| The 14 builds, outline (with the "New in draft 7" column) | Shortened: the "New in draft 7" column was dropped | Restored as section 8, with that column updated to today's decisions |
| The Socratic brainstorm, as a recurring pattern | Shortened to one paragraph | Restored as its own section (9), with the five steps |
| Build 2: how much garden does one person need? | Shortened to one bullet in build 2 | Restored as its own section (10), with sources |
| Branch walk: every build, every option | Reduced to a four-line summary in "Game systems" | Restored in full (12), plus each branch's costs and how branches reconverge, and Draft 6's no-lockout check |
| Problems found (17 items with severity) | Dropped | Restored (13), with a status column |
| Fact checks (torpor, laser cat, Atlas, Bellman, CO2) | One summary sentence | Restored in full (14), with sources |
| Fermi and orbit map | Kept, but builds with no entry were left out, and builds 4, 9 and 10 dropped | Restored with every build (15) |
| Open questions for Gerry (15) | Kept, minus the settled ones | Merged into section 27 |
| Per-build detail (toys, stress tests, ladders, stories) | Present, from Draft 6 | Kept (16) |

## 27. Open questions for Gerry

**Conflicts logged in this merge** (the newer decision is used in the text):
- **Resupply speed.** Draft 7 said a faster ship "arrives sooner" and left arrival timing open. The later decision: one resupply, ordered after build 5, lands about build 11 whatever speed he picks, and speed changes only cargo mass. Newer used.
- **Odysseus gag.** Draft 7 left it between the intro and build 5. Decided later: build 5, with the patch on the title card. Newer used.
- **Build 10.** Draft 7 kept it "light on purpose"; the approved audit makes it the fluids build. Newer used.
- **Build 6 code.** Draft 7 listed BFS at build 6; the audit moved BFS to build 7. Newer used.
- **Who signed the override.** The setup page proposed that the log names Earth's Flight Director. Gerry has not settled it. Kept open.
- **Build 1 option A name.** Draft 7 calls it a "thick patch"; the live app calls it the "doubler". Same design; both names appear here.
- **Plant 3 wording.** PLANTS.md says step 3 "narrows down when the override was entered"; the clue-trail sketch says the descent sensor data shows why KAY called the abort. Both kept; to align when the trail is written.

**Still open:**
1) **Who signed the override** "Noted. Proceed with landing.", and what the reveal says.
2) **Build 2 scrubber numbers.** The scrubber costs (sols and panels) and fan rates are DEMO numbers. Keep them, or give real ones?
3) **88 kPa vs Earth pressure for the doubler.** The plan said the doubler is tested at "Earth pressure"; the app tests it at cabin pressure, 88 kPa, and the design review asks "Who asked for 88?" Is that OK?
4) **Logotype.** Which type style for the title logotype?
5) **Closing Mom line.** Which Mom line closes the trailer?
6) **Sticky-note clue board.** Settled: built as AVI'S NOTES (v05). Should later Legs also pin KAY's quiz questions on old notes, as once planned for the Log?
7) **Teaser vs trailer.** Both, teaser first, as recommended?
8) **Buckling build.** Landing legs and the buckling card: ascent build 11 or 13?
9) **Sleepers.** Use the real range (about 20–30% less than resting) as a given value, or round it to one number?
10) **Pilot Dad asleep through the landing.** Believable, or does the setup need a reason the pilot wasn't awake?
11) **Why is KAY a teen?** An avatar chosen for Avi, a training persona, or never explained?
12) **Build 2 living loop.** Should the garden replace the algae option, or sit beside it?
13) **CO2 limits.** Teach partial pressure (tied to build 1's low-pressure option), or stay in ppm?
14) **Scheduler fix in build 12.** Does fixing it make the reminders play on time, so the ending's lines survive, or go silent?
15) **Socratic brainstorms.** About five marquee eurekas, or a small one in most builds?
16) **Lander reserves.** One shared tank budget across builds 6 and 7, or should one option draw on something else?
17) **Kepler.** Does Build the Suit cover Kepler? If not, a short in-world refresher in build 5?
18) **Mom's broccoli line** in the reminder bank: replace it with another caring nag?
19) **Adult KAY's role.** Beyond the rover hook, which role, if any?
20) **Draft 6 items still open.** KAY going quiet at Go/No-Go; naming and crediting Musk's algorithm in-world; the method fading pace; a soft deadline; resupply cargo slots and honest or fuzzy odds; the proposed threads (keep or cut each).
21) **Leg grouping.** How builds 4 to 14 group into Legs, and which build opens Yohan's reveal.
22) **Avi's background line.** Where to say he is 14 and the Commander's son, since the Martian nod replaced it in the intro.
23) **Breaker cause.** What tripped KAY's power: a brownout trip or a feed that needed rerouting?
24) **Nostoi bonus (Draft 7).** Where does the Nostoi bonus land? No later decision found.

Settled since Draft 7 and removed from this list: resupply arrival vs speed; code in 9 builds vs 8; the Odysseus gag placement.

## 28. Open art items

- Gemini 8 tumble frame needs another pass: the ascent vehicle docks to the side of the habitat instead of the nose port.
- Title logotype (waits on question 4).
- Lander as found: redraw so the teaser and trailer frames match.
- Reverse-angle hand on the pod glass (missing; a fallback exists).
- Solar wings and radiators on the Argo look small for a family trip; a quick power check before the design is locked.
- Teaser frames: swap in the brighter v2 frames, teen KAY and the Nostos patch (see section 23).

## 29. Sources

- Draft 7: GET HOME: content review (canvas). Draft 6: GET HOME: mission map, sixth draft (canvas). Setup and the Hab (canvas).
- Draft 8 outline (outline-draft-8.docx, superseded by this file).
- curriculum-audit.md (fundamentals audit), intro-beats.docx, review-pack-v04.md, teaser-vs-trailer.docx, story-panels/scripts.md.
- Repo: PLANTS.md, LAYOUT-SPEC.md, PATCH-LIST.md, STATUS.md, HANDOVER.md, data/deck.js.
- Main conversation with Gerry, Dec 15, 2026, for decisions made after Draft 7.
