/* THINK & SPEAK — learning engine: lesson runner and all exercise types */
(function () {
  'use strict';
  const { esc, shuffle, pick, wordCount } = TS;
  const GRADED = ['mcq', 'listen', 'order', 'match', 'spot', 'scenario'];
  const PRAISE = ['Nice!', 'Exactly!', 'Great thinking!', 'Spot on!', 'Well done!', 'Correct!'];
  const OOPS = ['Not quite.', 'Almost — look again.', 'Good try.', 'Not this time.'];
  const FILLERS = ['um', 'umm', 'uh', 'er', 'like', 'you know', 'basically', 'actually', 'i mean', 'sort of', 'kind of', 'literally'];
  const TRANSITIONS = ['however', 'therefore', 'in addition', 'for example', 'for instance', 'as a result', 'because', 'so overall', 'first', 'second', 'finally', 'on the other hand', 'although', 'which means'];

  let R = null; // current run

  /* ===== overlay shell ===== */
  function overlay() {
    let o = document.getElementById('overlay');
    if (!o) { o = document.createElement('div'); o.id = 'overlay'; o.className = 'overlay'; document.body.appendChild(o); }
    o.innerHTML = '<div class="overlay-inner"><div class="run-top"></div><div class="run-body"></div><div class="run-foot"></div></div>';
    document.body.style.overflow = 'hidden';
    return { o, top: o.querySelector('.run-top'), body: o.querySelector('.run-body'), foot: o.querySelector('.run-foot') };
  }
  function closeOverlay() {
    const o = document.getElementById('overlay'); if (o) o.remove();
    document.body.style.overflow = ''; TS.TTS.stop(); TS.Timer.stop();
    if (TS.Speak) TS.Speak.cleanup();
  }

  /* ===== public: open a lesson-like run =====
     run = { id, kind: 'lesson'|'practice'|'checkpoint'|'warm'|'mistakes', title, pillar, learn, example, takeaway, words, exercises } */
  function open(run, onDone) {
    const steps = [];
    if (run.kind === 'lesson') {
      steps.push({ k: 'intro' });
      (run.learn || []).forEach(c => steps.push({ k: 'learn', c }));
      if (run.example) steps.push({ k: 'example' });
      (run.words || []).forEach(w => steps.push({ k: 'word', w }));
    }
    run.exercises.forEach((ex, i) => steps.push({ k: 'ex', ex, ref: ex._ref || { lid: run.id, i } }));
    R = { run, steps, i: 0, graded: 0, correct: 0, wrong: [], retried: false, written: 0, spoken: 0, started: Date.now(), onDone, firstSeen: new Set() };
    TS.Timer.start();
    R.ui = overlay();
    render();
  }

  function progress() { return Math.round(100 * R.i / R.steps.length); }
  function renderTop() {
    R.ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="bar grow"><i style="width:${progress()}%"></i></div>`;
    R.ui.top.querySelector('[data-x]').onclick = () => {
      if (R.i === 0) return closeOverlay(); TS.ask('Leave now? Progress in this lesson will be lost.', 'Leave', true).then(y => { if (y) closeOverlay(); });
    };
  }

  function render() {
    renderTop();
    const st = R.steps[R.i], body = R.ui.body, foot = R.ui.foot;
    body.innerHTML = ''; foot.innerHTML = '';
    R.ui.o.scrollTop = 0;
    if (!st) return finish();
    const P = TS.PILLARS[R.run.pillar] || { color: 'var(--brand)', name: '' };
    if (st.k === 'intro') {
      const l = R.run;
      body.innerHTML = `<div class="center" style="padding-top:16px">${TS.MASCOT()}
        <div class="tag" style="background:${P.color};color:#fff;margin-top:12px">${esc(P.name)}</div> <span class="tag lvl">${esc(l.level || '')}</span>
        <h1 style="margin:12px 0 10px">${esc(l.title)}</h1><p class="muted" style="font-size:17px">${esc(l.objective || '')}</p>
        <p class="small faint" style="margin-top:14px">${(l.learn || []).length} short ideas · ${l.exercises.length} activities · about ${Math.max(5, Math.round(l.exercises.length * 1.5 + 2))} min</p></div>`;
      foot.innerHTML = `<button class="btn" data-next>Start</button>`;
    } else if (st.k === 'learn') {
      body.innerHTML = `<div class="q-label" style="color:${P.color}">Learn</div><div class="learn-card"><h2>${esc(st.c.h)}</h2><p class="pre">${esc(st.c.t)}</p></div>`;
      foot.innerHTML = `<button class="btn" data-next>Got it</button>`;
    } else if (st.k === 'example') {
      body.innerHTML = `<div class="q-label" style="color:${P.color}">Example</div><div class="learn-card"><h2>${esc(R.run.example.title)}</h2><div class="example pre">${esc(R.run.example.body)}</div>
        ${R.run.takeaway ? `<p style="margin-top:16px"><b>Remember:</b> ${esc(R.run.takeaway)}</p>` : ''}</div>`;
      foot.innerHTML = `<button class="btn" data-next>Let's practise</button>`;
    } else if (st.k === 'word') {
      const W = TS.WORDS[TS.wkey(st.w)] || {};
      body.innerHTML = `<div class="q-label" style="color:${P.color}">New word</div><div class="learn-card">
        <div class="row between"><h1>${esc(st.w)}</h1><button class="iconbtn" data-say aria-label="Hear it">🔊</button></div>
        <p class="faint small">${esc(W.pos || '')}</p>
        <p style="margin-top:12px"><b>Meaning:</b> ${esc(W.meaning)}</p>
        <p style="margin-top:6px"><b>In simple words:</b> ${esc(W.simple)}</p>
        <div class="example" style="margin-top:12px">${esc(W.ex)}</div>
        <p class="small muted" style="margin-top:12px"><b>Real-life use:</b> ${esc(W.usage)}</p></div>`;
      body.querySelector('[data-say]').onclick = () => TS.TTS.speak(st.w + '. ' + (W.ex || ''), 0.9);
      foot.innerHTML = `<button class="btn" data-next>Next</button>`;
    } else if (st.k === 'ex') {
      renderExercise(st, body, foot);
      return;
    }
    const nb = foot.querySelector('[data-next]'); if (nb) nb.onclick = next;
  }
  function next() { R.i++; render(); }

  /* ===== feedback ===== */
  function feedback(kind, title, html, extraBtn) {
    const foot = R.ui.foot;
    foot.innerHTML = `<div class="feedback ${kind}"><h3>${esc(title)}</h3>${html ? `<p>${html}</p>` : ''}<button class="btn ${kind === 'bad' ? 'bad' : kind === 'good' ? 'good' : ''}" data-cont>Continue</button>${extraBtn || ''}</div>`;
    foot.querySelector('[data-cont]').onclick = next;
    if (navigator.vibrate) try { navigator.vibrate(kind === 'bad' ? [30, 40, 30] : 15); } catch (e) {}
  }
  function graded(st, ok, whyHtml) {
    const first = !R.firstSeen.has(st.ref.lid + ':' + st.ref.i);
    R.firstSeen.add(st.ref.lid + ':' + st.ref.i);
    if (first) {
      R.graded++; if (ok) R.correct++;
      TS.recordAnswer(st.ex._pillar || R.run.pillar, ok);
      if (st.ex._word) TS.gradeWord(st.ex._word, ok);
      if (!ok) { R.wrong.push(st); if (R.run.kind !== 'checkpoint' && R.run.kind !== 'warm' && !['word', 'warm', 'sit'].includes(st.ref.lid)) TS.addMistake(st.ref); }
    }
    if (ok && (R.run.kind === 'mistakes' || !first)) TS.clearMistake(st.ref);
    TS.save();
    feedback(ok ? 'good' : 'bad', ok ? pick(PRAISE) : pick(OOPS), whyHtml);
  }

  /* ===== exercises ===== */
  function header(ex, label) {
    return `<div class="q-label">${esc(label)}</div><div class="q-text">${esc(ex.q)}</div>${ex.context ? `<div class="context">${esc(ex.context)}</div>` : ''}`;
  }
  function checkBtn(foot, label = 'Check') { foot.innerHTML = `<button class="btn" data-check disabled>${label}</button>`; return foot.querySelector('[data-check]'); }

  function renderExercise(st, body, foot) {
    const ex = st.ex;
    const T = { mcq: exMCQ, listen: exListen, order: exOrder, match: exMatch, spot: exSpot, write: exWrite, speak: exSpeak, scenario: exScenario, flash: exFlash }[ex.type];
    if (!T) { body.innerHTML = '<p>Unknown exercise.</p>'; foot.innerHTML = '<button class="btn" data-n>Skip</button>'; foot.querySelector('[data-n]').onclick = next; return; }
    T(st, body, foot);
  }

  function optionList(body, options, onSel) {
    const wrap = document.createElement('div');
    options.forEach((o, i) => { const b = document.createElement('button'); b.className = 'opt'; b.textContent = o; b.onclick = () => { wrap.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); onSel(i); }; wrap.appendChild(b); });
    body.appendChild(wrap); return wrap;
  }
  function exMCQ(st, body, foot) {
    const ex = st.ex; body.innerHTML = header(ex, 'Choose the best answer');
    const order = shuffle(ex.options.map((o, i) => i)); let sel = -1;
    const btn = checkBtn(foot);
    const wrap = optionList(body, order.map(i => ex.options[i]), k => { sel = order[k]; btn.disabled = false; });
    btn.onclick = () => {
      const ok = sel === ex.answer;
      wrap.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (order[k] === ex.answer) b.classList.add('right'); else if (order[k] === sel) b.classList.add('wrong'); });
      graded(st, ok, esc(ex.why) + (ok ? '' : `<br><b>Answer:</b> ${esc(ex.options[ex.answer])}`));
    };
  }
  /* flip card, self-graded (patterns, error fixes, my notebook) */
  function exFlash(st, body, foot) {
    const ex = st.ex;
    body.innerHTML = `<div class="q-label">${esc(ex.label || 'Recall')}</div><div class="q-text">${esc(ex.q)}</div>
      <div class="learn-card center"><p style="font-size:20px;font-weight:800">${esc(ex.front)}</p><div data-back style="display:none;margin-top:14px">
      <div class="divider"></div><p style="font-size:19px;font-weight:800;color:var(--good-dark)">${esc(ex.back)}</p>${ex.note ? `<p class="small muted" style="margin-top:8px">${esc(ex.note)}</p>` : ''}
      <button class="btn sm ghost" data-say style="margin-top:10px">🔊 Hear it</button></div></div>
      <p class="small faint center" style="margin-top:10px">Say your answer aloud first, then check.</p>`;
    foot.innerHTML = `<button class="btn" data-show>Show answer</button>`;
    foot.querySelector('[data-show]').onclick = () => {
      body.querySelector('[data-back]').style.display = 'block';
      body.querySelector('[data-say]').onclick = () => TS.TTS.speak(String(ex.back).replace(/[✓✗]/g, ''), 0.9);
      foot.innerHTML = `<div class="row"><button class="btn bad" data-no>Not yet</button><button class="btn good" data-yes>I knew it</button></div>`;
      const fin = ok => { const first = !R.firstSeen.has(st.ref.lid + ':' + st.ref.i); R.firstSeen.add(st.ref.lid + ':' + st.ref.i);
        if (first) { R.graded++; if (ok) R.correct++; if (ex._word) TS.gradeWord(ex._word, ok); TS.save(); } next(); };
      foot.querySelector('[data-no]').onclick = () => fin(false); foot.querySelector('[data-yes]').onclick = () => fin(true);
    };
  }
  function exListen(st, body, foot) {
    const ex = st.ex;
    body.innerHTML = `<div class="q-label">Listen and answer</div>
      <div class="row" style="margin-bottom:16px"><button class="btn sm" data-play>🔊 Play</button><button class="btn sm ghost" data-slow>🐢 Slow</button><button class="linkbtn small" data-show>Show text</button></div>
      <div class="context" data-text style="display:none">${esc(ex.say)}</div><div class="q-text">${esc(ex.q)}</div>`;
    const showText = () => { body.querySelector('[data-text]').style.display = 'block'; };
    const play = (r) => { const ok = TS.TTS.speak(ex.say, r, (fine) => { if (!fine) { showText(); } }); if (!ok) { showText(); TS.toast('No offline voice found on this device — read the text instead.'); } };
    body.querySelector('[data-play]').onclick = () => play(0.95);
    body.querySelector('[data-slow]').onclick = () => play(0.7);
    body.querySelector('[data-show]').onclick = showText;
    if (!TS.TTS.ok) showText(); else setTimeout(() => play(0.95), 350);
    const order = shuffle(ex.options.map((o, i) => i)); let sel = -1;
    const btn = checkBtn(foot);
    const wrap = optionList(body, order.map(i => ex.options[i]), k => { sel = order[k]; btn.disabled = false; });
    btn.onclick = () => {
      const ok = sel === ex.answer; showText();
      wrap.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (order[k] === ex.answer) b.classList.add('right'); else if (order[k] === sel) b.classList.add('wrong'); });
      graded(st, ok, esc(ex.why));
    };
  }
  function exOrder(st, body, foot) {
    const ex = st.ex, ideas = ex.mode === 'ideas';
    let bank = shuffle(ex.items.map((t, i) => i));
    for (let k = 0; k < 6 && bank.every((v, i) => v === i); k++) bank = shuffle(bank);
    let ans = [];
    body.innerHTML = header(ex, ideas ? 'Put the ideas in order' : 'Build the sentence') + `<div class="answer-line ${ideas ? 'ideas' : ''}"></div><div class="wordbank ${ideas ? 'ideas' : ''}"></div>`;
    const line = body.querySelector('.answer-line'), wb = body.querySelector('.wordbank');
    const btn = checkBtn(foot);
    const draw = () => {
      line.innerHTML = ''; wb.innerHTML = '';
      ans.forEach((idx, pos) => { const c = document.createElement('button'); c.className = 'wchip'; c.innerHTML = (ideas ? `<span class="n">${pos + 1}</span>` : '') + esc(ex.items[idx]); c.onclick = () => { ans.splice(pos, 1); draw(); }; line.appendChild(c); });
      if (!ans.length) line.innerHTML = `<span class="faint small" style="align-self:center">${ideas ? 'Tap the ideas below in the right order' : 'Tap the words below'}</span>`;
      bank.forEach(idx => { const c = document.createElement('button'); c.className = 'wchip' + (ans.includes(idx) ? ' used' : ''); c.textContent = ex.items[idx]; c.onclick = () => { if (!ans.includes(idx)) { ans.push(idx); draw(); } }; wb.appendChild(c); });
      btn.disabled = ans.length !== ex.items.length;
    };
    draw();
    btn.onclick = () => {
      const ok = ans.every((idx, pos) => ex.items[idx] === ex.items[pos]);
      line.querySelectorAll('.wchip').forEach(c => c.disabled = true); wb.querySelectorAll('.wchip').forEach(c => c.disabled = true);
      const correct = ideas ? '<ol style="margin:6px 0 0;padding-left:20px">' + ex.items.map(t => `<li>${esc(t)}</li>`).join('') + '</ol>' : `<b>${esc(ex.items.join(' '))}</b>`;
      graded(st, ok, esc(ex.why) + (ok ? '' : `<br>Correct order: ${correct}`));
    };
  }
  function exMatch(st, body, foot) {
    const ex = st.ex, n = ex.pairs.length;
    const rights = shuffle(ex.pairs.map((p, i) => i));
    const asg = new Array(n).fill(-1); let active = 0;
    body.innerHTML = header(ex, 'Match the pairs') + `<div data-rows></div><div class="small faint" style="margin:6px 0 8px">Tap a box, then tap its match:</div><div class="wordbank" data-bank></div>`;
    const rowsEl = body.querySelector('[data-rows]'), bankEl = body.querySelector('[data-bank]');
    const btn = checkBtn(foot);
    const draw = () => {
      rowsEl.innerHTML = '';
      ex.pairs.forEach((p, i) => {
        const r = document.createElement('div'); r.className = 'match-row' + (i === active ? ' active' : '');
        r.innerHTML = `<div class="l">${esc(p[0])}</div><div class="slot ${asg[i] < 0 ? 'empty' : ''}">${asg[i] < 0 ? 'tap to choose…' : '→ ' + esc(ex.pairs[asg[i]][1])}</div>`;
        r.onclick = () => { if (asg[i] >= 0) asg[i] = -1; active = i; draw(); };
        rowsEl.appendChild(r);
      });
      bankEl.innerHTML = '';
      rights.forEach(ri => { const c = document.createElement('button'); c.className = 'wchip' + (asg.includes(ri) ? ' used' : ''); c.style.fontSize = '14.5px'; c.textContent = ex.pairs[ri][1];
        c.onclick = () => { if (active < 0) return; asg[active] = ri; const nx = asg.findIndex(v => v < 0); active = nx; draw(); }; bankEl.appendChild(c); });
      btn.disabled = asg.some(v => v < 0);
    };
    draw();
    btn.onclick = () => {
      let ok = true;
      rowsEl.querySelectorAll('.match-row').forEach((r, i) => { const good = asg[i] === i; if (!good) ok = false; r.classList.remove('active'); r.classList.add(good ? 'right' : 'wrong'); r.onclick = null; if (!good) r.querySelector('.slot').innerHTML += `<div style="color:var(--good-dark)">✓ ${esc(ex.pairs[i][1])}</div>`; });
      bankEl.innerHTML = '';
      graded(st, ok, esc(ex.why));
    };
  }
  function exSpot(st, body, foot) {
    const ex = st.ex, answers = [].concat(ex.answer); let sel = -1;
    body.innerHTML = header(ex, 'Find the mistake') + `<div class="wordbank" data-w></div>`;
    const w = body.querySelector('[data-w]'); const btn = checkBtn(foot);
    ex.words.forEach((t, i) => { const c = document.createElement('button'); c.className = 'wchip spot'; c.textContent = t; c.onclick = () => { w.querySelectorAll('.wchip').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = i; btn.disabled = false; }; w.appendChild(c); });
    btn.onclick = () => {
      const ok = answers.includes(sel);
      w.querySelectorAll('.wchip').forEach((c, i) => { c.disabled = true; if (answers.includes(i)) c.classList.add('right'); else if (i === sel) c.classList.add('wrong'); });
      graded(st, ok, `<b>Correct sentence:</b> ${esc(ex.fix)}<br>${esc(ex.why)}`);
    };
  }

  /* --- write (structured or free) with honest, simple checks + self-assessment --- */
  function textChecks(text, targets) {
    const lower = ' ' + text.toLowerCase().replace(/[^a-z' ]+/g, ' ') + ' ';
    const words = wordCount(text);
    const sentences = (text.match(/[^.!?\n]+[.!?]?/g) || []).filter(s => wordCount(s) > 0);
    const avg = sentences.length ? Math.round(words / sentences.length) : 0;
    const fillers = FILLERS.filter(f => lower.includes(' ' + f + ' '));
    const trans = TRANSITIONS.filter(f => lower.includes(' ' + f + ' '));
    const used = (targets || []).filter(t => lower.includes(' ' + t.toLowerCase().replace(/[^a-z' ]+/g, ' ').trim() + ' ') || lower.includes(' ' + t.toLowerCase().split(' ')[0]));
    return { words, sentences: sentences.length, avg, fillers, trans, used };
  }
  function exWrite(st, body, foot) {
    const ex = st.ex, fields = ex.fields;
    body.innerHTML = `<div class="q-label">${fields ? 'Structure your answer' : 'Write your answer'}</div><div class="q-text">${esc(ex.q)}</div><div class="context pre" style="color:var(--text)">${esc(ex.prompt)}</div>
      ${fields ? fields.map((f, i) => `<div class="field-label">${esc(f)}</div><textarea class="input" rows="2" data-f="${i}" placeholder="${esc(f)}…"></textarea>`).join('') : `<textarea class="input" rows="5" data-f="0" placeholder="Type here…"></textarea>`}
      <p class="small faint" style="margin-top:8px">Think first, then write. There is no single right answer — you'll compare with a model next.</p>`;
    foot.innerHTML = `<button class="btn" data-check disabled>Done — compare</button><button class="linkbtn small" data-skip style="width:100%;margin-top:6px">Skip this one</button>`;
    const tas = [...body.querySelectorAll('textarea')], btn = foot.querySelector('[data-check]');
    const getText = () => fields ? tas.map((t, i) => fields[i] + ': ' + t.value.trim()).join('\n') : tas[0].value.trim();
    const filled = () => tas.reduce((n, t) => n + wordCount(t.value), 0);
    tas.forEach(t => t.oninput = () => { btn.disabled = filled() < Math.max(3, Math.floor((ex.minWords || 8) * 0.4)) || (fields && tas.some(x => !x.value.trim())); });
    foot.querySelector('[data-skip]').onclick = next;
    btn.onclick = () => {
      const text = getText(), raw = tas.map(t => t.value).join(' ');
      const lessonWords = R.run.words || (TS.lessonById(st.ref.lid) || {}).words || [];
      const c = textChecks(raw, lessonWords);
      const notes = [];
      notes.push(`${c.words} words in ${c.sentences} sentence${c.sentences === 1 ? '' : 's'}`);
      if (c.avg > 25) notes.push('Some sentences are long (avg ' + c.avg + ' words) — try splitting them');
      if (c.fillers.length) notes.push('Filler words found: ' + c.fillers.join(', '));
      if (c.trans.length) notes.push('Linking words used: ' + c.trans.join(', '));
      if (lessonWords.length) notes.push(c.used.length ? 'Target words used: ' + c.used.join(', ') : 'None of this lesson\'s target words were detected');
      if (ex.minWords && c.words < ex.minWords) notes.push('A fuller answer would be at least ~' + ex.minWords + ' words');
      body.innerHTML = `<div class="q-label">Compare and self-check</div>
        <div class="card"><div class="small muted" style="font-weight:800">YOUR ANSWER</div><p class="pre" style="margin-top:6px">${esc(text)}</p></div>
        <div class="honest" style="margin-top:10px"><b>Quick checks</b> (simple text checks on your phone, not a grade):<br>• ${notes.map(esc).join('<br>• ')}</div>
        <div class="field-label">A strong model answer</div><div class="model">${esc(ex.model)}</div>
        <div class="field-label">Tick what your answer did</div><div data-checks>${ex.checks.map((k, i) => `<label class="check-item"><input type="checkbox" data-c="${i}"> <span>${esc(k)}</span></label>`).join('')}</div>
        <p class="small faint" style="margin-top:8px">Being honest with yourself here is what makes you improve.</p>`;
      R.ui.o.scrollTop = 0;
      foot.innerHTML = `<button class="btn good" data-cont>Continue</button>`;
      foot.querySelector('[data-cont]').onclick = () => {
        const ticked = body.querySelectorAll('[data-c]:checked').length;
        TS.S.writings.unshift({ lid: st.ref.lid, q: ex.q, prompt: ex.prompt, text, self: ticked + '/' + ex.checks.length, date: TS.today() });
        if (TS.S.writings.length > 80) TS.S.writings.pop();
        R.written++;
        if (fields || R.run.pillar === 'artic') TS.bumpWeek('structured', 1);
        TS.save(); next();
      };
    };
  }

  /* --- speak: uses the speaking engine --- */
  function exSpeak(st, body, foot) {
    const ex = st.ex;
    TS.Speak.inline(body, foot, {
      label: 'Speak', title: ex.q, prompt: ex.prompt, tips: ex.tips, seconds: TS.speakTarget(ex.seconds), mode: 'lesson', ref: st.ref.lid,
      onSaved: () => { R.spoken++; next(); }, onSkip: () => next()
    });
  }

  /* --- branching scenario --- */
  function scenarioPlayer(id, body, foot, onEnd) {
    const sc = TS.SCENARIOS[id]; let node = sc.start, score = 0, max = 0;
    body.innerHTML = `<div class="q-label">Conversation simulation</div><h2 style="margin-bottom:6px">${esc(sc.title)}</h2><p class="muted small" style="margin-bottom:14px">${esc(sc.intro)}</p><div class="chat" data-chat></div>`;
    const chat = body.querySelector('[data-chat]');
    const say = (txt) => { const b = document.createElement('div'); b.className = 'bubble them'; b.innerHTML = `<div class="who">${esc(sc.who)} · ${esc(sc.role)}</div>${esc(txt)}`; chat.appendChild(b); };
    const step = () => {
      const n = sc.nodes[node]; say(n.say);
      if (n.end) {
        const pct = max ? Math.round(100 * score / max) : 100;
        const rec = TS.S.scenarios[id] || {}; TS.S.scenarios[id] = { best: Math.max(rec.best || 0, pct), plays: (rec.plays || 0) + 1 }; TS.save();
        setTimeout(() => onEnd(pct), 400); return;
      }
      foot.innerHTML = '<div class="small faint" style="margin-bottom:8px">How do you respond?</div>';
      shuffle(n.choices).forEach(ch => {
        const b = document.createElement('button'); b.className = 'opt'; b.style.fontSize = '15px'; b.textContent = ch.t;
        b.onclick = () => {
          score += ch.s; max += 2;
          const me = document.createElement('div'); me.className = 'bubble me'; me.textContent = ch.t; chat.appendChild(me);
          const fb = document.createElement('div'); fb.className = 'bubble fb s' + ch.s; fb.innerHTML = `<b>${ch.s === 2 ? 'Strong' : ch.s === 1 ? 'Okay' : 'Weak'}:</b> ${esc(ch.fb)}`; chat.appendChild(fb);
          foot.innerHTML = '';
          node = ch.next; setTimeout(() => { step(); const o = document.getElementById('overlay'); if (o) o.scrollTop = o.scrollHeight; }, 650);
        };
        foot.appendChild(b);
      });
    };
    step();
  }
  function exScenario(st, body, foot) {
    scenarioPlayer(st.ex.id, body, foot, (pct) => {
      graded(st, pct >= 70, `You scored <b>${pct}%</b> in this conversation. ${pct >= 70 ? 'You kept it clear and respectful.' : 'Read the feedback above — try the stronger responses next time (Speak → Conversation simulations).'}`);
    });
  }
  function scenario(id, onDone) {
    TS.Timer.start(); const ui = overlay();
    ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="grow"></div>`;
    ui.top.querySelector('[data-x]').onclick = () => { closeOverlay(); onDone && onDone(); };
    scenarioPlayer(id, ui.body, ui.foot, (pct) => {
      const xp = TS.addXP(Math.round(pct / 10) + 3); TS.checkBadges(); TS.save();
      ui.foot.innerHTML = `<div class="feedback ${pct >= 70 ? 'good' : 'neutral'}"><h3>${pct}% — ${pct >= 85 ? 'Excellent communicator!' : pct >= 70 ? 'Well handled.' : 'Good practice.'}</h3><p>+${xp} XP. ${pct < 70 ? 'Try again and pick the responses that acknowledge, explain and suggest.' : ''}</p>
        <div class="row"><button class="btn ghost" data-again>Try again</button><button class="btn good" data-done>Done</button></div></div>`;
      ui.foot.querySelector('[data-again]').onclick = () => scenario(id, onDone);
      ui.foot.querySelector('[data-done]').onclick = () => { closeOverlay(); onDone && onDone(); };
    });
  }

  /* ===== retry wrong items once, then finish ===== */
  function finish() {
    if (!R.retried && R.wrong.length && R.run.kind !== 'checkpoint') {
      R.retried = true;
      const again = R.wrong.filter(s => s.ex.type !== 'scenario' && s.ex.type !== 'flash');
      if (again.length) {
        R.steps.push({ k: 'retry-intro' }, ...again.map(s => ({ k: 'ex', ex: s.ex, ref: s.ref })));
        renderTop(); const body = R.ui.body;
        body.innerHTML = `<div class="center" style="padding-top:40px">${TS.MASCOT()}<h2 style="margin-top:14px">Let's fix the tricky ones</h2><p class="muted" style="margin-top:8px">Mistakes are how you learn. Here ${again.length === 1 ? 'is the one' : 'are the ' + again.length} you missed — try again.</p></div>`;
        R.ui.foot.innerHTML = `<button class="btn" data-next>Try again</button>`;
        R.ui.foot.querySelector('[data-next]').onclick = () => { R.i++; render(); };
        return;
      }
    }
    const acc = R.graded ? Math.round(100 * R.correct / R.graded) : 100;
    const secs = Math.round((Date.now() - R.started) / 1000);
    const run = R.run; let xp = 0, extra = '';
    if (run.kind === 'lesson') {
      const prev = TS.S.lessons[run.id] || {};
      xp = 10 + Math.round(acc / 20) + R.spoken * 3 + R.written * 2;
      if (prev.done) xp = Math.round(xp / 2);
      TS.S.lessons[run.id] = { done: true, best: Math.max(prev.best || 0, acc), attempts: (prev.attempts || 0) + 1, last: TS.today() };
      const nw = TS.introduceWords(run.words);
      if (nw) extra = `<p class="small muted" style="margin-top:6px">${nw} new word${nw > 1 ? 's' : ''} added to your review deck.</p>`;
      TS.daily(); if (TS.S.daily) TS.S.daily.lesson = true;
    } else if (run.kind === 'checkpoint') {
      const pass = acc >= 70;
      if (pass) { if (!TS.S.checkpoints[run.section]) xp = 30; else xp = 5; TS.S.checkpoints[run.section] = true; }
      else xp = 3;
      extra = pass ? `<p style="margin-top:8px"><b>Checkpoint passed!</b> The next section is unlocked.</p>` : `<p style="margin-top:8px">You need 70% to pass. Review the section and try again — you're close.</p>`;
    } else if (run.kind === 'warm') {
      xp = 2 + R.correct; TS.daily(); TS.S.daily.warm = true;
    } else {
      xp = 5 + R.correct;
    }
    xp = TS.addXP(xp); TS.checkBadges(); TS.save();
    renderTop(); R.ui.top.querySelector('.bar i').style.width = '100%';
    if (acc >= 70) TS.confetti();
    R.ui.body.innerHTML = `<div class="center" style="padding-top:24px">${TS.MASCOT()}
      <h1 style="margin-top:10px">${run.kind === 'checkpoint' ? 'Checkpoint complete' : run.kind === 'lesson' ? 'Lesson complete!' : 'Practice complete!'}</h1>
      <div class="xp-pop">+${xp} XP</div>
      <div class="grid2" style="margin-top:14px"><div class="metric"><b>${R.graded ? acc + '%' : '—'}</b><span>ACCURACY (FIRST TRY)</span></div><div class="metric"><b>${TS.fmtTime(secs)}</b><span>TIME</span></div></div>
      ${extra}${run.takeaway ? `<div class="card" style="margin-top:16px;text-align:left"><div class="small muted" style="font-weight:800">KEY TAKEAWAY</div><p style="margin-top:4px;font-weight:700">${esc(run.takeaway)}</p></div>` : ''}
      ${R.spoken || R.written ? `<p class="small faint" style="margin-top:10px">Spoken answers: ${R.spoken} · Written answers: ${R.written}</p>` : ''}</div>`;
    R.ui.foot.innerHTML = `<button class="btn good" data-done>Continue</button>`;
    R.ui.foot.querySelector('[data-done]').onclick = () => { const cb = R.onDone; closeOverlay(); cb && cb({ acc, xp }); };
  }

  /* ===== builders for practice sessions ===== */
  const autoTypes = ['mcq', 'order', 'match', 'spot', 'listen'];
  function poolFrom(lessons) {
    const pool = [];
    lessons.forEach(l => l.exercises.forEach((ex, i) => { if (autoTypes.includes(ex.type)) pool.push(Object.assign({}, ex, { _ref: { lid: l.id, i }, _pillar: l.pillar })); }));
    return pool;
  }
  function practice(kind, opts = {}) {
    let ex = [], title = 'Practice', pillar = opts.pillar || null;
    if (kind === 'mistakes') {
      ex = TS.S.mistakes.map(m => { const l = TS.lessonById(m.lid); const e = l && l.exercises[m.i]; return e && autoTypes.includes(e.type) ? Object.assign({}, e, { _ref: m, _pillar: l.pillar }) : null; }).filter(Boolean).slice(0, 10);
      title = 'Fix my mistakes';
    } else if (kind === 'weak') {
      const done = TS.LESSONS.filter(l => l.pillar === pillar && TS.isDone(l.id));
      ex = shuffle(poolFrom(done)).slice(0, 8); title = TS.PILLARS[pillar].name + ' workout';
    } else if (kind === 'quiz') {
      ex = shuffle(poolFrom(TS.LESSONS.filter(l => TS.isDone(l.id)))).slice(0, 8); title = 'Quick quiz';
    } else if (kind === 'checkpoint') {
      ex = shuffle(poolFrom(TS.sectionLessons(opts.section))).slice(0, 10); title = 'Checkpoint ' + opts.section;
    } else if (kind === 'words') {
      ex = shuffle(TS.dueWords()).slice(0, 15).map(cardQ); title = 'Review deck';
      if (!ex.length) { TS.toast('Nothing due today. Cards come back on their review day.'); return; }
    } else if (kind === 'situations') {
      ex = shuffle(TS.SITUATIONS).slice(0, 6).map((x, i) => situationQ(x, i)); title = 'Which phrase fits?'; pillar = 'speak';
      TS.S.drills = (TS.S.drills || 0) + 1;
    } else if (kind === 'patterns') {
      const fresh = TS.PATTERNS.filter(p => !TS.S.srs['pt:' + p.id]).slice(0, 5);
      if (!fresh.length) { TS.toast('You have added every pattern and fix. Review them in your deck.'); return; }
      fresh.forEach(p => TS.addCard('pt:' + p.id, p.front));
      ex = fresh.map(p => cardQ('pt:' + p.id)); title = 'New patterns & fixes'; pillar = 'speak';
    } else if (kind === 'errors') {
      ex = shuffle(TS.S.errors).slice(0, 12).map(e => cardQ('er:' + e.id)).filter(Boolean); title = 'My error notebook'; pillar = 'speak';
      if (!ex.length) { TS.toast('Your notebook is empty. Add a mistake first.'); return; }
    } else if (kind === 'warm') {
      const due = TS.dueWords().slice(0, 1);
      ex = shuffle(TS.WARMUPS).slice(0, due.length ? 2 : 3).map((e, i) => Object.assign({}, e, { _ref: { lid: 'warm', i: TS.WARMUPS.indexOf(e) }, _pillar: 'think' }));
      due.forEach(k => { const c = cardQ(k); if (c) ex.push(c); });
      title = 'Mental warm-up';
    }
    if (!ex.length) { TS.toast(kind === 'mistakes' ? 'No mistakes to fix — nice work!' : 'Finish a few lessons first to unlock this.'); return; }
    open({ id: kind, kind: kind === 'checkpoint' ? 'checkpoint' : kind === 'warm' ? 'warm' : kind === 'mistakes' ? 'mistakes' : 'practice', section: opts.section, title, pillar: pillar || 'think', exercises: ex }, opts.onDone);
  }
  /* Review-deck question for any card type */
  function cardQ(k) {
    const ref = { lid: 'word', i: k };
    if (k.startsWith('ph:')) {
      const [, cid, idx] = k.split(':'); const cat = TS.PHRASEBOOK.find(c => c.id === cid); if (!cat) return null;
      const right = cat.phrases[+idx].p;
      const others = shuffle(TS.PHRASEBOOK.filter(c => c.id !== cid && c.kind !== cat.kind)).slice(0, 3).map(c => pick(c.phrases).p);
      const options = shuffle([right, ...others]);
      return { type: 'mcq', q: `Situation: ${cat.when}. Which phrase fits?`, options, answer: options.indexOf(right), why: `"${right}" — ${cat.phrases[+idx].u}. Say it aloud twice.`, _ref: ref, _pillar: 'speak', _word: k };
    }
    if (k.startsWith('pt:')) {
      const p = TS.PATTERNS.find(x => 'pt:' + x.id === k); if (!p) return null;
      return p.kind === 'fix'
        ? { type: 'flash', label: 'Fix the sentence', q: 'Say the correct version aloud.', front: p.front, back: p.back, note: p.note, _ref: ref, _pillar: 'speak', _word: k }
        : { type: 'flash', label: 'Sentence pattern', q: 'Make your own sentence with this pattern, aloud.', front: p.front, back: 'Example: ' + p.back, note: p.note, _ref: ref, _pillar: 'speak', _word: k };
    }
    if (k.startsWith('st:')) {
      const x = (TS.S.coach && TS.S.coach.phrases[k]) || { phrase: (TS.S.srs[k] || {}).shown || '', meaning: '' };
      return { type: 'flash', label: 'Phrase you stole', q: 'Say the phrase that means this, then use it in a sentence.', front: x.meaning || '(meaning not saved)', back: x.phrase, note: 'From your coach feedback.', _ref: ref, _pillar: 'speak', _word: k };
    }
    if (k.startsWith('er:')) {
      const e = TS.S.errors.find(x => 'er:' + x.id === k); if (!e) return null;
      return { type: 'flash', label: 'My mistake · ' + e.cat, q: 'How should this be said?', front: '✗ ' + e.wrong, back: '✓ ' + e.right, note: e.note, _ref: ref, _pillar: 'speak', _word: k };
    }
    return wordMCQ(k);
  }
  function situationQ(x, i) {
    const cat = TS.PHRASEBOOK.find(c => c.id === x.cat);
    const right = pick(cat.phrases).p;
    const others = shuffle(TS.PHRASEBOOK.filter(c => c.id !== x.cat && c.kind !== cat.kind)).slice(0, 3).map(c => pick(c.phrases).p);
    const options = shuffle([right, ...others]);
    return { type: 'mcq', q: x.s, options, answer: options.indexOf(right), why: `This is a "${cat.title.toLowerCase()}" moment. ${cat.tip}`, _ref: { lid: 'sit', i }, _pillar: 'speak' };
  }
  /* Word review question for spaced repetition */
  function wordMCQ(k) {
    const W = TS.WORDS[k] || {}; const shown = (TS.S.srs[k] && TS.S.srs[k].shown) || k;
    const others = shuffle(Object.keys(TS.WORDS).filter(x => x !== k)).slice(0, 3).map(x => TS.WORDS[x].meaning);
    const options = shuffle([W.meaning, ...others]);
    return { type: 'mcq', q: `What does "${shown}" mean?`, options, answer: options.indexOf(W.meaning), why: `${W.simple} Example: ${W.ex}`, _ref: { lid: 'word', i: k }, _pillar: 'words', _word: k };
  }

  Object.assign(TS, { Runner: { open, close: closeOverlay, practice, scenario, wordMCQ, cardQ, overlay, textChecks, FILLERS } });
})();
