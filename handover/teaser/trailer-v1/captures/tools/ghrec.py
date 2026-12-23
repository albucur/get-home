# Get Home trailer capture helper: 2560x1440 viewport (dsf 1 => same layout as 1280x720 @2x, native 2K frames),
# Demo Mode on, demo helper strip hidden, name-free labels (AVI -> ENGINEER), glowing steel-white/orange cursor.
import time, os, json, subprocess
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8891/index.html'
RAW = '/workspace/get-home/trailer-v1/captures/raw'

INIT = r"""
(() => {
  const css = `
  .demostrip{display:none !important}
  #ghcur{position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none;opacity:0;transition:opacity .3s}
  #ghcur.on{opacity:1}
  #ghcur .ring{position:absolute;left:-26px;top:-26px;width:52px;height:52px;border-radius:50%;border:3px solid rgba(255,106,26,.85);box-shadow:0 0 22px 6px rgba(255,106,26,.45), inset 0 0 12px rgba(79,216,235,.35);transition:transform .12s}
  #ghcur.down .ring{transform:scale(.72);border-color:rgba(79,216,235,.95);box-shadow:0 0 26px 8px rgba(79,216,235,.55)}
  #ghcur .arr{position:absolute;left:-4px;top:-4px;width:40px;height:52px;filter:drop-shadow(0 0 8px rgba(188,208,238,.9)) drop-shadow(0 2px 3px rgba(0,0,0,.8))}
  `;
  const install = () => {
    if (!document.head || document.getElementById('ghcurstyle')) return;
    const s = document.createElement('style'); s.id = 'ghcurstyle'; s.textContent = css; document.head.appendChild(s);
    const c = document.createElement('div'); c.id = 'ghcur';
    c.innerHTML = '<div class="ring"></div><svg class="arr" viewBox="0 0 20 26"><path d="M1 1 L1 21 L6.2 16.2 L9.6 23.6 L13.2 22 L9.8 14.8 L17 14.4 Z" fill="#E6EEFB" stroke="#0B1426" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    document.body.appendChild(c);
    let shown = false;
    addEventListener('mousemove', e => { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; if(!shown){shown=true;c.classList.add('on');} }, true);
    addEventListener('mousedown', () => c.classList.add('down'), true);
    addEventListener('mouseup', () => c.classList.remove('down'), true);
    // capture-only, name-free labels for a shareable trailer (never touches the app on disk):
    // speaker tag AVI -> ENGINEER, "TEST THE EARTH LINK WITH YO" -> "TEST THE EARTH LINK", any Stowaway / Yo string scrubbed.
    const RULES = [
      [/TEST THE EARTH LINK WITH YO\b/gi, 'TEST THE EARTH LINK'],
      [/\bAVI\b/g, 'ENGINEER'], [/\bAvi\b/g, 'Engineer'], [/\bavi\b/g, 'engineer'],
      [/Nozzle tuned — Yo has something to show you on the test stand[.]/g, 'Nozzle tuned — ready for static fire.'],
      [/\bthe stowaway\b/gi, ''], [/\bstowaway\b/gi, ''],
      [/\s*\bwith (YO|Yo)\b/g, ''], [/\b(YO|Yo)\b/g, ''],
      [/\bYohan\b/gi, ''],
    ];
    const scrub = (t) => { let o = t; for (const [re, rep] of RULES) o = o.replace(re, rep); return o; };
    const ATTRS = ['title', 'aria-label', 'placeholder', 'alt', 'value'];
    const fix = () => {
      if (!document.body) return;
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { const t = n.textContent; const o = scrub(t); if (o !== t) n.textContent = o; }
      document.querySelectorAll('[title],[aria-label],[placeholder],[alt],input[type=button],input[type=submit]').forEach(e => {
        for (const a of ATTRS) { if (e.hasAttribute(a)) { const t = e.getAttribute(a); const o = scrub(t); if (o !== t) e.setAttribute(a, o); } }
      });
    };
    window.__ghScrub = fix;
    window.__ghLeaks = () => {
      const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { const e = n.parentElement; if (!e || e.offsetParent === null) continue;
        if (/\bavi\b|stowaway|\byo\b|yohan/i.test(n.textContent)) out.push(n.textContent.trim().slice(0, 80)); }
      return out;
    };
    let q = false;
    new MutationObserver(() => { if (q) return; q = true; try { fix(); } finally { q = false; } }).observe(document.documentElement, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter: ATTRS});
    fix();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install); else install();
})();
"""

