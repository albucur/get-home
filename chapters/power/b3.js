/* GET HOME · BUILD 3: KEEP THE LIGHTS ON (chapters/power/b3.js)
   Route: #/b3/<stage 1..7>. Saves progress to localStorage 'gh.b3' and PW_STORE.done(3).
   Exposes GH_HOOKS.b3 = { s, n, id, done, state, budget, next(), back(), do: {...} }. */
(function(){
  const E = GH.esc;
  const KEY = 'gh.b3';
  const LAB = { time: 'SOLS ELAPSED', mat: 'PARTS' };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} };
  const sfx = (name, opts) => { if (GH.audio) GH.audio.sfx(name, opts || { vol: 0.7 }); };
  const say = vid => { if (GH.audio && vid) GH.audio.voice('assets/audio/voice/' + vid + '.mp3'); };

  /* Split ' · ' art tag cleanly into top/sub lines */
  function artBox(a, hPx){
    if (!a) return '';
    return '<div class="b3-art" style="height:' + (hPx || 260) + 'px">' +
      '<img src="' + a.src + '" alt="">' +
      '<div class="tg"><span class="tg-top">' + E(a.tagTop) + '</span><span class="tg-sub">' + E(a.tagSub) + '</span></div>' +
      '</div>';
  }

  /* Spoken dialogue line with optional TTS play button (SFX cues never sent to TTS) */
  function lineHTML(l){
    const btn = l.vid ? '<button type="button" class="b3-saybtn" data-vid="' + l.vid + '" aria-label="Play voice line">&#9654; HEAR</button>' : '';
    return '<div class="b3-line ' + (l.cls || 'a') + '">' + btn +
      '<span class="who">' + E(l.who) + '</span> ' + GH.units(E(GH.nm(l.text))) + '</div>';
  }

  function wireVoices(root){
    root.querySelectorAll('[data-vid]').forEach(b => {
      b.onclick = () => say(b.dataset.vid);
    });
  }

  function b1ChoseB(){
    try {
      const h = JSON.parse(localStorage.getItem('gh.hab') || '{}');
      if (h.b1 && h.b1.design === 'B') return true;
    } catch(e){}
    if (GH.risks) {
      return GH.risks().some(r => r.id === 'r_b1b' || /weaker storm shelter/i.test(r.title || ''));
    }
    return false;
  }

  const STAGES = ['storm', 'toy3a', 'toy3b', 'yo_qa', 'trade', 'quiz', 'wrap'];

  GH.screen('b3', {
    render(stage, args){
      const D = window.GH_B3;
      const N = STAGES.length;
      const sn = Math.max(1, Math.min(N, parseInt(args[0], 10) || 1));
      const sid = STAGES[sn - 1];
      const titles = [
        D.stage1.title, D.stage2.title, D.stage3.title,
        D.stage4.title, D.stage5.title, D.stage6.title, D.stage7.title
      ];
      const st = load();
      let done = false;
      const A = {};

      const dots = '<span class="idots">' + STAGES.map((_, i) => '<i class="' + (i < sn ? 'on' : '') + '"></i>').join('') +
        '</span><span class="mono" style="margin-right:12px">' + sn + ' OF ' + N + '</span>';

      const backHref = sn > 1 ? '#/b3/' + (sn - 1) : '#/deck';
      const nextHref = sn < N ? '#/b3/' + (sn + 1) : '#/deck';
      const nextLabel = sn === N ? 'FINISH BUILD 3 · MAIN DECK ▸' : 'NEXT ▸';

      const F = GH.frame({
        id: 'b3',
        kicker: D.kicker,
        title: titles[sn - 1].toUpperCase(),
        right: dots,
        bar: '<a class="b q" id="bk" href="' + backHref + '">\u25c2 BACK</a>' +
             '<span class="mono" id="prompt"></span><div class="grow"></div>' +
             '<button class="b pri" id="next" type="button" disabled>' + nextLabel + '</button>' +
             '<span style="width:70px"></span>'
      });
      F.root.classList.add('b3-scr');
      F.root.dataset.stage = sid;
      stage.appendChild(F.root);

      const $ = s => F.root.querySelector(s);
      const $$ = s => [...F.root.querySelectorAll(s)];

      /* Lamps per Rev 2 rules:
         - Stage 1: Storm alarm lights WARN; Dad Memory does NOT light white Message lamp!
         - Stage 5: Mom's recorded sunscreen message DOES light white Message lamp! */
      if (GH.lamps) {
        GH.lamps.setDelay(13);
        GH.lamps.setWarn(sn === 1 && !st.pickedRelays);
        if (sn === 5 && st.tradePick) {
          GH.lamps.setMessage(true, 'MOM');
        } else {
          GH.lamps.setMessage(false);
        }
      }

      function prompt(txt, passive){ GH.instr($('#prompt'), txt, !passive); }
      function hk(){
        GH.hook('b3', {
          s: sn, n: N, id: sid, done,
          get state(){ return JSON.parse(JSON.stringify(st)); },
          get budget(){ return GH.state(); },
          next: () => { if ($('#next') && !$('#next').disabled) $('#next').click(); },
          back: () => { location.hash = backHref; },
          do: A
        });
      }
      function ok(p){
        done = true;
        $('#next').disabled = false;
        prompt(p || '', true);
        hk();
      }
      $('#next').onclick = () => { if (!done) return; location.hash = nextHref; };

      /* ==================== STAGE 1: DUST STORM & M11 PICKER ==================== */
      if (sid === 'storm') {
        const S1 = D.stage1;
        sfx('wind', { vol: 0.45 });
        if (!st.pickedRelays) sfx('alarm', { vol: 0.35 });
        if (GH.fileNotes) GH.fileNotes(['d_threefoot'], true);

        F.body.innerHTML =
          '<div class="b3-col L">' +
            artBox(S1.art, 255) +
            '<div class="h-bars" id="b3bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '<div class="b3-pick-hd">' + E(S1.picker.prompt) + '</div>' +
            '<div class="b3-pick-grid" id="b3pick"></div>' +
            '<div id="b3pfb"></div>' +
          '</div>' +
          '<div class="b3-col R">' +
            '<div class="b3-scroll" id="b3log">' +
              (S1.sceneCue ? '<div class="b3-cue">' + E(S1.sceneCue) + '</div>' : '') +
              '<div class="b3-alarm">' + E(S1.alarm) + '</div>' +
              S1.lines.map(lineHTML).join('') +
            '</div>' +
          '</div>';

        GH.scroller($('#b3log'));
        wireVoices(F.root);

        function drawPicker(){
          $('#b3pick').innerHTML = S1.picker.items.map(it => {
            const cls = st.pickedRelays && it.id === S1.picker.rightId ? ' right' : (st.wrongPick === it.id ? ' wrong' : '');
            return '<button type="button" class="b3-pitem' + cls + '" data-pid="' + it.id + '">' +
              '<img src="' + it.img + '" alt="">' +
              '<div><b>' + E(it.name) + '</b><small>' + E(it.qty) + '</small></div></button>';
          }).join('');
          $$('#b3pick [data-pid]').forEach(b => { b.onclick = () => A.pick(b.dataset.pid); });
          $('#b3bars').innerHTML = GH.bars(GH.state(), null, LAB);
        }

        A.pick = id => {
          const it = S1.picker.items.find(x => x.id === id);
          if (!it) return;
          if (id === S1.picker.rightId) {
            if (!st.pickedRelays) {
              st.pickedRelays = true;
              const b = GH.state();
              GH.saveState({ time: b.time, mat: Math.max(0, b.mat - S1.picker.partsCost) });
              save(st);
            }
            sfx('ok');
            if (GH.lamps) GH.lamps.setWarn(false);
            $('#b3pfb').innerHTML = '<div class="b3-fb ok">' + E(it.right) + '</div>';
            drawPicker();
            ok('BUS HARDWARE READY · OPEN TOY 3A');
          } else {
            st.wrongPick = id;
            sfx('beep', { vol: 0.5 });
            $('#b3pfb').innerHTML = '<div class="b3-fb bad">' + E(it.wrong) + '</div>';
            drawPicker();
            hk();
          }
        };
        A.plug = () => A.pick(S1.picker.rightId);

        drawPicker();
        if (st.pickedRelays) {
          const r = S1.picker.items.find(x => x.id === S1.picker.rightId);
          $('#b3pfb').innerHTML = '<div class="b3-fb ok">' + E(r.right) + '</div>';
          ok('BUS HARDWARE READY · OPEN TOY 3A');
        } else {
          prompt('PICK THE BUS HARDWARE TO OPEN THE POWER BOARD');
          hk();
        }
      }

      /* ==================== STAGE 2: TOY 3A · STRING BUILDER ==================== */
      else if (sid === 'toy3a') {
        const S2 = D.stage2;
        st.topo = st.topo || S2.defaultTopo;
        st.gauge = st.gauge || S2.defaultGauge;
        st.cableLen = st.cableLen || S2.defaultLength;
        st.loadW = st.loadW || S2.defaultLoadW;
        st.seenTopos = st.seenTopos || { [st.topo]: true };

        F.body.innerHTML =
          '<div class="b3-col wideL">' +
            '<div class="b3-topo-row" id="b3topos"></div>' +
            '<svg class="b3-tiles-svg" id="b3svg" viewBox="0 0 560 175" aria-label="6 solar tiles and cable heat map"></svg>' +
            '<div class="b3-ctrl-row">' +
              '<div class="b3-ctrl">' +
                '<label><span>CABLE LENGTH</span><span id="lenVal">' + st.cableLen + ' m</span></label>' +
                '<input type="range" id="lenRng" min="10" max="60" step="5" value="' + st.cableLen + '">' +
                '<div class="b3-gauges" id="b3gauges"></div>' +
              '</div>' +
              '<div class="b3-ctrl">' +
                '<label><span>LIVE HAB LOAD</span><span id="loadVal">' + st.loadW + ' W</span></label>' +
                '<input type="range" id="loadRng" min="600" max="2400" step="200" value="' + st.loadW + '">' +
                '<div style="font:600 14px var(--gh-mono);color:#b9cce8;margin-top:8px" id="rLoadTxt"></div>' +
              '</div>' +
            '</div>' +
            '<div class="b3-meters" id="b3meters"></div>' +
          '</div>' +
          '<div class="b3-col R">' +
            '<div class="b3-fbox" id="b3fbox"></div>' +
            '<div class="b3-scroll" id="b3t2log">' +
              '<div id="b3t2status" class="b3-fb"></div>' +
              lineHTML({ who: 'AVI', cls: 'a', vid: 'b3_s2_avi', text: S2.aviInsight }) +
              lineHTML({ who: 'KAY', cls: 'k', vid: 'b3_s2_kay', text: S2.kayNext }) +
            '</div>' +
          '</div>';

        GH.scroller($('#b3t2log'));
        wireVoices(F.root);

        function calc(){
          const T = S2.topologies.find(x => x.id === st.topo) || S2.topologies[0];
          const G = S2.gauges.find(x => x.id === st.gauge) || S2.gauges[0];
          const V = S2.cellV * T.vMult;
          const Ah = S2.cellAh * T.ahMult;
          const I = st.loadW / V;
          const Rc = G.rPerM * st.cableLen;
          const Ploss = I * I * Rc;
          const lossPct = (Ploss / (st.loadW + Ploss)) * 100;
          const Rload = (V * V) / st.loadW;
          return { T, G, V, Ah, I, Rc, Ploss, lossPct, Rload };
        }

        function drawSVG(m){
          const heat = Math.min(1, m.lossPct / 30);
          const col = heat > 0.35 ? '#ff4d4d' : (heat > 0.14 ? '#ffaa33' : '#38e08a');
          const glow = heat > 0.14 ? 'filter="url(#hglow)"' : '';
          let tiles = '';
          for (let i = 0; i < 6; i++) {
            const x = 18 + (i % 3) * 62;
            const y = 24 + Math.floor(i / 3) * 66;
            tiles += '<rect x="' + x + '" y="' + y + '" width="52" height="50" rx="6" fill="#13294b" stroke="#6cc8ff" stroke-width="1.8"/>' +
              '<text x="' + (x + 26) + '" y="' + (y + 22) + '" text-anchor="middle" fill="#eef6ff" font-family="monospace" font-size="11" font-weight="700">24 V</text>' +
              '<text x="' + (x + 26) + '" y="' + (y + 39) + '" text-anchor="middle" fill="#8fd4ff" font-family="monospace" font-size="10">50 Ah</text>';
          }
          const busLabel = m.T.id === 'series' ? 'SERIES 6×1 (HIGH V)' : (m.T.id === 'hybrid' ? '2×3 HYBRID' : 'PARALLEL 1×6 (HIGH I)');
          $('#b3svg').innerHTML =
            '<defs><filter id="hglow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
            tiles +
            '<text x="108" y="160" text-anchor="middle" fill="#ffd08a" font-family="monospace" font-size="12" font-weight="700">' + busLabel + '</text>' +
            '<line x1="204" y1="62" x2="430" y2="62" stroke="' + col + '" stroke-width="' + (heat > 0.35 ? 9 : 6) + '" ' + glow + '/>' +
            '<line x1="204" y1="112" x2="430" y2="112" stroke="' + col + '" stroke-width="' + (heat > 0.35 ? 9 : 6) + '" ' + glow + '/>' +
            '<text x="317" y="46" text-anchor="middle" fill="' + col + '" font-family="monospace" font-size="13" font-weight="700">' + st.cableLen + ' m CABLE · ' + m.I.toFixed(1) + ' A</text>' +
            '<text x="317" y="92" text-anchor="middle" fill="#e6f0ff" font-family="monospace" font-size="12">WIRE HEAT: ' + Math.round(m.Ploss) + ' W (' + m.lossPct.toFixed(1) + '%)</text>' +
            '<rect x="434" y="34" width="110" height="106" rx="10" fill="#10223b" stroke="#ff9b42" stroke-width="2"/>' +
            '<text x="489" y="68" text-anchor="middle" fill="#ffd08a" font-family="monospace" font-size="12" font-weight="700">HAB LOAD</text>' +
            '<text x="489" y="94" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="18" font-weight="700">' + st.loadW + ' W</text>' +
            '<text x="489" y="118" text-anchor="middle" fill="#9ad8ff" font-family="monospace" font-size="11">R = ' + m.Rload.toFixed(1) + ' Ω</text>';
        }

        function render3A(){
          const m = calc();
          $('#b3topos').innerHTML = S2.topologies.map(t =>
            '<button type="button" class="b3-tbtn' + (st.topo === t.id ? ' on' : '') + '" data-topo="' + t.id + '">' + E(t.label) + '</button>'
          ).join('');
          $$('#b3topos [data-topo]').forEach(b => { b.onclick = () => A.setTopo(b.dataset.topo); });

          $('#b3gauges').innerHTML = S2.gauges.map(g =>
            '<button type="button" class="b3-gbtn' + (st.gauge === g.id ? ' on' : '') + '" data-gauge="' + g.id + '">' + E(g.label) + '</button>'
          ).join('');
          $$('#b3gauges [data-gauge]').forEach(b => { b.onclick = () => A.setGauge(b.dataset.gauge); });

          $('#lenVal').textContent = st.cableLen + ' m';
          $('#loadVal').textContent = st.loadW + ' W';
          $('#rLoadTxt').textContent = 'EQUIV. LOAD RESISTANCE: ' + m.Rload.toFixed(1) + ' Ω';

          const hotCls = m.lossPct >= 10 ? ' hot' : ' cool';
          $('#b3meters').innerHTML =
            '<div class="b3-m"><small>BUS VOLTAGE</small><b>' + m.V + ' V</b></div>' +
            '<div class="b3-m"><small>BUS CURRENT</small><b>' + m.I.toFixed(1) + ' A</b></div>' +
            '<div class="b3-m"><small>CAPACITY</small><b>' + m.Ah + ' Ah</b></div>' +
            '<div class="b3-m"><small>CABLE R</small><b>' + m.Rc.toFixed(2) + ' Ω</b></div>' +
            '<div class="b3-m' + hotCls + '"><small>WIRE HEAT (I²R)</small><b>' + Math.round(m.Ploss) + ' W</b></div>' +
            '<div class="b3-m' + hotCls + '"><small>LOSS %</small><b>' + m.lossPct.toFixed(1) + '%</b></div>';

          /* Dedicated-line formulas with substitutions below */
          $('#b3fbox').innerHTML =
            '<div class="b3-fline">V = I × R &nbsp;&nbsp;|&nbsp;&nbsp; P = V × I</div>' +
            '<div class="b3-fline">P_loss = I² × R_cable</div>' +
            '<div class="b3-fsub">' + m.I.toFixed(1) + ' A × ' + m.I.toFixed(1) + ' A × ' + m.Rc.toFixed(2) + ' Ω = ' + Math.round(m.Ploss) + ' W lost as wire heat</div>' +
            '<div class="b3-fprose">Same ' + st.loadW + ' W delivered: raising voltage cuts current, and cutting current cuts I²R heat by the square.</div>';

          drawSVG(m);

          const compared = Object.keys(st.seenTopos).length >= 2;
          const coolEnough = m.lossPct < 8;
          if (compared && coolEnough) {
            st.toy3aDone = true;
            save(st);
            $('#b3t2status').className = 'b3-fb ok';
            $('#b3t2status').textContent = 'CABLE COOL (' + m.lossPct.toFixed(1) + '% LOSS) · Series voltage cut I²R heat glow away!';
            ok('STRING BUILDER SOLVED · WIRE THE STATE MACHINE NEXT');
          } else {
            $('#b3t2status').className = 'b3-fb' + (m.lossPct >= 10 ? ' bad' : '');
            $('#b3t2status').textContent = !coolEnough
              ? 'CABLE OVERHEATING (' + Math.round(m.Ploss) + ' W lost)! Switch to SERIES (higher voltage) to drop current and cool the wire.'
              : 'Great! Now toggle between PARALLEL and SERIES so you see both voltage and capacity.';
            if (!st.toy3aDone) {
              prompt('COMPARE PARALLEL VS. SERIES AND CUT WIRE HEAT BELOW 8%');
              hk();
            } else {
              ok('STRING BUILDER SOLVED · WIRE THE STATE MACHINE NEXT');
            }
          }
        }

        $('#lenRng').oninput = e => A.setLen(+e.target.value);
        $('#loadRng').oninput = e => A.setLoad(+e.target.value);

        A.setTopo = id => { st.topo = id; st.seenTopos[id] = true; save(st); sfx('breaker', { vol: 0.65 }); render3A(); };
        A.setGauge = id => { st.gauge = id; save(st); sfx('tap', { vol: 0.5 }); render3A(); };
        A.setLen = v => { st.cableLen = v; $('#lenRng').value = v; save(st); render3A(); };
        A.setLoad = v => { st.loadW = v; $('#loadRng').value = v; save(st); render3A(); };
        A.plug = () => { st.seenTopos.parallel = true; st.seenTopos.series = true; st.topo = 'series'; save(st); sfx('ok'); render3A(); };

        render3A();
      }

      /* ==================== STAGE 3: TOY 3B · STATE MACHINE & 10-SOL STORM ==================== */
      else if (sid === 'toy3b') {
        const S3 = D.stage3;
        if (!st.fsm) st.fsm = JSON.parse(JSON.stringify(S3.defaultStates));
        if (!st.rules) st.rules = Object.fromEntries(S3.rules.map(r => [r.id, r.defaultOn]));

        F.body.innerHTML =
          '<div class="b3-col" style="flex:1;min-width:0">' +
            '<div class="b3-delbar" id="b3delbar"></div>' +
            '<div class="b3-fsm-grid" id="b3fsm"></div>' +
            '<div class="b3-rules" id="b3rules"></div>' +
            '<div class="b3-bucket">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">' +
                '<span class="mono" style="font-size:15px;color:#ffd08a" id="b3blbl">BATTERY BUCKET · 24.0 kWh STORED (100%)</span>' +
                '<span class="mono" style="font-size:14px;color:#8af0a0" id="b3uptime">LIFE SUPPORT UPTIME: READY</span>' +
                '<button type="button" class="b pri" id="b3run">RUN 10-SOL STORM \u25b8</button>' +
              '</div>' +
              '<div class="b3-btrack"><div class="b3-bfill" id="b3bfill" style="width:100%"></div></div>' +
              '<div class="b3-status" id="b3simstat">Configure DAY / NIGHT / STORM loads, delete the dead weather mast, wire Dust &gt; 70% → STORM, then click RUN 10-SOL STORM.</div>' +
            '</div>' +
            '<div class="b3-fbox" style="padding:7px 12px">' +
              '<div class="b3-fline" style="font-size:17px">Code Law #6 · State + Trigger → Next State + Active Load Mask</div>' +
              '<div class="b3-fprose">Power (watts) is how fast you pour water; energy (watt-hours) is how big the battery bucket is.</div>' +
            '</div>' +
          '</div>';

        function wattsOf(stateName){
          return S3.loads.reduce((sum, l) => {
            if (l.dead && st.mastDeleted) return sum;
            return sum + (st.fsm[stateName][l.id] ? l.watts : 0);
          }, 0);
        }

        function draw3B(activeCard){
          /* Musk Step 2 Delete bar */
          const db = $('#b3delbar');
          db.className = 'b3-delbar' + (st.mastDeleted ? ' done' : '');
          db.innerHTML = st.mastDeleted
            ? '<div style="font:600 16px var(--gh-sans);color:#9bf5ba"><b>MUSK STEP 2 UNLOCKED: DELETE</b> — Dead weather mast unplugged (−40 W wasted, +1 spare relay recovered).</div>'
            : '<div style="font:600 16px var(--gh-sans);color:#ffe4be"><b>KAY:</b> “Why is the snapped exterior weather mast still on your priority list drawing 40 W to measure nothing?”</div>' +
              '<button type="button" class="b pri" id="b3delbtn">DELETE DEAD MAST (+1 RELAY)</button>';
          if ($('#b3delbtn')) $('#b3delbtn').onclick = () => A.deleteMast();

          /* Three state cards: DAY, NIGHT, STORM */
          $('#b3fsm').innerHTML = ['DAY', 'NIGHT', 'STORM'].map(snm => {
            const w = wattsOf(snm);
            const cls = (activeCard === snm ? ' active' : '') + (st.stormPassed && snm === 'STORM' ? ' storm-ok' : '');
            return '<div class="b3-stcard' + cls + '" data-stcard="' + snm + '">' +
              '<div class="b3-sthd"><span>' + snm + '</span><span class="w">' + w + ' W</span></div>' +
              S3.loads.filter(l => !(l.dead && st.mastDeleted)).map(l => {
                const chk = !!st.fsm[snm][l.id];
                return '<label class="b3-lchk' + (l.critical ? ' crit' : '') + (l.dead ? ' dead' : '') + '">' +
                  '<input type="checkbox" data-st="' + snm + '" data-ld="' + l.id + '"' + (chk ? ' checked' : '') + '>' +
                  '<span>' + E(l.name) + ' (' + l.watts + ' W)</span></label>';
              }).join('') +
              '</div>';
          }).join('');

          $$('#b3fsm input[type=checkbox]').forEach(cb => {
            cb.onchange = () => A.toggleLoad(cb.dataset.st, cb.dataset.ld, cb.checked);
          });

          /* Transition rules */
          $('#b3rules').innerHTML = S3.rules.map(r =>
            '<button type="button" class="b3-rule' + (st.rules[r.id] ? ' on' : '') + '" data-rule="' + r.id + '">' +
              '<span>' + (st.rules[r.id] ? '☑' : '☐') + '</span>' +
              '<span>' + E(r.from + ': ' + r.cond + ' → ' + r.to) + '</span></button>'
          ).join('');
          $$('#b3rules [data-rule]').forEach(b => { b.onclick = () => A.toggleRule(b.dataset.rule); });
        }

        A.deleteMast = () => {
          if (!st.mastDeleted) {
            st.mastDeleted = true;
            ['DAY', 'NIGHT', 'STORM'].forEach(k => { st.fsm[k].mast = false; });
            const b = GH.state();
            GH.saveState({ time: b.time, mat: b.mat + 1 });
            save(st);
            if (GH.fileNotes) GH.fileNotes(['t_b3_delete'], true);
            sfx('ok');
            say('b3_s3_kay1');
          }
          draw3B();
          hk();
        };

        A.toggleLoad = (snm, ld, val) => {
          st.fsm[snm][ld] = (val !== undefined) ? !!val : !st.fsm[snm][ld];
          save(st);
          sfx('tap', { vol: 0.45 });
          draw3B();
          hk();
        };

        A.toggleRule = id => {
          st.rules[id] = !st.rules[id];
          save(st);
          sfx('breaker', { vol: 0.55 });
          draw3B();
          hk();
        };

        A.runStorm = () => {
          const stormOn = !!st.rules.r_storm;
          const nightOn = !!st.rules.r_night;
          const lifeSafe = st.fsm.DAY.life && st.fsm.NIGHT.life && st.fsm.STORM.life;
          const stormW = stormOn ? wattsOf('STORM') : wattsOf('DAY');
          const nightW = nightOn ? wattsOf('NIGHT') : wattsOf('DAY');
          const avgDrain = (stormW + nightW) / 2;

          /* Animate DAY -> STORM -> NIGHT -> DAY */
          const seq = ['DAY', stormOn ? 'STORM' : 'DAY', nightOn ? 'NIGHT' : 'DAY', 'DAY'];
          seq.forEach((sc, idx) => setTimeout(() => draw3B(sc), idx * 140));

          if (!lifeSafe) {
            sfx('sag', { vol: 0.7 });
            $('#b3bfill').style.width = '18%';
            $('#b3bfill').className = 'b3-bfill low';
            $('#b3uptime').textContent = 'LIFE SUPPORT DROPPED!';
            $('#b3simstat').className = 'b3-status red';
            $('#b3simstat').textContent = 'FAIL · Life Support (Med Pods & Scrubber) must stay ON in DAY, NIGHT, and STORM!';
            hk();
            return;
          }
          if (!st.mastDeleted) {
            sfx('beep', { vol: 0.6 });
            $('#b3simstat').className = 'b3-status red';
            $('#b3simstat').textContent = 'DEAD WEATHER MAST STILL DRAWING 40 W · Click DELETE DEAD MAST (+1 RELAY) first (Musk Step 2).';
            hk();
            return;
          }
          if (!stormOn || avgDrain > 1400) {
            sfx('sag', { vol: 0.75 });
            const floor = Math.max(0, Math.round(34 - (avgDrain - 1300) / 25));
            $('#b3bfill').style.width = floor + '%';
            $('#b3bfill').className = 'b3-bfill low';
            $('#b3blbl').textContent = 'BATTERY BUCKET · BROWNOUT (' + floor + '% FLOOR)';
            $('#b3uptime').textContent = 'BROWNOUT AT SOL 6';
            $('#b3simstat').className = 'b3-status red';
            $('#b3simstat').textContent = !stormOn
              ? 'BROWNOUT · Wire the trigger “Dust > 70% → STORM” so the grid sheds heavy loads automatically!'
              : 'BROWNOUT (' + Math.round(avgDrain) + ' W avg draw) · Uncheck Grow Lights and Welder in STORM & NIGHT so batteries survive 10 sols.';
            hk();
            return;
          }

          /* SUCCESS: verbatim Rev 2 Status Green! */
          st.stormPassed = true;
          save(st);
          sfx('ok');
          $('#b3bfill').style.width = '34%';
          $('#b3bfill').className = 'b3-bfill';
          $('#b3blbl').textContent = 'BATTERY BUCKET · 8.2 kWh FLOOR (34% REMAINING AFTER 10 SOLS)';
          $('#b3uptime').textContent = 'LIFE SUPPORT UPTIME: 100%';
          $('#b3simstat').className = 'b3-status green';
          $('#b3simstat').textContent = 'STATUS GREEN · STORM STATE ACTIVE · CRITICAL LOADS HOLDING · BATTERY FLOOR 34 PERCENT.';
          ok('10-SOL STORM SURVIVED · CONTINUE TO STORM HIT & BREAKER TEST');
        };

        A.plug = () => {
          if (!st.mastDeleted) A.deleteMast();
          st.fsm.NIGHT.lights = false; st.fsm.NIGHT.welder = false; st.fsm.NIGHT.life = true;
          st.fsm.STORM.lights = false; st.fsm.STORM.welder = false; st.fsm.STORM.life = true;
          st.fsm.DAY.life = true;
          st.rules.r_storm = true; st.rules.r_night = true; st.rules.r_day = true;
          save(st);
          draw3B('STORM');
          A.runStorm();
        };

        $('#b3run').onclick = () => A.runStorm();
        draw3B();
        if (st.stormPassed) {
          $('#b3bfill').style.width = '34%';
          $('#b3blbl').textContent = 'BATTERY BUCKET · 8.2 kWh FLOOR (34% REMAINING AFTER 10 SOLS)';
          $('#b3uptime').textContent = 'LIFE SUPPORT UPTIME: 100%';
          $('#b3simstat').className = 'b3-status green';
          $('#b3simstat').textContent = 'STATUS GREEN · STORM STATE ACTIVE · CRITICAL LOADS HOLDING · BATTERY FLOOR 34 PERCENT.';
          ok('10-SOL STORM SURVIVED · CONTINUE TO STORM HIT & BREAKER TEST');
        } else {
          prompt('DELETE THE DEAD MAST, SHED STORM LOADS, WIRE DUST > 70% → STORM, THEN RUN');
          hk();
        }
      }

      /* ==================== STAGE 4: CONDITIONAL B1 B CALLBACK + YO BREAKER ==================== */
      else if (sid === 'yo_qa') {
        const S4 = D.stage4;
        const needBrace = b1ChoseB() && !st.b1bResolved;

        F.body.innerHTML =
          '<div class="b3-col L">' +
            artBox(S4.art, 255) +
            '<div class="b3-fbox">' +
              '<div class="b3-fline">I_workshop = 6 A + 7 A + 5 A = 18 A</div>' +
              '<div class="b3-fsub">18 A &gt; 15 A branch breaker limit → WORKSHOP TRIPS</div>' +
              '<div class="b3-fprose">Life-support bus = 7.5 A on its own isolated breaker · GREEN &amp; unaffected.</div>' +
            '</div>' +
            '<button type="button" class="b pri" id="b3trip">' + (st.yoTripped ? 'REPLAY BREAKER TRIP (18 A > 15 A)' : 'TEST YO\u2019S POWER STRIP (TRIP 15 A BREAKER)') + '</button>' +
          '</div>' +
          '<div class="b3-col R">' +
            '<div class="b3-scroll" id="b3s4log">' +
              '<div id="b3b1bSlot"></div>' +
              '<div id="b3yoLines"></div>' +
            '</div>' +
          '</div>';

        GH.scroller($('#b3s4log'));

        function renderB1B(){
          const slot = $('#b3b1bSlot');
          if (!b1ChoseB()) {
            slot.innerHTML = '<div class="b3-b1b done"><h4>HAB WALL STATUS · RIGID SEAL HOLDING</h4><p>The Sol 10 storm gusts slam the hab shell, and your Build 1 patch holds solid without extra bracing.</p></div>';
            return;
          }
          if (st.b1bResolved) {
            slot.innerHTML = '<div class="b3-b1b done"><h4>BUILD 1 B RISK CARD · WEAKER STORM SHELTER (REDUCED)</h4><p>' +
              E(st.b1bMode === 'dig' ? S4.b1bCallback.digStory : 'Braced the refuge-liner hab wall with 2 spare struts (−2 parts). Risk Card updated to REDUCED.') +
              '</p></div>';
            return;
          }
          const partsLeft = GH.state().mat;
          const canParts = partsLeft >= S4.b1bCallback.braceParts;
          slot.innerHTML = '<div class="b3-b1b">' +
            '<h4>' + E(S4.b1bCallback.title) + '</h4>' +
            (S4.b1bCallback.cue ? '<div class="b3-cue">' + E(S4.b1bCallback.cue) + '</div>' : '') +
            '<p>' + E(S4.b1bCallback.text) + '</p>' +
            '<div class="row" style="gap:8px;flex-wrap:wrap">' +
              (canParts
                ? '<button type="button" class="b pri" id="b3braceP">BRACE WITH 2 STRUTS (−2 PARTS)</button>'
                : '<button type="button" class="b pri" id="b3braceD">OPEN NEARBY-CACHE DIGGING PANEL (+2 SOLS)</button>') +
            '</div></div>';
          if ($('#b3braceP')) $('#b3braceP').onclick = () => A.brace('parts');
          if ($('#b3braceD')) $('#b3braceD').onclick = () => A.brace('dig');
        }

        function renderYo(){
          $('#b3yoLines').innerHTML = st.yoTripped
            ? S4.yoLines.map(lineHTML).join('')
            : '<div class="b3-fb">Yo is plugging a mug warmer, a workshop floodlight, and a cordless drill charger into one orange power strip. Tap <b>TEST YO\u2019S POWER STRIP</b> to see branch isolation in action!</div>';
          wireVoices(F.root);
        }

        function checkDone4(){
          if ((!b1ChoseB() || st.b1bResolved) && st.yoTripped) {
            ok('BRANCH ISOLATION PROVEN · PICK YOUR LONG-TERM POWER PLAN');
          } else {
            prompt(b1ChoseB() && !st.b1bResolved ? 'BRACE THE STORM SHELTER, THEN TEST YO\u2019S POWER STRIP' : 'TEST YO\u2019S POWER STRIP TO PROVE BRANCH ISOLATION');
            hk();
          }
        }

        A.brace = mode => {
          const b = GH.state();
          if (mode === 'parts' && b.mat >= S4.b1bCallback.braceParts) {
            GH.saveState({ time: b.time, mat: b.mat - S4.b1bCallback.braceParts });
            st.b1bMode = 'parts';
          } else {
            GH.saveState({ time: b.time + S4.b1bCallback.digSols, mat: b.mat });
            st.b1bMode = 'dig';
          }
          st.b1bResolved = true;
          save(st);
          const card = {
            id: 'r_b1b',
            build: 'Build 1 B → Build 3',
            title: 'Weaker storm shelter',
            state: 'REDUCED',
            note: st.b1bMode === 'dig'
              ? 'Nearby-Cache Digging Panel (+2 sols): Avi & Yo dug up the exact 2 bracing struts to reinforce the storm shelter wall.'
              : 'Braced the refuge-liner hab wall with 2 spare struts (−2 parts) as the Sol 10 dust storm hit.'
          };
          if (GH.addRisk) GH.addRisk(card);
          if (GH.openRiskPopup) GH.openRiskPopup(card);
          sfx('ok');
          renderB1B();
          checkDone4();
        };

        A.tripBreaker = () => {
          st.yoTripped = true;
          save(st);
          sfx('breaker', { vol: 0.85 });
          setTimeout(() => sfx('ok', { vol: 0.55 }), 260);
          $('#b3trip').textContent = 'REPLAY BREAKER TRIP (18 A > 15 A)';
          renderYo();
          checkDone4();
        };

        A.plug = () => {
          if (b1ChoseB() && !st.b1bResolved) A.brace(GH.state().mat >= 2 ? 'parts' : 'dig');
          if (!st.yoTripped) A.tripBreaker();
        };

        $('#b3trip').onclick = () => A.tripBreaker();
        renderB1B();
        renderYo();
        checkDone4();
      }

      /* ==================== STAGE 5: LONG-TERM POWER PLAN TRADE-OFF ==================== */
      else if (sid === 'trade') {
        const S5 = D.stage5;
        let sel = st.tradePick ? S5.options.find(o => o.k === st.tradePick) : null;
        let committed = sel;

        F.body.innerHTML =
          '<div class="b3-col L">' +
            artBox(S5.art, 230) +
            '<div class="h-bars" id="b3t5bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '<div id="b3t5kay">' + GH.kay(committed ? committed.afterKay : S5.introKay, 'kay_neutral.jpg') + '</div>' +
            '<div class="row" style="gap:8px;margin-top:auto">' +
              '<button type="button" class="b pri" id="b3cm" disabled>COMMIT DESIGN</button>' +
              '<button type="button" class="b" id="b3vrk" style="display:' + (committed ? '' : 'none') + '">VIEW RISK CARD</button>' +
            '</div>' +
          '</div>' +
          '<div class="b3-col R">' +
            '<div class="b3-opts" id="b3opts"></div>' +
            '<div id="b3momSlot"></div>' +
          '</div>';

        function drawTrade(){
          const pv = sel && sel !== committed
            ? { time: sel.time - (committed ? committed.time : 0), mat: -(sel.mat - (committed ? committed.mat : 0)) }
            : null;
          $('#b3t5bars').innerHTML = GH.bars(GH.state(), pv, LAB);

          $('#b3opts').innerHTML = S5.options.map(o =>
            '<button type="button" class="b3-opt' + (sel === o ? ' on' : '') + '" data-tk="' + o.k + '">' +
              '<div class="oh"><span class="ok">' + o.k + '</span><b>' + E(o.name) + '</b>' +
              '<span class="chip">+' + o.time + ' SOLS</span><span class="chip">−' + o.mat + ' PARTS</span>' +
              (committed === o ? '<span class="chip amb">COMMITTED</span>' : '') + '</div>' +
              '<p>' + E(o.what) + '</p>' +
              '<p class="rk ' + o.sev + '">' + E(o.riskLabel) + '</p>' +
              '<p style="color:#b9cce8;font-size:15px">' + E(o.later) + '</p>' +
            '</button>'
          ).join('');
          $$('#b3opts [data-tk]').forEach(b => { b.onclick = () => A.select(b.dataset.tk); });

          $('#b3cm').disabled = !sel || sel === committed;
          $('#b3vrk').style.display = committed ? '' : 'none';

          if (committed) {
            $('#b3momSlot').innerHTML =
              lineHTML({ who: S5.momMsg.who, cls: 'mom', vid: S5.momMsg.vid, text: S5.momMsg.text }) +
              lineHTML({ who: 'AVI', cls: 'a', vid: S5.momMsg.aviVid, text: S5.momMsg.aviReply });
            wireVoices($('#b3momSlot'));
          }
        }

        A.select = k => {
          sel = S5.options.find(o => o.k === k) || null;
          sfx('tap', { vol: 0.45 });
          drawTrade();
          hk();
        };

        A.commit = () => {
          if (!sel || sel === committed) return;
          const b = GH.state();
          const dt = sel.time - (committed ? committed.time : 0);
          const dm = sel.mat - (committed ? committed.mat : 0);
          GH.saveState({ time: +(b.time + dt).toFixed(1), mat: Math.max(0, b.mat - dm) });

          /* Clean up mutually exclusive Build 3 risk cards if player switches */
          if (GH.removeRisk) ['r_b3a', 'r_b3b', 'r_b3c'].forEach(id => GH.removeRisk(id));
          committed = sel;
          st.tradePick = committed.k;
          st.hasRTG = (committed.k === 'B' || committed.k === 'C');
          save(st);

          if (GH.addRisk) GH.addRisk(committed.riskCard);
          $('#b3t5kay').innerHTML = GH.kay(committed.afterKay, 'kay_smirk.jpg');
          if (GH.lamps) GH.lamps.setMessage(true, 'MOM');
          sfx('ok');
          drawTrade();
          if (GH.openRiskPopup) GH.openRiskPopup(committed.riskCard);
          ok('POWER PLAN LOCKED IN · CONTINUE TO GOT IT QUIZ');
        };

        A.viewRisk = () => {
          if (committed && GH.openRiskPopup) GH.openRiskPopup(committed.riskCard);
        };

        A.plug = () => { A.select('B'); A.commit(); };

        $('#b3cm').onclick = () => A.commit();
        $('#b3vrk').onclick = () => A.viewRisk();
        drawTrade();
        if (committed) ok('POWER PLAN LOCKED IN · CONTINUE TO GOT IT QUIZ');
        else { prompt('PICK OPTION A, B, OR C, THEN COMMIT DESIGN'); hk(); }
      }

      /* ==================== STAGE 6: GOT IT QUIZ & MORE FOR MY NOTES ==================== */
      else if (sid === 'quiz') {
        const S6 = D.stage6;
        const Q = S6.gotIt;

        F.body.innerHTML =
          '<div class="b3-col L">' +
            artBox(S6.art, 275) +
            GH.kay(Q.ask, 'kt11_thinking.jpg') +
            '<div class="row" style="gap:8px;margin-top:auto">' +
              '<button type="button" class="b" id="b3more">MORE FOR MY NOTES (2 CONCEPTS)</button>' +
            '</div>' +
          '</div>' +
          '<div class="b3-col R">' +
            '<div class="b3-scroll" id="b3qscroll">' +
              '<div class="b3-qopts" id="b3qopts"></div>' +
            '</div>' +
          '</div>';

        GH.scroller($('#b3qscroll'));

        function drawQuiz(){
          const revealed = !!st.quizPick;
          $('#b3qopts').innerHTML = Q.opts.map(o => {
            const isPicked = st.quizPick === o.k;
            const cls = revealed
              ? (o.k === 'right' ? ' revealed is-right' : ' revealed is-other') + (isPicked ? ' picked' : '')
              : '';
            return '<button type="button" class="b3-qopt' + cls + '" data-qk="' + o.k + '">' +
              E(o.text) +
              (revealed ? '<span class="b3-qwhy">' + E(o.why) + '</span>' : '') +
            '</button>';
          }).join('');
          $$('#b3qopts [data-qk]').forEach(b => { b.onclick = () => A.answer(b.dataset.qk); });
        }

        function finishB3(){
          st.done = true; save(st);
          PW_STORE.done(3);
          if (GH.fileNotes) GH.fileNotes(['t_b3_quiz', 'b3_plant_latch'], true);
        }

        A.answer = k => {
          st.quizPick = k;
          if (k === 'right') {
            st.quizDone = true;
            finishB3();
            sfx('ok');
          } else {
            st.quizDone = true;
            finishB3();
            sfx('beep', { vol: 0.55 });
          }
          save(st);
          drawQuiz();
          ok('GOT IT FILED · CHECK MORE FOR MY NOTES OR CONTINUE');
        };

        A.openMore = () => {
          const picked = st.morePicked = st.morePicked || {};
          function renderBody(){
            return '<div style="display:flex;flex-direction:column;gap:14px">' +
              S6.moreNotes.map(q => {
                const rev = !!picked[q.id];
                return '<div style="background:rgba(16,28,48,.9);border:1px solid var(--gh-line);border-radius:10px;padding:12px">' +
                  '<div class="eyebrow" style="color:#ffd08a;margin-bottom:4px">' + E(q.concept) + '</div>' +
                  '<p style="margin:0 0 8px;font:700 18px var(--gh-sans);color:#fff">' + E(q.q) + '</p>' +
                  '<div class="b3-qopts">' +
                  q.opts.map(o => {
                    const cls = rev ? (o.k === 'right' ? ' revealed is-right' : ' revealed is-other') + (picked[q.id] === o.k ? ' picked' : '') : '';
                    return '<button type="button" class="b3-qopt' + cls + '" style="font-size:17px;padding:8px 10px" data-mq="' + q.id + '" data-mk="' + o.k + '">' +
                      E(o.text) +
                      (rev ? '<span class="b3-qwhy">' + E(o.why) + '</span>' : '') +
                    '</button>';
                  }).join('') +
                  '</div></div>';
              }).join('') + '</div>';
          }
          const dlg = GH.dialog({
            title: 'MORE FOR MY NOTES · BUILD 3',
            html: '<div id="b3mnwrap">' + renderBody() + '</div>',
            buttons: [{ label: 'CLOSE', pri: true, onClick: () => dlg.close() }]
          });
          function wireMN(){
            document.querySelectorAll('#b3mnwrap [data-mq]').forEach(b => {
              b.onclick = () => {
                picked[b.dataset.mq] = b.dataset.mk;
                save(st);
                sfx(b.dataset.mk === 'right' ? 'ok' : 'tap', { vol: 0.5 });
                document.getElementById('b3mnwrap').innerHTML = renderBody();
                wireMN();
              };
            });
          }
          wireMN();
        };

        A.plug = () => A.answer('right');
        $('#b3more').onclick = () => A.openMore();
        drawQuiz();
        if (st.quizDone) ok('GOT IT FILED · CHECK MORE FOR MY NOTES OR CONTINUE');
        else { prompt('PICK THE PRINCIPLE THAT GOES IN YOUR GOT IT NOTES'); hk(); }
      }

      /* ==================== STAGE 7: WRAP · THE CODE UNLOCKED ==================== */
      else if (sid === 'wrap') {
        const S7 = D.stage7;
        st.done = true; save(st);
        PW_STORE.done(3);
        const plan = D.stage5.options.find(o => o.k === (st.tradePick || 'B')) || D.stage5.options[1];
        const laws = S7.laws.map(id => (window.PW_SC || []).find(c => c.id === id)).filter(Boolean);

        F.body.innerHTML =
          '<div class="b3-col L">' +
            artBox(S7.art, 340) +
            '<div class="h-bars">' + GH.bars(GH.state(), null, LAB) + '</div>' +
            '<div class="b3-fb ok"><b>BUILD 3 COMPLETE</b> · Grid Plan: Option ' + E(plan.k) + ' (' + E(plan.name) + ')</div>' +
          '</div>' +
          '<div class="b3-col R">' +
            GH.kay('Lights are on, the storm state machine is humming, and your new power laws are decrypted in THE CODE. Ready for Build 4: Don\u2019t Freeze.', 'kt04_grudging_approval.jpg') +
            '<div class="eyebrow" style="color:#ffd08a;margin-top:4px">DECRYPTED IN THE CODE</div>' +
            '<div class="b3-laws">' +
              laws.map(c =>
                '<div class="b3-law"><div><b>' + E(c.title) + '</b><small>' + E(c.b + ' · ' + c.topic) + '</small></div>' +
                '<button type="button" class="b" data-law="' + c.id + '">OPEN LAW \u25b8</button></div>'
              ).join('') +
            '</div>' +
            (GH.eveningStreamHtml ? GH.eveningStreamHtml(3) : '') +
          '</div>';

        A.openLaw = id => { if (GH.openCard) GH.openCard(id); };
        $$('[data-law]').forEach(b => { b.onclick = () => A.openLaw(b.dataset.law); });
        ok('BUILD 3 COMPLETE · RETURN TO MAIN DECK');
      }
    }
  });
})();
