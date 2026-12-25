/* THINK & SPEAK — "Speak It": everyday spoken English checked by the browser's own speech recognition (no AI). */
(function () {
  'use strict';
  /* ---------- word matching (pure) ---------- */
  const CONTR = { "i'm": 'i am', "i'll": 'i will', "i'd": 'i would', "i've": 'i have', "you're": 'you are', "you'll": 'you will', "you've": 'you have', "you'd": 'you would',
    "it's": 'it is', "that's": 'that is', "there's": 'there is', "what's": 'what is', "let's": 'let us', "he's": 'he is', "she's": 'she is', "we're": 'we are', "we'll": 'we will',
    "we've": 'we have', "they're": 'they are', "they'll": 'they will', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not',
    "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "wouldn't": 'would not', "couldn't": 'could not', "shouldn't": 'should not', "haven't": 'have not', "how's": 'how is', "where's": 'where is', "who's": 'who is' };
  const NUM = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 15: 'fifteen', 20: 'twenty', 30: 'thirty', 45: 'forty-five', 50: 'fifty', 100: 'hundred' };
  function tokNorm(tok) {
    let t = tok.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\-]/g, '');
    t = t.replace(/^'+|'+$/g, '');
    if (!t) return [];
    if (CONTR[t]) return CONTR[t].split(' ');
    if (/^\d+$/.test(t)) return NUM[+t] ? NUM[+t].split(' ') : [t];
    if (t.endsWith("'s")) t = t.slice(0, -2);
    return t.split('-').filter(Boolean);
  }
  const norm = (s) => String(s || '').split(/\s+/).flatMap(tokNorm);
  function score(target, alts) {
    const toks = String(target).split(/\s+/).filter(Boolean).map(w => ({ w, n: tokNorm(w) })).filter(x => x.n.length);
    const total = toks.reduce((a, x) => a + x.n.length, 0) || 1;
    let best = null;
    (alts && alts.length ? alts : ['']).forEach(alt => {
      const bag = {}; norm(alt).forEach(w => bag[w] = (bag[w] || 0) + 1);
      let ok = 0; const words = toks.map(x => { let all = true; x.n.forEach(n => { if (bag[n] > 0) { bag[n]--; ok++; } else all = false; }); return { w: x.w, ok: all }; });
      const r = { words, ratio: ok / total, heard: alt };
      if (!best || r.ratio > best.ratio) best = r;
    });
    best.pass = best.ratio >= 0.85; return best;
  }
  function task(t, alts) {
    for (const ans of t.answers) for (const alt of (alts || [])) {
      const s = ' ' + norm(alt).join(' ') + ' ';
      if (ans.keys.every(k => k.split('|').some(opt => s.includes(' ' + norm(opt).join(' ') + ' ')))) return { pass: true, answer: ans, heard: alt };
    }
    return { pass: false, answer: t.answers[0], heard: (alts || [])[0] || '' };
  }
  TS.Match = { norm, score, task };

  /* ---------- recogniser wrapper ---------- */
  let busy = false;
  TS.SR = {
    supported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
    listen() {
      if (busy) return Promise.reject({ code: 'busy' });
      const C = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!C) return Promise.reject({ code: 'unsupported' });
      busy = true;
      return new Promise((res, rej) => {
        let done = false; const r = new C();
        const fin = (fn, v) => { if (done) return; done = true; busy = false; clearTimeout(to); fn(v); };
        r.lang = 'en-IN'; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false;
        r.onresult = (e) => { const res0 = e.results[e.resultIndex || 0] || e.results[0]; const alts = []; for (let i = 0; i < res0.length; i++) alts.push(res0[i].transcript); fin(res, alts.filter(Boolean)); };
        r.onerror = (e) => { const c = e.error; fin(rej, { code: c === 'not-allowed' || c === 'service-not-allowed' ? 'not-allowed' : c === 'network' ? 'network' : c === 'no-speech' || c === 'aborted' ? 'no-speech' : 'failed' }); };
        r.onend = () => fin(rej, { code: 'no-speech' });
        const to = setTimeout(() => { try { r.stop(); } catch (e) {} fin(rej, { code: 'no-speech' }); }, 15000);
        try { r.start(); } catch (e) { fin(rej, { code: 'failed' }); }
      });
    }
  };
})();

