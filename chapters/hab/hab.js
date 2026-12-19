/* GET HOME · THE HAB CHAPTER player (M3). Plays chapters/hab/builds.js: route #/hab/<build 1-2>/<stage 1-n>.
   Each stage kind has one renderer below. Branches save to localStorage gh.hab and always reconverge; nothing locks the player out.
   Test hook: GH_HOOKS.hab = {b, s, n, kind, done, state, next(), back(), do:{...stage actions}}. */
(function(){
 const E=GH.esc,KEY='gh.hab',C=299792.458,SOLMIN=1479.6;
 const LAB={time:'SOLS ELAPSED',mat:'PARTS'};
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
 const store=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
 const fmt=v=>Number(v).toLocaleString('en-US');

 /* the fan sim shared with the hysteresis drawing card. mode 1: one threshold; mode 2: two thresholds with memory */
 window.GH_FANSIM=function(on,off,mode){const F=GH_HAB.fan;let c=F.start,fan=false,sw=0,mx=c;const t=[],rd=[],fa=[];
  for(let s=0;s<F.secs;s++){const n=F.noise*(0.55*Math.sin(2.1*s)+0.45*Math.sin(0.9*s+1.3)),r=c+n;
   const nf=mode===1?r>on:(r>on?true:(r<off?false:fan));if(nf!==fan){sw++;fan=nf}
   if(s%3===0){t.push(s);rd.push(r);fa.push(fan)}c+=fan?-F.down:F.up;if(c>mx)mx=c}
  return {t,rd,fan:fa,sw,max:mx}};

 GH.screen('hab',{render(stage,args){
  const H=GH_HAB,bn=Math.max(1,Math.min(H.builds.length,parseInt(args[0])||1)),B=H.builds[bn-1],N=B.stages.length,sn=Math.max(1,Math.min(N,parseInt(args[1])||1)),S=B.stages[sn-1];
  const all=load(),st=all['b'+bn]=all['b'+bn]||{};const save=()=>store(all);
  let done=false;const A={};const timers=[];
  const dots='<span class="idots">'+B.stages.map((x,i)=>'<i class="'+(i<sn?'on':'')+'"></i>').join('')+'</span><span class="mono" style="margin-right:12px">'+sn+' OF '+N+'</span>';
  const F=GH.frame({id:'hab',kicker:B.kicker,title:S.title.toUpperCase(),right:dots,
   bar:'<a class="b q" id="bk" href="'+backHref()+'">\u25c2 BACK</a><span class="mono" id="prompt"></span><div class="grow"></div><button class="b pri" id="next" type="button" disabled>'+(sn===N?(S.next?S.next.label+' \u25b8':'DONE'):'NEXT \u25b8')+'</button><span style="width:70px"></span>'});
  F.root.classList.add('hab-scr');F.root.dataset.kind=S.kind;stage.appendChild(F.root);
  if(GH.lamps){
   GH.lamps.setDelay(bn===1?12:13);
   if(bn===1&&sn<=6&&!st.passed){
    if(S.alarm){GH.lamps.setWarn(true);if(GH.audio)GH.audio.sfx('alarm',{loop:true,vol:.38})}
    else{GH.lamps.setWarn(true,true)}
   } else if(bn===1&&sn>=7&&st.passed){GH.lamps.setWarn(false)}
   if(S.momMsg){GH.lamps.setMessage(true,'MOM')}
   else if(S.dadNote){GH.lamps.setMessage(true,'DAD SAYS');if(GH.fileNotes)GH.fileNotes([S.dadNote],true)}
   else if(S.alarm){GH.lamps.setMessage(true,'HAB')}
   else{GH.lamps.setMessage(false)}
  }
  const $=s=>F.root.querySelector(s),$$=s=>[...F.root.querySelectorAll(s)];
  function backHref(){if(sn>1)return '#/hab/'+bn+'/'+(sn-1);if(bn===2)return '#/yi/3';if(bn>1)return '#/hab/'+(bn-1)+'/'+H.builds[bn-2].stages.length;return '#/intro/10'}
  function nextHref(){if(sn<N)return '#/hab/'+bn+'/'+(sn+1);return S.next?S.next.href:'#/deck'}
  $('#next').onclick=()=>{if(!done)return;location.hash=nextHref()};
  function prompt(x,passive){GH.instr($('#prompt'),x,!passive)}
  function ok(p){done=true;$('#next').disabled=false;prompt(p||'',true);hk()}
  /* shared pieces */
  /* art: big=true sizes it to the display area (landscape fills the 640 px column, portrait 560 px tall); source art is 1152-1280 px, so nothing is upscaled past its pixels */
  const art=(a,big)=>{if(!a)return '';if(big){const cap=big==='q'?400:big==='s'?200:big==='t'?300:560,k=Math.min(a.h>a.w?cap/a.h:640/a.w,cap/a.h);a=Object.assign({},a,{w:Math.round(a.w*k),h:Math.round(a.h*k)})}return '<div class="art h-art'+(big?' big':'')+'" style="width:'+a.w+'px;height:'+a.h+'px"><img src="'+a.src+'" alt=""><span class="tg">'+E(a.tag||'')+'</span></div>'};
  const bars=pv=>'<div class="h-bars" id="hbars">'+GH.bars(GH.state(),pv||null,LAB)+'</div>';
  /* the dialogue panel scrolls inside itself (MORE cue at the bottom) and sticks to the newest line */
  function addLines(arr){const L=$('#hl');if(!L)return;arr.forEach(b=>L.insertAdjacentHTML('beforeend',GH.line(b)));fit()}
  function fit(){const L=$('#hl');if(!L)return;GH.scroller(L).toEnd()}
  function layout(leftHTML,rightHTML,o){o=o||{};const L='<div class="h-lines" id="hl"></div>';
   F.body.innerHTML=o.linesLeft?'<div class="h-left'+(o.wide?' wide':'')+'">'+leftHTML+L+'</div><div class="h-right">'+(o.bars?bars():'')+(rightHTML||'')+'</div>'
    :'<div class="h-left'+(o.wide?' wide':'')+'">'+leftHTML+'</div><div class="h-right">'+(o.bars?bars():'')+(o.rtop||'')+L+(rightHTML||'')+'</div>'}
  function chips(id,opts,cur,label){return '<div class="h-chips" id="'+id+'">'+(label?'<div class="eyebrow">'+E(label)+'</div>':'')+opts.map(o=>'<button class="chipbtn'+(String(cur)===String(o.k)?' on':'')+(cur==null?' nextact':'')+'" type="button" data-k="'+E(String(o.k))+'"'+(cur!=null?' disabled':'')+'>'+E(o.x)+'</button>').join('')+'</div>'}
  function hk(){GH.hook('hab',{b:bn,s:sn,n:N,kind:S.kind,id:S.id,done,get state(){return JSON.parse(JSON.stringify(st))},get budget(){return GH.state()},next:()=>$('#next').click(),back:()=>{location.hash=backHref()},do:A,
   get overflow(){const L=$('#hl');return L&&!L.classList.contains('scrollp')?L.scrollHeight-L.clientHeight:0},get scrolls(){const L=$('#hl');return !!(L&&L.classList.contains('scrollp'))}})}

  const K={};
  /* TALK: lines, then a Socratic multiple choice with KAY. Every answer is logged and the story goes on. */
  K.talk=()=>{const Q=S.ask;layout(art(S.art,'q')+'<div id="qa" class="h-qa"></div>','');addLines(S.lines);
   const draw=()=>{$('#qa').innerHTML='<p class="h-q">'+E(Q.q)+'</p>'+chips('ch',Q.opts,st[Q.save]);$$('#ch [data-k]').forEach(b=>b.onclick=()=>A.pick(b.dataset.k))};
   A.pick=k=>{if(st[Q.save]!=null)return;const o=Q.opts.find(x=>String(x.k)===String(k));st[Q.save]=o.k;save();draw();addLines([{t:'a',x:o.x},{t:'k',x:o.r}].concat(Q.after?[{t:'k',x:Q.after}]:[]));ok()};
   draw();if(st[Q.save]!=null){const o=Q.opts.find(x=>String(x.k)===String(st[Q.save]));addLines([{t:'a',x:o.x},{t:'k',x:o.r}]);ok()}else prompt('PICK AN ANSWER')};

  /* THE CUT: why the wall splits along its length. Answer first, then cut the hab both ways. */
  K.cut=()=>{const Q=S.ask,X=S.cut;const cuts=st.cuts||{};
   layout(art(Object.assign({},S.art,{w:430,h:242}))+'<div class="pnl h-cut"><svg viewBox="0 0 480 190" class="cutsv" id="csv" aria-label="The hab as a cylinder. Drag a knife line along it or around it."><g class="hb" id="hb"><rect class="cyl" x="70" y="45" width="340" height="100" rx="50"/><g id="ha"></g></g><g id="knife"></g><text class="lbl" x="240" y="180" text-anchor="middle">DRAG A KNIFE LINE ALONG OR AROUND, OR USE THE BUTTONS</text></svg>'+
    '<div class="row"><button class="b" id="c-along" type="button">'+X.along.name+'</button><button class="b" id="c-around" type="button">'+X.around.name+'</button><div class="grow"></div><span class="mono" id="cn"></span></div><div class="cutread" id="cr"></div></div>',
    '<div id="qa"></div><div id="tl"></div>');
   addLines(S.lines);
   const drawQ=()=>{$('#qa').innerHTML='<p class="h-q">'+E(Q.q)+'</p>'+chips('ch',Q.opts,st[Q.save]);$$('#ch [data-k]').forEach(b=>b.onclick=()=>A.pick(b.dataset.k))};
   A.pick=k=>{if(st[Q.save]!=null)return;const o=Q.opts.find(x=>String(x.k)===String(k));st[Q.save]=o.k;save();drawQ();addLines([{t:'a',x:o.x},{t:'k',x:o.r}]);check()};
   function show(dir){const D=X[dir];$('#knife').innerHTML=dir==='along'?'<line class="kn" x1="56" y1="95" x2="424" y2="95"/>':'<line class="kn" x1="240" y1="30" x2="240" y2="160"/>';
    $('#ha').innerHTML=dir==='along'?'<g class="arr">'+[120,180,240,300,360].map(x=>'<line x1="'+x+'" y1="92" x2="'+x+'" y2="62"/>').join('')+'</g><g class="hold"><line x1="78" y1="62" x2="78" y2="92"/><line x1="402" y1="62" x2="402" y2="92"/></g>':
     '<g class="arr">'+[65,80,95,110,125].map(y=>'<line x1="242" y1="'+y+'" x2="272" y2="'+y+'"/>').join('')+'</g><g class="hold"><line x1="300" y1="47" x2="270" y2="47"/><line x1="300" y1="143" x2="270" y2="143"/></g>';
    $('#hb').setAttribute('class','hb '+dir);
    const sg=s=>E(s).replace(/\u03c3([ha])/g,'\u03c3<sub>$1</sub>');const sp=s=>{const i=s.indexOf(': ');return i>0?'<span class="cut-eq">'+sg(s.slice(i+2))+'</span><span class="cut-pr">'+sg(s.slice(0,i))+'</span>':sg(s)};$('#cr').innerHTML='<div class="reads"><span>air pushes</span><b>'+sp(D.push)+'</b><span>wall holds</span><b>'+sp(D.hold)+'</b><span>so</span><b class="eqb">'+sg(D.res)+'</b><span class="gk">at 88 kPa, 2 m, 3 mm</span><b>'+E(D.val)+'</b></div>'}
   A.cut=dir=>{cuts[dir]=1;st.cuts=cuts;save();show(dir);$('#cn').textContent=Object.keys(cuts).length+' OF 2 CUTS';check()};
   function check(){if(st[Q.save]!=null&&cuts.along&&cuts.around&&!done){addLines([{t:'k',x:X.done},{t:'k',x:X.kay}]);
     $('#tl').innerHTML='<button class="b pri h-tool" id="tool" type="button">OPEN THE HOOP STRESS POP-UP</button>';$('#tool').onclick=()=>A.tool();ok()}
    else if(!done)prompt(st[Q.save]==null?'ANSWER FIRST, THEN CUT':'CUT IT BOTH WAYS')}
   A.tool=()=>{st.tool=1;save();PW_SCX.mathTool(X.tool);hk()};
   $('#c-along').onclick=()=>A.cut('along');$('#c-around').onclick=()=>A.cut('around');
   const sv=$('#csv');let p0=null;sv.addEventListener('pointerdown',e=>{p0=[e.clientX,e.clientY]});
   sv.addEventListener('pointerup',e=>{if(!p0)return;const dx=e.clientX-p0[0],dy=e.clientY-p0[1];p0=null;if(Math.hypot(dx,dy)<40)return;A.cut(Math.abs(dx)>Math.abs(dy)?'along':'around')});
   drawQ();if(cuts.along)show('along');if(cuts.around)show('around');$('#cn').textContent=Object.keys(cuts).length+' OF 2 CUTS';
   if(st[Q.save]!=null){const o=Q.opts.find(x=>String(x.k)===String(st[Q.save]));addLines([{t:'a',x:o.x},{t:'k',x:o.r}])}check()};

  /* FERMI (v07.1): full-width BALLPARK · NO CALCULATOR, big prominent art, compact bright numeric buttons, dedicated formula lines in THE CHECK */
  K.fermi=()=>{const X=S.fermi;
   const ar=S.art?Object.assign({},S.art,S.art.h>S.art.w?{w:250,h:333}:{w:316,h:237}):null;
   const artHTML=ar?'<div class="art h-art fermi-art" style="width:'+ar.w+'px;height:'+ar.h+'px"><img src="'+ar.src+'" alt=""><span class="tg">'+E(ar.tag||'')+'</span></div>':'';
   layout('<div class="pnl fermi-q"><div class="eyebrow">BALLPARK \u00b7 NO CALCULATOR</div><p class="h-q" style="margin-top:4px">'+GH.units(E(X.q))+'</p></div>'+
    '<div class="fermi-mid">'+artHTML+'<div class="fermi-side"><div class="fopts compact" id="fo"></div><div id="tl"></div></div></div>'+
    '<div class="pnl fwork" id="fw"></div>','');
   addLines(S.lines);
   const near=v=>Math.abs(Math.log10(v/X.answer))<0.5;
   const workLine=w=>typeof w==='object'&&w.f?'<div class="fml">'+GH.units(E(w.f))+'</div>':'<p class="fl">'+GH.units(E(w))+'</p>';
   const draw=()=>{const g=st.fermi;$('#fo').innerHTML=X.opts.map(v=>'<button class="fopt'+(g===v?' on':'')+(g!=null&&near(v)?' right':'')+'" type="button" data-v="'+v+'"'+(g!=null?' disabled':'')+'>~ '+fmt(v)+' '+E(X.unit)+'</button>').join('');
    $$('#fo [data-v]').forEach(b=>b.onclick=()=>A.guess(+b.dataset.v));
    $('#fw').innerHTML=g==null?'<span class="mono">LOCK IN A GUESS. THEN WE CHECK.</span>':'<div class="eyebrow">THE CHECK</div>'+X.work.map(workLine).join('');
    if(g!=null&&X.tool){$('#tl').innerHTML='<button class="b pri h-tool" id="tool" type="button">COUNT THE ATOMS: OPEN POP-UP</button>';$('#tool').onclick=()=>A.tool()}};
   A.guess=v=>{if(st.fermi!=null)return;st.fermi=v;save();draw();addLines([{t:'a',x:'About '+fmt(v)+' '+X.unit+'.'},{t:'k',x:near(v)?X.right:X.wrong}]);ok()};
   A.tool=()=>{st.tool=1;save();PW_SCX.mathTool(X.tool);hk()};
   draw();if(st.fermi!=null){addLines([{t:'k',x:near(st.fermi)?X.right:X.wrong}]);ok()}else prompt('PICK A BALLPARK')};

  /* SEQUENCE: the airlock cycle as five program steps, reordered, then run. Then the AND interlock. */
  K.sequence=()=>{const X=S.seq;let order=(st.order||X.start).slice(),running=false;
   const relayArt=S.art?'<div class="art h-art airlock-art"><img src="'+S.art.src+'" alt="" style="object-fit:cover"><span class="tg">'+E(S.art.tag||'')+'</span></div>':'';
   layout('<div class="pnl"><div class="eyebrow">PROGRAM \u00b7 AIRLOCK CYCLE \u00b7 MOVE STEPS WITH \u25b2 \u25bc</div><div class="prog5" id="pg"></div><div class="row" style="margin-top:8px"><button class="b pri" id="run" type="button">RUN IT</button><span class="mono" id="rr"></span></div></div><div id="il"></div>',
    '',{wide:true,rtop:relayArt+'<svg viewBox="0 0 470 170" class="alsv" id="al" aria-label="Airlock: hab, inner door, chamber, outer door, Mars"><rect class="hab" x="4" y="30" width="120" height="110"/><text x="64" y="24" text-anchor="middle">HAB</text><rect class="ch" id="ach" x="140" y="30" width="190" height="110"/><text x="235" y="24" text-anchor="middle">AIRLOCK</text><text x="410" y="24" text-anchor="middle">MARS</text><rect class="dr" id="din" x="124" y="30" width="16" height="110"/><rect class="dr" id="dout" x="330" y="30" width="16" height="110"/><circle class="av" id="av" cx="64" cy="100" r="12"/><text id="apr" x="235" y="160" text-anchor="middle">88 kPa</text></svg>'});
   addLines(S.lines);
   const card=id=>X.cards.find(c=>c.id===id);
   function draw(){$('#pg').innerHTML=order.map((id,i)=>{const c=card(id);return '<div class="srow" data-i="'+i+'"><span class="n">'+(i+1)+'</span><div class="sx"><code>'+E(c.x)+'</code><small>'+E(c.p)+'</small></div><button class="b mv" type="button" data-up="'+i+'" aria-label="Move up"'+(i===0?' disabled':'')+'>\u25b2</button><button class="b mv" type="button" data-dn="'+i+'" aria-label="Move down"'+(i===order.length-1?' disabled':'')+'>\u25bc</button></div>'}).join('');
    $$('[data-up]').forEach(b=>b.onclick=()=>A.move(+b.dataset.up,-1));$$('[data-dn]').forEach(b=>b.onclick=()=>A.move(+b.dataset.dn,1));hk()}
   A.move=(i,d)=>{const j=i+d;if(j<0||j>=order.length||running)return;[order[i],order[j]]=[order[j],order[i]];st.order=order.slice();save();draw()};
   A.setOrder=a=>{order=a.slice();st.order=order.slice();save();draw()};
   A.order=()=>order.slice();
   function result(){const did={};for(let i=0;i<order.length;i++){const id=order[i];if(id!==X.order[i]){const c=card(id);return {ok:false,at:i,msg:(id==='open'&&!did.seal&&c.early0)?c.early0:c.early}}did[id]=1}return {ok:true}}
   function vis(n){const s={inner:false,p:88,outer:false,av:64};for(let i=0;i<n;i++){const id=order[i];if(id==='seal')s.inner=true;if(id==='pump')s.p=s.inner?0.6:88;if(id==='open')s.outer=true;if(id==='out')s.av=s.outer?410:300}
    $('#din').setAttribute('class','dr'+(s.inner?' shut':''));$('#dout').setAttribute('class','dr'+(s.outer?' open':' shut'));$('#ach').style.fillOpacity=(0.1+0.5*s.p/88).toFixed(2);$('#apr').textContent=(s.p<1?'under 1':'88')+' kPa';$('#av').setAttribute('cx',s.av)}
   A.run=()=>{if(running)return null;const r=result();st.runs=(st.runs||0)+1;running=true;$$('.srow').forEach(x=>x.classList.remove('bad','good'));const upto=r.ok?order.length:r.at+1;let k=0;
    const tick=()=>{k++;vis(k);const row=$('.srow[data-i="'+(k-1)+'"]');if(row)row.classList.add(!r.ok&&k===upto?'bad':'good');
     if(k<upto){timers.push(setTimeout(tick,260))}else{running=false;finish(r)}};tick();return r};
   function finish(r){st.seqOk=st.seqOk||r.ok;save();$('#rr').textContent=r.ok?'CYCLE COMPLETE':'STOPPED AT STEP '+(r.at+1);$('#rr').className='mono'+(r.ok?'':' warn');
    addLines(r.ok?[{t:'k',x:X.pass}]:[{t:'s',x:r.msg},{t:'k',x:'Fix the order and run it again.'}]);if(r.ok){inter();if(st.lock!=='AND')prompt(X.interlock.prompt)}hk()}
   function inter(){const I=X.interlock;$('#il').innerHTML='<div class="pnl"><div class="eyebrow">THE INTERLOCK</div><p class="h-q" style="margin-top:6px">'+E(I.q)+'</p><div class="row" id="ilb">'+I.opts.map(o=>'<button class="b'+(st.lock===o.k?' on':'')+'" type="button" data-l="'+o.k+'">'+o.k+'</button>').join('')+
     '<div class="grow"></div>'+(st.lock==='AND'?'<span class="chip st-green">INTERLOCK VERIFIED</span><a class="b pri" href="#/draw/'+I.draw+'" id="seeit">SEE IT WORK \u25b8</a>':'')+'</div></div>';$$('[data-l]').forEach(b=>b.onclick=()=>A.lock(b.dataset.l))}
   A.lock=k=>{const I=X.interlock,o=I.opts.find(x=>x.k===k);if(!st.seqOk)return;if(st.lock==='AND')return;if(k==='AND'){st.lock='AND';save()}addLines([{t:'k',x:o.r}]);inter();if(k==='AND')ok('SEE IT WORK OPENS THE DRAWING CARD')};
   $('#run').onclick=()=>A.run();draw();vis(0);
   if(st.seqOk){vis(order.length);inter();if(st.lock==='AND')ok();else prompt(X.interlock.prompt)}else prompt('PUT THE FIVE STEPS IN ORDER, THEN RUN')};

  /* HINT LADDER with the light-delay cost (same rules as the kit screen) */
  K.hints=()=>{const HD=S.hints==='b1'?GH_HINTS:H.hints[S.hints];const used=st.used=st.used||{};let km=GH_HINTS.distKm.now;
   layout('<div class="pnl"><div class="eyebrow">THE QUESTION</div><p class="h-q" style="margin-top:6px">'+E(HD.q)+'</p></div><div class="ladder h-lad" id="lad"></div><div id="log"></div>',
    '<div id="pk"></div>',{wide:true,bars:true,rtop:'<div class="pnl"><div class="eyebrow">LIGHT DELAY TODAY</div><svg viewBox="0 0 420 70" class="ldsv"><circle cx="30" cy="35" r="12" class="mars"/><circle class="earth" cy="35" r="10"/><line class="beam" x1="44" y1="35" y2="35"/><circle class="pulse" cy="35" r="4"/></svg><div class="reads"><span>one way</span><b id="d1"></b><span>question and answer</span><b id="d2"></b></div></div>'});
   addLines(S.lines);
   const oneWay=()=>km/C/60,costOf=h=>h.light?h.time+2*oneWay()/SOLMIN:h.time;
   function draw(){const o=oneWay();$('#d1').textContent=o.toFixed(1)+' min';$('#d2').textContent=(2*o).toFixed(1)+' min + relay wait';const x=Math.min(408,44+(km-54.6e6)/(401e6-54.6e6)*350+20);$('.earth').setAttribute('cx',x);$('.beam').setAttribute('x2',Math.min(398,x-12));
    $('#lad').innerHTML=HD.ladder.map(h=>{const c=costOf(h);return '<div class="rung'+(used[h.id]?' used':'')+'"><div><span class="chip '+(h.who==='KAY'?'kay':h.who==='EARTH'?'amb':'')+'">'+h.who+'</span> <b>'+E(h.name)+'</b><div class="mono" style="margin-top:3px">'+E(h.speed)+' \u00b7 '+E(h.cost)+(c?' \u00b7 +'+c.toFixed(2)+' SOLS':'')+' \u00b7 '+E(h.rel)+'</div></div><button class="b'+(h.light?' pri':'')+'" type="button" data-h="'+h.id+'"'+(used[h.id]?' disabled':'')+'>'+(used[h.id]?'ASKED':'ASK')+'</button></div>'}).join('');
    $$('[data-h]').forEach(b=>b.onclick=()=>A.ask(b.dataset.h));$('#hbars').innerHTML=GH.bars(GH.state(),null,LAB);hk()}
   A.ask=id=>{const h=HD.ladder.find(x=>x.id===id);if(!h||used[id])return;const c=costOf(h);used[id]=1;save();const b=GH.state();GH.saveState({time:b.time+c,mat:b.mat-h.mat});
    $('#log').innerHTML=(h.who==='KAY'?GH.kay(h.reply,'kay_smirk.jpg'):'<div class="pnl"><div class="eyebrow">'+E(h.who)+(h.light?' \u00b7 REPLY AFTER '+(2*oneWay()).toFixed(0)+' MIN PLUS THE RELAY PASS':'')+'</div><p class="lead" style="margin-top:4px">'+E(h.reply)+'</p></div>')+(h.flag?'<p class="mono warn" style="margin-top:6px">CHECK HER: '+E(h.flag)+'</p>':'');draw();if(!S.pick&&!done)ok()};
   A.setKm=v=>{km=v;draw()};
   const P=S.pick;
   function drawPick(){if(!P)return;$('#pk').innerHTML='<p class="h-q">'+E(P.q)+'</p>'+chips('pc',P.opts,st[P.save]);$$('#pc [data-k]').forEach(b=>b.onclick=()=>A.pick(b.dataset.k))}
   A.pick=k=>{if(!P||st[P.save]!=null)return;st[P.save]=+k;save();drawPick();addLines([{t:'a',x:k+' MPa on the sheet.'},{t:'k',x:+k===276?'276. The coupon agrees with Earth. Good.':'310. Bold. The stress test will tell us if I was right.'}]);ok()};
   draw();drawPick();
   if(P){if(st[P.save]!=null)ok();else prompt('ASK FOR HELP IF YOU WANT, THEN PICK A NUMBER')}else ok('HELP IS OPTIONAL')};

  /* TRADE-OFF (v07.1): left column keeps art prominent + KAY + COMMIT unclipped; Risk Card pops up cleanly after commit/backup! */
  K.trade=()=>{const T=S.trade;let pick=st[T.save]?T.options.find(o=>o.k===st[T.save]):null;
   let step=pick||!T.paced?T.options.length:0; // 0,1,2 = one-at-a-time; 3 = compare all
   layout(art(S.art,'t')+'<div id="ky">'+GH.kay(pick?T.after[pick.k]:(T.paced?'Let\u2019s walk through each option one at a time, then compare them side by side.':'Pick one, then commit. You can change your mind; the bars give the cost back.'),'kay_neutral.jpg')+'</div><div class="row trade-act"><button class="b pri" id="cm" type="button" disabled>COMMIT DESIGN</button><button class="b" id="vrk" type="button" style="display:none">VIEW RISK CARD</button><span class="mono" id="cmm"></span></div>',
    '<div class="opts h-opts" id="opts"></div>',{bars:true,linesLeft:true});GH.scroller($('#opts'));
   addLines(S.lines);let sel=pick;let lastRisk=pick&&pick.riskCard?pick.riskCard:null;
   function logRisk(card,popup){if(!card)return;lastRisk=card;if(GH.addRisk)GH.addRisk(card);if($('#vrk'))$('#vrk').style.display='';if(popup&&GH.openRiskPopup)GH.openRiskPopup(card)}
   if($('#vrk'))$('#vrk').onclick=()=>{if(lastRisk&&GH.openRiskPopup)GH.openRiskPopup(lastRisk)};
   function cardHTML(o,compact){return '<button class="opt'+(sel===o?' on':'')+'" type="button" data-k="'+o.k+'"><div class="oh"><span class="ok">'+o.k+'</span><b>'+E(o.name)+'</b><span class="chip">'+o.time+' SOLS</span><span class="chip">'+o.mat+' PARTS</span>'+(pick===o?'<span class="chip amb">COMMITTED</span>':'')+'</div><p>'+E(o.what)+'</p><p class="lt">CHECK: '+E(o.check)+' \u00b7 '+E(o.air)+'</p><p class="rk '+o.sev+'">'+E(o.risk)+'</p><p class="lt">TRADE-OFF: '+E(o.later)+'</p></button>'}
   function draw(){const pv=sel&&sel!==pick?{time:sel.time-(pick?pick.time:0),mat:sel.mat-(pick?pick.mat:0)}:null;$('#hbars').innerHTML=GH.bars(GH.state(),pv,LAB);
    if(T.paced&&step<T.options.length){
     const o=T.options[step];
     $('#opts').innerHTML='<div class="to-step"><div class="row"><span class="eyebrow">OPTION '+(step+1)+' OF '+T.options.length+'</span><div class="grow"></div><button class="b sm" type="button" id="to-all">COMPARE ALL THREE</button></div>'+
      cardHTML(o,false)+
      (o.socratic?'<div class="to-socratic"><b>KAY ASKS</b>'+GH.units(E(o.socratic))+'</div>':'')+
      '<div class="row">'+(step>0?'<button class="b" type="button" id="to-prev">\u25c2 PREVIOUS</button>':'')+'<button class="b pri" type="button" id="to-next">'+(step<T.options.length-1?'NEXT OPTION \u25b8':'COMPARE ALL THREE \u25b8')+'</button></div></div>';
     if($('#to-prev'))$('#to-prev').onclick=()=>{step--;draw()};
     $('#to-next').onclick=()=>{step++;draw()};
     $('#to-all').onclick=()=>{step=T.options.length;draw()};
     $$('#opts .opt').forEach(b=>b.onclick=()=>{sel=o;draw()});
     $('#cm').disabled=!sel||sel===pick;$('#cmm').textContent=sel?'COMMIT TO '+sel.k+'?':'STEP THROUGH ALL THREE, OR COMPARE';
    } else {
     const bkMode=st.backupMode||'';
     const bkHTML=T.backup?'<div class="b2-backup'+(bkMode==='parts'||bkMode==='sols'?' on':'')+'" id="b2bk"><div class="b2-top"><span class="eyebrow">OPTIONAL PARALLEL BACKUP SCRUBBER + SECOND SENSOR</span><span class="b2-eq">p = 0.10 \u2192 p\u00b2 = 0.01</span></div><div class="b2-btns"><button type="button" class="chipbtn sm'+(bkMode==='parts'?' on':'')+'" data-bk="parts">BUY (\u22122 PARTS)</button><button type="button" class="chipbtn sm'+(bkMode==='sols'?' on':'')+'" data-bk="sols">BUY (+2 SOLS)</button><button type="button" class="chipbtn sm'+(bkMode==='skip'?' on':'')+'" data-bk="skip">SKIP (SINGLE-STRING)</button></div><p>'+(bkMode==='parts'||bkMode==='sols'?'Parallel backup active \u2014 Single-string scrubber risk REDUCED.':bkMode==='skip'?'Skipped \u2014 Single-string scrubber risk logged OPEN.':'Buying parallel redundancy drops combined failure odds from 10% to 1%. Pay in parts or sols, or skip.')+'</p></div>':'';
     $('#opts').innerHTML=(T.paced?'<div class="row" style="margin-bottom:4px"><span class="eyebrow">COMPARE ALL THREE</span><div class="grow"></div><button class="b sm" type="button" id="to-walk">WALK ONE BY ONE</button></div>':'')+T.options.map(o=>cardHTML(o,true)).join('')+bkHTML;
     if($('#to-walk'))$('#to-walk').onclick=()=>{step=0;draw()};
     $$('#opts .opt').forEach(b=>b.onclick=()=>A.choose(b.dataset.k));
     $$('[data-bk]').forEach(b=>b.onclick=()=>A.backup(b.dataset.bk));
     const canCommit=!!(sel&&sel!==pick);
     $('#cm').disabled=!canCommit;$('#cm').classList.toggle('nextact',canCommit);$('#cm').textContent=canCommit?'COMMIT TO '+sel.k+'?':'COMMIT DESIGN';
     if($('#opts')._scu)$('#opts')._scu.update();
     $('#cmm').textContent=sel?(sel===pick?'DESIGN '+sel.k+' COMMITTED':'COSTS '+sel.time+' SOLS AND '+sel.mat+' PARTS'):'PICK A DESIGN';
    }
    hk()}
   A.choose=k=>{step=T.options.length;sel=T.options.find(o=>o.k===k);draw()};
   A.compare=()=>{step=T.options.length;draw()};
   A.backup=mode=>{if(!T.backup)return;const prev=st.backupMode||'';if(prev===mode)return;
    const b=GH.state();let t=b.time,m=b.mat;
    if(prev==='parts')m+=2;else if(prev==='sols')t-=2;
    if(mode==='parts')m-=2;else if(mode==='sols')t+=2;
    GH.saveState({time:t,mat:m});st.backupMode=mode;save();
    const card=(mode==='parts'||mode==='sols')?T.backup.reduced:T.backup.open;
    draw();logRisk(card,true)};
   A.commit=()=>{if(!sel||sel===pick)return;const b=GH.state();let t=b.time,m=b.mat;if(pick){t-=pick.time;m+=pick.mat}T.options.forEach(o=>{if(o.riskCard&&GH.removeRisk)GH.removeRisk(o.riskCard.id)});t+=sel.time;m-=sel.mat;GH.saveState({time:t,mat:m});pick=sel;st[T.save]=pick.k;save();
    $('#ky').innerHTML=GH.kay(T.after[pick.k],'kay_smirk.jpg');draw();ok('DESIGN '+pick.k+' COMMITTED');logRisk(pick.riskCard,true)};
   $('#cm').onclick=()=>A.commit();if(pick&&pick.riskCard)logRisk(pick.riskCard,false);draw();if(pick)ok('DESIGN '+pick.k+' COMMITTED');else prompt(T.paced?'WALK THROUGH EACH OPTION, THEN COMMIT':'PICK AND COMMIT A DESIGN')};

  /* STRESS TEST of the committed patch: corner shape, pressure ramp, 1,000 cycles */
  K.stress=()=>{const X=S.stress,d=(H.builds[0].stages.find(x=>x.kind==='trade'),(load().b1||{}).design)||'A',yS=st.yield||(load().b1||{}).yield||276;let corner=st.corner||'round',p=0,res=null;
   const liner=d==='B',pc=X.p[d],t=X.t[d]||3;
   layout('<div class="pnl"><div class="eyebrow">DESIGN '+d+' \u00b7 '+(liner?'SPHERICAL LINER':'PATCH JOINT, '+t+' mm')+' \u00b7 CABIN '+pc+' kPa</div>'+(liner?'':'<div class="row" id="cn" style="margin-top:8px"></div>')+
    '<svg viewBox="0 0 600 230" class="stsv" id="sv" aria-label="The patch under pressure, coloured by stress"></svg><div class="row"><span class="mono">PRESSURE</span><input id="pr" class="rng" type="range" min="0" max="'+X.max+'" step="1" value="0" aria-label="Pressure in kPa" style="flex:1"><b class="mono" id="pv"></b></div>'+
    '<div class="reads" id="rd"></div><div class="row" style="margin-top:8px"><button class="b pri" id="go" type="button">'+(liner?'RUN PROOF TEST':'RUN STRESS TEST: RAMP + 1,000 CYCLES')+'</button><span class="mono" id="vd"></span></div></div>','',{wide:true});
   addLines(S.lines);if(!(load().b1||{}).design)addLines([{t:'s',x:'No design committed yet. Testing design A.'}]);
   const Kf=()=>X.corners.find(c=>c.k===corner).K;
   const peak=pp=>liner?pp*H.R_M*1000/(2*1.0)/1000*0:Kf()*pp*H.R_M/t; /* MPa: K p r / t with p in kPa, r in m, t in mm */
   const sf=()=>H.YIELD/peak(pc),failP=()=>H.YIELD*t/(Kf()*H.R_M);
   function drawC(){if(liner)return;$('#cn').innerHTML=X.corners.map(c=>'<button class="chipbtn sm'+(c.k===corner?' on':'')+'" type="button" data-c="'+c.k+'">'+E(c.name)+' \u00b7 K '+c.K+'</button>').join('');$$('[data-c]').forEach(b=>b.onclick=()=>A.corner(b.dataset.c))}
   function col(r){return r<0.5?'s0':r<0.75?'s1':r<1?'s2':'s3'}
   function pic(cr){const sv=$('#sv');if(liner){const r=Math.min(1,p/(2*pc));sv.innerHTML='<circle class="sph '+(p>0?'s1':'s0')+'" cx="300" cy="115" r="'+(70+r*14)+'"/><text x="300" y="220" text-anchor="middle">LINER: FABRIC STRESS IS HALF A SAME-RADIUS CYLINDER\u2019S</text>';return}
    const ratio=peak(p)/H.YIELD,sh=corner==='round'?'<circle class="hole" cx="300" cy="110" r="46"/>':corner==='rounded'?'<rect class="hole" x="254" y="64" width="92" height="92" rx="22"/>':'<rect class="hole" x="254" y="64" width="92" height="92"/>';
    const hot=corner==='round'?'<circle class="hot '+col(ratio)+'" cx="300" cy="110" r="58"/>':'<rect class="hot '+col(ratio)+'" x="242" y="52" width="116" height="116" rx="'+(corner==='rounded'?30:4)+'"/>';
    sv.innerHTML='<rect class="plate '+col(ratio*0.4)+'" x="60" y="15" width="480" height="190" rx="6"/>'+hot+sh+(cr?'<path class="crack" d="'+(corner==='round'?'M346 110 L380 104 L404 116 L440 108 L470 114':'M346 64 L372 50 L392 58 L420 40 L452 46')+'"/>':'')+'<text x="300" y="224" text-anchor="middle">HOOP STRESS PULLS LEFT-RIGHT \u00b7 THE CORNER CARRIES K TIMES IT</text>'}
   function reads(){$('#pv').textContent=p+' kPa';if(liner){$('#rd').innerHTML='<span>proof test target</span><b>'+(2*pc)+' kPa (twice cabin)</b><span>liner rating</span><b>holds, per the liner\u2019s label</b>';return}
    const s=sf(),fp=failP();$('#rd').innerHTML='<span>peak stress now</span><b>'+peak(p).toFixed(0)+' MPa</b><span>safety factor at '+pc+' kPa</span><b class="'+(s<2?'warn':'')+'">'+s.toFixed(2)+'</b><span>it yields at</span><b class="'+(fp<pc?'warn':'')+'">'+Math.round(fp)+' kPa</b>'+(yS!==276?'<span>your sheet said (310 MPa)</span><b class="warn">SF '+(310/peak(pc)).toFixed(2)+'</b>':'')}
   function upd(cr){pic(cr);reads();hk()}
   A.corner=k=>{corner=k;st.corner=k;save();drawC();res=null;$('#vd').textContent='';upd()};
   A.setP=v=>{p=Math.max(0,Math.min(X.max,v));$('#pr').value=p;upd()};
   A.run=()=>{let r;if(liner){r={ok:true,why:'liner'}}else{const s=sf(),fp=failP(),Kv=Kf();r=fp<pc?{ok:false,why:'burst'}:s<2?{ok:false,why:'lowSF'}:Kv>=4?{ok:false,why:'fatigue'}:{ok:true,why:'pass'}}
    res=r;st.tests=(st.tests||[]).concat([(liner?'liner':corner)+':'+r.why]);if(r.ok)st.passed=1;save();
    const target=liner?2*pc:Math.min(X.max,Math.round(failP()));A.setP(target);upd(!r.ok&&r.why!=='lowSF');
    $('#vd').textContent=r.ok?'PASS':'FAIL';$('#vd').className='mono '+(r.ok?'':'warn');
    const msg=liner?X.liner:r.ok?X.pass:X[r.why];const L=[{t:'s',x:msg}];if(yS!==276&&!liner)L.push({t:'k',x:X.yield310});if(!r.ok)L.push({t:'k',x:X.retry});addLines(L);if(r.ok){if(GH.allNominal)GH.allNominal($('#hl'));addLines([{t:'a',x:'Sealed. Nothing gets out now.'}]);if(GH.finishEffect)GH.finishEffect(F.root);ok('ALL SYSTEMS NOMINAL \u00b7 TEST PASSED')}return r};
   $('#pr').oninput=e=>A.setP(+e.target.value);$('#go').onclick=()=>A.run();drawC();A.setP(0);
   if(st.passed)ok('TEST PASSED');else prompt(liner?'RUN THE PROOF TEST':'PICK A CORNER SHAPE AND RUN THE TEST')};

  /* STORIES (v06): Origin Stories are mandatory when S.mandatory is set (Build 1: Comet). No "optional" wording anywhere. */
  K.stories=()=>{const seen=st.seen=st.seen||{};
   const isRead=k=>!!(seen[k]||(GH.isSeen&&GH.isSeen('story:'+k)));
   const req=S.mandatory;
   layout('<div class="stiles n'+S.stories.length+'">'+S.stories.map(k=>{const s=GH_STORIES[k];const rd=isRead(k);return '<a class="stile" href="#/story/'+k+'" data-s="'+k+'"><img src="'+s.panels[0].img+'" alt=""><span class="chip">'+E(s.era)+'</span><b>'+E(s.title)+'</b><small>'+s.panels.length+' PANELS'+(rd?' \u00b7 READ':(req===k?' \u00b7 REQUIRED':''))+'</small></a>'}).join('')+'</div>','',{wide:true});
   addLines(S.lines);$$('.stile').forEach(a=>a.addEventListener('click',()=>{seen[a.dataset.s]=1;save()}));
   A.open=k=>{seen[k]=1;save();location.hash='#/story/'+k};
   if(!req||isRead(req))ok('ORIGIN STORY READ');else prompt('READ THE COMET STORY TO CONTINUE')};

  /* DRAWING CARD link (build 2): the live diagram opens on its own screen; its top button returns here */
  K.drawing=()=>{const D=GH_DRAWINGS[S.draw],c=PW_SC.find(x=>x.id===S.card);const r=GH_FANSIM(4600,4000,2);
   const pts=r.t.map((t,i)=>(40+t/1200*520).toFixed(0)+','+(200-(r.rd[i]-3000)/2600*190).toFixed(0)).join(' ');
   layout('<div class="pnl"><div class="eyebrow">'+E(D.eyebrow)+'</div><h2 class="h-h2">'+E(c?c.title:D.title)+'</h2><p class="lead">'+E(D.blurb)+'</p><div class="dc-eq" id="deq"></div>'+
    '<svg viewBox="0 0 600 210" class="fansv"><line class="al" x1="40" x2="560" y1="'+(200-2000/2600*190).toFixed(0)+'" y2="'+(200-2000/2600*190).toFixed(0)+'"/><line class="on" x1="40" x2="560" y1="'+(200-1600/2600*190).toFixed(0)+'" y2="'+(200-1600/2600*190).toFixed(0)+'"/><line class="off" x1="40" x2="560" y1="'+(200-1000/2600*190).toFixed(0)+'" y2="'+(200-1000/2600*190).toFixed(0)+'"/><polyline class="rd" points="'+pts+'"/></svg>'+
    '<div class="row"><a class="b pri" id="od" href="#/draw/'+S.draw+'">OPEN THE DRAWING CARD \u25b8</a><a class="b" href="#/code/'+S.card+'">THE CODE CARD</a></div></div>','',{wide:true});
   addLines(S.lines);if(D.eq)katex.render(D.eq,$('#deq'),{displayMode:true,throwOnError:false});$('#od').addEventListener('click',()=>{st.drew=1;save()});ok('OPEN THE CARD, OR GO ON')};

  /* DESIGN REVIEW + LAW DECRYPTED + GOT IT QUIZ (v06 Rev 2) */
  K.decrypt=()=>{const choice=(bn===1?st.design:st.scrub)||'A',G=S.guessBack[st.guess],QZ=S.quiz;
   layout(art(S.art,true)+(G?'<div class="pnl"><div class="eyebrow">YOUR FIRST GUESS, LOGGED ON SOL '+bn+'</div><p class="lead" style="margin-top:4px">'+E(G)+'</p></div>':''),
    (S.unlock?(/^DESIGN REVIEW\s*\u00b7\s*/.test(S.unlock)?'<div class="unlock dr-box"><div class="dr-hd"><svg class="dr-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l1 2h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3l1-2zm0 2-.5 1h7L15 5H9zm-1 9 2.5 2.5L16 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>DESIGN REVIEW</span></div><div class="dr-step">'+E(S.unlock.replace(/^DESIGN REVIEW\s*\u00b7\s*/,''))+'</div></div>':'<div class="unlock">'+E(S.unlock)+'</div>'):'')+
    '<div class="row"><button class="b pri" id="dc" type="button">DECRYPT THE LAWS</button>'+
    (QZ?'<button class="b" id="qzbtn" type="button">GOT IT QUIZ</button>':'')+
    '<span class="mono" id="dm"></span></div>');
   addLines(S.lines[choice]||S.lines.A);
   function openQuiz(){if(!QZ)return;
    let mode='main',mIdx=0,picked={};
    const renderBody=(root)=>{
     const cur=mode==='main'?{concept:'BUILD 0'+bn+' \u00b7 GOT IT NOTE',q:QZ.prompt,choices:QZ.choices}:QZ.more[mIdx];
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
      if(c.ok){picked[mode+':'+mIdx]=c.k;if(mode==='main'){st.quizDone=1;save();if(GH.fileNotes&&QZ.noteId)GH.fileNotes([QZ.noteId],true)}renderBody(root);GH.hook('quiz',{mode,mIdx,solved:true,allShown:true})}
      else{picked['w:'+mode+':'+mIdx+':'+c.k]=1;renderBody(root);GH.hook('quiz',{mode,mIdx,solved:false,wrong:c.k})}
     });
     if(root.querySelector('#qmore'))root.querySelector('#qmore').onclick=()=>{mode='more';mIdx=0;renderBody(root)};
     if(root.querySelector('#qback'))root.querySelector('#qback').onclick=()=>{mode='main';renderBody(root)};
     if(root.querySelector('#qnextm'))root.querySelector('#qnextm').onclick=()=>{mIdx++;renderBody(root)};
    };
    const D=GH.dialog({id:'gotit',kicker:'GOT IT QUIZ',title:'What goes in your notes?',wide:true,html:''});
    renderBody(D.root);GH.hook('quiz',{mode:'main',mIdx:0,solved:!!st.quizDone,allShown:!!st.quizDone});return D;
   }
   A.quiz=openQuiz;
   A.decrypt=()=>{PW_STORE.done(S.decrypt.n);PW_SCX.decrypted(S.decrypt.n,S.decrypt.k);st.decrypted=1;save();$('#dc').classList.remove('nextact');$('#dm').textContent='FILED IN THE CODE';if(S.mysteryClue&&GH.fileNotes)GH.fileNotes([S.mysteryClue],true);if(bn===2&&GH.allNominal)GH.allNominal($('#hl'));if($('#qzbtn')){$('#qzbtn').classList.add('pri');if(!st.quizDone)$('#qzbtn').classList.add('nextact')}ok('LAWS FILED IN THE CODE')};
   $('#dc').onclick=()=>A.decrypt();if($('#qzbtn'))$('#qzbtn').onclick=()=>A.quiz();
   if(st.decrypted){$('#dm').textContent='FILED IN THE CODE';if($('#qzbtn'))$('#qzbtn').classList.add('pri');ok()}else{$('#dc').classList.add('nextact');prompt('DECRYPT THE LAWS TO GO ON')}};

  /* BOOTPRINT TEASER BEAT + GOT IT QUIZ (v07a Rev 2) */
  K.bootprint=()=>{const QZ=S.quiz;
   layout(art(S.art,true),
    '<div class="row" style="margin-top:8px">'+(QZ?'<button class="b pri'+(st.quizDone?'':' nextact')+'" id="qzbtn" type="button">'+(st.quizDone?'GOT IT QUIZ (REVIEW)':'GOT IT QUIZ \u25b8')+'</button>':'')+'<span class="mono" id="qzm">'+(st.quizDone?'FILED TO GOT IT NOTES':'')+'</span></div>');
   addLines(S.lines);
   function openQuiz(){if(!QZ)return;
    let mode='main',mIdx=0,picked={};
    const renderBody=(root)=>{
     const cur=mode==='main'?{concept:'BUILD 01 \u00b7 GOT IT NOTE',q:QZ.prompt,choices:QZ.choices}:QZ.more[mIdx];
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
      if(c.ok){picked[mode+':'+mIdx]=c.k;if(mode==='main'){st.quizDone=1;save();if(GH.fileNotes&&QZ.noteId)GH.fileNotes([QZ.noteId],true);if($('#qzbtn'))$('#qzbtn').classList.remove('nextact');if($('#qzm'))$('#qzm').textContent='FILED TO GOT IT NOTES'}renderBody(root);GH.hook('quiz',{mode,mIdx,solved:true,allShown:true})}
      else{picked['w:'+mode+':'+mIdx+':'+c.k]=1;renderBody(root);GH.hook('quiz',{mode,mIdx,solved:false,wrong:c.k})}
     });
     if(root.querySelector('#qmore'))root.querySelector('#qmore').onclick=()=>{mode='more';mIdx=0;renderBody(root);GH.hook('quiz',{mode,mIdx,solved:false})};
     if(root.querySelector('#qback'))root.querySelector('#qback').onclick=()=>{mode='main';renderBody(root)};
     if(root.querySelector('#qnextm'))root.querySelector('#qnextm').onclick=()=>{mIdx++;renderBody(root)};
    };
    const D=GH.dialog({id:'gotit',kicker:'GOT IT QUIZ',title:'What goes in your notes?',wide:true,html:''});
    renderBody(D.root);GH.hook('quiz',{mode:'main',mIdx:0,solved:!!st.quizDone,allShown:!!st.quizDone});return D;
   }
   A.quiz=openQuiz;
   if($('#qzbtn'))$('#qzbtn').onclick=()=>A.quiz();
   ok(st.quizDone?'GOT IT QUIZ FILED':'TAKE THE GOT IT QUIZ, OR GO ON')};

  /* EVENING STREAM: the night picture large on the left; real, checked links only; an empty slot says TBD */
  K.watch=()=>{const V=S.videos||[];GH.markSeen&&GH.markSeen('watch:'+bn);
   layout(art(S.art,true),'<div class="pnl h-watch"><div class="eyebrow">EVENING STREAM</div><div class="vids">'+(V.length?V.map(v=>'<a class="vid" href="'+E(v.href)+'" target="_blank" rel="noopener"><span class="pl">\u25b6</span><span><b>'+E(v.title)+'</b><small>'+E(v.site)+' \u00b7 YOUTUBE</small></span></a>').join(''):'<div class="vid tbd"><b>VIDEO SLOT \u00b7 TBD</b><small>No checked link yet.</small></div>')+'</div>'+(S.verified?'<p class="mono" style="margin-top:8px">'+E(S.verified)+'</p>':'')+'</div>'+
    '<div class="row"><a class="b" href="#/code">OPEN THE CODE</a></div>');
   addLines(S.lines);ok()};

  /* IF / ELSE with named numbers (the fan rule). Mode 1 always chatters; mode 2 passes with a gap wider than the wobble. */
  K.ifelse=()=>{const X=S.ifelse,FN=H.fan,vk='vars'+X.mode;const vals=st[vk]=st[vk]||Object.fromEntries(X.vars.map(v=>[v.k,v.v]));let res=null;
   layout('<div class="pnl"><div class="eyebrow">THE FAN\u2019S PROGRAM</div><pre class="code" id="cd"></pre><div id="vs"></div><div class="row"><button class="b pri" id="rn" type="button">RUN 20 MINUTES</button><span class="mono" id="rr"></span></div></div>'+
    '<div class="pnl"><svg viewBox="0 0 600 200" class="fansv" id="gr" aria-label="CO2 reading over 20 minutes, with the fan state"></svg></div>','<div id="kv"></div>',{wide:true});
   addLines(S.lines);
   const y=v=>(180-(v-3000)/2700*170).toFixed(1),GX=100; /* labels sit in a left gutter, clear of the chart (M10) */
   function code(){$('#cd').innerHTML=X.code.map(l=>{let h=E(l);X.vars.forEach(v=>{h=h.split(v.k).join('<span class="vn">'+v.k+'</span>')});return h}).join('\n')+'\n\n'+X.vars.map(v=>'<span class="vn">'+v.k+'</span> = '+fmt(vals[v.k])).join('   ')}
   function vs(){$('#vs').innerHTML=X.vars.map(v=>'<div class="row vrow"><span class="mono vn">'+v.k+'</span><input class="rng" type="range" min="'+FN.min+'" max="'+FN.max+'" step="'+FN.step+'" value="'+vals[v.k]+'" data-v="'+v.k+'" aria-label="'+v.k+'"><b class="mono">'+fmt(vals[v.k])+' ppm</b></div>').join('');
    $$('[data-v]').forEach(i=>i.oninput=()=>A.set(i.dataset.v,+i.value))}
   function graph(r){const g=$('#gr');const L=(v,c,t)=>'<line class="'+c+'" x1="'+GX+'" x2="590" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="'+c+' glab" x="'+(GX-6)+'" text-anchor="end" y="'+(+y(v)+4)+'">'+t+'</text>';
    let h=L(FN.alarm,'al','ALARM')+(X.mode===1?L(vals.FAN_AT,'on','FAN_AT'):L(vals.FAN_ON_AT,'on','ON')+L(vals.FAN_OFF_AT,'off','OFF'));
    if(r){h+='<polyline class="rd" points="'+r.t.map((t,i)=>(GX+t/FN.secs*(590-GX)).toFixed(1)+','+y(Math.max(3000,Math.min(5700,r.rd[i])))).join(' ')+'"/>';let x0=null;r.fan.forEach((f,i)=>{const x=GX+r.t[i]/FN.secs*(590-GX);if(f&&x0==null)x0=x;if((!f||i===r.fan.length-1)&&x0!=null){h+='<rect class="fb" x="'+x0.toFixed(1)+'" y="186" width="'+Math.max(1,x-x0).toFixed(1)+'" height="10"/>';x0=null}})}
    g.innerHTML=h+'<text class="lb glab" x="'+(GX-6)+'" text-anchor="end" y="195">FAN ON</text>'}
   A.set=(k,v)=>{vals[k]=v;save();code();const b=$('[data-v="'+k+'"]');if(b){b.value=v;b.nextElementSibling.textContent=fmt(v)+' ppm'}graph(null);hk()};
   A.run=()=>{const on=X.mode===1?vals.FAN_AT:vals.FAN_ON_AT,off=X.mode===1?0:vals.FAN_OFF_AT;const r=GH_FANSIM(on,off,X.mode);graph(r);
    const why=X.mode===1?'chatter':on<=off?'order':r.sw>FN.quietMax?'chatter':r.max>=FN.alarm?'alarm':'pass';res={sw:r.sw,max:Math.round(r.max),why};
    st.runs=(st.runs||0)+1;if(why!=='pass')st.fails=(st.fails||0)+1;save();
    $('#rr').textContent='FAN SWITCHED '+r.sw+' TIMES \u00b7 PEAK '+fmt(Math.round(r.max))+' ppm';$('#rr').className='mono'+(why==='pass'?'':' warn');
    addLines([{t:'k',x:why==='pass'?X.pass:X[why]}]);
    if(X.mode===1||why==='pass'){st.ok=1;save();ok();if(X.mode===2)hyst()}
    if(X.mode===2&&why!=='pass'&&st.fails>=3&&X.kayVals)kv();hk();return res};
   /* hysteresis: the word is first used here, so its card is offered here (M10) */
   function hyst(){if($('#hy'))return;$('#kv').insertAdjacentHTML('beforeend','<a class="b pri h-tool" id="hy" href="#/draw/hyst">WHAT IS HYSTERESIS? SEE THE CARD \u25b8</a>');GH.hook('hyst',{offered:true})}
   function kv(){$('#kv').innerHTML='<button class="b h-tool" id="kvb" type="button">STUCK? TRY KAY\u2019S NUMBERS</button>';$('#kvb').onclick=()=>A.useKay()}
   A.useKay=()=>{Object.entries(X.kayVals).forEach(([k,v])=>A.set(k,v));vs();addLines([{t:'k',x:'Try '+fmt(X.kayVals.FAN_ON_AT)+' and '+fmt(X.kayVals.FAN_OFF_AT)+'. Then work out why they work.'}])};
   A.vals=()=>Object.assign({},vals);
   $('#rn').onclick=()=>A.run();code();vs();graph(null);
   if(st.ok){ok();if(X.mode===2)hyst()}else prompt(X.mode===1?'SET THE NUMBER AND RUN':'SET BOTH NUMBERS AND RUN');if(X.mode===2&&(st.fails||0)>=3&&!st.ok)kv()};

  /* FIELD TEST (build 2): faults and fixes, 48 hours of CO2 */
  K.field=()=>{const X=S.field,on=st.f=st.f||{};
   layout('<div class="pnl"><div class="eyebrow">FAULTS</div><div class="row" id="fl"></div><div class="eyebrow" style="margin-top:8px">FIXES</div><div class="row" id="fx"></div></div><div class="pnl"><svg viewBox="0 0 600 220" class="fansv" id="gr" aria-label="CO2 over 48 hours"></svg><div class="reads" id="rd"></div></div>','',{wide:true});
   addLines(S.lines);
   function sim(){const G=X.G+(on.wake?X.G2:0),units=1+(on.parallel?1:0),work=Math.max(0,units-(on.fail?1:0)),blind=on.stuck&&!on.sensor2,cap=blind?0:work*X.cap,net=G-cap;
    const rate=net>0?net*X.ppmPerKgDay:0,tip=rate>0?(X.alarm-X.start)/rate:null;return {G,cap,net,rate,tip,blind,holds:tip==null||tip>X.hours}}
   function draw(){const r=sim();const y=v=>(200-(Math.min(v,5600)-4000)/1600*185).toFixed(1),x=h=>(100+h/X.hours*490).toFixed(1);
    let pts=[];for(let h=0;h<=X.hours;h+=1)pts.push(x(h)+','+y(X.start+r.rate*h));
    $('#gr').innerHTML='<line class="al" x1="100" x2="590" y1="'+y(X.alarm)+'" y2="'+y(X.alarm)+'"/><text class="al glab" x="94" text-anchor="end" y="'+(+y(X.alarm)+4)+'">ALARM</text><polyline class="rd" points="'+pts.join(' ')+'"/>'+(r.tip!=null&&r.tip<=X.hours?'<line class="tip" x1="'+x(r.tip)+'" x2="'+x(r.tip)+'" y1="10" y2="200"/><text class="tip" x="'+(+x(r.tip)+6)+'" y="24">HOUR '+r.tip.toFixed(1)+'</text>':'')+'<text class="lb" x="540" y="215">48 h</text>';
    $('#rd').innerHTML='<span>CO\u2082 made</span><b>'+r.G+' kg a sol</b><span>scrubbing</span><b>'+r.cap+' kg a sol'+(r.blind?' (fan never runs)':'')+'</b><span>result</span><b class="'+(r.holds?'':'warn')+'">'+(r.holds?'holds 48 hours':'alarm at hour '+r.tip.toFixed(1))+'</b>';
    $('#fl').innerHTML=X.faults.map(f=>'<button class="chipbtn sm'+(on[f.k]?' on':'')+'" type="button" data-f="'+f.k+'">'+E(f.x)+'</button>').join('');
    $('#fx').innerHTML=X.fixes.map(f=>'<button class="chipbtn sm'+(on[f.k]?' on':'')+'" type="button" data-f="'+f.k+'">'+E(f.x)+'</button>').join('');
    $$('[data-f]').forEach(b=>b.onclick=()=>A.toggle(b.dataset.f));return r}
   A.toggle=k=>{on[k]=!on[k];save();const r=draw();if(!r.holds)st.tipped=1;
    const all3=X.faults.every(f=>on[f.k]);
    if(all3&&r.holds){if(!done){addLines([{t:'k',x:X.pass}]);if(GH.allNominal)GH.allNominal($('#hl'));st.ok=1;save();ok('FIELD TEST PASSED');resBtn();A.result()}}
    else if(!r.holds){const L=$('#hl');if(!L.dataset.said){addLines([{t:'k',x:r.blind?X.stuck:X.tip}]);L.dataset.said=1}}
    hk();return r};
   /* closing beat (M9): KAY's result and a validation pop-up before the stories */
   function resBtn(){if($('#frb'))return;$('#rd').insertAdjacentHTML('afterend','<div class="row" style="margin-top:10px"><button class="b pri" id="frb" type="button">FIELD TEST RESULT</button></div>');$('#frb').onclick=()=>A.result()}
   A.result=()=>{const Cl=X.close,scr=(load().b2||{}).scrub||st.scrub,T=S.trade,opt=(B.stages.find(x=>x.kind==='trade')||{}).trade,o=opt&&opt.options.find(x=>x.k===scr);
    const fx=X.fixes.filter(f=>on[f.k]).map(f=>E(f.x));
    GH.dialog({id:'fieldresult',kicker:Cl.kicker,title:Cl.title,kay:Cl.kay,
     html:'<div class="reads"><span>faults survived</span><b>'+X.faults.filter(f=>on[f.k]).length+' of '+X.faults.length+'</b><span>backups that saved it</span><b>'+(fx.join('<br>')||'none')+'</b><span>your scrubber</span><b>'+(o?E(o.name):'not picked yet')+'</b><span>CO₂ over 48 hours</span><b>stays under the alarm</b></div><p class="lead" style="margin-top:10px">'+E(Cl.why)+'</p>',
     buttons:[{label:Cl.next+' ▸',pri:true,onClick:()=>{location.hash=nextHref()}}]})};
   A.sim=()=>sim();draw();if(st.ok){ok();resBtn()}else prompt('SWITCH ON ALL THREE FAULTS, THEN FIX IT')};

  (K[S.kind]||K.watch)();hk();
  return {leave(){timers.forEach(clearTimeout);if(GH.audio)GH.audio.stopLoop('alarm')}};
 }});
})();
