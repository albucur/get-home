from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = br.new_context(viewport={'width':1280,'height':720}, device_scale_factor=2)
    pg = ctx.new_page()
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
    pg.reload(); pg.wait_for_timeout(800)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1500)
    for rt in ['#/b3/3','#/blueprints','#/b5/3','#/deck','#/b8/2','#/b13/2','#/hf/5','#/b16/7','#/stories','#/code','#/b6/2','#/b10/2','#/b11/4','#/draw/bernoulli','#/draw/cryo_tank']:
        pg.evaluate('h=>location.hash=h', rt); pg.wait_for_timeout(1500)
        if rt=='#/b11/4': pg.click('[data-demo="plug"]'); pg.wait_for_timeout(1000)
        print(rt, pg.evaluate("(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/\\bavi\\b|stowaway|\\byo\\b|yohan|descent log/i.test(n.textContent)){const e=n.parentElement;const r=e.getBoundingClientRect();out.push(e.tagName+'.'+e.className+' vis='+(e.offsetParent!==null)+' y='+Math.round(r.top)+' :: '+n.textContent.trim().slice(0,70))}}return out})()"))
    br.close()
