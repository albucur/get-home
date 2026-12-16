
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('assets/js/core/app.js',[
("  else if(t.length>=2&&t[t.length-2].h===h){t.pop();",
 "  else if(!linkNav&&t.length>=2&&t[t.length-2].h===h){t.pop();"),
(" function track(h){let t=trail();const f=fam(h);let reopened=null;",
 " /* linkNav: the change came from an in-app link or button (forward), so never read it as the browser's Back (v05 fix) */\n let linkNav=false;document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^=\"#\"]');if(a){linkNav=true;setTimeout(()=>{linkNav=false},400)}},true);\n function track(h){let t=trail();const f=fam(h);let reopened=null;const ln=linkNav;linkNav=false;"),
("  else if(!linkNav&&t.length>=2","  else if(!ln&&t.length>=2"),
])
ed('assets/js/core/store.js',[("function fresh(){return {ch:{1:{built:true,subs:{1:true}},2:{built:true,subs:{1:true}}}}}","function fresh(){return {ch:{}}} /* v05: a new game starts with nothing decrypted; laws decrypt as the builds are played */")])
