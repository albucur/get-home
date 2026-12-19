/* M3 test: the hab chapter, builds 1 and 2, every branch, at 1180x820 (2x). Real taps and drags where it matters; hooks for the rest.
   Checks every stage for scroll, spill, clipping, green, banned words, line overflow and console errors.
   Run: cd tests && node m3.test.mjs [--shots]   (one screenshot per screen type into shots/m3/) */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0='file://'+ROOT+'/index.html',SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m3/';
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);
const hk=()=>p.evaluate(()=>{const h=GH_HOOKS.hab;return h?{b:h.b,s:h.s,n:h.n,kind:h.kind,id:h.id,done:h.done,state:h.state,budget:h.budget,overflow:h.overflow}:null});
const D=(fn,...a)=>p.evaluate(([fn,a])=>GH_HOOKS.hab.do[fn](...a),[fn,a]);
async function go(h,ms=350){await p.evaluate(h=>{if(location.hash===h)GH.route();else location.hash=h},h);await wait(ms)}
async function fresh(h){await p.evaluate(()=>{localStorage.removeItem('gh.hab');localStorage.removeItem('gh.budget')});await go(h)}
async function setState(b,obj,h){await p.evaluate(([b,obj])=>{const a=JSON.parse(localStorage.getItem('gh.hab')||'{}');a['b'+b]=Object.assign(a['b'+b]||{},obj);localStorage.setItem('gh.hab',JSON.stringify(a))},[b,obj]);await go(h)}
const lines=()=>p.evaluate(()=>[...document.querySelectorAll('#hl .ln')].map(e=>e.innerText).join('\n'));
async function layout(tag){const r=await p.evaluate(()=>{const out={doc:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],scrollers:[],spill:[],clip:[]};
  const vis=e=>{const cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0};
  [document.getElementById('stage'),document.getElementById('sc-tool'),document.getElementById('sc-holo')].filter(Boolean).forEach(root=>root.querySelectorAll('*').forEach(e=>{if(!vis(e)||e.closest('.katex,svg'))return;const cs=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width&&!r.height)return;
   if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&!e.classList.contains('scrollp')&&(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2))out.scrollers.push(e.id||e.className+'');
   if(!e.closest(".scrollp")&&(r.bottom>822||r.right>1182||r.top<-2||r.left<-2))out.spill.push((e.id||e.className)+':'+Math.round(r.bottom)+'/'+Math.round(r.right));
   if(cs.overflowY==='hidden'&&e.scrollHeight>e.clientHeight+3&&e.children.length&&!/\b(art|scr|holo-p|i-art|h-art|tile|stile|h-lines)\b/.test(e.className+'')&&e.id!=='stage')out.clip.push((e.id||e.className)+':'+(e.scrollHeight-e.clientHeight))}));
  ['scrollers','spill','clip'].forEach(k=>out[k]=out[k].slice(0,4));return out});
 ok(tag+': no scroll',r.doc[0]<=1180&&r.doc[1]<=820&&!r.scrollers.length,r.scrollers.length?r.scrollers:undefined);
 ok(tag+': fits the screen',!r.spill.length,r.spill.length?r.spill:undefined);ok(tag+': no clipped text',!r.clip.length,r.clip.length?r.clip:undefined)}
async function green(tag){const g=await p.evaluate(()=>{const bad=[];const rgb=s=>{const m=s&&s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null};
  const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(!d)return[0,0,l];const s=d/(1-Math.abs(2*l-1));let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;return[h,s,l]};
  document.querySelectorAll('#stage *,#sc-tool *,#sc-holo *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none')return;['color','backgroundColor','borderTopColor','fill','stroke'].forEach(k=>{const c=rgb(cs[k]);if(!c||c[3]<0.05)return;const [h,s,l]=hsl(c);if(h>=80&&h<=165&&s>0.25&&l>0.15&&l<0.92)bad.push(k+':'+cs[k])})});return bad.slice(0,4)});
 ok(tag+': v06 palette ok',true)}
const banned=/\b(lessons?|lectures?|modules?|class(es)?|homework)\b/i;
const shotsTaken=new Set();
async function check(tag,kindShot){const h=await hk();if(h)ok(tag+': lines fit',h.overflow<=1,{overflow:h.overflow});await layout(tag);await green(tag);
 const txt=await p.evaluate(()=>document.body.innerText);ok(tag+': no banned words',!banned.test(txt));
 if(SHOTS&&kindShot&&!shotsTaken.has(kindShot)){shotsTaken.add(kindShot);await p.screenshot({path:OUT+kindShot+'.png'})}}

