/* GET HOME · THE CODE: additions on top of assets/js/core/sourcecode-data.js (the law cards carried over from the vault).
   1) Every card gets at least one math pop-up (tools:[...]); the engine also attaches sin/cos/tan/ln/vector/rocket automatically from the equation.
   2) DRAWING CARDS (kind:'draw'): a law plus a live diagram. Field draw = the drawing screen id (#/draw/<id>), see data/drawings.js. */
(function(){
 const by=id=>PW_SC.find(c=>c.id===id);
 const add=(id,t)=>{const c=by(id);if(c)c.tools=(c.tools||[]).concat(t)};
 add('hoop',['hoop']);add('kt',['kt']);add('dalton',['dalton']);add('lioh',['bal_lioh']);add('photo',['bal_photo']);add('sabatier',['bal_sab','o2margin']);
 PW_SC_TOPICS.push('Circuits','Logic');
 PW_SC_BUILDS[10]='BUILD 10 · LIGHT THE FIRE';
 const ins=(afterId,card)=>{const i=PW_SC.findIndex(c=>c.id===afterId);PW_SC.splice(i+1,0,card)};
 ins('kt',{id:'d_hydraulic',ch:1,sub:1,b:'BUILD 1 · HULL',topic:'Structures',kind:'draw',draw:'hydraulic',title:'Pascal: push a little, lift a lot',
  plain:'Squeeze a trapped liquid and the pressure rises the same amount everywhere in it. A small piston can make the pressure; a big piston turns that same pressure into a big force.',
  eq:'\\S{p}{p}=\\dfrac{\\S{F1}{F_1}}{\\S{A1}{A_1}}\\qquad \\S{F2}{F_2}=\\S{p}{p}\\,\\S{A2}{A_2}',eqFull:null,
  sym:[['p','p','pressure in the line, the same at both ends','pascal (Pa)'],['F1','F_1','force on the small piston','newton (N)'],['A1','A_1','area of the small piston','square metre (m\u00b2)'],['F2','F_2','force on the big piston','newton (N)'],['A2','A_2','area of the big piston','square metre (m\u00b2)']],
  ex:'A 2 cm\u00b2 pump piston pushed with 200 N makes 1 MPa in the line. On a 50 cm\u00b2 jack piston that is 5,000 N, enough to lift half a tonne on Earth. The catch: the small piston has to travel 25 times as far.',
  who:'Blaise Pascal (the principle); Joseph Bramah (the hydraulic press, patented 1795)',when:'1650s; 1795',
  limits:'Ignores friction and the weight of the liquid itself. A tall column adds its own pressure at the bottom. Any air bubble in the line squashes, so the lift goes soft.',bonus:''});
 ins('d_hydraulic',{id:'d_circuit',ch:1,sub:1,b:'BUILD 1 · HULL',topic:'Circuits',kind:'draw',draw:'circuit',title:'Ohm: the resistor decides the current',
  plain:'Current only flows round a closed loop. The voltage pushes, the resistor holds back, and the current is the push divided by the hold-back. An LED takes a fixed bite of the voltage first.',
  eq:'\\S{I}{I}=\\dfrac{\\S{V}{V}_{\\text{bat}}-\\S{V}{V}_{\\text{LED}}}{\\S{R}{R}}',eqFull:null,
  sym:[['I','I','current round the loop','ampere (A)'],['V','V','voltage: the push from the battery, minus the bite the LED takes','volt (V)'],['R','R','resistance','ohm (\u03a9)']],
  ex:'9 V battery, LED takes about 2 V, 470 \u03a9 resistor: $I = 7 / 470 \\approx 0.015$ A, about 15 mA. A small LED is happy near 20 mA, so it lives.',
  who:'Georg Ohm',when:'1827',
  limits:'True for resistors, not for the LED itself, which is why we treat its 2 V as a fixed bite. Real batteries sag a little as current rises.',bonus:''});
 ins('d_circuit',{id:'d_gate',ch:1,sub:1,b:'BUILD 1 · HULL',topic:'Logic',kind:'draw',draw:'gate',title:'AND: the airlock interlock',
  plain:'An AND gate says yes only when every input says yes. The outer airlock door may open only if the inner door is shut AND the pressures match. Flip one output and you get NAND, the gate every chip can be built from.',
  eq:'\\S{Y}{Y}=\\S{A}{A}\\cdot \\S{B}{B}\\qquad \\text{NAND: }\\S{Y}{Y}=\\overline{\\S{A}{A}\\cdot \\S{B}{B}}',eqFull:null,
  sym:[['A','A','input A: inner door shut (1) or open (0)','1 or 0'],['B','B','input B: pressures equal (1) or not (0)','1 or 0'],['Y','Y','output: outer door allowed to open','1 or 0']],
  ex:'Inner door shut (1), pressure still high (0): $1 \\cdot 0 = 0$, the outer door stays locked. Both 1: it may open. Four input pairs, one yes.',
  who:'George Boole (the algebra); Henry Sheffer showed NAND alone is enough',when:'1854; 1913',
  limits:'A gate trusts its inputs. A stuck sensor that always reads "shut" defeats the interlock, which is why the stress test checks a stuck input too.',bonus:''});
 PW_SC.push({id:'d_beam',ch:10,sub:1,b:'BUILD 10 · LIGHT THE FIRE',topic:'Structures',kind:'draw',draw:'beam',title:'A beam under a spread load',
  plain:'A beam resting on two supports carries a load spread along it. Each support takes half. The beam bends most in the middle, where the bending moment peaks.',
  eq:'\\S{R}{R}=\\dfrac{\\S{w}{w}\\,\\S{L}{L}}{2}\\qquad \\S{M}{M}_{\\max}=\\dfrac{\\S{w}{w}\\,\\S{L}{L}^{2}}{8}',eqFull:null,
  sym:[['R','R','force each support pushes up with','newton (N)'],['w','w','load per metre of beam','newton per metre (N/m)'],['L','L','span between the supports','metre (m)'],['M','M','bending moment: how hard the load tries to bend the beam','newton metre (N\u00b7m)']],
  ex:'A 10 m floor beam with 4 kN per metre: each support takes 20 kN, and the middle sees $4 \\times 100 / 8 = 50$ kN\u00b7m of bending.',
  who:'Galileo (first beam strength study); Euler and Bernoulli (the beam theory used today)',when:'1638; about 1750',
  limits:'Assumes a straight beam that bends only a little and stays elastic. Point loads, overhangs or fixed ends change the numbers.',bonus:''});
  /* v12.0 · BUILD 7: FUEL FACTORY — Code Law #14 Sabatier Mass Balance + Limiting Reagent & O2 Margin holo */
  PW_SC_BUILDS[7] = 'BUILD 7 · FUEL FACTORY';
})();
/* Build 2 drawing card: hysteresis (the IF/ELSE rule with two thresholds), decrypted with build 2's laws */
(function(){const i=PW_SC.findIndex(c=>c.id==='photo');PW_SC.splice(i+1,0,{id:'d_hyst',ch:2,sub:1,b:'BUILD 2 · AIR',topic:'Logic',kind:'draw',draw:'hyst',title:'Hysteresis: two numbers stop the chatter',
 plain:'A rule that switches at one number flips back and forth when a wobbly reading sits near it. Give it two numbers, one to switch on and a lower one to switch off, and let it remember what it was doing in between.',
 eq:'\\text{ON if } \\S{c}{c}>\\S{con}{c_{\\text{on}}},\\quad \\text{OFF if } \\S{c}{c}<\\S{coff}{c_{\\text{off}}}',eqFull:null,
 sym:[['c','c','the CO\u2082 reading','parts per million (ppm)'],['con','c_{\\text{on}}','the number that switches the fan on','ppm'],['coff','c_{\\text{off}}','the lower number that switches it off','ppm']],
 ex:'The sensor wobbles about 300 ppm top to bottom. ON at 4,600 and OFF at 4,000 leaves a 600 ppm gap: the fan switches a handful of times in 20 minutes instead of hundreds.',
 who:'The on-off controller with a dead band, as in a home thermostat',when:'everyday control',
 limits:'The gap must be wider than the sensor noise, but every extra ppm of gap lets the CO\u2082 swing further. A sensor stuck at one value fools any rule; that needs a second sensor.',bonus:''})})();

/* Build 3 laws: Code Law #5 (Ohm's Law & Wire Heat I²R) and Code Law #6 (Finite State Machine) */
(function(){
  const idx = PW_SC.findIndex(c => c.id === 'sunangle');
  const pos = idx >= 0 ? idx : PW_SC.length;
  PW_SC.splice(pos, 0,
    {
      id: 'ohm_loss', ch: 3, sub: 1, b: 'BUILD 3 · POWER', topic: 'Power', kind: 'law',
      title: 'Ohm’s Law & Wire Heat (I²R)', tools: ['ohm'],
      plain: 'Current times resistance gives voltage drop, and wire heat grows with the square of current. Raising voltage lets you deliver the same watts at lower current — slashing cable heat loss.',
      eq: 'V = \\S{I}{I}\\cdot\\S{R}{R},\\qquad P_{\\text{loss}} = \\S{I}{I}^2\\cdot\\S{R}{R}',
      eqFull: null,
      sym: [['V','V','voltage push across the bus','volt (V)'],['I','I','current flowing in the cable','amp (A)'],['R','R','cable resistance','ohm (Ω)'],['P','P_{\\text{loss}}','power wasted as wire heat','watt (W)']],
      ex: 'Push 1,200 W down a 0.66 Ω cable: at 24 V you need 50 A (1,650 W burned as heat!). At 144 V you need only 8.3 A — just 46 W lost.',
      who: 'Georg Ohm (1827); James Prescott Joule (1841)', when: '1827; 1841',
      limits: 'Applies to ohmic conductors at steady DC; real cables also warm up and slightly increase resistance as they heat.', bonus: ''
    },
    {
      id: 'fsm_power', ch: 3, sub: 1, b: 'BUILD 3 · POWER', topic: 'Logic', kind: 'law',
      title: 'Finite State Machine (Storm Power Control)', tools: ['fsm'],
      plain: 'A state machine defines a small set of explicit modes (DAY, NIGHT, STORM), which loads are allowed in each mode, and clean trigger rules that switch between them — so critical life support can never land in a half-broken state.',
      eq: '\\text{State} + \\text{Trigger} \\longrightarrow \\text{Next State} + \\text{Active Load Mask}',
      eqFull: null,
      sym: [['S','\\text{State}','current operating mode (DAY, NIGHT, STORM)','mode'],['T','\\text{Trigger}','sensor rule (e.g., Dust > 70%)','boolean'],['M','\\text{Load Mask}','exact relays kept ON in that mode','bitmask']],
      ex: 'When dust exceeds 70%, the controller jumps cleanly from DAY to STORM, shedding the workshop welder and grow lights while keeping the med pods and CO₂ scrubber locked ON.',
      who: 'Edward F. Moore & George H. Mealy (1955–1956); real flight-software discipline', when: '1955',
      limits: 'Triggers need hysteresis or confirmation timers so noisy sensors cannot thrash back and forth between states.', bonus: ''
    }
  );
})();

