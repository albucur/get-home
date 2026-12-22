/* GET HOME · Leg 3 Interlude: The Human Factor (#/hf/1..7), between Build 7 and Build 8.
   Zero banned words. All formulas/rules on dedicated lines. Got It options scrambled (correct answer at index 2). */
window.GH_HF = {
  kicker: 'LEG 3 · INTERLUDE',
  kickerSub: 'HUMAN FACTORS',
  title: 'The Human Factor',
  total: 7,
  art: {
    open: { img: 'assets/art/fuel/hf_opening.jpg', alt: 'Late night in the Mars hab engineering bay: tired Avi hunched over the fuel-transfer console beside a blinking yellow latch light while Yo peeks in from the doorway.' },
    nearmiss: { img: 'assets/art/fuel/hf_nearmiss.jpg', alt: 'Near-miss at the fuel console: Avi stares intently into the blinking amber latch housing while Yo points urgently up at the tank pressure gauge pegged deep in the red zone.' },
    check: { img: 'assets/art/fuel/hf_checklist.jpg', alt: 'Avi and Yo smiling side by side at the engineering console, Yo holding a laminated Fuel Transfer Checklist while Avi presses a green nominal switch beside KAY’s cyan display.' }
  },
  s1: {
    badgeTop: 'SOL 106 · 23:40',
    badgeSub: 'ROUTINE FUEL TRANSFER',
    sfxCue: '[Low Pump Hum · Slow Yellow Blink]',
    lines: [
      { who: 'KAY', k: 'kay', voice: 'hf_s1_1', text: 'Sol 106, 23:40. You have logged four hours of sleep across the last two sols. Recommend deferring the methane transfer until morning.' },
      { who: 'AVI', k: 'avi', voice: 'hf_s1_2', text: 'It’s a five-minute routine transfer, KAY. We’ve done it ten times. If I knock it out before the night cold soak, we save two hours tomorrow.' },
      { who: 'KAY', k: 'kay', voice: 'hf_s1_3', text: 'And the pre-transfer checklist?' },
      { who: 'AVI', k: 'avi', voice: 'hf_s1_4', text: 'I know it by heart. Flow on, valve open, watch the sunset clock. Easy.' }
    ]
  },
  s2: {
    lines: [
      { who: 'KAY', k: 'kay', voice: 'hf_s2_1', text: 'Latch light on Panel B is blinking yellow again. Comms ping incoming. Sunset clock running.' }
    ],
    toyPlay: 'Tap SILENCE YELLOW LIGHT as it blinks and keep the sunset clock from expiring. Watch what happens to your field of view — and to Tank Pressure.'
  },
  s3: {
    badgeTop: 'NEAR-MISS',
    badgeSub: 'PRESSURE IN THE RED',
    sfxCue: '[Sharp Valve Hiss]',
    yoLine: { who: 'YO', k: 'yo', voice: 'hf_s3_1', text: 'Avi… why is that needle all the way in the red?' },
    afterVent: [
      { who: 'AVI', k: 'avi', voice: 'hf_s3_2', text: 'Whoa — venting! Valve closed! Tank dropping back to green. How long was that climbing?' },
      { who: 'KAY', k: 'kay', voice: 'hf_s3_3', text: 'Forty-two seconds. Your gaze never left the yellow latch housing.' },
      { who: 'AVI', k: 'avi', voice: 'hf_s3_4', text: 'Okay, yeah. The brilliant engineer who just built a methane plant almost over-pressurized a tank because I was mad at a blinking LED. Thanks, Yo.' }
    ]
  },
  s4: {
    badgeTop: 'AVI’S OWN LOGS',
    badgeSub: 'THE PATTERN',
    lines: [
      { who: 'KAY', k: 'kay', voice: 'hf_s4_1', text: 'This did not start tonight. May I read three entries from your own notes?' },
      { who: 'AVI', k: 'avi', voice: 'hf_s4_2', text: 'Oh no. When you ask politely, it’s never good.' }
    ],
    cards: [
      { tag: 'BUILD 3 · KEEP THE LIGHTS ON', text: '4 hours sleep. Panel latch light flickered yellow after the storm. Tapped housing, cleared it, didn’t log it — “just a moody LED.”' },
      { tag: 'BUILD 5 · PHONE HOME', text: 'Skipped the full check to beat the dish window. Held fine. KAY noted sleep debt was “statistically interesting.”' },
      { tag: 'BUILD 7 · FUEL FACTORY', text: 'Valve 3 sticks halfway; ran it past the beep and tapped the housing. Yo asked why the yellow light always blinks; joked it’s a nightlight.' }
    ],
    close: { who: 'KAY', k: 'kay', voice: 'hf_s4_3', text: 'Engineers call that Normalization of Deviance. When a shortcut works three times, the brain stops treating it as a warning and starts treating it as normal.' }
  },
  s5: {
    lines: [
      { who: 'AVI', k: 'avi', voice: 'hf_s5_1', text: 'So it wasn’t one big mistake. It was four small holes lining up at the exact same second.' }
    ],
    slices: [
      { id: 'fatigue', name: 'Fatigue & Task Saturation', fix: 'Rest & Rotate', desc: '4h sleep + juggling comms, timer, and a faulty lamp.' },
      { id: 'norm', name: 'Normalization of Deviance', fix: 'Log & Fix Faults', desc: 'Treating a blinking yellow latch as “just a moody LED.”' },
      { id: 'gti', name: 'Get-There-Itis', fix: 'Buffer Sunset Window', desc: 'Rushing a “routine” job to beat the clock.' },
      { id: 'check', name: 'Skipped Checklist', fix: 'Challenge & Response', desc: 'Flying by memory instead of reading each item aloud.' }
    ],
    toyPlay: 'Toggle countermeasures to shift the Swiss Cheese slices until every hole is misaligned and the red hazard beam is blocked.'
  },
  s6: {
    badgeTop: 'CREW RESOURCE MANAGEMENT',
    badgeSub: 'TWO BRAINS ON DECK',
    sfxCue: '[Laminated Card Click · Steady Green Chime]',
    lines: [
      { who: 'AVI', k: 'avi', voice: 'hf_s6_1', text: 'New rule on this base. Two brains on deck. Challenge and response. You read the card, I touch the switch, and if you see something weird, you say something — loud.' },
      { who: 'YO', k: 'yo', voice: 'hf_s6_2', text: 'Even if you’re in the middle of something super smart?' },
      { who: 'AVI', k: 'avi', voice: 'hf_s6_3', text: 'Especially then. Pilots call it Crew Resource Management: use all available resources. You’re not a passenger, Yo — you’re my second pair of eyes.' },
      { who: 'KAY', k: 'kay', voice: 'hf_s6_4', text: 'Checklist item one: Latch Panel B repaired and logged. Tank pressure: nominal green.' }
    ],
    checklist: [
      { call: '1. Latch Panel B', resp: 'Repaired, logged, green' },
      { call: '2. Relief Valve 3', resp: 'Tested full stroke, clear' },
      { call: '3. Tank Pressure Gauge', resp: 'Nominal green, both eyes' },
      { call: '4. Second Pair of Eyes', resp: 'Yo on deck — speak up anytime' }
    ]
  },
  s7: {
    riskCard: {
      id: 'R-HF',
      rid: 'R-HF',
      title: 'Human Factors Risk Card',
      state: 'REDUCED',
      detail: 'Four cockpit & engineering traps now tracked on every run: (1) Fatigue & Task Saturation, (2) Normalization of Deviance, (3) Tunnel Vision & Get-There-Itis, (4) Checklist Discipline & CRM — Use all available resources.',
      leg: 'LEG 3 · INTERLUDE'
    },
    items: [
      { n: '1', t: 'Fatigue & Task Saturation', d: 'Tired brains drop peripheral scans first.' },
      { n: '2', t: 'Normalization of Deviance', d: 'A shortcut that worked twice is still a broken barrier.' },
      { n: '3', t: 'Tunnel Vision & Get-There-Itis', d: 'Rushing a “routine” task locks your eyes onto one annoyance.' },
      { n: '4', t: 'Checklist Discipline & CRM', d: 'Use all available resources — challenge-and-response, two brains on deck.' }
    ],
    gotIt: {
      q: 'What is the core principle of Crew Resource Management (CRM) that saved the tank tonight?',
      opts: [
        { k: 'a', txt: 'Work faster on routine tasks so you finish before getting tired.', why: 'Rushing routine work is Get-There-Itis — it narrows your scan instead of protecting you.' },
        { k: 'b', txt: 'Silence minor yellow warnings quickly so they do not distract the operator.', why: 'Silencing unlogged warnings feeds Normalization of Deviance and tunnel vision.' },
        { k: 'c', txt: 'Use all available resources — checklists, instruments, and every teammate on deck speaking up.', right: true, why: 'Right! CRM means using all available resources — including Yo’s fresh eyes and a spoken checklist — to break the chain before holes align.' },
        { k: 'd', txt: 'Memorize checklists so experienced engineers never need to read them aloud.', why: 'Memory drops steps under fatigue; a read-aloud challenge-and-response catches what memory skips.' }
      ]
    }
  }
};
