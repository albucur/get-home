
import sys, json, time
sys.path.insert(0, '/workspace/get-home/trailer-v1/captures/tools')
from ghrec import *

def jsclick(r, sel):
    # off-screen / pre-roll setup only (never during the recorded window)
    r.pg.locator(sel).first.evaluate('e=>e.click()'); r.pg.wait_for_timeout(700)

def begin(r, route, park=(1300, 1300), pre=()):
    r.go(route)
    for s in pre:
        jsclick(r, s)
    r.park(*park)
    r.pg.mouse.move(park[0] + 1, park[1]); r.pg.mouse.move(*park)
    r.pg.wait_for_timeout(300)
    r.start_clock(); r.mark('start'); r.wait(0.8)

def toy_3b_storm(r):
    begin(r, '#/b3/3', (1300, 1100))
    r.clickel('#b3delbtn', 0.8); r.mark('delete_dead_mast'); r.wait(0.9)
    # shed storm loads: uncheck Grow Lights + Workshop Welder in the STORM column
    r.clickel('[data-st=STORM][data-ld=lights]', 0.7); r.mark('storm_lights_off'); r.wait(0.45)
    r.clickel('[data-st=STORM][data-ld=welder]', 0.45); r.mark('storm_welder_off'); r.wait(0.45)
    # shed night loads: uncheck Grow Lights in the NIGHT column
    r.clickel('[data-st=NIGHT][data-ld=lights]', 0.7); r.mark('night_lights_off'); r.wait(0.5)
    r.clickel('[data-rule=r_storm]', 0.7); r.mark('wire_dust_rule'); r.wait(0.7)
    r.mark('loads_shed')
    r.clickel('#b3run', 0.8); r.mark('run_storm')
    r.wait(4.0)
    r.mark('end')
    print(r.text().split('STATUS')[1][:120] if 'STATUS' in r.text() else r.text()[-400:])

def toy_5b_dish(r):
    begin(r, '#/b5/3', (1290, 1290))
    r.slider('#b5Month', 16, 1.6); r.mark('month_drag'); r.wait(0.5)
    r.slider('#b5Month', 8.5, 1.2); r.wait(0.4)
    r.clickel('[data-beam="2"]', 0.6); r.mark('narrow_beam'); r.wait(0.4)
    r.clickel('[data-step="2"]', 0.5); r.mark('step_2deg'); r.wait(0.4)
    r.clickel('#b5RunScan', 0.6); r.mark('run_scan'); r.wait(5.5)
    r.mark('end')

def toy_6a_winch(r):
    begin(r, '#/b6/2', (1300, 1250))
    r.slider('#slAngle', 62, 1.8); r.mark('raise_aframe'); r.wait(0.6)
    r.clickel('[data-ratio="6"]', 0.7); r.mark('gear_6to1'); r.wait(0.8)
    r.clickel('[data-load=rig]', 0.7); r.mark('drill_rig_load'); r.wait(1.0)
    r.clickel('[data-ratio="12"]', 0.6); r.mark('gear_12to1'); r.wait(1.8)
    r.mark('end')

def toy_8_rover(r):
    begin(r, '#/b8/2', (1300, 1250))
    r.wait(1.6); r.mark('dfs_run')
    r.clickel('[data-st=bfs]', 0.7); r.mark('bfs'); r.wait(2.6)
    r.clickel('[data-st=dijkstra]', 0.6); r.mark('dijkstra'); r.wait(2.6)
    r.clickel('[data-st=astar]', 0.6); r.mark('astar'); r.wait(3.0)
    r.mark('end')

def toy_10a_engine(r):
    begin(r, '#/b10/2', (1300, 1250))
    r.slider('#b10of', 3.4, 1.0); r.mark('of_3.4'); r.wait(0.3)
    r.slider('#b10pc', 40, 0.9); r.mark('pc_40bar'); r.wait(0.3)
    r.slider('#b10th', 80, 0.7); r.mark('throat'); r.wait(0.3)
    r.slider('#b10ep', 749, 2.0); r.mark('bell_expand'); r.wait(2.2)
    r.mark('end')
    t = r.text(); print('LOCKED' if 'LOCKED' in t else 'not locked', [l for l in t.split('\n') if 'PLUME' in l or 'LOCKED' in l][:3])

def toy_11b_pump(r):
    r.go('#/b11/4')
    r.park(1300, 1250); r.pg.mouse.move(1301, 1250); r.pg.mouse.move(1300, 1250); r.pg.wait_for_timeout(300)
    r.start_clock(); r.mark('start'); r.wait(0.6)
    r.clickel('[data-pick=seals]', 0.6); r.mark('pick_seals'); r.wait(0.3)
    r.clickel('[data-pick=wide]', 0.5); r.mark('pick_wide'); r.wait(0.3)
    r.clickel('[data-pick=inducer]', 0.5); r.mark('pick_inducer'); r.wait(0.9)
    r.clickel('#b11openfix', 0.7); r.mark('open_toy'); r.pg.wait_for_timeout(1200); r.wait(0.8)
    r.slider('#b11rpm', 110, 1.3); r.mark('rpm_up_cavitation'); r.wait(1.6)
    r.slider('#b11dp', 10, 1.3); r.mark('widen_pipe'); r.wait(1.0)
    r.slider('#b11h', 6, 1.2); r.mark('raise_head'); r.wait(1.0)
    r.slider('#b11pin', 100, 1.0); r.mark('raise_ullage'); r.wait(1.6)
    r.mark('end')
    t = r.text(); print([l for l in t.split('\n') if 'CAVITATION' in l.upper()][:4])

