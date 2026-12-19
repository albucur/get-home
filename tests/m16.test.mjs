/* M16 test: Get Home v07b verification (Road Mapping, Yohan's Interlude, Revised Build 2) + 4 crisp screenshots into /workspace/get-home/v07-verify/ */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0='file://'+ROOT+'/index.html';
const OUT='/workspace/get-home/v07-verify/';
fs.mkdirSync(OUT,{recursive:true});

const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();
const errs=[];
p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});

const R=[];let fails=0;
const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);
async function go(h,ms=450){await p.evaluate(h=>{if(location.hash===h)GH.route();else location.hash=h},h);await wait(ms)}
async function noScroll(tag){
  const r=await p.evaluate(()=>{
    const out={doc:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],spill:[]};
    document.querySelectorAll('#stage *').forEach(e=>{
      const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0||e.closest('.katex,svg,.scrollp'))return;
      const b=e.getBoundingClientRect();if(!b.width&&!b.height)return;
      if(b.bottom>822||b.right>1182||b.top<-2||b.left<-2)out.spill.push((e.id||e.className||e.tagName)+':'+Math.round(b.bottom)+'/'+Math.round(b.right));
    });
    return {ok:out.doc[0]<=1180&&out.doc[1]<=820&&!out.spill.length,doc:out.doc,spill:out.spill.slice(0,4)};
  });
  ok(tag+': fits 1180x820 with 0 overflow',r.ok,r.ok?undefined:r);
}
async function noBanned(tag){
  const txt=await p.evaluate(()=>document.body.innerText);
  const m=txt.match(/\b(lesson|lecture|module|homework|chapter)\b/i);
  ok(tag+': zero banned words',!m,m?m[0]:undefined);
}

await p.goto(URL0);
await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});
await p.goto(URL0+'#/title');
await p.evaluate(()=>document.fonts.ready);
await wait(400);

/* 1. Version badge + Build 2 laws do NOT leak on fresh start */
const ver=await p.$eval('.ver',e=>e.textContent.trim());
ok('version badge is BUILD 0.7.0 · v07',ver==='BUILD 0.7.0 · v07',ver);
const b2LeakFresh=await p.evaluate(()=>{
  const st=PW_STORE.get();
  return PW_SC.filter(c=>c.ch===2).some(c=>PW_SCX.unlocked(c,st));
});
ok('Build 2 laws do NOT leak on fresh start',!b2LeakFresh);
await p.evaluate(()=>PW_STORE.done(1));
const b2LeakAfterB1=await p.evaluate(()=>{
  const st=PW_STORE.get();
  return PW_SC.filter(c=>c.ch===2).some(c=>PW_SCX.unlocked(c,st));
});
ok('Build 2 laws do NOT leak after Build 1 decrypt',!b2LeakAfterB1);

/* 2. Main Deck Leg 1 jump buttons */
await go('#/deck/hab',500);
const deckBtns=await p.$$eval('.chplay a',a=>a.map(x=>x.getAttribute('href')));
ok('Main Deck Leg 1 has Build 1, RM, YI, Build 2 jump buttons',
  deckBtns.includes('#/hab/1/1')&&deckBtns.includes('#/rm/1')&&deckBtns.includes('#/yi/1')&&deckBtns.includes('#/hab/2/1'),deckBtns);
await noScroll('deck hab');

/* 3. Road Mapping (#/rm/1..4) */
await go('#/rm/1',500);
const rm1Img=await p.evaluate(()=>{const i=document.querySelector('.h-art img');return !!(i&&i.complete&&i.naturalWidth>0&&/hab_bench\.jpg/.test(i.getAttribute('src')||''))});
ok('RM Stage 1: reuses hab_bench.jpg',rm1Img);
const rm1MsgHidden=await p.evaluate(()=>getComputedStyle(document.querySelector('#lamp-msg')).display==='none');
ok('RM Stage 1: Dad memory does NOT light MSG lamp',rm1MsgHidden);
await p.click('[data-bin="salv"]');await wait(80);
await p.click('[data-bin="rover"]');await wait(80);
await p.click('[data-bin="hermes"]');await wait(120);
const rm1Done=await p.evaluate(()=>({done:GH_HOOKS.rm.done,ledger:document.querySelector('#ledger').innerText}));
ok('RM Stage 1: 20+2+6+11 = 39 (+4 margin) unlocks NEXT',rm1Done.done&&/39/.test(rm1Done.ledger)&&/\+4 MARGIN/.test(rm1Done.ledger),rm1Done);
await noScroll('rm stage 1');await noBanned('rm stage 1');
await p.screenshot({path:OUT+'05-road-mapping.png'});