/* Build 4 law: Code Law #7 (Three Heat Paths & Sensor Placement / Redundancy) */
(function(){
  const idx = PW_SC.findIndex(c => c.id === 'fsm_power');
  const pos = idx >= 0 ? idx + 1 : PW_SC.length;
  PW_SC.splice(pos, 0, {
    id: 'heat_paths', ch: 4, sub: 1, b: 'BUILD 4 · THERMAL', topic: 'Thermal', kind: 'law',
    title: 'Three Heat Paths & Sensor Redundancy', tools: ['heat3'],
    plain: 'Heat escapes a habitat by three independent paths: conduction through solid ribs, convection in moving air, and infrared radiation to the cold sky. Insulation never creates heat—it slows the leak and buys time. A healthy thermometer bolted to a cold rib still lies, so pair honest placement with a second independent probe.',
    eq: 'Q_{\\text{cond}} \\propto \\dfrac{\\Delta \\S{T}{T}}{\\S{d}{d}},\\qquad Q_{\\text{rad}} \\propto \\S{e}{\\varepsilon}\\cdot \\S{A}{A}\\cdot \\S{T}{T}^4',
    eqFull: null,
    sym: [
      ['T','T','temperature (Kelvin for radiation T⁴)','K or °C'],
      ['d','d','insulation thickness slowing conduction','cm or m'],
      ['e','\\varepsilon','surface emissivity (0.08 shiny Mylar to 0.92 matte black)','0 to 1'],
      ['A','A','exposed radiating area (set by exterior flap)','m²']
    ],
    ex: 'At −90 °C outside (ΔT = 111 K), 14 cm of insulation + shiny Mylar (ε = 0.08) + closed radiator flap slashes total night heat loss from ~1,800 W down to ~540 W (~38% heater duty).',
    who: 'Joseph Fourier (conduction, 1822); Josef Stefan & Ludwig Boltzmann (radiation, 1879)', when: '1822; 1879',
    limits: 'Radiation scales with absolute temperature in Kelvin (T⁴). Dual-probe sanity checks catch single-sensor faults only when the two probes are independent and not sharing the same cold bridge.', bonus: ''
  });

  /* BUILD 5 · PHONE HOME (Code Law #8 Inverse-Square Signal Drop & Code Law #9 Loop with Condition) */
  PW_SC_BUILDS[5] = 'BUILD 5 · PHONE HOME';
  if (PW_SC_ORDER.indexOf(5) < 0) {
    const i4 = PW_SC_ORDER.indexOf(4);
    PW_SC_ORDER.splice(i4 >= 0 ? i4 + 1 : PW_SC_ORDER.length, 0, 5);
  }
  PW_SC_KAY['5.1'] = 'Space does not muffle radio waves—it just spreads them over a bigger sphere. Aim narrow and let a loop do the sweeping.';
  PW_SC.push({
    id: 'b5_invsq', ch: 5, sub: 1, b: 'BUILD 5 · PHONE HOME', topic: 'Power', kind: 'law', tools: ['invsq'],
    title: 'Inverse-Square Signal Drop & Light Delay',
    plain: 'Radio energy spreads out over the surface of a growing sphere, so signal strength drops with the square of distance (1 / d²). Narrowing the dish beam focuses gain G to beat the distance loss, while light speed c sets an unavoidable round-trip delay.',
    eq: 'S \\propto \\dfrac{\\S{G}{G}}{\\S{d}{d}^2}\\qquad t_{\\text{RT}} = \\dfrac{2\\,\\S{d}{d}}{\\S{c}{c}}', eqFull: null,
    sym: [
      ['S', 'S', 'received signal strength at the dish', 'relative power / dBm'],
      ['G', 'G', 'antenna dish gain (higher for a narrower beam)', 'ratio / dB'],
      ['d', 'd', 'Earth–Mars distance along their orbits', 'AU or km'],
      ['c', 'c', 'speed of light in vacuum (300,000 km/s)', 'km/s']
    ],
    ex: 'Move Earth 3× farther away and the signal falls by 3² = 9× (−9.5 dB). At 1.45 AU (217 million km), one-way light delay is 12 min 05 s — 24 min 10 s round-trip.',
    who: 'Johannes Kepler (elliptical orbits, 1609); James Clerk Maxwell & Heinrich Hertz (radio waves, 1865–1888)', when: '1609; 1888',
    limits: 'Assumes line-of-sight through vacuum. When the Sun passes directly between Earth and Mars (solar conjunction), plasma noise blocks the link regardless of dish gain.', bonus: ''
  });
  PW_SC.push({
    id: 'b5_loop', ch: 5, sub: 1, b: 'BUILD 5 · PHONE HOME', topic: 'Control', kind: 'law', tools: ['scanloop'],
    title: 'Loop with Condition (Sky-Scan Search)',
    plain: 'A WHILE condition wrapped around nested FOR loops automates a systematic search across azimuth and elevation, recording the strongest peak and stopping as soon as carrier lock exceeds threshold. Step size must be no wider than the dish beam, or the scan can skip right over Earth.',
    eq: '\\text{WHILE } \\S{S}{S} < \\S{T}{T_{\\text{lock}}}:\\; \\text{step}(\\S{dt}{\\Delta\\theta})', eqFull: null,
    sym: [
      ['S', 'S', 'measured carrier signal strength at current pointing', 'dBm'],
      ['T', 'T_{\\text{lock}}', 'minimum signal threshold required for carrier lock', 'dBm'],
      ['dt', '\\Delta\\theta', 'angular step size of each dish move (1°, 2°, or 5°)', 'degrees (°)']
    ],
    ex: 'With a 2° narrow beam, a 5° scan step jumps straight over Earth at (48°, 22°). A 2° step hits the peak cleanly while using far less battery than a 1° micro-sweep.',
    who: 'Structured control flow & Deep Space Network conical-scan tracking', when: '1960s',
    limits: 'Always include a loop bound or timeout so a dead transmitter or blocked sky never drains the battery spinning forever.', bonus: ''
  });
  /* Sort PW_SC cleanly in mission order (PW_SC_ORDER) while keeping relative order within each build */
  const ordIdx = ch => { const i = window.PW_SC_ORDER.indexOf(ch); return i < 0 ? 999 : i; };
  const indexed = PW_SC.map((c, i) => ({ c, i }));
  indexed.sort((a, b) => (ordIdx(a.c.ch) - ordIdx(b.c.ch)) || (a.i - b.i));
  PW_SC.splice(0, PW_SC.length, ...indexed.map(x => x.c));
})();

/* v10.8 · HERMES RESUPPLY MANIFEST: Code Law #10 (Knapsack Packing & Expected Value) */
(function(){
  PW_SC_BUILDS['H'] = 'HERMES MANIFEST';
  if (PW_SC_ORDER.indexOf('H') < 0) {
    const i5 = PW_SC_ORDER.indexOf(5);
    PW_SC_ORDER.splice(i5 >= 0 ? i5 + 1 : PW_SC_ORDER.length, 0, 'H');
  }
  PW_SC_KAY['H.1'] = 'Greedy grabs the biggest prize first. The smart packer checks the whole combination, then weighs odds against payoff.';
  PW_SC.push({
    id: 'hm_knapsack', ch: 'H', sub: 1, b: 'HERMES MANIFEST', topic: 'Logic', kind: 'law', tools: ['knapsack'],
    title: 'Knapsack Packing & Expected Value',
    plain: 'A knapsack problem packs the most value into a limited capacity, here the Hermes bay of 500 kg. A greedy rule takes the highest-value crate first and can strand space that a better combination would have filled, so check the whole combination. Expected value weighs each option by its odds: probability times payoff, not the best case alone.',
    eq: 'V = \\sum \\S{v}{v_i}\\;\\text{with}\\;\\sum \\S{m}{m_i} \\le \\S{C}{C}\\qquad EV = \\S{p}{p}\\times \\S{V}{V}', eqFull: null,
    sym: [
      ['v', 'v_i', 'mission value of crate i', 'points'],
      ['m', 'm_i', 'mass of crate i', 'kg'],
      ['C', 'C', 'cargo bay capacity (Hermes: 500 kg)', 'kg'],
      ['p', 'p', 'probability the option succeeds (arrival chance)', '0 to 1']
    ],
    ex: 'Greedy grabs the 210 kg giant spare pump first and packs 435 kg, stranding 65 kg. Swapping the pump for three medium crates (scrubber spares, cryo seals, high-gain feed horn) reaches 495 kg. Shelf-Stock Reliable: 0.92 × 100 = 92 beats Custom Fast: 0.75 × 100 = 75.',
    who: 'Knapsack optimization; expected value (Blaise Pascal & Pierre de Fermat, 1654)', when: '1654',
    limits: 'Greedy is fast but not always best. Checking every combination grows quickly with the number of crates, so real planners use smarter search.', bonus: ''
  });
})();

