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
    '<circle class="ring" cx="90" cy="120" r="66"/><g class="harr"></g><line class="cutA" x1="14" y1="120" x2="166" y2="120"/>'+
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
    q('.crk').style.opacity=sh>=Y?1:0;q('.cutA').style.opacity=cut==='along'?1:0;if(q('.cutA2'))q('.cutA2').style.opacity=cut==='along'?1:0;q('.cutB').style.opacity=cut==='across'?1:0;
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
    d.querySelector('.val').innerHTML=h.texHTML('K_t=1+2\\times\\frac{'+a+'}{'+b+'}='+K.toFixed(1),false)+' \u00b7 peak '+sm.toFixed(0)+' MPa \u00b7 <b class="'+cls+'">'+(sm>=Y?'past yield: a crack starts here':sm>=138?'over the safety line':'holds')+'</b>';inp.value=b}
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
    d.querySelector('.val').innerHTML=h.texHTML('p_{CO_2}='+xc.toFixed(4)+'\\times'+P+'='+pc.toFixed(2)+'\\text{ kPa}',false)+' \u00b7 oxygen <b class="'+cls+'">'+po.toFixed(1)+' kPa</b>'+(cls?' (thin: like high mountains)':'');inp.value=ppm}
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
})();
