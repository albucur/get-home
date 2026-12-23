import sys, os
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import INIT, launch
from playwright.sync_api import sync_playwright
OUT = '/workspace/get-home/trailer-v2/captures/scout'
def dump(pg, tag):
    pg.evaluate('window.__ghScrub && window.__ghScrub()')
    pg.screenshot(path=f'{OUT}/{tag}.png')
    leaks = pg.evaluate('window.__ghLeaks ? window.__ghLeaks() : []')
    txt = pg.evaluate('document.body.innerText').replace('\n', ' / ')
    odd = [w for w in ['Odysseus', 'Avi', 'Yo', 'Yohan'] if w in txt]
    print('=====', tag, 'leaks=', leaks, 'odd=', odd)
    print(txt[:700])
with sync_playwright() as p:
    br = launch(p)
    ctx = br.new_context(viewport={'width':2560,'height':1440}, device_scale_factor=1)
    ctx.add_init_script(INIT)
    pg = ctx.new_page()
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(900)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
    def go(h):
        pg.evaluate('h=>location.hash=h', h); pg.wait_for_timeout(1600)
    # chemistry balance holo
    go('#/b7/6')
    pg.locator('[data-holo="bal_sab"]').first.click(); pg.wait_for_timeout(1500)
    dump(pg, 'bal_sab_holo')
    btns = pg.evaluate("""[...document.querySelectorAll('button')].filter(e=>e.offsetParent!==null).map(e=>JSON.stringify(e.dataset)+'#'+e.id+' '+e.textContent.trim().slice(0,20)+' cls='+e.className).join(' | ')""")
    print('BAL BUTTONS', btns[:1500])
    # stories: scroll to find fullest thumbnail area
    go('#/stories')
    for k in range(1, 7):
        pg.mouse.move(1280, 800); pg.mouse.wheel(0, 900); pg.wait_for_timeout(900)
        dump(pg, f'stories_scroll{k}')
    for h in ['#/b4/1', '#/b5/1', '#/b6/1', '#/b10/1', '#/b11/4']:
        go(h); dump(pg, 'pick_' + h.strip('#/').replace('/', '_'))
    br.close()
