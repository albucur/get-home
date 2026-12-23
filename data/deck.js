/* MAIN DECK words: legs of the mission (code calls them chapters), library intros, and KAY's corrupted memories (descent-log clues stay corrupted until the story reaches them). */
window.GH_DECK={
 chapters:[
  {id:'intro',kicker:'PROLOGUE',title:'Wake, alone',sub:'Ten short scenes, about 4 minutes',builds:[],
   blurb:'Pod 4 opens nine hours early. Everyone else is asleep, KAY is dark, and the hab is about to spring a leak.',
   play:[{label:'PLAY THE INTRO',href:'#/intro/2',intro:1},{label:'TITLE CARD',href:'#/intro/1',alt:1}]},
  {id:'hab',kicker:'LEG 1 \u00b7 THE HAB',title:'Hull Breach, then Breathe',sub:'Builds 1\u20132 \u00b7 Road Mapping \u00b7 Interlude',builds:[1,2],
   blurb:'Seal a split hab wall, map the 15-build parts budget, find the fifth heartbeat in the rover bay, and stop a chattering scrubber fan.',
   play:[{label:'BUILD 1 \u00b7 HULL BREACH',href:'#/hab/1/1',build:1},{label:'ROAD MAPPING',href:'#/rm/1',alt:1},{label:'INTERLUDE \u00b7 THE STOWAWAY',href:'#/yi/1',alt:1},{label:'BUILD 2 \u00b7 BREATHE',href:'#/hab/2/1',build:2}],
   recap:{label:'LEG 1 RECAP',title:'Leg 1, pinned',from:['intro','hab'],
    avi:['Two sols. One wall that wanted to split end to end, and one fan that couldn\u2019t make up its mind.','The wall splits along its length, so the patch fights hoop stress. Round corners. AND on the airlock. The fan needed a gap wider than the wobble.','And a few things that don\u2019t add up yet. They\u2019re pinned.'],
    checks:[{q:'A pressure tank gives way. Which way does the split run?',o:['Around the tank, like a ring','Along its length','No telling, it depends on the weld'],a:1,hint:'Not that one. Check the hoop stress note.',why:'Along its length. Hoop stress is twice the axial stress.'},
     {q:'The CO\u2082 reading wobbles about 300 ppm. How wide should the fan\u2019s gap be?',o:['About 50 ppm','About 300 ppm','Wider than 300 ppm'],a:2,hint:'Not that one. The fan would still chatter.',why:'Wider than the wobble, or the fan keeps flipping.'}]}},
  {id:'power',soon:true,kicker:'LEG 2 \u00b7 POWER & COMMS',title:'Keep the Lights On',sub:'Builds 3\u20135 \u00b7 Medical Interlude',builds:[3,4,5],
   items:[{k:'BUILD 3',t:'Keep the Lights On',label:'BUILD 3 \u00b7 Keep the Lights On'},{k:'BUILD 4',t:'Don\u2019t Freeze',label:'BUILD 4 \u00b7 Don\u2019t Freeze'},{k:'INTERLUDE',t:'The Fever',label:'INTERLUDE \u00b7 The Fever'},{k:'BUILD 5',t:'Phone Home',label:'BUILD 5 \u00b7 Phone Home'},{k:'HERMES',t:'Resupply Manifest',label:'HERMES \u00b7 Resupply Manifest'}],
   recap:{label:'LEG 2 RECAP',title:'Leg 2, pinned',from:['power'],
    avi:['Fifteen sols of holding the base. A dust storm tried to brown out the grid, the cold night tried to freeze the hab, Yo ran a fever, and the dish finally found Earth.',
     'Higher voltage moves the same power with less current, so the cable loses far less heat. A state machine keeps the critical loads alive when conditions change. Heat escapes three ways, and a sensor can lie. Structured diagnosis works on people, not just machines. Signal strength falls with distance squared, and a loop searches the sky step by step.',
     'Houston answered. And our landing acknowledgement reached Earth seventeen minutes before our own log says we sent it. That one stays pinned.'],
    checks:[{q:'Why does sending power at a higher voltage cut the heat lost in the cable?',o:['Higher voltage makes the cable carry more current','Higher voltage changes nothing, because only the cable length matters','The same power needs less current, and cable heat falls with the square of the current','Higher voltage cools the cable by radiation'],a:2,hint:'Not that one. Check the Build 3 note on voltage and cable heat.',why:'The same power needs less current at higher voltage, and cable heat falls with the square of the current.'},
     {q:'Earth is three times farther away than before. How strong is the radio signal now?',o:['Three times weaker','Nine times weaker','Just as strong, because radio does not care about distance','Twenty-seven times weaker'],a:1,hint:'Not that one. Signal strength falls with the square of the distance.',why:'Nine times weaker. Signal strength falls with the square of the distance, and three squared is nine.'}]}},

  {id:'fuel',soon:true,kicker:'LEG 3 \u00b7 FUEL & ROVER',title:'Make the Fuel',sub:'Builds 6\u20138',builds:[6,7,8],
   items:[{k:'BUILD 6',t:'Find Water',label:'BUILD 6 \u00b7 Find Water'},{k:'BUILD 7',t:'Fuel Factory',label:'BUILD 7 \u00b7 Fuel Factory'},{k:'INTERLUDE',t:'The Human Factor',label:'INTERLUDE \u00b7 The Human Factor'},{k:'BUILD 8',t:'Code the Rover Brain',label:'BUILD 8 \u00b7 Code the Rover Brain'}],
   /* v13.5: Leg 3 Recap (#/recap/fuel). Quick checks scrambled: right answers at positions 2 and 3, never position 1. */
   recap:{label:'LEG 3 RECAP',title:'Leg 3, pinned',from:['fuel'],
    avi:['Leg 3 was about making what the ship needs. We found water in the crater ice, turned it into rocket fuel, and gave the rover a brain that can find its way.',
     'A shallow cable pulls much harder, so the A-frame stands tall and gears trade speed for force. A diode lets current flow only one way. Making fuel is strict atom bookkeeping: watch the limiting reagent and close the oxygen margin. A good guess, the heuristic, saves the rover many steps, and a checksum catches bad data before the wheels obey it.',
     'The rover brought back six parts from the Hermes drop, so we went from 22 to 28. Leg 4 is next: ready the ship.'],
    checks:[{q:'Why does a winch cable pull much harder when it runs almost flat?',o:['A flat cable is shorter, so it is weaker','The cable tension grows as the angle gets flatter, because tension is the weight divided by twice the sine of the angle','The ice gets heavier when the cable is flat','A flat cable makes the winch motor spin faster'],a:1,hint:'Not that one. Check the Build 6 note on cables and tension.',why:'Tension is the weight divided by twice the sine of the angle. A flatter angle means a smaller sine, so the tension climbs.'},
     {q:'Static flips one digit in a rover waypoint. What does a mod-10 checksum do?',o:['It makes the rover drive faster over the ridge','It shortens the route so the battery lasts longer','It catches the flipped digit, so the waypoint is sent again before the rover obeys it','It adds extra power to the radio'],a:2,hint:'Not that one. Check the Build 8 note on checksums.',why:'A checksum catches bad data before the hardware obeys a lie, and the waypoint is sent again.'}]}},
  {id:'ascent',soon:true,kicker:'LEG 4 \u00b7 ASCENT PREP',title:'Ready the Ship',sub:'Builds 9\u201311',builds:[9,10,11],
   items:[{k:'BUILD 9',t:'Cold Storage',label:'BUILD 9 \u00b7 Cold Storage'},{k:'BUILD 10',t:'Light the Fire',label:'BUILD 10 \u00b7 Light the Fire'},{k:'INTERLUDE',t:'KAY, Open the Hatch',label:'INTERLUDE \u00b7 KAY, Open the Hatch'},{k:'BUILD 11',t:'Feed the Beast',label:'BUILD 11 \u00b7 Feed the Beast'}],
   /* v16.1: Leg 4 Recap (#/recap/ascent). Build 11 completes Leg 4 (Leg 4 = Builds 9 to 11). Text approved by Gerry Dec 20, 2026. Quick checks scrambled: right answers at positions 2 and 3, never position 1. */
   recap:{label:'LEG 4 RECAP',title:'Leg 4, pinned',from:['ascent'],
    avi:['Leg 4 was about getting the ship ready to fly. We learned to store liquid oxygen in the cold, lit the engine on the test stand, and got the propellant to the pumps without them cavitating.',
     'Cold can turn a material that normally bends brittle, so we test materials at the temperature they will really see. A strange reading deserves a second sensor, not a shrug. A nozzle speeds the exhaust past the speed of sound for more thrust, and stiffening a frame moves its resonance out of danger. A state machine guards every step of ignition. A pump cavitates when the pressure at its inlet drops to the vapor pressure, so we keep the inlet pressure above it with wide, low-friction pipes and positive tank head.',
     'Leg 4 is done. Next we count every gram.'],
    checks:[{q:'Why do we test a tank material at the cold temperature it will really see?',o:['A warm test already shows how the material behaves when cold','Cold can turn a material that normally bends brittle','Cold makes every metal stronger','Temperature only matters for rubber seals'],a:1,hint:'Not that one. Check the Build 9 note on testing materials at their real temperature.',why:'Cold can turn a material that normally bends brittle, so we test it at the temperature it will really see.'},
     {q:'When does a pump start to cavitate?',o:['When the pressure at its outlet gets too high','When the pipe from the tank is wide and smooth',"When the pressure at its inlet drops to the liquid's vapor pressure",'When the tank sits below the pump'],a:2,hint:'Not that one. Check the Build 11 note on inlet pressure and cavitation.',why:"When the pressure at its inlet drops to the liquid's vapor pressure. So we keep the inlet pressure above it."}]}},
  {id:'launch',soon:true,kicker:'LEG 5 \u00b7 LAUNCH',title:'Climb to Orbit',sub:'Builds 12\u201316',builds:[12,13,14,15,16],
   items:[{k:'BUILD 12',t:'Every Gram Counts',label:'BUILD 12 \u00b7 Every Gram Counts'},{k:'BUILD 13',t:'Keep It Upright',label:'BUILD 13 \u00b7 Keep It Upright'},{k:'BUILD 14',t:'Climb to Orbit',label:'BUILD 14 \u00b7 Climb to Orbit'},{k:'BUILD 15',t:'Go / No-Go',label:'BUILD 15 \u00b7 Go / No-Go'},{k:'BUILD 16',t:'All the Way Home',label:'BUILD 16 \u00b7 All the Way Home'}],
   /* Build 16: Leg 5 Recap (#/recap/launch), following the Leg 4 Recap pattern. Build 16 completes Leg 5 (Leg 5 = Builds 12 to 16). NEW TEXT (assumption, not yet approved by Gerry): written in the Leg 4 Recap style from the Leg 5 Got It notes. Quick checks scrambled: right answers at positions 2 and 3, never position 1. */
   recap:{label:'LEG 5 RECAP',title:'Leg 5, pinned',from:['launch'],
    avi:['Leg 5 was about getting off Mars and all the way home. We counted every gram, kept the ship upright on the way up, climbed to orbit, checked every reading before launch, and flew from Mars orbit back to Earth.',
     'Unknown hardware can be probed like a black box, staging beats the exponential rocket equation, and wide columns resist buckling. Proportional pushes back, Derivative damps wobble, Integral trims steady drift, and 2-of-3 voting defeats a single lying sensor. Orbit is falling sideways fast enough to miss the planet, and closed-loop guidance adapts to real conditions. Every anomaly is checked with independent data, and independent backups multiply in a fault tree. In orbit, to catch something ahead, we drop lower to go faster, and arriving fast at Earth, we slow down with the engine or with the air.',
     'Leg 5 is done. We are home.'],
    checks:[{q:'To catch a ship ahead of you on the same orbit, what do you do?',o:['Speed up toward it','Drop to a lower orbit, which has a shorter lap, so you gain on it','Wait for it to slow down','Fire sideways to slide over to it'],a:1,hint:'Not that one. Check the Build 16 note on rendezvous.',why:'Drop to a lower orbit, which has a shorter lap, so you gain on it. Then raise back to match its orbit as you arrive.'},
     {q:'Before launch, one sensor reads a strange value. What do we do?',o:['Trust it and scrub the launch','Ignore it, because one sensor is often wrong','Check it against independent sensors and other data before deciding','Ask the crew to vote on it'],a:2,hint:'Not that one. Check the Build 15 note on verifying anomalies.',why:'Check it against independent sensors and other data before deciding. That is how Avi found the real frost plug on Valve #3.'}]}}
 ],
 intro:{
  blueprints:'Live drawings of the laws: drag a part and watch the numbers move. Each one decrypts with its build.',
  stories:'Real engineering, told between builds. Every one of them happened.',
  notes:'Things {P} wrote down as they happened: what doesn\u2019t add up yet, and what finally clicked.',
  memories:'Pieces of KAY\u2019s memory, recovered as you go: story sources, Evening Stream videos, and the Descent Log fragments that decrypt across Legs 1 to 5. Amber entries are still corrupted.'},
 /* GH_MEMORIES: corrupted fragments. Placeholder wording; the descent-log mystery is revealed later in the story, never here. */
};
window.GH_MEMORIES={corrupted:[
 {id:'dl_frag1',title:'Descent log \u00b7 fragment 1 \u00b7 Wave-Off Telemetry',
  note:'Corrupted during the landing. KAY cannot read this telemetry block yet.',
  garble:'D\u2591SC\u2592NT L\u2593G \u00b7 T-00:0\u2591:4\u2592 \u00b7 \u2593\u2591\u2592\u2591 \u2592\u2593\u2591\u2593\u2592 \u2591\u2593 \u2592\u2591\u2593\u2591\u2592\u2593',
  stages:[
   {when:'b5',state:'partial',
    note:'Partial recovery after Build 5 Earth link: landing acknowledgement reached Earth 17 minutes before the hab log says it was sent.',
    excerpt:'DESCENT LOG \u00b7 T-00:0\u2591:42 \u00b7 ACK_EARTH \u221217m OFFSET \u00b7 \u2592\u2593\u2591 WAVE-OFF \u2591\u2592\u2593'},
   {when:'b9',state:'partial',
    note:'Further parity blocks recovered via Ada\u2019s backup clock (Build 9): two clocks disagree by 17 min 14 s; wave-off telemetry header legible.',
    excerpt:'DESCENT LOG \u00b7 T-00:02:42 \u00b7 RADAR WAVE-OFF HOLD \u00b7 BACKUP CLOCK +17m14s \u00b7 \u2591\u2592 SIG_LOCK'},
   {when:'b15',state:'recovered',
    note:'RECOVERED (Build 15 pre-launch audit) \u00b7 Full wave-off telemetry block decoded.',
    text:'DESCENT LOG T-00:02:42 \u2014 Landing radar triggered a brief wave-off and clock-sync hold before touchdown. Ada\u2019s backup core reconciles the 17-minute Earth-link timestamp offset cleanly.'}
  ]},
 {id:'dl_frag2',title:'Descent log \u00b7 fragment 2 \u00b7 Voice Line',
  note:'A voice line, mostly lost. KAY cannot make out who is speaking.',
  garble:'\u2591\u2592\u2593 \u2592\u2591\u2593\u2592\u2591 \u2593\u2591\u2592 \u2591\u2593\u2592\u2593\u2591\u2592 \u2593\u2591 \u2592\u2593\u2591\u2592\u2593\u2591\u2592',
  stages:[
   {when:'b13',state:'partial',
    note:'Partial recovery after flushing COMM_RELAY_SLOT_09 (Build 13): queued deorbit reply legible, speaker signature still scrambled.',
    excerpt:'COMM_RELAY_SLOT_09 \u00b7 \u201c\u2591\u2592 NOTED. PROCEED. \u2592\u2593\u201d \u00b7 SIG: \u2593\u2591\u2592\u2593\u2591'},
   {when:'b15',state:'recovered',
    note:'RECOVERED (Build 15 pre-launch audit) \u00b7 Flight Director signature repaired.',
    text:'COMM_RELAY_SLOT_09 \u2014 Flight Director sign-off: \u201cNoted. Proceed.\u201d A rubber-stamped clearance that brushed past a yellow sensor flag \u2014 the exact reason KAY insists: \u201cDo not write noted.\u201d'}
  ]},
 {id:'dl_frag3',title:'Descent log \u00b7 fragment 3 \u00b7 Scale-Fault Core Dump',
  note:'Corrupted pressure-bus register from the Leg 4 corridor hatch lockout. Recovers after the KAY Hatch hardware reset.',
  garble:'ADC_SCALE_REG \u00b7 101.325 \u00f7 10 = \u25910.\u25923\u25935 kPa \u00b7 HATCH_LOCK \u2593\u2591\u2592',
  stages:[
   {when:'kh',state:'recovered',
    note:'RECOVERED (KAY Hatch Interlude) \u00b7 Hardware Soft Reset cleared the 10\u00d7 decimal-shift fault.',
    text:'ADC_SCALE_REG CORE DUMP \u2014 A 10\u00d7 decimal shift turned 101.325 kPa into 10.1325 kPa, convincing KAY the corridor was near vacuum. Reading the physical brass gauge (101 kPa) proved the corridor safe and justified the hardware soft reset.'}
  ]}
]};
