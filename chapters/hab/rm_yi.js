/* GET HOME · ROAD MAPPING (RM) & YOHAN'S INTERLUDE (YI) (v07b, Rev 2 Full Game Script).
   Routes: #/rm/1..4 (Road Mapping) and #/yi/1..3 (Yohan's Interlude).
   Reuses hab_bench.jpg for RM; uses approved yi_yohan_reveal.jpg, yi_sideways_plug.jpg, yohan_*.jpg, and indigo-tinted ada_*.jpg for YI.
   Test hooks: GH_HOOKS.rm and GH_HOOKS.yi. */
(function(){
 const E=GH.esc,KEY='gh.rmyi',LAB={time:'SOLS ELAPSED',mat:'PARTS'};
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
 const store=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};

 window.GH_RM_YI={
  rmQuiz:{
   prompt:'So, what goes in your Got It notes from Road Mapping?',
   noteId:'t_rm_quiz',
   choices:[
    {k:'right',ok:true,x:'Break a huge crisis into ordered steps and see what\u2019s next after next before spending scarce parts.',why:'Exact. Work Breakdown, Critical Path, Decision Tree, and Risk Grid filed to your notes.'},
    {k:'irrel',ok:false,x:'Mars has two tiny moons named Phobos and Deimos.',why:'True, and great trivia, but moons don\u2019t tell us how to stretch 22 parts across 35 nominal draws.'},
    {k:'close',ok:false,x:'Always build the biggest rocket parts first and figure out life support later.',why:'Dependencies run the other way: no air and power means nobody lives long enough to launch.'},
    {k:'goofy',ok:false,x:'Hide the parts counter so you never have to feel stressed.',why:'Bold strategy. Terrible survival rate. Keep the ledger visible.'}
   ],
   more:[
    {concept:'Critical Path & Dependencies',q:'Why can\u2019t we skip the rover run (Build 8) if Hermes is already bringing 11 parts in Build 12?',
     choices:[
      {k:'right',ok:true,x:'Hab + Hermes alone is only 33 parts against 35 nominal draws — we strictly need both the rover drop (+6) and Hermes (+11) to clear 35 with margin.',why:'Spot on. 22 + 11 = 33 (still short); 22 + 6 + 11 = 39 (+4 margin).'},
      {k:'irrel',ok:false,x:'The rover has nice seats.',why:'Comfortable, yes. Not why it\u2019s on the critical path.'},
      {k:'close',ok:false,x:'Because Hermes doesn\u2019t carry any spares.',why:'Hermes brings 5 cargo spares plus 6 salvageable parts — still not enough without the rover drop.'},
      {k:'goofy',ok:false,x:'Because KAY gets bored if we don\u2019t drive somewhere.',why:'I have plenty to do right here, Chief. The math demands the rover run.'}
     ]}
   ]
  },
  bins:[
   {k:'hab',label:'HAB STOCK',delta:20,desc:'20 parts on the hab rack right now.'},
   {k:'salv',label:'IN-HAB SALVAGE',delta:2,desc:'+2 salvageable (rover cable + dead weather mast) \u2192 22 total (13 short of 35).'},
   {k:'rover',label:'ROVER DROP (BUILD 8)',delta:6,desc:'+6 from the Hermes survey drop \u2192 28 total (7 short of 35).'},
   {k:'hermes',label:'HERMES CARGO (BUILD 12)',delta:11,desc:'+5 cargo spares + 6 salvaged \u2192 39 total (+4 margin over 35).'}
  ],
  legs:[
   {n:1,name:'LEG 1 \u00b7 THE HAB',builds:'Builds 1\u20132',sols:'Sols 1\u20132',draws:'2 parts',detail:'Hull Breach (sealed) and Breathe (CO\u2082 scrubber & hysteresis). Keeps everyone alive through week one.'},
   {n:2,name:'LEG 2 \u00b7 POWER & COMMS',builds:'Builds 3\u20135',sols:'Sols 5\u201322',draws:'9 parts',detail:'Solar array & storm state machine, hab heat, high-gain dish to phone Houston, and Hermes manifest.'},
   {n:3,name:'LEG 3 \u00b7 FUEL & ROVER',builds:'Builds 6\u20138',sols:'Sols 40\u201372',draws:'7 parts',detail:'Find water ice, build the Sabatier fuel factory, and code the rover brain to fetch the +6 survey drop.'},
   {n:4,name:'LEG 4 \u00b7 ASCENT PREP',builds:'Builds 9\u201311',sols:'Sols 110\u2013170',draws:'11 parts',detail:'Cryogenic propellant storage, engine test fire, and propellant feed before the solar blackout hits.'},
   {n:5,name:'LEG 5 \u00b7 LAUNCH',builds:'Builds 12\u201315',sols:'Sols 176\u2013198',draws:'5 parts',detail:'Hermes touchdown (+11 parts), ascent mass budget, guidance, climb to orbit, and Go/No-Go to Argo.'}
  ]
 };

 function openQuizDialog(QZ, st, save, onSolved){
  let mode='main',mIdx=0,picked={};
  const renderBody=(root)=>{
   const cur=mode==='main'?{concept:'ROAD MAPPING \u00b7 GOT IT NOTE',q:QZ.prompt,choices:QZ.choices}:QZ.more[mIdx];
   const doneThis=!!picked[mode+':'+mIdx];
   const list=cur.choices.map(c=>{
    const cls=doneThis?(c.ok?'right':(picked[mode+':'+mIdx]===c.k?'wrong':'')):(picked['w:'+mode+':'+mIdx+':'+c.k]?'wrong':'');
    const showWhy=doneThis||!!picked['w:'+mode+':'+mIdx+':'+c.k];
    return '<button type="button" class="qopt '+cls+'" data-qk="'+c.k+'"'+(doneThis?' disabled':'')+'><span>'+GH.units(E(c.x))+'</span>'+(showWhy?'<span class="qwhy">'+GH.units(E(c.why))+'</span>':'')+'</button>';
   }).join('');
   const extraBtn=(mode==='main'&&QZ.more&&QZ.more.length)?'<button type="button" class="b" id="qmore">MORE FOR MY NOTES ('+QZ.more.length+')</button>':
    (mode==='more'?'<button type="button" class="b" id="qback">\u25c2 MAIN QUESTION</button>'+(mIdx<QZ.more.length-1?'<button type="button" class="b pri" id="qnextm">NEXT EXTRA QUESTION \u25b8</button>':''):'');
   root.querySelector('.dbd').innerHTML='<div class="eyebrow">'+E(cur.concept)+'</div><p class="lead" style="margin:6px 0">'+GH.units(E(cur.q))+'</p><div class="qbox">'+list+'</div>'+(doneThis&&mode==='main'?'<p class="mono st-green" style="margin-top:10px;padding:6px 10px;border-radius:6px;display:inline-block">\u2713 FILED TO GOT IT NOTES</p>':'')+'<div class="row" style="margin-top:12px">'+extraBtn+'</div>';
   root.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{
    const c=cur.choices.find(x=>x.k===b.dataset.qk);
    if(c.ok){picked[mode+':'+mIdx]=c.k;if(mode==='main'){st.rmQuizDone=1;save();if(GH.fileNotes)GH.fileNotes([QZ.noteId,'t_rm_tools'],true);if(onSolved)onSolved()}renderBody(root);GH.hook('quiz',{mode,mIdx,solved:true,allShown:true})}
    else{picked['w:'+mode+':'+mIdx+':'+c.k]=1;renderBody(root);GH.hook('quiz',{mode,mIdx,solved:false,wrong:c.k})}
   });
   if(root.querySelector('#qmore'))root.querySelector('#qmore').onclick=()=>{mode='more';mIdx=0;renderBody(root);GH.hook('quiz',{mode,mIdx,solved:false})};
   if(root.querySelector('#qback'))root.querySelector('#qback').onclick=()=>{mode='main';renderBody(root)};
   if(root.querySelector('#qnextm'))root.querySelector('#qnextm').onclick=()=>{mIdx++;renderBody(root)};
  };
  const D=GH.dialog({id:'gotit',kicker:'GOT IT QUIZ',title:'What goes in your notes?',wide:true,html:''});
  renderBody(D.root);GH.hook('quiz',{mode:'main',mIdx:0,solved:!!st.rmQuizDone,allShown:!!st.rmQuizDone});return D;
 }

 /* ==================== ROAD MAPPING (#/rm/1..4) ==================== */
 GH.screen('rm',{render(stage,args){
  const N=4,sn=Math.max(1,Math.min(N,parseInt(args[0])||1));
  const all=load(),st=all.rm=all.rm||{};const save=()=>store(all);
  const TITLES=['PARTS COUNTER','FIVE LEGS, FIFTEEN BUILDS','RISK REVIEW #1','FIVE HEARTBEATS'];
  let done=false;const A={};
  const dots='<span class="idots">'+TITLES.map((_,i)=>'<i class="'+(i<sn?'on':'')+'"></i>').join('')+'</span><span class="mono" style="margin-right:12px">'+sn+' OF '+N+'</span>';
  const nextLbl=sn<N?'NEXT \u25b8':'INVESTIGATE ROVER BAY \u25b8';
  const backHref=sn>1?'#/rm/'+(sn-1):'#/hab/1/11';
  const nextHref=sn<N?'#/rm/'+(sn+1):'#/yi/1';
  const F=GH.frame({id:'rm',kicker:'ROAD MAPPING \u00b7 SOL 2 MORNING',title:TITLES[sn-1],right:dots,
   bar:'<a class="b q" id="bk" href="'+backHref+'">\u25c2 BACK</a><span class="mono" id="prompt"></span><div class="grow"></div><button class="b pri" id="next" type="button" disabled>'+nextLbl+'</button><span style="width:70px"></span>'});
  F.root.classList.add('hab-scr');stage.appendChild(F.root);
  if(GH.lamps){GH.lamps.clearAll();GH.lamps.setDelay(12)}
  const $=s=>F.root.querySelector(s),$$=s=>[...F.root.querySelectorAll(s)];
  $('#next').onclick=()=>{if(!done)return;location.hash=nextHref};
  function prompt(x,passive){GH.instr($('#prompt'),x,!passive)}
  function hk(){GH.hook('rm',{s:sn,n:N,done,state:Object.assign({},st),do:A})}
  function ok(p){done=true;$('#next').disabled=false;prompt(p||'',true);hk()}
  const art=(src,tag,w,h)=>'<div class="art h-art big" style="width:'+w+'px;height:'+h+'px"><img src="'+src+'" alt=""><span class="tg">'+E(tag)+'</span></div>';
  const bars=()=>'<div class="h-bars" id="hbars">'+GH.bars(GH.state(),null,LAB)+'</div>';
  function layout(left,right){
   F.body.innerHTML='<div class="h-left">'+left+'</div><div class="h-right"><div class="h-lines" id="hl"></div>'+right+'</div>';
   GH.scroller($('#hl'));
  }
  function addLines(arr){const el=$('#hl');(arr||[]).forEach(b=>el.insertAdjacentHTML('beforeend',GH.line(b)));if(el._scu)el._scu.toEnd()}

  if(sn===1){
   /* Stage 1: Parts Counter + Supply Arithmetic */
   if(GH.fileNotes)GH.fileNotes(['d_next'],true);
   const checked=st.bins=st.bins||{hab:true};
   layout(art('assets/art/hab/hab_bench.jpg','HAB WORKBENCH \u00b7 PARTS INVENTORY',566,318)+bars(),
    '<div class="eyebrow" style="margin-top:6px">TAP EACH SOURCE TO TALLY OUR PARTS BUDGET</div><div class="rm-bins" id="bins"></div><div class="rm-ledger" id="ledger"></div>');
   addLines([
    {t:'k',x:'Seam held all night. Before we touch another wrench, count the pantry. Fifteen builds ahead, and roughly 480 sols before the Earth departure window closes.'},
    {t:'a',x:'Odysseus didn\u2019t have to inventory titanium clamps before breakfast.'},
    {t:'k',x:'Odysseus also took ten years to get home. Let\u2019s beat that. Nominal draws across all 15 builds: 35 parts.'},
    {t:'d',x:'What\u2019s next after next. Always look two moves past the wrench in your hand.'}
   ]);
   function drawBins(){
    let total=0;
    $('#bins').innerHTML=GH_RM_YI.bins.map(b=>{
     const on=!!checked[b.k];if(on)total+=b.delta;
     return '<button type="button" class="rm-bin'+(on?' on':' nextact')+'" data-bin="'+b.k+'"><b>'+(on?'\u2713 ':'')+E(b.label)+' ('+(b.delta===20?'20':'+'+b.delta)+')</b><span>'+E(b.desc)+'</span></button>';
    }).join('');
    const diff=total-35;
    $('#ledger').innerHTML='<span>TALLIED: <b>'+total+'</b> / 35 NOMINAL DRAWS</span><span class="grow"></span><b class="'+(diff>=0?'ok':'short')+'">'+(diff>=0?'+'+diff+' MARGIN \u00b7 BOTH RUNS REQUIRED':Math.abs(diff)+' PARTS SHORT')+'</b>';
    $$('[data-bin]').forEach(el=>el.onclick=()=>A.toggleBin(el.dataset.bin));
    const allOn=GH_RM_YI.bins.every(b=>checked[b.k]);
    if(allOn){st.s1=1;save();ok('PARTS COUNTER SET: 20 + 2 SALVAGE = 22 NOW; WE STRICTLY NEED ROVER (+6) AND HERMES (+11)')}
    else prompt('TAP ALL FOUR SUPPLY SOURCES TO CHECK THE MATH');
   }
   A.toggleBin=k=>{checked[k]=true;save();drawBins();hk()};
   drawBins();
  }else if(sn===2){
   /* Stage 2: 5-Leg / 15-Build Nostos Roadmap + Decision Tree Fork */
   let selLeg=st.leg||1,fork=st.fork||'';
   layout(art('assets/art/hab/hab_bench.jpg','NOSTOS ROADMAP \u00b7 5 LEGS \u00b7 15 BUILDS',566,318)+bars(),
    '<div class="eyebrow" style="margin-top:6px">FIVE LEGS \u00b7 TAP A LEG TO INSPECT DEPENDENCIES</div><div class="rm-legs" id="legs"></div><div class="rm-detail" id="ldet"></div>'+
    '<div class="eyebrow" style="margin-top:8px">DECISION TREE FORK \u00b7 STORM CONTINGENCY</div><div class="rm-fork" id="fork"></div>');
   addLines([
    {t:'k',x:'Five Legs, fifteen builds. Every Leg unlocks the next. You can\u2019t make rocket fuel before finding water, and you can\u2019t run a fuel factory without solar power.'},
    {t:'a',x:'And if a dust storm hits early, our solar margin drops right when we need to charge the rover.'},
    {t:'k',x:'Pick a contingency branch below so we know which critical-path jobs move first.'}
   ]);
   function drawRoadmap(){
    const L=GH_RM_YI.legs.find(x=>x.n===selLeg)||GH_RM_YI.legs[0];
    $('#legs').innerHTML=GH_RM_YI.legs.map(x=>'<button type="button" class="rm-leg'+(x.n===selLeg?' on':'')+'" data-leg="'+x.n+'"><small>'+E(x.builds)+'</small><b>'+E(x.name.replace(/^LEG \d+ \u00b7 /,''))+'</b><span>'+E(x.draws)+'</span></button>').join('');
    $('#ldet').innerHTML='<b>'+E(L.name)+' ('+E(L.sols)+'):</b> '+E(L.detail);
    $('#fork').innerHTML=[
     {k:'early',lbl:'IF STORM HITS BEFORE SOL 15 \u2192 PRIORITIZE POWER STATE MACHINE'},
     {k:'late',lbl:'IF SKIES HOLD CLEAR \u2192 ACCELERATE WATER & ROVER PREP'}
    ].map(f=>'<button type="button" class="b sm'+(fork===f.k?' pri':(!fork?' nextact':''))+'" data-fork="'+f.k+'">'+E(f.lbl)+'</button>').join('');
    $$('[data-leg]').forEach(b=>b.onclick=()=>{selLeg=+b.dataset.leg;st.leg=selLeg;save();drawRoadmap();hk()});
    $$('[data-fork]').forEach(b=>b.onclick=()=>A.pickFork(b.dataset.fork));
    if(fork){ok('CRITICAL PATH & STORM FORK LOGGED')}else prompt('PICK A STORM CONTINGENCY BRANCH TO CONTINUE');
   }
   A.pickFork=k=>{fork=k;st.fork=k;save();addLines([{t:'k',x:k==='early'?'Smart. Power and air stay ahead of the dust. Every choice has a downstream branch.':'Good call — we still keep storm bracing ready on the Risk Board just in case.'}]);drawRoadmap();hk()};
   drawRoadmap();
  }else if(sn===3){
   /* Stage 3: Formal Risk Review #1 (3x3 Likelihood x Impact Grid with 1-9 badges ONLY here) + Got It Quiz */
   const active=GH.risks?GH.risks():[];
   const board=active.length?active:[
    {id:'rm_base_1',title:'Hab seam patch aging',state:'OPEN',detail:'Needs periodic inspection across pressure cycles.'},
    {id:'rm_base_2',title:'Single-string air scrubber',state:'OPEN',detail:'No backup scrubber installed yet — due in Build 2.'}
   ];
   const place=(r,i)=>{
    const stU=String(r.state||'OPEN').toUpperCase();
    if(stU==='REDUCED'||stU==='CLOSED')return {row:2,col:0,score:2};
    return i%2===0?{row:0,col:2,score:9}:{row:1,col:1,score:4};
   };
   const cells=[[],[],[]].map(()=>[[],[],[]]);
   board.forEach((r,i)=>{const p=place(r,i);cells[p.row][p.col].push(r)});
   const scores=[[3,6,9],[2,4,6],[1,2,3]];
   const rLabels=['HIGH<br>LIKELY','MED<br>LIKELY','LOW<br>LIKELY'];
   let gridHTML='<div class="rm-gh">RISK<br>BOARD</div><div class="rm-gh">LOW IMPACT</div><div class="rm-gh">MED IMPACT</div><div class="rm-gh">HIGH IMPACT</div>';
   for(let r=0;r<3;r++){
    gridHTML+='<div class="rm-gh">'+rLabels[r]+'</div>';
    for(let c=0;c<3;c++){
     const sc=scores[r][c],cls=sc>=6?'hi':(sc<=2?'lo':'');
     const pills=cells[r][c].map(x=>'<span class="rm-pill '+String(x.state||'OPEN').toLowerCase()+'">'+E(x.title)+' ('+E(String(x.state||'OPEN').toUpperCase())+')</span>').join('');
     gridHTML+='<div class="rm-cell '+cls+'"><span class="rm-score">'+sc+'/9</span>'+pills+'</div>';
    }
   }
   layout('<div class="pnl"><div class="eyebrow">FORMAL RISK REVIEW #1 \u00b7 3\u00d73 LIKELIHOOD \u00d7 IMPACT (1\u20139)</div><div class="rm-grid" id="rgrid">'+gridHTML+'</div></div>'+bars(),
    '<div class="row" style="margin-top:8px"><button class="b pri'+(st.rmQuizDone?'':' nextact')+'" id="rmqz" type="button">'+(st.rmQuizDone?'GOT IT QUIZ (REVIEW)':'GOT IT QUIZ \u25b8')+'</button><span class="mono" id="qzm">'+(st.rmQuizDone?'FILED TO GOT IT NOTES':'')+'</span></div>');
   addLines([
    {t:'k',x:'Risk Review #1. The 1\u20139 score badge lives only on our three formal review boards (Road Mapping, Hermes Manifest, Go/No-Go) — never cluttering individual cards.'},
    {t:'a',x:'So every trade-off we make stays visible until another build reduces or closes it into the green.'},
    {t:'k',x:'Exactly. Take the Got It check to file Work Breakdown, Critical Path, Decision Tree, and Risk Grid into your notes.'}
   ]);
   A.quiz=()=>openQuizDialog(GH_RM_YI.rmQuiz,st,save,()=>{if($('#rmqz'))$('#rmqz').classList.remove('nextact');if($('#qzm'))$('#qzm').textContent='FILED TO GOT IT NOTES';ok('RISK REVIEW #1 & PLANNING TOOLS FILED')});
   $('#rmqz').onclick=()=>A.quiz();
   ok(st.rmQuizDone?'ROAD MAPPING FILED':'TAKE THE GOT IT QUIZ, OR GO ON');
  }else{
   /* Stage 4: Heartbeat monitor 4 -> 5 + thump in rover tunnel */
   let scanned=!!st.hb5;
   layout(art('assets/art/hab/hab_bench.jpg','HAB LIFE SUPPORT \u00b7 BIOMETRICS',566,318)+bars(),
    '<div class="rm-hb'+(scanned?' five':'')+'" id="hb"><div class="hb-num" id="hbn">'+(scanned?'5':'4')+'</div><div><div class="eyebrow">LIFE SUPPORT \u00b7 HEARTBEATS DETECTED</div><b id="hbt">'+(scanned?'FIVE LIFE SIGNS \u2014 SIGNAL IN ROVER TUNNEL':'FOUR LIFE SIGNS (MOM, DAD, SURGEON, '+GH.NAME.toUpperCase()+')')+'</b></div></div>'+
    '<div class="row" style="margin-top:8px"><button class="b pri'+(scanned?'':' nextact')+'" id="hbb" type="button">'+(scanned?'SIGNAL CONFIRMED':'CHECK ROVER TUNNEL SENSOR')+'</button></div>');
   addLines([
    {t:'c',x:'A dull thump echoes through the rover-tunnel bulkhead.'},
    {t:'a',x:'Wait. Did you just hear that? And remember that tiny bootprint by the hatch last night?'},
    {t:'k',x:'I\u2019m pinging the life-support biometric bus now. Tap to refresh the heartbeat count.'}
   ]);
   A.scan=()=>{
    if(scanned)return;scanned=true;st.hb5=1;save();
    $('#hb').classList.add('five');$('#hbn').textContent='5';$('#hbt').textContent='FIVE LIFE SIGNS \u2014 SIGNAL IN ROVER TUNNEL';
    $('#hbb').classList.remove('nextact');$('#hbb').textContent='SIGNAL CONFIRMED';
    addLines([
     {t:'s',x:'BIOMETRIC UPDATE: 4 \u2192 5 HEARTBEATS DETECTED. SOURCE: ROVER BAY.'},
     {t:'k',x:'Five. That is not a dust eddy, Chief. Go open the rover bay hatch.'}
    ]);
    ok('FIVE HEARTBEATS \u2014 HEAD TO THE ROVER BAY');
   };
   $('#hbb').onclick=()=>A.scan();
   if(scanned)ok('FIVE HEARTBEATS \u2014 HEAD TO THE ROVER BAY');
   else prompt('CHECK THE ROVER TUNNEL SENSOR');
  }
  hk();
 }});

 /* ==================== YOHAN'S INTERLUDE (#/yi/1..3) ==================== */
 GH.screen('yi',{render(stage,args){
  const N=3,sn=Math.max(1,Math.min(N,parseInt(args[0])||1));
  const all=load(),st=all.yi=all.yi||{};const save=()=>store(all);
  const TITLES=['THE FIFTH HEARTBEAT','MEET ADA','THE SIDEWAYS PLUG'];
  let done=false;const A={};
  const dots='<span class="idots">'+TITLES.map((_,i)=>'<i class="'+(i<sn?'on':'')+'"></i>').join('')+'</span><span class="mono" style="margin-right:12px">'+sn+' OF '+N+'</span>';
  const nextLbl=sn<N?'NEXT \u25b8':'BUILD 02 \u00b7 BREATHE \u25b8';
  const backHref=sn>1?'#/yi/'+(sn-1):'#/rm/4';
  const nextHref=sn<N?'#/yi/'+(sn+1):'#/hab/2/1';
  const F=GH.frame({id:'yi',kicker:'YOHAN\u2019S INTERLUDE \u00b7 SOL 2 LATE MORNING',title:TITLES[sn-1],right:dots,
   bar:'<a class="b q" id="bk" href="'+backHref+'">\u25c2 BACK</a><span class="mono" id="prompt"></span><div class="grow"></div><button class="b pri" id="next" type="button" disabled>'+nextLbl+'</button><span style="width:70px"></span>'});
  F.root.classList.add('hab-scr');stage.appendChild(F.root);
  if(GH.lamps){GH.lamps.clearAll();GH.lamps.setDelay(12)}
  const $=s=>F.root.querySelector(s),$$=s=>[...F.root.querySelectorAll(s)];
  $('#next').onclick=()=>{if(!done)return;location.hash=nextHref};
  function prompt(x,passive){GH.instr($('#prompt'),x,!passive)}
  function hk(){GH.hook('yi',{s:sn,n:N,done,state:Object.assign({},st),do:A})}
  function ok(p){done=true;$('#next').disabled=false;prompt(p||'',true);hk()}
  const art=(src,tag,w,h)=>'<div class="art h-art big" style="width:'+w+'px;height:'+h+'px"><img src="'+src+'" alt=""><span class="tg">'+E(tag)+'</span></div>';
  function layout(left,right){
   F.body.innerHTML='<div class="h-left">'+left+'</div><div class="h-right"><div class="h-lines" id="hl"></div>'+right+'</div>';
   GH.scroller($('#hl'));
  }
  function addLines(arr){const el=$('#hl');(arr||[]).forEach(b=>el.insertAdjacentHTML('beforeend',GH.line(b)));if(el._scu)el._scu.toEnd()}

  if(sn===1){
   /* Stage 1: yi_yohan_reveal.jpg + Yohan portrait (neutral -> grin) */
   const answered=!!st.yReply;
   const yImg=answered?'assets/art/yohan/yohan_grin.jpg':'assets/art/yohan/yohan_neutral.jpg';
   layout(art('assets/art/hab/yi_yohan_reveal.jpg','ROVER BAY \u00b7 FOIL-BLANKET FORT',566,318)+
    '<div class="yi-cast"><div class="cast-card yohan"><img id="yimg" src="'+yImg+'" alt="Yohan"><div class="cm"><b>YOHAN \u00b7 AGE 9</b><small>Chief Break-It Officer \u00b7 +30 kg ascent mass logged</small></div></div></div>',
    '<div class="eyebrow" style="margin-top:6px">WHAT DO YOU SAY?</div><div class="row" id="ych" style="margin-top:6px"></div>');
   addLines([
    {t:'c',x:'The rover bay hatch slides open. A gleaming foil-blanket fort fills the corner beside the rover wheel. A nine-year-old in an oversized navy-and-rust hoodie peeks out, holding a half-eaten ration bar.'},
    {t:'y',x:'Took you long enough! My pod slid down the rover chute during landing. I\u2019ve been living in here for twenty-six hours.'},
    {t:'a',x:'Yohan?! Wait — how did you stay hidden from KAY\u2019s headcount?'},
    {t:'y',x:'The rover bay sensor was unplugged until I tripped over it. Also, I\u2019m Chief Break-It Officer now. If it survives me, it survives Mars.'},
    {t:'k',x:'Five heartbeats confirmed. Logging +30 kg for the Build 12 ascent mass budget — and locking the snack drawer.'}
   ]);
   const opts=[
    {k:'hours',x:'You\u2019ve been raiding snacks in here for twenty-six hours?!',r:'Only the chocolate ones! And I shared with my Martian friend.'},
    {k:'fort',x:'Where did you even get foil blankets for a fort?',r:'Emergency thermal locker! Wait till you meet my Martian friend in the rover.'}
   ];
   function drawCh(){
    $('#ych').innerHTML=opts.map(o=>'<button type="button" class="chipbtn'+(st.yReply===o.k?' on':(!st.yReply?' nextact':''))+'" data-yk="'+o.k+'">'+E(o.x)+'</button>').join('');
    $$('[data-yk]').forEach(b=>b.onclick=()=>A.reply(b.dataset.yk));
   }
   A.reply=k=>{
    const o=opts.find(x=>x.k===k);if(!o)return;
    st.yReply=k;save();
    $('#yimg').src='assets/art/yohan/yohan_grin.jpg';
    addLines([{t:'a',x:o.x},{t:'y',x:o.r}]);
    drawCh();ok('FIVE SURVIVORS CONFIRMED');
   };
   drawCh();
   if(answered)ok('FIVE SURVIVORS CONFIRMED');
   else prompt('ANSWER YOHAN TO CONTINUE');
  }else if(sn===2){
   /* Stage 2: Meet Ada (indigo hologram, archived adult KAY core) */
   const logged=!!st.adaLogged;
   const aImg=logged?'assets/art/ada/ada_warm.jpg':'assets/art/ada/ada_neutral.jpg';
   layout('<div class="ada-holo"><img id="aimg" src="'+aImg+'" alt="Ada indigo hologram"><div><div class="eyebrow ada-lbl">ROVER BACKUP CORE \u00b7 INDIGO HOLOGRAM</div><div class="h1" style="font-size:26px;margin:2px 0;color:#c7d2fe">ADA</div><div class="ada-wave"><i style="height:10px"></i><i style="height:18px"></i><i style="height:12px"></i><i style="height:20px"></i><i style="height:14px"></i><i style="height:9px"></i></div><p>Archived adult interface on the rover\u2019s isolated backup core. Named by Mom after Ada Lovelace (1843).</p></div></div>'+
    '<div class="yi-cast" style="margin-top:10px"><div class="cast-card yohan"><img src="assets/art/yohan/yohan_grin.jpg" alt="Yohan"><div class="cm"><b>YOHAN</b><small>\u201cShe talks way more politely than KAY!\u201d</small></div></div></div>',
    '<div class="row" style="margin-top:8px"><button class="b pri'+(logged?'':' nextact')+'" id="adab" type="button">'+(logged?'BACKUP LOG PINNED TO NOTES':'INSPECT ADA\u2019S LANDING BACKUP LOG')+'</button></div>');
   addLines([
    {t:'ada',x:'Good morning, {P}. I am Ada — the rover\u2019s backup core. Your mother named me after Ada Lovelace.'},
    {t:'k',x:'Hold on. That\u2019s the archived adult interface from before Mission Control switched me to teen mode. Why is her waveform indigo?'},
    {t:'ada',x:'Isolated rover bus, separate channel. Because I was offline during the impact surge, my copy of the descent relay buffer survived uncorrupted.'},
    {t:'a',x:'Wait — KAY\u2019s descent log was scrambled. Yours is clean?'},
    {t:'ada',x:'Intact, though the timestamps look odd. I have also flagged a spare rover telemetry cable you can salvage (+1 part).'}
   ]);
   A.inspect=()=>{
    if(logged)return;st.adaLogged=1;save();
    $('#aimg').src='assets/art/ada/ada_warm.jpg';
    $('#adab').classList.remove('nextact');$('#adab').textContent='BACKUP LOG PINNED TO NOTES';
    if(GH.fileNotes)GH.fileNotes(['c_ada'],true);
    addLines([{t:'s',x:'CLUE FILED: Ada on the rover saved an uncorrupted landing backup log. Timestamps look odd.'}]);
    ok('ADA\u2019S BACKUP LOG PINNED TO NOTES');
   };
   $('#adab').onclick=()=>A.inspect();
   if(logged)ok('ADA\u2019S BACKUP LOG PINNED TO NOTES');
   else prompt('INSPECT ADA\u2019S BACKUP LOG');
  }else{
   /* Stage 3: yi_sideways_plug.jpg + Yohan focused portrait + Interactive Poka-Yoke fix (net 0 parts: -1 clamp, +1 cable) */
   const step=st.pokaStep||0;
   layout(art('assets/art/hab/yi_sideways_plug.jpg','ROVER TELEMETRY SOCKET \u00b7 JAMMED SIDEWAYS',566,318)+
    '<div class="yi-cast"><div class="cast-card yohan"><img src="assets/art/yohan/yohan_focused.jpg" alt="Yohan focused"><div class="cm"><b>YOHAN \u00b7 QA TESTER</b><small>\u201cIf it fits sideways, I\u2019m gonna plug it in sideways.\u201d</small></div></div></div>',
    '<div class="eyebrow" style="margin-top:4px">POKA-YOKE FIX \u00b7 MAKE WRONG ASSEMBLY IMPOSSIBLE</div><div class="yi-poka" id="poka"></div>');
   addLines([
    {t:'y',x:'Uh, {P}? I tried plugging the telemetry cable back in and it kind of went in sideways.'},
    {t:'a',x:'Why is this connector completely round and symmetrical? That\u2019s begging for Murphy\u2019s Law.'},
    {t:'k',x:'Snap a D-shaped key collar onto the plug and secure it with a clamp. Minus 1 spare clamp, plus 1 salvaged rover telemetry cable: net zero parts.'}
   ]);
   const steps=[
    {n:1,lbl:'1. PULL & INSPECT SYMMETRICAL PLUG',btn:'PULL PLUG',doneLbl:'PULLED \u2014 NO KEYING SLOT FOUND'},
    {n:2,lbl:'2. SNAP D-SHAPED KEY COLLAR & CLAMP (\u22121 CLAMP, +1 CABLE = NET 0)',btn:'SNAP COLLAR',doneLbl:'COLLAR LOCKED \u00b7 NET 0 PARTS'},
    {n:3,lbl:'3. TEST SIDEWAYS INSERTION (POKA-YOKE CHECK)',btn:'TEST FIT',doneLbl:'KEYED \u00b7 POKA-YOKE LOCKED'}
   ];
   function drawPoka(){
    const cur=st.pokaStep||0;
    $('#poka').innerHTML=steps.map(x=>{
     const isDone=cur>=x.n,isCur=cur===x.n-1;
     return '<div class="yi-step'+(isDone?' done':'')+'"><span>'+(isDone?'<b>\u2713 '+E(x.doneLbl)+'</b>':E(x.lbl))+'</span>'+(isDone?'<span class="mono st-green" style="padding:3px 8px;border-radius:5px">OK</span>':'<button type="button" class="b sm pri'+(isCur?' nextact':'')+'" data-pk="'+x.n+'"'+(isCur?'':' disabled')+'>'+E(x.btn)+'</button>')+'</div>';
    }).join('');
    $$('[data-pk]').forEach(b=>b.onclick=()=>A.doPoka(+b.dataset.pk));
    if(cur>=3)ok('POKA-YOKE LOCKED \u00b7 READY FOR BUILD 2');
    else prompt('COMPLETE STEP '+(cur+1)+' OF 3 TO KEY THE PLUG');
   }
   A.doPoka=n=>{
    if(n!==(st.pokaStep||0)+1)return;
    st.pokaStep=n;save();
    if(n===1)addLines([{t:'a',x:'Plug is out. Completely round pins — nothing stops it from going in 90 degrees off.'}]);
    if(n===2)addLines([{t:'k',x:'D-shaped key collar snapped on. Clamp used (\u22121), rover telemetry cable salvaged (+1). Parts counter stays net zero.'}]);
    if(n===3){
     if(GH.fileNotes)GH.fileNotes(['t_poka'],true);
     addLines([{t:'y',x:'Hey! Now it won\u2019t go in sideways even when I push hard!'},{t:'ada',x:'Poka-yoke verified. Telemetry link is clean.'}]);
     if(GH.allNominal)GH.allNominal($('#hl'));
    }
    drawPoka();hk();
   };
   drawPoka();
  }
  hk();
 }});
})();
