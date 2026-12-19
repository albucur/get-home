#!/usr/bin/env node
/* Get Home intro voices: one MP3 per spoken intro line. Edge neural voices (edge-tts) for KAY, Avi, Mom and the hab system; Kokoro-82M (local, Apache-2.0) for the narrator and Dad.
   Final cast (Gerry, 15 Dec 2026): voice-samples/round3/picks.md FINAL CAST. Kokoro runs through tools/voice/kokoro_render.py (python: KOKORO_PY, default /workspace/tts-venv/bin/python) and ffmpeg.
   Run from the app folder:  node tools/voice/make_voices.mjs [--force] [--only b5_08,b6_02]
   Reads chapters/intro/beats.js, writes tools/voice/lines.json, assets/audio/voice/<id>.mp3 and chapters/intro/voice.js (the clip map the intro loads).
   A clip is only re-rendered when its spoken text or voice settings change (tools/voice/manifest.json), unless --force or --only.
   Rules (from Gerry): don't open a line with the player's name; no all-caps words (they get misread, MARS came out French); casual wording.
   Ids are b<beat>_<step index in beats.js>, so intro.js can find the clip for the line it is showing. */
import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';import crypto from 'node:crypto';import vm from 'node:vm';
const ROOT=process.cwd(),BIN=process.env.EDGE_TTS||'/workspace/.venv-tts/bin/edge-tts',OUT=path.join(ROOT,'assets/audio/voice'),TOOL=path.join(ROOT,'tools/voice');
const V={k:{voice:'en-US-AvaMultilingualNeural',rate:'+0%',pitch:'-2Hz',who:'KAY'},a:{voice:'en-US-AndrewMultilingualNeural',rate:'+4%',pitch:'+2Hz',who:'Avi'},
 c:{engine:'kokoro',voice:'am_michael',speed:1.0,lang:'en-us',who:'Narrator'},mom:{voice:'en-US-MichelleNeural',rate:'-3%',pitch:'-2Hz',who:'Mom (recorded)'},
 s:{voice:'en-US-AriaNeural',rate:'-6%',pitch:'-2Hz',who:'Hab system'},
 /* Dad: write his lines with dialect spelling ("ain't", "son"); step {t:'d'} or a SCHEDULER · DAD line */
 dad:{engine:'kokoro',voice:'am_santa',speed:0.88,lang:'en-us',who:'Dad'}};
const KPY=process.env.KOKORO_PY||'/workspace/tts-venv/bin/python';
const NAME='Avi';
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,'chapters/intro/beats.js'),'utf8'),ctx);const B=ctx.window.GH_INTRO.beats;
/* spoken text: no all-caps words, no symbols the voice would read out */
const KEEP=new Set(['K-2','OK']);
function speak(x){let s=String(x).split('{P}').join(NAME);
 s=s.replace(/\.\.\./g,'\u2026').replace(/\s*\u00b7\s*/g,', ');
 s=s.replace(/\b[A-Z][A-Z0-9'\u2019-]+\b/g,w=>KEEP.has(w)?w:(/^KAY/.test(w)?'Kay'+w.slice(3).toLowerCase():w.toLowerCase()));
 s=s.replace(/(^|[.!?\u2026]\s+)([a-z])/g,(m,p,c)=>p+c.toUpperCase());
 s=s.replace(/kPa\b/g,'kilopascals').replace(/\s+/g,' ').trim();return s}
/* Strip SFX / stage-direction cues from TTS text while keeping them on screen for muted play. */
function stripSfx(x){
 let s=String(x||'').trim();
 if(/^Sound:\s*/i.test(s))return ''; /* pure sound-effect caption (e.g. "Sound: a muffled alarm. A thud through the wall.") */
 s=s.replace(/\[(?:sfx|sound)[^\]]*\]|\((?:sfx|sound|muffled|alarm|thud|hiss|click|beep|buzz|siren|static|hum)[^)]*\)/ig,' ').trim();
 /* Strip leading single-sentence SFX intros like "Click." or "A hiss." or "A muffled alarm." */
 const sfxLead=/^(?:(?:a\s+)?(?:muffled\s+)?(?:alarm|thud(?:\s+through\s+the\s+wall)?|hiss|click|beep|buzz|spark|crack|siren|hum|chime|clunk)\.?\s*)+/i;
 s=s.replace(sfxLead,'').trim();
 return s;
}
/* spoken-only rewording for lines that came out wrong by ear (screen text stays as written) */
const SAY={b6_04:'Then\u2026 what?'};
const lines=[];
B.forEach(b=>(b.steps||[]).forEach((st,i)=>{if(!st.t||!st.x)return;let who=st.t,x=st.x;
 if(st.t==='c'){x=stripSfx(x);if(!x)return;}
 if(st.t==='s'){const m=x.match(/^SCHEDULER\s*\u00b7\s*(MOM|DAD)[^:]*:\s*(.*)$/);if(m){who=m[1]==='MOM'?'mom':'dad';x=m[2]}}
 if(st.t==='m')who='mom';
 if(st.t==='n')who='s';
 if(st.t==='d')who='dad';
 const id='b'+b.n+'_'+String(i).padStart(2,'0');
 const say=SAY[id]||speak(x);
 if(!say)return;
 lines.push({id,beat:b.n,step:i,who,speaker:V[who].who,text:st.x,say,named:st.x.indexOf('{P}')>=0})}));
