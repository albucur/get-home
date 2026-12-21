/* GET HOME math pop-ups added on top of Build the Suit's set (sin, cos, tan, ln, vector, ellipse, rocket).
   Each is a KAY holo pop-up: a drawing you can drag, a LIVE cue, a value line, plain words, CLOSE. Registered as PW_SCX.TOOLS[name] with a build(T,d,h) function.
   Test hook on every pop-up: d._set(...) and d._get(). */
(function(){
 const X=window.PW_SCX;if(!X)return;const TOOLS=X.TOOLS;
 const at=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
 const NS='http://www.w3.org/2000/svg';
 function shell(T,d,h,svg,extra){
  d.innerHTML='<div class="box"><div class="hd2">MATH TOOL: '+h.esc(T.title)+'</div><div class="eqd"></div>'+svg+
   '<p class="cue"><b>LIVE</b>'+h.esc(T.cue)+'</p><div class="val" aria-live="polite"></div>'+(extra||'')+
   '<p class="int">'+h.esc(T.line)+'</p>'+(T.line2?'<p class="int sm">'+h.esc(T.line2)+'</p>':'')+'<div class="row"><button class="btn" type="button" data-x="1">CLOSE</button></div></div>';
  h.tex(d.querySelector('.eqd'),T.def,true);
  d.querySelector('[data-x]').onclick=h.closeTool;d.addEventListener('click',e=>{if(e.target===d)h.closeTool()});
 }
 function dragY(svg,H,cb){let on=false;const f=e=>{const b=svg.getBoundingClientRect();cb((e.clientY-b.top)*H/b.height,(e.clientX-b.left)*svg.viewBox.baseVal.width/b.width)};
  svg.addEventListener('pointerdown',e=>{if(!e.target.closest('.hdl,.drag,.pt'))return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}f(e);e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(on)f(e)});['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>on=false))}
 const sev=(v,warnAt,critAt)=>v>=critAt?'crit':v>=warnAt?'warn':'';

 /* 1. HOOP STRESS: why a cylinder splits along its length */
 TOOLS.hoop={title:'why the wall splits lengthwise',label:'HOOP vs AXIAL',
  def:'\\sigma_h=\\dfrac{p\\,r}{t}\\qquad\\sigma_a=\\dfrac{p\\,r}{2t}',
  cue:'Drag the pressure knob up and down, or slide the wall thickness. Then try both cuts.',
  line:'Cut the tube along its length: the pressure pushes on a strip 2r wide and only two thin wall edges hold it. Cut it across: the pressure pushes on the end, a circle of area \u03c0r\u00b2, and the whole ring of wall, 2\u03c0r long, holds it. Work both out and the long cut always carries twice as much. So the crack runs along the length, like a hot dog in a microwave.',
  line2:'Numbers: hab radius 2 m. Aluminum yields at about 276 MPa; we want a safety factor of 2, so 138 MPa is the line.',
  build(T,d,h){
   let p=70,t=4,cut='along';const r=2,Y=276,ALLOW=138;
   const svg='<svg viewBox="0 0 340 250" class="hoopsv" aria-label="End view of the hab wall as a ring, and a side view of the cylinder. Arrows show the pull around and along.">'+
    '<text class="tk" x="20" y="16">END VIEW</text><text class="tk" x="182" y="16">SIDE VIEW</text>'+
    '<circle class="ring" cx="90" cy="120" r="66"/><g class="harr"></g>'+
    '<rect class="cyl" x="186" y="74" width="120" height="92" rx="10"/><g class="aarr"></g><line class="cutA2" x1="176" y1="120" x2="316" y2="120"/><line class="cutB" x1="246" y1="62" x2="246" y2="178"/>'+
    '<line class="crk" x1="196" y1="120" x2="296" y2="120"/>'+
    '<line class="ax" x1="326" y1="40" x2="326" y2="220"/><text class="tk" x="300" y="236">p</text><circle class="hdl" cx="326" r="13"/><circle class="pt" cx="326" r="5"/></svg>';
   shell(T,d,h,svg,'<label class="sl">wall t <input type="range" min="5" max="60" step="1" value="40" aria-label="Wall thickness in tenths of a millimetre"></label>'+
    '<div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap"><button class="btn cutbtn on" data-cut="along" type="button">CUT ALONG</button><button class="btn cutbtn" data-cut="across" type="button">CUT ACROSS</button><button class="btn lawbtn" data-law="hoop" type="button">LAW CARD</button></div>'+
    '<div class="hoop-units"><span class="hu-lbl">UNITS:</span>'+(window.GH&&GH.units?GH.units('1 kPa · 1 MPa · 1 m · 1 mm').replace(/1 /g,''):'')+'</div><p class="int cutline"></p>');
   const s=d.querySelector('svg[class$="sv"]'),q=k=>s.querySelector(k),inp=d.querySelector('input');
   const py=v=>220-(v/101.3)*180;
   function arrows(g,list){g.innerHTML='';list.forEach(a=>{const l=document.createElementNS(NS,'line');at(l,{x1:a[0],y1:a[1],x2:a[2],y2:a[3],class:'arw '+(a[4]||'')});g.appendChild(l)})}
   function draw(){
    const sh=p*1e3*r/(t/1e3)/1e6,sa=sh/2,cls=sev(sh,ALLOW,Y);
    q('.ring').setAttribute('stroke-width',Math.max(2,t*2.2));q('.ring').setAttribute('class','ring '+cls);
    const L=8+sh/4.2,H=[];for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,cx=90+74*Math.cos(a),cy=120+74*Math.sin(a),tx=-Math.sin(a),ty=Math.cos(a);H.push([cx-tx*L/2,cy-ty*L/2,cx+tx*L/2,cy+ty*L/2,cls])}
    arrows(q('.harr'),H);const La=6+sa/4.2;arrows(q('.aarr'),[[186,98,186-La,98],[186,142,186-La,142],[306,98,306+La,98],[306,142,306+La,142]].map(a=>a.concat('ax2')));
    q('.crk').style.opacity=sh>=Y?1:0;if(q('.cutA'))q('.cutA').style.opacity=0;if(q('.cutA2'))q('.cutA2').style.opacity=cut==='along'?1:0;q('.cutB').style.opacity=cut==='across'?1:0;
    at(q('.hdl'),{cy:py(p)});at(q('.pt'),{cy:py(p)});
    d.querySelector('.val').innerHTML=h.texHTML('\\sigma_h='+p+'\\text{ kPa}\\times 2\\text{ m}\\div '+t.toFixed(1)+'\\text{ mm}\\approx '+sh.toFixed(0)+'\\text{ MPa}',true)+'<div class="vtail">axial '+sa.toFixed(0)+' MPa \u00b7 <b class="'+cls+'">'+(sh>=Y?'PAST YIELD: the seam tears lengthwise':sh>=ALLOW?'over the safety line':'holds with margin')+'</b></div>';
    d.querySelector('.cutline').innerHTML=cut==='along'?'CUT ALONG: pressure \u00d7 2r \u00d7 length is held by 2 \u00d7 t \u00d7 length of wall. The lengths cancel:'+h.texHTML('\\sigma_h=\\dfrac{p\\,r}{t}',true):'CUT ACROSS: pressure \u00d7 \u03c0r\u00b2 is held by 2\u03c0r \u00d7 t of wall. One r cancels, so it is half as much:'+h.texHTML('\\sigma_a=\\dfrac{p\\,r}{2t}',true);
    d.querySelectorAll('.cutbtn').forEach(b=>b.classList.toggle('on',b.dataset.cut===cut));inp.value=Math.round(t*10)}
   dragY(s,250,y=>{p=Math.round(Math.max(0,Math.min(101.3,(220-y)/180*101.3)));draw()});
   inp.addEventListener('input',()=>{t=+inp.value/10;draw()});
   d.querySelectorAll('.cutbtn').forEach(b=>b.onclick=()=>{cut=b.dataset.cut;draw()});
   const lb=d.querySelector('.lawbtn');if(lb)lb.onclick=()=>{if(window.PW_SCX)PW_SCX.closeTool();if(window.GH&&GH.openCard)GH.openCard(lb.dataset.law)};
   d._set=(pp,tt,cc)=>{if(pp!=null)p=pp;if(tt!=null)t=tt;if(cc)cut=cc;draw()};d._get=()=>({p,t,cut,sh:p*r/t*1e3/1e3});draw()}};

 /* 2. STRESS CONCENTRATION: a hole squeezes the load around it */
 TOOLS.kt={title:'how a hole piles stress up',label:'HOLE SHAPE',
  def:'\\sigma_{max}=K_t\\,\\sigma_{nom}\\qquad K_t=1+2\\,\\dfrac{a}{b}',
  cue:'Drag the top of the hole to squash it from a circle toward a thin slit across the pull.',
  line:'The load has to flow around the hole, so it crowds at the edges, like a crowd squeezing past a pillar. A round hole triples the stress at its sides. Squash it into a slit across the pull and the peak shoots up. A crack is the thinnest slit of all.',
  line2:'a is the half-width across the pull, b the half-height along it. Plate stress here: 35 MPa, the hab wall example. Aluminum yields near 276 MPa.',
  build(T,d,h){
   let b=40;const a=40,SN=35,Y=276;
   const svg='<svg viewBox="0 0 320 250" class="ktsv" aria-label="A plate pulled up and down with an elliptical hole; lines of load crowd at its sides."><g class="flow"></g><ellipse class="hole" cx="160" cy="125"/><circle class="peak l" r="7"/><circle class="peak r" r="7"/>'+
    '<text class="tk" x="140" y="16">PULL \u2191</text><text class="tk" x="140" y="244">PULL \u2193</text><circle class="hdl drag" cx="160" r="13"/><circle class="pt" cx="160" r="5"/></svg>';
   shell(T,d,h,svg,'<label class="sl">height b <input type="range" min="4" max="40" step="1" value="40" aria-label="Hole half-height"></label>');
   const s=d.querySelector('svg[class$="sv"]'),q=k=>s.querySelector(k),inp=d.querySelector('input');
   function draw(){const K=1+2*a/b,sm=K*SN,cls=sev(sm,138,Y);
    at(q('.hole'),{rx:a,ry:b});at(q('.hdl'),{cy:125-b});at(q('.pt'),{cy:125-b});
    at(q('.peak.l'),{cx:160-a,cy:125,class:'peak l '+cls});at(q('.peak.r'),{cx:160+a,cy:125,class:'peak r '+cls});
    const g=q('.flow');g.innerHTML='';for(let i=-6;i<=6;i++){if(!i)continue;const x0=160+i*22,ax=Math.abs(x0-160),push=ax<a+30?(a+30-ax)*(b/40*0.3+0.7)*(i<0?-1:1)*0.9:0,
     pth=document.createElementNS(NS,'path');pth.setAttribute('d','M'+x0+',24 C'+x0+',90 '+(x0+push)+',95 '+(x0+push)+',125 S'+x0+',160 '+x0+',226');pth.setAttribute('class','fl'+(ax<a+30?' near':''));g.appendChild(pth)}
    d.querySelector('.val').innerHTML=h.texHTML('K_t=1+2\\times\\frac{'+a+'}{'+b+'}='+K.toFixed(1),true)+'<div class="vtail">peak '+sm.toFixed(0)+' MPa \u00b7 <b class="'+cls+'">'+(sm>=Y?'past yield: a crack starts here':sm>=138?'over the safety line':'holds')+'</b></div>';inp.value=b}
   dragY(s,250,y=>{b=Math.round(Math.max(4,Math.min(40,125-y)));draw()});
   inp.addEventListener('input',()=>{b=+inp.value;draw()});d._set=v=>{b=v;draw()};d._get=()=>({b,K:1+2*a/b});draw()}};

 /* 3. PARTIAL PRESSURE: same ppm, different dose */
 TOOLS.dalton={title:'partial pressure',label:'PARTIAL PRESSURE',
  def:'p_i=x_i\\,P\\qquad x_i=\\dfrac{\\text{ppm}}{10^{6}}',
  cue:'Drag the knob to change the cabin pressure. Slide the CO\u2082 reading. Watch what your lungs actually get.',
  line:'Each gas in a mix pushes as if it were alone. The sensor reports a fraction, ppm, but your body responds to the push, the partial pressure. Lower the cabin pressure and the same ppm means less CO\u2082 push, and also less oxygen push.',
  line2:'References: oxygen push at Earth sea level is 21.2 kPa (21% of 101.3). The mix here is 21% oxygen.',
  build(T,d,h){
   let P=70,ppm=5000;const XO=0.21;
   const svg='<svg viewBox="0 0 320 240" class="dalsv" aria-label="A column of cabin air split into nitrogen, oxygen and carbon dioxide partial pressures."><line class="ax" x1="40" y1="20" x2="40" y2="220"/>'+
    '<rect class="n2" x="70" width="90"/><rect class="o2" x="70" width="90"/><rect class="co2" x="70" width="90"/><line class="ref" x1="60" x2="300"/><text class="rt" x="170"></text>'+
    '<text class="tk lb n" x="170"></text><text class="tk lb o" x="170"></text><text class="tk" x="6" y="16">kPa</text><text class="tk" x="10" y="224">0</text><text class="tk" x="4" y="26">101</text>'+
    '<line class="ax" x1="300" y1="20" x2="300" y2="220"/><circle class="hdl" cx="300" r="13"/><circle class="pt" cx="300" r="5"/></svg>';
   shell(T,d,h,svg,'<label class="sl">CO\u2082 ppm <input type="range" min="400" max="20000" step="100" value="5000" aria-label="CO2 in parts per million"></label>');
   const s=d.querySelector('svg[class$="sv"]'),q=k=>s.querySelector(k),inp=d.querySelector('input'),ky=v=>220-v/101.3*200;
   function draw(){const xc=ppm/1e6,pc=xc*P,po=XO*P,pn=P-po-pc;
    at(q('.n2'),{y:ky(P),height:(pn/101.3*200).toFixed(1)});at(q('.o2'),{y:ky(po+pc),height:(po/101.3*200).toFixed(1)});at(q('.co2'),{y:ky(pc),height:Math.max(1.5,pc/101.3*200).toFixed(1)});
    at(q('.ref'),{y1:ky(21.2),y2:ky(21.2)});const rt=q('.rt');rt.setAttribute('y',ky(21.2)-4);rt.textContent='sea-level oxygen push 21.2';
    const ln=q('.lb.n');ln.setAttribute('y',ky(P)+16);ln.textContent='nitrogen '+pn.toFixed(1);const lo=q('.lb.o');lo.setAttribute('y',ky(po+pc)+16);lo.textContent='oxygen '+po.toFixed(1);
    at(q('.hdl'),{cy:ky(P)});at(q('.pt'),{cy:ky(P)});
    const cls=po<16?'warn':'';
    d.querySelector('.val').innerHTML=h.texHTML('p_{CO_2}='+xc.toFixed(4)+'\\times'+P+'='+pc.toFixed(2)+'\\text{ kPa}',true)+'<div class="vtail">oxygen <b class="'+cls+'">'+po.toFixed(1)+' kPa</b>'+(cls?' (thin: like high mountains)':'')+'</div>';inp.value=ppm}
   dragY(s,240,y=>{P=Math.round(Math.max(30,Math.min(101.3,(220-y)/200*101.3)));draw()});
   inp.addEventListener('input',()=>{ppm=+inp.value;draw()});d._set=(pp,c)=>{if(pp!=null)P=pp;if(c!=null)ppm=c;draw()};d._get=()=>({P,ppm});draw()}};

 /* 4. BALANCE: same atoms in, same atoms out (used by three chemistry cards) */
 const EL_ORDER=['C','H','O','Li'];
 function balanceTool(preset){return {title:'balancing: count the atoms',label:'BALANCE',chip:'\\rightleftharpoons',def:preset.def,
  cue:'Step the numbers in front of each molecule until every atom count matches on both sides.',
  line:'Atoms are never made or destroyed in a reaction, only rearranged. So every kind of atom must appear the same number of times on each side. The numbers in front say how many molecules take part.',
  line2:preset.mass,
  build(T,d,h){
   const sp=preset.sp,co=sp.map(()=>1);
   const svg='<svg viewBox="0 0 320 200" class="balsv" aria-label="Bars comparing atom counts on the left and right of the reaction."><g class="bars"></g></svg>';
   shell(T,d,h,svg,'<div class="steps">'+sp.map((x,i)=>'<span class="stp"><button class="btn sm" data-i="'+i+'" data-d="-1" type="button" aria-label="fewer">\u2212</button><b class="n" data-n="'+i+'">1</b><button class="btn sm" data-i="'+i+'" data-d="1" type="button" aria-label="more">+</button><span class="f">'+h.texHTML('\\ce{'+x.f+'}',false)+'</span></span>'+(i===preset.split-1?'<span class="arr">\u2192</span>':'')).join('')+'</div>');
   const s=d.querySelector('svg[class$="sv"]');
   function count(side){const c={};sp.forEach((x,i)=>{if((i<preset.split)!==(side==='L'))return;for(const k in x.a)c[k]=(c[k]||0)+x.a[k]*co[i]});return c}
   function draw(){const L=count('L'),R=count('R'),els=EL_ORDER.filter(k=>L[k]||R[k]),mx=Math.max(1,...els.map(k=>Math.max(L[k]||0,R[k]||0)));
    let g='';els.forEach((k,j)=>{const y=14+j*44,wl=(L[k]||0)/mx*120,wr=(R[k]||0)/mx*120,ok=(L[k]||0)===(R[k]||0);
     g+='<text class="tk" x="152" y="'+(y+19)+'" text-anchor="middle">'+k+'</text><rect class="bl'+(ok?'':' off')+'" x="'+(140-wl)+'" y="'+(y+4)+'" width="'+wl+'" height="22" rx="3"/><rect class="br'+(ok?'':' off')+'" x="164" y="'+(y+4)+'" width="'+wr+'" height="22" rx="3"/>'+
      '<text class="tk" x="'+(136-wl)+'" y="'+(y+19)+'" text-anchor="end">'+(L[k]||0)+'</text><text class="tk" x="'+(168+wr)+'" y="'+(y+19)+'">'+(R[k]||0)+'</text>'});
    g+='<text class="tk" x="10" y="196">LEFT SIDE</text><text class="tk" x="250" y="196">RIGHT SIDE</text>';s.querySelector('.bars').innerHTML=g;
    const bal=els.every(k=>(L[k]||0)===(R[k]||0));d.querySelectorAll('.n').forEach(n=>n.textContent=co[+n.dataset.n]);
    d.querySelector('.val').innerHTML=bal?'<b>Balanced.</b> '+h.texHTML('\\ce{'+sp.map((x,i)=>(co[i]>1?co[i]:'')+x.f).slice(0,preset.split).join(' + ')+' -> '+sp.map((x,i)=>(co[i]>1?co[i]:'')+x.f).slice(preset.split).join(' + ')+'}',false):'Not yet: '+els.filter(k=>(L[k]||0)!==(R[k]||0)).join(', ')+' still off.';
    d._bal=bal}
   d.querySelectorAll('.stp .btn').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;co[i]=Math.max(1,Math.min(12,co[i]+ +b.dataset.d));draw()});
   d._set=arr=>{arr.forEach((v,i)=>co[i]=v);draw()};d._get=()=>({co:co.slice(),balanced:!!d._bal});draw()}}}
 TOOLS.bal_lioh=balanceTool({def:'\\ce{CO2 + LiOH -> Li2CO3 + H2O}',split:2,
  sp:[{f:'CO2',a:{C:1,O:2}},{f:'LiOH',a:{Li:1,O:1,H:1}},{f:'Li2CO3',a:{Li:2,C:1,O:3}},{f:'H2O',a:{H:2,O:1}}],
  mass:'Once balanced, the masses follow: 44 g of CO\u2082 needs 48 g of LiOH (2 \u00d7 24 g). That is the 1.1 kg of absorbent per kg of CO\u2082 on the card.'});
 TOOLS.bal_photo=balanceTool({def:'\\ce{CO2 + H2O ->[\\text{light}] C6H12O6 + O2}',split:2,
  sp:[{f:'CO2',a:{C:1,O:2}},{f:'H2O',a:{H:2,O:1}},{f:'C6H12O6',a:{C:6,H:12,O:6}},{f:'O2',a:{O:2}}],
  mass:'Balanced, it reads one CO\u2082 in for every O\u2082 out. By mass: 264 g of CO\u2082 makes 180 g of sugar and 192 g of oxygen.'});
 TOOLS.bal_sab=balanceTool({def:'\\ce{CO2 + H2 -> CH4 + H2O}',split:2,
  sp:[{f:'CO2',a:{C:1,O:2}},{f:'H2',a:{H:2}},{f:'CH4',a:{C:1,H:4}},{f:'H2O',a:{H:2,O:1}}],
  mass:'Balanced: 44 g of CO\u2082 and 8 g of hydrogen make 16 g of methane and 36 g of water. Scale it up and you have the card\u2019s per-kilogram numbers.'});
 /* v08.0 Build 3. OHM & I²R: same 1,200 W down a 0.66 Ω cable at 24, 72 or 144 V */
 TOOLS.ohm={title:'wire heat (I\u00b2R)',label:'OHM & I\u00b2R',
  def:'V=I\\,R,\\qquad P_{\\text{loss}}=I^2\\,R',
  cue:'Slide the bus voltage from 24 V to 144 V. Same 1,200 W load, same 0.66 \u03a9 cable: watch the current, and the heat glowing in the cable.',
  line:'The load needs 1,200 W. Current is power divided by voltage, so raising the voltage lowers the current. The cable turns current squared times resistance into heat, so half the current makes a quarter of the heat. That is why long power lines run at high voltage.',
  line2:'Cable resistance here: 0.66 \u03a9. At 24 V the cable burns 1,650 W as heat, more than the load gets. At 144 V it loses only about 46 W.',
  build(T,d,h){
   const VS=[24,72,144],P=1200,R=0.66;let k=0;
   const svg='<svg viewBox="0 0 320 230" class="ohmsv" aria-label="Solar field on the left, long cable in the middle, hab load on the right; the cable glows with the heat it loses.">'+
    '<rect class="obx" x="8" y="62" width="64" height="76" rx="8"/><text class="tk" x="40" y="96" text-anchor="middle">SOLAR</text><text class="tk" x="40" y="116" text-anchor="middle">FIELD</text>'+
    '<rect class="obx" x="248" y="62" width="64" height="76" rx="8"/><text class="tk" x="280" y="96" text-anchor="middle">HAB</text><text class="tk" x="280" y="116" text-anchor="middle">1,200 W</text>'+
    '<line class="cab glow" x1="72" y1="100" x2="248" y2="100"/><line class="cab core" x1="72" y1="100" x2="248" y2="100"/>'+
    '<text class="tk" x="160" y="52" text-anchor="middle">0.66 \u03a9 CABLE</text>'+
    '<text class="oloss" x="160" y="150" text-anchor="middle"></text>'+
    '<text class="tk" x="160" y="182" text-anchor="middle">CURRENT I</text><rect class="obar" x="60" y="190" width="200" height="14" rx="4"/><rect class="ofill" x="60" y="190" height="14" rx="4"/></svg>';
   shell(T,d,h,svg,'<label class="sl">bus voltage <input type="range" min="0" max="2" step="1" value="0" aria-label="Bus voltage: 24, 72 or 144 volts"></label>'+
    '<div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap"><button class="btn vbtn" data-k="0" type="button">24 V</button><button class="btn vbtn" data-k="1" type="button">72 V</button><button class="btn vbtn" data-k="2" type="button">144 V</button></div>');
   const s=d.querySelector('svg[class$="sv"]'),q=x=>s.querySelector(x),inp=d.querySelector('input');
   function draw(){const V=VS[k],I=P/V,loss=I*I*R,frac=loss/1650;
    q('.glow').setAttribute('stroke-width',(6+26*Math.sqrt(frac)).toFixed(1));q('.glow').setAttribute('opacity',(0.15+0.75*Math.sqrt(frac)).toFixed(2));
    q('.oloss').textContent=Math.round(loss).toLocaleString('en-US')+' W lost as heat';
    q('.ofill').setAttribute('width',Math.max(4,200*I/50).toFixed(1));
    d.querySelector('.val').innerHTML=h.texHTML('I=\\dfrac{1{,}200\\text{ W}}{'+V+'\\text{ V}}='+I.toFixed(1)+'\\text{ A}\\qquad P_{\\text{loss}}=I^2R\\approx '+Math.round(loss).toLocaleString('en-US')+'\\text{ W}',true)+
     '<div class="vtail"><b class="'+(loss>P?'crit':loss>100?'warn':'')+'">'+(loss>P?'the cable burns more than the load gets':loss>100?'a big slice lost in the cable':'almost all the power arrives')+'</b></div>';
    d.querySelectorAll('.vbtn').forEach(b=>b.classList.toggle('on',+b.dataset.k===k));inp.value=k}
   inp.addEventListener('input',()=>{k=+inp.value;draw()});
   d.querySelectorAll('.vbtn').forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});
   d._set=v=>{k=Math.max(0,Math.min(2,v|0));draw()};d._get=()=>({V:VS[k]});draw()}};

 /* v08.0 Build 3. FINITE STATE MACHINE: DAY, NIGHT, STORM and the loads allowed in each */
 TOOLS.fsm={title:'finite state machine',label:'STATE MACHINE',
  def:'\\text{State}+\\text{Trigger}\\longrightarrow\\text{Next State}',
  cue:'Tap a trigger to move between DAY, NIGHT and STORM, or slide through the three states. Watch which loads stay on in each state.',
  line:'A state machine keeps a short list of modes, the loads allowed in each mode, and clear trigger rules that switch between them. Because every mode is written out, life support can never land in a half-broken state, and a storm can never quietly switch off the med pods.',
  line2:'Triggers: solar below 200 W takes DAY to NIGHT. Dust above 70% takes DAY or NIGHT to STORM. Clear sky with solar at least 200 W brings it back to DAY.',
  build(T,d,h){
   const ST=['DAY','NIGHT','STORM'];let s0='DAY';
   const on={DAY:{life:1,heater:1,lights:1,welder:1},NIGHT:{life:1,heater:1,lights:0,welder:0},STORM:{life:1,heater:1,lights:1,welder:0}};
   const L=[['life','LIFE SUPPORT',900],['heater','HAB HEATER',400],['lights','GROW LIGHTS',600],['welder','WORKSHOP WELDER',800]];
   const svg='<svg viewBox="0 0 320 250" class="fsmsv" aria-label="Three state boxes, DAY, NIGHT and STORM, joined by trigger arrows, above the four loads that are on or shed in the current state.">'+
    '<g class="stn" data-st="DAY"><rect x="8" y="14" width="84" height="40" rx="9"/><text x="50" y="39" text-anchor="middle">DAY</text></g>'+
    '<g class="stn" data-st="NIGHT"><rect x="118" y="14" width="84" height="40" rx="9"/><text x="160" y="39" text-anchor="middle">NIGHT</text></g>'+
    '<g class="stn" data-st="STORM"><rect x="228" y="14" width="84" height="40" rx="9"/><text x="270" y="39" text-anchor="middle">STORM</text></g>'+
    '<line class="tr" x1="94" y1="34" x2="116" y2="34"/>'+
    '<path class="tr" d="M50,56 C50,76 270,76 270,58" fill="none"/><text class="tk" x="160" y="72" text-anchor="middle">Dust &gt; 70%</text>'+
    '<g class="lrows"></g></svg>';
   shell(T,d,h,svg,'<label class="sl">state <input type="range" min="0" max="2" step="1" value="0" aria-label="State: DAY, NIGHT or STORM"></label>'+
    '<div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap"><button class="btn tbtn" data-to="NIGHT" type="button">SOLAR &lt; 200 W</button><button class="btn tbtn" data-to="STORM" type="button">DUST &gt; 70%</button><button class="btn tbtn" data-to="DAY" type="button">CLEAR SKY</button></div>');
   const s=d.querySelector('svg[class$="sv"]'),inp=d.querySelector('input'),g=s.querySelector('.lrows');
   function draw(){s.querySelectorAll('.stn').forEach(n=>n.classList.toggle('on',n.dataset.st===s0));
    g.innerHTML='';let tot=0;L.forEach((l,i)=>{const y=92+i*38,isOn=!!on[s0][l[0]];if(isOn)tot+=l[2];
     const r=document.createElementNS(NS,'g');r.setAttribute('class','lrow '+(isOn?'on':'off'));
     r.innerHTML='<rect x="8" y="'+y+'" width="304" height="30" rx="7"/><text x="20" y="'+(y+20)+'">'+l[1]+'</text><text x="300" y="'+(y+20)+'" text-anchor="end">'+(isOn?'ON \u00b7 ':'SHED \u00b7 ')+l[2]+' W</text>';g.appendChild(r)});
    d.querySelector('.val').innerHTML='<b>'+s0+'</b>: '+L.filter(l=>on[s0][l[0]]).length+' of 4 loads on \u00b7 '+tot.toLocaleString('en-US')+' W<div class="vtail"><b>life support stays ON in every state</b></div>';
    inp.value=ST.indexOf(s0)}
   inp.addEventListener('input',()=>{s0=ST[+inp.value];draw()});
   d.querySelectorAll('.tbtn').forEach(b=>b.onclick=()=>{s0=b.dataset.to;draw()});
   s.querySelectorAll('.stn').forEach(n=>n.addEventListener('click',()=>{s0=n.dataset.st;draw()}));
   d._set=v=>{s0=ST[Math.max(0,Math.min(2,v|0))];draw()};d._get=()=>({state:s0});draw()}};

 /* Build 4: Three Heat Paths (Conduction, Convection, Radiation) live KAY holo pop-up */
 TOOLS.heat3={title:'Three heat paths',
  def:'Q_{\\text{cond}}\\propto\\Delta T/d,\\quad Q_{\\text{rad}}\\propto\\varepsilon A T^4',
  cue:'Drag insulation or tap a surface finish to watch the three heat leaks shrink.',
  line:'Conduction needs solid contact, convection needs moving air, and radiation crosses empty space.',
  line2:'Insulation never creates heat—it slows heat leaving, buying you time.',
  build(T,d,h){let ins=12,fin='mylar';
   const F={matte:{l:'Matte black',e:0.92},painted:{l:'Painted',e:0.55},mylar:{l:'Shiny Mylar',e:0.08}};
   const svg='<svg class="hxsv" viewBox="0 0 320 205" aria-label="Three heat transfer paths">'+
    '<style>.hxsv .bx{fill:#0e213e;stroke:#4da3d9;stroke-width:1.4}.hxsv .lb{fill:#dbeafe;font:700 12px monospace}.hxsv .vl{fill:#fff;font:700 12px monospace}</style>'+
    '<rect class="bx" x="12" y="18" width="96" height="168" rx="10"/><text class="lb" x="60" y="96" text-anchor="middle">HAB</text><text class="lb" x="60" y="114" text-anchor="middle">21 °C</text>'+
    '<text class="lb" x="126" y="34">CONDUCTION (orange)</text><line class="a1" x1="126" y1="48" x2="250" y2="48" stroke="#ff8c3a" stroke-width="8" stroke-linecap="round"/><text class="vl t1" x="126" y="68"></text>'+
    '<text class="lb" x="126" y="94">CONVECTION (cyan)</text><line class="a2" x1="126" y1="108" x2="220" y2="108" stroke="#38e8ff" stroke-width="8" stroke-linecap="round"/><text class="vl t2" x="126" y="128"></text>'+
    '<text class="lb" x="126" y="154">RADIATION (purple)</text><line class="a3" x1="126" y1="168" x2="240" y2="168" stroke="#c084fc" stroke-width="8" stroke-linecap="round"/><text class="vl t3" x="126" y="188"></text>'+
    '</svg>';
   shell(T,d,h,svg,'<label class="sl">insulation <input type="range" min="0" max="15" step="1" value="12" aria-label="Insulation thickness 0 to 15 cm"></label>'+
    '<div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap"><button class="btn fbtn" data-f="matte" type="button">Matte (ε=0.92)</button><button class="btn fbtn" data-f="painted" type="button">Painted (0.55)</button><button class="btn fbtn" data-f="mylar" type="button">Mylar (0.08)</button></div>');
   const s=d.querySelector('svg[class$="sv"]'),inp=d.querySelector('input');
   function draw(){const e=F[fin].e,qc=Math.round(920/(1+ins*0.28)),qv=Math.round(440*(1-0.55*(ins/15))),qr=Math.round(780*e*0.45),tot=qc+qv+qr;
    s.querySelector('.a1').setAttribute('x2',String(132+Math.min(165,Math.round(qc/5.5))));
    s.querySelector('.a2').setAttribute('x2',String(132+Math.min(165,Math.round(qv/3.0))));
    s.querySelector('.a3').setAttribute('x2',String(132+Math.min(165,Math.round(qr/4.5))));
    s.querySelector('.t1').textContent=qc+' W';s.querySelector('.t2').textContent=qv+' W';s.querySelector('.t3').textContent=qr+' W';
    d.querySelector('.val').innerHTML='<b>'+ins+' cm · '+F[fin].l+'</b>: '+tot+' W total leak<div class="vtail"><b>insulation buys time; Mylar reflects IR</b></div>';
    inp.value=String(ins);d.querySelectorAll('.fbtn').forEach(b=>b.classList.toggle('on',b.dataset.f===fin))}
   inp.addEventListener('input',()=>{ins=+inp.value;draw()});
   d.querySelectorAll('.fbtn').forEach(b=>b.onclick=()=>{fin=b.dataset.f;draw()});
   d._set=v=>{ins=Math.max(0,Math.min(15,+v||0));draw()};d._get=()=>({ins,fin});draw()}};

 /* BUILD 5 · INVERSE-SQUARE SIGNAL & LIGHT DELAY HOLO TOOL */
 TOOLS.invsq={title:'inverse-square signal drop & light delay',label:'1/d² & DELAY',
  def:'S\propto\dfrac{G}{d^2}\qquad t_{\text{RT}}=\dfrac{2\,d}{c}',
  cue:'Drag distance d (AU) or switch dish beam to watch 1/d² signal and light delay move.',
  line:'Radio energy spreads over a sphere whose surface area grows with distance squared. Double the distance and signal falls to one quarter. Narrowing the dish focuses gain G, while light speed c sets an unavoidable round-trip delay.',
  line2:'Mars and Earth swing from 0.5 AU (8 min round-trip) to 2.5 AU (42 min round-trip).',
  build(T,d,h){
   let dAU=1.45,beam='narrow';
   const B={wide:{l:'Wide 30°',g:1},narrow:{l:'Narrow 2°',g:6}};
   const svg='<svg class="insv" viewBox="0 0 320 112" width="320" height="112" role="img" aria-label="Radio wave sphere and signal bar">' +
    '<circle cx="44" cy="56" r="10" fill="#ff7852"/><text x="44" y="84" text-anchor="middle" fill="#ffb394" font-size="11" font-weight="700">MARS</text>' +
    '<circle class="w1" cx="44" cy="56" r="28" fill="none" stroke="#6bd4ff" stroke-width="1.5" opacity=".6"/>' +
    '<circle class="w2" cx="44" cy="56" r="56" fill="none" stroke="#6bd4ff" stroke-width="1.2" opacity=".4"/>' +
    '<line class="ray" x1="54" y1="56" x2="210" y2="56" stroke="#7effba" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<circle class="earth" cx="210" cy="56" r="9" fill="#59b8ff" stroke="#fff" stroke-width="1.5"/>' +
    '<text class="elbl" x="210" y="84" text-anchor="middle" fill="#93d8ff" font-size="11" font-weight="700">EARTH</text>' +
    '<rect x="20" y="96" width="280" height="10" rx="5" fill="#0d1b33" stroke="#3c6088"/><rect class="sbar" x="20" y="96" width="120" height="10" rx="5" fill="#7effba"/></svg>';
   shell(T,d,h,svg,
    '<label class="sl">Distance d (AU) <input type="range" min="0.5" max="2.5" step="0.05" value="1.45" aria-label="Earth Mars distance in AU"></label>' +
    '<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn bbtn" data-b="wide" type="button">Wide 30° (1× gain)</button><button class="btn bbtn" data-b="narrow" type="button">Narrow 2° (6× gain)</button></div>');
   const s=d.querySelector('svg[class$="sv"]'),inp=d.querySelector('input');
   function draw(){
    const rt=+(dAU*8.317*2).toFixed(1),rel=Math.min(100,Math.round((B[beam].g*26)/(dAU*dAU)));
    const ex=Math.round(92+(dAU-0.5)*102);
    s.querySelector('.earth').setAttribute('cx',String(ex));s.querySelector('.elbl').setAttribute('x',String(ex));
    s.querySelector('.ray').setAttribute('x2',String(ex));s.querySelector('.sbar').setAttribute('width',String(Math.max(10,Math.round(rel*2.8))));
    d.querySelector('.val').innerHTML='<b>'+dAU.toFixed(2)+' AU · '+B[beam].l+'</b>: '+rel+'% link · '+rt+' min RT<div class="vtail"><b>double d → 1/4 signal (1/d²)</b></div>';
    inp.value=String(dAU);d.querySelectorAll('.bbtn').forEach(b=>b.classList.toggle('on',b.dataset.b===beam))}
   inp.addEventListener('input',()=>{dAU=+inp.value;draw()});
   d.querySelectorAll('.bbtn').forEach(b=>b.onclick=()=>{beam=b.dataset.b;draw()});
   d._set=v=>{dAU=Math.max(0.5,Math.min(2.5,+v||1.45));draw()};d._get=()=>({dAU,beam});draw()}};

 /* BUILD 5 · SKY-SCAN LOOP STEP SIZE HOLO TOOL */
 TOOLS.scanloop={title:'WHILE / FOR sky-scan loop step size',label:'SKY-SCAN LOOP',
  def:'\text{WHILE } S<T_{\text{lock}}:\;\text{step}(\Delta\theta)',
  cue:'Pick scan step size (1° / 2° / 5°) to see if the loop hits or skips Earth’s 2° beam.',
  line:'A systematic loop sweeps azimuth and elevation so you never hunt blindly by hand. Your step size must be no wider than the target beam, or the dish jumps straight over Earth.',
  line2:'2° matches a 2° narrow beam cleanly; 1° uses extra battery; 5° skips the peak.',
  build(T,d,h){
   let step=2;
   const svg='<svg class="slsv" viewBox="0 0 320 108" width="320" height="108" role="img" aria-label="Dish scan grid">' +
    '<rect x="16" y="10" width="288" height="84" rx="8" fill="#071122" stroke="#3c6088"/>' +
    '<circle cx="160" cy="52" r="14" fill="rgba(126,255,186,.22)" stroke="#7effba" stroke-width="2"/>' +
    '<text x="160" y="56" text-anchor="middle" fill="#7effba" font-size="11" font-weight="800">EARTH</text>' +
    '<g class="pts"></g></svg>';
   shell(T,d,h,svg,
    '<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn sbtn" data-s="1" type="button">Step 1° (fine)</button><button class="btn sbtn" data-s="2" type="button">Step 2° (match)</button><button class="btn sbtn" data-s="5" type="button">Step 5° (coarse)</button></div>');
   const s=d.querySelector('svg[class$="sv"]'),g=s.querySelector('.pts');
   function draw(){
    const hit=step<=2,pts=[];
    const dx=step===1?18:(step===2?36:72);
    for(let x=28;x<=292;x+=dx){
      const isHit=hit&&Math.abs(x-160)<=16;
      pts.push('<circle cx="'+x+'" cy="52" r="'+(isHit?6:4)+'" fill="'+(isHit?'#7effba':(hit?'#6bd4ff':'#ff9478'))+'"/>');
    }
    g.innerHTML=pts.join('');
    d.querySelector('.val').innerHTML='<b>Step '+step+'°</b>: '+(hit?'LOCKED ON EARTH (48°, 22°)':'SKIPPED RIGHT OVER EARTH')+'<div class="vtail"><b>'+(step===1?'accurate, higher battery':(step===2?'sweet spot: matches 2° beam':'step > beam width misses peak'))+'</b></div>';
    d.querySelectorAll('.sbtn').forEach(b=>b.classList.toggle('on',+b.dataset.s===step))}
   d.querySelectorAll('.sbtn').forEach(b=>b.onclick=()=>{step=+b.dataset.s;draw()});
   d._set=v=>{step=[1,2,5].includes(+v)?+v:2;draw()};d._get=()=>({step});draw()}};


 /* v10.8 · HERMES · KNAPSACK PACKING & EXPECTED VALUE HOLO TOOL (Code Law #10) */
 TOOLS.knapsack={title:'knapsack packing: greedy vs whole combination',label:'KNAPSACK',
  def:'V=\\sum v_i\\;\\text{with}\\;\\sum m_i\\le C\\qquad EV=p\\times V',
  cue:'Tap GREEDY or WHOLE COMBINATION, or slide the bay capacity, to see how much of the Hermes bay each packing fills.',
  line:'Greedy takes the highest-value crate first and can strand space. Checking the whole combination can trade one big crate for several medium ones that fill the bay better.',
  line2:'Expected value weighs odds against payoff: 0.92 × 100 = 92 beats 0.75 × 100 = 75.',
  build(T,d,h){
   let mode='greedy',cap=500;
   const CR=(window.GH_HM&&GH_HM.crates)||[];
   const sum=(ids,k)=>ids.reduce((a,id)=>a+(CR.find(c=>c.id===id)||{})[k],0);
   function greedy(){let left=cap;const out=[];CR.slice().sort((a,b)=>b.v-a.v).forEach(c=>{if(c.kg<=left){out.push(c.id);left-=c.kg}});return out}
   function best(){let dp=new Map([[0,[0,[]]]]);CR.forEach(c=>{const nd=new Map(dp);dp.forEach((mv,m)=>{const nm=m+c.kg;if(nm<=cap){const nv=mv[0]+c.v;const cur=nd.get(nm);if(!cur||cur[0]<nv)nd.set(nm,[nv,mv[1].concat([c.id])])}});dp=nd});
    let b=[0,[]];dp.forEach(mv=>{if(mv[0]>b[0]||(mv[0]===b[0]&&sum(mv[1],'kg')>sum(b[1],'kg')))b=mv});return b[1]}
   const svg='<svg class="kpsv" viewBox="0 0 320 120" width="320" height="120" role="img" aria-label="Hermes cargo bay packing">'+
    '<rect x="14" y="22" width="292" height="70" rx="8" fill="#071122" stroke="#3c6088" stroke-width="1.5"/>'+
    '<text x="14" y="14" fill="#dbeafe" font-size="11" font-weight="700" font-family="monospace">HERMES CARGO BAY</text>'+
    '<text class="capl" x="306" y="14" text-anchor="end" fill="#ffd08a" font-size="11" font-weight="700" font-family="monospace"></text>'+
    '<g class="blocks"></g><text class="freel" x="160" y="110" text-anchor="middle" fill="#dbeafe" font-size="11" font-weight="700" font-family="monospace"></text></svg>';
   shell(T,d,h,svg,
    '<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn kbtn" data-k="greedy" type="button">Greedy (biggest value first)</button><button class="btn kbtn" data-k="best" type="button">Whole combination</button></div>'+
    '<label class="sl">Bay capacity <input type="range" min="400" max="500" step="5" value="500" aria-label="Cargo bay capacity 400 to 500 kg"></label>');
   const s=d.querySelector('svg[class$="sv"]'),g=s.querySelector('.blocks'),inp=d.querySelector('input');
   function draw(){
    const ids=mode==='greedy'?greedy():best(),m=sum(ids,'kg'),v=sum(ids,'v'),free=cap-m;
    let x=14;const W=292,cols=['#38c8ff','#7effba','#ffd08a','#c084fc','#ff9a52'];
    g.innerHTML=ids.map((id,i)=>{const c=CR.find(q=>q.id===id),w=c.kg/cap*W;const r='<rect x="'+x.toFixed(1)+'" y="24" width="'+Math.max(0,w-1.5).toFixed(1)+'" height="66" rx="3" fill="'+cols[i%cols.length]+'" opacity=".85"/>'+
      (w>26?'<text x="'+(x+w/2).toFixed(1)+'" y="61" text-anchor="middle" fill="#06101f" font-size="10" font-weight="800" font-family="monospace">'+c.kg+'</text>':'');x+=w;return r}).join('')+
      (free>0?'<rect x="'+x.toFixed(1)+'" y="24" width="'+Math.max(0,W-(x-14)).toFixed(1)+'" height="66" rx="3" fill="none" stroke="#ff9478" stroke-dasharray="4 3"/>':'');
    s.querySelector('.capl').textContent=cap+' KG';
    s.querySelector('.freel').textContent=ids.length+' CRATES · '+m+' KG PACKED · '+free+' KG FREE';
    d.querySelector('.val').innerHTML='<b>'+(mode==='greedy'?'Greedy':'Whole combination')+' · '+cap+' kg bay</b>: '+m+' kg packed, value '+v+'<div class="vtail"><b>'+(free>0?free+' kg stranded':'bay full')+'</b></div>';
    inp.value=String(cap);d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',b.dataset.k===mode))}
   inp.addEventListener('input',()=>{cap=+inp.value;draw()});
   d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{mode=b.dataset.k;draw()});
   d._set=v=>{mode=v==='best'?'best':'greedy';draw()};d._get=()=>({mode,cap});draw()}};


  /* v11.0 · BUILD 6 KAY HOLO POP-UPS: aframe, winch, electrolysis */
  TOOLS.aframe={title:'A-frame cable tension',label:'A-FRAME TRIG',
   def:'T = \dfrac{W}{2\,\sin(\theta)}',
   cue:'Drag the cable angle slider from shallow (10°) to steep (85°) and watch tension plunge.',
   line:'Only the vertical slice of cable pull—sin(θ)—lifts the weight. At a shallow angle, sin(θ) shrinks toward zero and tension explodes; raise the A-frame past 55° to stay safely in green.',
   build(T,d,h){let ang=65,w=1200;
    const svg='<svg class="afsv" viewBox="0 0 320 120" aria-label="A-frame cable angle and tension vector diagram"><rect x="4" y="4" width="312" height="112" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<line class="leg1" x1="40" y1="100" x2="160" y2="28" stroke="#cbdcf0" stroke-width="4"/>'+
     '<line class="leg2" x1="280" y1="100" x2="160" y2="28" stroke="#cbdcf0" stroke-width="4"/>'+
     '<line class="cab1" x1="24" y1="100" x2="160" y2="28" stroke="#38c8ff" stroke-width="2.5"/>'+
     '<line class="cab2" x1="296" y1="100" x2="160" y2="28" stroke="#38c8ff" stroke-width="2.5"/>'+
     '<rect x="142" y="88" width="36" height="18" rx="3" fill="#7ee8ff"/>'+
     '<text class="albl" x="160" y="18" text-anchor="middle" fill="#ffe09c" font-size="11" font-weight="800" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<label class="sl">Cable angle θ <input type="range" class="ia" min="10" max="85" step="1" value="65" aria-label="Cable angle 10 to 85 degrees"></label>'+
     '<label class="sl">Load weight W <input type="range" class="iw" min="600" max="2000" step="100" value="1200" aria-label="Load weight 600 to 2000 newtons"></label>');
    const s=d.querySelector('.afsv'),ia=d.querySelector('.ia'),iw=d.querySelector('.iw');
    function draw(){
     const rad=ang*Math.PI/180,sinT=Math.sin(rad),Tn=Math.round(w/(2*sinT)),snap=Tn>1450;
     const ay=Math.max(24,Math.min(88,100-Math.tan(Math.min(rad,1.35))*32));
     ['.leg1','.leg2','.cab1','.cab2'].forEach(q=>s.querySelector(q).setAttribute('y2',ay.toFixed(1)));
     const col=snap?'#ff6b62':'#38c8ff';
     s.querySelector('.cab1').setAttribute('stroke',col);s.querySelector('.cab2').setAttribute('stroke',col);
     s.querySelector('.albl').textContent='θ = '+ang+'° · sin(θ) = '+sinT.toFixed(2)+(snap?' · OVERLOAD':' · SAFE');
     d.querySelector('.val').innerHTML='<b>T = '+Tn+' N</b> (W = '+w+' N, θ = '+ang+'°)<div class="vtail"><b>'+(snap?'Cable snaps (> 1,450 N)':'Safe tension')+'</b></div>';
     ia.value=String(ang);iw.value=String(w)}
    ia.addEventListener('input',()=>{ang=+ia.value;draw()});
    iw.addEventListener('input',()=>{w=+iw.value;draw()});
    d._set=v=>{ang=Number(v)||65;draw()};d._get=()=>({ang,w});draw()}};

  TOOLS.winch={title:'winch gears & constant work',label:'WINCH GEARS',
   def:'\tau_{\text{out}} = \tau_{\text{in}}\times R\qquad W = F\times d',
   cue:'Switch gear ratios (1:1 to 12:1) and watch output torque climb while total Work stays constant.',
   line:'Gears multiply force by slowing the drum down in the exact same ratio. Force times distance—work—stays identical; no free energy, just trading speed for torque.',
   build(T,d,h){let r=6,tin=100;
    const svg='<svg class="wsv" viewBox="0 0 320 116" aria-label="Meshing winch gears and constant work bar"><rect x="4" y="4" width="312" height="108" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<circle class="g1" cx="86" cy="50" r="18" fill="#123158" stroke="#7ee8ff" stroke-width="3" stroke-dasharray="6 3"/>'+
     '<circle class="g2" cx="144" cy="50" r="34" fill="#123158" stroke="#ffb86c" stroke-width="3" stroke-dasharray="8 4"/>'+
     '<rect x="20" y="88" width="280" height="16" rx="4" fill="#0e2444" stroke="#38c8ff"/>'+
     '<rect x="22" y="90" width="220" height="12" rx="3" fill="#38c8ff" opacity=".85"/>'+
     '<text x="160" y="100" text-anchor="middle" fill="#061224" font-size="10" font-weight="800" font-family="monospace">WORK = 36,000 J (CONSTANT)</text>'+
     '<text class="wlbl" x="248" y="46" text-anchor="middle" fill="#ffe09c" font-size="12" font-weight="800" font-family="monospace"></text>'+
     '<text class="wrpm" x="248" y="64" text-anchor="middle" fill="#9ee6ff" font-size="11" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<div class="krow">'+[1,3,6,12].map(x=>'<button type="button" class="kbtn" data-r="'+x+'">'+x+':1</button>').join('')+'</div>'+
     '<label class="sl">Motor torque <input type="range" class="it" min="60" max="140" step="5" value="100" aria-label="Motor torque 60 to 140 newton-meters"></label>');
    const s=d.querySelector('.wsv'),it=d.querySelector('.it');
    function draw(){
     const tout=tin*r,rpm=(60/r).toFixed(1),rad=r===1?18:(r===3?26:(r===6?32:38));
     s.querySelector('.g2').setAttribute('r',String(rad));
     s.querySelector('.g2').setAttribute('cx',String(106+rad));
     s.querySelector('.wlbl').textContent=tout+' N·m';
     s.querySelector('.wrpm').textContent=rpm+' RPM';
     d.querySelector('.val').innerHTML='<b>'+r+':1 gear · '+tout+' N·m</b> ('+rpm+' RPM)<div class="vtail"><b>Work stays 36,000 J</b></div>';
     it.value=String(tin);d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',+b.dataset.r===r))}
    it.addEventListener('input',()=>{tin=+it.value;draw()});
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{r=+b.dataset.r;draw()});
    d._set=v=>{r=Number(v)||6;draw()};d._get=()=>({r,tin});draw()}};

  TOOLS.electrolysis={title:'one-way diode & 2:1 electrolysis',label:'ELECTROLYSIS 2:1',
   def:'2\,\text{H}_2\text{O} \longrightarrow 2\,\text{H}_2 + \text{O}_2',
   cue:'Flip polarity to test the one-way diode, then slide current to fill H₂ to exactly twice O₂.',
   line:'A one-way diode blocks backwards polarity harmlessly without blowing a fuse. Under forward DC current, every two water molecules split into two H₂ and one O₂—an exact 2:1 gas volume ratio.',
   build(T,d,h){let pol='fwd',amp=16;
    const svg='<svg class="esv" viewBox="0 0 320 116" aria-label="One-way diode guard and 2 to 1 electrolysis tubes"><rect x="4" y="4" width="312" height="108" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<rect x="18" y="32" width="88" height="50" rx="6" fill="#10294a" stroke="#7ee8ff" stroke-width="2"/>'+
     '<text class="epol" x="62" y="61" text-anchor="middle" fill="#ffe09c" font-size="11" font-weight="800" font-family="monospace"></text>'+
     '<rect x="148" y="18" width="44" height="84" rx="6" fill="#091a30" stroke="#7ee8ff" stroke-width="2"/>'+
     '<rect class="bh2" x="152" y="42" width="36" height="58" rx="3" fill="#38c8ff"/>'+
     '<text x="170" y="14" text-anchor="middle" fill="#7ee8ff" font-size="10" font-weight="800" font-family="monospace">H₂ (2×)</text>'+
     '<rect x="230" y="18" width="44" height="84" rx="6" fill="#091a30" stroke="#ffb86c" stroke-width="2"/>'+
     '<rect class="bo2" x="234" y="71" width="36" height="29" rx="3" fill="#ffb86c"/>'+
     '<text x="252" y="14" text-anchor="middle" fill="#ffe09c" font-size="10" font-weight="800" font-family="monospace">O₂ (1×)</text></svg>';
    shell(T,d,h,svg,
     '<div class="krow"><button type="button" class="kbtn" data-p="fwd">FORWARD</button><button type="button" class="kbtn" data-p="rev">YO-BACKWARDS</button></div>'+
     '<label class="sl">Current <input type="range" class="ia" min="0" max="20" step="2" value="16" aria-label="Electrolysis current 0 to 20 amps"></label>');
    const s=d.querySelector('.esv'),ia=d.querySelector('.ia');
    function draw(){
     const rev=pol==='rev',o2=rev?0:Math.round(amp*2),h2=o2*2;
     const o2h=rev?0:Math.round((amp/20)*36),h2h=o2h*2;
     s.querySelector('.epol').textContent=rev?'DIODE BLOCK':'FWD '+amp+' A';
     s.querySelector('.bh2').setAttribute('y',String(100-h2h));s.querySelector('.bh2').setAttribute('height',String(h2h));
     s.querySelector('.bo2').setAttribute('y',String(100-o2h));s.querySelector('.bo2').setAttribute('height',String(o2h));
     d.querySelector('.val').innerHTML=rev?'<b>Reverse blocked (0 A)</b>: diode protects fuse<div class="vtail"><b>Zero blown fuse</b></div>':
      '<b>2H₂O → 2H₂ + O₂</b>: '+h2+' mL H₂ : '+o2+' mL O₂<div class="vtail"><b>Exact 2:1 ratio</b></div>';
     ia.value=String(amp);d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',b.dataset.p===pol))}
    ia.addEventListener('input',()=>{amp=+ia.value;draw()});
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{pol=b.dataset.p;draw()});
    d._set=v=>{pol=v==='rev'?'rev':'fwd';draw()};d._get=()=>({pol,amp});draw()}};

  /* v12.0 · BUILD 7 KAY HOLO POP-UP: o2margin (Limiting Reagent & 3.5:1 O2 Margin) */
  TOOLS.o2margin={title:'limiting reagent & 3.5:1 O₂ margin',label:'O₂ MARGIN HOLO',
   def:'\\text{CO}_2 + 4\\text{H}_2 \\longrightarrow \\text{CH}_4 + 2\\text{H}_2\\text{O}',
   cue:'Slide H₂ intake to match 4× CO₂ with zero venting, then toggle O₂ top-up to close the 3.5:1 rocket burn ratio.',
   line:'Hydrogen runs out first whenever H₂ < 4×CO₂, venting excess CO₂ unused. Even recycling all byproduct water only gives 2.0 kg O₂ per kg CH₄—so extra electrolysis or MOXIE closes the 3.5:1 rocket margin.',
   build(T,d,h){let co2=6,h2=16,top='none';
    const svg='<svg class="osv" viewBox="0 0 320 118" aria-label="Sabatier limiting reagent and 3.5 to 1 oxygen margin bar"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<rect x="16" y="18" width="126" height="44" rx="6" fill="#10294a" stroke="#7ee8ff" stroke-width="2"/>'+
     '<text class="och4" x="79" y="36" text-anchor="middle" fill="#7ee8ff" font-size="11" font-weight="800" font-family="monospace"></text>'+
     '<text class="ovent" x="79" y="53" text-anchor="middle" fill="#ffe09c" font-size="10" font-weight="800" font-family="monospace"></text>'+
     '<rect x="160" y="18" width="144" height="44" rx="6" fill="#091a30" stroke="#ffb86c" stroke-width="2"/>'+
     '<text x="232" y="33" text-anchor="middle" fill="#ffe09c" font-size="10" font-weight="800" font-family="monospace">O₂ MARGIN (TARGET 3.5:1)</text>'+
     '<rect x="170" y="40" width="124" height="14" rx="4" fill="#0a182d" stroke="#2c537a"/>'+
     '<rect class="obar" x="170" y="40" width="60" height="14" rx="4" fill="#ff6b62"/>'+
     '<text class="olim" x="160" y="92" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<label class="sl">H₂ Intake (for 6 CO₂) <input type="range" class="ih2" min="8" max="28" step="4" value="16" aria-label="Hydrogen intake 8 to 28 moles"></label>'+
     '<div class="krow"><button type="button" class="kbtn" data-t="none">RECYCLE ONLY (2.0:1)</button><button type="button" class="kbtn" data-t="top">ADD O₂ TOP-UP (3.6:1)</button></div>');
    const s=d.querySelector('.osv'),ih2=d.querySelector('.ih2');
    function draw(){
     const rxn=Math.min(co2,Math.floor(h2/4)),exC=co2-rxn,exH=h2-rxn*4;
     const ofr=top==='top'?3.6:2.0,ok=exC===0&&exH===0&&ofr>=3.5;
     const bw=Math.min(124,Math.round((ofr/3.8)*124));
     s.querySelector('.och4').textContent=rxn+' CH₄ · '+(rxn*2)+' H₂O';
     s.querySelector('.ovent').textContent=exC>0?('VENT +'+exC+' CO₂'):(exH>0?('VENT +'+exH+' H₂'):'ZERO WASTE (1:4)');
     s.querySelector('.obar').setAttribute('width',String(bw));
     s.querySelector('.obar').setAttribute('fill',ofr>=3.5?'#48e09b':'#ff6b62');
     s.querySelector('.olim').textContent=exC>0?'LIMITING REAGENT: H₂':(exH>0?'LIMITING REAGENT: CO₂':(ofr>=3.5?'✓ STOICHIOMETRIC & O₂ MARGIN CLOSED':'1:4 BALANCED · NEED O₂ TOP-UP'));
     d.querySelector('.val').innerHTML='<b>'+co2+' CO₂ + '+h2+' H₂ → '+rxn+' CH₄</b> (O/F '+ofr.toFixed(1)+':1)<div class="vtail"><b>'+(ok?'Zero waste + green O₂':'Watch limiting reagent & O₂')+'</b></div>';
     ih2.value=String(h2);d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',b.dataset.t===top))}
    ih2.addEventListener('input',()=>{h2=+ih2.value;draw()});
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{top=b.dataset.t;draw()});
    d._set=v=>{h2=Number(v)||24;top='top';draw()};d._get=()=>({co2,h2,top});draw()}};

  /* v13.0 · BUILD 8 HOLO POP-UPS: route (A* / BFS / DFS) & checksum (Mod-10 Radio Integrity) */
  TOOLS.route={title:'route search: Stack vs Queue vs A*',label:'ROUTE SEARCH HOLO',
   def:'f(n) = g(n) + w\,h(n)',
   cue:'Switch between LIFO Stack, FIFO Queue, Dijkstra, and A* (or slide heuristic weight w) to watch checked squares and sand hits change live.',
   line:'Swapping one frontier rule inside find_path(start, goal) changes everything: A* at w = 1.0 cuts checked squares by 76% with zero sand pits, while an overestimating w = 5.0 panics into soft sand.',
   build(T,d,h){let st='astar',w=1.0;
    const M={
     dfs:{chk:106,cost:168,sand:7,bar:90,col:'#ff9468',note:'Dives down dead-end canyon & backtracks'},
     bfs:{chk:118,cost:34,sand:3,bar:100,col:'#7ee8ff',note:'Even ripple, ignores soft sand (cost 8)'},
     dijkstra:{chk:136,cost:17,sand:0,bar:100,col:'#a5b4fc',note:'Skirts sand cleanly, checks 136 squares'},
     astar1:{chk:28,cost:17,sand:0,bar:24,col:'#48e09b',note:'Cuts checked squares 76% · 0 sand pits!'},
     astar5:{chk:16,cost:34,sand:3,bar:14,col:'#ff6b62',note:'Overestimated w panics straight into sand!'}
    };
    const svg='<svg class="rsv" viewBox="0 0 320 116" aria-label="Search strategy checked squares and sand trap comparison"><rect x="4" y="4" width="312" height="108" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<text x="16" y="24" fill="#c7d2fe" font-size="11" font-weight="800" font-family="monospace">SQUARES CHECKED (16×12 MARS GRID)</text>'+
     '<rect x="16" y="32" width="288" height="18" rx="4" fill="#0c1d36" stroke="#2c537a"/>'+
     '<rect class="rbar" x="16" y="32" width="70" height="18" rx="4" fill="#48e09b"/>'+
     '<text class="rchk" x="298" y="45" text-anchor="end" fill="#ffffff" font-size="11" font-weight="900" font-family="monospace"></text>'+
     '<text class="rmet" x="16" y="74" fill="#ffe09c" font-size="12" font-weight="800" font-family="monospace"></text>'+
     '<text class="rnote" x="16" y="96" fill="#dbeafe" font-size="11" font-weight="700" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<div class="krow"><button type="button" class="kbtn" data-s="dfs">LIFO DFS</button><button type="button" class="kbtn" data-s="bfs">FIFO BFS</button><button type="button" class="kbtn" data-s="dijkstra">DIJKSTRA</button><button type="button" class="kbtn" data-s="astar">A*</button></div>'+
     '<label class="sl">A* Heuristic Weight w <input type="range" class="iw" min="1" max="5" step="1" value="1" aria-label="A star heuristic weight 1 to 5"></label>');
    const s=d.querySelector('.rsv'),iw=d.querySelector('.iw');
    function draw(){
     const key=st==='astar'?(w>=4?'astar5':'astar1'):st;
     const m=M[key];
     s.querySelector('.rbar').setAttribute('width',String(Math.round((m.bar/100)*288)));
     s.querySelector('.rbar').setAttribute('fill',m.col);
     s.querySelector('.rchk').textContent=m.chk+' squares';
     s.querySelector('.rmet').textContent='TERRAIN COST: '+m.cost+'   ·   SAND PITS HIT: '+m.sand;
     s.querySelector('.rnote').textContent=m.note;
     d.querySelector('.val').innerHTML='<b>'+st.toUpperCase()+(st==='astar'?' (w='+w.toFixed(1)+')':'')+'</b> · '+m.chk+' sq, '+m.sand+' sand<div class="vtail"><b>'+(m.sand===0&&m.chk<=35?'Optimal A* route':'Compare checked sq & sand')+'</b></div>';
     iw.value=String(w);d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',b.dataset.s===st))}
    iw.addEventListener('input',()=>{w=+iw.value;st='astar';draw()});
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{st=b.dataset.s;draw()});
    d._set=v=>{st=String(v||'astar');w=1;draw()};d._get=()=>({st,w});draw()}};

  TOOLS.checksum={title:'mod-10 waypoint checksum',label:'CHECKSUM HOLO',
   def:'\text{checksum} = (d_1+d_2+d_3+d_4) \bmod 10',
   cue:'Toggle ridge static (X = 48 → X = 98) and watch Ada’s mod-10 digit sum catch the corrupted cliff coordinate.',
   line:'Adding the digits of X = 48, Y = 12 gives 15 → checksum 5. When static flips 48 to 98, Ada sums 9+8+1+2 = 20 → 0 ≠ 5, rejects the packet, and requests a resend.',
   build(T,d,h){let stat=false;
    const svg='<svg class="csv" viewBox="0 0 320 116" aria-label="Mod-10 checksum packet verification diagram"><rect x="4" y="4" width="312" height="108" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<rect x="14" y="18" width="132" height="44" rx="6" fill="#10294a" stroke="#7ee8ff" stroke-width="2"/>'+
     '<text x="80" y="36" text-anchor="middle" fill="#7ee8ff" font-size="10" font-weight="800" font-family="monospace">SENT PACKET</text>'+
     '<text x="80" y="53" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900" font-family="monospace">48, 12 · CHK 5</text>'+
     '<rect class="crx" x="174" y="18" width="132" height="44" rx="6" fill="#10294a" stroke="#48e09b" stroke-width="2"/>'+
     '<text x="240" y="36" text-anchor="middle" fill="#c7d2fe" font-size="10" font-weight="800" font-family="monospace">ADA RECEIVED</text>'+
     '<text class="crxt" x="240" y="53" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900" font-family="monospace"></text>'+
     '<text class="cver" x="160" y="92" text-anchor="middle" fill="#48e09b" font-size="11" font-weight="900" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<div class="krow"><button type="button" class="kbtn" data-m="clean">CLEAN PACKET (48, 12)</button><button type="button" class="kbtn" data-m="static">INJECT STATIC (98, 12)</button></div>');
    const s=d.querySelector('.csv');
    function draw(){
     const rx=stat?'98, 12 · SUM 20→0':'48, 12 · SUM 15→5';
     s.querySelector('.crxt').textContent=rx;
     s.querySelector('.crx').setAttribute('stroke',stat?'#ff6b62':'#48e09b');
     s.querySelector('.cver').setAttribute('fill',stat?'#ff948d':'#7bffbe');
     s.querySelector('.cver').textContent=stat?'0 ≠ 5 · PACKET REJECTED · RESEND REQUESTED':'5 = 5 · CHECKSUM VERIFIED · SAFE TO DRIVE';
     d.querySelector('.val').innerHTML='<b>'+(stat?'9+8+1+2 = 20 → 0 ≠ 5':'4+8+1+2 = 15 → 5 = 5')+'</b><div class="vtail"><b>'+(stat?'Static caught before cliff!':'Verified waypoint')+'</b></div>';
     d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',b.dataset.m===(stat?'static':'clean')))}
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{stat=b.dataset.m==='static';draw()});
    d._set=v=>{stat=v==='static';draw()};d._get=()=>({stat});draw()}};

  /* v14.0 · BUILD 9 KAY HOLO POP-UPS: idealgas (Ideal Gas Law & Latent Heat) & stressstrain (Stress–Strain & FoS) */
  TOOLS.idealgas={title:'ideal gas law & latent heat boil-off',label:'IDEAL GAS & BOIL-OFF HOLO',
   def:'P\\cdot V = n\\cdot R\\cdot T\\qquad Q = m\\cdot L',
   cue:'Slide the MLI foil layers and cryocooler watts, then warm the closed tank with sunlight and watch boil-off push the pressure up.',
   line:'Heat leaking in is absorbed as latent heat and boils liquid into gas. In a closed tank the extra gas molecules raise n, so pressure climbs toward the relief valve.',
   build(T,d,h){let mli=5,cool=0,sun=false;
    const svg='<svg class="igsv" viewBox="0 0 320 118" aria-label="Closed tank pressure and boil-off holo"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<rect x="20" y="20" width="56" height="84" rx="22" fill="#12304f" stroke="#9ed8ff" stroke-width="2"/><rect class="igliq" x="24" y="58" width="48" height="42" rx="18" fill="#6fc3ff" opacity=".8"/>'+
     '<rect x="100" y="24" width="200" height="18" rx="5" fill="#0a182d" stroke="#2c537a"/><rect class="igp" x="100" y="24" width="60" height="18" rx="5" fill="#48e09b"/><line x1="256" y1="20" x2="256" y2="46" stroke="#ff4d44" stroke-width="3"/>'+
     '<text class="igpt" x="100" y="60" fill="#fff" font-size="12" font-weight="900" font-family="monospace"></text>'+
     '<text class="igb" x="100" y="80" fill="#ffe09c" font-size="12" font-weight="800" font-family="monospace"></text>'+
     '<text class="ign" x="100" y="100" fill="#c7d2fe" font-size="11" font-weight="800" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<label class="sl">MLI foil layers <input type="range" class="imli" min="0" max="30" step="5" value="5" aria-label="MLI foil layers 0 to 30"></label>'+
     '<label class="sl">Cryocooler watts <input type="range" class="icool" min="0" max="150" step="10" value="0" aria-label="Cryocooler 0 to 150 watts"></label>'+
     '<div class="krow"><button type="button" class="kbtn" data-s="0">TANK IN THE SHADE</button><button type="button" class="kbtn" data-s="1">SUNLIGHT ON CLOSED TANK</button></div>');
    const s=d.querySelector('.igsv');
    function draw(){
     const heat=120/(1+0.45*mli), net=Math.max(0,heat-cool), boil=net*86400/213000;
     const p=sun?Math.min(640,200+net*3.6):200;
     s.querySelector('.igp').setAttribute('width',String(Math.round(200*p/640)));
     s.querySelector('.igp').setAttribute('fill',p>=500?'#ff4d44':p>=440?'#ffb454':'#48e09b');
     s.querySelector('.igpt').textContent='Pressure '+Math.round(p)+' kPa · relief valve 500 kPa';
     s.querySelector('.igb').textContent='Heat leak '+heat.toFixed(0)+' W · boil-off '+boil.toFixed(1)+' kg/day';
     s.querySelector('.ign').textContent=sun?(p>=500?'RELIEF VALVE OPEN — n climbed fast':'Sunlight adds latent heat → more gas n'):'Closed tank holding at 200 kPa';
     d.querySelector('.val').innerHTML='<b>P·V = n·R·T</b> · '+mli+' MLI layers · cooler '+cool+' W<div class="vtail"><b>'+(boil<5?'Boil-off well controlled':'Cut heat leak with MLI or the cooler')+'</b></div>';
     d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',(b.dataset.s==='1')===sun));
     d.querySelector('.imli').value=String(mli);d.querySelector('.icool').value=String(cool)}
    d.querySelector('.imli').addEventListener('input',e=>{mli=+e.target.value;draw()});
    d.querySelector('.icool').addEventListener('input',e=>{cool=+e.target.value;draw()});
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{sun=b.dataset.s==='1';draw()});
    d._set=v=>{sun=true;draw()};d._get=()=>({mli,cool,sun});draw()}};

  TOOLS.stressstrain={title:'stress–strain curve & factor of safety',label:'STRESS–STRAIN HOLO',
   def:'\\sigma_{\\text{design}} = \\dfrac{\\sigma_{\\text{ultimate}}}{\\text{FoS}}',
   cue:'Pick a metal and chill it from +20 °C to −183 °C, then pull it and watch a ductile curve stretch or a brittle one snap.',
   line:'Carbon steel stretches at room temperature but snaps brittle at −183 °C. 304L stainless stays tough all the way down. The factor of safety keeps design stress below ultimate strength.',
   build(T,d,h){let mat='cs',T0=20,fos=1.5;
    const svg='<svg class="sssv" viewBox="0 0 320 118" aria-label="Stress–strain curve holo"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<line x1="30" y1="12" x2="30" y2="96" stroke="#8fb8de" stroke-width="2"/><line x1="30" y1="96" x2="306" y2="96" stroke="#8fb8de" stroke-width="2"/>'+
     '<polyline class="ssc" fill="none" stroke="#48e09b" stroke-width="3.5" points=""/>'+
     '<text class="sst" x="168" y="111" text-anchor="middle" fill="#dbeafe" font-size="10" font-weight="800" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<div class="krow"><button type="button" class="kbtn" data-m="cs">CARBON STEEL</button><button type="button" class="kbtn" data-m="ss">304L STAINLESS</button></div>'+
     '<label class="sl">Temperature <input type="range" class="itmp" min="-190" max="20" step="1" value="20" aria-label="Temperature −190 °C to +20 °C"></label>'+
     '<label class="sl">Factor of safety <input type="range" class="ifos" min="1" max="4" step="0.5" value="1.5" aria-label="Factor of safety 1 to 4"></label>');
    const s=d.querySelector('.sssv');
    function draw(){
     const bf=mat==='cs'?Math.max(0,Math.min(1,(-20-T0)/80)):0;
     const ef=mat==='cs'?0.24*(1-bf)+0.012*bf:0.45-0.08*Math.max(0,(20-T0)/210);
     const uts=(mat==='cs'?450:650)*(1+(mat==='cs'?0.25:0.55)*Math.max(0,(20-T0)/210));
     const pts=[];for(let i=0;i<=40;i++){const e=ef*i/40;let y;if(e<0.002)y=uts*0.62*e/0.002;else{const x=(e-0.002)/Math.max(1e-6,ef-0.002);y=(bf>0.6)?uts*(0.62+0.38*x):uts*(0.62+0.38*Math.pow(x,0.55))}pts.push((30+e/0.5*276).toFixed(1)+','+(96-y/1200*84).toFixed(1))}
     const brittle=bf>0.6;
     s.querySelector('.ssc').setAttribute('points',pts.join(' '));s.querySelector('.ssc').setAttribute('stroke',brittle?'#ff7e75':'#48e09b');
     s.querySelector('.sst').textContent=(mat==='cs'?'Carbon steel':'304L stainless')+' at '+T0+' °C · '+(brittle?'SNAP! BRITTLE':'STRETCHES · TOUGH')+' · '+(ef*100).toFixed(1)+'%';
     d.querySelector('.val').innerHTML='<b>Design stress = '+uts.toFixed(0)+' / '+fos.toFixed(1)+' = '+(uts/fos).toFixed(0)+' MPa</b><div class="vtail"><b>'+(brittle?'Brittle: avoid for LOX':'Tough at this temperature')+'</b></div>';
     d.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('on',b.dataset.m===mat));
     d.querySelector('.itmp').value=String(T0);d.querySelector('.ifos').value=String(fos)}
    d.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{mat=b.dataset.m;draw()});
    d.querySelector('.itmp').addEventListener('input',e=>{T0=+e.target.value;draw()});
    d.querySelector('.ifos').addEventListener('input',e=>{fos=+e.target.value;draw()});
    d._set=v=>{T0=-183;draw()};d._get=()=>({mat,T0,fos});draw()}};

  /* v15.0 · BUILD 10 KAY HOLO POP-UPS: nozzle (Continuity in a Nozzle), trussbeam (Truss & Beam Section), resonance (Resonance). Build 3's fsm holo is reused for Code Law #19. */
  TOOLS.nozzle={title:'continuity in a nozzle & rocket thrust',label:'NOZZLE CONTINUITY HOLO',
   def:'\\dot{m} = \\rho\\cdot A\\cdot v\\qquad F = \\dot{m}\\cdot v_e',
   cue:'Slide the nozzle station from the chamber through the throat to the bell exit and watch the same mass flow squeeze through every slice.',
   line:'Continuity: the same mass passes every slice each second, so where the area A shrinks the speed v must rise. At the throat the gas reaches Mach 1; past the throat, supersonic gas speeds up as the bell widens.',
   build(T,d,h){let x=0;const mdot=12;
    const svg='<svg class="nzsv" viewBox="0 0 320 118" aria-label="Nozzle continuity holo"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<path class="nzw" d="" fill="rgba(80,150,220,.25)" stroke="#dbeafe" stroke-width="2"/><line class="nzx" x1="0" y1="14" x2="0" y2="104" stroke="#ffe09c" stroke-width="2.5"/>'+
     '<text class="nzt" x="160" y="112" text-anchor="middle" fill="#fff" font-size="11" font-weight="900" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,'<label class="sl">Nozzle station <input type="range" class="nzs" min="0" max="100" step="1" value="0" aria-label="Nozzle station from chamber to bell exit"></label>');
    const s=d.querySelector('.nzsv');
    const half=(t)=>{ if(t<0.35) return 34; if(t<0.5){const u=(t-0.35)/0.15;return 34-(34-11)*(0.5-0.5*Math.cos(Math.PI*u));} const u=(t-0.5)/0.5; return 11+(40-11)*Math.pow(u,0.7); };
    function draw(){
     let top='M20,'+(59-half(0));for(let i=0;i<=50;i++){const t=i/50;top+=' L'+(20+t*280).toFixed(1)+','+(59-half(t)).toFixed(1);}
     for(let i=50;i>=0;i--){const t=i/50;top+=' L'+(20+t*280).toFixed(1)+','+(59+half(t)).toFixed(1);}
     s.querySelector('.nzw').setAttribute('d',top+' Z');
     const t=x/100, r=half(t), A=Math.PI*r*r, v=mdot*1000/A*40;
     s.querySelector('.nzx').setAttribute('x1',String(20+t*280));s.querySelector('.nzx').setAttribute('x2',String(20+t*280));
     const where=t<0.35?'CHAMBER · SLOW, SUBSONIC':(t<0.52?'THROAT · MACH 1':'BELL · SUPERSONIC, STILL SPEEDING UP');
     s.querySelector('.nzt').textContent=where;
     d.querySelector('.val').innerHTML='<b>ṁ = ρ·A·v = '+mdot+' kg/s (same at every slice)</b><div class="vtail"><b>Area '+(A/100).toFixed(1)+' · speed about '+v.toFixed(0)+' m/s</b></div>';
     d.querySelector('.nzs').value=String(x)}
    d.querySelector('.nzs').addEventListener('input',e=>{x=+e.target.value;draw()});
    d._set=v=>{x=+v||0;draw()};d._get=()=>({x});draw()}};

  TOOLS.trussbeam={title:'structural truss & beam section',label:'TRUSS & BEAM HOLO',
   def:'\\text{Triangle} = \\text{rigid truss}\\qquad I = \\int y^2\\,dA',
   cue:'Add diagonal braces to turn the square frame into triangles, then switch beam sections of identical mass and push down on the beam.',
   line:'A square frame can fold sideways; triangles cannot, so braces turn a frame into a rigid truss (tension steel-blue, compression rust-orange). For the same mass of steel, an I-beam puts most of the steel far from the center, so it bends far less than a flat plate.',
   build(T,d,h){let br=0,beam='flat';
    const svg='<svg class="tbsv" viewBox="0 0 320 118" aria-label="Truss and beam section holo"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/><g class="tbg"></g></svg>';
    shell(T,d,h,svg,'<div class="krow"><button type="button" class="kbtn tbbr">ADD / REMOVE DIAGONAL BRACES</button></div>'+
     '<div class="krow"><button type="button" class="kbtn" data-b="flat">FLAT PLATE</button><button type="button" class="kbtn" data-b="tube">ROUND TUBE</button><button type="button" class="kbtn" data-b="ibeam">I-BEAM</button></div>');
    const g=d.querySelector('.tbg');
    function draw(){
     const sh=br===0?14:(br===1?5:0);
     let o='<line x1="'+(40+sh)+'" y1="22" x2="'+(120+sh)+'" y2="22" stroke="#8aa4c4" stroke-width="5"/><line x1="40" y1="100" x2="120" y2="100" stroke="#8aa4c4" stroke-width="5"/>'+
      '<line x1="40" y1="100" x2="'+(40+sh)+'" y2="22" stroke="'+(br?'#c8642f':'#8aa4c4')+'" stroke-width="5"/><line x1="120" y1="100" x2="'+(120+sh)+'" y2="22" stroke="'+(br?'#c8642f':'#8aa4c4')+'" stroke-width="5"/>';
     if(br>=1)o+='<line x1="40" y1="100" x2="'+(120+sh)+'" y2="22" stroke="#4f8fd6" stroke-width="4"/>';
     if(br>=2)o+='<line x1="120" y1="100" x2="'+(40+sh)+'" y2="22" stroke="#4f8fd6" stroke-width="4"/>';
     const bend={flat:26,tube:12,ibeam:4}[beam];
     o+='<path d="M175 62 Q240 '+(62+bend*1.6)+' 305 62" fill="none" stroke="'+(beam==='ibeam'?'#48e09b':'#ffd166')+'" stroke-width="7" stroke-linecap="round"/>';
     o+='<text x="80" y="114" text-anchor="middle" fill="#dbeafe" font-size="10" font-weight="800" font-family="monospace">'+(br===2?'TRIANGULATED · RIGID':(br===1?'ONE BRACE':'SQUARE FRAME FOLDS'))+'</text>';
     o+='<text x="240" y="114" text-anchor="middle" fill="#dbeafe" font-size="10" font-weight="800" font-family="monospace">'+({flat:'FLAT PLATE',tube:'ROUND TUBE',ibeam:'I-BEAM'}[beam])+' · BEND '+(bend/10).toFixed(1)+' mm</text>';
     g.innerHTML=o;
     d.querySelector('.val').innerHTML='<b>'+br+' diagonal brace'+(br===1?'':'s')+' · '+({flat:'flat plate',tube:'round tube',ibeam:'I-beam'}[beam])+' of identical mass</b><div class="vtail"><b>'+(br===2&&beam==='ibeam'?'Rigid truss and stiff beam: natural frequency pushed up':'Add braces and move steel away from the center')+'</b></div>';
     d.querySelectorAll('.kbtn[data-b]').forEach(b=>b.classList.toggle('on',b.dataset.b===beam))}
    d.querySelector('.tbbr').onclick=()=>{br=(br+1)%3;draw()};
    d.querySelectorAll('.kbtn[data-b]').forEach(b=>b.onclick=()=>{beam=b.dataset.b;draw()});
    d._set=v=>{br=2;beam=v||'ibeam';draw()};d._get=()=>({br,beam});draw()}};

  TOOLS.resonance={title:'resonance & natural frequency',label:'RESONANCE HOLO',
   def:'f_0 = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}',
   cue:'Slide the stand stiffness k and watch the natural frequency move away from the engine’s 42 Hz rumble.',
   line:'Every structure rings at its own natural frequency. When the engine’s 42 Hz rumble matches it, each push lands in rhythm and the shaking grows, like pushing a swing at the right beat. Stiffening the stand raises its natural frequency so the match breaks.',
   build(T,d,h){let k=10;
    const svg='<svg class="rssv" viewBox="0 0 320 118" aria-label="Resonance curve holo"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<line x1="24" y1="96" x2="306" y2="96" stroke="#8fb8de" stroke-width="2"/><line class="rs42" x1="0" y1="14" x2="0" y2="96" stroke="#ff7e75" stroke-width="2" stroke-dasharray="4 3"/>'+
     '<polyline class="rsc" points="" fill="none" stroke="#ffd166" stroke-width="3"/><text class="rst" x="160" y="112" text-anchor="middle" fill="#fff" font-size="11" font-weight="900" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,'<label class="sl">Stand stiffness k <input type="range" class="rsk" min="0" max="100" step="1" value="10" aria-label="Stand stiffness 0 to 100"></label>');
    const s=d.querySelector('.rssv'), X=f=>24+(f-10)/110*282;
    function draw(){
     const f0=42*(0.8+0.45*k/100)/0.845;
     let pts=[];for(let f=10;f<=120;f+=1){const r=f/f0;const a=1/Math.sqrt(Math.pow(1-r*r,2)+Math.pow(0.12*r,2));pts.push(X(f).toFixed(1)+','+(96-Math.min(80,a*9)).toFixed(1))}
     s.querySelector('.rsc').setAttribute('points',pts.join(' '));
     s.querySelector('.rs42').setAttribute('x1',String(X(42)));s.querySelector('.rs42').setAttribute('x2',String(X(42)));
     const ok=f0>=70, near=Math.abs(f0-42)<6;
     s.querySelector('.rsc').setAttribute('stroke',ok?'#48e09b':(near?'#ff7e75':'#ffd166'));
     s.querySelector('.rst').textContent='Natural frequency '+f0.toFixed(0)+' Hz · engine 42 Hz · '+(ok?'GREEN: RESONANCE DAMPED':(near?'RESONANCE: SHAKING AMPLIFIES':'MOVING AWAY'));
     d.querySelector('.val').innerHTML='<b>f₀ = (1 / 2π)·√(k / m) = '+f0.toFixed(0)+' Hz</b><div class="vtail"><b>'+(ok?'Far above 42 Hz: the engine can’t push in rhythm':'Stiffen the stand to raise f₀')+'</b></div>';
     d.querySelector('.rsk').value=String(k)}
    d.querySelector('.rsk').addEventListener('input',e=>{k=+e.target.value;draw()});
    d._set=v=>{k=+v||0;draw()};d._get=()=>({k});draw()}};

  /*   /* v16.0 · BUILD 11 KAY HOLO POP-UPS: pascal (#20), bernoulli (#21), series (#22) */
  TOOLS.pascal={title:'Pascal\'s law: hydraulic jack',label:'PASCAL JACK HOLO',
   def:'P = \\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}\\qquad F_{\\text{out}} = F_{\\text{in}}\\times\\left(\\dfrac{D_2}{D_1}\\right)^2',
   cue:'Slide the input force and both piston diameters. The pressure reads the same on both sides; the big piston lifts more force but travels a shorter stroke.',
   line:'Pressure in a sealed fluid spreads equally everywhere. Force grows with piston area, so a big piston multiplies the push by the square of the diameter ratio, and its stroke shrinks by the same ratio.',
   build(T,d,h){let F=100,d1=2,d2=6;
    const svg='<svg class="pcsv" viewBox="0 0 320 118" aria-label="Hydraulic jack with small and big pistons"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<path d="M40 30 V92 H280 V30" fill="#0d2a4a" stroke="#9ed8ff" stroke-width="2"/>'+
     '<rect class="pcp1" x="30" y="30" width="22" height="8" fill="#ffd166"/><rect class="pcp2" x="250" y="30" width="60" height="8" fill="#48e09b"/>'+
     '<text class="pcf1" x="41" y="20" text-anchor="middle" fill="#ffd166" font-size="11" font-weight="900" font-family="monospace"></text>'+
     '<text class="pcf2" x="280" y="20" text-anchor="middle" fill="#7bffbe" font-size="11" font-weight="900" font-family="monospace"></text>'+
     '<text class="pcpp" x="160" y="70" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<label class="sl">Input force F₁ (N) <input type="range" class="pcF" min="10" max="200" step="5" value="100" aria-label="Input force 10 to 200 N"></label>'+
     '<label class="sl">Small piston D₁ (cm) <input type="range" class="pcd1" min="1" max="5" step="0.5" value="2" aria-label="Small piston diameter 1 to 5 cm"></label>'+
     '<label class="sl">Big piston D₂ (cm) <input type="range" class="pcd2" min="5" max="20" step="0.5" value="6" aria-label="Big piston diameter 5 to 20 cm"></label>');
    const s=d.querySelector('.pcsv');
    function draw(){
     const P=F/(Math.PI*(d1/200)*(d1/200))/1e5, ratio=(d2/d1)*(d2/d1), Fo=F*ratio;
     const w2=Math.max(24,Math.min(110,d2*5)); s.querySelector('.pcp2').setAttribute('width',w2); s.querySelector('.pcp2').setAttribute('x',280-w2/2);
     s.querySelector('.pcf1').textContent=F+' N'; s.querySelector('.pcf2').textContent=Math.round(Fo)+' N';
     s.querySelector('.pcpp').textContent='P = '+P.toFixed(1)+' bar · same on both sides';
     d.querySelector('.val').innerHTML='<b>Force_out = '+F+' N × ('+d2+' / '+d1+')² = '+Math.round(Fo)+' N</b><div class="vtail"><b>Area ratio '+ratio.toFixed(2)+' · big piston stroke = small stroke / '+ratio.toFixed(2)+'</b></div>';
    }
    d.querySelector('.pcF').addEventListener('input',e=>{F=+e.target.value;draw()});
    d.querySelector('.pcd1').addEventListener('input',e=>{d1=+e.target.value;draw()});
    d.querySelector('.pcd2').addEventListener('input',e=>{d2=+e.target.value;draw()});
    d._set=()=>{};d._get=()=>({F,d1,d2});draw()}};

  TOOLS.bernoulli={title:'pressure head, pipe friction & cavitation',label:'PRESSURE HEAD & CAVITATION HOLO',
   def:'p + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}',
   cue:'Slide the tank head, the suction pipe diameter, the tank ullage pressure and the pump RPM. Watch the inlet pressure against the vapor pressure line.',
   line:'Faster flow means lower pressure, and friction in a narrow pipe costs more pressure. When the inlet pressure falls below the liquid\'s vapor pressure, the liquid boils into vapor bubbles even when cold: cavitation.',
   build(T,d,h){let hd=2,dp=4,pu=60,rpm=60;
    const svg='<svg class="bnsv" viewBox="0 0 320 118" aria-label="Pump inlet pressure against vapor pressure"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/>'+
     '<rect class="bnb" x="30" y="20" width="60" height="80" rx="4" fill="#48e09b"/>'+
     '<line class="bnv" x1="20" y1="0" x2="112" y2="0" stroke="#ff7e75" stroke-width="2" stroke-dasharray="5 3"/>'+
     '<text class="bnvt" x="118" y="0" text-anchor="start" fill="#ff9d97" font-size="10" font-weight="900" font-family="monospace">VAPOR PRESSURE</text>'+
     '<text class="bnt" x="212" y="22" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="monospace"></text>'+
     '<text class="bns" x="212" y="104" text-anchor="middle" fill="#ffe09c" font-size="11" font-weight="800" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<label class="sl">Tank head (m) <input type="range" class="bnh" min="0" max="6" step="0.5" value="2" aria-label="Tank head 0 to 6 m"></label>'+
     '<label class="sl">Suction pipe diameter (cm) <input type="range" class="bnd" min="2" max="10" step="0.5" value="4" aria-label="Suction pipe diameter 2 to 10 cm"></label>'+
     '<label class="sl">Tank ullage pressure (kPa) <input type="range" class="bnp" min="20" max="120" step="5" value="60" aria-label="Tank ullage pressure 20 to 120 kPa"></label>'+
     '<label class="sl">Pump RPM (%) <input type="range" class="bnr" min="40" max="110" step="5" value="60" aria-label="Pump RPM 40 to 110 percent"></label>');
    const s=d.querySelector('.bnsv');
    function draw(){
     /* Simplified toy model: inlet = ullage + head − friction drop − impeller suction; friction grows with speed² and shrinks fast with pipe diameter. */
     const r=rpm/100, head=hd*1140*3.71/1000, fric=30*r*r*Math.pow(4/dp,4.8), suck=25*r*r;
     const pin=pu+head-fric-suck, vap=20, cav=pin<vap; /* same 20 kPa vapor pressure as the Build 11 pump toy */
     const Y=v=>100-Math.max(0,Math.min(120,v))/120*84;
     s.querySelector('.bnb').setAttribute('y',Y(pin)); s.querySelector('.bnb').setAttribute('height',Math.max(1,100-Y(pin)));
     s.querySelector('.bnb').setAttribute('fill',cav?'#ff7e75':'#48e09b');
     s.querySelector('.bnv').setAttribute('y1',Y(vap)); s.querySelector('.bnv').setAttribute('y2',Y(vap)); s.querySelector('.bnvt').setAttribute('y',Y(vap)-3);
     s.querySelector('.bnt').textContent='Inlet '+pin.toFixed(1)+' kPa';
     s.querySelector('.bns').textContent=cav?'CAVITATION: BELOW VAPOR PRESSURE':'ABOVE VAPOR PRESSURE';
     d.querySelector('.val').innerHTML='<b>Inlet = '+pu+' + '+head.toFixed(1)+' − '+fric.toFixed(1)+' − '+suck.toFixed(1)+' = '+pin.toFixed(1)+' kPa</b><div class="vtail"><b>ullage + head − friction drop − impeller suction · vapor pressure '+vap+' kPa</b></div>';
    }
    [['.bnh',v=>hd=v],['.bnd',v=>dp=v],['.bnp',v=>pu=v],['.bnr',v=>rpm=v]].forEach(([q,f])=>d.querySelector(q).addEventListener('input',e=>{f(+e.target.value);draw()}));
    d._set=()=>{};d._get=()=>({hd,dp,pu,rpm});draw()}};

  TOOLS.series={title:'series reliability chain',label:'SERIES RELIABILITY HOLO',
   def:'R_{\\text{total}} = R_1\\times R_2\\times \\ldots \\times R_n\\qquad \\text{Fail} = 1 - R_{\\text{total}}',
   cue:'Slide the number of parts in series and the reliability of each part. Watch the chain reliability fall and the failure chance rise with every extra link.',
   line:'In series every part must work, so reliabilities multiply and every extra link steals some. Deleting an unneeded part, or adding a spare in parallel, cuts the failure chance.',
   build(T,d,h){let n=6,r=0.95;
    const svg='<svg class="srsv" viewBox="0 0 320 118" aria-label="Series reliability chain"><rect x="4" y="4" width="312" height="110" rx="8" fill="#061224" stroke="#2c537a"/><g class="srg"></g>'+
     '<text class="srt" x="160" y="100" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="monospace"></text></svg>';
    shell(T,d,h,svg,
     '<label class="sl">Parts in series <input type="range" class="srn" min="3" max="8" step="1" value="6" aria-label="Parts in series 3 to 8"></label>'+
     '<label class="sl">Reliability of each part <input type="range" class="srr" min="0.90" max="0.99" step="0.01" value="0.95" aria-label="Reliability of each part 0.90 to 0.99"></label>');
    const s=d.querySelector('.srsv');
    function draw(){
     const R=Math.pow(r,n), w=Math.min(34,280/n-4); let g='';
     for(let i=0;i<n;i++){const x=20+i*(w+4+(280/n-w-4)); g+='<rect x="'+x.toFixed(1)+'" y="26" width="'+w.toFixed(1)+'" height="40" rx="5" fill="#1d3f66" stroke="#9ed8ff" stroke-width="2"/><text x="'+(x+w/2).toFixed(1)+'" y="50" text-anchor="middle" fill="#fff" font-size="10" font-weight="900" font-family="monospace">'+r.toFixed(2)+'</text>';
       if(i<n-1)g+='<line x1="'+(x+w).toFixed(1)+'" y1="46" x2="'+(x+280/n).toFixed(1)+'" y2="46" stroke="#9ed8ff" stroke-width="2"/>';}
     s.querySelector('.srg').innerHTML=g;
     s.querySelector('.srt').textContent='R_total '+(R*100).toFixed(1)+'% · Fail '+((1-R)*100).toFixed(1)+'%';
     d.querySelector('.val').innerHTML='<b>R_total = '+r.toFixed(2)+'^'+n+' = '+R.toFixed(4)+'</b><div class="vtail"><b>Fail = 1 − '+R.toFixed(4)+' = '+(1-R).toFixed(4)+'</b></div>';
    }
    d.querySelector('.srn').addEventListener('input',e=>{n=+e.target.value;draw()});
    d.querySelector('.srr').addEventListener('input',e=>{r=+e.target.value;draw()});
    d._set=()=>{};d._get=()=>({n,r});draw()}};
})();
