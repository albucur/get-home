/* M9 test: pop-ups and progress. Orange CLOSE everywhere, THE CODE closes back to where you came from, ADD TO THE CODE, Completed checks and the orange next step, the field-test closing pop-up.
   Run: cd tests && node m9.test.mjs [--shots]   Screenshots go to shots/m9/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m9/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);const go=async(h,ms=700)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};
const noScroll=async tag=>{const r=await p.evaluate(()=>({dw:document.documentElement.scrollWidth,dh:document.documentElement.scrollHeight}));ok(tag+': page does not scroll',r.dw<=1180&&r.dh<=820,r)};
const instr=()=>p.evaluate(()=>{const e=document.querySelector('#stage .bar .instr');return e?{text:e.textContent,act:e.classList.contains('act'),icon:!!e.querySelector('svg.gor'),color:getComputedStyle(e).color}:null});
const fsz=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);return e?parseFloat(getComputedStyle(e).fontSize):0},sel);
const reset=async()=>{await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('gh.mute','1')});await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(300)};
const END=async()=>{ok('no page errors',!errs.length,errs.slice(0,3));await browser.close();console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');process.exit(fails?1:0)};

const ORANGE=/255, 1(06|22), 26/;
const bg=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);return e?getComputedStyle(e).backgroundColor:''},sel);
await reset();
/* 7. every pop-up has an orange CLOSE */
await go('#/hab/1/4',700);await go('#/draw/gate',1500);ok('logic-gate drawing: has a CLOSE button',!!(await p.$('#dclose')));ok('logic-gate CLOSE is orange',ORANGE.test(await bg('#dclose')),await bg('#dclose'));await shot('01-gate-close.png');
await p.click('#dclose');await wait(600);ok('logic-gate CLOSE returns to the airlock',await p.evaluate(()=>location.hash)==='#/hab/1/4');
await p.evaluate(()=>PW_SCX.mathTool('hoop'));await wait(400);ok('math pop-up CLOSE is orange',ORANGE.test(await bg('#sc-tool .xbig')));await p.evaluate(()=>PW_SCX.closeTool());
await p.evaluate(()=>{PW_STORE.done(1)});await go('#/code',700);await p.evaluate(()=>GH.openCard(PW_SC.find(c=>c.ch===1&&c.kind!=='draw').id));await wait(600);ok('law card CLOSE is orange',ORANGE.test(await bg('#sc-x')));await p.evaluate(()=>GH.closeCard());
/* 8. THE CODE: no test buttons; CLOSE goes back to where you came from */
await go('#/deck',300);await go('#/hab/1/2',600);await go('#/code',700);const bar=await p.$eval('#stage .bar',e=>e.innerText);ok('THE CODE bar: no FINISH NEXT BUILD, no RESET',!/FINISH NEXT|RESET/.test(bar),bar);
ok('THE CODE bar: orange LEGS button replaces CLOSE (v16.1 item 6)',ORANGE.test(await bg('#cclose'))&&(await p.$eval('#cclose',e=>e.textContent.trim()))==='◂ LEGS'&&(await p.evaluate(()=>{const r=document.querySelector('#cclose').getBoundingClientRect();return r.left<innerWidth/2})));await shot('02-code-close.png');await p.click('#cclose');await wait(600);{const hh=await p.evaluate(()=>location.hash);ok('THE CODE LEGS goes to the Main Deck',hh==='#/deck',hh)}
/* 9. ADD TO THE CODE */
await p.evaluate(()=>{PW_STORE.reset();localStorage.removeItem('gh.hab')});await go('#/hab/1/9',800);await p.evaluate(()=>GH_HOOKS.hab.do.decrypt());await wait(500);
ok('decrypted card: button reads ADD TO THE CODE',(await p.$eval('#sc-file',e=>e.textContent))==='ADD TO THE CODE');ok('no FILE IT anywhere',!fs.readFileSync(ROOT+'/assets/js/core/sourcecode.js','utf8').includes('FILE IT'));
await shot('03-add-to-code.png');await p.click('#sc-file');await wait(550);ok('the card flies into THE CODE: a drawer note shows',!!(await p.$('.flydrawer')),await p.evaluate(()=>(document.querySelector('.flydrawer')||{}).textContent));await shot('04-flying.png');await wait(1600);ok('the hologram is gone afterwards',!(await p.$('#sc-holo')));
/* 10. Completed and the orange next step */
await p.evaluate(()=>{localStorage.setItem('gh.introDone','1');localStorage.setItem('gh.rmyi',JSON.stringify({rm:{done:1},yi:{done:1}}));localStorage.setItem('gh.hab',JSON.stringify({b1:{decrypted:1}}))});await go('#/deck/hab',800);
ok('deck: prologue shows DONE',await p.evaluate(()=>document.querySelector('.sitem[data-item=intro]').classList.contains('done')));
ok('deck: Build 1 button shows completed with a check',await p.evaluate(()=>{const e=document.querySelector('.sitem[data-build="1"]');return e.classList.contains('done')&&/DONE/.test(e.innerText)}));
ok('deck: Build 2 is the orange next step',await p.evaluate(()=>document.querySelector('.sitem[data-build="2"]').classList.contains('next')));
ok('deck: Leg 1 silo is marked NEXT (orange)',await p.evaluate(()=>document.querySelector('.silo[data-leg=hab]').classList.contains('next')));await shot('05-build1-completed.png');
await p.evaluate(()=>{localStorage.setItem('gh.hab',JSON.stringify({b1:{decrypted:1},b2:{decrypted:1}}));GH.setLegDone('hab')});await go('#/deck/intro',400);await go('#/deck/hab',800);
ok('deck: Leg 1 COMPLETED with the big check',await p.evaluate(()=>!!document.querySelector('[data-legdone=hab] .bigchk')&&document.querySelector('.silo[data-leg=hab]').classList.contains('done')));
ok('deck: orange moves on to Leg 2',await p.evaluate(()=>{const t=[...document.querySelectorAll('.silo.next')];return t.length===1&&/LEG 2/.test(t[0].innerText)}));await noScroll('deck');await shot('06-leg1-completed.png');
/* 11. field test closing beat */
await p.evaluate(()=>localStorage.removeItem('gh.hab'));await go('#/hab/2/7',800);for(const k of ['fail','stuck','wake','sensor2','parallel'])await p.evaluate(k=>GH_HOOKS.hab.do.toggle(k),k);await wait(400);
ok('field test: a validation pop-up opens',await p.evaluate(()=>!!document.querySelector('#gh-dlg[data-id=fieldresult]')));ok('field test pop-up: KAY result and the backups listed',await p.evaluate(()=>{const t=document.querySelector('#gh-dlg').innerText;return /validated/i.test(t)&&/Second sensor/.test(t)&&/Second scrubber/.test(t)}));
ok('field test pop-up: orange CLOSE',ORANGE.test(await bg('#gh-dlg .xbig')));await shot('07-field-result.png');await noScroll('field pop-up');
await p.click('#gh-dlg .dft .b.pri');await wait(600);ok('field test pop-up: ON TO THE STORIES goes to the stories',await p.evaluate(()=>location.hash)==='#/hab/2/8');
await go('#/hab/2/7',700);ok('field test: result button stays for a second look',!!(await p.$('#frb')));await p.click('#frb');await wait(300);await p.keyboard.press('Escape');await wait(200);ok('Escape closes the pop-up',!(await p.$('#gh-dlg')));
await END();