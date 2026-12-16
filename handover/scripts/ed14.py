
import glob
for f in glob.glob('/workspace/get-home/app/tests/m*.test.mjs'):
    s=open(f,encoding='utf8').read();o=s
    s=s.replace("await go('#/intro/10',500);await p.evaluate(()=>{for(let i=0;i<30;i++){const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()}});await wait(400);",
      "await go('#/intro/10',500);for(let i=0;i<30;i++){if(await p.$('a[href=\"#/hab/1/1\"]'))break;await p.evaluate(()=>{const h=GH_HOOKS.intro;if(h.pending)h.act();else h.next()});await wait(250)}await wait(400);")
    s=s.replace("await go('#/code',700);const c0=await hook('code');","await p.evaluate(()=>{PW_STORE.done(1);PW_STORE.done(2)});await go('#/code',700);const c0=await hook('code');")
    s=s.replace("await p.evaluate(()=>PW_SC_ORDER.forEach(n=>PW_STORE.done(n)));await go('#/deck');await go('#/memories');","await p.evaluate(()=>{PW_SC_ORDER.forEach(n=>PW_STORE.done(n));localStorage.setItem('gh.hab',JSON.stringify({b1:{decrypted:1},b2:{decrypted:1}}))});await go('#/deck');await go('#/memories');")
    if s!=o: open(f,'w',encoding='utf8').write(s); print('edited',f)
