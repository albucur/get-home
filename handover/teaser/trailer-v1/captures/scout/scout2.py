import sys
from playwright.sync_api import sync_playwright
routes = sys.argv[1:]
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = br.new_context(viewport={'width':1280,'height':720}, device_scale_factor=2)
    pg = ctx.new_page()
    errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(800)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1500)
    print('after start', pg.evaluate('location.hash'))
    for rt in routes:
        pg.evaluate('h=>location.hash=h', rt); pg.wait_for_timeout(1500)
        if rt=='#/b11/4':
            pg.click('[data-demo="plug"]'); pg.wait_for_timeout(1200)
        if rt=='#/b16/7':
            pg.click('#b16sepcone'); pg.wait_for_timeout(2500)
        name = rt.strip('#/').replace('/','_')
        pg.screenshot(path=name+'.png')
        info = pg.evaluate("""(()=>{const q=[...document.querySelectorAll('button,input,select,[role=slider]')].filter(e=>e.offsetParent!==null);return q.map(e=>(e.tagName==='INPUT'?'input['+e.type+']#'+e.id+(e.min?' '+e.min+'..'+e.max+'='+e.value:''):e.tagName.toLowerCase()+'#'+e.id+(e.dataset&&Object.keys(e.dataset).length?' '+JSON.stringify(e.dataset):'')+' "'+(e.textContent||'').trim().slice(0,30)+'"'+(e.disabled?' DISABLED':''))).join('\\n')})()""")
        print('=====', rt, pg.evaluate("document.body.dataset.screen"))
        print(info)
    print('errs', errs)
    br.close()
