
R='/workspace/get-home/app/'
def ed(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(f,a[:70])
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('assets/js/kit/deck.js',[
(" GH.buildDone=n=>PW_STORE.isDone(n);"," GH.buildDone=n=>!!(LS('gh.hab',{})['b'+n]||{}).decrypted; /* played through, not the vault's demo defaults */"),
("  return c.builds.every(n=>PW_STORE.isDone(n))&&(!c.recap||!!LS('gh.legs',{})[c.id])};","  return c.builds.every(GH.buildDone)&&(!c.recap||!!LS('gh.legs',{})[c.id])};"),
("const items=c.play.concat(c.recap&&c.builds.every(n=>PW_STORE.isDone(n))?","const items=c.play.concat(c.recap&&c.builds.every(GH.buildDone)?"),
])
