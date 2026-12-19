/* GET HOME · Build 7: Fuel Factory (Leg 3 · Sol 65 Midday)
   Canon: Full Game Script Rev 2 (pp. 45-47).
   Uses Yo (never Yohan) across all player-facing text. All quiz & picker options scrambled (right pick never first). */
window.GH_B7 = {
  id: 'b7',
  build: 7,
  kicker: 'LEG 3 · FUEL & ROVER',
  title: 'BUILD 7 · FUEL FACTORY',
  stages: ['opening', 'atom_kitchen', 'yo_qa', 'trade', 'quiz', 'wrap'],
  titles: [
    'Propellant Shed & O₂ Deficit',
    'Atom Kitchen · Sabatier, Limiting Reagent & Energy Coupling',
    'Yo’s Electrolyzer Brownout Test (1.23 V Floor)',
    'Close the Oxygen Margin & 4-Item Parts Shortage',
    'Got It · Stoichiometry, Limiting Reagent & O₂ Margin',
    'Build 7 Complete · Code Law #14'
  ],

  stage1: {
    art: {
      img: 'assets/art/fuel/b7_fuel_shed.jpg',
      alt: 'Propellant shed beside the Mars hab at midday: stainless-steel Sabatier reactor, glowing blue melted crater water tank feeding a glass electrolyzer, white methane tank with a red O2 deficit bar, and the Mars hab with a small US flag outside.',
      badgeTop: 'SOL 65 · MIDDAY',
      badgeSub: 'PROPELLANT SHED · O₂ DEFICIT'
    },
    sfxCue: 'Sabatier reactor low hum · melted crater water trickling into the electrolyzer · red O₂ DEFICIT bar pulsing beside the methane tank',
    lines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b7_s1_avi1.mp3',
        text: 'Okay, we’ve got crater ice, Mars air is ninety-five percent CO₂, and rockets burn methane plus liquid oxygen. Let’s cook rocket fuel!' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b7_s1_kay1.mp3',
        text: 'Easy, Chef. Chemistry is strict bookkeeping—atoms don’t appear out of nowhere. Open Atom Kitchen and balance the Sabatier recipe first.' }
    ],
    /* M11 Visual Part & Tool Picker (scrambled: right pick at index 2, NOT index 0) */
    pickerTitle: 'M11 PART & TOOL PICKER · HOOK UP THE SABATIER REACTOR',
    pickerOpts: [
      { id: 'torch', name: 'Open-Flame Propane Torch', desc: 'Handheld brazing flame next to methane tanks',
        why: 'KAY: “An open flame inside a methane propellant shed is a fast way to make an unplanned skylight. Sabatier needs a sealed, controlled catalyst bed.”' },
      { id: 'hose', name: 'Plastic Garden Hose', desc: 'Uninsulated vinyl tubing for Mars CO₂ intake',
        why: 'KAY: “The Sabatier reactor runs at 300 to 400 °C. Vinyl tubing would turn into a puddle before we made a gram of methane.”' },
      { id: 'catalyst', name: 'Nickel Catalyst Bed & Mass-Flow Manifold', desc: '350 °C Sabatier reactor bed with metered CO₂/H₂ valves', right: true,
        why: 'KAY: “Spot on—nickel catalyst at 350 °C plus metered CO₂ and H₂ manifolds. Now open Atom Kitchen and balance the books!”' },
      { id: 'roller', name: 'Extra Paint Rollers', desc: 'Two fresh foam rollers from hab maintenance',
        why: 'KAY: “Unless we’re painting the methane tank faster, a paint roller won’t crack a single CO₂ molecule.”' }
    ]
  },

  stage2: {
    sfxCue: 'CO₂ intake compressor hum · exhaust vent hiss when excess reagent blows off · water-recycle pump bubbling',
    lines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b7_s2_avi1.mp3',
        text: 'Whoa—look at the vent stack! All my extra CO₂ is just blowing straight out the exhaust unused because I ran out of hydrogen! Hydrogen is the limiting reagent!' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b7_s2_kay1.mp3',
        text: 'Right on the nose. One CO₂ needs four H₂ molecules to make one methane (CH₄) and two water molecules—and then electrolysis splits that water back into hydrogen and oxygen. Now look at the rocket’s actual burn ratio.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b7_s2_avi2.mp3',
        text: 'Wait a second… our methane engine wants about three-point-five kilograms of liquid oxygen for every kilogram of methane. Even if I recycle all the water from Sabatier, I’m still short on oxygen!' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b7_s2_kay2.mp3',
        text: 'There’s your real problem: closing the oxygen margin. And watch the power meter on the right—every extra kilogram of O₂ costs kilowatt-hours from your Build 3 power plant and ice from Build 6.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b7_s2_avi3.mp3',
        text: 'Aha! Everything hooks together—Build 3 watts and Build 6 ice directly set how fast my fuel tanks fill!' }
    ]
  },

  stage3: {
    art: {
      img: 'assets/art/fuel/b7_yo_brownout.jpg',
      alt: 'Inside the propellant shed, 9-year-old Yo grins mischievously while cranking the electrolysis demand slider to max and turning the power dial down low as amber-red brownout alarms flash beside Avi.',
      badgeTop: 'YO’S QA STRESS TEST',
      badgeSub: 'ELECTROLYZER · 1.23 V FLOOR'
    },
    sfxCue: 'Power rail voltage sag whine · sharp brownout klaxon · electrolysis gas bubbles stalling out',
    lines: [
      { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/b7_s3_yo1.mp3',
        text: 'Hey {P}, what happens if I crank the water-electrolysis slider to MAX and leave the power slider on tiny?' },
      { who: 'HAB ALARM', cls: 'alarm', voice: 'assets/audio/voice/b7_s3_hab1.mp3',
        text: 'ELECTROLYZER BROWNOUT · CELL VOLTAGE DROPPED BELOW 1.23 V SPLITTING THRESHOLD.' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b7_s3_kay1.mp3',
        text: 'Water refuses to split unless you pay its minimum voltage—and Yo just proved you can’t cheat thermodynamics with wishful thinking.' }
    ]
  },

  stage4: {
    sfxCue: 'O₂ selector relay click · reactor parts-audit klaxon pulsing four missing spares',
    introLines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b7_s4_avi1.mp3',
        text: 'Extra electrolysis is gentle on hardware but eats two extra sols and power; MOXIE pulls oxygen straight out of Mars air at 800 °C but chews up ceramic cells unless Hermes brings spares.' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b7_s4_kay1.mp3',
        text: 'Pick your O₂ path—and brace yourself, because our reactor just flashed a parts audit.' }
    ],
    options: [
      {
        id: 'A',
        title: 'Extra Crater-Ice Electrolysis',
        tag: '+2 SOLS & POWER · NO RISK CARD',
        summary: 'Run extra Build 6 crater ice through the electrolyzer on Build 3 power to generate the missing O₂. Gentle on hardware, zero tracked risk.',
        solsDelta: 2,
        risk: {
          id: 'R-06-NONE',
          title: 'Extra Crater-Ice Electrolysis · Clean O₂ Margin',
          status: 'CLOSED',
          cause: 'Build 7 · Option A — Closing the 3.5:1 O/F oxygen deficit with extra crater-ice electrolysis.',
          detail: 'No tracked Risk Card logged. Hardware runs well inside thermal limits at the cost of +2 sols and extra Build 3 kilowatt-hours.'
        }
      },
      {
        id: 'B',
        title: 'MOXIE Solid-Oxide CO₂ Splitter',
        tag: 'FAST · LOGS OPEN RISK R-06',
        summary: 'Crack O₂ directly out of Mars CO₂ air at 800 °C—fast and saves crater ice, but wears down hot ceramic cells unless Hermes spares relieve it.',
        solsDelta: 0,
        risk: {
          id: 'R-06',
          title: 'Hot catalyst wear (MOXIE)',
          status: 'OPEN',
          cause: 'Build 7 · Option B — Running the MOXIE solid-oxide CO₂ splitter continuously at 800 °C to close the rocket oxygen margin.',
          detail: 'Thermal cycling gradually wears the ceramic solid-oxide cells. Reducible with Hermes ceramic cell spares if available.'
        }
      },
      {
        id: 'C',
        title: 'Kestrel Dedicated OXIDIZER Share',
        tag: 'SPLIT LANDER TANKS · ALWAYS AVAILABLE',
        summary: 'Draw ONLY from Kestrel’s dedicated OXIDIZER tank share—completely untouched by Build 6’s WATER share thanks to Kestrel’s split lander tanks. Never greyed out.',
        solsDelta: 0,
        risk: {
          id: 'R-06-KESTREL',
          title: 'Kestrel Dedicated OXIDIZER Tank Share',
          status: 'CLOSED',
          cause: 'Build 7 · Option C — Drawing from Kestrel’s separate OXIDIZER reserve tank.',
          detail: 'Split lander tanks kept the oxidizer share sealed and untouched even if Build 6 used Kestrel’s water share. Closes the O₂ margin cleanly.'
        }
      }
    ],
    shortageAlarm: {
      who: 'HAB ALARM · PARTS −4',
      cls: 'alarm',
      voice: 'assets/audio/voice/b7_s4_hab1.mp3',
      text: 'FUEL FACTORY CONTINUOUS-RUN PARTS SHORTAGE: MISSING (1) SPARE CATALYST CARTRIDGE, (2) CRYO VALVE SEALS, (3) HIGH-CURRENT RELAY BOARD, (4) THERMAL SENSOR UNIT.'
    },
    shortageItems: [
      { n: '1', name: 'Spare Catalyst Cartridge', note: 'Nickel bed swap for continuous Sabatier run' },
      { n: '2', name: 'Cryo Valve Seals', note: 'Methane & LOX cold-line sealing rings' },
      { n: '3', name: 'High-Current Relay Board', note: 'Electrolyzer & heater bus switching' },
      { n: '4', name: 'Thermal Sensor Unit', note: 'Reactor 350 °C closed-loop feedback' }
    ],
    outroLines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b7_s4_avi2.mp3',
        text: 'Four missing parts before we can run the factory at full rate?! Where on Mars do we find four specialized parts?' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b7_s4_kay2.mp3',
        text: 'The Hermes drop—eighteen kilometers out, scattered across four separate landing crates in a boulder field. Time to wake up Ada and code the rover’s brain.' }
    ]
  },

  stage5: {
    introVoice: 'assets/audio/voice/b7_s5_kay1.mp3',
    /* Got It Quiz — scrambled: RIGHT PRINCIPLE at index 2 (NOT index 0) */
    gotIt: {
      prompt: 'KAY: “So, what goes in your Got It notes?”',
      opts: [
        { id: 'irrel', tag: 'TRUE BUT IRRELEVANT',
          text: 'Mars air pressure is less than one percent of Earth’s.',
          why: 'KAY: “True, so the intake compressor works hard, but that’s not the reaction mass balance.”' },
        { id: 'close', tag: 'CLOSE BUT NO CIGAR',
          text: 'Pumping in extra CO₂ always makes extra methane even if you’re out of hydrogen.',
          why: 'KAY: “Once hydrogen runs out, it’s the limiting reagent—extra CO₂ just vents away unused.”' },
        { id: 'right', tag: 'RIGHT PRINCIPLE', right: true,
          text: 'Fuel-making is strict atom bookkeeping—watch your limiting reagent, pay the energy per kilogram, and close the oxygen margin.',
          why: 'Filed to Got It notes! Atom bookkeeping, energy per kg, and O₂ margin all locked in.' },
        { id: 'goofy', tag: 'DRY GOOFY',
          text: 'Just burn pure Mars air in the rocket engine.',
          why: 'KAY: “CO₂ is already burned carbon—it puts fires out instead of starting them.”' }
      ]
    },
    /* Optional "More for my notes" — 2 core concepts, both scrambled (right pick NEVER index 0) */
    moreNotes: [
      {
        id: 'mn_lim',
        concept: 'CONCEPT · LIMITING REAGENT',
        q: 'The Sabatier recipe needs 4 H₂ molecules for every 1 CO₂ molecule. If you feed 10 CO₂ and 20 H₂, how many CH₄ molecules can you make?',
        opts: [
          { id: 'irrel', tag: 'TRUE BUT IRRELEVANT',
            text: '100% pure methane.',
            why: 'Purity doesn’t answer how many molecules you get.' },
          { id: 'right', tag: 'RIGHT PRINCIPLE', right: true,
            text: '5 CH₄—hydrogen runs out first (20 ÷ 4 = 5), leaving 5 CO₂ unused.',
            why: 'Exact bookkeeping! Hydrogen is the limiting reagent.' },
          { id: 'close', tag: 'CLOSE BUT NO CIGAR',
            text: '10 CH₄ because you have 10 CO₂.',
            why: 'You’d need 40 H₂ to react all 10 CO₂.' },
          { id: 'goofy', tag: 'DRY GOOFY',
            text: '30 CH₄ by smashing the numbers together.',
            why: 'Atoms aren’t playdough.' }
        ]
      },
      {
        id: 'mn_o2',
        concept: 'CONCEPT · CLOSING THE OXYGEN MARGIN',
        q: 'Why does making methane from Sabatier + recycling its water still leave the rocket short on liquid oxygen?',
        opts: [
          { id: 'irrel', tag: 'TRUE BUT IRRELEVANT',
            text: 'Because oxygen is heavier than air.',
            why: 'Density isn’t the issue; stoichiometric O/F ratio is.' },
          { id: 'close', tag: 'CLOSE BUT NO CIGAR',
            text: 'Because half the oxygen leaks into space during the reaction.',
            why: 'No leak—the math of the rocket’s burn ratio simply demands extra O₂.' },
          { id: 'goofy', tag: 'DRY GOOFY',
            text: 'Because the methane eats the oxygen when nobody is looking.',
            why: 'Only inside the combustion chamber!' },
          { id: 'right', tag: 'RIGHT PRINCIPLE', right: true,
            text: 'Methane rockets need ~3.5 kg of O₂ per kg of CH₄, which is more oxygen than Sabatier’s byproduct water alone supplies.',
            why: 'Spot on—that’s why we add extra electrolysis or MOXIE.' }
        ]
      }
    ]
  },

  stage6: {
    art: {
      img: 'assets/art/fuel/b7_fuel_shed.jpg',
      alt: 'Propellant shed beside the Mars hab with Sabatier reactor, water electrolysis unit, and methane tank ready for continuous run once the four missing Hermes parts arrive.',
      badgeTop: 'BUILD 7 COMPLETE',
      badgeSub: 'PARTS −4 · HERMES DROP NEXT'
    },
    laws: [
      { id: 'sabatier', num: 'CODE LAW #14', name: 'Sabatier Mass Balance', eq: 'CO₂ + 4H₂ → CH₄ + 2H₂O', tool: 'bal_sab', btnLabel: 'BALANCE HOLO' },
      { id: 'sabatier', num: 'CODE LAW #14 · SIM', name: 'Limiting Reagent & O₂ Margin', eq: 'O/F ≈ 3.5 kg O₂ per 1 kg CH₄', tool: 'o2margin', btnLabel: 'O₂ MARGIN HOLO' }
    ]
  }
};