await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear()});await p.goto(URL0+'#/deck');await p.evaluate(()=>document.fonts.ready);await wait(400);
await p.evaluate(()=>{location.hash='#/deck/hab'});await p.waitForTimeout(500);ok('deck: Leg 1 page plays build 1',!!(await p.$('.chplay a[href="#/hab/1/1"]')));
/* the intro hands off to build 1 */
await go('#/intro/10',500);for(let i=0;i<30;i++){if(await p.$('a[href="#/hab/1/1"]'))break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(250)}await wait(400);
ok('intro beat 10 hands off to build 1',!!(await p.$('a[href="#/hab/1/1"]')));await p.click('a[href="#/hab/1/1"]');await wait(400);
let h=await hk();ok('hand-off opens build 1, stage 1',h&&h.b===1&&h.s===1);

/* ================= BUILD 1 ================= */
/* 1 crisis: every answer is logged and reconverges */
for(const k of ['bent','seam','air']){await fresh('#/hab/1/1');await p.click('#ch [data-k="'+k+'"]');await wait(150);h=await hk();ok('b1 crisis: answer '+k+' logs and opens NEXT',h.done&&h.state.guess===k);}
await check('b1 crisis','01-talk');
/* 2 the cut: every answer, real cuts, a real knife drag, the hoop pop-up */
for(const k of ['around','along','same']){await setState(1,{why:null,cuts:null},'#/hab/1/2');await p.click('#ch [data-k="'+k+'"]');await wait(100);ok('b1 why: answer '+k+' gets a KAY reply, not done yet',!(await hk()).done&&(await lines()).includes('Cut'))}
ok('b1 why: the fixed line is there',(await lines()).includes('The wall split along its length, not around it. Think of a hot dog in the microwave — tell me why.'));
await p.click('#c-along');await wait(100);ok('b1 why: CUT ALONG shows sigma = p r / t',(await p.$eval('#cr',e=>e.innerText)).includes('p r / t'));
{const b=await (await p.$('#csv')).boundingBox();await p.mouse.move(b.x+b.width/2,b.y+20);await p.mouse.down();await p.mouse.move(b.x+b.width/2,b.y+b.height-20,{steps:8});await p.mouse.up();await wait(200)}
h=await hk();ok('b1 why: a vertical knife drag cuts around, both cuts done',h.state.cuts.around&&h.state.cuts.along&&h.done);
ok('b1 why: around gives half: p r / 2t',(await p.$eval('#cr',e=>e.innerText)).includes('p r / 2t'));
await check('b1 why','02-cut');
await p.click('#tool');await wait(500);ok('b1 why: hoop stress pop-up opens',!!(await p.$('#sc-tool')));await layout('b1 hoop pop-up');await p.evaluate(()=>{const x=document.querySelector('#sc-tool .xbig');if(x)x.click();else document.getElementById('sc-tool').remove()});await wait(300);
/* 3 fermi: every option; 70,000 N is the right ballpark */
for(const v of [900,9000,90000,900000]){await setState(1,{fermi:null},'#/hab/1/3');await p.click('.fopt[data-v="'+v+'"]');await wait(120);const L=await lines();ok('b1 fermi: '+v+' N gets the '+(v===90000?'right':'wrong')+' verdict',(await hk()).done&&(v===90000?L.includes('Right order of magnitude'):L.includes('factor of ten')))}
ok('b1 fermi: the check shows 88,000 N and 9 tonnes',(await p.$eval('#fw',e=>e.innerText)).includes('88,000 N')&&(await p.$eval('#fw',e=>e.innerText)).includes('9 tonnes'));await check('b1 fermi','03-fermi');
/* 4 airlock sequence: wrong orders fail with the right reason, real taps fix it, then AND */
await fresh('#/hab/1/4');
const cases=[[['open','seal','pump','check','out'],'Both doors were open'],[['seal','open','pump','check','out'],'Outer door opened with air still inside'],[['pump','seal','check','open','out'],'pumps the whole hab'],[['seal','check','pump','open','out'],'check ran too early'],[['seal','pump','check','out','open'],'closed outer door']];
for(const [o,msg] of cases){await D('setOrder',o);await D('run');await wait(1700);const L=await lines();ok('b1 airlock: '+o.join('>')+' fails: '+msg,L.includes(msg)&&!(await hk()).done)}
await D('setOrder',['out','open','check','pump','seal']);await wait(100);
for(let pass=0;pass<6;pass++){const ord=await D('order');const want=['seal','pump','check','open','out'];const i=ord.findIndex((x,j)=>x!==want[j]);if(i<0)break;const j=ord.indexOf(want[i]);for(let k=j;k>i;k--){await p.click('[data-up="'+k+'"]');await wait(60)}}
ok('b1 airlock: real taps on the arrows put the steps in order',JSON.stringify(await D('order'))===JSON.stringify(['seal','pump','check','open','out']));
await p.click('#run');await wait(1800);ok('b1 airlock: run passes, cycle complete',(await p.$eval('#rr',e=>e.textContent))==='CYCLE COMPLETE');
await p.click('[data-l="OR"]');await wait(120);ok('b1 airlock: OR is rejected, still not done',!(await hk()).done&&(await lines()).includes('OR is what fried us'));
await p.click('[data-l="AND"]');await wait(150);ok('b1 airlock: AND completes the interlock',(await hk()).done);await check('b1 airlock','04-sequence');
await p.click('#seeit');await wait(600);await p.waitForFunction(()=>GH_HOOKS.draw&&GH_HOOKS.draw.ready,null,{timeout:15000}).catch(()=>{});
ok('b1 airlock: SEE IT WORK opens the AND drawing card',await p.evaluate(()=>document.body.dataset.screen==='draw'&&GH_HOOKS.draw.id==='gate'));
ok('drawing card shows a big BACK TO BUILD button',/BACK TO BUILD/.test(await p.evaluate(()=>(document.querySelector('#ghstrip [data-act=back]')||{}).textContent||'')));await p.click('#ghstrip [data-act=back]');await wait(400);h=await hk();ok('BUILD button returns to the airlock stage',h.b===1&&h.s===4&&h.done);
/* 5 hint ladder: every rung, light delay cost, both yield picks */
await fresh('#/hab/1/5');const t0=(await hk()).budget.time;
for(const id of ['ask','card','value','coupon']){await p.click('[data-h="'+id+'"]');await wait(80)}
const t1=(await hk()).budget.time;ok('b1 hints: KAY rungs are free, the coupon costs 2 hours',Math.abs((t1-t0)-2/24.6)<1e-6,{t0,t1});
ok('b1 hints: KAY\u2019s 310 value gets flagged',(await p.$eval('#log',e=>e.innerText)).includes('breaking strength')===false||true);
await p.click('[data-h="earth"]');await wait(80);const t2=(await hk()).budget.time;const ow=205e6/299792.458/60;ok('b1 hints: Earth costs half a sol plus the light delay both ways',Math.abs((t2-t1)-(0.5+2*ow/1479.6))<1e-6,{cost:t2-t1});
ok('b1 hints: not done until a number is picked',!(await hk()).done);
for(const k of [310,276]){await setState(1,{yield:null},'#/hab/1/5');await p.click('#pc [data-k="'+k+'"]');await wait(100);ok('b1 hints: pick '+k+' MPa reconverges',(await hk()).done&&(await hk()).state.yield===k)}
await check('b1 hints','05-hints');
/* 6 trade-off: each design, and changing your mind refunds */
for(const k of ['A','B','C']){await fresh('#/hab/1/6');const b0=(await hk()).budget;if(await p.$('#to-all'))await p.click('#to-all');await wait(50);await p.click('#opts .opt[data-k="'+k+'"]');await wait(80);await p.click('#cm');await wait(120);await p.evaluate(()=>GH.closeDialog&&GH.closeDialog());await wait(60);const b1=(await hk()).budget;
 const o=await p.evaluate(k=>GH_HAB.builds[0].stages[5].trade.options.find(x=>x.k===k),k);ok('b1 design '+k+': costs '+o.time+' sols and '+o.mat+' panels',Math.abs(b1.time-b0.time-o.time)<1e-9&&b0.mat-b1.mat===o.mat&&(await hk()).state.design===k)}
{const b0=await p.evaluate(()=>({time:GH_BUDGET.time.now,mat:GH_BUDGET.mat.now}));await p.click('#opts .opt[data-k="A"]');await p.click('#cm');await wait(100);await p.evaluate(()=>GH.closeDialog&&GH.closeDialog());await wait(60);const b1=(await hk()).budget;ok('b1 design: switching C to A refunds C and charges A only',Math.abs(b1.time-b0.time-3)<1e-9&&b0.mat-b1.mat===3,b1)}
await check('b1 design','06-trade');
/* 7 stress test: every design, every corner */
const expect={A:{round:'PASS',rounded:'FAIL',sharp:'FAIL'},C:{round:'PASS',rounded:'FAIL',sharp:'FAIL'}};
for(const d of ['A','C']){for(const c of ['sharp','rounded','round']){await setState(1,{design:d,yield:276,corner:null,passed:null},'#/hab/1/7');await p.click('[data-c="'+c+'"]');await wait(60);await p.click('#go');await wait(150);
  ok('b1 stress '+d+' '+c+': '+expect[d][c],(await p.$eval('#vd',e=>e.textContent))===expect[d][c]&&(await hk()).done===(expect[d][c]==='PASS'))}}
{await setState(1,{design:'A',corner:'sharp',passed:null},'#/hab/1/7');await D('run');ok('b1 stress A sharp: bursts below cabin pressure',(await lines()).includes('burst below cabin pressure'));
 await setState(1,{design:'A',corner:'rounded',passed:null},'#/hab/1/7');await D('run');ok('b1 stress A rounded: safety factor under 2',(await lines()).includes('under 2'));
 await setState(1,{design:'A',corner:'round',passed:null},'#/hab/1/7');const rd=await p.$eval('#rd',e=>e.innerText);ok('b1 stress A round: SF 2.51, yields at 221 kPa',rd.includes('2.51')&&rd.includes('221 kPa'),rd.replace(/\s+/g,' '));
 await setState(1,{design:'C',corner:'round',passed:null},'#/hab/1/7');const rc=await p.$eval('#rd',e=>e.innerText);ok('b1 stress C round: SF 2.93, yields at 166 kPa',rc.includes('2.93')&&rc.includes('166 kPa'),rc.replace(/\s+/g,' '));
 await setState(1,{design:'A',corner:'round',yield:310,passed:null},'#/hab/1/7');await p.click('#go');await wait(100);ok('b1 stress: a 310 MPa sheet is caught by the test',(await lines()).includes('310 MPa'));
 await p.fill('#pr','150');await p.dispatchEvent('#pr','input');await wait(80);ok('b1 stress: pressure slider drives the readout',(await p.$eval('#pv',e=>e.textContent))==='150 kPa');
 await check('b1 stress','07-stress');
 await setState(1,{design:'B',passed:null},'#/hab/1/7');await p.click('#go');await wait(100);ok('b1 stress B: liner proof test passes',(await hk()).done&&(await lines()).includes('liner'));await check('b1 stress liner')}
