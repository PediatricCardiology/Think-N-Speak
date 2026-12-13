/* THINK & SPEAK — speaking engine: recorder, honest on-device analysis, optional on-device-only transcription, studio */
(function () {
  'use strict';
  const { esc, shuffle, pick, fmtTime } = TS;
  const MODES = {
    read:      { name: 'Read Aloud',         icon: '📄', color: '#0EA5A4', desc: 'Read a short paragraph clearly' },
    shadow:    { name: 'Shadow Speaking',    icon: '🔁', color: '#7C5CFF', desc: 'Listen, then repeat the same way' },
    oneminute: { name: 'One-Minute Challenge', icon: '⏱️', color: '#F2762E', desc: 'Speak on a topic for 60 seconds' },
    explain:   { name: 'Explain This',       icon: '💡', color: '#F2A516', desc: 'Explain something in simple English' },
    random:    { name: 'Random Question',    icon: '🎲', color: '#2F7CF6', desc: 'Think fast, answer naturally' },
    topic:     { name: 'Daily Topic',        icon: '📅', color: '#E2477E', desc: 'Today\'s discussion question' },
    stories:   { name: 'Storytelling',       icon: '📖', color: '#1FA971', desc: 'Tell a short story with a twist' },
    ladder:    { name: '60 · 30 · 15 Challenge', icon: '🪜', color: '#D9468F', desc: 'Think 60 s, then say it in 60, 30 and 15 seconds' },
    lesson:    { name: 'Lesson answer',      icon: '🎓', color: '#5B4CF0', desc: '' }
  };

  /* ================= recorder ================= */
  const Rec = {
    active: null,
    supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
    async start(onLevel) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      const chunks = []; mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC(); const src = ctx.createMediaStreamSource(stream); const an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
      const buf = new Float32Array(an.fftSize); const frames = [];
      const t0 = performance.now();
      const h = setInterval(() => { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const rms = Math.sqrt(s / buf.length); frames.push(rms); onLevel && onLevel(rms, (performance.now() - t0) / 1000); }, 50);
      mr.start(1000);
      this.active = { stream, mr, ctx, h, chunks, frames, t0, mime: mr.mimeType || mime || 'audio/webm' };
    },
    stop() {
      const a = this.active; if (!a) return Promise.resolve(null);
      this.active = null; clearInterval(a.h);
      return new Promise(res => {
        a.mr.onstop = () => {
          a.stream.getTracks().forEach(t => t.stop()); try { a.ctx.close(); } catch (e) {}
          res({ blob: new Blob(a.chunks, { type: a.mime }), mime: a.mime, dur: (performance.now() - a.t0) / 1000, frames: a.frames });
        };
        try { a.mr.stop(); } catch (e) { res(null); }
      });
    },
    cancel() { const a = this.active; if (!a) return; this.active = null; clearInterval(a.h); try { a.mr.stop(); } catch (e) {} a.stream.getTracks().forEach(t => t.stop()); try { a.ctx.close(); } catch (e) {} }
  };

  /* ================= analysis from sound levels only (honest, no fake scores) =================
     Detects when sound is above the room's background level. It cannot recognise words,
     so loud background noise can be counted as speech. */
  function analyze(frames, dur, dt = 0.05) {
    const n = frames.length;
    const empty = { dur, speakSec: 0, pauses: 0, longPauses: 0, longestPause: 0, longestRun: 0, quiet: true };
    if (n < 20) return empty;
    const sorted = frames.slice().sort((a, b) => a - b);
    const floor = sorted[Math.floor(n * 0.1)], p95 = sorted[Math.floor(n * 0.95)];
    if (p95 < 0.006) return empty;
    const thr = Math.max(0.006, floor * 2.5, floor + (p95 - floor) * 0.12);
    const v = frames.map(x => x > thr);
    const hang = Math.round(0.25 / dt); // bridge tiny gaps between syllables
    for (let i = 0; i < n; i++) if (!v[i]) { let j = i; while (j < n && !v[j]) j++; if (i > 0 && j < n && j - i <= hang) for (let k = i; k < j; k++) v[k] = true; i = j; }
    const first = v.indexOf(true), last = v.lastIndexOf(true);
    if (first < 0) return empty;
    let speak = 0, pauses = 0, longP = 0, longest = 0, runStart = first, bestRun = 0;
    for (let i = first; i <= last; i++) {
      if (v[i]) { speak++; continue; }
      let j = i; while (j <= last && !v[j]) j++;
      const len = (j - i) * dt;
      if (len >= 1) pauses++; if (len >= 2) longP++; longest = Math.max(longest, len);
      if (len >= 3) { bestRun = Math.max(bestRun, (i - runStart) * dt); runStart = j; }
      i = j - 1;
    }
    bestRun = Math.max(bestRun, (last + 1 - runStart) * dt);
    return { dur, speakSec: speak * dt, pauses, longPauses: longP, longestPause: longest, longestRun: bestRun, quiet: speak * dt < 2 };
  }

  /* ================= on-device-only speech recognition =================
     Used ONLY when the browser confirms on-device processing (processLocally). Never falls back to cloud. */
  const STT = {
    status: 'unknown', r: null, keep: false,
    SR() { return window.SpeechRecognition || window.webkitSpeechRecognition; },
    async check() {
      const SR = this.SR();
      if (!SR) return (this.status = 'unsupported');
      if (typeof SR.available !== 'function') return (this.status = 'no-ondevice');
      try { this.status = await SR.available({ langs: ['en-US'], processLocally: true }); } catch (e) { this.status = 'no-ondevice'; }
      return this.status;
    },
    async install() { const SR = this.SR(); try { await SR.install({ langs: ['en-US'], processLocally: true }); } catch (e) {} return this.check(); },
    label() {
      return ({ available: 'Ready — runs fully on this phone', downloadable: 'Your browser can install an offline English pack (one-time download)', downloading: 'Installing the offline English pack…',
        unavailable: 'Not available for English on this device', unsupported: 'This browser has no speech recognition', 'no-ondevice': 'This browser cannot guarantee on-device recognition, so it stays off', unknown: 'Checking…' })[this.status] || this.status;
    },
    start(onText) {
      if (this.status !== 'available' || !TS.S.profile.stt) return null;
      const SR = this.SR(); let finalText = '';
      try {
        const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true; r.processLocally = true;
        r.onresult = e => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) finalText += t + ' '; else interim += t; } onText && onText((finalText + interim).trim()); };
        r.onerror = () => {}; r.onend = () => { if (this.keep) { try { r.start(); } catch (e) {} } };
        this.keep = true; r.start(); this.r = r;
        return { stop: () => { this.keep = false; try { r.stop(); } catch (e) {} return finalText.trim(); }, text: () => finalText.trim() };
      } catch (e) { this.keep = false; return null; }
    }
  };
  function transcriptStats(text, speakSec, dur) {
    const lower = ' ' + text.toLowerCase().replace(/[^a-z' ]+/g, ' ') + ' ';
    const words = (text.match(/[A-Za-z']+/g) || []).length;
    const counts = {};
    ['um', 'uh', 'er', 'basically', 'actually', 'you know', 'i mean', 'like', 'sort of', 'kind of'].forEach(f => { const m = lower.split(' ' + f + ' ').length - 1; if (m) counts[f] = m; });
    return { words, wpm: dur > 5 ? Math.round(words / (dur / 60)) : null, fillers: counts };
  }

  /* ================= ready-made phrase helper shown on speaking screens ================= */
  const STORY = ['It all started when …', 'Then, suddenly, …', 'The problem was that …', 'In the end, …', 'Looking back, I learned that …'];
  function phraseHelp(mode) {
    if (mode === 'read' || mode === 'shadow') return '';
    const cat = id => TS.PHRASEBOOK.find(c => c.id === id);
    const two = id => TS.shuffle(cat(id).phrases).slice(0, 2).map(x => x.p);
    const rows = mode === 'stories' ? [['Start', STORY.slice(0, 2)], ['Middle', STORY.slice(2, 3)], ['Finish', STORY.slice(3)]]
      : [['Start', mode === 'explain' ? two('example') : two('opinion')], ['Stuck? Say', two('time')], ['Finish', two('close')]];
    const beginner = (TS.S.profile.confidence || 3) <= 2 || ['A1', 'A2'].includes(TS.S.profile.cefr);
    return `<details class="honest" style="margin-top:12px;text-align:left" ${beginner ? 'open' : ''}><summary style="font-weight:800;cursor:pointer">💬 Ready-made phrases to get you started</summary>
      ${rows.map(([h, list]) => `<div style="margin-top:6px"><b>${h}:</b> ${list.map(p => `<span style="display:inline-block;background:var(--surface);border-radius:8px;padding:2px 7px;margin:2px 2px 0 0">${esc(p)}</span>`).join('')}</div>`).join('')}</details>`;
  }

  /* ================= inline speaking component (used by lessons and studio) ================= */
  let urls = [], liveTimer = null, sttSession = null;
  function cleanup() { Rec.cancel(); if (sttSession) { sttSession.stop(); sttSession = null; } clearInterval(liveTimer); urls.forEach(u => URL.revokeObjectURL(u)); urls = []; TS.TTS.stop(); }

  function inline(body, foot, o) {
    /* o: { label, title, prompt, text (read-aloud text), model (TTS model sentence), tips, seconds, maxSec, mode, ref, onSaved, onSkip, onNewPrompt } */
    const M = MODES[o.mode] || MODES.lesson;
    const rateKeys = o.rateKeys || ['clear', 'topic', 'conf'];
    function ready() {
      body.innerHTML = `<div class="q-label" style="color:${M.color}">${esc(o.label || M.name)}</div>
        <div class="prompt-card"><div class="big">${esc(o.title || '')}</div>
        ${o.text ? `<p style="font-size:19px;line-height:1.6;margin-top:10px">${esc(o.text)}</p>` : ''}
        ${o.prompt ? `<p class="${o.title ? 'muted' : 'big'}" style="margin-top:8px">${esc(o.prompt)}</p>` : ''}
        ${o.model ? `<div class="row" style="margin-top:12px"><button class="btn sm" data-model>🔊 Listen</button><button class="btn sm ghost" data-slow>🐢 Slow</button></div>` : ''}
        ${o.tips && o.tips.length ? `<ul class="tips">${o.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${o.onNewPrompt ? `<button class="linkbtn small" data-new style="margin-top:8px">↻ Different prompt</button>` : ''}${phraseHelp(o.mode)}</div>
        <div class="rec-ui" style="margin-top:18px"><button class="mic" data-mic aria-label="Start recording">${micSVG}</button>
        <div class="small muted" style="margin-top:12px">${o.maxSec ? 'Stops automatically at ' + fmtTime(o.maxSec) : 'Aim for about ' + o.seconds + ' seconds'} · tap to start</div></div>`;
      foot.innerHTML = o.onSkip ? `<button class="linkbtn small" data-skip style="width:100%">Can't speak right now — skip</button>` : '';
      wireModel();
      const nb = body.querySelector('[data-new]'); if (nb) nb.onclick = () => o.onNewPrompt();
      const sk = foot.querySelector('[data-skip]'); if (sk) sk.onclick = () => { cleanup(); o.onSkip(); };
      body.querySelector('[data-mic]').onclick = startRec;
    }
    function wireModel() {
      const m = body.querySelector('[data-model]'), s = body.querySelector('[data-slow]');
      const say = (r) => { if (!TS.TTS.speak(o.model, r)) TS.toast('No offline voice on this device — read the sentence aloud instead.'); };
      if (m) m.onclick = () => say(0.9); if (s) s.onclick = () => say(0.65);
    }
    async function startRec() {
      if (!Rec.supported()) return noMic('This browser cannot record audio.');
      const btn = body.querySelector('[data-mic]'); btn.disabled = true;
      let liveText = '';
      try {
        await Rec.start((rms, t) => {
          const lv = body.querySelector('.level i'); if (lv) lv.style.width = Math.min(100, rms * 900) + '%';
        });
      } catch (e) { return noMic(e && e.name === 'NotAllowedError' ? 'Microphone permission was blocked.' : 'The microphone could not be started here.'); }
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      sttSession = STT.start(txt => { liveText = txt; const el = body.querySelector('[data-live]'); if (el) el.textContent = txt; });
      const t0 = Date.now();
      const rc = body.querySelector('.rec-ui');
      rc.innerHTML = `<button class="mic on" data-stop aria-label="Stop recording">${stopSVG}</button><div class="rec-time kbd" data-t>0:00</div>
        <div class="target-bar"><i data-tb style="width:0%"></i></div><div class="tiny faint" style="margin-top:4px">target ${fmtTime(o.maxSec || o.seconds)}</div>
        <div class="level"><i></i></div><div class="small muted" style="margin-top:10px">Speak naturally. Pause silently instead of saying "umm".</div>
        ${sttSession ? '<div class="honest" style="margin-top:10px;text-align:left"><b>On-device transcript:</b> <span data-live>…</span></div>' : ''}${o.title ? `<p class="small" style="margin-top:12px;font-weight:700">${esc(o.title)}</p>` : ''}${phraseHelp(o.mode)}`;
      foot.innerHTML = '';
      rc.querySelector('[data-stop]').onclick = stopRec;
      liveTimer = setInterval(() => {
        const s = (Date.now() - t0) / 1000;
        const te = body.querySelector('[data-t]'); if (te) te.textContent = fmtTime(s);
        const tb = body.querySelector('[data-tb]'); if (tb) tb.style.width = Math.min(100, 100 * s / (o.maxSec || o.seconds)) + '%';
        if ((o.maxSec && s >= o.maxSec) || s >= 300) stopRec();
      }, 200);
    }
    let stopping = false;
    async function stopRec() {
      if (stopping) return; stopping = true; clearInterval(liveTimer);
      const transcript = sttSession ? sttSession.stop() : ''; sttSession = null;
      const res = await Rec.stop(); stopping = false;
      if (!res) return noMic('Recording failed.');
      review(res, transcript);
    }
    function review(res, transcript) {
      const a = analyze(res.frames, res.dur);
      const url = URL.createObjectURL(res.blob); urls.push(url);
      const ts = transcript ? transcriptStats(transcript, a.speakSec, res.dur) : null;
      const ppm = a.speakSec > 10 ? (a.pauses / (res.dur / 60)).toFixed(1) : '—';
      body.innerHTML = `<div class="q-label" style="color:${M.color}">Your recording</div>
        <div class="card"><audio controls src="${url}"></audio>
        ${o.model ? `<div class="row" style="margin-top:8px"><button class="btn sm ghost" data-model>🔊 Model</button><button class="btn sm ghost" data-slow>🐢 Slow model</button></div>` : ''}
        ${o.text && !o.model ? `<button class="linkbtn small" data-readmodel>🔊 Hear the text read by your phone's voice</button>` : ''}
        <div class="grid2" style="margin-top:12px">
          <div class="metric"><b>${fmtTime(res.dur)}</b><span>TOTAL TIME</span></div>
          <div class="metric"><b>${a.quiet ? '—' : fmtTime(a.speakSec)}</b><span>SPEAKING TIME</span></div>
          <div class="metric"><b>${a.quiet ? '—' : a.pauses}</b><span>PAUSES ≥ 1 s</span></div>
          <div class="metric"><b>${a.quiet ? '—' : a.longestPause.toFixed(1) + ' s'}</b><span>LONGEST PAUSE</span></div>
        </div>
        ${a.quiet ? `<div class="honest" style="margin-top:10px;color:var(--bad)">We couldn't detect clear speech. Check that the microphone isn't covered and try again closer to the phone.</div>` :
          `<p class="small" style="margin-top:10px">${a.longPauses ? `${a.longPauses} pause${a.longPauses > 1 ? 's' : ''} longer than 2 seconds — normal while thinking; aim for fewer as topics get familiar.` : 'No pauses longer than 2 seconds. Smooth!'} Pauses per minute: ${ppm}.</p>`}
        ${ts ? `<div class="honest" style="margin-top:10px;text-align:left"><b>On-device transcript</b> (may contain recognition errors):<br>${esc(transcript)}<br><br>Words: ${ts.words}${ts.wpm ? ' · about ' + ts.wpm + ' words per minute' : ''}<br>Possible fillers: ${Object.keys(ts.fillers).length ? Object.entries(ts.fillers).map(([k, v]) => k + ' ×' + v).join(', ') : 'none detected'}${ts.fillers.like ? ' ("like" is sometimes not a filler)' : ''}</div>` : ''}
        <button class="linkbtn small" data-noteerr style="margin-top:8px">📓 Heard a mistake? Add it to your error notebook</button>
        <div class="honest" style="margin-top:10px">These numbers come from sound levels measured on your phone. They can't judge pronunciation, grammar or content, and loud background noise can count as speech. Listen back and rate yourself below.</div></div>
        <div class="field-label">Rate yourself honestly</div>
        ${rateKeys.map(k => rateRow(k, RATE_LABELS[k])).join('')}
        ${ts ? '' : `<div class="row between" style="margin-top:10px"><span style="font-weight:700;font-size:14.5px">Fillers I heard (um, like…)</span><div class="row"><button class="btn sm ghost" data-fm>−</button><b data-fv style="min-width:22px;text-align:center">0</b><button class="btn sm ghost" data-fp>+</button></div></div>`}`;
      R2.self = {}; let fill = 0;
      body.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => { const k = b.dataset.rate; R2.self[k] = +b.dataset.v; body.querySelectorAll(`[data-rate="${k}"]`).forEach(x => x.classList.toggle('sel', x === b)); saveBtn.disabled = Object.keys(R2.self).length < rateKeys.length; });
      const fm = body.querySelector('[data-fm]'), fp = body.querySelector('[data-fp]'), fv = body.querySelector('[data-fv]');
      if (fm) { fm.onclick = () => { fill = Math.max(0, fill - 1); fv.textContent = fill; }; fp.onclick = () => { fill++; fv.textContent = fill; }; }
      wireModel();
      const ne = body.querySelector('[data-noteerr]'); if (ne) ne.onclick = async () => { if (TS.errorForm && await TS.errorForm()) TS.toast('Saved to your error notebook'); };
      const rm = body.querySelector('[data-readmodel]'); if (rm) rm.onclick = () => { if (!TS.TTS.speak(o.text, 0.9)) TS.toast('No offline voice on this device.'); };
      foot.innerHTML = `<div class="row"><button class="btn ghost" data-again>Record again</button><button class="btn good" data-save disabled>Save</button></div><p class="tiny faint center" style="margin-top:6px">${rateKeys.length > 1 ? 'Rate all ' + rateKeys.length + ' to save' : 'Rate yourself to save'}</p>`;
      const saveBtn = foot.querySelector('[data-save]');
      foot.querySelector('[data-again]').onclick = () => { ready(); };
      saveBtn.onclick = async () => {
        saveBtn.disabled = true;
        const id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        let stored = true;
        try { await TS.putAudio(id, res.blob, res.mime); } catch (e) { stored = false; }
        const rec = { id, mode: o.mode, title: o.title || o.prompt || '', prompt: o.prompt || o.text || '', date: TS.today(), ts: Date.now(), dur: res.dur, speakSec: a.quiet ? 0 : a.speakSec,
          pauses: a.pauses, longPauses: a.longPauses, longestPause: a.longestPause, longestRun: a.quiet ? 0 : a.longestRun, self: R2.self, fillers: ts ? Object.values(ts.fillers).reduce((x, y) => x + y, 0) : fill,
          fillerSource: ts ? 'transcript' : 'self', transcript: transcript || '', wpm: ts ? ts.wpm : null, audio: stored, ref: o.ref || null };
        afterSave(rec, o);
      };
    }
    function rateRow(k, label) {
      return `<div style="margin-top:8px"><div style="font-size:14.5px;font-weight:700;margin-bottom:5px">${esc(label)}</div><div class="rate-row">${[1, 2, 3, 4, 5].map(v => `<button data-rate="${k}" data-v="${v}">${['Not yet', 'A little', 'Partly', 'Mostly', 'Yes!'][v - 1]}</button>`).join('')}</div></div>`;
    }
    function noMic(reason) {
      cleanup();
      body.innerHTML = `<div class="q-label" style="color:${M.color}">${esc(o.label || M.name)}</div><div class="prompt-card"><div class="big">${esc(o.title || '')}</div>
        ${o.text ? `<p style="font-size:18px;line-height:1.6;margin-top:10px">${esc(o.text)}</p>` : ''}${o.prompt ? `<p class="muted" style="margin-top:8px">${esc(o.prompt)}</p>` : ''}</div>
        <div class="honest" style="margin-top:14px"><b>${esc(reason)}</b><br>You can still practise: say your answer aloud now (aim for ${o.seconds || 30} seconds), then tap below. To record, allow microphone access in your browser settings, and use the installed app.</div>`;
      foot.innerHTML = `<button class="btn good" data-did>I said it aloud</button>${o.onSkip ? `<button class="linkbtn small" data-skip style="width:100%;margin-top:6px">Skip</button>` : ''}`;
      foot.querySelector('[data-did]').onclick = () => { TS.S.studio.selfOnly = (TS.S.studio.selfOnly || 0) + 1; if (o.mode === 'topic' || o.daily) { TS.daily(); TS.S.daily.speak = true; } TS.addXP(3); TS.save(); o.onSaved ? o.onSaved(null) : null; };
      const sk = foot.querySelector('[data-skip]'); if (sk) sk.onclick = () => o.onSkip();
    }
    ready();
  }
  const R2 = { self: {} };
  const RATE_LABELS = { clear: 'I made one clear main point', topic: 'I stayed on topic', conf: 'I sounded calm and confident' };
  const selfAvg = r => { const v = Object.values(r.self || {}); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };

  function afterSave(rec, o) {
    const S = TS.S;
    S.recs.unshift(rec);
    S.speakDay[TS.today()] = (S.speakDay[TS.today()] || 0) + rec.speakSec;
    S.studio[rec.mode] = (S.studio[rec.mode] || 0) + 1;
    TS.bumpWeek('run2', Math.round(rec.longestRun), 'max');
    if (rec.mode === 'explain') TS.bumpWeek('explain', 1);
    if (rec.mode === 'topic' || o.daily) { TS.daily(); S.daily.speak = true; }
    const xp = rec.speakSec >= 5 ? TS.addXP(5 + Math.min(10, Math.floor(rec.speakSec / 10))) : (TS.markActive(), 0);
    TS.checkBadges(); TS.save();
    if (!rec.audio) TS.toast('Saved your ratings, but the audio could not be stored on this device.');
    else TS.toast(xp ? `Saved · +${xp} XP` : 'Saved (no XP for recordings under 5 s of speech)');
    o.onSaved && o.onSaved(rec);
  }

  /* ================= studio sessions ================= */
  function promptFor(mode) {
    const S = TS.STUDIO;
    if (mode === 'read') { const p = pick(S.read); return { title: p.title, text: p.text, seconds: Math.round(p.text.split(' ').length / 2.2), tips: ['Read at a calm pace', 'Pause at commas and full stops', 'Stress the important words'] }; }
    if (mode === 'shadow') { const s = pick(S.shadow); return { title: 'Listen, then repeat', prompt: '"' + s + '"', model: s, seconds: 6, tips: ['Play it first, then record', 'Copy the rhythm and pauses, not the accent', 'Compare with the model afterwards'] }; }
    if (mode === 'oneminute') return { title: TS.pickQuestion('q').q, prompt: 'Speak for one full minute. Keep going — pauses are fine.', seconds: 60, maxSec: 60, tips: ['Start with your point', 'Give two reasons with examples', 'Finish with your point again'] };
    if (mode === 'explain') { const e = pick(S.explain); return { title: 'Explain: ' + e.thing, prompt: 'Hint: ' + e.hint, seconds: TS.speakTarget(60), tips: ['Plain words, no jargon', 'Use one analogy: "It\'s like…"', 'End with one example'] }; }
    if (mode === 'random') return { title: TS.pickQuestion('r').q, prompt: 'Pause for 3 seconds, then answer.', seconds: TS.speakTarget(45), tips: ['"That\'s a good question…" is fine to start', 'One main answer + one reason', 'A short story or example helps'] };
    if (mode === 'topic') return { title: TS.dailyTopic(), prompt: 'Today\'s topic. Answer with PREP: Point, Reason, Example, Point.', seconds: TS.speakTarget(60), tips: ['P: "I believe…"', 'R: "The main reason is…"', 'E: "For example…"', 'P: "So overall…"'] };
    if (mode === 'stories') return { title: pick(S.stories), prompt: 'Tell it as a short story: beginning, middle, end.', seconds: TS.speakTarget(60), tips: ['Set the scene: when and where', 'The problem or surprise', 'How it ended, and what you learned'] };
  }
  function studio(mode, opts = {}) {
    TS.Timer.start();
    const ui = TS.Runner.overlay(), M = MODES[mode];
    ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="grow" style="font-weight:800">${M.icon} ${esc(M.name)}</div>`;
    ui.top.querySelector('[data-x]').onclick = () => { TS.Runner.close(); opts.onClose && opts.onClose(); };
    if (mode === 'ladder') return ladder(ui, opts);
    const go = () => {
      const p = promptFor(mode);
      inline(ui.body, ui.foot, Object.assign({ mode, label: M.name, daily: opts.daily }, p, {
        onNewPrompt: mode === 'topic' ? null : go,
        onSaved: (rec) => {
          if (opts.daily) { TS.Runner.close(); opts.onClose && opts.onClose(); return; }
          ui.body.innerHTML = `<div class="center" style="padding-top:40px">${TS.MASCOT()}<h2 style="margin-top:12px">${rec ? 'Saved to My recordings' : 'Nice practice!'}</h2><p class="muted" style="margin-top:6px">${rec ? 'Compare with your later recordings to hear your progress.' : 'Speaking aloud counts, even without a recording.'}</p></div>`;
          ui.foot.innerHTML = `<div class="row"><button class="btn ghost" data-done>Done</button>${mode === 'topic' ? '' : '<button class="btn" data-more>Another</button>'}</div>`;
          ui.foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); opts.onClose && opts.onClose(); };
          const more = ui.foot.querySelector('[data-more]'); if (more) more.onclick = go;
        }
      }));
    };
    go();
  }

  /* ================= 60 · 30 · 15: think, then say the same message in less and less time ================= */
  function ladder(ui, opts) {
    const q = TS.pickQuestion('q');
    const ROUNDS = [
      { sec: 60, label: 'Round 1 · 60 seconds', tip: ['Say everything: point, reasons, an example', 'Keep talking — pauses are fine'] },
      { sec: 30, label: 'Round 2 · 30 seconds', tip: ['Same message, half the time', 'Keep the point and your best reason', 'Drop the extras'] },
      { sec: 15, label: 'Round 3 · 15 seconds', tip: ['Only the core: point + one reason', 'One or two sentences'] } ];
    const saved = [];
    const think = () => {
      let left = 60;
      ui.body.innerHTML = `<div class="q-label" style="color:${MODES.ladder.color}">Step 1 · Think for 60 seconds</div>
        <div class="prompt-card"><span class="tag lvl">Level ${q.l} question</span><div class="big" style="margin-top:8px">${esc(q.q)}</div>
        <p class="small muted" style="margin-top:10px">Don't speak yet. Decide your <b>point</b>, one <b>reason</b> and one <b>example</b>. Jot a few words if it helps.</p>
        <textarea class="input" rows="3" placeholder="Point… reason… example…" style="margin-top:10px"></textarea></div>
        <div class="center" style="margin-top:16px"><div class="rec-time kbd" data-c>1:00</div><p class="small muted">thinking time</p></div>`;
      ui.foot.innerHTML = `<button class="btn" data-go>I'm ready — start speaking</button>`;
      const h = setInterval(() => { left--; const c = ui.body.querySelector('[data-c]'); if (!c) return clearInterval(h); c.textContent = fmtTime(Math.max(0, left)); if (left <= 0) { clearInterval(h); TS.toast('Time\'s up — start Round 1'); } }, 1000);
      ui.foot.querySelector('[data-go]').onclick = () => { clearInterval(h); const notes = ui.body.querySelector('textarea').value.trim(); round(0, notes); };
    };
    const round = (i, notes) => {
      const r = ROUNDS[i];
      inline(ui.body, ui.foot, { mode: 'ladder', label: r.label, title: q.q, prompt: notes ? 'Your notes: ' + notes : '', seconds: r.sec, maxSec: r.sec, tips: r.tip, rateKeys: ['clear'],
        onSaved: (rec) => { saved.push(rec); if (i < 2) round(i + 1, notes); else done(); } });
    };
    const done = () => {
      const xp = TS.addXP(10); TS.save();
      ui.body.innerHTML = `<div class="center" style="padding-top:16px">${TS.MASCOT()}<h2 style="margin-top:10px">Ladder complete! +${xp} XP</h2>
        <p class="muted small" style="margin-top:6px">Each round forced you to keep only what matters. That is the skill of being concise.</p></div>
        <div class="card" style="margin-top:14px">${saved.map((r, k) => r ? `<div style="margin-bottom:10px"><div class="row between small"><b>${ROUNDS[k].label}</b><span class="muted">${fmtTime(r.speakSec)} speaking · ${r.pauses} pauses</span></div>
          <div class="bar thin" style="margin-top:4px"><i style="width:${Math.min(100, Math.round(100 * r.speakSec / 60))}%;background:${MODES.ladder.color}"></i></div></div>` : `<p class="small muted">${ROUNDS[k].label}: spoken aloud (no recording)</p>`).join('')}
          <p class="tiny faint">Listen to all three in My recordings. Did your 15-second version keep your main point?</p></div>`;
      ui.foot.innerHTML = `<div class="row"><button class="btn ghost" data-done>Done</button><button class="btn" data-more>New question</button></div>`;
      ui.foot.querySelector('[data-done]').onclick = () => { TS.Runner.close(); opts.onClose && opts.onClose(); };
      ui.foot.querySelector('[data-more]').onclick = () => ladder(ui, opts);
    };
    think();
  }

  /* ================= phrasebook + tongue warm-up ================= */
  function phrasebook(onClose) {
    const ui = TS.Runner.overlay();
    ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="grow" style="font-weight:800">💬 Phrasebook</div>`;
    ui.top.querySelector('[data-x]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
    const draw = () => {
      ui.body.innerHTML = `<p class="muted" style="margin-bottom:12px">Ready-made phrases for common moments, so your first words come without effort. Tap 🔊 to hear one and ☆ to add it to your review deck.</p>
        <div class="grid2"><button class="btn sm" data-warm>👅 Tongue warm-up</button><button class="btn sm ghost" data-quiz>❓ Which phrase fits?</button></div>
        <p class="tiny faint" style="margin:6px 0 4px">Warm-up: hear 6 phrases and say each one aloud 3 times. About a minute.</p>
        ${TS.PHRASEBOOK.map(c => `<details class="card" style="margin-top:10px"><summary style="cursor:pointer"><b>${c.icon} ${esc(c.title)}</b> <span class="tag">${c.kind === 'filler' ? 'smart fillers' : c.kind === 'opener' ? 'openers' : c.kind === 'closer' ? 'closers' : c.kind === 'repair' ? 'rescue phrases' : 'linkers'}</span><div class="small muted" style="margin-top:3px">${esc(c.when)}</div></summary>
          <p class="small" style="margin:10px 0 4px">💡 ${esc(c.tip)}</p>
          ${c.phrases.map((x, i) => { const k = 'ph:' + c.id + ':' + i, on = !!TS.S.srs[k]; return `<div class="row" style="padding:8px 0;border-top:1px solid var(--line)"><div class="grow"><div style="font-weight:750">${esc(x.p)}</div><div class="tiny faint">${esc(x.u)}</div></div>
            <button class="iconbtn" data-say="${esc(x.p)}" aria-label="Hear">🔊</button><button class="iconbtn" data-star="${k}" data-shown="${esc(x.p)}" aria-label="Add to review deck" style="color:${on ? 'var(--warn)' : 'var(--faint)'}">${on ? '★' : '☆'}</button></div>`; }).join('')}</details>`).join('')}`;
      ui.body.querySelectorAll('[data-say]').forEach(b => b.onclick = () => { if (!TS.TTS.speak(b.dataset.say.replace('…', ''), 0.9)) TS.toast('No offline voice on this device — read it aloud yourself.'); });
      ui.body.querySelectorAll('[data-star]').forEach(b => b.onclick = () => { const k = b.dataset.star; if (TS.S.srs[k]) { TS.removeCard(k); } else { TS.addCard(k, b.dataset.shown); TS.toast('Added to your review deck'); } const sc = ui.o.scrollTop; draw(); ui.o.scrollTop = sc; });
      ui.body.querySelector('[data-warm]').onclick = () => warmup(ui, () => draw());
      ui.body.querySelector('[data-quiz]').onclick = () => { TS.Runner.close(); TS.Runner.practice('situations', { onDone: onClose }); };
      ui.foot.innerHTML = '';
    };
    draw();
  }
  function warmup(ui, back) {
    const cat = id => TS.PHRASEBOOK.find(c => c.id === id);
    const pickN = (id, n) => TS.shuffle(cat(id).phrases).slice(0, n).map(x => x.p);
    const list = [...pickN('opinion', 2), ...pickN('time', 2), ...pickN('close', 2)];
    let i = 0, taps = 0;
    const show = () => {
      if (i >= list.length) {
        const xp = TS.addXP(3); TS.S.drills = (TS.S.drills || 0) + 1; TS.save();
        ui.body.innerHTML = `<div class="center" style="padding-top:40px">${TS.MASCOT()}<h2 style="margin-top:12px">Tongue warmed up! +${xp} XP</h2><p class="muted" style="margin-top:6px">Now these phrases are ready. Try one in your next speaking task.</p></div>`;
        ui.foot.innerHTML = `<button class="btn good" data-b>Back to phrasebook</button>`; ui.foot.querySelector('[data-b]').onclick = back; return;
      }
      taps = 0; const p = list[i];
      ui.body.innerHTML = `<div class="q-label">Tongue warm-up · ${i + 1} of ${list.length}</div><div class="learn-card center" style="padding:34px 20px"><p style="font-size:24px;font-weight:850;line-height:1.3">${esc(p)}</p>
        <button class="btn sm ghost" data-say style="margin-top:16px">🔊 Hear it</button></div>
        <p class="center muted" style="margin-top:16px">Say it aloud 3 times, a little faster each time. Tap once after each.</p>
        <div class="center rec-time kbd" data-n>0 / 3</div>`;
      const say = () => TS.TTS.speak(p.replace('…', ''), 0.9);
      ui.body.querySelector('[data-say]').onclick = say; say();
      ui.foot.innerHTML = `<button class="btn" data-tap>I said it ✓</button>`;
      ui.foot.querySelector('[data-tap]').onclick = () => { taps++; ui.body.querySelector('[data-n]').textContent = taps + ' / 3'; if (taps >= 3) { i++; setTimeout(show, 250); } };
    };
    show();
  }

  /* ================= recordings library ================= */
  function recordings(onClose) {
    const ui = TS.Runner.overlay();
    ui.top.innerHTML = `<button class="iconbtn" data-x aria-label="Close">✕</button><div class="grow" style="font-weight:800">My recordings</div>`;
    ui.top.querySelector('[data-x]').onclick = () => { TS.Runner.close(); onClose && onClose(); };
    const draw = () => {
      const recs = TS.S.recs;
      if (!recs.length) { ui.body.innerHTML = `<div class="center" style="padding-top:40px">${TS.MASCOT()}<p class="muted" style="margin-top:12px">No recordings yet. Every recording you save stays on this phone, so you can hear your progress.</p></div>`; return; }
      const byMode = {}; recs.forEach(r => (byMode[r.mode] = byMode[r.mode] || []).push(r));
      let html = '<div class="section-title" style="margin-top:4px">First vs latest</div>';
      const cmp = Object.keys(byMode).filter(k => k !== 'lesson' && byMode[k].length >= 2);
      html += cmp.length ? cmp.map(k => { const list = byMode[k], a = list[list.length - 1], b = list[0];
        const row = (lab, x, y, better) => `<tr><td class="small muted">${lab}</td><td><b>${x}</b></td><td><b>${y}</b></td><td>${better}</td></tr>`;
        const avg = r => { const a = selfAvg(r); return a == null ? '—' : a.toFixed(1); };
        const ppm = r => r.dur > 10 ? (r.pauses / (r.dur / 60)).toFixed(1) : '—';
        return `<div class="card" style="margin-bottom:10px"><b>${MODES[k].icon} ${esc(MODES[k].name)}</b> <span class="small faint">(${list.length} recordings)</span>
          <table style="width:100%;margin-top:8px;font-size:14px;border-collapse:collapse"><tr class="tiny faint"><td></td><td>FIRST · ${a.date}</td><td>LATEST · ${b.date}</td><td></td></tr>
          ${row('Speaking time', fmtTime(a.speakSec), fmtTime(b.speakSec), b.speakSec > a.speakSec ? '⬆️' : '')}
          ${row('Pauses / min', ppm(a), ppm(b), (+ppm(b) < +ppm(a)) ? '⬇️' : '')}
          ${row('Self-rating /5', avg(a), avg(b), (+avg(b) > +avg(a)) ? '⬆️' : '')}
          ${row('Fillers', a.fillers, b.fillers, b.fillers < a.fillers ? '⬇️' : '')}</table>
          <div class="row" style="margin-top:6px"><button class="btn sm ghost grow" data-play="${a.id}">▶ First</button><button class="btn sm ghost grow" data-play="${b.id}">▶ Latest</button></div><div data-player="${a.id}"></div><div data-player="${b.id}"></div></div>`; }).join('')
        : '<p class="small muted">Record the same type of exercise twice to see a comparison.</p>';
      html += '<div class="section-title">All recordings</div>';
      html += recs.map(r => `<div class="card" style="margin-bottom:10px"><div class="row between"><div class="grow"><div class="tiny faint">${(MODES[r.mode] || MODES.lesson).icon} ${esc((MODES[r.mode] || MODES.lesson).name)} · ${r.date}</div><div style="font-weight:750;margin-top:2px">${esc(r.title).slice(0, 90)}</div></div>
        <button class="iconbtn" data-del="${r.id}" aria-label="Delete">🗑</button></div>
        <div class="small muted" style="margin-top:4px">${fmtTime(r.dur)} total · ${fmtTime(r.speakSec)} speaking · ${r.pauses} pauses · fillers ${r.fillers} (${r.fillerSource === 'transcript' ? 'transcript' : 'self-count'})</div>
        ${r.audio ? `<button class="btn sm ghost" style="margin-top:8px" data-play="${r.id}">▶ Play</button><div data-player="${r.id}"></div>` : '<div class="tiny faint">Audio not stored</div>'}</div>`).join('');
      ui.body.innerHTML = html;
      ui.body.querySelectorAll('[data-play]').forEach(b => b.onclick = async () => {
        const id = b.dataset.play; const holder = ui.body.querySelectorAll(`[data-player="${id}"]`);
        try { const a = await TS.getAudio(id); if (!a) return TS.toast('Audio not found on this device.'); const u = URL.createObjectURL(a.blob); urls.push(u); holder.forEach(h => h.innerHTML = ''); holder[0].innerHTML = `<audio controls autoplay src="${u}"></audio>`; }
        catch (e) { TS.toast('Could not open the audio.'); }
      });
      ui.body.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
        if (!(await TS.ask('Delete this recording? This cannot be undone.', 'Delete', true))) return;
        const id = b.dataset.del; await TS.delAudio(id).catch(() => {}); TS.S.recs = TS.S.recs.filter(r => r.id !== id); TS.save(); draw();
      });
    };
    draw();
  }

  const micSVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';
  const stopSVG = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

  TS.Speak = { MODES, inline, studio, recordings, phrasebook, analyze, STT, cleanup, Rec, selfAvg };
})();
