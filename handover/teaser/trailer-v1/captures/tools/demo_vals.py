
import sys
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
routes = {'#/b10/2': [], '#/b13/2': [], '#/b6/2': [], '#/b16/7': ['#b16sepcone'], '#/b11/4': ['[data-pick=seals]','[data-pick=wide]','[data-pick=inducer]','#b11openfix'], '#/b5/3': [], '#/b8/2': [], '#/hf/5': []}
with sync_playwright() as p:
    br = launch(p); r = Rec(br, 'demovals')
    for rt, pre in routes.items():
        r.go(rt)
        for s in pre:
            r.pg.locator(s).first.click(); r.pg.wait_for_timeout(900)
        try:
            r.pg.locator('[data-demo=ans]').click(); r.pg.wait_for_timeout(1200)
        except Exception as e: print('no ans', e)
        vals = r.pg.evaluate("""()=>[...document.querySelectorAll('input[type=range]')].map(e=>e.id+'='+e.value+' ('+e.min+'..'+e.max+')')""")
        on = r.pg.evaluate("""()=>[...document.querySelectorAll('button')].filter(b=>/\\b(on|sel|ok|done)\\b/.test(b.className)).map(b=>b.className+' '+b.innerText.trim().slice(0,30))""")
        print(rt, vals, on)
        t = r.text().split('\n')
        print('   ', ' | '.join(x for x in t if any(k in x.upper() for k in ['GREEN','LOCK','STATUS','RESULT','CAVIT','SETTL','CAPTURE','BLOCK','SURVIV','UPRIGHT','NOMINAL']))[:600])
        r.pg.screenshot(path='/workspace/get-home/trailer-v1/captures/probe/demo_'+rt.replace('#/','').replace('/','_')+'.png')
    r.start_clock(); r.done(); br.close()