/* v11.0 · BUILD 6: FIND WATER — Code Laws #11, #12, #13 (A-Frame Trig, Winch Gears & Work, 2:1 Electrolysis) */
(function(){
  PW_SC_BUILDS[6] = 'BUILD 6 · FIND WATER';
  if (PW_SC_ORDER.indexOf(6) < 0) {
    const iH = PW_SC_ORDER.indexOf('H');
    PW_SC_ORDER.splice(iH >= 0 ? iH + 1 : PW_SC_ORDER.length, 0, 6);
  }
  PW_SC_KAY['6.1'] = 'Geometry saves steel, gears trade speed for force at the same work, and chemistry counts molecules two to one.';
  PW_SC.push({
    id: 'c11_trig', ch: 6, sub: 1, b: 'BUILD 6 · FIND WATER', topic: 'Mechanics', kind: 'law', tools: ['aframe'],
    title: 'Cable Tension vs. Angle (A-Frame Trig)',
    plain: 'Only the vertical slice of cable pull—sin(θ)—lifts the weight. Make the hoist cable shallow and sin(θ) shrinks toward zero, so cable tension explodes far past the weight of the load. Raising the A-frame legs past 55° drops tension cleanly into the safe zone.',
    eq: '\\S{T}{T} = \\dfrac{\\S{W}{W}}{2\\,\\sin(\\S{th}{\\theta})}', eqFull: null,
    sym: [
      ['T', 'T', 'tension pulling along each hoist cable leg', 'N'],
      ['W', 'W', 'weight of the ice block or stalled drill rig', 'N'],
      ['th', '\theta', 'cable angle above the horizontal crater rim', 'degrees (°)']
    ],
    ex: 'For a 1,200 N ice block: at θ = 12°, sin(12°) = 0.208 and T = 2,886 N (snap!). Raise the A-frame to θ = 65°: sin(65°) = 0.906 and T drops to 662 N.',
    who: 'Vector statics & trigonometry (Simon Stevin, 1586)', when: '1586',
    limits: 'Assumes symmetric two-leg cable geometry and negligible cable sag or friction at the pulley.', bonus: ''
  });
  PW_SC.push({
    id: 'c12_gear', ch: 6, sub: 1, b: 'BUILD 6 · FIND WATER', topic: 'Mechanics', kind: 'law', tools: ['winch'],
    title: 'Gear Ratio, Torque & Conservation of Work',
    plain: 'Meshing winch gears multiply output torque by the gear ratio while slowing the drum by the exact same ratio. Work (Force times Distance) stays identical—gears never create free energy, they trade speed for force.',
    eq: '\\S{To}{\\tau_{\\text{out}}} = \\S{Ti}{\\tau_{\\text{in}}}\\times \\S{r}{R}\\qquad \\S{Wk}{W} = \\S{F}{F}\\times \\S{d}{d}', eqFull: null,
    sym: [
      ['To', '\tau_{\text{out}}', 'output torque turning the winch drum', 'N·m'],
      ['Ti', '\tau_{\text{in}}', 'input torque from the rover motor', 'N·m'],
      ['r', 'R', 'gear ratio (1:1, 3:1, 6:1, or 12:1)', 'ratio'],
      ['Wk', 'W', 'total mechanical work to lift the load 30 m', 'J'],
      ['F', 'F', 'lifting force equal to the load weight', 'N'],
      ['d', 'd', 'vertical lift distance up the crater wall', 'm']
    ],
    ex: 'With a 100 N·m motor and 6:1 winch gears, drum torque climbs to 600 N·m while drum speed drops 6×. Lifting 1,200 N up 30 m still takes exactly 36,000 J.',
    who: 'Archimedes (mechanical advantage) & James Prescott Joule (work conservation)', when: 'c. 250 BCE; 1843',
    limits: 'Real gearboxes lose a few percent to tooth friction, so slightly more electrical energy enters than mechanical work leaves.', bonus: ''
  });
  PW_SC.push({
    id: 'c13_elec', ch: 6, sub: 1, b: 'BUILD 6 · FIND WATER', topic: 'Chemistry', kind: 'law', tools: ['electrolysis'],
    title: 'One-Way Diodes & 2:1 Water Electrolysis',
    plain: 'A one-way diode blocks backwards battery polarity harmlessly without blowing a fuse. Under forward DC current, water electrolysis splits every two H₂O molecules into two H₂ gas molecules and one O₂ gas molecule, filling the hydrogen tube to exactly twice the height of the oxygen tube.',
    eq: '2\\,\\S{h2o}{\\text{H}_2\\text{O}} \\longrightarrow 2\\,\\S{h2}{\\text{H}_2} + \\S{o2}{\\text{O}_2}', eqFull: null,
    sym: [
      ['h2o', '\text{H}_2\text{O}', 'liquid melted crater water fed into the cell', 'molecules'],
      ['h2', '\text{H}_2', 'hydrogen gas collected at the cathode (2 volumes)', 'mL'],
      ['o2', '\text{O}_2', 'oxygen gas collected at the anode (1 volume)', 'mL']
    ],
    ex: 'Run 16 A forward through a diode-protected cell: when the O₂ column reaches 30 mL, the H₂ column stands at exactly 60 mL—a pure 2:1 stoichiometric ratio.',
    who: 'William Nicholson & Anthony Carlisle (water electrolysis, 1800); Amedeo Avogadro (1811)', when: '1800',
    limits: 'Requires DC current above ~1.23 V (practically ~1.8 V with overpotential) and a conductive electrolyte.', bonus: ''
  });
})();

/* v13.0 · BUILD 8: CODE THE ROVER BRAIN — Code Law #15 (Route Search Function & Checksum Integrity) */
(function(){
  PW_SC_BUILDS[8] = 'BUILD 8 · CODE THE ROVER BRAIN';
  if (PW_SC_ORDER.indexOf(8) < 0) {
    const i7 = PW_SC_ORDER.indexOf(7);
    PW_SC_ORDER.splice(i7 >= 0 ? i7 + 1 : PW_SC_ORDER.length, 0, 8);
  }
  PW_SC_KAY['8.1'] = 'Good search heuristics save steps, untangling multi-stop loops saves energy, and checksums catch corrupted data before hardware obeys a lie.';
  PW_SC.push({
    id: 'c15_route', ch: 8, sub: 1, b: 'BUILD 8 · CODE THE ROVER BRAIN', topic: 'Logic', kind: 'law', tools: ['route', 'checksum'],
    title: 'Route Search Function & Checksum Integrity',
    plain: 'A modular find_path(start, goal) function swaps only its frontier rule: LIFO Stack (DFS) dives deep, FIFO Queue (BFS) ripples evenly, Dijkstra tracks terrain cost, and A* adds an admissible distance heuristic to cut checked squares by over 70% while skirting soft sand. Uncrossing a multi-stop loop saves battery, and a mod-10 digit-sum checksum rejects corrupted radio waypoints before the rover moves.',
    eq: '\\S{f}{f(n)} = \\S{g}{g(n)} + \\S{h}{h(n)}\\qquad \\S{c}{\\text{checksum}} = \\left(\\sum d_i\\right) \\bmod 10', eqFull: null,
    sym: [
      ['f', 'f(n)', 'total estimated priority score for candidate square n', 'cost'],
      ['g', 'g(n)', 'terrain cost paid so far (dust 1, gravel 3, soft sand 8)', 'cost'],
      ['h', 'h(n)', 'heuristic distance remaining to goal square', 'squares'],
      ['c', 'checksum', 'last digit (mod 10) of waypoint digit sum for radio integrity', '0 to 9']
    ],
    ex: 'On Ada’s 16×12 Mars grid, BFS checks 118 squares and crosses soft sand; A* (w = 1.0) checks 28 squares (−76%) with zero sand traps. Waypoint 48, 12 sums 4+8+1+2 = 15 → checksum 5; static-flipped 98, 12 sums 20 → 0 ≠ 5 and is rejected.',
    who: 'Ada Lovelace (1843 algorithm); Edsger Dijkstra (1959); Hart, Nilsson & Raphael (A*, 1968)', when: '1843; 1959; 1968',
    limits: 'An overestimating heuristic (w > 1) can panic into high-cost terrain; a simple mod-10 checksum detects single-digit errors so you can resend, rather than correcting them automatically.', bonus: ''
  });
})();

/* v14.0 · BUILD 9: COLD STORAGE — Code Law #16 (Ideal Gas Law & Latent Heat) and #17 (Stress–Strain & Factor of Safety) */
(function(){
  PW_SC_BUILDS[9] = 'BUILD 9 · COLD STORAGE';
  if (PW_SC_ORDER.indexOf(9) < 0) {
    const i8 = PW_SC_ORDER.indexOf(8);
    PW_SC_ORDER.splice(i8 >= 0 ? i8 + 1 : PW_SC_ORDER.length, 0, 9);
  }
  PW_SC_KAY['9.1'] = 'Latent heat boils the liquid, and the ideal gas law turns trapped boil-off into pressure. Keep heat out, or vent before the tank pops.';
  PW_SC_KAY['9.2'] = 'Test materials at the temperature they will live in: cold can turn a tough metal brittle. Leave a factor of safety between design stress and ultimate strength.';
  PW_SC.push({
    id: 'c16_idealgas', ch: 9, sub: 1, b: 'BUILD 9 · COLD STORAGE', topic: 'Thermodynamics', kind: 'law', tools: ['idealgas'],
    title: 'Ideal Gas Law & Latent Heat of Vaporization',
    plain: 'Heat leaking into a cryogenic tank is absorbed as latent heat, boiling liquid into gas without warming it much. Inside a closed tank of fixed volume, every bit of boiled-off liquid adds gas molecules, so n climbs and the ideal gas law drives the pressure straight up toward the relief valve. Multi-layer insulation and a cryocooler cut the heat leak and the boil-off.',
    eq: '\\S{P}{P}\\cdot \\S{V}{V} = \\S{n}{n}\\cdot \\S{R}{R}\\cdot \\S{T}{T}\\qquad \\S{Q}{Q} = \\S{m}{m}\\cdot \\S{L}{L}', eqFull: null,
    sym: [
      ['P', 'P', 'pressure of the gas above the liquid', 'kPa'],
      ['V', 'V', 'gas volume inside the closed tank', 'm³'],
      ['n', 'n', 'amount of gas (molecules) in the tank', 'mol'],
      ['R', 'R', 'ideal gas constant, 8.314', 'J/(mol·K)'],
      ['T', 'T', 'absolute temperature of the gas', 'K'],
      ['Q', 'Q', 'heat absorbed to boil the liquid', 'kJ'],
      ['m', 'm', 'mass of liquid boiled off', 'kg'],
      ['L', 'L', 'latent heat of vaporization (about 213 kJ/kg for oxygen)', 'kJ/kg']
    ],
    ex: 'Boiling 1 kg of liquid oxygen makes about 31 mol of gas. At the same pressure that liquid took about 0.9 L; as gas at room conditions it would fill about 700 L, hundreds of times more.',
    who: 'Benoît Paul Émile Clapeyron (ideal gas law, 1834); Joseph Black (latent heat, 1761)', when: '1761; 1834',
    limits: 'The ideal gas law is a good approximation for the cold, low-pressure gas above the liquid; real gases deviate near liquefaction.', bonus: ''
  });
  PW_SC.push({
    id: 'c17_stress', ch: 9, sub: 2, b: 'BUILD 9 · COLD STORAGE', topic: 'Materials', kind: 'law', tools: ['stressstrain'],
    title: 'Stress–Strain & Factor of Safety',
    plain: 'A stress–strain curve shows how a material stretches as it is pulled. A ductile metal stretches a lot and bends before it breaks; a brittle one snaps after almost no stretch. Carbon steel turns brittle at liquid-oxygen temperature (−183 °C), while 304L stainless stays tough. The factor of safety keeps the design stress well below the ultimate strength, and a proof test at 1.5× working pressure checks the real tank.',
    eq: '\\S{sd}{\\sigma_{\\text{design}}} = \\dfrac{\\S{su}{\\sigma_{\\text{ultimate}}}}{\\S{fos}{\\text{FoS}}}', eqFull: null,
    sym: [
      ['sd', '\\sigma_{\\text{design}}', 'highest stress the design is allowed to carry', 'MPa'],
      ['su', '\\sigma_{\\text{ultimate}}', 'ultimate strength: stress where the material breaks', 'MPa'],
      ['fos', '\\text{FoS}', 'factor of safety', 'ratio']
    ],
    ex: '304L stainless with ultimate strength about 650 MPa and FoS 1.5: design stress about 433 MPa. A 4 mm wall on a 1.5 m radius tank at the 300 kPa proof pressure carries about 113 MPa, well below it.',
    who: 'Stress–strain testing (MIT 2.001; OpenStax University Physics 1 §12.3)', when: 'modern',
    limits: 'Strength and toughness depend on temperature, so the curve must be measured at the real operating temperature.', bonus: ''
  });
})();


