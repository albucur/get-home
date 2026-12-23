import time, subprocess
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = br.new_context(viewport={'width':2560,'height':1440}, device_scale_factor=1,
        record_video_dir='raw', record_video_size={'width':2560,'height':1440})
    pg = ctx.new_page()
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(800)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1000)
    pg.evaluate("location.hash='#/b10/2'"); pg.wait_for_timeout(1000)
    for i in range(40):
        pg.mouse.move(400+i*10, 300+i*3); time.sleep(0.05)
    path = pg.video.path()
    ctx.close(); br.close()
print(path)
