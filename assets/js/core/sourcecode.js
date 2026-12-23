/* SOURCE CODE engine: KaTeX rendering, unlock rule, card detail with tap-a-symbol legend, MATH TOOL pop-ups (sin, cos, tan, ln/e; attached automatically per card),
   and the "LAW DECRYPTED" hologram on build pages. Needs: katex.min.js, store.js, (admin.js), sourcecode-data.js. Never writes progress. */
(function(){
 const here=(document.currentScript&&document.currentScript.src)||'';
 const ROOT=here.replace(/assets\/js\/(core\/)?sourcecode\.js(\?.*)?$/,'');
 const R8=['','I','II','III','IV','V','VI','VII','VIII'];
 const MAC={'\\S':'\\htmlClass{s-#1}{#2}','\\Sin':'\\htmlClass{t-sin}{\\operatorname{sin}}','\\sin':'\\htmlClass{t-sin}{\\operatorname{sin}}','\\cos':'\\htmlClass{t-cos}{\\operatorname{cos}}',
  '\\tan':'\\htmlClass{t-tan}{\\operatorname{tan}}','\\ln':'\\htmlClass{t-ln}{\\operatorname{ln}}','\\log':'\\htmlClass{t-ln}{\\operatorname{log}}','\\exp':'\\htmlClass{t-ln}{\\operatorname{exp}}',
  '\\Dd':'\\htmlClass{o-d}{\\mathrm{d}}','\\Dp':'\\htmlClass{o-p}{\\partial}','\\Dn':'\\htmlClass{o-n}{\\nabla}',
  '\\Ddiv':'\\htmlClass{o-dv}{\\nabla\\cdot}','\\Dcurl':'\\htmlClass{o-cu}{\\nabla\\times}','\\Di':'\\htmlClass{o-i}{\\int}',
  '\\Doi':'\\htmlClass{o-oi}{\\oint}','\\Ddelta':'\\htmlClass{o-de}{\\delta}',
  '\\vec':'\\htmlClass{t-vec}{\\overrightarrow{#1}}','\\hat':'\\htmlClass{t-vec}{\\widehat{#1}}'};
 /* DEEP CODE symbol key: operators in plain words (macro, key, tex, name, meaning) */
 const OPS=[['\\Dd','d','\\mathrm{d}','d, as in d/dt','a tiny change in. $\\mathrm{d}x/\\mathrm{d}t$ is how fast $x$ is changing right now: the slope of its graph.'],
  ['\\Dp','p','\\partial','\u201cpartial\u201d d','a tiny change in one thing while everything else is held still.'],
  ['\\Ddiv','dv','\\nabla\\cdot','divergence (\u201cdel dot\u201d)','how much a field spreads out from a point: positive at a source, negative at a sink. It works on a vector field (an arrow at every point; tap VECTOR for arrows).'],
  ['\\Dcurl','cu','\\nabla\\times','curl (\u201cdel cross\u201d)','how much a field swirls around a point. It works on a vector field (an arrow at every point; tap VECTOR for arrows).'],
  ['\\Dn','n','\\nabla','nabla (\u201cdel\u201d)','how a quantity changes across space: which way is uphill, and how steep. The answer is a vector: an arrow pointing uphill.'],
  ['\\Doi','oi','\\oint','loop integral','add up the tiny pieces all the way round a closed loop (or a whole cycle).'],
  ['\\Di','i','\\int','integral','add up all the tiny pieces: the total over a range, like the area under a graph.'],
  ['\\Ddelta','de','\\delta','small amount of','a little bit of heat or work handed over (not a change in something the object stores).']];
 const MODEK='pw.scmode';
 function scMode(){try{return localStorage.getItem(MODEK)==='deep'?'deep':'lite'}catch(e){return 'lite'}}
 function setScMode(m){m=m==='deep'?'deep':'lite';try{localStorage.setItem(MODEK,m)}catch(e){}
  document.querySelectorAll('.sc-mode').forEach(syncSwitch);window.dispatchEvent(new CustomEvent('pw-scmode',{detail:m}))}
 let FD=false; /* v22: one-card DEEP CODE preview from LITE (does not touch the switch) */
 function deepOn(){return FD||scMode()==='deep'}
 function eqOf(c){return deepOn()&&c.eqFull?c.eqFull:c.eq}
 function syncSwitch(w){const m=scMode();w.dataset.mode=m;w.querySelectorAll('button').forEach(b=>{const on=b.dataset.m===m;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')})}
 /* two-position LITE / DEEP CODE switch; shared state across vault + build tab */
 function modeSwitch(){const w=document.createElement('div');w.className='sc-mode';w.setAttribute('role','group');w.setAttribute('aria-label','Equation depth');
  const L=window.PW_SC_FULL_LABEL||'DEEP CODE';
  w.innerHTML='<button type="button" data-m="lite">LITE</button><button type="button" data-m="deep">'+esc(L)+'</button><span class="sc-mode-tip"></span>';
  w.querySelectorAll('button').forEach(b=>b.onclick=()=>setScMode(b.dataset.m));
  syncSwitch(w);return w}
 /* shrink an equation until it fits its box (cards); detail boxes scroll instead */
 function fitEq(el){if(!el)return;el.style.fontSize='';let f=1;while(el.scrollWidth>el.clientWidth+1&&f>0.62){f-=0.06;el.style.fontSize=f+'em'}}
 /* KaTeX fonts can arrive after the first fit: refit every card equation once they load */
 if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>document.querySelectorAll('.sc-card .ce').forEach(fitEq));
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function tex(el,src,display){
  try{katex.render(src,el,{displayMode:!!display,throwOnError:false,strict:'ignore',macros:Object.assign({},MAC),trust:c=>c.command==='\\htmlClass'})}
  catch(e){el.textContent=src}
  return el;
 }
 function texHTML(src,display){const s=document.createElement('span');tex(s,src,display);return s.innerHTML}
 /* inline math in prose: $...$ */
 function prose(t){return esc(t).replace(/\$([^$]+)\$/g,(m,x)=>texHTML(x.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"'),false))}
 /* Block 5 · Build 11 (Gerry approved 7:58 PM ET): a completed build (ch[n].built) unlocks every Code Law of that build, so second laws
    such as #17 (ch 9 sub 2) and #19 (ch 10 sub 2) no longer stay locked; saved progress with only subs:{1:true} is fixed too.
    Build 1 keeps its existing rule. */
 function buildDone(p,n,k){const c=((p&&p.ch)||{})[n]||{};if(n===1)return k===1?!!c.built:!!(c.subs||{})[k];return !!c.built||!!(c.subs||{})[k]}
 function unlocked(c,p){if(window.PW_ADMIN||(window.GH&&GH.demoOn&&GH.demoOn()))return true;if(buildDone(p||PW_STORE.get(),c.ch,c.sub))return true;if(window.GH){const ch=c.ch;if(typeof ch==='number'&&GH.buildDone)return GH.buildDone(ch);if(ch==='B11'&&GH.buildDone)return GH.buildDone(11);if(ch==='H'&&GH.hmDone)return GH.hmDone();if(ch==='med'&&GH.medDone)return GH.medDone();if(ch==='hf'&&GH.hfDone)return GH.hfDone();if(ch==='kh'&&GH.khDone)return GH.khDone();}return false}
 const KIND={law:'LAW',prop:'PROPOSITION',dep:'DEPRECATED',draw:'DRAWING CARD'}; /* GH: drawing cards pair a law with a live diagram */

 /* ---------- MATH TOOLS (reusable). Each tool: {title, def (tex), body(root) -> builds the interactive part} ---------- */
 const TOOLS={};
 TOOLS.sin={title:'sine',fn:Math.sin,def:'\\sin\\theta=\\dfrac{\\htmlClass{mt-opp}{\\text{opposite}}}{\\htmlClass{mt-hyp}{\\text{hypotenuse}}}',
  line:'Lean a ladder of length 1 at angle \u03b8: sin \u03b8 is how high it reaches. Flat (0\u00b0) gives 0, straight up (90\u00b0) gives 1, and sin 30\u00b0 = 0.5.',
  sides:['opp','hyp']};
TOOLS.cos={title:'cosine',fn:Math.cos,def:'\\cos\\theta=\\dfrac{\\htmlClass{mt-adj}{\\text{adjacent}}}{\\htmlClass{mt-hyp}{\\text{hypotenuse}}}',
  line:'The same ladder of length 1 at angle \u03b8: cos \u03b8 is how far out along the floor its foot reaches. Flat (0\u00b0) gives 1, straight up (90\u00b0) gives 0, and cos 60\u00b0 = 0.5.',
  sides:['adj','hyp']};
 TOOLS.tan={title:'tangent',fn:Math.tan,max:80,def:'\\tan\\theta=\\dfrac{\\htmlClass{mt-opp}{\\text{opposite}}}{\\htmlClass{mt-adj}{\\text{adjacent}}}',
  line:'tan \u03b8 is the steepness of a slope: how far up for each step across. 45\u00b0 gives 1 (one up for one across); near 90\u00b0 it shoots off towards infinity.',
  sides:['opp','adj']};
 TOOLS.ln={title:'logarithm and e',chip:'\\ln',log:true,def:'\\mathrm{e}^{\\,y}=x\\;\\iff\\;\\ln x=y,\\qquad \\mathrm{e}\\approx 2.718',
  line:'The logarithm undoes the exponent. ln x answers one question: \u201ce to what power gives x?\u201d The two curves are mirror images across the line y = x: drag the point along ln x and its twin on e\u02e3 follows, with x and y swapped.',
  line2:'e \u2248 2.718 is the natural growth number: something growing by its own size every moment grows like e\u02e3. Multiply x by e and ln x goes up by just 1, which is why logs tame huge ranges. log with no base usually means base 10 (log 1000 = 3); exp x is the same as e\u02e3.'};
 TOOLS.log=TOOLS.ln;
 function logTool(T,d){
  /* graph: x,y in [-3,4.6]; origin at (105,195), 38 px per unit; ln x and e^x mirror each other across y = x */
  const O=[105,195],K=38,gx=x=>O[0]+x*K,gy=y=>O[1]-y*K;
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+esc(T.title)+'</div>'+
   '<div class="eqd"></div>'+
   '<svg viewBox="0 0 300 300" class="lncurve" aria-label="Graphs of e to the x and ln x, mirror images across the line y equals x. Drag the point.">'+
   '<line class="ax" x1="0" y1="'+O[1]+'" x2="300" y2="'+O[1]+'"/><line class="ax" x1="'+O[0]+'" y1="0" x2="'+O[0]+'" y2="300"/>'+
   '<line class="mir" x1="'+gx(-2.7)+'" y1="'+gy(-2.7)+'" x2="'+gx(5.1)+'" y2="'+gy(5.1)+'"/>'+
   '<polyline class="ex" points=""/><polyline class="cv" points=""/><line class="link"/><line class="gx"/><line class="gy"/>'+
   '<circle class="hdl q" r="15"/><circle class="qd" r="6"/><circle class="hdl p" r="15"/><circle class="pt" r="6"/>'+
   '<text class="lbl-e" x="'+(gx(0.95)+6)+'" y="18">y = e\u02e3</text><text class="lbl-l" x="226" y="'+(gy(1.65)-8)+'">y = ln x</text><text class="lbl-m" x="240" y="'+(gy(2.9)+4)+'">y = x</text>'+
   '<text class="tk" x="'+(gx(1)-3)+'" y="'+(O[1]+14)+'">1</text><text class="tk" x="'+(O[0]-12)+'" y="'+(gy(1)+4)+'">1</text></svg>'+
   '<p class="cue"><b>LIVE</b>Drag the white ring along ln x (or the cyan dot on e\u02e3): its twin follows, mirrored across y = x.</p>'+
   '<div class="val" aria-live="polite"></div>'+
   '<label class="sl">x <input type="range" min="0" max="100" step="1" value="66" aria-label="x"></label>'+
   '<p class="int">'+esc(T.line)+'</p>'+
   '<div class="props"><div class="ph">KEY PROPERTIES</div><div class="pr"></div></div>'+
   '<p class="int sm">'+esc(T.line2)+'</p><div class="row"><button class="btn" type="button">CLOSE</button></div></div>';
  document.body.appendChild(d);tex(d.querySelector('.eqd'),T.def,true);
  const pr=d.querySelector('.pr');
  pr.innerHTML=[['\\ln(ab)=\\ln a+\\ln b','multiplying becomes adding'],['\\ln(a^n)=n\\,\\ln a','a power becomes a multiplier'],['\\ln 1=0','e\u2070 = 1'],['\\ln \\mathrm{e}=1','e\u00b9 = e']].map(x=>'<div class="prow"><span class="pt2">'+texHTML(x[0],false)+'</span><small>'+esc(x[1])+'</small></div>').join('');
  const svg=d.querySelector('svg'),inp=d.querySelector('input'),q=s=>svg.querySelector(s);
  const P1=[],P2=[];for(let i=0;i<=240;i++){const x=0.06+i*(4.6-0.06)/240;P1.push(gx(x).toFixed(1)+','+gy(Math.log(x)).toFixed(1))}
  for(let i=0;i<=240;i++){const y=-2.8+i*(1.53+2.8)/240;P2.push(gx(y).toFixed(1)+','+gy(Math.exp(y)).toFixed(1))}
  q('.cv').setAttribute('points',P1.join(' '));q('.ex').setAttribute('points',P2.join(' '));
  const LO=0.1,HI=4.5,toX=v=>LO*Math.pow(HI/LO,v/100),toV=x=>Math.round(100*Math.log(x/LO)/Math.log(HI/LO));
  let X=2;
  const set=(el,a,b,c,e)=>{el.setAttribute('x1',a);el.setAttribute('y1',b);el.setAttribute('x2',c);el.setAttribute('y2',e)};
  function draw(){const y=Math.log(X),px=gx(X),py=gy(y),qx=gx(y),qy=gy(X);
   ['.p','.pt'].forEach(s=>{q(s).setAttribute('cx',px);q(s).setAttribute('cy',py)});['.q','.qd'].forEach(s=>{q(s).setAttribute('cx',qx);q(s).setAttribute('cy',qy)});
   set(q('.link'),px,py,qx,qy);set(q('.gx'),px,O[1],px,py);set(q('.gy'),O[0],qy,qx,qy);
   d.querySelector('.val').innerHTML='<span class="mt-ln">'+texHTML('\\ln '+X.toFixed(2)+'='+y.toFixed(2),false)+'</span> \u00b7 <span class="mt-ex">'+texHTML('\\mathrm{e}^{'+y.toFixed(2)+'}='+X.toFixed(2),false)+'</span>';
   inp.value=toV(X)}
  function fromPt(e){const b=svg.getBoundingClientRect(),sx=(e.clientX-b.left)*300/b.width,sy=(e.clientY-b.top)*300/b.height;
   const ux=(sx-O[0])/K,uy=(O[1]-sy)/K;
   X=uy>ux?Math.exp(Math.max(-2.3,Math.min(1.5,ux))):ux; /* above y=x: dragging the e^x point, its x is ln X */
   X=Math.max(LO,Math.min(HI,X));draw()}
  let drag=false;
  svg.addEventListener('pointerdown',e=>{drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}fromPt(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(drag)fromPt(e)});
  ['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>drag=false));
  inp.addEventListener('input',()=>{X=toX(+inp.value);draw()});
  d.querySelector('button').onclick=closeTool;d.addEventListener('click',e=>{if(e.target===d)closeTool()});
  draw()}

 /* VECTOR explainer (owner patch, M3): size + direction, components, tip-to-tail adding. Calculus-free. */
 TOOLS.vec={title:'vectors',label:'VECTOR',chip:'\\overset{\\to}{v}',vec:true,def:'\\text{vector}=\\text{size}+\\text{direction}',
  line:'A vector is a number with a direction, drawn as an arrow: the length is its size (magnitude), the way it points is its direction. A plain number with no direction is a scalar. Temperature is a scalar (20 \u00b0C points nowhere); wind is a vector (20 km/h from the west). Force, velocity, momentum, gravity and the electric and magnetic fields are all vectors.',
  line2:'Notation: a vector letter is printed bold (F) or with an arrow on top. Its size alone is written |F| or just F in plain type. A hat means a unit vector: size exactly 1, direction only; r\u0302 is \u201cone step pointing away from the source\u201d. Every vector splits into an x part and a y part (the dimmed legs), like the sides of a right triangle.',
  line3:'Forces and fields add tip-to-tail: put the second arrow\u2019s tail on the first arrow\u2019s tip, and the total (the resultant) runs from the first tail to the last tip. Two 3 N pushes can make 6 N, 0 N, or anything between, depending on their directions.',
  deep:'In DEEP CODE, \u2207\u00b7 (divergence) and \u2207\u00d7 (curl) act on a vector field: an arrow like these at every point in space. Divergence asks whether the arrows spread out from a point; curl asks whether they swirl around it.'};
 function vecTool(T,d){
  const O=[150,150],K=26,U=x=>x/K;
  const deep=deepOn();
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+esc(T.title)+'</div><div class="eqd"></div>'+
   '<div class="vgrid"><div><svg viewBox="0 0 300 300" class="vecsv v1" aria-label="An arrow from the origin. Drag its tip; its x and y parts are shown as dimmed legs.">'+
   '<defs><marker id="vh1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E0A48A"/></marker>'+
   '<marker id="vh2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#4FD8EB"/></marker>'+
   '<marker id="vh3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E6ECF5"/></marker></defs>'+
   '<line class="ax" x1="0" y1="150" x2="300" y2="150"/><line class="ax" x1="150" y1="0" x2="150" y2="300"/>'+
   '<line class="vxl dim"/><line class="vyl dim"/><path class="varc"/><line class="va" marker-end="url(#vh1)"/><text class="vt"></text><circle class="hdl" r="16"/></svg>'+
   '<div class="val v1v" aria-live="polite"></div></div>'+
   '<div><svg viewBox="0 0 300 300" class="vecsv v2" aria-label="Adding two arrows tip to tail. Drag either tip; the green resultant runs from the first tail to the last tip.">'+
   '<line class="ax" x1="0" y1="150" x2="300" y2="150"/><line class="ax" x1="150" y1="0" x2="150" y2="300"/>'+
   '<line class="vr" marker-end="url(#vh3)"/><line class="va" marker-end="url(#vh1)"/><line class="vb" marker-end="url(#vh2)"/>'+
   '<text class="ta">A</text><text class="tb">B</text><text class="tr">A + B</text><circle class="hdl ha" r="16"/><circle class="hdl hb" r="16"/></svg>'+
   '<div class="val v2v" aria-live="polite"></div></div></div>'+
   '<p class="cue"><b>LIVE</b>Drag the white rings at the arrow tips. Left: one arrow splits into its x and y parts. Right: move A or B and the green A + B follows, tip to tail.</p>'+
   '<p class="int">'+esc(T.line)+'</p>'+
   '<div class="props"><div class="ph">NOTATION</div><div class="pr"></div></div>'+
   '<p class="int sm">'+esc(T.line2)+'</p><p class="int sm">'+esc(T.line3)+'</p>'+(deep?'<p class="int sm deepv">'+esc(T.deep)+'</p>':'')+
   '<div class="row"><button class="btn" type="button">CLOSE</button></div></div>';
  document.body.appendChild(d);tex(d.querySelector('.eqd'),T.def,true);
  d.querySelector('.pr').innerHTML=[['\\mathbf{F}\\;\\text{or}\\;\\overset{\\to}{F}','a vector: size and direction'],['|\\overset{\\to}{F}|\\;\\text{or}\\;F','its size only (a plain number)'],['\\overset{\\wedge}{r}','unit vector: size 1, direction only'],['\\overset{\\to}{A}+\\overset{\\to}{B}','add tip-to-tail']].map(x=>'<div class="prow"><span class="pt2">'+texHTML(x[0],false)+'</span><small>'+esc(x[1])+'</small></div>').join('');
  const s1=d.querySelector('.v1'),s2=d.querySelector('.v2'),q1=s=>s1.querySelector(s),q2=s=>s2.querySelector(s);
  const ln=(el,a,b,c,e)=>{el.setAttribute('x1',a);el.setAttribute('y1',b);el.setAttribute('x2',c);el.setAttribute('y2',e)};
  let P=[230,70],A=[220,120],B=[240,40];
  function draw1(){const dx=P[0]-O[0],dy=O[1]-P[1],m=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;
   ln(q1('.va'),O[0],O[1],P[0],P[1]);ln(q1('.vxl'),O[0],O[1],P[0],O[1]);ln(q1('.vyl'),P[0],O[1],P[0],P[1]);
   const r=30,a=Math.atan2(dy,dx);q1('.varc').setAttribute('d','M'+(O[0]+r)+','+O[1]+' A'+r+','+r+' 0 0 '+(dy>=0?0:1)+' '+(O[0]+r*Math.cos(a))+','+(O[1]-r*Math.sin(a)));
   const t=q1('.vt');t.setAttribute('x',P[0]+(dx>=0?8:-40));t.setAttribute('y',P[1]-8);t.textContent='v';
   q1('.hdl').setAttribute('cx',P[0]);q1('.hdl').setAttribute('cy',P[1]);
   d.querySelector('.v1v').innerHTML='<span class="mt-opp">size '+U(m).toFixed(1)+'</span> \u00b7 <span class="mt-hyp">angle '+Math.round(ang)+'\u00b0</span> \u00b7 <span class="mt-adj">x part '+U(dx).toFixed(1)+' \u00b7 y part '+U(dy).toFixed(1)+'</span>'}
  function draw2(){ln(q2('.va'),O[0],O[1],A[0],A[1]);ln(q2('.vb'),A[0],A[1],B[0],B[1]);ln(q2('.vr'),O[0],O[1],B[0],B[1]);
   q2('.ha').setAttribute('cx',A[0]);q2('.ha').setAttribute('cy',A[1]);q2('.hb').setAttribute('cx',B[0]);q2('.hb').setAttribute('cy',B[1]);
   const pl=(c,x,y)=>{const t=q2(c);t.setAttribute('x',x);t.setAttribute('y',y)};pl('.ta',(O[0]+A[0])/2-14,(O[1]+A[1])/2-6);pl('.tb',(A[0]+B[0])/2+8,(A[1]+B[1])/2);pl('.tr',(O[0]+B[0])/2-46,(O[1]+B[1])/2+16);
   const a=Math.hypot(A[0]-O[0],A[1]-O[1]),b=Math.hypot(B[0]-A[0],B[1]-A[1]),r=Math.hypot(B[0]-O[0],B[1]-O[1]);
   d.querySelector('.v2v').innerHTML='<span class="mt-opp">|A| '+U(a).toFixed(1)+'</span> + <span class="mt-hyp">|B| '+U(b).toFixed(1)+'</span> \u2192 <span class="mt-ln">|A+B| '+U(r).toFixed(1)+'</span>'+(Math.abs(r-(a+b))<0.5?' (same direction: sizes add)':'')}
  const pt=(sv,e)=>{const b=sv.getBoundingClientRect();return [Math.max(8,Math.min(292,(e.clientX-b.left)*300/b.width)),Math.max(8,Math.min(292,(e.clientY-b.top)*300/b.height))]};
  let d1=false;s1.addEventListener('pointerdown',e=>{d1=true;try{s1.setPointerCapture(e.pointerId)}catch(_){}P=pt(s1,e);draw1();e.preventDefault()});
  s1.addEventListener('pointermove',e=>{if(d1){P=pt(s1,e);draw1()}});['pointerup','pointercancel'].forEach(n=>s1.addEventListener(n,()=>d1=false));
  let d2=null;s2.addEventListener('pointerdown',e=>{const p=pt(s2,e),da=Math.hypot(p[0]-A[0],p[1]-A[1]),db=Math.hypot(p[0]-B[0],p[1]-B[1]);d2=da<db?'A':'B';
   try{s2.setPointerCapture(e.pointerId)}catch(_){}move2(p);e.preventDefault()});
  function move2(p){if(d2==='A'){const dx=p[0]-A[0],dy=p[1]-A[1];A=p;B=[Math.max(8,Math.min(292,B[0]+dx)),Math.max(8,Math.min(292,B[1]+dy))]}else B=p;draw2()}
  s2.addEventListener('pointermove',e=>{if(d2)move2(pt(s2,e))});['pointerup','pointercancel'].forEach(n=>s2.addEventListener(n,()=>d2=null));
  d.querySelector('button').onclick=closeTool;d.addEventListener('click',e=>{if(e.target===d)closeTool()});
  d._set=(a,b,c)=>{if(a)P=a;if(b)A=b;if(c)B=c;draw1();draw2()};
  draw1();draw2()}

 /* ELLIPSE explainer (v22): r1 + r2 = 2a live, with the Sun at one focus. Drag the planet or the empty focus. */
 TOOLS.ellipse={title:'ellipse',label:'ELLIPSE',ell:true,def:'\\htmlClass{mt-opp}{r_1}+\\htmlClass{mt-hyp}{r_2}=2a,\\qquad e=\\dfrac{c}{a}',
  line:'An ellipse is every point whose two distances to the focus points add up to the same total, 2a: the string-and-two-pins trick. The body being orbited (the Sun, or Mars) sits at one focus; the other focus is empty.',
  line2:'a is half the long width (the semi-major axis); c is how far each focus sits from the centre. The eccentricity e = c/a says how stretched the orbit is: 0 is a circle (both foci meet in the middle), close to 1 is a long thin cigar. Earth\u2019s orbit has e \u2248 0.017, practically a circle; Mars\u2019s is 0.093; the Earth-to-Mars transfer ellipse is about 0.21; Halley\u2019s comet 0.97.'};
 function ellTool(T,d){
  const CX=160,CY=115,A=125;let e=0.5,t=1.1;
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+esc(T.title)+'</div><div class="eqd"></div>'+
   '<svg viewBox="0 0 320 230" class="ellsv" aria-label="An ellipse with the Sun at one focus. Drag the planet around the orbit, or the empty focus to change the stretch.">'+
   '<line class="ax" x1="10" y1="'+CY+'" x2="310" y2="'+CY+'"/><ellipse class="orb" cx="'+CX+'" cy="'+CY+'"/>'+
   '<line class="r1"/><line class="r2"/><circle class="sun" r="9"/><circle class="f2" r="6"/><circle class="hdl hf" r="16"/>'+
   '<circle class="pl" r="8"/><circle class="hdl hp" r="16"/><text class="t1"></text><text class="t2"></text><text class="tf1">Sun</text><text class="tf2">empty focus</text></svg>'+
   '<p class="cue"><b>LIVE</b>Drag the ship around its orbit: r\u2081 and r\u2082 trade length, but their sum never changes. Drag the hollow ring (the empty focus) or the slider to stretch the ellipse.</p>'+
   '<div class="val" aria-live="polite"></div>'+
   '<label class="sl">e <input type="range" min="0" max="90" step="1" value="50" aria-label="Eccentricity"></label>'+
   '<p class="int">'+esc(T.line)+'</p><p class="int sm">'+esc(T.line2)+'</p><div class="row"><button class="btn" type="button">CLOSE</button></div></div>';
  document.body.appendChild(d);tex(d.querySelector('.eqd'),T.def,true);
  const svg=d.querySelector('svg'),inp=d.querySelector('input'),q=s=>svg.querySelector(s);
  const at=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
  function draw(){const c=A*e,b=A*Math.sqrt(1-e*e),px=CX+A*Math.cos(t),py=CY-b*Math.sin(t),f1=CX+c,f2=CX-c;
   at(q('.orb'),{rx:A,ry:b.toFixed(1)});at(q('.sun'),{cx:f1,cy:CY});at(q('.f2'),{cx:f2,cy:CY});at(q('.hf'),{cx:f2,cy:CY});
   at(q('.pl'),{cx:px,cy:py});at(q('.hp'),{cx:px,cy:py});
   at(q('.r1'),{x1:f1,y1:CY,x2:px,y2:py});at(q('.r2'),{x1:f2,y1:CY,x2:px,y2:py});
   const r1=Math.hypot(px-f1,py-CY)/A,r2=Math.hypot(px-f2,py-CY)/A;
   at(q('.t1'),{x:((f1+px)/2+6).toFixed(0),y:((CY+py)/2-6).toFixed(0)});q('.t1').textContent='r\u2081';
   at(q('.t2'),{x:((f2+px)/2-22).toFixed(0),y:((CY+py)/2-6).toFixed(0)});q('.t2').textContent='r\u2082';
   const ly=CY+(py>CY?-24:32);at(q('.tf1'),{x:f1-12,y:ly});at(q('.tf2'),{x:f2-38,y:ly+(e<0.12?(py>CY?-16:16):0)});
   d.querySelector('.val').innerHTML='<span class="mt-opp">r\u2081 '+r1.toFixed(2)+'</span> + <span class="mt-hyp">r\u2082 '+r2.toFixed(2)+'</span> = <b>'+(r1+r2).toFixed(2)+'</b> = 2a \u00b7 e = '+e.toFixed(2)+(e<0.02?' (a circle)':'')+' <small>(a = 1)</small>';
   inp.value=Math.round(e*100)}
  let drag=null;
  const P=ev=>{const r=svg.getBoundingClientRect();return [(ev.clientX-r.left)*320/r.width,(ev.clientY-r.top)*230/r.height]};
  function mv(p){if(drag==='f')e=Math.max(0,Math.min(0.9,(CX-p[0])/A));else{const b=A*Math.sqrt(1-e*e);t=Math.atan2((CY-p[1])/Math.max(b,1),(p[0]-CX)/A)}draw()}
  svg.addEventListener('pointerdown',ev=>{const p=P(ev),c=A*e,b=A*Math.sqrt(1-e*e),pp=[CX+A*Math.cos(t),CY-b*Math.sin(t)];
   drag=Math.hypot(p[0]-(CX-c),p[1]-CY)<Math.hypot(p[0]-pp[0],p[1]-pp[1])?'f':'p';try{svg.setPointerCapture(ev.pointerId)}catch(_){}mv(p);ev.preventDefault()});
  svg.addEventListener('pointermove',ev=>{if(drag)mv(P(ev))});['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>drag=null));
  inp.addEventListener('input',()=>{e=+inp.value/100;draw()});
  d.querySelector('button').onclick=closeTool;d.addEventListener('click',ev=>{if(ev.target===d)closeTool()});
  d._set=(ee,tt)=>{if(ee!=null)e=ee;if(tt!=null)t=tt;draw()};d._get=()=>({e,t});draw()}

 /* ROCKET EQUATION explainer (Get Home, new): drag the mass ratio along the ln curve; delta-v and the propellant share update live. No calculus. */
 TOOLS.rocket={title:'the rocket equation',label:'ROCKET EQ',rocket:true,def:'\\Delta v=v_e\\,\\ln\\dfrac{m_0}{m_f}',
  line:'Drag the ring along the curve. Going from a mass ratio of 1 to 2 buys exactly as much \u0394v as going from 2 to 4, or from 4 to 8: every doubling adds the same v\u2091 \u00d7 ln 2 \u2248 0.69 v\u2091. That is the logarithm at work, and why speed gets expensive fast.',
  line2:'Extremes: no propellant (ratio 1) gives zero \u0394v. A ratio of 3 with v\u2091 = 3.7 km/s gives about 4.1 km/s, roughly Mars surface to low orbit. One stage from Earth to orbit (about 9.4 km/s) needs a ratio near 13: 92% of the rocket would be propellant. That is why rockets drop stages. Notation: the top mass, m\u2080, is the full mass at ignition; the bottom one is the mass at burnout; v\u2091 is the exhaust speed.'};
 function rocketTool(T,d){
  const VE=3.7,X0=38,X1=250,Y0=196,Y1=14,RMAX=14,LMAX=Math.log(RMAX),gx=R=>X0+(R-1)/(RMAX-1)*(X1-X0),gy=L=>Y0-L/LMAX*(Y0-Y1);
  let R=3;
  const refs=[[4.1,'Mars \u2192 low orbit'],[9.4,'Earth \u2192 low orbit']];
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+esc(T.title)+'</div><div class="eqd"></div>'+
   '<svg viewBox="0 0 320 230" class="rktsv" aria-label="The curve delta-v over exhaust speed equals ln of the mass ratio. Drag the ring along it; the tank bar shows how much of the rocket is propellant.">'+
   '<line class="ax" x1="'+X0+'" y1="'+Y0+'" x2="'+X1+'" y2="'+Y0+'"/><line class="ax" x1="'+X0+'" y1="'+Y0+'" x2="'+X0+'" y2="'+Y1+'"/>'+
   refs.map((r,i)=>'<line class="ref" x1="'+X0+'" x2="'+X1+'" y1="'+gy(r[0]/VE).toFixed(1)+'" y2="'+gy(r[0]/VE).toFixed(1)+'"/><text class="rt" text-anchor="'+(i?'start':'end')+'" x="'+(i?X0+4:X1)+'" y="'+(gy(r[0]/VE)-4).toFixed(1)+'">'+r[1]+' \u2248 '+r[0]+' km/s</text>').join('')+
   '<polyline class="cv" points=""/><line class="gx"/><line class="gy"/>'+
   [1,2,4,8,13].map(v=>'<text class="tk" x="'+(gx(v)-4).toFixed(1)+'" y="'+(Y0+14)+'">'+v+'</text>').join('')+
   '<text class="tk" x="'+(X1-92)+'" y="'+(Y0+27)+'">mass ratio: full \u00f7 empty</text><text class="tk" x="2" y="'+(Y1+2)+'">\u0394v</text>'+
   '<rect class="tank" x="276" y="'+Y1+'" width="30" height="'+(Y0-Y1)+'" rx="6"/><rect class="prop" x="279" width="24" rx="4"/><text class="tk" x="270" y="'+(Y0+14)+'">propellant</text><text class="pp" x="291" text-anchor="middle"></text>'+
   '<circle class="hdl" r="16"/><circle class="pt" r="6"/></svg>'+
   '<p class="cue"><b>LIVE</b>Drag the white ring along the curve (or use the slider): watch \u0394v climb slowly while the propellant bar fills fast.</p>'+
   '<div class="val" aria-live="polite"></div>'+
   '<label class="sl">full \u00f7 empty <input type="range" min="100" max="1400" step="5" value="300" aria-label="Mass ratio"></label>'+
   '<p class="int">'+esc(T.line)+'</p><p class="int sm">'+esc(T.line2)+'</p><div class="row"><button class="btn" type="button">CLOSE</button></div></div>';
  document.body.appendChild(d);tex(d.querySelector('.eqd'),T.def,true);
  const svg=d.querySelector('svg'),inp=d.querySelector('input'),q=s=>svg.querySelector(s);
  const P=[];for(let i=0;i<=200;i++){const r=1+i*(RMAX-1)/200;P.push(gx(r).toFixed(1)+','+gy(Math.log(r)).toFixed(1))}q('.cv').setAttribute('points',P.join(' '));
  const at=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
  function draw(){const L=Math.log(R),px=gx(R),py=gy(L),f=1-1/R,H=Y0-Y1-6;
   at(q('.hdl'),{cx:px,cy:py});at(q('.pt'),{cx:px,cy:py});at(q('.gx'),{x1:px,y1:Y0,x2:px,y2:py});at(q('.gy'),{x1:X0,y1:py,x2:px,y2:py});
   at(q('.prop'),{y:(Y0-3-H*f).toFixed(1),height:(H*f).toFixed(1)});const pp=q('.pp');pp.textContent=Math.round(f*100)+'%';pp.setAttribute('y',Math.max(Y1+14,Y0-3-H*f-6).toFixed(1));
   d.querySelector('.val').innerHTML=texHTML('\\ln '+R.toFixed(2)+'='+L.toFixed(2),false)+' \u00b7 '+texHTML('\\Delta v='+VE+'\\times'+L.toFixed(2)+'\\approx'+(VE*L).toFixed(1)+'\\ \\text{km/s}',false)+' \u00b7 <b>'+Math.round(f*100)+'%</b> propellant <small>(v\u2091 = 3.7 km/s, methane and oxygen)</small>';
   inp.value=Math.round(R*100)}
  function fromPt(e){const b=svg.getBoundingClientRect(),sx=(e.clientX-b.left)*320/b.width;R=Math.max(1,Math.min(RMAX,1+(sx-X0)/(X1-X0)*(RMAX-1)));draw()}
  let drag=false;
  svg.addEventListener('pointerdown',e=>{drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}fromPt(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(drag)fromPt(e)});['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>drag=false));
  inp.addEventListener('input',()=>{R=+inp.value/100;draw()});
  d.querySelector('button').onclick=closeTool;d.addEventListener('click',e=>{if(e.target===d)closeTool()});
  d._set=r=>{R=r;draw()};d._get=()=>R;draw()}
 /* v29 (owner t-Fix9; newton2 kept in LITE too, owner t99u: swinging a ball changes only the direction of the velocity): the VECTOR explainer shows only where the card really uses vectors: arrow/hat notation in the equation or legend, a legend that says
    direction/arrow/pointing/vector, or (equation-free cards) prose that does. It no longer fires on bare words like force, velocity, field, pull or acceleration (e.g. the II.3 parabola card). */
 const VCUE=/\b(directions?|arrows?|pointing|points|vectors?)\b/i;
 function isVecSym(x){return !!x&&(/\\vec|\\hat/.test(x[1]||'')||VCUE.test(x[2]||''))}
 /* which math tools a card needs: automatic, from the equation shown (LITE or DEEP) and its legend */
 function toolsOf(c,src){const t=[src||'',...(c.sym||[]).map(x=>x[1]),...(deepOn()&&c.eqFull?(c.symFull||[]).map(x=>x[1]):[])].join(' ');
  const out=(c.tools||[]).slice();
  if(/\\Sin|\\sin(?![a-z])/.test(t))out.push('sin');if(/\\cos(?![a-z])/.test(t))out.push('cos');if(/\\tan(?![a-z])/.test(t))out.push('tan');
  if(/\\ln(?![a-z])|\\log(?![a-z])|\\exp(?![a-z])|(^|[^a-zA-Z\\])e\^|\\mathrm\{e\}\^/.test(t))out.push('ln');
  if(/\\vec|\\hat|\\mathbf|\\Ddiv|\\Dcurl|\\Dn(?![a-z])/.test(t)||(!c.eq&&VCUE.test([c.plain,c.line,c.line2,c.deep].join(' ')))||[...(c.sym||[]),...(deepOn()&&c.eqFull?(c.symFull||[]):[])].some(isVecSym)||c.id==='newton2')out.push('vec');
   if(/\\Delta\s*v|\\S\{dv\}/.test(t)&&/\\ln(?![a-z])/.test(t))out.push('rocket');
  return out.filter((x,i)=>out.indexOf(x)===i&&TOOLS[x])}
 /* GH: wrapper lays every pop-up out in two columns (no scrolling) and lets data files add tools with T.build */
 function mathTool(name){mathTool0(name);const d=document.getElementById('sc-tool');if(d&&window.PW_TOOL_LAYOUT)window.PW_TOOL_LAYOUT(d)}
 function mathTool0(name){
  const T=TOOLS[name];if(!T)return;
  closeTool();
  const d=document.createElement('div');d.id='sc-tool';d.setAttribute('role','dialog');d.setAttribute('aria-label','Math tool: '+T.title);d.dataset.tool=name==='log'?'ln':name;
  if(T.log)return logTool(T,d);
  if(T.vec)return vecTool(T,d);
  if(T.ell)return ellTool(T,d);
  if(T.rocket)return rocketTool(T,d);
  if(T.build){document.body.appendChild(d);return T.build(T,d,{tex,texHTML,esc,closeTool})}
  const MAX=T.max||90;
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+esc(T.title)+'</div>'+
   '<svg viewBox="0 0 320 210" class="tri" aria-label="Right triangle with angle theta">'+
   '<polygon class="fill" points=""/><line class="adj"/><line class="opp"/><line class="hyp"/><path class="arc"/><rect class="sq" width="12" height="12"/>'+
   '<text class="lt"></text><text class="lo">opposite</text><text class="lh">hypotenuse</text><text class="la">adjacent</text>'+
   '<circle class="hdl" r="16"/><circle class="hdl2" r="6"/></svg>'+
   '<p class="cue"><b>LIVE</b>Drag the white dot at the ladder\u2019s tip (or slide the angle) to see '+esc(T.title)+' change for yourself.</p>'+
   '<div class="eqd"></div><div class="val" aria-live="polite"></div>'+
   '<label class="sl">angle <input type="range" min="0" max="'+MAX+'" step="1" value="30" aria-label="Angle in degrees"></label>'+
   '<p class="int">'+esc(T.line)+'</p><div class="row"><button class="btn" type="button">CLOSE</button></div></div>';
  document.body.appendChild(d);
  tex(d.querySelector('.eqd'),T.def,true);
  const svg=d.querySelector('svg'),inp=d.querySelector('input'),q=s=>svg.querySelector(s);
  ['adj','opp','hyp'].forEach(k=>{const on=T.sides.indexOf(k)>=0;q('.'+k).classList.toggle('dim',!on);q('.l'+k[0]).classList.toggle('dim',!on)});
  const A=[40,180],LEN=230;let deg=30;
  function draw(){
   const r=deg*Math.PI/180,B=[A[0]+LEN*Math.cos(r),A[1]],C=[A[0]+LEN*Math.cos(r),A[1]-LEN*Math.sin(r)];
   const set=(el,a,b)=>{el.setAttribute('x1',a[0]);el.setAttribute('y1',a[1]);el.setAttribute('x2',b[0]);el.setAttribute('y2',b[1])};
   set(q('.adj'),A,B);set(q('.opp'),B,C);set(q('.hyp'),A,C);
   q('.fill').setAttribute('points',[A,B,C].map(p=>p.join(',')).join(' '));
   const ar=40;q('.arc').setAttribute('d','M'+(A[0]+ar)+','+A[1]+' A'+ar+','+ar+' 0 0 0 '+(A[0]+ar*Math.cos(r))+','+(A[1]-ar*Math.sin(r)));
   const sq=q('.sq');sq.setAttribute('x',B[0]-12);sq.setAttribute('y',B[1]-12);sq.style.display=deg>3&&deg<87?'':'none';
   const lt=q('.lt');lt.setAttribute('x',A[0]+48);lt.setAttribute('y',A[1]-8);lt.textContent='\u03b8 = '+deg+'\u00b0';
   const lo=q('.lo');lo.setAttribute('x',Math.min(B[0]+8,250));lo.setAttribute('y',(B[1]+C[1])/2+4);
   const lh=q('.lh');lh.setAttribute('x',(A[0]+C[0])/2-70);lh.setAttribute('y',(A[1]+C[1])/2-10);
   const la=q('.la');la.setAttribute('x',(A[0]+B[0])/2-28);la.setAttribute('y',A[1]+20);
   ['.hdl','.hdl2'].forEach(s=>{q(s).setAttribute('cx',C[0]);q(s).setAttribute('cy',C[1])});
   const v=T.fn(r),L={hyp:['mt-hyp','hypotenuse',1],opp:['mt-opp','opposite',Math.sin(r)],adj:['mt-adj','adjacent',Math.cos(r)]};
   d.querySelector('.val').innerHTML=T.sides.map(k=>'<span class="'+L[k][0]+'">'+L[k][1]+' '+L[k][2].toFixed(2)+'</span>').join(' \u00b7 ')+' \u2192 '+texHTML('\\'+name+'\\,'+deg+'^{\\circ}='+v.toFixed(2),false);
   inp.value=deg;
  }
  function fromPt(e){const b=svg.getBoundingClientRect(),x=(e.clientX-b.left)*320/b.width,y=(e.clientY-b.top)*210/b.height;
   deg=Math.max(0,Math.min(MAX,Math.round(Math.atan2(A[1]-y,x-A[0])*180/Math.PI)));draw()}
  let drag=false;
  svg.addEventListener('pointerdown',e=>{drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}fromPt(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(drag)fromPt(e)});
  ['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>drag=false));
  inp.addEventListener('input',()=>{deg=+inp.value;draw()});
  d.querySelector('button').onclick=closeTool;d.addEventListener('click',e=>{if(e.target===d)closeTool()});
  draw();
 }
 function closeTool(){const o=document.getElementById('sc-tool');if(o)o.remove()}

 /* ---------- scroll only where needed: toggle .more on the host when the scroller overflows (owner, v11) ---------- */
 function fitHint(sc,host){if(!sc)return;
  const upd=()=>{const over=sc.scrollHeight>sc.clientHeight+2;host.classList.toggle('scrolls',over);host.classList.toggle('more',over&&sc.scrollTop+sc.clientHeight<sc.scrollHeight-6)};
  sc.addEventListener('scroll',upd,{passive:true});
  if(window.ResizeObserver){const ro=new ResizeObserver(upd);ro.observe(sc);[...sc.children].forEach(ch=>ro.observe(ch))}
  window.addEventListener('resize',upd);requestAnimationFrame(upd);setTimeout(upd,300);return upd}

 /* ---------- card detail with tap-a-symbol legend ---------- */
 function symsOf(c){if(!(deepOn()&&c.eqFull))return c.sym||[];
  const keys=[];(c.eqFull.match(/\\S\{([^}]+)\}/g)||[]).forEach(m=>{const k=m.slice(3,-1);if(keys.indexOf(k)<0)keys.push(k)});
  return keys.map(k=>(c.symFull||[]).find(x=>x[0]===k)||(c.sym||[]).find(x=>x[0]===k)).filter(Boolean)}
 function opsOf(c){if(!(deepOn()&&c.eqFull))return [];const t=c.eqFull;
  return OPS.filter(o=>new RegExp(o[0].replace(/\\/g,'\\\\')+'(?![a-zA-Z])').test(t))}
 function hi(root,key){
  root.querySelectorAll('.on-sym').forEach(e=>e.classList.remove('on-sym'));
  if(!key)return;
  if(key.indexOf('op:')===0){const k=key.slice(3);root.querySelectorAll('.o-'+k+',[data-op="'+k+'"]').forEach(e=>e.classList.add('on-sym'));
   const o=OPS.find(x=>x[1]===k),m=root.querySelector('.symmsg');if(m&&o)m.innerHTML=texHTML(o[2])+' <b>'+esc(o[3])+'</b>: '+prose(o[4]);return}
  root.querySelectorAll('.s-'+key+',[data-k="'+key+'"]').forEach(e=>e.classList.add('on-sym'));
  const m=root.querySelector('.symmsg');const s=(root._syms||root._card.sym||[]).find(x=>x[0]===key);
  if(m&&s)m.innerHTML=texHTML(s[1])+' <b>'+prose(s[2])+'</b>'+(s[3]?' <span class="u">unit: '+prose(s[3])+'</span>':'');
  if(m&&s&&isVecSym(s)){const b=document.createElement('button');b.type='button';b.className='chip tool vlink';b.dataset.tool='vec';b.innerHTML='a vector <small>size + direction ›</small>';b.onclick=()=>mathTool('vec');m.appendChild(document.createTextNode(' '));m.appendChild(b)}
 }
 function detail(c,box,peek){box._peek=!!peek;FD=!!peek;try{return detail0(c,box)}finally{FD=false}}
 function unpeek(box){if(box&&box._peek&&box._card){detail(box._card,box,false);const s=box.querySelector('.dbody');if(s)s.scrollTop=0;return true}return false}
 function detail0(c,box){
  box._card=c;const deep=deepOn(),hasF=!!c.eqFull,E=eqOf(c),syms=symsOf(c),ops=opsOf(c),tl=toolsOf(c,E);box._syms=syms;
  const bon=c.bonus?'<div class="bonus">BONUS: '+prose(c.bonus)+'</div>':'';
  let note='';
  if(c.eq&&deep&&hasF)note='<div class="deepnote"><b>'+esc(window.PW_SC_FULL_LABEL||'DEEP CODE')+'</b>'+(c.deepBonus?' <span class="dbon">BONUS</span>':'')+(c.fullNote?' '+prose(c.fullNote):'')+'<div class="litewas">LITE: <span class="lw"></span></div></div>';
  else if(c.eq&&deep)note='<div class="samenote">Same in LITE and '+esc(window.PW_SC_FULL_LABEL||'DEEP CODE')+': this law has no deeper notation.</div>';
  else if(c.eq&&hasF)note='<div class="samenote deepoffer"><button type="button" class="btn deepbtn">SEE THIS CARD IN '+esc(window.PW_SC_FULL_LABEL||'DEEP CODE')+' \u203a</button><span>Only this card; your switch stays on LITE.</span></div>';
  if(box._peek)note='<div class="peekbar"><span><b>'+esc(window.PW_SC_FULL_LABEL||'DEEP CODE')+' PREVIEW</b> this card only; you are still in LITE</span><button type="button" class="btn peekback">\u25c2 BACK TO LITE CARD</button></div>'+note;
  box.innerHTML='<div class="dtop"><div class="dh"><span class="kind k-'+c.kind+'">'+KIND[c.kind]+'</span><span class="tp">'+esc(c.topic)+' \u00b7 '+(c.b||('BUILD '+c.ch))+'</span></div>'+
   '<h2>'+esc(c.title)+'</h2>'+(c.kind==='dep'?'<div class="stamp">DEPRECATED</div>':'')+'</div><div class="dbody">'+
   '<p class="plain">'+prose(c.plain)+'</p>'+
   (c.eq?'<div class="eq'+(deep&&hasF?' deep':'')+'" role="group" aria-label="Equation, tap a symbol"></div>':'')+note+
   (syms.length||tl.length||ops.length?'<div class="leg">'+syms.map(s=>'<button type="button" class="chip" data-k="'+esc(s[0])+'"></button>').join('')+
     tl.map(t=>'<button type="button" class="chip tool" data-tool="'+t+'">'+(TOOLS[t].label?'<b class="tlab">'+esc(TOOLS[t].label)+'</b>':texHTML(TOOLS[t].chip||'\\'+t))+' <small>what is it?</small></button>').join('')+'</div>'+
     (ops.length?'<div class="leg opkey"><span class="opk">SYMBOL KEY</span>'+ops.map(o=>'<button type="button" class="chip op" data-op="'+o[1]+'">'+texHTML(o[2])+' <small>'+esc(o[3])+'</small></button>').join('')+'</div>':'')+
     '<div class="symmsg">Tap a symbol to see what it means.</div>':'')+
   '<h3>WORKED EXAMPLE</h3><p>'+prose(c.ex)+'</p>'+
   '<h3>WHO &amp; WHEN</h3><p>'+prose(c.who)+' \u00b7 '+esc(c.when)+'</p>'+
   '<h3>'+(c.kind==='dep'?'PATCHED BY':'LIMITS / PATCHED LATER')+'</h3><p>'+prose(c.limits)+'</p>'+bon+'</div><div class="morehint" aria-hidden="true">MORE BELOW ▾</div>';
  if(c.eq)tex(box.querySelector('.eq'),E,true);
  const lw=box.querySelector('.litewas .lw');if(lw)tex(lw,c.eq,false);
  box.querySelectorAll('.chip[data-k]').forEach(b=>{const s=syms.find(x=>x[0]===b.dataset.k);b.innerHTML=texHTML(s[1]);b.setAttribute('aria-label',s[2].replace(/\$/g,''));b.onclick=()=>hi(box,b.dataset.k)});
  box.querySelectorAll('.chip.op').forEach(b=>b.onclick=()=>hi(box,'op:'+b.dataset.op));
  box.querySelectorAll('.chip.tool').forEach(b=>b.onclick=()=>{FD=!!box._peek;try{mathTool(b.dataset.tool)}finally{FD=false}});
  const dbt=box.querySelector('.deepbtn');if(dbt)dbt.onclick=()=>{detail(c,box,true);const s=box.querySelector('.dbody');if(s)s.scrollTop=0;const pb=box.querySelector('.peekback');if(pb)pb.focus({preventScroll:true})};
  const pbk=box.querySelector('.peekback');if(pbk)pbk.onclick=()=>unpeek(box);
  const eq=box.querySelector('.eq');
  if(eq)eq.addEventListener('click',e=>{const tv=e.target.closest('.t-vec');if(tv&&!tv.closest('[class*="s-"]')&&eq.contains(tv)){mathTool('vec');return}
   const t=e.target.closest('.t-sin,.t-cos,.t-tan,.t-ln');if(t){mathTool([...t.classList].find(x=>/^t-/.test(x)).slice(2));return}
   let o=e.target;while(o&&o!==eq){const k=[...(o.classList||[])].find(x=>/^o-/.test(x));if(k){hi(box,'op:'+k.slice(2));return}
    const sk=[...(o.classList||[])].find(x=>x.indexOf('s-')===0);if(sk){hi(box,sk.slice(2));return}o=o.parentElement}});
  if(window.PW_DETAIL_LAYOUT)window.PW_DETAIL_LAYOUT(box,c);
  fitHint(box.querySelector('.dbody'),box);
  return box;
 }

 /* ---------- "LAW DECRYPTED" hologram on build pages ---------- */
 function buildKey(){const m=location.pathname.match(/chapters\/ch(\d)\/f(\d)\//);return m?[+m[1],+m[2]]:null}
 function decrypted(n,k){
  const cards=PW_SC.filter(c=>c.ch===n&&c.sub===k);if(!cards.length)return;
  const o=document.createElement('div');o.id='sc-holo';o.setAttribute('role','dialog');o.setAttribute('aria-label','Law decrypted');
  o.innerHTML='<div class="holo"><div class="scan"></div><div class="hd1">LAW DECRYPTED</div><div class="sub">'+cards.length+' new file'+(cards.length>1?'s':'')+' for THE CODE</div>'+
   '<div class="hbody"><div class="mini"></div><p class="vera"><b>KAY</b>'+esc((PW_SC_KAY||{})[n+'.'+k]||'Decrypted.')+'</p></div><div class="morehint" aria-hidden="true">MORE BELOW ▾</div>'+
   '<div class="row"><a class="btn" href="#/code/'+cards[0].id+'">OPEN THE CODE</a><button class="btn primary" type="button" id="sc-file">ADD TO THE CODE</button></div></div>';
  document.body.appendChild(o);
  const mini=o.querySelector('.mini');
  cards.forEach(c=>{const d=document.createElement('div');d.className='mc k-'+c.kind;d.innerHTML='<span class="kind k-'+c.kind+'">'+KIND[c.kind]+'</span><b>'+esc(c.title)+'</b><div class="me"></div>';
   if(c.eq)tex(d.querySelector('.me'),c.eq,false);else d.querySelector('.me').innerHTML='<i>'+prose(c.plain)+'</i>';mini.appendChild(d)});
  fitHint(o.querySelector('.hbody'),o.querySelector('.holo'));
  const lock=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  const unlock=()=>{document.documentElement.style.overflow=lock};
  o.querySelector('#sc-file').onclick=()=>{
   const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
   unlock();const fd=document.createElement('div');fd.className='flydrawer';fd.setAttribute('role','status');fd.textContent='+'+cards.length+' IN THE CODE · MAIN DECK';
   const show=()=>{document.body.appendChild(fd);setTimeout(()=>{fd.style.opacity='0'},1400);setTimeout(()=>fd.remove(),1900)};
   if(rm){o.remove();show();return}
   o.classList.add('fly');setTimeout(show,450);setTimeout(()=>o.remove(),800)};
 }
 function watch(){
  const lk=buildKey();if(!lk||!window.PW_STORE)return;
  let was=buildDone(PW_STORE.get(),lk[0],lk[1]);
  window.addEventListener('pw-built',()=>{setTimeout(()=>{const now=buildDone(PW_STORE.get(),lk[0],lk[1]);if(now&&!was)decrypted(lk[0],lk[1]);was=now},0)});
 }

 /* ---------- styles + scramble for locked cards ---------- */
 function scramble(seed,n){const G='ΣΔΛΞΠΦΨΩ01#%&∫∂∇≈≠±√';let s='',x=seed;for(let i=0;i<n;i++){x=(x*16807)%2147483647;s+=G[x%G.length]}return s}
 function css(){if(document.getElementById('sc-css'))return;
  [['sc-katex','assets/vendor/katex/katex.min.css'],['sc-css','assets/css/sourcecode.css']].forEach(([id,h])=>{const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=ROOT+h;document.head.appendChild(l)})}
 css();
 window.PW_SCX={unpeek,isVecSym,toolsOf,scMode,setScMode,eqOf,modeSwitch,fitEq,OPS,fitHint,tex,texHTML,prose,unlocked,buildDone,detail,mathTool,closeTool,TOOLS,decrypted,scramble,KIND,R8,ROOT};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
