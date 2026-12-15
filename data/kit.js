/* Kit screen content. All words here; screens in assets/js/kit/*.js only lay them out.
   Numbers marked DEMO are game state picked for this demo (no canon inventory exists yet). Facts are from the approved plan or the cards. */
window.GH_BUDGET={time:{label:'SOLS TO DEPARTURE',max:480,now:478},mat:{label:'ALUMINUM PANELS',max:12,now:12} /* DEMO starting stock */};

/* Trade-off: build 1 design choice (from the approved build 1 plan: DESIGNS and BUDGET tables) */
window.GH_TRADEOFF={id:'b1-patch',title:'Seal the seam: pick a design',
 ask:'Three ways to make the hab hold air again. Each one costs something you will need later. Pick one.',
 kay:'No right answer here, only trade-offs. Read the risk line twice. A leak that is unlikely per sol is likely over five hundred.',
 options:[
  {k:'A',name:'Doubler at Earth pressure',what:'Cut a round hole around the tear, bond in a new 3 mm panel with a 1 mm doubler ring.',time:2,mat:3,air:'121 kg of air to hold',risk:'Leak chance 1 in 2,000 per sol: about 22% over 500 sols',later:'Three panels gone from the pool the fuel tanks draw on.',sev:''},
  {k:'B',name:'Spherical liner',what:'Inflate the spare spherical refuge liner inside the damaged section and live in it.',time:4,mat:0,air:'Less living space',risk:'Leak chance 1 in 1,000 per sol: about 39% over 500 sols',later:'The liner was the storm shelter, so the dust storm in build 3 costs more.',sev:'warn'},
  {k:'C',name:'Exploration atmosphere',what:'Drop to 56.5 kPa with 34% oxygen, NASA\u2019s recommended exploration atmosphere. Thin sealing panel.',time:1.5,mat:1,air:'68 kg of air to hold',risk:'Leak chance 1 in 500 per sol: about 63% over 500 sols, but each leak is smaller. Fire risk goes up.',later:'Cheapest now. The fire risk follows you to launch day.',sev:'warn'}],
 after:{A:'Heavy, but solid. You just spent three panels you can\u2019t make here. Write that down.',B:'Clever reuse. Now we need a new plan for the storm.',C:'Cheapest today. Every spark in this hab just got more dangerous. I\u2019ll be watching the wiring.'}};

/* Light-delay hint cost (hint ladder from the approved build 1 plan). Delay is distance / speed of light. */
window.GH_HINTS={q:'What yield strength do we design the patch to? The answer decides the wall thickness.',
 distKm:{min:54.6e6,max:401e6,now:205e6},
 ladder:[
  {id:'ask',who:'KAY',name:'KAY\u2019s question',speed:'Instant',cost:'Free',rel:'Always useful, never the answer',time:0,mat:0,reply:'What does yield mean for a metal you can\u2019t replace? Is it the point where it bends for good, or where it snaps?'},
  {id:'card',who:'KAY',name:'Reference card',speed:'Instant',cost:'Free',rel:'Always right, only what you have found',time:0,mat:0,reply:'THE CODE, Hoop stress: design to yield with a safety factor of 2, not to the breaking strength.'},
  {id:'value',who:'KAY',name:'KAY\u2019s value: aluminum yield',speed:'Instant',cost:'Free',rel:'Her materials memory is right about 60% of the time',time:0,mat:0,reply:'Yield is 310 MPa. Probably. Check me.',flag:'That is the breaking strength, a real mix-up. Yield is 276 MPa.'},
  {id:'coupon',who:'BENCH',name:'Coupon test: pull a strip of scrap',speed:'2 hours',cost:'One scrap strip',rel:'Ground truth',time:2/24.6,mat:0,reply:'The strip stretches for good at 276 MPa.'},
  {id:'earth',who:'EARTH',name:'Earth check',speed:'Light delay both ways, plus the next relay pass',cost:'Time',rel:'Near certain',time:0.5,mat:0,light:true,reply:'Flight Engineering: 6061-T6, yield 276 MPa. Use a safety factor of 2.'}]};

/* KAY holo panel: states map to existing KAY art; lines from the approved intro beat 5 */
window.GH_KAY={states:{neutral:'kt01_neutral_listening.jpg',smirk:'kt02_dry_smirk.jpg',approve:'kt04_grudging_approval.jpg',alarmed:'kt05_alarmed.jpg',glitch:'kt06_glitch_confused.jpg',thinking:'kt11_thinking.jpg'},
 boot:[{s:'glitch',x:'...Kay. KAY online. Mostly.'},{s:'glitch',x:'My memory is scrambled. Pieces are missing, at random. My reasoning is fine. Let me prove it.'},
  {s:'thinking',x:'Prime numbers: 2, 3, 5, 7, 11, 13, 17, 19... 91.'},{s:'smirk',x:'No. 91 is 7 times 13. Not prime. Good. The logic works.'},
  {s:'neutral',x:'Cabin pressure: ninety-eight kilopascals. Don\u2019t believe me. There\u2019s a dial by the hatch.'}],
 log:['NOSTOS CORE ......... POWER OK','MEMORY BANKS ........ 61% READABLE','REASONING ........... SELF-TEST','COMMS ............... EARTH LINK IDLE','SENSORS ............. HAB A ONLINE']};

/* Drag-the-blocks: the airlock interlock (build 1) */
window.GH_BLOCKS={title:'Airlock interlock',ask:'Build the rule for the outer door. It may open only when it is safe.',
 slots:['cond1','op','cond2'],template:['IF','cond1','op','cond2','THEN open outer door'],
 blocks:[{id:'innerShut',t:'inner door shut',kind:'cond'},{id:'pEqual',t:'pressure equal',kind:'cond'},{id:'innerOpen',t:'inner door open',kind:'cond'},{id:'pHigh',t:'cabin pressure high',kind:'cond'},{id:'and',t:'AND',kind:'op'},{id:'or',t:'OR',kind:'op'}],
 answer:{cond1:['innerShut','pEqual'],op:['and'],cond2:['innerShut','pEqual']},
 kay:{pass:'Every case passes. Only one combination opens the door, and it is the safe one.',fail:'Run it in your head: inner door open, pressure high. Does your rule open the door?'}};

/* Typed code: the browser runs hidden checks; no server, no key. KAY hints through the API come later. */
window.GH_TYPED={title:'Delta-v function',fn:'deltaV',
 ask:'Write deltaV(ve, m0, mf). It returns the speed change in km/s a rocket gets. Math.log(x) is ln.',
 starter:'function deltaV(ve, m0, mf) {\n  // ve: exhaust speed in km/s\n  // m0: full mass, mf: empty mass, in tonnes\n  return 0;\n}',
 tests:[{args:[3.7,30,10],want:3.7*Math.log(3)},{args:[3.7,10,10],want:0},{args:[4.4,40,10],want:4.4*Math.log(4)},{args:[3.7,13,1],want:3.7*Math.log(13)},{args:[2,5,2.5],want:2*Math.log(2)}],
 tol:1e-6,kay:'Hidden checks only tell you how many pass. I will not hand you the answer. Ask Earth for a hint and it costs light delay.'};

/* ROCKET EQ calculator: given values, ln is computed for you */
window.GH_CALC={ve:[{k:'ch4',t:'Methane and oxygen',v:3.7},{k:'h2',t:'Hydrogen and oxygen',v:4.4}],target:{t:'Mars surface to low orbit, with losses',v:4.1},dry:8,pay:2,prop:22};