await go('#/rm/2',450);
await p.click('[data-leg="3"]');await wait(80);
await p.click('[data-fork="early"]');await wait(120);
ok('RM Stage 2: 5-Leg roadmap + storm fork unlocks NEXT',await p.evaluate(()=>GH_HOOKS.rm.done&&document.querySelectorAll('.rm-leg').length===5));
await noScroll('rm stage 2');await noBanned('rm stage 2');

await go('#/rm/3',450);
const rm3Grid=await p.evaluate(()=>document.querySelectorAll('#rgrid .rm-score').length===9);
ok('RM Stage 3: Risk Review #1 formal 3x3 board has 9 score cells',rm3Grid);
await p.click('#rmqz');await wait(200);
await p.click('.qopt[data-qk="right"]');await wait(150);
ok('RM Stage 3: Got It Quiz files planning notes',await p.evaluate(()=>GH_HOOKS.quiz&&GH_HOOKS.quiz.solved&&GH_HOOKS.quiz.allShown));
await p.keyboard.press('Escape');await wait(150);
await noScroll('rm stage 3');await noBanned('rm stage 3');

await go('#/rm/4',450);
await p.click('#hbb');await wait(150);
const rm4=await p.evaluate(()=>({hb:document.querySelector('#hbn').textContent.trim(),done:GH_HOOKS.rm.done}));
ok('RM Stage 4: Heartbeat monitor ticks 4 -> 5',rm4.hb==='5'&&rm4.done,rm4);
await noScroll('rm stage 4');
await p.click('#next');await wait(450);
ok('RM Stage 4 NEXT navigates to Yohan Interlude (#/yi/1)',await p.evaluate(()=>location.hash==='#/yi/1'));

/* 4. Yohan's Interlude (#/yi/1..3) */
const yi1=await p.evaluate(()=>{
  const art=document.querySelector('.h-art img'),yp=document.querySelector('#yimg');
  const nextAct=document.querySelectorAll('#ych .chipbtn.nextact').length;
  return {artOk:!!(art&&art.complete&&art.naturalWidth>0&&/yi_yohan_reveal\.jpg/.test(art.getAttribute('src')||'')),
          yOk:!!(yp&&yp.complete&&yp.naturalWidth>0&&/yohan_neutral\.jpg/.test(yp.getAttribute('src')||'')),nextAct};
});
ok('YI Stage 1: yi_yohan_reveal.jpg + yohan_neutral.jpg + .nextact choices',yi1.artOk&&yi1.yOk&&yi1.nextAct===2,yi1);
await p.click('[data-yk="hours"]');await wait(200);
const yi1Grin=await p.evaluate(()=>/yohan_grin\.jpg/.test(document.querySelector('#yimg').getAttribute('src')||''));
ok('YI Stage 1: portrait switches to yohan_grin.jpg on reply',yi1Grin);
await noScroll('yi stage 1');await noBanned('yi stage 1');
await p.screenshot({path:OUT+'06-yohan-interlude-reveal.png'});

await go('#/yi/2',450);
const yi2=await p.evaluate(()=>{
  const img=document.querySelector('#aimg'),holo=document.querySelector('.ada-holo');
  const bc=holo?getComputedStyle(holo).borderColor:'';
  return {imgOk:!!(img&&img.complete&&img.naturalWidth>0&&/ada\/ada_neutral\.jpg/.test(img.getAttribute('src')||'')),borderColor:bc};
});
ok('YI Stage 2: Ada frame loaded in indigo hologram accent',yi2.imgOk&&/129,\s*140,\s*248/.test(yi2.borderColor),yi2);
await p.click('#adab');await wait(200);
const yi2Done=await p.evaluate(()=>({warm:/ada_warm\.jpg/.test(document.querySelector('#aimg').getAttribute('src')||''),clue:GH.notesFiled().some(n=>n.id==='c_ada')}));
ok('YI Stage 2: Ada switches to ada_warm.jpg and files c_ada clue',yi2Done.warm&&yi2Done.clue,yi2Done);
await noScroll('yi stage 2');await noBanned('yi stage 2');

await go('#/yi/3',450);
const yi3Art=await p.evaluate(()=>{
  const a=document.querySelector('.h-art img'),y=document.querySelector('.cast-card.yohan img');
  return !!(a&&a.complete&&a.naturalWidth>0&&/yi_sideways_plug\.jpg/.test(a.getAttribute('src')||''))&&!!(y&&y.complete&&y.naturalWidth>0&&/yohan_focused\.jpg/.test(y.getAttribute('src')||''));
});
ok('YI Stage 3: yi_sideways_plug.jpg + yohan_focused.jpg loaded',yi3Art);
await p.click('[data-pk="1"]');await wait(120);
await p.click('[data-pk="2"]');await wait(120);
await p.click('[data-pk="3"]');await wait(200);
const yi3Done=await p.evaluate(()=>({done:GH_HOOKS.yi.done,nom:/All systems nominal\./.test(document.body.innerText),poka:GH.notesFiled().some(n=>n.id==='t_poka')}));
ok('YI Stage 3: Poka-yoke 3-step fix + All systems nominal + t_poka filed',yi3Done.done&&yi3Done.nom&&yi3Done.poka,yi3Done);
await noScroll('yi stage 3');await noBanned('yi stage 3');
await p.screenshot({path:OUT+'07-yohan-interlude-sideways-plug.png'});

