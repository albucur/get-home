/* GET HOME · Build 11 Data: Feed the Beast (Leg 4 · Sol 168 Dusk → Sol 170 Solar Conjunction Blackout)
   Canon: Full Game Script Rev 2 (pp. 60-63). Block 2 = toys; Block 3 = story screens and dialogue.
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B11 = {
  kicker: 'LEG 4',
  kickerSub: 'BUILD 11 · SOL 168 DUSK',
  title: 'FEED THE BEAST',
  art: { img: 'assets/art/ascent/b11_feed_bench.jpg',
    alt: 'Propellant feed bench on Mars: a transparent test loop circulates chilled test fluid through a spinning turbopump impeller, with pressure gauges on the suction and discharge pipes.' },

  /* STEP 1 · opening */
  stage1: {
    badgeTop: 'PROPELLANT FEED BENCH · SOL 168',
    badgeSub: 'DUSK · TURBOPUMP TEST LOOP',
    sfxCue: 'Chilled test fluid gurgling through the transparent loop · turbopump whirring up',
    lines: [
      { who: 'SCENE', cls: 'scene', voice: 'b11_s1_scene.mp3', text: 'Propellant feed bench. Transparent test loop circulates chilled test fluid through a spinning turbopump impeller. Pressure gauges line the suction and discharge pipes.' },
      { who: 'YO', cls: 'yo', voice: 'b11_s1_yo1.mp3', text: 'Hey KAY—why do all our problems show up one neat build at a time?' },
      { who: 'KAY', cls: 'kay', voice: 'b11_s1_kay1.mp3', text: 'Because if three systems broke at once, your brother would uninstall me. Back to the pump, please—our engine needs forty kilograms of cryogenic propellant every second, and gravity alone won’t push it fast enough.' },
      /* DIALOGUE FIX (Gerry approved, Dec 20, 7:30 PM ET): the script's "ten times wider … lifts ten times the force" misstates the physics.
         Approved by Gerry (Dec 20, 7:30 PM ET). The formula is set on its own line per the formula rule. */
      { who: 'AVI', cls: '', voice: 'b11_s1_avi1.mp3', text: 'First, how do we hoist a 300-kilo engine onto the flight frame without our crater winch? Pascal hydraulic jack! Small piston A₁, big piston A₂ with ten times the area—pressure', formula: 'P = F/A', after: 'pushes equally everywhere in the sealed fluid so my hand pump lifts ten times the force cleanly onto the mount!' }
    ]
  },

  /* STEP 2 · Toy 11A */
  stage2: {
    toyPlay: 'Push the small piston with the hand pump. Watch the fluid pressure read the same on both gauges, and watch the big piston lift the engine block a shorter stroke in return for more force.',
    statusGreen: ['PASCAL HYDRAULIC JACK LOCKED', 'ENGINE MOUNTED ON FLIGHT FRAME', 'MOVING TO PROPELLANT FEED.'],
    statusGreenVoice: 'b11_s3_green.mp3'
  },

  /* STEP 3 · spin it faster: Yo’s 110% beat, cavitation alarm, KAY’s explanation */
  stage3: {
    badgeTop: 'PROPELLANT FEED BENCH · SOL 168',
    badgeSub: 'TURBOPUMP · SUCTION & DISCHARGE GAUGES',
    sfxCue: '*CRACKLE-PING-PING!* bubbles bursting on the spinning impeller blades · cavitation alarm beeping',
    lines: [
      { who: 'AVI', cls: '', voice: 'b11_s3_avi1.mp3', text: 'Now for the turbopump—just spin it faster! Let me crank RPM up to 100%...' },
      { who: 'YO', cls: 'yo', voice: 'b11_s3_yo1.mp3', text: 'Ooh! Crank it to 110%!! Look at all those cool sparkling bubbles forming on the spinning blades!! *CRACKLE-PING-PING!*' }
    ],
    alarmVoice: 'b11_s3_alarm.mp3',
    alarm: 'CAVITATION DETECTED ON PUMP IMPELLER! SUCTION PRESSURE DROPPED BELOW VAPOR PRESSURE! BLADE EROSION IMMINENT!',
    after: [
      { who: 'AVI', cls: '', voice: 'b11_s3_avi2.mp3', text: 'Whoa—whoa, throttling back! Why did boiling bubbles just form inside a FREEZING COLD liquid?!' },
      { who: 'KAY', cls: 'kay', voice: 'b11_s3_kay1.mp3', text: 'Because boiling depends on pressure, not just temperature! When a fast impeller sucks liquid through a skinny, high-friction pipe, inlet pressure drops below the liquid’s vapor pressure—so it flashes into vapor bubbles, and a millisecond later those bubbles collapse like tiny supersonic hammers, chewing pits straight into titanium!' }
    ]
  },

  /* STEP 4 · M11 picker + Toy 11B pump loop */
  stage4: {
    toyPlay: 'Crank the pump RPM or lower the inlet pressure until vapor bubbles form and burst against the spinning impeller. Then widen the suction pipe and raise the tank head until the bubbles clear.',
    pickerTitle: 'M11 PART & TOOL PICKER · FIX THE FEED',
    pickerAsk: 'Tap every part the cavitation fix needs. Three are right; tap a picked part again to put it back.',
    /* SCRAMBLED: the three right parts sit at positions 2, 4 and 6 */
    picker: [
      { id: 'narrow', name: 'Narrow Suction Pipe', desc: 'Skinny pipe from the tank to the pump',
        why: 'A skinny pipe speeds the liquid up, and the friction drop grows fast, so the inlet pressure falls below vapor pressure even sooner.' },
      { id: 'seals', name: 'Pascal Jack Seals', desc: 'Seals that keep the jack’s hydraulic fluid in', right: true,
        why: 'Right—the jack seals keep the sealed fluid from leaking, so the pressure stays the same everywhere in the jack.' },
      { id: 'bypass', name: 'Pressure-Regulator Bypass Valve', desc: 'Extra valve in the test loop',
        why: 'An extra valve is one more link in the feed line, and it does nothing to raise the pump’s inlet pressure.' },
      { id: 'wide', name: 'Wide Suction Pipe', desc: 'Low-friction pipe from the tank to the pump', right: true,
        why: 'Right—a wider pipe slows the liquid down and slashes the friction drop, so the inlet pressure stays higher.' },
      { id: 'torch', name: 'Open-Flame Hand Torch', desc: 'Handheld flame for heating parts',
        why: 'An open flame next to chilled propellant is no help. Cavitation is fixed with pressure, not heat.' },
      { id: 'inducer', name: 'Slow-Entry Inducer', desc: 'Gentle blade that ramps pressure up ahead of the impeller', right: true,
        why: 'Right—the inducer ramps the pressure up smoothly before the liquid reaches the impeller.' }
    ],
    pickerDone: 'Feed fix parts ready: Pascal jack seals, wide suction pipe and slow-entry inducer. Open the Propellant Feed & Cavitation Flow Toy.',
    pickerPlay: 'Widen the suction pipe to slash friction loss, raise the tank head pressure with helium/ullage gas, and add the slow-entry inducer blade.'
  },

  /* STEP 5 · cavitation eliminated (gauge line + STATUS GREEN)
     STEP 6 · Toy 11B series chain: bypass valve beat, Musk Step 4, series reliability dialogue */
  stage5: {
    gauge: 'Look at that suction gauge climb! Wider pipe cuts friction drop, gentle tank pressurization gives the pump positive inlet head (NPSH), and the inducer ramps pressure smoothly—zero sparkling bubbles, flow rate solid green!',
    statusGreen: ['CAVITATION ELIMINATED', 'SUCTION HEAD GREEN', 'FULL 40 KG/S PROPELLANT FLOW ACHIEVED.'],
    gaugeVoice: 'b11_s5_avi1.mp3', statusGreenVoice: 'b11_s5_green.mp3'
  },
  stage6: {
    toyPlay: 'Multiply the component reliabilities in series. Then delete the unneeded bypass valve and watch the failure chance drop.',
    bypass: [
      { who: 'AVI', cls: '', voice: 'b11_s5_avi2.mp3', text: 'Wait—I just spent six hours speeding up the test loop on this extra pressure-regulator bypass valve... and looking at the schematic, we do not even need the bypass valve!' },
      { who: 'KAY', cls: 'kay', voice: 'b11_s5_kay1.mp3', text: 'Step four of design review: accelerate cycle time—but ONLY after you question, delete, and simplify. Never speed up a test for a part you should have thrown away.' }
    ],
    muskTop: 'MUSK STEP 4 UNLOCKED', muskSub: 'ACCELERATE CYCLE TIME.', muskVoice: 'b11_s6_musk.mp3',
    series: [
      { who: 'KAY', cls: 'kay', voice: 'b11_s6_kay1.mp3', text: 'Now count the parts in your propellant feed line: valve, filter, inducer, pump, seal, injector. All in series. If each part is ninety-five percent reliable, multiply six ninety-fives together. What is left?' },
      { who: 'AVI', cls: '', voice: 'b11_s6_avi1.mp3', text: 'Point nine five to the sixth... only seventy-three percent! That is a twenty-seven percent chance the whole feed dies!', formula: '0.95⁶ ≈ 73%' },
      { who: 'KAY', cls: 'kay', voice: 'b11_s6_kay2.mp3', text: 'In parallel, reliability multiplies safety. In series, every single link steals reliability. Invert it to see the failure chance. Adding spares or simplifying the chain reduces that card right now.' }
    ]
  },

  /* STEP 7 · blackout */
  stage7: {
    badgeTop: 'PROPELLANT FEED BENCH · SOL 170',
    badgeSub: 'SOLAR CONJUNCTION · EARTH COMMS OFFLINE',
    sfxCue: 'Radio static hiss fading to silence · conjunction alarm tone',
    alarmVoice: 'b11_s7_alarm.mp3', kayVoice: 'b11_s7_kay1.mp3', aviVoice: 'b11_s7_avi1.mp3',
    alarm: 'SOLAR CONJUNCTION ENTERED (SOL 170) · SUN-MARS-EARTH ALIGNMENT COMPLETE · EARTH COMMUNICATIONS OFFLINE FOR 14 SOLS!',
    /* KAY’s list follows the Risk Card ledger per Gerry (Dec 20, 6:17 PM ET): “throat thermal margin” replaces the script’s “boil-off drift”. */
    kay: 'Two full weeks with zero Earth, Avi—and Hermes is scheduled to touch down right in the middle of it. Also, check the Risk Log: any unmitigated OPEN cards from earlier builds (single-string scrubber, dust-dependent power, hot catalyst wear, throat thermal margin) just escalated to WORSE (Deeper Amber) under blackout stress!',
    avi: 'Two weeks completely on our own. Good thing we built a series-reliability checklist and didn’t leave everything riding on Earth holding our hand.'
  },
  /* STEP 8 · trade-off (script p. 61). Option order A, B, C as the script lists them. */
  stage8: {
    badgeTop: 'PROPELLANT FEED SYSTEM', badgeSub: 'CHOOSE THE FEED TRADE-OFF',
    /* v16.1: KAY presents the feed-system choice (approved by Gerry, Dec 20, 2026) */
    kay: { who: 'KAY', cls: 'kay', voice: 'b11_s8_kay1.mp3', text: 'Here’s the feed-system choice. Option A is the gas-generator turbopump: high performance, but a complex series chain. Option B is the simpler electric-battery pump: fewer moving parts, but heavier battery launch mass. Option C is the high-pressure blowdown tank: the simplest chain, but with thick, heavy tanks.' },
    avi: { who: 'AVI', cls: '', voice: 'b11_s8_avi1.mp3', text: 'The gas-generator turbopump is powerful, but every extra link in its series chain steals reliability. The simpler electric-battery pump has fewer moving parts, though its batteries add launch mass. Let’s count the links before we lock it.' },
    options: [
      { k: 'A', name: 'Option A · Gas-generator turbopump', cost: 'High performance · complex series chain',
        desc: 'A gas-generator turbopump gives high performance, but its complex series chain adds links that can each fail.',
        risk: { id: 'b11_pump_chain', code: 'R-10', build: 11, title: 'Complex pump series chain', state: 'OPEN',
          detail: 'The gas-generator turbopump is high performance, but every extra link in its series chain steals reliability. Deleting unnecessary bypass valves or salvaging Hermes lander spares can reduce it.' } },
      { k: 'B', name: 'Option B · Simpler electric-battery pump', cost: 'Fewer moving parts · heavier battery launch mass',
        desc: 'An electric-battery pump has fewer moving parts, though its batteries add launch mass. It keeps the feed risk reduced.',
        risk: { id: 'b11_feed', code: '', build: 11, title: 'Feed risk', state: 'REDUCED',
          detail: 'The simpler electric-battery pump has fewer moving parts, though its batteries add launch mass. It keeps the feed risk reduced.' } },
      { k: 'C', name: 'Option C · High-pressure blowdown tank', cost: 'Simplest chain · thick heavy tanks',
        desc: 'A high-pressure blowdown tank pushes propellant with tank pressure alone. It is the simplest chain, but needs thick, heavy tanks.',
        risk: { id: 'b11_opt_c', code: '', build: 11, title: 'High-pressure blowdown tank', state: 'DISCUSSED',
          detail: 'Discussed static trade-off: simplest chain, thick heavy tanks.' } }
    ]
  },
  /* Blackout escalation (Gerry, Dec 20, 6:17 PM ET: follow the Risk Card ledger). */
  blackout: {
    worse: {
      r02: 'With no backup scrubber and Earth offline for 14 sols, a single scrubber fault during the blackout would stop the air loop with nobody on Earth to help.',
      r03: 'Dust-dependent solar power has no Earth to call on during the 14-sol blackout, and Hermes lands in the middle of it.',
      r06: 'The hot MOXIE catalyst keeps wearing, and with Earth offline for 14 sols there is no outside help if its output falls.'
    },
    r09reduced: 'Stable feed pressure in Build 11 kept the throat thermal margin from compounding, so the card is reduced.',
    r09worse: 'The feed did not stay cavitation-free, so unstable feed pressure let the thin throat thermal margin compound under blackout stress.'
  },
