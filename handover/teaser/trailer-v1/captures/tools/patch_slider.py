
p='/workspace/get-home/trailer-v1/captures/tools/ghrec.py'
s=open(p).read()
a=s.index("    def slider(self, sel, v1, dur=1.2, pre=0.5):")
b=s.index("    def val(self, sel):")
new='''    def slider(self, sel, v1, dur=1.2, pre=0.5):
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
'''
s=s[:a]+new+s[b:]
open(p,'w').write(s); print('ok')
