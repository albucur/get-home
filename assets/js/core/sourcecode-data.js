/* GET HOME · SOURCE CODE vault data. Same card format as Build the Suit's sourcecode-data.js (see /workspace/shared/source-code-and-math-popups/SOURCE-CODE-CARDS.md).
   Get Home changes: ch = the build that unlocks the card (number, or 'R' for the resupply build), sub is always 1, b = the label shown on the card.
   Chemistry uses KaTeX mhchem: \ce{...}. KAY's decrypt lines live in PW_SC_KAY, keyed 'build.1'. */
window.PW_SC_FULL_LABEL='DEEP CODE';
window.PW_SC_TOPICS=['Structures','Air','Chemistry','Power','Orbits','Propulsion'];
window.PW_SC_ORDER=[1,2,3,'R',7,11];
window.PW_SC_BUILDS={1:'BUILD 1 · HULL',2:'BUILD 2 · AIR',3:'BUILD 3 · POWER','R':'RESUPPLY',7:'BUILD 7 · FUEL',11:'BUILD 11 · MASS'};
window.PW_SC_KAY={
 '1.1':'The wall didn\u2019t fail at random. It failed exactly where the math said it would. So what does the math say about corners?',
 '2.1':'Air is a budget, not a fact. Who is spending it, how fast, and what refills it? You just wrote the ledger.',
 '3.1':'Same panel, same sun, half the power. Before you ask for more panels, ask where the sun is.',
 'R.1':'Nobody flies straight to Mars. Everyone falls there along an ellipse. Cheaper, slower, and not up for negotiation.',
 '7.1':'Same atoms in, same atoms out. So where does the missing oxygen come from? Count again.',
 '11.1':'Every kilogram you add costs more than a kilogram. I didn\u2019t write that rule. Take it up with the logarithm.'
};
window.PW_SC=[];
/* ===== BUILD 1 · HULL ===== */
PW_SC.push({id:'pressure',ch:1,sub:1,b:'BUILD 1 · HULL',topic:'Structures',kind:'law',title:'Pressure is force spread over area',
 plain:'Pressure is how hard a gas or liquid pushes on each square metre of wall. The same pressure on a bigger wall makes a bigger total force, which is why a big hatch is hard to hold shut.',
 eq:'\\S{p}{p}=\\dfrac{\\S{F}{F}}{\\S{A}{A}}',eqFull:null,
 sym:[['p','p','pressure','pascal (Pa) = newton per square metre'],['F','F','force: a push with a size and a direction (an arrow), here pointing straight out through the wall','newton (N)'],['A','A','area the force is spread over','square metre (m\u00b2)']],
 ex:'Say the hab holds 70 kPa inside, against Mars air of about 0.6 kPa. On a 1 m \u00d7 1 m hatch: $F = pA \\approx 70\\,000 \\times 1 = 70\\,000$ N, roughly the weight of 7 tonnes.',
 who:'Evangelista Torricelli (air has pressure); Blaise Pascal (the unit is named for him)',when:'1640s',
 limits:'Exact for a fluid at rest. At any point the push is the same in every direction; a wall feels it at right angles to its surface. Gauges often read pressure above the outside air, not above vacuum.',bonus:''});
PW_SC.push({id:'hoop',ch:1,sub:1,b:'BUILD 1 · HULL',topic:'Structures',kind:'law',title:'Hoop stress: why a cylinder splits lengthwise',
 plain:'A pressurised cylinder is pulled apart two ways: around its circumference (hoop) and along its length (axial). The hoop stress is twice the axial stress, so the crack that opens first runs along the length.',
 eq:'\\S{sh}{\\sigma_h}=\\dfrac{\\S{p}{p}\\,\\S{r}{r}}{\\S{t}{t}}\\qquad \\S{sa}{\\sigma_a}=\\dfrac{\\S{p}{p}\\,\\S{r}{r}}{2\\S{t}{t}}',
 eqFull:'\\S{sh}{\\sigma_h}\\cdot 2\\S{t}{t}L=\\S{p}{p}\\cdot 2\\S{r}{r}L\\qquad \\S{sa}{\\sigma_a}\\cdot 2\\pi \\S{r}{r}\\S{t}{t}=\\S{p}{p}\\cdot \\pi \\S{r}{r}^2',
 fullNote:'The force balance behind it. Cut the tube lengthwise: pressure on a slice of length $L$ pushes on $2rL$ of area and is held by two wall strips, $2tL$. Cut it across: pressure on the end cap, $\\pi r^2$, is held by a ring of wall, $2\\pi r t$. Solve both and the 2 appears.',
 sym:[['sh','\\sigma_h','hoop stress: the pull around the circumference, per square metre of wall cut','pascal (Pa)'],['sa','\\sigma_a','axial stress: the pull along the length','pascal (Pa)'],['p','p','pressure difference across the wall','pascal (Pa)'],['r','r','radius of the cylinder','metre (m)'],['t','t','wall thickness','metre (m)']],
 ex:'A 2 m-radius hab at 70 kPa with a 4 mm skin: $\\sigma_h = 70\\,000 \\times 2 / 0.004 = 35$ MPa around, and $\\sigma_a = 17.5$ MPa along. Same wall, same pressure: a seam running lengthwise carries double.',
 who:'Boiler and pipe engineers; the same result is known as Barlow\u2019s formula',when:'19th century',
 limits:'Thin-wall version: good while the wall is under about a tenth of the radius. Thick walls, end caps and welds need fuller formulas. A sphere has no weak direction: its stress is $pr/2t$ every way.',bonus:''});
