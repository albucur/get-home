/* GET HOME · BUILD 3: KEEP THE LIGHTS ON (Leg 2 · Power, Heat, Health & Comms)
   Canon source: Full Game Script (Full Update · Rev 2), pp. 24-27.
   Standing rules honored:
   - Character name: always "Yo" (never "Yohan") in all player-facing text.
   - Banned words: zero "lesson", "lecture", "module", "class", "homework".
   - Formulas: every formula on its own dedicated line; substitutions & prose below.
   - Answer order: all quiz/picker options scrambled so the right answer is never in position 1.
   - TTS: on-screen SFX/stage cues remain visible for muted play; voice lines omit SFX cues. */
window.GH_B3 = {
  buildNum: 3,
  kickerTop: 'LEG 2 · POWER & COMMS',
  kickerSub: 'BUILD 3 · KEEP THE LIGHTS ON',
  kicker: 'LEG 2 · BUILD 3 · KEEP THE LIGHTS ON',
  timeline: 'Sol 5 · Dusk → Sol 15 · Storm',

  /* Voice clip map: id -> { who, text } (SFX/stage directions stripped for TTS!) */
  voices: {
    b3_s1_alarm: { who: 's', text: 'Solar array output dropping: 8.4 kilowatts to 2.1 kilowatts. Bus overload imminent.' },
    b3_s1_avi1:  { who: 'a', text: 'Odysseus got angry sea gods. We get angry static electricity and red dust.' },
    b3_s1_kay1:  { who: 'k', text: 'At least Poseidon never tripped a ground-fault breaker. Right now our batteries have six hours left if we keep running the grow lights, workshop welder, and life support all at once.' },
    b3_s1_dad:   { who: 'dad', text: "Focus on your three-foot world, Avi. Too loud? Too big? Focus on what's right in front of you." },
    b3_s1_avi2:  { who: 'a', text: "Okay. Three-foot world: don't let the med pods and scrubber lose power. Let's open the power board." },
    b3_s2_avi:   { who: 'a', text: 'Look at the meters: in series, voltage doubles so I can push watts down a thin cable with less heat loss — P equals V times I, and wire heat is I-squared times R. In parallel, voltage stays steady while amp-hour capacity doubles.' },
    b3_s2_kay:   { who: 'k', text: "Smooth. Now wire the brain so you don't have to sit by the breaker panel all night flicking switches like a Victorian lighthouse keeper." },
    b3_s3_kay1:  { who: 'k', text: 'It snapped off during landing. It is drawing forty watts to measure nothing. Step two of design review: delete the part or process before you optimize it.' },
    b3_s3_kay2:  { who: 'k', text: 'And check the storm forecast: ten sols of brown sky. Power is how fast you pour water; energy is how big the bucket is. Your batteries are the bucket — watts now, watt-hours stored.' },
    b3_s4_yo1:   { who: 'yo', text: 'Hey Avi! I plugged my hot-chocolate mug warmer, a floodlight, and the cordless drill charger into the same orange power strip so I could build a hockey rink!' },
    b3_s4_alarm: { who: 's', text: 'Workshop branch breaker tripped: 18 amps exceeds 15 amp limit. Life-support bus unaffected.' },
    b3_s4_avi:   { who: 'a', text: "Whoa — the workshop popped, and the med pods didn't even blink! Thanks for stress-testing the branch isolation, Yo. Also, no indoor hockey rinks on Mars." },
    b3_s4_yo2:   { who: 'yo', text: 'Aw. What about an outdoor one?' },
    b3_s4_kay:   { who: 'k', text: "At minus ninety Celsius, the puck would shatter like glass, buddy. Let's pick our long-term power plan first." },
    b3_s5_kay:   { who: 'k', text: 'Option C, the hybrid: modest solar plus the RTG as base load. Balanced parts and longer setup sols, and it keeps the power risk reduced. Your grid, Chief. Lock it in.' },
    b3_s5_mom:   { who: 'mom', text: 'Lovely sunny afternoon! Remember sunscreen before going outside!' },
    b3_s5_avi:   { who: 'a', text: 'Mars is literally sandblasting the window and Mom wants me in SPF fifty.' }
  },

  /* Stage 1: Dust Storm Crisis + M11 Hardware Picker (scrambled: right is index 2, NOT index 0) */
  stage1: {
    id: 'storm',
    title: 'Dust Storm & Bus Overload',
    art: { src: 'assets/art/power/b3_dust_storm.jpg', tagTop: 'SOL 5 · DUSK', tagSub: 'REGIONAL DUST STORM' },
    sceneCue: '[Hab viewport glows burnt orange as red dust howls across the solar wings. Overhead lamps dim, then flicker.]',
    alarm: 'SOLAR ARRAY OUTPUT DROPPING: 8.4 kW → 2.1 kW. BUS OVERLOAD IMMINENT.',
    lines: [
      { who: 'AVI', cls: 'a', vid: 'b3_s1_avi1', text: 'Odysseus got angry sea gods. We get angry static electricity and red dust.' },
      { who: 'KAY', cls: 'k', vid: 'b3_s1_kay1', img: 'kt05_alarmed.jpg', text: 'At least Poseidon never tripped a ground-fault breaker. Right now our batteries have six hours left if we keep running the grow lights, workshop welder, and life support all at once.' },
      { who: 'DAD MEMORY', cls: 'dad', vid: 'b3_s1_dad', text: '“Focus on your three-foot world, {P}. Too loud? Too big? Focus on what’s right in front of you.”' },
      { who: 'AVI', cls: 'a', vid: 'b3_s1_avi2', text: 'Okay. Three-foot world: don’t let the med pods and scrubber lose power. Let’s open the power board.' }
    ],
    picker: {
      prompt: 'M11 PART & TOOL PICKER · Grab the hardware to rewire the DC power bus (nominal cost: −3 parts).',
      rightId: 'relays_cable',
      partsCost: 3,
      items: [
        { id: 'sealant', name: 'Sealant Tape', qty: '4 rolls', img: 'assets/art/intro/tile_sealant.jpg', wrong: 'Tape seals air leaks, not high-current DC power buses.' },
        { id: 'cartridge', name: 'LiOH Canisters', qty: '6 units', img: 'assets/art/intro/tile_cartridge.jpg', wrong: 'Those scrub CO₂ — they won’t switch or carry bus current.' },
        { id: 'relays_cable', name: 'Bus Relays & Heavy Cable', qty: '−3 parts', img: 'assets/art/power/b3_power_bench.jpg', right: 'Heavy copper bus cable and DC relays on the bench (−3 parts). Ready to wire the array.' },
        { id: 'plate', name: 'Aluminum Panel', qty: '3 mm sheet', img: 'assets/art/intro/tile_plate.jpg', wrong: 'An aluminum sheet would short the bus, not manage it.' }
      ]
    }
  },

  /* Stage 2: Toy 3A · String Builder (6 solar/battery tiles, Series / 2x3 / Parallel, cable gauge & length, live load) */
  stage2: {
    id: 'toy3a',
    title: 'Toy 3A: String Builder',
    art: { src: 'assets/art/power/b3_power_bench.jpg', tagTop: 'POWER BENCH', tagSub: 'DC BUS & WIRE HEAT' },
    cellV: 24,       /* 24 V per tile */
    cellAh: 50,      /* 50 Ah per tile */
    topologies: [
      { id: 'parallel', label: 'PARALLEL (1×6)', vMult: 1, ahMult: 6, desc: '24 V · 300 Ah · Low voltage, huge current' },
      { id: 'hybrid',   label: '2×3 HYBRID',     vMult: 3, ahMult: 2, desc: '72 V · 100 Ah · Mid voltage, moderate current' },
      { id: 'series',   label: 'SERIES (6×1)',   vMult: 6, ahMult: 1, desc: '144 V · 50 Ah · High voltage, tiny current' }
    ],
    gauges: [
      { id: 'awg14', label: '14 AWG (Thin)',  rPerM: 0.0165 }, /* round-trip Ω/m */
      { id: 'awg10', label: '10 AWG (Med)',   rPerM: 0.0066 },
      { id: 'awg6',  label: '6 AWG (Heavy)',  rPerM: 0.0026 }
    ],
    defaultTopo: 'parallel',
    defaultGauge: 'awg14',
    defaultLength: 40,
    defaultLoadW: 1200,
    aviInsight: 'Look at the meters: in series, voltage doubles so I can push watts down a thin cable with less heat loss — P equals V times I, and wire heat is I-squared times R. In parallel, voltage stays steady while amp-hour capacity doubles.',
    kayNext: 'Smooth. Now wire the brain so you don’t have to sit by the breaker panel all night flicking switches like a Victorian lighthouse keeper.'
  },

  /* Stage 3: Toy 3B · Sol Simulator & 3-State Machine (DAY / NIGHT / STORM) + Musk Step 2 Delete */
  stage3: {
    id: 'toy3b',
    title: 'Toy 3B: State Machine & 10-Sol Storm',
    loads: [
      { id: 'life',    name: 'Life Support (Med Pods & Scrubber)', watts: 900, critical: true },
      { id: 'heater',  name: 'Hab Heater',                         watts: 400, critical: false },
      { id: 'lights',  name: 'Grow Lights',                        watts: 600, critical: false },
      { id: 'welder',  name: 'Workshop Welder',                    watts: 800, critical: false },
      { id: 'mast',    name: 'Dead Weather Mast (Broken)',         watts: 40,  dead: true }
    ],
    defaultStates: {
      DAY:   { life: true, heater: true,  lights: true,  welder: true,  mast: true },
      NIGHT: { life: true, heater: true,  lights: true,  welder: false, mast: true },
      STORM: { life: true, heater: true,  lights: true,  welder: true,  mast: true }
    },
    rules: [
      { id: 'r_night', from: 'DAY',   cond: 'Solar < 200 W',  to: 'NIGHT', defaultOn: true },
      { id: 'r_storm', from: 'DAY',   cond: 'Dust > 70%',     to: 'STORM', defaultOn: false },
      { id: 'r_day',   from: 'STORM', cond: 'Clear & Solar ≥ 200 W', to: 'DAY', defaultOn: true }
    ],
    kayDelete: 'It snapped off during landing. It is drawing forty watts to measure nothing. Step two of design review: delete the part or process before you optimize it.',
    kayBucket: 'And check the storm forecast: ten sols of brown sky. Power is how fast you pour water; energy is how big the bucket is. Your batteries are the bucket — watts now, watt-hours stored.'
  },

  /* Stage 4: Conditional B1 B Storm-Shelter Callback + Yo Chaos-Monkey Branch Breaker Beat */
  stage4: {
    id: 'yo_qa',
    title: 'Storm Hit & Branch Breaker',
    art: { src: 'assets/art/power/b3_yo_breaker.jpg', tagTop: 'WORKSHOP BRANCH', tagSub: '15 A BREAKER TRIPPED' },
    b1bCallback: {
      title: 'BUILD 1 RISK CARD DUE · WEAKER STORM SHELTER',
      cue: '[Gusts slam the unbraced refuge-liner hab wall as the Sol 10 storm peaks.]',
      text: 'Because Build 1 used the spare refuge liner (Option B), the dust storm pounds the unbraced hab wall. Brace it now with 2 spare struts to reduce the hit.',
      braceParts: 2,
      digSols: 2,
      digStory: 'Parts Counter is out of spare struts — Avi & Yo suit up with shovels and dig up ONLY the 2 bracing struts from the nearby buried cache (+2 sols). Yo: “Next time I’m bringing a snowblower.”'
    },
    yoLines: [
      { who: 'YO', cls: 'y', vid: 'b3_s4_yo1', text: 'Hey {P}! I plugged my hot-chocolate mug warmer, a floodlight, and the cordless drill charger into the same orange power strip so I could build a hockey rink!' },
      { who: 'ALARM', cls: 'al', vid: 'b3_s4_alarm', text: 'WORKSHOP BRANCH BREAKER TRIPPED: 18 A > 15 A LIMIT. LIFE-SUPPORT BUS UNAFFECTED (GREEN).' },
      { who: 'AVI', cls: 'a', vid: 'b3_s4_avi', text: 'Whoa — the workshop popped, and the med pods didn’t even blink! Thanks for stress-testing the branch isolation, Yo. Also, no indoor hockey rinks on Mars.' },
      { who: 'YO', cls: 'y', vid: 'b3_s4_yo2', text: 'Aw. What about an outdoor one?' },
      { who: 'KAY', cls: 'k', vid: 'b3_s4_kay', img: 'kt02_dry_smirk.jpg', text: 'At minus ninety Celsius, the puck would shatter like glass, buddy. Let’s pick our long-term power plan first.' }
    ]
  },

  /* Stage 5: Long-Term Power Plan Trade-Off (A / B / C) + Post-Commit Risk Card + Mom Sunscreen Message */
  stage5: {
    id: 'trade',
    title: 'Long-Term Power Plan',
    art: { src: 'assets/art/power/b3_kestrel_rtg.jpg', tagTop: 'KESTREL LANDER BAY', tagSub: 'SOLAR WING VS. SPARE RTG' },
    introKay: 'Option A: expand the solar wing and stack two spare battery cells. Option B: haul and wire the plutonium RTG from Kestrel’s lander bay. Option C: hybrid solar plus RTG base load. Your grid, Chief. Lock it in.',
    options: [
      {
        k: 'A',
        name: 'Extra Solar + Battery Bank',
        time: 0.5,
        mat: 2,
        what: 'Expand the solar wing and stack two spare battery cells. Fast, zero heavy hauling.',
        check: '8.4 kW peak · zero EVA heavy haul',
        sev: 'warn',
        riskLabel: 'OPEN RISK · Dust-dependent power',
        later: 'Fast now, but if another dust storm hits during rocket fueling, power depends on the dust.',
        afterKay: 'Solar and extra cells locked in. Fast setup — and I’ve logged the Dust-dependent power Risk Card so we track it.',
        riskCard: {
          id: 'r_b3a',
          build: 'Build 3 · Option A',
          title: 'Dust-dependent power',
          state: 'OPEN',
          note: 'Expanded solar wing and battery bank depend on clear skies. Another major dust storm will cut generation unless mitigated with high-density cells or backup power.'
        }
      },
      {
        k: 'B',
        name: 'Haul & Wire the Spare RTG',
        time: 1.5,
        mat: 1,
        what: 'Drag the plutonium RTG canister from Kestrel’s lander bay with shielding and a cable reel.',
        check: 'Steady watts day, night & storm · free waste heat bonus in Build 4',
        sev: 'good',
        riskLabel: 'CLOSED · Steady base load, no blackout risk',
        later: 'Costs 1.5 sols of sweat now and buys peace of mind whenever the sky turns brown.',
        afterKay: 'RTG wired and humming. Steady watts in any storm — plus free waste heat that will help us keep the hab warm next.',
        riskCard: {
          id: 'r_b3b',
          build: 'Build 3 · Option B',
          title: 'Storm blackout power risk',
          state: 'CLOSED',
          note: 'Plutonium RTG delivers continuous base-load power through dust storms and Martian nights, plus bonus waste heat for thermal control.'
        }
      },
      {
        k: 'C',
        name: 'Hybrid Solar + RTG Base Load',
        time: 2.0,
        mat: 2,
        what: 'Modest solar array paired with the RTG as continuous base load. Balanced parts, longer setup.',
        check: 'High peak + steady night/storm floor',
        sev: 'ok',
        riskLabel: 'REDUCED · Power risk stays REDUCED',
        later: 'Longer setup sols, balanced parts, and keeps storm power risk REDUCED.',
        afterKay: 'Hybrid grid locked in — solar peak for heavy work and RTG base load underneath. Power risk stays REDUCED.',
        riskCard: {
          id: 'r_b3c',
          build: 'Build 3 · Option C',
          title: 'Dust-dependent power',
          state: 'REDUCED',
          note: 'Modest solar expansion backed by RTG base load keeps critical systems safe even during multi-sol dust storms.'
        }
      }
    ],
    momMsg: {
      who: 'MOM (RECORDED)',
      vid: 'b3_s5_mom',
      text: 'Lovely sunny afternoon! Remember sunscreen before going outside!',
      aviVid: 'b3_s5_avi',
      aviReply: 'Mars is literally sandblasting the window and Mom wants me in SPF fifty.'
    }
  },

  /* Stage 6: Got It Quiz + Optional More for My Notes (ALL option orders scrambled — right NEVER index 0!) */
  stage6: {
    id: 'quiz',
    title: 'Got It & More for My Notes',
    art: { src: 'assets/art/power/b3_night_lit.jpg', tagTop: 'SOL 15 · CLEAR SKY', tagSub: 'BASE POWER HOLDING' },
    gotIt: {
      ask: 'KAY: “So, what goes in your Got It notes?”',
      /* Scrambled order: irrel (0), close (1), right (2), goofy (3) */
      opts: [
        { k: 'irrel', label: 'True but irrelevant', text: 'Mars dust is red because of iron oxide — basically rust.', why: 'KAY: “True, and it ruins solar panels, but that’s geology, not circuit design.”' },
        { k: 'close', label: 'Close, not quite', text: 'Putting batteries in parallel doubles both voltage and capacity at the same time.', why: 'KAY: “Parallel doubles capacity at the same voltage; series doubles voltage at the same capacity.”' },
        { k: 'right', label: 'Right principle', text: 'Higher voltage moves power with less current heat loss, and a state machine keeps critical loads alive when conditions change.', why: 'Filed to your Got It notes!' },
        { k: 'goofy', label: 'Not this one', text: 'Unplug the med pods so the workshop floodlight stays bright.', why: 'KAY: “Mom would wake up just to ground you for a decade.”' }
      ]
    },
    moreNotes: [
      {
        id: 'mn_ohm',
        concept: 'Concept · Ohm’s Law & Wire Heat (I²R)',
        q: 'Why do long power cables run at higher voltage instead of higher current for the same wattage?',
        /* Scrambled order: close (0), right (1), goofy (2), irrel (3) */
        opts: [
          { k: 'close', text: 'Because resistance disappears at high voltage.', why: 'Wire resistance stays the same; you’re reducing the current flowing through it.' },
          { k: 'right', text: 'Cutting current in half cuts cable heat loss (I²R) to a quarter.', why: 'Bingo — that squared current term is why power grids love high voltage.' },
          { k: 'goofy', text: 'Because low voltage gets shy in the dark.', why: 'Electrons have no stage fright.' },
          { k: 'irrel', text: 'High-voltage electrons are lighter.', why: 'Same electrons, just pushed harder with fewer of them crowding the wire.' }
        ]
      },
      {
        id: 'mn_fsm',
        concept: 'Concept · State Machines',
        q: 'What makes a state machine safer than a pile of disconnected if-statements for storm power?',
        /* Scrambled order: goofy (0), irrel (1), close (2), right (3) */
        opts: [
          { k: 'goofy', text: 'It politely asks the dust storm to leave.', why: 'Mars weather ignores polite requests.' },
          { k: 'irrel', text: 'State machines draw prettier boxes.', why: 'Pretty boxes are a perk; predictable transitions are the safety win.' },
          { k: 'close', text: 'A state machine generates extra electricity during storms.', why: 'Software can’t mint watts — it only budgets the ones you have.' },
          { k: 'right', text: 'Every mode has explicit allowed loads and clean transition triggers, so the system can’t land in a half-broken state.', why: 'Exact — how real flight software stays predictable.' }
        ]
      }
    ]
  },

  /* Stage 7: Build 3 Wrap · The Code Unlocked & Next Step */
  stage7: {
    id: 'wrap',
    title: 'Grid Nominal · The Code Unlocked',
    art: { src: 'assets/art/power/b3_pose_panel.jpg', tagTop: 'SOL 15 · NIGHT', tagSub: 'POWER GRID NOMINAL' },
    laws: ['ohm_loss', 'fsm_power', 'sunangle']
  }
};
