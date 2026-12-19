/* Kit screens part 2: trade-off choice, light-delay hints, KAY holo panel, code blocks, typed code, ROCKET EQ calculator. */
(function(){
 const E=GH.esc;
 /* TRADE-OFF CHOICE with time and materials bars */
 GH.screen('tradeoff',{render(stage){
  const T=GH_TRADEOFF;let st=GH.state(),pick=null,done=null;
  const F=GH.frame({id:'tradeoff',title:'BUILD 01 \u00b7 '+T.title.toUpperCase(),
   bar:'<button class="b" id="rst" type="button">RESET BARS</button><div class="grow"></div><span class="mono" id="msg">PICK A DESIGN</span><button class="b pri" id="go" type="button" disabled>COMMIT DESIGN</button><span style="width:70px"></span>'});
  F.body.innerHTML='<div style="width:640px;flex:none;display:flex;flex-direction:column;gap:10px"><div class="art" style="width:640px;height:480px"><img src="assets/art/hab/art_hab_deck.jpg" alt="The hab deck"><span class="tg">HAB A \u00b7 SEAM 3</span></div>'+
   '<p class="lead">'+E(T.ask)+'</p><div id="ky">'+GH.kay(T.kay,'kay_neutral.jpg')+'</div></div><div class="t-right"><div id="bars" class="h-bars"></div><div class="opts" id="opts"></div></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);
  function render(){$('#bars').innerHTML=GH.bars(st,pick&&!done?{time:pick.time,mat:pick.mat}:null);
   $('#opts').innerHTML=T.options.map(o=>'<button class="opt'+(pick===o?' on':'')+(done&&done!==o?' dim':'')+'" type="button" data-k="'+o.k+'"'+(done?' disabled':'')+'><div class="oh"><span class="ok">'+o.k+'</span><b>'+E(o.name)+'</b><span class="chip">'+o.time+' SOLS</span><span class="chip">'+o.mat+' PANELS</span></div>'+
    '<p>'+E(o.what)+'</p><p class="rk '+o.sev+'">'+E(o.risk)+'</p><p class="lt">TRADE-OFF: '+E(o.later)+'</p></button>').join('');
   F.root.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{pick=T.options.find(o=>o.k===b.dataset.k);$('#go').disabled=false;GH.instr($('#msg'),'COSTS '+pick.time+' SOLS AND '+pick.mat+' PANELS: COMMIT IT',true);render()});
   GH.hook('tradeoff',{pick:pick&&pick.k,done:done&&done.k,st:Object.assign({},st),choose:k=>F.root.querySelector('.opt[data-k="'+k+'"]').click(),commit:()=>$('#go').click()})}
  $('#go').onclick=()=>{if(!pick||done)return;done=pick;st={time:st.time-pick.time,mat:st.mat-pick.mat};GH.saveState(st);$('#go').disabled=true;GH.instr($('#msg'),'DESIGN '+pick.k+' COMMITTED',false);$('#ky').innerHTML=GH.kay(T.after[pick.k],'kay_smirk.jpg');render()};
  GH.instr($('#msg'),'PICK A DESIGN',true);
  $('#rst').onclick=()=>{st={time:GH_BUDGET.time.now,mat:GH_BUDGET.mat.now};GH.saveState(st);pick=null;done=null;$('#go').disabled=true;GH.instr($('#msg'),'PICK A DESIGN',true);$('#ky').innerHTML=GH.kay(T.kay,'kay_neutral.jpg');render()};
  render();
 }});

 /* LIGHT-DELAY HINT COST: KAY is instant and free; Earth is right but costs light delay both ways */
 const C=299792.458,SOLMIN=1479.6;
 GH.screen('hint',{render(stage){
  const H=GH_HINTS;let st=GH.state(),km=H.distKm.now,used={};
  const F=GH.frame({id:'hint',title:'HELP \u00b7 WHAT A HINT COSTS',bar:'<span class="mono">KAY ANSWERS AT ONCE. EARTH IS RIGHT, BUT FAR AWAY.</span><div class="grow"></div><a class="b pri" href="#/deck">BACK TO DECK</a><span style="width:70px"></span>'});
  F.body.innerHTML='<div style="width:470px;flex:none;display:flex;flex-direction:column;gap:12px"><div class="pnl"><div class="eyebrow">THE QUESTION</div><p class="lead" style="margin-top:6px">'+E(H.q)+'</p></div>'+
   '<div class="pnl"><div class="eyebrow">LIGHT DELAY TODAY</div><svg viewBox="0 0 420 70" class="ldsv"><circle cx="30" cy="35" r="12" class="mars"/><circle class="earth" cy="35" r="10"/><line class="beam" x1="44" y1="35" y2="35"/><circle class="pulse" cy="35" r="4"/></svg>'+
   '<div class="reads"><span>distance</span><b id="dk"></b><span>one way</span><b id="d1"></b><span>a question and its answer</span><b id="d2"></b></div><input id="dist" class="rng" type="range" min="54" max="401" step="1" aria-label="Earth to Mars distance in millions of kilometres"><div class="mono">DRAG: CLOSEST 55 MILLION KM, FARTHEST 401 MILLION KM</div></div>'+
   '<div id="log"></div></div><div class="t-right"><div id="bars" class="h-bars"></div><div class="ladder" id="lad"></div></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);
  const oneWay=()=>km/C/60;
  function costOf(h){return h.light?h.time+2*oneWay()/SOLMIN:h.time}
  function render(){const o=oneWay();$('#bars').innerHTML=GH.bars(st);$('#dk').textContent=Math.round(km/1e6)+' million km';$('#d1').textContent=o.toFixed(1)+' min';$('#d2').textContent=(2*o).toFixed(1)+' min + relay wait';
   const x=44+(km-54.6e6)/(401e6-54.6e6)*350+20;const e=$('.earth');e.setAttribute('cx',Math.min(408,x));$('.beam').setAttribute('x2',Math.min(398,x-12));$('#dist').value=Math.round(km/1e6);
   $('#lad').innerHTML=H.ladder.map(h=>{const c=costOf(h);return '<div class="rung'+(used[h.id]?' used':'')+'"><div><span class="chip '+(h.who==='KAY'?'kay':h.who==='EARTH'?'amb':'')+'">'+h.who+'</span> <b>'+E(h.name)+'</b><div class="mono" style="margin-top:4px">'+E(h.speed)+' \u00b7 '+E(h.cost)+(c?' \u00b7 \u2212'+c.toFixed(2)+' SOLS':'')+'</div><small>'+E(h.rel)+'</small></div><button class="b'+(h.light?' pri':'')+'" type="button" data-h="'+h.id+'">ASK</button></div>'}).join('');
   F.root.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>ask(b.dataset.h));
   GH.hook('hint',{km,oneWayMin:o,st:Object.assign({},st),ask,setKm:v=>{km=v;render()},used:Object.keys(used)})}
  function ask(id){const h=H.ladder.find(x=>x.id===id);const c=costOf(h);used[id]=1;st={time:st.time-c,mat:st.mat-h.mat};GH.saveState(st);
   $('#log').innerHTML=(h.who==='KAY'?GH.kay(h.reply,'kay_smirk.jpg'):'<div class="pnl"><div class="eyebrow">'+E(h.who)+(h.light?' \u00b7 REPLY AFTER '+(2*oneWay()).toFixed(0)+' MIN PLUS THE RELAY PASS':'')+'</div><p class="lead" style="margin-top:6px">'+E(h.reply)+'</p></div>')+(h.flag?'<p class="mono warn" style="margin-top:8px">CHECK HER: '+E(h.flag)+'</p>':'');render()}
  $('#dist').oninput=e=>{km=+e.target.value*1e6;render()};render();
 }});

 /* KAY HOLO PANEL: states, the boot sequence with the prime self-check */
 GH.screen('kay',{render(stage){
  const K=GH_KAY;let state='glitch',bi=0,timer=null;
  const F=GH.frame({id:'kay',title:'KAY \u00b7 HOLO PANEL',bar:'<span class="mono">STATES</span><span id="sts"></span><div class="grow"></div><button class="b" id="rb" type="button">RESTART BOOT</button><button class="b pri" id="nx" type="button">NEXT LINE</button><span style="width:70px"></span>'});
  F.body.innerHTML='<div class="holo-p" id="hp"><img id="kimg" alt="KAY"><div class="scan"></div><div class="nm">KAY \u00b7 <span id="stn"></span></div></div>'+
   '<div style="flex:1;display:flex;flex-direction:column;gap:12px;min-width:0"><div class="pnl"><div class="eyebrow">BOOT LOG</div><pre class="bootlog" id="bl"></pre></div><div class="kaysay" id="say"></div><div class="mono">KAY\u2019S MEMORY IS PATCHY. HER REASONING IS NOT. CHECK HER NUMBERS.</div></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);
  $('#sts').innerHTML=Object.keys(K.states).map(k=>'<button class="chip kay" type="button" data-s="'+k+'" style="background:none;cursor:pointer;margin-right:6px;min-height:32px">'+k.toUpperCase()+'</button>').join('');
  function setS(s){state=s;$('#kimg').src='assets/art/kay/'+K.states[s];$('#stn').textContent=s.toUpperCase();$('#hp').classList.toggle('glitch',s==='glitch');$('#hp').classList.toggle('alarm',s==='alarmed');hk()}
  function typeLine(x){clearInterval(timer);const el=$('#say');let n=0;el.innerHTML='<b>KAY</b><span></span>';const sp=el.querySelector('span');timer=setInterval(()=>{n+=2;sp.textContent=x.slice(0,n);if(n>=x.length)clearInterval(timer)},18)}
  function step(){if(bi>=K.boot.length)bi=0;const b=K.boot[bi++];setS(b.s);typeLine(b.x);$('#bl').textContent=K.log.slice(0,Math.min(K.log.length,bi+1)).join('\n');hk()}
  function hk(){GH.hook('kay',{state,bi,setS,step,lines:K.boot.length})}
  F.root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>setS(b.dataset.s));
  $('#nx').onclick=step;$('#rb').onclick=()=>{bi=0;step()};step();
  return {leave(){clearInterval(timer)}};
 }});

 /* CODE BLOCKS: drag (or tap, then tap a slot) to build the airlock rule, then run every case */
 GH.screen('blocks',{render(stage){
  const B=GH_BLOCKS;let fill={},sel=null;
  const F=GH.frame({id:'blocks',title:'CODE \u00b7 '+B.title.toUpperCase(),bar:'<button class="b" id="clr" type="button">CLEAR</button><div class="grow"></div><span class="mono" id="res">FILL THE THREE SLOTS</span><button class="b pri" id="run" type="button">RUN ALL CASES</button><span style="width:70px"></span>'});
  F.body.innerHTML='<div style="width:560px;flex:none;display:flex;flex-direction:column;gap:12px"><p class="lead">'+E(B.ask)+'</p><div class="pnl"><div class="eyebrow">BLOCKS \u00b7 DRAG ONE INTO A SLOT, OR TAP IT THEN TAP A SLOT</div><div class="pal" id="pal"></div></div><div class="prog" id="prog"></div><div id="ky">'+GH.kay('Two things must be true before that door opens. Which two, and which word joins them?','kay_neutral.jpg')+'</div></div>'+
   '<div class="pnl" style="flex:1"><div class="eyebrow" style="margin-bottom:8px">TEST CASES \u00b7 EVERY COMBINATION</div><table class="tt" id="cases" style="width:100%"></table></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);
  const label=id=>(B.blocks.find(b=>b.id===id)||{}).t;
  function render(){
   $('#pal').innerHTML=B.blocks.map(b=>'<span class="blk '+b.kind+(sel===b.id?' sel':'')+'" data-b="'+b.id+'">'+E(b.t)+'</span>').join('');
   $('#prog').innerHTML=B.template.map(t=>B.slots.includes(t)?'<span class="slot'+(fill[t]?' full':'')+'" data-slot="'+t+'">'+(fill[t]?E(label(fill[t])):(t==='op'?'join':'condition'))+'</span>':'<span class="kw">'+E(t)+'</span>').join(' ');
   F.root.querySelectorAll('.blk').forEach(el=>{el.onclick=()=>{sel=sel===el.dataset.b?null:el.dataset.b;render()};el.onpointerdown=e=>drag(e,el)});
   F.root.querySelectorAll('.slot').forEach(el=>el.onclick=()=>{if(sel){put(el.dataset.slot,sel);sel=null}else{delete fill[el.dataset.slot]}render()});
   GH.hook('blocks',{fill:Object.assign({},fill),put:(s,b)=>{put(s,b);render()},run})}
  function put(slot,id){const b=B.blocks.find(x=>x.id===id);if(!b)return;if((slot==='op')!==(b.kind==='op'))return;fill[slot]=id}
  function drag(e,el){const g=el.cloneNode(true);g.classList.add('ghost');const r=stage.getBoundingClientRect(),k=r.width/1180;stage.appendChild(g);
   const mv=ev=>{g.style.left=((ev.clientX-r.left)/k-40)+'px';g.style.top=((ev.clientY-r.top)/k-20)+'px'};mv(e);
   const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);g.remove();const t=document.elementsFromPoint(ev.clientX,ev.clientY).find(x=>x.dataset&&x.dataset.slot);if(t){put(t.dataset.slot,el.dataset.b);render()}};
   addEventListener('pointermove',mv);addEventListener('pointerup',up)}
  const val={innerShut:c=>c.s,pEqual:c=>c.e,innerOpen:c=>!c.s,pHigh:c=>!c.e};
  function run(){const cases=[[0,0],[0,1],[1,0],[1,1]].map(([s,e])=>({s:!!s,e:!!e}));let pass=0;
   if(!(fill.cond1&&fill.op&&fill.cond2)){$('#res').textContent='FILL THE THREE SLOTS';return {pass:0,of:4}}
   const rows=cases.map(c=>{const a=val[fill.cond1](c),b=val[fill.cond2](c),got=fill.op==='and'?a&&b:a||b,want=c.s&&c.e,ok=got===want;if(ok)pass++;
    return '<tr class="'+(ok?'':'bad')+'"><td>'+(c.s?'shut':'open')+'</td><td>'+(c.e?'equal':'high')+'</td><td>'+(got?'OPENS':'locked')+'</td><td>'+(ok?'PASS':'FAIL')+'</td></tr>'});
   $('#cases').innerHTML='<tr><th>INNER DOOR</th><th>PRESSURE</th><th>YOUR RULE</th><th>CHECK</th></tr>'+rows.join('');
   $('#res').textContent=pass+' OF 4 CASES PASS';$('#res').className='mono'+(pass<4?' warn':'');
   $('#ky').innerHTML=GH.kay(pass===4?B.kay.pass:B.kay.fail,pass===4?'kay_smirk.jpg':'kay_neutral.jpg');return {pass,of:4}}
  $('#run').onclick=run;$('#clr').onclick=()=>{fill={};sel=null;render()};
  $('#cases').innerHTML='<tr><th>INNER DOOR</th><th>PRESSURE</th><th>YOUR RULE</th><th>CHECK</th></tr>'+['shut/equal','shut/high','open/equal','open/high'].map(x=>'<tr><td>'+x.split('/')[0]+'</td><td>'+x.split('/')[1]+'</td><td>?</td><td></td></tr>').join('');
  render();
 }});

 /* TYPED CODE: runs in a Web Worker against hidden checks. No server and no key in M1; hints from Earth are a stub. */
 GH.runHidden=function(src,fn,tests,tol){return new Promise(res=>{
  const code=src+'\n;onmessage=function(e){var out=[];for(var i=0;i<e.data.length;i++){try{var v='+fn+'.apply(null,e.data[i]);out.push(typeof v==="number"?v:NaN)}catch(x){out.push("ERR "+x.message)}}postMessage(out)}';
  let w;try{w=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})))}catch(e){res({pass:0,of:tests.length,err:'could not start the checker'});return}
  const t=setTimeout(()=>{w.terminate();res({pass:0,of:tests.length,err:'took too long (a loop that never ends?)'})},1500);
  w.onerror=e=>{clearTimeout(t);w.terminate();e.preventDefault&&e.preventDefault();res({pass:0,of:tests.length,err:'does not run: '+(e.message||'syntax error')})};
  w.onmessage=e=>{clearTimeout(t);w.terminate();const out=e.data;let pass=0,err=null;out.forEach((v,i)=>{if(typeof v==='string'){err=err||v}else if(Math.abs(v-tests[i].want)<=tol)pass++});res({pass,of:tests.length,err})};
  w.postMessage(tests.map(x=>x.args))})};
 GH.screen('typed',{render(stage){
  const T=GH_TYPED;
  const F=GH.frame({id:'typed',title:'CODE \u00b7 '+T.title.toUpperCase(),bar:'<button class="b" id="rs" type="button">START OVER</button><button class="b" id="hn" type="button">ASK EARTH FOR A HINT</button><div class="grow"></div><span class="mono" id="res"></span><button class="b pri" id="run" type="button">RUN HIDDEN CHECKS</button><span style="width:70px"></span>'});
  F.body.innerHTML='<div style="flex:1;display:flex;flex-direction:column;gap:10px;min-width:0"><p class="lead">'+E(T.ask)+'</p><textarea id="src" class="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your code"></textarea></div>'+
   '<div style="width:420px;flex:none;display:flex;flex-direction:column;gap:12px"><div class="pnl"><div class="eyebrow">HIDDEN CHECKS</div><div class="checks" id="ck">'+T.tests.map(()=>'<i></i>').join('')+'</div><p class="mono" id="er" style="margin-top:8px"></p></div>'+GH.kay(T.kay,'kay_neutral.jpg')+'<div id="hint"></div><span class="stub">STUB: EARTH HINTS NEED THE SERVER FUNCTION (LATER MILESTONE)</span></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);$('#src').value=T.starter;
  async function run(){$('#res').textContent='CHECKING\u2026';const r=await GH.runHidden($('#src').value,T.fn,T.tests,T.tol);
   $('#res').textContent=r.pass+' OF '+r.of+' CHECKS PASS';$('#res').className='mono'+(r.pass<r.of?' warn':'');$('#er').textContent=r.err?'ERROR: '+r.err:'';
   F.root.querySelectorAll('#ck i').forEach((x,k)=>x.className=k<r.pass?'ok':'');GH.hooks_typed.last=r;return r}
  GH.hooks_typed=GH.hook('typed',{run,set:v=>{$('#src').value=v},last:null});
  $('#run').onclick=run;$('#rs').onclick=()=>{$('#src').value=T.starter};
  $('#hn').onclick=()=>{$('#hint').innerHTML='<div class="pnl"><div class="eyebrow">EARTH \u00b7 LIGHT DELAY</div><p class="lead" style="margin-top:6px">Your question would take about 11 minutes each way, plus the next relay pass. In this demo no message is sent.</p></div>'};
 }});

 /* ROCKET EQ CALCULATOR: given values in, delta-v out; ln is handed over as a given value */
 GH.screen('calc',{render(stage){
  const K=GH_CALC;let ve=K.ve[0],dry=K.dry,pay=K.pay,prop=K.prop;
  const F=GH.frame({id:'calc',title:'TOOL \u00b7 ROCKET EQ CALCULATOR',bar:'<button class="b" data-tool="rocket" type="button">ROCKET EQ: WHAT IS IT?</button><button class="b" data-tool="ln" type="button">LN: WHAT IS IT?</button><div class="grow"></div><a class="b pri" href="#/deck">BACK TO DECK</a><span style="width:70px"></span>'});
  const step=(k,l,u)=>'<div class="stepr"><span class="eyebrow">'+l+'</span><button class="b" data-k="'+k+'" data-d="-1" type="button" aria-label="less">\u2212</button><b id="v_'+k+'"></b><span class="mono">'+u+'</span><button class="b" data-k="'+k+'" data-d="1" type="button" aria-label="more">+</button></div>';
  F.body.innerHTML='<div style="width:520px;flex:none;display:flex;flex-direction:column;gap:12px"><div class="pnl"><div class="eyebrow">ENGINE: EXHAUST SPEED v\u2091</div><div class="row" id="ves" style="margin-top:8px"></div></div>'+
   '<div class="pnl" style="display:flex;flex-direction:column;gap:8px">'+step('dry','DRY MASS','t')+step('pay','PAYLOAD','t')+step('prop','PROPELLANT','t')+'</div>'+GH.kay('I hand you the logarithm as a given value. Your job is the mass budget. Every tonne up top costs tonnes of propellant.','kay_neutral.jpg')+'</div>'+
   '<div class="pnl" style="flex:1;display:flex;flex-direction:column;gap:14px"><div class="dc-eq" id="ceq"></div><div class="reads" id="cr"></div><div><div class="eyebrow" style="margin-bottom:6px" id="tgl"></div><div class="dvbar"><div class="fl" id="dvf"></div><i id="dvt"></i></div></div><p class="lead" id="verdict"></p></div>';
  stage.appendChild(F.root);const $=s=>F.root.querySelector(s);
  katex.render('\\Delta v=v_e\\,\\ln\\dfrac{m_0}{m_f}',$('#ceq'),{displayMode:true});
  F.root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>PW_SCX.mathTool(b.dataset.tool));
  $('#ves').innerHTML=K.ve.map(v=>'<button class="b" type="button" data-ve="'+v.k+'">'+E(v.t)+' \u00b7 '+v.v+'</button>').join('');
  F.root.querySelectorAll('[data-ve]').forEach(b=>b.onclick=()=>{ve=K.ve.find(v=>v.k===b.dataset.ve);upd()});
  F.root.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,d=+b.dataset.d;if(k==='dry')dry=Math.max(1,dry+d);if(k==='pay')pay=Math.max(0,pay+d);if(k==='prop')prop=Math.max(0,prop+d);upd()});
  function calc(){const m0=dry+pay+prop,mf=dry+pay,r=m0/mf,l=Math.log(r),dv=ve.v*l,need=mf*(Math.exp(K.target.v/ve.v)-1);return {m0,mf,r,l,dv,need}}
  function upd(){const c=calc();['dry','pay','prop'].forEach(k=>$('#v_'+k).textContent={dry,pay,prop}[k]);F.root.querySelectorAll('[data-ve]').forEach(b=>b.classList.toggle('on',b.dataset.ve===ve.k));
   $('#cr').innerHTML='<span>full mass m\u2080</span><b>'+c.m0+' t</b><span>empty mass m_f</span><b>'+c.mf+' t</b><span>mass ratio</span><b>'+c.r.toFixed(2)+'</b><span>ln of ratio (given)</span><b>'+c.l.toFixed(3)+'</b><span>delta-v</span><b class="'+(c.dv<K.target.v?'warn':'')+'">'+c.dv.toFixed(2)+' km/s</b><span>propellant to reach target</span><b>'+c.need.toFixed(1)+' t</b>';
   $('#tgl').textContent='TARGET: '+K.target.t.toUpperCase()+' \u2248 '+K.target.v+' KM/S';$('#dvf').style.width=Math.min(100,c.dv/6*100)+'%';$('#dvf').className='fl'+(c.dv<K.target.v?' short':'');$('#dvt').style.left=(K.target.v/6*100)+'%';
   $('#verdict').textContent=c.dv>=K.target.v?'Reaches orbit with '+(c.dv-K.target.v).toFixed(2)+' km/s to spare.':'Short by '+(K.target.v-c.dv).toFixed(2)+' km/s. Add '+(c.need-prop).toFixed(1)+' t of propellant, or cut mass.';
   GH.hook('calc',Object.assign(calc(),{set(o){if(o.dry!=null)dry=o.dry;if(o.pay!=null)pay=o.pay;if(o.prop!=null)prop=o.prop;if(o.ve)ve=K.ve.find(v=>v.k===o.ve);upd()}}))}
  upd();
 }});
})();