PW_SC.push({id:'kt',ch:1,sub:1,b:'BUILD 1 · HULL',topic:'Structures',kind:'law',title:'Corners concentrate stress',
 plain:'A hole or a sharp corner makes the stress right beside it several times higher than in the plain wall. The sharper the corner, the higher the peak, and that is where cracks start.',
 eq:'\\S{sm}{\\sigma_{max}}=\\S{K}{K_t}\\,\\S{sn}{\\sigma_{nom}}',
 eqFull:'\\S{sm}{\\sigma_{max}}=\\S{sn}{\\sigma_{nom}}\\left(1+2\\sqrt{\\dfrac{\\S{a}{a}}{\\S{rho}{\\rho}}}\\right)',
 fullNote:'Inglis\u2019s result for an elliptical hole. As the tip radius $\\rho$ shrinks toward a sharp crack, the peak climbs without limit. A round hole ($\\rho = a$) gives exactly 3.',
 sym:[['sm','\\sigma_{max}','peak stress at the edge of the hole or corner','pascal (Pa)'],['K','K_t','stress concentration factor: how many times the peak beats the plain-wall stress (3 for a round hole in a wide plate pulled one way)','no unit'],['sn','\\sigma_{nom}','nominal stress: what the wall would carry with no hole','pascal (Pa)']],
 symFull:[['a','a','half-length of the hole or crack, measured across the pull','metre (m)'],['rho','\\rho','radius of the tip of the hole or crack','metre (m)']],
 ex:'The Comet airliner crashes of 1954: investigators pressurised a whole fuselage in a water tank, over and over, until a fatigue crack grew from the corner of a cut-out. Airliner windows have rounded corners because of this card.',
 who:'Ernst Kirsch (round hole); Charles Inglis (elliptical hole)',when:'1898; 1913',
 limits:'Assumes the metal stays springy. Real metal yields a little at the peak, which blunts it, but repeated loading (fatigue) still grows cracks from there. For true cracks, fracture mechanics takes over (Griffith, 1921).',bonus:''});
/* ===== BUILD 2 · AIR ===== */
PW_SC.push({id:'dalton',ch:2,sub:1,b:'BUILD 2 · AIR',topic:'Air',kind:'law',title:'Partial pressure: each gas pushes for itself',
 plain:'In a gas mixture each gas pushes as if it were alone, and the total pressure is the sum. Your lungs respond to a gas\u2019s partial pressure, not its percentage. ppm is just a fraction: parts per million.',
 eq:'\\S{pi}{p_i}=\\S{x}{x_i}\\,\\S{P}{P}\\qquad \\S{x}{x_i}=\\dfrac{\\text{ppm}}{10^{6}}',
 eqFull:'\\S{P}{P}=p_1+p_2+\\dots+p_n=\\sum_i \\S{pi}{p_i}',
 fullNote:'Dalton\u2019s law in full: the total is the sum of every partial pressure. $\\sum$ just means \u201cadd them all up\u201d. The fraction form is the same law read the other way.',
 sym:[['pi','p_i','partial pressure of gas i','pascal (Pa)'],['x','x_i','fraction of the molecules that are gas i','no unit'],['P','P','total pressure of the mix','pascal (Pa)']],
 ex:'5,000 ppm of CO\u2082 is $x = 0.005$. At sea level on Earth (101.3 kPa) that is about 0.51 kPa of CO\u2082. In a hab held at 70 kPa the same 5,000 ppm is only 0.35 kPa. Same ppm, different dose: read the sensor together with the cabin pressure.',
 who:'John Dalton',when:'1801',
 limits:'Exact for ideal gases; real gases drift at high pressure. What sea-level lungs expect is about 21 kPa of O\u2082, whatever the total pressure is.',
 bonus:'the US workplace limit for CO\u2082 (OSHA) is 5,000 ppm averaged over an 8-hour shift. Spacecraft crews aim lower.'});