/* STEP 9 · Got It quiz + optional More for my notes (script pp. 62-63, exact text) */
  stage9: {
    introVoice: 'b11_s9_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at index 2 (position 3) */
      opts: [
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Titanium is lighter than steel.', why: 'KAY: “True, and helpful for mass, but even titanium gets chewed up by cavitation hammers.”' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Add soap so the bubbles are softer.', why: 'KAY: “Foaming rocket fuel is a brand-new way to fail.”' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Keep inlet pressure above vapor pressure with wide low-friction pipes and positive tank head so pumps never cavitate.', why: 'Filed to Got It notes.' },
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Cold cryogenic liquids can never boil inside a pump.', why: 'KAY: “Any liquid boils if local suction pressure drops below its vapor pressure—even at −183 °C.”' }
      ]
    },
    moreNotes: [
      { id: 'mn_cav', concept: 'CONCEPT · CAVITATION PHYSICS',
        q: 'What actually damages pump blades during cavitation?',
        /* SCRAMBLED: right answer at index 3 (position 4) */
        opts: [
          { id: 'irrel', right: false, tag: 'NOT THIS ONE', text: 'The bubbles tickle the bearings.', why: 'Way less friendly than tickling.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'The liquid freezes solid inside the pipe.', why: 'Cavitation is low-pressure boiling, not freezing.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Martian dust sneaking into the pump.', why: 'Sealed tank—those pits are pure collapsing vapor.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Vapor bubbles collapsing violently as pressure rises again, hammering tiny pits into the metal.', why: 'Exact—micro-shockwaves chewing straight through the impeller.' }
        ] },
      { id: 'mn_pipe', concept: 'CONCEPT · PIPE FRICTION & SUCTION HEAD',
        q: 'Why does widening the suction pipe from the tank to the pump help prevent cavitation?',
        /* SCRAMBLED: right answer at index 1 (position 2) */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Wider pipes make the pump spin slower automatically.', why: 'You still control RPM; the wider pipe delivers higher inlet pressure.' },
          { id: 'right', right: true, tag: 'RIGHT', text: 'Lower fluid speed in a wider pipe cuts friction pressure drop, keeping inlet pressure safely above vapor pressure.', why: 'Clean fluid mechanics!' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Because bubbles don\'t fit through wide pipes.', why: 'Actually bubbles form when pressure drops, regardless of width.' },
          { id: 'irrel', right: false, tag: 'NOT THIS ONE', text: 'Wider pipes look stronger.', why: 'It\'s pressure drop, not looks.' }
        ] }
    ]
  },

  /* STEP 10 · wrap + Code Laws #20, #21, #22 (script p. 62, Code / Law Sim) */
  stage10: {
    laws: [
      { num: 'CODE LAW #20', name: 'Pascal\'s Law', eqs: ['P = F₁ / A₁ = F₂ / A₂', 'Force_out = Force_in × (D₂ / D₁)²'], tools: ['pascal'], labels: { pascal: 'PASCAL JACK HOLO' } },
      { num: 'CODE LAW #21', name: 'Pressure Head & Bernoulli', eqs: ['Speed up → Pressure down → Cavitation below vapor pressure'], tools: ['bernoulli'], labels: { bernoulli: 'PRESSURE HEAD & CAVITATION HOLO' } },
      { num: 'CODE LAW #22', name: 'Series Reliability', eqs: ['R_total = R₁ × R₂ × ... × Rₙ', 'Fail = 1 − R_total'], tools: ['series'], labels: { series: 'SERIES RELIABILITY HOLO' } }
    ]
  }
};
