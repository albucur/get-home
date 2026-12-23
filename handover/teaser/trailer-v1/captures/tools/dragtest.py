
import sys, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
with sync_playwright() as p:
    br = launch(p); r = Rec(br, 'dragtest')
    r.go('#/b10/2')
    loc = r.pg.locator('#b10of')
    print('box', loc.bounding_box(), 'val', loc.input_value())
    print(r.slider('#b10of', 3.4, 1.0))
    print('after', loc.input_value())
    b = loc.bounding_box()
    r.pg.mouse.click(b['x'] + b['width']*0.6, b['y'] + b['height']/2); time.sleep(0.3)
    print('after click', loc.input_value())
    # keyboard
    loc.focus(); r.pg.keyboard.press('ArrowRight'); time.sleep(0.2)
    print('after arrow', loc.input_value())
    r.start_clock(); print(r.done()['raw'])
    br.close()