PW_SC.push({id:'lioh',ch:2,sub:1,b:'BUILD 2 · AIR',topic:'Chemistry',kind:'law',title:'Lithium hydroxide eats CO\u2082',
 plain:'Lithium hydroxide grabs carbon dioxide and locks it into a solid, lithium carbonate. Each canister holds a fixed amount and is used up for good, so a scrubber is a supply that runs down.',
 eq:'\\ce{CO2 + 2LiOH -> Li2CO3 + H2O}',eqFull:null,
 sym:[['co2','\\ce{CO2}','carbon dioxide, breathed out','44 g per mole'],['lioh','\\ce{LiOH}','lithium hydroxide, the absorbent','24 g per mole'],['li2co3','\\ce{Li2CO3}','lithium carbonate, the spent solid left in the canister','']],
 ex:'By mass, 48 g of LiOH takes up 44 g of CO\u2082: about 1.1 kg of absorbent per kg of CO\u2082. A person breathes out roughly 1 kg of CO\u2082 a day, so each crew member uses about 1.1 kg of fresh LiOH a day, before any margin.',
 who:'Apollo and Space Shuttle cabins; the Apollo 13 crew and ground team improvised the famous adapter',when:'1970 (Apollo 13)',
 limits:'Single use in practice: spent canisters are swapped out and thrown away. Long missions use regenerable beds instead; the ISS heats zeolite beds to drive the CO\u2082 back out. On Apollo 13 the command ship\u2019s square canisters did not fit the lunar lander\u2019s round sockets, and the fix was hoses, covers and tape.',bonus:''});
PW_SC.push({id:'photo',ch:2,sub:1,b:'BUILD 2 · AIR',topic:'Chemistry',kind:'law',title:'A garden is a scrubber that runs on light',
 plain:'Plants pull CO\u2082 out of the air and give back O\u2082, molecule for molecule, using light for energy. In the dark they run slowly the other way. No light, no scrubbing.',
 eq:'\\ce{6CO2 + 6H2O ->[\\text{light}] C6H12O6 + 6O2}',eqFull:null,
 sym:[['glu','\\ce{C6H12O6}','glucose: the sugar the plant builds','180 g per mole'],['o2','\\ce{O2}','oxygen, given back to the air','32 g per mole']],
 ex:'One CO\u2082 in, one O\u2082 out. To cancel one person\u2019s roughly 1 kg of CO\u2082 a day, the plants must build about 0.7 kg of sugar a day (180 g of sugar for every 264 g of CO\u2082). Every gram of that needs light, and on Mars light under a roof means power.',
 who:'Joseph Priestley (plants restore air); Jan Ingenhousz (only in light)',when:'1771; 1779',
 limits:'This is the overall bookkeeping, not the real chain of steps inside the leaf. Plants also burn some of their sugar back to CO\u2082, so the net gain is smaller than the gross. BIOS-3 in Krasnoyarsk ran a sealed crew on algae and crops this way, with a big lighting bill.',bonus:''});
/* ===== BUILD 3 · POWER ===== */
PW_SC.push({id:'sunangle',ch:3,sub:1,b:'BUILD 3 · POWER',topic:'Power',kind:'law',title:'Panel power follows the sun\u2019s height',
 plain:'A panel lying flat makes the most power with the sun straight overhead. As the sun sinks, the same beam spreads over more panel, and the power falls with the sine of the sun\u2019s height above the horizon.',
 eq:'\\S{P}{P}=\\S{P0}{P_0}\\,\\sin\\S{al}{\\alpha}',eqFull:null,
 sym:[['P','P','power the flat panel makes','watt (W)'],['P0','P_0','power with the sun straight overhead','watt (W)'],['al','\\alpha','sun elevation: its angle above the horizon','degree (\u00b0)']],
 ex:'Sun 30\u00b0 up: $\\sin 30^\\circ = 0.5$, half power. Sun 10\u00b0 up: about 0.17. Above the air, Mars gets about 590 W of sunlight per square metre at its average distance, 43% of what Earth gets, before dust takes its share.',
 who:'Johann Heinrich Lambert (cosine law of illumination)',when:'1760',
 limits:'Lambert\u2019s law measured from the horizon instead of from straight up. Ignores the air and dust the light crosses, which get worse at low sun. Tilting the panel toward the sun beats it; tracking the sun beats it more, at the cost of moving parts.',bonus:''});