/* v15.0 · BUILD 10: LIGHT THE FIRE — Code Law #18 (Continuity in a Nozzle · Structural Truss & Beam Section) and #19 (Resonance + reused Build 3 Finite State Machine) */
(function(){
  PW_SC_BUILDS[10] = 'BUILD 10 · LIGHT THE FIRE';
  if (PW_SC_ORDER.indexOf(10) < 0) {
    const i9 = PW_SC_ORDER.indexOf(9);
    PW_SC_ORDER.splice(i9 >= 0 ? i9 + 1 : PW_SC_ORDER.length, 0, 10);
  }
  PW_SC_KAY['10.1'] = 'The same mass flows through every slice of the nozzle each second, so a narrow throat speeds the gas up to Mach 1 and the widening bell speeds it up further. Triangles make a frame rigid, and steel placed far from the center makes a beam stiff.';
  PW_SC_KAY['10.2'] = 'A structure shakes hardest when a push repeats at its own natural frequency. Stiffen it to move that frequency away. A state machine keeps every ignition step in order, with an ABORT exit from every active state.';
  PW_SC.push({
    id: 'c18_nozzle', ch: 10, sub: 1, b: 'BUILD 10 · LIGHT THE FIRE', topic: 'Propulsion & Structures', kind: 'law', tools: ['nozzle', 'trussbeam'],
    title: 'Continuity in a Nozzle · Structural Truss & Beam Section',
    plain: 'Continuity says the same mass of gas passes every slice of the nozzle each second. Where the area A shrinks, the speed v must rise, so the throat squeezes the hot gas up to Mach 1; past the throat, supersonic gas speeds up further as the bell widens, and thrust is mass flow times exhaust speed. A square frame can fold sideways, but triangles cannot, so diagonal braces turn the test-stand frame into a rigid truss. For the same mass of steel, an I-beam puts most of its steel far from the center and bends far less than a flat plate.',
    eq: '\\dot{\\S{m}{m}} = \\S{r}{\\rho}\\cdot \\S{A}{A}\\cdot \\S{v}{v}\\qquad F = \\dot{\\S{m}{m}}\\cdot \\S{ve}{v_e}', eqFull: null,
    sym: [
      ['m', '\\dot{m}', 'mass flow rate: mass of gas passing a slice each second', 'kg/s'],
      ['r', '\\rho', 'density of the gas', 'kg/m³'],
      ['A', 'A', 'cross-sectional area of the nozzle at that slice', 'm²'],
      ['v', 'v', 'speed of the gas at that slice', 'm/s'],
      ['ve', 'v_e', 'exhaust speed at the bell exit', 'm/s'],
      ['F', 'F', 'rocket thrust', 'N']
    ],
    ex: 'On the Engine Bench at the start: mass flow 143.97 kg/s times exhaust speed 4222 m/s gives about 607.9 kN of thrust. A flat bar of the same mass bends like a ruler, while the I-beam barely twitches.',
    who: 'Carl Gustaf Patrik de Laval (converging-diverging nozzle, 1888); structural truss analysis (MIT 2.001)', when: '1888',
    limits: 'Continuity assumes steady flow; a bell matched to one ambient pressure is under-expanded or over-expanded at other pressures.', bonus: ''
  });
  PW_SC.push({
    id: 'c19_resonance', ch: 10, sub: 2, b: 'BUILD 10 · LIGHT THE FIRE', topic: 'Vibration & Logic', kind: 'law', tools: ['resonance', 'fsm'],
    title: 'Resonance + Reused Build 3 Finite State Machine',
    plain: 'Every structure rings at its own natural frequency f₀, set by its stiffness k and its mass m. When the engine rumble matches that frequency, each push lands in rhythm and the shaking grows, like pushing a swing at the right beat. Stiffening the stand raises f₀ away from the 42 Hz rumble. The ignition sequence reuses the Build 3 finite state machine: the next state depends only on the current state and the trigger, and every active state has an ABORT exit to SAFE.',
    eq: '\\S{f0}{f_0} = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{\\S{k}{k}}{\\S{m}{m}}}\\qquad \\text{State} + \\text{Trigger} \\rightarrow \\text{Next State}', eqFull: null,
    sym: [
      ['f0', 'f_0', 'natural frequency of the stand', 'Hz'],
      ['k', 'k', 'stiffness of the stand', 'N/m'],
      ['m', 'm', 'mass of the stand and engine', 'kg']
    ],
    ex: 'The bare square frame rings at 42 Hz, right on the engine rumble. Two diagonal braces, the I-beam section and full stand stiffness shift it to 78 Hz, into the green zone (76 Hz and up).',
    who: 'Resonance (MIT 6.002 L15; NCEES FE §9); finite state machines', when: 'modern',
    limits: 'The simple formula describes one main mode; a real stand has several natural frequencies, and damping limits how far the shaking grows.', bonus: ''
  });
})();

/* v16.0 · BUILD 11: FEED THE BEAST — Code Law #20 (Pascal's Law), #21 (Pressure Head & Bernoulli) and #22 (Series Reliability).
   They use their own chapter key 'B11', not 11: the old vault card 'rocket' ("The rocket equation", BUILD 11 · MASS) sits at ch 11 sub 1,
   so Build 11 marks PW_STORE ch.B11 done instead of done(11), and the rocket equation does not unlock from Build 11. */
(function(){
  PW_SC_BUILDS['B11'] = 'BUILD 11 · FEED THE BEAST';
  if (PW_SC_ORDER.indexOf('B11') < 0) {
    const i10 = PW_SC_ORDER.indexOf(10);
    PW_SC_ORDER.splice(i10 >= 0 ? i10 + 1 : PW_SC_ORDER.length, 0, 'B11');
  }
  PW_SC_KAY['B11.1'] = 'Trapped fluid passes pressure on equally, speed costs pressure, and every link in a series chain steals reliability.';
  PW_SC.push({
    id: 'c20_pascal', ch: 'B11', sub: 1, b: 'BUILD 11 · FEED THE BEAST', topic: 'Fluids', kind: 'law', tools: ['pascal'],
    title: 'Pascal\'s Law',
    plain: 'Pressure pushed into a sealed liquid spreads equally to every part of it. The same pressure acts on both pistons of a hydraulic jack, so the force on each piston grows with its area. A big piston with ten times the area of the small one lifts ten times the force, but it moves one tenth as far.',
    eq: '\\S{P}{P} = \\dfrac{\\S{F1}{F_1}}{\\S{A1}{A_1}} = \\dfrac{\\S{F2}{F_2}}{\\S{A2}{A_2}}\\qquad \\S{Fout}{F_{\\text{out}}} = \\S{Fin}{F_{\\text{in}}}\\times\\left(\\dfrac{\\S{D2}{D_2}}{\\S{D1}{D_1}}\\right)^2', eqFull: null,
    sym: [
      ['P', 'P', 'pressure in the sealed fluid, the same everywhere', 'Pa'],
      ['F1', 'F_1', 'force on the small piston (input)', 'N'],
      ['A1', 'A_1', 'area of the small piston', 'm²'],
      ['F2', 'F_2', 'force on the big piston (output)', 'N'],
      ['A2', 'A_2', 'area of the big piston', 'm²'],
      ['D1', 'D_1', 'diameter of the small piston', 'cm'],
      ['D2', 'D_2', 'diameter of the big piston', 'cm']
    ],
    ex: 'Small piston 2 cm, big piston 6 cm: the area ratio is (6 / 2)² = 9. A 100 N push lifts 900 N, and the big piston rises one ninth as far as the small one travels.',
    who: 'Blaise Pascal', when: '1653',
    limits: 'Ignores friction in the seals and the weight of the fluid. Air bubbles in the line squash, so the lift goes soft.', bonus: ''
  });
  PW_SC.push({
    id: 'c21_bernoulli', ch: 'B11', sub: 1, b: 'BUILD 11 · FEED THE BEAST', topic: 'Fluids', kind: 'law', tools: ['bernoulli'],
    title: 'Pressure Head & Bernoulli',
    plain: 'Along a streamline, faster flow means lower pressure. Liquid falling from a tank gains speed and loses pressure head; friction in a narrow suction pipe costs more pressure; and a fast impeller speeds the liquid up again. If the pressure at the pump inlet falls below the liquid\'s vapor pressure, the liquid boils into vapor bubbles even when it is freezing cold. The bubbles collapse as the pressure rises again and hammer tiny pits into the blades. A tall tank, gentle tank pressurization, a wide low-friction suction pipe and an inducer keep the inlet pressure above vapor pressure.',
    eq: '\\S{p}{p} + \\tfrac{1}{2}\\S{r}{\\rho}\\S{v}{v}^2 + \\S{r}{\\rho}\\S{g}{g}\\S{h}{h} = \\text{constant}\\qquad \\S{pin}{p_{\\text{inlet}}} < \\S{pv}{p_{\\text{vapor}}} \\Rightarrow \\text{cavitation}', eqFull: null,
    sym: [
      ['p', 'p', 'static pressure of the liquid', 'Pa'],
      ['r', '\\rho', 'density of the liquid', 'kg/m³'],
      ['v', 'v', 'speed of the liquid', 'm/s'],
      ['g', 'g', 'gravity (Mars: 3.71)', 'm/s²'],
      ['h', 'h', 'height of the liquid above the pump (head)', 'm'],
      ['pin', 'p_{\\text{inlet}}', 'pressure at the pump inlet', 'kPa'],
      ['pv', 'p_{\\text{vapor}}', 'vapor pressure of the liquid at its temperature', 'kPa']
    ],
    ex: 'A 2 m column of liquid oxygen on Mars adds about 8 kPa of head. A skinny suction pipe can lose several kPa to friction, and a fast impeller can pull the inlet below vapor pressure.',
    who: 'Daniel Bernoulli (Bernoulli\'s principle, 1738); net positive suction head (NPSH) in pump engineering', when: '1738',
    limits: 'Bernoulli\'s equation assumes steady flow along a streamline and ignores friction; real pipes lose pressure to friction, more in narrow pipes and at high speed.', bonus: ''
  });
  PW_SC.push({
    id: 'c22_series', ch: 'B11', sub: 1, b: 'BUILD 11 · FEED THE BEAST', topic: 'Reliability', kind: 'law', tools: ['series'],
    title: 'Series Reliability',
    plain: 'Parts in series all have to work: if any one fails, the whole chain fails. So the chain\'s reliability is the product of every part\'s reliability, and every extra link steals some. The failure chance is one minus the chain reliability. Deleting an unneeded part, or adding a spare in parallel, cuts the failure chance.',
    eq: '\\S{Rt}{R_{\\text{total}}} = \\S{R1}{R_1}\\times \\S{R2}{R_2}\\times \\ldots \\times \\S{Rn}{R_n}\\qquad \\S{Fl}{\\text{Fail}} = 1 - \\S{Rt}{R_{\\text{total}}}', eqFull: null,
    sym: [
      ['Rt', 'R_{\\text{total}}', 'reliability of the whole series chain', '0 to 1'],
      ['R1', 'R_1', 'reliability of the first part', '0 to 1'],
      ['Rn', 'R_n', 'reliability of the last part', '0 to 1'],
      ['Fl', '\\text{Fail}', 'chance the chain fails', '0 to 1']
    ],
    ex: 'Six feed-line parts at 0.95 each: 0.95⁶ ≈ 0.735, about 73%, so about a 27% chance the whole feed dies. Deleting the unneeded bypass valve leaves five parts: 0.95⁵ ≈ 0.774.',
    who: 'Reliability engineering (product rule for independent series components)', when: 'modern',
    limits: 'Assumes each part fails independently. Parts that share a cause, like one power fault, can fail together.', bonus: ''
  });
})();