await p.click('#next');await wait(450);
ok('YI Stage 3 NEXT navigates to Build 2 (#/hab/2/1)',await p.evaluate(()=>location.hash==='#/hab/2/1'));

/* 5. Revised Build 2 (Breathe) */
const b2s1=await p.evaluate(()=>{
  const l=document.querySelector('#lamp-msg');
  const txt=document.body.innerText;
  return {msgOn:getComputedStyle(l).display!=='none'&&/MOM/.test(l.textContent),hasSpecs:/1\.8 kPa/.test(txt)&&/3\.1 kPa/.test(txt)};
});
ok('Build 2 Stage 1: Rev 2 CO2 specs + Yohan 3.1 kPa spike + Mom white MSG lamp',b2s1.msgOn&&b2s1.hasSpecs,b2s1);
await noScroll('build 2 stage 1');await noBanned('build 2 stage 1');

await go('#/hab/2/6',500);
const b2Algae=await p.evaluate(()=>/ALGAE TANK/.test(document.querySelector('.h-art .tg').textContent));
ok('Build 2 Stage 6: ALGAE TANK label present',b2Algae);
await p.click('#opts .opt[data-k="A"]');await wait(100);
await p.click('#cm');await wait(150);
await p.click('#opts .opt[data-k="C"]');await wait(100);
await p.click('#cm');await wait(150);
const b2Switch=await p.evaluate(()=>{
  const ids=GH.risks().map(r=>r.id);
  const rc=document.querySelector('#rslot').innerText;
  return {removedA:!ids.includes('b2_opt_a'),hasC:ids.includes('b2_opt_c'),hasFields:/COMES DUE IN/.test(rc)&&/MITIGATION/.test(rc)&&/COST/.test(rc)};
});
ok('Build 2 Stage 6: Risk Card switching (GH.removeRisk) + structured fields',b2Switch.removedA&&b2Switch.hasC&&b2Switch.hasFields,b2Switch);
await p.click('[data-bk="parts"]');await wait(150);
const b2Backup=await p.evaluate(()=>{
  const bk=GH.risks().find(r=>r.id==='b2_single_string');
  const stEl=document.querySelector('#rslot .rcard.reduced');
  return {reduced:!!(bk&&bk.state==='REDUCED'),greenCard:!!stEl};
});
ok('Build 2 Stage 6: Parallel backup scrubber logs REDUCED (green) Risk Card',b2Backup.reduced&&b2Backup.greenCard,b2Backup);
await noScroll('build 2 stage 6');await noBanned('build 2 stage 6');
await p.screenshot({path:OUT+'08-build2-breathe.png'});

await go('#/hab/2/10',500);
await p.click('#dc');await wait(250);
const b2s10=await p.evaluate(()=>({
  nom:/All systems nominal\./.test(document.body.innerText),
  replay:GH.notesFiled().some(n=>n.id==='c_replay'),
  b2Unlocked:PW_SC.filter(c=>c.ch===2).every(c=>PW_SCX.unlocked(c,PW_STORE.get()))
}));
ok('Build 2 Stage 10: decrypt unlocks Build 2 laws + Mystery Step 1 + All systems nominal',b2s10.nom&&b2s10.replay&&b2s10.b2Unlocked,b2s10);
if(await p.$('#sc-holo')){await p.evaluate(()=>document.querySelector('#sc-holo').remove());await wait(100)}
await p.click('#qzbtn');await wait(200);
await p.click('.qopt[data-qk="right"]');await wait(150);
ok('Build 2 Stage 10: Got It Quiz solved & filed',await p.evaluate(()=>GH_HOOKS.quiz&&GH_HOOKS.quiz.solved&&GH_HOOKS.quiz.allShown));
await p.keyboard.press('Escape');await wait(150);
await noScroll('build 2 stage 10');await noBanned('build 2 stage 10');

ok('Zero console/page errors',errs.length===0,errs.length?errs:undefined);

console.log(R.join('\n'));
console.log('\nSUMMARY: '+R.filter(x=>x.startsWith('PASS')).length+' PASS, '+fails+' FAIL, '+errs.length+' errors');
await browser.close();
process.exit(fails?1:0);
