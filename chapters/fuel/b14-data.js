/* GET HOME · Build 14 Data: Climb to Orbit (Leg 5 · Sol 194, Earth comms restored)
   Canon: Full Game Script Rev 2 (digest "BUILD 14 · Climb to Orbit"). Dialogue reused from the old draft
   docs/scripts/build13-script.md where it fits Rev 2; lines written for gaps are marked NEW LINE (assumption).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B14 = {
  kicker: 'LEG 5 · LAUNCH',
  kickerSub: 'BUILD 14 · SOL 194',
  title: 'CLIMB TO ORBIT',
  art: {
    launch: { img: 'assets/art/launch/b14_ascent_liftoff.jpg', alt: 'The finless two-stage white Mars Ascent Vehicle with a NOSTOS mission patch lifting off from its launch pad on Mars on a bright plume, with the habitat domes and a United States flag in the distance.' },
    orbit: { img: 'assets/art/launch/b14_orbit_argo.jpg', alt: 'The finless white Mars Ascent Vehicle upper stage with its aft engine bell and crisp RCS puffs chasing the massive four-engine white ARGO cruiser above the amber-lit horizon of Mars.' }
  },

  /* STEP 1 · Earth comms restored, the ride home's orbit slipped */
  stage1: {
    badgeTop: 'MARS ORBIT · SOL 194', badgeSub: 'THE RIDE HOME · ORBIT SLIPPED',
    sfxCue: '[radio carrier tone]',
    earth: { who: 'EARTH RELAY', cls: 'earth', voice: 'b14_s1_earth1.mp3', text: 'Nostos Base, this is Earth. We read you.' },
    lines: [
      /* draft beats 1 and 2 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s1_kay1.mp3', text: 'Mars is out from behind the Sun. Earth is back.' },
      { who: 'KAY', cls: 'kay', voice: 'b14_s1_kay2.mp3', text: 'The ride home waits in orbit. Its orbit just slipped.' },
      /* NEW LINE */
      { who: 'AVI', cls: '', voice: 'b14_s1_avi1.mp3', text: 'Then we have to climb up and meet it where it is now. First, what keeps a ship up there at all?' }
    ]
  },

  /* STEP 2 · Newton's cannonball: orbit ≈ 3.4 km/s sideways · J-O4 twelve axe heads */
  stage2: {
    lines: [
      /* draft beat 3 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s2_kay1.mp3', text: 'Throw something sideways fast enough, and it falls toward the ground but keeps missing it. That’s an orbit.' },
      /* NEW LINES: J-O4 twelve axe heads (assumption: the joke is about lining up a shot) */
      { who: 'YO', cls: 'yo', voice: 'b14_s2_yo1.mp3', text: 'Like Odysseus shooting an arrow through twelve axe heads in a row? Line it up just right?' },
      { who: 'KAY', cls: 'kay', voice: 'b14_s2_kay2.mp3', text: 'Close, Yo. Odysseus needed one straight shot. Orbit needs the right sideways speed, or the arrow hits the ground, or flies away.' }
    ],
    toyPlay: 'Set the sideways launch speed and fire the cannon. Watch where the ball lands, or whether it keeps falling around Mars.'
  },

  /* STEP 3 · the gravity turn */
  stage3: {
    lines: [
      /* draft beat 4 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s3_kay1.mp3', text: 'Go up first to clear the ground, then tip over and build sideways speed. That’s the gravity turn.' }
    ],
    toyPlay: 'Choose how high the rocket climbs before it tips over, and how far it tips. Fly the climb and watch the path and the sideways speed.'
  },

  /* STEP 4 · [DAD MEMORY] "Finish strong." + Yo's footrace: outside lane vs inside lane */
  stage4: {
    dad: { who: 'DAD MEMORY', cls: 'dad', voice: 'b14_s4_dad1.mp3', text: '“Finish strong.”' },
    card: 'DAD’S SAYING SAVED · FINISH STRONG',
    yo: { who: 'YO', cls: 'yo', voice: 'b14_s4_yo1.mp3', text: 'The smaller circle is faster?!' },
    lines: [
      /* NEW LINES: Yo's footrace (Rev 2 gives the beat, no dialogue) */
      { who: 'YO', cls: 'yo', voice: 'b14_s4_yo2.mp3', text: 'At the track, the runner in the outside lane has to start ahead, or the inside runner wins.' },
      { who: 'KAY', cls: 'kay', voice: 'b14_s4_kay1.mp3', text: 'The inside lane is a smaller circle. In orbit there is more to it: a lower orbit is also faster, so it laps the higher one even sooner.' }
    ],
    toyPlay: 'Pick a lane for each runner and race one lap. Then compare the lap times of a lower and a higher orbit.'
  },

  /* STEP 5 · first typed-code peak: closed-loop ascent guidance · Musk Step 5 Automate LAST */
  stage5: {
    lines: [
      /* draft beat 5 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s5_kay1.mp3', text: 'This time you type the guidance yourself.' },
      /* draft beat 16 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s5_kay2.mp3', text: 'Automate last. Automating a bad step just makes the mistake faster.' }
    ],
    starter: '# Closed-loop ascent guidance\n# Fill in the blanks marked ___\nwhile apoapsis < ___:\n  if altitude < 10:\n    hold vertical\n  else:\n    ___\n  end if\n  throttle for max-Q and G under 4 g\nend\n',
    ref: ['while apoapsis < 300:', '  if altitude < 10:', '    hold vertical', '  else:', '    steer(target_pitch)', '  end if', '  throttle for max-Q and G under 4 g', 'end', 'cutoff'],
    toyPlay: 'Type or edit the guidance, then press RUN GUIDANCE. The loop keeps checking the climb, so it adapts to the day it flies.'
  },

  /* STEP 6 · rendezvous phasing: lower, faster orbit to catch up (Gemini 4 paradox) */
  stage6: {
    lines: [
      /* draft beat 6 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s6_kay1.mp3', text: 'To catch a ship ahead, drop lower to go faster, then rise to meet it. It feels backwards. Gemini 4 learned that the hard way in 1965.' },
      /* draft beat 7 */
      { who: 'KAY', cls: 'kay', voice: 'b14_s6_kay2.mp3', text: 'The same orbit model gives the departure window, roughly 480 sols. Leave outside it, and the trip costs far more.' }
    ],
    toyPlay: 'Pick a chase: speed up toward the ship ahead, or drop to a lower orbit. Run the orbits and watch who catches whom.'
  },

  /* STEP 7 · trade-off A/B/C (Rev 2) */
  stage7: {
    badgeTop: 'ASCENT PLAN', badgeSub: 'CHOOSE THE CLIMB',
    /* NEW LINE: KAY presents the choice */
    kay: { who: 'KAY', cls: 'kay', voice: 'b14_s7_kay1.mp3', text: 'Three ways up. An aggressive gravity turn saves propellant but leaves little pitch margin. A lofted climb buys clearance. A two-burn climb sets up the phasing.' },
    options: [
      { k: 'A', name: 'Option A · Aggressive low-drag gravity turn', cost: 'Saves ~45 m/s · OPEN',
        desc: 'Tip over early and fly a flatter climb with less drag. Saves about 45 m/s, and opens a tight ascent pitch margin, reviewed at Go/No-Go.',
        card: { id: 'b14_pitch', code: 'R-13', build: 14, title: 'Tight ascent pitch margin', state: 'OPEN',
          detail: 'The aggressive low-drag gravity turn saves about 45 m/s, but leaves little room if the pitch goes wrong. Reviewed at Go/No-Go.' } },
      { k: 'B', name: 'Option B · Lofted high-clearance ascent', cost: 'Discussed · no tracked card',
        desc: 'Climb higher before tipping over, with more clearance from the ground and terrain. Discussed in full; no tracked risk card.',
        card: null },
      { k: 'C', name: 'Option C · Two-burn Hohmann phasing ascent', cost: 'Orbit risk REDUCED',
        desc: 'Climb to a lower orbit, then burn again at its high point to rise and meet the ride home. Keeps the orbit risk reduced.',
        card: { id: 'b14_orbit', code: 'R-14', build: 14, title: 'Orbit insertion and phasing risk', state: 'REDUCED',
          detail: 'The two-burn Hohmann phasing ascent keeps the orbit insertion and phasing risk reduced.' } }
    ],
    lever: 'THE ASCENT CHOICE SETS THE ARGO PROPELLANT LEVER FOR LEO'
  },

  /* STEP 8 · Got It + More notes (Rev 2) */
  stage8: {
    introVoice: 'b14_s8_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at index 1 (position 2); distractors from the draft */
      opts: [
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'The departure window is roughly 480 sols.', why: 'KAY: “True, and it matters for timing. It isn’t what an orbit is.”' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions instead of flying blind.', why: 'Filed to Got It notes.' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Jump high and hope for a tailwind.', why: 'KAY: “Sideways speed is what keeps you up.”' },
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'To catch a ship ahead, speed up toward it.', why: 'KAY: “In orbit, speeding up lifts you, and you slow down relative to it. Drop lower instead.”' }
      ]
    },
    moreNotes: [
      { id: 'mn_gt', concept: 'CONCEPT · GRAVITY TURN',
        q: 'Why does a rocket go up first, then tip over?',
        /* SCRAMBLED: right at position 3 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'To fly straight up all the way, then turn sideways at the top.', why: 'Straight up all the way builds no sideways speed, and orbit needs about 3.4 km/s sideways.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'To give the crew a nicer view on the way up.', why: 'The view is nice, but that is not why it tips.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'To clear the thick air first, then trade height for sideways speed as gravity bends the path over.', why: 'Right. Up first to clear the ground and air, then tip over and build sideways speed.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Mars gravity is about 3.7 m/s².', why: 'True, and not the reason for the turn.' }
        ] },
      { id: 'mn_loop', concept: 'CONCEPT · CLOSED VS OPEN LOOP',
        q: 'What makes guidance closed-loop?',
        /* SCRAMBLED: right at position 1? -> position 4 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'It flies a path planned before launch, very carefully.', why: 'A plan flown without checking is open-loop. It cannot adapt if the day is different.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'A loop in code repeats steps.', why: 'True, and repeating alone does not make it closed-loop.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'It closes the hatch before launch.', why: 'A closed hatch is not closed-loop guidance.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'It keeps measuring where the rocket is and adjusts as it flies.', why: 'Right. Measuring and adjusting is the loop that adapts to real conditions.' }
        ] }
    ]
  },

  /* STEP 9 · wrap + Code Laws #27, #28 */
  stage9: {
    laws: [
      { num: 'CODE LAW #27', name: 'Orbit & the Gravity Turn', eqs: ['v_orbit = √(μ / r)', 'Up to clear the air · tip over · build sideways speed'], tools: [], labels: {} },
      { num: 'CODE LAW #28', name: 'Kepler Phasing & Closed-Loop Guidance', eqs: ['T = 2π · √(a³ / μ)', 'Lower orbit → shorter lap → catches the ship ahead'], tools: [], labels: {} }
    ],
    bridge: 'Next: Build 15, Go / No-Go. Launch morning is close.'
  }
};
