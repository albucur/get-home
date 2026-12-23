
import sys, json
from playwright.sync_api import sync_playwright
JS = r"""
() => {
  const out = [];
  document.querySelectorAll('button,input,select,[role=button],[data-demo],a.btn,.chip,.toggle').forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || getComputedStyle(e).visibility==='hidden') return;
    out.push([e.tagName, e.id, (typeof e.className==='string'?e.className:''), [...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'='+a.value).join(' '), e.type||'', e.checked===undefined?'':e.checked, e.type==='range'?(e.min+'..'+e.max+'='+e.value):'', (e.innerText||e.value||'').trim().replace(/\s+/g,' ').slice(0,60), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)].join(' | '));
  });
  return out;
}
"""
rt = sys.argv[1]; extra = sys.argv[2:]
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = br.new_context(viewport={'width':2560,'height':1440})
    pg = ctx.new_page()
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(900)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1400)
    pg.evaluate('h=>location.hash=h', rt); pg.wait_for_timeout(1600)
    for x in extra:
        if x.startswith('wait:'): pg.wait_for_timeout(int(x[5:])); continue
        if x.startswith('shot:'): pg.screenshot(path=x[5:]); continue
        if x.startswith('range:'):
            _, sel, v = x.split(':'); pg.locator(sel).fill(v); pg.wait_for_timeout(400); continue
        try: pg.locator(x).first.click(timeout=3000)
        except Exception as e: print('CLICK FAIL', x, str(e)[:200])
        pg.wait_for_timeout(800)
    print('\n'.join(pg.evaluate(JS)))
    print('----TEXT----'); print(pg.evaluate('document.body.innerText'))
    br.close()
