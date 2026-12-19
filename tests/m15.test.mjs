/* M15 test: Get Home v07a verification + 4 crisp screenshots into /workspace/get-home/v07-verify/ */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html');
const OUT='/workspace/get-home/v07-verify/';
fs.mkdirSync(OUT,{recursive:true});

const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();
const errs=[];
p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});

const R=[];let fails=0;
const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);
const go=async(h,ms=600)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const noScroll=async tag=>{const r=await p.evaluate(()=>({dw:document.documentElement.scrollWidth,dh:document.documentElement.scrollHeight}));ok(tag+': no page scroll',r.dw<=1180&&r.dh<=820,r)};

await p.goto(URL0);
await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});
await p.goto(URL0+'#/title');
await p.evaluate(()=>document.fonts.ready);
await wait(400);

/* 1. Version label */
const ver=await p.evaluate(()=>(document.querySelector('.ver')||{}).textContent||'');
ok('version is BUILD 0.10.0 · v10.0',/^BUILD 0\.10\.0 · v10\.0/.test(ver),ver);

/* 2. Main Deck: 6 drawers including RISK CARDS + hidden-when-inactive WARNING/CAUTION/MSG lamps */
await p.evaluate(()=>{
  GH.addRisk({id:'R-01A',title:'Fewer panels left for fuel tanks',detail:'Option A spent 3 structural panels.',due:'Build 9–12',mitigation:'Salvage spares on rover run',cost:'3 parts, +3 sols',state:'OPEN'});
});
await go('#/deck/hab',600);
const deckInfo=await p.evaluate(()=>{
  const drawers=[...document.querySelectorAll('.libbar .drawer')].map(d=>({k:d.dataset.drawer,txt:d.innerText.trim()}));
  const subOk=[...document.querySelectorAll('.libbar .drawer small')].every(e=>e.scrollWidth<=e.clientWidth+1);
  const lamps=['#lamp-warn','#lamp-caut','#lamp-msg'].map(sel=>{const el=document.querySelector(sel);return {sel,txt:el?el.textContent.trim():'',disp:el?getComputedStyle(el).display:''}});
  return {drawers,subOk,lamps};
});
ok('Main Deck: 6 drawers ending with RISK CARDS',deckInfo.drawers.length===6&&deckInfo.drawers[5].k==='risks',deckInfo.drawers.map(d=>d.k));
ok('Main Deck: all 6 drawer subtitles fit without clipping',deckInfo.subOk);
ok('top bar: full WARNING / CAUTION / MSG labels and all 3 hidden (display:none) when inactive',
  deckInfo.lamps[0].txt==='WARNING'&&deckInfo.lamps[1].txt==='CAUTION'&&deckInfo.lamps[2].txt==='MSG'&&deckInfo.lamps.every(l=>l.disp==='none'),deckInfo.lamps);
await noScroll('main deck 6 drawers');
await p.screenshot({path:OUT+'01-main-deck-6-drawers.png'});

/* 3. RISK CARDS drawer screen (#/risks) + fields */
await p.click('.drawer[data-drawer="risks"]');await wait(500);
const rkInfo=await p.evaluate(()=>{
  const c=document.querySelector('.rcard.open[data-risk="R-01A"]');
  const pEl=c&&c.querySelector('p');
  return {hasCard:!!c,txt:c?c.innerText:'',fontSize:pEl?parseFloat(getComputedStyle(pEl).fontSize):0};
});
ok('RISK CARDS screen: shows explicit RISK CARD header + COST and hides COMES DUE IN / future mitigation spoilers on OPEN cards',rkInfo.hasCard&&/RISK CARD/.test(rkInfo.txt)&&/COST/.test(rkInfo.txt)&&!/COMES DUE IN/.test(rkInfo.txt)&&!/MITIGATION/.test(rkInfo.txt),rkInfo.txt);
ok('Risk Card body font >= 19px',rkInfo.fontSize>=19,rkInfo.fontSize);
await noScroll('risks drawer');