/* name at the very start of a line causes a hesitation: flag it */
lines.forEach(l=>{if(new RegExp('^'+NAME+'\\b').test(l.say))console.warn('WARN '+l.id+' opens with the name: '+l.say)});
fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(TOOL,'lines.json'),JSON.stringify(lines,null,1));
const MF=path.join(TOOL,'manifest.json');const man=fs.existsSync(MF)?JSON.parse(fs.readFileSync(MF,'utf8')):{};
const args=process.argv.slice(2),force=args.includes('--force'),oi=args.indexOf('--only'),only=oi>=0?new Set(args[oi+1].split(',')):null;
const key=l=>crypto.createHash('sha1').update(JSON.stringify([l.say,V[l.who]])).digest('hex').slice(0,12);
const todo=lines.filter(l=>{const f=path.join(OUT,l.id+'.mp3');if(only)return only.has(l.id);return force||man[l.id]!==key(l)||!fs.existsSync(f)||fs.statSync(f).size<1024});
function run(l){const v=V[l.who],f=path.join(OUT,l.id+'.mp3');return new Promise(res=>{const p=spawn(BIN,['--voice',v.voice,'--rate='+v.rate,'--pitch='+v.pitch,'--text',l.say,'--write-media',f]);p.on('close',c=>res(c===0&&fs.existsSync(f)&&fs.statSync(f).size>=1024))})}
async function one(l){for(let t=1;t<=3;t++){if(await run(l)){man[l.id]=key(l);return true}console.warn('retry '+t+' '+l.id)}console.error('FAILED '+l.id);return false}
/* Kokoro lines: one batch through python, then ffmpeg to mp3 */
const kq=todo.filter(l=>V[l.who].engine==='kokoro');let bad=0;
if(kq.length){const jobs=kq.map(l=>({text:l.say,voice:V[l.who].voice,speed:V[l.who].speed,lang:V[l.who].lang,out:path.join(OUT,l.id+'.wav')}));const jf=path.join(TOOL,'.kokoro-jobs.json');fs.writeFileSync(jf,JSON.stringify(jobs));
 await new Promise(res=>{const p=spawn(KPY,[path.join(TOOL,'kokoro_render.py'),jf],{stdio:'inherit'});p.on('close',res)});fs.unlinkSync(jf);
 for(const l of kq){const w=path.join(OUT,l.id+'.wav'),f=path.join(OUT,l.id+'.mp3');const okk=fs.existsSync(w)&&await new Promise(res=>{const p=spawn('ffmpeg',['-y','-loglevel','error','-i',w,'-ac','1','-b:a','64k',f]);p.on('close',c=>res(c===0))});if(fs.existsSync(w))fs.unlinkSync(w);if(okk&&fs.statSync(f).size>=1024)man[l.id]=key(l);else{bad++;console.error('FAILED '+l.id)}}}
let q=todo.filter(l=>V[l.who].engine!=='kokoro');await Promise.all(Array.from({length:6},async()=>{while(q.length){const l=q.shift();if(!await one(l))bad++}}));
fs.writeFileSync(MF,JSON.stringify(man,null,1));
/* drop clips for lines that no longer exist */
const ids=new Set(lines.map(l=>l.id));fs.readdirSync(OUT).forEach(f=>{if(f.endsWith('.mp3')&&!ids.has(f.slice(0,-4)))fs.unlinkSync(path.join(OUT,f))});
const clips={},named=[];lines.forEach(l=>{if(fs.existsSync(path.join(OUT,l.id+'.mp3'))){clips[l.id]='assets/audio/voice/'+l.id+'.mp3';if(l.named)named.push(l.id)}});
fs.writeFileSync(path.join(ROOT,'chapters/intro/voice.js'),'/* Intro voice clips (generated by tools/voice/make_voices.mjs, do not edit by hand). KAY Ava and Avi Andrew (Edge), narrator Michael (Kokoro), Mom Michelle and hab system Aria (Edge), Dad Santa (Kokoro).\n   named: clips that say the default name (Avi); they are skipped when the player picks another name. */\nwindow.GH_VOICE='+JSON.stringify({name:NAME,clips,named})+';\n');
console.log('lines '+lines.length+', rendered '+(todo.length-bad)+', failed '+bad);process.exit(bad?1:0);
