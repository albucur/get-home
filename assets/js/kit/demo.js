/* GET HOME v07.1 Stage 1 · DEMO MODE helper strip.
   Demo Mode is switched in Tool Bench (#/deck/bench, DEMO MODE: ON / OFF) and stored in localStorage 'gh.demo' === '1'.
   While it is ON, active build / interlude / recap screens (#/hab/, #/rm/, #/yi/, #/recap/) get a compact DEMO strip docked in the
   bottom bar (right of the prompt, left of NEXT) with SHOW ANSWER, PLUG THEM IN and RESET. While it is OFF, nothing is rendered. */
(function(){
 const on=()=>{try{return localStorage.getItem('gh.demo')==='1'}catch(e){return false}};
 const fam=()=>((location.hash||'').replace(/^#\/?/,'')).split('/')[0];
 const ACTIVE=['hab','rm','yi','recap','b3','b4','b5','hm','med','b6','b7','hf','b8','b9','b10','kh','b11','b12','b13','b14','b15','b16'];
 const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
 const W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const H=()=>window.GH_HOOKS||{};

 /* RESET: clears play progress the way a fresh start does, keeps the Demo Mode switch, then reloads the Main Deck */
 GH.demoReset=function(){const keep=on();try{localStorage.clear();if(keep)localStorage.setItem('gh.demo','1')}catch(e){}
  location.hash='#/deck';location.reload()};

 function habStage(){const h=H().hab;if(!h)return null;const B=GH_HAB.builds[h.b-1];return B&&B.stages[h.s-1]}
 function recapChecks(){const leg=((location.hash||'').split('/')[2]||'hab').split('?')[0];const c=(GH_DECK.chapters||[]).find(x=>x.id===leg)||(GH_DECK.chapters||[]).find(x=>x.id==='hab');return c&&c.recap?c.recap.checks:[]}

 /* ---------- SHOW ANSWER: highlight the correct choice on the visible quiz / ballpark / recap check ---------- */
 function showAnswer(){
  const f=fam();let n=0;
  const dlg=document.querySelector('#gh-dlg .qopt');
  if(dlg){ /* an open Got It quiz: find its data by the question text */
   const q=(document.querySelector('#gh-dlg .dbd .lead')||{}).textContent||'';
   const pools=[];const h=H().hab,S=habStage();if(S&&S.quiz)pools.push(S.quiz);
   if(window.GH_RM_YI)pools.push(GH_RM_YI.rmQuiz);
   let cur=null;pools.forEach(Q=>{if(Q.prompt===q)cur=Q.choices;(Q.more||[]).forEach(m=>{if(m.q===q)cur=m.choices})});
   document.querySelectorAll('#gh-dlg .qopt').forEach(b=>{const c=cur&&cur.find(x=>x.k===b.dataset.qk);if(c&&c.ok){b.classList.add('demo-ans');n++}});
   return n}
  if(f==='hab'){
   const S=habStage();if(!S)return 0;
   if(S.kind==='fermi'){const X=S.fermi;document.querySelectorAll('.fopt').forEach(b=>{if(Math.abs(Math.log10(+b.dataset.v/X.answer))<0.5){b.classList.add('demo-ans');n++}});return n}
   if(S.kind==='sequence'){document.querySelectorAll('#ilb [data-l]').forEach(b=>{if(b.dataset.l==='AND'){b.classList.add('demo-ans');n++}});return n}
   return 0}
  if(f==='b3'){
   document.querySelectorAll('[data-pid="relays_cable"],[data-topo="series"],[data-rule="r_storm"],.b3-qopt[data-qk="right"],.b3-qopt[data-mk="right"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b4'){
   document.querySelectorAll('[data-pid="mylar_probe"],.b4-qopt[data-qk="right"],.b4-qopt[data-mk="right"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b8'){
   document.querySelectorAll('[data-pid="core"],[data-oid="right"],[data-plan="A"],[data-st="astar"],#b8swapbc').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b6'){
   document.querySelectorAll('[data-pick="winchkit"],[data-q="right"],[data-opt="right"],[data-plan="A"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='hm'){
   document.querySelectorAll('.hm-qopt[data-q="right"],.hm-qopt[data-mq$=":right"],.hm-ship[data-ship="reliable"],.hm-crate.mid').forEach(b=>{b.classList.add('demo-ans');n++});
   if(!n){const b=document.querySelector('#hmHoodBtn,#hmNote');if(b){b.classList.add('demo-ans');n++}}
   return n}
  if(f==='b9'){
   document.querySelectorAll('[data-oid="right"],[data-plan="C"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b10'){
   document.querySelectorAll('[data-oid="right"],[data-plan="C"],[data-pick="rings"],[data-pick="igniter"],[data-pick="ibeam"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b11'){
   document.querySelectorAll('[data-oid="right"],[data-pick="seals"],[data-pick="wide"],[data-pick="inducer"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b14'){
   document.querySelectorAll('[data-oid="right"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b13'){
   document.querySelectorAll('[data-oid="right"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='hf'){
   document.querySelectorAll('.hf-opt[data-opt="c"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='kh'){
   document.querySelectorAll('.hf-opt[data-opt="b"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b15'||f==='b16'){
   document.querySelectorAll('[data-oid="right"]').forEach(b=>{b.classList.add('demo-ans');n++});
   return n}
  if(f==='b12'){
   document.querySelectorAll('[data-oid="right"]').forEach(b=>{b.classList.add('demo-ans');n++});
   const h12=H().b12;if(h12&&h12.stage===4){const u=(h12.st&&h12.st.sel)||'u1';const D=(window.GH_B12.stage4.units.find(x=>x.id===u)||{}).answer;document.querySelectorAll('[data-guess="'+D+'"]').forEach(b=>{b.classList.add('demo-ans');n++})}
   return n}
  if(f==='recap'){
   const qq=(document.querySelector('.rcq .rcqq')||{}).textContent||'';
   const q=recapChecks().find(x=>x.q===qq);if(!q)return 0;
   document.querySelectorAll('.rcq .rcopt').forEach(b=>{if(+b.dataset.j===q.a){b.classList.add('demo-ans');n++}});return n}
  return 0}

 /* ---------- PLUG THEM IN: a valid passing solution on the active toy ---------- */
 function plug(){
  const f=fam(),h=H();
  if(f==='hab'&&h.hab){const S=habStage(),A=h.hab.do||{},k=S&&S.kind;
   if(k==='cut'){if(A.cut){A.cut('along');A.cut('around')}return}
   if(k==='sequence'){if(A.setOrder)A.setOrder(S.seq.order.slice());if(A.run)A.run();setTimeout(()=>{const a=(H().hab||{}).do;if(a&&a.lock)a.lock('AND')},1500);return}
   if(k==='stress'){const d=(J('gh.hab',{}).b1||{}).design;if(d!=='B'&&A.corner)A.corner('round');if(A.run)A.run();return}
   if(k==='ifelse'){if(S.ifelse.mode===2&&A.set){const v=S.ifelse.kayVals||{FAN_ON_AT:4600,FAN_OFF_AT:4000};A.set('FAN_ON_AT',v.FAN_ON_AT);A.set('FAN_OFF_AT',v.FAN_OFF_AT)}if(A.run)A.run();return}
   if(k==='field'){if(A.toggle){(S.field.faults||[]).forEach(x=>{const b=document.querySelector('[data-f="'+x.k+'"]');if(b&&!b.classList.contains('on'))A.toggle(x.k)});
     (S.field.fixes||[]).forEach(x=>{const b=document.querySelector('[data-f="'+x.k+'"]');if(b&&!b.classList.contains('on'))A.toggle(x.k)})}return}
   return}
  if(f==='rm'&&h.rm){const A=h.rm.do||{};if(A.plug){A.plug();return}
   if(A.toggleBin)GH_RM_YI.bins.forEach(b=>A.toggleBin(b.k));
   if(A.quiz&&!h.rm.state.rmQuizDone){A.quiz();const r=document.querySelector('#gh-dlg .qopt[data-qk="right"]');if(r)r.click();if(GH.closeDialog)GH.closeDialog()}
   if(A.scan)A.scan();return}
  if(f==='b3'&&h.b3){const A=h.b3.do||{};if(A.plug)A.plug();return}
  if(f==='b4'&&h.b4){const A=h.b4.do||{};if(A.plug)A.plug();return}
  if(f==='b6'&&h.b6){const A=h.b6.A||{};if(A.plug)A.plug();return}
 if(f==='b7'&&h.b7){const A=h.b7.A||{};if(A.plug)A.plug();return}
 if(f==='b9'&&h.b9){const A=h.b9.A||{};if(A.plug)A.plug();return}
 if(f==='b10'&&h.b10){const A=h.b10.A||{};if(A.plug)A.plug();return}
 if(f==='b14'&&h.b14){const A=h.b14.A||{};if(A.plug)A.plug();return}
 if(f==='b15'&&h.b15){const A=h.b15.A||{};if(A.plug)A.plug();return}
 if(f==='b16'&&h.b16){const A=h.b16.A||{};if(A.plug)A.plug();return}
 if(f==='b13'&&h.b13){const A=h.b13.A||{};if(A.plug)A.plug();return}
 if(f==='b12'&&h.b12){const A=h.b12.A||{};if(A.plug)A.plug();return}
 if(f==='b11'&&h.b11){const A=h.b11.A||{};if(A.plug)A.plug();return}
 if(f==='b8'&&h.b8){const A=h.b8.A||{};if(A.plug)A.plug();return}
  if(f==='hf'&&h.hf){const A=h.hf.A||{};if(A.plug)A.plug();return}
  if(f==='kh'&&h.kh){const A=h.kh.A||{};if(A.plug)A.plug();return}
  if(f==='hm'&&h.hm){const A=h.hm.A||{},S=h.hm.stage;
   if(S==='scene'&&A.hoodieOff)A.hoodieOff();
   if(S==='knapsack'&&A.plug)A.plug();
   if(S==='ships'&&A.plug)A.plug();
   if(S==='sneak'&&A.find)A.find();
   if(S==='quiz'&&A.answer)A.answer('right');
   return}
  if(f==='yi'&&h.yi){const A=h.yi.do||{};
   if(A.reply&&!h.yi.state.yReply)A.reply('hours');
   if(A.inspect)A.inspect();
   if(A.doPoka){for(let i=1;i<=3;i++)A.doPoka(i)}return}
 }

 function strip(){
  const f=fam(),scr=document.querySelector('#stage .scr'),bar=scr&&scr.querySelector(':scope > .bar');
  const want=on()&&ACTIVE.includes(f)&&bar;
  document.querySelectorAll('.demostrip').forEach(s=>{if(!want||s.parentNode!==bar)s.remove()});
  if(scr)scr.classList.toggle('demo',!!want);
  if(!want||bar.querySelector('.demostrip'))return;
  const s=document.createElement('div');s.className='demostrip';s.setAttribute('role','toolbar');s.setAttribute('aria-label','Demo Mode helpers');
  s.innerHTML='<span class="demo-tag">DEMO</span><button class="b" type="button" data-demo="ans">SHOW ANSWER</button><button class="b" type="button" data-demo="plug">PLUG THEM IN</button><button class="b" type="button" data-demo="rst">RESET</button>';
  const nx=bar.querySelector('#next,#rcgo');if(nx)bar.insertBefore(s,nx);else bar.appendChild(s);
  s.querySelector('[data-demo="ans"]').onclick=()=>{const n=showAnswer();s.classList.toggle('miss',!n);setTimeout(()=>s.classList.remove('miss'),900)};
  s.querySelector('[data-demo="plug"]').onclick=()=>plug();
  s.querySelector('[data-demo="rst"]').onclick=()=>GH.demoReset();
 }
 GH.demoSync=strip;
 let pend=false;const later=()=>{if(pend)return;pend=true;setTimeout(()=>{pend=false;strip()},30)};
 addEventListener('hashchange',later);addEventListener('load',later);
 new MutationObserver(later).observe(document.getElementById('stage')||document.body,{childList:true,subtree:true});
 later();
})();
