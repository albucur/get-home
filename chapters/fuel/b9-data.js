/* GET HOME · Build 9 Data: Cold Storage (Leg 4 · Sol 110 Night)
   Canon: Full Game Script Rev 2 (pp. 52-55, p. 8 digging panel).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B9 = {
  kicker: 'LEG 4',
  kickerSub: 'BUILD 9 · SOL 110 NIGHT',
  title: 'COLD STORAGE',
  V: 'assets/audio/voice/',

  stage1: {
    art: { img: 'assets/art/ascent/b9_cryo_yard.jpg',
      alt: 'Cryogenic tank yard at night on Mars: twin frosted storage vessels, one liquid methane and one liquid oxygen, venting white frost plumes under floodlights, with the hab and a small US flag behind.',
      badgeTop: 'CRYOGENIC TANK YARD · SOL 110', badgeSub: 'OUTSIDE −65 °C · LOX TANK −183 °C' },
    sfxCue: 'Frost plumes hissing off twin storage vessels · night wind across the tank yard',
    lines: [
      { who: 'SCENE', cls: 'scene', text: 'Cryogenic tank yard. Frost plumes hiss off twin storage vessels. Outside thermometer: −65 °C; inside the LOX tank: −183 °C.' },
      { who: 'AVI', cls: '', voice: 'b9_s1_avi1.mp3', text: 'Okay, fuel factory is humming! Now we have to store tonnes of liquid oxygen at minus one-eighty-three Celsius. Can’t we just use the leftover carbon-steel drums?' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s1_kay1.mp3', text: 'Before you pour liquid oxygen into carbon steel, let Yo show you what minus one-eighty-three does to materials that normally bend.' },
      { who: 'YO', cls: 'yo', voice: 'b9_s1_yo1.mp3', text: 'KAY made me wear cryo gloves and use long tongs! Watch this rubber gasket I dipped in the LOX drip cup… *TINK!* Whoa! It shattered like a potato chip!' },
      { who: 'AVI', cls: '', voice: 'b9_s1_avi2.mp3', text: 'Whoa—rubber turned into glass! Wait, does steel do that too?!' }
    ],
    gasketBtn: 'TAP YO’S FROZEN GASKET',
    gasketDone: 'Yo taps the LOX-frozen rubber gasket with a spoon: *TINK!* It shatters like a potato chip. Rubbery things can turn brittle when they get this cold.'
  },

  stage2: {
    sfxCue: 'Tensile tester motor whine · specimen snap (brittle) or long stretch creak (tough)',
    toyPlay: 'Avi opens Tank Lab (upgraded Build 1 Pressure Toy + Cryo Stress–Strain Tester). He chills Carbon Steel and 304L Stainless down to −183 °C and pulls both.',
    lines: [
      { who: 'AVI', cls: '', voice: 'b9_s2_avi1.mp3', text: 'Look at the stress–strain curve! At room temp, carbon steel stretches smoothly before breaking—ductile. At −183 °C, its stretch disappears and it snaps brittle! Meanwhile 304L stainless stays tough all the way down!' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s2_kay1.mp3', text: 'Always test materials at the temperature they’ll actually live in. Now watch what happens if sunlight warms a closed liquid-oxygen tank even a tiny bit.' }
    ],
    materials: {
      cs:  { name: 'Carbon Steel',   uts: 450, dbtt: true,  note: 'Body-centred iron crystal: turns brittle in deep cold.' },
      ss:  { name: '304L Stainless', uts: 650, dbtt: false, note: 'Face-centred crystal: stays tough down to −190 °C.' },
      alli:{ name: 'Al-Li',          uts: 520, dbtt: false, note: 'Aluminium-lithium: light, stays tough when cold.' },
      comp:{ name: 'Composite',      uts: 900, dbtt: false, note: 'Carbon-fibre composite: strong, little stretch, fails suddenly.' }
    }
  },

  stage3: {
    sfxCue: 'Boil-off hiss rising as sunlight warms the closed LOX tank · relief-valve warning tone',
    lines: [
      { who: 'AVI', cls: '', voice: 'b9_s3_avi1.mp3', text: 'The liquid absorbs latent heat and boils into gas—whoa, look at the pressure gauge shooting straight toward the red relief valve! Why so fast?!' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s3_kay1.mp3', text: 'Ideal Gas Law:' },
      { who: 'AVI', cls: '', voice: 'b9_s3_avi2.mp3', text: 'Got it: latent heat governs boil-off, and the ideal gas law turns trapped boil-off into a pressure bomb! Now—remember our aluminum panel shortage if you spent panels in Build 1? Look at those two domes facing each other between the methane and oxygen tanks.' },
      { who: 'AVI', cls: '', voice: 'b9_s3_avi3.mp3', text: 'Wait—why build two separate end-domes and a gap between them when one insulated Shared Bulkhead can separate both tanks?! Delete a whole dome before optimizing!' }
    ],
    kayGas: 'Inside a fixed-volume tank, turning even a cup of liquid into gas multiplies n—the gas molecules—by hundreds, driving pressure straight up until the relief valve blows. Keep heat out with multi-layer insulation, or vent before the tank pops.',
    musk: 'MUSK STEP 3 UNLOCKED: SIMPLIFY AND OPTIMIZE.',
    muskSub: 'Shared Bulkhead: saves 2 structural panels—directly softening Build 1 A’s “fewer panels” Risk Card!',
    statusGreen: 'SHARED BULKHEAD LOCKED · 1.5× PROOF TEST PASSED · BUILD 1 PANEL RISK CLOSED (GREEN).'
  },

  stage4: {
    sfxCue: 'LOX pressure-drop alarm · frost jet hissing from Valve 3 · seal ratchet clicks',
    alarm: 'LOX TANK PRESSURE DROP DETECTED ON SENSOR A! POSSIBLE LEAK!',
    dad: { who: 'DAD MEMORY', cls: 'dad', voice: 'b9_s4_dad1.mp3', text: 'Dad scanning the cockpit panel: “If it doesn’t look right, it isn’t right, {P}. A strange reading deserves a check, not a shrug.”' },
    aviCheck: { who: 'AVI', cls: '', voice: 'b9_s4_avi1.mp3', text: 'Hold on—don’t dump the tank on one alarm! Let’s check Sensor B and the frost-plume camera! …Yep, Sensor B agrees—pressure really is falling, and there’s a frost jet on Valve 3! Tightening the cryo seal now… holding steady green!' },
    houston: { who: 'WHITE MESSAGE LAMP · HOUSTON FLIGHT', cls: 'hou', voice: 'b9_s4_hou1.mp3', text: 'Houston Flight: “{P}, heads-up: a sharp solar radiation storm just swept across the Hermes resupply ship en route. Telemetry went noisy for six hours before coming back online. We won’t know what took a hit until it’s on the ground.”' },
    joke: [
      { who: 'YO', cls: 'yo', voice: 'b9_s4_yo1.mp3', text: 'Wait—if radiation hits the bacon on Hermes, does it turn back into Circe’s pigs? Or grow gills?' },
      { who: 'AVI', cls: '', voice: 'b9_s4_avi2.mp3', text: 'If our bacon grows gills, I’m eating spinach.' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s4_kay1.mp3', text: 'Ionizing radiation scrambles microchips, Yo, not cured pork. Your breakfast is safe from Greek mythology.' }
    ],
    uu: [
      { who: 'AVI', cls: '', voice: 'b9_s4_avi3.mp3', text: 'Okay, hold on—let me build a quick spreadsheet model of which crates broke! Unshielded boards probably have a 40% failure rate, sensor chips maybe 25%, so I’ll bet Crates 4 and 7 are dead and we should start rebuilding—' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s4_kay2.mp3', text: 'Whoa—stop right there, Avi. Put the spreadsheet down.' },
      { who: 'AVI', cls: '', voice: 'b9_s4_avi4.mp3', text: 'Why? I’m trying to plan ahead!' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s4_kay3.mp3', text: 'You can name known risks—electronics hate radiation—but you have zero data on which crates were shielded by the water tank, or what else the storm scrambled. Building a super-precise model on incomplete data doesn’t reduce uncertainty; it just hands you a confident wrong answer.' },
      { who: 'AVI', cls: '', voice: 'b9_s4_avi5.mp3', text: '…Huh. Known unknowns versus unknown unknowns. So instead of guessing which exact crate died, I keep our parts buffer flexible until we actually open the doors.' },
      { who: 'KAY', cls: 'kay', voice: 'b9_s4_kay4.mp3', text: 'Exactly. Respect uncertainty; don’t fake precision. Oh—and while I synced the tank telemetry clock with Ada’s rover backup buffer just now, look what popped up.' }
    ],
    ada: { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_neutral.jpg', voice: 'b9_s4_ada1.mp3', text: 'Cross-check complete, Avi. The “14:19” timestamp on “Noted. Proceed with landing.” matches the exact millisecond the hab scheduler queue froze during entry—not a live human command.' },
    clueNote: 'Mystery Step 3 logged via Ada’s backup clock: Override timestamp = exact scheduler-freeze millisecond!'
  },

  digging: {
    art: 'assets/art/hab/b1_bootprint.jpg',
    sfxCue: 'CLANG! Metal shovel striking a buried survey crate lid twenty paces from the airlock',
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'b5_dig_kay1.mp3', text: 'Rack’s empty, Chief. Either we dig up a nearby survey crate and pay the sols, or we wait for the rover and Hermes.' },
      { who: 'SCENE', cls: 'scene', text: 'Outside the hab, at the nearby storage patch marked on the old landing survey—twenty paces from the airlock, not the Hermes drop 18 km away. Avi plants a shovel in the red dust. CLANG!' },
      { who: 'AVI', cls: '', text: 'Ow. Okay, that’s not a rock. That’s… a lid?' },
      { who: 'YO', cls: 'yo', voice: 'b5_dig_yo1.mp3', text: 'Buried treasure! Nobody touch anything! I saw it first, so I get the gold doubloons! …Every explorer has a shovel. Mine is smaller because I’m nine. It’s for precision treasure.' },
      { who: 'KAY', cls: 'kay', text: 'Pre-landing survey storage. Contents: the exact 2 tank plates this job needed, and not one bolt more. Don’t get ideas, Chief—this is not a spare-parts shop. The crate stays. Grab a part, pirate.' }
    ]
  },

  stage5: {
    art: { img: 'assets/art/ascent/b9_cryo_yard.jpg', alt: 'Twin cryogenic storage tanks in the night tank yard, wrapped for insulation.', badgeTop: 'CRYO TANK INSULATION', badgeSub: 'CHOOSE THE BOIL-OFF STRATEGY' },
    kay: { who: 'KAY', cls: 'kay', voice: 'b9_s5_kay1.mp3', text: 'Every day a little heat sneaks in and boils off fuel. Pick how we keep the cold in: passive foil, an active cooler, or a balance of both.' },
    options: [
      { k: 'A', name: 'Option A · Passive thick MLI foil + sunshade', cost: 'Zero power draw · modest daily boil-off',
        desc: 'Thick multi-layer insulation and a sunshade block heat with no power at all, but a little fuel still boils off every sol.',
        risk: { id: 'R-08', code: 'R-08', build: 9, title: 'Daily boil-off drift', state: 'OPEN',
          detail: 'Passive thick MLI foil and a sunshade draw zero power, but a modest amount of liquid fuel still boils off every sol, so the stored fuel slowly drifts down over the wait.' } },
      { k: 'B', name: 'Option B · Active zero-boil-off cryocooler', cost: 'Zero fuel loss · heavy continuous power draw',
        desc: 'A cryocooler keeps re-condensing the vapour, so no fuel is lost—but it runs on a heavy, continuous power load.',
        risk: { id: 'b9_opt_b', code: '', build: 9, title: 'Active zero-boil-off cryocooler', state: 'DISCUSSED',
          detail: 'Discussed static trade-off: zero fuel loss, but a heavy continuous power draw from the grid.' } },
      { k: 'C', name: 'Option C · Sub-cooled stainless shared-bulkhead tank + modest cooler', cost: 'Balanced · heavier dry mass',
        desc: 'Sub-cooled 304L stainless tanks share one bulkhead, and a modest cooler trims the boil-off. Balanced, with heavier dry mass.',
        risk: { id: 'b9_tank', code: '', build: 9, title: 'Tank risk', state: 'REDUCED',
          detail: 'Discussed static trade-off: balanced, heavier dry mass. The sub-cooled stainless shared-bulkhead tank with a modest cooler keeps the tank risk reduced.' } }
    ]
  },

  stage6: {
    introVoice: 'b9_s6_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: right answer at index 2 (position 3) */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'If a leak alarm rings once, dump the tank immediately—and if a storm hits, predict the exact broken parts right away.', why: 'Check a second sensor before dumping, and respect unknown unknowns when you lack data.' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE POINT', text: 'Liquid methane is colder than liquid water.', why: 'True, by nearly two hundred degrees, which is why the tank cares—not the engineering point itself.' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Test materials at their real operating temperature, verify alarms with a second sensor, and don’t force precise models onto incomplete data.', why: 'Filed to Got It notes.' },
        { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Wrap the tank in Yo’s hoodie and hope for the best.', why: 'Yo needs his hoodie, and cotton isn’t cryogenic MLI.' }
      ]
    },
    moreNotes: [
      { id: 'mn_dbtt', concept: 'CONCEPT · DUCTILE-TO-BRITTLE TRANSITION',
        q: 'Why did 304L stainless steel beat plain carbon steel for the −183 °C liquid oxygen tank?',
        /* SCRAMBLED: right at index 1 (position 2) */
        opts: [
          { id: 'irrel', right: false, tag: 'NOT THIS ONE', text: 'Stainless steel is shinier.', why: 'Shine helps radiation a bit, but fracture toughness is the lifesaver.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Carbon steel turns brittle and shatters at cryo temperatures, while 304L stainless keeps its ductile toughness.', why: 'Spot on—temperature can completely change how a metal fails.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Because carbon steel melts at −183 °C.', why: 'Wrong end of the thermometer—it freezes brittle, not liquid.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Because stainless steel doesn’t get frostbite.', why: 'Metals don’t have toes.' }
        ] },
      { id: 'mn_uu', concept: 'CONCEPT · UNKNOWN UNKNOWNS & INCOMPLETE DATA',
        q: 'Why did KAY stop Avi from building an exact crate-by-crate damage forecast after the Hermes radiation alert?',
        /* SCRAMBLED: right at index 3 (position 4) */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE', text: 'Because radiation never hurts spacecraft.', why: 'Radiation definitely hurts electronics—we just can’t know which exact crates got hit yet.' },
          { id: 'irrel', right: false, tag: 'NOT THIS ONE', text: 'Because spreadsheets don’t run on Mars.', why: 'Spreadsheets run fine; guessing without inputs is the trap.' },
          { id: 'goofy', right: false, tag: 'NICE TRY', text: 'Because Circe’s pigs ate the telemetry.', why: 'Still not Greek mythology, Yo.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE', text: 'Forcing a precise model onto incomplete data creates false confidence instead of real knowledge; keep plans flexible until real data arrives.', why: 'Classic engineering humility—know what you don’t know.' }
        ] }
    ]
  },

  stage7: {
    laws: [
      { num: 'CODE LAW #16', name: 'Ideal Gas Law & Latent Heat of Vaporization', eq: 'P·V = n·R·T · Q = m·L', tools: ['idealgas'] },
      { num: 'CODE LAW #17', name: 'Stress–Strain & Factor of Safety', eq: 'Design Stress = Ultimate / FoS', tools: ['stressstrain'] }
    ]
  }
};
