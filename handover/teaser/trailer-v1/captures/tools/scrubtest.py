
import sys
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *
with sync_playwright() as p:
    br = launch(p); r = Rec(br, 'scrubtest')
    for rt in ['#/deck','#/b5/3','#/b8/2','#/draw/bernoulli','#/code','#/stories','#/blueprints','#/b3/3']:
        r.go(rt)
        txt = r.text()
        import re
        hits = [m.group(0) for m in re.finditer(r'.{0,30}(\bavi\b|stowaway|\byo\b|yohan|engineer).{0,30}', txt, re.I)]
        print(rt, 'leaks=', r.pg.evaluate('window.__ghLeaks()'), 'hits=', hits)
    r.pg.evaluate("location.hash='#/b5/3'"); r.pg.wait_for_timeout(1500)
    print('5b next btn:', r.pg.locator('#next').inner_text())
    r.pg.screenshot(path='/workspace/get-home/trailer-v1/captures/probe/scrub_b5.png')
    r.go('#/deck'); r.pg.screenshot(path='/workspace/get-home/trailer-v1/captures/probe/scrub_deck.png')
    r.start_clock(); print(r.done())
    br.close()
