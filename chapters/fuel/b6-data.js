/* GET HOME · Build 6: Find Water (Leg 3 · Sol 40 Morning)
   Canon: Full Game Script Rev 2 (pp. 40-44).
   Uses Yo (never Yohan) across all player-facing text. All quiz & picker options scrambled (right pick never first). */
window.GH_B6 = {
  id: 'b6',
  build: 6,
  kicker: 'LEG 3 · MAKE THE PROPELLANT',
  title: 'BUILD 6 · FIND WATER',
  stages: ['opening', 'toy6a', 'yo_qa', 'toy6b', 'trade', 'quiz', 'wrap'],
  titles: [
    'Crater Rim, Stalled Drill & Eureka #3',
    'Toy 6A · Crater A-Frame & Turning Winch Gears',
    'Yo’s Backwards Jumper-Cable Test',
    'Toy 6B · Polarity Diode & 2:1 Electrolysis Cell',
    'Water-Source Expected Value & Split Lander Tanks',
    'Got It · Trig, Gears, Diodes & Electrolysis',
    'Build 6 Complete · Code Laws #11, #12 & #13'
  ],

  stage1: {
    art: {
      img: 'assets/art/fuel/b6_crater_drill.jpg',
      alt: 'Crater rim at Martian morning with Avi and Yo in EVA suits looking down thirty meters at a stalled automated ice-extraction drill rig on a gleaming blue-white crater ice shelf, beside a Mars rover with a small understated US flag.',
      badgeTop: 'SOL 40 · MORNING',
      badgeSub: 'CRATER RIM · ICE DRILL STALLED'
    },
    sfxCue: 'Automated ice-drill whine echoing thirty meters below · sharp electrical pop and stall',
    lines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b6_s1_avi1.mp3',
        text: 'Honestly, I’m kind of surprised we didn’t get hit by a giant dust tornado or have the airlock blow off.' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b6_s1_kay1.mp3',
        text: 'That’s in the next expansion pack—oops, I mean, on our next mission. Right now our fancy ice drill just died at the bottom of a steep crater, so we’re hauling both the rig and ice blocks out with an A-frame and a rover winch.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b6_s1_avi2.mp3',
        text: 'Wait—we slung the hoist cable super flat across the crater rim so it’s easy to anchor, and the tension meter just spiked straight into red! Why is a flat cable pulling TEN TIMES harder than the sled even weighs?!' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b6_s1_kay2.mp3',
        text: 'Look at the force-vector triangle, {P}. Only the vertical slice—sin(θ)—lifts the weight. Make the angle shallow, and sin(θ) shrinks toward zero, so cable tension explodes!' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b6_s1_avi3.mp3',
        text: 'Whoa—raise the A-frame legs to make the cable angle steeper, and tension plummets straight into green! Geometry literally just saved our cable!' }
    ],
    dadMemory: {
      tag: 'DAD MEMORY · DIVE-BOAT LIFT',
      voice: 'assets/audio/voice/b6_s1_dad1.mp3',
      text: '“Slow is smooth, and smooth is fast, {P}. Don’t force a winch—multiply your force.”'
    },
    /* M11 Visual Part & Tool Picker (scrambled: right pick at index 2, NOT index 0) */
    pickerTitle: 'M11 PART & TOOL PICKER · RIG THE CRATER WINCH (−3 PARTS)',
    pickerOpts: [
      { id: 'towrope', name: 'Longer Tow Strap', desc: 'Extra 20 m flat nylon strap for shallow anchoring',
        fb: 'A longer flat strap still sits at a shallow angle—sin(θ) stays tiny and tension still spikes!' },
      { id: 'solarframe', name: 'Spare Solar Array Strut', desc: 'Lightweight thin-wall aluminum panel rail',
        fb: 'Way too flimsy for crater hauling—and we still need winch gears and polarity protection.' },
      { id: 'winchkit', name: 'Hoist Cable, Winch Gears & Diode Bridge', desc: '−3 parts: steel hoist cable, meshing gear set, 20 A fuse & one-way diode', right: true,
        fb: 'Exact kit! Steep A-frame hoist cable, torque-multiplying winch gears, plus fuse and one-way diode.' },
      { id: 'drillbit', name: 'Replacement Auger Bit Only', desc: 'Fresh carbide cutter tip for the drill head',
        fb: 'No good while the stalled drill rig is sitting thirty meters down on the crater floor!' }
    ]
  },

  stage2: {
    aviLine: 'Look at the meshing gears: 6-to-1 ratio turns the drum six times slower, multiplies output torque by six, and look at the Joules bar—Work (Force × Distance) stays identical! No free energy, just trading speed for force!',
    aviVoice: 'assets/audio/voice/b6_s2_avi1.mp3',
    loads: [
      { id: 'ice', label: 'Ice Block · 1,200 N', weightN: 1200, drumRadiusM: 0.40 },
      { id: 'rig', label: 'Stalled Drill Rig · 2,000 N', weightN: 2000, drumRadiusM: 0.40 }
    ],
    ratios: [1, 3, 6, 12],
    cableLimitN: 1450,
    liftHeightM: 30
  },

  stage3: {
    art: {
      img: 'assets/art/fuel/b6_yo_jumper.jpg',
      alt: 'Yo in a white-and-orange youth Mars EVA suit on the crater rim holding red rover jumper cables clipped backwards onto the winch battery terminal as a blue-white spark pops the glass test fuse.',
      badgeTop: 'YO · QA TEST',
      badgeSub: 'ROVER JUMPER CABLES · REVERSE POLARITY'
    },
    sfxCue: '*SNAP-SPARK!* Sharp crackle at the winch battery terminal · 20 A glass fuse pops',
    lines: [
      { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/b6_s3_yo1.mp3',
        text: 'Hey {P}, I hooked up the rover jumper cables to power the winch—and the red clip was closer to my left hand, so I put red on minus! *SNAP-SPARK!* Oops, the little glass fuse popped!' },
      { who: 'HAB ALARM', cls: 'alarm', voice: 'assets/audio/voice/b6_s3_hab1.mp3',
        text: 'REVERSE POLARITY DETECTED · 20 A TEST FUSE BLOWN · WINCH CONTROLLER PROTECTED.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b6_s3_avi1.mp3',
        text: 'Haha, thank goodness for fuses, Yo! Wait—instead of blowing a fuse every time somebody clips a cable backwards, let’s snap a one-way diode in line AND key the battery plug!' }
    ]
  },

  stage4: {
    aviLine: 'Whoa—look at the two glass tubes bubbling! The hydrogen tube is filling to EXACTLY twice the height of the oxygen tube! Two H₂O molecules split into two H₂ and one O₂!',
    aviVoice: 'assets/audio/voice/b6_s4_avi1.mp3',
    statusGreen: 'A-FRAME TENSION GREEN · 6:1 WINCH TORQUE NOMINAL · DIODE POLARITY GUARD ACTIVE · 2:1 ELECTROLYSIS VERIFIED.'
  },

  stage5: {
    art: {
      img: 'assets/art/fuel/b6_aframe_hoist.jpg',
      alt: 'Mars rover on the crater rim with a tall aluminum A-frame rigged at a steep safe angle hoisting a gleaming blue-white ice block out of the crater, with an understated US flag on the rover and distant Mars habitat and Kestrel lander.',
      badgeTop: 'WATER SOURCE PLAN',
      badgeSub: 'EXPECTED VALUE & SPLIT LANDER TANKS'
    },
    kayLine: 'Let’s weigh our three water sources using Expected Value: Option A hauls crater ice with our A-frame winch for the biggest reserve, but logs an OPEN risk for winch cable fatigue. Option B bakes hydrated regolith near the hab—safer, at +3 sols and power. Option C draws strictly from Kestrel’s dedicated WATER tank share, leaving Kestrel’s OXIDIZER share completely untouched for Build 7.',
    kayVoice: 'assets/audio/voice/b6_s5_kay1.mp3',
    aviLine: 'Nice—Kestrel’s split tanks mean Option C doesn’t lock out our fuel oxidizer later, while Option A gives us the biggest water reserve if we watch cable wear. Let’s weigh expected value and lock our water plan.',
    aviVoice: 'assets/audio/voice/b6_s5_avi1.mp3',
    options: [
      {
        id: 'A',
        kicker: 'OPTION A · CRATER WINCH HAUL',
        title: 'Haul Crater Ice with A-Frame Winch',
        yieldKg: 4000,
        prob: 0.85,
        evKg: 3400,
        cost: '−3 parts · 0 extra sols',
        summary: 'Biggest water reserve (4,000 kg crater ice, P = 0.85 → EV = 3,400 kg). Heavy hauling logs OPEN Risk Card “Winch cable fatigue”.',
        badge: 'HIGHEST EV · LOGS OPEN RISK',
        risk: {
          id: 'r05b_winch_cable',
          code: 'R-05', /* v13.5: visible Risk Card ID (storage key stays r05b_winch_cable) */
          title: 'Winch cable fatigue',
          status: 'OPEN',
          from: 'Build 6 · Option A (Crater Winch)',
          why: 'Repeatedly hauling heavy ice blocks over the crater rim wears steel strands on the hoist cable.',
          mitigation: 'Reducible with spare hoist cable from Hermes (REDUCED) or closed with +3 sols maintenance during heavy hauling (CLOSED).'
        }
      },
      {
        id: 'B',
        kicker: 'OPTION B · NEAR-HAB REGOLITH',
        title: 'Bake Hydrated Regolith Near Hab',
        yieldKg: 2400,
        prob: 0.96,
        evKg: 2304,
        cost: '+3 sols & extra hab power',
        summary: 'Safer low-stress operation right outside the hab (2,400 kg yield, P = 0.96 → EV = 2,304 kg). No tracked Risk Card, but costs +3 sols and power.',
        badge: 'SAFER · +3 SOLS & POWER',
        risk: null
      },
      {
        id: 'C',
        kicker: 'OPTION C · KESTREL SPLIT TANKS',
        title: 'Draw Kestrel’s Dedicated WATER Share',
        yieldKg: 2800,
        prob: 0.98,
        evKg: 2744,
        cost: 'Kestrel WATER share only · 0 extra sols',
        summary: 'Fast, clean transfer (2,800 kg yield, P = 0.98 → EV = 2,744 kg). Draws ONLY from Kestrel’s dedicated WATER tank share—leaves Kestrel’s OXIDIZER share 100% untouched for Build 7!',
        badge: 'SPLIT TANKS · OXIDIZER UNTOUCHED',
        risk: null
      }
    ]
  },

  stage6: {
    kayAsk: 'So, what goes in your Got It notes?',
    kayVoice: 'assets/audio/voice/b6_s6_kay1.mp3',
    /* Scrambled: right answer at index 2, NOT index 0! */
    quiz: [
      { id: 'irrel', tag: 'TRUE BUT IRRELEVANT',
        text: 'Water boils at a much lower temperature on Mars than on Earth.',
        why: 'KAY: “True—low air pressure does that—but it is not why the cable snapped or the fuse popped.”' },
      { id: 'close', tag: 'CLOSE BUT NO CIGAR',
        text: 'A bigger gear ratio creates extra energy out of the motor.',
        why: 'KAY: “Gears multiply force by slowing you down. Force times distance—work—never gives you a free lunch.”' },
      { id: 'right', tag: 'RIGHT PRINCIPLE', right: true,
        text: 'Shallow cables multiply tension, gears trade speed for force at the same work, and a diode lets current go one way.',
        why: 'KAY: “Filed to your Got It notes! Trig, torque, polarity, and 2:1 stoichiometry—all four locked in.”' },
      { id: 'goofy', tag: 'DRY GOOFY',
        text: 'Just paint both battery terminals purple so neither one is backwards.',
        why: 'KAY: “Yo loved that idea. The fuse disagreed violently.”' }
    ],
    /* Optional "More for my notes": 3 concept questions, ALL scrambled (right NEVER index 0!) */
    moreNotes: [
      {
        id: 'mn_trig',
        concept: 'CONCEPT · CABLE TENSION VS. ANGLE (TRIG)',
        q: 'Why does stringing a hoist cable almost flat across a crater make it snap even when the load is light?',
        opts: [
          { id: 'irrel', tag: 'TRUE BUT IRRELEVANT', text: 'Because Mars craters are windy.',
            why: 'Even in dead calm, shallow angles multiply tension.' },
          { id: 'right', tag: 'RIGHT PRINCIPLE', right: true, text: 'At a shallow angle θ, sin(θ) is tiny, so cable tension T = W / (2·sin θ) multiplies enormously.',
            why: 'Exact—steep A-frame angles keep tension safe.' },
          { id: 'close', tag: 'CLOSE BUT NO CIGAR', text: 'Because flat cables are longer and heavier.',
            why: 'Cable weight is tiny compared to the geometric 1/sin(θ) tension spike.' },
          { id: 'goofy', tag: 'DRY GOOFY', text: 'Because cables get nervous near cliffs.',
            why: 'Steel has no fear of heights.' }
        ]
      },
      {
        id: 'mn_diode',
        concept: 'CONCEPT · POLARITY, FUSES & DIODES',
        q: 'What is the difference between a fuse and a one-way diode when Yo clips a battery backwards?',
        opts: [
          { id: 'close', tag: 'CLOSE BUT NO CIGAR', text: 'A diode reverses the battery’s chemistry automatically.',
            why: 'It blocks reverse flow rather than flipping the battery.' },
          { id: 'irrel', tag: 'TRUE BUT IRRELEVANT', text: 'Diodes are made of glass and fuses aren’t.',
            why: 'Both come in many housings; their electrical jobs differ.' },
          { id: 'right', tag: 'RIGHT PRINCIPLE', right: true, text: 'A fuse sacrifices itself by melting open on excess current; a diode simply blocks reverse current harmlessly without blowing.',
            why: 'Both protect hardware—diodes block wrong direction cleanly!' },
          { id: 'goofy', tag: 'DRY GOOFY', text: 'A diode scolds Yo out loud.',
            why: 'That’s {P}’s job.' }
        ]
      },
      {
        id: 'mn_elec',
        concept: 'CONCEPT · 2:1 WATER ELECTROLYSIS',
        q: 'When you split water (H₂O) with electricity, why does the hydrogen gas column rise twice as high as the oxygen column?',
        opts: [
          { id: 'irrel', tag: 'TRUE BUT IRRELEVANT', text: 'Because hydrogen bubbles are louder.',
            why: 'Volume follows molecule count (Avogadro), not noise.' },
          { id: 'close', tag: 'CLOSE BUT NO CIGAR', text: 'Because half the oxygen dissolves into the glass tube.',
            why: 'It’s the 2:1 ratio built right into H₂O.' },
          { id: 'goofy', tag: 'DRY GOOFY', text: 'Because hydrogen is trying to escape to Earth.',
            why: 'It’s buoyant, yes, but the 2:1 height is pure chemistry.' },
          { id: 'right', tag: 'RIGHT PRINCIPLE', right: true, text: 'Every two water molecules produce two H₂ molecules for every one O₂ molecule (2H₂O → 2H₂ + O₂).',
            why: 'Pure stoichiometric bookkeeping!' }
        ]
      }
    ]
  },

  stage7: {
    art: {
      img: 'assets/art/fuel/b6_aframe_hoist.jpg',
      alt: 'Mars rover with A-frame hoisting crater ice at Martian morning, distant Mars habitat and Kestrel lander on the horizon.',
      badgeTop: 'BUILD 6 COMPLETE',
      badgeSub: 'WATER SECURED · READY FOR FUEL FACTORY'
    },
    laws: [
      { id: 'c11_trig', num: 'CODE LAW #11', name: 'Cable Tension vs. Angle', eq: 'T = W / (2 · sin θ)', tool: 'aframe' },
      { id: 'c12_gear', num: 'CODE LAW #12', name: 'Gear Ratio & Work', eq: 'Work = Force × Distance', tool: 'winch' },
      { id: 'c13_elec', num: 'CODE LAW #13', name: 'Water Electrolysis (2:1)', eq: '2H₂O → 2H₂ + O₂', tool: 'electrolysis' }
    ]
  }
};
