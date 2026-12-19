/* M14 test: Get Home v06 patches + Rev 2 Intro & Build 1 content verification + iPad landscape screenshots.
   Run: cd tests && node m14.test.mjs [--shots]   Screenshots go to /workspace/get-home/screenshots-v06/ */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html');
const SHOTS=process.argv.includes('--shots'),OUT='/workspace/get-home/screenshots-v06/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});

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
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};
const noScroll=async tag=>{const r=await p.evaluate(()=>({dw:document.documentElement.scrollWidth,dh:document.documentElement.scrollHeight}));ok(tag+': no page scroll',r.dw<=1180&&r.dh<=820,r)};

await p.goto(URL0);
await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});
await p.goto(URL0+'#/title');
await p.evaluate(()=>document.fonts.ready);
await wait(500);

/* 1. Title page: art slid up + clean black bottom strip + version 0.6.0 */
const ttl=await p.evaluate(()=>{
  const bg=document.querySelector('.ttlcard .bg'),ver=document.querySelector('.ver');
  return {bgBottom:bg?parseFloat(getComputedStyle(bg).bottom):0,ver:ver?ver.textContent:''};
});
ok('title: art slid up with black bottom strip',ttl.bgBottom>=80,ttl);
ok('title: version is BUILD 0.10.8',/BUILD 0.10.8/.test(ttl.ver),ttl.ver);
await noScroll('title');
await shot('01-title-v06.png');

/* 2. Main Deck: green Completed label & check, top bar with patch + bigger Earth + 3 dark-panel lamps */
await p.evaluate(()=>{localStorage.setItem('gh.introDone','1');localStorage.setItem('gh.hab',JSON.stringify({b1:{decrypted:1},b2:{decrypted:1}}));PW_STORE.done(1);PW_STORE.done(2);GH.markSeen('watch:1');GH.markSeen('watch:2');GH.setLegDone('hab')});
await go('#/deck/hab',700);
const deckCheck=await p.evaluate(()=>{
  const patch=document.querySelector('.top .top-patch');
  const earth=document.querySelector('.top .top-earth');
  const lamps=[...document.querySelectorAll('.top .lamp')];
  const anyLit=lamps.some(l=>l.classList.contains('on'));
  const done=document.querySelector('[data-legdone="hab"]');
  const doneColor=done?getComputedStyle(done).color:'';
  const nomLed=document.querySelector('.top .gh-led--nominal');
  return {hasPatch:!!patch,earthText:earth?earth.textContent.trim():'',lampCount:lamps.length,anyLit,hasNomLed:!!nomLed,doneColor};
});
ok('top bar: mission patch top-left',deckCheck.hasPatch);
ok('top bar: bigger Earth with light delay',/min/.test(deckCheck.earthText),deckCheck.earthText);
ok('top bar: 3 annunciator lamps, all dark when nominal, no steady nominal light',deckCheck.lampCount===3&&!deckCheck.anyLit&&!deckCheck.hasNomLed,deckCheck);
ok('Main Deck: green Completed label',/46,\s*204,\s*113/.test(deckCheck.doneColor),deckCheck.doneColor);
await noScroll('main deck');
await shot('02-main-deck-v06.png');

/* 3. Intro: updated workbench text + parts bar + Surgeon pod label + Mom white Message lamp */
await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});
await go('#/intro/3',600);
ok('intro beat 3: third pod labeled SURGEON',await p.evaluate(()=>/SURGEON/.test(document.body.innerText)));
await go('#/intro/9',700);
const invText=await p.evaluate(()=>document.body.innerText);
ok('intro beat 9: updated workbench text',/We haven’t really looked at everything we have, but here’s what’s on your workbench now./.test(invText));
ok('intro beat 9: keeps panels/materials bar',await p.evaluate(()=>!!document.querySelector('#ibars .bars')));
await noScroll('intro workbench');
await shot('03-intro-workbench-v06.png');

