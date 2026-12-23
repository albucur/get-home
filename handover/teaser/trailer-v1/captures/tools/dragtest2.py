
import sys, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
def X(b, v, mn, mx, inset): return b['x'] + inset + (v-mn)/(mx-mn) * (b['width'] - 2*inset)
with sync_playwright() as p:
    br = launch(p); r = Rec(br, 'dragtest2')
    r.go('#/b10/2')
    loc = r.pg.locator('#b10of'); b = loc.bounding_box(); y = b['y'] + b['height']/2
    # A: press on thumb, move slowly
    x0 = X(b, 2.5, 2.5, 4.0, b['height']*0.5)
    r.pg.mouse.move(x0, y); r.pg.mouse.down()
    for i in range(1, 31):
        r.pg.mouse.move(x0 + (X(b, 3.4, 2.5, 4, b['height']*0.5)-x0)*i/30, y); time.sleep(0.05)
    print('A during', loc.input_value())
    r.pg.mouse.up(); print('A after up', loc.input_value())
    # B: press, move, check buttons
    r.pg.mouse.move(x0, y); r.pg.mouse.down(); time.sleep(0.2)
    r.pg.mouse.move(x0+200, y, steps=20); time.sleep(0.2)
    print('B', loc.input_value())
    r.pg.mouse.up(); print('B up', loc.input_value())
    r.start_clock(); r.done(); br.close()
