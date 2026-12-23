import sys
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import INIT, launch
from playwright.sync_api import sync_playwright
OUT = '/workspace/get-home/trailer-v2/captures/scout'
with sync_playwright() as p:
    br = launch(p)
    ctx = br.new_context(viewport={'width':2560,'height':1440}, device_scale_factor=1)
    ctx.add_init_script(INIT)
    pg = ctx.new_page()
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(900)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
    pg.evaluate("location.hash='#/stories'"); pg.wait_for_timeout(1600)
    info = pg.evaluate("""(()=>{const els=[...document.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+20 && /(auto|scroll)/.test(getComputedStyle(e).overflowY));return els.map(e=>e.tagName+'.'+e.className+' '+e.clientHeight+'/'+e.scrollHeight).join(' | ')})()""")
    print('SCROLLERS', info)
    for k, frac in enumerate([0.0, 0.12, 0.2, 0.28, 0.36, 0.45]):
        pg.evaluate("""f=>{const els=[...document.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+20 && /(auto|scroll)/.test(getComputedStyle(e).overflowY));els.sort((a,b)=>b.scrollHeight-a.scrollHeight);const e=els[0]; if(e) e.scrollTop=(e.scrollHeight-e.clientHeight)*f;}""", frac)
        pg.mouse.move(2400, 700)
        pg.wait_for_timeout(800)
        pg.evaluate('window.__ghScrub && window.__ghScrub()')
        pg.screenshot(path=f'{OUT}/stories_pos{k}.png')
        print(k, frac, pg.evaluate('document.body.innerText').replace('\n',' / ')[100:260], 'leaks', pg.evaluate('window.__ghLeaks()'))
    br.close()
