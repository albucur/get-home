from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = br.new_context(viewport={'width':1280,'height':720}, device_scale_factor=2)
    pg = ctx.new_page()
    pg.goto('http://127.0.0.1:8891/index.html')
    pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1');localStorage.setItem('gh.name','Engineer')")
    pg.reload(); pg.wait_for_timeout(800)
    pg.get_by_text('TAP TO START').click(); pg.wait_for_timeout(1500)
    for rt in ['#/b3/3','#/blueprints','#/b5/3','#/deck']:
        pg.evaluate('h=>location.hash=h', rt); pg.wait_for_timeout(1200)
        print(rt, pg.evaluate("(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/\\bavi\\b/i.test(n.textContent)){const e=n.parentElement;out.push(e.tagName+'.'+e.className+'#'+e.id+' vis='+(e.offsetParent!==null)+' :: '+n.textContent.trim().slice(0,80))}}return out})()"))
    br.close()