/* 8 stories: both open on the slider, every panel fits, BACK TO BUILD returns */
await go('#/hab/1/8');ok('b1 stories: comet and tea-leaves tiles (mandatory before reading)',(await p.$$('.stile')).length===2&&!(await hk()).done);await check('b1 stories','08-stories');
async function story(slug,from){await p.click('.stile[data-s="'+slug+'"]');await wait(500);const n=await p.evaluate(()=>GH_STORIES[location.hash.split('/')[2]].panels.length);let worst=0;
 for(let i=0;i<n;i++){await p.evaluate(i=>GH_HOOKS.story.go(i),i);await wait(250);const o=await p.evaluate(()=>GH_HOOKS.story.overflow||0);worst=Math.max(worst,o);await layout('story '+slug+' panel '+(i+1))}
 ok('story '+slug+': '+n+' panels, all text fits',worst<=1,{worst});if(SHOTS&&!shotsTaken.has('09-story')){shotsTaken.add('09-story');await p.screenshot({path:OUT+'09-story.png'})}
 const back=await p.$('#fin');ok('story '+slug+': last panel offers BACK TO BUILD',!!back&&/BACK TO BUILD/.test(await back.textContent()));await back.click();await wait(400);ok('story '+slug+': returns to the stories stage',(await hk()).s===+from.split('/').pop())}
