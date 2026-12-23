import sys, json, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *

def toy_3b_storm(r):
    r.go('#/b3/3'); r.park(1300, 1300); r.start_clock(); r.mark('start')
    r.wait(0.8)
    r.clickel('#b3delbtn', 0.8); r.mark('delete_dead_mast'); r.wait(0.9)
    # shed storm loads: untick Grow Lights + Workshop in STORM column (last two storm checkboxes)
    cbs = r.pg.locator('input[type=checkbox]')
    n = cbs.count(); print('checkboxes', n)
    r.mark('loads_before')
    r.wait(2.0)
    r.clickel('#b3run', 0.8); r.mark('run_storm'); r.wait(4.5)
    r.mark('end')

def toy_5b_dish(r):
    r.go('#/b5/3'); r.park(1290, 1290); r.start_clock(); r.mark('start')
    r.wait(0.7)
    r.slider('#b5Month', 16, 1.6); r.mark('month_drag'); r.wait(0.5)
    r.slider('#b5Month', 8.5, 1.2); r.wait(0.4)
    r.clickel('[data-beam="2"]', 0.6); r.mark('narrow_beam'); r.wait(0.4)
    r.clickel('[data-step="2"]', 0.5); r.mark('step_2deg'); r.wait(0.4)
    r.clickel('#b5RunScan', 0.6); r.mark('run_scan'); r.wait(5.0)
    r.mark('end')

CLIPS = {k: v for k, v in dict(globals()).items() if k.startswith('toy_') or k.startswith('drawer_')}

if __name__ == '__main__':
    out = {}
    with sync_playwright() as p:
        br = launch(p)
        for name in sys.argv[1:]:
            r = Rec(br, name)
            CLIPS[name](r)
            out[name] = r.done()
            print(json.dumps(out[name], default=str))
        br.close()
    json.dump(out, open('/workspace/get-home/trailer-v1/captures/raw/last_run.json', 'w'), indent=1, default=str)
