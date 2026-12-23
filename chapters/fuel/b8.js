/* GET HOME · Build 8: Code the Rover Brain (Leg 3 · Sol 72 Morning)
   Canon: Full Game Script Rev 2 (pp. 48-51).
   Route: #/b8/1 .. #/b8/7. Uses Yo (never Yohan). Ada accent indigo (#818cf8). */
(function () {
  const D = window.GH_B8;
  if (!D || !window.GH) return;

  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = s => String(s || '').replace(/\{P\}/g, GH.playerName ? GH.playerName() : 'Avi');
  const U = s => GH.unit ? GH.unit(P(s)) : E(P(s));
  const STORE_KEY = 'gh.b8';

  const loadSt = () => {
    try {
      return Object.assign({
        picked: null,
        s2Tried: {},
        s2Done: false,
        yoMarker: false,
        yoBadH: false,
        yoFixed: false,
        tspGreedy: false,
        tspUntangled: false,
        tspOrder: ['A', 'C', 'B', 'D'],
        chkTestedBad: false,
        chkTestedGood: false,
        plan: null,
        committed: false,
        partsDelta: 0,
        gotIt: null,
        mn: {},
        done: false
      }, JSON.parse(localStorage.getItem(STORE_KEY) || '{}'));
    } catch {
      return {
        picked: null, s2Tried: {}, s2Done: false, yoMarker: false, yoBadH: false, yoFixed: false,
        tspGreedy: false, tspUntangled: false, tspOrder: ['A', 'C', 'B', 'D'],
        chkTestedBad: false, chkTestedGood: false, plan: null, committed: false, partsDelta: 0,
        gotIt: null, mn: {}, done: false
      };
    }
  };
  const saveSt = st => { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {} };

  function playSfx(name, opts) {
    if (GH.audio && GH.audio.sfx) GH.audio.sfx(name, opts);
  }
  function playVoice(src) {
    if (GH.audio && GH.audio.voice) GH.audio.voice(src);
  }

  function bindScroll(el) {
    if (!el) return;
    let btn = el.querySelector('.b8-more');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'b8-more hide';
      btn.textContent = '▼ MORE';
      btn.onclick = () => el.scrollBy({ top: 180, behavior: 'smooth' });
      el.appendChild(btn);
    }
    const upd = () => {
      const need = el.scrollHeight - el.clientHeight > 14;
      const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      btn.classList.toggle('hide', !need || atEnd);
    };
    el.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd);
    setTimeout(upd, 120);
  }

  function speakBtn(voice) {
    if (!voice) return '';
    return '<button type="button" class="b8-say" data-say="' + E(voice) + '">▶ LISTEN</button>';
  }

  function wireSpeech(root) {
    root.querySelectorAll('[data-say]').forEach(btn => {
      btn.onclick = () => playVoice(btn.dataset.say);
    });
  }

  function lineHTML(l) {
    const ava = l.avatar ? '<img class="b8-ava" src="' + E(l.avatar) + '" alt="' + E(l.who) + '">' : '';
    return '<div class="b8-line ' + E(l.cls || '') + '">' +
      '<div class="b8-who"><span class="b8-who-l">' + ava + '<span>' + E(l.who) + '</span></span>' + speakBtn(l.voice) + '</div>' +
      '<p class="b8-txt">' + U(l.text) + '</p>' +
    '</div>';
  }

  function pickerSvg(id) {
    if (id === 'cable') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="none" stroke="#ff9468" stroke-width="3.5" stroke-dasharray="5 3"/><circle cx="24" cy="24" r="7" fill="none" stroke="#ffd27a" stroke-width="3"/><line x1="34" y1="34" x2="43" y2="41" stroke="#ff9468" stroke-width="3"/></svg>';
    }
    if (id === 'disco') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="16" fill="#1b2654" stroke="#a5b4fc" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="#ffd27a"/><path d="M12 18 H36 M12 30 H36 M18 10 V38 M30 10 V38" stroke="#818cf8" stroke-width="1.5" opacity=".7"/></svg>';
    }
    if (id === 'core') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="11" y="11" width="26" height="26" rx="5" fill="#141c4a" stroke="#818cf8" stroke-width="2.5"/><path d="M16 24 L20 18 L24 30 L28 19 L32 24" fill="none" stroke="#a5b4fc" stroke-width="2.5" stroke-linecap="round"/><path d="M24 5 V11 M24 37 V43 M5 24 H11 M37 24 H43" stroke="#7ee8ff" stroke-width="2.5"/></svg>';
    }
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="14" y="10" width="12" height="28" rx="3" transform="rotate(25 24 24)" fill="#e8eef6" stroke="#8fb8de" stroke-width="2"/><rect x="18" y="8" width="8" height="7" rx="1.5" transform="rotate(25 24 24)" fill="#ff7b47"/></svg>';
  }

  /* ===== REAL 16x12 GRAPH SEARCH ENGINE (DFS / BFS / Dijkstra / A*) ===== */
  function runGridSearch(grid, strat, weight) {
    const R = grid.length, C = grid[0].length;
    let sr = 0, sc = 0, gr = 0, gc = 0;
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (grid[r][c] === 'S') { sr = r; sc = c; }
        if (grid[r][c] === 'G') { gr = r; gc = c; }
      }
    }
    const costOf = (r, c) => grid[r][c] === 'g' ? 3 : (grid[r][c] === 's' ? 8 : 1);
    const h = (r, c) => Math.abs(r - gr) + Math.abs(c - gc);
    const key = (r, c) => r + ',' + c;
    const dirs = [[0, 1], [1, 0], [-1, 0], [0, -1]];
    const visited = new Set();
    const parent = new Map();
    const gScore = new Map();
    const startK = key(sr, sc), goalK = key(gr, gc);
    gScore.set(startK, 0);
    parent.set(startK, null);

    if (strat === 'dfs' || strat === 'bfs') {
      const frontier = [[sr, sc]];
      const seen = new Set([startK]);
      while (frontier.length) {
        const pair = strat === 'dfs' ? frontier.pop() : frontier.shift();
        const r = pair[0], c = pair[1], k = key(r, c);
        visited.add(k);
        if (k === goalK) break;
        for (let i = 0; i < dirs.length; i++) {
          const nr = r + dirs[i][0], nc = c + dirs[i][1];
          if (nr < 0 || nr >= R || nc < 0 || nc >= C || grid[nr][nc] === '#') continue;
          const nk = key(nr, nc);
          if (!seen.has(nk)) {
            seen.add(nk);
            parent.set(nk, k);
            frontier.push([nr, nc]);
          }
        }
      }
    } else {
      const w = strat === 'astar' ? weight : 0;
      const open = [{ r: sr, c: sc, f: w * h(sr, sc), g: 0, hv: h(sr, sc) }];
      while (open.length) {
        open.sort((a, b) => (a.f - b.f) || (a.hv - b.hv));
        const item = open.shift();
        const k = key(item.r, item.c);
        if (visited.has(k)) continue;
        visited.add(k);
        if (k === goalK) break;
        for (let i = 0; i < dirs.length; i++) {
          const nr = item.r + dirs[i][0], nc = item.c + dirs[i][1];
          if (nr < 0 || nr >= R || nc < 0 || nc >= C || grid[nr][nc] === '#') continue;
          const nk = key(nr, nc);
          if (visited.has(nk)) continue;
          const ng = item.g + costOf(nr, nc);
          const prev = gScore.has(nk) ? gScore.get(nk) : Infinity;
          if (ng < prev) {
            gScore.set(nk, ng);
            parent.set(nk, k);
            const hv = h(nr, nc);
            open.push({ r: nr, c: nc, f: ng + w * hv, g: ng, hv });
          }
        }
      }
    }

    const path = [];
    const pathSet = new Set();
    let cur = goalK;
    if (parent.has(goalK)) {
      while (cur) {
        const parts = cur.split(',').map(Number);
        path.unshift(parts);
        pathSet.add(cur);
        cur = parent.get(cur);
      }
    }
    let totalCost = 0, sandHits = 0;
    for (let i = 1; i < path.length; i++) {
      const r = path[i][0], c = path[i][1];
      totalCost += costOf(r, c);
      if (grid[r][c] === 's') sandHits++;
    }
    return { visited, path, pathSet, checked: visited.size, steps: Math.max(0, path.length - 1), totalCost, sandHits };
  }

  function gridSvg(grid, res, markerErased) {
    const cell = 30, pad = 6, R = grid.length, C = grid[0].length;
    const W = C * cell + pad * 2, H = R * cell + pad * 2;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-label="16 by 12 Mars terrain grid showing dust, gravel, soft sand, boulders, search wavefront, and rover route">' +
      '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="8" fill="#061224" stroke="#2c537a"/>';

    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        const ch = grid[r][c];
        const x = pad + c * cell, y = pad + r * cell;
        const k = r + ',' + c;
        let fill = '#122238'; /* dust=1 */
        if (ch === 'g') fill = '#2b3d57'; /* gravel=3 */
        if (ch === 's') fill = '#5e3d1c'; /* soft sand=8 */
        if (ch === '#') fill = '#434b5c'; /* boulder wall */
        if (res.visited.has(k) && ch !== '#' && ch !== 'S' && ch !== 'G') {
          fill = ch === 's' ? '#7a4522' : (ch === 'g' ? '#2c4f78' : '#1b3e68');
        }
        out += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" rx="4" fill="' + fill + '" stroke="#0b1a30" stroke-width="1"/>';
        if (res.visited.has(k) && !res.pathSet.has(k) && ch !== 'S' && ch !== 'G') {
          out += '<circle cx="' + (x + cell / 2) + '" cy="' + (y + cell / 2) + '" r="3" fill="#818cf8" opacity="0.65"/>';
        }
        if (ch === '#') {
          const isTarget = markerErased && r === 4 && c === 5;
          out += '<polygon points="' + (x + 6) + ',' + (y + 22) + ' ' + (x + 12) + ',' + (y + 8) + ' ' + (x + 23) + ',' + (y + 10) + ' ' + (x + 25) + ',' + (y + 23) + '" fill="' + (isTarget ? '#737d94' : '#8b95ab') + '" stroke="' + (isTarget ? '#ff7e75' : '#262d3a') + '" stroke-width="1.5"/>';
          if (isTarget) {
            out += '<line x1="' + (x + 4) + '" y1="' + (y + 4) + '" x2="' + (x + 26) + '" y2="' + (y + 26) + '" stroke="#ff6b62" stroke-width="2.5"/>';
          }
        }
        if (ch === 'S') {
          out += '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (cell - 6) + '" height="' + (cell - 6) + '" rx="5" fill="#1e40af" stroke="#7ee8ff" stroke-width="2"/>' +
            '<text x="' + (x + cell / 2) + '" y="' + (y + 20) + '" text-anchor="middle" fill="#fff" font-size="13" font-weight="900" font-family="monospace">S</text>';
        }
        if (ch === 'G') {
          out += '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (cell - 6) + '" height="' + (cell - 6) + '" rx="5" fill="#0f5132" stroke="#48e09b" stroke-width="2"/>' +
            '<text x="' + (x + cell / 2) + '" y="' + (y + 20) + '" text-anchor="middle" fill="#b8ffe0" font-size="13" font-weight="900" font-family="monospace">A</text>';
        }
      }
    }

    if (res.path.length > 1) {
      const pts = res.path.map(p => (pad + p[1] * cell + cell / 2) + ',' + (pad + p[0] * cell + cell / 2)).join(' ');
      const pCol = res.sandHits > 0 ? '#ff9468' : '#48e09b';
      out += '<polyline points="' + pts + '" fill="none" stroke="' + pCol + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    out += '</svg>';
    return out;
  }

  /* ===== TSP GEOMETRY HELPERS (Stage 4) ===== */
  function segCross(a, b, c, d) {
    const ccw = (p1, p2, p3) => (p3.y - p1.y) * (p2.x - p1.x) > (p2.y - p1.y) * (p3.x - p1.x);
    return (ccw(a, c, d) !== ccw(b, c, d)) && (ccw(a, b, c) !== ccw(a, b, d));
  }

  function evalTsp(order) {
    const S4 = D.stage4;
    const pts = [S4.hab].concat(order.map(id => S4.crates[id]), [S4.hab]);
    let pxDist = 0;
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      pxDist += Math.hypot(b.x - a.x, b.y - a.y);
      segs.push([a, b]);
    }
    let crossings = 0;
    for (let i = 0; i < segs.length; i++) {
      for (let j = i + 2; j < segs.length; j++) {
        if (i === 0 && j === segs.length - 1) continue;
        if (segCross(segs[i][0], segs[i][1], segs[j][0], segs[j][1])) crossings++;
      }
    }
    const km = +(pxDist * 0.038).toFixed(1);
    const battery = crossings > 0 ? 4 : (km <= 38.5 ? 28 : 19);
    return { pts, segs, km, crossings, battery, clean: crossings === 0 && battery >= 28 };
  }

  function tspSvg(order, selectedId) {
    const S4 = D.stage4;
    const ev = evalTsp(order);
    const lineCol = ev.crossings > 0 ? '#ff9447' : '#48e09b';
    let out = '<svg viewBox="0 0 520 250" aria-label="4-crate Hermes drop Mars map showing rover loop and battery margin">' +
      '<rect x="4" y="4" width="512" height="242" rx="10" fill="#071326" stroke="#2c537a"/>' +
      /* Subtle terrain contours */
      '<ellipse cx="290" cy="126" rx="190" ry="96" fill="none" stroke="#183252" stroke-width="1.5" stroke-dasharray="6 5"/>' +
      '<ellipse cx="320" cy="126" rx="115" ry="58" fill="none" stroke="#183252" stroke-width="1.5" stroke-dasharray="4 4"/>';

    for (let i = 0; i < ev.segs.length; i++) {
      const a = ev.segs[i][0], b = ev.segs[i][1];
      out += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + lineCol + '" stroke-width="' + (ev.crossings > 0 ? 4 : 4.5) + '" stroke-linecap="round" opacity="0.92"/>';
    }
    if (ev.crossings > 0) {
      out += '<circle cx="320" cy="126" r="14" fill="rgba(255,90,70,0.22)" stroke="#ff7e75" stroke-width="2"/>' +
        '<text x="320" y="131" text-anchor="middle" fill="#ff9e98" font-size="13" font-weight="900" font-family="monospace">X</text>';
    }

    /* Hab node */
    const h = S4.hab;
    out += '<rect x="' + (h.x - 34) + '" y="' + (h.y - 20) + '" width="68" height="40" rx="8" fill="#10294a" stroke="#7ee8ff" stroke-width="2.5"/>' +
      '<text x="' + h.x + '" y="' + (h.y + 4) + '" text-anchor="middle" fill="#7ee8ff" font-size="12" font-weight="900" font-family="monospace">HAB BAY</text>';

    /* Crate nodes (clickable for swap!) */
    order.forEach((id, idx) => {
      const c = S4.crates[id];
      const isSel = selectedId === id;
      const stroke = isSel ? '#ffd166' : (ev.clean ? '#48e09b' : '#a5b4fc');
      out += '<g class="b8-node" data-cid="' + id + '" style="cursor:pointer">' +
        '<rect x="' + (c.x - 42) + '" y="' + (c.y - 24) + '" width="84" height="48" rx="9" fill="' + (isSel ? '#3e3010' : '#131f44') + '" stroke="' + stroke + '" stroke-width="' + (isSel ? 3 : 2.2) + '"/>' +
        '<text x="' + c.x + '" y="' + (c.y - 3) + '" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900" font-family="monospace">#' + (idx + 1) + ' · ' + c.label + '</text>' +
        '<text x="' + c.x + '" y="' + (c.y + 13) + '" text-anchor="middle" fill="#c7d2fe" font-size="9.5" font-weight="700" font-family="monospace">' + c.sub + '</text>' +
      '</g>';
    });

    /* Battery bar inside SVG bottom */
    const bCol = ev.battery <= 10 ? '#ff6b62' : '#48e09b';
    const bW = Math.round((ev.battery / 40) * 140);
    out += '<rect x="16" y="214" width="220" height="24" rx="6" fill="#061224" stroke="' + bCol + '" stroke-width="1.5"/>' +
      '<text x="26" y="230" fill="#dbeafe" font-size="11" font-weight="800" font-family="monospace">BATTERY:</text>' +
      '<rect x="88" y="220" width="100" height="12" rx="3" fill="#0c1d36"/>' +
      '<rect x="88" y="220" width="' + Math.min(100, bW) + '" height="12" rx="3" fill="' + bCol + '"/>' +
      '<text x="228" y="230" text-anchor="end" fill="' + bCol + '" font-size="11" font-weight="900" font-family="monospace">' + ev.battery + '%</text>';

    out += '</svg>';
    return out;
  }

  /* ===== STAGE RENDERER ===== */
  GH.screen('b8', {
    render(stage, args) {
      const n = Math.max(1, Math.min(7, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const total = 7;

      const F = GH.frame({
        id: 'b8-' + n,
        kicker: D.kicker,
        kickerSub: D.kickerSub,
        title: D.title,
        step: 'STEP ' + n + ' OF ' + total,
        home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/b8/' + (n - 1) : '#/deck') + '">◂ BACK</a>' +
          '<div id="prompt" class="instr"></div>' +
          '<div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < total ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);

      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => {
        nextBtn.disabled = !ready;
        nextBtn.classList.toggle('pri', !!ready);
        GH.instr(promptEl, msg || '', !ready);
      };
      nextBtn.onclick = () => {
        if (nextBtn.disabled) return;
        if (n < total) location.hash = '#/b8/' + (n + 1);
        else location.hash = '#/deck';
      };

      const hook = GH.hook('b8', { stage: n, st, A: {} });

      /* ===== STAGE 1: ROVER DOCKING BAY OPENING + ADA ORIGIN + DISCO JOKE + DAD MEMORY + PICKER ===== */
      if (n === 1) {
        const S1 = D.stage1;
        if (!st.dadSeen) { st.dadSeen = true; saveSt(st); if (GH.fileNotes) GH.fileNotes(['b8_dad_ahead'], true); }
        F.body.innerHTML =
          '<div class="b8-grid">' +
            '<div class="b8-col">' +
              '<div class="b8-art">' +
                '<img src="' + E(S1.art.img) + '" alt="' + E(S1.art.alt) + '">' +
                '<div class="tg"><b>' + E(S1.art.badgeTop) + '</b><span>' + E(S1.art.badgeSub) + '</span></div>' +
              '</div>' +
              '<div class="b8-sfx">' + E(S1.sfxCue) + '</div>' +
            '</div>' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s1r">' +
                S1.lines.map(lineHTML).join('') +
                '<div class="b8-box ada-box">' +
                  '<div class="b8-hd ada-hd"><span>DOCKING BAY RACK</span><span>PICK THE RIGHT GEAR</span></div>' +
                  '<p class="b8-sub">' + U(S1.pickerPrompt) + '</p>' +
                  '<div class="b8-pick" id="b8pick">' +
                    S1.picker.map(p =>
                      '<button type="button" class="b8-pcard" data-pid="' + E(p.id) + '">' +
                        pickerSvg(p.id) + '<span>' + E(p.label) + '</span>' +
                      '</button>'
                    ).join('') +
                  '</div>' +
                  '<div class="b8-pfb" id="b8pfb" style="display:none"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        const fb = F.body.querySelector('#b8pfb');
        const cards = [...F.body.querySelectorAll('.b8-pcard')];

        function pick(id, silent) {
          const item = S1.picker.find(x => x.id === id);
          if (!item) return;
          cards.forEach(c => {
            c.classList.remove('ok', 'bad');
            if (c.dataset.pid === id) c.classList.add(item.ok ? 'ok' : 'bad');
          });
          fb.style.display = 'block';
          fb.className = 'b8-pfb ' + (item.ok ? 'ok' : 'bad');
          fb.textContent = item.why;
          if (item.ok) {
            st.picked = id;
            saveSt(st);
            if (!silent) playSfx('ok');
            setNext(true, 'ADA-01 nav core loaded — open Ada’s Rover Brain Lab.');
          } else {
            if (!silent) playSfx('beep');
            setNext(false, 'Not that one — grab the ADA-01 nav core and terrain grid.');
          }
        }

        cards.forEach(c => { c.onclick = () => pick(c.dataset.pid, false); });
        if (st.picked) pick(st.picked, true);
        else setNext(false, 'Pick the right gear from the docking-bay rack to begin.');

        hook.A.plug = () => pick('core', true);
        hook.A.answer = 'ADA-01 Nav Core & Terrain Grid';

        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b8s1r'));
        return;
      }

      /* ===== STAGE 2: TOY 8A — 16x12 MARS TERRAIN GRID + QUEUE/STACK/DIJKSTRA/A* ===== */
      if (n === 2) {
        const S2 = D.stage2;
        const bfsBase = runGridSearch(S2.grid, 'bfs', 1.0);
        let strat = 'dfs';
        let weight = 1.0;

        const STRATS = {
          dfs: { name: 'LIFO Stack (DFS)', code: 'frontier.pop()  // last in, first out — dives deep!' },
          bfs: { name: 'FIFO Queue (BFS)', code: 'frontier.shift()  // first in, first out — even ripple' },
          dijkstra: { name: 'Dijkstra (Terrain Cost)', code: 'pop_lowest(g)  // dust=1, gravel=3, sand=8' },
          astar: { name: 'A* (Cost + Heuristic)', code: 'pop_lowest(g + w * h)  // cost + distance to Crate A' }
        };

        F.body.innerHTML =
          '<div class="b8-grid wide">' +
            '<div class="b8-col">' +
              '<div class="b8-box ada-box" style="flex:1;min-height:0">' +
                '<div class="b8-hd ada-hd"><span>ADA’S ROVER BRAIN LAB · 16×12 MARS GRID</span><span id="b8s2tag"></span></div>' +
                '<div class="b8-svgbox">' +
                  '<div id="b8grid"></div>' +
                  '<div class="b8-leg">' +
                    '<span><i style="background:#122238;border:1px solid #355270"></i>Dust (1)</span>' +
                    '<span><i style="background:#2b3d57"></i>Gravel (3)</span>' +
                    '<span><i style="background:#5e3d1c"></i>Soft Sand (8)</span>' +
                    '<span><i style="background:#8b95ab"></i>Boulder (Wall)</span>' +
                    '<span><i style="background:#818cf8"></i>Checked</span>' +
                  '</div>' +
                '</div>' +
                '<div class="b8-stats" id="b8stats"></div>' +
              '</div>' +
            '</div>' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s2r">' +
                '<div class="b8-box ada-box">' +
                  '<div class="b8-hd ada-hd"><span>MODULAR FUNCTION · SWAP STRATEGY</span><span id="b8s2prog"></span></div>' +
                  '<div class="b8-code" id="b8code"></div>' +
                  '<div class="b8-row" id="b8sbtns">' +
                    '<button type="button" class="b8-btn" data-st="dfs">LIFO STACK (DFS)</button>' +
                    '<button type="button" class="b8-btn" data-st="bfs">FIFO QUEUE (BFS)</button>' +
                    '<button type="button" class="b8-btn" data-st="dijkstra">DIJKSTRA</button>' +
                    '<button type="button" class="b8-btn" data-st="astar">A* HEURISTIC</button>' +
                  '</div>' +
                  '<label class="b8-sl">A* Heuristic Weight w = <span id="b8wval">1.0</span> (1.0 optimal · 5.0 bad overestimate)' +
                    '<input type="range" id="b8w" min="0" max="5" step="0.5" value="1" aria-label="A star heuristic weight 0 to 5">' +
                  '</label>' +
                  '<div class="b8-eq">' +
                    '<div class="b8-eq-line">f(n) = g(n) + w · h(n)</div>' +
                    '<div class="b8-eq-sub">g(n) = dust(1) + gravel(3) + sand(8) · h(n) = Manhattan distance</div>' +
                  '</div>' +
                '</div>' +
                '<div class="b8-sfx">' + E(S2.sfxCue) + '</div>' +
                S2.lines.map(lineHTML).join('') +
              '</div>' +
            '</div>' +
          '</div>';

        const gridHost = F.body.querySelector('#b8grid');
        const statsEl = F.body.querySelector('#b8stats');
        const codeEl = F.body.querySelector('#b8code');
        const tagEl = F.body.querySelector('#b8s2tag');
        const progEl = F.body.querySelector('#b8s2prog');
        const wSlider = F.body.querySelector('#b8w');
        const wVal = F.body.querySelector('#b8wval');
        const sBtns = [...F.body.querySelectorAll('#b8sbtns .b8-btn')];

        function renderToy(playSound) {
          const res = runGridSearch(S2.grid, strat, weight);
          const cutPct = Math.round(((bfsBase.checked - res.checked) / bfsBase.checked) * 100);
          gridHost.innerHTML = gridSvg(S2.grid, res, false);
          tagEl.textContent = STRATS[strat].name.toUpperCase();
          wVal.textContent = weight.toFixed(1);
          wSlider.value = String(weight);
          sBtns.forEach(b => b.classList.toggle('on', b.dataset.st === strat));

          codeEl.innerHTML =
            'function find_path(start, goal) {\n' +
            '  while (frontier.length > 0) {\n' +
            '    next = <span class="hi">' + E(STRATS[strat].code) + '</span>\n' +
            '    if (next == goal) return trace_route(next);\n' +
            '  }\n' +
            '}';

          const goodAstar = strat === 'astar' && weight === 1.0 && res.sandHits === 0 && cutPct >= 70;
          statsEl.innerHTML =
            '<div class="b8-stat ' + (goodAstar ? 'ok' : '') + '"><small>CHECKED</small><b>' + res.checked + ' sq</b></div>' +
            '<div class="b8-stat"><small>TERRAIN COST</small><b>' + res.totalCost + '</b></div>' +
            '<div class="b8-stat ' + (res.sandHits > 0 ? 'bad' : 'ok') + '"><small>SAND PITS</small><b>' + res.sandHits + '</b></div>' +
            '<div class="b8-stat ' + (cutPct >= 70 && res.sandHits === 0 ? 'ok' : '') + '"><small>VS BFS</small><b>' + (cutPct >= 0 ? '−' + cutPct + '%' : '+' + Math.abs(cutPct) + '%') + '</b></div>';

          st.s2Tried = st.s2Tried || {};
          st.s2Tried[strat] = true;
          const gotDfs = !!st.s2Tried.dfs;
          const gotBfs = !!st.s2Tried.bfs;
          const gotAstar = !!st.s2Tried.astar && goodAstar;
          const count = (gotDfs ? 1 : 0) + (gotBfs ? 1 : 0) + (st.s2Tried.astar ? 1 : 0);
          progEl.textContent = count + ' / 3 TESTED';

          if (gotDfs && gotBfs && gotAstar) {
            st.s2Done = true;
            saveSt(st);
            if (playSound) playSfx('ok');
            setNext(true, 'A* cut checked squares by ' + cutPct + '% with zero sand traps! Continue to Yo’s QA test.');
          } else {
            saveSt(st);
            if (playSound) playSfx(res.sandHits > 0 ? 'beep' : 'tap', { vol: 0.45 });
            if (!gotDfs) setNext(false, 'Test LIFO Stack (DFS), FIFO Queue (BFS), and A* (w = 1.0) to compare search efficiency.');
            else if (!gotBfs) setNext(false, 'Now switch to FIFO Queue (BFS), then A* Heuristic (w = 1.0).');
            else setNext(false, 'Now run A* Heuristic at w = 1.0 to cut checked squares by 70%+ and avoid all sand pits.');
          }

          hook.state = { strat, weight, checked: res.checked, totalCost: res.totalCost, sandHits: res.sandHits, cutPct, s2Done: st.s2Done };
        }

        sBtns.forEach(b => {
          b.onclick = () => {
            strat = b.dataset.st;
            if (strat === 'astar' && weight === 0) weight = 1.0;
            renderToy(true);
          };
        });
        wSlider.addEventListener('input', () => {
          weight = parseFloat(wSlider.value);
          strat = 'astar';
          renderToy(true);
        });

        hook.A.plug = () => {
          st.s2Tried = { dfs: true, bfs: true, dijkstra: true, astar: true };
          strat = 'astar';
          weight = 1.0;
          renderToy(false);
        };
        hook.A.answer = 'Test LIFO Stack (DFS), FIFO Queue (BFS), and A* Heuristic at w = 1.0 (≥70% fewer squares, 0 sand pits)';

        renderToy(false);
        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b8s2r'));
        /* v16.1 item 4: on wide viewports (iPad full-screen Safari 1180x682, desktop 1611x962) the wider stage makes the Mars grid
           taller and pushes the CHECKED / TERRAIN COST / SAND PITS / VS BFS readouts past the bottom of the left column.
           Keep the grid prominent and let the column scroll, with the sticky ▼ MORE of bindScroll. */
        const b8L = F.body.querySelector('.b8-grid > .b8-col');
        const b8Lchk = () => { if (!b8L || !b8L.isConnected) return;
          if (!b8L.classList.contains('b8-lscroll') && b8L.scrollHeight > b8L.clientHeight + 2) { b8L.classList.add('b8-lscroll'); bindScroll(b8L); } };
        b8Lchk(); requestAnimationFrame(b8Lchk); [150, 500, 1200].forEach(t => setTimeout(b8Lchk, t));
        if (b8L && window.ResizeObserver) { const ro = new ResizeObserver(() => b8Lchk()); [...b8L.children].forEach(c => ro.observe(c)); b8L.querySelectorAll('svg').forEach(c => ro.observe(c)); }
        return;
      }

      /* ===== STAGE 3: YO'S QA STRESS TEST — DRY-ERASE BOULDER & BAD HEURISTIC ===== */
      if (n === 3) {
        const S3 = D.stage3;
        const S2 = D.stage2;
        let markerOn = !!st.yoMarker;
        let badH = !!st.yoBadH && !st.yoFixed;

        F.body.innerHTML =
          '<div class="b8-grid">' +
            '<div class="b8-col">' +
              '<div class="b8-art">' +
                '<img src="' + E(S3.art.img) + '" alt="' + E(S3.art.alt) + '">' +
                '<div class="tg"><b>' + E(S3.art.badgeTop) + '</b><span>' + E(S3.art.badgeSub) + '</span></div>' +
              '</div>' +
              '<div class="b8-sfx">' + E(S3.sfxCue) + '</div>' +
            '</div>' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s3r">' +
                S3.lines.map(lineHTML).join('') +
                '<div class="b8-box ada-box">' +
                  '<div class="b8-hd ada-hd"><span>QA STRESS BENCH</span><span id="b8yost">READY</span></div>' +
                  '<div class="b8-row">' +
                    '<button type="button" class="b8-btn warn" id="b8ymark">1 · ERASE BOULDER (YO’S MARKER)</button>' +
                    '<button type="button" class="b8-btn warn" id="b8ybad">2 · OVERESTIMATE HEURISTIC (w = 5.0)</button>' +
                    '<button type="button" class="b8-btn good" id="b8yfix">3 · RESTORE ADMISSIBLE A* (w = 1.0)</button>' +
                  '</div>' +
                  '<div class="b8-svgbox"><div id="b8ygrid"></div></div>' +
                  '<div id="b8yfb" class="b8-pfb">Run Yo’s marker test and the bad heuristic test, then restore w = 1.0.</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        const yGrid = F.body.querySelector('#b8ygrid');
        const yFb = F.body.querySelector('#b8yfb');
        const ySt = F.body.querySelector('#b8yost');

        function drawYo(playSound) {
          const w = badH ? 5.0 : 1.0;
          const res = runGridSearch(S2.grid, 'astar', w);
          yGrid.innerHTML = gridSvg(S2.grid, res, markerOn);

          if (badH) {
            ySt.textContent = 'SAND TRAP · w = 5.0';
            yFb.className = 'b8-pfb bad';
            yFb.textContent = 'SAND TRAP WARNING: Bad heuristic (w = 5.0) overestimated distance, panicked, and drove straight across ' + res.sandHits + ' soft sand squares (cost ' + res.totalCost + ')!';
          } else if (st.yoFixed) {
            ySt.textContent = 'ADMISSIBLE A* · w = 1.0';
            yFb.className = 'b8-pfb ok';
            yFb.textContent = '✓ Restored admissible A* (w = 1.0): 3-ton boulders stay walls, 0 sand traps hit, cost ' + res.totalCost + '.';
          } else if (markerOn) {
            ySt.textContent = 'BOULDER STILL SOLID';
            yFb.className = 'b8-pfb bad';
            yFb.textContent = 'DRY-ERASE TEST: Erasing a boulder on glass doesn’t move a 3-ton rock on Mars! A* still routes around it. Now try step 2: Overestimate Heuristic (w = 5.0).';
          } else {
            ySt.textContent = 'READY';
            yFb.className = 'b8-pfb';
            yFb.textContent = 'Run Yo’s marker test and the bad heuristic test, then restore w = 1.0.';
          }

          const ready = !!(st.yoMarker && st.yoBadH && st.yoFixed);
          if (ready) {
            if (playSound) playSfx('ok');
            setNext(true, 'Yo’s QA stress test cleared! Next: untangle the 4-crate Hermes drop loop.');
          } else {
            setNext(false, 'Run Yo’s marker test, trip the bad heuristic sand trap, and restore admissible A* (w = 1.0).');
          }
          hook.state = { yoMarker: st.yoMarker, yoBadH: st.yoBadH, yoFixed: st.yoFixed, sandHits: res.sandHits };
        }

        F.body.querySelector('#b8ymark').onclick = () => {
          markerOn = true; badH = false; st.yoMarker = true; saveSt(st);
          playSfx('thud', { vol: 0.5 });
          drawYo(false);
        };
        F.body.querySelector('#b8ybad').onclick = () => {
          badH = true; st.yoBadH = true; st.yoFixed = false; saveSt(st);
          playSfx('alarm', { vol: 0.45 });
          drawYo(false);
        };
        F.body.querySelector('#b8yfix').onclick = () => {
          badH = false; st.yoFixed = true; saveSt(st);
          drawYo(true);
        };

        hook.A.plug = () => {
          markerOn = true; badH = false;
          st.yoMarker = true; st.yoBadH = true; st.yoFixed = true;
          saveSt(st);
          drawYo(false);
        };
        hook.A.answer = 'Run Marker Test → Overestimate Heuristic (w = 5.0) → Restore Admissible A* (w = 1.0)';

        drawYo(false);
        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b8s3r'));
        return;
      }

      /* ===== STAGE 4: TOY 8B — VISUAL 4-CRATE TRAVELING SALESMAN SIM (NO CODE WRITING) ===== */
      if (n === 4) {
        const S4 = D.stage4;
        let order = Array.isArray(st.tspOrder) && st.tspOrder.length === 4 ? st.tspOrder.slice() : S4.greedyOrder.slice();
        let selectedCrate = null;
        let previewTimer = null;

        F.body.innerHTML =
          '<div class="b8-grid wide">' +
            '<div class="b8-col">' +
              '<div class="b8-box ada-box" style="flex:1;min-height:0">' +
                '<div class="b8-hd ada-hd"><span>HERMES DROP · 4-CRATE VISUAL TSP MAP</span><span id="b8tsptag"></span></div>' +
                '<div class="b8-svgbox" id="b8tspmap"></div>' +
                '<div class="b8-stats" id="b8tspstats"></div>' +
                '<div id="b8tspbanner" style="display:none"></div>' +
              '</div>' +
            '</div>' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s4r">' +
                '<div class="b8-box ada-box">' +
                  '<div class="b8-hd ada-hd"><span>SWAP CRATE ORDER (NO CODE NEEDED)</span><span>TAP TWO CRATES TO SWAP</span></div>' +
                  '<div class="b8-order" id="b8order"></div>' +
                  '<div class="b8-row">' +
                    '<button type="button" class="b8-btn warn" id="b8greedy">GREEDY NEAREST-NEIGHBOR</button>' +
                    '<button type="button" class="b8-btn pri" id="b8swapbc">SWAP B ↔ C (2-OPT)</button>' +
                    '<button type="button" class="b8-btn" id="b8preview">PREVIEW OTHER ORDERS</button>' +
                  '</div>' +
                  '<div class="b8-eq" id="b8combo">' +
                    '<div class="b8-eq-line">Unique Loops = (N − 1)! ÷ 2</div>' +
                    '<div class="b8-eq-sub">4 stops → 3 unique loops · 10 stops → 181,440 · 20 stops → 6.08 × 10¹⁶</div>' +
                  '</div>' +
                '</div>' +
                '<div class="b8-sfx">' + E(S4.sfxCue) + '</div>' +
                S4.lines.map(lineHTML).join('') +
              '</div>' +
            '</div>' +
          '</div>';

        const mapHost = F.body.querySelector('#b8tspmap');
        const statsEl = F.body.querySelector('#b8tspstats');
        const bannerEl = F.body.querySelector('#b8tspbanner');
        const orderEl = F.body.querySelector('#b8order');
        const tagEl = F.body.querySelector('#b8tsptag');

        function swapIds(a, b) {
          const i = order.indexOf(a), j = order.indexOf(b);
          if (i < 0 || j < 0 || i === j) return;
          const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
          selectedCrate = null;
          st.tspOrder = order.slice();
          saveSt(st);
          renderTsp(true);
        }

        function clickCrate(id) {
          if (!selectedCrate) {
            selectedCrate = id;
            playSfx('tap', { vol: 0.45 });
            renderTsp(false);
          } else if (selectedCrate === id) {
            selectedCrate = null;
            renderTsp(false);
          } else {
            swapIds(selectedCrate, id);
          }
        }

        function renderTsp(playSound) {
          const ev = evalTsp(order);
          mapHost.innerHTML = tspSvg(order, selectedCrate);
          mapHost.querySelectorAll('.b8-node').forEach(g => {
            g.onclick = () => clickCrate(g.dataset.cid);
          });

          tagEl.textContent = ev.crossings > 0 ? 'ORANGE CROSSING X · 4% RED' : 'UNCROSSED LOOP · 28% GREEN';

          orderEl.innerHTML =
            '<span class="b8-chip hab">HAB</span>' +
            order.map(id =>
              '<button type="button" class="b8-chip' + (selectedCrate === id ? ' sel' : '') + '" data-cid="' + id + '">CRATE ' + id + '</button>'
            ).join('') +
            '<span class="b8-chip hab">HAB</span>';
          orderEl.querySelectorAll('button.b8-chip').forEach(b => {
            b.onclick = () => clickCrate(b.dataset.cid);
          });

          statsEl.innerHTML =
            '<div class="b8-stat"><small>LOOP DISTANCE</small><b>' + ev.km + ' km</b></div>' +
            '<div class="b8-stat ' + (ev.crossings > 0 ? 'bad' : 'ok') + '"><small>CROSSINGS</small><b>' + ev.crossings + '</b></div>' +
            '<div class="b8-stat ' + (ev.battery <= 10 ? 'bad' : 'ok') + '"><small>BATTERY MARGIN</small><b>' + ev.battery + '%</b></div>' +
            '<div class="b8-stat"><small>ORDER</small><b>' + order.join('→') + '</b></div>';

          if (ev.crossings > 0) {
            st.tspGreedy = true;
            bannerEl.style.display = 'block';
            bannerEl.className = 'b8-red';
            bannerEl.textContent = 'GREEDY NEAREST-NEIGHBOR: Route crosses its own tracks in an orange X — battery margin drops to 4% RED! Swap Crates B and C to untangle.';
            if (playSound) playSfx('beep');
          } else if (ev.clean) {
            st.tspUntangled = true;
            bannerEl.style.display = 'block';
            bannerEl.className = 'b8-green';
            bannerEl.textContent = '✓ 2-OPT ROUTE UNTANGLED · BATTERY MARGIN JUMPED FROM 4% RED TO 28% GREEN · ZERO CROSSINGS.';
            if (playSound) playSfx('ok');
          } else {
            bannerEl.style.display = 'none';
          }

          saveSt(st);
          if (st.tspGreedy && st.tspUntangled && ev.clean) {
            setNext(true, 'Route untangled with 28% battery margin! Next: guard the waypoint radio with a checksum.');
          } else if (!st.tspGreedy) {
            setNext(false, 'Click GREEDY NEAREST-NEIGHBOR first to see the orange crossing X, then swap crates to untangle.');
          } else {
            setNext(false, 'Untangle the crossing X (swap Crates B and C) so battery jumps from 4% RED to 28% GREEN.');
          }
          hook.state = { order: order.slice(), crossings: ev.crossings, battery: ev.battery, km: ev.km, clean: ev.clean };
        }

        F.body.querySelector('#b8greedy').onclick = () => {
          if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
          order = S4.greedyOrder.slice();
          selectedCrate = null;
          st.tspGreedy = true;
          st.tspOrder = order.slice();
          saveSt(st);
          renderTsp(true);
        };

        F.body.querySelector('#b8swapbc').onclick = () => {
          if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
          swapIds('B', 'C');
        };

        F.body.querySelector('#b8preview').onclick = () => {
          if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
          let idx = 0;
          const seq = S4.previewOrders;
          playSfx('tap', { vol: 0.45 });
          previewTimer = setInterval(() => {
            if (!document.body.contains(mapHost)) { clearInterval(previewTimer); return; }
            order = seq[idx].slice();
            st.tspOrder = order.slice();
            renderTsp(false);
            idx++;
            if (idx >= seq.length) { clearInterval(previewTimer); previewTimer = null; }
          }, 420);
        };

        hook.A.plug = () => {
          if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
          st.tspGreedy = true;
          st.tspUntangled = true;
          order = S4.untangledOrder.slice();
          st.tspOrder = order.slice();
          saveSt(st);
          renderTsp(false);
        };
        hook.A.answer = 'Greedy Nearest-Neighbor (4% RED crossing X) → Swap B ↔ C (28% GREEN uncrossed loop)';

        renderTsp(false);
        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b8s4r'));
        return;
      }

      /* ===== STAGE 5: TOY 8C — NOISY RIDGE RADIO, MOD-10 CHECKSUM & RISK CARD R-07 ===== */
      if (n === 5) {
        const S5 = D.stage5;
        let chkOn = false;
        let pktState = 'idle'; /* idle | cliff | rejected_resent */
        let selected = st.plan || null;

        F.body.innerHTML =
          '<div class="b8-grid">' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s5l">' +
                '<div class="b8-box ada-box">' +
                  '<div class="b8-hd ada-hd"><span>RIDGE RADIO PACKET & MOD-10 CHECKSUM</span><span id="b8chkbadge">CHECKSUM: OFF</span></div>' +
                  '<div class="b8-eq">' +
                    '<div class="b8-eq-line">checksum = (d₁ + d₂ + d₃ + d₄) mod 10</div>' +
                    '<div class="b8-eq-sub">Sent: X = 48, Y = 12 → 4 + 8 + 1 + 2 = 15 → checksum = 5</div>' +
                    '<div class="b8-eq-sub" id="b8rxmath">Waiting for ridge transmission…</div>' +
                  '</div>' +
                  '<div class="b8-row">' +
                    '<button type="button" class="b8-btn" id="b8chktog">CHECKSUM: OFF</button>' +
                    '<button type="button" class="b8-btn warn" id="b8static">INJECT RIDGE STATIC (48 → 98)</button>' +
                  '</div>' +
                  '<div id="b8pktfb" class="b8-pfb">Step 1: Inject Ridge Static with checksum OFF to see the cliff bug. Step 2: Turn Checksum ON and inject static again.</div>' +
                '</div>' +
                '<div class="b8-sfx">' + E(S5.sfxCue) + '</div>' +
                S5.lines.map(lineHTML).join('') +
              '</div>' +
            '</div>' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s5r">' +
                '<div class="b8-hd"><span>CODE-DESIGN TRADE-OFF · RISK CARD R-07</span><span>PARTS: 22 → 28 (+6)</span></div>' +
                '<div class="b8-trade" id="b8opts">' +
                  S5.options.map(o =>
                    '<button type="button" class="b8-opt" data-plan="' + E(o.id) + '">' +
                      '<div class="ohd"><span>OPTION ' + E(o.id) + ' · ' + E(o.title) + '</span><span class="otag">' + E(o.tag) + '</span></div>' +
                      '<div class="osum">' + E(o.summary) + '</div>' +
                    '</button>'
                  ).join('') +
                '</div>' +
                '<div class="b8-row">' +
                  '<button type="button" class="b8-btn pri" id="b8commit">COMMIT RADIO PROTOCOL</button>' +
                  '<button type="button" class="b8-btn" id="b8viewrk" style="display:none">VIEW RISK CARD</button>' +
                '</div>' +
                '<div class="b8-green" id="b8cstatus" style="display:none"></div>' +
                '<div id="b8aviwrap" style="display:none">' + lineHTML(S5.commitLine) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        const chkBadge = F.body.querySelector('#b8chkbadge');
        const chkTog = F.body.querySelector('#b8chktog');
        const rxMath = F.body.querySelector('#b8rxmath');
        const pktFb = F.body.querySelector('#b8pktfb');
        const optBtns = [...F.body.querySelectorAll('.b8-opt')];
        const commitBtn = F.body.querySelector('#b8commit');
        const rkBtn = F.body.querySelector('#b8viewrk');
        const cStat = F.body.querySelector('#b8cstatus');
        const aviWrap = F.body.querySelector('#b8aviwrap');

        function renderChk() {
          chkBadge.textContent = chkOn ? 'CHECKSUM: ON (MOD 10)' : 'CHECKSUM: OFF';
          chkTog.textContent = chkOn ? 'CHECKSUM: ON' : 'CHECKSUM: OFF';
          chkTog.classList.toggle('good', chkOn);
          if (pktState === 'cliff') {
            rxMath.textContent = 'Received: X = 98, Y = 12 (no checksum attached!) — ROVER OBEYED CORRUPTED CLIFF COORD!';
            pktFb.className = 'b8-pfb bad';
            pktFb.textContent = 'ALARM · RIDGE RADIO STATIC BURST · PACKET CORRUPTED: WAYPOINT X = 48 RECEIVED AS X = 98 (CRATER CLIFF!). Turn Checksum ON and test again!';
          } else if (pktState === 'rejected_resent') {
            rxMath.textContent = 'Corrupted: 9 + 8 + 1 + 2 = 20 → 0 ≠ 5 (REJECTED) → Resend: 4 + 8 + 1 + 2 = 15 → 5 = 5 (VERIFIED!)';
            pktFb.className = 'b8-pfb ok';
            pktFb.textContent = '✓ CHECKSUM VERIFIED · ALL 4 HERMES-DROP CRATES COLLECTED · +6 PARTS RECOVERED (4 FUEL FACTORY + 2 UNIVERSAL SPARES → 28 TOTAL).';
          }
        }

        chkTog.onclick = () => {
          chkOn = !chkOn;
          playSfx('relay', { vol: 0.45 });
          renderChk();
        };

        F.body.querySelector('#b8static').onclick = () => {
          if (!chkOn) {
            pktState = 'cliff';
            st.chkTestedBad = true;
            saveSt(st);
            playSfx('static', { vol: 0.5 });
            setTimeout(() => playSfx('alarm', { vol: 0.45 }), 220);
          } else {
            pktState = 'rejected_resent';
            st.chkTestedGood = true;
            saveSt(st);
            playSfx('static', { vol: 0.35 });
            setTimeout(() => playSfx('ok', { vol: 0.6 }), 260);
          }
          renderChk();
        };

        function highlight(id) {
          selected = id;
          optBtns.forEach(b => b.classList.toggle('sel', b.dataset.plan === id));
        }

        function showCommitted(openPopup) {
          const opt = S5.options.find(o => o.id === st.plan);
          if (!opt) return;
          highlight(opt.id);
          rkBtn.style.display = 'inline-block';
          cStat.style.display = 'block';
          aviWrap.style.display = 'block';
          cStat.textContent = '✓ COMMITTED OPTION ' + opt.id + ' (' + opt.title + ') · +6 PARTS RECOVERED (22 → 28 TOTAL; STILL −7 SHORT UNTIL HERMES LANDS).';
          rkBtn.onclick = () => { if (GH.openRiskPopup) GH.openRiskPopup(opt.risk); };
          setNext(true, 'Radio protocol locked & +6 parts recovered — file your Got It notes.');
          if (openPopup && GH.openRiskPopup) GH.openRiskPopup(opt.risk);
          hook.plan = opt.id;
        }

        optBtns.forEach(b => {
          b.onclick = () => {
            highlight(b.dataset.plan);
            playSfx('tap', { vol: 0.45 });
          };
        });

        commitBtn.onclick = () => {
          if (!selected) {
            playSfx('beep');
            setNext(false, 'Select Option A or Option B first, then click COMMIT RADIO PROTOCOL.');
            return;
          }
          st.plan = selected;
          st.committed = true;
          st.partsDelta = 6;
          saveSt(st);
          /* v13.5: log Risk Card R-07 (CLOSED with Option A, OPEN with Option B) to the Risk Cards board */
          { const cOpt = S5.options.find(o => o.id === st.plan); if (cOpt && cOpt.risk && GH.addRisk) GH.addRisk(cOpt.risk); }
          playSfx('ok');
          showCommitted(true);
        };

        if (st.chkTestedGood) { chkOn = true; pktState = 'rejected_resent'; }
        else if (st.chkTestedBad) { chkOn = false; pktState = 'cliff'; }
        renderChk();

        if (st.committed && st.plan) {
          showCommitted(false);
        } else {
          if (selected) highlight(selected);
          setNext(false, 'Test ridge static + mod-10 checksum, then commit Option A or Option B.');
        }

        hook.A.plug = () => {
          chkOn = true;
          pktState = 'rejected_resent';
          st.chkTestedBad = true;
          st.chkTestedGood = true;
          selected = 'A';
          st.plan = 'A';
          st.committed = true;
          st.partsDelta = 6;
          saveSt(st);
          /* v13.5: log Risk Card R-07 (CLOSED with Option A, OPEN with Option B) to the Risk Cards board */
          { const cOpt = S5.options.find(o => o.id === st.plan); if (cOpt && cOpt.risk && GH.addRisk) GH.addRisk(cOpt.risk); }
          renderChk();
          showCommitted(true);
        };
        hook.A.answer = 'Option A (Enable Mod-10 Checksum + Resend · CLOSED R-07) or Option B (Skip · OPEN R-07)';

        wireSpeech(F.body);
        bindScroll(F.body.querySelector('#b8s5l'));
        bindScroll(F.body.querySelector('#b8s5r'));
        return;
      }

      /* ===== STAGE 6: GOT IT QUIZ (SCRAMBLED) + OPTIONAL "MORE FOR MY NOTES" (3 CONCEPTS) ===== */
      if (n === 6) {
        const S6 = D.stage6;
        let showMore = false;

        function renderQuizCard(qObj, pickedId, prefix) {
          const answered = !!pickedId;
          return '<div class="b8-qlist" data-q="' + E(prefix) + '">' +
            qObj.opts.map((o, idx) => {
              const cls = answered
                ? ('revealed ' + (o.right ? 'right' : (o.id === pickedId ? 'wrong' : '')))
                : '';
              const whyHtml = answered
                ? '<div class="b8-qwhy"><span class="b8-qtag">' + E(o.tag) + '</span>' + U(o.why) + '</div>'
                : '';
              return '<button type="button" class="b8-qopt ' + cls + '" data-oid="' + E(o.id) + '" data-idx="' + idx + '">' +
                U(o.text) + whyHtml +
              '</button>';
            }).join('') +
          '</div>';
        }

        function drawStage6() {
          F.body.innerHTML =
            '<div class="b8-grid">' +
              '<div class="b8-col">' +
                '<div class="b8-scroll" id="b8s6l">' +
                  '<div class="b8-line kay">' +
                    '<div class="b8-who"><span class="b8-who-l"><span>GOT IT · BUILD 8</span></span>' + speakBtn(S6.introVoice) + '</div>' +
                    '<p class="b8-txt">' + U(S6.gotIt.prompt) + '</p>' +
                  '</div>' +
                  renderQuizCard(S6.gotIt, st.gotIt, 'gotit') +
                  '<div class="b8-row" style="margin-top:4px">' +
                    '<button type="button" class="b8-btn" id="b8mnbtn">' + (showMore ? 'HIDE MORE FOR MY NOTES' : 'MORE FOR MY NOTES (3 CONCEPTS)') + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="b8-col">' +
                '<div class="b8-scroll" id="b8s6r">' +
                  (showMore
                    ? S6.moreNotes.map(mn =>
                        '<div class="b8-box ada-box">' +
                          '<div class="b8-hd ada-hd"><span>' + E(mn.concept) + '</span><span>OPTIONAL</span></div>' +
                          '<p class="b8-sub" style="font-weight:700;color:#fff">' + U(mn.q) + '</p>' +
                          renderQuizCard(mn, st.mn[mn.id] || null, mn.id) +
                        '</div>'
                      ).join('')
                    : '<div class="b8-box ada-box">' +
                        '<div class="b8-hd ada-hd"><span>OPTIONAL DEEP-DIVE</span><span>3 EXTRA CONCEPTS</span></div>' +
                        '<p class="b8-sub">Click <b>MORE FOR MY NOTES</b> to test FIFO Queue vs. LIFO Stack, Qualitative TSP uncrossing, and Mod-10 Checksum verification. Not required to complete Build 8—every choice displays its full explanation even on a first-try right answer.</p>' +
                      '</div>'
                  ) +
                '</div>' +
              '</div>' +
            '</div>';

          F.body.querySelectorAll('[data-q="gotit"] .b8-qopt').forEach(b => {
            b.onclick = () => {
              const oid = b.dataset.oid;
              const opt = S6.gotIt.opts.find(o => o.id === oid);
              st.gotIt = oid;
              saveSt(st);
              playSfx(opt && opt.right ? 'ok' : 'beep');
              drawStage6();
            };
          });

          S6.moreNotes.forEach(mn => {
            F.body.querySelectorAll('[data-q="' + mn.id + '"] .b8-qopt').forEach(b => {
              b.onclick = () => {
                const oid = b.dataset.oid;
                const opt = mn.opts.find(o => o.id === oid);
                st.mn = st.mn || {};
                st.mn[mn.id] = oid;
                saveSt(st);
                playSfx(opt && opt.right ? 'ok' : 'beep');
                drawStage6();
              };
            });
          });

          F.body.querySelector('#b8mnbtn').onclick = () => {
            showMore = !showMore;
            playSfx('tap', { vol: 0.45 });
            drawStage6();
          };

          const rightOpt = S6.gotIt.opts.find(o => o.right);
          if (st.gotIt === rightOpt.id) {
            setNext(true, 'Got It principle filed! Continue to Build 8 wrap & Code Law #15.');
          } else if (st.gotIt) {
            setNext(false, 'Read all four explanations above, then tap the Right Principle to file it to your notes.');
          } else {
            setNext(false, 'Pick the Right Principle for your Got It notes.');
          }

          wireSpeech(F.body);
          bindScroll(F.body.querySelector('#b8s6l'));
          bindScroll(F.body.querySelector('#b8s6r'));
        }

        hook.A.plug = () => {
          st.gotIt = 'right';
          saveSt(st);
          drawStage6();
        };
        hook.A.answer = 'Good search heuristics save steps, untangling multi-stop loops saves energy, and checksums catch corrupted data before hardware obeys a lie.';

        drawStage6();
        return;
      }

      /* ===== STAGE 7: BUILD 8 WRAP · CODE LAW #15 + HOLO SIMS + PARTS +6 SUMMARY ===== */
      if (n === 7) {
        st.done = true;
        saveSt(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done(8);
        playSfx('ok');

        const L = D.stage7.law;
        F.body.innerHTML =
          '<div class="b8-grid">' +
            '<div class="b8-col">' +
              '<div class="b8-art">' +
                '<img src="assets/art/fuel/b8_rover_console.jpg" alt="Ada’s rover console with all four Hermes-drop crates collected and +6 parts logged">' +
                '<div class="tg"><b>BUILD 8 COMPLETE</b><span>+6 PARTS RECOVERED · 22 → 28 TOTAL</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="b8-col">' +
              '<div class="b8-scroll" id="b8s7r">' +
                '<div class="b8-green">✓ ALL 4 HERMES-DROP CRATES RECOVERED · +6 PARTS (4 FUEL FACTORY + 2 UNIVERSAL SPARES) · TOTAL PARTS: 28 (STILL −7 SHORT UNTIL HERMES LANDS).</div>' +
                '<div class="b8-box ada-box">' +
                  '<div class="b8-hd ada-hd"><span>DECRYPTED IN THE CODE</span><span>INTERACTIVE HOLO SIMS</span></div>' +
                  '<div class="b8-laws">' +
                    '<div class="b8-law">' +
                      '<div class="lmeta">' +
                        '<span class="lnum">' + E(L.num) + '</span>' +
                        '<span class="lname">' + E(L.name) + '</span>' +
                        '<span class="leq">' + E(L.eq) + '</span>' +
                      '</div>' +
                      '<div class="b8-row">' +
                        '<button type="button" class="b8-btn pri" data-holo="route">ROUTE HOLO</button>' +
                        '<button type="button" class="b8-btn" data-holo="checksum">CHECKSUM HOLO</button>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                  '<p class="b8-sub">Note: Mod-10 checksums are a clean data-integrity tool taught here—not the landing-log mystery clue. Ada’s backup core stays ready for Build 9.</p>' +
                '</div>' +
                '<div class="b8-box">' +
                  '<div class="b8-hd"><span>NEXT ON THE ROADMAP</span><span>LEG 3 COMPLETE</span></div>' +
                  '<p class="b8-sub">Build 8 is checked off on Main Deck. Fuel Factory spares are back in the bay—next up is Leg 4: Cold Storage (Build 9).</p>' +
                '</div>' +
                (GH.eveningStreamHtml ? GH.eveningStreamHtml(8) : '') +
              '</div>' +
            '</div>' +
          '</div>';

        F.body.querySelectorAll('[data-holo]').forEach(btn => {
          btn.onclick = () => {
            if (window.PW_SCX && PW_SCX.mathTool) PW_SCX.mathTool(btn.dataset.holo);
          };
        });

        setNext(true, 'Build 8 complete! Return to Main Deck.');
        bindScroll(F.body.querySelector('#b8s7r'));
      }
    }
  });
})();
