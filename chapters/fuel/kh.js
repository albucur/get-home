/* GET HOME · Leg 4 Interlude: KAY, Open the Hatch (#/kh/1..7). */
(function () {
  const D = window.GH_KH;
  if (!D || !window.GH) return;
  const E = GH.esc, U = GH.units, TOTAL = D.total;
  const KEY = 'gh.kh';
  const loadSt = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const saveSt = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const sfx = (n, o) => { if (GH.audio) GH.audio.sfx(n, o || { vol: 0.45 }); };
  const isDemo = () => !!(GH.demoOn && GH.demoOn());

  /* Synthesized "Daisy Bell (Bicycle Built for Two)" — full chorus on a loop that progressively slows down and drops in pitch like HAL 9000 in 2001: A Space Odyssey */
  let daisyState = null;
  function stopDaisyBell() {
    if (!daisyState) return;
    daisyState.stopped = true;
    if (daisyState.timer) clearTimeout(daisyState.timer);
    try { daisyState.ctx.close(); } catch (e) {}
    const onStop = daisyState.onStop;
    daisyState = null;
    if (onStop) onStop();
  }
  addEventListener('hashchange', stopDaisyBell);

  function toggleDaisyBell(onStateChange) {
    if (daisyState) { stopDaisyBell(); return false; }
    if (GH.muted && GH.muted()) return false;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      const ctx = new AC();
      // Full chorus of "Daisy Bell" in C major (freq Hz, beats)
      const melody = [
        [523.25, 1.5], [440.00, 1.5], [349.23, 1.5], [261.63, 1.5], // Dai-sy, Dai-sy
        [293.66, 0.5], [329.63, 0.5], [349.23, 0.5], [293.66, 1.0], [349.23, 0.5], [261.63, 2.2], // give me your an-swer do
        [392.00, 1.5], [523.25, 1.5], [440.00, 1.5], [349.23, 1.5], // I'm half cra-zy
        [293.66, 0.5], [329.63, 0.5], [349.23, 0.5], [392.00, 1.0], [440.00, 0.5], [392.00, 2.2], // all for the love of you
        [440.00, 0.6], [466.16, 0.5], [440.00, 0.5], [392.00, 0.5], [523.25, 1.0], [440.00, 0.5], [392.00, 0.5], [349.23, 1.8], // It won't be a sty-lish mar-riage
        [392.00, 0.5], [440.00, 1.0], [349.23, 0.5], [293.66, 1.0], [349.23, 0.5], [293.66, 0.5], [261.63, 1.8], // I can't af-ford a car-riage
        [261.63, 0.5], [349.23, 1.0], [440.00, 0.5], [392.00, 1.2], [261.63, 0.5], [349.23, 1.0], [440.00, 0.5], [392.00, 0.6], [440.00, 0.5], [466.16, 0.5], // But you'll look sweet up-on the seat of a
        [523.25, 0.7], [440.00, 0.7], [349.23, 0.7], [392.00, 1.0], [261.63, 0.7], [349.23, 2.4] // bi-cy-cle built for two
      ];
      const state = { ctx, stopped: false, timer: null, step: 0, cycle: 0, onStop: () => onStateChange && onStateChange(false) };
      daisyState = state;
      if (onStateChange) onStateChange(true);

      function playNext() {
        if (state.stopped || !daisyState) return;
        const [baseFreq, beats] = melody[state.step];
        const totalIdx = state.cycle * melody.length + state.step;
        // Progressive HAL-9000 power-down: tempo stretches and pitch sags smoothly across the song & loops
        const pitchFactor = Math.max(0.42, Math.pow(0.9915, totalIdx));
        const tempoStretch = Math.min(2.6, Math.pow(1.012, totalIdx));
        const dur = beats * 0.34 * tempoStretch;
        const now = ctx.currentTime + 0.02;

        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        sub.type = 'sine';
        const f0 = baseFreq * pitchFactor;
        const f1 = f0 * (state.step === melody.length - 1 ? 0.88 : 0.988);
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(45, f1), now + dur);
        sub.frequency.setValueAtTime(f0 * 0.5, now);
        sub.frequency.exponentialRampToValueAtTime(Math.max(25, f1 * 0.5), now + dur);

        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.16, now + 0.03);
        g.gain.setValueAtTime(0.14, now + Math.max(0.04, dur * 0.72));
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);

        osc.connect(g); sub.connect(g); g.connect(ctx.destination);
        osc.start(now); sub.start(now);
        osc.stop(now + dur + 0.04); sub.stop(now + dur + 0.04);

        state.step++;
        if (state.step >= melody.length) {
          state.step = 0;
          state.cycle = (state.cycle + 1) % 3; // loops cleanly, resetting after deep HAL slowdown
        }
        state.timer = setTimeout(playNext, Math.round(dur * 1000));
      }
      playNext();
      return true;
    } catch (e) { stopDaisyBell(); return false; }
  }

  const sayBtn = id => id ? '<button type="button" class="b8-say" data-voice="assets/audio/voice/' + E(id) + '.mp3">▶ LISTEN</button>' : '';
  const lineHTML = l => '<div class="b8-line ' + E(l.k || 'avi') + '"><div class="b8-who"><span>' + E(l.who) + '</span>' + sayBtn(l.voice) + '</div><p class="b8-txt">' + U(l.text) + '</p></div>';
  const artHTML = (key, top, sub) => {
    const a = D.art[key];
    return '<div class="b8-art b10-fit"><img src="' + E(a.img) + '" alt="' + E(a.alt) + '"><div class="tg"><b>' + E(top) + '</b><span>' + E(sub) + '</span></div></div>';
  };
  function wireSpeech(root) {
    root.querySelectorAll('.b8-say').forEach(btn => {
      btn.onclick = () => { if (!GH.audio) return; btn.disabled = true; GH.audio.voice(btn.dataset.voice).finally(() => { btn.disabled = false; }); };
    });
  }
  function bindScroll(sc) { if (sc && GH.scroller) GH.scroller(sc); }

  GH.screen('kh', {
    render(stage, args) {
      const n = Math.max(1, Math.min(TOTAL, parseInt(args[0], 10) || 1));
      const st = loadSt();
      const F = GH.frame({
        id: 'kh-' + n, kicker: D.kicker, kickerSub: D.kickerSub, title: D.title,
        step: 'STEP ' + n + ' OF ' + TOTAL, home: true,
        bar: '<a class="b" href="' + (n > 1 ? '#/kh/' + (n - 1) : '#/deck') + '">◂ BACK</a><div id="prompt" class="instr"></div><div class="grow"></div>' +
          '<button class="b pri" id="next" type="button">' + (n < TOTAL ? 'NEXT ▸' : 'MAIN DECK ▸') + '</button>'
      });
      stage.appendChild(F.root);
      const promptEl = F.root.querySelector('#prompt');
      const nextBtn = F.root.querySelector('#next');
      const setNext = (ready, msg) => { const allow = !!ready || isDemo(); nextBtn.disabled = !allow; nextBtn.classList.toggle('pri', allow); GH.instr(promptEl, msg || '', !ready); };
      nextBtn.onclick = () => { if (nextBtn.disabled) return; location.hash = n < TOTAL ? '#/kh/' + (n + 1) : '#/deck'; };
      const hook = GH.hook('kh', { stage: n, st, A: {} });
      const $ = s => F.body.querySelector(s);
      const $$ = s => [...F.body.querySelectorAll(s)];

      if (n === 1) {
        const S = D.s1;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('lockout', S.badgeTop, S.badgeSub) + '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="khs1r">' + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'Yo checks in on the hab intercom.');
        bindScroll($('#khs1r')); wireSpeech(F.body);
        sfx('clang', { vol: 0.4 });
        return;
      }

      if (n === 2) {
        const S = D.s2;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('lockout', S.badgeTop, S.badgeSub) +
          '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="khs2r">' + S.lines.map(lineHTML).join('') +
          '<div><button type="button" class="kh-daisy" id="khdaisy">♪ PLAY DAISY BELL</button></div>' +
          '</div></div></div>';
        const dBtn = $('#khdaisy');
        dBtn.onclick = () => {
          toggleDaisyBell(playing => {
            if (dBtn) dBtn.textContent = playing ? '■ STOP DAISY BELL' : '♪ PLAY DAISY BELL';
          });
        };
        setNext(true, 'Open KAY’s Black Box decision trace.');
        bindScroll($('#khs2r')); wireSpeech(F.body);
        return;
      }

      if (n === 3) {
        const S = D.s3;
        if (!st.bb) st.bb = { argues: 0, manga: false, raw: false, log: 'Waiting for probe…', view: 'trace' };
        const b = st.bb;
        function draw3() {
          const left = b.view === 'manga'
            ? artHTML('manga', 'YO’S MANGA GAUGE', 'HALLUCINATION · 94% CONFIDENCE')
            : '<div class="kh-trace"><div class="b8-hd"><span>KAY · LIVE DECISION TRACE</span><span>AMBER LOCKOUT</span></div>' +
              '<div class="kh-pipe">' +
              '<div class="kh-node ' + (b.raw ? 'red' : 'amber') + '"><small>1. INPUT (CH 2)</small><b>' + (b.raw ? '10.1325000000 kPa' : 'LOW PRESSURE') + '</b></div>' +
              '<div class="kh-node amber"><small>2. PERCEPTION</small><b>' + (b.manga ? '94% ANIME VESSEL' : 'NOMINAL · CONF 99%') + '</b></div>' +
              '<div class="kh-node red"><small>3. GUARDRAIL 4-B</small><b>BLOCK (< 80 kPa)</b></div>' +
              '<div class="kh-node red"><small>4. HATCH LOCK</small><b>LOCKED · NO OVERRIDE</b></div>' +
              '</div><div class="kh-log" id="khlog">' + E(b.log) + '</div></div>';
          const done = b.argues >= 2 && b.manga && b.raw;
          F.body.innerHTML = '<div class="b8-grid wide"><div class="b8-col">' + left +
            '<div class="b16-arttabs"><button type="button" class="b16-atab' + (b.view === 'trace' ? ' on' : '') + '" data-khv="trace">DECISION TRACE</button>' +
            '<button type="button" class="b16-atab' + (b.view === 'manga' ? ' on' : '') + '" data-khv="manga">YO’S MANGA CAMERA</button></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="khs3r">' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY · INSIDE KAY’S BLACK BOX</span><span>PROBE</span></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn" id="khargue">ARGUE WITH KAY (' + b.argues + '/2)</button>' +
            '<button type="button" class="b8-btn" id="khmanga">SHOW YO’S MANGA GAUGE</button>' +
            '<button type="button" class="b8-btn pri" id="khraw">INSPECT RAW SENSOR</button></div>' +
            '<div class="kh-checks">' +
            '<span class="' + (b.argues >= 2 ? 'ok' : '') + '">' + (b.argues >= 2 ? '✓' : '○') + ' Non-determinism (2×)</span>' +
            '<span class="' + (b.manga ? 'ok' : '') + '">' + (b.manga ? '✓' : '○') + ' Hallucination</span>' +
            '<span class="' + (b.raw ? 'ok' : '') + '">' + (b.raw ? '✓' : '○') + ' Gross Error</span></div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p></div>' + S.lines.map(lineHTML).join('') + '</div></div></div>';
          $$('[data-khv]').forEach(btn => { btn.onclick = () => { b.view = btn.dataset.khv; saveSt(st); draw3(); }; });
          $('#khargue').onclick = () => { b.argues += 1; b.view = 'trace'; b.log = S.argueReplies[(b.argues - 1) % S.argueReplies.length]; saveSt(st); sfx('beep', { vol: 0.4 }); draw3(); };
          $('#khmanga').onclick = () => { b.manga = true; b.view = 'manga'; b.log = S.mangaReply; saveSt(st); sfx('glitch', { vol: 0.4 }); draw3(); };
          $('#khraw').onclick = () => { b.raw = true; b.view = 'trace'; b.log = S.rawReply; saveSt(st); sfx('ok', { vol: 0.45 }); draw3(); };
          setNext(done, done ? 'All three failure modes exposed — see the gross error up close.' : 'Run Argue twice, show Yo’s Manga Gauge, and inspect the Raw Sensor.');
          bindScroll($('#khs3r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.bb = { argues: 2, manga: true, raw: true, log: S.rawReply, view: 'trace' }; saveSt(st); draw3(); };
        draw3();
        return;
      }

      if (n === 4) {
        const S = D.s4;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('manga', S.badgeTop, S.badgeSub) + '</div>' +
          '<div class="b8-col"><div class="b8-scroll" id="khs4r">' + S.lines.map(lineHTML).join('') +
          '<span class="kh-formula">' + E(S.formula) + '</span></div></div></div>';
        setNext(true, 'Cross-check the brass dial and run the hardware soft reset.');
        bindScroll($('#khs4r')); wireSpeech(F.body);
        return;
      }

      if (n === 5) {
        const S = D.s5;
        if (!st.p2) st.p2 = { brass: false, reset: false };
        const p2 = st.p2;
        function draw5() {
          const left = p2.reset
            ? artHTML('open', 'HATCH UNLATCHED', 'KAY BACK TO CYAN') + '<div class="b8-sfx">' + E(S.sfxCue) + '</div>'
            : '<div class="kh-trace"><div class="b8-hd"><span>CROSS-CHECK &amp; HARDWARE SOFT RESET</span><span>LIFE SUPPORT: LIVE</span></div>' +
              '<div class="kh-pipe">' +
              '<div class="kh-node ' + (p2.brass ? 'ok' : 'amber') + '"><small>BRASS ANALOG GAUGE</small><b>' + (p2.brass ? '✓ 101 kPa VERIFIED' : 'AWAITING CHECK') + '</b></div>' +
              '<div class="kh-node ok"><small>LIFE SUPPORT BUS</small><b>ONLINE · PROTECTED</b></div>' +
              '<div class="kh-node ' + (p2.reset ? 'ok' : 'red') + '"><small>SENSOR CH 2 FAULT</small><b>' + (p2.reset ? 'CLEARED' : 'LATCHED (10.13 kPa)') + '</b></div>' +
              '<div class="kh-node ' + (p2.reset ? 'ok' : 'red') + '"><small>AIRLOCK HATCH</small><b>' + (p2.reset ? 'OPEN ✓' : 'LOCKED') + '</b></div>' +
              '</div></div>';
          F.body.innerHTML = '<div class="b8-grid wide"><div class="b8-col">' + left + '</div>' +
            '<div class="b8-col"><div class="b8-scroll" id="khs5r">' +
            '<div class="b8-box"><div class="b8-hd"><span>TOY · HARDWARE OVERRIDE</span><span>STEP 1 → STEP 2</span></div>' +
            '<div class="b8-row"><button type="button" class="b8-btn' + (p2.brass ? ' on' : ' pri') + '" id="khbrass">' + (p2.brass ? '✓ ' : '') + '1. VERIFY BRASS GAUGE (101 kPa)</button>' +
            '<button type="button" class="b8-btn' + (p2.brass && !p2.reset ? ' pri' : '') + '" id="khreset"' + (!p2.brass || p2.reset ? ' disabled' : '') + '>' + (p2.reset ? '✓ SOFT RESET COMPLETE' : '2. YO: HARDWARE SOFT RESET') + '</button></div>' +
            '<p class="b8-sub">' + E(S.toyPlay) + '</p></div>' +
            S.lines.map(lineHTML).join('') + (p2.reset ? lineHTML(S.afterOpen) : '') + '</div></div></div>';
          $('#khbrass').onclick = () => { p2.brass = true; saveSt(st); sfx('ok', { vol: 0.45 }); draw5(); };
          $('#khreset').onclick = () => { if (!p2.brass) return; p2.reset = true; saveSt(st); sfx('hiss', { vol: 0.55 }); draw5(); };
          setNext(p2.reset, p2.reset ? 'Hatch open — check the bulkhead.' : 'Verify the brass gauge, then have Yo press Hardware Soft Reset.');
          bindScroll($('#khs5r')); wireSpeech(F.body);
        }
        hook.A.plug = () => { st.p2 = { brass: true, reset: true }; saveSt(st); draw5(); };
        draw5();
        return;
      }

      if (n === 6) {
        const S = D.s6;
        F.body.innerHTML = '<div class="b8-grid"><div class="b8-col">' + artHTML('bulkhead', S.badgeTop, S.badgeSub) + '<div class="b8-sfx">' + E(S.sfxCue) + '</div></div>' +
          '<div class="b8-col"><div class="b8-scroll" id="khs6r">' + S.lines.map(lineHTML).join('') + '</div></div></div>';
        setNext(true, 'File the Automation & AI Risks Card.');
        bindScroll($('#khs6r')); wireSpeech(F.body);
        return;
      }

      if (n === 7) {
        const S = D.s7;
        if (!st.riskLogged) {
          st.riskLogged = true; saveSt(st);
          if (GH.addRisk) GH.addRisk(S.riskCard);
        }
        function draw7() {
          const picked = st.gotIt || null;
          const opt = S.gotIt.opts.find(o => o.k === picked);
          const right = !!(opt && opt.right);
          if (right && !st.done) {
            st.done = true; saveSt(st);
            if (window.PW_STORE && PW_STORE.done) PW_STORE.done('kh');
            if (GH.fileNotes) GH.fileNotes(['kh_gotit'], true);
          }
          F.body.innerHTML = '<div class="b8-grid"><div class="b8-col"><div class="b8-scroll" id="khs7l">' +
            '<div class="b8-box"><div class="b8-hd"><div class="kh-hd2"><b>Automation and AI</b><span>Root causes of uncommanded behavior</span></div><span>4 CORE RISKS</span></div>' +
            '<div class="hf-rgrid">' + S.items.map(it => '<div class="hf-ritem"><b>' + it.n + '. ' + E(it.t) + '</b><span>' + E(it.d) + '</span></div>').join('') + '</div>' +
            '<div class="b8-row" style="margin-top:8px"><button type="button" class="b8-btn" id="khopenrisk">OPEN RISK CARD POPUP</button></div>' +
            '</div></div></div>' +
            '<div class="b8-col"><div class="b8-scroll" id="khs7r">' +
            '<div class="b8-box"><div class="b8-hd"><span>GOT IT CHECK</span><span>AUTOMATION</span></div>' +
            '<p class="b8-txt" style="margin:4px 0 8px">' + E(S.gotIt.q) + '</p>' +
            S.gotIt.opts.map(o => '<button type="button" class="hf-opt' + (picked === o.k ? (o.right ? ' ok' : ' bad') : '') + '" data-opt="' + o.k + '">' + E(o.txt) + '</button>').join('') +
            (opt ? '<p class="b8-sub" style="margin-top:8px;color:' + (opt.right ? '#7bffbe' : '#ffb0aa') + '">' + E(opt.why) + '</p>' : '') +
            '</div></div></div></div>';
          $('#khopenrisk').onclick = () => { if (GH.openRiskPopup) GH.openRiskPopup(S.riskCard, { title: 'Automation & AI Risks Card' }); };
          $$('[data-opt]').forEach(b => {
            b.onclick = () => {
              st.gotIt = b.dataset.opt; saveSt(st);
              const o2 = S.gotIt.opts.find(x => x.k === st.gotIt);
              sfx(o2 && o2.right ? 'ok' : 'tap', { vol: 0.45 });
              draw7();
            };
          });
          setNext(right, right ? 'Automation & AI Risks Card logged — back to Main Deck.' : 'Pick the right explanation to complete the interlude.');
          bindScroll($('#khs7l')); bindScroll($('#khs7r'));
        }
        hook.A.plug = () => { st.gotIt = 'b'; st.done = true; saveSt(st); draw7(); };
        draw7();
      }
    }
  });
})();
