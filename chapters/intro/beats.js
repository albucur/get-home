/* GET HOME · INTRO (M2). Ten beats, about four minutes. Source: /workspace/get-home/intro-beats.docx (approved), with Gerry's later calls:
   pressure is 88 kPa, the descent log is NOT in the intro, and beat 5 carries a plain line that Avi is 14 and the Commander's son.
   Step types: {t:'a'|'k'|'c'|'s', x} = a line (the player, KAY, caption, screen text); {P} = the player's name (GH.NAME, default Avi); {act:'<widget action>', p:'prompt'} = the player must do something;
   {chips:[...]} = reply choices (all routes converge); {art:'file'} = swap the art. Art is existing art only (see ART below). */
window.GH_INTRO={status:'M2',
 ART:{pod:'assets/art/intro/t_pod_pov_v2.jpg',pods:'assets/art/intro/t_pods_v2.jpg',panel:'assets/art/intro/pose_panel.jpg',meet:'assets/art/intro/t_kay_meet_v3.jpg',
  gauge:'assets/art/intro/t_gauge.jpg',window:'assets/art/intro/t_window_avram_v2.jpg',seam:'assets/art/intro/t_seam_v2.jpg',
  tiles:{sealant:'assets/art/intro/tile_sealant.jpg',plate:'assets/art/intro/tile_plate.jpg',clamps:'assets/art/intro/tile_clamps.jpg',kevlar:'assets/art/intro/tile_kevlar.jpg',cartridge:'assets/art/intro/tile_cartridge.jpg',tool:'assets/art/intro/tile_tool.jpg'}},
 PRESSURE:88,
 beats:[
 {n:1,id:'title',name:'Title'},
 {n:2,id:'wake',name:'Wake, alone',art:'pod',widget:'visor',steps:[
  {t:'c',x:'Sound: a muffled alarm. A thud through the wall.'},
  {act:'visor',p:'CLEAR THE VISOR: wipe the frost away with your finger.'},
  {t:'a',x:'Okay. That\u2019s not the welcome party.'},
  {t:'a',x:'Mom? Dad? ... KAY?'},
  {t:'c',x:'KAY\u2019s emitter stays dark. Nobody answers.'},
  {t:'s',x:'SCHEDULER \u00b7 MOM (RECORDED): Remember to stretch. You\u2019ll thank me when you\u2019re older.'},
  {t:'a',x:'I\u2019m already older, Mom.'}]},
 {n:3,id:'pods',name:'The pods',art:'pods',widget:'pods',steps:[
  {t:'c',x:'Three pods glow amber. The fourth, his, hangs open and empty.'},
  {act:'pods',p:'TAP EACH SLEEPING POD TO READ IT.'},
  {t:'a',x:'They\u2019re asleep. All three.'},
  {t:'a',x:'Mom. Can you hear me?'},
  {t:'c',x:'No answer. The pod ticks slowly.'}]},
 {n:4,id:'breaker',name:'Bring KAY back: the tripped breaker',art:'panel',widget:'breaker',steps:[
  {t:'s',x:'KAY CORE: NO POWER \u00b7 BREAKER K-2: TRIPPED'},
  {t:'a',x:'Come on. Somebody has to be awake in here.'},
  {t:'c',x:'Power only flows round a closed path. Somewhere between the bus and KAY\u2019s core, the path is open.'},
  {act:'breaker',p:'FIND THE OPEN POINT AND CLOSE IT. TAP A BREAKER TO FLIP IT.'},
  {t:'c',x:'Click. The emitter by the hatch flickers blue.'},
  {t:'s',x:'KAY CORE: POWER RESTORED'}]},
 {n:5,id:'boot',name:'KAY boots: glitch, memory, self-check',art:'kay',widget:'kay',steps:[
  {t:'k',x:'...Kay. KAY online. Mostly.',kay:'glitch'},
  {t:'k',x:'Pod four is open.',kay:'glitch'},
  {chips:['What happened to you?','Are you okay?']},
  {t:'k',x:'My memory is scrambled. Pieces are missing, at random. My reasoning is fine. Let me prove it.',kay:'thinking'},
  {t:'k',x:'Prime numbers: 2, 3, 5, 7, 11, 13, 17, 19... 91.',kay:'thinking'},
  {t:'k',x:'No. 91 is 7 times 13. Not prime. Good. The logic works.',kay:'smirk'},
  {t:'a',x:'You just failed your own test.'},
  {t:'k',x:'I caught it. That\u2019s the part that matters.',kay:'neutral'},
  {t:'k',x:'You are\u2026 {P}? Probably {P}. Not the botanist. I helped him off this planet last time.',kay:'glitch'},
  {t:'a',x:'That was a movie. And he did it on his own.'},
  {t:'k',x:'Then I\u2019d like my credit back.',kay:'smirk'},
  {t:'a',x:'I\u2019m {P}. I\u2019m fourteen, and the Commander is my mom.'},
  {t:'k',x:'So. {P}, fourteen, the Commander\u2019s son. Filed.',kay:'neutral'},
  {t:'k',x:'You weren\u2019t due for another nine hours. Something hit us during the landing.',kay:'neutral'},
  {t:'k',x:'Cabin pressure: ninety-eight kilopascals. Don\u2019t believe me. There\u2019s a dial by the hatch.',kay:'neutral'},
  {act:'gauge',p:'TAP THE DIAL BY THE HATCH TO READ IT.'},
  {t:'a',x:'Eighty-eight.'},
  {t:'k',x:'Good. You\u2019ll be doing that a lot.',kay:'approve'}]},
 {n:6,id:'pods2',name:'The pods, with KAY',art:'pods',steps:[
  {t:'k',x:'They\u2019re alive. Asleep, and holding. The landing interrupted their revival.'},
  {t:'a',x:'So wake them up.'},
  {t:'k',x:'The revival gear is wrecked. Waking them without it could kill them.'},
  {t:'a',x:'Then what?'},
  {t:'k',x:'Then we get all four of you home. The return ship is in orbit. The ride up to it is outside.'}]},
 {n:7,id:'window',name:'The window: Kestrel',art:'window',widget:'dust',steps:[
  {act:'dust',p:'DRAG THE DUST OFF THE GLASS.'},
  {t:'k',x:'Kestrel. Our ride back to orbit. It\u2019s had a bad day.'},
  {t:'a',x:'It\u2019s lying down.'},
  {t:'k',x:'So were you, a few minutes ago.'}]},
 {n:8,id:'call',name:'Calling Earth: the light delay',widget:'call',steps:[
  {t:'k',x:'Eleven minutes there. Eleven back. Say something worth twenty-two minutes.'},
  {act:'call',p:'PICK YOUR MESSAGE, THEN PRESS CALL EARTH.'},
  {t:'k',x:'Sent. Now they\u2019ll hold a meeting. Earth loves a meeting.'},
  {t:'c',x:'Radio waves move at the speed of light, and even light needs minutes to cross the gap. No quick rescue. Every question to Earth costs time.'}]},
 {n:9,id:'inventory',name:'Inventory: time and materials',widget:'inventory',steps:[
  {t:'k',x:'Here\u2019s what we have. Spare parts, scrap, and time, counted in sols.'},
  {t:'k',x:'Every fix will spend some of both. Keep an eye on these two bars.'},
  {act:'setaside',p:'DRAG THE SLIDER: HOW MANY PANELS DO WE SET ASIDE FOR REPAIRS? WATCH THE BAR.'},
  {act:'holo',p:'TAP KAY TO OPEN HER HOLO PANEL. DRAG THE SUN, THEN CLOSE IT.'},
  {t:'a',x:'And the locked crate?'},
  {t:'k',x:'Launch-critical. It stays locked until we need it.'}]},
 {n:10,id:'breach',name:'The hull breach, into build 1',art:'seam',widget:'tape',steps:[
  {t:'c',x:'A hiss. Frost creeps along a seam that runs the length of the wall. The needle starts to sink.'},
  {t:'k',x:'That\u2019s the hab leaking. About two kilopascals a minute. In about twenty minutes the air in here is as thin as Everest base camp.',kay:'alarmed'},
  {t:'a',x:'Cool. Cool cool cool.'},
  {act:'pick',use:'tear',p:'PICK WHAT TO SEAL IT WITH.'},
  {act:'tape',p:'SEAL IT: DRAG THE TAPE ALONG THE WHOLE SEAM.'},
  {t:'k',x:'Tape. It buys us hours, not sols.'},
  {t:'k',x:'Before you touch anything else. The wall split along its length, not around it. Tell me why.'},
  {act:'handoff',p:''}]}
 ]};
