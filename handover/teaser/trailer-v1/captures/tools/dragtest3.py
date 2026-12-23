
import sys, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
with sync_playwright() as p:
    br = launch(p); r = Rec(br, 'dragtest3')
    r.go('#/b10/2')
    loc = r.pg.locator('#b10of'); b = loc.bounding_box(); y = b['y'] + b['height']/2
    r.pg.evaluate("""()=>{window.__ev=[];for(const t of ['pointerdown','mousedown','pointermove','mousemove','pointerup','mouseup','input','change','click'])document.addEventListener(t,e=>{if(window.__ev.length<60)window.__ev.push(t+':'+(e.target.id||e.target.tagName)+':'+(e.buttons!==undefined?e.buttons:'')+':'+Math.round(e.clientX)+','+Math.round(e.clientY))},true)}""")
    x0 = b['x'] + 20
    r.pg.mouse.move(x0, y); r.pg.mouse.down()
    for i in range(1, 11):
        r.pg.mouse.move(x0 + 30*i, y); time.sleep(0.03)
    r.pg.mouse.up()
    print('\n'.join(r.pg.evaluate('window.__ev')))
    print('val', loc.input_value())
    print(r.pg.evaluate("""()=>{const e=document.elementFromPoint(%f,%f);return e.tagName+'#'+e.id+'.'+e.className}""" % (x0+100, y)))
    r.start_clock(); r.done(); br.close()
