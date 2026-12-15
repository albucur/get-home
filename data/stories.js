/* Story slider data: all five hab stories. Told between builds; one panel at a time, art left, that panel's lines right.
   Source: /workspace/get-home/story-panels/stories_v2.json (approved scripts, facts and sources checked there). Build 1: comet, tea-leaves. Build 2: apollo13, bios3, biosphere2.
   Beat types: c = caption, a = Avram, k = KAY. */
window.GH_STORIES={
 "comet": {
  "slug": "comet",
  "build": "BUILD 01 · HULL BREACH",
  "title": "The Comet: they drowned an airliner to find the crack",
  "era": "1954 · UK",
  "tag": "TOP PICK",
  "key": "Holes and sharp corners pile stress up, so fatigue cracks grow there with every squeeze. Test the real structure until it fails. The tank crack began at a rivet hole by a hatch.",
  "sources": [
   {
    "t": "de Havilland Comet, Wikipedia",
    "u": "https://en.wikipedia.org/wiki/De_Havilland_Comet"
   },
   {
    "t": "Comet failure: G-ALYU tank test, RAF Museum",
    "u": "https://www.rafmuseum.org.uk/our-collection/supporting-research/archive-exhibitions/comet-failure/"
   },
   {
    "t": "BOAC Flight 781 (Elba, 1954), Wikipedia",
    "u": "https://en.wikipedia.org/wiki/BOAC_Flight_781"
   }
  ],
  "panels": [
   {
    "img": "assets/art/story/comet/p1_flight.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "10 January 1954. A de Havilland Comet, the world's first jet airliner, breaks up in flight off the island of Elba."
     },
     {
      "t": "c",
      "x": "Within three months, a second Comet breaks up in flight too."
     },
     {
      "t": "a",
      "x": "Two crashes in three months. What was wrong with the plane?"
     },
     {
      "t": "k",
      "x": "That is exactly what the investigators had to work out. It's also your question: your wall split, but why did it split there?"
     },
     {
      "t": "a",
      "x": "Because that spot was weaker?"
     },
     {
      "t": "k",
      "x": "Good start. Keep hold of 'that spot'. It's the whole story."
     }
    ]
   },
   {
    "img": "assets/art/story/comet/p2_hab_ballpark.jpg",
    "kind": "hab",
    "beats": [
     {
      "t": "k",
      "x": "Let's start with a guess. Every flight, a jet cabin is pressurised, then let down again. That's one cycle. How many cycles would you test a plane for before you trusted it?"
     },
     {
      "t": "a",
      "x": "A thousand? Planes fly a lot."
     },
     {
      "t": "k",
      "x": "Keep that number. Now, why would repeating something wear metal out, when no single flight is extreme?"
     },
     {
      "t": "a",
      "x": "It's like bending a paperclip back and forth. Bend it gently enough times and it snaps."
     },
     {
      "t": "k",
      "x": "Right. That's fatigue: lots of small loads instead of one big one. A tiny crack grows a little with every cycle."
     },
     {
      "t": "a",
      "x": "So every flight is one bend."
     },
     {
      "t": "k",
      "x": "Yes. Your hab wall holds air pressure day after day. Same idea."
     }
    ]
   },
   {
    "img": "assets/art/story/comet/p3_tank.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "To find out, investigators took a whole Comet fuselage, G-ALYU, and sank it in a water tank."
     },
     {
      "t": "c",
      "x": "They pressurised it, relaxed it, and pressurised it again, over and over, to imitate flight after flight."
     },
     {
      "t": "a",
      "x": "They tested the real plane? Not a model?"
     },
     {
      "t": "k",
      "x": "The real structure. A model leaves things out. A real fuselage has every rivet, every hatch and every weak corner."
     },
     {
      "t": "a",
      "x": "So they basically drowned an airliner on purpose."
     },
     {
      "t": "k",
      "x": "Yes. And they kept going until something gave. That's called testing to destruction."
     }
    ]
   },
   {
    "img": "assets/art/story/comet/p4_crack.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "After 3,057 cycles, 1,221 real flights and 1,836 in the tank, the skin tore open. It started at a rivet hole near the corner of an escape hatch."
     },
     {
      "t": "a",
      "x": "One small hole did all that?"
     },
     {
      "t": "k",
      "x": "Stress doesn't spread evenly. It piles up at holes and sharp corners, like a crowd squeezing through a door. That spot takes the worst load every cycle, so the crack starts there."
     },
     {
      "t": "a",
      "x": "I guessed a thousand cycles. It was about three thousand. Close enough?"
     },
     {
      "t": "k",
      "x": "For a ballpark, yes. Same order of magnitude is the goal."
     },
     {
      "t": "c",
      "x": "Every airliner since has rounded cut-outs and is tested to destruction."
     },
     {
      "t": "k",
      "x": "People blame the square windows. They were part of it, but the tank crack began at a rivet hole by a hatch. Same rule for your seam: round the corners and check every hole."
     }
    ]
   }
  ]
 },
 "tea-leaves": {
  "slug": "tea-leaves",
  "build": "BUILD 01 · HULL BREACH",
  "title": "Finding a space station leak with tea leaves",
  "era": "2020 · ISS",
  "tag": "",
  "key": "Air flows from high pressure to low, so a tracer shows you the leak. Narrow it by halves (check half, then half of that) and you have run a binary search.",
  "sources": [
   {
    "t": "Cosmonauts trace air leak with tea bag, TASS",
    "u": "https://tass.com/science/1212465"
   },
   {
    "t": "Crew found an air leak using tea leaves, Business Insider",
    "u": "https://www.businessinsider.com/astronauts-cosmonauts-found-space-station-leak-using-tea-leaves-2020-10"
   }
  ],
  "panels": [
   {
    "img": "assets/art/story/tea-leaves/p1_station.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "September 2019. The International Space Station starts losing a little more air than usual."
     },
     {
      "t": "c",
      "x": "In 2020 the leak rate rises."
     },
     {
      "t": "a",
      "x": "How do you find one tiny hole in something as big as a space station?"
     },
     {
      "t": "k",
      "x": "That's the real question. Big station, tiny crack. Where would you start?"
     },
     {
      "t": "a",
      "x": "Check each part one at a time?"
     },
     {
      "t": "k",
      "x": "Close. Smarter: split it in half, find which half is leaking, then split that half. Keep going until you've found it."
     }
    ]
   },
   {
    "img": "assets/art/story/tea-leaves/p2_leaves.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "The crew narrows the leak to Zvezda, the Russian section of the station."
     },
     {
      "t": "c",
      "x": "Then they try something simple. They release tea leaves into the air and film where they drift."
     },
     {
      "t": "a",
      "x": "Tea leaves? Seriously?"
     },
     {
      "t": "k",
      "x": "Think about air in a leaking room. It isn't still. It flows from high pressure to low pressure, out through the crack."
     },
     {
      "t": "a",
      "x": "So anything light gets carried along. The leaves show where the air is going."
     },
     {
      "t": "c",
      "x": "The leaves drift toward the crack. Cosmonaut Anatoly Ivanishin reports the find in October 2020, and the crack is sealed."
     }
    ]
   },
   {
    "img": "assets/art/story/tea-leaves/p3_hab_tea.jpg",
    "kind": "hab",
    "beats": [
     {
      "t": "a",
      "x": "So the leak detector on the ISS was a tea bag."
     },
     {
      "t": "k",
      "x": "Cheap, on board, and it worked. Sometimes the best sensor is whatever you already have."
     },
     {
      "t": "a",
      "x": "I have a leak too. Could I use tea?"
     },
     {
      "t": "k",
      "x": "Light dust near the seam would do it. But narrow it down first: which wall, then which part of that wall?"
     },
     {
      "t": "a",
      "x": "Check half, then half of that. Like guessing a number from 1 to 100."
     },
     {
      "t": "k",
      "x": "That's binary search. Every check cuts the possibilities in half. You'll write code that does it later."
     },
     {
      "t": "a",
      "x": "Okay. Tea, plus halving. Let's find this crack."
     }
    ]
   }
  ]
 },
 "apollo13": {
  "slug": "apollo13",
  "build": "BUILD 02 · BREATHE",
  "title": "Apollo 13's mailbox: square peg, round hole",
  "era": "1970 · USA",
  "tag": "TOP PICK",
  "key": "CO₂ + 2LiOH → Li₂CO₃ + H₂O. A scrubber is a stock that runs down at a rate, and parts must fit each other, not just work alone.",
  "sources": [
   {
    "t": "Apollo 13, Wikipedia",
    "u": "https://en.wikipedia.org/wiki/Apollo_13"
   },
   {
    "t": "Building the CO2 adapter, Apollo Flight Journal",
    "u": "https://apollojournals.org/alsj/a13/a13_LIOH_Adapter.html"
   },
   {
    "t": "Ed Smylie oral history, NASA JSC",
    "u": "https://www.nasa.gov/wp-content/uploads/2025/08/smyliere-4-17-99.pdf"
   }
  ],
  "panels": [
   {
    "img": "assets/art/story/apollo13/p1_lifeboat.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "1970. An oxygen tank explodes aboard Apollo 13, far from Earth."
     },
     {
      "t": "c",
      "x": "The crew moves into the lunar lander and uses it as a lifeboat."
     },
     {
      "t": "a",
      "x": "A lander built for two people, now carrying three."
     },
     {
      "t": "k",
      "x": "That's the problem. Packed into a small cabin, what do you think runs out first?"
     },
     {
      "t": "a",
      "x": "Air. Or rather, the CO₂ builds up."
     },
     {
      "t": "k",
      "x": "Right. People breathe out CO₂, and too much of it is dangerous. Something has to scrub it out of the air."
     }
    ]
   },
   {
    "img": "assets/art/story/apollo13/p2_round_square.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "The lander has canisters of lithium hydroxide that remove CO₂ from the air. They were sized for two astronauts for 45 hours."
     },
     {
      "t": "c",
      "x": "Now three people need them for the whole trip home."
     },
     {
      "t": "a",
      "x": "So grab more canisters."
     },
     {
      "t": "c",
      "x": "The command ship has spares, but in a different shape. The lander's scrubber takes round canisters. The spares are square."
     },
     {
      "t": "a",
      "x": "Square peg, round hole."
     },
     {
      "t": "k",
      "x": "Exactly. The chemistry works fine. What's missing is a connection between two parts that were never designed to meet. Engineers call that an interface."
     },
     {
      "t": "k",
      "x": "A part can be perfect on its own and still useless if it doesn't fit the next part."
     }
    ]
   },
   {
    "img": "assets/art/story/apollo13/p3_mailbox.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "Engineers on the ground, with Ed Smylie's crew-systems team, design an adapter using only what is on board."
     },
     {
      "t": "c",
      "x": "The parts: plastic covers ripped from procedure manuals, duct tape and hoses."
     },
     {
      "t": "c",
      "x": "CAPCOM Joe Kerwin reads the steps up to the crew, about an hour of instructions."
     },
     {
      "t": "c",
      "x": "Astronauts Jack Swigert and Fred Haise build the adapter. They call it 'the mailbox'."
     },
     {
      "t": "a",
      "x": "Earth couldn't send parts. Only instructions."
     },
     {
      "t": "k",
      "x": "Right. Whatever was on board was the whole inventory."
     },
     {
      "t": "c",
      "x": "As soon as the adapter is in place, CO₂ begins falling at once."
     }
    ]
   },
   {
    "img": "assets/art/story/apollo13/p4_hab_manual.jpg",
    "kind": "hab",
    "beats": [
     {
      "t": "a",
      "x": "They really built it out of the manual covers?"
     },
     {
      "t": "k",
      "x": "Manual covers, tape and hoses. Ground control wrote the recipe, the crew followed it."
     },
     {
      "t": "a",
      "x": "And the CO₂ actually dropped?"
     },
     {
      "t": "k",
      "x": "Right away."
     },
     {
      "t": "k",
      "x": "Two ideas in one story. The canister is a stock: it holds only so much CO₂, then it's used up. The adapter is an interface: it lets you use the stock."
     },
     {
      "t": "a",
      "x": "Same as my base. I only get what's already in inventory."
     },
     {
      "t": "k",
      "x": "Yes. Before you plan your air in Build 2, check what you actually have, and how fast it runs down."
     }
    ]
   }
  ]
 },
 "bios3": {
  "slug": "bios3",
  "build": "BUILD 02 · BREATHE",
  "title": "BIOS-3: six months breathing Siberian algae",
  "era": "1972–73 · USSR",
  "tag": "",
  "key": "Photosynthesis is a scrubber that regrows itself, if you can pay for the light. Living systems trade power and stability for a closed loop.",
  "sources": [
   {
    "t": "BIOS-3, Wikipedia",
    "u": "https://en.wikipedia.org/wiki/BIOS-3"
   },
   {
    "t": "Closed life support system BIOS-3, Institute of Biophysics",
    "u": "https://ibp.ru/science/bios3.php"
   }
  ],
  "panels": [
   {
    "img": "assets/art/story/bios3/p1_tanks.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "Krasnoyarsk, Siberia. At the Institute of Biophysics, Josef Gitelson's team builds BIOS-3."
     },
     {
      "t": "c",
      "x": "It's a sealed habitat with stacked tanks of Chlorella algae, lit by lamps."
     },
     {
      "t": "c",
      "x": "The algae absorb the crew's CO₂ and give back oxygen."
     },
     {
      "t": "a",
      "x": "So the air cleaner is alive."
     },
     {
      "t": "k",
      "x": "Yes. A chemical canister like Apollo's gets used up. Algae can regrow, so the loop can keep going."
     },
     {
      "t": "a",
      "x": "Sounds too good. What's the catch?"
     },
     {
      "t": "k",
      "x": "Good instinct. First, how long did it run?"
     }
    ]
   },
   {
    "img": "assets/art/story/bios3/p2_sealed.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "The longest run keeps a crew of three sealed inside for 180 days, in 1972–73."
     },
     {
      "t": "c",
      "x": "Later, wheat and vegetables also grow inside, in chambers called phytotrons."
     },
     {
      "t": "a",
      "x": "Half a year breathing air that algae made."
     },
     {
      "t": "k",
      "x": "Three people, one closed loop, six months. That's a real test of the idea."
     },
     {
      "t": "a",
      "x": "So what was the catch?"
     },
     {
      "t": "k",
      "x": "Look at the lamps in that picture. Algae need light, and light needs power. Keep that in mind for the next panel."
     }
    ]
   },
   {
    "img": "assets/art/story/bios3/p3_hab_lamps.jpg",
    "kind": "hab",
    "beats": [
     {
      "t": "k",
      "x": "The lamps ran on 400 kW from a nearby hydroelectric station."
     },
     {
      "t": "a",
      "x": "A whole power station, just to run some algae."
     },
     {
      "t": "k",
      "x": "Living systems trade power and stability for a closed loop. You get air that renews itself, and you pay for it in electricity."
     },
     {
      "t": "a",
      "x": "We don't have a power station. We have solar panels and batteries."
     },
     {
      "t": "k",
      "x": "So here's your Build 2 question: how much of your power can you spend on a garden instead of a chemical scrubber?"
     },
     {
      "t": "a",
      "x": "The garden saves sorbent but burns power. The scrubber saves power but runs out."
     },
     {
      "t": "k",
      "x": "Exactly. Neither is free, so compare them before you choose."
     }
    ]
   }
  ]
 },
 "biosphere2": {
  "slug": "biosphere2",
  "build": "BUILD 02 · BREATHE",
  "title": "Biosphere 2: plants everywhere, and the oxygen still fell",
  "era": "1991–93 · USA",
  "tag": "",
  "key": "A garden is a loop with leaks. Find every sink before you trust it.",
  "sources": [
   {
    "t": "Biosphere 2, Wikipedia (20.9% to 14.5% in 16 months, 4,080 m equivalent, concrete, oxygen injections)",
    "u": "https://en.wikipedia.org/wiki/Biosphere_2"
   },
   {
    "t": "How many plants would I need in an airtight room?, BBC Science Focus (8,370 m² planted)",
    "u": "https://www.sciencefocus.com/science/how-many-plants-would-i-need-in-an-airtight-room-to-be-able-to-breathe"
   },
   {
    "t": "Oxygen loss in Biosphere 2, Severinghaus 1994, Eos",
    "u": "https://agupubs.onlinelibrary.wiley.com/doi/10.1029/94EO00285"
   }
  ],
  "panels": [
   {
    "img": "assets/art/story/biosphere2/p1_desert.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "Arizona, 1991. Biosphere 2 is the largest closed ecosystem ever built."
     },
     {
      "t": "c",
      "x": "Eight people are sealed inside for a planned two years."
     },
     {
      "t": "c",
      "x": "It has 8,370 m² of planted ground."
     },
     {
      "t": "k",
      "x": "Quick ballpark. Eight people, 8,370 m² of plants. About how much plant per person?"
     },
     {
      "t": "a",
      "x": "8,000 divided by 8 is about a thousand square metres each. That's a big garden."
     },
     {
      "t": "k",
      "x": "About right. With that much green, you'd expect plenty of oxygen."
     }
    ]
   },
   {
    "img": "assets/art/story/biosphere2/p2_rainforest.jpg",
    "kind": "archive",
    "beats": [
     {
      "t": "c",
      "x": "Oxygen inside starts at 20.9%."
     },
     {
      "t": "c",
      "x": "It falls steadily. After 16 months it's down to 14.5%, like living at an elevation of 4,080 m."
     },
     {
      "t": "c",
      "x": "Some of the crew develop symptoms such as fatigue and sleep trouble."
     },
     {
      "t": "c",
      "x": "In January and August 1993 the team injects oxygen to make up the difference."
     },
     {
      "t": "a",
      "x": "Wait. All those plants, and the oxygen is dropping?"
     },
     {
      "t": "k",
      "x": "That's exactly what the scientists wanted to know."
     }
    ]
   },
   {
    "img": "assets/art/story/biosphere2/p3_hab_sink.jpg",
    "kind": "hab",
    "beats": [
     {
      "t": "k",
      "x": "For a while, nobody knew where the oxygen was going. Later, scientists found that CO₂ was reacting with exposed concrete inside the building and forming calcium carbonate."
     },
     {
      "t": "a",
      "x": "So the concrete was soaking up the CO₂?"
     },
     {
      "t": "k",
      "x": "And the oxygen with it. It was a hidden sink, and nobody had counted it."
     },
     {
      "t": "a",
      "x": "So plants alone didn't balance the books."
     },
     {
      "t": "k",
      "x": "A closed loop only works if you account for every place the gas can go. In the second mission they sealed the concrete."
     },
     {
      "t": "a",
      "x": "So when I plan my garden..."
     },
     {
      "t": "k",
      "x": "Treat it as help, not a guarantee. Plan for what you can't see yet."
     }
    ]
   }
  ]
 }
};
