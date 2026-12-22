/* GET HOME · Build 13 Data: Keep It Upright (Leg 5 · Sol 186, blackout ending)
   Canon: Full Game Script Rev 2 (digest "BUILD 13 · Keep It Upright"). Dialogue reused from the old draft
   docs/scripts/build12-script.md where it fits Rev 2; lines written for gaps are marked NEW LINE (assumption).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B13 = {
  kicker: 'LEG 5 · LAUNCH',
  kickerSub: 'BUILD 13 · SOL 186',
  title: 'KEEP IT UPRIGHT',
  art: {
    hop: { img: 'assets/art/launch/b13_test_hop.jpg', alt: 'The finless white Mars Ascent Vehicle upper stage with a circular NOSTOS mission patch hovering above the pad on a thin tether cable anchored to a ground winch, with the Mars habitat domes and a United States flag behind it.' }
  },

  /* STEP 1 · the 20 m tethered test hop */
  stage1: {
    badgeTop: 'TEST HOP PAD · SOL 186', badgeSub: '20 M TETHERED TEST HOP',
    sfxCue: '[engine roar] [alarm chirp]',
    fact: 'TETHERED TEST HOP · 20 M CEILING',
    lines: [
      /* draft beat 1, adapted: Rev 2 puts the gyro disagreement later */
      { who: 'KAY', cls: 'kay', voice: 'b13_s1_kay1.mp3', text: 'A rocket is a pencil balanced on a jet. Watch the test hop: it climbs to twenty meters on its tether, wobbles, and tips.' },
      /* NEW LINES */
      { who: 'AVI', cls: '', voice: 'b13_s1_avi1.mp3', text: 'The tether caught it before it hit the pad. Good. But it can’t fly to orbit wobbling like that.' },
      { who: 'KAY', cls: 'kay', voice: 'b13_s1_kay2.mp3', text: 'Then we teach it to keep itself upright. Feedback: measure, compare with where you want to be, correct, and measure again.' }
    ]
  },

  /* STEP 2 · [DAD MEMORY] "Crawl, walk, run" (P → PD → PID) + Toy 13A PID Balance Lab, P and PD */
  stage2: {
    dad: { who: 'DAD MEMORY', cls: 'dad', voice: 'b13_s2_dad1.mp3', text: '“Crawl, walk, run.”' },
    lines: [
      /* draft beats 2 and 3 */
      { who: 'KAY', cls: 'kay', voice: 'b13_s2_kay1.mp3', text: 'Start with P: correct in proportion to the error.' },
      { who: 'KAY', cls: 'kay', voice: 'b13_s2_kay2.mp3', text: 'Add D: react to how fast the error is changing. It damps the wobble.' },
      { who: 'KAY', cls: 'kay', voice: 'b13_s2_kay3.mp3', text: 'Add I last: it adds up the error over time, and fixes a steady lean.' }
    ],
    card: 'DAD’S SAYING SAVED · CRAWL, WALK, RUN',
    toyPlay: 'Tune P, then add D. Run the hop after each change and watch the tilt trace: overshoot, wobble and settling.'
  },

  /* STEP 3 · Toy 13A continued: I, and Yo maxes I while the clamp is locked (windup) */
  stage3: {
    yo: { who: 'YO', cls: 'yo', voice: 'b13_s3_yo1.mp3', text: 'The Integral knob goes all the way up! Let’s see what MAX does!' },
    windup: { who: 'KAY', cls: 'kay', voice: 'b13_s3_kay1.mp3', text: 'The clamp is locked, so the engine can’t move yet, but the Integral keeps adding up the error the whole time. When the clamp releases, that huge stored push throws the rocket far past upright. If the sum grows too big, it overshoots. That’s windup.' },
    avi: { who: 'AVI', cls: '', voice: 'b13_s3_avi1.mp3', text: 'So freeze the Integral while the clamp is locked, or cap how big it can grow.' },
    toyPlay: 'Lock the clamp, set I to MAX, and release. Then turn on anti-windup and compare.'
  },

  /* STEP 4 · 2-of-3 voting: gyro #2 reads 45° while #1 and #3 read 0.2° */
  stage4: {
    lines: [
      /* draft beat 1 KAY line, placed at the voting beat */
      { who: 'KAY', cls: 'kay', voice: 'b13_s4_kay1.mp3', text: 'On the test hop, one sensor disagrees with the other two.' },
      /* draft beat 4 */
      { who: 'KAY', cls: 'kay', voice: 'b13_s4_kay2.mp3', text: 'Three sensors vote. If one disagrees with the other two, trust the two.' }
    ],
    toyPlay: 'Tilt the rocket, then make one gyro lie. Compare trusting one gyro with the 2-of-3 vote.'
  },

  /* STEP 5 · sample rate and aliasing */
  stage5: {
    lines: [
      /* draft beat 5 */
      { who: 'KAY', cls: 'kay', voice: 'b13_s5_kay1.mp3', text: 'A sensor reports in steps, and takes time. Sample too slowly, and the controller chases ghosts.' }
    ],
    toyPlay: 'Change the sample rate and watch the sampled points. Too few samples per wobble, and the sampled trace shows a slow ghost wobble that isn’t really there.'
  },

  /* STEP 6 · J-MOM3 dentist / haircut reminder → scheduler fix */
  stage6: {
    badgeTop: 'HAB CONSOLE · SOL 186', badgeSub: 'SCHEDULER QUEUE · MYSTERY',
    sfxCue: '[reminder chime]',
    mom: { who: 'MOM RECORDING', cls: 'mom', voice: 'b13_s6_mom1.mp3', text: 'Reminder: dentist appointment, and don’t forget Yo’s haircut!' },
    lines: [
      /* draft beat 15 Avi line */
      { who: 'AVI', cls: '', voice: 'b13_s6_avi1.mp3', text: 'That reminder played at the wrong time. Again.' },
      /* NEW LINES: the scheduler fix from Rev 2 */
      { who: 'KAY', cls: 'kay', voice: 'b13_s6_kay1.mp3', text: 'Trace the queue. COMM_RELAY_SLOT_09 jammed behind the landing-impact freeze. It thawed seventeen minutes later, at 14:19, and dumped the 14:02 clearance together with your mom’s reminders.' },
      { who: 'ADA', cls: 'ada', voice: 'b13_s6_ada1.mp3', text: 'My backup clock agrees. The jam held everything in line until it thawed, so the old messages all came out at once, late.' },
      { who: 'AVI', cls: '', voice: 'b13_s6_avi2.mp3', text: 'So the mystery was a stuck queue, not a ghost. Flush it and reset.' }
    ],
    flushBtn: 'FLUSH & RESET QUEUE',
    flushDone: '✓ QUEUE FLUSHED & RESET · MYSTERY RESOLVED MECHANICALLY · SCHEDULER PATCH: 0 PARTS',
    queue: [
      ['14:02', 'CLEARANCE · “Noted. Proceed with landing.”', 'HELD BEHIND COMM_RELAY_SLOT_09'],
      ['—', 'MOM REMINDER · dentist appointment', 'QUEUED'],
      ['—', 'MOM REMINDER · Yo’s haircut', 'QUEUED'],
      ['14:19', 'THAW · 17 MINUTES LATER', 'ALL DUMPED AT ONCE']
    ]
  },

  /* STEP 7 · trade-off (Rev 2: two options) */
  stage7: {
    badgeTop: 'GUIDANCE SENSORS', badgeSub: 'CHOOSE THE GYRO TRADE-OFF',
    /* NEW LINE: KAY presents the choice */
    kay: { who: 'KAY', cls: 'kay', voice: 'b13_s7_kay1.mp3', text: 'Here’s the gyro choice. Wire the third gyro into the voting, which costs one board. Or keep the two-sensor manual cross-check.' },
    options: [
      { k: 'A', name: 'Option A · Wire the 3rd gyro', cost: '−1 board · OPEN → REDUCED',
        desc: 'Wire the third gyro into 2-of-3 voting. It costs one board, and the guidance vulnerability is reduced.',
        card: { id: 'b13_gyro', code: 'R-12', build: 13, title: 'Single/dual-sensor guidance vulnerability', state: 'REDUCED',
          detail: 'The third gyro is wired into 2-of-3 voting (−1 board), so one lying sensor is outvoted.' } },
      { k: 'B', name: 'Option B · Keep the 2-sensor manual cross-check', cost: 'Card stays OPEN',
        desc: 'Keep two sensors and check them by hand against each other. The vulnerability card stays open.',
        card: { id: 'b13_gyro', code: 'R-12', build: 13, title: 'Single/dual-sensor guidance vulnerability', state: 'OPEN',
          detail: 'Two sensors with a manual cross-check: if both disagree, nobody can vote out the lying one.' } }
    ]
  },

  /* STEP 8 · Got It + More notes (Rev 2) */
  stage8: {
    introVoice: 'b13_s8_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at index 2 (position 3) */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'A faster correction is always better.', why: 'KAY: “Too fast, and it overshoots and wobbles.”' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Tell the rocket to stand up straight.', why: 'KAY: “It can’t hear you. It needs a sensor and a rule.”' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor.', why: 'Filed to Got It notes.' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'A tilted engine pushes partly sideways.', why: 'KAY: “True, and it’s how it steers. It isn’t the idea of feedback.”' }
      ]
    },
    moreNotes: [
      { id: 'mn_pid', concept: 'CONCEPT · PID ROLES',
        q: 'Which part of PID fixes a steady lean that never quite goes away?',
        /* SCRAMBLED: right at position 2 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Proportional, by pushing harder.', why: 'Proportional pushes back, but a steady lean can remain until the error is added up.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Integral, because it adds up the error over time.', why: 'Right. The growing sum keeps pushing until the steady lean is gone.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Derivative, which reacts to fast changes.', why: 'Derivative damps wobble; a slow steady lean barely changes, so D hardly sees it.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'None. Lean into it and hope.', why: 'Hoping is not a control law.' }
        ] },
      { id: 'mn_vote', concept: 'CONCEPT · 2-OF-3 VOTING',
        q: 'Gyro #2 reads 45° while #1 and #3 read 0.2°. What does the 2-of-3 vote use?',
        /* SCRAMBLED: right at position 4 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'The average of all three readings.', why: 'Averaging lets the lying 45° pull the answer far off.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'The biggest number, because it tried hardest.', why: 'Size says nothing about which sensor is right.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Gyros measure turning.', why: 'True, and not how the vote decides.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'About 0.2°, because #1 and #3 agree and outvote #2.', why: 'Right. Two agreeing sensors outvote the one that disagrees.' }
        ] }
    ]
  },

  /* STEP 9 · wrap + Code Laws #25, #26 */
  stage9: {
    laws: [
      { num: 'CODE LAW #25', name: 'PID Feedback Control', eqs: ['u = K_p · e + K_i · ∫e dt + K_d · de/dt', 'P pushes back · I trims steady drift · D damps wobble'], tools: [], labels: {} },
      { num: 'CODE LAW #26', name: '2-of-3 Voting & Sample Rate', eqs: ['Majority of 3 → one lying sensor outvoted', 'Sample rate too low → aliasing (ghost wobble)'], tools: [], labels: {} }
    ],
    bridge: 'Next: Build 14, Climb to Orbit. The ride home is waiting in orbit.'
  }
};