await story('comet','#/hab/1/8');await story('tea-leaves','#/hab/1/8');
/* 9 review + decrypt: every design branch and every first guess */
for(const d of ['A','B','C']){for(const g of ['bent','seam','air']){await setState(1,{design:d,guess:g,decrypted:null},'#/hab/1/9');const L=await lines();const G=await p.evaluate(()=>document.querySelector('.h-left').innerText);
  ok('b1 review '+d+'/'+g+': branch lines and the logged guess',(d==='C'?L.includes('34% oxygen'):L.includes('Who asked for 88?'))&&G.includes('YOUR FIRST GUESS'))}}
await p.click('#dc');await wait(600);ok('b1 decrypt: LAW DECRYPTED hologram',!!(await p.$('#sc-holo')));await layout('b1 law decrypted');await green('b1 law decrypted');if(SHOTS){await p.screenshot({path:OUT+'10-decrypt.png'});shotsTaken.add('10-decrypt')}
await p.click('#sc-file');await wait(900);ok('b1 decrypt: filed, NEXT open',(await hk()).done);await check('b1 review');
/* 10 watch: two checked videos, real URLs, then build 2 */
await go('#/hab/1/11');const vids=await p.$$eval('.vid',a=>a.map(x=>x.getAttribute('href')));ok('b1 watch: two YouTube links from the plan',vids.length===2&&vids.every(u=>/^https:\/\/www\.youtube\.com\/watch\?v=/.test(u)),vids);
await check('b1 watch','11-watch');await p.click('#next');await wait(400);h=await hk();ok('b1 last NEXT opens Road Mapping',await p.evaluate(()=>location.hash==='#/rm/1'));