/* ---------- Speak It screens ---------- */
(function () {
  'use strict';
  const { esc } = TS;
  const SI = TS.SpeakIt = {};
  const key = (sid, i) => sid + ':' + i;
  const mastered = (k) => ((TS.S.speakit.m[k] || []).length >= 3);
  function recordPass(k) {
    const m = TS.S.speakit.m, d = TS.today();
    m[k] = m[k] || [];
    if (!m[k].includes(d)) { m[k].push(d); if (m[k].length > 10) m[k].shift(); TS.addXP(2); }
    TS.save();
  }

  SI.home = function () {
    const S = TS.S, sits = TS.SPEAKIT || [];
    const total = sits.reduce((a, s) => a + s.phrases.length, 0);
    const mast = sits.reduce((a, s) => a + s.phrases.filter((p, i) => mastered(key(s.id, i))).length, 0);
    const h = new Date().getHours();
    return `<div class="stack"><div><h1>${h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'}${S.profile.name ? ', ' + esc(S.profile.name) : ''}</h1>
      <p class="muted small">${TS.doneToday() ? 'You practised today — streak safe 🔥' : 'Say a few phrases today to keep your streak'}</p></div>
      <div class="card hero"><div class="small" style="opacity:.85;font-weight:800">SPEAK IT</div><h2 style="margin-top:4px">Hear it. Say it. Get it checked.</h2>
        <p class="small" style="opacity:.9;margin-top:6px">Your phone listens and shows which words it understood — green means clear, red means try again.</p>
        <div class="row" style="margin-top:12px"><div class="grow"><div class="bar thin" style="background:rgba(255,255,255,.25)"><i style="width:${Math.round(100 * mast / Math.max(1, total))}%;background:#fff"></i></div></div><b class="small">${mast}/${total} mastered</b></div>
        <p class="tiny" style="opacity:.8;margin-top:6px">A phrase is mastered when you say it clearly on 3 different days.</p></div>
      ${TS.SR.supported() ? '' : '<div class="honest" style="color:var(--bad)">Speech checking needs <b>Google Chrome</b> with internet. Here you can still listen, record yourself and compare.</div>'}
      ${(TS.SPEAKIT_CATS || [{ id: null, title: '' }]).map(c => { const list = c.id ? sits.filter(s => s.cat === c.id) : sits; return list.length ? `<div class="section-title">${esc(c.title)}</div>` + list.map(s => { const n = s.phrases.filter((p, i) => mastered(key(s.id, i))).length; return `<div class="lesson-row" data-sit="${s.id}"><div class="num" style="background:var(--speak);font-size:20px">${s.icon}</div><div class="grow"><b>${esc(s.title)}</b><div class="small muted">${esc(s.intro)}</div>
        <div class="bar thin" style="margin-top:6px"><i style="width:${Math.round(100 * n / s.phrases.length)}%;background:var(--speak)"></i></div></div>${S.speakit.done[s.id] ? '<span class="done-mark">✓</span>' : ''}</div>`; }).join('') : ''; }).join('')}
      <div class="section-title">More practice</div>
      <div class="grid2"><div class="tile tap" data-act="phrases"><b>💬 Phrasebook</b><div class="small muted">Openers, fillers, closers</div></div><div class="tile tap" data-tab-go="speak"><b>🎙 Studio</b><div class="small muted">Record yourself</div></div></div></div>`;
  };
  SI.wire = function (root, rerender) { root.querySelectorAll('[data-sit]').forEach(b => b.onclick = () => SI.open(b.dataset.sit, rerender)); };

  /* one sequence of screens per situation */
  SI.open = function (id, onClose, opts = {}) {
    const sit = (TS.SPEAKIT || []).find(s => s.id === id); if (!sit) return;
    const ui = TS.Coach.shell(sit.icon + ' ' + sit.title, onClose), body = ui.body, foot = ui.foot;
    let mode = TS.SR.supported() ? 'check' : 'fallback';
    const steps = [];
    if (!opts.convoOnly) {
      sit.phrases.forEach((ph, i) => { (ph.build || []).forEach(b => steps.push({ k: 'build', text: b, full: ph.p })); steps.push({ k: 'phrase', ph, i }); });
      sit.tasks.forEach(t => steps.push({ k: 'task', t }));
    }
    steps.push({ k: 'convo', hidden: !!opts.convoOnly });
    let idx = 0;
    const next = () => { idx++; ui.progress(Math.round(100 * idx / steps.length)); run(); };
    const run = () => { const st = steps[idx]; if (!st) return finish(); ({ build: sayScreen, phrase: sayScreen, task: taskScreen, convo: convoScreen })[st.k](st); };
    const hear = (t, rate) => { if (!TS.TTS.speak(t, rate)) TS.toast('No voice on this phone — read it aloud yourself.'); };
    const switchToFallback = (why) => { mode = 'fallback'; TS.toast(why); };

    /* --- hear → say → checked --- */
    function sayScreen(st) {
      const text = st.k === 'build' ? st.text : st.ph.p, ph = st.ph;
      let tries = 0;
      body.innerHTML = `<div class="q-label">${st.k === 'build' ? 'Build it up' : 'Phrase ' + (st.i + 1) + ' of ' + sit.phrases.length}${ph && ph.fancy ? ' · <span style="color:var(--warn)">✨ fancy</span>' : ''}${ph && ph.idiom ? ' · <span style="color:var(--think)">🗝️ idiom</span>' : ''}</div>
        <div class="learn-card center" data-target="${esc(text)}"><p data-words style="font-size:24px;font-weight:850;line-height:1.35">${esc(text)}</p>
        ${st.k === 'build' ? `<p class="small muted" style="margin-top:8px">Part of: “${esc(st.full)}”</p>` : `<p class="small muted" style="margin-top:8px">${esc(ph.note)}</p>`}
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn sm ghost" data-hear>🔊 Hear</button><button class="btn sm ghost" data-slow>🐢 Slow</button></div></div>
        <div class="center" style="margin-top:18px">${micBtn()}<p class="small muted" data-msg style="margin-top:10px;min-height:40px">Listen, then tap the mic and say it.</p></div>`;
      foot.innerHTML = '<button class="btn" data-next disabled>Next</button>';
      body.querySelector('[data-hear]').onclick = () => hear(text, 0.9); body.querySelector('[data-slow]').onclick = () => hear(text, 0.65);
      foot.querySelector('[data-next]').onclick = next;
      setTimeout(() => hear(text, 0.9), 300);
      wireMic(async (setMsg) => {
        const alts = await TS.SR.listen(); tries++;
        const r = TS.Match.score(text, alts);
        body.querySelector('[data-words]').innerHTML = r.words.map(w => `<span class="${w.ok ? 'w-ok' : 'w-bad'}" style="color:${w.ok ? 'var(--good)' : 'var(--bad)'}">${esc(w.w)}</span>`).join(' ');
        const okN = r.words.filter(w => w.ok).length;
        if (r.pass) { setMsg(`✓ Clear! The phone understood ${okN === r.words.length ? 'every word' : okN + ' of ' + r.words.length + ' words'}.`, 'good'); if (st.k === 'phrase') recordPass(key(sit.id, st.i)); unlock(); }
        else { setMsg(`It understood ${okN} of ${r.words.length} words. Listen again and try the red ones.${tries >= 3 ? ' You can move on — this phrase will come back.' : ''}`, 'bad'); if (tries >= 3) unlock(); }
      }, () => fallbackRecord(text));
    }
    /* --- say it your way --- */
    function taskScreen(st) {
      const t = st.t; let tries = 0;
      body.innerHTML = `<div class="q-label">Say it your way</div><div class="learn-card" data-target="${esc(t.answers[0].text)}"><p style="font-size:20px;font-weight:800">${esc(t.task)}</p>
        <p class="small muted" style="margin-top:8px">Use your own words. Any natural way is fine.</p><div data-hint style="display:none" class="example">${esc(t.answers[0].text)}</div></div>
        <div class="center" style="margin-top:18px">${micBtn()}<p class="small muted" data-msg style="margin-top:10px;min-height:40px">Tap the mic and say it.</p></div>`;
      foot.innerHTML = '<div class="row"><button class="btn ghost" data-showhint>Hint</button><button class="btn" data-next disabled>Next</button></div>';
      foot.querySelector('[data-next]').onclick = next;
      foot.querySelector('[data-showhint]').onclick = () => { body.querySelector('[data-hint]').style.display = 'block'; hear(t.answers[0].text, 0.9); };
      wireMic(async (setMsg) => {
        const alts = await TS.SR.listen(); tries++;
        const r = TS.Match.task(t, alts);
        if (r.pass) { setMsg(`✓ Understood: “${r.heard}”. A natural way: “${r.answer.text}”`, 'good'); hear(r.answer.text, 0.9); unlock(); }
        else { setMsg(`I heard: “${alts[0] || ''}”. Try again — or tap Hint.${tries >= 3 ? ' You can move on.' : ''}`, 'bad'); if (tries >= 3) unlock(); }
      }, () => fallbackRecord(t.answers[0].text));
    }
    /* --- conversation karaoke --- */
    function convoScreen(st) {
      const lines = sit.convo; let li = 0;
      body.innerHTML = `<div class="q-label">Conversation${st.hidden ? ' · no script this time' : ''}</div><p class="small muted" style="margin-bottom:10px">The phone plays the other person. Say your lines when it's your turn.</p><div class="chat" data-chat></div><div data-turn style="margin-top:14px"></div>`;
      foot.innerHTML = '';
      const chat = body.querySelector('[data-chat]'), turn = body.querySelector('[data-turn]');
      const bubble = (who, text) => { const b = document.createElement('div'); b.className = 'bubble ' + who; b.textContent = text; chat.appendChild(b); ui.o.scrollTop = ui.o.scrollHeight; };
      const go = () => {
        const l = lines[li]; if (!l) { foot.innerHTML = '<button class="btn" data-next>Finish</button>'; foot.querySelector('[data-next]').onclick = next; turn.innerHTML = '<p class="small muted center">Conversation complete 🎉</p>'; return; }
        if (l.who === 'them') { bubble('them', l.text); TS.TTS.speak(l.text, 0.95, () => {}); li++; setTimeout(go, Math.min(2600, 700 + l.text.length * 45)); return; }
        let tries = 0;
        turn.innerHTML = `<div class="card center" data-target="${esc(l.text)}"><div class="tiny faint" style="font-weight:800">YOUR TURN</div>
          <p data-line style="font-size:19px;font-weight:800;margin-top:6px">${st.hidden ? '<span class="muted" style="font-weight:600">What would you say?</span>' : esc(l.text)}</p>
          <div style="margin-top:10px">${micBtn()}</div><p class="small muted" data-msg style="margin-top:8px;min-height:36px"></p>${st.hidden ? '<button class="linkbtn small" data-peek>Show my line</button>' : ''}</div>`;
        const pk = turn.querySelector('[data-peek]'); if (pk) pk.onclick = () => { turn.querySelector('[data-line]').textContent = l.text; };
        wireMic(async (setMsg) => {
          const alts = await TS.SR.listen(); tries++;
          const r = TS.Match.score(l.text, alts), ok = r.ratio >= (st.hidden ? 0.6 : 0.85);
          if (ok || tries >= 3) { if (!ok) setMsg('Let\'s keep going — here\'s the line.', 'bad'); bubble('me', ok ? (r.heard || l.text) : l.text); li++; turn.innerHTML = ''; setTimeout(go, 500); }
          else setMsg(`Understood ${r.words.filter(w => w.ok).length} of ${r.words.length} words — try again.`, 'bad');
        }, () => fallbackRecord(l.text, () => { bubble('me', l.text); li++; turn.innerHTML = ''; setTimeout(go, 300); }), turn);
      };
      go();
    }
    /* --- shared mic logic --- */
    function micBtn() { return mode === 'check' ? '<button class="mic" data-mic aria-label="Speak"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg></button>' : '<button class="mic" data-mic data-fallback aria-label="Record">⏺</button>'; }
    function unlock() { const n = foot.querySelector('[data-next]'); if (n) n.disabled = false; }
    function wireMic(onCheck, onFallback, root) {
      root = root || body;
      const btn = root.querySelector('[data-mic]'), msg = root.querySelector('[data-msg]');
      const setMsg = (t, kind) => { msg.textContent = t; msg.style.color = kind === 'good' ? 'var(--good-dark)' : kind === 'bad' ? 'var(--bad)' : ''; };
      if (mode !== 'check') { btn.onclick = onFallback; return; }
      btn.onclick = async () => {
        if (btn.classList.contains('on')) return;
        TS.TTS.stop(); btn.classList.add('on'); setMsg('Listening… speak now');
        try { await onCheck(setMsg); }
        catch (e) {
          const c = e && e.code;
          if (c === 'busy') { /* already listening */ }
          else if (c === 'no-speech') setMsg('Didn\'t catch that — tap the mic and try again.', 'bad');
          else if (c === 'network' || c === 'not-allowed' || c === 'unsupported' || c === 'failed') {
            switchToFallback(c === 'network' ? 'No internet for speech checking — switching to record-and-compare.' : c === 'not-allowed' ? 'Microphone not allowed for checking — you can still record and compare.' : 'Speech checking isn\'t available — switching to record-and-compare.');
            const swap = document.createElement('div'); swap.innerHTML = micBtn(); btn.replaceWith(swap.firstChild);
            setMsg(c === 'network' ? 'Internet needed for checking. For now: record yourself and compare with the phone\'s voice.' : 'Record yourself and compare with the phone\'s voice.');
            wireMic(onCheck, onFallback, root); unlock();
          } else setMsg('Something went wrong — try again.', 'bad');
        } finally { btn.classList.remove('on'); }
      };
    }
    /* record-and-compare when checking isn't possible */
    async function fallbackRecord(text, after) {
      const msg = (body.querySelector('[data-msg]') || {});
      if (!TS.Speak.Rec.supported()) { unlock(); after && after(); return; }
      if (TS.Speak.Rec.active) { const res = await TS.Speak.Rec.stop(); const u = URL.createObjectURL(res.blob);
        msg.innerHTML = `<div class="row" style="justify-content:center"><button class="btn sm ghost" data-model>🔊 Model</button><button class="btn sm ghost" data-mine>▶ Mine</button></div>`;
        msg.querySelector('[data-model]').onclick = () => hear(text, 0.9); msg.querySelector('[data-mine]').onclick = () => new Audio(u).play().catch(() => {});
        unlock(); after && after(); return; }
      try { await TS.Speak.Rec.start(); msg.textContent = 'Recording… tap again to stop.'; } catch (e) { msg.textContent = 'Microphone not available — say it aloud, then tap Next.'; unlock(); after && after(); }
    }
    function finish() {
      if (!opts.convoOnly) { TS.S.speakit.done[sit.id] = TS.today(); TS.addXP(10); }
      TS.checkBadges(); TS.save(); ui.clean(); TS.confetti();
      const n = sit.phrases.filter((p, i) => mastered(key(sit.id, i))).length;
      body.innerHTML = `<div class="center" style="padding-top:30px">${TS.MASCOT()}<h1 style="margin-top:10px">${esc(sit.title)} — done!</h1>
        <p class="muted" style="margin-top:6px">${n}/${sit.phrases.length} phrases mastered. Come back tomorrow — each clear day counts towards mastery.</p></div>`;
      foot.innerHTML = '<div class="row"><button class="btn ghost" data-again>Conversation without script</button><button class="btn good" data-done>Done</button></div>';
      foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
      foot.querySelector('[data-again]').onclick = () => { TS.Runner.close(); SI.open(id, onClose, { convoOnly: true }); };
    }
    run();
  };
})();
