/* M12 test: voices and cast, the Argo pun at beat 6, fresh saves start empty, and the Back trail after in-app links.
   Run: cd tests && node m12.test.mjs [--shots]   Screenshots go to shots/m12/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m12/';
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

/* checks */
const L=JSON.parse(fs.readFileSync(ROOT+'/tools/voice/lines.json','utf8'));
const MV=fs.readFileSync(ROOT+'/tools/voice/make_voices.mjs','utf8');
ok('voice lines exist',L.length>=50,L.length);
ok('speakers are the cast',L.every(l=>['c','a','mom','s','k','dad'].includes(l.who)),[...new Set(L.map(l=>l.who))]);
ok('narrator is Kokoro Michael',/c:\{engine:'kokoro',voice:'am_michael'/.test(MV));
ok('Mom is Michelle, hab system is Aria',/mom:\{voice:'en-US-MichelleNeural'/.test(MV)&&/s:\{voice:'en-US-AriaNeural'/.test(MV));
ok('Dad is Kokoro Santa',/dad:\{engine:'kokoro',voice:'am_santa'/.test(MV));
const missing=L.filter(l=>!fs.existsSync(ROOT+'/assets/audio/voice/'+l.id+'.mp3')).map(l=>l.id);
ok('every line has a clip',!missing.length,missing.slice(0,5));
ok('no spoken line opens with the name Avi',!L.some(l=>/^Avi\b/.test(l.say)),L.filter(l=>/^Avi\b/.test(l.say)).map(l=>l.id));
const caps=L.filter(l=>/\b[A-Z]{3,}\b/.test(l.say.replace(/\bKAY\b/g,''))).map(l=>l.id+':'+l.say);
ok('no all-caps words in what is spoken',!caps.length,caps.slice(0,3));
const BT=fs.readFileSync(ROOT+'/chapters/intro/beats.js','utf8');
const b6=BT.slice(BT.indexOf("{n:6"),BT.indexOf("{n:7"));
const ia=b6.indexOf('Argo'),firstK=b6.lastIndexOf("{t:'",ia);
ok('beat 6: KAY names the Argo first',ia>0&&b6.slice(firstK,firstK+6)==="{t:'k'",b6.slice(firstK,ia+5));
ok('beat 6: the Jason and Odyssey pun',/Argonauts/.test(b6)&&/Odyssey/.test(b6));
ok('Argo is not named before beat 6',BT.indexOf('Argo')===BT.indexOf('Argo',BT.indexOf("{n:6")));
ok('Kestrel is still the lander',/Kestrel\. Our ride back to orbit/.test(BT));
const all=['chapters/intro/beats.js','data/deck.js','chapters/hab/builds.js','tools/voice/lines.json'].map(f=>fs.readFileSync(ROOT+'/'+f,'utf8')).join('\n');
ok('no "return ship" or "Homeward"',!/return ship|Homeward/i.test(all));
await reset();
const st=await p.evaluate(()=>{const s=PW_STORE.get();return {s,b1:GH.buildDone(1),b2:GH.buildDone(2)}});
ok('a new game starts with nothing decrypted',!st.b1&&!st.b2&&!Object.keys(st.s.ch||{}).length,st);
await go('#/code',900);await shot('01-fresh-code.png');
ok('fresh game: THE CODE shows only encrypted cards',await p.evaluate(()=>document.querySelectorAll('.sc-card').length>0&&document.querySelectorAll('.sc-card:not(.locked)').length===0));
/* trail: forward links are never read as Back */
await go('#/deck',600);
const link=async h=>{await p.evaluate(h=>{const a=document.createElement('a');a.href=h;a.textContent='x';document.body.appendChild(a);a.click();a.remove()},h);await wait(700)};
await link('#/hab/1');await link('#/draw/hyst');await link('#/hab/1');
ok('link back to the build is a forward step',await p.evaluate(()=>JSON.parse(sessionStorage.getItem('gh.trail')).map(x=>x.h).join(' '))==='#/deck #/hab/1 #/draw/hyst #/hab/1');
await p.evaluate(()=>GH.back());await wait(700);
ok('Close goes to the screen you actually came from',await p.evaluate(()=>location.hash)==='#/draw/hyst');
await p.evaluate(()=>GH.back());await wait(700);
ok('and again, to the build before it',await p.evaluate(()=>location.hash)==='#/hab/1');
await END();