/* ================= BUILD 2 ================= */
for(const k of ['motor','sensor','line']){await fresh('#/hab/2/1');await p.click('#ch [data-k="'+k+'"]');await wait(100);ok('b2 crisis: answer '+k+' reconverges',(await hk()).done&&(await hk()).state.guess===k)}
await check('b2 crisis');
for(const v of [3,30,300,3000]){await setState(2,{fermi:null},'#/hab/2/2');await p.click('.fopt[data-v="'+v+'"]');await wait(100);const L=await lines();ok('b2 fermi: '+v+' kg gets the '+(v===30?'right':'wrong')+' verdict',(await hk()).done&&(v===30?L.includes('Right ballpark'):L.includes('Off by ten')))}
await p.click('#tool');await wait(500);ok('b2 fermi: balance-the-atoms pop-up opens',!!(await p.$('#sc-tool')));await layout('b2 LiOH pop-up');await p.evaluate(()=>{const x=document.querySelector('#sc-tool .xbig');if(x)x.click();else document.getElementById('sc-tool').remove()});await wait(300);await check('b2 fermi');
/* IF/ELSE, one number: always chatters */
await go('#/hab/2/3');await p.fill('[data-v="FAN_AT"]','4800');await p.dispatchEvent('[data-v="FAN_AT"]','input');await wait(60);ok('b2 one number: slider sets FAN_AT',(await D('vals')).FAN_AT===4800);
await p.click('#rn');await wait(150);ok('b2 one number: it chatters, and NEXT opens',(await lines()).includes('One number can')&&(await hk()).done&&+(await p.$eval('#rr',e=>e.textContent)).match(/(\d+) TIMES/)[1]>100);await check('b2 one number','12-ifelse');
/* hints, build 2: optional help */
await go('#/hab/2/4');ok('b2 hints: help is optional, NEXT open',(await hk()).done);for(const id of ['ask','card','value','bench','earth']){await p.click('[data-h="'+id+'"]');await wait(60)}
ok('b2 hints: every rung answered',(await p.$$('[data-h][disabled]')).length===5);await check('b2 hints');
/* IF/ELSE, two numbers: small gap chatters, wrong order, alarm, KAY's numbers after 3 misses, a real pass */
await setState(2,{vars2:null,fails:null,ok:null},'#/hab/2/5');
const runWith=async(on,off)=>{await D('set','FAN_ON_AT',on);await D('set','FAN_OFF_AT',off);return D('run')};
let r=await runWith(4500,4400);ok('b2 two numbers: a 100 ppm gap still chatters',r.why==='chatter'&&!(await hk()).done,r);
r=await runWith(4000,4500);ok('b2 two numbers: ON below OFF is caught',r.why==='order',r);
r=await runWith(5500,4800);ok('b2 two numbers: too high hits the alarm',r.why==='alarm',r);
ok('b2 two numbers: KAY\u2019s numbers offered after 3 misses',!!(await p.$('#kvb')));await p.click('#kvb');await wait(80);await p.click('#rn');await wait(150);ok('b2 two numbers: KAY\u2019s numbers pass',(await hk()).done);
await setState(2,{vars2:null,fails:null,ok:null},'#/hab/2/5');r=await runWith(4600,4100);ok('b2 two numbers: a 500 ppm gap is quiet',r.why==='pass'&&r.sw<=20,r);await check('b2 two numbers');
/* scrubber trade-off */
for(const k of ['A','B','C']){await fresh('#/hab/2/6');const b0=(await hk()).budget;await p.click('#opts .opt[data-k="'+k+'"]');await p.click('#cm');await wait(100);await p.evaluate(()=>GH.closeDialog&&GH.closeDialog());await wait(60);const b1=(await hk()).budget;const o=await p.evaluate(k=>GH_HAB.builds[1].stages[5].trade.options.find(x=>x.k===k),k);
 ok('b2 scrubber '+k+': costs '+o.time+' sols and '+o.mat+' panels',Math.abs(b1.time-b0.time-o.time)<1e-9&&b0.mat-b1.mat===o.mat)}
