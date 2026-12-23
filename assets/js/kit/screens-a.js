/* Kit screens part 1: title, Main Deck, THE CODE vault, story slider. */
(function(){
 const E=GH.esc;
 /* budget bars: time and materials, with a hatched preview of a pending cost */
 GH.bars=function(st,pv,lab){pv=pv||{};const B=GH_BUDGET;
  const one=(k,u)=>{const b=B[k],now=st[k],p=pv[k]||0,up=!!b.up;
   const w=Math.min(100,Math.max(0,now)/b.max*100);
   const pw=up?Math.min(Math.max(0,p),Math.max(0,b.max-now))/b.max*100:Math.min(Math.max(0,p),Math.max(0,now))/b.max*100;
   const out=up?(now>=b.max):(now<=0),low=up?(now/b.max>.75):(now/b.max<.25);
   const pLbl=p>0?(up?'+':'\u2212')+(Math.round(p*10)/10):(p<0?(up?'\u2212':'+')+(Math.round(Math.abs(p)*10)/10):'');
   const pvLeft=up?w:Math.max(0,w-pw);
   return '<div class="bar1'+(out?' out':low?' low':'')+'" data-bar="'+k+'"><div class="hd"><span>'+E((lab&&lab[k])||b.label)+'</span><b>'+(Math.round(now*10)/10)+(pLbl?' <span class="warn">'+pLbl+'</span>':'')+'<span class="u">'+u+'</span></b></div><div class="tr"><div class="fl" style="width:'+w+'%"></div>'+(pw>0?'<div class="pv" style="left:'+pvLeft+'%;width:'+pw+'%"></div>':'')+'</div></div>'};
  return '<div class="bars">'+one('time','sols')+one('mat','parts')+'</div>'};
 GH.state=function(){const def={time:GH_BUDGET.time.now,mat:GH_BUDGET.mat.now};try{const raw=localStorage.getItem('gh.budget');if(!raw)return def;const s=JSON.parse(raw);if(!s||typeof s.time!=='number'||typeof s.mat!=='number'||s.time>100||s.time<0){localStorage.setItem('gh.budget',JSON.stringify(def));return def}return s}catch(e){return def}};
 GH.saveState=s=>{try{localStorage.setItem('gh.budget',JSON.stringify(s))}catch(e){}};

 /* TITLE CARD B v2 (live HTML version of title/src/title.html #b, scaled to 1180x820) */
 GH.screen('title',{render(stage){
  const f=GH.el('<div class="scr ttlcard" data-screen="title"><div class="bg"></div><div class="sh"></div>'+
   '<div class="lock"><img src="assets/art/title/patch.png" alt="Mission patch"><div class="vb"></div><div><div class="ticks"><i></i><i class="s"></i><i class="s"></i><i></i><b></b></div><h1><span>GET</span><span>HOME</span></h1><div class="rule"><svg width="34" height="14" viewBox="0 0 34 14"><path d="M1 10.5 L17 2 L33 10.5" fill="none" stroke="rgba(188,208,238,.8)" stroke-width="1.6"/></svg></div><div class="sub">NOSTOS</div></div></div>'+
   '<div class="foot">MISSION 01 \u00b7 MARS</div><a class="b q deckb" href="#/deck">MAIN DECK</a><button class="b pri start" type="button">TAP TO START</button><span class="ver">'+GH.VERSION+'</span></div>');
  f.addEventListener('click',e=>{if(e.target.closest('.deckb'))return;location.hash='#/intro/2'});stage.appendChild(f);GH.hook('title',{ok:true});
 }});

 /* TOOL BENCH (inside the Main Deck, #/deck/bench): every card and tool type once, for testing */
 const TILES=[['code','THE CODE','Law cards, LITE and DEEP, tap-a-symbol, decrypt'],['draw/beam','DRAWING · BEAM','JSXGraph: load, supports, bending'],['draw/hydraulic','DRAWING · HYDRAULIC','JSXGraph: line pressure, two pistons'],['draw/circuit','DRAWING · CIRCUIT','netlistsvg + elkjs, saved layout'],
  ['draw/gate','DRAWING · LOGIC GATE','logidrom: AND and NAND, live'],['story/comet','STORY SLIDER','The Comet, 1954. Four panels'],['tradeoff','TRADE-OFF CHOICE','Seal the seam: three designs'],['hint','LIGHT-DELAY HINTS','What a hint from Earth costs'],
  ['kay','KAY HOLO PANEL','States, boot, self-check'],['blocks','CODE BLOCKS','Drag the airlock rule together'],['typed','TYPED CODE','Hidden checks, run in the browser'],['calc','ROCKET EQ CALCULATOR','Mass ratio in, delta-v out']];
 const POPS=[['hoop','HOOP'],['kt','HOLE'],['dalton','PARTIAL P'],['bal_lioh','BALANCE LiOH'],['bal_photo','BALANCE GARDEN'],['bal_sab','BALANCE SABATIER'],['sin','SINE'],['ln','LN'],['vec','VECTOR'],['ellipse','ELLIPSE'],['rocket','ROCKET EQ']];
 GH.benchHTML=function(){return '<div class="eyebrow sec">TOOL BENCH \u00b7 EACH SCREEN AND POP-UP ONCE</div><div class="tiles">'+TILES.map(t=>'<a class="tile" href="#/'+t[0]+'" data-go="'+t[0]+'"><span class="eyebrow">'+E(t[0].split('/')[0])+'</span><b>'+E(t[1])+'</b><small>'+E(t[2])+'</small></a>').join('')+
   '<div class="tile benchtest" style="grid-column:span 2;cursor:default"><span class="eyebrow">TESTING \u00b7 LAW DECRYPTION</span><b>Decrypt the next build\u2019s laws, or reset</b><div class="row demorow" style="gap:8px;flex-wrap:nowrap"><button class="b sm" id="tnext" type="button">FINISH NEXT BUILD (TEST)</button><button class="b sm" id="treset" type="button">RESET (TEST)</button><button class="b sm demotog" id="tdemo" type="button"></button></div></div>'+
   '<div class="tile" style="grid-column:span 2;cursor:default"><span class="eyebrow">MATH POP-UPS \u00b7 KAY HOLO</span><b>Drag-to-see explainers</b><div class="row" style="gap:6px">'+POPS.map(p=>'<button class="chip kay" type="button" data-tool="'+p[0]+'" style="background:none;cursor:pointer;min-height:34px">'+p[1]+'</button>').join('')+'</div></div></div>'};
 GH.wireBench=function(root){root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>PW_SCX.mathTool(b.dataset.tool));
  const tn=root.querySelector('#tnext'),tr=root.querySelector('#treset');if(tn)tn.onclick=()=>{const nx=PW_SC_ORDER.find(n=>!PW_STORE.isDone(n));if(nx===undefined)return;PW_STORE.done(nx);PW_SCX.decrypted(nx,1)};if(tr)tr.onclick=()=>PW_STORE.reset();
  const td=root.querySelector('#tdemo');if(td){const paint=()=>{const on=!!(GH.demoOn&&GH.demoOn());td.textContent='DEMO MODE: '+(on?'ON':'OFF');td.classList.toggle('on',on);td.setAttribute('aria-pressed',String(on))};paint();td.onclick=()=>{const on=!(GH.demoOn&&GH.demoOn());if(GH.setDemo)GH.setDemo(on);td.textContent='DEMO MODE: '+(on?'ON':'OFF');td.classList.toggle('on',on);td.setAttribute('aria-pressed',String(on));if(GH.demoSync)GH.demoSync()}}};
 /* THE CODE: Build the Suit's vault logic. Law cards only (drawings live in BLUEPRINTS); the grid scrolls inside its panel */
 GH.screen('code',{render(stage,args){
  const X=PW_SCX;let topic='All',page=0,fresh=null;const PER=1e9;
  const F=GH.frame({id:'code',kicker:'NOSTOS \u00b7 MAIN DECK',title:'THE CODE \u00b7 ENGINEERING FROM FIRST PRINCIPLES',home:false,
   bar:'<a class="b legsbtn" id="cclose" href="#/deck">\u25c2 LEGS</a><span class="mono" id="pg"></span><div class="grow"></div><span style="width:70px"></span>'});
  F.body.style.flexDirection='column';F.body.style.gap='10px';
  F.body.classList.add('deckbody');F.body.innerHTML='<div class="row ctl" id="ctl"><div class="sc-filters" id="filters" role="group" aria-label="Filter by topic"></div><div class="grow"></div><span class="sc-count mono" id="count"></span></div><div class="codegrid" id="cards"></div>';
  stage.appendChild(F.root);
  const $=s=>F.root.querySelector(s),el=$('#cards'),fl=$('#filters');
  $('#ctl').prepend(X.modeSwitch());
  ['All'].concat(PW_SC_TOPICS,['Units']).forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t.toUpperCase();b.dataset.t=t;b.setAttribute('aria-pressed',t===topic);
   b.onclick=()=>{topic=t;page=0;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===t));render()};fl.appendChild(b)});
  function render(){const p=PW_STORE.get();el.innerHTML='';let open=0;
   const list=PW_SC.filter(c=>c.kind!=='draw'&&topic!=='Units'&&(topic==='All'||c.topic===topic)),pages=Math.max(1,Math.ceil(list.length/PER));page=Math.min(page,pages-1);
   list.forEach(c=>{if(X.unlocked(c,p))open++});
   list.slice(page*PER,page*PER+PER).forEach((c,j)=>{const i=page*PER+j,u=X.unlocked(c,p);
    const d=document.createElement(u?'button':'div');d.className='sc-card k-'+c.kind+(u?'':' locked')+(u&&fresh===c.ch?' fresh':'');d.dataset.id=c.id;
    if(u){d.type='button';d.innerHTML='<span class="kind k-'+c.kind+'">'+X.KIND[c.kind]+'</span><span class="tp">'+E(c.b)+'</span><b>'+E(c.title)+'</b><div class="ce"></div>';
     const ce=d.querySelector('.ce');if(c.eq)X.tex(ce,X.eqOf(c),false);else ce.innerHTML='<i>'+X.prose(c.plain)+'</i>';d.onclick=()=>show(c)}
    else d.innerHTML='<span class="kind">ENCRYPTED</span><div class="scr2" aria-hidden="true">'+X.scramble(i*7919+13,22)+'</div><small>FINISH '+E(PW_SC_BUILDS[c.ch]||'BUILD '+c.ch)+' TO DECRYPT</small>';
    el.appendChild(d)});
   el.querySelectorAll('.ce').forEach(X.fitEq);
   if(topic==='All'||topic==='Units'){if(topic==='Units')el.innerHTML='';el.insertAdjacentHTML('beforeend',GH.unitsSection());el.querySelectorAll('[data-utile]').forEach(b=>b.onclick=()=>GH.unitPop(b.dataset.utile))}
   $('#count').textContent=topic==='Units'?(window.GH_UNITS?GH_UNITS.order.length+' UNITS':'UNITS'):(open+' OF '+list.length+' DECRYPTED');$('#pg').textContent=list.length>8?'SCROLL FOR MORE':'';GH.scroller(el).update();
   GH.hook('code',{page,pages,shown:el.querySelectorAll('.sc-card').length,units:el.querySelectorAll('.utile').length,open,total:list.length,show:id=>show(PW_SC.find(c=>c.id===id)),hide,setPage:n=>{page=n;render()}})}
  const dlg=document.getElementById('sc-detail'),body=document.getElementById('sc-body');
  function show(c){if(!c)return;GH.openCard(c.id)}
  function hide(){GH.closeCard()}
  
  /* v16.1 item 6: THE CODE's CLOSE is now the bottom-left LEGS button (link to #/deck), Gerry 11:00 PM ET */
  const onMode=()=>{render();if(dlg.classList.contains('on')&&body._card)X.detail(body._card,body)};window.addEventListener('pw-scmode',onMode);
  render();
  if(args[0]){const c=PW_SC.find(x=>x.id===args[0]);if(c&&X.unlocked(c,PW_STORE.get()))show(c)}
  return {leave(){window.removeEventListener('pw-scmode',onMode);dlg.classList.remove('on')}};
 }});

 /* STORY SLIDER: one panel at a time, art left, its lines right; arrows, swipe, side taps */
 GH.screen('story',{render(stage,args){
  const S=GH_STORIES[args[0]]||GH_STORIES.comet;let i=0;const N=S.panels.length;
  const F=GH.frame({id:'story',title:'STORY \u00b7 '+S.build.replace(/^BUILD \d+ \u00b7 /,''),right:'<span class="mono">TOLD BETWEEN BUILDS</span>',
   bar:'<span class="mono">SWIPE OR TAP THE ART EDGES TO STEP</span><div class="grow"></div><button class="b" id="skip" type="button"'+(GH.ret()?' style="display:none"':'')+'>SKIP STORY</button><button class="b pri" id="fin" type="button">NEXT PANEL \u25b8</button><span style="width:70px"></span>'});
  /* what comes after the last panel: back where the story was opened from, else the next story, else the library */
  const bi=GH.backInfo(),keys=Object.keys(GH_STORIES),nk=keys[keys.indexOf(S.slug||args[0])+1];
  const after=bi&&!/^#\/(deck|title)/.test(bi.h)?{label:bi.label,go:()=>GH.back()}:nk?{label:'NEXT STORY',go:()=>{location.hash='#/story/'+nk}}:{label:'ORIGIN STORIES',go:()=>{location.hash='#/stories'}};
  F.body.innerHTML='<div class="sl-left"><div class="art sl-art gh-brackets gh-screws"><img alt=""><button class="tz l" type="button" aria-label="Previous panel">\u2039</button><button class="tz r" type="button" aria-label="Next panel">\u203a</button><span class="tg"></span></div>'+
   '<div class="sl-nav"><button class="arrow" id="prev" type="button" aria-label="Previous">\u2039</button><div class="dots">'+S.panels.map(()=>'<i class="dot"></i>').join('')+'</div><button class="arrow" id="nextp" type="button" aria-label="Next">\u203a</button></div></div>'+
   '<div class="sl-right"><div class="hd"><h1>'+E(S.title)+'</h1><div class="row"><span class="chip">'+E(S.era)+'</span>'+(S.tag?'<span class="chip amb">'+E(S.tag)+'</span>':'')+'</div></div><div class="sl-txt gh-brackets" id="txt"></div></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);
  function fit(){const t=$('#txt');const u=GH.scroller(t);t.scrollTop=0;u.update();return parseFloat(getComputedStyle(t.querySelector('.ln')||t).fontSize)}
  function go(n){i=Math.max(0,Math.min(N-1,n));const P=S.panels[i];$('.sl-art img').src=P.img;$('.tg').textContent=(P.kind==='hab'?'HAB':'ARCHIVE')+' \u00b7 PANEL '+(i+1)+' OF '+N;
   $('#txt').innerHTML=P.beats.map(GH.line).join('');F.root.querySelectorAll('.dot').forEach((d,k)=>d.classList.toggle('on',k===i));
   $('#prev').classList.toggle('off',i===0);$('#nextp').classList.toggle('off',i===N-1);const fs=fit();
   $('#fin').textContent=i<N-1?'NEXT PANEL \u25b8':after.label+' \u25b8';if(i===N-1)GH.markSeen('story:'+(S.slug||args[0]));
   GH.hook('story',{i,N,fs,go,last:i===N-1,after:after.label,scrolls:$('#txt').classList.contains('scrollp'),overflow:$('#txt').classList.contains('scrollp')?0:$('#txt').scrollHeight-$('#txt').clientHeight})}
  $('#fin').onclick=()=>{if(i<N-1)go(i+1);else after.go()};$('#skip').onclick=()=>after.go();$('#prev').onclick=()=>go(i-1);$('#nextp').onclick=()=>go(i+1);$('.tz.l').onclick=()=>go(i-1);$('.tz.r').onclick=()=>go(i+1);
  GH.swipe($('.sl-art'),()=>go(i+1),()=>go(i-1));
  const key=e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)};addEventListener('keydown',key);
  document.fonts.ready.then(()=>go(i));go(0);return {leave(){removeEventListener('keydown',key)}};
 }});
})();
