/* GET HOME · Build 12 Data: Every Gram Counts (Leg 5 · Sol 176, mid-blackout, Hermes touchdown)
   Canon: Full Game Script Rev 2 (digest "BUILD 12 · Every Gram Counts"). Dialogue reused from the old draft
   docs/scripts/build11-script.md where it fits Rev 2; lines written for gaps are marked NEW LINE (assumption).
   Player-facing text uses Yo (never Yohan) and zero banned words (Rev 2 unlabeled hardware is called "units" on screen). */
window.GH_B12 = {
  kicker: 'LEG 5 · LAUNCH',
  kickerSub: 'BUILD 12 · SOL 176',
  title: 'EVERY GRAM COUNTS',
  art: {
    landing: { img: 'assets/art/launch/b12_hermes_hard_landing.jpg', alt: 'The modern Hermes resupply lander tilted on the red Martian plain after a hard landing, dust settling, scorched and dented crates scattered around it, the base and a US flag in the distance.' },
    hoodie: { img: 'assets/art/launch/b12_hoodie_crate.jpg', alt: 'An opened white cargo crate on the hab workbench with a folded navy manga-print hoodie, a small pouch of maple syrup and a coiled spare guitar string; a bent cargo latch wired shut with the string sits beside it.' }
  },

  /* STEP 1 · Hermes hard landing (Rev 2: 3 km away, tilted 12°) */
  stage1: {
    badgeTop: 'HERMES TOUCHDOWN · SOL 176', badgeSub: '3 KM AWAY · TILTED 12°',
    sfxCue: '[landing thud] [dust settling]',
    fact: 'HERMES IS DOWN 3 KM AWAY, TILTED 12°.',
    lines: [
      /* draft beat 1 */
      { who: 'KAY', cls: 'kay', voice: 'b12_s1_kay1.mp3', text: 'The resupply is down. And Earth can’t see it, and can’t help.' },
      { who: 'AVI', cls: '', voice: 'b12_s1_avi1.mp3', text: 'Then we open it ourselves.' },
      /* NEW LINE: the distance and tilt are facts the art can't show */
      { who: 'KAY', cls: 'kay', voice: 'b12_s1_kay2.mp3', text: 'Hermes came down hard, three kilometers out, and it’s leaning twelve degrees. Let’s go see what survived.' }
    ]
  },

  /* STEP 2 · cargo damage: only 5 cargo spares survive; Yo's syrup and guitar string */
  stage2: {
    badgeTop: 'HERMES CARGO · SOL 176', badgeSub: 'CRATES OPENED · 5 SPARES WHOLE',
    sfxCue: '[crate latches popping]',
    tally: ['ABOUT HALF THE CUSTOM CRATES RADIATION-FRIED OR IMPACT-CRUSHED', 'WHOLE CARGO SPARES: 5', 'PARTS ON HAND: 28 + 5 = 33'],
    lines: [
      /* draft beat 2 */
      { who: 'KAY', cls: 'kay', voice: 'b12_s2_kay1.mp3', text: 'Some of it didn’t survive the trip. Count what’s whole.' },
      /* NEW LINE: Rev 2 fact, only 5 cargo spares survive */
      { who: 'AVI', cls: '', voice: 'b12_s2_avi1.mp3', text: 'Half the custom crates are fried or crushed. Five spares. Only five.' },
      /* Rev 2 line, verbatim */
      { who: 'KAY', cls: 'kay', voice: 'b12_s2_kay2.mp3', text: 'See why we didn’t bet the farm on a fake spreadsheet back in Build 9?' },
      /* NEW LINES: Yo's syrup and guitar string survive; the string wire-locks the bent latch */
      { who: 'YO', cls: 'yo', voice: 'b12_s2_yo1.mp3', text: 'My syrup! And my spare guitar string! They made it!' },
      { who: 'AVI', cls: '', voice: 'b12_s2_avi2.mp3', text: 'And the cargo latch is bent. Yo, hand me that string. Twist it tight around the latch and it can’t spring open. That’s wire-locking.' },
      { who: 'YO', cls: 'yo', voice: 'b12_s2_yo2.mp3', text: 'My guitar string is holding a spaceship together. Best fifty grams ever.' }
    ],
    lockBtn: 'WIRE-LOCK THE BENT LATCH',
    lockDone: '✓ BENT LATCH WIRE-LOCKED WITH YO’S GUITAR STRING'
  },

  /* STEP 3 · manga hoodie payoff + [DAD MEMORY] Adapt and overcome */
  stage3: {
    badgeTop: 'HERMES CARGO · HOUSTON TAG', badgeSub: 'DAD’S CHRISTMAS REMINDER',
    sfxCue: '[crate lid lifting]',
    tag: 'HOUSTON TAG · DAD’S CHRISTMAS REMINDER: “GET AVI A MANGA HOODIE.”',
    lines: [
      /* NEW LINES: manga hoodie payoff (Rev 2: packed by Earth from Dad's pre-mission Christmas reminder) */
      { who: 'AVI', cls: '', voice: 'b12_s3_avi1.mp3', text: 'Wait. There’s a hoodie in here. A manga hoodie. I left mine off the manifest because of the cost per gram.' },
      { who: 'KAY', cls: 'kay', voice: 'b12_s3_kay1.mp3', text: 'Read the tag. Houston packed it from your dad’s Christmas reminder, written before launch. He remembered.' },
      /* Rev 2 [DAD MEMORY] "Adapt and overcome." Never lights the white Message lamp. */
      { who: 'DAD MEMORY', cls: 'dad', voice: 'b12_s3_dad1.mp3', text: '“Adapt and overcome.”' },
      /* draft beat 10 Avi line */
      { who: 'AVI', cls: '', voice: 'b12_s3_avi2.mp3', text: 'The plan changed when the cargo broke. So we change the plan.' }
    ],
    card: 'DAD’S SAYING SAVED · ADAPT AND OVERCOME'
  },

  /* STEP 4 · Toy 12A black-box probe of 5 unlabeled units */
  stage4: {
    intro: [
      /* draft beat 3 */
      { who: 'KAY', cls: 'kay', voice: 'b12_s4_kay1.mp3', text: 'Earth can’t send the lander’s plans. So we work out what each closed unit does from what goes in and out: power, heat, fluids, signals.' }
    ],
    after: { who: 'KAY', cls: 'kay', voice: 'b12_s4_kay2.mp3', text: 'That’s reverse engineering. Work out how it has to work, then open it.' },
    toyPlay: 'Pick a closed unit, then probe its power, heat, fluids and signals. When you know what it does, name it and salvage it.',
    units: [
      { id: 'u1', label: 'UNIT 1', power: '28.1 V steady on its output leads', heat: 'Warm, steady', fluids: 'None', signals: 'None', answer: 'bus', parts: 1,
        why: 'A steady 28 V output with no flow and no signals: this is the 28 V power bus.' },
      { id: 'u2', label: 'UNIT 2', power: 'Draws a short pulse of current', heat: 'Cool', fluids: 'Flow starts, then stops', signals: 'Open and close commands', answer: 'valve', parts: 2,
        why: 'It starts and stops a flow on command: this is a valve.' },
      { id: 'u3', label: 'UNIT 3', power: 'Small steady draw', heat: 'Cool', fluids: 'None', signals: 'Turn-rate readings that change when it is tilted', answer: 'gyro', parts: 2,
        why: 'It reports how fast it turns: this is an IMU gyro.' },
      { id: 'u4', label: 'UNIT 4', power: 'Draws current when switched on', heat: 'Gets hot', fluids: 'None', signals: 'None', answer: 'heater', parts: 1,
        why: 'It turns electrical power into heat: this is a heater.' },
      { id: 'u5', label: 'UNIT 5', power: 'Draws current in bursts', heat: 'Slightly warm', fluids: 'None', signals: 'Radio bursts going out and coming in', answer: 'radio', parts: 0,
        why: 'It sends and receives radio bursts: this is a radio unit. Its parts are cracked, so nothing can be salvaged.' }
    ],
    /* identities to choose from, scrambled */
    ids: [
      { id: 'gyro', name: 'IMU gyro' }, { id: 'heater', name: 'Heater' }, { id: 'bus', name: '28 V power bus' },
      { id: 'radio', name: 'Radio unit' }, { id: 'valve', name: 'Valve' }
    ]
  },

  /* STEP 5 · parts tally +11 → 39, +4 margin; Critical Path re-run for the Sol 198 launch */
  stage5: {
    badgeTop: 'PARTS COUNTER · SOL 176', badgeSub: 'HERMES SPARES + BLACK-BOX SALVAGE',
    ledger: ['SURVIVING CARGO SPARES: +5', 'BLACK-BOX SALVAGE FROM THE LANDER: +6', '5 + 6 = 11', 'PARTS: 28 + 11 = 39', 'NOMINAL DRAWS: 35 · MARGIN: +4'],
    lines: [
      /* NEW LINES */
      { who: 'AVI', cls: '', voice: 'b12_s5_avi1.mp3', text: 'Five spares from the cargo, plus six parts pulled from the lander itself. Eleven.' },
      { who: 'KAY', cls: 'kay', voice: 'b12_s5_kay1.mp3', text: 'Twenty-eight plus eleven is thirty-nine, against thirty-five nominal draws. Four parts of margin. The lander was the spare-parts shop all along.' }
    ],
    cpTitle: 'CRITICAL PATH · RE-RUN FOR THE SOL 198 LAUNCH',
    cpHint: 'Tap the jobs in the order they must happen, ending with the Sol 198 launch.',
    jobs: [
      { id: 'cargo', label: 'COUNT SURVIVING HERMES SPARES', sol: 'SOL 176' },
      { id: 'salvage', label: 'BLACK-BOX SALVAGE OF THE LANDER', sol: 'SOL 176 TO 180' },
      { id: 'stack', label: 'STACK AND WEIGH THE ASCENT VEHICLE', sol: 'SOL 181 TO 185' },
      { id: 'hop', label: 'TETHERED TEST HOP', sol: 'SOL 186' },
      { id: 'climb', label: 'ASCENT GUIDANCE CHECKS', sol: 'SOL 194' },
      { id: 'launch', label: 'LAUNCH', sol: 'SOL 198' }
    ],
    cpDone: '✓ CRITICAL PATH RE-RUN · LAUNCH ON SOL 198'
  },

  /* STEP 6 · J-M4 convertible homage + Toy 12B staging and rocket equation */
  stage6: {
    joke: [
      /* NEW LINES: J-M4 Martian homage, the convertible */
      { who: 'YO', cls: 'yo', voice: 'b12_s6_yo1.mp3', text: 'If we strip the fairing off the top, can we fly to orbit with the roof off? Like a convertible?' },
      { who: 'KAY', cls: 'kay', voice: 'b12_s6_kay1.mp3', text: 'On Mars, that would make you the first convertible in orbit. It would also make you very cold. But yes: every cover you drop is grams you don’t lift.' }
    ],
    toyPlay: 'Switch between one stage and two, add or drop Yo and the hockey stick, and watch the speed change.',
    yo: { who: 'YO', cls: 'yo', voice: 'b12_s6_yo2.mp3', text: 'Hey! I’m thirty kilograms of that payload?!' },
    stick: { who: 'AVI', cls: '', voice: 'b12_s6_avi1.mp3', text: 'The hockey stick is only 0.6 kilograms, but it does nothing in orbit. It stays on Mars.' }
  },

  /* STEP 7 · Euler buckling: the can crumples; margin 1.8× */
  stage7: {
    lines: [
      /* draft beat 19 (proposal, placed in Build 12 by Rev 2) */
      { who: 'KAY', cls: 'kay', voice: 'b12_s7_kay1.mp3', text: 'The legs fold or drop at launch. Longer legs need fatter tubes, or they buckle.' },
      /* NEW LINE */
      { who: 'YO', cls: 'yo', voice: 'b12_s7_yo1.mp3', text: 'Can I stand on this empty can? It’s a thin column. Let’s find out what it holds.' }
    ],
    toyPlay: 'Change the column length and tube width, then load the can. Watch the buckling load and the margin.'
  },

  /* STEP 8 · trade-off A/B/C (Rev 2) */
  stage8: {
    badgeTop: 'ASCENT MASS PLAN', badgeSub: 'CHOOSE THE MASS TRADE-OFF',
    /* NEW LINE: KAY presents the choice (as in Build 11 step 8) */
    kay: { who: 'KAY', cls: 'kay', voice: 'b12_s8_kay1.mp3', text: 'Here’s the mass choice. Option A is two stages with the fairing stripped. Option B is one stage with a stretched tank. Option C is two stages with the heavy salvaged legs kept on.' },
    options: [
      { k: 'A', name: 'Option A · Two-stage with stripped fairing', cost: 'Mass risk REDUCED · extra propellant for the Argo',
        desc: 'Two stages with the fairing stripped away. The mass risk is reduced, and the saving leaves extra propellant for the Argo.',
        card: { id: 'b12_mass_a', code: '', build: 12, title: 'Ascent mass risk', state: 'REDUCED',
          detail: 'Two stages with the fairing stripped: the mass risk is reduced, and the saving leaves extra propellant for the Argo.' } },
      { k: 'B', name: 'Option B · Single-stage stretched tank', cost: 'OPEN · Razor-thin delta-v margin',
        desc: 'One stage with a stretched tank. Simple, but the delta-v margin is razor-thin.',
        card: { id: 'b12_dv_margin', code: 'R-11', build: 12, title: 'Razor-thin delta-v margin', state: 'OPEN',
          detail: 'A single stage with a stretched tank leaves a razor-thin delta-v margin.' } },
      { k: 'C', name: 'Option C · Two-stage with heavy salvaged legs', cost: 'Eats 15 kg of Argo fuel margin',
        desc: 'Two stages that keep the heavy salvaged legs. It eats 15 kg of the Argo fuel margin.',
        card: { id: 'b12_opt_c', code: '', build: 12, title: 'Heavy salvaged legs', state: 'DISCUSSED',
          detail: 'Discussed static trade-off: two stages with heavy salvaged legs eats 15 kg of Argo fuel margin.' } }
    ]
  },

  /* STEP 9 · Got It + More notes (Rev 2 Got It verbatim; distractors from the old draft) */
  stage9: {
    introVoice: 'b12_s9_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at index 1 (position 2) */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'A bigger rocket always fixes a mass problem.', why: 'KAY: “Bigger can mean heavier. Cut or stage before you add.”' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Probe unknown hardware like a black box, stage rockets to beat the exponential rocket equation, and widen thin columns against buckling.', why: 'Filed to Got It notes.' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Leave the snacks. Problem solved.', why: 'KAY: “Snacks are grams too, but not enough of them.”' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Bones lose strength over a long stay.', why: 'KAY: “True, and a reason to hurry. It isn’t about mass.”' }
      ]
    },
    moreNotes: [
      { id: 'mn_black', concept: 'CONCEPT · BLACK BOX',
        q: 'How do you work out what a closed unit does without its plans?',
        /* SCRAMBLED: right at position 3 */
        opts: [
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Shake it and guess from the rattle.', why: 'A rattle tells you something is loose, not what the unit does.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Closed units are usually painted white.', why: 'True of some hardware, and no help in working out its job.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Trace what goes in and out: power, heat, fluids and signals.', why: 'Right. The inputs and outputs reveal what the unit must do.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Open it right away and look inside.', why: 'Looking inside helps, but tracing inputs and outputs first tells you what to look for.' }
        ] },
      { id: 'mn_stage', concept: 'CONCEPT · STAGING',
        q: 'Why does dropping an empty stage help a rocket?',
        /* SCRAMBLED: right at position 4 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'It makes the rocket lighter at liftoff.', why: 'Staging drops weight during flight, not at liftoff.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Empty stages make good souvenirs.', why: 'They do not help the rocket go faster.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Staged rockets are often painted in bands.', why: 'Paint bands don’t change the mass ratio.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'The rest of the rocket stops carrying the empty stage’s weight, so the same propellant gives more speed.', why: 'Right. Less dead weight means a bigger mass ratio for the next burn.' }
        ] },
      { id: 'mn_buck', concept: 'CONCEPT · BUCKLING',
        q: 'Why does a wider tube resist buckling better?',
        /* SCRAMBLED: right at position 2 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'A wider tube is always heavier, and heavier things don’t buckle.', why: 'Weight isn’t the reason; the tube’s shape is.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Spreading the material farther from the center makes the tube much stiffer against bending sideways.', why: 'Right. Buckling is a sideways bend, and a wider section resists it strongly.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Wider tubes hold more air.', why: 'True, and not why they resist buckling.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Wide tubes scare the load away.', why: 'Loads are not scared of anything.' }
        ] }
    ]
  },

  /* STEP 10 · wrap + Code Laws #23, #24 */
  stage10: {
    laws: [
      { num: 'CODE LAW #23', name: 'Rocket Equation & Staging', eqs: ['Δv = v_e · ln(m_wet / m_dry)', 'Drop an empty stage → bigger mass ratio'], tools: ['rocket'], labels: { rocket: 'ROCKET EQUATION HOLO' } },
      { num: 'CODE LAW #24', name: 'Euler Buckling', eqs: ['P_cr = π² · E · I / L²', 'Longer column → weaker as 1 / L²'], tools: [], labels: {} }
    ],
    bridge: 'Next: Build 13, Keep It Upright. A rocket is a pencil balanced on a jet.'
  }
};