/* 4. Build 1 alarm: Red Master Warning flashing + mute + Dad "Work the problem" card + white Message lamp "DAD SAYS" */
await go('#/hab/1/1',700);
const b1Alarm=await p.evaluate(()=>{
  const lw=document.querySelector('#lamp-warn'),lm=document.querySelector('#lamp-msg');
  const txt=document.body.innerText;
  return {
    warnOn:lw&&lw.classList.contains('on'),
    warnFlash:lw&&lw.classList.contains('flash'),
    msgOn:lm&&lm.classList.contains('on'),
    msgTag:lm?lm.textContent:'',
    hasDad:/Work the problem/.test(txt)&&/DAD SAYS/.test(txt),
    hasPressure:/Pressure loss alert. Two kilopascals per minute./.test(txt),
    hasUnits:document.querySelectorAll('button.unit[data-tip]').length>=0
  };
});
ok('b1 crisis: Red Master Warning flashing',b1Alarm.warnOn&&b1Alarm.warnFlash,b1Alarm);
ok('b1 crisis: White Message lamp lit with DAD SAYS',b1Alarm.msgOn&&/DAD SAYS/.test(b1Alarm.msgTag),b1Alarm.msgTag);
ok('b1 crisis: Dad Work the problem card + hab pressure line present',b1Alarm.hasDad&&b1Alarm.hasPressure);
await noScroll('b1 crisis');
await shot('04-b1-alarm-dad-v06.png');
await p.click('#lamp-warn');await wait(200);
ok('b1 crisis: clicking Master Warning mutes siren while keeping red lamp lit',await p.evaluate(()=>{const lw=document.querySelector('#lamp-warn');return lw.classList.contains('on')&&lw.classList.contains('muted')&&/MUTED/.test(lw.textContent)}));

/* 4b. Build 1 airlock: b1_airlock_relay.jpg panel + green verified badge */
await go('#/hab/1/4',700);
ok('b1 airlock: displays b1_airlock_relay.jpg panel',await p.evaluate(()=>!!document.querySelector('img[src*="b1_airlock_relay.jpg"]')));
await p.evaluate(()=>GH_HOOKS.hab.do.setOrder(['seal','pump','check','open','out']));
await p.evaluate(()=>GH_HOOKS.hab.do.run());await wait(1900);
await p.evaluate(()=>GH_HOOKS.hab.do.lock('AND'));await wait(200);
ok('b1 airlock: AND interlock turns green verified',await p.evaluate(()=>!!document.querySelector('.st-green')));

/* 5. Build 1 Seal the Seam: one-at-a-time TRADE-OFF pacing + Risk Log amber card */
await go('#/hab/1/6',700);
const to1=await p.evaluate(()=>({txt:document.body.innerText,hasLater:/LATER:/.test(document.body.innerText),hasTradeOff:/TRADE-OFF:/.test(document.body.innerText),hasSocratic:!!document.querySelector('.to-socratic')}));
ok('b1 trade-off: starts one-at-a-time with Socratic question and TRADE-OFF wording (no LATER:)',/OPTION 1 OF 3/.test(to1.txt)&&to1.hasSocratic&&to1.hasTradeOff&&!to1.hasLater,to1);
await p.click('#to-next');await wait(150);
ok('b1 trade-off: steps to Option 2 of 3',await p.evaluate(()=>/OPTION 2 OF 3/.test(document.body.innerText)));
await p.click('#to-next');await wait(150);
ok('b1 trade-off: steps to Option 3 of 3',await p.evaluate(()=>/OPTION 3 OF 3/.test(document.body.innerText)));
await p.click('#to-next');await wait(200);
ok('b1 trade-off: Compare All Three shows A, B, C',await p.evaluate(()=>document.querySelectorAll('#opts .opt').length===3));
await p.click('#opts .opt[data-k="A"]');await wait(100);
await p.click('#cm');await wait(300);
const riskOk=await p.evaluate(()=>{const rc=document.querySelector('#gh-dlg .rcard.open');return {card:!!rc,hdr:rc?!!rc.querySelector('.rcard-lbl'):false,state:(rc&&rc.querySelector('.rstate')||{}).textContent,noSpoiler:rc?!/COMES DUE IN/.test(rc.innerText):false,saved:GH.risks().length}});
ok('b1 trade-off: commit opens amber OPEN Risk Card pop-up (explicit header, no spoiler) and saves it',riskOk.card&&riskOk.hdr&&riskOk.state==='OPEN'&&riskOk.noSpoiler&&riskOk.saved>=1,riskOk);
await p.evaluate(()=>GH.closeDialog&&GH.closeDialog());await wait(80);
await noScroll('b1 trade-off');
await shot('05-b1-tradeoff-risk-v06.png');

