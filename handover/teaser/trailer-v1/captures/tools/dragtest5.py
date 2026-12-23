
import sys, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
with sync_playwright() as p:
    br = launch(p)
    ctx = br.new_context(viewport={'width':2560,'height':1440})
    pg = ctx.new_page()
    pg.goto(BASE); pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(900); pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
    for rt, sel in [('#/b10/2','#b10of'), ('#/b5/3','#b5Month'), ('#/b6/2','#slAngle'), ('#/draw/bernoulli','#sl_d')]:
        pg.evaluate("h=>location.hash=h", rt); pg.wait_for_timeout(1500)
        loc = pg.locator(sel); b = loc.bounding_box(); y = b['y'] + b['height']/2
        pg.evaluate("""s=>{window.__n=0; window.__same=[]; document.addEventListener('input',e=>{window.__n++; window.__same.push(e.target===window.__el0)},true); window.__el0=document.querySelector(s);}""", sel)
        x0 = b['x'] + b['width']*0.3
        pg.mouse.move(x0, y); pg.mouse.down(); time.sleep(0.1)
        vals=[loc.input_value()]
        for i in range(1, 11):
            pg.mouse.move(x0 + b['width']*0.04*i, y); time.sleep(0.05); vals.append(loc.input_value())
        pg.mouse.up()
        print(rt, sel, 'inputs', pg.evaluate('window.__n'), 'sameEl', pg.evaluate('window.__same'), vals, 'css', pg.evaluate("s=>{const c=getComputedStyle(document.querySelector(s));return c.pointerEvents+' '+c.touchAction+' '+c.appearance}", sel))
    ctx.close(); br.close()
