/* Drawing screens: one law plus one live diagram, using the approved engines.
   JSXGraph for mechanics and fluids, netlistsvg + elkjs with our skin for circuits (replays a saved, tuned layout per diagram), logidrom for gates.
   Engines load on first use. Test hook: GH_HOOKS.draw = {id, ready, set(v), get()}. */
(function(){
 const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
 GH.screen('draw',{render(stage,args){
  const id=args[0]||'beam',D=GH_DRAWINGS[id]||GH_DRAWINGS.beam;
  const ordered=(window.PW_SC||[]).filter(c=>c.kind==='draw'&&c.draw&&GH_DRAWINGS[c.draw]).map(c=>c.draw);
  const keys=ordered.length?ordered:Object.keys(GH_DRAWINGS),kIdx=Math.max(0,keys.indexOf(id));
  const prevId=keys[(kIdx-1+keys.length)%keys.length],nextId=keys[(kIdx+1)%keys.length];
  const isSplit=/^(wire_loss|heat_paths|invsq|aframe|sabatier|swiss_cheese|bfs_grid|cryo_tank|sensor_vote|bernoulli|rocket_eq|pid|orbit_phase|fault_tree|hohmann)$/.test(id);
  const F=GH.frame({id:'draw',kicker:'NOSTOS · BLUEPRINT',title:D.title,
   bar:'<a class="b" href="#/blueprints">ALL BLUEPRINTS</a><button class="b" type="button" onclick="GH.openCard(\''+D.card+'\')">THE CARD</button><a class="b" href="#/draw/'+prevId+'" aria-label="Previous blueprint">\u25c2 PREV</a><span class="mono" style="font-size:15px">'+(kIdx+1)+' / '+keys.length+'</span><a class="b" href="#/draw/'+nextId+'" aria-label="Next blueprint">NEXT \u25b8</a><div class="grow"></div><button class="xclose" type="button" id="dclose">\u2715 CLOSE</button>'});
  F.bar.querySelector('#dclose').onclick=()=>{if(GH.backInfo())GH.back();else location.hash='#/blueprints'};
  F.body.innerHTML='<div class="dc-left'+(isSplit?' compact':'')+'"><div class="eyebrow">'+GH.esc(D.eyebrow)+'</div><div class="pnl" style="display:flex;flex-direction:column;gap:10px"><p class="lead">'+GH.esc(D.blurb)+'</p><div class="dc-eq" id="dceq"></div><div id="ctl"></div></div><div class="pnl" id="rd"></div>'+GH.kay(D.kay,'kay_neutral.jpg')+'</div>'+
   '<div class="dc-fig"><div class="cap"><span class="eyebrow">'+GH.esc(D.fig)+'</span><span class="chip" id="eng">'+D.engine.toUpperCase()+'</span></div><div class="stage" id="fig"><span class="mono">LOADING DRAWING\u2026</span></div></div>';
  stage.appendChild(F.root);if(!isSplit)GH.scroller(F.body.querySelector('.dc-left'));
  if(D.eq)katex.render(D.eq,F.body.querySelector('#dceq'),{displayMode:true,throwOnError:false});
  const hook=GH.hook('draw',{id,ready:false});
  GH.engine(D.engine).then(()=>{const fig=F.body.querySelector('#fig');fig.innerHTML='';R[id](F.body,fig,D,hook)}).catch(e=>{console.error(e);F.body.querySelector('#fig').innerHTML='<span class="mono warn">DRAWING ENGINE DID NOT LOAD</span>'});
 }});
 const R={};
 function board(fig,bb){fig.innerHTML='<div id="jx" class="jxgbox" style="width:600px;height:600px;border:0;background:transparent"></div>';
  return JXG.JSXGraph.initBoard('jx',{boundingbox:bb,axis:false,showCopyright:false,showNavigation:false,keepaspectratio:true,pan:{enabled:false},zoom:{enabled:false}})}
 /* BEAM (JSXGraph) */
 R.beam=function(body,fig,D,hook){
  const L=10,LIM=8,STEEL=css('--gh-text'),NOM=css('--gh-nominal'),AMB=css('--gh-amber'),DIM=css('--gh-dim');
  body.querySelector('#ctl').innerHTML='<div class="eyebrow">LOAD w (kN per metre)</div><input id="w" class="rng" type="range" min="1" max="10" step="0.5" value="4" aria-label="Load per metre">';
  body.querySelector('#rd').innerHTML='<div class="reads"><span>total load</span><b id="rW"></b><span>each support</span><b id="rR"></b><span>peak moment</span><b id="rM"></b><span>42 Hz margin</span><b id="rRes"></b><span>status</span><b id="rD"></b></div>';
  const b=board(fig,[-1.5,8.5,11.5,-5.5]);let w=4;const col=()=>w>LIM?AMB:STEEL,sag=()=>w/LIM*0.8;
  b.create('curve',[x=>x,x=>-sag()*Math.sin(Math.PI*x/L),0,L],{strokeColor:()=>col(),strokeWidth:7,highlight:false});
  const topY=()=>1.2+w*0.45;
  b.create('polygon',[[0,1.2],[0,()=>topY()],[L,()=>topY()],[L,1.2]],{fillColor:()=>col(),fillOpacity:0.12,borders:{strokeColor:()=>col(),strokeWidth:1,dash:2},vertices:{visible:false},highlight:false,fixed:true});
  for(let i=0;i<=10;i++){const x=i;b.create('segment',[[x,()=>topY()],[x,()=>-sag()*Math.sin(Math.PI*x/L)+0.25]],{strokeColor:()=>col(),strokeWidth:2.5,lastArrow:{type:2,size:6},highlight:false,fixed:true})}
  [0,L].forEach(x=>b.create('polygon',[[x-0.5,-1.7],[x+0.5,-1.7],[x,-0.2]],{fillColor:css('--gh-raised'),fillOpacity:1,borders:{strokeColor:NOM,strokeWidth:2},vertices:{visible:false},highlight:false,fixed:true}));
  const Rr=()=>w/LIM*2.4+0.6;
  [0,L].forEach(x=>{b.create('segment',[[x,-4.8],[x,()=>-4.8+Rr()]],{strokeColor:NOM,strokeWidth:3,lastArrow:{type:2,size:7},highlight:false,fixed:true});b.create('text',[x+0.35,-4.6,'R'],{strokeColor:NOM,fixed:true,highlight:false,fontSize:16})});
  b.create('text',[L/2-1,()=>topY()+0.8,'w (kN/m)'],{strokeColor:DIM,fixed:true,highlight:false,fontSize:16});
  const $=s=>body.querySelector(s);
  function upd(){const W=w*L;$('#rW').textContent=W+' kN';$('#rR').textContent=(W/2)+' kN';const m=$('#rM');m.textContent=(w*L*L/8).toFixed(1)+' kN\u00b7m';m.className=w>LIM?'warn':'';
   const fn=62*Math.sqrt(4/Math.max(1,w));const res=$('#rRes');res.textContent=fn.toFixed(0)+' Hz ('+(fn>50?'CLEAR OF 42 Hz':'NEAR 42 Hz!')+')';res.className=fn<=50?'warn':'';$('#rD').textContent=w>LIM?'over rated limit':'within rated limit';$('#rD').className=w>LIM?'warn':'';b.update()}
  const sl=$('#w');sl.addEventListener('input',()=>{w=+sl.value;upd()});upd();
  Object.assign(hook,{ready:true,set(v){w=v;sl.value=v;upd()},get(){return {w,M:w*L*L/8,over:w>LIM}}});
 };
 /* HYDRAULIC LINE (JSXGraph) */
 R.hydraulic=function(body,fig,D,hook){
  const A1=2,A2=50,RATE=1.5,NOM=css('--gh-nominal'),AMB=css('--gh-amber'),TXT=css('--gh-text'),DIM=css('--gh-dim'),FL=css('--gh-line');
  body.querySelector('#ctl').innerHTML='<div class="eyebrow">PUSH F\u2081 (newtons)</div><input id="f" class="rng" type="range" min="0" max="400" step="10" value="200" aria-label="Force on the small piston"><div class="eyebrow">STROKE: how far you push it (cm)</div><input id="s" class="rng" type="range" min="0" max="25" step="1" value="10" aria-label="Stroke of the small piston">';
  body.querySelector('#rd').innerHTML='<div class="reads"><span>line pressure</span><b id="rp"></b><span>big piston force</span><b id="rF"></b><span>big piston rises</span><b id="rs"></b><span>status</span><b id="rst"></b></div>';
  const b=board(fig,[-1,11,11,-1]);let F1=200,st=10;const p=()=>F1/(A1*1e-4)/1e6,col=()=>p()>RATE?AMB:NOM;
  const lx=1.2,lw=0.6,rx=5.5,rw=3.6,base=1.5,top=8.5;
  const y1=()=>7-st*0.16,y2=()=>4+st*0.16*A1/A2*3;
  const poly=(pts,o)=>b.create('polygon',pts,Object.assign({vertices:{visible:false},highlight:false,fixed:true},o));
  poly([[lx-0.15,top],[lx-0.15,base-0.15],[rx+rw+0.15,base-0.15],[rx+rw+0.15,top],[rx+rw,top],[rx+rw,base],[lx+lw,base],[lx+lw,top]],{fillColor:css('--gh-raised'),fillOpacity:1,borders:{strokeColor:FL,strokeWidth:2}});
  poly([[lx,()=>y1()],[lx+lw,()=>y1()],[lx+lw,base+1.2],[rx,base+1.2],[rx,()=>y2()],[rx+rw,()=>y2()],[rx+rw,base],[lx,base]],{fillColor:()=>col(),fillOpacity:0.28,borders:{strokeColor:()=>col(),strokeWidth:1.5}});
  poly([[lx,()=>y1()],[lx+lw,()=>y1()],[lx+lw,()=>y1()+0.35],[lx,()=>y1()+0.35]],{fillColor:TXT,fillOpacity:0.9,borders:{strokeColor:TXT}});
  poly([[rx,()=>y2()],[rx+rw,()=>y2()],[rx+rw,()=>y2()+0.45],[rx,()=>y2()+0.45]],{fillColor:TXT,fillOpacity:0.9,borders:{strokeColor:TXT}});
  b.create('segment',[[lx+lw/2,()=>y1()+0.4+0.4+F1/400*2.2],[lx+lw/2,()=>y1()+0.4]],{strokeColor:TXT,strokeWidth:4,lastArrow:{type:2,size:6},highlight:false,fixed:true});
  b.create('segment',[[rx+rw/2,()=>y2()+0.5],[rx+rw/2,()=>y2()+0.5+0.3+F1*A2/A1/10000*2.6]],{strokeColor:()=>col(),strokeWidth:6,lastArrow:{type:2,size:7},highlight:false,fixed:true});
  b.create('text',[lx-0.6,()=>y1()+0.6+F1/400*2.2+0.5,'F\u2081'],{strokeColor:TXT,fixed:true,highlight:false,fontSize:18});
  b.create('text',[rx+rw/2+0.3,()=>y2()+1.4,'F\u2082'],{strokeColor:()=>col(),fixed:true,highlight:false,fontSize:18});
  b.create('text',[2.4,2.2,()=>'p = '+p().toFixed(2)+' MPa everywhere'],{strokeColor:DIM,fixed:true,highlight:false,fontSize:15});
  const $=s=>body.querySelector(s);
  function upd(){const P=p(),F2=P*1e6*A2*1e-4;$('#rp').textContent=P.toFixed(2)+' MPa';$('#rF').textContent=Math.round(F2).toLocaleString('en-US')+' N';$('#rs').textContent=(st*A1/A2).toFixed(1)+' cm (you pushed '+st+')';
   $('#rst').textContent=P>RATE?'over the 1.5 MPa rating':'within rating';$('#rst').className=P>RATE?'warn':'';$('#rp').className=P>RATE?'warn':'';b.update()}
  const fi=$('#f'),si=$('#s');fi.addEventListener('input',()=>{F1=+fi.value;upd()});si.addEventListener('input',()=>{st=+si.value;upd()});upd();
  Object.assign(hook,{ready:true,set(f,s){if(f!=null){F1=f;fi.value=f}if(s!=null){st=s;si.value=s}upd()},get(){return {F1,st,p:p(),F2:p()*1e6*A2*1e-4,over:p()>RATE}}});
 };
 /* HYSTERESIS (JSXGraph): build 2's fan rule. Uses the same fan sim as the build (GH_FANSIM in chapters/hab/hab.js). */
 R.hyst=function(body,fig,D,hook){
  const F=GH_HAB.fan,NOM=css('--gh-nominal'),TXT=css('--gh-text'),DIM=css('--gh-dim'),AMB=css('--gh-amber'),RED=css('--gh-red');
  let on=4600,off=4000;
  body.querySelector('#ctl').innerHTML='<div class="eyebrow">FAN_ON_AT (ppm)</div><input id="hon" class="rng" type="range" min="'+F.min+'" max="'+F.max+'" step="'+F.step+'" aria-label="Fan on threshold"><div class="eyebrow">FAN_OFF_AT (ppm)</div><input id="hoff" class="rng" type="range" min="'+F.min+'" max="'+F.max+'" step="'+F.step+'" aria-label="Fan off threshold">';
  body.querySelector('#rd').innerHTML='<div class="reads"><span>gap</span><b id="hg"></b><span>fan switches in 20 min</span><b id="hs"></b><span>peak CO\u2082</span><b id="hp"></b><span>status</span><b id="ht"></b></div>';
  fig.innerHTML='<div id="jx" class="jxgbox" style="width:600px;height:600px;border:0;background:transparent"></div>';
  const b=JXG.JSXGraph.initBoard('jx',{boundingbox:[-120,5800,1260,2900],axis:false,showCopyright:false,showNavigation:false,keepaspectratio:false,showInfobox:false,pan:{enabled:false},zoom:{enabled:false}});
  const o={fixed:true,highlight:false};
  b.create('segment',[[0,3300],[1200,3300]],Object.assign({strokeColor:DIM,strokeWidth:1},o));b.create('segment',[[0,3300],[0,5700]],Object.assign({strokeColor:DIM,strokeWidth:1},o));
  b.create('text',[-110,5650,'ppm'],Object.assign({strokeColor:DIM,fontSize:13},o));b.create('text',[1000,3200,'20 min'],Object.assign({strokeColor:DIM,fontSize:13},o));
  [3500,4000,4500,5000,5500].forEach(y=>b.create('text',[-115,y,String(y)],Object.assign({strokeColor:DIM,fontSize:12},o)));
  b.create('segment',[[0,F.alarm],[1200,F.alarm]],Object.assign({strokeColor:RED,strokeWidth:2,dash:1},o));b.create('text',[1020,F.alarm+90,'ALARM'],Object.assign({strokeColor:RED,fontSize:13},o));
  const rd=b.create('curve',[[0],[0]],{strokeColor:TXT,strokeWidth:1.4,highlight:false});
  const fan=b.create('curve',[[0],[0]],{strokeColor:NOM,strokeWidth:2.5,highlight:false});
  b.create('text',[-110,3050,'FAN'],Object.assign({strokeColor:NOM,fontSize:13},o));
  const lon=b.create('segment',[[0,()=>on],[1200,()=>on]],Object.assign({strokeColor:NOM,strokeWidth:2.5,dash:2},o));
  const loff=b.create('segment',[[0,()=>off],[1200,()=>off]],Object.assign({strokeColor:DIM,strokeWidth:2.5,dash:2},o));
  b.create('text',[1120,()=>on+70,'ON'],Object.assign({strokeColor:NOM,fontSize:13},o));b.create('text',[1120,()=>off-30,'OFF'],Object.assign({strokeColor:DIM,fontSize:13},o));
  const $=s=>body.querySelector(s);let res=null;
  function upd(){res=GH_FANSIM(on,off,2);rd.dataX=res.t;rd.dataY=res.rd;fan.dataX=res.t;fan.dataY=res.fan.map(f=>f?3150:2980);
   $('#hon').value=on;$('#hoff').value=off;$('#hg').textContent=(on-off)+' ppm';$('#hs').textContent=res.sw;$('#hp').textContent=Math.round(res.max)+' ppm';
   const st=on<=off?'ON must be above OFF':res.max>=F.alarm?'hits the alarm':res.sw>F.quietMax?'chattering':'quiet';$('#ht').textContent=st;$('#ht').className=st==='quiet'?'':'warn';b.update()}
  $('#hon').addEventListener('input',e=>{on=+e.target.value;upd()});$('#hoff').addEventListener('input',e=>{off=+e.target.value;upd()});upd();
  Object.assign(hook,{ready:true,set(a,c){if(a!=null)on=a;if(c!=null)off=c;upd()},get(){return {on,off,sw:res.sw,max:res.max,quiet:on>off&&res.sw<=F.quietMax&&res.max<F.alarm}}});
 };
 /* CIRCUIT (netlistsvg + elkjs + GH skin), replays a saved layout when one exists for this diagram and state */
 R.circuit=function(body,fig,D,hook){
  let closed=false;
  body.querySelector('#ctl').innerHTML='<div class="row"><button class="b" id="sw" type="button">SWITCH: OPEN</button></div>';
  body.querySelector('#rd').innerHTML='<div class="reads"><span>battery</span><b>9 V</b><span>LED takes</span><b>2 V</b><span>resistor</span><b>470 \u03a9</b><span>current</span><b id="ri">0 mA</b><span>resistor heat</span><b id="rp">0 mW</b></div>';
  fig.innerHTML='<div id="ckt"></div>';const box=fig.querySelector('#ckt');
  const nl=()=>({modules:{top:{ports:{},cells:{
   BAT:{type:'v',port_directions:{'+':'input','-':'input'},connections:{'+':[2],'-':[5]},attributes:{ref:'BAT',value:'9 V'}},
   SW1:{type:closed?'sw_closed':'sw_open',port_directions:{A:'input',B:'input'},connections:{A:[2],B:[3]},attributes:{ref:'SW'}},
   R1:{type:'r_h',port_directions:{A:'input',B:'input'},connections:{A:[3],B:[4]},attributes:{ref:'R1',value:'470 \u03a9'}},
   LED1:{type:'d_led_h',port_directions:{'+':'input','-':'input'},connections:{'+':[4],'-':[5]},attributes:{ref:'LED'}},
   G:{type:'gnd',port_directions:{A:'input'},connections:{A:[5]},attributes:{name:'0 V'}}}}}});
  const I=7/470;
  function draw(){const key=D.layout+':'+(closed?'closed':'open'),saved=(window.GH_LAYOUTS||{})[key];hook.layout=saved?'saved':'auto';
   return netlistsvg.render(GH_SKIN,nl(),null,saved).then(svg=>{box.innerHTML=svg;const sv=box.querySelector('svg');if(sv&&!sv.getAttribute('viewBox'))sv.setAttribute('viewBox','0 0 '+sv.getAttribute('width')+' '+sv.getAttribute('height'));
    if(sv){sv.removeAttribute('width');sv.removeAttribute('height')}
    box.classList.toggle('on',closed);box.querySelectorAll('.cell_SW1').forEach(x=>x.addEventListener('pointerdown',toggle));
    const b=body.querySelector('#sw');b.textContent='SWITCH: '+(closed?'CLOSED':'OPEN');b.classList.toggle('on',closed);
    body.querySelector('#ri').textContent=closed?(I*1000).toFixed(1)+' mA':'0 mA';body.querySelector('#rp').textContent=closed?Math.round(I*I*470*1000)+' mW':'0 mW';
    hook.ready=true;hook.lastLayout=window.GH_NLSVG_LAST_LAYOUT})}
  function toggle(){closed=!closed;return draw()}
  body.querySelector('#sw').onclick=toggle;
  Object.assign(hook,{set(v){closed=!!v;return draw()},get(){return {closed,mA:closed?I*1000:0}}});draw();
 };
 /* LOGIC GATE (logidrom, patched vendored copy) */
 R.gate=function(body,fig,D,hook){
  const s={a:0,b:0,g:'and'};
  body.querySelector('#ctl').innerHTML='<div class="row"><button class="b" id="ba" type="button"></button><button class="b" id="bb" type="button"></button><span class="grow"></span><button class="b" id="gand" type="button">AND</button><button class="b" id="gnand" type="button">NAND</button></div>';
  body.querySelector('#rd').innerHTML='<div class="eyebrow" style="margin-bottom:6px">TRUTH TABLE</div><table class="tt" id="tt"></table>';
  fig.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:18px"><div id="lg"></div><div class="h1" id="out"></div></div>';
  const $=q=>body.querySelector(q);
  function str(n){if(typeof n!=='object')return String(n).replace(/&/g,'&amp;').replace(/</g,'&lt;');
   const [t,...r]=n;let a='',k=r;if(r.length&&r[0]&&typeof r[0]==='object'&&!Array.isArray(r[0])){a=Object.entries(r[0]).map(([x,y])=>' '+x+'="'+(Array.isArray(y)?y.join(' '):String(y)).replace(/"/g,'&quot;')+'"').join('');k=r.slice(1)}
   const ch=k.map(str).join('');return ch?'<'+t+a+'>'+ch+'</'+t+'>':'<'+t+a+'/>'}
  let wires={};
  function render(){const lg=$('#lg');lg.innerHTML=str(logidrom.renderAssign(0,{assign:[['open',[s.g==='and'?'&':'~&','a','b']]]}));
   const sv=lg.querySelector('svg');if(sv){const w=+sv.getAttribute('width'),h=+sv.getAttribute('height');if(!sv.getAttribute('viewBox')&&w)sv.setAttribute('viewBox','0 0 '+w+' '+h);sv.setAttribute('width',w*3.2);sv.setAttribute('height',h*3.2)}
   wires={};lg.querySelectorAll('path.wire').forEach(p=>{const d=p.getAttribute('d').replace(/[ ,]/g,'');if(d.startsWith('M016'))wires.a=p;else if(d.startsWith('M032'))wires.b=p;else wires.y=p});
   lg.querySelectorAll('g').forEach(g=>{const t=g.querySelector(':scope>title');if(t&&g.querySelector(':scope>rect.siglabel')){const n=t.textContent.trim();if(n==='a'||n==='b')g.addEventListener('pointerdown',()=>{s[n]^=1;upd()})}});
   upd()}
  const f=(a,b)=>s.g==='and'?+(a&&b):+!(a&&b);
  function upd(){const y=f(s.a,s.b);['a','b'].forEach(k=>wires[k]&&wires[k].classList.toggle('hi',!!s[k]));wires.y&&wires.y.classList.toggle('hi',!!y);
   $('#ba').textContent='A INNER SHUT = '+s.a;$('#bb').textContent='B PRESSURE EQUAL = '+s.b;$('#ba').classList.toggle('on',!!s.a);$('#bb').classList.toggle('on',!!s.b);
   $('#gand').classList.toggle('on',s.g==='and');$('#gnand').classList.toggle('on',s.g==='nand');
   $('#out').innerHTML=s.g==='and'?(y?'OUTER DOOR: <span>MAY OPEN</span>':'OUTER DOOR: <span class="warn">LOCKED</span>'):'NAND OUTPUT = '+y;
   $('#tt').innerHTML='<tr><th>A</th><th>B</th><th>'+s.g.toUpperCase()+'</th></tr>'+[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>'<tr class="'+(a==s.a&&b==s.b?'cur':'')+'"><td>'+a+'</td><td>'+b+'</td><td>'+f(a,b)+'</td></tr>').join('')}
  $('#ba').onclick=()=>{s.a^=1;upd()};$('#bb').onclick=()=>{s.b^=1;upd()};$('#gand').onclick=()=>{s.g='and';render()};$('#gnand').onclick=()=>{s.g='nand';render()};
  render();Object.assign(hook,{ready:true,set(a,b,g){s.a=a;s.b=b;if(g&&g!==s.g){s.g=g;render()}else upd()},get(){return {a:s.a,b:s.b,g:s.g,y:f(s.a,s.b),wiresFound:Object.keys(wires).length}}});
 };

 /* =========================================================================
    PHASE 2A BLUEPRINTS (LEGS 2 TO 3 + HUMAN FACTORS)
    Every Blueprint pairs a concrete physical hardware cutaway (top) with
    a live interactive engineering schematic / plot (bottom).
    ========================================================================= */
 function splitView(fig, hwLabel, schLabel) {
  fig.innerHTML =
   '<div class="bp-split">' +
    '<div class="bp-zone bp-hw"><span class="bp-tag">' + GH.esc(hwLabel) + '</span><div class="bp-hwi" style="width:100%;height:100%"></div></div>' +
    '<div class="bp-zone bp-sch"><span class="bp-tag">' + GH.esc(schLabel) + '</span><div class="bp-schi" style="width:100%;height:100%"></div></div>' +
   '</div>';
  return { hw: fig.querySelector('.bp-hwi'), sch: fig.querySelector('.bp-schi') };
 }
 function splitBoard(schEl, bb, idSuffix, keepAspect) {
  const bid = 'jx_' + idSuffix;
  schEl.innerHTML = '<div id="' + bid + '" class="jxgbox" style="width:100%;height:100%;border:0;background:transparent"></div>';
  return JXG.JSXGraph.initBoard(bid, {
   boundingbox: bb, axis: false, showCopyright: false, showNavigation: false,
   keepaspectratio: !!keepAspect, pan: { enabled: false }, zoom: { enabled: false }
  });
 }

 /* 1. BUILD 3 · HIGH-VOLTAGE POWER LINE (P_loss = I^2 R) */
 R.wire_loss = function(body, fig, D, hook) {
  const P_LOAD = 600, SAFE = 300;
  const NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red'), CY = css('--gh-cyan'), DIM = css('--gh-dim');
  let V = 24, Rw = 2.0;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>BUS VOLTAGE V (12 to 240 V)</span><b id="v_val">24 V</b></div><input id="sl_v" class="rng" type="range" min="12" max="240" step="4" value="24" aria-label="Bus voltage in volts"></div>' +
    '<div class="slrow"><div class="slhd"><span>CABLE RESISTANCE R (0.5 to 4.0 Ω)</span><b id="r_val">2.0 Ω</b></div><input id="sl_r" class="rng" type="range" min="0.5" max="4.0" step="0.5" value="2.0" aria-label="Cable resistance in ohms"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>LINE CURRENT I</span><b id="ri"></b></div>' +
    '<div class="rbox"><span>CABLE HEAT P_loss</span><b id="rp"></b></div>' +
    '<div class="rbox"><span>DELIVERY EFFICIENCY</span><b id="re"></b></div>' +
    '<div class="rbox"><span>CABLE STATUS</span><b id="rs"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · SOLAR ARRAY → STEP-UP → 100 m COPPER TRENCH → HAB', 'LIVE PLOT · CABLE HEAT LOSS P_loss(V) VS. VOLTAGE');
  const b = splitBoard(Z.sch, [-22, 1650, 260, -240], 'wire_loss');
  // Axes & grid
  b.create('segment', [[0, 0], [248, 0]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[0, 0], [0, 1500]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [60, 120, 180, 240].forEach(vx => {
   b.create('segment', [[vx, 0], [vx, 1450]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [vx, -105, vx + ' V'], { anchorX: 'middle', fontSize: 14, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [300, 600, 1000, 1400].forEach(pw => {
   b.create('segment', [[0, pw], [244, pw]], { strokeColor: pw === SAFE ? AMB : '#1e2c44', strokeWidth: pw === SAFE ? 1.8 : 1, dash: pw === SAFE ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [-5, pw, pw + 'W'], { anchorX: 'right', fontSize: 13.5, strokeColor: pw === SAFE ? AMB : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [242, SAFE + 75, '300 W SAFE CABLE LIMIT'], { anchorX: 'right', fontSize: 14, strokeColor: AMB, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  const lossFn = v => Math.min(1480, Math.pow(P_LOAD / v, 2) * Rw);
  b.create('curve', [x => x, x => lossFn(x), 12, 240], { strokeColor: CY, strokeWidth: 3.2, highlight: false });
  b.create('segment', [[() => V, 0], [() => V, () => lossFn(V)]], { strokeColor: () => lossFn(V) > SAFE ? RED : CY, strokeWidth: 1.8, dash: 2, fixed: true, highlight: false });
  b.create('point', [() => V, () => lossFn(V)], { size: 6, fillColor: () => lossFn(V) > SAFE ? RED : CY, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false });

  function drawHardware(I, Ploss, eff) {
   const hot = Ploss > SAFE, warm = Ploss > 60 && !hot;
   const cCol = hot ? '#f0525a' : (warm ? '#f2a93b' : '#4fd8eb');
   const glow = hot ? 'rgba(240,82,90,0.45)' : (warm ? 'rgba(242,169,59,0.35)' : 'rgba(79,216,235,0.28)');
   const dots = Math.max(3, Math.min(11, Math.round(I / 3)));
   let dotSvg = '';
   for (let i = 0; i < dots; i++) {
    const cx = 250 + (i + 0.5) * (196 / dots);
    dotSvg += '<circle cx="' + cx.toFixed(1) + '" cy="134" r="' + (hot ? 4.5 : 3.2) + '" fill="#fff" opacity="0.9"/>';
   }
   const heatWaves = hot ? '<path d="M275 112 Q280 100 285 112 M320 112 Q325 98 330 112 M365 112 Q370 100 375 112 M410 112 Q415 98 420 112" stroke="#f0525a" stroke-width="2.5" fill="none" opacity="0.9"/>' : '';
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Solar array, DC-DC step-up converter, 100 metre copper power cable, and hab power bus">' +
     '<defs><linearGradient id="solG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d3560"/><stop offset="100%" stop-color="#0f1e3a"/></linearGradient></defs>' +
     /* Mars ground line */
     '<rect x="0" y="184" width="600" height="46" fill="#2b1914"/><line x1="0" y1="184" x2="600" y2="184" stroke="#6c3a2a" stroke-width="2"/>' +
     /* Solar Array */
     '<g transform="translate(18,52)">' +
      '<polygon points="10,14 114,4 124,78 20,88" fill="url(#solG)" stroke="#6f95c9" stroke-width="2"/>' +
      '<line x1="36" y1="11" x2="46" y2="85" stroke="#456594" stroke-width="1.2"/><line x1="62" y1="9" x2="72" y2="83" stroke="#456594" stroke-width="1.2"/><line x1="88" y1="6" x2="98" y2="80" stroke="#456594" stroke-width="1.2"/>' +
      '<line x1="15" y1="44" x2="119" y2="34" stroke="#456594" stroke-width="1.2"/><line x1="18" y1="68" x2="122" y2="58" stroke="#456594" stroke-width="1.2"/>' +
      '<line x1="68" y1="84" x2="68" y2="132" stroke="#8aa3c8" stroke-width="5"/><rect x="48" y="128" width="40" height="8" rx="2" fill="#5e7496"/>' +
      '<text x="66" y="156" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">SOLAR ARRAY</text>' +
     '</g>' +
     /* Wire from solar to converter */
     '<path d="M136 134 L164 134" stroke="#9ab0d0" stroke-width="4" fill="none"/>' +
     /* DC-DC Step-Up Converter Box */
     '<g transform="translate(164,86)">' +
      '<rect x="0" y="0" width="84" height="98" rx="8" fill="#18243a" stroke="' + cCol + '" stroke-width="2.2"/>' +
      '<rect x="10" y="12" width="64" height="30" rx="4" fill="#0b1322" stroke="#374c6e"/>' +
      '<text x="42" y="33" text-anchor="middle" fill="' + cCol + '" font-family="var(--gh-mono)" font-size="16" font-weight="700">' + V + ' V</text>' +
      '<text x="42" y="64" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">STEP-UP</text>' +
      '<text x="42" y="82" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">' + I.toFixed(1) + ' A</text>' +
      '<text x="42" y="122" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14">CONVERTER</text>' +
     '</g>' +
     /* 100m Copper Trench Cable with live thermal glow */
     '<rect x="248" y="122" width="200" height="24" rx="12" fill="' + glow + '"/>' +
     '<line x1="248" y1="134" x2="448" y2="134" stroke="' + cCol + '" stroke-width="9" stroke-linecap="round"/>' +
     dotSvg + heatWaves +
     '<text x="348" y="172" text-anchor="middle" fill="' + cCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="600">100 m CABLE · R = ' + Rw.toFixed(1) + ' Ω</text>' +
     '<text x="348" y="84" text-anchor="middle" fill="' + cCol + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">HEAT LOSS: ' + Math.round(Ploss) + ' W</text>' +
     /* Hab Power Bus */
     '<g transform="translate(448,66)">' +
      '<path d="M10,118 L10,36 Q10,6 68,6 Q126,6 126,36 L126,118 Z" fill="#1b2942" stroke="#7c96bd" stroke-width="2.2"/>' +
      '<rect x="26" y="42" width="84" height="36" rx="5" fill="#0b1322" stroke="#3c5478"/>' +
      '<text x="68" y="66" text-anchor="middle" fill="#4fd8eb" font-family="var(--gh-mono)" font-size="15" font-weight="700">600 W HAB</text>' +
      /* Efficiency bar */
      '<rect x="24" y="88" width="88" height="14" rx="4" fill="#0b1322" stroke="#3c5478"/>' +
      '<rect x="26" y="90" width="' + Math.max(4, Math.round(84 * eff / 100)) + '" height="10" rx="3" fill="' + cCol + '"/>' +
      '<text x="68" y="142" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">HAB BUS (' + eff.toFixed(0) + '%)</text>' +
     '</g>' +
    '</svg>';
  }

  function upd() {
   const I = P_LOAD / V;
   const Ploss = I * I * Rw;
   const eff = (P_LOAD / (P_LOAD + Ploss)) * 100;
   body.querySelector('#v_val').textContent = V + ' V';
   body.querySelector('#r_val').textContent = Rw.toFixed(1) + ' Ω';
   body.querySelector('#ri').textContent = I.toFixed(2) + ' A';
   const rp = body.querySelector('#rp');
   rp.textContent = Ploss >= 100 ? Math.round(Ploss) + ' W' : Ploss.toFixed(1) + ' W';
   rp.className = Ploss > SAFE ? 'crit' : (Ploss > 60 ? 'warn' : '');
   body.querySelector('#re').textContent = eff.toFixed(1) + ' %';
   const rs = body.querySelector('#rs');
   rs.textContent = Ploss > SAFE ? 'OVERHEATING' : (Ploss > 60 ? 'WARM CABLE' : 'COOL & NOMINAL');
   rs.className = Ploss > SAFE ? 'crit' : (Ploss > 60 ? 'warn' : '');
   drawHardware(I, Ploss, eff);
   b.update();
  }
  body.querySelector('#sl_v').oninput = e => { V = +e.target.value; upd(); };
  body.querySelector('#sl_r').oninput = e => { Rw = +e.target.value; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(v, r) {
    if (v != null) { V = v; body.querySelector('#sl_v').value = v; }
    if (r != null) { Rw = r; body.querySelector('#sl_r').value = r; }
    upd();
   },
   get() { const I = P_LOAD / V, Ploss = I * I * Rw; return { V, Rw, I, Ploss, safe: Ploss <= SAFE }; }
  });
 };

 /* 2. BUILD 4 · THREE HEAT PATHS & THERMAL MASS */
 R.heat_paths = function(body, fig, D, hook) {
  const T0 = 20, TOUT = -70, A = 55, K_INS = 0.015, SIG = 5.67e-8;
  const CY = css('--gh-cyan'), AMB = css('--gh-amber'), RED = css('--gh-red');
  let dCm = 6, eps = 0.50, tank = false;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>AEROGEL INSULATION d (2 to 20 cm)</span><b id="d_val">6 cm</b></div><input id="sl_d" class="rng" type="range" min="2" max="20" step="1" value="6" aria-label="Insulation thickness in centimetres"></div>' +
    '<div class="slrow"><div class="slhd"><span>FOIL EMISSIVITY ε (0.05 to 0.90)</span><b id="e_val">0.50</b></div><input id="sl_e" class="rng" type="range" min="0.05" max="0.90" step="0.05" value="0.50" aria-label="Surface emissivity"></div>' +
    '<div class="bp-btnrow"><button class="b bp-off" id="btank" type="button">WATER THERMAL BATTERY: OFF</button></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>PEAK HEAT LOSS</span><b id="rloss"></b></div>' +
    '<div class="rbox"><span>TIME CONSTANT τ</span><b id="rtau"></b></div>' +
    '<div class="rbox"><span>DAWN TEMP (12 h)</span><b id="rdawn"></b></div>' +
    '<div class="rbox"><span>HAB STATUS</span><b id="rstat"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · HAB WALL CUTAWAY, FOIL SHIELD & WATER BATTERY', 'LIVE PLOT · 12-HOUR MARS NIGHT COOLING CURVE T(t)');
  const b = splitBoard(Z.sch, [-1.4, 26, 13.0, -34], 'heat_paths');
  b.create('segment', [[0, -25], [12.3, -25]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[0, -25], [0, 23]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [0, 3, 6, 9, 12].forEach(h => {
   b.create('segment', [[h, -25], [h, 22]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [h, -29.5, h + ' h'], { anchorX: 'middle', fontSize: 14, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [-20, 0, 5, 20].forEach(tp => {
   const col = tp === 0 ? RED : (tp === 5 ? AMB : '#1e2c44');
   b.create('segment', [[0, tp], [12.2, tp]], { strokeColor: col, strokeWidth: tp === 0 || tp === 5 ? 1.8 : 1, dash: tp === 0 || tp === 5 ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [-0.25, tp, tp + '°C'], { anchorX: 'right', fontSize: 13.5, strokeColor: tp === 0 ? RED : (tp === 5 ? AMB : '#c7d6ec'), cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [12.1, 7.6, '+5 °C SAFE FLOOR'], { anchorX: 'right', fontSize: 13.5, strokeColor: AMB, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  b.create('text', [12.1, -3.2, '0 °C FREEZING'], { anchorX: 'right', fontSize: 13.5, strokeColor: RED, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });

  function model() {
   const dM = dCm / 100;
   const Pcond = (K_INS * A / dM) * (T0 - TOUT);
   // Outer shell radiates to -90 C Mars night sky; coupled radiative load
   const Th = 293, Tsky = 183;
   const Prad = eps * SIG * (A * 0.28) * (Math.pow(Th, 4) - Math.pow(Tsky, 4));
   const Ptot = Pcond + Prad;
   const Geff = Ptot / (T0 - TOUT); // W/K
   const Cth = tank ? 1.9e6 : 3.8e5; // J/K (water battery 5x thermal mass)
   const tauH = (Cth / Geff) / 3600;
   const tempAt = t => TOUT + (T0 - TOUT) * Math.exp(-t / tauH);
   const dawn = tempAt(12);
   return { Pcond, Prad, Ptot, tauH, tempAt, dawn };
  }
  b.create('curve', [t => t, t => Math.max(-25, model().tempAt(t)), 0, 12], {
   strokeColor: () => { const d = model().dawn; return d >= 5 ? CY : (d >= 0 ? AMB : RED); },
   strokeWidth: 3.4, highlight: false
  });
  b.create('point', [12, () => Math.max(-25, model().dawn)], {
   size: 6, fillColor: () => { const d = model().dawn; return d >= 5 ? CY : (d >= 0 ? AMB : RED); },
   strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false
  });

  function drawHardware(m) {
   const wallW = Math.round(18 + dCm * 4.5); // 27px to 108px
   const foilX = 248 + wallW;
   const shiny = eps <= 0.15;
   const foilCol = shiny ? '#f5cf6b' : (eps <= 0.45 ? '#b39554' : '#586274');
   const dawnCol = m.dawn >= 5 ? '#4fd8eb' : (m.dawn >= 0 ? '#f2a93b' : '#f0525a');
   const radCount = Math.max(1, Math.round(eps * 5));
   let radSvg = '';
   for (let i = 0; i < radCount; i++) {
    const ry = 66 + i * 28;
    radSvg += '<path d="M' + (foilX + 18) + ' ' + ry + ' q14 -8 28 0 t28 0" stroke="#f2a93b" stroke-width="2.4" fill="none" opacity="0.85"/>' +
     '<polygon points="' + (foilX + 74) + ',' + (ry - 4) + ' ' + (foilX + 84) + ',' + ry + ' ' + (foilX + 74) + ',' + (ry + 4) + '" fill="#f2a93b"/>';
   }
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Hab wall cross section with water thermal tank, aerogel insulation, reflective foil, and Mars night exterior">' +
     /* Warm interior cabin */
     '<rect x="14" y="38" width="234" height="164" rx="8" fill="#182640" stroke="#4a658c" stroke-width="2"/>' +
     '<text x="30" y="64" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="600">HAB CABIN (+20 °C)</text>' +
     /* Water Thermal-Mass Tank */
     '<rect x="34" y="80" width="116" height="92" rx="8" fill="' + (tank ? '#113c54' : '#0d1526') + '" stroke="' + (tank ? '#4fd8eb' : '#4a5f82') + '" stroke-width="2.2" stroke-dasharray="' + (tank ? 'none' : '5,4') + '"/>' +
     (tank ? '<rect x="38" y="98" width="108" height="70" rx="5" fill="rgba(79,216,235,0.28)"/><path d="M40 100 Q65 94 92 100 T144 100" stroke="#4fd8eb" stroke-width="2" fill="none"/>' : '') +
     '<text x="92" y="132" text-anchor="middle" fill="' + (tank ? '#d6f6fb' : '#8aa0c0') + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">WATER MASS</text>' +
     '<text x="92" y="152" text-anchor="middle" fill="' + (tank ? '#4fd8eb' : '#8aa0c0') + '" font-family="var(--gh-mono)" font-size="13.5">' + (tank ? 'ACTIVE (5.0×)' : 'EMPTY') + '</text>' +
     /* Conduction heat arrows entering wall */
     '<path d="M172 106 L236 106 M172 142 L236 142" stroke="#f0525a" stroke-width="' + Math.max(1.6, 5 - dCm * 0.18).toFixed(1) + '" opacity="0.85"/>' +
     '<text x="204" y="96" text-anchor="middle" fill="#f08c92" font-family="var(--gh-mono)" font-size="13.5">COND</text>' +
     /* Aerogel Insulation Layer (width scales with d) */
     '<rect x="248" y="38" width="' + wallW + '" height="164" fill="#2c3a52" stroke="#85a1c7" stroke-width="2"/>' +
     '<text x="' + (248 + wallW / 2) + '" y="114" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">' + dCm + 'cm</text>' +
     '<text x="' + (248 + wallW / 2) + '" y="134" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13">FOAM</text>' +
     /* Foil Emissivity Shield */
     '<rect x="' + foilX + '" y="38" width="14" height="164" fill="' + foilCol + '" stroke="#fff" stroke-opacity="0.35"/>' +
     /* Mars Night Exterior */
     '<rect x="' + (foilX + 14) + '" y="38" width="' + (586 - foilX - 14) + '" height="164" fill="#090e1a" stroke="#2a3a58"/>' +
     radSvg +
     '<text x="576" y="62" text-anchor="end" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14" font-weight="600">MARS NIGHT -70 °C</text>' +
     '<text x="576" y="188" text-anchor="end" fill="' + dawnCol + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">DAWN: ' + m.dawn.toFixed(1) + ' °C</text>' +
     '<text x="300" y="221" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">CONDUCTION: ' + Math.round(m.Pcond) + ' W  |  RADIATION: ' + Math.round(m.Prad) + ' W  |  CONVECTION: ~0 W (0.6 kPa AIR)</text>' +
    '</svg>';
  }

  function upd() {
   const m = model();
   body.querySelector('#d_val').textContent = dCm + ' cm';
   body.querySelector('#e_val').textContent = eps.toFixed(2);
   const bt = body.querySelector('#btank');
   bt.textContent = 'WATER THERMAL BATTERY: ' + (tank ? 'ON (HIGH MASS)' : 'OFF (AIR ONLY)');
   bt.className = 'b ' + (tank ? 'bp-on' : 'bp-off');
   body.querySelector('#rloss').textContent = Math.round(m.Ptot) + ' W';
   body.querySelector('#rtau').textContent = m.tauH.toFixed(1) + ' h';
   const rd = body.querySelector('#rdawn');
   rd.textContent = m.dawn.toFixed(1) + ' °C';
   rd.className = m.dawn < 0 ? 'crit' : (m.dawn < 5 ? 'warn' : '');
   const rs = body.querySelector('#rstat');
   rs.textContent = m.dawn >= 5 ? 'SAFE AT DAWN' : (m.dawn >= 0 ? 'MARGINAL COLD' : 'FREEZING RISK');
   rs.className = m.dawn < 0 ? 'crit' : (m.dawn < 5 ? 'warn' : '');
   drawHardware(m);
   b.update();
  }
  body.querySelector('#sl_d').oninput = e => { dCm = +e.target.value; upd(); };
  body.querySelector('#sl_e').oninput = e => { eps = +e.target.value; upd(); };
  body.querySelector('#btank').onclick = () => { tank = !tank; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(d, e, tk) {
    if (d != null) { dCm = d; body.querySelector('#sl_d').value = d; }
    if (e != null) { eps = e; body.querySelector('#sl_e').value = e; }
    if (tk != null) { tank = !!tk; }
    upd();
   },
   get() { const m = model(); return { dCm, eps, tank, dawn: m.dawn, Ptot: m.Ptot, safe: m.dawn >= 5 }; }
  });
 };

 /* 3. BUILD 5 · INVERSE-SQUARE DISH BEAM (1/r^2) */
 R.invsq = function(body, fig, D, hook) {
  const LOCK = -130; // dBm DSN receiver lock floor
  const CY = css('--gh-cyan'), AMB = css('--gh-amber'), RED = css('--gh-red');
  let rAU = 1.5, dishM = 1.5;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>MARS–EARTH DISTANCE r (0.5 to 2.5 AU)</span><b id="r_val">1.5 AU</b></div><input id="sl_r" class="rng" type="range" min="0.5" max="2.5" step="0.1" value="1.5" aria-label="Distance in astronomical units"></div>' +
    '<div class="slrow"><div class="slhd"><span>MARS DISH DIAMETER D (0.5 to 3.0 m)</span><b id="d_val">1.50 m</b></div><input id="sl_d" class="rng" type="range" min="0.5" max="3.0" step="0.25" value="1.5" aria-label="Dish diameter in metres"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>RECEIVED POWER</span><b id="rdbm"></b></div>' +
    '<div class="rbox"><span>DISH GAIN (X-BAND)</span><b id="rgain"></b></div>' +
    '<div class="rbox"><span>ONE-WAY LIGHT DELAY</span><b id="rdel"></b></div>' +
    '<div class="rbox"><span>DSN LINK STATUS</span><b id="rstat"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · MARS PARABOLIC DISH, RF BEAM CONE & EARTH DSN', 'LIVE PLOT · RECEIVED SIGNAL (dBm) VS. DISTANCE r (AU)');
  const b = splitBoard(Z.sch, [0.22, -100, 2.65, -152], 'invsq');
  b.create('segment', [[0.5, -145], [2.55, -145]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[0.5, -145], [0.5, -103]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [0.5, 1.0, 1.5, 2.0, 2.5].forEach(x => {
   b.create('segment', [[x, -145], [x, -104]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [x, -148.5, x.toFixed(1) + ' AU'], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [-110, -120, -130, -140].forEach(y => {
   b.create('segment', [[0.5, y], [2.52, y]], { strokeColor: y === LOCK ? AMB : '#1e2c44', strokeWidth: y === LOCK ? 1.8 : 1, dash: y === LOCK ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [0.47, y, y], { anchorX: 'right', fontSize: 13.5, strokeColor: y === LOCK ? AMB : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [2.5, LOCK + 2.3, '-130 dBm LOCK FLOOR'], { anchorX: 'right', fontSize: 13.5, strokeColor: AMB, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });

  // Friis link budget at 8.4 GHz (lambda = 0.0357 m), 20 W Tx (43 dBm), 34 m DSN Rx (~67 dBi)
  function rxDbm(r, dm) {
   const lam = 0.0357, Ptx = 43, Grx = 67;
   const Gtx = 10 * Math.log10(0.6 * Math.pow(Math.PI * dm / lam, 2));
   const rM = r * 1.496e11;
   const fspl = 20 * Math.log10(4 * Math.PI * rM / lam);
   return Ptx + Gtx + Grx - fspl;
  }
  function txGain(dm) { return 10 * Math.log10(0.6 * Math.pow(Math.PI * dm / 0.0357, 2)); }
  b.create('curve', [x => x, x => Math.max(-145, rxDbm(x, dishM)), 0.5, 2.5], { strokeColor: CY, strokeWidth: 3.2, highlight: false });
  b.create('point', [() => rAU, () => Math.max(-145, rxDbm(rAU, dishM))], {
   size: 6, fillColor: () => rxDbm(rAU, dishM) >= LOCK ? CY : RED, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false
  });

  function drawHardware(prx, delayMin) {
   const locked = prx >= LOCK;
   const bCol = locked ? '#4fd8eb' : '#f0525a';
   const dishR = Math.round(24 + dishM * 18); // 33 to 78 px half-height
   const earthX = Math.round(220 + ((rAU - 0.5) / 2.0) * 300); // 220 to 520
   const spread = Math.round(14 + (3.2 - dishM) * 16 + (rAU - 0.5) * 18);
   const cy = 118;
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Mars high-gain parabolic dish transmitting radio cone across space to Earth">' +
     /* Deep space star dots */
     '<circle cx="195" cy="42" r="1.4" fill="#9ab0d0"/><circle cx="330" cy="34" r="1.6" fill="#d6e4ff"/><circle cx="460" cy="48" r="1.2" fill="#9ab0d0"/><circle cx="280" cy="196" r="1.3" fill="#9ab0d0"/>' +
     /* RF Beam Cone */
     '<polygon points="118,' + cy + ' ' + earthX + ',' + Math.max(24, cy - spread) + ' ' + earthX + ',' + Math.min(208, cy + spread) + '" fill="' + bCol + '" fill-opacity="0.16" stroke="' + bCol + '" stroke-width="1.6" stroke-dasharray="6,4"/>' +
     /* Expanding wavefront arcs */
     '<path d="M180 ' + (cy - 18) + ' A65 65 0 0 1 180 ' + (cy + 18) + '" stroke="' + bCol + '" stroke-width="2" fill="none" opacity="0.65"/>' +
     '<path d="M' + Math.round((118 + earthX) / 2) + ' ' + (cy - Math.round(spread * 0.48)) + ' A120 120 0 0 1 ' + Math.round((118 + earthX) / 2) + ' ' + (cy + Math.round(spread * 0.48)) + '" stroke="' + bCol + '" stroke-width="2" fill="none" opacity="0.45"/>' +
     /* Mars Parabolic Dish & Pedestal */
     '<path d="M74 ' + (cy - dishR) + ' Q124 ' + cy + ' 74 ' + (cy + dishR) + '" fill="none" stroke="#dce7f7" stroke-width="6" stroke-linecap="round"/>' +
     '<path d="M76 ' + (cy - dishR + 4) + ' Q118 ' + cy + ' 76 ' + (cy + dishR - 4) + '" fill="none" stroke="#4fd8eb" stroke-width="1.5" opacity="0.6"/>' +
     '<line x1="98" y1="' + cy + '" x2="122" y2="' + cy + '" stroke="#9ab0d0" stroke-width="3"/><circle cx="122" cy="' + cy + '" r="4.5" fill="' + bCol + '"/>' +
     '<line x1="78" y1="' + cy + '" x2="46" y2="188" stroke="#6f87ab" stroke-width="5"/><rect x="26" y="186" width="52" height="10" rx="3" fill="#4f6485"/>' +
     '<text x="58" y="216" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">MARS ' + dishM.toFixed(2) + 'm</text>' +
     /* Earth + DSN */
     '<circle cx="' + earthX + '" cy="' + cy + '" r="24" fill="#1b4d8a" stroke="#7fb6ff" stroke-width="2.2"/>' +
     '<path d="M' + (earthX - 10) + ' ' + (cy - 12) + ' q10 6 6 16 t-10 8" fill="#3a8c6e" opacity="0.8"/>' +
     '<text x="' + earthX + '" y="' + (cy + 44) + '" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">EARTH DSN</text>' +
     /* Distance & Signal Callout */
     '<text x="380" y="216" text-anchor="middle" fill="' + bCol + '" font-family="var(--gh-mono)" font-size="14.5" font-weight="700">' + rAU.toFixed(1) + ' AU  ·  ' + delayMin.toFixed(1) + ' min  ·  ' + prx.toFixed(1) + ' dBm</text>' +
    '</svg>';
  }

  function upd() {
   const prx = rxDbm(rAU, dishM);
   const g = txGain(dishM);
   const delayMin = (rAU * 1.496e11 / 2.998e8) / 60;
   body.querySelector('#r_val').textContent = rAU.toFixed(1) + ' AU';
   body.querySelector('#d_val').textContent = dishM.toFixed(2) + ' m';
   const rd = body.querySelector('#rdbm');
   rd.textContent = prx.toFixed(1) + ' dBm';
   rd.className = prx < LOCK ? 'crit' : (prx < LOCK + 5 ? 'warn' : '');
   body.querySelector('#rgain').textContent = '+' + g.toFixed(1) + ' dBi';
   body.querySelector('#rdel').textContent = delayMin.toFixed(1) + ' min';
   const rs = body.querySelector('#rstat');
   rs.textContent = prx >= LOCK ? 'CARRIER LOCKED' : 'SIGNAL LOST';
   rs.className = prx >= LOCK ? '' : 'crit';
   drawHardware(prx, delayMin);
   b.update();
  }
  body.querySelector('#sl_r').oninput = e => { rAU = +e.target.value; upd(); };
  body.querySelector('#sl_d').oninput = e => { dishM = +e.target.value; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(r, d) {
    if (r != null) { rAU = r; body.querySelector('#sl_r').value = r; }
    if (d != null) { dishM = d; body.querySelector('#sl_d').value = d; }
    upd();
   },
   get() { const prx = rxDbm(rAU, dishM); return { rAU, dishM, prx, locked: prx >= LOCK }; }
  });
 };

 /* 4. BUILD 6 · A-FRAME CABLE TENSION & GEAR RATIO */
 R.aframe = function(body, fig, D, hook) {
  const W = 400, LIMIT = 600, DRUM_R = 0.15; // 400 N Mars ice bucket, 600 N cable rating
  const CY = css('--gh-cyan'), AMB = css('--gh-amber'), RED = css('--gh-red');
  let deg = 45, gr = 4;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>CABLE ANGLE θ (15° to 80°)</span><b id="a_val">45°</b></div><input id="sl_a" class="rng" type="range" min="15" max="80" step="1" value="45" aria-label="Cable angle in degrees"></div>' +
    '<div class="slrow"><div class="slhd"><span>WINCH GEAR RATIO N₂/N₁ (1 to 10)</span><b id="g_val">4 : 1</b></div><input id="sl_g" class="rng" type="range" min="1" max="10" step="1" value="4" aria-label="Gear ratio"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>EACH CABLE TENSION</span><b id="rt"></b></div>' +
    '<div class="rbox"><span>MOTOR TORQUE NEEDED</span><b id="rm"></b></div>' +
    '<div class="rbox"><span>LIFT SPEED RATIO</span><b id="rv"></b></div>' +
    '<div class="rbox"><span>RIG STATUS</span><b id="rs"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · MARS A-FRAME HOIST & GEARED WINCH', 'LIVE PLOT · CABLE TENSION T(θ) = W / (2 sin θ)');
  const b = splitBoard(Z.sch, [8, 920, 84, -120], 'aframe');
  b.create('segment', [[15, 0], [81, 0]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[15, 0], [15, 860]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [15, 30, 45, 60, 75].forEach(a => {
   b.create('segment', [[a, 0], [a, 840]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [a, -65, a + '°'], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [200, 400, 600, 800].forEach(t => {
   b.create('segment', [[15, t], [80, t]], { strokeColor: t === LIMIT ? AMB : '#1e2c44', strokeWidth: t === LIMIT ? 1.8 : 1, dash: t === LIMIT ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [13.5, t, t + 'N'], { anchorX: 'right', fontSize: 13.5, strokeColor: t === LIMIT ? AMB : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [79, LIMIT + 48, '600 N CABLE RATING'], { anchorX: 'right', fontSize: 13.5, strokeColor: AMB, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  const tensFn = a => W / (2 * Math.sin(a * Math.PI / 180));
  b.create('curve', [x => x, x => tensFn(x), 15, 80], { strokeColor: CY, strokeWidth: 3.2, highlight: false });
  b.create('point', [() => deg, () => tensFn(deg)], {
   size: 6, fillColor: () => tensFn(deg) > LIMIT ? RED : CY, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false
  });

  function drawHardware(T, tMotor) {
   const over = T > LIMIT;
   const cCol = over ? '#f0525a' : (T > 420 ? '#f2a93b' : '#4fd8eb');
   // A-frame sling geometry on left half (center x=175, hook y=132)
   const rad = deg * Math.PI / 180;
   const span = Math.round(Math.min(120, Math.max(24, 95 * Math.cos(rad))));
   const topY = Math.round(132 - Math.min(82, Math.max(24, 95 * Math.sin(rad))));
   // Meshing spur gears on right half (pinion r=16, drum gear scales with gr: 18 to 50)
   const r1 = 16, r2 = Math.round(16 + gr * 3.4);
   const gx1 = 415, gx2 = gx1 + r1 + r2 + 2, gy = 114;
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="A-frame tripod cable hoist lifting ice bucket and meshing winch spur gears">' +
     /* Left: A-Frame Tripod & Ice Bucket */
     '<line x1="20" y1="196" x2="330" y2="196" stroke="#6c3a2a" stroke-width="3"/>' +
     '<line x1="' + (175 - span - 18) + '" y1="196" x2="' + (175 - span) + '" y2="' + topY + '" stroke="#7d95b8" stroke-width="6" stroke-linecap="round"/>' +
     '<line x1="' + (175 + span + 18) + '" y1="196" x2="' + (175 + span) + '" y2="' + topY + '" stroke="#7d95b8" stroke-width="6" stroke-linecap="round"/>' +
     '<line x1="' + (175 - span) + '" y1="' + topY + '" x2="' + (175 + span) + '" y2="' + topY + '" stroke="#9ab0d0" stroke-width="5"/>' +
     /* Sling cables */
     '<line x1="' + (175 - span) + '" y1="' + topY + '" x2="175" y2="132" stroke="' + cCol + '" stroke-width="' + (over ? 4.5 : 3.2) + '"/>' +
     '<line x1="' + (175 + span) + '" y1="' + topY + '" x2="175" y2="132" stroke="' + cCol + '" stroke-width="' + (over ? 4.5 : 3.2) + '"/>' +
     '<circle cx="175" cy="132" r="5" fill="#fff"/>' +
     /* Ice Bucket */
     '<polygon points="150,142 200,142 194,186 156,186" fill="#1e3c5c" stroke="#7fb6ff" stroke-width="2"/>' +
     '<text x="175" y="169" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">400 N</text>' +
     '<text x="175" y="218" text-anchor="middle" fill="' + cCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="600">θ = ' + deg + '°  ·  T = ' + Math.round(T) + ' N</text>' +
     /* Divider */
     '<line x1="348" y1="36" x2="348" y2="212" stroke="#243552" stroke-width="1.5" stroke-dasharray="4,4"/>' +
     /* Right: Meshing Winch Gears */
     '<circle cx="' + gx1 + '" cy="' + gy + '" r="' + r1 + '" fill="#1b2c47" stroke="#f2a93b" stroke-width="3.5" stroke-dasharray="6,4"/>' +
     '<circle cx="' + gx1 + '" cy="' + gy + '" r="5" fill="#f2a93b"/>' +
     '<circle cx="' + gx2 + '" cy="' + gy + '" r="' + r2 + '" fill="#142942" stroke="#4fd8eb" stroke-width="4" stroke-dasharray="8,5"/>' +
     '<circle cx="' + gx2 + '" cy="' + gy + '" r="7" fill="#4fd8eb"/>' +
     '<text x="472" y="48" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">WINCH GEARBOX (' + gr + ':1)</text>' +
     '<text x="472" y="196" text-anchor="middle" fill="#4fd8eb" font-family="var(--gh-mono)" font-size="14" font-weight="700">MOTOR: ' + tMotor.toFixed(1) + ' N·m</text>' +
     '<text x="472" y="218" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">DRUM TORQUE: 60.0 N·m</text>' +
    '</svg>';
  }

  function upd() {
   const T = tensFn(deg);
   const tDrum = W * DRUM_R; // 60 N*m
   const tMotor = tDrum / gr;
   body.querySelector('#a_val').textContent = deg + '°';
   body.querySelector('#g_val').textContent = gr + ' : 1';
   const rt = body.querySelector('#rt');
   rt.textContent = Math.round(T) + ' N';
   rt.className = T > LIMIT ? 'crit' : (T > 420 ? 'warn' : '');
   body.querySelector('#rm').textContent = tMotor.toFixed(1) + ' N·m';
   body.querySelector('#rv').textContent = '1 / ' + gr + '× speed';
   const rs = body.querySelector('#rs');
   rs.textContent = T > LIMIT ? 'CABLE OVERLOAD' : (T > 420 ? 'HIGH TENSION' : 'SAFE LIFT');
   rs.className = T > LIMIT ? 'crit' : (T > 420 ? 'warn' : '');
   drawHardware(T, tMotor);
   b.update();
  }
  body.querySelector('#sl_a').oninput = e => { deg = +e.target.value; upd(); };
  body.querySelector('#sl_g').oninput = e => { gr = +e.target.value; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(a, g) {
    if (a != null) { deg = a; body.querySelector('#sl_a').value = a; }
    if (g != null) { gr = g; body.querySelector('#sl_g').value = g; }
    upd();
   },
   get() { const T = tensFn(deg); return { deg, gr, T, safe: T <= LIMIT }; }
  });
 };

 /* 5. BUILD 7 · SABATIER REACTOR & LIMITING REAGENT */
 R.sabatier = function(body, fig, D, hook) {
  let co2 = 2.0, h2 = 8.0;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>CO₂ FEED VALVE (1 to 6 mol/h)</span><b id="c_val">2.0 mol/h</b></div><input id="sl_c" class="rng" type="range" min="1" max="6" step="0.5" value="2" aria-label="Carbon dioxide feed rate"></div>' +
    '<div class="slrow"><div class="slhd"><span>H₂ FEED VALVE (1 to 16 mol/h)</span><b id="h_val">8.0 mol/h</b></div><input id="sl_h" class="rng" type="range" min="1" max="16" step="1" value="8" aria-label="Hydrogen feed rate"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>METHANE CH₄ OUT</span><b id="rch4"></b></div>' +
    '<div class="rbox"><span>WATER 2 H₂O OUT</span><b id="rh2o"></b></div>' +
    '<div class="rbox"><span>EXCESS VENTED</span><b id="rexc"></b></div>' +
    '<div class="rbox"><span>LIMITING REAGENT</span><b id="rlim"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · SABATIER CATALYST CORE, MANIFOLD & CONDENSER', 'LIVE SCHEMATIC · MOLAR STOICHIOMETRY (1 CO₂ : 4 H₂ → 1 CH₄ : 2 H₂O)');

  function calc() {
   const ext = Math.min(co2, h2 / 4);
   const ch4 = ext, h2o = 2 * ext;
   const co2Ex = +(co2 - ext).toFixed(2), h2Ex = +(h2 - 4 * ext).toFixed(2);
   const lim = Math.abs(h2 - 4 * co2) < 0.01 ? 'BALANCED (1:4)' : (h2 < 4 * co2 ? 'H₂ LIMITED' : 'CO₂ LIMITED');
   return { ext, ch4, h2o, co2Ex, h2Ex, lim };
  }

  function upd() {
   const m = calc();
   body.querySelector('#c_val').textContent = co2.toFixed(1) + ' mol/h';
   body.querySelector('#h_val').textContent = h2.toFixed(0) + ' mol/h';
   body.querySelector('#rch4').textContent = m.ch4.toFixed(2) + ' mol/h';
   body.querySelector('#rh2o').textContent = m.h2o.toFixed(2) + ' mol/h';
   const excTxt = m.co2Ex > 0 ? m.co2Ex.toFixed(1) + ' CO₂' : (m.h2Ex > 0 ? m.h2Ex.toFixed(0) + ' H₂' : '0 (NONE)');
   const re = body.querySelector('#rexc');
   re.textContent = excTxt;
   re.className = (m.co2Ex > 0 || m.h2Ex > 0) ? 'warn' : '';
   const rl = body.querySelector('#rlim');
   rl.textContent = m.lim;
   rl.className = m.lim.indexOf('BALANCED') === 0 ? '' : 'warn';

   const heatOp = (0.25 + (m.ext / 4) * 0.7).toFixed(2);
   const hasEx = m.co2Ex > 0 || m.h2Ex > 0;
   /* Hardware Cutaway SVG */
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Sabatier reactor vessel with CO2 and H2 feed valves, catalyst heater core, water condenser, and methane outlet">' +
     /* CO2 Tank & Valve */
     '<rect x="18" y="42" width="108" height="58" rx="8" fill="#182740" stroke="#9ab0d0" stroke-width="2"/>' +
     '<text x="72" y="68" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">CO₂ INTAKE</text>' +
     '<text x="72" y="88" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14">' + co2.toFixed(1) + ' mol/h</text>' +
     '<path d="M126 71 L212 96" stroke="#9ab0d0" stroke-width="' + (2 + co2 * 0.6).toFixed(1) + '" fill="none"/>' +
     /* H2 Tank & Valve */
     '<rect x="18" y="130" width="108" height="58" rx="8" fill="#13304a" stroke="#4fd8eb" stroke-width="2"/>' +
     '<text x="72" y="156" text-anchor="middle" fill="#d6f6fb" font-family="var(--gh-mono)" font-size="14" font-weight="700">H₂ FEED</text>' +
     '<text x="72" y="176" text-anchor="middle" fill="#4fd8eb" font-family="var(--gh-mono)" font-size="14">' + h2.toFixed(0) + ' mol/h</text>' +
     '<path d="M126 159 L212 134" stroke="#4fd8eb" stroke-width="' + (2 + h2 * 0.25).toFixed(1) + '" fill="none"/>' +
     /* Sabatier Reactor Core */
     '<rect x="212" y="56" width="156" height="118" rx="16" fill="#211c29" stroke="#f2a93b" stroke-width="2.6"/>' +
     '<rect x="226" y="72" width="128" height="86" rx="10" fill="#ff7a1a" fill-opacity="' + heatOp + '" stroke="#f2a93b" stroke-width="1.5"/>' +
     '<text x="290" y="108" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="15" font-weight="700">Ru CATALYST</text>' +
     '<text x="290" y="130" text-anchor="middle" fill="#ffe6c7" font-family="var(--gh-mono)" font-size="14">350 °C · ' + m.ext.toFixed(2) + 'x</text>' +
     /* Unreacted Bypass Vent */
     '<path d="M290 174 L290 202" stroke="' + (hasEx ? '#f2a93b' : '#354866') + '" stroke-width="' + (hasEx ? 4 : 2) + '" stroke-dasharray="4,3"/>' +
     '<text x="290" y="220" text-anchor="middle" fill="' + (hasEx ? '#f2a93b' : '#7f96b8') + '" font-family="var(--gh-mono)" font-size="13.5" font-weight="600">' + (hasEx ? 'BYPASS VENT: ' + excTxt : 'NO EXCESS VENTED') + '</text>' +
     /* Methane Outlet */
     '<path d="M368 92 L456 72" stroke="#58d68d" stroke-width="' + (2 + m.ch4 * 1.1).toFixed(1) + '" fill="none"/>' +
     '<rect x="456" y="42" width="126" height="58" rx="8" fill="#133329" stroke="#58d68d" stroke-width="2"/>' +
     '<text x="519" y="68" text-anchor="middle" fill="#d9f7e6" font-family="var(--gh-mono)" font-size="14" font-weight="700">CH₄ FUEL</text>' +
     '<text x="519" y="88" text-anchor="middle" fill="#58d68d" font-family="var(--gh-mono)" font-size="14">' + m.ch4.toFixed(2) + ' mol/h</text>' +
     /* Water Condenser Outlet */
     '<path d="M368 138 L456 158" stroke="#4fd8eb" stroke-width="' + (2 + m.h2o * 0.6).toFixed(1) + '" fill="none"/>' +
     '<rect x="456" y="130" width="126" height="58" rx="8" fill="#112f4a" stroke="#4fd8eb" stroke-width="2"/>' +
     '<text x="519" y="156" text-anchor="middle" fill="#d6f6fb" font-family="var(--gh-mono)" font-size="14" font-weight="700">H₂O CONDENSER</text>' +
     '<text x="519" y="176" text-anchor="middle" fill="#4fd8eb" font-family="var(--gh-mono)" font-size="14">' + m.h2o.toFixed(2) + ' mol/h</text>' +
    '</svg>';

   /* Live Stoichiometry Bar Schematic */
   const bars = [
    { lbl: 'CO₂ USED', val: m.ext, max: 6, col: '#9ab0d0', ex: m.co2Ex },
    { lbl: 'H₂ USED', val: 4 * m.ext, max: 16, col: '#4fd8eb', ex: m.h2Ex },
    { lbl: 'CH₄ MADE', val: m.ch4, max: 4, col: '#58d68d', ex: 0 },
    { lbl: 'H₂O MADE', val: m.h2o, max: 8, col: '#69b4ff', ex: 0 }
   ];
   let bSvg = '';
   bars.forEach((it, idx) => {
    const y = 62 + idx * 54;
    const usedW = Math.round((it.val / it.max) * 310);
    const exW = Math.round((it.ex / it.max) * 310);
    bSvg +=
     '<text x="20" y="' + (y + 20) + '" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">' + it.lbl + '</text>' +
     '<rect x="132" y="' + y + '" width="310" height="28" rx="5" fill="#0b1322" stroke="#2a3d5c"/>' +
     '<rect x="132" y="' + y + '" width="' + Math.max(4, usedW) + '" height="28" rx="5" fill="' + it.col + '"/>' +
     (exW > 0 ? '<rect x="' + (132 + usedW) + '" y="' + y + '" width="' + Math.min(310 - usedW, exW) + '" height="28" rx="3" fill="#f2a93b" fill-opacity="0.75"/>' : '') +
     '<text x="454" y="' + (y + 20) + '" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">' + it.val.toFixed(1) + (it.ex > 0 ? ' (+' + it.ex.toFixed(1) + ' ex)' : ' mol/h') + '</text>';
   });
   Z.sch.innerHTML =
    '<svg viewBox="0 0 600 285" role="img" aria-label="Molar balance bars showing consumed reactants, excess vented gas, and methane and water outputs">' +
     bSvg +
     '<text x="300" y="274" text-anchor="middle" fill="' + (hasEx ? '#f2a93b' : '#4fd8eb') + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">STATUS: ' + m.lim + '</text>' +
    '</svg>';
  }
  body.querySelector('#sl_c').oninput = e => { co2 = +e.target.value; upd(); };
  body.querySelector('#sl_h').oninput = e => { h2 = +e.target.value; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(c, h) {
    if (c != null) { co2 = c; body.querySelector('#sl_c').value = c; }
    if (h != null) { h2 = h; body.querySelector('#sl_h').value = h; }
    upd();
   },
   get() { const m = calc(); return { co2, h2, ch4: m.ch4, h2o: m.h2o, lim: m.lim }; }
  });
 };

 /* 6. HUMAN FACTORS INTERLUDE · SWISS CHEESE DEFENSE LAYERS */
 R.swiss_cheese = function(body, fig, D, hook) {
  const layers = [
   { id: 'sleep', name: '1. RESTED CREW', p: 0.20, on: false },
   { id: 'check', name: '2. CHECKLIST', p: 0.10, on: true },
   { id: 'cross', name: '3. CROSS-CHECK', p: 0.10, on: false },
   { id: 'lock',  name: '4. INTERLOCK',  p: 0.05, on: true }
  ];
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="bp-btnrow" id="sc_btns">' +
     layers.map((l, i) => '<button class="b" data-i="' + i + '" type="button"></button>').join('') +
    '</div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>ACTIVE BARRIERS</span><b id="ract"></b></div>' +
    '<div class="rbox"><span>SLIP PROBABILITY</span><b id="rprob"></b></div>' +
    '<div class="rbox"><span>HAZARD BEAM</span><b id="rbeam"></b></div>' +
    '<div class="rbox"><span>SAFETY MARGIN</span><b id="rmarg"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · HAB OPS CONSOLE (4 PHYSICAL SAFEGUARDS)', 'LIVE SCHEMATIC · SWISS CHEESE BARRIER ALIGNMENT');

  function upd() {
   let prob = 1, active = 0, firstBlock = -1;
   layers.forEach((l, i) => {
    const btn = body.querySelector('#sc_btns button[data-i="' + i + '"]');
    btn.textContent = l.name + ': ' + (l.on ? 'ON' : 'OFF');
    btn.className = 'b ' + (l.on ? 'bp-on' : 'bp-off');
    if (l.on) { active++; prob *= l.p; if (firstBlock < 0) firstBlock = i; }
   });
   const blocked = firstBlock >= 0;
   body.querySelector('#ract').textContent = active + ' of 4';
   body.querySelector('#rprob').textContent = prob >= 0.01 ? (prob * 100).toFixed(1) + '%' : '1 in ' + Math.round(1 / prob).toLocaleString();
   const rb = body.querySelector('#rbeam');
   rb.textContent = blocked ? 'BLOCKED AT LAYER ' + (firstBlock + 1) : 'PENETRATES ALL!';
   rb.className = blocked ? '' : 'crit';
   const rm = body.querySelector('#rmarg');
   rm.textContent = active === 4 ? 'DEEP DEFENSE' : (active >= 2 ? 'PARTIAL' : (active === 1 ? 'SINGLE POINT' : 'ZERO DEFENSE'));
   rm.className = active === 4 ? '' : (active >= 2 ? 'warn' : 'crit');

   /* Hardware Ops Console SVG */
   const icons = [
    { lbl: 'CREW REST', sub: 'ALERTNESS' },
    { lbl: 'CHECKLIST', sub: 'CHALLENGE/RESP' },
    { lbl: 'CROSS-CHECK', sub: '2ND PAIR EYES' },
    { lbl: 'INTERLOCK', sub: 'KEYED SWITCH' }
   ];
   let hwCards = '';
   layers.forEach((l, i) => {
    const x = 18 + i * 144;
    const col = l.on ? '#4fd8eb' : '#f2a93b';
    hwCards +=
     '<g transform="translate(' + x + ',54)">' +
      '<rect x="0" y="0" width="132" height="148" rx="8" fill="' + (l.on ? '#112942' : '#261b18') + '" stroke="' + col + '" stroke-width="2.2"/>' +
      '<circle cx="66" cy="40" r="18" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>' +
      '<text x="66" y="46" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="16" font-weight="700">' + (l.on ? '✓' : '!') + '</text>' +
      '<text x="66" y="84" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">' + icons[i].lbl + '</text>' +
      '<text x="66" y="106" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13">' + icons[i].sub + '</text>' +
      '<rect x="22" y="118" width="88" height="22" rx="4" fill="' + (l.on ? 'rgba(79,216,235,0.22)' : 'rgba(242,169,59,0.22)') + '"/>' +
      '<text x="66" y="134" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">' + (l.on ? 'ACTIVE' : 'BYPASSED') + '</text>' +
     '</g>';
   });
   Z.hw.innerHTML = '<svg viewBox="0 0 600 220" role="img" aria-label="Hab operations console showing four physical defense stations">' + hwCards + '</svg>';

   /* Swiss Cheese Barrier Schematic SVG with varied hole sizes */
   const xs = [165, 265, 365, 465];
   const beamY = 160;
   const stopX = blocked ? xs[firstBlock] - 10 : 548;
   const holes = [
    [{ dx: 0, dy: 0, r: 15 }, { dx: -12, dy: -46, r: 9 }, { dx: 10, dy: 44, r: 12 }],
    [{ dx: 0, dy: 0, r: 13 }, { dx: 11, dy: -42, r: 14 }, { dx: -9, dy: 48, r: 8 }],
    [{ dx: 0, dy: 0, r: 16 }, { dx: -10, dy: -48, r: 11 }, { dx: 12, dy: 42, r: 10 }],
    [{ dx: 0, dy: 0, r: 12 }, { dx: 8, dy: -40, r: 9 }, { dx: -11, dy: 46, r: 14 }]
   ];
   let slices = '';
   layers.forEach((l, i) => {
    const sx = xs[i], shift = l.on ? -30 : 0;
    const sCol = l.on ? '#4fd8eb' : '#f2a93b';
    slices +=
     '<g transform="translate(' + sx + ',' + (beamY + shift) + ')">' +
      '<rect x="-16" y="-64" width="32" height="128" rx="6" fill="' + (l.on ? '#1b3859' : '#3a2c1c') + '" stroke="' + sCol + '" stroke-width="2.2"/>' +
      holes[i].map(h => '<circle cx="' + h.dx + '" cy="' + h.dy + '" r="' + h.r + '" fill="#070d19" stroke="' + sCol + '" stroke-width="1.5"/>').join('') +
     '</g>' +
     '<text x="' + sx + '" y="266" text-anchor="middle" fill="' + sCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">L' + (i + 1) + '</text>';
   });
   Z.sch.innerHTML =
    '<svg viewBox="0 0 600 280" role="img" aria-label="Swiss cheese defense layers blocking or passing a red hazard beam">' +
     /* Hazard Emitter */
     '<rect x="18" y="120" width="84" height="56" rx="8" fill="#3a161b" stroke="#f0525a" stroke-width="2"/>' +
     '<text x="60" y="153" text-anchor="middle" fill="#ffd6d9" font-family="var(--gh-mono)" font-size="14" font-weight="700">HAZARD</text>' +
     /* Slices */
     slices +
     /* Hazard Beam */
     '<line x1="102" y1="' + beamY + '" x2="' + stopX + '" y2="' + beamY + '" stroke="#f0525a" stroke-width="5" stroke-linecap="round"/>' +
     (blocked
      ? '<circle cx="' + stopX + '" cy="' + beamY + '" r="10" fill="#4fd8eb" opacity="0.85"/><text x="340" y="48" text-anchor="middle" fill="#4fd8eb" font-family="var(--gh-mono)" font-size="14.5" font-weight="700">BLOCKED BY LAYER ' + (firstBlock + 1) + '</text>'
      : '<rect x="536" y="114" width="54" height="68" rx="6" fill="#f0525a"/><text x="563" y="153" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="14" font-weight="700">HIT!</text>') +
    '</svg>';
  }
  body.querySelectorAll('#sc_btns button').forEach(btn => {
   btn.onclick = () => { const i = +btn.dataset.i; layers[i].on = !layers[i].on; upd(); };
  });
  upd();
  Object.assign(hook, {
   ready: true,
   set(arr) { if (Array.isArray(arr)) arr.forEach((v, i) => { if (layers[i]) layers[i].on = !!v; }); upd(); },
   get() {
    const active = layers.filter(l => l.on).length;
    const prob = layers.reduce((p, l) => p * (l.on ? l.p : 1), 1);
    return { active, prob, blocked: active > 0, states: layers.map(l => l.on) };
   }
  });
 };

 /* 7. BUILD 8 · SHORTEST-PATH FRONTIER (BFS) VS. GREEDY TRAP */
 R.bfs_grid = function(body, fig, D, hook) {
  const W = 9, H = 6, START = [1, 3], GOAL = [7, 3];
  // U-shaped Mars canyon wall trapping naive greedy
  const WALLS = new Set(['4,1', '4,2', '4,3', '4,4', '3,1', '3,4', '2,1', '2,4']);
  const key = (x, y) => x + ',' + y;
  // Precompute BFS rings & shortest path
  const dist = new Map([[key(START[0], START[1]), 0]]);
  const parent = new Map();
  const q = [START];
  const order = [];
  while (q.length) {
   const [x, y] = q.shift();
   const d = dist.get(key(x, y));
   order.push([x, y, d]);
   for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy, k = key(nx, ny);
    if (nx < 0 || nx >= W || ny < 0 || ny >= H || WALLS.has(k) || dist.has(k)) continue;
    dist.set(k, d + 1); parent.set(k, [x, y]); q.push([nx, ny]);
   }
  }
  const bfsPath = [];
  let cur = GOAL;
  while (cur) { bfsPath.push(cur); cur = parent.get(key(cur[0], cur[1])); }
  bfsPath.reverse();
  const maxRing = dist.get(key(GOAL[0], GOAL[1])); // shortest distance = 10

  // Precompute naive greedy walk (picks neighbor with strictly lower Manhattan dist, stalls in U-trap)
  const greedyPath = [START];
  let gx = START[0], gy = START[1];
  for (let s = 0; s < 12; s++) {
   const curD = Math.abs(gx - GOAL[0]) + Math.abs(gy - GOAL[1]);
   let best = null, bestD = curD;
   for (const [dx, dy] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) {
    const nx = gx + dx, ny = gy + dy;
    if (nx < 0 || nx >= W || ny < 0 || ny >= H || WALLS.has(key(nx, ny))) continue;
    const nd = Math.abs(nx - GOAL[0]) + Math.abs(ny - GOAL[1]);
    if (nd < bestD) { bestD = nd; best = [nx, ny]; }
   }
   if (!best) break;
   gx = best[0]; gy = best[1]; greedyPath.push(best);
  }

  let mode = 'bfs', step = maxRing;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="bp-btnrow">' +
     '<button class="b bp-on" id="m_bfs" type="button">BFS (RING BY RING)</button>' +
     '<button class="b bp-off" id="m_grd" type="button">GREEDY (STRAIGHT LINE)</button>' +
    '</div>' +
    '<div class="slrow"><div class="slhd"><span>SEARCH FRONTIER STEP (0 to ' + maxRing + ')</span><b id="s_val">' + maxRing + '</b></div><input id="sl_s" class="rng" type="range" min="0" max="' + maxRing + '" step="1" value="' + maxRing + '" aria-label="Search frontier step"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>ALGORITHM</span><b id="ralg"></b></div>' +
    '<div class="rbox"><span>TILES EXPLORED</span><b id="rexp"></b></div>' +
    '<div class="rbox"><span>ROUTE LENGTH</span><b id="rlen"></b></div>' +
    '<div class="rbox"><span>OUTCOME</span><b id="rout"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE · AUTONOMOUS MARS ROVER, LIDAR & FIFO QUEUE', 'LIVE SCHEMATIC · 9 × 6 CRATER GRID WITH U-SHAPED CANYON');

  function upd() {
   body.querySelector('#m_bfs').className = 'b ' + (mode === 'bfs' ? 'bp-on' : '');
   body.querySelector('#m_grd').className = 'b ' + (mode === 'greedy' ? 'bp-off' : '');
   body.querySelector('#s_val').textContent = 'STEP ' + step;
   const reached = mode === 'bfs' && step >= maxRing;
   const explored = mode === 'bfs'
    ? order.filter(o => o[2] <= step).length
    : Math.min(greedyPath.length, step + 1);
   const trapped = mode === 'greedy' && step >= greedyPath.length - 1;

   body.querySelector('#ralg').textContent = mode === 'bfs' ? 'BFS (FIFO)' : 'GREEDY';
   body.querySelector('#rexp').textContent = explored + ' tiles';
   body.querySelector('#rlen').textContent = reached ? maxRing + ' steps' : (mode === 'greedy' ? Math.min(step, greedyPath.length - 1) + ' (STALLED)' : 'EXPANDING…');
   const ro = body.querySelector('#rout');
   ro.textContent = reached ? 'SHORTEST FOUND' : (trapped ? 'TRAPPED IN CANYON!' : 'SEARCHING');
   ro.className = trapped ? 'crit' : (reached ? '' : 'warn');

   /* Hardware Rover Cutaway SVG */
   const rCol = trapped ? '#f0525a' : '#4fd8eb';
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 220" role="img" aria-label="Six-wheel Mars autonomous rover with stereo navcam, LIDAR sweep cone, and flight computer queue readout">' +
     '<rect x="0" y="176" width="600" height="44" fill="#2b1914"/><line x1="0" y1="176" x2="600" y2="176" stroke="#6c3a2a" stroke-width="2.5"/>' +
     /* LIDAR Sweep Cone */
     '<polygon points="222,68 350,42 350,126" fill="' + rCol + '" fill-opacity="0.16" stroke="' + rCol + '" stroke-width="1.5" stroke-dasharray="5,4"/>' +
     /* Rover Body & Mast */
     '<rect x="86" y="102" width="136" height="46" rx="8" fill="#1b2d4a" stroke="#9ab0d0" stroke-width="2.2"/>' +
     '<rect x="96" y="92" width="96" height="10" rx="3" fill="#2b4d7c" stroke="#6f95c9"/>' +
     '<line x1="202" y1="102" x2="202" y2="68" stroke="#9ab0d0" stroke-width="6"/>' +
     '<rect x="188" y="56" width="38" height="22" rx="4" fill="#18243a" stroke="' + rCol + '" stroke-width="2"/>' +
     '<circle cx="216" cy="67" r="5" fill="' + rCol + '"/>' +
     /* 6-wheel rocker-bogie */
     '<line x1="102" y1="148" x2="102" y2="164" stroke="#8aa3c8" stroke-width="4"/><line x1="154" y1="148" x2="154" y2="164" stroke="#8aa3c8" stroke-width="4"/><line x1="206" y1="148" x2="206" y2="164" stroke="#8aa3c8" stroke-width="4"/>' +
     '<circle cx="102" cy="166" r="14" fill="#111926" stroke="#9ab0d0" stroke-width="4"/><circle cx="154" cy="166" r="14" fill="#111926" stroke="#9ab0d0" stroke-width="4"/><circle cx="206" cy="166" r="14" fill="#111926" stroke="#9ab0d0" stroke-width="4"/>' +
     '<text x="154" y="131" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">ROVER BRAIN</text>' +
     /* Flight Computer Box on right */
     '<rect x="372" y="44" width="208" height="118" rx="8" fill="#111c30" stroke="' + rCol + '" stroke-width="2"/>' +
     '<text x="476" y="70" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14" font-weight="600">PATH PLANNER CPU</text>' +
     '<text x="476" y="102" text-anchor="middle" fill="' + rCol + '" font-family="var(--gh-mono)" font-size="16" font-weight="700">' + (mode === 'bfs' ? 'MODE: BFS FIFO' : 'MODE: GREEDY') + '</text>' +
     '<text x="476" y="128" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14">RING d = ' + step + ' · VISITED ' + explored + '</text>' +
     '<text x="476" y="150" text-anchor="middle" fill="' + (trapped ? '#f0525a' : '#58d68d') + '" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">' + (reached ? 'OPTIMAL ROUTE: 10 STEPS' : (trapped ? 'DEAD-END WALL STALL' : 'SCANNING FRONTIER')) + '</text>' +
    '</svg>';

   /* 9x6 Mars Crater Grid SVG */
   const cell = 35, ox = 142, oy = 44;
   let tiles = '';
   const greedySet = new Set(greedyPath.slice(0, step + 1).map(p => key(p[0], p[1])));
   const pathSet = new Set(reached ? bfsPath.map(p => key(p[0], p[1])) : []);
   for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
     const k = key(x, y), px = ox + x * cell, py = oy + y * cell;
     const isWall = WALLS.has(k), isS = x === START[0] && y === START[1], isG = x === GOAL[0] && y === GOAL[1];
     const d = dist.get(k);
     let fill = '#0d1729', stroke = '#223352', txt = '';
     if (isWall) { fill = '#52291e'; stroke = '#9c4c36'; txt = '▲'; }
     else if (mode === 'bfs' && d != null && d <= step) {
      fill = pathSet.has(k) ? '#154b5c' : 'rgba(79,216,235,' + (0.08 + 0.18 * (1 - d / (maxRing + 2))).toFixed(2) + ')';
      stroke = pathSet.has(k) ? '#4fd8eb' : '#2d5778';
      txt = String(d);
     } else if (mode === 'greedy' && greedySet.has(k)) {
      fill = '#4a1b22'; stroke = '#f0525a';
     }
     if (isS) { fill = '#1c446b'; stroke = '#fff'; txt = 'R'; }
     if (isG) { fill = '#1b4f3a'; stroke = '#58d68d'; txt = '★'; }
     tiles += '<rect x="' + px + '" y="' + py + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>';
     if (txt) tiles += '<text x="' + (px + 19) + '" y="' + (py + 25) + '" text-anchor="middle" fill="' + (isWall ? '#e08b72' : '#e8f1ff') + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">' + txt + '</text>';
    }
   }
   // Draw path polyline
   const pts = (reached ? bfsPath : (mode === 'greedy' ? greedyPath.slice(0, step + 1) : []))
    .map(p => (ox + p[0] * cell + 17) + ',' + (oy + p[1] * cell + 17)).join(' ');
   const poly = pts ? '<polyline points="' + pts + '" fill="none" stroke="' + (mode === 'greedy' ? '#f0525a' : '#4fd8eb') + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' : '';
   Z.sch.innerHTML =
    '<svg viewBox="0 0 600 286" role="img" aria-label="9 by 6 Mars crater pathfinding grid comparing BFS and Greedy around a U-shaped canyon">' +
     tiles + poly +
     '<text x="300" y="280" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">R = ROVER START   ·   ▲ = CANYON WALL   ·   ★ = ICE BEACON</text>' +
    '</svg>';
  }
  body.querySelector('#m_bfs').onclick = () => { mode = 'bfs'; upd(); };
  body.querySelector('#m_grd').onclick = () => { mode = 'greedy'; upd(); };
  body.querySelector('#sl_s').oninput = e => { step = +e.target.value; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(m, s) {
    if (m) mode = m;
    if (s != null) { step = s; body.querySelector('#sl_s').value = s; }
    upd();
   },
   get() {
    return {
     mode, step,
     reached: mode === 'bfs' && step >= maxRing,
     trapped: mode === 'greedy' && step >= greedyPath.length - 1,
     shortest: maxRing
    };
   }
  });
 };


 /* =========================================================================
    PHASE 2B BLUEPRINTS (LEGS 4 TO 5 + KAY HATCH)
    Every Blueprint pairs a concrete physical hardware cutaway (top) with
    a live interactive engineering schematic / plot (bottom).
    ========================================================================= */

 /* 8. BUILD 9 · CRYO TANK (PV = nRT) & STRESS-STRAIN CURVE */
 R.cryo_tank = function(body, fig, D, hook) {
  const CY = css('--gh-cyan'), NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red');
  const SY = 275, SU = 310, E_GPA = 70, R_TANK = 0.75; // Al-Li 2195 yield 275 MPa
  const N_MOL = 220, R_GAS = 8.314, V_TANK = 0.30; // PV = nRT -> 0.55 MPa @ 90K to 1.83 MPa @ 300K
  let T = 115, wallMm = 5.0;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>TANK TEMPERATURE T (90 to 300 K)</span><b id="t_val">115 K</b></div><input id="sl_t" class="rng" type="range" min="90" max="300" step="5" value="115" aria-label="Tank temperature in kelvin"></div>' +
    '<div class="slrow"><div class="slhd"><span>WALL THICKNESS t (2.0 to 10.0 mm)</span><b id="w_val">5.0 mm</b></div><input id="sl_w" class="rng" type="range" min="2" max="10" step="0.5" value="5" aria-label="Wall thickness in millimetres"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>TANK PRESSURE P</span><b id="rp"></b></div>' +
    '<div class="rbox"><span>HOOP STRESS \u03c3</span><b id="rs"></b></div>' +
    '<div class="rbox"><span>FACTOR OF SAFETY</span><b id="rfs"></b></div>' +
    '<div class="rbox"><span>TANK STATUS</span><b id="rst"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 CRYO LOX / CH4 TANK, MLI BLANKET & VENT VALVE', 'LIVE PLOT \u00b7 AL-LI WALL STRESS\u2013STRAIN CURVE & OPERATING POINT');
  const b = splitBoard(Z.sch, [-0.14, 365, 1.12, -55], 'cryo_tank');
  b.create('segment', [[0, 0], [1.06, 0]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[0, 0], [0, 345]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [0.2, 0.4, 0.6, 0.8, 1.0].forEach(ex => {
   b.create('segment', [[ex, 0], [ex, 335]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [ex, -28, ex.toFixed(1) + '%'], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [100, 200, 275].forEach(sy => {
   b.create('segment', [[0, sy], [1.04, sy]], { strokeColor: sy === SY ? RED : '#1e2c44', strokeWidth: sy === SY ? 1.8 : 1, dash: sy === SY ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [-0.02, sy, sy + ''], { anchorX: 'right', fontSize: 13.5, strokeColor: sy === SY ? RED : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('segment', [[0, SY / 2], [1.04, SY / 2]], { strokeColor: AMB, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
  b.create('text', [1.03, SY + 16, 'YIELD 275 MPa (FS = 1.0)'], { anchorX: 'right', fontSize: 14, strokeColor: RED, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  b.create('text', [1.03, SY / 2 + 14, 'SAFE LIMIT 138 MPa (FS = 2.0)'], { anchorX: 'right', fontSize: 13.5, strokeColor: AMB, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  b.create('text', [0.54, -48, 'STRAIN \u03b5 (%) \u2192'], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#9ab0d0', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  // Material stress-strain curve (elastic up to eps_y = 0.393%, then plastic plateau to 1.0%)
  const epsY = (SY / (E_GPA * 1000)) * 100; // ~0.393%
  b.create('curve', [e => e, e => e <= epsY ? (e / epsY) * SY : SY + (SU - SY) * Math.sin(Math.min(1, (e - epsY) / (1.0 - epsY)) * Math.PI * 0.5), 0, 1.0], { strokeColor: CY, strokeWidth: 3.2, highlight: false });
  function calc() {
   const P = (N_MOL * R_GAS * T / V_TANK) / 1e6; // MPa
   const sig = (P * R_TANK) / (wallMm / 1000); // MPa
   const fs = SY / Math.max(1, sig);
   const eps = sig <= SY ? (sig / (E_GPA * 1000)) * 100 : Math.min(0.98, epsY + (sig - SY) / 280);
   const yPlot = sig <= SY ? sig : Math.min(315, SY + (SU - SY) * Math.sin(Math.min(1, (eps - epsY) / (1.0 - epsY)) * Math.PI * 0.5));
   return { P, sig, fs, eps, yPlot };
  }
  b.create('segment', [[() => calc().eps, 0], [() => calc().eps, () => calc().yPlot]], { strokeColor: () => calc().fs < 1.0 ? RED : (calc().fs < 2.0 ? AMB : NOM), strokeWidth: 1.8, dash: 2, fixed: true, highlight: false });
  b.create('point', [() => calc().eps, () => calc().yPlot], { size: 6.5, fillColor: () => calc().fs < 1.0 ? RED : (calc().fs < 2.0 ? AMB : NOM), strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false });

  function drawHw(m) {
   const crit = m.fs < 1.0, warn = m.fs < 2.0 && !crit;
   const col = crit ? '#f0525a' : (warn ? '#f2a93b' : '#4fd8eb');
   const wallPx = Math.round(4 + wallMm * 1.4);
   const liqFrac = Math.max(0.12, Math.min(0.76, 1.05 - (T - 90) / 240));
   const liqH = Math.round(liqFrac * 124), liqY = 178 - liqH;
   const bubs = T > 130 ? '<circle cx="245" cy="' + (liqY + 18) + '" r="4" fill="#9aefff" opacity="0.8"/><circle cx="290" cy="' + (liqY + 10) + '" r="5" fill="#9aefff" opacity="0.8"/><circle cx="335" cy="' + (liqY + 22) + '" r="3.5" fill="#9aefff" opacity="0.8"/>' : '';
   const ventPlume = (crit || warn) ? '<path d="M292 42 Q278 22 262 12 M300 42 Q300 20 300 8 M308 42 Q322 22 338 12" stroke="' + col + '" stroke-width="2.5" fill="none" opacity="0.9"/>' : '';
   const ang = -125 + Math.min(1, m.P / 2.0) * 250;
   const rad = (ang - 90) * Math.PI / 180;
   const nx = 492 + 24 * Math.cos(rad), ny = 104 + 24 * Math.sin(rad);
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Cryogenic propellant tank cutaway with MLI blanket, liquid level, relief vent valve, and pressure gauge">' +
     /* MLI Foil Jacket */
     '<rect x="150" y="46" width="300" height="148" rx="48" fill="#3a2f16" stroke="#d8b24c" stroke-width="2.2" stroke-dasharray="6,3"/>' +
     '<text x="72" y="106" text-anchor="middle" fill="#e8c86a" font-family="var(--gh-mono)" font-size="14" font-weight="600">MLI GOLD</text>' +
     '<text x="72" y="124" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="13.5">FOIL JACKET</text>' +
     '<line x1="120" y1="112" x2="150" y2="112" stroke="#d8b24c" stroke-width="1.6"/>' +
     /* Pressure Vessel Wall (scales with t) */
     '<rect x="164" y="54" width="272" height="132" rx="40" fill="#0d182b" stroke="' + col + '" stroke-width="' + wallPx + '"/>' +
     /* Vapor Headspace + Liquid Pool */
     '<clipPath id="cryoClip"><rect x="172" y="62" width="256" height="116" rx="34"/></clipPath>' +
     '<g clip-path="url(#cryoClip)">' +
      '<rect x="172" y="62" width="256" height="116" fill="#13223b"/>' +
      '<rect x="172" y="' + liqY + '" width="256" height="' + liqH + '" fill="#1f6d9e" opacity="0.72"/>' +
      '<line x1="172" y1="' + liqY + '" x2="428" y2="' + liqY + '" stroke="#7ae6ff" stroke-width="2"/>' +
      bubs +
     '</g>' +
     '<text x="300" y="96" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">BOIL-OFF VAPOR · ' + T + ' K</text>' +
     '<text x="300" y="160" text-anchor="middle" fill="#e8f6ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">LIQUID CH4 / LOX</text>' +
     /* Relief Vent Valve on Top */
     '<rect x="284" y="38" width="32" height="16" rx="4" fill="#1c2a42" stroke="' + col + '" stroke-width="2"/>' +
     ventPlume +
     '<text x="462" y="52" text-anchor="start" fill="' + col + '" font-family="var(--gh-mono)" font-size="13.5" font-weight="600">' + (crit ? 'RELIEF OPEN!' : 'VENT VALVE') + '</text>' +
     '<line x1="316" y1="46" x2="456" y2="46" stroke="' + col + '" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.7"/>' +
     /* Tank Wall Label */
     '<text x="300" y="216" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">AL-LI WALL t = ' + wallMm.toFixed(1) + ' mm · \u03c3 = ' + Math.round(m.sig) + ' MPa (FS ' + m.fs.toFixed(2) + ')</text>' +
     /* Analog Pressure Gauge on Right */
     '<line x1="436" y1="104" x2="458" y2="104" stroke="#8ea6c8" stroke-width="4"/>' +
     '<circle cx="492" cy="104" r="34" fill="#0d1526" stroke="' + col + '" stroke-width="3"/>' +
     '<line x1="492" y1="104" x2="' + nx.toFixed(1) + '" y2="' + ny.toFixed(1) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
     '<circle cx="492" cy="104" r="4" fill="#fff"/>' +
     '<text x="492" y="156" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">' + m.P.toFixed(2) + ' MPa</text>' +
     '<text x="492" y="174" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">PRESSURE</text>' +
    '</svg>';
  }

  function upd() {
   const m = calc();
   body.querySelector('#t_val').textContent = T + ' K';
   body.querySelector('#w_val').textContent = wallMm.toFixed(1) + ' mm';
   body.querySelector('#rp').textContent = m.P.toFixed(2) + ' MPa';
   const rs = body.querySelector('#rs');
   rs.textContent = Math.round(m.sig) + ' MPa';
   rs.className = m.fs < 1.0 ? 'crit' : (m.fs < 2.0 ? 'warn' : '');
   const rfs = body.querySelector('#rfs');
   rfs.textContent = m.fs.toFixed(2);
   rfs.className = m.fs < 1.0 ? 'crit' : (m.fs < 2.0 ? 'warn' : '');
   const rst = body.querySelector('#rst');
   rst.textContent = m.fs < 1.0 ? 'WALL YIELD!' : (m.fs < 2.0 ? 'LOW MARGIN' : 'SAFE (FS \u2265 2)');
   rst.className = m.fs < 1.0 ? 'crit' : (m.fs < 2.0 ? 'warn' : '');
   drawHw(m);
   b.update();
  }
  const st = body.querySelector('#sl_t'), sw = body.querySelector('#sl_w');
  st.addEventListener('input', () => { T = +st.value; upd(); });
  sw.addEventListener('input', () => { wallMm = +sw.value; upd(); });
  upd();
  Object.assign(hook, {
   ready: true,
   set(tVal, wVal) {
    if (tVal != null) { T = tVal; st.value = tVal; }
    if (wVal != null) { wallMm = wVal; sw.value = wVal; }
    upd();
   },
   get() { const m = calc(); return { T, wallMm, P: m.P, sig: m.sig, fs: m.fs, yielded: m.fs < 1.0 }; }
  });
 };

 /* 9. KAY HATCH · BLACK-BOX SCALE FAULT VS. PHYSICAL GAUGE */
 R.sensor_vote = function(body, fig, D, hook) {
  let fault = true, manual = false;
  const P_TRUE = 101;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="bp-btnrow">' +
     '<button id="b_nom" class="b" type="button">1\u00d7 NOMINAL ADC</button>' +
     '<button id="b_flt" class="b" type="button">10\u00d7 SCALE FAULT (S1+S2)</button>' +
    '</div>' +
    '<div class="bp-btnrow">' +
     '<button id="b_ov" class="b" type="button">MANUAL BRASS GAUGE OVERRIDE: OFF</button>' +
    '</div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>BRASS GAUGE (TRUE)</span><b id="rbr">101 kPa</b></div>' +
    '<div class="rbox"><span>KAY VOTER READ</span><b id="rkv"></b></div>' +
    '<div class="rbox"><span>DISAGREEMENT</span><b id="rdis"></b></div>' +
    '<div class="rbox"><span>HATCH LATCH</span><b id="rh"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 HATCH BULKHEAD, BRASS BOURDON GAUGE & LATCH', 'LIVE SCHEMATIC \u00b7 DIGITAL 2-OF-3 VOTER VS. PHYSICAL GROUND TRUTH');

  function upd() {
   const s1 = fault ? P_TRUE * 10 : P_TRUE;
   const s2 = fault ? P_TRUE * 10 : P_TRUE;
   const s3 = P_TRUE;
   const voter = fault ? 1010 : 101;
   const open = !fault || manual;
   const vCol = fault ? '#f0525a' : '#3dd68c';
   const hCol = open ? '#3dd68c' : '#f0525a';

   body.querySelector('#b_nom').className = 'b ' + (!fault ? 'bp-on' : '');
   body.querySelector('#b_flt').className = 'b ' + (fault ? 'bp-off' : '');
   const ov = body.querySelector('#b_ov');
   ov.textContent = 'MANUAL BRASS GAUGE OVERRIDE: ' + (manual ? 'ENGAGED' : 'OFF');
   ov.className = 'b ' + (manual ? 'bp-on' : '');

   const rkv = body.querySelector('#rkv');
   rkv.textContent = voter + ' kPa';
   rkv.className = fault ? 'crit' : '';
   const rdis = body.querySelector('#rdis');
   rdis.textContent = fault ? '+909 kPa (10\u00d7)' : '0 kPa (MATCH)';
   rdis.className = fault ? 'crit' : '';
   const rh = body.querySelector('#rh');
   rh.textContent = open ? (manual && fault ? 'UNLATCHED (MANUAL)' : 'UNLATCHED') : 'KAY LOCKOUT';
   rh.className = open ? '' : 'crit';

   /* Top: Hatch bulkhead + gleaming brass 101 kPa Bourdon gauge + digital box */
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Corridor hatch bulkhead with brass 101 kPa pressure gauge, KAY sensor box, and manual hatch latch">' +
     /* Bulkhead wall */
     '<rect x="14" y="26" width="572" height="190" rx="10" fill="#131e33" stroke="#3c5275" stroke-width="2"/>' +
     /* Brass Bourdon Gauge (left) */
     '<circle cx="116" cy="116" r="64" fill="#3a2c12" stroke="#d9aa42" stroke-width="6"/>' +
     '<circle cx="116" cy="116" r="52" fill="#f2e9d2" stroke="#8a6820" stroke-width="2"/>' +
     '<path d="M84 146 A44 44 0 1 1 148 146" fill="none" stroke="#6c521e" stroke-width="2"/>' +
     '<line x1="116" y1="116" x2="116" y2="74" stroke="#c42b2b" stroke-width="3.5" stroke-linecap="round"/>' +
     '<circle cx="116" cy="116" r="6" fill="#2a2216"/>' +
     '<text x="116" y="142" text-anchor="middle" fill="#1e1910" font-family="var(--gh-mono)" font-size="16" font-weight="700">101 kPa</text>' +
     '<text x="116" y="202" text-anchor="middle" fill="#e8c86a" font-family="var(--gh-mono)" font-size="14" font-weight="700">BRASS GAUGE</text>' +
     /* Center: KAY Digital Sensor Panel */
     '<rect x="210" y="48" width="186" height="132" rx="8" fill="#0b1322" stroke="' + vCol + '" stroke-width="2.4"/>' +
     '<text x="303" y="72" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14" font-weight="700">KAY DIGITAL PANEL</text>' +
     '<text x="303" y="102" text-anchor="middle" fill="' + (fault ? '#f0525a' : '#3dd68c') + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">S1: ' + s1 + '  S2: ' + s2 + '</text>' +
     '<text x="303" y="126" text-anchor="middle" fill="#3dd68c" font-family="var(--gh-mono)" font-size="15" font-weight="700">S3: ' + s3 + ' kPa</text>' +
     '<rect x="224" y="138" width="158" height="30" rx="5" fill="' + (fault ? 'rgba(240,82,90,.18)' : 'rgba(61,214,140,.16)') + '" stroke="' + vCol + '"/>' +
     '<text x="303" y="159" text-anchor="middle" fill="' + vCol + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">VOTER: ' + voter + ' kPa</text>' +
     '<text x="303" y="202" text-anchor="middle" fill="' + vCol + '" font-family="var(--gh-mono)" font-size="13.5" font-weight="600">' + (fault ? '2-OF-3 FOOLED (10\u00d7)' : 'CHANNELS NOMINAL') + '</text>' +
     /* Right: Physical Hatch Interlock Handle */
     '<rect x="424" y="48" width="142" height="132" rx="10" fill="#18253b" stroke="' + hCol + '" stroke-width="2.6"/>' +
     '<text x="495" y="74" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="700">HATCH LATCH</text>' +
     '<rect x="456" y="92" width="78" height="22" rx="6" fill="' + hCol + '" transform="' + (open ? 'rotate(-26 495 103)' : '') + '"/>' +
     '<circle cx="495" cy="103" r="8" fill="#0b1322" stroke="#fff" stroke-width="2"/>' +
     '<text x="495" y="160" text-anchor="middle" fill="' + hCol + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">' + (open ? 'OPEN / CLEAR' : 'LOCKED OUT') + '</text>' +
     '<text x="495" y="202" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">' + (manual ? 'MANUAL OVERRIDE' : 'AUTO INTERLOCK') + '</text>' +
    '</svg>';

   /* Bottom: Signal Chain & Bar Comparison SVG */
   const barW = val => Math.min(250, Math.round((val / 1010) * 250));
   Z.sch.innerHTML =
    '<svg viewBox="0 0 600 265" role="img" aria-label="Signal chain comparing digital ADC channels, 2-of-3 voter, and brass Bourdon tube ground truth">' +
     /* Digital path boxes */
     '<text x="20" y="54" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14" font-weight="700">CHANNEL COMPARISON (kPa)</text>' +
     /* S1 */
     '<text x="20" y="88" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">S1 (ADC ' + (fault ? '10\u00d7' : '1\u00d7') + ')</text>' +
     '<rect x="148" y="72" width="260" height="22" rx="4" fill="#0d1729" stroke="#2d4163"/>' +
     '<rect x="148" y="72" width="' + barW(s1) + '" height="22" rx="4" fill="' + (fault ? '#f0525a' : '#4fd8eb') + '"/>' +
     '<text x="418" y="88" fill="' + (fault ? '#f0525a' : '#e8f1ff') + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">' + s1 + ' kPa</text>' +
     /* S2 */
     '<text x="20" y="124" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">S2 (ADC ' + (fault ? '10\u00d7' : '1\u00d7') + ')</text>' +
     '<rect x="148" y="108" width="260" height="22" rx="4" fill="#0d1729" stroke="#2d4163"/>' +
     '<rect x="148" y="108" width="' + barW(s2) + '" height="22" rx="4" fill="' + (fault ? '#f0525a' : '#4fd8eb') + '"/>' +
     '<text x="418" y="124" fill="' + (fault ? '#f0525a' : '#e8f1ff') + '" font-family="var(--gh-mono)" font-size="15" font-weight="700">' + s2 + ' kPa</text>' +
     /* S3 */
     '<text x="20" y="160" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">S3 (ADC 1\u00d7)</text>' +
     '<rect x="148" y="144" width="260" height="22" rx="4" fill="#0d1729" stroke="#2d4163"/>' +
     '<rect x="148" y="144" width="' + barW(s3) + '" height="22" rx="4" fill="#3dd68c"/>' +
     '<text x="418" y="160" fill="#3dd68c" font-family="var(--gh-mono)" font-size="15" font-weight="700">' + s3 + ' kPa (OUTVOTED)</text>' +
     /* Brass Gauge */
     '<text x="20" y="196" fill="#e8c86a" font-family="var(--gh-mono)" font-size="14" font-weight="700">BRASS TUBE</text>' +
     '<rect x="148" y="180" width="260" height="22" rx="4" fill="#0d1729" stroke="#8a6820"/>' +
     '<rect x="148" y="180" width="' + barW(P_TRUE) + '" height="22" rx="4" fill="#d9aa42"/>' +
     '<text x="418" y="196" fill="#e8c86a" font-family="var(--gh-mono)" font-size="15" font-weight="700">101 kPa (PHYSICAL)</text>' +
     /* Decision Summary Banner */
     '<rect x="20" y="218" width="560" height="36" rx="6" fill="' + (open ? 'rgba(61,214,140,.14)' : 'rgba(240,82,90,.16)') + '" stroke="' + hCol + '" stroke-width="1.8"/>' +
     '<text x="300" y="241" text-anchor="middle" fill="' + hCol + '" font-family="var(--gh-mono)" font-size="14.5" font-weight="700">' +
      (fault ? (manual ? 'VERIFIED AGAINST BRASS GAUGE (101 kPa) \u2192 OVERRIDE PERMITTED' : 'COMMON-MODE ADC FAULT \u2192 KAY LOCKS HATCH AT FALSE 1010 kPa') : 'DIGITAL VOTER & PHYSICAL GAUGE AGREE AT 101 kPa \u2192 HATCH CLEAR') +
     '</text>' +
    '</svg>';
  }
  body.querySelector('#b_nom').onclick = () => { fault = false; upd(); };
  body.querySelector('#b_flt').onclick = () => { fault = true; upd(); };
  body.querySelector('#b_ov').onclick = () => { manual = !manual; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(f, m) { if (f != null) fault = !!f; if (m != null) manual = !!m; upd(); },
   get() { return { fault, manual, voter: fault ? 1010 : 101, open: !fault || manual }; }
  });
 };

 /* 10. BUILD 11 · VENTURI PRESSURE HEAD & SERIES RELIABILITY */
 R.bernoulli = function(body, fig, D, hook) {
  const CY = css('--gh-cyan'), NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red');
  const RHO = 1141, P1 = 350, V1 = 4.0, PVAP = 110; // LOX at 90 K, kPa
  let ratio = 0.65, rValve = 0.95;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>THROAT RATIO d\u2082/d\u2081 (0.35 to 0.90)</span><b id="d_val">0.65</b></div><input id="sl_d" class="rng" type="range" min="0.35" max="0.90" step="0.05" value="0.65" aria-label="Venturi throat diameter ratio"></div>' +
    '<div class="slrow"><div class="slhd"><span>VALVE RELIABILITY r (0.80 to 0.99)</span><b id="r_val">0.95</b></div><input id="sl_r" class="rng" type="range" min="0.80" max="0.99" step="0.01" value="0.95" aria-label="Single valve reliability"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>THROAT VELOCITY v\u2082</span><b id="rv"></b></div>' +
    '<div class="rbox"><span>THROAT PRESSURE P\u2082</span><b id="rp"></b></div>' +
    '<div class="rbox"><span>3-VALVE R_sys = r\u00b3</span><b id="rr"></b></div>' +
    '<div class="rbox"><span>FLOW STATUS</span><b id="rs"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 LOX VENTURI FEEDLINE & 3-VALVE SERIES CHAIN', 'LIVE PLOT \u00b7 STATIC PRESSURE P(x) ALONG VENTURI VS. VAPOR LIMIT');
  const b = splitBoard(Z.sch, [-1.4, 415, 10.8, -60], 'bernoulli');
  b.create('segment', [[0, 0], [10.3, 0]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[0, 0], [0, 390]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [0, 5, 10].forEach((x, i) => {
   b.create('segment', [[x, 0], [x, 380]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [x, -30, ['INLET', 'THROAT', 'OUTLET'][i]], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [110, 200, 350].forEach(pk => {
   b.create('segment', [[0, pk], [10.2, pk]], { strokeColor: pk === PVAP ? RED : '#1e2c44', strokeWidth: pk === PVAP ? 2 : 1, dash: pk === PVAP ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [-0.2, pk, pk + ''], { anchorX: 'right', fontSize: 13.5, strokeColor: pk === PVAP ? RED : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [10.1, PVAP + 18, '110 kPa LOX VAPOR LIMIT (CAVITATION)'], { anchorX: 'right', fontSize: 13.5, strokeColor: RED, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  const diamAt = x => 1 - (1 - ratio) * Math.exp(-Math.pow((x - 5) / 1.8, 2));
  const pAt = x => {
   const d = diamAt(x), v = V1 / (d * d);
   const p = P1 - 0.5 * RHO * (v * v - V1 * V1) / 1000;
   return Math.max(0, p);
  };
  b.create('curve', [x => x, x => pAt(x), 0, 10], { strokeColor: () => pAt(5) < PVAP ? RED : CY, strokeWidth: 3.2, highlight: false });
  b.create('point', [5, () => pAt(5)], { size: 6.5, fillColor: () => pAt(5) < PVAP ? RED : CY, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false });

  function drawHw(v2, P2, Rsys) {
   const cav = P2 < PVAP;
   const fCol = cav ? '#f0525a' : '#4fd8eb';
   const halfW = Math.round(32 * ratio);
   const topY = 104 - halfW, botY = 104 + halfW;
   const p2Bar = Math.max(5, Math.round((Math.max(0, P2) / 360) * 38));
   const bubs = cav ? '<circle cx="286" cy="98" r="4" fill="#fff"/><circle cx="304" cy="110" r="5" fill="#fff"/><circle cx="322" cy="101" r="3.5" fill="#fff"/><text x="300" y="154" text-anchor="middle" fill="#f0525a" font-family="var(--gh-mono)" font-size="14" font-weight="700">CAVITATION BUBBLES!</text>' : '';
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="LOX Venturi pipe cutaway with throat constriction, pressure taps, and 3-valve series chain">' +
     /* Venturi pipe body */
     '<path d="M30 70 L170 70 Q245 70 275 ' + topY + ' L325 ' + topY + ' Q355 70 430 70 L570 70 L570 138 L430 138 Q355 138 325 ' + botY + ' L275 ' + botY + ' Q245 138 170 138 L30 138 Z" fill="#132a47" stroke="' + fCol + '" stroke-width="3"/>' +
     /* Flow streamlines */
     '<path d="M55 104 L545 104" stroke="' + fCol + '" stroke-width="2" stroke-dasharray="10,6" opacity="0.8"/>' +
     bubs +
     /* Pressure Manometer Taps (clearly below top tag) */
     '<rect x="108" y="36" width="16" height="34" fill="#0d1526" stroke="#85a1c7"/>' +
     '<rect x="110" y="40" width="12" height="30" fill="#4fd8eb"/>' +
     '<text x="132" y="58" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="13.5" font-weight="600">P1 350 kPa</text>' +
     '<rect x="292" y="36" width="16" height="' + (topY - 36) + '" fill="#0d1526" stroke="' + fCol + '"/>' +
     '<rect x="294" y="' + Math.max(38, topY - p2Bar) + '" width="12" height="' + Math.min(topY - 38, p2Bar) + '" fill="' + fCol + '"/>' +
     '<text x="316" y="58" fill="' + fCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">P2 ' + Math.round(P2) + ' kPa · ' + v2.toFixed(1) + ' m/s</text>' +
     /* 3-Valve Series Reliability Chain at bottom */
     '<line x1="60" y1="184" x2="540" y2="184" stroke="#6f8bb3" stroke-width="4"/>' +
     [150, 300, 450].map((vx, i) =>
      '<rect x="' + (vx - 44) + '" y="164" width="88" height="40" rx="6" fill="#18263d" stroke="' + (Rsys < 0.80 ? '#f2a93b' : '#3dd68c') + '" stroke-width="2"/>' +
      '<text x="' + vx + '" y="182" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">VALVE ' + (i + 1) + '</text>' +
      '<text x="' + vx + '" y="198" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">r=' + rValve.toFixed(2) + '</text>'
     ).join('') +
     '<text x="300" y="224" text-anchor="middle" fill="' + (Rsys < 0.80 ? '#f2a93b' : '#3dd68c') + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">3-VALVE SERIES RELIABILITY R_sys = r\u00b3 = ' + (Rsys * 100).toFixed(1) + '%</text>' +
    '</svg>';
  }

  function upd() {
   const v2 = V1 / (ratio * ratio);
   const P2 = Math.max(0, P1 - 0.5 * RHO * (v2 * v2 - V1 * V1) / 1000);
   const Rsys = Math.pow(rValve, 3);
   body.querySelector('#d_val').textContent = ratio.toFixed(2);
   body.querySelector('#r_val').textContent = rValve.toFixed(2);
   body.querySelector('#rv').textContent = v2.toFixed(1) + ' m/s';
   const rp = body.querySelector('#rp');
   rp.textContent = Math.round(P2) + ' kPa';
   rp.className = P2 < PVAP ? 'crit' : '';
   const rr = body.querySelector('#rr');
   rr.textContent = (Rsys * 100).toFixed(1) + '%';
   rr.className = Rsys < 0.80 ? 'warn' : '';
   const rs = body.querySelector('#rs');
   rs.textContent = P2 < PVAP ? 'CAVITATION!' : 'LIQUID NOMINAL';
   rs.className = P2 < PVAP ? 'crit' : '';
   drawHw(v2, P2, Rsys);
   b.update();
  }
  const sd = body.querySelector('#sl_d'), sr = body.querySelector('#sl_r');
  sd.addEventListener('input', () => { ratio = +sd.value; upd(); });
  sr.addEventListener('input', () => { rValve = +sr.value; upd(); });
  upd();
  Object.assign(hook, {
   ready: true,
   set(dVal, rVal) {
    if (dVal != null) { ratio = dVal; sd.value = dVal; }
    if (rVal != null) { rValve = rVal; sr.value = rVal; }
    upd();
   },
   get() {
    const v2 = V1 / (ratio * ratio);
    const P2 = Math.max(0, P1 - 0.5 * RHO * (v2 * v2 - V1 * V1) / 1000);
    return { ratio, rValve, v2, P2, Rsys: Math.pow(rValve, 3), cavitation: P2 < PVAP };
   }
  });
 };

 /* 11. BUILD 12 · TSIOLKOVSKY STAGING & EULER BUCKLING */
 R.rocket_eq = function(body, fig, D, hook) {
  const CY = css('--gh-cyan'), NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red');
  const VE = 3.30, ORBIT_DV = 4.10, THRUST_KN = 250, EI_MN = 1.60;
  let stages = 2, pay = 500, colL = 6.0;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="bp-btnrow">' +
     '<button id="b_s1" class="b" type="button">1-STAGE (SSTO)</button>' +
     '<button id="b_s2" class="b" type="button">2-STAGE DROP</button>' +
    '</div>' +
    '<div class="slrow"><div class="slhd"><span>PAYLOAD MASS (100 to 1200 kg)</span><b id="p_val">500 kg</b></div><input id="sl_p" class="rng" type="range" min="100" max="1200" step="50" value="500" aria-label="Payload mass in kilograms"></div>' +
    '<div class="slrow"><div class="slhd"><span>FUSELAGE LENGTH L (4 to 12 m)</span><b id="l_val">6.0 m</b></div><input id="sl_l" class="rng" type="range" min="4" max="12" step="0.5" value="6" aria-label="Fuselage column length in metres"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>TOTAL \u0394v</span><b id="rdv"></b></div>' +
    '<div class="rbox"><span>ORBIT MARGIN (4.1)</span><b id="rmg"></b></div>' +
    '<div class="rbox"><span>BUCKLING P_cr</span><b id="rpk"></b></div>' +
    '<div class="rbox"><span>VEHICLE STATUS</span><b id="rst"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 MAV 2-STAGE CUTAWAY & INTERSTAGE COLUMN', 'LIVE PLOT \u00b7 TSIOLKOVSKY \u0394v VS. PAYLOAD (1-STAGE VS. 2-STAGE)');
  const b = splitBoard(Z.sch, [-160, 7.2, 1320, -1.0], 'rocket_eq');
  b.create('segment', [[0, 0], [1260, 0]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  b.create('segment', [[0, 0], [0, 6.8]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [200, 500, 800, 1100].forEach(px => {
   b.create('segment', [[px, 0], [px, 6.6]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [px, -0.52, px + ' kg'], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [2, 4.1, 6].forEach(dv => {
   b.create('segment', [[0, dv], [1240, dv]], { strokeColor: dv === ORBIT_DV ? NOM : '#1e2c44', strokeWidth: dv === ORBIT_DV ? 2 : 1, dash: dv === ORBIT_DV ? 3 : 2, fixed: true, highlight: false });
   b.create('text', [-20, dv, dv.toFixed(1)], { anchorX: 'right', fontSize: 13.5, strokeColor: dv === ORBIT_DV ? NOM : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [30, ORBIT_DV - 0.48, '4.1 km/s MARS ORBIT TARGET'], { anchorX: 'left', fontSize: 13.5, strokeColor: NOM, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  const dv1 = m => VE * Math.log((9400 + m) / (2600 + m));
  const dv2 = m => VE * Math.log((9400 + m) / (4400 + m)) + VE * Math.log((2600 + m) / (800 + m));
  b.create('curve', [x => x, x => dv1(x), 100, 1200], { strokeColor: AMB, strokeWidth: 2.4, dash: 2, highlight: false });
  b.create('curve', [x => x, x => dv2(x), 100, 1200], { strokeColor: CY, strokeWidth: 3.2, highlight: false });
  b.create('text', [960, dv2(960) + 0.35, '2-STAGE'], { fontSize: 13.5, strokeColor: CY, cssStyle: 'font-family:var(--gh-mono);font-weight:700', fixed: true, highlight: false });
  b.create('text', [960, dv1(960) - 0.42, '1-STAGE'], { fontSize: 13.5, strokeColor: AMB, cssStyle: 'font-family:var(--gh-mono);font-weight:700', fixed: true, highlight: false });
  const curDv = () => stages === 2 ? dv2(pay) : dv1(pay);
  b.create('point', [() => pay, () => curDv()], { size: 6.5, fillColor: () => curDv() >= ORBIT_DV ? NOM : RED, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false });

  function drawHw(dv, Pcr) {
   const orbOk = dv >= ORBIT_DV, buckOk = Pcr >= THRUST_KN;
   const gap = stages === 2 ? 22 : 0;
   const sCol = orbOk ? '#4fd8eb' : '#f0525a';
   const bCol = buckOk ? '#3dd68c' : '#f0525a';
   const payW = Math.round(28 + (pay / 1200) * 34);
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Mars Ascent Vehicle horizontal cutaway showing Stage 1 booster, interstage separation, Stage 2, and payload bay">' +
     /* Exhaust Plume */
     '<polygon points="74,104 20,86 38,115 20,144 74,126" fill="#f2a93b" opacity="0.8"/>' +
     /* Stage 1 Booster */
     '<rect x="76" y="76" width="186" height="78" rx="8" fill="#182740" stroke="#7c96bd" stroke-width="2.4"/>' +
     '<rect x="88" y="88" width="76" height="54" rx="12" fill="#1e5c8a" stroke="#4fd8eb" stroke-width="1.5"/>' +
     '<rect x="172" y="88" width="76" height="54" rx="12" fill="#6b3e1d" stroke="#f2a93b" stroke-width="1.5"/>' +
     '<text x="126" y="120" text-anchor="middle" fill="#e8f6ff" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">LOX</text>' +
     '<text x="210" y="120" text-anchor="middle" fill="#fff1d6" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">CH4</text>' +
     '<text x="169" y="176" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">STAGE 1 BOOSTER</text>' +
     /* Interstage / Separation */
     (stages === 2 ? '<line x1="273" y1="68" x2="273" y2="162" stroke="#3dd68c" stroke-width="2.5" stroke-dasharray="5,4"/><text x="273" y="58" text-anchor="middle" fill="#3dd68c" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">DROP</text>' : '') +
     /* Stage 2 + Nose Cone */
     '<g transform="translate(' + gap + ',0)">' +
      '<rect x="266" y="82" width="156" height="66" rx="6" fill="#1c2f4d" stroke="' + sCol + '" stroke-width="2.4"/>' +
      '<path d="M422 82 Q510 82 544 115 Q510 148 422 148 Z" fill="#233a5e" stroke="' + sCol + '" stroke-width="2.4"/>' +
      '<rect x="434" y="96" width="' + payW + '" height="38" rx="4" fill="#d8b24c" stroke="#fff" stroke-width="1.4"/>' +
      '<text x="344" y="120" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">STAGE 2</text>' +
      '<text x="456" y="176" text-anchor="middle" fill="#e8c86a" font-family="var(--gh-mono)" font-size="14" font-weight="600">PAYLOAD ' + pay + ' kg</text>' +
     '</g>' +
     /* Euler Buckling Strut Indicator */
     '<rect x="18" y="196" width="564" height="26" rx="5" fill="rgba(10,16,30,.9)" stroke="' + bCol + '" stroke-width="1.6"/>' +
     '<text x="300" y="214" text-anchor="middle" fill="' + bCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">EULER COLUMN (L = ' + colL.toFixed(1) + ' m): P_cr = ' + Math.round(Pcr) + ' kN VS. 250 kN THRUST \u2192 ' + (buckOk ? 'STIFF' : 'BUCKLES!') + '</text>' +
    '</svg>';
  }

  function upd() {
   const dv = curDv();
   const Pcr = (Math.PI * Math.PI * EI_MN * 1000) / (colL * colL); // kN
   const orbOk = dv >= ORBIT_DV, buckOk = Pcr >= THRUST_KN;
   body.querySelector('#b_s1').className = 'b ' + (stages === 1 ? 'bp-off' : '');
   body.querySelector('#b_s2').className = 'b ' + (stages === 2 ? 'bp-on' : '');
   body.querySelector('#p_val').textContent = pay + ' kg';
   body.querySelector('#l_val').textContent = colL.toFixed(1) + ' m';
   const rdv = body.querySelector('#rdv');
   rdv.textContent = dv.toFixed(2) + ' km/s';
   rdv.className = orbOk ? '' : 'crit';
   const rmg = body.querySelector('#rmg');
   const mg = dv - ORBIT_DV;
   rmg.textContent = (mg >= 0 ? '+' : '') + mg.toFixed(2) + ' km/s';
   rmg.className = orbOk ? '' : 'crit';
   const rpk = body.querySelector('#rpk');
   rpk.textContent = Math.round(Pcr) + ' kN';
   rpk.className = buckOk ? '' : 'crit';
   const rst = body.querySelector('#rst');
   rst.textContent = (!orbOk ? 'SHORT OF ORBIT' : (!buckOk ? 'COLUMN BUCKLES!' : 'ORBIT READY'));
   rst.className = (!orbOk || !buckOk) ? 'crit' : '';
   drawHw(dv, Pcr);
   b.update();
  }
  body.querySelector('#b_s1').onclick = () => { stages = 1; upd(); };
  body.querySelector('#b_s2').onclick = () => { stages = 2; upd(); };
  const sp = body.querySelector('#sl_p'), sl = body.querySelector('#sl_l');
  sp.addEventListener('input', () => { pay = +sp.value; upd(); });
  sl.addEventListener('input', () => { colL = +sl.value; upd(); });
  upd();
  Object.assign(hook, {
   ready: true,
   set(st, pVal, lVal) {
    if (st != null) stages = st;
    if (pVal != null) { pay = pVal; sp.value = pVal; }
    if (lVal != null) { colL = lVal; sl.value = lVal; }
    upd();
   },
   get() {
    const dv = curDv(), Pcr = (Math.PI * Math.PI * EI_MN * 1000) / (colL * colL);
    return { stages, pay, colL, dv, Pcr, orbitOk: dv >= ORBIT_DV, buckOk: Pcr >= THRUST_KN };
   }
  });
 };

 /* 12. BUILD 13 · PID ROCKET BALANCE SCOPE */
 R.pid = function(body, fig, D, hook) {
  const CY = css('--gh-cyan'), NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red');
  let Kp = 2.6, Ki = 0.2, Kd = 2.2;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>PROPORTIONAL Kp (0.5 to 6.0)</span><b id="kp_v">2.6</b></div><input id="sl_kp" class="rng" type="range" min="0.5" max="6.0" step="0.1" value="2.6" aria-label="Proportional gain Kp"></div>' +
    '<div class="slrow"><div class="slhd"><span>INTEGRAL Ki (0.0 to 3.0)</span><b id="ki_v">0.2</b></div><input id="sl_ki" class="rng" type="range" min="0.0" max="3.0" step="0.1" value="0.2" aria-label="Integral gain Ki"></div>' +
    '<div class="slrow"><div class="slhd"><span>DERIVATIVE Kd (0.0 to 4.0)</span><b id="kd_v">2.2</b></div><input id="sl_kd" class="rng" type="range" min="0.0" max="4.0" step="0.1" value="2.2" aria-label="Derivative gain Kd"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>PEAK OVERSHOOT</span><b id="rov"></b></div>' +
    '<div class="rbox"><span>SETTLING TIME</span><b id="rst"></b></div>' +
    '<div class="rbox"><span>WINDUP RISK</span><b id="rwu"></b></div>' +
    '<div class="rbox"><span>CONTROL STATUS</span><b id="rcs"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 GIMBALED MAV THRUST-VECTOR NOZZLE', 'LIVE SCOPE \u00b7 PITCH ANGLE \u03b8(t) AFTER 15\u00b0 WIND GUST');
  const b = splitBoard(Z.sch, [-1.2, 22, 10.6, -21], 'pid');
  b.create('segment', [[0, 0], [10.2, 0]], { strokeColor: NOM, strokeWidth: 1.6, dash: 2, fixed: true, highlight: false });
  b.create('segment', [[0, -18], [0, 19]], { strokeColor: '#4a5f82', strokeWidth: 1.5, fixed: true, highlight: false });
  [2, 4, 6, 8, 10].forEach(tx => {
   b.create('segment', [[tx, -17], [tx, 18]], { strokeColor: '#1e2c44', strokeWidth: 1, dash: 2, fixed: true, highlight: false });
   b.create('text', [tx, -19.2, tx + ' s'], { anchorX: 'middle', fontSize: 13.5, strokeColor: '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  [-15, 0, 15].forEach(ang => {
   b.create('text', [-0.2, ang, ang + '\u00b0'], { anchorX: 'right', fontSize: 13.5, strokeColor: ang === 0 ? NOM : '#c7d6ec', cssStyle: 'font-family:var(--gh-mono)', fixed: true, highlight: false });
  });
  b.create('text', [10.1, 17, 'TARGET 0\u00b0 VERTICAL'], { anchorX: 'right', fontSize: 13.5, strokeColor: NOM, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });

  let simPts = [];
  function simulate() {
   const dt = 0.04, N = 250;
   let th = 15.0, w = 0.0, integ = 0.0, satSteps = 0, minTh = 15.0, maxAbsEnd = 0, settleT = 10.0;
   const xs = [], ys = [];
   for (let i = 0; i <= N; i++) {
    const t = i * dt;
    xs.push(t);
    ys.push(Math.max(-18, Math.min(18, th)));
    if (th < minTh) minTh = th;
    if (t > 7.0) maxAbsEnd = Math.max(maxAbsEnd, Math.abs(th));
    if (Math.abs(th) > 1.0) settleT = t;
    const e = -th;
    integ += e * dt;
    let u = Kp * e + Ki * integ - Kd * w;
    if (Math.abs(u) > 12) { satSteps++; u = Math.sign(u) * 12; }
    // Second-order rocket pitch dynamics with mild aero instability (+0.18*th)
    const alpha = u + 0.18 * th - 0.08 * w;
    w += alpha * dt;
    th += w * dt;
    if (Math.abs(th) > 45) { th = Math.sign(th) * 45; w *= 0.5; }
   }
   const overshoot = Math.max(0, -minTh);
   const unstable = maxAbsEnd > 4.0 || overshoot > 14;
   const windup = Ki >= 1.2 && satSteps > 18;
   return { xs, ys, overshoot, settleT, unstable, windup, satSteps };
  }
  let sim = simulate();
  const pidCurve = b.create('curve', [[], []], { strokeColor: () => sim.unstable ? RED : (sim.windup || sim.overshoot > 4 ? AMB : CY), strokeWidth: 3.2, highlight: false });
  pidCurve.updateDataArray = function() { this.dataX = sim.xs; this.dataY = sim.ys; };

  function drawHw(s) {
   const col = s.unstable ? '#f0525a' : (s.windup || s.overshoot > 4 ? '#f2a93b' : '#3dd68c');
   const bodyTilt = s.unstable ? 14 : (s.overshoot > 4 ? 7 : 2);
   const gimTilt = Math.max(-14, Math.min(14, -(Kp * 2.2)));
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="MAV rocket body with gimbaled thrust vectoring nozzle and P I D gain bars">' +
     /* Vertical reference dashed line */
     '<line x1="170" y1="22" x2="170" y2="212" stroke="#3dd68c" stroke-width="1.6" stroke-dasharray="5,5" opacity="0.7"/>' +
     /* Rocket Body rotated by bodyTilt */
     '<g transform="translate(170,118) rotate(' + bodyTilt + ')">' +
      '<path d="M-18,-72 Q0,-104 18,-72 L18,46 L-18,46 Z" fill="#1e3150" stroke="' + col + '" stroke-width="2.4"/>' +
      '<circle cx="0" cy="-16" r="6" fill="#4fd8eb" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="26" y="-12" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="13.5">CM</text>' +
      /* Gimbaled Nozzle */
      '<g transform="translate(0,46) rotate(' + gimTilt.toFixed(1) + ')">' +
       '<polygon points="-10,0 10,0 17,28 -17,28" fill="#506587" stroke="#e8f1ff" stroke-width="1.8"/>' +
       '<polygon points="-11,28 11,28 0,62" fill="#f2a93b" opacity="0.88"/>' +
      '</g>' +
     '</g>' +
     '<text x="170" y="218" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">GIMBAL STOP \u00b112\u00b0</text>' +
     /* Right side: P / I / D contribution bars */
     '<text x="310" y="48" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14" font-weight="700">LIVE GAIN BALANCE</text>' +
     [
      ['P (STIFF)', Kp / 6.0, '#4fd8eb', Kp.toFixed(1)],
      ['I (WINDUP)', Ki / 3.0, Ki >= 1.2 ? '#f0525a' : '#f2a93b', Ki.toFixed(1)],
      ['D (BRAKE)', Kd / 4.0, '#3dd68c', Kd.toFixed(1)]
     ].map((row, idx) => {
      const y = 76 + idx * 42;
      const w = Math.max(8, Math.round(row[1] * 175));
      return '<text x="310" y="' + (y + 15) + '" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="600">' + row[0] + '</text>' +
       '<rect x="404" y="' + y + '" width="175" height="20" rx="4" fill="#0d1729" stroke="#2d4163"/>' +
       '<rect x="404" y="' + y + '" width="' + w + '" height="20" rx="4" fill="' + row[2] + '"/>' +
       '<text x="574" y="' + (y + 15) + '" text-anchor="end" fill="#fff" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">' + row[3] + '</text>';
     }).join('') +
     '<text x="445" y="214" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">' +
      (s.unstable ? 'OSCILLATING / UNSTABLE' : (s.windup ? 'INTEGRATOR WINDUP!' : (s.overshoot > 4 ? 'UNDERDAMPED SWING' : 'CRITICALLY DAMPED'))) +
     '</text>' +
    '</svg>';
  }

  function upd() {
   sim = simulate();
   body.querySelector('#kp_v').textContent = Kp.toFixed(1);
   body.querySelector('#ki_v').textContent = Ki.toFixed(1);
   body.querySelector('#kd_v').textContent = Kd.toFixed(1);
   const rov = body.querySelector('#rov');
   rov.textContent = sim.overshoot.toFixed(1) + '\u00b0';
   rov.className = sim.overshoot > 8 ? 'crit' : (sim.overshoot > 3.5 ? 'warn' : '');
   body.querySelector('#rst').textContent = sim.settleT >= 9.9 ? '> 10 s' : sim.settleT.toFixed(1) + ' s';
   const rwu = body.querySelector('#rwu');
   rwu.textContent = sim.windup ? 'HIGH (SATURATED)' : 'LOW';
   rwu.className = sim.windup ? 'crit' : '';
   const rcs = body.querySelector('#rcs');
   rcs.textContent = sim.unstable ? 'UNSTABLE' : (sim.windup ? 'WINDUP' : (sim.overshoot > 4 ? 'UNDERDAMPED' : 'CLEAN DAMPING'));
   rcs.className = sim.unstable ? 'crit' : ((sim.windup || sim.overshoot > 4) ? 'warn' : '');
   drawHw(sim);
   b.update();
  }
  const skp = body.querySelector('#sl_kp'), ski = body.querySelector('#sl_ki'), skd = body.querySelector('#sl_kd');
  skp.addEventListener('input', () => { Kp = +skp.value; upd(); });
  ski.addEventListener('input', () => { Ki = +ski.value; upd(); });
  skd.addEventListener('input', () => { Kd = +skd.value; upd(); });
  upd();
  Object.assign(hook, {
   ready: true,
   set(p, i, d) {
    if (p != null) { Kp = p; skp.value = p; }
    if (i != null) { Ki = i; ski.value = i; }
    if (d != null) { Kd = d; skd.value = d; }
    upd();
   },
   get() { return { Kp, Ki, Kd, overshoot: sim.overshoot, settleT: sim.settleT, windup: sim.windup, unstable: sim.unstable }; }
  });
 };

 /* 13. BUILD 14 · NEWTON'S CANNONBALL & LOWER-FASTER PHASING */
 R.orbit_phase = function(body, fig, D, hook) {
  const CY = css('--gh-cyan'), NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red');
  const RM = 3390, MU = 42828, R0 = 3690; // Mars R = 3390 km, mu = 42828 km^3/s^2, 300 km alt -> vc = 3.407 km/s
  const VC = Math.sqrt(MU / R0); // 3.407 km/s
  let vLaunch = 3.41, phaseMode = 'lower';
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>LAUNCH SPEED v (1.50 to 4.60 km/s)</span><b id="v_val">3.41 km/s</b></div><input id="sl_v" class="rng" type="range" min="1.50" max="4.60" step="0.05" value="3.41" aria-label="Sideways launch speed in km per second"></div>' +
    '<div class="bp-btnrow">' +
     '<button id="b_low" class="b" type="button">PHASING: DROP LOWER (FASTER)</button>' +
     '<button id="b_hi" class="b" type="button">RAISE HIGHER (SLOWER)</button>' +
    '</div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>ORBITAL PERIOD T</span><b id="rt"></b></div>' +
    '<div class="rbox"><span>FAR SIDE ALTITUDE</span><b id="ra"></b></div>' +
    '<div class="rbox"><span>CATCH-UP RATE</span><b id="rc"></b></div>' +
    '<div class="rbox"><span>TRAJECTORY</span><b id="rs"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 MAV CHASING ARGO IN MARS PHASING ORBIT', 'LIVE PLOT \u00b7 NEWTON\u2019S CANNONBALL AROUND MARS (300 km LAUNCH)');
  const b = splitBoard(Z.sch, [-11000, 5600, 11000, -5600], 'orbit_phase', true);
  // Mars globe
  b.create('circle', [[0, 0], RM], { fillColor: '#7c3422', fillOpacity: 0.9, strokeColor: '#d46b48', strokeWidth: 2, fixed: true, highlight: false });
  b.create('text', [0, 0, 'MARS'], { anchorX: 'middle', fontSize: 15, strokeColor: '#ffe0d0', cssStyle: 'font-family:var(--gh-mono);font-weight:700', fixed: true, highlight: false });
  // 300 km reference circular orbit
  b.create('circle', [[0, 0], R0], { strokeColor: '#3a547a', strokeWidth: 1.4, dash: 2, fixed: true, highlight: false });
  // Cannon launch point at top (0, R0)
  b.create('point', [0, R0], { size: 5, fillColor: '#fff', strokeColor: CY, strokeWidth: 2, name: '', fixed: true, highlight: false });

  function orbModel() {
   // Specific orbital energy eps = v^2/2 - MU/R0
   const eps = 0.5 * vLaunch * vLaunch - MU / R0;
   const a = -MU / (2 * eps); // positive for bound ellipse
   const h = R0 * vLaunch;
   const e = Math.sqrt(Math.max(0, 1 + (2 * eps * h * h) / (MU * MU)));
   const rOpp = a > 0 ? (2 * a - R0) : 99999;
   const crashed = rOpp < RM + 40 && vLaunch < VC - 0.03;
   const escaped = eps >= 0;
   const Tmin = (!escaped && !crashed) ? (2 * Math.PI * Math.sqrt(Math.pow(a, 3) / MU)) / 60 : 0;
   const altOpp = escaped ? 9999 : Math.round(rOpp - RM);
   const T_argo = (2 * Math.PI * Math.sqrt(Math.pow(R0, 3) / MU)) / 60; // ~113.1 min
   const T_chaser = phaseMode === 'lower' ? (2 * Math.PI * Math.sqrt(Math.pow(RM + 180, 3) / MU)) / 60 : (2 * Math.PI * Math.sqrt(Math.pow(RM + 480, 3) / MU)) / 60;
   const degPerLap = ((T_argo - T_chaser) / T_argo) * 360;
   return { a, e, rOpp, altOpp, crashed, escaped, Tmin, T_argo, T_chaser, degPerLap };
  }
  function trajPts() {
   const m = orbModel();
   const xs = [], ys = [];
   const p = (R0 * R0 * vLaunch * vLaunch) / MU;
   // True anomaly measured from launch point (top = +y, moving +x prograde)
   const atApo = vLaunch < VC;
   for (let i = 0; i <= 180; i++) {
    const th = (i / 180) * 2 * Math.PI;
    const denom = atApo ? (1 - m.e * Math.cos(th)) : (1 + m.e * Math.cos(th));
    if (denom <= 0.05) break;
    const r = p / denom;
    if (r > 12000) break;
    const x = r * Math.sin(th), y = r * Math.cos(th);
    xs.push(x); ys.push(y);
    if (r < RM && i > 4) break;
   }
   return { xs, ys };
  }
  let tp = trajPts();
  const orbCurve = b.create('curve', [[], []], { strokeColor: () => orbModel().crashed ? RED : (orbModel().escaped ? AMB : CY), strokeWidth: 3.2, highlight: false });
  orbCurve.updateDataArray = function() { this.dataX = tp.xs; this.dataY = tp.ys; };

  function drawHw(m) {
   const low = phaseMode === 'lower';
   const cCol = low ? '#3dd68c' : '#f2a93b';
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Mars orbital chase geometry showing MAV in lower faster orbit catching ARGO ahead">' +
     /* Curved Mars horizon at bottom */
     '<path d="M0 198 Q300 148 600 198 L600 230 L0 230 Z" fill="#6b2b1b" stroke="#c96242" stroke-width="2"/>' +
     '<text x="300" y="218" text-anchor="middle" fill="#ffd9c7" font-family="var(--gh-mono)" font-size="14" font-weight="700">MARS SURFACE (R = 3,390 km)</text>' +
     /* ARGO Higher Orbit Arc */
     '<path d="M20 96 Q300 40 580 96" fill="none" stroke="#4fd8eb" stroke-width="2" stroke-dasharray="6,5"/>' +
     /* MAV Phasing Orbit Arc */
     '<path d="M20 ' + (low ? 140 : 62) + ' Q300 ' + (low ? 84 : 6) + ' 580 ' + (low ? 140 : 62) + '" fill="none" stroke="' + cCol + '" stroke-width="2.4"/>' +
     /* ARGO Spacecraft ahead (right) */
     '<g transform="translate(430,72)">' +
      '<rect x="-26" y="-10" width="52" height="20" rx="5" fill="#1b304d" stroke="#4fd8eb" stroke-width="2"/>' +
      '<rect x="-44" y="-4" width="16" height="8" fill="#4fd8eb"/><rect x="28" y="-4" width="16" height="8" fill="#4fd8eb"/>' +
      '<text x="0" y="-18" text-anchor="middle" fill="#4fd8eb" font-family="var(--gh-mono)" font-size="14" font-weight="700">ARGO (300 km · 113 min)</text>' +
     '</g>' +
     /* MAV Chaser behind (left) */
     '<g transform="translate(175,' + (low ? 116 : 38) + ')">' +
      '<polygon points="-18,-8 18,0 -18,8" fill="' + cCol + '" stroke="#fff" stroke-width="1.5"/>' +
      '<line x1="20" y1="0" x2="' + (low ? 78 : 48) + '" y2="0" stroke="' + cCol + '" stroke-width="3"/>' +
      '<text x="0" y="' + (low ? 26 : -14) + '" text-anchor="middle" fill="' + cCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">MAV (' + (low ? '180 km · FASTER' : '480 km · SLOWER') + ')</text>' +
     '</g>' +
     /* Catch-up badge */
     '<rect x="354" y="138" width="216" height="30" rx="6" fill="rgba(10,16,30,.9)" stroke="' + cCol + '"/>' +
     '<text x="462" y="158" text-anchor="middle" fill="' + cCol + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">' +
      (low ? 'CLOSING +' + m.degPerLap.toFixed(1) + '\u00b0 / LAP' : 'FALLING ' + m.degPerLap.toFixed(1) + '\u00b0 / LAP') +
     '</text>' +
    '</svg>';
  }

  function upd() {
   const m = orbModel();
   tp = trajPts();
   body.querySelector('#v_val').textContent = vLaunch.toFixed(2) + ' km/s';
   body.querySelector('#b_low').className = 'b ' + (phaseMode === 'lower' ? 'bp-on' : '');
   body.querySelector('#b_hi').className = 'b ' + (phaseMode === 'higher' ? 'bp-off' : '');
   body.querySelector('#rt').textContent = m.escaped ? 'ESCAPE' : (m.crashed ? 'SUBORBITAL' : m.Tmin.toFixed(0) + ' min');
   const ra = body.querySelector('#ra');
   ra.textContent = m.escaped ? 'HYPERBOLIC' : (m.crashed ? 'IMPACTS MARS' : m.altOpp + ' km');
   ra.className = m.crashed ? 'crit' : '';
   const rc = body.querySelector('#rc');
   rc.textContent = (m.degPerLap >= 0 ? '+' : '') + m.degPerLap.toFixed(1) + '\u00b0 / lap';
   rc.className = m.degPerLap < 0 ? 'warn' : '';
   const rs = body.querySelector('#rs');
   rs.textContent = m.crashed ? 'CRASHES' : (m.escaped ? 'ESCAPES MARS' : (Math.abs(vLaunch - VC) < 0.08 ? 'CIRCULAR ORBIT' : 'ELLIPTICAL ORBIT'));
   rs.className = m.crashed ? 'crit' : (m.escaped ? 'warn' : '');
   drawHw(m);
   b.update();
  }
  const sv = body.querySelector('#sl_v');
  sv.addEventListener('input', () => { vLaunch = +sv.value; upd(); });
  body.querySelector('#b_low').onclick = () => { phaseMode = 'lower'; upd(); };
  body.querySelector('#b_hi').onclick = () => { phaseMode = 'higher'; upd(); };
  upd();
  Object.assign(hook, {
   ready: true,
   set(v, pm) {
    if (v != null) { vLaunch = v; sv.value = v; }
    if (pm) phaseMode = pm;
    upd();
   },
   get() { const m = orbModel(); return { vLaunch, phaseMode, crashed: m.crashed, escaped: m.escaped, Tmin: m.Tmin, degPerLap: m.degPerLap }; }
  });
 };

 /* 14. BUILD 15 · FAULT-TREE PROBABILITY MULTIPLIER */
 R.fault_tree = function(body, fig, D, hook) {
  let mode = 'dual', p = 0.05;
  const BETA = 0.10; // 10% common-cause coupling
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="bp-btnrow">' +
     '<button id="b_s" class="b" type="button">SINGLE-STRING</button>' +
     '<button id="b_d" class="b" type="button">DUAL INDEPENDENT</button>' +
     '<button id="b_c" class="b" type="button">DUAL + COMMON CAUSE</button>' +
    '</div>' +
    '<div class="slrow"><div class="slhd"><span>SINGLE-VALVE FAILURE p (0.01 to 0.20)</span><b id="p_val">0.05</b></div><input id="sl_p" class="rng" type="range" min="0.01" max="0.20" step="0.01" value="0.05" aria-label="Single valve failure probability"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>SYSTEM LOSS PROB</span><b id="rp"></b></div>' +
    '<div class="rbox"><span>FAILURE ODDS</span><b id="ro"></b></div>' +
    '<div class="rbox"><span>RELIABILITY R</span><b id="rr"></b></div>' +
    '<div class="rbox"><span>LAUNCH CALL</span><b id="rg"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 MAV PROPELLANT ISOLATION MANIFOLD', 'LIVE SCHEMATIC \u00b7 FAULT TREE GATE & PROBABILITY MULTIPLIER');

  function calc() {
   const pSys = mode === 'single' ? p : (mode === 'dual' ? p * p : (p * p + BETA * p));
   const odds = Math.max(1, Math.round(1 / Math.max(1e-6, pSys)));
   const rel = (1 - pSys) * 100;
   const go = pSys <= 0.005;
   return { pSys, odds, rel, go };
  }

  function upd() {
   const m = calc();
   const col = m.go ? '#3dd68c' : (m.pSys <= 0.02 ? '#f2a93b' : '#f0525a');
   body.querySelector('#b_s').className = 'b ' + (mode === 'single' ? 'bp-off' : '');
   body.querySelector('#b_d').className = 'b ' + (mode === 'dual' ? 'bp-on' : '');
   body.querySelector('#b_c').className = 'b ' + (mode === 'cc' ? 'bp-off' : '');
   body.querySelector('#p_val').textContent = p.toFixed(2);
   const rp = body.querySelector('#rp');
   rp.textContent = (m.pSys * 100).toFixed(2) + '%';
   rp.className = m.go ? '' : (m.pSys <= 0.02 ? 'warn' : 'crit');
   body.querySelector('#ro').textContent = '1 in ' + m.odds.toLocaleString('en-US');
   body.querySelector('#rr').textContent = m.rel.toFixed(2) + '%';
   const rg = body.querySelector('#rg');
   rg.textContent = m.go ? 'GO FOR LAUNCH' : (m.pSys <= 0.02 ? 'MARGINAL RISK' : 'NO-GO (TOO RISKY)');
   rg.className = m.go ? '' : (m.pSys <= 0.02 ? 'warn' : 'crit');

   /* Top: Propellant Manifold Cutaway */
   const manifoldSvg = mode === 'single'
    ? '<line x1="80" y1="115" x2="520" y2="115" stroke="#4fd8eb" stroke-width="8"/>' +
      '<rect x="242" y="85" width="116" height="60" rx="8" fill="#231926" stroke="#f0525a" stroke-width="2.6"/>' +
      '<text x="300" y="112" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="14" font-weight="700">VALVE A</text>' +
      '<text x="300" y="132" text-anchor="middle" fill="#f0525a" font-family="var(--gh-mono)" font-size="13.5">SINGLE POINT!</text>'
    : '<path d="M80 115 L170 115 L170 68 L430 68 L430 115 L520 115 M170 115 L170 162 L430 162 L430 115" fill="none" stroke="#4fd8eb" stroke-width="6"/>' +
      '<rect x="242" y="42" width="116" height="50" rx="8" fill="#182b42" stroke="' + col + '" stroke-width="2.4"/>' +
      '<text x="300" y="64" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="14" font-weight="700">VALVE A</text>' +
      '<text x="300" y="82" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">BUS A · p=' + p.toFixed(2) + '</text>' +
      '<rect x="242" y="138" width="116" height="50" rx="8" fill="#182b42" stroke="' + col + '" stroke-width="2.4"/>' +
      '<text x="300" y="160" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="14" font-weight="700">VALVE B</text>' +
      '<text x="300" y="178" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">' + (mode === 'cc' ? 'SHARED BUS!' : 'BUS B · p=' + p.toFixed(2)) + '</text>' +
      (mode === 'cc' ? '<line x1="300" y1="92" x2="300" y2="138" stroke="#f0525a" stroke-width="4" stroke-dasharray="5,3"/><text x="386" y="120" fill="#f0525a" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">\u03b2=10% SHARED FAULT</text>' : '');

   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="MAV propellant isolation manifold showing single-string vs dual-parallel valves">' +
     '<rect x="20" y="90" width="66" height="50" rx="6" fill="#14233b" stroke="#6f8bb3" stroke-width="2"/>' +
     '<text x="53" y="120" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="700">TANK</text>' +
     '<rect x="514" y="90" width="66" height="50" rx="6" fill="#14233b" stroke="#6f8bb3" stroke-width="2"/>' +
     '<text x="547" y="120" text-anchor="middle" fill="#c7d6ec" font-family="var(--gh-mono)" font-size="14" font-weight="700">ENGINE</text>' +
     manifoldSvg +
     '<text x="300" y="218" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">' +
      (mode === 'single' ? 'SINGLE STRING: 1 JAM = LOSS OF THRUST' : (mode === 'dual' ? 'PARALLEL INDEPENDENT: BOTH MUST FAIL' : 'COMMON-CAUSE HAZARD BYPASSES REDUNDANCY')) +
     '</text>' +
    '</svg>';

   /* Bottom: Live Fault Tree SVG */
   const gateLbl = mode === 'single' ? 'DIRECT' : 'AND';
   const logScore = Math.max(8, Math.min(100, Math.round((Math.log10(m.odds) / 4.0) * 100)));
   Z.sch.innerHTML =
    '<svg viewBox="0 0 600 265" role="img" aria-label="Fault tree logic diagram showing top event probability and reliability bar">' +
     /* Top Event Box */
     '<rect x="150" y="34" width="300" height="44" rx="8" fill="#1a2235" stroke="' + col + '" stroke-width="2.4"/>' +
     '<text x="300" y="54" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="14" font-weight="700">TOP EVENT: LOSS OF THRUST</text>' +
     '<text x="300" y="72" text-anchor="middle" fill="' + col + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">P = ' + (m.pSys * 100).toFixed(2) + '% (1 IN ' + m.odds.toLocaleString('en-US') + ')</text>' +
     '<line x1="300" y1="78" x2="300" y2="102" stroke="' + col + '" stroke-width="2.4"/>' +
     /* Logic Gate */
     '<path d="M265 138 L265 114 Q300 94 335 114 L335 138 Z" fill="#162740" stroke="#4fd8eb" stroke-width="2.2"/>' +
     '<text x="300" y="128" text-anchor="middle" fill="#e8f6ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">' + gateLbl + '</text>' +
     /* Branches */
     (mode === 'single'
      ? '<line x1="300" y1="138" x2="300" y2="162" stroke="#f0525a" stroke-width="2.2"/>' +
        '<rect x="210" y="162" width="180" height="36" rx="6" fill="#231926" stroke="#f0525a" stroke-width="2"/>' +
        '<text x="300" y="185" text-anchor="middle" fill="#fff" font-family="var(--gh-mono)" font-size="14" font-weight="700">VALVE A FAILS: ' + p.toFixed(2) + '</text>'
      : '<path d="M282 138 L282 150 L170 150 L170 162 M318 138 L318 150 L430 150 L430 162" fill="none" stroke="#4fd8eb" stroke-width="2.2"/>' +
        '<rect x="92" y="162" width="156" height="36" rx="6" fill="#15243b" stroke="#4fd8eb" stroke-width="2"/>' +
        '<text x="170" y="185" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">A FAILS: ' + p.toFixed(2) + '</text>' +
        '<rect x="352" y="162" width="156" height="36" rx="6" fill="#15243b" stroke="#4fd8eb" stroke-width="2"/>' +
        '<text x="430" y="185" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">B FAILS: ' + p.toFixed(2) + '</text>' +
        (mode === 'cc' ? '<path d="M450 56 L530 56 L530 150 L430 150" fill="none" stroke="#f0525a" stroke-width="2.2" stroke-dasharray="5,4"/><text x="526" y="114" text-anchor="end" fill="#f0525a" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">+\u03b2p=' + (BETA * p).toFixed(3) + '</text>' : '')
     ) +
     /* Log Safety Margin Bar */
     '<text x="40" y="226" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">SAFETY MARGIN (LOG ODDS)</text>' +
     '<rect x="40" y="234" width="520" height="18" rx="4" fill="#0d1729" stroke="#2d4163"/>' +
     '<rect x="40" y="234" width="' + Math.round(5.2 * logScore) + '" height="18" rx="4" fill="' + col + '"/>' +
    '</svg>';
  }
  body.querySelector('#b_s').onclick = () => { mode = 'single'; upd(); };
  body.querySelector('#b_d').onclick = () => { mode = 'dual'; upd(); };
  body.querySelector('#b_c').onclick = () => { mode = 'cc'; upd(); };
  const sp = body.querySelector('#sl_p');
  sp.addEventListener('input', () => { p = +sp.value; upd(); });
  upd();
  Object.assign(hook, {
   ready: true,
   set(m, pVal) {
    if (m) mode = m;
    if (pVal != null) { p = pVal; sp.value = pVal; }
    upd();
   },
   get() { const m = calc(); return { mode, p, pSys: m.pSys, odds: m.odds, go: m.go }; }
  });
 };

 /* 15. BUILD 16 · MARS-TO-EARTH HOHMANN ELLIPSE & RE-ENTRY HEAT */
 R.hohmann = function(body, fig, D, hook) {
  const CY = css('--gh-cyan'), NOM = css('--gh-nominal'), AMB = css('--gh-amber'), RED = css('--gh-red');
  const R_E = 1.00, R_M = 1.524, T_HALF = 259, OPT_PHI = -75.3;
  // Earth advances 259 / 365.25 * 360 = 255.28 deg prograde; ARGO arrives at 180 deg -> optimal phi0 = 180 - 255.28 = -75.28 deg
  const EARTH_ADV = (T_HALF / 365.25) * 360;
  let phi0 = -75, vEntry = 11.5;
  body.querySelector('#ctl').innerHTML =
   '<div class="bp-ctl">' +
    '<div class="slrow"><div class="slhd"><span>EARTH PHASE \u03c6\u2080 (-120\u00b0 to -30\u00b0)</span><b id="ph_v">-75\u00b0</b></div><input id="sl_ph" class="rng" type="range" min="-120" max="-30" step="1" value="-75" aria-label="Earth departure phase angle in degrees"></div>' +
    '<div class="slrow"><div class="slhd"><span>ENTRY SPEED v (7.8 to 13.5 km/s)</span><b id="ve_v">11.5 km/s</b></div><input id="sl_ve" class="rng" type="range" min="7.8" max="13.5" step="0.1" value="11.5" aria-label="Earth atmospheric entry speed in km per second"></div>' +
   '</div>';
  body.querySelector('#rd').innerHTML =
   '<div class="bp-reads2">' +
    '<div class="rbox"><span>DAY 259 MISS</span><b id="rmis"></b></div>' +
    '<div class="rbox"><span>SPECIFIC KE (\u00bdv\u00b2)</span><b id="rke"></b></div>' +
    '<div class="rbox"><span>SHIELD TEMP</span><b id="rtmp"></b></div>' +
    '<div class="rbox"><span>RETURN STATUS</span><b id="rst"></b></div>' +
   '</div>';
  const Z = splitView(fig, 'HARDWARE \u00b7 BLUNT-BODY HEAT SHIELD & BOW SHOCK PLASMA', 'LIVE ORBIT \u00b7 PROGRADE MARS-TO-EARTH HOHMANN TRANSFER (259 d)');
  const b = splitBoard(Z.sch, [-3.3, 1.85, 3.3, -1.85], 'hohmann', true);
  // Sun, Earth orbit (1.00 AU), Mars orbit (1.524 AU)
  b.create('point', [0, 0], { size: 7, fillColor: '#ffd452', strokeColor: '#ff9d2e', strokeWidth: 2, name: '', fixed: true, highlight: false });
  b.create('circle', [[0, 0], R_E], { strokeColor: '#3a78b8', strokeWidth: 1.6, dash: 2, fixed: true, highlight: false });
  b.create('circle', [[0, 0], R_M], { strokeColor: '#b85a3a', strokeWidth: 1.6, dash: 2, fixed: true, highlight: false });
  // Prograde inward Hohmann semi-ellipse from Mars aphelion (R_M, 0) at th=0 -> Earth perihelion (-R_E, 0) at th=PI
  const aH = (R_E + R_M) / 2, eH = (R_M - R_E) / (R_M + R_E), pH = aH * (1 - eH * eH);
  b.create('curve', [
   th => (pH / (1 - eH * Math.cos(th))) * Math.cos(th),
   th => (pH / (1 - eH * Math.cos(th))) * Math.sin(th),
   0, Math.PI
  ], { strokeColor: CY, strokeWidth: 3.0, highlight: false });
  // Mars departure marker (Day 0) & ARGO arrival marker (Day 259 at (-1, 0))
  b.create('point', [R_M, 0], { size: 5.5, fillColor: '#e06444', strokeColor: '#fff', strokeWidth: 1.5, name: '', fixed: true, highlight: false });
  b.create('text', [R_M + 0.08, 0.14, 'MARS DAY 0'], { fontSize: 13.5, strokeColor: '#f29274', cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  b.create('point', [-R_E, 0], { size: 5.5, fillColor: CY, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false });
  b.create('text', [-R_E - 0.1, 0.24, 'ARGO DAY 259'], { anchorX: 'right', fontSize: 13.5, strokeColor: CY, cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });
  // Earth at Day 0 (hollow blue) & Earth at Day 259 (solid green/red)
  const e0Rad = () => phi0 * Math.PI / 180;
  const e259Rad = () => (phi0 + EARTH_ADV) * Math.PI / 180;
  b.create('point', [() => R_E * Math.cos(e0Rad()), () => R_E * Math.sin(e0Rad())], { size: 4.5, fillColor: '#10203a', strokeColor: '#5cb0ff', strokeWidth: 2, name: '', fixed: true, highlight: false });
  b.create('point', [() => R_E * Math.cos(e259Rad()), () => R_E * Math.sin(e259Rad())], { size: 6.5, fillColor: () => Math.abs(phi0 - OPT_PHI) <= 4 ? NOM : RED, strokeColor: '#fff', strokeWidth: 2, name: '', fixed: true, highlight: false });
  b.create('text', [() => R_E * Math.cos(e259Rad()) + 0.12, () => R_E * Math.sin(e259Rad()) - 0.22, 'EARTH d259'], { fontSize: 13.5, strokeColor: '#8ad0ff', cssStyle: 'font-family:var(--gh-mono);font-weight:600', fixed: true, highlight: false });

  function calc() {
   const errDeg = Math.abs(phi0 - OPT_PHI);
   const missMkm = 2 * 149.6 * Math.sin((errDeg * Math.PI / 180) / 2); // million km
   const keMj = 0.5 * vEntry * vEntry; // MJ/kg since (km/s)^2 = MJ/kg
   const tempC = Math.round(900 + (keMj - 30) * 32); // ~1650 C at 7.8, ~2050 C at 11.5, ~2850 C at 13.5
   const hit = errDeg <= 4.0;
   const shieldOk = tempC <= 2450;
   return { errDeg, missMkm, keMj, tempC, hit, shieldOk };
  }

  function drawHw(m) {
   const pCol = !m.shieldOk ? '#ff4a5a' : (vEntry >= 11.0 ? '#ff9d3b' : '#4fd8eb');
   const glowW = Math.round(14 + (vEntry - 7.8) * 3.5);
   Z.hw.innerHTML =
    '<svg viewBox="0 0 600 230" role="img" aria-label="Blunt-body re-entry capsule heat shield with detached glowing plasma bow shock">' +
     /* Detached Bow Shock Plasma Wave */
     '<path d="M180 42 Q78 118 180 194" fill="none" stroke="' + pCol + '" stroke-width="' + glowW + '" opacity="0.32" stroke-linecap="round"/>' +
     '<path d="M184 48 Q96 118 184 188" fill="none" stroke="' + pCol + '" stroke-width="5" stroke-linecap="round"/>' +
     /* Airflow arrows hitting bow shock */
     '<path d="M24 78 L98 78 M24 115 L92 115 M24 152 L98 152" stroke="#8ad0ff" stroke-width="2.4" opacity="0.8"/>' +
     '<text x="60" y="64" text-anchor="middle" fill="#8ad0ff" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">' + vEntry.toFixed(1) + ' km/s</text>' +
     /* Blunt Heat Shield (PICA tiles) */
     '<path d="M196 42 Q142 115 196 188 L220 178 Q174 115 220 52 Z" fill="#3a2824" stroke="' + pCol + '" stroke-width="2.5"/>' +
     /* Capsule Cabin behind shield */
     '<path d="M220 52 L352 84 L352 146 L220 178 Q174 115 220 52 Z" fill="#1b2d4a" stroke="#7c96bd" stroke-width="2.4"/>' +
     '<text x="276" y="112" text-anchor="middle" fill="#e8f6ff" font-family="var(--gh-mono)" font-size="14" font-weight="700">CREW CABIN</text>' +
     '<text x="276" y="132" text-anchor="middle" fill="#3dd68c" font-family="var(--gh-mono)" font-size="13.5">22 \u00b0C INSIDE</text>' +
     /* Right Telemetry Box */
     '<rect x="386" y="42" width="194" height="146" rx="8" fill="#0d1729" stroke="' + pCol + '" stroke-width="2"/>' +
     '<text x="483" y="68" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="14" font-weight="700">RE-ENTRY LOAD</text>' +
     '<text x="483" y="98" text-anchor="middle" fill="#e8f1ff" font-family="var(--gh-mono)" font-size="16" font-weight="700">' + m.keMj.toFixed(1) + ' MJ/kg</text>' +
     '<text x="483" y="128" text-anchor="middle" fill="' + pCol + '" font-family="var(--gh-mono)" font-size="16" font-weight="700">' + m.tempC + ' \u00b0C</text>' +
     '<text x="483" y="156" text-anchor="middle" fill="' + (m.shieldOk ? '#3dd68c' : '#f0525a') + '" font-family="var(--gh-mono)" font-size="13.5" font-weight="700">' + (m.shieldOk ? 'PICA SHIELD OK' : 'OVER SHIELD LIMIT!') + '</text>' +
     '<text x="483" y="176" text-anchor="middle" fill="#9ab0d0" font-family="var(--gh-mono)" font-size="13.5">MAX 2,450 \u00b0C</text>' +
     '<text x="300" y="218" text-anchor="middle" fill="' + (m.hit ? '#3dd68c' : '#f0525a') + '" font-family="var(--gh-mono)" font-size="14" font-weight="700">' +
      (m.hit ? 'DAY 259 INTERCEPT LOCKED (\u03c6\u2080 \u2248 -75\u00b0)' : 'MISSED EARTH BY ' + m.missMkm.toFixed(1) + ' MILLION km') +
     '</text>' +
    '</svg>';
  }

  function upd() {
   const m = calc();
   body.querySelector('#ph_v').textContent = phi0 + '\u00b0';
   body.querySelector('#ve_v').textContent = vEntry.toFixed(1) + ' km/s';
   const rmis = body.querySelector('#rmis');
   rmis.textContent = m.hit ? 'INTERCEPT!' : m.missMkm.toFixed(1) + 'M km';
   rmis.className = m.hit ? '' : 'crit';
   body.querySelector('#rke').textContent = m.keMj.toFixed(1) + ' MJ/kg';
   const rtmp = body.querySelector('#rtmp');
   rtmp.textContent = m.tempC + ' \u00b0C';
   rtmp.className = m.shieldOk ? '' : 'crit';
   const rst = body.querySelector('#rst');
   rst.textContent = (!m.hit ? 'MISSED EARTH' : (!m.shieldOk ? 'SHIELD BURN-THROUGH' : 'HOME SAFE'));
   rst.className = (!m.hit || !m.shieldOk) ? 'crit' : '';
   drawHw(m);
   b.update();
  }
  const sph = body.querySelector('#sl_ph'), sve = body.querySelector('#sl_ve');
  sph.addEventListener('input', () => { phi0 = +sph.value; upd(); });
  sve.addEventListener('input', () => { vEntry = +sve.value; upd(); });
  upd();
  Object.assign(hook, {
   ready: true,
   set(ph, ve) {
    if (ph != null) { phi0 = ph; sph.value = ph; }
    if (ve != null) { vEntry = ve; sve.value = ve; }
    upd();
   },
   get() { const m = calc(); return { phi0, vEntry, hit: m.hit, shieldOk: m.shieldOk, missMkm: m.missMkm, keMj: m.keMj, tempC: m.tempC }; }
  });
 };

})();
