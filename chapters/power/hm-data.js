/* GET HOME · Hermes Resupply Manifest & Formal Risk Review #2 (Leg 2 · Sol 22 Evening)
   Canon: Full Game Script Rev 2 pp. 38–40. Uses Yo (never the full name) in all player-facing text.
   Quiz options are scrambled so the right answer is never first. */
window.GH_HM = {
  id: 'hm',
  kicker: 'LEG 2 · POWER & COMMS',
  stages: ['scene', 'knapsack', 'ships', 'review', 'sneak', 'quiz', 'wrap'],
  titles: [
    'Hermes Manifest · Sol 22 Evening',
    'Manifest Knapsack Board',
    'Expected-Value Ship Picker',
    'Formal Risk Review #2',
    'A Tiny Note in the Sensor Foam',
    'Got It · Knapsack & Expected Value',
    'Hermes Manifest Complete · Code Law #10'
  ],
  capacity: 500,
  art: {
    bench: { img: 'assets/art/hab/hab_bench.jpg', alt: 'Hab workbench under the bright ceiling lights, with tools, a monitor and supply packs.', top: 'SOL 22 · EVENING', sub: 'HAB WORKBENCH · MANIFEST TABLET' },
    power: { img: 'assets/art/power/b3_power_bench.jpg', alt: 'Hab workbench with coiled cable, spare crates and gauges beside a round window onto the Martian dusk.', top: 'HERMES CARGO LANDER', sub: '500 KG PAYLOAD CAP' },
    yo: { img: 'assets/art/power/b4_yo_gelpack.jpg', alt: 'Yo grinning as he tapes a blue gel pack to the hab wall, with an open supply kit beside him.', top: 'SOL 22 · EVENING', sub: 'BEHIND AVI’S BACK' },
    lander: { img: 'assets/art/hab/hm_resupply_landing.jpg', alt: 'A cargo lander settling onto the Martian plain on blue engine flames, cargo crates strapped on top, the habitat domes behind.', top: 'HERMES · CATCHING THE TAIL', sub: 'OF A FAST TRANSFER WINDOW' }
  },
  scene: [
    { who: 'SCENE', cls: 'scene', text: 'Hab workbench. Houston’s manifest tablet glows with the mission patch: HERMES CARGO LANDER · 500 KG PAYLOAD CAP.' },
    { who: 'KAY', cls: 'kay', vid: 'hm_s1_kay1', text: 'Good news from Houston: they’ve cleared one cargo lander—Hermes—catching the very tail of a fast transfer window. Honestly, it’s a high-energy sprint that burns extra propellant on Earth’s side, so every single gram of that five hundred kilograms counts.' },
    { who: 'YO', cls: 'yo', vid: 'hm_s1_yo1', text: 'Five hundred kilos?! {P}, put baby back ribs on the list! And maple syrup! And a spare string for my mini guitar!' },
    { who: 'AVI', cls: '', vid: 'hm_s1_avi1', text: 'Yo, do you have any idea what a single gram costs to launch from Earth to Mars?! …Wait. Let me actually check. I was going to ask for a new hoodie because mine has epoxy all over the sleeve...' },
    { who: 'KAY', cls: 'kay', vid: 'hm_s1_kay2', text: 'At roughly forty-two thousand dollars per kilogram on a high-energy tail window, a five-hundred-gram hoodie costs twenty-one thousand dollars—and bumps a spare cryo valve seal.' },
    { who: 'AVI', cls: '', vid: 'hm_s1_avi2', text: '...Okay. No baby back ribs, Yo. And take my hoodie off the list too. We pack hardware that gets Mom, Dad, and the Surgeon home.' },
    { who: 'KAY', cls: 'kay', vid: 'hm_s1_kay3', text: 'Quietly logged as peak fourteen-year-old maturity, {P}. Now let’s pack the bay smarter than a greedy robot.' }
  ],
  hoodie: { grams: 500, perKg: 42000 },
  /* 22 candidate cargo crates: mass kg, mission value, risk-mitigation tag */
  crates: [
    { id: 'pump',   name: 'Giant spare pump',          kg: 210, v: 120 },
    { id: 'heater', name: 'Spare heater element',      kg: 60,  v: 80 },
    { id: 'seal',   name: 'Airlock seal kit',          kg: 50,  v: 78 },
    { id: 'valve',  name: 'Pressure valve set',        kg: 48,  v: 76 },
    { id: 'relay',  name: 'Relay board spares',        kg: 25,  v: 74 },
    { id: 'sensor', name: 'Sensor pack spares',      kg: 15,  v: 72 },
    { id: 'med',    name: 'Medical resupply kit',      kg: 12,  v: 70 },
    { id: 'gasket', name: 'Gasket assortment',         kg: 10,  v: 68 },
    { id: 'tape',   name: 'Repair tape rolls',         kg: 5,   v: 66 },
    { id: 'scrub',  name: 'Scrubber spares',           kg: 95,  v: 60, tag: 'scrub',  mid: true },
    { id: 'horn',   name: 'High-gain feed horn',       kg: 90,  v: 58, tag: 'dish',   mid: true },
    { id: 'cryo',   name: 'Cryo seals',                kg: 85,  v: 56, tag: 'sensor', mid: true },
    { id: 'solar',  name: 'Spare solar blanket',       kg: 130, v: 50 },
    { id: 'suit',   name: 'Spare suit parts crate',    kg: 125, v: 48 },
    { id: 'batt',   name: 'Battery pack',            kg: 120, v: 46 },
    { id: 'tools',  name: 'Workshop tool crate',       kg: 115, v: 44 },
    { id: 'lioh',   name: 'LiOH canister pallet',      kg: 110, v: 42 },
    { id: 'food',   name: 'Food pallet',               kg: 105, v: 40 },
    { id: 'water',  name: 'Water recycler spares',     kg: 100, v: 38 },
    { id: 'cable',  name: 'Power cable spool',         kg: 80,  v: 36 },
    { id: 'fan',    name: 'Spare fan assembly',        kg: 75,  v: 34 },
    { id: 'filter', name: 'Dust filter crate',         kg: 72,  v: 32 }
  ],
  /* mitigation tags → risk cards they can buy down (only cards actually on the player's board flip) */
  tags: {
    scrub:  { label: 'Scrubber spares', ids: ['b2_opt_a', 'b2_single_string'], rx: /scrubber|cartridge resupply/i },
    sensor: { label: 'Cryo seals', ids: ['b4_single_sensor'], rx: /thermal sensor/i },
    dish:   { label: 'High-gain feed horn', ids: ['b5_dish_pointing'], rx: /dish pointing/i }
  },
  toy: {
    avi: 'Aha! Greedy grabbed the giant 210 kg spare pump first and stranded 65 kilos of empty bay! If I swap it for three medium crates—scrubber spares, cryo seals, and high-gain feed horn—I hit 495 kilos and flip THREE amber Risk cards to green REDUCED!',
    aviVid: 'hm_s2_avi1',
    kay: 'Classic knapsack problem: grabbing the biggest prize first can waste space. Check the whole combination. Now—Formal Risk Review #2 is open on the right, with the 1–9 board scores so you can see which spares buy down the biggest threats.',
    kayVid: 'hm_s2_kay1'
  },
  ships: [
    { k: 'reliable', name: 'Shelf-Stock Reliable', p: 0.92, payoff: 100, lands: 'lands Sol 176 · mid-conjunction', desc: 'Shelf-stock hardware, proven lander. 92% arrival.' },
    { k: 'fast', name: 'Custom Fast', p: 0.75, payoff: 100, lands: 'lands Sol 162', desc: 'Custom-built fast profile, arrives earlier. 75% arrival.' }
  ],
  shipLines: {
    kay: 'Avi compares two Hermes launch profiles using Expected Value: Shelf-Stock Reliable (92% arrival, lands Sol 176 mid-conjunction) vs. Custom Fast (75% arrival, lands Sol 162).',
    avi: 'Let’s do expected value: 0.92 times full mission survival beats 0.75 even if the fast ship shaves six sols—a quarter chance of losing the whole cargo bay is brutal.',
    aviVid: 'hm_s3_avi1',
    kay2: 'Solid call. Expected value weighs odds against payoff, not just best-case wishful thinking. Manifest locked and beamed to Houston!',
    kay2Vid: 'hm_s3_kay1'
  },
  review: {
    kay1: 'Formal Risk Review number two. Every card still open from Legs 1 and 2 is on the board, scored from 1 to 9.',
    kay1Vid: 'hm_s4_kay1',
    kay2: 'Spares you packed for Hermes are tagged for REDUCED mitigation. They matter a lot when trouble finds Hermes later.',
    kay2Vid: 'hm_s4_kay2'
  },
  sneak: {
    scene: 'Behind Avi’s back, Yo quietly scribbles a tiny 50-gram note in the sensor-foam margin—maple syrup packet + spare guitar string—and giggles.',
    yo: 'Hee hee. Fifty grams. Nobody will ever notice.',
    yoVid: 'hm_s5_yo1'
  },
  quiz: {
    prompt: 'So, what goes in your Got It notes?',
    /* scrambled: right answer at index 2 */
    options: [
      { id: 'irrel', text: 'Mars and Earth line up for cheap transfers about every twenty-six months.', exp: 'KAY: “True, and it’s why Hermes is catching the tail of a fast window, but not how you pack the bay.”' },
      { id: 'close', text: 'Always pick the lightest crates so you can fit the highest number of items.', exp: 'KAY: “A bay full of feathers has lots of items and zero rocket spares.”' },
      { id: 'right', right: true, text: 'Grabbing the biggest prize first can waste space; check the whole combination and weigh odds against payoff.', exp: 'Filed to Got It notes! Knapsack packing + expected value.' },
      { id: 'goofy', text: 'Pack 500 kilograms of baby back ribs and figure out the rocket later.', exp: 'KAY: “Yo voted yes; physics voted no.”' }
    ],
    more: [
      { concept: 'Concept · Knapsack (Greedy vs. Optimal)',
        q: 'You have 10 kg of space left and crates of (6 kg, value 60) and two crates of (5 kg, value 45 each). What does a greedy algorithm pick, and what is optimal?',
        /* scrambled: right answer at index 3 */
        options: [
          { id: 'irrel', text: 'Put them in alphabetical order.', exp: 'Sorting doesn’t solve capacity combinations.' },
          { id: 'close', text: 'Greedy always finds the best packing if you sort by weight.', exp: 'Counterexample right above—two 5 kg crates beat one 6 kg crate.' },
          { id: 'goofy', text: 'Strap the extra crate to the outside of the heat shield.', exp: 'Instant barbecue.' },
          { id: 'right', right: true, text: 'Greedy grabs the 6 kg crate (value 60) and wastes 4 kg; optimal packs both 5 kg crates for value 90.', exp: 'Exact—local best-first misses better combinations.' }
        ] },
      { concept: 'Concept · Expected Value',
        q: 'Option 1 has a 90% chance of delivering 100 points; Option 2 has a 50% chance of delivering 140 points. Which has higher expected value?',
        /* scrambled: right answer at index 1 */
        options: [
          { id: 'close', text: 'Option 2 because 140 is bigger than 100.', exp: 'Ignoring the 50% failure rate is how missions end early.' },
          { id: 'right', right: true, text: 'Option 1 (0.9 × 100 = 90) beats Option 2 (0.5 × 140 = 70).', exp: 'Clean math—weigh probability times payoff.' },
          { id: 'irrel', text: 'Whichever ship has a cooler paint job.', exp: 'Paint doesn’t survive orbital insertion.' },
          { id: 'goofy', text: 'Flip a coin twice.', exp: 'Not a Houston-approved guidance method.' }
        ] }
    ]
  }
};
