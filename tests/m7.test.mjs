/* M7 test: intro voices. Every spoken intro line has a clip; clips play in sync with auto-play (next line after the clip ends); a tap skips the clip;
   muted = no voice but the text still runs; clips that say the default name are skipped when the player picked another name.
   Run: cd tests && node m7.test.mjs [--shots]   Screenshots go to shots/m7/. */
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(here,'..'),URL0=process.env.URL0||('file://'+ROOT+'/index.html'),SHOTS=process.argv.includes('--shots'),OUT=ROOT+'/shots/m7/';
if(SHOTS)fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const ctx=await browser.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
const R=[];let fails=0;const ok=(name,cond,info)=>{R.push((cond?'PASS ':'FAIL ')+name+(info!==undefined?'  '+(typeof info==='string'?info:JSON.stringify(info)):''));if(!cond)fails++};
const wait=ms=>p.waitForTimeout(ms);const go=async(h,ms=600)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)};
const shot=async n=>{if(SHOTS)await p.screenshot({path:OUT+n})};
const voices=()=>p.evaluate(()=>GH.audio.log.filter(x=>x.startsWith('voice:')).map(x=>x.replace(/.*\//,'').replace('.mp3','')));
const clear=()=>p.evaluate(()=>{GH.audio.log.length=0});
const H=()=>p.evaluate(()=>({i:GH_HOOKS.intro.i,beat:GH_HOOKS.intro.beat,pending:GH_HOOKS.intro.pending}));
/* clip files */
const L=JSON.parse(fs.readFileSync(ROOT+'/tools/voice/lines.json','utf8'));
ok('every spoken line has a clip over 1 KB',L.length>=45&&L.every(l=>fs.existsSync(ROOT+'/assets/audio/voice/'+l.id+'.mp3')&&fs.statSync(ROOT+'/assets/audio/voice/'+l.id+'.mp3').size>=1024),L.length);
ok('no spoken line opens with the name',!L.some(l=>/^Avram\b/.test(l.say)));
ok('no all-caps words in spoken text',!L.some(l=>/\b(?!K-2\b)[A-Z]{3,}\b/.test(l.say)),L.filter(l=>/\b(?!K-2\b)[A-Z]{3,}\b/.test(l.say)).map(l=>l.id));
ok('speakers: KAY, Avram and others',['KAY','Avram','Narrator'].every(s=>L.some(l=>l.speaker===s)));
await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();sessionStorage.clear()});await p.goto(URL0+'#/title');await p.evaluate(()=>document.fonts.ready);await wait(300);
ok('clip map loaded',await p.evaluate(()=>Object.keys(GH_VOICE.clips).length)===L.length);
/* voice plays and auto-play waits for it */
await clear();await go('#/intro/6',400);let v=await voices();ok('beat 6: first line voiced (KAY)',v.includes('b6_00'),v);await shot('01-voiced-line.png');
const t0=Date.now();for(let k=0;k<40;k++){if((await voices()).includes('b6_01'))break;await wait(250)}const dt=Date.now()-t0;
ok('auto-play moves on after the clip ends (clip about 5 s)',(await voices()).includes('b6_01')&&dt>=3500,dt);
/* tap skips the clip */
await clear();await p.click('#lines');await wait(300);v=await voices();ok('tap skips to the next voiced line',v.length===1&&v[0]==='b6_02',v);
/* muted */
await p.click('#ghstrip .mute');await go('#/intro/3',300);await clear();await go('#/intro/6',400);const h0=await H();await wait(6500);const h1=await H();v=await voices();
ok('muted: no voice',v.length===0,v);ok('muted: text still runs',h1.i>h0.i,{h0,h1});await p.click('#ghstrip .mute');
await go('#/intro/3',300);await go('#/intro/6',1000);const m0=await H();await p.click('#ghstrip .mute');await wait(6000);const m1=await H();ok('muting in the middle of a clip: the line still moves on',m1.i>m0.i,{m0,m1});await p.click('#ghstrip .mute');
/* player picked another name: clips with Avram are skipped */
async function walk5(){await clear();await go('#/intro/5',400);for(let k=0;k<30;k++){const h=await H();if(h.beat!==5)break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(120);if((await voices()).includes('b5_10'))break}return voices()}
v=await walk5();ok('default name: the Avram clip plays',v.includes('b5_08'),v);await shot('02-kay-voiced.png');
await p.evaluate(()=>localStorage.setItem('gh.name','Zed'));await p.reload();await wait(600);v=await walk5();ok('another name: the Avram clip is skipped, others play',!v.includes('b5_08')&&v.includes('b5_07')&&v.includes('b5_09'),v);
await p.evaluate(()=>localStorage.removeItem('gh.name'));
ok('regeneration script present',fs.existsSync(ROOT+'/tools/voice/make_voices.mjs'));
ok('no page errors',!errs.length,errs.slice(0,3));
await browser.close();console.log(R.join('\n'));console.log('\n'+(R.length-fails)+' PASS, '+fails+' FAIL');process.exit(fails?1:0);
