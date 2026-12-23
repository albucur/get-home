
import sys, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
with sync_playwright() as p:
    br = launch(p)
    for dsf, vp in [(1, {'width':2560,'height':1440}), (2, {'width':1280,'height':720})]:
        ctx = br.new_context(viewport=vp, device_scale_factor=dsf)
        pg = ctx.new_page()
        pg.goto(BASE); pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
        pg.reload(); pg.wait_for_timeout(900); pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
        pg.evaluate("location.hash='#/b10/2'"); pg.wait_for_timeout(1500)
        loc = pg.locator('#b10of'); b = loc.bounding_box(); y = b['y'] + b['height']/2
        x0 = b['x'] + 20
        pg.mouse.move(x0, y); pg.mouse.down()
        for i in range(1, 11):
            pg.mouse.move(x0 + 30*i, y); time.sleep(0.03)
        pg.mouse.up()
        print('dsf', dsf, 'val', loc.input_value(), 'box', b)
        ctx.close()
    br.close()
