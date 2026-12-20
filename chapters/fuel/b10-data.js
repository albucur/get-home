/* GET HOME · Build 10 Data: Light the Fire (Leg 4 · Sol 140 Afternoon)
   Canon: Full Game Script Rev 2 (pp. 56-59; Build 1 Option C notes; Risk Card ledger R-01C).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B10 = {
  kicker: 'LEG 4',
  kickerSub: 'BUILD 10 · SOL 140 AFTERNOON',
  title: 'LIGHT THE FIRE',
  V: 'assets/audio/voice/',
  art: { img: 'assets/art/ascent/b10_test_stand.jpg',
    alt: 'Outdoor static-fire test stand on Mars in the afternoon: a steel truss tower holding the ascent engine with its polished bell nozzle pointing down over a flame trench, and the hab dome, solar panels and a small US flag in the distance.' },

  stage1: {
    badgeTop: 'STATIC-FIRE TEST STAND · SOL 140', badgeSub: '200 M FROM THE HAB · AFTERNOON',
    sfxCue: 'Afternoon wind across the test stand · fuel lines ticking as the tanks chill',
    lines: [
      { who: 'SCENE', cls: 'scene', text: 'Outdoor static-fire test stand, 200 meters from the hab. The methane/LOX bell nozzle gleams against red rock. Avi and KAY monitor from the hab console while Yo peers over the desk.' },
      { who: 'AVI', cls: '', voice: 'b10_s1_avi1.mp3', text: 'Fuel tanks are chilled, test stand is bolted down—time to light a real rocket engine! Wait: why does a rocket nozzle pinch narrow in the middle and flare wide at the bottom instead of just being a straight pipe?' }
    ],
    eurekaTop: 'EUREKA #4', eurekaSub: 'DE LAVAL NOZZLE & ROCKET THRUST',
    eureka: [
      { who: 'KAY', cls: 'kay', voice: 'b10_s1_kay1.mp3', text: 'Good eye. Hot gas inside the chamber is high-pressure and slow. Squeeze it through a narrow throat until it hits Mach 1—the speed of sound. Now, weirdly, what does supersonic gas do when the nozzle widens again?' },
      { who: 'AVI', cls: '', voice: 'b10_s1_avi2.mp3', text: 'Wait—subsonic gas speeds up when you squeeze it, like a garden hose. So once it hits Mach 1 at the throat, expanding into the bell lets it push outward and accelerate even FASTER—supersonic?!' },
      { who: 'KAY', cls: 'kay', voice: 'b10_s1_kay2.mp3', text: 'Exact! Thrust is mass flow rate times exhaust velocity.', formula: 'F = ṁ · v_e', after: 'Higher exhaust speed means more push for every single kilogram of methane you worked so hard to cook.' }
    ],
    pickerTitle: 'M11 PART & TOOL PICKER · KIT OUT THE TEST STAND',
    pickerAsk: 'Tap every part the engine test needs. Three are right; tap a picked part again to put it back.',
    /* SCRAMBLED: the three right parts sit at positions 2, 4 and 6 */
    picker: [
      { id: 'pipe', name: 'Straight-Pipe Exhaust', desc: 'Plain straight tube with no throat',
        why: 'A straight pipe never squeezes the gas to Mach 1, so it can’t accelerate the exhaust to supersonic speed. We need the pinched throat rings and the bell.' },
      { id: 'rings', name: 'Nozzle Throat Rings', desc: 'Replaceable rings that set the throat diameter', right: true,
        why: 'Right—the throat rings pinch the hot gas down to Mach 1 before the bell speeds it up.' },
      { id: 'torch', name: 'Open-Flame Hand Torch', desc: 'Handheld flame for lighting things',
        why: 'Nobody walks up to a live methane/LOX engine with a hand torch. The igniter coil lights it from the control console.' },
      { id: 'igniter', name: 'Igniter Coil', desc: 'Electric spark coil that lights the chamber', right: true,
        why: 'Right—the igniter coil fires the spark that lights the methane and oxygen in the chamber.' },
      { id: 'rope', name: 'Nylon Tie-Down Rope', desc: 'Soft rope from the cargo locker',
        why: 'Soft rope stretches and lets the stand sway with the engine rumble. The stand needs stiff steel bracing.' },
      { id: 'ibeam', name: 'I-Beam Bracing Struts', desc: 'Stiff steel struts for the test-stand frame', right: true,
        why: 'Right—I-beam bracing struts stiffen the test stand so the engine rumble can’t shake it apart.' }
    ],
    pickerDone: 'Test-stand kit ready: nozzle throat rings, igniter coil and I-beam bracing struts. Open the Engine Bench.'
  },

  stage2: {
    toyPlay: 'Toy 10A · Engine Bench: Nozzle Flow & Continuity. Adjust throat diameter and bell expansion ratio until the exhaust shock diamonds lock cleanly into green.',
    avi: { who: 'AVI', cls: '', voice: 'b10_s2_avi1.mp3', text: 'Whoa—look at the exhaust plume! Too narrow a bell and it’s under-expanded; dial it right to Mars’s thin ambient pressure and exhaust velocity spikes into the green!' }
  },

  stage3: {
    yo: { who: 'YO', cls: 'yo', voice: 'b10_s3_yo1.mp3', text: 'Hey Avi! Listen when I tap the engine strut with this wrench—*BONG-G-G!* Now what if the engine rumble hits that exact same note?!' },
    alarm: 'TEST STAND STRUCTURAL RESONANCE DETECTED: 42 Hz MOUNT VIBRATION AMPLIFYING!',
    lines: [
      { who: 'AVI', cls: '', voice: 'b10_s3_avi1.mp3', text: 'Whoa—the whole stand started shaking like a tuning fork! Just like pushing a kid on a swing at the exact right beat! Let me bolt a stiffening brace across the strut to shift its natural frequency away from 42 Hz...' },
      { who: 'AVI', cls: '', voice: 'b10_s3_avi2.mp3', text: 'Before we brace it, look at the test-stand frame flexing under thrust—let’s triangulate it into a truss! Boom: the tension struts glow steel-blue and the compression struts glow rust-orange!' },
      { who: 'KAY', cls: 'kay', voice: 'b10_s3_kay1.mp3', text: 'Now compare a flat bar, a round tube, and an I-beam—all using the exact same mass of steel.' },
      { who: 'AVI', cls: '', voice: 'b10_s3_avi3.mp3', text: 'Whoa—the flat bar bends like a ruler, while the I-beam barely twitches! Putting the steel away from the center bends way less for the exact same mass—and shifts the stand’s natural frequency clean off the 42 Hz engine rumble so resonance can’t shake it apart!' }
    ],
    statusGreen: 'RESONANCE DAMPED · NATURAL FREQUENCY SHIFTED TO 78 Hz · VIBRATION GREEN.'
  },

  stage4: {
    dad: { who: 'DAD MEMORY', cls: 'dad', voice: 'b10_s4_dad1.mp3', text: 'Dad pre-flighting his checklist: “Brief it before you fly it, {P}. Say the plan out loud. A hole in the plan is easier to hear than to discover later.”' },
    kay: { who: 'KAY', cls: 'kay', voice: 'b10_s4_kay1.mp3', text: 'Before we light live methane and liquid oxygen, remember the State Machine you built for storm power in Build 3? Same exact pattern keeps a test stand from turning into a firework.' },
    toyPlay: 'State-Machine Callback (Build 3 reuse): Avi wires the 6-state ignition sequence: SAFE → PURGE (nitrogen flush) → ARMED → IGNITE → FIRING → SHUTDOWN, with an automatic ABORT transition from any state if chamber pressure or vibration spikes.',
    avi: { who: 'AVI', cls: '', voice: 'b10_s4_avi2.mp3', text: 'Briefing it out loud: SAFE, purge leftover gas, ARM igniter, IGNITE, verify chamber pressure green before full FIRING, and auto-ABORT to SAFE if any sensor faults. Ready... 3, 2, 1—FIRE!' }
  },

  stage5: {
    sparkAlarm: 'HAB WIRING ALARM: STATIC SPARK DETECTED IN THE OXYGEN-RICH CABIN WIRING DURING IGNITION TELEMETRY PREP!',
    statusGreen: 'STATIC FIRE COMPLETE · 3.0 SEC FULL-COMBUSTION BURN · THRUST 100% NOMINAL · CLEAN SHUTDOWN.',
    after: [
      { who: 'AVI', cls: '', voice: 'b10_s5_avi1.mp3', text: 'WOOHOO!! Did you see that violet-blue methane flame?! We just built and fired a full-combustion rocket engine on Mars!!' }
    ],
    mom: { who: 'WHITE MESSAGE LAMP · MOM', cls: 'mom', voice: 'b10_s5_mom1.mp3', text: 'Mom’s warm voice chirps out of the speaker: “{P}, sweetie, remember to sort your darks from your lights before you run the laundry, and wipe down the counter.”' },
    tail: [
      { who: 'AVI', cls: '', voice: 'b10_s5_avi2.mp3', text: 'Come on, Mom!! I literally just built and fired a full-combustion rocket engine!' },
      { who: 'YO', cls: 'yo', voice: 'b10_s5_yo1.mp3', text: 'She’s right about the counter, though. There’s soot on it.' },
      { who: 'KAY', cls: 'kay', voice: 'b10_s5_kay1.mp3', text: 'I’d say the hab scheduler owes you an apology, Avi. Let’s pick our flight-chamber build before we tackle the fuel pumps.' }
    ]
  },

  stage6: {
    avi: { who: 'AVI', cls: '', voice: 'b10_s6_avi1.mp3', text: 'The aggressive high-pressure bell gives more thrust, but the throat runs hotter and logs a thermal-margin risk. The conservative medium-pressure chamber is heavier but gentler on the metal. Let’s weigh thrust against throat wear and lock it.' },
    options: [
      { k: 'A', name: 'Option A · Higher chamber pressure & aggressive bell', cost: 'More thrust · hotter throat wear',
        desc: 'Push the chamber pressure up and open the bell aggressively for more thrust, but the throat runs hotter and wears faster.',
        risk: { id: 'b10_throat', code: 'R-09', build: 10, title: 'Throat thermal margin', state: 'OPEN',
          detail: 'Higher chamber pressure and an aggressive bell give more thrust, but the throat runs hotter, so the margin before the throat metal overheats and wears is thin.' } },
      { k: 'B', name: 'Option B · Conservative medium-pressure chamber', cost: 'Heavier · gentler on metal',
        desc: 'A medium-pressure chamber keeps the throat cooler and gentler on the metal, at the cost of a heavier engine.',
        risk: { id: 'b10_opt_b', code: '', build: 10, title: 'Conservative medium-pressure chamber', state: 'DISCUSSED',
          detail: 'Discussed static trade-off: heavier, but gentler on the metal.' } },
      { k: 'C', name: 'Option C · Film-cooled injector ring', cost: 'Slightly more methane · keeps the throat cool',
        desc: 'A ring of injectors lays a cool film of methane along the throat wall. It uses slightly more methane, keeps the throat cool, and keeps the engine risk reduced.',
        risk: { id: 'b10_engine', code: '', build: 10, title: 'Engine risk', state: 'REDUCED',
          detail: 'Discussed static trade-off: uses slightly more methane, keeps the throat cool, and keeps the engine risk reduced.' } }
    ]
  },

  stage7: {
    introVoice: 'b10_s7_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at index 1 (position 2) */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'A straight pipe gives more thrust than a pinched throat because nothing blocks the gas.', why: 'Without the throat-to-bell De Laval shape, gas can’t accelerate cleanly past Mach 1.' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Nozzles accelerate exhaust past Mach 1 for maximum thrust, stiffening shifts resonance out of danger, and a state machine guards every ignition step.', why: 'Filed to Got It notes.' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Skip the nitrogen purge so the leftover fuel makes an extra-big surprise.', why: 'That surprise is called an unplanned rapid disassembly.' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Methane burns with a bright blue-violet flame.', why: 'Pretty for screenshots, not the propulsion or safety principle.' }
      ]
    },
    moreNotes: [
      { id: 'mn_res', concept: 'CONCEPT · STRUCTURAL RESONANCE',
        q: 'Why did adding a diagonal stiffening brace stop the 42 Hz engine vibration from shaking the test stand apart?',
        /* SCRAMBLED: right at index 3 (position 4) */
        opts: [
          { id: 'irrel', right: false, tag: 'NOT THIS ONE', text: 'It made the stand look cooler.', why: 'Aesthetics don’t damp 42 Hz vibrations.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'It turned off the engine’s vibration completely.', why: 'The engine still rumbles at 42 Hz; the stand just stopped amplifying it.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'It scared the sound waves away.', why: 'Sound waves are fearless.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'It raised the stand’s natural frequency far above 42 Hz so the engine stopped pushing it in rhythm.', why: 'Exact—break the frequency match and resonance collapses.' }
        ] },
      { id: 'mn_fsm', concept: 'CONCEPT · STATE-MACHINE SAFETY (BUILD 3 CALLBACK)',
        q: 'Why must every active state (PURGE, ARMED, IGNITE, FIRING) have a direct transition to ABORT?',
        /* SCRAMBLED: right at index 2 (position 3) */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'So the engine can jump straight from SAFE to FIRING faster.', why: 'Never skip PURGE and ARMED—safe order prevents explosions.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'So Yo has a big red button to press.', why: 'Keep Yo away from the red button.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'So any fault at any moment immediately drops the engine into a safe, unpowered shutdown state.', why: 'Same flight-software discipline from Build 3, now guarding live fire.' },
          { id: 'irrel', right: false, tag: 'NOT THIS ONE', text: 'Because state diagrams look nicer with extra arrows.', why: 'Every arrow is a safety exit.' }
        ] }
    ]
  },

  stage8: {
    laws: [
      { num: 'CODE LAW #18', name: 'Continuity in a Nozzle · Structural Truss & Beam Section', eqs: ['Mass flow = ρ · A · v'], tools: ['nozzle', 'trussbeam'], labels: { nozzle: 'NOZZLE CONTINUITY HOLO', trussbeam: 'TRUSS & BEAM HOLO' } },
      { num: 'CODE LAW #19', name: 'Resonance + Reused Build 3 Finite State Machine', eqs: ['f₀ = (1 / 2π) · √(k / m)', 'State + Trigger → Next State'], tools: ['resonance', 'fsm'], labels: { resonance: 'RESONANCE HOLO', fsm: 'STATE MACHINE HOLO' } }
    ]
  }
};
