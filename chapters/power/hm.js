/* GET HOME · Hermes Resupply Manifest & Formal Risk Review #2 (#/hm/1..7)
   Faithful to Full Game Script Rev 2 pp. 38–40. */
(function () {
  const E = GH.esc;
  const U = GH.units;
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const WS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const demoOn = () => !!(GH.demoOn && GH.demoOn());
  const nm = s => String(s).split('{P}').join(GH.NAME || 'Avi');

  function load() { const s = LS('gh.hm', {}); s.packed = s.packed || []; return s; }
  function save(s) { WS('gh.hm', s); }

  const D = () => window.GH_HM;
  const crate = id => D().crates.find(c => c.id === id);
  const mass = ids => ids.reduce((a, id) => a + crate(id).kg, 0);
  const value = ids => ids.reduce((a, id) => a + crate(id).v, 0);
  function greedyPack() {
    let cap = D().capacity; const out = [];
    D().crates.slice().sort((a, b) => b.v - a.v).forEach(c => { if (c.kg <= cap) { out.push(c.id); cap -= c.kg; } });
    return out;
  }

  /* ---- risk board: live cards from Legs 1–2, with Hermes mitigation applied ---- */
  function tagFor(card) {
    const T = D().tags;
    for (const k of Object.keys(T)) {
      if (T[k].ids.includes(card.id) || T[k].rx.test(card.title || '')) return k;
    }
    return null;
  }
  function boardCards(st) {
    let list = (GH.risks ? GH.risks() : []).slice();
    if (!list.length) list = [
      { id: 'rm_base_1', title: 'Hab seam patch aging', state: 'OPEN' },
      { id: 'rm_base_2', title: 'Single-string air scrubber', state: 'OPEN' }
    ];
    const packedTags = new Set(st.packed.map(id => (crate(id) || {}).tag).filter(Boolean));
    return list.map(c => {
      const o = Object.assign({}, c);
      const base = String((st.orig && st.orig[c.id]) || c.state || 'OPEN').toUpperCase();
      const tag = tagFor(c);
      o.baseState = base;
      o.tag = tag;
      o.hmReduced = !!(st.applied && tag && packedTags.has(tag) && (base === 'OPEN' || base === 'WORSE'));
      o.state = o.hmReduced ? 'REDUCED' : base;
      return o;
    });
  }
  function snapshotOrig(st) {
    if (st.orig) return;
    st.orig = {};
    (GH.risks ? GH.risks() : []).forEach(c => { st.orig[c.id] = String(c.state || 'OPEN').toUpperCase(); });
  }
  function applyMitigation(st) {
    snapshotOrig(st);
    st.applied = true;
    const cards = boardCards(st);
    const live = GH.risks ? GH.risks() : [];
    cards.forEach(c => {
      if (!live.some(x => x.id === c.id)) return;
      const want = c.state;
      const cur = live.find(x => x.id === c.id);
      if (String(cur.state || 'OPEN').toUpperCase() !== want) {
        GH.addRisk(Object.assign({}, cur, { state: want, mitigation: want === 'REDUCED' ? 'Dedicated Hermes spares packed on the manifest (' + D().tags[c.tag].label + ').' : cur.mitigation }));
      }
    });
    save(st);
    return cards;
  }

  function artBox(a, h) {
    return '<div class="hm-art" style="height:' + (h || 250) + 'px"><img src="' + a.img + '" alt="' + E(a.alt) + '">' +
      '<div class="tg"><span class="tg-top">' + E(a.top) + '</span><span class="tg-sub">' + E(a.sub) + '</span></div></div>';
  }
  function line(l) {
    const btn = l.vid ? ' <button type="button" class="hm-say" data-say="assets/audio/voice/' + l.vid + '.mp3" aria-label="Play voice line">&#9654;</button>' : '';
    return '<div class="hm-line ' + (l.cls || '') + '"><span class="who">' + E(l.who) + '</span>' + U(E(nm(l.text))) + btn + '</div>';
  }

  GH.hmDone = () => !!LS('gh.hm', {}).done;

  GH.screen('hm', {
    render(stage, args) {
      const DD = D();
      const N = DD.stages.length;
      const n = Math.max(1, Math.min(N, parseInt(args[0], 10) || 1));
      const sid = DD.stages[n - 1];
      const st = load();
      const dots = '<span class="dots">' + DD.stages.map((_, i) => '<i class="' + (i + 1 < n ? 'd' : (i + 1 === n ? 'c' : '')) + '"></i>').join('') +
        '</span><span class="mono" style="margin-right:12px">' + n + ' OF ' + N + '</span>';
      const F = GH.frame({
        id: 'hm', kicker: DD.kicker, title: DD.titles[n - 1].toUpperCase(), right: dots,
        bar: '<a class="b q" id="bk" href="' + (n > 1 ? '#/hm/' + (n - 1) : '#/deck') + '">◂ BACK</a>' +
          '<span class="mono" id="prompt"></span><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button" disabled>' + (n < N ? 'NEXT ▸' : 'RETURN TO MAIN DECK ▸') + '</button><span style="width:70px"></span>'
      });
      F.body.className = 'hm-wrap';
      stage.appendChild(F.root);
      const body = F.body;
      F.root.classList.add('hm-scr');
      const scrollR = () => { const c = body.querySelector('.hm-col.R'); if (!c) return; const u = GH.scroller(c); requestAnimationFrame(() => u.update && u.update()); };
      new MutationObserver(() => { if (body.querySelector('.hm-col.R')) scrollR(); }).observe(body, { childList: true });
      const $ = s => F.root.querySelector(s);
      const $$ = s => Array.from(F.root.querySelectorAll(s));
      const A = {};
      const nextBtn = $('#next');
      nextBtn.onclick = () => { location.hash = n < N ? '#/hm/' + (n + 1) : '#/deck'; };
      const setNext = (ready, label) => { nextBtn.disabled = !ready; if (label) nextBtn.innerHTML = label; };
      const prompt = t => { const p = $('#prompt'); if (p) p.textContent = t || ''; };
      const wireVoice = () => $$('[data-say]').forEach(b => { b.onclick = () => { if (GH.audio) GH.audio.voice(b.dataset.say); }; });
      const sfx = (k, v) => { if (GH.audio) GH.audio.sfx(k, { vol: v == null ? 0.5 : v }); };
      const hk = extra => GH.hook('hm', Object.assign({ stage: sid, n, st, A }, extra || {}));
      const demo = demoOn();

      /* ==================== STAGE 1: SCENE + HOODIE ==================== */
      if (sid === 'scene') {
        const H = DD.hoodie;
        body.innerHTML =
          '<div class="hm-col L">' + artBox(DD.art.bench, 330) +
            '<div class="hm-card hm-cost"><h3>COST PER GRAM CHECK · AVI’S HOODIE</h3>' +
            '<div class="hm-eq">500 g = 0.5 kg</div>' +
            '<div class="hm-eq">0.5 kg × $42,000/kg = $21,000</div>' +
            '<div class="hm-sub">A five-hundred-gram hoodie costs twenty-one thousand dollars to send—and bumps a spare cryo valve seal.</div>' +
            '<div class="hm-hood ' + (st.hoodieOff ? 'off' : '') + '" id="hmHood">' + (st.hoodieOff ? '✕ HOODIE LEFT OFF THE MANIFEST' : 'HOODIE · ON AVI’S WISH LIST') + '</div>' +
            (!st.hoodieOff ? '<button type="button" class="b pri nextact" id="hmHoodBtn">TAKE MY HOODIE OFF THE LIST</button>' : '') +
            '</div>' +
          '</div>' +
          '<div class="hm-col R"><div class="hm-dlg">' + DD.scene.map(line).join('') + '</div></div>';
        wireVoice();
        A.hoodieOff = () => { if (st.hoodieOff) return; st.hoodieOff = true; save(st); sfx('tape', 0.5);
          const b = $('#hmHoodBtn'); if (b) b.remove();
          const h = $('#hmHood'); h.classList.add('off'); h.textContent = '✕ HOODIE LEFT OFF THE MANIFEST';
          setNext(true, 'OPEN THE KNAPSACK BOARD ▸'); prompt('HOODIE OFF THE LIST · HARDWARE ONLY'); hk(); };
        if ($('#hmHoodBtn')) $('#hmHoodBtn').onclick = () => A.hoodieOff();
        setNext(!!st.hoodieOff, 'OPEN THE KNAPSACK BOARD ▸');
        prompt(st.hoodieOff ? 'HOODIE OFF THE LIST · HARDWARE ONLY' : 'TAKE THE HOODIE OFF THE LIST');
        hk();
      }

      /* ==================== STAGE 2: KNAPSACK BOARD ==================== */
      else if (sid === 'knapsack') {
        const g = greedyPack();
        const gMass = mass(g), gVal = value(g);
        function packedNow() { return st.mode === 'greedy' ? g : st.packed; }
        function draw() {
          const ids = packedNow();
          const m = mass(ids), v = value(ids), over = m > DD.capacity;
          const manual = st.mode !== 'greedy';
          const cards = boardCards(Object.assign({}, st, { packed: ids, applied: true }));
          const midOk = ['scrub', 'cryo', 'horn'].every(id => st.packed.includes(id)) && !st.packed.includes('pump');
          const mMass = mass(st.packed);
          const solved = !!st.packDone;
          const pill = c => {
            const s = String(c.state).toUpperCase();
            return '<span class="hm-rpill ' + s.toLowerCase() + (c.hmReduced ? ' flip' : '') + '" data-risk="' + E(c.id) + '">' + E(c.title) + ' <b>' + E(s) + '</b></span>';
          };
          body.innerHTML =
            '<div class="hm-col L hm-knap">' +
              '<div class="hm-modes">' +
                '<button type="button" class="b' + (!manual ? ' pri' : '') + '" id="hmGreedy">SHOW GREEDY AUTO-PACK</button>' +
                '<button type="button" class="b' + (manual ? ' pri' : '') + '" id="hmManual">MANUAL PACK</button>' +
                (manual ? '<button type="button" class="b q" id="hmClear">CLEAR BAY</button>' : '') +
              '</div>' +
              '<div class="hm-mass' + (over ? ' over' : '') + '"><div class="hm-mass-top"><b>CARGO BAY · ' + m + ' / ' + DD.capacity + ' KG</b><span>' + (over ? 'OVER CAPACITY' : (DD.capacity - m) + ' KG FREE') + '</span></div>' +
                '<div class="hm-bar' + (over ? ' over' : '') + '"><i style="width:' + Math.min(100, m / DD.capacity * 100) + '%"></i></div></div>' +
              '<div class="hm-crates" id="hmCrates">' + DD.crates.map(c => {
                const on = ids.includes(c.id);
                return '<button type="button" class="hm-crate' + (on ? ' on' : '') + (c.mid ? ' mid' : '') + (c.id === 'pump' ? ' pump' : '') + '" data-crate="' + c.id + '"' + (manual ? '' : ' disabled') + '>' +
                  '<b>' + E(c.name) + '</b><span>' + c.kg + ' kg · value ' + c.v + '</span>' + (c.tag ? '<small>RISK SPARE</small>' : '') + '</button>';
              }).join('') + '</div>' +
            '</div>' +
            '<div class="hm-col R">' +
              '<div class="hm-cmp">' +
                '<div class="hm-cmpb' + (!manual ? ' on' : '') + '"><small>GREEDY AUTO-PACK</small><b>' + gMass + ' kg</b><span>value ' + gVal + ' · ' + (DD.capacity - gMass) + ' kg stranded</span></div>' +
                '<div class="hm-cmpb' + (manual ? ' on' : '') + (mMass === 495 ? ' good' : '') + '"><small>MANUAL PACK</small><b>' + mMass + ' kg</b><span>value ' + value(st.packed) + ' · ' + Math.max(0, DD.capacity - mMass) + ' kg free</span></div>' +
              '</div>' +
              '<div class="hm-card"><h3>FORMAL RISK REVIEW #2 · OPEN ON THE RIGHT</h3><div class="hm-rpills">' + cards.map(pill).join('') + '</div></div>' +
              (st.greedySeen ? line({ who: 'AVI', text: DD.toy.avi, vid: DD.toy.aviVid }) : '') +
              (solved ? line({ who: 'KAY', cls: 'kay', text: DD.toy.kay, vid: DD.toy.kayVid }) : '') +
              '<div class="hm-fb' + (solved ? ' ok' : '') + '">' + (solved ? '<b>MANUAL PACK LOCKED AT ' + mMass + ' KG.</b> Dedicated spares packed: amber Risk cards flip to green REDUCED.' : (manual ? 'Tap crates to load or unload the bay. Beat the greedy pack.' : 'Greedy takes the highest-value crate first. Switch to MANUAL PACK to try combinations.')) + '</div>' +
            '</div>';
          wireVoice();
          $('#hmGreedy').onclick = () => A.greedy();
          $('#hmManual').onclick = () => A.manual();
          if ($('#hmClear')) $('#hmClear').onclick = () => A.clear();
          $$('[data-crate]').forEach(b => { b.onclick = () => A.toggle(b.dataset.crate); });
          setNext(solved, 'EXPECTED-VALUE SHIP PICKER ▸');
          prompt(solved ? 'KNAPSACK PACKED · ' + mMass + ' KG' : (st.greedySeen ? 'SWITCH TO MANUAL PACK AND BEAT GREEDY' : 'TRY SHOW GREEDY AUTO-PACK FIRST'));
          hk({ greedy: g, gMass, manualMass: mMass, solved });
        }
        function checkSolved() {
          const mMass = mass(st.packed);
          const mid = ['scrub', 'cryo', 'horn'].every(id => st.packed.includes(id));
          if (st.mode !== 'greedy' && mid && !st.packed.includes('pump') && mMass <= DD.capacity && mMass > gMass && st.greedySeen) {
            if (!st.packDone) { st.packDone = true; sfx('ok', 0.65); }
            applyMitigation(st);
          } else if (st.packDone && !(mid && mMass <= DD.capacity)) {
            /* unpacked a spare again: undo */
            st.packDone = false; applyMitigation(st);
          }
          save(st);
        }
        A.greedy = () => { st.mode = 'greedy'; st.greedySeen = true; save(st); sfx('tap'); draw(); };
        A.manual = () => { st.mode = 'manual'; save(st); sfx('tap'); checkSolved(); draw(); };
        A.clear = () => { st.packed = []; save(st); checkSolved(); draw(); };
        A.toggle = id => {
          if (st.mode === 'greedy') return;
          const i = st.packed.indexOf(id);
          if (i >= 0) st.packed.splice(i, 1); else st.packed.push(id);
          sfx('tap', 0.45); save(st); checkSolved(); draw();
        };
        A.plug = () => {
          st.greedySeen = true; st.mode = 'manual';
          const fill = g.filter(id => id !== 'pump');
          st.packed = fill.concat(['scrub', 'cryo', 'horn']);
          save(st); checkSolved(); draw();
        };
        if (!st.mode) st.mode = 'greedy';
        draw();
      }

      /* ==================== STAGE 3: EXPECTED-VALUE SHIP PICKER ==================== */
      else if (sid === 'ships') {
        function draw() {
          const pick = st.shipPick || null;
          const locked = !!st.shipLocked;
          const ev = s => +(s.p * s.payoff).toFixed(0);
          body.innerHTML =
            '<div class="hm-col L">' + artBox(DD.art.power, 250) +
              '<div class="hm-card"><h3>EXPECTED VALUE</h3>' +
                '<div class="hm-eq">Expected Value = Probability × Payoff</div>' +
                DD.ships.map(s => '<div class="hm-eq sm">' + s.p.toFixed(2) + ' × ' + s.payoff + ' = ' + ev(s) + '</div><div class="hm-sub">' + E(s.name) + '</div>').join('') +
              '</div>' +
              '<div class="hm-evchart">' + DD.ships.map(s => '<div class="hm-evrow"><span>' + E(s.name) + '</span><div class="hm-evbar"><i class="' + s.k + '" style="width:' + ev(s) + '%"></i><b>' + ev(s) + '</b></div></div>').join('') + '</div>' +
            '</div>' +
            '<div class="hm-col R">' +
              line({ who: 'KAY', cls: 'kay', text: DD.shipLines.kay }) +
              '<div class="hm-ships">' + DD.ships.map(s =>
                '<button type="button" class="hm-ship' + (pick === s.k ? ' on' : '') + (locked && s.k === 'reliable' ? ' good' : '') + (pick === s.k && s.k === 'fast' ? ' bad' : '') + '" data-ship="' + s.k + '">' +
                '<b>' + E(s.name) + (demo && s.k === 'reliable' ? ' <span class="hm-demo">[DEMO]</span>' : '') + '</b><span>' + Math.round(s.p * 100) + '% arrival · ' + E(s.lands) + '</span><small>' + E(s.desc) + '</small></button>').join('') + '</div>' +
              (pick === 'fast' ? '<div class="hm-fb warn">Custom Fast shaves some sols, but a 25% chance of losing the whole cargo bay drags its expected value down to ' + ev(DD.ships[1]) + '. Compare the odds times the payoff.</div>' : '') +
              (locked ? line({ who: 'AVI', text: DD.shipLines.avi, vid: DD.shipLines.aviVid }) + line({ who: 'KAY', cls: 'kay', text: DD.shipLines.kay2, vid: DD.shipLines.kay2Vid }) : '') +
            '</div>';
          wireVoice();
          $$('[data-ship]').forEach(b => { b.onclick = () => A.pick(b.dataset.ship); });
          setNext(locked, 'FORMAL RISK REVIEW #2 ▸');
          prompt(locked ? 'MANIFEST LOCKED AND BEAMED TO HOUSTON' : 'PICK A HERMES LAUNCH PROFILE');
          hk({ locked });
        }
        A.pick = k => {
          st.shipPick = k;
          if (k === 'reliable') { if (!st.shipLocked) sfx('send', 0.6); st.shipLocked = true; }
          else sfx('tap');
          save(st); draw();
        };
        A.plug = () => A.pick('reliable');
        draw();
      }

      /* ==================== STAGE 4: FORMAL RISK REVIEW #2 ==================== */
      else if (sid === 'review') {
        if (st.packDone) applyMitigation(st);
        const cards = boardCards(st);
        const place = c => {
          const s = String(c.state).toUpperCase();
          if (s === 'CLOSED') return { row: 2, col: 0 };
          if (s === 'REDUCED') return { row: 2, col: 1 };
          return null;
        };
        const cells = [[], [], []].map(() => [[], [], []]);
        let oi = 0;
        cards.forEach(c => {
          let p = place(c);
          if (!p) { p = oi % 2 === 0 ? { row: 0, col: 2 } : { row: 1, col: 2 }; oi++; }
          cells[p.row][p.col].push(c);
        });
        const scores = [[3, 6, 9], [2, 4, 6], [1, 2, 3]];
        const rL = ['3<br>HIGH', '2<br>MEDIUM', '1<br>LOW'];
        let grid = '<div class="rm-gh corner">SCORE<br>= L × I</div><div class="rm-gh">1 · LOW</div><div class="rm-gh">2 · MEDIUM</div><div class="rm-gh">3 · HIGH</div>';
        for (let r = 0; r < 3; r++) {
          grid += '<div class="rm-gh">' + rL[r] + '</div>';
          for (let c = 0; c < 3; c++) {
            const sc = scores[r][c], cls = sc >= 6 ? 'hi' : (sc <= 2 ? 'lo' : 'mid');
            grid += '<div class="rm-cell ' + cls + '"><span class="rm-score s' + sc + '">' + sc + '/9</span>' +
              cells[r][c].map(x => '<span class="rm-pill ' + String(x.state).toLowerCase() + '" data-risk="' + E(x.id) + '">' + E(x.title) + ' (' + E(String(x.state).toUpperCase()) + ')</span>').join('') + '</div>';
          }
        }
        const cnt = s => cards.filter(c => String(c.state).toUpperCase() === s).length;
        st.reviewSeen = true; save(st);
        body.innerHTML =
          '<div class="hm-col L hm-rev">' +
            '<div class="pnl rrv hm-rrv"><div class="rrv-hd"><div class="rrv-l1">FORMAL RISK REVIEW #2</div><div class="rrv-l2">Hermes Resupply Manifest · Legs 1–2 Risk Board</div></div>' +
            '<div class="rrv-formula"><span>LIKELIHOOD (1 to 3)</span><span class="op">×</span><span>IMPACT (1 to 3)</span><span class="op">=</span><span>SCORE (1 to 9)</span></div>' +
            '<div class="rm-grid rrv-grid hm-grid" id="hmgrid">' + grid + '</div></div>' +
          '</div>' +
          '<div class="hm-col R">' +
            '<div class="hm-counts"><div class="hm-cnt open"><small>OPEN</small><b>' + (cnt('OPEN') + cnt('WORSE')) + '</b></div><div class="hm-cnt reduced"><small>REDUCED</small><b>' + cnt('REDUCED') + '</b></div><div class="hm-cnt closed"><small>CLOSED</small><b>' + cnt('CLOSED') + '</b></div></div>' +
            line({ who: 'KAY', cls: 'kay', text: DD.review.kay1, vid: DD.review.kay1Vid }) +
            '<div class="hm-eq">Likelihood (1 to 3) × Impact (1 to 3) = Score (1 to 9)</div>' +
            line({ who: 'KAY', cls: 'kay', text: DD.review.kay2, vid: DD.review.kay2Vid }) +
            '<div class="hm-card"><h3>HERMES SPARES · MITIGATION TAGS</h3>' +
              Object.keys(DD.tags).map(k => {
                const packed = st.packed.some(id => (crate(id) || {}).tag === k);
                const hit = cards.filter(c => c.tag === k);
                return '<div class="hm-tag' + (packed ? ' on' : '') + '"><b>' + E(DD.tags[k].label) + '</b><span>' + (packed ? 'PACKED' : 'NOT PACKED') + '</span><small>' +
                  (hit.length ? hit.map(c => E(c.title) + ' → ' + E(String(c.state).toUpperCase())).join(' · ') : 'No matching card on your board') + '</small></div>';
              }).join('') + '</div>' +
          '</div>';
        wireVoice();
        setNext(true, 'SEE WHAT YO IS UP TO ▸');
        prompt('FORMAL RISK REVIEW #2 · ' + cards.length + ' CARDS ON THE BOARD');
        hk({ cards: cards.map(c => ({ id: c.id, state: c.state })) });
      }

      /* ==================== STAGE 5: YO SNEAK ==================== */
      else if (sid === 'sneak') {
        const S = DD.sneak;
        body.innerHTML =
          '<div class="hm-col L">' + artBox(DD.art.yo, 380) + '</div>' +
          '<div class="hm-col R">' +
            line({ who: 'SCENE', cls: 'scene', text: S.scene }) +
            (!st.noteFound ? '<button type="button" class="b pri nextact" id="hmNote" style="align-self:flex-start">CHECK THE SENSOR-FOAM MARGIN</button>' :
              '<div class="hm-note" id="hmNoteCard"><div class="hm-note-hd">TINY NOTE · 50 g</div><div>maple syrup packet + spare guitar string</div></div>' +
              line({ who: 'YO', cls: 'yo', text: S.yo, vid: S.yoVid })) +
          '</div>';
        wireVoice();
        A.find = () => { if (st.noteFound) return; st.noteFound = true; save(st); sfx('tape', 0.5);
          const b = $('#hmNote'); if (b) b.outerHTML = '<div class="hm-note" id="hmNoteCard"><div class="hm-note-hd">TINY NOTE · 50 g</div><div>maple syrup packet + spare guitar string</div></div>' + line({ who: 'YO', cls: 'yo', text: S.yo, vid: S.yoVid });
          wireVoice(); setNext(true, 'GOT IT NOTES ▸'); prompt('A 50 g NOTE HIDES IN THE SENSOR FOAM'); hk(); };
        if ($('#hmNote')) $('#hmNote').onclick = () => A.find();
        setNext(!!st.noteFound, 'GOT IT NOTES ▸');
        prompt(st.noteFound ? 'A 50 g NOTE HIDES IN THE SENSOR FOAM' : 'LOOK BEHIND AVI’S BACK');
        hk();
      }

      /* ==================== STAGE 6: GOT IT + MORE ==================== */
      else if (sid === 'quiz') {
        const Q = DD.quiz;
        let showMore = !!st.moreOpen;
        function qbtn(o, attr, picked, done) {
          const cls = (picked === o.id ? ' picked' : '') + (done && o.right ? ' right' : '') + (picked === o.id && !o.right ? ' wrong' : '') + (done ? ' shown' : '');
          return '<button type="button" class="hm-qopt' + cls + '" ' + attr + '="' + o.id + '"><div>' + U(E(o.text)) + (demo && o.right ? ' <span class="hm-demo">[DEMO]</span>' : '') + '</div>' +
            ((done || picked === o.id) ? '<div class="hm-qexp">' + U(E(o.exp)) + '</div>' : '') + '</button>';
        }
        function draw() {
          const solved = !!st.quizDone;
          body.innerHTML =
            '<div class="hm-col L">' + artBox(DD.art.bench, 260) +
              '<div class="hm-fb' + (solved ? ' ok' : '') + '">' + (solved ? '<b>FILED TO GOT IT NOTES:</b> All four explanations displayed so every misconception is cleared.' : 'Pick the best principle for your Got It notes. All four explanations show once you solve it.') + '</div>' +
              '<button type="button" class="b" id="hmMore" style="align-self:flex-start;padding:9px 14px;font-size:16px">' + (showMore ? 'HIDE MORE FOR MY NOTES ▴' : 'MORE FOR MY NOTES (OPTIONAL · 2 CONCEPTS) ▾') + '</button>' +
            '</div>' +
            '<div class="hm-col R">' +
              '<div class="hm-line kay"><span class="who">KAY</span>' + E(Q.prompt) + '</div>' +
              '<div class="hm-qopts">' + Q.options.map(o => qbtn(o, 'data-q', st.quizPick, solved)).join('') + '</div>' +
              (showMore ? Q.more.map((mq, idx) => {
                const mp = (st.morePicks || {})[idx] || null, md = !!((st.moreDone || {})[idx]);
                return '<div class="hm-card"><h3>' + E(mq.concept) + '</h3><div class="hm-mq">' + U(E(mq.q)) + '</div>' +
                  mq.options.map(mo => '<button type="button" class="hm-qopt sm' + ((mp === mo.id ? ' picked' : '') + (md && mo.right ? ' right' : '') + (mp === mo.id && !mo.right ? ' wrong' : '') + (md ? ' shown' : '')) + '" data-mq="' + idx + ':' + mo.id + '"><div>' + U(E(mo.text)) + (demo && mo.right ? ' <span class="hm-demo">[DEMO]</span>' : '') + '</div>' +
                    ((md || mp === mo.id) ? '<div class="hm-qexp">' + U(E(mo.exp)) + '</div>' : '') + '</button>').join('') + '</div>';
              }).join('') : '') +
            '</div>';
          $$('[data-q]').forEach(b => { b.onclick = () => A.answer(b.dataset.q); });
          $('#hmMore').onclick = () => { showMore = !showMore; st.moreOpen = showMore; save(st); draw(); };
          $$('[data-mq]').forEach(b => { b.onclick = () => { const [i, id] = b.dataset.mq.split(':'); A.more(+i, id); }; });
          setNext(solved, 'HERMES WRAP &amp; CODE LAW #10 ▸');
          prompt(solved ? 'GOT IT FILED' : 'SO, WHAT GOES IN YOUR GOT IT NOTES?');
          hk({ solved });
        }
        A.answer = id => {
          const o = Q.options.find(x => x.id === id);
          st.quizPick = id;
          if (o.right) { st.quizDone = true; if (GH.fileNotes) GH.fileNotes(['t_hm_quiz']); sfx('ok', 0.65); } else sfx('tap', 0.45);
          save(st); draw();
        };
        A.more = (i, id) => {
          const mo = Q.more[i].options.find(x => x.id === id);
          st.morePicks = st.morePicks || {}; st.moreDone = st.moreDone || {};
          st.morePicks[i] = id;
          if (mo.right) { st.moreDone[i] = true; sfx('ok', 0.55); } else sfx('tap', 0.45);
          save(st); draw();
        };
        draw();
      }

      /* ==================== STAGE 7: WRAP ==================== */
      else if (sid === 'wrap') {
        st.done = true; save(st);
        if (window.PW_STORE && PW_STORE.done) PW_STORE.done('H');
        const laws = (window.PW_SC || []).filter(c => c.ch === 'H');
        body.innerHTML =
          '<div class="hm-col L">' + artBox(DD.art.lander, 315) +
            '<div class="hm-fb ok"><b>HERMES MANIFEST COMPLETE</b> · Manual pack ' + mass(st.packed) + ' kg · Shelf-Stock Reliable (92%)</div></div>' +
          '<div class="hm-col R">' +
            GH.kay('Manifest locked and beamed to Houston. Greedy grabs the biggest prize first; you checked the whole combination and weighed odds against payoff. Code Law #10 is decrypted in THE CODE.', 'kt04_grudging_approval.jpg') +
            '<div class="eyebrow" style="color:#ffd08a;margin-top:4px">DECRYPTED IN THE CODE</div>' +
            '<div class="hm-laws">' + laws.map(c => '<div class="hm-law"><div><b>' + E(c.title) + '</b><small>' + E(c.b + ' · ' + c.topic) + '</small></div><button type="button" class="b" data-law="' + c.id + '">OPEN LAW ▸</button></div>').join('') + '</div>' +
            '<div class="hm-fb">Return to Main Deck: the LEG 2 RECAP is next.</div>' +
          '</div>';
        $$('[data-law]').forEach(b => { b.onclick = () => GH.openCard && GH.openCard(b.dataset.law); });
        setNext(true, 'HERMES COMPLETE · RETURN TO MAIN DECK ▸');
        hk({ done: true });
      }
      scrollR();
    }
  });
})();