/* 4. Intro Beat 2: pure SFX cue on screen, omitted from GH_VOICE; Mom lights white MSG lamp */
await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1');localStorage.setItem('gh.auto','0')});
await go('#/intro/2',500);
const b2Info=await p.evaluate(()=>({
  screenHasSfx:/muffled alarm/i.test(document.body.innerText),
  voiceHasB200:!!(window.GH_VOICE&&GH_VOICE.clips&&GH_VOICE.clips.b2_00)
}));
ok('Intro beat 2: SFX cue visible on screen, omitted from TTS voice manifest',b2Info.screenHasSfx&&!b2Info.voiceHasB200,b2Info);
await p.evaluate(()=>GH_HOOKS.intro.next());await wait(80);
await p.evaluate(()=>GH_HOOKS.intro.act());await wait(250);
for(let i=0;i<3;i++){await p.evaluate(()=>GH_HOOKS.intro.next());await wait(80)}
const momLamp=await p.evaluate(()=>{const l=document.querySelector('#lamp-msg');return {disp:getComputedStyle(l).display,txt:l.textContent.trim()}});
ok('Intro beat 2: Mom line shows white MSG lamp',(momLamp.disp==='inline-flex'||momLamp.disp==='flex')&&/MSG/.test(momLamp.txt)&&/MOM/.test(momLamp.txt),momLamp);

/* 5. Intro Beat 5: t_kay_meet_v3.jpg (fixed sleeve) + .nextact thin orange contour on reply chips */
await go('#/intro/5',500);
await p.evaluate(()=>GH_HOOKS.intro.next());await wait(120);
await p.evaluate(()=>GH_HOOKS.intro.next());await wait(200);
const b5Info=await p.evaluate(()=>{
  const img=document.querySelector('#art img');
  const chips=[...document.querySelectorAll('#chips .chipbtn.nextact')];
  return {src:img?img.getAttribute('src'):'',loaded:!!(img&&img.complete&&img.naturalWidth>0),nextActChips:chips.length};
});
ok('Intro beat 5: t_kay_meet_v3 loaded + reply chips have .nextact orange contour',b5Info.loaded&&/t_kay_meet_v3.jpg/.test(b5Info.src)&&b5Info.nextActChips===2,b5Info);
await noScroll('intro beat 5');
await p.screenshot({path:OUT+'04-intro-kay-meet-fixed.png'});

/* 6. Intro Beat 9: .nextact on KAY holo button + Time counts UP + Parts = 20 */
await go('#/intro/9',500);
await p.evaluate(()=>GH_HOOKS.intro.next());await wait(100);
await p.evaluate(()=>GH_HOOKS.intro.next());await wait(100);
await p.evaluate(()=>GH_HOOKS.intro.act());await wait(150);
const b9Info=await p.evaluate(()=>({
  kayNextAct:!!document.querySelector('#kayb.nextact'),
  timeLabel:document.querySelector('[data-bar="time"] .hd span')?.textContent||'',
  matText:document.querySelector('[data-bar="mat"] .hd b')?.textContent||''
}));
ok('Intro beat 9: #kayb gets .nextact when waiting for holo tap, time=SOLS ELAPSED, parts=20',b9Info.kayNextAct&&/SOLS ELAPSED/.test(b9Info.timeLabel)&&/20/.test(b9Info.matText),b9Info);

/* 7. Build 1 Math Tool (TOOLS.hoop): horizontal dashed cut line on SIDE VIEW + unit chips + LAW CARD button */
await go('#/hab/1/2',500);
await p.evaluate(()=>PW_SCX.mathTool('hoop'));await wait(400);
const hoopInfo=await p.evaluate(()=>{
  const c1=document.querySelector('#sc-tool .cutA');const c2=document.querySelector('#sc-tool .cutA2');
  const units=[...document.querySelectorAll('#sc-tool .hoop-units button.unit')].map(b=>b.dataset.unit);
  const lawBtn=document.querySelector('#sc-tool .lawbtn');
  return {noCutAOnEnd:!c1,hasCutA2:!!c2,opAlong:c2?getComputedStyle(c2).opacity:'',units,hasLawBtn:!!lawBtn};
});
ok('Math Tool (hoop): side-view horizontal dashed cut line visible on CUT ALONG + unit chips + LAW CARD button',
  hoopInfo.noCutAOnEnd&&hoopInfo.hasCutA2&&hoopInfo.opAlong==='1'&&hoopInfo.units.length>=4&&hoopInfo.hasLawBtn,hoopInfo);
