/* Drawing screens: one law plus one live diagram, using the approved engines.
   JSXGraph for mechanics and fluids, netlistsvg + elkjs with our skin for circuits (replays a saved, tuned layout per diagram), logidrom for gates.
   Engines load on first use. Test hook: GH_HOOKS.draw = {id, ready, set(v), get()}. */
(function(){
 const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
 GH.screen('draw',{render(stage,args){
  const id=args[0]||'beam',D=GH_DRAWINGS[id]||GH_DRAWINGS.beam;
  const F=GH.frame({id:'draw',kicker:'NOSTOS · BLUEPRINT',title:D.title,
   bar:'<a class="b" href="#/blueprints">ALL BLUEPRINTS</a><button class="b" type="button" onclick="GH.openCard(\''+D.card+'\')">THE CARD</button><span class="mono">'+Object.keys(GH_DRAWINGS).map(k=>'<a class="chip'+(k===id?' amb':'')+'" style="margin-right:6px;text-decoration:none" href="#/draw/'+k+'">'+k+'</a>').join('')+'</span><div class="grow"></div><button class="xclose" type="button" id="dclose">\u2715 CLOSE</button>'});
  F.bar.querySelector('#dclose').onclick=()=>{if(GH.backInfo())GH.back();else location.hash='#/blueprints'};
  F.body.innerHTML='<div class="dc-left"><div class="eyebrow">'+GH.esc(D.eyebrow)+'</div><div class="pnl" style="display:flex;flex-direction:column;gap:10px"><p class="lead">'+GH.esc(D.blurb)+'</p><div class="dc-eq" id="dceq"></div><div id="ctl"></div></div><div class="pnl" id="rd"></div>'+GH.kay(D.kay,'kay_neutral.jpg')+'</div>'+
   '<div class="dc-fig"><div class="cap"><span class="eyebrow">'+GH.esc(D.fig)+'</span><span class="chip" id="eng">'+D.engine.toUpperCase()+'</span></div><div class="stage" id="fig"><span class="mono">LOADING DRAWING\u2026</span></div></div>';
  stage.appendChild(F.root);GH.scroller(F.body.querySelector('.dc-left'));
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
})();
