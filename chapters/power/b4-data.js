/* GET HOME · Build 4: Don't Freeze (Leg 2 · Sol 16 Night)
   Canon: Full Game Script Rev 2 (pp. 28-30).
   Concept: three heat-transfer paths (conduction, convection, radiation), sensor placement, redundancy, Heat Storage on every path.
   Uses Yo (never Yohan) across all player-facing text. All quiz & picker options are scrambled so the right pick is never first. */
window.GH_B4 = {
  id: 'b4',
  build: 4,
  kicker: 'LEG 2 · POWER & COMMS',
  title: 'BUILD 4 · DON’T FREEZE',
  stages: ['crisis', 'sim', 'yo_qa', 'trade', 'quiz', 'wrap'],
  titles: [
    'The Lying Thermostat',
    'Heat Leak & Lying Thermostat Sim',
    'Yo’s “Sauna Mode” QA Test',
    'Heat Storage & Sensor Plan',
    'Got It · Thermal Notes',
    'Build 4 Complete · Code Law #7'
  ],

  stage1: {
    art: {
      img: 'assets/art/power/b4_frost_hull.jpg',
      alt: 'Frost feathers across the circular hab viewport and bare aluminum hull rib where a temperature probe is bolted, while the heater bay glows warm amber.',
      badgeTop: 'SOL 16 · NIGHT',
      badgeSub: 'OUTSIDE −90 °C · HEATER BAY 40 °C'
    },
    alarm: 'HEATER DUTY CYCLE 100% · THERMAL OVERRUN IN HEATER BAY · CABIN SENSOR READS 6 °C.',
    sfxCue: 'Frost crackle on the viewport · heater fan roaring at full tilt',
    lines: [
      { who: 'AVI', voice: 'assets/audio/voice/b4_s1_avi1.mp3',
        text: 'Wait—how is the heater bay baking at 40 °C while the thermostat claims the whole room is 6 °C?' },
      { who: 'KAY', mood: 'kt02_dry_smirk.jpg', voice: 'assets/audio/voice/b4_s1_kay1.mp3',
        text: 'Either thermodynamics broke overnight, or somebody bolted the temperature probe straight onto an uninsulated aluminum hull rib touching −90 °C Mars.' },
      { who: 'AVI', voice: 'assets/audio/voice/b4_s1_avi2.mp3',
        text: 'Let me look… yep, it’s bolted right to the cold frame! The sensor isn’t broken—it’s just measuring the coldest metal rib in the room and lying about the air!' }
    ],
    pickerTitle: 'M11 PART & TOOL PICKER · GRAB WHAT YOU NEED FOR THE THERMAL FIX',
    pickerAsk: 'Pick the drawn kit that blocks radiation loss and checks a lying sensor:',
    /* Scrambled order: right pick (mylar_probe) is in position 3 (index 2), NOT position 1 */
    parts: [
      { id: 'rivet_gun', name: 'Rivet Tool & 3 mm Plate', qty: 'Hull patch kit', img: 'assets/art/intro/tile_tool.jpg', ok: false,
        reply: 'The hull isn’t leaking air tonight—it’s leaking heat. Rivets won’t stop infrared glow or fix a cold-bridged probe.' },
      { id: 'lioh_can', name: 'LiOH CO₂ Canisters', qty: '6 canisters', img: 'assets/art/intro/tile_cartridge.jpg', ok: false,
        reply: 'Air scrubbers keep CO₂ down, not cabin temperature up. Grab thermal insulation and a sensor check.' },
      { id: 'mylar_probe', name: 'Mylar Roll + 2nd Thermistor', qty: '−2 foil/paste · −1 probe', img: 'assets/art/intro/tile_kevlar.jpg', ok: true,
        reply: 'Shiny Mylar foil to cut radiation loss, thermal blankets for the ribs, and a second thermistor to catch any lying reading. Ground insulation stays on Mars—zero launch mass!' },
      { id: 'clamps_only', name: 'Pipe Clamps Only', qty: '10 clamps', img: 'assets/art/intro/tile_clamps.jpg', ok: false,
        reply: 'Clamps hold hoses shut, but they conduct heat straight through metal like a bridge. Grab the Mylar roll and second thermistor.' }
    ]
  },

  stage2: {
    kayIntro: 'Watch the three heat-loss arrows drain the 24.6-hour curve. Try cranking insulation to 15 cm with the heater OFF first—insulation doesn’t make heat, it buys time.',
    kayMoved: 'Good! Now move the probe to Cabin Center, switch outer skin to Shiny Mylar, close the exterior radiator flap, and pack Heat Storage.',
    kayDone: 'CABIN AIR 21 °C · HEATER DUTY ~38% · ALL THREE HEAT PATHS DAMPED.',
    rtgBonus: 'Bonus from Build 3: your spare RTG’s waste heat already shaves 20% off the night load!',
    voices: {
      avi1: 'assets/audio/voice/b4_s2_avi1.mp3',
      kay1: 'assets/audio/voice/b4_s2_kay1.mp3',
      avi2: 'assets/audio/voice/b4_s2_avi2.mp3',
      kay2: 'assets/audio/voice/b4_s2_kay2.mp3'
    },
    finishes: [
      { id: 'matte', label: 'Matte Black', e: 0.92, note: 'High emissivity (ε = 0.92) · radiates heat fast' },
      { id: 'painted', label: 'Painted Hull', e: 0.55, note: 'Medium emissivity (ε = 0.55)' },
      { id: 'mylar', label: 'Shiny Mylar', e: 0.08, note: 'Low emissivity (ε = 0.08) · reflects IR radiation' }
    ],
    probes: [
      { id: 'rib', label: 'Hull Cold Bridge', x: 14, readOffset: -15, note: 'Bolted to −90 °C aluminum rib · reads ~6 °C · lies cold!' },
      { id: 'center', label: 'Cabin Center Air', x: 50, readOffset: 0, note: 'True cabin air stream · reads 21 °C · honest reading!' },
      { id: 'heater', label: 'Beside Heater Bay', x: 86, readOffset: 16, note: 'Hot exhaust stream · reads ~37 °C · shuts heater off too early!' }
    ]
  },

  stage3: {
    art: {
      img: 'assets/art/power/b4_yo_gelpack.jpg',
      alt: 'Yo grinning while taping a bright blue medical cold gel pack onto the wall-mounted hab thermostat, with an open white medical kit on the workbench.',
      badgeTop: 'YO’S QA TEST',
      badgeSub: 'COLD GEL PACK ON THERMOSTAT'
    },
    yoLine: 'Hey Avi! I taped a blue cold gel pack from the medical kit onto your new thermostat just to see if we can turn the hab into a sauna!',
    alarm: 'THERMOSTAT DROP: 21 °C → 4 °C! HEATER RAMPING TO 100%!',
    avi1: 'Yo! Give me that gel pack! …Wait. He actually just proved something huge.',
    dadMemory: 'Dad checking dive gauges: “Two is one and one is none, Avi. Have a backup. A spare tube, a spare plan.”',
    avi2: 'Even a perfectly placed single sensor can get fooled by a draft or a nine-year-old with an ice pack. If we run two independent probes and flag a mismatch, one lying sensor can’t cook the hab!',
    voices: {
      yo1: 'assets/audio/voice/b4_s3_yo1.mp3',
      alarm: 'assets/audio/voice/b4_s3_alarm.mp3',
      avi1: 'assets/audio/voice/b4_s3_avi1.mp3',
      dad: 'assets/audio/voice/b4_s3_dad.mp3',
      avi2: 'assets/audio/voice/b4_s3_avi2.mp3'
    }
  },

  stage4: {
    art: {
      img: 'assets/art/power/b4_mylar_hab.jpg',
      alt: 'Wide Martian night exterior of the Nostos habitat wrapped in shiny silver-gold Mylar insulation blankets, warm amber viewports glowing, understated US flag nearby.',
      badgeTop: 'BUILD 4 PLAN',
      badgeSub: 'HEAT STORAGE + SENSOR CHOICE'
    },
    kayLine: 'Heat Storage (phase-change / water thermal-mass blocks) is packed on every path so daytime warmth coasts through the −90 °C night. Now choose your sensor wiring:',
    rtgBonus: 'Bonus: your RTG’s waste heat from Build 3 already shaves 20% off the night load!',
    aviLine: 'After watching Yo hack our thermostat with a medical ice pack, I know what I’m leaning toward—let’s check the Parts Counter and commit.',
    voices: {
      kay: 'assets/audio/voice/b4_s4_kay.mp3',
      rtg: 'assets/audio/voice/b4_s4_rtg.mp3',
      avi: 'assets/audio/voice/b4_s4_avi.mp3'
    },
    options: [
      {
        k: 'dual',
        name: 'Dual Thermal Probes + Heat Storage',
        cost: '−3 parts (−2 insulation/paste, −1 spare thermistor) · 0 launch mass',
        parts: 3,
        risk: null,
        summary: 'Two independent cabin probes with automatic mismatch alarm (|T₁ − T₂| > 4 °C). Zero tracked Risk card.'
      },
      {
        k: 'single',
        name: 'Single Relocated Probe + Heat Storage',
        cost: '−2 parts (−2 insulation/paste · saves 1 spare thermistor) · 0 launch mass',
        parts: 2,
        risk: {
          id: 'b4_single_sensor',
          build: 4,
          title: 'Single thermal sensor',
          state: 'OPEN',
          detail: 'One relocated cabin probe with no backup. A draft, frost bridge, or drifted wire can fool the heater loop without a second probe to catch the lie.'
        },
        summary: 'Saves 1 spare thermistor now, but logs an OPEN Risk Card (“Single thermal sensor”).'
      }
    ],
    discussed: [
      { title: 'Aerogel + Rover-Hauled Regolith Berm', note: 'Costs hauling sols and parts—ground gear stays on Mars (0 kg launch mass).' },
      { title: 'Active Electric Heater Loop + Dual Sensors', note: 'Low parts cost, steady night power draw from the Build 3 bus.' }
    ]
  },

  stage5: {
    prompt: 'So, what goes in your Got It notes?',
    /* Scrambled order: right is index 2 (NOT first!) */
    choices: [
      { k: 'irrel', ok: false,
        text: 'Mars air is ninety-five percent carbon dioxide.',
        why: 'KAY: “True, and thin air reduces outside convection, but that’s not the full thermal fix.”' },
      { k: 'close', ok: false,
        text: 'Thicker insulation generates extra heat inside the room.',
        why: 'KAY: “Insulation never makes a single watt—it only slows heat leaving, buying you time.”' },
      { k: 'right', ok: true,
        text: 'Block all three heat paths—conduction, convection, radiation—and place redundant sensors where they measure the truth.',
        why: 'Filed to Got It notes! All three heat paths plus honest, redundant sensing.' },
      { k: 'goofy', ok: false,
        text: 'Keep the heater at 100% and sleep in shorts next to the hatch.',
        why: 'KAY: “Enjoy frostbite on your toes and a baked heater bay.”' }
    ],
    more: [
      {
        concept: 'Concept · Three Heat-Transfer Paths',
        q: 'Why does shiny Mylar foil cut heat loss to the Martian night sky even in near-vacuum?',
        /* Scrambled: right is index 1 */
        choices: [
          { k: 'close', ok: false, text: 'Mylar creates warm air pockets like a puffy jacket.',
            why: 'That’s foam or fibers stopping convection; shiny foil specifically blocks infrared radiation.' },
          { k: 'right', ok: true, text: 'Shiny surfaces reflect thermal radiation, which travels even through empty space.',
            why: 'Exactly—conduction and convection need matter, radiation doesn’t.' },
          { k: 'goofy', ok: false, text: 'Mylar traps sunlight from last Tuesday.',
            why: 'If only foil were a time machine.' },
          { k: 'irrel', ok: false, text: 'Mylar is crinkly and scares away dust.',
            why: 'Mars dust has no fear of crinkles.' }
        ]
      },
      {
        concept: 'Concept · Sensor Placement & Redundancy',
        q: 'A working thermometer reads 6 °C in a 21 °C room. What is the first engineering check?',
        /* Scrambled: right is index 3 */
        choices: [
          { k: 'irrel', ok: false, text: 'Paint the thermometer a warmer color.',
            why: 'Red paint does not add degrees.' },
          { k: 'goofy', ok: false, text: 'Turn off the display so the number stops bothering you.',
            why: 'Ignoring gauges is how spaceships become craters.' },
          { k: 'close', ok: false, text: 'Immediately buy a more expensive thermometer.',
            why: 'A thousand-dollar probe bolted to a cold metal rib will still read 6 °C.' },
          { k: 'right', ok: true, text: 'Check where the probe is mounted and compare it against a second independent probe.',
            why: 'Smart—a healthy sensor in the wrong spot still lies.' }
        ]
      }
    ]
  },

  stage6: {
    art: {
      img: 'assets/art/power/b4_mylar_hab.jpg',
      alt: 'Mylar-wrapped Nostos habitat glowing warm amber through the −90 °C Martian night.',
      badgeTop: 'SOL 16 · SECURED',
      badgeSub: 'HAB WARM · MEDICAL KIT ON BENCH'
    },
    laws: ['heat_paths']
  }
};
