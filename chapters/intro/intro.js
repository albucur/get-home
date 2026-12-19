/* GET HOME · INTRO engine (M2). Plays chapters/intro/beats.js one step at a time: lines, reply chips, and hands-on actions (widgets).
   Route: #/intro/<beat 1-10>. Beat 1 is the title card. Test hook: GH_HOOKS.intro = {beat, i, pending, next(), act(), state}. */
(function(){
 const E=GH.esc,I=()=>window.GH_INTRO;
 const KAYIMG={neutral:'kt01_neutral_listening.jpg',smirk:'kt02_dry_smirk.jpg',approve:'kt04_grudging_approval.jpg',alarmed:'kt05_alarmed.jpg',glitch:'kt06_glitch_confused.jpg',thinking:'kt11_thinking.jpg'};
 const C=299792.458,DIST=205e6;
 /* ---------- erase-to-reveal layer (visor frost, window dust) ---------- */
 function eraser(host,kind,done){
  const c=document.createElement('canvas');c.width=566;c.height=318;c.className='erase';host.appendChild(c);const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,566,318);
  if(kind==='frost'){g.addColorStop(0,'rgba(214,228,240,.92)');g.addColorStop(1,'rgba(170,190,214,.88)')}else{g.addColorStop(0,'rgba(150,96,70,.94)');g.addColorStop(1,'rgba(107,67,51,.92)')}
  x.fillStyle=g;x.fillRect(0,0,566,318);
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<900;i++){x.fillStyle=kind==='frost'?'rgba(255,255,255,'+(rnd()*.35)+')':'rgba(60,35,25,'+(rnd()*.3)+')';x.beginPath();x.arc(rnd()*566,rnd()*318,rnd()*5+1,0,7);x.fill()}
  x.globalCompositeOperation='destination-out';x.fillStyle='#000';let on=false,fin=false;
  const pt=e=>{const b=c.getBoundingClientRect();return [(e.clientX-b.left)*566/b.width,(e.clientY-b.top)*318/b.height]};
  /* the nudge: a hand that wipes across the glass until the player starts rubbing */
  const hint=document.createElement('div');hint.className='wipehint';hint.innerHTML='<div class="wh-hand"><svg viewBox="0 0 64 64" width="74" height="74" aria-hidden="true"><path d="M26 58c-6-4-12-12-14-18-1-3 2-5 5-3l5 5V12a4 4 0 0 1 8 0v18-6a4 4 0 0 1 8 0v6-4a4 4 0 0 1 8 0v5-2a4 4 0 0 1 8 0v14c0 8-4 15-10 17z" fill="rgba(230,236,245,.92)" stroke="#0B1426" stroke-width="2"/></svg></div><div class="wh-txt">'+(kind==='frost'?'WIPE THE GLASS':'WIPE THE DUST')+'</div>';host.appendChild(hint);
  let lastSw=0;const rub=e=>{const [px,py]=pt(e);x.beginPath();x.arc(px,py,46,0,7);x.fill();if(hint.parentNode)hint.remove();const now=performance.now();if(now-lastSw>260&&GH.audio){lastSw=now;GH.audio.sfx('wipe',{vol:.6})}check()};
  function cleared(){const d=x.getImageData(0,0,566,318).data;let n=0,t=0;for(let yy=4;yy<318;yy+=16)for(let xx=4;xx<566;xx+=16){t++;if(d[(yy*566+xx)*4+3]<40)n++}return n/t}
  function check(){if(fin)return;if(cleared()>=0.55){fin=true;if(hint.parentNode)hint.remove();c.classList.add('gone');setTimeout(()=>c.remove(),400);done()}}
  c.addEventListener('pointerdown',e=>{on=true;try{c.setPointerCapture(e.pointerId)}catch(_){}rub(e);e.preventDefault()});
  c.addEventListener('pointermove',e=>{if(on)rub(e)});['pointerup','pointercancel'].forEach(n=>c.addEventListener(n,()=>on=false));
  return {clearAll(){x.fillRect(0,0,566,318);check()},cleared}}

 /* ---------- KAY's first holo panel: what a sol costs ---------- */
 PW_SCX.TOOLS.sol={title:'a sol, and what a job costs',label:'SOL',
  build(T,d,h){
   let hr=6;const SOL=24+39/60+35/3600;
   d.innerHTML='<div class="box"><div class="hd2">HOLO: '+h.esc(T.title)+'</div><div class="eqd"></div>'+
    '<svg viewBox="0 0 320 230" class="solsv" aria-label="A clock face for one Mars day. Drag the hand to set how long a job takes."><circle class="dial" cx="160" cy="115" r="92"/><path class="used"/><g class="tks"></g><line class="hand" x1="160" y1="115"/><circle class="hdl" r="14"/><circle class="pt" r="5"/><text class="tk" x="152" y="14">0 h</text></svg>'+
    '<p class="cue"><b>LIVE</b>Drag the hand round the dial to set how long a job takes.</p><div class="val" aria-live="polite"></div>'+
    '<p class="int">A day on Mars is called a sol. It lasts 24 hours 39 minutes 35 seconds, a little longer than an Earth day. We count time in sols, so a job that takes six hours costs about a quarter of a sol.</p>'+
    '<p class="int sm">The time bar counts down in sols. The materials bar counts spare panels. Every repair spends some of each, so the cheapest fix today can be the most expensive one later.</p><div class="row"><button class="btn" type="button" data-x="1">CLOSE</button></div></div>';
   h.tex(d.querySelector('.eqd'),'\\text{fraction of a sol}=\\dfrac{\\text{hours}}{24.66}',true);
   d.querySelector('[data-x]').onclick=h.closeTool;d.addEventListener('click',e=>{if(e.target===d)h.closeTool()});
   const s=d.querySelector('svg.solsv'),q=k=>s.querySelector(k);
   let tk='';for(let i=0;i<24;i+=3){const a=i/SOL*2*Math.PI-Math.PI/2;tk+='<line class="ax" x1="'+(160+84*Math.cos(a))+'" y1="'+(115+84*Math.sin(a))+'" x2="'+(160+92*Math.cos(a))+'" y2="'+(115+92*Math.sin(a))+'"/>'}q('.tks').innerHTML=tk;
   function draw(){const a=hr/SOL*2*Math.PI-Math.PI/2,px=160+80*Math.cos(a),py=115+80*Math.sin(a),large=hr/SOL>0.5?1:0;
    q('.hand').setAttribute('x2',px);q('.hand').setAttribute('y2',py);['.hdl','.pt'].forEach(k=>{q(k).setAttribute('cx',px);q(k).setAttribute('cy',py)});
    q('.used').setAttribute('d','M160,115 L160,23 A92,92 0 '+large+' 1 '+(160+92*Math.cos(a))+','+(115+92*Math.sin(a))+' Z');
    d.querySelector('.val').innerHTML='<b>'+hr.toFixed(1)+' h</b> of work = <b>'+(hr/SOL).toFixed(2)+' sol</b>'}
   let on=false;const f=e=>{const b=s.getBoundingClientRect(),x=(e.clientX-b.left)*320/b.width-160,y=(e.clientY-b.top)*230/b.height-115;let a=Math.atan2(y,x)+Math.PI/2;if(a<0)a+=2*Math.PI;hr=Math.round(a/(2*Math.PI)*SOL*2)/2;draw()};
   s.addEventListener('pointerdown',e=>{on=true;try{s.setPointerCapture(e.pointerId)}catch(_){}f(e);e.preventDefault()});s.addEventListener('pointermove',e=>{if(on)f(e)});['pointerup','pointercancel'].forEach(n=>s.addEventListener(n,()=>on=false));
   d._set=v=>{hr=v;draw()};d._get=()=>({hr,sol:hr/SOL});draw()}};

 GH.screen('intro',{render(stage,args){
  const B=I().beats;let n=Math.max(1,Math.min(B.length,+args[0]||1));
  if(n===1){GH.screens.title.render(stage,['intro']);GH.hook('intro',{beat:1,i:0,pending:null,next(){location.hash='#/intro/2'},act(){}});return}
  const beat=B[n-1],st={i:0,shown:[],pending:null,kay:'glitch',done:{},timers:[]};
  const F=GH.frame({id:'intro',kicker:'NOSTOS HAB A \u00b7 SOL 1',title:'INTRO \u00b7 '+beat.name.toUpperCase(),kayLinked:n>=5,
   right:'<span class="mono ibeat">'+n+'/'+B.length+'</span><span class="idots">'+B.map((b,k)=>'<i class="'+(k<n?'on':'')+'"></i>').join('')+'</span>',
   bar:'<a class="b" href="#/intro/'+(n-1)+'" id="back">\u25c2 BACK</a><button class="b" id="auto" type="button" aria-pressed="true">\u275a\u275a PAUSE</button><span class="mono" id="prompt"></span><div class="grow"></div><button class="b pri" id="next" type="button">NEXT \u203a</button><span style="width:70px"></span>'});
  const wide=beat.widget==='breaker'||beat.widget==='call'||beat.widget==='inventory';
  F.body.innerHTML=wide?'<div class="i-left wide" id="wl"></div><div class="i-right"><div id="smallart"></div><div class="i-lines" id="lines"></div><div class="i-chips" id="chips"></div></div>':
   '<div class="i-left"><div class="art i-art" id="art"></div><div class="i-widget" id="wl"></div></div><div class="i-right"><div class="i-lines" id="lines"></div><div class="i-chips" id="chips"></div></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s),ART=I().ART;
  const setArt=(src,tag)=>{const a=$('#art');if(!a)return;a.querySelector('img')?a.querySelector('img').src=src:a.insertAdjacentHTML('afterbegin','<img alt="" src="'+src+'">');let t=a.querySelector('.tg');if(!t){a.insertAdjacentHTML('beforeend','<span class="tg"></span>');t=a.querySelector('.tg')}t.textContent=tag||'HAB A'};
  if(beat.art&&ART[beat.art])setArt(ART[beat.art],{pod:'POD 4 \u00b7 INSIDE',pods:'SLEEP BAY',window:'VIEWPORT 2',seam:'HAB A \u00b7 SEAM 3'}[beat.art]);
  if(beat.art==='kay')setArt(ART.meet,'HAB A \u00b7 KAY EMITTER');
  /* ---------- auto-advance, voice, sound ----------
   Lines that need no input play on their own: when a voiced clip ends (plus a beat), or after a reading time if muted or unvoiced.
   A tap on the lines or NEXT skips ahead; PAUSE stops the auto-play (remembered in localStorage gh.auto). */
  const AUTO={on:(function(){try{return localStorage.getItem('gh.auto')!=='0'}catch(e){return true}})(),t:null,tok:0};
  const readMs=x=>Math.max(1800,Math.min(6500,1100+String(x||'').length*48));
  function clearAuto(){clearTimeout(AUTO.t);AUTO.t=null}
  function schedule(ms){clearAuto();if(!AUTO.on)return;AUTO.t=setTimeout(()=>{AUTO.t=null;if(!st.pending&&!$('#next').disabled)next()},ms)}
  const SFX=GH.audio?GH.audio.sfx:()=>{};
  function glitchFx(big){const a=$('#art');if(a){a.classList.remove('glitching','glitchbig');void a.offsetWidth;a.classList.add('glitching');if(big)a.classList.add('glitchbig');setTimeout(()=>a.classList.remove('glitching','glitchbig'),big?2600:1300)}
   const h=$('#hp');if(h){h.classList.remove('flick');void h.offsetWidth;h.classList.add('flick');setTimeout(()=>h.classList.remove('flick'),1400)}}
  function onLine(s,idx){const tok=++AUTO.tok;if(GH.audio)GH.audio.stopVoice();
   if(s.t==='k'&&s.kay==='glitch'){SFX('glitch',{vol:.8});glitchFx(idx<=1)}
   if(s.sfx)SFX(s.sfx);if(s.t==='m')GH.lamps.setMessage(true,'MOM');else if(s.t==='d')GH.lamps.setMessage(true,'DAD SAYS');else if(s.t==='s'&&/Pressure loss alert/i.test(s.x||''))GH.lamps.setMessage(true,'HAB');
   const id='b'+n+'_'+String(idx).padStart(2,'0'),V=window.GH_VOICE,src=(V&&V.clips[id]&&!(V.named.indexOf(id)>=0&&GH.NAME!==V.name))?V.clips[id]:null; /* clips that say "Avi" are skipped if the player picked another name */
   if(src&&GH.audio&&!GH.muted())GH.audio.voice(src).then(r=>{if(tok!==AUTO.tok)return;schedule(r&&r.ok?500:readMs(s.x))});else schedule(readMs(s.x))}
  function skip(){clearAuto();AUTO.tok++;if(GH.audio)GH.audio.stopVoice()}
  GH.lamps.setDelay(11);if(beat.id!=='breach')GH.lamps.clearAll();({wake:()=>{SFX('alarm',{vol:.5});setTimeout(()=>SFX('thud'),900)},breaker:()=>SFX('hum',{loop:true,vol:.12}),boot:()=>{SFX('boot');SFX('emitter',{vol:.5})},breach:()=>{SFX('hiss',{loop:true,vol:.35});SFX('alarm',{loop:true,vol:.4});GH.lamps.setWarn(true)}}[beat.id]||(()=>{}))();
  if(wide&&beat.widget==='breaker')$('#smallart').innerHTML='<div class="art" style="width:270px;height:360px"><img alt="'+E(GH.NAME)+' at the power panel" src="'+ART.panel+'"><span class="tg">POWER PANEL</span></div>';
  /* ---------- lines ---------- */
  function renderLines(){const L=$('#lines');L.innerHTML=st.shown.map(GH.line).join('');GH.scroller(L).toEnd();hk()}
  /* ---------- widgets ---------- */
  const W={};
  W.visor=()=>{const art=$('#art');art.classList.add('frosty');st.er=eraser(art,'frost',()=>finish('visor'));$('#wl').innerHTML='<div class="pnl i-vitals"><div class="eyebrow">POD 4 VITALS</div><div class="reads"><span>heart</span><b id="hr">58</b><span>body temp</span><b>36.4 \u00b0C</b><span>pod status</span><b class="warn">REVIVAL STOPPED EARLY</b></div></div>';
   let k=58;st.timers.push(setInterval(()=>{k=Math.min(96,k+3);const h=$('#hr');if(h)h.textContent=k},400))};
  W.dust=()=>{const art=$('#art');st.er=eraser(art,'dust',()=>finish('dust'));$('#wl').innerHTML='<div class="pnl"><div class="eyebrow">VIEWPORT 2 \u00b7 OUTSIDE</div><p class="lead" style="margin-top:6px">Fine red dust coats the glass from the landing. Wipe it off to see what\u2019s out there.</p></div>'};
  W.pods=()=>{const P=[['COMMANDER (MOM)','Stable. Revival locked.'],['PILOT (DAD)','Stable. Revival locked.'],['SURGEON','Stable. Revival locked.'],['SAFE-HOLD (YOURS)','Open. Empty.']];st.read={};
   $('#wl').innerHTML='<div class="pods">'+P.map((p,k)=>'<button class="pod'+(k===3?' open':'')+'" type="button" data-k="'+k+'"><span class="gh-led '+(k===3?'gh-led--off':'gh-led--amber')+'"></span><b>'+E(p[0])+'</b><small>TAP TO READ</small></button>').join('')+'</div><div class="pnl i-read" id="podread"><span class="mono">NO POD SELECTED</span></div>';
   F.root.querySelectorAll('.pod').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;SFX('beep');b.classList.add('seen');b.querySelector('small').textContent=P[k][1];$('#podread').innerHTML='<div class="eyebrow">POD '+(k+1)+' \u00b7 '+E(P[k][0])+'</div><p class="lead" style="margin-top:6px">'+(k<3?'Heart slow and steady. Breathing slow. Temperature low but holding. Revival gear: offline. Do not open.':'Your pod. Its revival ran nine hours early.')+'</p>';if(k<3)st.read[k]=1;if(Object.keys(st.read).length===3&&st.pending==='pods')finish('pods')})};
  W.breaker=()=>{st.brk={k1:'on',k2:'trip',k3:'on'};const draw=()=>{const s=st.brk,live=k=>s[k]==='on';
    $('#wl').innerHTML='<div class="eyebrow">HAB A \u00b7 POWER PANEL \u00b7 BUS 1</div><svg viewBox="0 0 560 330" class="bksv" aria-label="Power bus feeding three breakers: lights, KAY core, heaters">'+
     '<g class="bus"><line x1="40" y1="60" x2="40" y2="290"/><line x1="26" y1="70" x2="54" y2="70"/><line x1="32" y1="80" x2="48" y2="80"/><text x="12" y="44">BATTERY BUS</text></g>'+
     [['k1','LIGHTS',90],['k2','KAY CORE',175],['k3','HEATERS',260]].map(([k,l,y])=>{const on=live(k);return '<g class="br '+(on?'live':'dead')+'"><line x1="40" y1="'+y+'" x2="150" y2="'+y+'"/>'+
      (s[k]==='on'?'<line x1="150" y1="'+y+'" x2="210" y2="'+y+'"/>':s[k]==='trip'?'<line x1="150" y1="'+y+'" x2="204" y2="'+(y-16)+'"/>':'<line x1="150" y1="'+y+'" x2="200" y2="'+(y-30)+'"/>')+
      '<circle cx="150" cy="'+y+'" r="4"/><circle cx="210" cy="'+y+'" r="4"/><line x1="210" y1="'+y+'" x2="360" y2="'+y+'"/><rect class="load'+(k==='k2'?' kay':'')+'" x="360" y="'+(y-22)+'" width="130" height="44" rx="6"/><text x="425" y="'+(y+5)+'" text-anchor="middle">'+l+'</text><line x1="490" y1="'+y+'" x2="530" y2="'+y+'"/><line x1="530" y1="'+y+'" x2="530" y2="300"/>'+
      '<text class="bl" x="152" y="'+(y+24)+'">'+k.toUpperCase().replace('K','K-')+'</text></g>'}).join('')+
     '<line class="ret" x1="40" y1="300" x2="530" y2="300"/><text class="tk" x="250" y="320">RETURN PATH</text></svg>'+
     '<div class="bkrow">'+['k1','k2','k3'].map((k,j)=>'<button class="brk '+s[k]+'" type="button" data-k="'+k+'"><span class="lev"></span><b>'+k.toUpperCase().replace('K','K-')+' \u00b7 '+['LIGHTS','KAY CORE','HEATERS'][j]+'</b><small>'+(s[k]==='on'?'ON':s[k]==='trip'?'TRIPPED (MIDDLE)':'OFF')+'</small></button>').join('')+'</div><p class="lead i-tip" id="tip"></p>';
    F.root.querySelectorAll('.brk').forEach(b=>b.onclick=()=>flip(b.dataset.k));if(st.tip)$('#tip').textContent=st.tip;
    $('#wl').classList.toggle('dark',s.k1!=='on')};
   const flip=k=>{if(st.done.breaker&&k==='k2')return;const s=st.brk;SFX('breaker');
    if(k==='k2'){if(s.k2==='trip'){s.k2='off';st.tip='It snapped down to OFF. A tripped breaker sits in the middle and won\u2019t go straight back on. Now push it up.'}else if(s.k2==='off'){s.k2='on';st.tip='Closed. Auxiliary lighting bus steady green — power restored to KAY\u2019s core.';draw();const kb=$('.brk[data-k="k2"]');if(kb)kb.classList.add('br-ok-green');setTimeout(()=>{SFX('emitter');SFX('hum',{loop:true,vol:.18})},250);finish('breaker');return}else{s.k2='off'}}
    else{s[k]=s[k]==='on'?'off':'on';st.tip=k==='k1'?(s.k1==='on'?'Lights back on. That breaker was fine.':'The lights went out. That breaker feeds the lights, not KAY. Put it back.'):(s.k3==='on'?'Heaters back on. Leave them on: the sleepers need the heat.':'Heaters off. The sleepers need that heat. Put it back.')}
    draw()};st.flip=flip;draw()};
  W.kay=()=>{const a0=$('#art');if(a0&&!a0.querySelector('.gl1'))a0.insertAdjacentHTML('beforeend','<div class="gl1" style="background-image:url('+ART.meet+')"></div><div class="gl2" style="background-image:url('+ART.meet+')"></div><div class="glscan"></div>');setTimeout(()=>glitchFx(true),120);$('#wl').innerHTML='<div class="i-kay"><div class="holo-p sm glitch" id="hp"><img id="kimg" alt="KAY"><div class="scan"></div></div><div class="pnl" style="flex:1"><div class="eyebrow">KAY BOOT LOG</div><pre class="bootlog" id="bl"></pre></div></div>';setKay('glitch')};
  const LOG=['NOSTOS CORE ......... POWER OK','MEMORY BANKS ........ 61% READABLE','REASONING ........... SELF-TEST','SENSORS ............. HAB A ONLINE','COMMS ............... EARTH LINK IDLE'];
  function setKay(m){st.kay=m;const im=$('#kimg');if(im){im.src='assets/art/kay/'+KAYIMG[m];$('#hp').classList.toggle('glitch',m==='glitch');$('#hp').classList.toggle('alarm',m==='alarmed')}const bl=$('#bl');if(bl)bl.textContent=LOG.slice(0,Math.min(LOG.length,1+Math.floor(st.i/3))).join('\n')}
  W.gauge=()=>{setArt(I().ART.gauge,'HATCH \u00b7 PRESSURE DIAL');$('#art').insertAdjacentHTML('beforeend','<button class="i-tap" id="dial" type="button" style="left:36%;top:43%" aria-label="Read the dial">TAP</button>');
   $('#dial').onclick=()=>{SFX('ok');$('#dial').remove();$('#art').insertAdjacentHTML('beforeend','<div class="i-readout">'+I().PRESSURE+' kPa</div>');finish('gauge')}};
  W.call=()=>{const one=DIST/C,mm=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');st.msg=null;
   $('#wl').innerHTML='<div class="eyebrow">COMMS \u00b7 EARTH LINK</div><svg viewBox="0 0 560 170" class="ldsv big"><circle cx="50" cy="85" r="26" class="mars"/><text class="tk" x="14" y="135">NOSTOS BASE</text><circle cx="510" cy="85" r="22" class="earth"/><text class="tk" x="490" y="135">EARTH</text><line class="beam" x1="80" y1="85" x2="486" y2="85"/><circle class="pulse2" cy="85" r="6" cx="80"/><text class="tk" x="190" y="160">'+Math.round(DIST/1e6)+' MILLION KM TODAY</text></svg>'+
    '<div class="eyebrow" style="margin:10px 0 6px">YOUR MESSAGE</div><button class="chipbtn nextact" type="button" id="msg">This is '+E(GH.NAME)+'. I\u2019m awake. Everyone else isn\u2019t. Help.</button>'+
    '<div class="row" style="margin-top:12px"><button class="b" type="button" id="callb" disabled>CALL EARTH</button></div><div class="pnl" id="cres" style="margin-top:12px"><div class="reads"><span>arrives at earth in</span><b id="arr">\u2014</b><span>earliest reply</span><b id="rep">\u2014</b><span>light delay</span><b>'+(one/60).toFixed(1)+' min each way</b></div></div>';
   $('#msg').onclick=()=>{st.msg=1;$('#msg').classList.remove('nextact');$('#msg').classList.add('on');$('#callb').disabled=false;$('#callb').classList.add('pri')};
   $('#callb').onclick=()=>{if(!st.msg||st.done.call)return;SFX('send');$('#arr').textContent=mm(one);$('#rep').textContent=mm(2*one);F.root.querySelector('.pulse2').classList.add('go');st.shown.push({t:'a',x:$('#msg').textContent});st.shown.push({t:'s',x:'SENT \u00b7 ARRIVES AT EARTH IN '+mm(one)+' \u00b7 EARLIEST REPLY '+mm(2*one)});renderLines();finish('call')}};
  W.inventory=()=>{const T=I().ART.tiles,base=GH.state();st.aside=0;
   const items=[['sealant','SEALANT TAPE','4 rolls'],['plate','ALUMINUM PANELS','12 \u00b7 3 mm'],['clamps','CLAMPS','10'],['kevlar','KEVLAR CLOTH','2 m\u00b2'],['cartridge','LiOH CANISTERS','6'],['tool','RIVET TOOL','1']];
   $('#wl').innerHTML='<div id="ibars"></div><div class="inv">'+items.map(it=>'<div class="it"><img alt="" src="'+T[it[0]]+'"><b>'+it[1]+'</b><small>'+it[2]+'</small></div>').join('')+'<div class="it locked"><div class="lk">LOCKED</div><b>CRATE L-1</b><small>LAUNCH-CRITICAL</small></div></div>'+
    '<div class="pnl"><div class="eyebrow">PANELS SET ASIDE FOR REPAIRS: <b id="asv">0</b></div><input id="aside" class="rng" type="range" min="0" max="6" step="1" value="0" aria-label="Panels set aside"></div>'+
    '<button class="kaybtn" type="button" id="kayb"><img src="assets/art/kay/kay_neutral.jpg" alt=""><span><b>KAY</b>TAP FOR HER HOLO PANEL</span></button>';
   {const sa=$('#smallart');sa.classList.add('i-invside');[...$('#wl').querySelectorAll(':scope>.pnl,:scope>.kaybtn')].forEach(n=>sa.appendChild(n))}
   const bars=()=>{$('#ibars').innerHTML=GH.bars(base,st.aside?{mat:st.aside}:null,{time:'SOLS ELAPSED',mat:'PARTS'})};bars();
   $('#aside').oninput=e=>{st.aside=+e.target.value;$('#asv').textContent=st.aside;bars();if(st.pending==='setaside'&&st.aside>0)finish('setaside')};
   $('#kayb').onclick=()=>{$('#kayb').classList.remove('nextact');PW_SCX.mathTool('sol');st.holoOpened=1;const iv=setInterval(()=>{if(!document.getElementById('sc-tool')){clearInterval(iv);if(st.pending==='holo')finish('holo')}},200);st.timers.push(iv)}};
  W.tape=()=>{let p=I().PRESSURE,lo=999,hi=-1,sealed=false;const art=$('#art');
   art.insertAdjacentHTML('beforeend','<svg class="tape" viewBox="0 0 566 318"><rect class="band" x="0" y="146" width="566" height="44"/><rect class="tp" x="0" y="155" width="0" height="26" rx="3"/></svg>');
   $('#wl').innerHTML='<div class="pnl i-press"><div class="eyebrow">CABIN PRESSURE</div><div class="pv" id="pv"></div><div class="mono" id="prate">FALLING ABOUT 2 kPa A MINUTE</div></div>';
   const show=()=>{const e=$('#pv');if(!e)return;e.textContent=p.toFixed(1)+' kPa';e.className='pv'+(p<80?' crit':p<86?' warn':'')};show();
   st.timers.push(setInterval(()=>{if(sealed||st.i<2)return;p=Math.max(40,p-0.2);show()},600));
   const sv=art.querySelector('svg.tape'),tp=sv.querySelector('.tp');let on=false;
   const f=e=>{const b=sv.getBoundingClientRect(),x=(e.clientX-b.left)*566/b.width,y=(e.clientY-b.top)*318/b.height;if(y<120||y>216)return;lo=Math.min(lo,x);hi=Math.max(hi,x);tp.setAttribute('x',lo);tp.setAttribute('width',Math.max(0,hi-lo));
    if(!sealed&&hi-lo>=566*0.85&&st.pending==='tape'){sealed=true;GH.audio&&GH.audio.stopLoop('hiss');GH.audio.stopLoop('alarm');GH.lamps.muteWarn();SFX('ok');$('#prate').textContent='HOLDING. THE TAPE STOPPED THE LEAK.';finish('tape')}};
   sv.addEventListener('pointerdown',e=>{if(st.pending!=='tape')return;on=true;SFX('tape',{vol:.7});try{sv.setPointerCapture(e.pointerId)}catch(_){}f(e);e.preventDefault()});sv.addEventListener('pointermove',e=>{if(on)f(e)});['pointerup','pointercancel'].forEach(k=>sv.addEventListener(k,()=>on=false));
   st.tapeAll=()=>{lo=0;hi=566;tp.setAttribute('x',0);tp.setAttribute('width',566);if(!sealed){sealed=true;$('#prate').textContent='HOLDING. THE TAPE STOPPED THE LEAK.';finish('tape')}};st.getP=()=>p};
  /* the parts picker (M11): pick the right thing before the hands-on step; wrong picks get KAY's reason */
  W.pick=()=>{const s=beat.steps[st.i-1]||{},U=GH_PARTS.uses[s.use||'tear'];
   const open=()=>GH.picker({title:U.title,ask:U.ask,set:U.set,onPick:k=>{const okk=k===U.answer;const line=okk?U.right:U.wrong[k];st.shown.push({t:'a',x:GH_PARTS.items[k].name+'.'});st.shown.push({t:'k',x:line});renderLines();
     if(okk){SFX('ok');st.picked=k;const pb=$('#pkopen');if(pb)pb.remove();setTimeout(()=>finish('pick'),700)}return {ok:okk,line}}});
   const w=$('#wl');if(w&&!w.querySelector('#pkopen'))w.insertAdjacentHTML('afterbegin','<div class="row" style="margin-bottom:10px"><button class="b pri" id="pkopen" type="button">PICK YOUR TOOL OR PART</button></div>');
   const b=$('#pkopen');if(b)b.onclick=()=>{if(st.pending==='pick')open()};st.openPick=open;open()};
  W.handoff=()=>{try{localStorage.setItem('gh.introDone','1')}catch(e){}$('#wl').innerHTML='<div class="pnl i-hand"><div class="eyebrow">NEXT \u00b7 BUILD 01 \u00b7 HULL BREACH</div><p class="lead" style="margin:6px 0 10px">The wall split along its length, not around it. Build 1 starts with why.</p><div class="row"><a class="b pri" href="#/hab/1/1">START BUILD 1 \u25b8</a><a class="b" href="#/deck">MAIN DECK</a><a class="b" href="#/intro/1">REPLAY INTRO</a></div></div>';finish('handoff');$('#next').disabled=true;$('#next').textContent='INTRO DONE'};
  /* ---------- step machine ---------- */
  function finish(a){st.done[a]=1;if(st.pending===a){st.pending=null;GH.instr($('#prompt'),'',false);$('#next').disabled=false;if(a!=='handoff')next()}else hk()}
  function next(){
   if(st.pending)return;
   if(st.i>=beat.steps.length){if(n<B.length)location.hash='#/intro/'+(n+1);return}
   const s=beat.steps[st.i++];
   if(s.chips){$('#next').disabled=true;GH.instr($('#prompt'),'PICK A REPLY',true);st.pending='chips';
    $('#chips').innerHTML=s.chips.map((c,k)=>'<button class="chipbtn nextact" type="button" data-c="'+k+'">'+E(c)+'</button>').join('');
    F.root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{st.shown.push({t:'a',x:s.chips[+b.dataset.c]});$('#chips').innerHTML='';st.pending=null;GH.instr($('#prompt'),'',false);$('#next').disabled=false;renderLines();next()});hk();return}
   if(s.act){st.pending=s.act;$('#next').disabled=true;GH.instr($('#prompt'),s.p||'',true);if(s.act==='holo'&&$('#kayb'))$('#kayb').classList.add('nextact');if(W[s.act]&&s.act!==beat.widget)W[s.act]();if(st.done[s.act]){finish(s.act)}hk();return}
   st.shown.push(s);if(s.kay)setKay(s.kay);renderLines();onLine(s,st.i-1);
   if(st.i>=beat.steps.length)$('#next').textContent=n<B.length?'NEXT \u203a':'NEXT \u203a';
  }
  function act(){const a=st.pending;if(!a)return;
   if(a==='chips'){F.root.querySelector('[data-c]').click();return}
   if(a==='visor'||a==='dust'){st.er.clearAll();return}
   if(a==='pods'){F.root.querySelectorAll('.pod:not(.open)').forEach(b=>b.click());return}
   if(a==='breaker'){st.flip('k2');st.flip('k2');return}
   if(a==='gauge'){$('#dial').click();return}
   if(a==='call'){$('#msg').click();$('#callb').click();return}
   if(a==='setaside'){const r=$('#aside');r.value=2;r.dispatchEvent(new Event('input'));return}
   if(a==='holo'){$('#kayb').click();setTimeout(()=>PW_SCX.closeTool(),50);return}
   if(a==='tape'){st.tapeAll();return}
   if(a==='pick'){if(!document.getElementById('gh-dlg'))st.openPick();GH_HOOKS.picker.pick(GH_PARTS.uses.tear.answer);return}}
  function hk(){GH.hook('intro',{beat:n,i:st.i,steps:beat.steps.length,pending:st.pending,shown:st.shown.length,done:Object.keys(st.done),next,act,get brk(){return st.brk&&Object.assign({},st.brk)},flip:st.flip,
   get auto(){return AUTO.on},get autoPending(){return !!AUTO.t},overflow:(()=>{const L=$('#lines');return L&&!L.classList.contains('scrollp')?L.scrollHeight-L.clientHeight:0})(),get pressure(){return st.getP?st.getP():null},end:n===B.length&&st.i>=beat.steps.length})}
  $('#next').onclick=()=>{skip();next()};$('#lines').onclick=()=>{if(!$('#next').disabled){skip();next()}};
  const autoBtn=()=>{const b=$('#auto');b.innerHTML=AUTO.on?'\u275a\u275a PAUSE':'\u25b6 AUTO-PLAY';b.setAttribute('aria-pressed',AUTO.on?'true':'false');b.classList.toggle('on',!AUTO.on)};autoBtn();
  $('#auto').onclick=()=>{AUTO.on=!AUTO.on;try{localStorage.setItem('gh.auto',AUTO.on?'1':'0')}catch(e){}autoBtn();if(AUTO.on&&!st.pending)schedule(900);else clearAuto()};
  if(beat.widget&&W[beat.widget])W[beat.widget]();
  next();hk();
  return {leave(){skip();st.timers.forEach(t=>{clearInterval(t)});PW_SCX.closeTool()}};
 }});
})();
