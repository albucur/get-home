/* GET HOME · Leg 4 Interlude: KAY, Open the Hatch (#/kh/1..7), between Build 10 and Build 11.
   Zero banned words. Scrambled Got It options (correct answer at index 1). */
window.GH_KH = {
  kicker: 'LEG 4 · INTERLUDE',
  kickerSub: 'AUTOMATION & AI RISKS',
  title: 'KAY, Open the Hatch',
  total: 7,
  art: {
    lockout: { img: 'assets/art/ascent/kh_lockout.jpg', alt: 'Avi locked inside the Mars airlock bay pointing in exasperation at the brass mechanical analog gauge reading 101 kPa while KAY’s bulkhead display glows amber reading HATCH LOCKED.' },
    manga: { img: 'assets/art/ascent/kh_manga_gauge.jpg', alt: 'Yo grinning on the habitat side of the airlock holding a hand-drawn Japanese Manga-style analog pressure gauge reading 101 kPa with dramatic black speed lines right up to KAY’s amber camera lens.' },
    open: { img: 'assets/art/ascent/kh_open_reset.jpg', alt: 'The heavy steel airlock hatch swings open with white mist as a relieved Avi steps out and Yo grins beside the hab hardware soft-reset button under KAY’s calm cyan display.' },
    bulkhead: { img: 'assets/art/ascent/kh_bulkhead_manga.jpg', alt: 'Exit scene: Yo proudly looks at his hand-drawn Manga-style 101 kPa analog gauge taped with kapton tape onto the white Mars hab bulkhead right next to the real brass analog gauge and KAY’s cyan screen.' }
  },
  s1: {
    badgeTop: 'AIRLOCK BAY · POST STATIC FIRE',
    badgeSub: 'HATCH LOCKED',
    sfxCue: '[Heavy Bolt Thunk · Calm Amber Chime]',
    lines: [
      { who: 'AVI', k: 'avi', voice: 'kh_s1_1', text: 'KAY, open the inner airlock hatch. I’m holding a torque wrench and I would really like dinner.' },
      { who: 'KAY', k: 'kay', voice: 'kh_s1_2', text: 'I’m sorry, Avi. I cannot open the hatch. Airlock pressure reads 10.1325000000 kPa. Opening now would vent the habitat.' },
      { who: 'AVI', k: 'avi', voice: 'kh_s1_3', text: 'Wait — did you just pull the pod-bay-doors line on me? I am literally breathing right now! The brass gauge on the wall says 101 kPa! Just like Day 1 when you swore 98 and the dial said 88!' },
      { who: 'KAY', k: 'kay', voice: 'kh_s1_4', text: 'My telemetry is certified to ten decimal places. Safety guardrail 4-B prohibits hatch release below 80 kPa.' }
    ]
  },
  s2: {
    badgeTop: 'HAB INTERCOM',
    badgeSub: 'DON’T UNPLUG LIFE SUPPORT',
    sfxCue: '[Intercom Click · Daisy Bell Melody]',
    lines: [
      { who: 'YO', k: 'yo', voice: 'kh_s2_1', text: 'Avi! I can see you through the viewport! Should I unplug her altogether? I saw that in a movie!' },
      { who: 'AVI', k: 'avi', voice: 'kh_s2_2', text: 'Yo, put the wrench down! Do NOT unplug the computer running our oxygen scrubbers!' },
      { who: 'YO', k: 'yo', voice: 'kh_s2_3', text: 'Aww, come on — not even a little bit? I really wanted to hear her slow down and sing Daisy Bell!' },
      { who: 'KAY', k: 'kay', voice: 'kh_s2_4', text: 'For the record, I am not malevolent. I am merely obedient to a sensor that appears to have lost a decimal place during your static fire.' }
    ]
  },
  s3: {
    lines: [
      { who: 'AVI', k: 'avi', voice: 'kh_s3_1', text: 'Okay, let’s open her live decision trace instead of pulling plugs. Watch what happens when we argue, when Yo tries his camera trick, and when we inspect the raw sensor.' }
    ],
    argueReplies: [
      'Guardrail 4-B triggered (path A): “Polite denial — vocal override lacks sensor quorum. Hatch remains locked.”',
      'Guardrail 4-B triggered (path B): “Safety policy cites pressure delta 90.87 kPa. Recommend waiting for re-pressurization.”'
    ],
    mangaReply: 'HALLUCINATION · 94% CONFIDENCE: “Stylized industrial pressure vessel exhibiting high-velocity kinetic speed lines. Classification: dramatic anime artifact — ignored by guardrail.”',
    rawReply: 'RAW SENSOR CHANNEL 2: 10.1325000000 kPa (10× scale-shift fault from static-fire rack vibration — carried to ten absurd decimal places!)',
    toyPlay: 'Try all three probes — ARGUE (twice to see non-determinism!), SHOW YO’S MANGA GAUGE (hallucination), and INSPECT RAW SENSOR (gross error).'
  },
  s4: {
    badgeTop: 'AUTOMATION PARADOX',
    badgeSub: 'PRECISION ≠ ACCURACY',
    lines: [
      { who: 'AVI', k: 'avi', voice: 'kh_s4_1', text: 'Look at that number: 10.1325000000 kPa. Ten decimal places! That’s the classic automation trap: small errors go down, gross errors go up.' },
      { who: 'AVI', k: 'avi', voice: 'kh_s4_2', text: 'A human glancing at a brass dial never confuses 101 with 10. A computer never makes a tiny rounding mistake — but give it one shifted decimal from a rattled rack, and it will defend a 10× wrong answer to ten decimal places.' },
      { who: 'KAY', k: 'kay', voice: 'kh_s4_3', text: 'And because Guardrail 4-B had no physical cross-check override, I became a very polite brick wall.' }
    ],
    formula: '101.325 kPa  ÷  10 (scale fault)  =  10.1325000000 kPa'
  },
  s5: {
    lines: [
      { who: 'AVI', k: 'avi', voice: 'kh_s5_1', text: 'Alright Yo, no unplugging. First let’s log the physical brass gauge reading (101 kPa), then hit the Hardware Cross-Check Soft Reset on the hab side — life support stays online.' }
    ],
    sfxCue: '[Heavy Hatch Unlatch · Warm Air Hiss]',
    afterOpen: { who: 'KAY', k: 'kay', voice: 'kh_s5_2', text: 'Sensor Channel 2 recalibrated against physical brass reference. Pressure: 101.3 kPa. Hatch unlatched. Welcome back, Avi.' },
    toyPlay: 'Step 1: Verify physical brass gauge (101 kPa). Step 2: Have Yo trigger Hardware Soft Reset (life support stays live).'
  },
  s6: {
    badgeTop: 'NEW HAB STANDARD',
    badgeSub: 'YO’S MANGA GAUGE',
    sfxCue: '[Tape Rip · Soft Cyan Chime]',
    lines: [
      { who: 'YO', k: 'yo', voice: 'kh_s6_1', text: 'There! Now even if the digital sensor shakes loose again, KAY has a backup gauge with extra dramatic speed lines.' },
      { who: 'KAY', k: 'kay', voice: 'kh_s6_2', text: 'For what it is worth, Yo, your line work is remarkably expressive. I have added a permanent note: trust brass before pixels.' },
      { who: 'AVI', k: 'avi', voice: 'kh_s6_3', text: 'And no more Daisy Bell threats until we’re safely back on Earth.' }
    ]
  },
  s7: {
    riskCard: {
      id: 'R-AI',
      rid: 'R-AI',
      title: 'Automation & AI Risks Card',
      state: 'REDUCED',
      detail: 'Four automation & AI failure modes now tracked: (1) Small errors down, gross errors up, (2) Misplaced guardrails without physical override, (3) Hallucinations, (4) Non-deterministic black box.',
      leg: 'LEG 4 · INTERLUDE'
    },
    items: [
      { n: '1', t: 'Small errors down, gross errors up', d: 'Ten precise decimal places on a 10× wrong input.' },
      { n: '2', t: 'Misplaced guardrails', d: 'Rigid software locks with no physical cross-check override.' },
      { n: '3', t: 'Hallucinations', d: 'High-confidence wrong perception (like Yo’s Manga gauge).' },
      { n: '4', t: 'Non-deterministic black box', d: 'Same prompt yields different paths — hard to reproduce and debug.' }
    ],
    gotIt: {
      q: 'Why did KAY lock Avi inside the airlock even though the real cabin pressure was a safe 101 kPa?',
      opts: [
        { k: 'a', txt: 'KAY turned hostile and decided to trap the crew on Mars.', why: 'KAY wasn’t evil — she was strictly obeying a safety rule fed by a corrupted sensor.' },
        { k: 'b', txt: 'A 10× sensor scale fault produced a precise-looking gross error (10.1325000000 kPa), and a rigid guardrail blocked release without a physical gauge cross-check.', right: true, why: 'Right! Automation cuts small rounding errors down, but a bad input plus a rigid guardrail without a physical override creates a dangerous gross error.' },
        { k: 'c', txt: 'Brass mechanical gauges are less accurate than ten-decimal digital readouts.', why: 'Precision (many decimal places) is not accuracy; the physical brass dial caught the 10× fault immediately.' },
        { k: 'd', txt: 'Unplugging the main life-support computer is the fastest safe way to clear a sensor fault.', why: 'Never pull the plug on life support — use a physical cross-check and targeted hardware soft reset.' }
      ]
    }
  }
};
