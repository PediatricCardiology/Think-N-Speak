/* THINK & SPEAK — AI layer: wraps the artifact runtime's sample / dictation / tts.
   Everything degrades to "not available" when window.claude is missing (GitHub/offline build). */
(function () {
  'use strict';
  const subs = [];
  const AI = {
    ready: false, canDictate: false, canSpeak: false, checked: false,
    _sample: null, _dict: null, _tts: null,
    async init() {
      const C = window.claude;
      if (!C || typeof C.use !== 'function') { AI.checked = true; fire(); return; }
      const get = (name) => Promise.race([C.use(name).catch(() => null), new Promise(r => setTimeout(() => r(null), 20000))]);
      const [s, d, t] = await Promise.all([get('sample'), get('dictation'), get('tts')]);
      AI._sample = s; AI._dict = d; AI._tts = t;
      AI.ready = !!s; AI.canDictate = !!d; AI.canSpeak = !!t; AI.checked = true; fire();
    },
    onChange(fn) { subs.push(fn); },
    dictation() { return AI._dict; },
    /* Ask Claude for JSON. Throws {code:'busy'|'denied'|'bad_json'|'failed'} */
    async ask(prompt, opts = {}) {
      if (!AI._sample) throw { code: 'denied' };
      let out;
      try { out = await AI._sample.json(prompt, Object.assign({ cache: false }, opts)); }
      catch (e) {
        const c = e && e.code;
        if (c === 'rate_limited') throw { code: 'busy' };
        if (c === 'not_granted') { AI.ready = false; fire(); throw { code: 'denied' }; }
        throw { code: c === 'bad_json' ? 'bad_json' : 'failed' };
      }
      if (out == null || typeof out !== 'object') throw { code: 'bad_json' };
      return out;
    },
    async say(text) {
      if (!AI._tts || !text) return;
      try { await AI._tts.speak(String(text).slice(0, 1990)); } catch (e) { /* stopped, busy or not granted: text stays on screen */ }
    },
    stopSpeaking() { try { AI._tts && AI._tts.stop(); } catch (e) {} },
    errorText(e) {
      const c = e && e.code;
      return c === 'busy' ? 'Claude is busy — try again in a minute.' : c === 'denied' ? 'AI coaching isn\'t available here. Open this page in Chrome while signed in to Claude.' : c === 'bad_json' ? 'Feedback couldn\'t be read — try again.' : 'Something went wrong reaching Claude — try again.';
    }
  };
  /* ---------- feedback prompt + validation ---------- */
  AI.CATS = ['Grammar', 'Tense', 'Preposition', 'Word choice', 'Pronunciation', 'Filler / habit', 'Other'];
  const VERDICT = ['yes', 'partly', 'no'];
  AI.feedbackPrompt = ({ question, answer, focus }) => [
    'kind:feedback',
    'You are an expert coach in clear thinking and polished spoken English for an adult, educated, non-native speaker (B2–C1) from India who wants to think in English and speak natural, precise, educated English. This is general English, not medical English.',
    'The learner answered the question below ALOUD; the answer is a speech-to-text transcript, so ignore obvious mis-hearings and missing punctuation, and never comment on pronunciation.',
    focus ? 'This practice targets one skill — judge the answer mainly on it: ' + focus : 'Judge the answer as a short spoken response to the question.',
    '', 'QUESTION: ' + question, 'TRANSCRIPT: ' + answer, '',
    'Return JSON only, exactly this shape:',
    '{"thinking":{"point":{"v":"yes|partly|no","why":"…"},"reasoning":{"v":"yes|partly|no","why":"…"},"relevant":{"v":"yes|partly|no","why":"…"},"concise":{"v":"yes|partly|no","why":"…"}},"polished":"…","steal":[{"phrase":"…","meaning":"…"},{"phrase":"…","meaning":"…"},{"phrase":"…","meaning":"…"}],"fix":{"said":"…","better":"…","why":"…","cat":"' + AI.CATS.join('|') + '"}}',
    'Rules: each "why" is one short specific sentence quoting or referring to what they said. "polished" says the SAME ideas as a fluent, educated speaker would say them aloud — do not add new arguments or facts — natural spoken register, about the same length or shorter. "steal": 3 natural, reusable phrases taken from your polished version (idioms, collocations, linking phrases), each with a plain meaning. "fix": the single most useful correction of something they actually said (an Indian-English pattern, grammar, word choice or a habit), with "better" phrasing and a one-line reason. Use British spelling. No scores.'
  ].join('\n');
  AI.validFeedback = (f) => {
    try {
      if (!f || typeof f !== 'object' || !f.thinking) return false;
      if (!['point', 'reasoning', 'relevant', 'concise'].every(k => f.thinking[k] && VERDICT.includes(f.thinking[k].v) && typeof f.thinking[k].why === 'string')) return false;
      if (typeof f.polished !== 'string' || !f.polished.trim()) return false;
      if (!Array.isArray(f.steal) || !f.steal.length || !f.steal.every(x => x && typeof x.phrase === 'string' && x.phrase.trim())) return false;
      if (!f.fix || typeof f.fix.said !== 'string' || typeof f.fix.better !== 'string') return false;
      if (!AI.CATS.includes(f.fix.cat)) f.fix.cat = 'Other';
      f.steal = f.steal.slice(0, 3);
      return true;
    } catch (e) { return false; }
  };

  /* ---------- other prompts (each carries its own instructions; Claude keeps no memory) ---------- */
  const LEARNER = 'The learner is an educated adult from India, a non-native speaker at B2–C1, training to think directly in English and speak polished, natural English. Use British spelling. Topics are general, never medical.';
  AI.warmupPrompt = () => ['kind:warmup', LEARNER,
    'Write 5 rapid-fire speaking prompts that force instant thinking in English, each answerable in about 20 seconds. Mix: describe something ordinary, define an everyday word, react to a surprising statement, defend the opposite of a common opinion, explain why something happens. Keep each prompt under 15 words and vary them every time (random seed: ' + Math.random().toString(36).slice(2, 7) + ').',
    'Return JSON only: {"prompts":["…","…","…","…","…"]}'].join('\n');
  AI.warmupFeedbackPrompt = (pairs) => ['kind:warmfb', LEARNER,
    'Below are 5 quick spoken answers (speech-to-text; ignore mis-hearings). For each, write how a fluent, educated speaker would naturally say the SAME idea in one or two sentences. If an answer is empty or off-topic, give a short model answer instead.',
    pairs.map((x, i) => (i + 1) + '. PROMPT: ' + x.prompt + '\n   ANSWER: ' + (x.answer || '(no answer)')).join('\n'),
    'Return JSON only: {"items":[{"prompt":"…","natural":"…"}, … 5 items]}'].join('\n');
  AI.questionPrompt = (avoid, level) => ['kind:question', LEARNER,
    'Write ONE fresh discussion question for a 60–90 second spoken answer at level ' + level + '. Rotate widely across: society, culture, films and books, sport, technology, ethics, everyday life, hypotheticals ("What would happen if…"), persuading someone, explaining how something works. It should need a view plus reasons, not facts. Do not repeat or closely resemble any of these previous questions:',
    (avoid || []).slice(0, 60).map(q => '- ' + q).join('\n') || '(none yet)',
    'Return JSON only: {"question":"…","level":"' + level + '"}'].join('\n');
  AI.comparePrompt = ({ question, first, polished, second }) => ['kind:compare', LEARNER,
    'The learner answered a question, saw a polished version, then answered again. Compare the second attempt with the first.',
    'QUESTION: ' + question, 'FIRST: ' + first, 'POLISHED MODEL: ' + polished, 'SECOND: ' + second,
    'Return JSON only: {"improved":"one or two specific sentences on what got better, quoting their words","next":"one specific thing to try next time"}'].join('\n');

  AI.practicePrompt = (step, type) => ['kind:practice', LEARNER,
    'Create ONE practice item for the course step "' + step.title + '". Skill being practised: ' + step.skill,
    type === 'analyse' ? 'Type ANALYSE: write an invented, realistic everyday passage of 50–90 words (an opinion, a news-style claim, a conversation or an advert) that contains the issue this skill targets, plus a short instruction telling the learner what to find and say aloud.'
      : type === 'rewrite' ? 'Type REWRITE: write a clumsy, vague, wordy or badly structured passage of 40–80 words (as someone might actually say it) plus an instruction to say it better aloud using this skill.'
      : 'Type SPEAK: write a fresh speaking prompt (a question or situation) that makes the learner apply this skill in a 45–60 second spoken answer. No passage needed.',
    'Never use real people, real organisations or real statistics; general topics only (random seed: ' + Math.random().toString(36).slice(2, 7) + ').',
    'Return JSON only: {"prompt":"instruction or question","material":"the passage, or empty string for SPEAK"}'].join('\n');

  const transcript = (rp, turns) => turns.map(t => (t.who === 'me' ? 'LEARNER: ' : rp.title.toUpperCase() + ' PARTNER: ') + t.text).join('\n');
  AI.rpTurnPrompt = (rp, turns) => ['kind:rp_turn', LEARNER,
    'You are role-playing ' + rp.role + '. Setting: ' + rp.setting + ' The learner\'s goal: ' + rp.goal,
    'Stay in character. Reply naturally in 1–3 spoken sentences, the way a real person would, and keep the conversation moving with a question, a push-back or a new point. Do not correct the learner\'s English — that comes later. The learner\'s lines are speech-to-text; ignore mis-hearings.',
    'CONVERSATION SO FAR:', transcript(rp, turns),
    'Return JSON only: {"reply":"your next line"}'].join('\n');
  AI.rpReportPrompt = (rp, turns) => ['kind:rp_report', LEARNER,
    'The learner just finished this role-play. Their goal was: ' + rp.goal + ' Review ONLY the learner\'s lines (speech-to-text; ignore mis-hearings and pronunciation).',
    transcript(rp, turns),
    'Return JSON only: {"best":["3 short specific things they did well"],"rewrites":[{"said":"a line they said","better":"how a fluent, educated speaker would say the same thing"} — up to 3],"issues":[{"said":"…","better":"…","why":"one line","cat":"' + AI.CATS.join('|') + '"} — up to 3 recurring errors or habits worth practising]}'].join('\n');

  function fire() { subs.forEach(f => { try { f(AI); } catch (e) {} }); }
  TS.AI = AI;
})();
