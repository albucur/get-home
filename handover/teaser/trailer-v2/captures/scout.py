import sys, os
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import INIT, launch
from playwright.sync_api import sync_playwright
OUT = '/workspace/get-home/trailer-v2/captures/scout'
os.makedirs(OUT, exist_ok=True)
routes = sys.argv[1:]
with sync_playwright() as p:
    br = launch(p)
    ctx = br.new_context(viewport={'width':2560,'height':1440}, device_scale_factor=1)
    ctx.add_init_script(INIT)
    pg = ctx.new_page()
    errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(900)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
    for rt in routes:
        pg.evaluate('h=>location.hash=h', rt); pg.wait_for_timeout(1600)
        pg.evaluate('window.__ghScrub && window.__ghScrub()')
        name = rt.strip('#/').replace('/','_')
        pg.screenshot(path=f'{OUT}/{name}.png')
        info = pg.evaluate("""(()=>{const q=[...document.querySelectorAll('button,input,select,[role=slider],a')].filter(e=>e.offsetParent!==null);return q.map(e=>(e.tagName==='INPUT'?'input['+e.type+']#'+e.id+(e.min?' '+e.min+'..'+e.max+'='+e.value:''):e.tagName.toLowerCase()+'#'+e.id+(e.dataset&&Object.keys(e.dataset).length?' '+JSON.stringify(e.dataset):'')+' "'+(e.textContent||'').trim().slice(0,40)+'"'+(e.disabled?' DISABLED':''))).join(' | ')})()""")
        leaks = pg.evaluate('window.__ghLeaks ? window.__ghLeaks() : []')
        print('=====', rt, 'leaks=', leaks)
        print(pg.evaluate('document.body.innerText').replace('\n',' / ')[:500])
        print(info[:1500])
    print('errs', errs)
    br.close()
