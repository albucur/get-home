
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('chapters/intro/beats.js',[
("  {act:'tape',p:'SEAL IT: DRAG THE TAPE ALONG THE WHOLE SEAM.'},",
 "  {act:'pick',use:'tear',p:'PICK WHAT TO SEAL IT WITH.'},\n  {act:'tape',p:'SEAL IT: DRAG THE TAPE ALONG THE WHOLE SEAM.'},"),
])
ed('chapters/intro/intro.js',[
("  W.handoff=()=>{",
 """  /* the parts picker (M11): pick the right thing before the hands-on step; wrong picks get KAY's reason */
  W.pick=()=>{const s=beat.steps[st.i-1]||{},U=GH_PARTS.uses[s.use||'tear'];
   const open=()=>GH.picker({title:U.title,ask:U.ask,set:U.set,onPick:k=>{const okk=k===U.answer;const line=okk?U.right:U.wrong[k];st.shown.push({t:'a',x:GH_PARTS.items[k].name+'.'});st.shown.push({t:'k',x:line});renderLines();
     if(okk){SFX('ok');st.picked=k;setTimeout(()=>finish('pick'),700)}return {ok:okk,line}}});
   const w=$('#wl');if(w&&!w.querySelector('#pkopen'))w.insertAdjacentHTML('afterbegin','<div class="row" style="margin-bottom:10px"><button class="b pri" id="pkopen" type="button">PICK YOUR TOOL OR PART</button></div>');
   const b=$('#pkopen');if(b)b.onclick=()=>{if(st.pending==='pick')open()};st.openPick=open;open()};
  W.handoff=()=>{"""),
("   if(a==='tape'){st.tapeAll();return}}","   if(a==='tape'){st.tapeAll();return}\n   if(a==='pick'){if(!document.getElementById('gh-dlg'))st.openPick();GH_HOOKS.picker.pick(GH_PARTS.uses.tear.answer);return}}"),
])
