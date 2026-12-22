/* GET HOME · Build 15 Data: Go / No-Go (Leg 5 · Sol 198, launch morning). Ends at the launch.
   Canon: Full Game Script Rev 2 (digest "BUILD 15 · Go / No-Go & LEO Arrival closing beat"), pre-launch part only.
   Everything after launch belongs to Build 16 (approved draft overnight-dec21/build16-script.md).
   Dialogue reused from the old draft docs/scripts/build14-script.md where it fits Rev 2; lines written for gaps are marked NEW LINE (assumption).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B15 = {
  kicker: 'LEG 5 · LAUNCH',
  kickerSub: 'BUILD 15 · SOL 198',
  title: 'GO / NO-GO',
  art: {
    cabin: { img: 'assets/art/launch/b15_cabin_pods.jpg', alt: 'Inside the Mars Ascent Vehicle crew cabin on launch morning: Mom, Dad and the Surgeon asleep in three transfer pods, Yo smiling in his flight seat beside a compact capsule window framing the Mars base, and a US flag with the NOSTOS mission patch below it on the bulkhead.' },
    launch: { img: 'assets/art/launch/b15_liftoff.jpg', alt: 'The finless two-stage white Mars Ascent Vehicle lifting off from its Mars launch pad on a bright plume, with the habitat domes and a United States flag in the background.' }
  },

  /* STEP 1 · launch morning: the crew in the transfer pods, Yo in his flight seat */
  stage1: {
    badgeTop: 'LAUNCH MORNING · SOL 198', badgeSub: 'GO / NO-GO',
    sfxCue: '[cabin hum]',
    lines: [
      /* NEW LINES */
      { who: 'KAY', cls: 'kay', voice: 'b15_s1_kay1.mp3', text: 'Launch morning, Sol 198. Mom, Dad and the Surgeon are back in their transfer pods. They will sleep through the climb.' },
      { who: 'YO', cls: 'yo', voice: 'b15_s1_yo1.mp3', text: 'I’m not sleeping! I’m in my flight seat, strapped in and ready.' },
      { who: 'KAY', cls: 'kay', voice: 'b15_s1_kay2.mp3', text: 'Good. Before anyone says go, we check everything we built. Every budget, every risk.' }
    ]
  },

  /* STEP 2 · Flight Readiness Board: budgets + Risk Review #3 */
  stage2: {
    /* NEW LINES: draft beat 6 idea, Rev 2 board */
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b15_s2_kay1.mp3', text: 'Everything we chose adds up here. Look at the margins.' },
      { who: 'AVI', cls: '', voice: 'b15_s2_avi1.mp3', text: 'Sols, parts, mass, power, fuel, and the Risk Log. I’ll go through every one.' }
    ],
    budgets: [
      { id: 'sols', name: 'SOLS', text: 'Sols used since landing, counted against the Sol 198 launch.' },
      { id: 'parts', name: 'PARTS', text: 'Parts left in the Parts Counter after every build and trade-off.' },
      { id: 'mass', name: 'MASS', text: 'Mass plan from Build 12.', build: 'b12' },
      { id: 'power', name: 'POWER', text: 'Power and heat choices from the earlier builds keep the ship running through the climb.' },
      { id: 'fuel', name: 'FUEL', text: 'Propellant plan from Build 14. The ascent choice also sets the Argo propellant lever for LEO.', build: 'b14' },
      { id: 'risk', name: 'RISK LOG', text: 'Every Risk card still open or reduced is reviewed in Risk Review #3.' }
    ],
    toyPlay: 'Tap each budget on the Flight Readiness Board. Then open Risk Review #3 and read every card.'
  },

  /* STEP 3 · fault tree: 0.05 × 0.05 = 0.0025 */
  stage3: {
    /* NEW LINES: draft beat 7 idea */
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b15_s3_kay1.mp3', text: 'Two sensors watch the same seal. Each one fails on its own about 5 times in 100.' },
      { who: 'KAY', cls: 'kay', voice: 'b15_s3_kay2.mp3', text: 'Combine the chances along the branches. Products of probabilities.' }
    ],
    toyPlay: 'Set the chance that each sensor fails, and switch the second sensor on or off. Watch the chance that both fail together.'
  },

  /* STEP 4 · Avi runs all five Musk steps unprompted */
  stage4: {
    /* NEW LINES */
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b15_s4_kay1.mp3', text: 'Before I said a word, Avi went through all five steps himself. Nobody asked him to.' }
    ],
    steps: [
      { n: 1, name: 'MAKE THE REQUIREMENTS LESS WRONG', item: 'Ownerless pre-chill hold', text: 'A hold in the pre-chill had no owner. Avi gave it one, so someone checks it before launch.' },
      { n: 2, name: 'DELETE THE PART OR PROCESS', item: 'Leftover ground-calibration heater plug', text: 'A heater plug from ground calibration was still fitted. Avi had it removed: a part that is not needed can only fail.' },
      { n: 3, name: 'SIMPLIFY OR OPTIMIZE', item: 'Purge sequence', text: 'Avi simplified the purge sequence, so fewer steps stand between the tanks and a clean start.' },
      { n: 4, name: 'ACCELERATE CYCLE TIME', item: 'Test timing', text: 'Avi tightened the test timing, so checks finish with time to spare before the window.' },
      { n: 5, name: 'AUTOMATE', item: 'Closed-loop guidance', text: 'Last, Avi automated the guidance as a closed loop, the one he typed in Build 14.' }
    ],
    toyPlay: 'Tap each of the five steps to see what Avi did.'
  },

  /* STEP 5 · anomaly at T-8:00 */
  stage5: {
    sfxCue: '[Master Caution]',
    /* NEW LINES */
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b15_s5_kay1.mp3', text: 'T minus 8 minutes. Seal temperature sensor #3 reads −42 °C. That is far too cold for a seal.' },
      { who: 'AVI', cls: '', voice: 'b15_s5_avi1.mp3', text: 'One cold sensor. Before I trust it or ignore it, I check it against the others.' }
    ],
    toyPlay: 'Read sensor #3, then check sensors #1 and #2. Then look at the frost camera on Valve #3.'
  },

  /* STEP 6 · the call: HOLD & PURGE / LAUNCH / SCRUB, 12 minute hold */
  stage6: {
    /* NEW LINES */
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b15_s6_kay1.mp3', text: 'The frost plug on Valve #3 is real. Now the call is yours: hold and purge, launch, or scrub.' }
    ],
    calls: [
      { k: 'hold', name: 'HOLD & PURGE', right: true, text: 'Hold the count and run the warm-gas purge for 12 minutes. The frost plug melts and clears, and the count picks up again inside the window.' },
      { k: 'launch', name: 'LAUNCH', right: false, text: 'Launching with a frost plug on Valve #3 means launching with a real fault. A cold seal can leak. Check, then fix.' },
      { k: 'scrub', name: 'SCRUB', right: false, text: 'Scrubbing ends today’s launch. The frost plug can be cleared with a 12 minute warm-gas purge, so a scrub gives up the window for nothing.' }
    ],
    toyPlay: 'Make the call. If you hold and purge, run the 12 minute warm-gas purge and watch the seal warm up.'
  },

  /* STEP 7 · KAY "Do not write noted" + Dad on the intercom + Yo HOO-YAH */
  stage7: {
    sfxCue: '[intercom click]',
    kay: { who: 'KAY', cls: 'kay', voice: 'b15_s7_kay1.mp3', text: 'On landing day, the Flight Director wrote “Noted” on an old message, and it played back as if it were live. Do not write “noted”, Avi.' },
    dad1: { who: 'DAD · INTERCOM', cls: 'dad', voice: 'b15_s7_dad1.mp3', text: 'Are those… methane turbopumps I hear…?' },
    avi: { who: 'AVI', cls: '', voice: 'b15_s7_avi1.mp3', text: 'Don’t worry, Dad. We worked the problem.' },
    dad2: { who: 'DAD · INTERCOM', cls: 'dad', voice: 'b15_s7_dad2.mp3', text: 'That’s my kid. Go fly it home.' },
    yo: { who: 'YO', cls: 'yo', voice: 'b15_s7_yo1.mp3', text: 'HOO-YAH!' }
  },

  /* STEP 8 · Got It + More notes (split: the energy part belongs to Build 16) */
  stage8: {
    introVoice: 'b15_s8_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at position 3 */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'If one sensor reads cold, trust it and launch anyway.', why: 'One reading can be wrong, or right. Check it against independent data before you decide.' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'The launch window is on Sol 198.', why: 'True, and it matters for timing. It isn’t how you judge an anomaly.' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Verify every anomaly with independent data, and multiply independent backups in a fault tree.', why: 'Filed to Got It notes.' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Scrub every launch that has any alarm.', why: 'A real fault can often be fixed, as the 12 minute purge fixed the frost plug.' }
      ]
    },
    moreNotes: [
      { id: 'mn_ft', concept: 'CONCEPT · FAULT TREES',
        q: 'Why does a second, independent sensor make a missed fault so unlikely?',
        /* SCRAMBLED: right at position 2 */
        opts: [
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Two sensors weigh twice as much as one.', why: 'True, and not why backups help.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Both must fail together, so the chances multiply: 0.05 × 0.05 = 0.0025.', why: 'Right. Independent backups multiply, so the chance of both failing is far smaller than either alone.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'The chances add up: 0.05 + 0.05 = 0.10.', why: 'Adding gives the chance that one or the other fails. Both failing together is a product.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'The second sensor keeps the first one warm.', why: 'A sensor reads; it does not heat.' }
        ] }
    ]
  },

  /* STEP 9 · launch + Code Law #29 */
  stage9: {
    sfxCue: '[engine roar] [liftoff]',
    badgeTop: 'BUILD 15 COMPLETE', badgeSub: 'GO / NO-GO · LAUNCH',
    lines: [
      /* NEW LINES */
      { who: 'KAY', cls: 'kay', voice: 'b15_s9_kay1.mp3', text: 'All checks done. The frost plug is cleared. Go for launch.' },
      { who: 'AVI', cls: '', voice: 'b15_s9_avi1.mp3', text: 'Go.' }
    ],
    laws: [
      { num: 'CODE LAW #29', name: 'Fault Trees', eqs: ['P(both fail) = P(A fails) × P(B fails)', '0.05 × 0.05 = 0.0025'], tools: [], labels: {} }
    ],
    bridge: 'Next: Build 16, All the Way Home. The climb to orbit begins.'
  }
};
