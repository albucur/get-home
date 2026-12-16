
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('tools/voice/make_voices.mjs',[
("/* Get Home intro voices: one MP3 per spoken intro line, made with Microsoft Edge neural voices (edge-tts).",
 "/* Get Home intro voices: one MP3 per spoken intro line. Edge neural voices (edge-tts) for KAY, Avi, Mom and the hab system; Kokoro-82M (local, Apache-2.0) for the narrator and Dad.\n   Final cast (Gerry, 15 Dec 2026): voice-samples/round3/picks.md FINAL CAST. Kokoro runs through tools/voice/kokoro_render.py (python: KOKORO_PY, default /workspace/tts-venv/bin/python) and ffmpeg."),
("const V={k:{voice:'en-US-AvaMultilingualNeural',rate:'+0%',pitch:'-2Hz',who:'KAY'},a:{voice:'en-US-AndrewMultilingualNeural',rate:'+4%',pitch:'+2Hz',who:'Avi'},\n c:{voice:'en-US-BrianMultilingualNeural',rate:'+0%',pitch:'+0Hz',who:'Narrator'},mom:{voice:'en-US-EmmaMultilingualNeural',rate:'+0%',pitch:'+0Hz',who:'Mom (recorded)'},\n s:{voice:'en-AU-WilliamMultilingualNeural',rate:'+0%',pitch:'+0Hz',who:'Hab system'}};",
 "const V={k:{voice:'en-US-AvaMultilingualNeural',rate:'+0%',pitch:'-2Hz',who:'KAY'},a:{voice:'en-US-AndrewMultilingualNeural',rate:'+4%',pitch:'+2Hz',who:'Avi'},\n c:{engine:'kokoro',voice:'am_michael',speed:1.0,lang:'en-us',who:'Narrator'},mom:{voice:'en-US-MichelleNeural',rate:'-3%',pitch:'-2Hz',who:'Mom (recorded)'},\n s:{voice:'en-US-AriaNeural',rate:'-6%',pitch:'-2Hz',who:'Hab system'},\n /* Dad: write his lines with dialect spelling (\"ain't\", \"son\"); step {t:'d'} or a SCHEDULER \u00b7 DAD line */\n dad:{engine:'kokoro',voice:'am_santa',speed:0.88,lang:'en-us',who:'Dad'}};\nconst KPY=process.env.KOKORO_PY||'/workspace/tts-venv/bin/python';"),
("if(st.t==='s'){const m=x.match(/^SCHEDULER\\s*\\u00b7\\s*MOM[^:]*:\\s*(.*)$/);if(m){who='mom';x=m[1]}}",
 "if(st.t==='s'){const m=x.match(/^SCHEDULER\\s*\\u00b7\\s*(MOM|DAD)[^:]*:\\s*(.*)$/);if(m){who=m[1]==='MOM'?'mom':'dad';x=m[2]}}\n  if(st.t==='d')who='dad';"),
("let q=todo.slice(),bad=0;await Promise.all(",
 "/* Kokoro lines: one batch through python, then ffmpeg to mp3 */\nconst kq=todo.filter(l=>V[l.who].engine==='kokoro');let bad=0;\nif(kq.length){const jobs=kq.map(l=>({text:l.say,voice:V[l.who].voice,speed:V[l.who].speed,lang:V[l.who].lang,out:path.join(OUT,l.id+'.wav')}));const jf=path.join(TOOL,'.kokoro-jobs.json');fs.writeFileSync(jf,JSON.stringify(jobs));\n await new Promise(res=>{const p=spawn(KPY,[path.join(TOOL,'kokoro_render.py'),jf],{stdio:'inherit'});p.on('close',res)});fs.unlinkSync(jf);\n for(const l of kq){const w=path.join(OUT,l.id+'.wav'),f=path.join(OUT,l.id+'.mp3');const okk=fs.existsSync(w)&&await new Promise(res=>{const p=spawn('ffmpeg',['-y','-loglevel','error','-i',w,'-ac','1','-b:a','64k',f]);p.on('close',c=>res(c===0))});if(fs.existsSync(w))fs.unlinkSync(w);if(okk&&fs.statSync(f).size>=1024)man[l.id]=key(l);else{bad++;console.error('FAILED '+l.id)}}}\nlet q=todo.filter(l=>V[l.who].engine!=='kokoro');await Promise.all("),
("Edge neural TTS; KAY Ava, Avi Andrew, narrator Brian, Mom Emma, hab system William.","KAY Ava and Avi Andrew (Edge), narrator Michael (Kokoro), Mom Michelle and hab system Aria (Edge), Dad Santa (Kokoro)."),
])
ed('chapters/intro/beats.js',[
("  {t:'k',x:'Then we get all four of you home. The return ship is in orbit. The ride up to it is outside.'}]},",
 "  {t:'k',x:'Then we get all four of you home. The Argo is still up in orbit, waiting for us. The ride up to it is outside.'},\n  {t:'a',x:'Argo. Like Jason and the Argonauts?'},\n  {t:'k',x:'Same name. Jason sailed out, grabbed his prize, and sailed home.'},\n  {t:'k',x:'We signed up for that story. Turns out we\\u2019re in the Odyssey.'},\n  {t:'a',x:'The one where it takes ten years to get home.'},\n  {t:'k',x:'Let\\u2019s beat that.'}]},"),
])
