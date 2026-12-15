/* Story slider data. Told between builds; one panel at a time, art left, that panel's lines right.
   Source: /workspace/get-home/story-panels/stories_v2.json (approved scripts). M1 carries the Comet story only; the other four arrive with their art in M3.
   Beat types: c = caption, a = Avram, k = KAY. */
window.GH_STORIES={comet:{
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
}};