await p.screenshot({path:OUT+'03-math-tool-hoop-cutline.png'});
await p.click('#sc-tool .lawbtn');await wait(350);
const lawFont=await p.evaluate(()=>{const el=document.querySelector('#sc-detail .dbody p');return el?parseFloat(getComputedStyle(el).fontSize):0});
ok('Law Card pop-up opens from Math Tool and body font >= 19px',lawFont>=19,lawFont);
await p.keyboard.press('Escape');await wait(200);

/* 8. Build 1 Trade-off: Option A = +3 sols, switching A -> B clears R-01A, Trade-off text >= 19px */
await p.evaluate(()=>{localStorage.removeItem('gh.hab');localStorage.removeItem('gh.budget');localStorage.removeItem('gh.risks')});
await go('#/hab/1/6',500);
const toFont=await p.evaluate(()=>{const el=document.querySelector('#opts .opt p');return el?parseFloat(getComputedStyle(el).fontSize):0});
ok('Trade-off description font >= 19px',toFont>=19,toFont);
await p.click('#to-all');await wait(120);
await p.click('#opts .opt[data-k="A"]');await wait(80);await p.click('#cm');await wait(150);
const afterA=await p.evaluate(()=>({b:GH.state(),r:GH.risks().map(x=>x.id)}));
await p.evaluate(()=>GH.closeDialog&&GH.closeDialog());await wait(80);
await p.click('#opts .opt[data-k="B"]');await wait(80);await p.click('#cm');await wait(150);
const afterB=await p.evaluate(()=>({b:GH.state(),r:GH.risks().map(x=>x.id)}));
await p.evaluate(()=>GH.closeDialog&&GH.closeDialog());await wait(80);
ok('Build 1 trade-off: Option A adds +3 sols & spends 3 parts; switching A->B clears R-01A and logs R-01B',
  afterA.b.time===4&&afterA.b.mat===17&&afterA.r.join(',')==='R-01A'&&afterB.b.time===5&&afterB.b.mat===20&&afterB.r.join(',')==='R-01B',{afterA,afterB});

/* 9. Build 1 Finish: "Sealed. Nothing gets out now." */
await go('#/hab/1/7',500);
await p.click('#go');await wait(250);
ok('Build 1 stress finish: includes "All systems nominal." and "Sealed. Nothing gets out now."',
  await p.evaluate(()=>/All systems nominal./.test(document.body.innerText)&&/Sealed. Nothing gets out now./.test(document.body.innerText)));

/* 10. Build 1 Stage 10: b1_bootprint.jpg panel before Got It Quiz + Quiz explanation font >= 19px */
await go('#/hab/1/10',600);
const bpInfo=await p.evaluate(()=>{
  const img=document.querySelector('img[src*="b1_bootprint.jpg"]');
  const qz=document.querySelector('#qzbtn');
  return {loaded:!!(img&&img.complete&&img.naturalWidth>0),hasBootTxt:/bootprint/i.test(document.body.innerText),qzNextAct:!!(qz&&qz.classList.contains('nextact'))};
});
ok('Build 1 stage 10: b1_bootprint.jpg displayed before Got It Quiz with .nextact on quiz button',bpInfo.loaded&&bpInfo.hasBootTxt&&bpInfo.qzNextAct,bpInfo);
await noScroll('b1 bootprint before quiz');
await p.screenshot({path:OUT+'02-b1-bootprint-before-quiz.png'});

await p.click('#qzbtn');await wait(250);
await p.click('.qopt[data-qk="right"]');await wait(200);
const qzFont=await p.evaluate(()=>{const el=document.querySelector('.qopt .qwhy');return el?parseFloat(getComputedStyle(el).fontSize):0});
ok('Got It Quiz explanation font >= 19px',qzFont>=19,qzFont);

ok('no console or page errors',!errs.length,errs.slice(0,5));
console.log(R.join('\n'));
console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');
await browser.close();
process.exit(fails?1:0);