def toy_13a_pid(r):
    begin(r, '#/b13/2', (1300, 1250))
    r.slider('#b13kp', 4.0, 1.0); r.mark('kp_4'); r.wait(0.3)
    r.clickel('#b13run', 0.6); r.mark('run_p_only'); r.wait(4.2)
    r.slider('#b13kd', 1.6, 1.0); r.mark('add_d'); r.wait(0.4)
    r.clickel('#b13run', 0.6); r.mark('run_pd'); r.wait(4.6)
    r.mark('end')

def toy_hf_swiss(r):
    begin(r, '#/hf/5', (1300, 1250))
    r.wait(0.8); r.mark('holes_aligned')
    for k in ['fatigue', 'norm', 'gti', 'check']:
        r.clickel(f'[data-fix={k}]', 0.6); r.mark('fix_' + k); r.wait(1.0)
    r.wait(1.6)
    r.mark('end')

def scroll(r, dy, dur=1.6):
    n = max(2, int(dur * 30))
    for i in range(n):
        r.pg.mouse.wheel(0, dy / n); time.sleep(dur / n)

def drawer_blueprints(r):
    # straight into the split Live Blueprints; never the Main Deck (its "Stowaway" tile)
    begin(r, '#/draw/bernoulli', (1000, 1250))
    r.slider('#sl_d', 0.40, 1.8); r.mark('bernoulli_throat_narrow'); r.wait(0.7)
    r.slider('#sl_d', 0.72, 1.4); r.mark('bernoulli_throat_wide'); r.wait(0.5)
    r.slider('#sl_r', 0.84, 1.0); r.mark('bernoulli_reliability'); r.wait(0.8)
    r.go('#/draw/cryo_tank', 1400); r.park(1000, 1250); r.mark('cryo_tank'); r.wait(0.7)
    r.slider('#sl_t', 265, 2.2); r.mark('cryo_warm'); r.wait(0.8)
    r.slider('#sl_w', 8.5, 1.0); r.mark('cryo_thicker_wall'); r.wait(0.8)
    r.go('#/code', 1400); r.park(1300, 800); r.mark('code'); r.wait(0.9)
    scroll(r, 1500, 2.2); r.mark('code_scroll'); r.wait(0.8)
    r.go('#/stories', 1400); r.park(1300, 800); r.mark('stories'); r.wait(0.9)
    scroll(r, 1400, 2.2); r.mark('stories_scroll'); r.wait(1.0)
    r.mark('end')

def toy_16c_aero(r):
    begin(r, '#/b16/7', (1300, 1250))
    r.clickel('#b16sepcone', 0.8); r.mark('separate_crew_cone'); r.pg.wait_for_timeout(1500); r.wait(1.2)
    if not r.pg.locator('[data-method=aero]').first.evaluate("e=>e.classList.contains('sel')"):
        r.clickel('[data-method=aero]', 0.6)
    r.mark('aerobraking'); r.wait(0.5)
    r.slider('#b16dip', 100, 1.4); r.mark('dip_100km'); r.wait(0.6)
    r.clickel('#b16fly', 0.6); r.mark('fly_arrival'); r.wait(5.0)
    r.mark('end')
    t = r.text(); print([l for l in t.split('\n') if 'CAPTURE' in l.upper() or 'SWINGS' in l.upper() or 'HEAT' in l.upper()][:5])

CLIPS = {k: v for k, v in dict(globals()).items() if k.startswith('toy_') or k.startswith('drawer_')}

if __name__ == '__main__':
    out = {}
    with sync_playwright() as p:
        br = launch(p)
        for name in sys.argv[1:]:
            r = Rec(br, name)
            try:
                CLIPS[name](r)
            except Exception as e:
                print('CLIP ERROR', name, repr(e))
                r.errs.append('clip:' + repr(e))
                try: r.pg.screenshot(path=f'/workspace/get-home/trailer-v1/captures/raw/err_{name}.png')
                except Exception: pass
                r.marks.setdefault('end', round(time.time() - r.t0, 2))
            out[name] = r.done()
            out[name]['raw'] = str(out[name]['raw'])
            print(json.dumps({k: v for k, v in out[name].items() if k != 'marks'}), json.dumps({k: v for k, v in out[name]['marks'].items() if '@' not in k}))
        br.close()
    prev = {}
    try: prev = json.load(open('/workspace/get-home/trailer-v1/captures/raw/last_run.json'))
    except Exception: pass
    prev.update(out)
    json.dump(prev, open('/workspace/get-home/trailer-v1/captures/raw/last_run.json', 'w'), indent=1, default=str)