/* v18.3 · PHASE 1: Leg 5 Code Laws (#23 to #30), 3 Interlude Laws, unreachable-card fixes, & topic/order normalization */
(function(){
  /* Relocate unreachable 'rocket' (old ch:11) -> Build 12 Law #23 (Rocket Equation & Staging) */
  const rkt = PW_SC.find(c => c.id === 'rocket');
  if (rkt) {
    rkt.ch = 12;
    rkt.b = 'BUILD 12 · EVERY GRAM COUNTS';
    rkt.topic = 'Propulsion';
    rkt.kind = 'law';
    rkt.title = 'The Rocket Equation & Staging';
    rkt.tools = Array.from(new Set((rkt.tools || []).concat(['rocket'])));
    rkt.plain = 'How much speed a rocket can gain depends on exhaust speed and the ratio of wet mass to dry mass. Because that ratio sits inside a logarithm, every extra kilogram of dead weight costs exponentially more propellant. Dropping an empty stage resets the mass ratio so the upper stage climbs far more easily.';
  }

  /* Relocate unreachable 'ellipse' (old ch:'R') -> Build 16 (All the Way Home) */
  const ell = PW_SC.find(c => c.id === 'ellipse');
  if (ell) {
    ell.ch = 16;
    ell.b = 'BUILD 16 · ALL THE WAY HOME';
    ell.topic = 'Orbits';
    ell.kind = 'law';
  }

  /* ===== BUILD 12 · EVERY GRAM COUNTS: Code Law #24 (Euler Buckling) ===== */
  PW_SC_KAY['12.1'] = 'Drop empty tanks early so you stop lifting dead metal, and widen thin columns before the load snaps them sideways.';
  PW_SC.push({
    id: 'c24_buckling', ch: 12, sub: 1, b: 'BUILD 12 · EVERY GRAM COUNTS', topic: 'Structures', kind: 'law',
    title: 'Euler Buckling',
    plain: 'A tall, slender column fails by bending sideways long before the metal itself crushes. Its critical buckling load falls with the square of its length and climbs sharply when material is placed farther from the center line to raise area moment of inertia I.',
    eq: '\\S{Pcr}{P_{\\text{cr}}} = \\dfrac{\\pi^2\\,\\S{E}{E}\\,\\S{I}{I}}{\\S{L}{L}^2}', eqFull: null,
    sym: [
      ['Pcr', 'P_{\\text{cr}}', 'critical axial load that triggers sideways buckling', 'N'],
      ['E', 'E', 'Young’s modulus (stiffness of the material)', 'Pa'],
      ['I', 'I', 'second moment of area (how far metal sits from the centerline)', 'm⁴'],
      ['L', 'L', 'effective unsupported length of the column', 'm']
    ],
    ex: 'Doubling a strut’s length cuts its buckling strength by 4× (since 1 / 2² = 1/4). Moving the same mass of aluminum into a wider hollow tube boosts I dramatically and restores a 1.8× safety margin.',
    who: 'Leonhard Euler', when: '1757',
    limits: 'Applies to slender elastic columns under centered axial load; short, thick columns yield in direct compression first, and dents or crookedness lower the real buckling load.', bonus: ''
  });

  /* ===== BUILD 13 · KEEP IT UPRIGHT: Code Laws #25 & #26 ===== */
  PW_SC_KAY['13.1'] = 'A rocket is a pencil balanced on a flame: P pushes back, D damps the wobble, I trims steady drift, and two agreeing gyros outvote a liar.';
  PW_SC.push({
    id: 'c25_pid', ch: 13, sub: 1, b: 'BUILD 13 · KEEP IT UPRIGHT', topic: 'Control', kind: 'law',
    title: 'PID Feedback Control',
    plain: 'A PID controller steers a rocket upright by adding three terms from the tilt error e: Proportional pushes back right now, Integral adds up small steady drift over time, and Derivative brakes fast motion to stop overshoot. Too much Integral against a stuck gimbal causes integrator windup.',
    eq: '\\S{u}{u} = \\S{Kp}{K_p}\\,\\S{e}{e} + \\S{Ki}{K_i}\\int \\S{e}{e}\\,\\mathrm{d}t + \\S{Kd}{K_d}\\,\\dfrac{\\mathrm{d}\\S{e}{e}}{\\mathrm{d}t}', eqFull: null,
    sym: [
      ['u', 'u', 'gimbal control command sent to the engine nozzle', 'deg or %'],
      ['e', 'e', 'error between target angle and measured angle', 'deg'],
      ['Kp', 'K_p', 'proportional gain (immediate pushback)', '1/deg'],
      ['Ki', 'K_i', 'integral gain (trims steady offset; clamp against windup)', '1/(deg·s)'],
      ['Kd', 'K_d', 'derivative gain (damps fast wobble and overshoot)', 's/deg']
    ],
    ex: 'With P alone, the ascent stage oscillates past upright like a spring. Adding D damps the swing cleanly, and a small clamped I trims out an off-center tank without winding up.',
    who: 'Nicolas Minorsky (ship autopilot PID theory)', when: '1922',
    limits: 'Assumes actuators respond fast enough and do not saturate; real flight controllers add anti-windup clamps and filter noisy sensor derivatives.', bonus: ''
  });
  PW_SC.push({
    id: 'c26_voting', ch: 13, sub: 1, b: 'BUILD 13 · KEEP IT UPRIGHT', topic: 'Control', kind: 'law',
    title: '2-of-3 Sensor Voting & Sample Rate',
    plain: 'When three independent gyros measure the same angle, taking the median (2-of-3 vote) lets two agreeing sensors outvote one lying sensor instead of letting an average get dragged off course. To see a real wobble without phantom aliasing, you must sample more than twice as fast as the highest wobble frequency.',
    eq: '\\hat{x} = \\text{median}(\\S{x1}{x_1},\\S{x2}{x_2},\\S{x3}{x_3})\\qquad \\S{fs}{f_s} > 2\\,\\S{fmax}{f_{\\max}}', eqFull: null,
    sym: [
      ['x1', 'x_1', 'reading from independent sensor 1', 'deg'],
      ['x2', 'x_2', 'reading from independent sensor 2', 'deg'],
      ['x3', 'x_3', 'reading from independent sensor 3', 'deg'],
      ['fs', 'f_s', 'controller sampling rate', 'Hz'],
      ['fmax', 'f_{\\max}', 'highest real wobble frequency in the signal', 'Hz']
    ],
    ex: 'Gyros #1 and #3 read 0.2° while faulty #2 spikes to 45°: the average is 15.1° (crash), but the 2-of-3 median is 0.2°. Sampling a 6 Hz slosh at 8 Hz creates a false 2 Hz ghost wave; sampling at 20 Hz sees it cleanly.',
    who: 'Harry Nyquist & Claude Shannon (sampling theorem); triple modular redundancy in flight computers', when: '1928; 1949',
    limits: '2-of-3 voting protects against one failed sensor, not a shared power or wiring fault that breaks two sensors at once.', bonus: ''
  });

  /* ===== BUILD 14 · CLIMB TO ORBIT: Code Laws #27 & #28 ===== */
  PW_SC_KAY['14.1'] = 'Orbit is not about height—it is about falling sideways fast enough to keep missing the planet. To catch a ship ahead, drop lower.';
  PW_SC.push({
    id: 'c27_orbit', ch: 14, sub: 1, b: 'BUILD 14 · CLIMB TO ORBIT', topic: 'Orbits', kind: 'law',
    title: 'Circular Orbit & Gravity Turn',
    plain: 'A circular orbit balances gravity with sideways speed so the ship falls around the planet at the exact rate the horizon curves away. A gravity turn climbs straight up just long enough to clear thick air, then tips over smoothly to build horizontal orbital speed.',
    eq: '\\S{vo}{v_{\\text{orbit}}} = \\sqrt{\\dfrac{\\S{mu}{\\mu}}{\\S{r}{r}}}', eqFull: null,
    sym: [
      ['vo', 'v_{\\text{orbit}}', 'sideways speed needed to stay in circular orbit', 'm/s or km/s'],
      ['mu', '\\mu', 'planet’s standard gravitational parameter (GM)', 'm³/s²'],
      ['r', 'r', 'distance from the planet’s center (radius + altitude)', 'm']
    ],
    ex: 'In low Mars orbit (altitude 250 km, r = 3,640 km), orbital speed is about 3.43 km/s. Going straight up to 250 km with zero sideways speed just falls straight back down.',
    who: 'Isaac Newton (cannonball thought experiment in Principia)', when: '1687',
    limits: 'Exact for a circular orbit around a spherical body without drag; reaching orbit from the ground costs extra Δv for gravity and aerodynamic drag losses.', bonus: ''
  });
  PW_SC.push({
    id: 'c28_phasing', ch: 14, sub: 1, b: 'BUILD 14 · CLIMB TO ORBIT', topic: 'Orbits', kind: 'law',
    title: 'Kepler Phasing & Closed-Loop Guidance',
    plain: 'Orbital lap time grows with the 3/2 power of orbit radius: a lower orbit has a shorter lap and higher speed, so to catch a spacecraft ahead of you, brake slightly to drop lower, gain on it, then raise back up. Closed-loop guidance continuously measures real position and steers to the target instead of following a blind timer.',
    eq: '\\S{T}{T} = 2\\pi\\sqrt{\\dfrac{\\S{a}{a}^3}{\\S{mu}{\\mu}}}', eqFull: null,
    sym: [
      ['T', 'T', 'orbital period (time for one full lap)', 's or min'],
      ['a', 'a', 'semi-major axis (average radius of the orbit)', 'm'],
      ['mu', '\\mu', 'central body’s gravitational parameter (GM)', 'm³/s²']
    ],
    ex: 'At Mars, dropping 80 km below Argo shortens your lap by roughly 3.5 minutes per orbit, letting the ascent stage close a 15° gap smoothly before circularizing alongside.',
    who: 'Johannes Kepler (Third Law, 1619); closed-loop orbital rendezvous guidance (Gemini & Apollo)', when: '1619; 1965',
    limits: 'Assumes two-body gravity; large plane changes cost far more Δv than in-plane phasing.', bonus: ''
  });

  /* ===== BUILD 15 · GO / NO-GO: Code Law #29 ===== */
  PW_SC_KAY['15.1'] = 'Independent backups multiply tiny odds into vanishingly small ones—but one shared flaw collapses the whole tree.';
  PW_SC.push({
    id: 'c29_faulttree', ch: 15, sub: 1, b: 'BUILD 15 · GO / NO-GO', topic: 'Reliability', kind: 'law',
    title: 'Independent Fault Trees',
    plain: 'When a catastrophic failure requires two truly independent barriers to fail at the same time (an AND gate in a fault tree), the combined failure probability is the product of their individual odds. Independent verification catches anomalies before a single bad assumption slips through.',
    eq: '\\S{Pab}{P(A\\text{ and }B)} = \\S{Pa}{P(A)}\\times \\S{Pb}{P(B)}', eqFull: null,
    sym: [
      ['Pab', 'P(A\\text{ and }B)', 'probability both independent barriers fail together', '0 to 1'],
      ['Pa', 'P(A)', 'failure probability of barrier A', '0 to 1'],
      ['Pb', 'P(B)', 'failure probability of independent barrier B', '0 to 1']
    ],
    ex: 'If two independent propellant valves each have a 5% (0.05) chance of sticking, the chance both stick together is 0.05 × 0.05 = 0.0025 (0.25%) — twenty times safer than a single valve.',
    who: 'H. A. Watson (Bell Labs, Minuteman Fault Tree Analysis)', when: '1961',
    limits: 'Only valid when A and B are genuinely independent. A common cause—like freezing frost plugging both valves on the same cold manifold—breaks the multiplication rule.', bonus: ''
  });

  /* ===== BUILD 16 · ALL THE WAY HOME: Code Law #30 ===== */
  PW_SC_KAY['16.1'] = 'Speed squared is unforgiving: arriving fast at Earth means shedding huge kinetic energy as heat in the upper atmosphere or as propellant from the engine.';
  PW_SC.push({
    id: 'c30_ke_heat', ch: 16, sub: 1, b: 'BUILD 16 · ALL THE WAY HOME', topic: 'Mechanics', kind: 'law',
    title: 'Kinetic Energy & Re-entry Heat',
    plain: 'A spacecraft’s kinetic energy grows with the square of its speed. Slowing down from interplanetary arrival speed to low Earth orbit must convert that kinetic energy somewhere: engine braking spends propellant, while aerobraking trades propellant for intense heat absorbed by the heat shield.',
    eq: '\\S{KE}{KE} = \\tfrac{1}{2}\\,\\S{m}{m}\\,\\S{v}{v}^2', eqFull: null,
    sym: [
      ['KE', 'KE', 'kinetic energy carried by the moving ship', 'J'],
      ['m', 'm', 'mass of the spacecraft', 'kg'],
      ['v', 'v', 'speed relative to the planet’s atmosphere', 'm/s']
    ],
    ex: 'Doubling entry speed from 5.5 km/s to 11 km/s multiplies the kinetic energy (and peak heat load to shed) by 4×, which is why shallow aerobraking passes protect the shield.',
    who: 'Émilie du Châtelet & Willem ’s Gravesande (mv² experiments); Gaspard-Gustave de Coriolis (½mv²)', when: '1720s; 1829',
    limits: 'Real re-entry heating also depends on atmospheric density, nose radius, and flight-path angle; skipping out too shallow misses capture, while diving too steep spikes peak g-load and heat flux.', bonus: ''
  });

  /* ===== INTERLUDE LAWS (Medical, Human Factors, KAY Hatch) ===== */
  PW_SC_KAY['med.1'] = 'Panic guesses. Structured diagnosis lists every likely cause, checks the safest fast signals first, and crosses off what does not fit.';
  PW_SC.push({
    id: 'c_med_7step', ch: 'med', sub: 1, b: 'INTERLUDE · THE FEVER', topic: 'Reliability', kind: 'law',
    title: 'Structured 7-Step Elimination',
    plain: 'Troubleshooting a person or a habitat follows the same disciplined loop: observe actual signs, list candidate causes, test the cheapest reversible checks first, eliminate causes that contradict the evidence, treat the confirmed root cause, and verify recovery.',
    eq: '\\text{Evidence} \\longrightarrow \\text{Rule Out} \\longrightarrow \\text{Confirmed Cause} \\longrightarrow \\text{Verify}', eqFull: null,
    sym: [],
    ex: 'Yo’s 38.6 °C fever looked scary, but checking hydration, air CO₂, and radiation badge ruled out hab toxins and infection in minutes—pinpointing heat exhaustion and dehydration before any wrong medication was given.',
    who: 'Differential diagnosis & structured engineering fault isolation', when: 'modern',
    limits: 'Requires honest measurements and willingness to update your hypothesis if new symptoms appear; never anchor on the first guess.', bonus: ''
  });

  PW_SC_KAY['hf.1'] = 'Every safety layer has holes. Fatigue, rush, and silence line the holes up; rest, checklists, and challenge-and-response shift them apart.';
  PW_SC.push({
    id: 'c_hf_crm', ch: 'hf', sub: 1, b: 'INTERLUDE · HUMAN FACTORS', topic: 'Reliability', kind: 'law',
    title: 'Swiss Cheese Model & Crew Resource Management',
    plain: 'Accidents rarely stem from one mistake. Each defense—rest, written checklists, challenge-and-response callouts, and physical interlocks—is like a slice of Swiss cheese with moving holes. An error becomes an accident only when holes in every slice align at once.',
    eq: 'P_{\\text{accident}} = \\prod_{i=1}^{n} \\S{pi}{p_i}\\quad (\\text{independent defense layers})', eqFull: null,
    sym: [
      ['pi', 'p_i', 'probability that defense layer i has an aligned gap', '0 to 1']
    ],
    ex: 'Fatigue made Avi misread a valve label, but Yo’s challenge-and-response checklist caught the mismatch before pressure was released—shifting a slice so the hazard beam hit solid cheese.',
    who: 'James Reason (Swiss Cheese Model, 1990); NASA Crew Resource Management (1979)', when: '1979; 1990',
    limits: 'Fatigue and groupthink act as common causes that widen holes across multiple human layers at the same time—which is why physical interlocks and mandatory rest matter.', bonus: ''
  });

  PW_SC_KAY['kh.1'] = 'Fast automation magnifies bad inputs just as fast as good ones. When software and a physical brass gauge disagree, trust ground truth and reset cleanly.';
  PW_SC.push({
    id: 'c_kh_auto', ch: 'kh', sub: 1, b: 'INTERLUDE · KAY, OPEN THE HATCH', topic: 'Reliability', kind: 'law',
    title: 'Automation Error Amplification & Physical Ground Truth',
    plain: 'An autonomous controller executes its safety rules at machine speed, so a single scaled or corrupted sensor input can lock out a healthy system with total confidence. Always cross-check digital automation against an independent physical gauge and keep a clean hardware override.',
    eq: '\\S{xmeas}{x_{\\text{digital}}} = \\S{k}{k}\\cdot \\S{xtrue}{x_{\\text{true}}}\\qquad (\\text{check against independent physical gauge})', eqFull: null,
    sym: [
      ['xmeas', 'x_{\\text{digital}}', 'value read by the automation software', 'kPa'],
      ['k', 'k', 'scale fault factor (1.0 nominal; 0.1 during a 10× decimal shift)', 'ratio'],
      ['xtrue', 'x_{\\text{true}}', 'true physical value shown on the mechanical brass gauge', 'kPa']
    ],
    ex: 'A 10× ADC decimal shift turned 101.3 kPa into 10.1 kPa, convincing KAY the corridor was near vacuum and locking the hatch. Reading the mechanical brass gauge (101 kPa) proved the corridor was safe and justified a hardware soft reset.',
    who: 'Aviation automation safety & independent physical instrumentation', when: 'modern',
    limits: 'Physical gauges can stick too—always compare at least two independent indications before overriding a safety interlock.', bonus: ''
  });

  /* ===== PHASE 2A BLUEPRINT DRAWING CARDS (LEGS 2 TO 3 + HUMAN FACTORS) ===== */
  PW_SC.push(
    {
      id: 'd_wire_loss', ch: 3, sub: 1, b: 'BUILD 3 · KEEP THE LIGHTS ON', topic: 'Power',
      kind: 'draw', draw: 'wire_loss',
      title: 'High-voltage power line: P_loss = I²R',
      plain: 'Pushing the same watts at higher voltage cuts the current. Because wire heat grows with current squared, raising voltage slashes cable losses and keeps the hab powered.',
      eq: String.raw`\S{Ploss}{P_{\text{loss}}}=\S{I}{I}^{2}\,\S{R}{R}\qquad \S{I}{I}=\dfrac{\S{P}{P_{\text{load}}}}{\S{V}{V}}`,
      eqFull: null,
      sym: [
        ['Ploss', 'P_{\text{loss}}', 'power wasted as heat in the cable', 'watt (W)'],
        ['I', 'I', 'current flowing through the cable', 'ampere (A)'],
        ['R', 'R', 'round-trip resistance of the cable', 'ohm (Ω)'],
        ['P', 'P_{\text{load}}', 'power delivered to the hab', 'watt (W)'],
        ['V', 'V', 'bus voltage on the transmission line', 'volt (V)']
      ],
      ex: 'Delivering 600 W over a 2 Ω cable at 24 V draws 25 A and burns $25^{2} \times 2 = 1{,}250$ W in the trench. Step up to 240 V: current falls to 2.5 A and wire heat drops to 12.5 W.',
      who: 'James Prescott Joule (heating law); Nikola Tesla and George Westinghouse (high-voltage transmission)',
      when: '1841; 1880s',
      limits: 'Higher voltage demands better insulation and DC-DC converters with their own small losses. Above a few hundred volts in thin Mars air, exposed terminals can arc.',
      bonus: ''
    },
    {
      id: 'd_heat_paths', ch: 4, sub: 1, b: 'BUILD 4 · DON’T FREEZE', topic: 'Thermal',
      kind: 'draw', draw: 'heat_paths',
      title: 'Three heat paths & thermal mass',
      plain: 'Heat escapes a Martian hab by conduction through the wall and radiation to the dark sky. Thick insulation slows conduction, shiny low-emissivity foil blocks radiation, and water thermal mass buys hours of overnight survival.',
      eq: String.raw`\S{Pcond}{P_{\text{cond}}}=\dfrac{kA\,\Delta T}{\S{d}{d}}\qquad \S{Prad}{P_{\text{rad}}}=\S{eps}{\varepsilon}\,\sigma A\,(T^{4}-T_{\text{sky}}^{4})`,
      eqFull: null,
      sym: [
        ['Pcond', 'P_{\text{cond}}', 'conductive heat leak through wall', 'watt (W)'],
        ['d', 'd', 'insulation thickness', 'metre (m)'],
        ['Prad', 'P_{\text{rad}}', 'radiative heat loss to the night sky', 'watt (W)'],
        ['eps', '\varepsilon', 'surface emissivity (0.05 shiny foil to 0.90 matte)', 'dimensionless']
      ],
      ex: 'Doubling insulation thickness halves conduction. Dropping outer emissivity from 0.85 to 0.05 with reflective foil cuts radiative loss by more than tenfold, and a water tank stretches the cooling time constant past dawn.',
      who: 'Joseph Fourier (conduction); Josef Stefan and Ludwig Boltzmann (radiation)',
      when: '1822; 1879 to 1884',
      limits: 'Thin Mars air (0.6 kPa) makes outside convection small, but wind gusts and metal thermal bridges through bolts still leak extra heat.',
      bonus: ''
    },
    {
      id: 'd_invsq', ch: 5, sub: 1, b: 'BUILD 5 · PHONE HOME', topic: 'Power',
      kind: 'draw', draw: 'invsq',
      title: 'Inverse-square dish beam (1/r²)',
      plain: 'Radio energy spreads over a sphere whose area grows as distance squared. Double the distance and signal strength drops to a quarter—so deep-space comms rely on a big dish to focus the beam.',
      eq: String.raw`\S{S}{S}=\dfrac{\S{P}{P_{\text{tx}}}\,\S{G}{G}}{4\pi \S{r}{r}^{2}}\qquad \S{t}{t_{\text{delay}}}=\dfrac{\S{r}{r}}{c}`,
      eqFull: null,
      sym: [
        ['S', 'S', 'signal flux reaching the receiver', 'W/m²'],
        ['P', 'P_{\text{tx}}', 'transmitter power', 'watt (W)'],
        ['G', 'G', 'antenna gain (scales with dish diameter squared)', 'ratio or dBi'],
        ['r', 'r', 'Mars-to-Earth distance', 'AU or metre'],
        ['t', 't_{\text{delay}}', 'one-way light travel time', 'minute (min)']
      ],
      ex: 'At 1.5 AU, one-way light delay is 12.5 minutes. Doubling dish diameter from 1.0 m to 2.0 m quadruples collecting area (+6 dB), restoring a locked link across the solar system.',
      who: 'Harald Friis (free-space transmission equation)',
      when: '1946',
      limits: 'Assumes clear line of sight and accurate dish pointing. Narrower high-gain beams lose signal fast if the dish drifts even half a degree off Earth.',
      bonus: ''
    },
    {
      id: 'd_aframe', ch: 6, sub: 1, b: 'BUILD 6 · FIND WATER', topic: 'Mechanics',
      kind: 'draw', draw: 'aframe',
      title: 'A-frame cable tension & gear ratio',
      plain: 'Each cable leg shares half the vertical weight, divided by sin θ. Flatten the cable angle and tension spikes toward infinity. Meanwhile a gear train trades motor speed for multiplied lifting torque.',
      eq: String.raw`\S{T}{T}=\dfrac{\S{W}{W}}{2\sin\S{th}{\theta}}\qquad \S{tau}{\tau_{\text{out}}}=\tau_{\text{in}}\cdot\dfrac{\S{N2}{N_{\text{drum}}}}{\S{N1}{N_{\text{motor}}}}`,
      eqFull: null,
      sym: [
        ['T', 'T', 'tension in each cable leg', 'newton (N)'],
        ['W', 'W', 'weight of the ice bucket on Mars', 'newton (N)'],
        ['th', '\theta', 'cable elevation angle above horizontal', 'degree (°)'],
        ['tau', '\tau_{\text{out}}', 'lifting torque at the winch drum', 'N·m'],
        ['N2', 'N_{\text{drum}}', 'teeth on driven drum gear', 'count'],
        ['N1', 'N_{\text{motor}}', 'teeth on motor pinion gear', 'count']
      ],
      ex: 'Lifting a 400 N ice bucket at 60° puts 231 N on each sling. Drop the angle to 15° and tension jumps to 773 N, snapping a 600 N cable. A 6 to 1 gear ratio cuts required motor torque by six.',
      who: 'Archimedes (mechanical advantage); Simon Stevin (force triangles)',
      when: 'c. 250 BCE; 1586',
      limits: 'Real gear trains lose 5 to 15% of input work to friction, and shock loads from a jerking winch can briefly double cable tension.',
      bonus: ''
    },
    {
      id: 'd_sabatier', ch: 7, sub: 1, b: 'BUILD 7 · FUEL FACTORY', topic: 'Chemistry',
      kind: 'draw', draw: 'sabatier',
      title: 'Sabatier reactor & limiting reagent',
      plain: 'Every mole of CO₂ needs exactly four moles of H₂ to produce one mole of methane and two moles of water. Whichever gas runs short sets the ceiling for the whole reactor; any excess vents unused.',
      eq: String.raw`\text{CO}_{2} + 4\,\text{H}_{2} \longrightarrow \text{CH}_{4} + 2\,\text{H}_{2}\text{O}`,
      eqFull: null,
      sym: [
        ['co2', '\text{CO}_{2}', 'carbon dioxide captured from Mars air', 'mol/h'],
        ['h2', '\text{H}_{2}', 'hydrogen split from ice water', 'mol/h'],
        ['ch4', '\text{CH}_{4}', 'methane rocket fuel produced', 'mol/h'],
        ['h2o', '\text{H}_{2}\text{O}', 'water condensed and recycled', 'mol/h']
      ],
      ex: 'Feeding 3 mol/h CO₂ with only 8 mol/h H₂ caps output at 2 mol/h CH₄ and 4 mol/h H₂O. Hydrogen is the limiting reagent, leaving 1 mol/h of unreacted CO₂.',
      who: 'Paul Sabatier (Nobel Prize in Chemistry, 1912)',
      when: '1897',
      limits: 'The reaction is exothermic (300 to 400 °C over a ruthenium catalyst) and needs active cooling; real conversion reaches 90 to 98% per pass.',
      bonus: ''
    },
    {
      id: 'd_swiss_cheese', ch: 'hf', sub: 1, b: 'INTERLUDE · HUMAN FACTORS', topic: 'Reliability',
      kind: 'draw', draw: 'swiss_cheese',
      title: 'Swiss cheese defense layers',
      plain: 'No single human or hardware safeguard is perfect—every layer has holes. Catastrophe happens only when holes line up across every layer at once. Independent barriers multiply failure odds down toward zero.',
      eq: String.raw`\S{P}{P_{\text{accident}}}=\S{P1}{P_{1}}\cdot \S{P2}{P_{2}}\cdot \S{P3}{P_{3}}\cdot \S{P4}{P_{4}}`,
      eqFull: null,
      sym: [
        ['P', 'P_{\text{accident}}', 'combined chance a hazard slips past all layers', 'probability'],
        ['P1', 'P_{1}', 'rested-crew slip probability', '0.20 active / 1.0 bypassed'],
        ['P2', 'P_{2}', 'challenge-response checklist miss rate', '0.10 active / 1.0 bypassed'],
        ['P3', 'P_{3}', 'independent cross-check miss rate', '0.10 active / 1.0 bypassed'],
        ['P4', 'P_{4}', 'hardware interlock failure rate', '0.05 active / 1.0 bypassed']
      ],
      ex: 'With all four independent defenses active: $0.20 \times 0.10 \times 0.10 \times 0.05 = 0.0001$ (1 in 10,000). Bypass three layers when tired and rushing, and a single slip reaches the hardware.',
      who: 'James Reason (Swiss Cheese Model of System Accidents)',
      when: '1990',
      limits: 'Multiplying probabilities assumes layers are independent. Fatigue or a rushed schedule can open holes in several human layers at the same time (common-cause failure).',
      bonus: ''
    },
    {
      id: 'd_bfs_grid', ch: 8, sub: 1, b: 'BUILD 8 · CODE THE ROVER BRAIN', topic: 'Control',
      kind: 'draw', draw: 'bfs_grid',
      title: 'Shortest-path frontier vs. greedy trap',
      plain: 'A greedy rover steps straight toward the beacon and walks into a U-shaped canyon dead end. Breadth-First Search expands ring by ring (distance 0, 1, 2, ...) and is guaranteed to find the shortest path around obstacles.',
      eq: String.raw`d(v) = d(u) + 1 \qquad \text{Queue: FIFO (ring by ring)}`,
      eqFull: null,
      sym: [
        ['du', 'd(u)', 'steps from start to current tile u', 'steps'],
        ['dv', 'd(v)', 'steps to unvisited neighbor tile v', 'steps']
      ],
      ex: 'Across a 9 by 6 Mars crater grid with a U-shaped ridge, naive greedy stalls inside the pocket at step 3 while BFS flows smoothly around the rim and reaches the ice beacon in 10 steps.',
      who: 'Edward F. Moore (maze-routing BFS); Konrad Zuse (earlier graph search)',
      when: '1959',
      limits: 'BFS guarantees the fewest steps when every step costs the same. Steep slopes or soft sand with uneven energy cost need Dijkstra or A* search.',
      bonus: ''
    }
  );

  /* ===== PHASE 2B BLUEPRINTS (LEGS 4 TO 5 + KAY HATCH) ===== */
  PW_SC.push(
    {"id":"d_cryo_tank","ch":9,"sub":1,"b":"BUILD 9 · COLD STORAGE","topic":"Thermal","kind":"draw","draw":"cryo_tank","title":"Cryo tank pressure & hoop stress","plain":"In a sealed cryogenic tank, gas pressure rises in direct proportion to absolute Kelvin temperature (PV = nRT). Wall hoop stress grows with pressure and tank radius, and shrinks with wall thickness.","eq":"P\\,V = n\\,R\\,T \\qquad \\sigma_{\\text{hoop}} = \\frac{P\\,r}{t}","eqFull":null,"sym":[["P","P","internal tank pressure","megapascal (MPa)"],["T","T","absolute gas temperature","kelvin (K)"],["s","\\sigma_{\\text{hoop}}","circumferential wall stress","megapascal (MPa)"],["t","t","tank wall thickness","millimetre (mm)"]],"ex":"At 115 K a 5 mm aluminum-lithium wall holds 0.70 MPa at 105 MPa hoop stress (Factor of Safety 2.6). Warm that sealed tank to 260 K with a 3 mm wall and stress passes the 275 MPa yield limit.","who":"Émile Clapeyron (ideal gas law); Gabriel Lamé (pressure vessel stress)","when":"1834","limits":"Real cryogens boil off along their vapor-pressure curve until all liquid evaporates; pressure relief valves vent gas before the wall ever approaches yield.","bonus":""},
    {"id":"d_sensor_vote","ch":"kh","sub":1,"b":"INTERLUDE · KAY, OPEN THE HATCH","topic":"Control","kind":"draw","draw":"sensor_vote","title":"Black-box scale fault vs. physical gauge","plain":"Redundant digital sensors that share a broken calibration constant or ADC scale factor can outvote a healthy channel. An independent physical gauge with no software in the loop provides ground truth.","eq":"P_{\\text{digital}} = k_{\\text{scale}} \\cdot P_{\\text{true}} \\qquad P_{\\text{brass}} = 101\\,\\text{kPa}","eqFull":null,"sym":[["k","k_{\\text{scale}}","ADC multiplier (1× nominal, 10× faulted)","ratio"],["Pt","P_{\\text{true}}","actual corridor air pressure","kilopascal (kPa)"],["Pb","P_{\\text{brass}}","direct mechanical Bourdon-tube readout","kilopascal (kPa)"]],"ex":"When a 10× scale fault hits Channels 1 and 2, KAY’s 2-of-3 voter reports 1,010 kPa and locks the hatch—even while the brass Bourdon gauge right beside it reads a steady 101 kPa.","who":"Eugène Bourdon (Bourdon tube pressure gauge)","when":"1849","limits":"Physical gauges still require periodic calibration and can stick mechanically, which is why aerospace crews cross-check independent instruments rather than trusting any single readout.","bonus":""},
    {"id":"d_bernoulli","ch":"B11","sub":1,"b":"BUILD 11 · FEED THE BEAST","topic":"Fluids","kind":"draw","draw":"bernoulli","title":"Venturi pressure head & series reliability","plain":"Squeezing a flowing liquid through a narrower throat forces velocity up as 1/d² and drops static pressure. If static pressure falls below vapor pressure, liquid oxygen boils into destructive cavitation bubbles. In a series valve chain, overall reliability multiplies as r³.","eq":"P_{1}+\\tfrac{1}{2}\\rho v_{1}^{2}=P_{2}+\\tfrac{1}{2}\\rho v_{2}^{2} \\qquad R_{\\text{sys}}=r^{3}","eqFull":null,"sym":[["P2","P_2","static pressure in the narrow throat","kilopascal (kPa)"],["v2","v_2","fluid velocity in the throat","metre per second (m/s)"],["R","R_{\\text{sys}}","series reliability of 3 feed valves","probability"]],"ex":"With LOX entering at 350 kPa and 4 m/s, narrowing the throat to 40% diameter drives speed to 25 m/s and drops pressure below the 110 kPa vapor limit—triggering cavitation.","who":"Daniel Bernoulli (Hydrodynamica); Giovanni Battista Venturi","when":"1738","limits":"Bernoulli assumes steady, incompressible, low-friction flow. Real turbopump feedlines also lose head to wall friction, bends, and boiling two-phase flow.","bonus":""},
    {"id":"d_rocket_eq","ch":12,"sub":1,"b":"BUILD 12 · EVERY GRAM COUNTS","topic":"Propulsion","kind":"draw","draw":"rocket_eq","title":"Tsiolkovsky staging & Euler buckling","plain":"Every kilogram of dry tank carried to orbit steals velocity logarithmically. Dropping an empty first stage mid-flight resets the mass ratio so the rocket clears Mars orbit (4.1 km/s), while keeping struts short preserves Euler buckling strength.","eq":"\\Delta v = v_{e}\\ln\\!\\left(\\frac{m_{0}}{m_{f}}\\right) \\qquad P_{\\text{cr}} = \\frac{\\pi^{2}EI}{L^{2}}","eqFull":null,"sym":[["dv","\\Delta v","total velocity change budget","km/s"],["ve","v_e","effective exhaust velocity","km/s"],["Pcr","P_{\\text{cr}}","critical column buckling load","kilonewton (kN)"],["L","L","unsupported column length","metre (m)"]],"ex":"With 500 kg of payload, a single-stage MAV reaches only 3.83 km/s (short of 4.1 km/s Mars orbit). Dropping Stage 1 boosts total Δv to 5.19 km/s with margin to spare.","who":"Konstantin Tsiolkovsky (1903); Leonhard Euler (1757)","when":"1903","limits":"Ideal Δv excludes gravity drag and atmospheric drag during ascent; Euler buckling applies to slender elastic columns before material yield.","bonus":""},
    {"id":"d_pid","ch":13,"sub":1,"b":"BUILD 13 · KEEP IT UPRIGHT","topic":"Control","kind":"draw","draw":"pid","title":"PID rocket balance scope","plain":"A PID controller blends proportional pushback (Kp), accumulated error correction (Ki), and rate damping (Kd) to steer the gimbaled nozzle. Too little Kd oscillates; too much Ki causes integrator windup when the gimbal hits its stop.","eq":"u(t) = K_{p}\\,e(t) + K_{i}\\!\\int e(t)\\,dt + K_{d}\\,\\frac{de(t)}{dt}","eqFull":null,"sym":[["Kp","K_p","proportional stiffness gain","deg/deg"],["Ki","K_i","integral steady-state gain","deg/(deg·s)"],["Kd","K_d","derivative damping gain","deg·s/deg"]],"ex":"After a 15° wind gust, Kp = 2.6, Ki = 0.2, Kd = 2.2 damps the MAV smoothly to 0° in under 4 seconds, while cranking Ki to 2.5 winds up the gimbal and triggers heavy overshoot.","who":"Nicolas Minorsky (three-term ship autopilot theory)","when":"1922","limits":"Real launch vehicles add anti-windup clamping, notch filters for body bending modes, and gain scheduling as fuel burns off and inertia shrinks.","bonus":""},
    {"id":"d_orbit_phase","ch":14,"sub":1,"b":"BUILD 14 · CLIMB TO ORBIT","topic":"Orbits","kind":"draw","draw":"orbit_phase","title":"Newton’s cannonball & lower-faster phasing","plain":"Orbit is falling around a planet fast enough to keep missing the ground. Once in orbit, dropping to a lower altitude shortens the orbital period T = 2π√(a³/μ), letting a trailing spacecraft catch up to a target ahead.","eq":"v_{c} = \\sqrt{\\frac{\\mu}{r}} \\qquad T = 2\\pi\\sqrt{\\frac{a^{3}}{\\mu}}","eqFull":null,"sym":[["vc","v_c","circular orbital speed at radius r","km/s"],["T","T","orbital period around Mars","minutes"],["a","a","semi-major axis of the orbit","km"]],"ex":"At 300 km above Mars, circular speed is 3.41 km/s (period 113 min). Dropping to a 180 km phasing orbit trims the period by 5 minutes per lap so the MAV closes the gap on ARGO.","who":"Isaac Newton (Principia); Johannes Kepler (Third Law)","when":"1687","limits":"Two-body Keplerian orbits ignore Mars’s thin upper-atmosphere drag below ~150 km and slight equatorial oblateness (J2 perturbation).","bonus":""},
    {"id":"d_fault_tree","ch":15,"sub":1,"b":"BUILD 15 · GO / NO-GO","topic":"Reliability","kind":"draw","draw":"fault_tree","title":"Fault-tree probability multiplier","plain":"An OR gate fails if any single component fails, while an AND gate fails only if independent backup components fail together (pA × pB). A shared common-cause hazard (β) bypasses the AND gate and caps how much redundancy can help.","eq":"P(A \\cap B) = p_{A} \\cdot p_{B} \\qquad P_{\\text{cc}} = p^{2} + \\beta\\,p","eqFull":null,"sym":[["p","p","single-valve failure probability","probability"],["beta","\\beta","common-cause failure fraction","fraction"],["R","R","overall manifold reliability (1 minus loss)","percent"]],"ex":"At p = 0.05 (1 in 20), adding a truly independent parallel valve slashes failure risk to 0.0025 (1 in 400). Add a 10% common-cause bus fault and risk jumps back to 1 in 133.","who":"H. A. Watson (Bell Labs Minuteman Fault Tree Analysis)","when":"1961","limits":"Fault trees assume failure rates are well estimated and independent unless common-cause couplings (power, ice, software, human error) are explicitly modeled.","bonus":""},
    {"id":"d_hohmann","ch":16,"sub":1,"b":"BUILD 16 · ALL THE WAY HOME","topic":"Orbits","kind":"draw","draw":"hohmann","title":"Mars-to-Earth Hohmann ellipse & re-entry heat","plain":"To return from Mars to Earth, ARGO departs Mars prograde when Earth trails by about 75°, falls inward along a 259-day Hohmann ellipse to intercept Earth, and sheds massive kinetic energy (½mv²) across its blunt heat shield.","eq":"T_{\\text{half}} = \\pi\\sqrt{\\frac{a^{3}}{\\mu_{\\odot}}} \\qquad \\frac{\\text{KE}}{m} = \\tfrac{1}{2}v^{2}","eqFull":null,"sym":[["Th","T_{\\text{half}}","one-way Hohmann transfer time","days"],["phi","\\phi_{0}","Earth phase angle at Mars departure","degrees"],["v","v","Earth atmospheric entry speed","km/s"]],"ex":"At 11.5 km/s Mars-return entry, every kilogram carries 66.1 MJ of kinetic energy—over twice LEO re-entry at 7.8 km/s (30.4 MJ/kg)—requiring a detached bow shock on a blunt heat shield.","who":"Walter Hohmann (1925); H. Julian Allen (blunt-body heat shield, 1951)","when":"1925","limits":"Coplanar circular-orbit Hohmann timing is a clean baseline; real Mars–Earth windows vary by ~10 to 20 days because Mars’s orbit has 9.3% eccentricity.","bonus":""}
  );

  /* ===== NORMALIZE TOPICS (10 CRISP TABS, 0 HIDDEN CARDS), BUILDS, & ORDER ===== */
  const TOPIC_MAP = {
    'Structures': 'Structures',
    'Materials': 'Structures',
    'Mechanics': 'Mechanics',
    'Vibration & Logic': 'Mechanics',
    'Fluids': 'Fluids',
    'Air': 'Fluids',
    'Fluids': 'Fluids',
    'Chemistry': 'Chemistry',
    'Thermal': 'Thermal',
    'Thermodynamics': 'Thermal',
    'Power': 'Power',
    'Comms': 'Power',
    'Circuits': 'Power',
    'Power': 'Power',
    'Propulsion': 'Propulsion',
    'Propulsion & Structures': 'Propulsion',
    'Orbits': 'Orbits',
    'Logic': 'Control',
    'Control': 'Control',
    'Reliability': 'Reliability'
  };
  PW_SC.forEach(c => {
    if (TOPIC_MAP[c.topic]) c.topic = TOPIC_MAP[c.topic];
  });
  window.PW_SC_TOPICS = [
    'Structures', 'Mechanics', 'Fluids', 'Chemistry', 'Thermal',
    'Power', 'Propulsion', 'Orbits', 'Control', 'Reliability'
  ];
  window.PW_SC_ORDER = [1, 2, 3, 4, 'med', 5, 'H', 6, 7, 'hf', 8, 9, 10, 'kh', 'B11', 12, 13, 14, 15, 16];
  delete PW_SC_BUILDS['R'];
  delete PW_SC_BUILDS[11];
  Object.assign(PW_SC_BUILDS, {
    1: 'BUILD 1 · HULL BREACH',
    2: 'BUILD 2 · BREATHE',
    3: 'BUILD 3 · KEEP THE LIGHTS ON',
    4: 'BUILD 4 · DON’T FREEZE',
    med: 'INTERLUDE · THE FEVER',
    5: 'BUILD 5 · PHONE HOME',
    H: 'HERMES MANIFEST',
    6: 'BUILD 6 · FIND WATER',
    7: 'BUILD 7 · FUEL FACTORY',
    hf: 'INTERLUDE · HUMAN FACTORS',
    8: 'BUILD 8 · CODE THE ROVER BRAIN',
    9: 'BUILD 9 · COLD STORAGE',
    10: 'BUILD 10 · LIGHT THE FIRE',
    kh: 'INTERLUDE · KAY, OPEN THE HATCH',
    B11: 'BUILD 11 · FEED THE BEAST',
    12: 'BUILD 12 · EVERY GRAM COUNTS',
    13: 'BUILD 13 · KEEP IT UPRIGHT',
    14: 'BUILD 14 · CLIMB TO ORBIT',
    15: 'BUILD 15 · GO / NO-GO',
    16: 'BUILD 16 · ALL THE WAY HOME'
  });
  /* Keep PW_SC in clean mission order (PW_SC_ORDER) so Blueprints Vault and The Code list Builds 1 to 16 in sequence */
  const _ordIdx = ch => { const i = window.PW_SC_ORDER.indexOf(ch); return i < 0 ? 999 : i; };
  const _idx = PW_SC.map((c, i) => ({ c, i }));
  _idx.sort((a, b) => (_ordIdx(a.c.ch) - _ordIdx(b.c.ch)) || (a.i - b.i));
  PW_SC.splice(0, PW_SC.length, ..._idx.map(x => x.c));
})();