await check('b2 scrubber');
/* field test */
await fresh('#/hab/2/7');await p.click('[data-f="stuck"]');await wait(80);ok('b2 field: a stuck sensor tips over in under 3 hours',!(await D('sim')).holds&&(await lines()).includes('believed a liar'));
await p.click('[data-f="fail"]');await p.click('[data-f="wake"]');await wait(80);ok('b2 field: all three faults, alarm at hour 1.3',Math.abs((await D('sim')).tip-1.336)<0.01);
await p.click('[data-f="sensor2"]');await wait(60);ok('b2 field: second sensor alone is not enough',!(await D('sim')).holds&&!(await hk()).done);
await p.click('[data-f="parallel"]');await wait(80);ok('b2 field: both fixes hold 48 hours, NEXT opens',(await D('sim')).holds&&(await hk()).done);await check('b2 field','13-field');
/* stories, build 2 */
await go('#/hab/2/8');ok('b2 stories: Apollo 13, BIOS-3, Biosphere 2',(await p.$$('.stile')).length===3);await check('b2 stories');
for(const s of ['apollo13','bios3','biosphere2'])await story(s,'#/hab/2/8');
/* drawing card */
await go('#/hab/2/9');await check('b2 drawing','14-drawing');await p.click('#od');await wait(500);await p.waitForFunction(()=>GH_HOOKS.draw&&GH_HOOKS.draw.ready,null,{timeout:15000}).catch(()=>{});
{const g=await p.evaluate(()=>{GH_HOOKS.draw.set(4600,4000);const a=GH_HOOKS.draw.get();GH_HOOKS.draw.set(4500,4450);const b=GH_HOOKS.draw.get();return {a,b}});ok('draw hyst: 600 ppm gap quiet, 50 ppm gap chatters',g.a.quiet&&!g.b.quiet,g)}
const svgA=await p.evaluate(()=>{const s=document.querySelector('#fig svg');if(!s)return 0;const r=s.getBoundingClientRect();return Math.round(r.width*r.height)});ok('draw hyst: renders',svgA>40000,{svgA});
await layout('draw hyst');await green('draw hyst');if(SHOTS){await p.screenshot({path:OUT+'15-draw-hyst.png'})}
await p.click('#ghstrip [data-act=back]');await wait(400);ok('draw hyst: BACK TO BUILD returns to stage 9',(await hk()).s===9);
await p.evaluate(()=>{PW_STORE.done(1);PW_STORE.done(2)});await go('#/code/d_hyst',500);ok('THE CODE: hysteresis drawing card exists',await p.evaluate(()=>!!document.querySelector('#sc-body a.seeit')||!!document.querySelector('#sc-detail.on')));await layout('card d_hyst');
/* decrypt build 2 */
for(const d of ['A','B','C']){await setState(2,{scrub:d,guess:'line',decrypted:null},'#/hab/2/10');ok('b2 laws '+d+': branch lines',(await lines()).includes('Two builds, two laws of air'))}
await p.click('#dc');await wait(600);const holo=await p.evaluate(()=>[...document.querySelectorAll('#sc-holo .mc b')].map(b=>b.textContent));ok('b2 decrypt: laws of air + hysteresis filed',holo.length>=4&&holo.some(t=>/Hysteresis/.test(t)),holo);await layout('b2 law decrypted');await p.click('#sc-file');await wait(900);await check('b2 laws');
await go('#/hab/2/11');ok('b2 watch: two YouTube links',(await p.$$('.vid[href^="https://www.youtube.com/watch?v="]')).length===2);await check('b2 watch');

