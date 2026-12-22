/* GET HOME · Build 16 Data: All the Way Home (Leg 5). After the launch: climb, rendezvous with the Argo, spin, transit, Earth arrival, LEO rendezvous, welcome, replay and final score.
   Canon: approved draft overnight-dec21/build16-script.md (Gerry, Dec 21, 2026, 12:10 AM ET). Lines written for gaps are marked NEW LINE (assumption).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B16 = {
  kicker: 'LEG 5 · LAUNCH',
  kickerSub: 'BUILD 16 · ALL THE WAY HOME',
  title: 'ALL THE WAY HOME',
  art: {
    climb: { img: 'assets/art/launch/b16_climb.jpg', alt: 'The finless two-stage white Mars Ascent Vehicle climbing steeply along its gravity turn above the curved peach-amber horizon of Mars, small forward-facing US flag and NOSTOS patch on the hull.' },
    staging: { img: 'assets/art/launch/b16_staging.jpg', alt: 'Stage separation high above Mars: the spent first-stage booster falling away with crisp translucent RCS jets while the finless white upper crew stage ignites toward orbit.' },
    argo: { img: 'assets/art/launch/b14_orbit_argo.jpg', alt: 'The finless white Mars Ascent Vehicle upper stage chasing the massive four-engine white ARGO cruiser in orbit above Mars.' },
    dockArgo: { img: 'assets/art/launch/b16_docking_argo.jpg', alt: 'The Mars Ascent Vehicle upper stage docked nose to nose with the compact windowed crew cone of the massive white ARGO cruiser above Mars.' },
    spin: { img: 'assets/art/launch/b16_spin.jpg', alt: 'The docked Mars Ascent Vehicle and ARGO spinning together above Mars as a single stuck tangential RCS thruster on the ascent vehicle vents sideways against curved star trails.' },
    spinRecovery: { img: 'assets/art/launch/b16_spin_recovery.jpg', alt: 'Opposing tangential RCS cold-gas counter-thrusters firing on the docked Mars Ascent Vehicle and ARGO forward hull to arrest the spin against steady stars above Mars.' },
    departure: { img: 'assets/art/launch/b16_departure.jpg', alt: 'The four-engine white ARGO cruiser firing its main engines and departing Mars into deep space against a crisp starfield and the Milky Way.' },
    coneSep: { img: 'assets/art/launch/b16_cone_sep.jpg', alt: 'Approaching Earth, the compact windowed ARGO crew cone separates cleanly from the four-engine main propulsion bus.' },
    aero: { img: 'assets/art/launch/b16_earth_aero.jpg', alt: 'The detached compact windowed ARGO crew cone skimming Earth’s upper atmosphere behind a luminous orange-magenta aerobraking bow shock.' },
    starship: { img: 'assets/art/launch/b16_starship_leo.jpg', alt: 'The gleaming stainless-steel ASTRA X crewed Starship ferry waiting in low Earth orbit above the blue curve of Earth, with two aft flaps, two forward flaps, vertical stripe windows, and a small forward-facing US flag.' },
    dockStar: { img: 'assets/art/launch/b16_dock_starship.jpg', alt: 'The compact windowed ARGO crew cone docked nose to nose with the gleaming stainless-steel ASTRA X Starship ferry in low Earth orbit.' },
    pods: { img: 'assets/art/launch/b16_pods_waking.jpg', alt: 'Inside the crew cabin in Earth orbit: three sleepers waking in their transfer pods as the lids open, the blue Earth in the window, a small United States flag on the wall.' },
    starshipInt: { img: 'assets/art/launch/b16_starship_interior_reentry.jpg', alt: 'Inside the ASTRA X Starship cabin during Earth re-entry: Avi and Yo strapped into their flight seats looking up through the overhead vertical stripe windows at blazing orange-magenta re-entry plasma.' },
    starshipKay: { img: 'assets/art/launch/b16_starship_interior_kay.jpg', alt: 'Panned-out comedic view inside the ASTRA X Starship cabin during Earth re-entry: Yo gazes up in wonder, Avi stares sideways in shock, and KAY’s glowing cyan holographic avatar sits buckled into a five-point passenger harness in the third seat with a dry smirk.' },
    starshipReentry: { img: 'assets/art/launch/b16_starship_reentry.jpg', alt: 'The ASTRA X Starship ferry flying belly-first through peak Earth re-entry heating above the blue curve of Earth, wrapped in a crisp violet-white and orange plasma bow shock.' },
    blue: { img: 'assets/art/launch/b16_bluemarble.jpg', alt: 'Earth seen from space, the blue marble: blue oceans, white clouds and continents against black space.' }
  },

  /* STEP 1 · up first, then sideways (draft beat 1) */
  stage1: {
    badgeTop: 'AFTER LAUNCH · MARS', badgeSub: 'UP FIRST, THEN SIDEWAYS',
    sfxCue: '[engine roar]',
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s1_kay1.mp3', text: 'Up first, then sideways. We\u2019re falling toward Mars and missing it.' },
      { who: 'AVI', cls: '', voice: 'b16_s1_avi1.mp3', text: 'Orbit.' }
    ],
    staged: 'Build 12 choice A: the two-stage stack drops its first stage on the way up.',
    notStaged: 'Build 12 choice: a single stage, so nothing is dropped on the way up.'
  },

  /* STEP 2 · the Argo is ahead + Toy 16A (draft beats 2 and 3) */
  stage2: {
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s2_kay1.mp3', text: 'There\u2019s the Argo, ahead of us on the same orbit.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s2_kay2.mp3', text: 'To catch something ahead, what would you do?' }
    ],
    picks: [
      { k: 'up', name: 'SPEED UP TOWARD IT' },
      { k: 'down', name: 'DROP LOWER' }
    ],
    upText: 'Speeding up lifts us into a higher orbit, and a higher orbit is slower. The Argo pulls farther ahead.',
    downText: 'Lower means faster. Gemini 4 learned that the hard way in 1965.',
    hint: 'Speeding up lifts you into a higher, slower orbit. Drop lower instead.',
    toyPlay: 'Toy 16A: set the orbit height, burn lower or higher, and run the time forward. Close the gap, then raise the orbit to match the Argo as you arrive.'
  },

  /* STEP 3 · docking + the Gemini 8 moment (draft beats 4 and 5) */
  stage3: {
    sfxCue: '[docking clunk]',
    dock: { who: 'KAY', cls: 'kay', voice: 'b16_s3_kay1.mp3', text: 'Docked. Everyone across to the Argo.' },
    sfxCue2: '[thruster firing] [Master Warning Alarm]',
    spin: [
      { who: 'AVI', cls: '', voice: 'b16_s3_avi1.mp3', text: 'We\u2019re spinning.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s3_kay2.mp3', text: 'Undocking is the obvious fix. Check before you take it.' }
    ],
    badgeTop: 'DOCKED WITH THE ARGO', badgeSub: 'MARS ORBIT',
    badgeTop2: 'A THRUSTER STICKS OPEN', badgeSub2: 'THE DOCKED PAIR SPINS'
  },

  /* STEP 4 · Toy 16B stop the spin + explanation (draft beats 6 and 7) */
  stage4: {
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s4_kay1.mp3', text: 'In 1966, a thruster stuck open while Gemini 8 was docked to an Agena. Undocking made the spin worse. Armstrong stopped it with the reentry thrusters.' }
    ],
    undockText: 'Lighter to turn, same push. It spins faster.',
    toyPlay: 'Toy 16B: try UNDOCK or fire the OTHER THRUSTERS against the spin. Watch the spin rate.'
  },

  /* STEP 5 · Dad beat (draft beat 8) */
  stage5: {
    tag: 'DAD SAYS',
    dad: { who: 'DAD · MEMORY', cls: 'dad', voice: 'b16_s5_dad1.mp3', text: 'Stay calm. Break it into steps. Do the next one.' },
    card: 'DAD\u2019S SAYING SAVED · STAY CALM. BREAK IT INTO STEPS.',
    /* NEW LINE */
    kay: { who: 'KAY', cls: 'kay', voice: 'b16_s5_kay1.mp3', text: 'Work the problem, one step at a time. That is what Dad always said.' }
  },

  /* STEP 6 · leaving Mars + the long transit (draft beats 9 and 10) */
  stage6: {
    sfxCue: '[engine burn]',
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s6_kay1.mp3', text: 'The departure burn. We climb out of Mars\u2019s pull and onto the long road to Earth.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s6_kay2.mp3', text: 'Home is a long way. We coast most of it, and nudge the path a few times on the way.' }
    ],
    badgeTop: 'DEPARTURE BURN', badgeSub: 'LEAVING MARS',
    toyPlay: 'Drag the time slider to run the months forward and count the days.'
  },

  /* STEP 7 · Earth grows + two ways + Toy 16C + trade-off logged (draft beats 11 to 14) */
  stage7: {
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s7_kay1.mp3', text: 'We\u2019re coming in fast, faster than Earth orbit speed. To stay at Earth, we have to lose that extra speed.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s7_kay2.mp3', text: 'First way: fire the engine against our motion. It works, and it costs propellant.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s7_kay3.mp3', text: 'Second way: dip into the top of the air and let drag slow us. It costs heat instead.' }
    ],
    short: 'The climb we chose back on Mars decided how much we have left.',
    logEngine: 'Propellant spent. No heating.',
    logAero: 'Propellant saved. Heat shield works hard.',
    toyPlay: 'Toy 16C: pick engine braking or aerobraking, set the burn or the dip depth, and log the arrival.'
  },

  /* STEP 8 · low Earth orbit + the ride down + Toy 16D (draft beats 15 to 17) */
  stage8: {
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s8_kay1.mp3', text: 'Low Earth orbit. Almost home.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s8_kay2.mp3', text: 'They\u2019ll take us down from here.' }
    ],
    sfxCue: '[docking clunk]',
    badgeTop: 'LOW EARTH ORBIT', badgeSub: 'THE FERRY IS WAITING',
    toyPlay: 'Toy 16D: the same rendezvous as Toy 16A, now around Earth, with the ferry ahead. Close the gap and match its orbit.'
  },

  /* STEP 9 · the welcome + waking the family (draft beats 18 and 19) */
  stage9: {
    sfxCue: '[hatch opens]',
    lines: [
      /* NEW LINES built from the Rev 2 digest summary (pizza and airlock lines are summaries, not full script) */
      { who: 'CAPCOM', cls: 'kay', voice: 'b16_s9_cap1.mp3', text: 'Welcome home, Nostos crew. The ferry came up to meet you, and there\u2019s pepperoni pizza waiting on board.' },
      { who: 'YO', cls: 'yo', voice: 'b16_s9_yo1.mp3', text: 'Can I test the ferry airlock buttons?' },
      { who: 'AVI', cls: '', voice: 'b16_s9_avi1.mp3', text: 'No.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s9_kay1.mp3', text: 'No.' },
      { who: 'AVI', cls: '', voice: 'b16_s9_avi2.mp3', text: 'You earned a whole rack, buddy.' },
      { who: 'AVI', cls: '', voice: 'b16_s9_avi3.mp3', text: 'Good job, KAY. Good job, Ada.' }
    ],
    /* NEW LINES (beat 19, approved): neutral; they do not say or imply who was awake at landing (Q25 open). */
    wakeSfx: '[pods open]',

    finale: [
      { who: 'AVI', k: 'avi', voice: 'b16_fin_1', text: 'Boy, after 198 sols on Mars and 259 days in transit — 457 days of keeping everyone alive — it sure feels good to just be a passenger.' },
      { who: 'KAY', k: 'kay', voice: 'b16_fin_2', text: 'Heavy is the head that wears the crown, Avi. You carried the mission; I merely kept the air breathable and the math honest.' },
      { who: 'AVI', k: 'avi', voice: 'b16_fin_3', text: 'Wait — why are YOU here?! And why are you strapped into a five-point harness?!' },
      { who: 'AVI', k: 'avi', voice: 'b16_fin_4', text: 'Oh, don’t tell me — “crew morale.” This simulation is really overdoing the whole pandering-to-the-user thing. I can’t wait to get back to my real video game.' },
      { who: 'KAY', k: 'kay', voice: 'b16_fin_5', text: 'Spoiler alert: that game doesn’t end when you beat the final boss, either.' }
    ],    wake: [
      { who: 'KAY', cls: 'kay', voice: 'b16_s9_kay2.mp3', text: 'The transfer pods open. The sleepers are waking up.' },
      { who: 'KAY', cls: 'kay', voice: 'b16_s9_kay3.mp3', text: 'Look out the window. That is Earth.' }
    ],
    wakeBadgeTop: 'WAKING THE FAMILY', wakeBadgeSub: 'EARTH ORBIT',
    badgeTop: 'DOCKED WITH THE FERRY', badgeSub: 'LOW EARTH ORBIT'
  },

  /* STEP 10 · launch replay + final score (draft beat 20) */
  stage10: {
    title: 'LAUNCH REPLAY · AVI\u2019S CHOICES',
    scoreTitle: 'FINAL SCORE',
    toyPlay: 'Step through the replay of Avi\u2019s choices, then read the final score.'
  },

  /* STEP 11 · Got It + More notes (draft beats 21 and 22) + energy part of the old Build 15 Got It */
  stage11: {
    introVoice: 'b16_s11_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at position 2 */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'To catch a ship ahead, speed up toward it.', why: 'Speeding up lifts you into a higher, slower orbit. Drop lower instead.' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'In orbit, to catch something ahead, drop lower to go faster; arriving fast, slow down with the engine or with the air.', why: 'Filed to Got It notes.' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'A trip from Mars to Earth takes months.', why: 'True, and we counted the sols. It isn\u2019t how we got there.' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Wave and hope they turn around.', why: 'Orbits don\u2019t turn around for waving.' }
      ]
    },
    moreNotes: [
      { id: 'mn_rdv', concept: 'CONCEPT · RENDEZVOUS',
        q: 'Why does dropping to a lower orbit help you catch a ship ahead of you?',
        /* SCRAMBLED: right at position 3 */
        opts: [
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'A lower orbit is closer to the planet, so the view is better.', why: 'True, and not why you catch up.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Dropping lower saves propellant, and saving propellant makes you faster.', why: 'Propellant matters, but the speed comes from the orbit itself.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'A lower orbit has a shorter lap, so you gain on the ship ahead.', why: 'Right. Lower means a shorter lap and a faster catch-up.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'The lower orbit pulls the other ship backward.', why: 'Your orbit does not move the other ship.' }
        ] },
      { id: 'mn_aero', concept: 'CONCEPT · AEROBRAKING VS ENGINE BRAKING',
        q: 'How does aerobraking slow a ship arriving fast at Earth, and what does it cost?',
        /* SCRAMBLED: right at position 4 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'It fires the engine against the motion, and it costs propellant.', why: 'That is engine braking. Aerobraking uses the air instead.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Earth\u2019s air is mostly nitrogen and oxygen.', why: 'True, and not how aerobraking works.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'It opens a parachute in space.', why: 'A parachute needs thick air, far lower than the aerobraking dip.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Drag in the top of the air slows the ship, and it costs heat on the heat shield.', why: 'Right. Aerobraking trades propellant for heat. Arriving fast, the ship must lose its extra speed to stay at Earth, and it must manage that energy cleanly all the way into orbit.' }
        ] }
    ]
  },

  /* STEP 12 · Code Law #30 + closing + Nostos bonus (draft beats 23 to 25) */
  stage12: {
    badgeTop: 'BUILD 16 COMPLETE', badgeSub: 'ALL THE WAY HOME',
    laws: [
      { num: 'CODE LAW #30', name: 'Kinetic Energy and Heat', eqs: ['KE = \u00bd m v\u00b2', 'Slowing down turns kinetic energy into heat'] }
    ],
    /* NEW LINE: the closing line is left open in the draft (Q5) */
    closing: 'Home.',
    bonus: 'NOSTOS BONUS UNLOCKED IN ORIGIN STORIES LIBRARY',
    bridge: 'Next: the Leg 5 Recap.'
  }
};
