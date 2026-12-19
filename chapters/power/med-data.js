/* GET HOME · Medical Interlude (MED · Sol 17 Morning · 7-Step Structured Diagnosis)
   Canon: Full Game Script Rev 2 (pp. 31-33).
   Uses Yo (never Yohan) across all player-facing text. All quiz options scrambled (right answer never first). */
window.GH_MED = {
  id: 'med',
  kicker: 'LEG 2 · MEDICAL INTERLUDE',
  title: 'MED · 7-STEP DIAGNOSIS',
  stages: ['galley', 'board', 'quiz', 'wrap'],
  titles: [
    'Sol 17 Morning · Hab Galley',
    '7-Step Structured Diagnosis Board',
    'Got It · Structured Thinking',
    'Medical Interlude Complete'
  ],
  stage1: {
    art: {
      img: 'assets/art/power/med_yo_galley.jpg',
      alt: 'Yo wrapped in his oversized navy-and-rust hoodie at the hab galley table with slightly pink cheeks, Avi checking his temperature beside the open hab medical kit.',
      badgeTop: 'SOL 17 · MORNING',
      badgeSub: 'HAB GALLEY · MEDICAL KIT ON BENCH'
    },
    sfxCue: 'Soft steady medical monitor pulse · quiet hab ventilation hum',
    lines: [
      { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/med_s1_yo1.mp3',
        text: 'Avi… my forehead feels like the heater bay, and my tummy is making weird whale noises.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/med_s1_avi1.mp3',
        text: 'Whoa, hey—let’s check your temperature. KAY, the Surgeon is still in safe-hold, right? I’m not a doctor!' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/med_s1_kay1.mp3',
        text: 'Breathe, Avi. The Surgeon stays sedated, and this is NOT an emergency—Yo’s pulse and blood oxygen are ninety-nine percent green. Temperature is 38.3 °C: a mild fever. You don’t need to panic; you need to think structurally.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/med_s1_avi2.mp3',
        text: 'Structurally… wait. Pop open the Seven Steps tool! Can we actually run the same seven engineering steps on a sick nine-year-old?' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/med_s1_kay2.mp3',
        text: 'Watch how clean it is. Step 1: Define the problem accurately—mild fever, mild stomach rumble, alert and talking, vitals green. Not a crisis.' },
      { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/med_s1_yo2.mp3',
        text: 'Do I have Martian space-lizard flu? Can I keep my hockey stick if I turn green?' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/med_s1_kay3.mp3',
        text: 'Zero percent chance of space-lizard flu, buddy. Step 2, Avi: Gather facts before guessing. Timeline, environment, and what went into his mouth.' }
    ]
  },
  stage2: {
    steps: [
      '1. Define',
      '2. Gather',
      '3. Hypothesize',
      '4. Eliminate',
      '5. Protocol',
      '6. Verify 2h',
      '7. Debrief'
    ],
    pins: [
      { id: 'co2', target: 'A', label: 'CO₂ 0.5 kPa · O₂ Green', detail: 'Cabin air is 0.5 kPa CO₂, green. Water filter tested clean yesterday.' },
      { id: 'temp', target: 'B', label: 'Cabin 21 °C · Toes Warm', detail: 'Cabin stayed 21 °C all night and Yo’s toes are warm—not hypothermia.' },
      { id: 'bag', target: 'C', label: 'Sample-Bag Smudge', detail: 'Tiny tooth marks and harmless dusty ice residue on the airlock sample bag—zero toxic lab reagents.' },
      { id: 'vitals', target: 'D', label: 'Vitals 99% · 38.3 °C', detail: 'Pulse and blood oxygen 99% green, alert and cracking jokes—safe for pediatric protocol.' }
    ],
    hyps: [
      { id: 'A', title: '(A) Bad Cabin Air', desc: 'CO₂ spike or O₂ drop in hab air', action: 'ELIMINATED',
        fb: 'Cabin CO₂ (0.5 kPa) and O₂ are green—(A) is out!' },
      { id: 'B', title: '(B) Hypothermia', desc: 'Chilled from last night’s freeze', action: 'ELIMINATED',
        fb: 'Cabin stayed 21 °C all night and his toes are warm—(B) is out!' },
      { id: 'C', title: '(C) Dusty Frost Tummy Bug', desc: 'Mild gut irritation from sample-bag frost', action: 'CONFIRMED',
        fb: 'Tiny tooth marks on the airlock sample bag, zero toxic lab reagents—just dusty ice and a mild tummy bug!' },
      { id: 'D', title: '(D) Ordinary Viral Bug', desc: 'Mild non-emergency fever', action: 'MONITORED',
        fb: 'Vitals 99% green and alert—treated safely with the Surgeon’s locked pediatric protocol.' }
    ],
    weights: [
      { kg: 20, dose: '200 mg', ok: false, note: 'Too low for a nine-year-old—check Yo’s actual med-chart weight (28 kg).' },
      { kg: 28, dose: '280 mg', ok: true,  note: 'Exact match: 10 mg/kg × 28 kg = 280 mg measured pediatric dose.' },
      { kg: 45, dose: '450 mg', ok: false, note: 'Too high—that’s a teen weight! Never guess a pediatric dose.' }
    ],
    voices: {
      yoConfess: 'assets/audio/voice/med_s2_yo1.mp3',
      kayProto:  'assets/audio/voice/med_s2_kay1.mp3',
      yoFixed:   'assets/audio/voice/med_s2_yo2.mp3',
      kaySecret: 'assets/audio/voice/med_s2_kay2.mp3'
    },
    yoConfess: '…Maybe I licked the frost off that outside sample bag by the airlock to see if Mars snow tastes like blue-raspberry snow cones. It tasted like rusty chalk.',
    kayProto: 'Good check—not poison, just dusty ice and a mild tummy bug. Step 5: Pick the safe intervention from the Surgeon’s locked pediatric protocol: hydration electrolytes, cool cloth, quiet rest, and one measured fever-reducer dose by body weight. Never guess a dose.',
    statusGreen: 'YO TEMP: 37.2 °C (NORMAL) · HYDRATION GREEN · WHALE NOISES RESOLVED.',
    yoFixed: 'I’m fixed! Can we make pancakes now? And I promise not to lick Mars anymore unless it’s actually blue raspberry.',
    aviDebrief: 'Sample bags go on the top shelf—poka-yoke for nine-year-olds. Crazy… the exact same seven steps that fix a leaking hull or a lying thermostat just kept me calm and solved a medical problem.',
    kaySecret: 'That’s the secret, Avi. Engineering isn’t about metal. It’s about how you think when you don’t know the answer yet.'
  },
  stage3: {
    prompt: 'KAY: “So, what goes in your Got It notes?”',
    /* Scrambled: correct answer is id:'right' at index 2 (NOT index 0) */
    options: [
      { id: 'irrel', tag: 'TRUE BUT IRRELEVANT',
        text: 'Normal human body temperature is around 37 °C.',
        exp: 'KAY: “Useful medical fact, but the bigger takeaway is the 7-step method you used to stay calm and diagnose.”' },
      { id: 'goofy', tag: 'DRY GOOFY',
        text: 'Mars frost is probably blue-raspberry flavored if you lick a bigger bag.',
        exp: 'KAY: “Yo already ran that experiment. Hard pass.”' },
      { id: 'right', tag: 'RIGHT PRINCIPLE', right: true,
        text: 'Structured thinking—gather facts, test hypotheses, eliminate causes, verify the fix—works on any problem, not just machines.',
        exp: 'Filed to Got It notes! The exact same seven steps work on hardware and humans alike.' },
      { id: 'close', tag: 'CLOSE BUT NO CIGAR',
        text: 'If someone gets a mild fever, immediately guess the scariest cause first.',
        exp: 'KAY: “Jumping to the scariest guess causes panic; check vitals and test evidence calmly.”' }
    ],
    more: [
      {
        concept: 'Concept · Structured Elimination (Step 4)',
        q: 'Why did Avi check the cabin CO₂ and temperature logs before deciding what caused Yo’s fever?',
        /* Scrambled: right answer at index 1 */
        options: [
          { id: 'close', text: 'Because CO₂ always causes blue-raspberry cravings.', exp: 'Not even a little bit.' },
          { id: 'right', right: true, text: 'To rule out shared habitat hazards using real measurements instead of guessing.', exp: 'Clean diagnostic discipline—eliminate fast with hard data.' },
          { id: 'goofy', text: 'To stall until Yo forgot he was sick.', exp: 'Stalling isn’t a medical protocol.' },
          { id: 'irrel', text: 'Because Avi likes looking at graphs.', exp: 'Graphs are nice, ruling out hab failures is smarter.' }
        ]
      }
    ]
  }
};
