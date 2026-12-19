/* GET HOME · Build 5: Phone Home (Leg 2 · Sol 20 Afternoon)
   Canon: Full Game Script Rev 2 (pp. 34-37 + p. 8 Conditional Nearby-Cache Digging Panel).
   Uses Yo (never Yohan) across all player-facing text. All quiz & picker options scrambled (right pick never first). */
window.GH_B5 = {
  id: 'b5',
  build: 5,
  kicker: 'LEG 2 · POWER & COMMS',
  title: 'BUILD 5 · PHONE HOME',
  stages: ['crisis', 'toy5a', 'toy5b', 'yo_qa', 'trade', 'quiz', 'wrap'],
  titles: [
    'Dead Carrier & Transistor Driver',
    'Toy 5A · Transistor Switch Board',
    'Toy 5B · Kepler Orbits & Dish-Scan Loop',
    'Yo’s Light-Delay Mic Test',
    'Dish Plan, Houston Relay & Clue Step 2',
    'Got It · Comms & Loop Notes',
    'Build 5 Complete · Code Laws #8 & #9'
  ],

  stage1: {
    art: {
      img: 'assets/art/power/b5_comms_dish.jpg',
      alt: 'Mars habitat exterior at twilight with the white high-gain communications dish knocked off-axis pointing at empty starry sky and a small understated US flag near the base.',
      badgeTop: 'SOL 20 · AFTERNOON',
      badgeSub: 'COMMS DESK · CARRIER DEAD FLAT'
    },
    sfxCue: 'Soft radio static hissing from the comms speaker · carrier meter needle pinned at zero',
    lines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b5_s1_avi1.mp3',
        text: 'Okay, Yo’s back to full pancake-eating strength, the hab is warm and breathable—time to call Earth and tell them we’re alive. Wait—the transmitter carrier meter is dead flat!' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b5_s1_kay1.mp3',
        text: 'The landing surge blew the transmitter driver chip. Our tiny computer pin only outputs milliamps, and the high-gain dish amplifier needs amps. If you wire the computer straight to the dish, you fry the computer.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b5_s1_avi2.mp3',
        text: 'So we need a tiny switch that lets a small signal turn a huge current on and off—like the relay in Build 1, only fast enough for radio waves?' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b5_s1_kay2.mp3',
        text: 'Meet the transistor: a tiny solid-state gate where a whisper of current on the base switches a big river of current from collector to emitter—millions of times a second, zero moving parts.' }
    ],
    /* M11 Visual Part & Tool Picker (scrambled: right pick at index 2, NOT index 0) */
    pickerTitle: 'M11 PART & TOOL PICKER · REPLACE THE BLOWN TRANSMITTER DRIVER (−3 PARTS)',
    pickerOpts: [
      { id: 'relay', name: 'Mechanical Relay Coil', desc: 'Clicks at ~20 Hz with moving metal contacts',
        fb: 'Too slow! A mechanical clacker works for an airlock latch, not megahertz radio waves.' },
      { id: 'jumper', name: 'Direct Jumper Wire', desc: 'Connects 3.3 V computer pin straight to dish amp',
        fb: 'That dumps amps straight into a milliamp computer pin—instant magic smoke!' },
      { id: 'transistor', name: 'Transistor Driver + Dish Stepper', desc: '−2 transistor driver chips, −1 gimbal stepper (−3 parts)', right: true,
        fb: 'Solid-state speed! A tiny milliamp whisper on the base pin switches full dish amps cleanly.' },
      { id: 'paint', name: 'Reflective Dish Paint', desc: 'Fresh white coat for the dish face',
        fb: 'Shiny dish, still zero radio signal until we replace the blown driver chip.' }
    ]
  },

  stage2: {
    art: {
      img: 'assets/art/power/b5_transistor_bench.jpg',
      alt: 'Hab comms workbench with an open transmitter driver circuit board, spare three-pin transistor driver chips in a tray, multimeter probes, and analog carrier meter.',
      badgeTop: 'TOY 5A · TRANSISTOR SWITCH',
      badgeSub: 'WHISPER ON BASE → RIVER ON COLLECTOR'
    },
    aviLine: 'Whoa! Barely a trickle on the base pin—and BOOM, the high-power carrier snaps straight into the green! A whisper controlling a river!',
    aviVoice: 'assets/audio/voice/b5_s2_avi1.mp3',
    statusGreen: 'TRANSMITTER CARRIER ONLINE · TRANSISTOR DRIVER SWITCHING CLEANLY.'
  },

  stage3: {
    kayOrbit: 'Quick orbital refresher—watch the top-down map. Earth hugs the inside lane around the Sun and laps Mars every twenty-six months. Right now Earth is sliding away along its ellipse, roughly twelve light-minutes out.',
    kayOrbitVoice: 'assets/audio/voice/b5_s3_kay1.mp3',
    kayJoke: 'At least we don’t have to spin a camera at alphabet signs in the dirt—oh, wait, that’s your line.',
    kayJokeVoice: 'assets/audio/voice/b5_s3_kay2.mp3',
    aviJoke: 'Hey! You stole my joke! Fine—‘At least we don’t have to spin a camera at alphabet signs in the dirt.’',
    aviJokeVoice: 'assets/audio/voice/b5_s3_avi1.mp3',
    aviLoop: 'A FOR loop! Step azimuth from 40 to 60 degrees, and inside that loop step elevation from 15 to 30 degrees, logging signal decibels at every grid point and parking on the peak!',
    aviLoopVoice: 'assets/audio/voice/b5_s3_avi2.mp3',
    statusGreen: 'CARRIER LOCK ACQUIRED · EARTH DEEP SPACE NETWORK · ROUND-TRIP LIGHT DELAY: 24 MIN 10 SEC.'
  },

  stage4: {
    art: {
      img: 'assets/art/power/b5_yo_mic.jpg',
      alt: 'Yo leaning eagerly into the hab comms gooseneck microphone grinning wide while Avi laughs beside him in front of the green carrier lock monitor.',
      badgeTop: 'SOL 20 · CARRIER LOCKED',
      badgeSub: 'ONE-WAY 12 MIN 05 SEC · ROUND-TRIP 24 MIN 10 SEC'
    },
    yo1: 'HELLO EARTH! IT’S YO! WE HAVE PEANUT BUTTER! …Hey, why didn’t they say hi back?! Are they mad at us?!',
    yo1Voice: 'assets/audio/voice/b5_s4_yo1.mp3',
    avi1: 'Haha, no buddy—your voice is literally flying through space right now at the speed of light. It’ll take twelve minutes just to get there, and twelve more for their answer to fly back.',
    avi1Voice: 'assets/audio/voice/b5_s4_avi1.mp3',
    yo2: 'Twelve minutes?! Space needs faster Wi-Fi.',
    yo2Voice: 'assets/audio/voice/b5_s4_yo2.mp3'
  },

  stage5: {
    art: {
      img: 'assets/art/power/b5_dish_lock.jpg',
      alt: 'Mars habitat exterior in cool blue twilight with the high-gain dish locked onto Earth shining like a bright blue-white star above the ridge and an understated US flag by the base.',
      badgeTop: 'SOL 20 · EARTH LINK',
      badgeSub: 'DEEP SPACE NETWORK LOCKED'
    },
    kayTrade: 'A narrow-beam high-gain lock gives the strongest data rate, but wind wobble makes the pointing hair-trigger and logs an OPEN Risk card. A medium-gain compromise dish points more forgivingly but sends telemetry more slowly. A dual-dish backup with a ground relay mast costs parts or sols now and keeps the comms risk REDUCED.',
    kayTradeVoice: 'assets/audio/voice/b5_s5_kay1.mp3',
    options: [
      { k: 'A', name: 'Option A · Narrow-Beam High-Gain Lock',
        costText: '0 extra parts · 0 extra sols · Logs OPEN Risk',
        desc: 'Strongest data rate, but wind wobble makes pointing hair-trigger → logs OPEN Risk “Hair-trigger dish pointing”.',
        extraParts: 0, extraSols: 0,
        risk: { id: 'b5_dish_pointing', title: 'Hair-trigger dish pointing', build: 5, state: 'OPEN',
          note: 'Narrow 2° high-gain beam maximizes data rate, but Martian gusts can nudge the dish off-axis. Can be reduced later with a gimbal damper or Hermes spares.' }
      },
      { k: 'B', name: 'Option B · Medium-Gain Compromise Dish',
        costText: '0 extra parts · 0 extra sols · Static trade-off',
        desc: 'Forgiving pointing and steady lock through light gusts, at the cost of slower telemetry bandwidth.',
        extraParts: 0, extraSols: 0, risk: null
      },
      { k: 'C', name: 'Option C · Dual-Dish Backup + Ground Relay Mast',
        costText: 'Choose −2 extra parts OR +3 sols NOW · Risk REDUCED',
        desc: 'Adds a second ground relay mast so comms stay locked even in gusty winds. Keeps comms risk REDUCED (no hidden future fee).',
        extraParts: 2, extraSols: 3,
        risk: { id: 'b5_dish_pointing', title: 'Hair-trigger dish pointing', build: 5, state: 'REDUCED',
          note: 'Dual-dish backup with ground relay mast installed immediately. Comms link risk held REDUCED.' }
      }
    ],
    digging: {
      art: 'assets/art/hab/b1_bootprint.jpg',
      sfxCue: 'CLANG! Metal shovel striking a buried survey crate lid twenty paces from the airlock',
      lines: [
        { who: 'KAY', cls: 'kay', text: 'Rack’s empty, Chief. Either we dig up a nearby survey crate and pay the sols, or we wait for the rover and Hermes.' },
        { who: 'AVI', cls: '', text: 'Ow. Okay, that’s not a rock. That’s… a lid?' },
        { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/b5_dig_yo1.mp3', text: 'BURIED TREASURE! Nobody touch anything! I saw it first, so I get the gold doubloons! …Every explorer has a shovel. Mine is smaller because I’m nine. It’s for precision treasure.' },
        { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b5_dig_kay1.mp3', text: 'Pre-landing survey storage. Contents: the exact 2 dual-dish backup parts this job needed, and not one bolt more. Don’t get ideas, Chief—this is not a spare-parts shop. Grab a part, pirate.' }
      ]
    },
    houston: {
      who: 'HOUSTON FLIGHT',
      voice: 'assets/audio/voice/b5_s5_hou1.mp3',
      text: 'Nostos hab, this is Houston! Avi—thank goodness. We have your beacon—five life signs confirmed! And yes, we know your mission patch says Nostos. Tell Avi we will get Odysseus home without a ten-year detour. We’re prepping the Hermes resupply ship right now. Also, we attached our copy of your landing clearance log as requested.'
    },
    clue: {
      avi1: 'Did Houston just make an Odyssey joke over a twenty-four-minute delay?',
      avi2: 'Wait a second… KAY, look at the timestamp on Earth’s copy of ‘Noted. Proceed with landing.’ Earth received our ship’s acknowledgement at 14:02—but our hab log says the command fired at 14:19?!',
      avi2Voice: 'assets/audio/voice/b5_s5_avi1.mp3',
      kay: 'Seventeen minutes backwards in time. Either Mars broke causality, or our hab clock and message queue are hiding something. Filing Clue Step 2.',
      kayVoice: 'assets/audio/voice/b5_s5_kay2.mp3'
    }
  },

  stage6: {
    prompt: 'KAY: “So, what goes in your Got It notes?”',
    /* Scrambled: right answer at index 2 (NOT index 0) */
    options: [
      { id: 'irrel', tag: 'TRUE BUT IRRELEVANT',
        text: 'Radio waves travel at about 300,000 kilometers per second.',
        exp: 'KAY: “True—that’s why the delay is 12 minutes instead of 12 years—but not the full search and link takeaway.”' },
      { id: 'close', tag: 'CLOSE BUT NO CIGAR',
        text: 'If you double the distance to Earth, you just need twice the transmitter power.',
        exp: 'KAY: “Inverse-square law means double the distance needs FOUR times the power.”' },
      { id: 'right', tag: 'RIGHT PRINCIPLE', right: true,
        text: 'Signal strength falls with distance squared, light delay is real physics, and a loop automates a systematic search.',
        exp: 'Filed to Got It notes! Inverse-square physics + light delay + systematic loop search.' },
      { id: 'goofy', tag: 'DRY GOOFY',
        text: 'Yell louder into the microphone so the radio waves arrive faster.',
        exp: 'KAY: “All radio waves travel at light speed, whether whispered or shouted.”' }
    ],
    more: [
      {
        concept: 'Concept · Inverse-Square Law (1/r²)',
        q: 'Earth moves three times farther from Mars along its orbit. How much weaker does the radio signal get?',
        /* Scrambled: right answer at index 3 */
        options: [
          { id: 'close', text: 'Three times weaker.', exp: 'That would be linear; spreading in 3D space squares the drop.' },
          { id: 'goofy', text: 'It turns into static jazz.', exp: 'Only if Yo touches the tuner.' },
          { id: 'irrel', text: 'Three times slower.', exp: 'Light speed never slows down in vacuum.' },
          { id: 'right', right: true, text: 'Nine times weaker (1 / 3²).', exp: 'Exact—radio energy spreads over a sphere whose area grows with distance squared.' }
        ]
      },
      {
        concept: 'Concept · FOR-Loop Step Size',
        q: 'What happens if your sky-scan FOR loop uses a 10-degree step when Earth’s beam is only 2 degrees wide?',
        /* Scrambled: right answer at index 1 */
        options: [
          { id: 'close', text: 'It finds Earth faster with zero downside.', exp: 'Faster scan, huge risk of skipping the peak.' },
          { id: 'right', right: true, text: 'The dish can jump right over Earth and miss the signal completely.', exp: 'Right—step size must match your target width.' },
          { id: 'goofy', text: 'The dish unscrews itself.', exp: 'Only if you forget the mechanical stop.' },
          { id: 'irrel', text: 'The loop runs backwards.', exp: 'Step size changes resolution, not direction.' }
        ]
      }
    ]
  }
};
