# GET HOME: hab chapter story panels, dialogue scripts (v2, slider layout)

Layout: one panel at a time (art left, that panel's text right), prev/next arrows with dots, swipe or side-taps on the art. Panel art is 1024x1024, unchanged. Each panel's text fits one 1180x820 screen with no scrolling.
Beat types: CAPTION (narration), AVRAM, KAY. Archive panels are historical scenes (no Avram or KAY in the art); Hab panels show Avram and KAY.
Word version: hab-story-scripts.docx

## 1. The Comet: they drowned an airliner to find the crack (BUILD 01 · HULL BREACH, 1954 · UK)
Art folder: comet/

**Panel 1** [archive] comet/p1_flight.jpg
- CAPTION: 10 January 1954. A de Havilland Comet, the world's first jet airliner, breaks up in flight off the island of Elba.
- CAPTION: Within three months, a second Comet breaks up in flight too.
- AVRAM: Two crashes in three months. What was wrong with the plane?
- KAY: That is exactly what the investigators had to work out. It's also your question: your wall split, but why did it split there?
- AVRAM: Because that spot was weaker?
- KAY: Good start. Keep hold of 'that spot'. It's the whole story.

**Panel 2** [hab] comet/p2_hab_ballpark.jpg
- KAY: Let's start with a guess. Every flight, a jet cabin is pressurised, then let down again. That's one cycle. How many cycles would you test a plane for before you trusted it?
- AVRAM: A thousand? Planes fly a lot.
- KAY: Keep that number. Now, why would repeating something wear metal out, when no single flight is extreme?
- AVRAM: It's like bending a paperclip back and forth. Bend it gently enough times and it snaps.
- KAY: Right. That's fatigue: lots of small loads instead of one big one. A tiny crack grows a little with every cycle.
- AVRAM: So every flight is one bend.
- KAY: Yes. Your hab wall holds air pressure day after day. Same idea.

**Panel 3** [archive] comet/p3_tank.jpg
- CAPTION: To find out, investigators took a whole Comet fuselage, G-ALYU, and sank it in a water tank.
- CAPTION: They pressurised it, relaxed it, and pressurised it again, over and over, to imitate flight after flight.
- AVRAM: They tested the real plane? Not a model?
- KAY: The real structure. A model leaves things out. A real fuselage has every rivet, every hatch and every weak corner.
- AVRAM: So they basically drowned an airliner on purpose.
- KAY: Yes. And they kept going until something gave. That's called testing to destruction.

**Panel 4** [archive] comet/p4_crack.jpg
- CAPTION: After 3,057 cycles, 1,221 real flights and 1,836 in the tank, the skin tore open. It started at a rivet hole near the corner of an escape hatch.
- AVRAM: One small hole did all that?
- KAY: Stress doesn't spread evenly. It piles up at holes and sharp corners, like a crowd squeezing through a door. That spot takes the worst load every cycle, so the crack starts there.
- AVRAM: I guessed a thousand cycles. It was about three thousand. Close enough?
- KAY: For a ballpark, yes. Same order of magnitude is the goal.
- CAPTION: Every airliner since has rounded cut-outs and is tested to destruction.
- KAY: People blame the square windows. They were part of it, but the tank crack began at a rivet hole by a hatch. Same rule for your seam: round the corners and check every hole.

**Key idea**: Holes and sharp corners pile stress up, so fatigue cracks grow there with every squeeze. Test the real structure until it fails. The tank crack began at a rivet hole by a hatch.

**Sources**
- de Havilland Comet, Wikipedia: https://en.wikipedia.org/wiki/De_Havilland_Comet
- Comet failure: G-ALYU tank test, RAF Museum: https://www.rafmuseum.org.uk/our-collection/supporting-research/archive-exhibitions/comet-failure/
- BOAC Flight 781 (Elba, 1954), Wikipedia: https://en.wikipedia.org/wiki/BOAC_Flight_781

## 2. Finding a space station leak with tea leaves (BUILD 01 · HULL BREACH, 2020 · ISS)
Art folder: tea-leaves/

**Panel 1** [archive] tea-leaves/p1_station.jpg
- CAPTION: September 2019. The International Space Station starts losing a little more air than usual.
- CAPTION: In 2020 the leak rate rises.
- AVRAM: How do you find one tiny hole in something as big as a space station?
- KAY: That's the real question. Big station, tiny crack. Where would you start?
- AVRAM: Check each part one at a time?
- KAY: Close. Smarter: split it in half, find which half is leaking, then split that half. Keep going until you've found it.

**Panel 2** [archive] tea-leaves/p2_leaves.jpg
- CAPTION: The crew narrows the leak to Zvezda, the Russian section of the station.
- CAPTION: Then they try something simple. They release tea leaves into the air and film where they drift.
- AVRAM: Tea leaves? Seriously?
- KAY: Think about air in a leaking room. It isn't still. It flows from high pressure to low pressure, out through the crack.
- AVRAM: So anything light gets carried along. The leaves show where the air is going.
- CAPTION: The leaves drift toward the crack. Cosmonaut Anatoly Ivanishin reports the find in October 2020, and the crack is sealed.

**Panel 3** [hab] tea-leaves/p3_hab_tea.jpg
- AVRAM: So the leak detector on the ISS was a tea bag.
- KAY: Cheap, on board, and it worked. Sometimes the best sensor is whatever you already have.
- AVRAM: I have a leak too. Could I use tea?
- KAY: Light dust near the seam would do it. But narrow it down first: which wall, then which part of that wall?
- AVRAM: Check half, then half of that. Like guessing a number from 1 to 100.
- KAY: That's binary search. Every check cuts the possibilities in half. You'll write code that does it later.
- AVRAM: Okay. Tea, plus halving. Let's find this crack.

**Key idea**: Air flows from high pressure to low, so a tracer shows you the leak. Narrow it by halves (check half, then half of that) and you have run a binary search.

**Sources**
- Cosmonauts trace air leak with tea bag, TASS: https://tass.com/science/1212465
- Crew found an air leak using tea leaves, Business Insider: https://www.businessinsider.com/astronauts-cosmonauts-found-space-station-leak-using-tea-leaves-2020-10

## 3. Apollo 13's mailbox: square peg, round hole (BUILD 02 · BREATHE, 1970 · USA)
Art folder: apollo13/

**Panel 1** [archive] apollo13/p1_lifeboat.jpg
- CAPTION: 1970. An oxygen tank explodes aboard Apollo 13, far from Earth.
- CAPTION: The crew moves into the lunar lander and uses it as a lifeboat.
- AVRAM: A lander built for two people, now carrying three.
- KAY: That's the problem. Packed into a small cabin, what do you think runs out first?
- AVRAM: Air. Or rather, the CO₂ builds up.
- KAY: Right. People breathe out CO₂, and too much of it is dangerous. Something has to scrub it out of the air.

**Panel 2** [archive] apollo13/p2_round_square.jpg
- CAPTION: The lander has canisters of lithium hydroxide that remove CO₂ from the air. They were sized for two astronauts for 45 hours.
- CAPTION: Now three people need them for the whole trip home.
- AVRAM: So grab more canisters.
- CAPTION: The command ship has spares, but in a different shape. The lander's scrubber takes round canisters. The spares are square.
- AVRAM: Square peg, round hole.
- KAY: Exactly. The chemistry works fine. What's missing is a connection between two parts that were never designed to meet. Engineers call that an interface.
- KAY: A part can be perfect on its own and still useless if it doesn't fit the next part.

**Panel 3** [archive] apollo13/p3_mailbox.jpg
- CAPTION: Engineers on the ground, with Ed Smylie's crew-systems team, design an adapter using only what is on board.
- CAPTION: The parts: plastic covers ripped from procedure manuals, duct tape and hoses.
- CAPTION: CAPCOM Joe Kerwin reads the steps up to the crew, about an hour of instructions.
- CAPTION: Astronauts Jack Swigert and Fred Haise build the adapter. They call it 'the mailbox'.
- AVRAM: Earth couldn't send parts. Only instructions.
- KAY: Right. Whatever was on board was the whole inventory.
- CAPTION: As soon as the adapter is in place, CO₂ begins falling at once.

**Panel 4** [hab] apollo13/p4_hab_manual.jpg
- AVRAM: They really built it out of the manual covers?
- KAY: Manual covers, tape and hoses. Ground control wrote the recipe, the crew followed it.
- AVRAM: And the CO₂ actually dropped?
- KAY: Right away.
- KAY: Two ideas in one story. The canister is a stock: it holds only so much CO₂, then it's used up. The adapter is an interface: it lets you use the stock.
- AVRAM: Same as my base. I only get what's already in inventory.
- KAY: Yes. Before you plan your air in Build 2, check what you actually have, and how fast it runs down.

**Key idea**: CO₂ + 2LiOH → Li₂CO₃ + H₂O. A scrubber is a stock that runs down at a rate, and parts must fit each other, not just work alone.

**Sources**
- Apollo 13, Wikipedia: https://en.wikipedia.org/wiki/Apollo_13
- Building the CO2 adapter, Apollo Flight Journal: https://apollojournals.org/alsj/a13/a13_LIOH_Adapter.html
- Ed Smylie oral history, NASA JSC: https://www.nasa.gov/wp-content/uploads/2025/08/smyliere-4-17-99.pdf

## 4. BIOS-3: six months breathing Siberian algae (BUILD 02 · BREATHE, 1972–73 · USSR)
Art folder: bios3/

**Panel 1** [archive] bios3/p1_tanks.jpg
- CAPTION: Krasnoyarsk, Siberia. At the Institute of Biophysics, Josef Gitelson's team builds BIOS-3.
- CAPTION: It's a sealed habitat with stacked tanks of Chlorella algae, lit by lamps.
- CAPTION: The algae absorb the crew's CO₂ and give back oxygen.
- AVRAM: So the air cleaner is alive.
- KAY: Yes. A chemical canister like Apollo's gets used up. Algae can regrow, so the loop can keep going.
- AVRAM: Sounds too good. What's the catch?
- KAY: Good instinct. First, how long did it run?

**Panel 2** [archive] bios3/p2_sealed.jpg
- CAPTION: The longest run keeps a crew of three sealed inside for 180 days, in 1972–73.
- CAPTION: Later, wheat and vegetables also grow inside, in chambers called phytotrons.
- AVRAM: Half a year breathing air that algae made.
- KAY: Three people, one closed loop, six months. That's a real test of the idea.
- AVRAM: So what was the catch?
- KAY: Look at the lamps in that picture. Algae need light, and light needs power. Keep that in mind for the next panel.

**Panel 3** [hab] bios3/p3_hab_lamps.jpg
- KAY: The lamps ran on 400 kW from a nearby hydroelectric station.
- AVRAM: A whole power station, just to run some algae.
- KAY: Living systems trade power and stability for a closed loop. You get air that renews itself, and you pay for it in electricity.
- AVRAM: We don't have a power station. We have solar panels and batteries.
- KAY: So here's your Build 2 question: how much of your power can you spend on a garden instead of a chemical scrubber?
- AVRAM: The garden saves sorbent but burns power. The scrubber saves power but runs out.
- KAY: Exactly. Neither is free, so compare them before you choose.

**Key idea**: Photosynthesis is a scrubber that regrows itself, if you can pay for the light. Living systems trade power and stability for a closed loop.

**Sources**
- BIOS-3, Wikipedia: https://en.wikipedia.org/wiki/BIOS-3
- Closed life support system BIOS-3, Institute of Biophysics: https://ibp.ru/science/bios3.php

## 5. Biosphere 2: plants everywhere, and the oxygen still fell (BUILD 02 · BREATHE, 1991–93 · USA)
Art folder: biosphere2/

**Panel 1** [archive] biosphere2/p1_desert.jpg
- CAPTION: Arizona, 1991. Biosphere 2 is the largest closed ecosystem ever built.
- CAPTION: Eight people are sealed inside for a planned two years.
- CAPTION: It has 8,370 m² of planted ground.
- KAY: Quick ballpark. Eight people, 8,370 m² of plants. About how much plant per person?
- AVRAM: 8,000 divided by 8 is about a thousand square metres each. That's a big garden.
- KAY: About right. With that much green, you'd expect plenty of oxygen.

**Panel 2** [archive] biosphere2/p2_rainforest.jpg
- CAPTION: Oxygen inside starts at 20.9%.
- CAPTION: It falls steadily. After 16 months it's down to 14.5%, like living at an elevation of 4,080 m.
- CAPTION: Some of the crew develop symptoms such as fatigue and sleep trouble.
- CAPTION: In January and August 1993 the team injects oxygen to make up the difference.
- AVRAM: Wait. All those plants, and the oxygen is dropping?
- KAY: That's exactly what the scientists wanted to know.

**Panel 3** [hab] biosphere2/p3_hab_sink.jpg
- KAY: For a while, nobody knew where the oxygen was going. Later, scientists found that CO₂ was reacting with exposed concrete inside the building and forming calcium carbonate.
- AVRAM: So the concrete was soaking up the CO₂?
- KAY: And the oxygen with it. It was a hidden sink, and nobody had counted it.
- AVRAM: So plants alone didn't balance the books.
- KAY: A closed loop only works if you account for every place the gas can go. In the second mission they sealed the concrete.
- AVRAM: So when I plan my garden...
- KAY: Treat it as help, not a guarantee. Plan for what you can't see yet.

**Key idea**: A garden is a loop with leaks. Find every sink before you trust it.

**Sources**
- Biosphere 2, Wikipedia (20.9% to 14.5% in 16 months, 4,080 m equivalent, concrete, oxygen injections): https://en.wikipedia.org/wiki/Biosphere_2
- How many plants would I need in an airtight room?, BBC Science Focus (8,370 m² planted): https://www.sciencefocus.com/science/how-many-plants-would-i-need-in-an-airtight-room-to-be-able-to-breathe
- Oxygen loss in Biosphere 2, Severinghaus 1994, Eos: https://agupubs.onlinelibrary.wiley.com/doi/10.1029/94EO00285

## Fact notes
- Comet, tea leaves, Apollo 13, BIOS-3: facts come from the story bank entries and their listed sources. The popular "square windows" version is told as only part of the story, as the bank says.
- Biosphere 2 is not a story bank entry. Facts verified earlier: 8,370 m² planted land and oxygen falling to 14.5% (BBC Science Focus); 20.9% start, 14.5% after 16 months, 4,080 m equivalent, eight crew, planned two-year closure, fatigue and sleep symptoms, oxygen injected January and August 1993, exposed concrete absorbing CO₂ (Severinghaus and Broecker), sealed for the second mission (Wikipedia). BBC says "probably microbes"; we use the later concrete finding.
- Derived, not sourced: "about a thousand square metres each" is 8,370 / 8.
- Plain explanations added by the writers (not historical claims): fatigue as a paperclip bend, stress as a crowd at a door, binary search as halving, interface and stock as plain terms.
- Banned-word check run on all script text: no hits.