/* ===== RESUPPLY ===== */
PW_SC.push({id:'ellipse',ch:'R',sub:1,b:'RESUPPLY',topic:'Orbits',kind:'law',title:'Orbits are ellipses',tools:['ellipse'],
 plain:'Anything coasting around the Sun, or around Mars, follows an ellipse with that body at one focus. The cheapest way from Earth to Mars is half of one ellipse that touches both orbits.',
 eq:'\\S{r1}{r_1}+\\S{r2}{r_2}=2\\S{a}{a}',eqFull:null,
 sym:[['r1','r_1','distance from the ship to the focus where the Sun sits','metre (m) or AU'],['r2','r_2','distance from the ship to the empty focus','metre (m) or AU'],['a','a','semi-major axis: half the long width of the ellipse','metre (m) or AU']],
 ex:'The Earth-to-Mars transfer ellipse runs from 1 AU (Earth) out to about 1.52 AU (Mars), so $2a \\approx 2.52$ AU, $a \\approx 1.26$ AU, and its eccentricity is about 0.21. Half an orbit takes about 8.5 months: the slow, cheap cargo option.',
 who:'Johannes Kepler (first law); Walter Hohmann (the transfer orbit)',when:'1609; 1925',
 limits:'Exact for two bodies only. Other planets\u2019 pulls and engine burns bend the path, so real trajectories are patched together from ellipses. A faster cargo ship flies a longer, stretched ellipse and pays for it in propellant.',bonus:''});
/* ===== BUILD 7 · FUEL ===== */
PW_SC.push({id:'sabatier',ch:7,sub:1,b:'BUILD 7 · FUEL',topic:'Chemistry',kind:'law',title:'Sabatier: methane from Mars air',
 plain:'Carbon dioxide and hydrogen, heated over a nickel catalyst, become methane and water. Same atoms in, same atoms out: balance the equation and you know every kilogram you need.',
 eq:'\\ce{CO2 + 4H2 -> CH4 + 2H2O}',eqFull:null,
 sym:[['co2','\\ce{CO2}','carbon dioxide, from the Mars air','44 g per mole'],['h2','\\ce{H2}','hydrogen','2 g per mole'],['ch4','\\ce{CH4}','methane, the fuel','16 g per mole'],['h2o','\\ce{H2O}','water','18 g per mole']],
 ex:'Per kilogram of methane: 2.75 kg of CO\u2082 and 0.5 kg of H\u2082 go in, 2.25 kg of water comes out. Split that water and you get 2 kg of O\u2082. Burning the methane needs 4 kg. If the hydrogen is shipped from Earth, that 2 kg is the oxygen gap; if it comes from splitting Mars ice, that split makes the missing oxygen too.',
 who:'Paul Sabatier and Jean-Baptiste Senderens (Sabatier shared the 1912 Nobel Prize in Chemistry)',when:'1897',
 limits:'Gives off heat once running, but needs roughly 300\u2013400 \u00b0C and a catalyst to go fast. Making the hydrogen is the expensive part: splitting water takes the energy. Zubrin and Baker built Mars Direct around this reaction in 1990.',bonus:''});
/* ===== BUILD 11 · MASS ===== */
PW_SC.push({id:'rocket',ch:11,sub:1,b:'BUILD 11 · MASS',topic:'Propulsion',kind:'law',title:'The rocket equation',
 plain:'How much speed a rocket can gain depends on two things only: how fast its exhaust leaves, and its full mass divided by its empty mass. That ratio sits inside a logarithm, so each extra bit of speed costs more fuel than the last.',
 eq:'\\S{dv}{\\Delta v}=\\S{ve}{v_e}\\,\\ln\\dfrac{\\S{m0}{m_0}}{\\S{mf}{m_f}}',
 eqFull:'\\S{dv}{\\Delta v}=\\Di_{\\S{mf}{m_f}}^{\\S{m0}{m_0}}\\S{ve}{v_e}\\,\\dfrac{\\Dd m}{m}=\\S{ve}{v_e}\\,\\ln\\dfrac{\\S{m0}{m_0}}{\\S{mf}{m_f}}',
 fullNote:'BONUS: where the logarithm comes from. Each bit of propellant that leaves gives a tiny speed kick $v_e\\,\\mathrm{d}m/m$; adding up all those $1/m$ kicks gives ln.',deepBonus:true,
 sym:[['dv','\\Delta v','change in speed the burn can give (delta-v)','metre per second (m/s)'],['ve','v_e','exhaust speed','metre per second (m/s)'],['m0','m_0','full mass at ignition','kilogram (kg)'],['mf','m_f','mass at burnout, with the propellant gone','kilogram (kg)']],
 ex:'Methane and oxygen give $v_e \\approx 3.7$ km/s. Mars surface to low orbit takes roughly 4.1 km/s with losses, so $m_0/m_f = e^{4.1/3.7} \\approx 3$: two-thirds of the ascent vehicle at liftoff is propellant. Every kilogram of landing leg carried up costs about 2 kg more propellant.',
 who:'Konstantin Tsiolkovsky (William Moore derived it earlier, in 1813)',when:'1903',
 limits:'Ignores gravity and drag during the burn: those losses are added to the \u0394v you must budget. Staging resets the ratio by throwing away empty tanks, which is why big rockets come in pieces.',bonus:''});