class Rec:
    def __init__(self, br, name):
        self.name = name
        self.ctx = br.new_context(viewport={'width':2560,'height':1440}, device_scale_factor=1,
                                  record_video_dir=RAW, record_video_size={'width':2560,'height':1440})
        self.ctx.add_init_script(INIT)
        self.pg = self.ctx.new_page()
        self.errs = []
        self.pg.on('pageerror', lambda e: self.errs.append(str(e)))
        self.pg.on('console', lambda m: self.errs.append('console:'+m.text) if m.type == 'error' else None)
        self.pg.goto(BASE)
        self.pg.evaluate("localStorage.clear();localStorage.setItem('gh.demo','1');localStorage.setItem('gh.mute','1')")
        self.pg.reload(); self.pg.wait_for_timeout(900)
        self.pg.get_by_text('TAP TO START').click(); self.pg.wait_for_timeout(1400)
        self.mx, self.my = 1280, 760
        self.marks = {}
        self.t_created = time.time()
        self.t0 = self.t_created
        self.leaklog = []
    def go(self, h, wait=1600):
        self.pg.evaluate('h=>location.hash=h', h); self.pg.wait_for_timeout(wait)
    def mark(self, label):
        self.marks[label] = round(time.time() - self.t0, 2)
        self.marks[label + '@wall'] = time.time()
        try:
            lk = self.pg.evaluate('window.__ghLeaks ? window.__ghLeaks() : ["noscrub"]')
            if lk: self.leaklog.append({'mark': label, 'leaks': lk})
        except Exception as e:
            self.leaklog.append({'mark': label, 'err': str(e)})
    def start_clock(self):
        self.t0 = time.time()
    def park(self, x, y):
        self.pg.mouse.move(x, y); self.mx, self.my = x, y
    def move(self, x, y, dur=0.6):
        n = max(2, int(dur*60)); x0, y0 = self.mx, self.my
        for i in range(1, n+1):
            t = i/n; e = t*t*(3-2*t)
            self.pg.mouse.move(x0+(x-x0)*e, y0+(y-y0)*e); time.sleep(dur/n)
        self.mx, self.my = x, y
    def center(self, sel):
        b = self.pg.locator(sel).first.bounding_box()
        return b['x']+b['width']/2, b['y']+b['height']/2
    def click(self, x, y, dur=0.6, hold=0.09):
        self.move(x, y, dur); time.sleep(0.12)
        self.pg.mouse.down(); time.sleep(hold); self.pg.mouse.up()
    def clickel(self, sel, dur=0.6):
        self.click(*self.center(sel), dur=dur)
    def wait(self, t):
        time.sleep(t)
    def slider(self, sel, v1, dur=1.2, pre=0.5):
        # Eased cursor drag. Several toys rebuild their control column on every 'input' event, which destroys the
        # native thumb drag after the first step; for those the capture helper writes the value and dispatches
        # 'input' in step with the cursor (capture-only, app files untouched). Sliders that drag natively are left native.
        loc = self.pg.locator(sel).first
        b = loc.bounding_box(); mn = float(loc.get_attribute('min')); mx = float(loc.get_attribute('max'))
        st = loc.get_attribute('step'); step = float(st) if st and st != 'any' else None
        v0 = float(loc.input_value())
        inset = b['height'] * 0.5
        X = lambda v: b['x'] + inset + (v-mn)/(mx-mn) * (b['width'] - 2*inset)
        y = b['y'] + b['height']/2
        self.move(X(v0), y, pre); time.sleep(0.1)
        self.pg.mouse.down(); n = max(2, int(dur*60))
        synth = False; last = v0
        for i in range(1, n+1):
            t = i/n; e = t*t*(3-2*t)
            v = v0 + (v1-v0)*e
            if step: v = round(round((v-mn)/step)*step + mn, 6)
            self.pg.mouse.move(X(v0 + (v1-v0)*e), y)
            if synth and v != last:
                self.pg.evaluate("""([sel, v]) => { const el = document.querySelector(sel); if (!el) return; el.value = v;
                    el.dispatchEvent(new Event('input', {bubbles: true})); }""", [sel, v])
                last = v
            elif not synth and i >= 3:
                cur = float(self.pg.locator(sel).first.input_value())
                expect = v0 + (v1-v0)*(( (i-1)/n)**2*(3-2*((i-1)/n)))
                if abs(cur - expect) > abs(v1 - v0) * 0.25 + (step or 0):
                    synth = True
                    self.pg.evaluate("""([sel, v]) => { const el = document.querySelector(sel); if (!el) return; el.value = v;
                        el.dispatchEvent(new Event('input', {bubbles: true})); }""", [sel, v])
                    last = v
            time.sleep(dur/n)
        if synth:
            self.pg.evaluate("""([sel, v]) => { const el = document.querySelector(sel); if (!el) return; el.value = v;
                el.dispatchEvent(new Event('input', {bubbles: true})); el.dispatchEvent(new Event('change', {bubbles: true})); }""", [sel, v1])
        self.pg.mouse.up(); self.mx, self.my = X(v1), y
        self.synth_sliders = getattr(self, 'synth_sliders', [])
        self.synth_sliders.append((sel, 'synth' if synth else 'native'))
        return float(self.pg.locator(sel).first.input_value())
    def val(self, sel):
        return self.pg.locator(sel).first.input_value()
    def text(self):
        return self.pg.evaluate('document.body.innerText')
    def done(self):
        end = time.time() - self.t0
        path = self.pg.video.path()
        self.ctx.close()
        t_closed = time.time()
        return {'name': self.name, 'raw': path, 'recorded_s': round(end, 2), 't_created': self.t_created, 't_closed': t_closed,
                'marks': self.marks, 'leaks': self.leaklog, 'errors': self.errs}

def launch(p):
    return p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
