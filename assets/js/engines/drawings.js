/* Drawing screens: one law plus one live diagram, using the approved engines.
   JSXGraph for mechanics and fluids, netlistsvg + elkjs with our skin for circuits (replays a saved, tuned layout per diagram), logidrom for gates.
   Engines load on first use. Test hook: GH_HOOKS.draw = {id, ready, set(v), get()}. */
(function(){
 const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
 GH.screen('draw',{render(stage,args){
  const id=args[0]||'beam',D=GH_DRAWINGS[id]||GH_DRAWINGS.beam;
  const keys=Object.keys(GH_DRAWINGS),kIdx=Math.max(0,keys.indexOf(id));
  const prevId=keys[(kIdx-1+keys.length)%keys.length],nextId=keys[(kIdx+1)%keys.length];
  const isSplit=/^(wire_loss|heat_paths|invsq|aframe|sabatier|swiss_cheese|bfs_grid)$/.test(id);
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
  body.querySelector('#rd').innerHTML='<div class="reads"><span>total load</span><b id="rW"></b><span>each support</span><b id="rR"></b><span>peak moment</span><b id="rM"></b><span>status</span><b id="rD"></b></div>';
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
   $('#rD').textContent=w>LIM?'over rated limit':'within rated limit';$('#rD').className=w>LIM?'warn':'';b.update()}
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
 function splitBoard(schEl, bb, idSuffix) {
  const bid = 'jx_' + idSuffix;
  schEl.innerHTML = '<div id="' + bid + '" class="jxgbox" style="width:100%;height:100%;border:0;background:transparent"></div>';
  return JXG.JSXGraph.initBoard(bid, {
   boundingbox: bb, axis: false, showCopyright: false, showNavigation: false,
   keepaspectratio: false, pan: { enabled: false }, zoom: { enabled: false }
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

})();
