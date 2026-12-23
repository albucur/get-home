
p='/workspace/get-home/trailer-v1/captures/tools/ghrec.py'
s=open(p).read()
old_start=s.index("    // name-free labels")
old_end=s.index("    let q = false;")
new=r"""    // capture-only, name-free labels for a shareable trailer (never touches the app on disk):
    // speaker tag AVI -> ENGINEER, "TEST THE EARTH LINK WITH YO" -> "TEST THE EARTH LINK", any Stowaway / Yo string scrubbed.
    const RULES = [
      [/TEST THE EARTH LINK WITH YO\b/gi, 'TEST THE EARTH LINK'],
      [/\bAVI\b/g, 'ENGINEER'], [/\bAvi\b/g, 'Engineer'], [/\bavi\b/g, 'engineer'],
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
"""
s=s[:old_start]+new+s[old_end:]
a="""new MutationObserver(() => { if (q) return; q = true; setTimeout(() => { q = false; fix(); }, 0); }).observe(document.documentElement, {childList:true, subtree:true, characterData:true});"""
b="""new MutationObserver(() => { if (q) return; q = true; try { fix(); } finally { q = false; } }).observe(document.documentElement, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter: ATTRS});"""
assert a in s; s=s.replace(a,b)
a="self.mx, self.my = 1280, 760\n        self.marks = {}"
assert a in s
s=s.replace(a,"self.mx, self.my = 1280, 760\n        self.marks = {}\n        self.t_created = time.time()\n        self.t0 = self.t_created\n        self.leaklog = []")
a="""    def mark(self, label):
        self.marks[label] = round(time.time() - self.t0, 2)"""
assert a in s
s=s.replace(a,"""    def mark(self, label):
        self.marks[label] = round(time.time() - self.t0, 2)
        self.marks[label + '@wall'] = time.time()
        try:
            lk = self.pg.evaluate('window.__ghLeaks ? window.__ghLeaks() : ["noscrub"]')
            if lk: self.leaklog.append({'mark': label, 'leaks': lk})
        except Exception as e:
            self.leaklog.append({'mark': label, 'err': str(e)})""")
a="""        return {'name': self.name, 'raw': path, 'recorded_s': round(end, 2), 'marks': self.marks, 'errors': self.errs}"""
assert a in s
s=s.replace(a,"""        t_closed = time.time()
        return {'name': self.name, 'raw': path, 'recorded_s': round(end, 2), 't_created': self.t_created, 't_closed': t_closed,
                'marks': self.marks, 'leaks': self.leaklog, 'errors': self.errs}""")
open(p,'w').write(s)
print('patched')