/* 6. Build 1 Stress Test finish: clears Red Master Warning + "All systems nominal." */
await go('#/hab/1/7',600);
await p.evaluate(()=>GH_HOOKS.hab.do.corner('round'));
await p.evaluate(()=>GH_HOOKS.hab.do.run());await wait(300);
const finOk=await p.evaluate(()=>({warnOff:!document.querySelector('#lamp-warn').classList.contains('on'),nom:/All systems nominal./.test(document.body.innerText)}));
ok('b1 finish: Stress Test pass clears Master Warning and shows All systems nominal',finOk.warnOff&&finOk.nom,finOk);

/* 7. Build 1 Origin Stories: mandatory (no "optional" anywhere, NEXT disabled until Comet read, SKIP hidden) */
await go('#/hab/1/8',600);
const stCheck=await p.evaluate(()=>({hasOptional:/optional/i.test(document.body.innerText),nextDisabled:document.querySelector('#next').disabled}));
ok('b1 stories: no "optional" label and NEXT locked until Comet read',!stCheck.hasOptional&&stCheck.nextDisabled,stCheck);
await noScroll('b1 stories');
await shot('06-b1-stories-mandatory-v06.png');
await p.click('.stile[data-s="comet"]');await wait(600);
ok('story slider from build: SKIP STORY hidden',await p.evaluate(()=>getComputedStyle(document.querySelector('#skip')).display==='none'));
await p.evaluate(()=>GH_HOOKS.story.go(3));await wait(300);
await p.click('#fin');await wait(600);
ok('b1 stories: after reading Comet, NEXT unlocks',await p.evaluate(()=>!document.querySelector('#next').disabled));

/* 8. Build 1 Design Review + Got It Quiz (all 4 explanations shown on first-try right answer + More for my notes) */
await go('#/hab/1/10',600);
ok('b1 bootprint: small bootprint beat + art present',await p.evaluate(()=>/bootprint/.test(document.body.innerText)&&!!document.querySelector('img[src*="b1_bootprint.jpg"]')));
await p.click('#qzbtn');await wait(300);
await p.click('.qopt[data-qk="right"]');await wait(250);
const qzRes=await p.evaluate(()=>({
  whys:document.querySelectorAll('.qopt .qwhy').length,
  hasMore:!!document.querySelector('#qmore'),
  filed:Object.keys(JSON.parse(localStorage.getItem('gh.notes')||'{}')).includes('t_b1_quiz')
}));
ok('b1 Got It quiz: first-try right pick shows ALL 4 explanations, files note, and offers More for my notes',qzRes.whys===4&&qzRes.hasMore&&qzRes.filed,qzRes);
await noScroll('b1 got it quiz');
await shot('07-b1-gotit-quiz-v06.png');
await p.click('#qmore');await wait(200);
ok('b1 More for my notes: opens extra concept question',await p.evaluate(()=>/Hoop vs\. Axial Stress/i.test(document.body.innerText)));
await p.keyboard.press('Escape');await wait(200);

/* 9. Notes drawer tabs: ALL, GOT IT, DOESN'T ADD UP, RISK LOG */
await go('#/notes',700);
const nt=await p.evaluate(()=>[...document.querySelectorAll('.ntab')].map(b=>b.dataset.nt));
ok('notes drawer: 4 tabs (all, take, clue, risk)',nt.join(',')==='all,take,clue,risk',nt);
await p.click('.ntab[data-nt="risk"]');await wait(200);
ok('notes drawer: RISK LOG tab displays Build 1 OPEN risk card',await p.evaluate(()=>!!document.querySelector('.rcard.open[data-risk="R-01A"]')));
await noScroll('notes drawer risk tab');
await shot('08-notes-tabs-v06.png');

/* 10. Tappable & hoverable units check */
await go('#/hab/1/3',600);
const uCheck=await p.evaluate(()=>{
  const units=[...document.querySelectorAll('button.unit')];
  return {count:units.length,withTip:units.filter(u=>u.dataset.tip).length};
});
ok('units: tappable & hoverable with data-tip',uCheck.count>0&&uCheck.count===uCheck.withTip,uCheck);

ok('no console or page errors',!errs.length,errs.slice(0,5));
console.log(R.join('\n'));
console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');
await browser.close();
process.exit(fails?1:0);
