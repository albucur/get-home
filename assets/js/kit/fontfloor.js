/* GET HOME · v16.1 item 2: font floor.
   No visible text below 16 logical px (CSS px before the stage scale), except KaTeX math, which keeps its own glyph sizes.
   Runs after every render and whenever the DOM changes. An element is raised only if the raise does not clip it or push it
   outside a clipping ancestor; otherwise it keeps its size and is marked data-ff-skip for the layout list. */
(function () {
  const FLOOR = 16, EPS = 0.05;
  const SKIP = '.katex,script,style,noscript,svg defs,.sr';
  let busy = false, pending = false, again = false;
  const stageK = () => Math.min(innerWidth / 1180, innerHeight / 820);

  function visible(el) {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function logical(el) {
    let fs = parseFloat(getComputedStyle(el).fontSize);
    if (el.ownerSVGElement) { const m = el.getScreenCTM(); if (m) fs = fs * Math.hypot(m.a, m.b) / stageK(); }
    return fs;
  }
  function svgRoot(el) { return el.ownerSVGElement; }
  /* clipping ancestors: overflow hidden/clip boxes that contain the element */
  function clipBoxes(el) {
    const out = [];
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      const hid = v => v === 'hidden' || v === 'clip';
      const scr = v => v === 'auto' || v === 'scroll';
      if (scr(s.overflowY) || scr(s.overflowX)) break; /* content inside a scroll panel is reachable: not clipping */
      if (hid(s.overflowX) || hid(s.overflowY)) out.push(a);
    }
    return out;
  }
  function snapshot(el) {
    const r = el.getBoundingClientRect();
    const boxes = clipBoxes(el).map(a => { const b = a.getBoundingClientRect(); return { a, b, sw: a.scrollWidth, sh: a.scrollHeight, cw: a.clientWidth, ch: a.clientHeight }; });
    return { r, boxes, sw: el.scrollWidth, cw: el.clientWidth, sh: el.scrollHeight, ch: el.clientHeight };
  }
  function broken(el, before) {
    const svg = el.ownerSVGElement;
    if (!svg) {
      const cs = getComputedStyle(el);
      const hid = v => v === 'hidden' || v === 'clip';
      if (hid(cs.overflowX) && el.scrollWidth > el.clientWidth + 1 && el.scrollWidth > before.sw + 1) return true;
      if (hid(cs.overflowY) && el.scrollHeight > el.clientHeight + 2 && el.scrollHeight > before.sh + 2 && before.sh <= before.ch + 2) return true;
    }
    const r = el.getBoundingClientRect();
    const svgBox = svg ? svg.getBoundingClientRect() : null;
    if (svgBox && (r.left < svgBox.left - 1 || r.right > svgBox.right + 1 || r.top < svgBox.top - 1 || r.bottom > svgBox.bottom + 1)) {
      const rb = before.r;
      const wasIn = rb.left >= svgBox.left - 1 && rb.right <= svgBox.right + 1 && rb.top >= svgBox.top - 1 && rb.bottom <= svgBox.bottom + 1;
      if (wasIn) return true;
    }
    for (const x of before.boxes) {
      const a = x.a, s = getComputedStyle(a), b = a.getBoundingClientRect();
      const hidX = s.overflowX === 'hidden' || s.overflowX === 'clip', hidY = s.overflowY === 'hidden' || s.overflowY === 'clip';
      const rb0 = before.r;
      const insideBefore = rb0.left >= x.b.left - 1 && rb0.right <= x.b.right + 1 && rb0.top >= x.b.top - 1 && rb0.bottom <= x.b.bottom + 1;
      if (!insideBefore) continue; /* already in a scroll area or clipped before: not caused by the raise */
      if (hidX && (r.left < b.left - 1 || r.right > b.right + 1)) return true;
      if (hidY && (r.top < b.top - 1 || r.bottom > b.bottom + 1)) return true;
      /* a sibling pushed out of the same box */
      /* hidden overflow that was already there before the raise is not a new break; only growth past the box counts if the element itself moved out (checked above) */
    }
    return false;
  }
  function textEls() {
    const set = new Set();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (!n.nodeValue.replace(/[\u200b\s]/g, '')) continue;
      let el = n.parentElement; if (!el || el.closest(SKIP)) continue;
      if (el.tagName === 'tspan' && el.parentElement && el.parentElement.tagName === 'text' && !el.hasAttribute('font-size') && !el.style.fontSize) el = el.parentElement;
      set.add(el);
    }
    return set;
  }
  function pass() {
    busy = true;
    try {
      const els = [...textEls()];
      const small = [];
      for (const el of els) {
        if (!visible(el)) continue;
        if (el.dataset.ffSkip) { if (logical(el) >= FLOOR - EPS) delete el.dataset.ffSkip; else continue; }
        const L = logical(el);
        if (L > 0 && L < FLOOR - EPS) small.push(el);
      }
      /* apply all, then check each; revert the broken ones */
      const applied = [];
      for (const el of small) {
        const before = snapshot(el);
        const L = logical(el);
        const fs = parseFloat(getComputedStyle(el).fontSize);
        const target = fs * FLOOR / L;
        const prev = el.style.getPropertyValue('font-size'), prevP = el.style.getPropertyPriority('font-size');
        el.style.setProperty('font-size', target.toFixed(2) + 'px', 'important');
        applied.push({ el, before, prev, prevP });
      }
      for (const a of applied) {
        if (broken(a.el, a.before)) {
          if (a.prev) a.el.style.setProperty('font-size', a.prev, a.prevP); else a.el.style.removeProperty('font-size');
          a.el.dataset.ffSkip = '1';
        }
      }
    } finally { busy = false; }
  }
  function schedule() {
    if (pending) { again = true; return; }
    pending = true;
    requestAnimationFrame(() => { pending = false; pass(); setTimeout(pass, 120); if (again) { again = false; schedule(); } });
  }
  const mo = new MutationObserver(muts => {
    if (busy) return;
    for (const m of muts) {
      if (m.type === 'attributes' && m.target.dataset && m.target.dataset.ffSkip && m.attributeName === 'data-ff-skip') continue;
      schedule(); return;
    }
  });
  function start() {
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    addEventListener('resize', schedule);
    addEventListener('hashchange', schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    schedule();
  }
  window.GH_FONTFLOOR = { pass, start };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
