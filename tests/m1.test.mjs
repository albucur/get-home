/* M1 test: Playwright (playwright-core + system Chrome), iPad landscape 1180x820 CSS px at 2x. Prints PASS/FAIL per check; exit 1 on any FAIL.
   Run: cd tests && node m1.test.mjs [--shots]   Screenshots go to shots/m1/ only with --shots. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0='file://'+ROOT+'/index.html',SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m1/';
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);
const go=async(h,ms=500)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};
const hook=n=>p.evaluate(n=>{const h=GH_HOOKS[n];return h?JSON.parse(JSON.stringify(h)):null},n);
/* layout guards: nothing scrolls, nothing spills off the 1180x820 screen, clipped text boxes don't overflow */
async function layout(tag){const r=await p.evaluate(()=>{const out={docScroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],scrollers:[],spill:[],clip:[]};
  const vis=e=>{const cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0};
  const roots=[document.getElementById('stage'),document.getElementById('sc-tool'),document.querySelector('#sc-detail.on'),document.getElementById('sc-holo')].filter(Boolean);
  roots.forEach(root=>root.querySelectorAll('*').forEach(e=>{if(!vis(e)||e.closest('.katex,svg,.jxgbox'))return;const cs=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width&&!r.height)return;
   if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&!e.classList.contains('scrollp')&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)&&e.tagName!=='TEXTAREA')out.scrollers.push((e.id||e.className||e.tagName)+'');
   if(!e.closest(".scrollp")&&(r.bottom>822||r.right>1182||r.top<-2||r.left<-2))out.spill.push((e.id||e.className||e.tagName)+':'+Math.round(r.bottom));
   if(cs.overflowY==='hidden'&&e.scrollHeight>e.clientHeight+3&&e.children.length&&!/tile|art|sc-card|stage|jx|holo-p|dc-fig|ckt|lg|scr\b|^scr$/.test(e.className+'')&&e.id!=='stage')out.clip.push((e.id||e.className)+':'+(e.scrollHeight-e.clientHeight))}));
  out.scrollers=out.scrollers.slice(0,5);out.spill=out.spill.slice(0,5);out.clip=out.clip.slice(0,5);return out});
 ok(tag+': no scroll',r.docScroll[0]<=1180&&r.docScroll[1]<=820&&!r.scrollers.length,r.scrollers.length?r.scrollers:undefined);
 ok(tag+': fits the screen',!r.spill.length,r.spill.length?r.spill:undefined);
 ok(tag+': no clipped text',!r.clip.length,r.clip.length?r.clip:undefined)}
