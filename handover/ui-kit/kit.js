/* generated from kit.ts by tools/build.mjs */
/* GET HOME · Nostos hab interface kit · behaviours (vanilla, no dependencies).
   Written as TypeScript-with-any so the same file runs (a) stripped to kit.js in plain HTML and (b) inline in the Page.
   Usage: var GH = createGHKit(document, window); GH.init(document or a shadow root); */
function createGHKit(doc     , win     )      {
  const reduce          = !!(win.matchMedia && win.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const q = (r     , s        )      => r.querySelector(s);
  const qa = (r     , s        )        => Array.prototype.slice.call(r.querySelectorAll(s));
  const pad = (n        )         => (n < 10 ? "0" : "") + n;
  const clamp = (v        , a        , b        )         => Math.max(a, Math.min(b, v));
  const mmss = (sec        )         => pad(Math.floor(sec / 60)) + ":" + pad(Math.floor(sec % 60));
  const svgNS = "http://www.w3.org/2000/svg";
  function el(tag        , attrs      , parent      )      {
    const e = doc.createElementNS(svgNS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, String(attrs[k]));
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag        , cls         , text         , parent      )      {
    const e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function polar(cx        , cy        , r        , deg        )           {
    const a = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function arcPath(cx        , cy        , r        , a0        , a1        )         {
    const p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
    return "M" + p0[0].toFixed(2) + " " + p0[1].toFixed(2) + " A" + r + " " + r + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + p1[0].toFixed(2) + " " + p1[1].toFixed(2);
  }
  function stamp()         { const d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); }

  /* ---------- event log helper ---------- */
  function log(from     , msg        )       {
    const host = from.closest("[data-demo]");
    const l = host ? q(host, ".gh-eventlog") : null;
    if (l) l.textContent = stamp() + "  " + msg;
  }

  /* ---------- toast ---------- */
  function toast(stage     , tone        , title        , msg        )       {
    if (!stage) return;
    let box = q(stage, ".gh-toasts");
    if (!box) box = html("div", "gh-toasts", undefined, stage);
    const t = html("div", "gh-toast" + (tone && tone !== "nominal" ? " gh-toast--" + tone : ""), undefined, box);
    t.setAttribute("role", tone === "red" ? "alert" : "status");
    const led = html("span", "gh-led gh-led--" + (tone || "nominal"), undefined, t);
    led.style.marginTop = "6px";
    const body = html("div", "grow", undefined, t);
    html("div", "gh-toast__t", title, body);
    if (msg) html("div", "gh-toast__m", msg, body);
    const x = html("button", "gh-toast__x", "\u00d7", t);
    x.setAttribute("aria-label", "Dismiss");
    const kill = ()       => { t.classList.add("is-out"); win.setTimeout(() => { if (t.parentNode) t.parentNode.removeChild(t); }, reduce ? 0 : 240); };
    x.addEventListener("click", kill);
    win.setTimeout(kill, 6500);
    while (box.children.length > 3) box.removeChild(box.firstChild);
  }

  /* ---------- radial gauge ---------- */
  function buildRadial(g     )       {
    const size = +(g.getAttribute("data-size") || 200);
    const cx = size / 2, cy = size / 2, r = size * 0.38;
    const A0 = 135, A1 = 405;
    const min = +g.getAttribute("data-min"), max = +g.getAttribute("data-max");
    const warn = g.getAttribute("data-warn"), crit = g.getAttribute("data-crit");
    g.innerHTML = "";
    const svg = el("svg", { viewBox: "0 0 " + size + " " + size, width: size, height: size * 0.86 }, g);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", g.getAttribute("data-label") || "gauge");
    const ang = (v        )         => A0 + ((clamp(v, min, max) - min) / (max - min)) * (A1 - A0);
    el("path", { d: arcPath(cx, cy, r, A0, A1), fill: "none", stroke: "#0a1224", "stroke-width": 14, "stroke-linecap": "round" }, svg);
    el("path", { d: arcPath(cx, cy, r, A0, A1), fill: "none", stroke: "#24314D", "stroke-width": 1.5, transform: "translate(0 0)" }, svg);
    if (warn != null) el("path", { d: arcPath(cx, cy, r + 13, ang(+warn), ang(crit != null ? +crit : max)), fill: "none", stroke: "#F2A93B", "stroke-width": 3, opacity: 0.75 }, svg);
    if (crit != null) el("path", { d: arcPath(cx, cy, r + 13, ang(+crit), A1), fill: "none", stroke: "#F0525A", "stroke-width": 3, opacity: 0.85 }, svg);
    for (let i = 0; i <= 20; i++) {
      const a = A0 + (i / 20) * (A1 - A0), major = i % 5 === 0;
      const p0 = polar(cx, cy, r - 13, a), p1 = polar(cx, cy, r - (major ? 22 : 18), a);
      el("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: major ? "#8A9AB8" : "#34466B", "stroke-width": major ? 1.6 : 1 }, svg);
    }
    const val = el("path", { d: arcPath(cx, cy, r, A0, A1), fill: "none", stroke: "#BCD0EE", "stroke-width": 8, "stroke-linecap": "round", pathLength: 100, "stroke-dasharray": "0 100", class: "gh-radial__val" }, svg);
    val.style.transition = reduce ? "none" : "stroke-dasharray 420ms cubic-bezier(.2,.8,.2,1), stroke 140ms";
    const tx = el("text", { x: cx, y: cy + 4, "text-anchor": "middle", fill: "#E6ECF5", "font-family": "IBM Plex Mono, ui-monospace, monospace", "font-size": size * 0.17, "font-weight": 500, class: "gh-radial__txt" }, svg);
    el("text", { x: cx, y: cy + size * 0.13, "text-anchor": "middle", fill: "#8A9AB8", "font-family": "IBM Plex Mono, ui-monospace, monospace", "font-size": 10.5, "letter-spacing": "1.5" }, svg).textContent = (g.getAttribute("data-unit") || "").toUpperCase();
    const lbl = html("div", "gh-label", g.getAttribute("data-label") || "", g);
    lbl.style.marginTop = "-6px";
    setRadial(g, +(g.getAttribute("data-value") || min));
  }
  function setRadial(g     , v        )       {
    const min = +g.getAttribute("data-min"), max = +g.getAttribute("data-max");
    const warn = g.getAttribute("data-warn"), crit = g.getAttribute("data-crit");
    const val = q(g, ".gh-radial__val"), tx = q(g, ".gh-radial__txt");
    if (!val) return;
    const f = clamp((v - min) / (max - min), 0, 1) * 100;
    val.setAttribute("stroke-dasharray", f.toFixed(2) + " 100");
    const colour = crit != null && v >= +crit ? "#F0525A" : warn != null && v >= +warn ? "#F2A93B" : "#BCD0EE";
    val.setAttribute("stroke", colour);
    const dec = +(g.getAttribute("data-dec") || 0);
    tx.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US");
    tx.setAttribute("fill", colour === "#BCD0EE" ? "#E6ECF5" : colour);
    g.setAttribute("data-value", String(v));
  }

  /* ---------- tank ---------- */
  function buildTank(t     )       {
    t.innerHTML = "";
    const W = 116, H = 190;
    const svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H }, t);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", t.getAttribute("data-label") || "tank");
    const defs = el("defs", {}, svg);
    const cp = el("clipPath", { id: "tc" + Math.round(Math.random() * 1e6) }, defs);
    const cid = cp.getAttribute("id");
    el("rect", { x: 14, y: 12, width: 50, height: 166, rx: 10 }, cp);
    el("rect", { x: 14, y: 12, width: 50, height: 166, rx: 10, fill: "#0a1224", stroke: "#34466B", "stroke-width": 1.5 }, svg);
    const g = el("g", { "clip-path": "url(#" + cid + ")" }, svg);
    const liquid = el("rect", { x: 14, y: 178, width: 50, height: 0, fill: "#7f97bd", class: "gh-tank__liq" }, g);
    liquid.style.transition = reduce ? "none" : "y 420ms cubic-bezier(.2,.8,.2,1), height 420ms cubic-bezier(.2,.8,.2,1), fill 140ms";
    el("rect", { x: 14, y: 12, width: 50, height: 166, fill: "none" }, g);
    el("rect", { x: 14, y: 12, width: 14, height: 166, fill: "rgba(255,255,255,.07)" }, g);
    for (let i = 0; i <= 10; i++) {
      const y = 178 - i * 16.6, major = i % 5 === 0;
      el("line", { x1: 66, y1: y, x2: major ? 78 : 73, y2: y, stroke: major ? "#8A9AB8" : "#34466B", "stroke-width": 1.2 }, svg);
      if (major) el("text", { x: 80, y: y + 3.5, fill: "#8A9AB8", "font-family": "IBM Plex Mono, ui-monospace, monospace", "font-size": 9 }, svg).textContent = String(i * 10);
    }
    el("rect", { x: 28, y: 4, width: 22, height: 8, rx: 2, fill: "#24314D" }, svg);
    const read = html("div", "col", undefined, t);
    read.style.gap = "2px";
    html("div", "gh-label", t.getAttribute("data-label") || "", read);
    html("div", "gh-read gh-tank__v", "", read);
    html("div", "gh-small gh-tank__s", "", read);
    setTank(t, +(t.getAttribute("data-value") || 0));
  }
  function setTank(t     , v        )       {
    v = clamp(v, 0, 100);
    t.setAttribute("data-value", String(v));
    const liq = q(t, ".gh-tank__liq");
    const h = (166 * v) / 100;
    liq.setAttribute("y", String(178 - h)); liq.setAttribute("height", String(h));
    const low = +(t.getAttribute("data-low") || 25), crit = +(t.getAttribute("data-crit") || 10);
    const colour = v <= crit ? "#F0525A" : v <= low ? "#F2A93B" : "#7f97bd";
    liq.setAttribute("fill", colour);
    const cap = +(t.getAttribute("data-cap") || 100), unit = t.getAttribute("data-unit") || "%";
    const val = q(t, ".gh-tank__v");
    val.textContent = Math.round((cap * v) / 100).toLocaleString("en-US") + " " + unit;
    val.style.color = v <= crit ? "var(--gh-red)" : v <= low ? "var(--gh-amber)" : "";
    q(t, ".gh-tank__s").textContent = Math.round(v) + "% of " + cap.toLocaleString("en-US") + " " + unit + (v <= crit ? " · CRITICAL" : v <= low ? " · LOW" : "");
  }

  /* ---------- segmented LED bar ---------- */
  function buildSegbar(s     )       {
    const n = +(s.getAttribute("data-segs") || 20), v = +(s.getAttribute("data-value") || 0);
    const warn = +(s.getAttribute("data-warn") || 0.75), crit = +(s.getAttribute("data-crit") || 0.9);
    s.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const i2 = html("i", "", undefined, s);
      const f = (i + 1) / n;
      if (f <= v + 1e-6) i2.className = "on" + (f > crit ? " red" : f > warn ? " amber" : "");
    }
  }

  /* ---------- budget ---------- */
  function setBudget(row     , prevAdd        , usedOverride         )       {
    const total = +row.getAttribute("data-total");
    let used = usedOverride != null ? usedOverride : +row.getAttribute("data-used");
    row.setAttribute("data-used", String(used));
    const fmt = row.getAttribute("data-fmt") || "int";
    const f = (n        )         => (fmt === "dec" ? n.toFixed(1) : fmt === "dec2" ? n.toFixed(2) : Math.round(n).toLocaleString("en-US"));
    row._prev = prevAdd;
    const bar = q(row, ".gh-budget__used"), prev = q(row, ".gh-budget__prev");
    const uw = clamp((used / total) * 100, 0, 100);
    const pw = clamp(((used + prevAdd) / total) * 100, 0, 100) - uw;
    bar.style.width = uw + "%";
    prev.style.width = Math.max(0, pw) + "%";
    const after = used + prevAdd;
    row.classList.toggle("is-amber", after > total * 0.85 && after <= total);
    row.classList.toggle("is-red", after > total);
    const t = q(row, "[data-b-text]");
    t.textContent = f(used) + (prevAdd ? " + " + f(prevAdd) : "") + " / " + f(total) + " " + (row.getAttribute("data-unit") || "");
    const note = q(row, "[data-b-note]");
    if (note) note.textContent = after > total ? "OVER BY " + f(after - total) + " " + (row.getAttribute("data-unit") || "") : f(total - after) + " " + (row.getAttribute("data-unit") || "") + " left after this choice";
  }

  /* ---------- KAY panel ---------- */
  function corrupt(text        , rate        )         {
    const junk = "\u2592\u2591\u2593#/\\_?";
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const c = text.charAt(i);
      out += c !== " " && Math.random() < rate ? junk.charAt(Math.floor(Math.random() * junk.length)) : c;
    }
    return out;
  }
  function kayRender(k     )       {
    const t = q(k, ".gh-kay__text");
    const state = k.getAttribute("data-state") || "stable";
    const full         = k._full || "";
    if (k._glitchTm) { win.clearInterval(k._glitchTm); k._glitchTm = null; }
    if (state === "stable") t.textContent = full.slice(0, k._shown == null ? full.length : k._shown);
    else if (state === "partial") {
      const words = full.split(" ");
      t.textContent = words.map((w        , i        ) => (i % 4 === 2 ? "\u2592".repeat(Math.max(2, w.length - 1)) : w)).join(" ");
    } else {
      const tick = ()       => { t.textContent = corrupt(full, 0.28); };
      tick();
      k._glitchTm = win.setInterval(tick, 260);
    }
  }
  function kaySetState(k     , state        )       {
    k.setAttribute("data-state", state);
    const img = q(k, ".gh-kay__ph img");
    const src = state === "glitch" ? k.getAttribute("data-img-glitch") : k.getAttribute("data-img-ok");
    if (img && src) img.setAttribute("src", src);
    const chip = q(k, ".gh-kay__state");
    if (chip) {
      chip.className = "gh-chip gh-kay__state " + (state === "stable" ? "gh-chip--cyan" : "gh-chip--amber");
      chip.textContent = state === "stable" ? "LINK STABLE" : state === "partial" ? "PARTIAL \u00b7 MEMORY GAPS" : "SIGNAL LOSS";
    }
    const seg = q(k.closest("[data-demo]") || k.parentNode, '.gh-seg[data-on="kay"]');
    if (seg) qa(seg, "button").forEach((b     ) => b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === state)));
    kayType(k, k._full || "");
  }
  function kayType(k     , text        )       {
    k._full = text;
    if (k._tm) { win.clearInterval(k._tm); k._tm = null; }
    const t = q(k, ".gh-kay__text");
    if ((k.getAttribute("data-state") || "stable") !== "stable" || reduce) { k._shown = null; kayRender(k); return; }
    let i = 0;
    k._shown = 0;
    t.innerHTML = "";
    const span = html("span", "", "", t);
    html("span", "caret", "", t);
    k._tm = win.setInterval(() => {
      i += 2; k._shown = i;
      span.textContent = text.slice(0, i);
      if (i >= text.length) { win.clearInterval(k._tm); k._tm = null; k._shown = null; const c = q(t, ".caret"); if (c) win.setTimeout(() => { if (c.parentNode) c.parentNode.removeChild(c); }, 1400); }
    }, 22);
  }
  function kaySay(k     , text        , state         )       {
    if (state && state !== k.getAttribute("data-state")) { k._full = text; kaySetState(k, state); return; }
    kayType(k, text);
  }

  /* ---------- table sort ---------- */
  function sortTable(th     )       {
    const table = th.closest("table"), tb = q(table, "tbody");
    const idx = Array.prototype.indexOf.call(th.parentNode.children, th);
    const asc = th.getAttribute("aria-sort") !== "ascending";
    qa(table, "th").forEach((h     ) => h.removeAttribute("aria-sort"));
    th.setAttribute("aria-sort", asc ? "ascending" : "descending");
    const rows = qa(tb, "tr");
    rows.sort((a     , b     ) => {
      const x = a.children[idx].getAttribute("data-v") || a.children[idx].textContent;
      const y = b.children[idx].getAttribute("data-v") || b.children[idx].textContent;
      const nx = parseFloat(x), ny = parseFloat(y);
      const r = !isNaN(nx) && !isNaN(ny) ? nx - ny : String(x).localeCompare(String(y));
      return asc ? r : -r;
    });
    rows.forEach((r     ) => tb.appendChild(r));
  }

  /* ---------- graph ---------- */
  function buildGraph(g     )       {
    const cfg      = JSON.parse(g.getAttribute("data-cfg") || "{}");
    const W = 520, H = 270, L = 56, R = 14, T = 20, B = 36;
    g.innerHTML = "";
    const svg = el("svg", { viewBox: "0 0 " + W + " " + H }, g);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", cfg.title || "graph");
    const x = (v        )         => L + ((v - cfg.x0) / (cfg.x1 - cfg.x0)) * (W - L - R);
    const y = (v        )         => H - B - ((v - cfg.y0) / (cfg.y1 - cfg.y0)) * (H - B - T);
    const fnt = { "font-family": "IBM Plex Mono, ui-monospace, monospace", "font-size": 12.5, fill: "#8A9AB8" };
    for (let i = 0; i <= 5; i++) {
      const v = cfg.y0 + ((cfg.y1 - cfg.y0) * i) / 5;
      el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: i === 0 ? "#34466B" : "#24314D", "stroke-width": 1 }, svg);
      el("text", Object.assign({ x: L - 8, y: y(v) + 3.5, "text-anchor": "end" }, fnt), svg).textContent = Math.round(v).toLocaleString("en-US");
    }
    for (let i = 0; i <= 6; i++) {
      const v = cfg.x0 + ((cfg.x1 - cfg.x0) * i) / 6;
      el("line", { x1: x(v), x2: x(v), y1: T, y2: H - B, stroke: "#1a2640", "stroke-width": 1 }, svg);
      el("text", Object.assign({ x: x(v), y: H - B + 16, "text-anchor": "middle" }, fnt), svg).textContent = String(Math.round(v));
    }
    el("text", Object.assign({ x: W - R, y: H - 4, "text-anchor": "end" }, fnt), svg).textContent = cfg.xlabel || "";
    el("text", Object.assign({ x: 6, y: 11, "text-anchor": "start" }, fnt), svg).textContent = cfg.ylabel || "";
    if (cfg.limit) {
      el("line", { x1: L, x2: W - R, y1: y(cfg.limit.v), y2: y(cfg.limit.v), stroke: "#F2A93B", "stroke-width": 1.4, "stroke-dasharray": "5 4" }, svg);
      el("text", Object.assign({}, fnt, { x: L + 6, y: y(cfg.limit.v) - 6, fill: "#F2A93B" }), svg).textContent = cfg.limit.label;
    }
    const lines        = [];
    cfg.series.forEach((s     , si        ) => {
      const d = s.pts.map((p          , i        ) => (i ? "L" : "M") + x(p[0]).toFixed(1) + " " + y(p[1]).toFixed(1)).join(" ");
      const path = el("path", { d: d, fill: "none", stroke: s.color, "stroke-width": 2.2, "stroke-linejoin": "round", "stroke-dasharray": s.dash || "none" }, svg);
      lines.push(path);
    });
    const cross = el("g", { opacity: 0 }, svg);
    el("line", { y1: T, y2: H - B, stroke: "#8A9AB8", "stroke-width": 1, "stroke-dasharray": "2 3", class: "gx" }, cross);
    const dots = cfg.series.map((s     ) => el("circle", { r: 4.5, fill: "#0B1426", stroke: s.color, "stroke-width": 2 }, cross));
    const read = html("div", "gh-graph__read", "", g);
    const hit = el("rect", { x: L, y: T, width: W - L - R, height: H - B - T, fill: "transparent" }, svg);
    const move = (e     )       => {
      const r = svg.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * W;
      const v = clamp(cfg.x0 + ((px - L) / (W - L - R)) * (cfg.x1 - cfg.x0), cfg.x0, cfg.x1);
      cross.setAttribute("opacity", 1);
      q(cross, ".gx").setAttribute("x1", x(v)); q(cross, ".gx").setAttribute("x2", x(v));
      let txt = (cfg.xname || "X") + " " + v.toFixed(0);
      cfg.series.forEach((s     , si        ) => {
        let best = s.pts[0];
        s.pts.forEach((p          ) => { if (Math.abs(p[0] - v) < Math.abs(best[0] - v)) best = p; });
        dots[si].setAttribute("cx", x(best[0])); dots[si].setAttribute("cy", y(best[1]));
        dots[si].setAttribute("opacity", g._off && g._off[si] ? 0 : 1);
        if (!(g._off && g._off[si])) txt += "\n" + s.name + " " + Math.round(best[1]).toLocaleString("en-US");
      });
      read.innerHTML = "";
      txt.split("\n").forEach((ln        , i        ) => { const d = html("div", "", ln, read); if (i) d.style.color = "var(--gh-text)"; });
    };
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerdown", move);
    hit.addEventListener("pointerleave", () => { cross.setAttribute("opacity", 0); read.innerHTML = ""; });
    const leg = q(g.parentNode, ".gh-graph__legend") || q(g.parentNode.parentNode, ".gh-graph__legend");
    if (leg) {
      leg.innerHTML = "";
      g._off = [];
      cfg.series.forEach((s     , si        ) => {
        const b = html("button", "", undefined, leg);
        b.setAttribute("aria-pressed", "true");
        const sw = html("i", "", undefined, b); sw.style.background = s.color;
        html("span", "", s.name, b);
        b.addEventListener("click", () => {
          const on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", String(on));
          g._off[si] = !on; lines[si].setAttribute("opacity", on ? 1 : 0);
        });
      });
    }
  }

  /* ---------- boot ---------- */
  function runBoot(b     )       {
    const logEl = q(b, ".gh-boot__log"), bar = q(b, ".gh-progress"), go = q(b, "[data-boot-enter]");
    const lines        = JSON.parse(b.getAttribute("data-script") || "[]");
    logEl.innerHTML = "";
    if (b._tm) win.clearInterval(b._tm);
    if (go) go.disabled = true;
    bar.style.setProperty("--v", "0%");
    const status = q(b, "[data-boot-status]");
    let i = 0;
    const step = ()       => {
      if (i >= lines.length) { win.clearInterval(b._tm); if (go) go.disabled = false; if (status) status.textContent = "READY \u00b7 " + qa(logEl, ".warn").length + " WARNINGS"; return; }
      const ln = lines[i++];
      const row = html("div", ln[2] || "", undefined, logEl);
      html("span", "", ln[0], row); html("span", "", ln[1], row);
      bar.style.setProperty("--v", Math.round((i / lines.length) * 100) + "%");
      if (status) status.textContent = "BOOT " + Math.round((i / lines.length) * 100) + "%";
    };
    if (reduce) { while (i < lines.length) step(); step(); return; }
    b._tm = win.setInterval(step, 300);
    step();
  }

  /* ---------- calculators (illustrative game numbers) ---------- */
  function setOut(root     , name        , text        , tone         )       {
    qa(root, '[data-out="' + name + '"]').forEach((o     ) => {
      o.textContent = text;
      const box = o.closest(".gh-readout");
      if (box) { box.classList.toggle("is-amber", tone === "amber"); box.classList.toggle("is-red", tone === "red"); }
    });
  }
  function calcResupply(root     , days        )       {
    const ORDER_SOL = 75, B11 = 310;
    const arrive = ORDER_SOL + days / 1.0275;
    const x = (260 - days) / 140;
    const dv = 1960 * Math.pow(Math.max(0, x), 1.6);
    const cargo = 4200 * Math.exp(-dv / 2600);
    setOut(root, "rs-days", Math.round(days) + " d");
    setOut(root, "rs-arrive", "SOL " + Math.round(arrive), arrive > B11 ? "amber" : "");
    setOut(root, "rs-cargo", Math.round(cargo).toLocaleString("en-US") + " kg", cargo < 2400 ? "amber" : "");
    setOut(root, "rs-dv", "+" + Math.round(dv).toLocaleString("en-US") + " m/s");
    setOut(root, "rs-note", arrive > B11 ? "Lands after Build 11 opens." : "Lands in time for Build 11.");
    const m = q(root, "[data-rs-marker]");
    if (m) {
      const f = (d        )           => { const xx = (260 - d) / 140; const dd = 1960 * Math.pow(Math.max(0, xx), 1.6); return [24 + ((d - 120) / 140) * 292, 120 - (4200 * Math.exp(-dd / 2600) / 4400) * 100]; };
      const p = f(days);
      m.setAttribute("cx", String(p[0])); m.setAttribute("cy", String(p[1]));
      const ln = q(root, "[data-rs-drop]"); if (ln) { ln.setAttribute("x1", String(p[0])); ln.setAttribute("x2", String(p[0])); ln.setAttribute("y1", String(p[1])); }
    }
  }
  function calcAir(root     , pct        )       {
    const g = pct / 100;
    const lights = 13.95 * g;
    const marginV = 2.7 - 10.85 * g;
    const sorbentDays = 180 / (1.2 * (1 - g));
    const grow = g === 0 ? 0 : 21 + 120 * g;
    const area = 93 * g;
    let co2 = 3500 - 3000 * g; if (marginV < 0) co2 += 2400 * -marginV;
    setOut(root, "air-pct", pct + "%");
    setOut(root, "air-area", area.toFixed(0) + " m\u00b2");
    setOut(root, "air-lights", lights.toFixed(1) + " kW");
    setOut(root, "air-margin", (marginV >= 0 ? "+" : "\u2212") + Math.abs(marginV).toFixed(1) + " kW", marginV < 0 ? "red" : marginV < 1 ? "amber" : "");
    setOut(root, "air-sorb", Math.round(sorbentDays) + " sols", sorbentDays < 170 ? "amber" : "");
    setOut(root, "air-grow", g === 0 ? "none" : "+" + Math.round(grow) + " sols");
    const rad = q(root, "[data-air-radial]"); if (rad) setRadial(rad, clamp(co2, 0, 6000));
    const rows = qa(root, "[data-budget]");
    rows.forEach((r     ) => {
      const k = r.getAttribute("data-budget");
      if (k === "time") setBudget(r, grow * 0.35);
      if (k === "mat") setBudget(r, 72 * (1 - g) + 300 * g * 0.6);
    });
    const ex = (n        , tone        , txt        )       => { const c = q(root, '[data-ex="' + n + '"]'); if (c) { c.className = "gh-chip " + (tone === "go" ? "gh-chip--go" : tone === "hold" ? "gh-chip--amber" : "gh-chip--red"); c.textContent = txt; } };
    ex("co2", co2 < 4000 ? "go" : co2 < 5000 ? "hold" : "nogo", co2 < 4000 ? "GO" : co2 < 5000 ? "HOLD" : "NO-GO");
    ex("pwr", marginV >= 1 ? "go" : marginV >= 0 ? "hold" : "nogo", marginV >= 1 ? "GO" : marginV >= 0 ? "HOLD" : "NO-GO");
    ex("sorb", sorbentDays >= 150 ? "go" : "hold", sorbentDays >= 150 ? "GO" : "HOLD");
    const note = q(root, "[data-air-note]");
    if (note) note.textContent = marginV < 0 ? "Scrubbers brown out on the night side. CO\u2082 climbs." : marginV < 1 ? "Power margin under 1 kW. One dust storm and the lights go first." : "Margin holds. The garden is carrying part of the load.";
    root._air = { pct: pct, co2: co2, marginV: marginV };
  }
  const calcs      = { resupply: calcResupply, air: calcAir };

  /* ---------- generic actions ---------- */
  function openScrim(stage     , name        )      {
    qa(stage, ".gh-scrim").forEach((s     ) => { s.hidden = s.getAttribute("data-dialog") !== name; });
    const s = q(stage, '.gh-scrim[data-dialog="' + name + '"]');
    if (s && name === "tx") startTx(s);
    return s;
  }
  function startTx(s     )       {
    const c = q(s, "[data-tx-count]"), bar = q(s, ".gh-progress");
    if (s._tm) win.clearInterval(s._tm);
    let sec = 22 * 60;
    const draw = ()       => { c.textContent = mmss(sec); bar.style.setProperty("--v", ((1 - sec / (22 * 60)) * 100).toFixed(1) + "%"); };
    draw();
    s._tm = win.setInterval(() => { sec -= 60; if (sec <= 0) { sec = 0; win.clearInterval(s._tm); } draw(); }, 1000);
  }
  function runActions(t     )       {
    const stage = t.closest(".gh-stage") || t.closest(".gh-screen") || t.closest(".gh-spec");
    const open = t.getAttribute("data-open");
    if (open && stage) openScrim(stage, open);
    if (t.hasAttribute("data-close")) { const s = t.closest(".gh-scrim"); if (s) { s.hidden = true; if (s._tm) win.clearInterval(s._tm); } }
    const tt = t.getAttribute("data-toast");
    if (tt && stage) { const p = tt.split("|"); toast(stage, p[0], p[1], p[2]); }
    const lg = t.getAttribute("data-log");
    if (lg) log(t, lg);
  }

  /* ---------- check list ---------- */
  function updateCheck(c     )       {
    const rows = qa(c, ".gh-check__row");
    const n = rows.filter((r     ) => r.getAttribute("data-s") === "go").length;
    const hold = rows.filter((r     ) => r.getAttribute("data-s") === "hold").length;
    const no = rows.filter((r     ) => r.getAttribute("data-s") === "nogo").length;
    const sum = q(c, "[data-check-sum]");
    if (sum) { sum.textContent = n + " / " + rows.length + " GO" + (no ? " \u00b7 " + no + " NO-GO" : "") + (hold ? " \u00b7 " + hold + " HOLD" : ""); sum.className = "gh-label " + (no ? "t-red" : hold ? "t-amber" : n === rows.length ? "t-nominal" : ""); }
    const b = q(c, "[data-check-commit]");
    if (b) b.disabled = n !== rows.length;
  }

  /* ---------- init ---------- */
  function init(root     )       {
    qa(root, ".gh-scan").forEach((e     ) => { if (!q(e, ".gh-ov-scan")) e.appendChild(html("i", "gh-ov-scan")); });
    qa(root, ".gh-wear").forEach((e     ) => { if (!q(e, ".gh-ov-wear")) e.appendChild(html("i", "gh-ov-wear")); });
    qa(root, "[data-radial]").forEach(buildRadial);
    qa(root, "[data-tank]").forEach(buildTank);
    qa(root, "[data-segbar]").forEach(buildSegbar);
    qa(root, "[data-graph]").forEach(buildGraph);
    qa(root, ".gh-kay").forEach((k     ) => { k._full = k.getAttribute("data-say") || ""; kaySetState(k, k.getAttribute("data-state") || "stable"); });
    qa(root, "[data-boot]").forEach(runBoot);
    qa(root, ".gh-check").forEach(updateCheck);
    qa(root, "[data-budget]").forEach((r     ) => setBudget(r, +(r.getAttribute("data-prev") || 0)));
    qa(root, ".gh-range").forEach((r     ) => syncRange(root, r));
    qa(root, "[data-stepper]").forEach((s     ) => stepperDraw(s));
    qa(root, "[data-calc]").forEach((c     ) => { const r = q(c, ".gh-range[data-calc-driver]"); if (r) calcs[c.getAttribute("data-calc")](c, +r.value); });
    fitAll(root);
    if (win.ResizeObserver) { const ro = new win.ResizeObserver(() => fitAll(root)); qa(root, ".gh-fit").forEach((f     ) => ro.observe(f)); }

    root.addEventListener("click", (e     ) => onClick(root, e));
    root.addEventListener("input", (e     ) => onInput(root, e));
    root.addEventListener("pointerdown", (e     ) => onDown(root, e));
    doc.addEventListener("click", (e     ) => { qa(root, ".gh-select.is-open").forEach((s     ) => { const path = e.composedPath ? e.composedPath() : []; if (path.indexOf(s) < 0) closeSel(s); }); });
  }
  function fitAll(root     )       {
    qa(root, ".gh-fit").forEach((f     ) => {
      const w = f.clientWidth || f.parentNode.clientWidth;
      if (!w) return;
      const sc = w / 1180;
      const s = q(f, ".gh-screen");
      s.style.transform = "scale(" + sc + ")";
      f.style.height = Math.round(820 * sc) + "px";
    });
  }
  function closeSel(s     )       { s.classList.remove("is-open"); const b = q(s, ".gh-select__btn"); b.setAttribute("aria-expanded", "false"); const l = q(s, ".gh-select__list"); if (l) l.hidden = true; }
  function syncRange(root     , r     )       {
    const mn = +r.min, mx = +r.max, v = +r.value;
    r.style.setProperty("--p", ((v - mn) / (mx - mn)) * 100 + "%");
    const z = r.getAttribute("data-zone-amber"), z2 = r.getAttribute("data-zone-red");
    r.setAttribute("data-zone", z2 != null && v >= +z2 ? "red" : z != null && v >= +z ? "amber" : "");
    const o = r.getAttribute("data-out-id"); if (o) { const t = q(root, '[data-out="' + o + '"]'); if (t) t.textContent = v + (r.getAttribute("data-suffix") || ""); }
  }
  function stepperDraw(s     )       {
    const v = +s.getAttribute("data-value"), mn = +s.getAttribute("data-min"), mx = +s.getAttribute("data-max"), dec = +(s.getAttribute("data-dec") || 0);
    q(s, ".gh-read").textContent = v.toFixed(dec);
    const b = qa(s, "button"); b[0].disabled = v <= mn; b[1].disabled = v >= mx;
  }
  function onInput(root     , e     )       {
    const t = e.target;
    if (t.classList && t.classList.contains("gh-range")) {
      syncRange(root, t);
      const dr = t.getAttribute("data-drive"); if (dr) { const g = q(root, "#" + dr); if (g) setRadial(g, +t.value); }
      const c = t.closest("[data-calc]"); if (c && t.hasAttribute("data-calc-driver")) calcs[c.getAttribute("data-calc")](c, +t.value);
      const tk = t.getAttribute("data-drive-tank"); if (tk) { const g = q(root, "#" + tk); if (g) setTank(g, +t.value); }
      const sg = t.getAttribute("data-drive-segbar"); if (sg) { const g = q(root, "#" + sg); if (g) { g.setAttribute("data-value", String(+t.value / 100)); buildSegbar(g); } }
    }
    if (t.matches && t.matches(".gh-field input")) {
      const f = t.closest(".gh-field"), v = parseFloat(t.value), mn = +t.getAttribute("data-min"), mx = +t.getAttribute("data-max"), wn = +t.getAttribute("data-warn");
      const msg = q(f, ".gh-field__msg");
      f.classList.remove("is-warn", "is-bad");
      if (isNaN(v)) { f.classList.add("is-bad"); msg.textContent = "Enter a number."; }
      else if (v < mn || v > mx) { f.classList.add("is-bad"); msg.textContent = "Out of range. Allowed " + mn + " to " + mx + "."; }
      else if (wn && v >= wn) { f.classList.add("is-warn"); msg.textContent = "Above " + wn + ". Allowed, but the margin is gone."; }
      else msg.textContent = f.getAttribute("data-hint") || "";
    }
  }
  function onDown(root     , e     )       {
    const h = e.target.closest ? e.target.closest(".gh-hold") : null;
    if (!h || h.disabled) return;
    const t0 = win.performance.now(), dur = 1400;
    h.classList.add("is-pressed");
    const stop = ()       => { h._raf && win.cancelAnimationFrame(h._raf); h.style.setProperty("--hold", "0"); h.classList.remove("is-pressed"); h.removeEventListener("pointerup", stop); h.removeEventListener("pointerleave", stop); h.removeEventListener("pointercancel", stop); };
    const tick = ()       => {
      const f = clamp((win.performance.now() - t0) / dur, 0, 1);
      h.style.setProperty("--hold", String(f));
      if (f >= 1) { stop(); runActions(h); } else h._raf = win.requestAnimationFrame(tick);
    };
    h.addEventListener("pointerup", stop); h.addEventListener("pointerleave", stop); h.addEventListener("pointercancel", stop);
    h._raf = win.requestAnimationFrame(tick);
  }
  function onClick(root     , e     )       {
    const t = e.target.closest ? e.target.closest("button, tr, [data-open], li, .gh-hint__btn") : null;
    if (!t) return;
    // generic buttons
    if (t.classList.contains("gh-btn") && !t.classList.contains("gh-hold")) { runActions(t); if (!t.hasAttribute("data-log") && t.closest("[data-demo]")) log(t, t.textContent.trim().toUpperCase() + " PRESSED"); }
    // switch
    if (t.classList.contains("gh-switch")) { const on = t.getAttribute("aria-checked") !== "true"; t.setAttribute("aria-checked", String(on)); const row = t.closest(".gh-switchrow"); const led = row && q(row, ".gh-led"); if (led) led.classList.toggle("gh-led--off", !on), led.classList.toggle("gh-led--nominal", on); const st = row && q(row, "[data-sw-state]"); if (st) st.textContent = on ? st.getAttribute("data-on") : st.getAttribute("data-off"); log(t, (t.getAttribute("aria-label") || "SWITCH") + " " + (on ? "ON" : "OFF")); }
    if (t.classList.contains("gh-breaker__body")) { const on = t.getAttribute("aria-checked") !== "true"; t.setAttribute("aria-checked", String(on)); const led = q(t.parentNode, ".gh-led"); led.classList.toggle("gh-led--off", !on); led.classList.toggle("gh-led--nominal", on); log(t, t.getAttribute("aria-label") + " " + (on ? "CLOSED (ON)" : "OPEN (OFF)")); }
    if (t.classList.contains("gh-guard__cover")) { const g = t.closest(".gh-guard"); const sw = q(g, ".gh-guard__switch"); if (sw.getAttribute("aria-checked") !== "true") { g.classList.toggle("is-open"); sw.disabled = !g.classList.contains("is-open"); } }
    if (t.classList.contains("gh-guard__switch")) { const on = t.getAttribute("aria-checked") !== "true"; t.setAttribute("aria-checked", String(on)); const led = q(t.closest(".gh-guard"), ".gh-led"); led.className = "gh-led " + (on ? "gh-led--red is-blink" : "gh-led--off"); log(t, "CABIN VENT " + (on ? "OPEN. ALARM." : "SEALED")); if (!on) { const g = t.closest(".gh-guard"); g.classList.remove("is-open"); t.disabled = true; } }
    // stepper
    if (t.closest("[data-stepper]") && t.hasAttribute("data-dir")) { const s = t.closest("[data-stepper]"); const v = clamp(+s.getAttribute("data-value") + +t.getAttribute("data-dir") * +s.getAttribute("data-step"), +s.getAttribute("data-min"), +s.getAttribute("data-max")); s.setAttribute("data-value", String(Math.round(v * 1000) / 1000)); stepperDraw(s); log(s, (s.getAttribute("data-name") || "VALUE") + " = " + s.querySelector(".gh-read").textContent); const c = s.closest("[data-calc]"); if (c) calcs[c.getAttribute("data-calc")](c, v); }
    // select
    if (t.classList.contains("gh-select__btn")) { const s = t.closest(".gh-select"); const open = !s.classList.contains("is-open"); qa(root, ".gh-select.is-open").forEach(closeSel); if (open) { s.classList.add("is-open"); t.setAttribute("aria-expanded", "true"); q(s, ".gh-select__list").hidden = false; } e.stopPropagation(); }
    if (t.tagName === "LI" && t.closest(".gh-select__list")) { const s = t.closest(".gh-select"); qa(s, "li").forEach((l     ) => l.setAttribute("aria-selected", "false")); t.setAttribute("aria-selected", "true"); q(s, ".gh-select__btn span").textContent = t.getAttribute("data-label") || t.firstChild.textContent; closeSel(s); log(s, "SELECTED " + (t.getAttribute("data-label") || t.firstChild.textContent)); }
    // tabs
    if (t.classList.contains("gh-tab")) { const list = t.parentNode; qa(list, ".gh-tab").forEach((b     ) => { const on = b === t; b.setAttribute("aria-selected", String(on)); const p = q(root, "#" + b.getAttribute("aria-controls")); if (p) p.hidden = !on; }); }
    // segmented
    if (t.closest(".gh-seg")) {
      const seg = t.closest(".gh-seg"); qa(seg, "button").forEach((b     ) => b.setAttribute("aria-pressed", String(b === t)));
      const on = seg.getAttribute("data-on");
      if (on === "kay") { const k = q(seg.closest("[data-demo]") || root, ".gh-kay"); if (k) kaySetState(k, t.getAttribute("data-v")); }
      if (on === "reminder") { const r = q(seg.closest("[data-demo]") || root, ".gh-reminder"); q(r, ".gh-reminder__from").textContent = t.getAttribute("data-from"); q(r, ".gh-reminder__msg").textContent = t.getAttribute("data-msg"); q(r, ".gh-reminder__sig").textContent = t.getAttribute("data-sig"); }
      if (on === "budget") { const d = seg.closest("[data-demo]"); qa(d, "[data-budget]").forEach((r     ) => setBudget(r, +t.getAttribute("data-" + r.getAttribute("data-budget")))); const n = q(d, "[data-opt-note]"); if (n) n.textContent = t.getAttribute("data-note"); }
      if (on === "resup-preset") { const d = seg.closest("[data-calc]"); const r = q(d, ".gh-range"); r.value = t.getAttribute("data-v"); syncRange(root, r); calcs.resupply(d, +r.value); }
    }
    // choices
    if (t.classList.contains("gh-choice")) {
      const wrap = t.closest(".gh-choices"); qa(wrap, ".gh-choice").forEach((b     ) => b.setAttribute("aria-pressed", String(b === t))); wrap.classList.add("has-pick");
      log(t, "AVRAM: " + t.getAttribute("data-reply"));
      const scope = t.closest("[data-screen]") || t.closest("[data-demo]");
      const k = scope && q(scope, ".gh-kay"); const resp = t.getAttribute("data-kay");
      if (k && resp) win.setTimeout(() => kaySay(k, resp, "stable"), reduce ? 0 : 450);
      const send = scope && q(scope, "[data-send]"); if (send) send.disabled = false;
    }
    // check list
    if (t.classList.contains("gh-check__row")) { const order = ["hold", "go", "nogo"]; const cur = t.getAttribute("data-s"); t.setAttribute("data-s", order[(order.indexOf(cur) + 1) % 3]); updateCheck(t.closest(".gh-check")); }
    // table
    if (t.tagName === "BUTTON" && t.closest("th")) sortTable(t.closest("th"));
    if (t.tagName === "TR" && t.closest("tbody")) { qa(t.closest("tbody"), "tr").forEach((r     ) => r.setAttribute("aria-selected", String(r === t))); log(t, "ROW " + t.children[0].textContent + " SELECTED"); }
    // tank delta, replay
    if (t.hasAttribute("data-tank-delta")) { const tk = q(t.closest("[data-demo]"), "[data-tank]"); setTank(tk, +tk.getAttribute("data-value") + +t.getAttribute("data-tank-delta")); }
    if (t.hasAttribute("data-boot-replay")) runBoot(t.closest("[data-boot]"));
    if (t.hasAttribute("data-run-progress")) { const p = q(t.closest("[data-demo]"), ".gh-progress"); let f = 0; p.style.setProperty("--v", "0%"); const tm = win.setInterval(() => { f += 5; p.style.setProperty("--v", f + "%"); if (f >= 100) win.clearInterval(tm); }, 160); }
    if (t.hasAttribute("data-kay-resync")) { const k = q(t.closest("[data-demo]") || root, ".gh-kay"); kaySetState(k, "stable"); }
    // hint
    if (t.classList.contains("gh-hint__btn")) { const h = t.closest(".gh-hint"); const open = t.getAttribute("aria-expanded") !== "true"; t.setAttribute("aria-expanded", String(open)); q(h, ".gh-hint__confirm").hidden = !open; }
    if (t.hasAttribute("data-hint-send")) hintSend(t.closest(".gh-hint"), root);
    // reminder dismiss etc handled by data-log
    // dialog triggers (non-.gh-btn)
    if (!t.classList.contains("gh-btn") && (t.hasAttribute("data-open") || t.hasAttribute("data-close") || t.hasAttribute("data-toast"))) runActions(t);
    if (t.hasAttribute("data-kay-line")) { const k = q(t.closest("[data-demo]") || root, ".gh-kay"); kaySay(k, t.getAttribute("data-kay-line"), "stable"); }
    if (t.hasAttribute("data-commit")) { const sc = t.closest("[data-screen]"); const st = sc._air || {}; const sp = q(sc, "[data-commit-pct]"); if (sp) sp.textContent = (st.pct != null ? st.pct : 0) + "%"; if (st.marginV != null && st.marginV < 0) openScrim(sc, "warn"); }
    if (t.hasAttribute("data-motion")) { const f = q(t, "[data-fill]"); f.style.transition = "none"; f.style.width = "0"; win.requestAnimationFrame(() => win.requestAnimationFrame(() => { f.style.transition = ""; f.style.width = "100%"; })); }
  }
  function hintSend(h     , root     )       {
    const confirm = q(h, ".gh-hint__confirm"), tx = q(h, ".gh-hint__tx"), reply = q(h, ".gh-hint__reply"), btn = q(h, ".gh-hint__btn");
    confirm.hidden = true; tx.hidden = false; reply.hidden = true; btn.disabled = true;
    const c = q(tx, "[data-hint-count]"), bar = q(tx, ".gh-progress");
    let sec = 22 * 60 + 4; const total = sec; const t0 = win.performance.now(), dur = reduce ? 10 : 4200;
    const tm = win.setInterval(() => {
      const f = clamp((win.performance.now() - t0) / dur, 0, 1);
      c.textContent = mmss(Math.round(total * (1 - f)));
      bar.style.setProperty("--v", (f * 100).toFixed(1) + "%");
      if (f >= 1) {
        win.clearInterval(tm); tx.hidden = true; reply.hidden = false; btn.disabled = false; btn.setAttribute("aria-expanded", "false");
        const scope = h.closest("[data-screen]") || h.closest("[data-demo]");
        const bt = scope && q(scope, "[data-budget='time']");
        if (bt) { const add = +h.getAttribute("data-cost-units"); setBudget(bt, bt._prev || 0, +bt.getAttribute("data-used") + add); }
        const clk = scope && q(scope, "[data-clock]"); if (clk) { const p = clk.textContent.split(":"); let m = +p[0] * 60 + +p[1] + 22; clk.textContent = pad(Math.floor(m / 60) % 24) + ":" + pad(m % 60); }
        const k = scope && q(scope, ".gh-kay"); if (k && h.getAttribute("data-kay")) kaySay(k, h.getAttribute("data-kay"), "stable");
      }
    }, 60);
  }

  return { init: init, toast: toast, setRadial: setRadial, setTank: setTank, setBudget: setBudget, kaySay: kaySay, kaySetState: kaySetState, runBoot: runBoot, fitAll: fitAll };
}

if (typeof window !== 'undefined') { window.GHKit = createGHKit(window.document, window); }