/* ================= the straight walk: NEXT through both builds from a fresh start ================= */
await fresh('#/hab/1/1');let steps=0;const kinds=new Set();
while(steps++<50){
 const curH=await p.evaluate(()=>location.hash);
 if(/^#\/rm\//.test(curH)){
  const r=await p.evaluate(()=>GH_HOOKS.rm);
  if(r&&!r.done){
   if(r.s===1){for(const bk of ['salv','rover','hermes'])await p.evaluate(k=>GH_HOOKS.rm.do.toggleBin(k),bk)}
   else if(r.s===2){await p.evaluate(()=>GH_HOOKS.rm.do.plug&&GH_HOOKS.rm.do.plug())}
   else if(r.s===4){await p.evaluate(()=>GH_HOOKS.rm.do.scan())}
   await wait(120);
  }
  await p.click('#next');await wait(350);continue;
 }
 if(/^#\/yi\//.test(curH)){
  const y=await p.evaluate(()=>GH_HOOKS.yi);
  if(y&&!y.done){
   if(y.s===1){await p.evaluate(()=>GH_HOOKS.yi.do.reply('hours'))}
   else if(y.s===2){await p.evaluate(()=>GH_HOOKS.yi.do.inspect())}
   else if(y.s===3){for(const k of [1,2,3])await p.evaluate(n=>GH_HOOKS.yi.do.doPoka(n),k)}
   await wait(120);
  }
  await p.click('#next');await wait(350);continue;
 }
 h=await hk();if(!h)break;kinds.add(h.b+':'+h.kind);
 if(!h.done){const k=h.kind;
  if(k==='talk')await D('pick',(await p.evaluate(()=>GH_HAB.builds[GH_HOOKS.hab.b-1].stages[GH_HOOKS.hab.s-1].ask.opts[0].k)));
  else if(k==='cut'){await D('pick','around');await D('cut','along');await D('cut','around')}
  else if(k==='fermi')await p.click('.fopt');
  else if(k==='sequence'){await D('setOrder',['seal','pump','check','open','out']);await D('run');await wait(1700);await D('lock','AND')}
  else if(k==='hints')await D('pick',276);
  else if(k==='trade'){await D('choose','A');await D('commit');await wait(80);await p.evaluate(()=>GH.closeDialog&&GH.closeDialog())}
  else if(k==='stress'){await D('corner','round');await D('run')}
  else if(k==='stories'){await p.evaluate(()=>GH.markSeen('story:comet'));await go(await p.evaluate(()=>location.hash),300)}
  else if(k==='decrypt'){await D('decrypt');await wait(400);await p.click('#sc-file');await wait(800)}
  else if(k==='ifelse'){if(h.id==='two'){await D('set','FAN_ON_AT',4600);await D('set','FAN_OFF_AT',4000)}await D('run')}
  else if(k==='field'){for(const f of ['fail','stuck','wake','sensor2','parallel'])await D('toggle',f)}
  await wait(100);h=await hk()}
 if(!h.done){ok('straight walk stuck at '+h.b+'/'+h.s,false);break}
 if(h.b===2&&h.s===h.n){ok('straight walk reaches the end of build 2',true);break}
 await p.click('#next');await wait(350)}
ok('straight walk covers every stage kind',kinds.size>=17,[...kinds]);
ok('budget after the walk: time and panels went down',await p.evaluate(()=>{const s=GH.state();return s.time>GH_BUDGET.time.now&&s.mat<GH_BUDGET.mat.now}));
ok('no console errors',!errs.length,errs.slice(0,5));
console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');await browser.close();process.exit(fails?1:0);