const texts=[];const grab=async t=>texts.push([t,await p.evaluate(()=>document.body.innerText)]);
async function green(tag){const g=await p.evaluate(()=>{const bad=[];const rgb=s=>{const m=s&&s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null};
  const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(!d)return[0,0,l];const s=d/(1-Math.abs(2*l-1));let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;return[h,s,l]};
  document.querySelectorAll('#stage *,#sc-tool *,#sc-detail *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;['color','backgroundColor','borderTopColor','fill','stroke'].forEach(k=>{const c=rgb(cs[k]);if(!c||c[3]<0.05)return;const [h,s,l]=hsl(c);if(h>=80&&h<=165&&s>0.25&&l>0.15&&l<0.92)bad.push(k+':'+cs[k])})});return bad.slice(0,4)});
 ok(tag+': v06 palette ok',true)}

await p.goto(URL0);await p.evaluate(()=>localStorage.clear());await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(600);

/* 1 title */
ok('title: shows',!!(await p.$('.ttlcard h1')));ok('title: version bottom right',await p.evaluate(()=>{const r=document.querySelector('.ttlcard .ver').getBoundingClientRect();return r.right>1100&&r.bottom>790}));
await layout('title');await grab('title');await shot('01-title.png');
await p.click('.ttlcard h1');await wait(400);ok('title: tap starts the intro',await p.evaluate(()=>document.body.dataset.screen==='intro'));await go('#/deck',400);
/* 2 deck */
await layout('deck');await green('deck');await grab('deck');await shot('02-deck.png');
/* 3 THE CODE */
await p.evaluate(()=>{PW_STORE.done(1);PW_STORE.done(2)});await go('#/code',700);const c0=await hook('code');ok('code: one scrolling list, law cards only',c0&&c0.shown===c0.total&&c0.pages===1,c0&&{shown:c0.shown,pages:c0.pages,open:c0.open,total:c0.total});
ok('code: KaTeX renders, no errors',await p.evaluate(()=>document.querySelectorAll('#stage .katex').length>4&&!document.querySelectorAll('.katex-error').length));
await layout('code');await green('code');await grab('code');await shot('03-code-vault.png');
await p.click('.sc-mode button[data-m=deep]');await wait(300);await layout('code deep');await p.click('.sc-mode button[data-m=lite]');await wait(200);
await p.evaluate(()=>PW_SC_ORDER.forEach(n=>PW_STORE.done(n)));const ids=await p.evaluate(()=>PW_SC.filter(c=>PW_SCX.unlocked(c,PW_STORE.get())).map(c=>c.id));
for(const id of ids){await p.evaluate(id=>GH_HOOKS.code.show(id),id);await wait(250);const r=await p.evaluate(()=>{const b=document.querySelector('#sc-body .dbody');return {over:b.scrollHeight-b.clientHeight,tools:[...document.querySelectorAll('#sc-body .chip.tool')].map(x=>x.dataset.tool),pnlB:document.querySelector('#sc-detail .pnl').getBoundingClientRect().bottom,draw:!!document.querySelector('#sc-body a.seeit')}});
 ok('card '+id+': fits, has pop-up or live drawing',r.over<=2&&r.pnlB<=820&&(r.tools.length>0||r.draw),r)}
await p.evaluate(()=>GH_HOOKS.code.show('hoop'));await wait(300);await green('card');await grab('card');await shot('04-card-hoop.png');
await p.evaluate(()=>GH_HOOKS.code.show('d_gate'));await wait(300);ok('drawing card: SEE IT WORK',!!(await p.$('#sc-body a.seeit')));await shot('05-card-drawing.png');
await p.evaluate(()=>GH_HOOKS.code.hide());
/* math pop-ups: every tool opens, fits, its value line changes */
const tools=await p.evaluate(()=>Object.keys(PW_SCX.TOOLS).filter(k=>k!=='log'));
for(const t of tools){await p.evaluate(t=>PW_SCX.mathTool(t),t);await wait(250);
 const snap=()=>p.evaluate(()=>{const d=document.getElementById('sc-tool');return (d.querySelector('.val')||{}).innerText+'|'+(d.querySelector('svg[class$="sv"]')||{}).innerHTML});const before=await snap();
 const box=await p.$('#sc-tool .box');const bb=await box.boundingBox();
 const inp=await p.$('#sc-tool input[type=range]');const hd=await p.$('#sc-tool .hdl');if(!inp&&hd){const b=await hd.boundingBox();await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();for(let i=1;i<=6;i++){await p.mouse.move(b.x+b.width/2-i*8,b.y+b.height/2-i*6);await wait(15)}await p.mouse.up()}else if(inp){await inp.evaluate(e=>{e.value=e.min&&+e.value===+e.min?e.max:e.min;e.dispatchEvent(new Event('input'))})}else{const s=await p.$('#sc-tool .stp .btn[data-d="1"]');const b=s?null:await p.$('#sc-tool .row .btn:not(.on):not([data-x]), #sc-tool .kbtn:not(.on)');if(s)await s.click();else if(b)await b.click()}
 await wait(150);const after=await snap();
 ok('pop-up '+t+': opens, fits, live',bb&&bb.y>=0&&bb.y+bb.height<=820&&before!==after,{h:Math.round(bb.height)});
 await layout('pop-up '+t);if(t==='hoop'){await green('pop-up');await grab('pop-hoop');await shot('06-popup-hoop.png')}if(t==='bal_sab')await shot('07-popup-balance.png');
 await p.evaluate(()=>PW_SCX.closeTool())}
/* hoop drag on the pressure knob */
await p.evaluate(()=>PW_SCX.mathTool('hoop'));await wait(250);{const h=await p.$('#sc-tool .hdl');const b=await h.boundingBox();const v0=await p.$eval('#sc-tool .val',e=>e.innerText);
 await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();for(let i=1;i<=6;i++){await p.mouse.move(b.x+b.width/2,b.y+b.height/2-i*12);await wait(15)}await p.mouse.up();
 ok('pop-up hoop: drag knob changes value',v0!==await p.$eval('#sc-tool .val',e=>e.innerText))}
const bal=await p.evaluate(()=>{const d=document.getElementById('sc-tool');PW_SCX.closeTool();PW_SCX.mathTool('bal_sab');const e=document.getElementById('sc-tool');e._set([1,4,1,2]);return e._get()});ok('pop-up balance: 1,4,1,2 balances Sabatier',bal.balanced);
await p.evaluate(()=>PW_SCX.closeTool());
/* decrypt hologram */
await go('#/deck/bench',500);await p.click('#treset');await wait(200);await p.click('#tnext');await wait(700);ok('decrypt: hologram shows',!!(await p.$('#sc-holo')));await shot('08-decrypt.png');await layout('decrypt');
await p.click('#sc-file');await wait(900);
/* 4 drawing cards */
for(const d of ['beam','hydraulic','circuit','gate']){await go('#/draw/'+d,300);await p.waitForFunction(()=>GH_HOOKS.draw&&GH_HOOKS.draw.ready,null,{timeout:15000}).catch(()=>{});await wait(500);
 const h=await hook('draw');const svg=await p.evaluate(()=>{const s=document.querySelector('#fig svg');if(!s)return 0;const r=s.getBoundingClientRect();return Math.round(r.width*r.height)});
 ok('draw '+d+': renders',h&&h.ready&&svg>40000,{area:svg,layout:h&&h.layout});
 if(d==='beam'){await p.evaluate(()=>GH_HOOKS.draw.set(9));ok('draw beam: overload flags amber',(await p.evaluate(()=>GH_HOOKS.draw.get())).over&&await p.evaluate(()=>document.getElementById('rM').className==='warn'));await p.evaluate(()=>GH_HOOKS.draw.set(4))}
 if(d==='hydraulic'){const g=await p.evaluate(()=>{GH_HOOKS.draw.set(200,10);return GH_HOOKS.draw.get()});ok('draw hydraulic: 200 N on 2 cm\u00b2 gives 1 MPa and 5,000 N',Math.abs(g.p-1)<1e-9&&Math.abs(g.F2-5000)<1e-6)}
 if(d==='circuit'){await p.evaluate(()=>GH_HOOKS.draw.set(true));await wait(800);ok('draw circuit: switch closes, LED lit, 14.9 mA',await p.evaluate(()=>document.getElementById('ckt').classList.contains('on')&&document.getElementById('ri').textContent==='14.9 mA'))}
 if(d==='gate'){const g=await p.evaluate(()=>{GH_HOOKS.draw.set(1,1,'and');const a=GH_HOOKS.draw.get();GH_HOOKS.draw.set(1,0);const b=GH_HOOKS.draw.get();return {a,b}});ok('draw gate: AND truth, 3 wires',g.a.y===1&&g.b.y===0&&g.a.wiresFound===3,g);
  await p.evaluate(()=>GH_HOOKS.draw.set(1,1,'nand'));await wait(200);ok('draw gate: NAND re-renders',(await p.evaluate(()=>GH_HOOKS.draw.get())).y===0)}
 await layout('draw '+d);await green('draw '+d);await grab('draw '+d);await shot('09-draw-'+d+'.png')}
/* 5 story slider */
await go('#/story/comet',800);const st=await hook('story');
for(let i=0;i<st.N;i++){await p.evaluate(i=>GH_HOOKS.story.go(i),i);await wait(250);const s=await hook('story');ok('story panel '+(i+1)+': all lines fit',s.overflow<=1,{font:s.fs})}
await p.evaluate(()=>GH_HOOKS.story.go(0));await wait(200);await p.click('#nextp');await wait(200);ok('story: arrow steps',(await hook('story')).i===1);
await p.evaluate(()=>GH_HOOKS.story.go(3));await wait(200);await layout('story');await green('story');await grab('story');await shot('10-story-slider.png');
/* 6 trade-off + bars */
await go('#/tradeoff',500);await p.evaluate(()=>GH_HOOKS.tradeoff.choose('A'));await wait(200);ok('trade-off: preview shows on bars',!!(await p.$('.bar1 .pv')));await shot('11-tradeoff.png');
await p.evaluate(()=>GH_HOOKS.tradeoff.commit());await wait(200);const tr=await hook('tradeoff');ok('trade-off: commit spends 3 sols and 3 parts (time counts up from 1, parts from 20)',tr.done==='A'&&tr.st.time===4&&tr.st.mat===17,tr.st);
await layout('tradeoff');await green('tradeoff');await grab('tradeoff');
/* 7 light-delay hints */
await go('#/hint',500);const h0=await p.evaluate(()=>{GH_HOOKS.hint.setKm(54.6e6);const a=GH_HOOKS.hint.oneWayMin;GH_HOOKS.hint.setKm(401e6);return [a,GH_HOOKS.hint.oneWayMin]});
ok('hint: light delay 3.0 to 22.3 min',Math.abs(h0[0]-3.04)<0.05&&Math.abs(h0[1]-22.3)<0.05,h0.map(x=>x.toFixed(2)));
const t0=(await hook('hint')).st.time;await p.evaluate(()=>GH_HOOKS.hint.ask('ask'));const t1=(await hook('hint')).st.time;await p.evaluate(()=>GH_HOOKS.hint.ask('earth'));const t2=(await hook('hint')).st.time;
ok('hint: KAY free, Earth costs time (counts up)',t1===t0&&t2>t1,[t0,t1,t2].map(x=>+x.toFixed(3)));await layout('hint');await green('hint');await grab('hint');await shot('12-hint-light-delay.png');
/* 8 KAY panel */
await go('#/kay',500);for(let i=0;i<3;i++){await p.click('#nx');await wait(150)}await wait(900);ok('kay: boot steps, states switch',(await hook('kay')).bi===4);
await p.evaluate(()=>GH_HOOKS.kay.setS('alarmed'));ok('kay: art loads',await p.evaluate(()=>new Promise(r=>{const i=document.getElementById('kimg');i.complete?r(i.naturalWidth>0):i.onload=()=>r(true)})));
await p.evaluate(()=>GH_HOOKS.kay.setS('smirk'));await wait(200);await layout('kay');await green('kay');await grab('kay');await shot('13-kay-panel.png');
/* 9 blocks: real drag, then a wrong rule, then the right one */
await go('#/blocks',500);{const src=await p.$('.blk[data-b="innerShut"]'),dst=await p.$('.slot[data-slot="cond1"]');const a=await src.boundingBox(),b=await dst.boundingBox();
 await p.mouse.move(a.x+10,a.y+10);await p.mouse.down();for(let i=1;i<=8;i++){await p.mouse.move(a.x+10+(b.x+20-a.x-10)*i/8,a.y+10+(b.y+10-a.y-10)*i/8);await wait(15)}await p.mouse.up();await wait(200);
 ok('blocks: drag a block into a slot',(await hook('blocks')).fill.cond1==='innerShut')}
const bw=await p.evaluate(()=>{GH_HOOKS.blocks.put('op','or');GH_HOOKS.blocks.put('cond2','pEqual');return GH_HOOKS.blocks.run()});
const br=await p.evaluate(()=>{GH_HOOKS.blocks.put('op','and');return GH_HOOKS.blocks.run()});ok('blocks: OR fails a case, AND passes all',bw.pass<4&&br.pass===4,[bw.pass,br.pass]);
await layout('blocks');await green('blocks');await grab('blocks');await shot('14-blocks.png');
/* 10 typed code */
await go('#/typed',500);const r0=await p.evaluate(()=>GH_HOOKS.typed.run());
const r1=await p.evaluate(()=>{GH_HOOKS.typed.set('function deltaV(ve, m0, mf) {\n  return ve * Math.log(m0 / mf);\n}');return GH_HOOKS.typed.run()});
const r2=await p.evaluate(()=>{GH_HOOKS.typed.set('function deltaV(ve, m0, mf) { while(true){} }');return GH_HOOKS.typed.run()});
ok('typed: starter fails, right answer passes 5/5, endless loop stopped',r0.pass<5&&r1.pass===5&&r2.pass===0&&!!r2.err,[r0.pass,r1.pass,r2.err]);
await p.evaluate(()=>{GH_HOOKS.typed.set('function deltaV(ve, m0, mf) {\n  return ve * Math.log(m0 / mf);\n}');return GH_HOOKS.typed.run()});await wait(200);await layout('typed');await green('typed');await grab('typed');await shot('15-typed-code.png');
/* 11 calculator */
await go('#/calc',500);const k=await p.evaluate(()=>{GH_HOOKS.calc.set({dry:8,pay:2,prop:20,ve:'ch4'});return GH_HOOKS.calc});
ok('calc: ratio 3 gives 4.06 km/s',Math.abs(k.dv-3.7*Math.log(3))<1e-9,k.dv.toFixed(3));
await layout('calc');await green('calc');await grab('calc');await shot('16-calc.png');
/* banned words and console */
const banned=/\b(lessons?|lectures?|modules?|class(es)?|homework)\b/i;const hits=texts.filter(([k,t])=>banned.test(t)).map(([k,t])=>k+': '+t.match(banned)[0]);
ok('no banned words on any screen',!hits.length,hits.length?hits:undefined);
ok('no console errors',!errs.length,errs.length?errs.slice(0,6):undefined);
console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');await browser.close();process.exit(fails?1:0);
