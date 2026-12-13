/* THINK & SPEAK — Curriculum part 1: Section 1 "Foundations" (lessons 1–10)
   Exercise types: mcq, order, match, spot, listen, write, speak, scenario
   All content is original and stored locally. */
window.TS = window.TS || {};
TS.PILLARS = {
  think:  { name: 'Think Clearly',        short: 'Think',   color: '#0EA5A4', icon: '◆' },
  artic:  { name: 'Articulation',         short: 'Express', color: '#7C5CFF', icon: '❖' },
  speak:  { name: 'Spoken English',       short: 'Speak',   color: '#F2762E', icon: '●' },
  words:  { name: 'Word Power',           short: 'Words',   color: '#E2477E', icon: '✦' },
  social: { name: 'Social Intelligence',  short: 'Social',  color: '#2F7CF6', icon: '▲' }
};
TS.SECTIONS = [
  { id: 1, title: 'Foundations', level: 'A2', blurb: 'Pause, think, and say one clear thing.' },
  { id: 2, title: 'Building Blocks', level: 'B1', blurb: 'Give reasons, tell stories, handle feedback.' },
  { id: 3, title: 'Confident Communicator', level: 'B2', blurb: 'Meetings, interviews, negotiation and tough questions.' }
];

TS.LESSONS = [
/* ---------------- 1 ---------------- */
{ id: 't1', pillar: 'think', section: 1, level: 'A2', title: 'Think Before You Speak',
  objective: 'Use a short pause to find out what is really being asked before you answer.',
  learn: [
    { h: 'Why we ramble', t: 'Most unclear answers start before the first word. We begin talking while we are still deciding what we think, so the answer wanders.' },
    { h: 'The 3-second pause', t: 'A pause of two or three seconds feels long to you but normal to the listener. Use it to ask yourself: "What exactly is the question?" and "What is my main point?"' },
    { h: 'Name the real question', t: 'People often ask one question but mean another. "Are you busy?" can mean "Can you help me?" Answer the real question.' }
  ],
  example: { title: 'Same question, two answers', body: 'Q: "How was the conference?"\n✗ "Oh, well, the hotel was okay, and the traffic, and then there was a talk… I think it was good?"\n✓ "Useful. One talk on remote monitoring gave me two ideas for our clinic."' },
  takeaway: 'Pause → find the real question → choose one main point → then speak.',
  exercises: [
    { type: 'mcq', q: 'A colleague asks, "Do you have a minute?" What is the real question most likely to be?',
      options: ['Do you own a watch?', 'Can I take some of your time now to discuss something?', 'Are you going home soon?', 'Is your work finished?'],
      answer: 1, why: 'This is an indirect request. The person wants your attention for something. A good reply is "Yes, what\'s up?" or "In ten minutes?"' },
    { type: 'mcq', q: 'Which thought is the most useful during a short pause before answering?',
      options: ['"Everyone is looking at me."', '"What is my one main point?"', '"I must use difficult words."', '"I should speak immediately."'],
      answer: 1, why: 'Choosing one main point gives your answer a direction. The other thoughts increase stress without helping the answer.' },
    { type: 'order', mode: 'ideas', q: 'Put the steps of a thoughtful answer in order.',
      items: ['Listen to the whole question', 'Pause for two or three seconds', 'Decide your main point', 'Say the main point first', 'Add one reason or example'],
      why: 'Listen fully, pause, decide, then lead with your point. Details come after the point, not before.' },
    { type: 'mcq', q: 'Your manager asks, "Why is the report late?" Which answer addresses the real question best?',
      options: ['"Reports are always difficult, and there were many things happening this week…"', '"It is late because the lab data arrived yesterday. I will send it by 4 pm today."', '"Sorry, sorry, I know, I am really sorry."', '"Other people\'s reports are also late."'],
      answer: 1, why: 'The manager wants a reason and, by implication, a new time. Answer B gives both in two sentences.' },
    { type: 'speak', q: 'Pause, then answer in 30 seconds', prompt: 'What did you do yesterday that was useful? Pause for three seconds first. Then give one main point and one detail.', seconds: 30,
      tips: ['Take a real 3-second pause before speaking', 'Start with: "The most useful thing I did was…"', 'Stop after one detail'] }
  ] },

/* ---------------- 2 ---------------- */
{ id: 's1', pillar: 'speak', section: 1, level: 'A2', title: 'Introducing Yourself',
  objective: 'Introduce yourself naturally in three short parts: who you are, what you do, one personal detail.',
  learn: [
    { h: 'The 3-part introduction', t: '1. Name: "Hi, I\'m Ravi."\n2. Role: "I work as a pharmacist at City Hospital."\n3. A hook: "I recently started learning the guitar."' },
    { h: 'Keep it a conversation', t: 'End by turning to the other person: "How about you?" or "What brings you here?" An introduction is the start of a conversation, not a speech.' },
    { h: 'Natural, not formal', t: '"My good name is…" and "Myself Ravi" sound unnatural in international English. Say "I\'m Ravi" or "My name is Ravi."' }
  ],
  example: { title: 'At a workshop', body: '"Hi, I\'m Meera. I teach biology at a college in Pune. I\'m here because I want to use more case studies in class. What about you?"' },
  takeaway: 'Name → role → one interesting detail → question back.',
  exercises: [
    { type: 'mcq', q: 'Which introduction sounds most natural?',
      options: ['"Myself Arjun, from Delhi."', '"My good name is Arjun."', '"Hi, I\'m Arjun. I\'m from Delhi."', '"I am Arjun, I am the person from Delhi."'],
      answer: 2, why: '"Hi, I\'m Arjun" is short and natural everywhere. "Myself Arjun" and "My good name" are regional patterns that can sound odd to international listeners.' },
    { type: 'order', mode: 'words', q: 'Build the sentence.',
      items: ['I', 'work', 'as', 'an', 'engineer', 'in', 'Chennai'],
      why: '"I work as + job" is a common, natural pattern: "I work as an engineer in Chennai."' },
    { type: 'spot', q: 'Tap the word that is wrong.',
      words: ['I', 'am', 'working', 'here', 'since', 'two', 'years.'], answer: [1, 4],
      fix: 'I have been working here for two years.', why: 'Two things are wrong. Use "for" with a length of time (two years) and "since" with a starting point (since 2022). And for something that started in the past and continues now, use "have been working", not "am working". Tapping either error counts.' },
    { type: 'mcq', q: 'You finished your introduction. What is the best way to continue the conversation?',
      options: ['Stay silent and wait.', '"So, what brings you here?"', '"That is all about me."', 'Repeat your name.'],
      answer: 1, why: 'A question back invites the other person to speak and turns an introduction into a conversation.' },
    { type: 'listen', say: 'Hi, I am Leena. I work as a nurse in the children\'s ward, and on weekends I teach dance.', q: 'What does Leena do on weekends?',
      options: ['She works in the ward', 'She teaches dance', 'She studies nursing', 'She travels'], answer: 1,
      why: 'She said "on weekends I teach dance". Her job is a nurse in the children\'s ward.' },
    { type: 'speak', q: 'Introduce yourself', prompt: 'Introduce yourself as if you are meeting someone at a workshop. Use the 3 parts and end with a question.', seconds: 30,
      tips: ['"Hi, I\'m …"', '"I work as … at …"', '"Recently I…" / "In my free time I…"', 'End with "How about you?"'] }
  ] },

/* ---------------- 3 ---------------- */
{ id: 'w1', pillar: 'words', section: 1, level: 'A2', title: 'Words for Opinions',
  objective: 'Use five words that make opinions sound clear and measured.',
  words: ['perspective', 'convinced', 'doubt', 'suggest', 'reasonable'],
  learn: [
    { h: 'Beyond "I think"', t: '"I think" is fine, but using it in every sentence sounds repetitive. Small changes make you sound more thoughtful.' },
    { h: 'Strength of opinion', t: 'Strong: "I\'m convinced that…"\nMedium: "I believe…", "It seems reasonable to…"\nSoft: "I suggest…", "I doubt that…"' }
  ],
  example: { title: 'In a discussion', body: '"From my perspective, the new timetable is reasonable. I doubt it will work for night staff, though, so I suggest a separate rota for them."' },
  takeaway: 'Match the word to how sure you are.',
  exercises: [
    { type: 'match', q: 'Match each word to its meaning.',
      pairs: [['perspective', 'a way of seeing something'], ['convinced', 'completely sure'], ['doubt', 'feel unsure that something is true'], ['suggest', 'put forward an idea'], ['reasonable', 'fair and sensible']],
      why: 'These five words let you show how strongly you hold an opinion.' },
    { type: 'mcq', q: 'Complete: "I\'m ___ that regular exercise improves mood; I\'ve seen it in myself for years."',
      options: ['doubt', 'convinced', 'suggest', 'perspective'], answer: 1,
      why: '"Convinced" shows strong certainty, which fits "I\'ve seen it for years". "I\'m doubt" is not grammatical.' },
    { type: 'mcq', q: 'Which sentence uses "suggest" correctly?',
      options: ['"I suggest you to rest."', '"I suggest that you rest."', '"I suggest resting you."', '"I am suggest rest."'],
      answer: 1, why: 'Correct patterns: "I suggest that you rest" or "I suggest resting". "Suggest you to" is a very common error.' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['I', 'have', 'a', 'doubt', 'about', 'the', 'meeting', 'time.'], answer: 3,
      fix: 'I have a question about the meeting time.', why: 'In international English, "doubt" means uncertainty that something is true. When you simply want information, say "question".' },
    { type: 'write', q: 'Use the words', prompt: 'Write two sentences about working from home. Use "perspective" and one of: convinced / doubt / reasonable.',
      model: 'From my perspective, working from home is reasonable for focused tasks. However, I doubt it works well for training new staff.',
      checks: ['Used "perspective" correctly', 'Used a second target word', 'Gave a clear opinion', 'Two complete sentences'], minWords: 12 },
    { type: 'speak', q: 'Speaking challenge', prompt: 'Should schools start later in the morning? Give your opinion using "From my perspective…" and "I doubt…".', seconds: 30,
      tips: ['"From my perspective, …"', '"I doubt that…"', 'Add one reason'] }
  ] },

/* ---------------- 4 ---------------- */
{ id: 'a1', pillar: 'artic', section: 1, level: 'A2', title: 'Point First',
  objective: 'Start answers with your main point, then add support.',
  learn: [
    { h: 'Listeners want the point', t: 'In conversation, people decide in the first few seconds whether they understand you. If you start with background, they get lost.' },
    { h: 'Answer first, story later', t: 'Q: "Should we hire her?"\nPoint first: "Yes. She solved the case study fastest and explained it clearly."\nNot: "So, first she came in, and then we talked about her college…"' },
    { h: 'The one-sentence test', t: 'If someone stopped you after one sentence, would they know your answer? If not, move your point to the front.' }
  ],
  example: { title: 'Asked: "Can we finish by Friday?"', body: '✓ "Probably not. We need two more days for testing. Monday is realistic."' },
  takeaway: 'First sentence = your answer.',
  exercises: [
    { type: 'mcq', q: 'Q: "Did you like the movie?" Which answer is point first?',
      options: ['"So we reached late, and the parking was full, and…"', '"Yes, mostly. The story was strong, though it was too long."', '"Movies these days are all similar."', '"Which movie do you mean?"'], answer: 1,
      why: 'B gives the answer ("Yes, mostly") immediately, then the reasons.' },
    { type: 'order', mode: 'ideas', q: 'Arrange this answer to "Should we buy the new software?" in point-first order.',
      items: ['Yes, I think we should buy it.', 'It would save each person about an hour a day.', 'For example, reports that take 40 minutes now take 5.', 'So the cost would be recovered within three months.'],
      why: 'Answer → reason → example → consequence. The listener knows your position from the first sentence.' },
    { type: 'mcq', q: 'Which first sentence passes the one-sentence test for "How was the interview?"',
      options: ['"Well, I woke up early and…"', '"It went well. I think they liked my project work."', '"Interviews are always stressful."', '"I wore my blue shirt."'], answer: 1,
      why: 'Only B tells the listener how it went in the first sentence.' },
    { type: 'write', q: 'Rewrite point first', prompt: 'Rewrite this answer so the point comes first:\n"The bus was late, then it rained, and the shop was closed, so I couldn\'t buy the cake for the party."',
      model: 'I couldn\'t buy the cake for the party. The bus was late, and by the time I got there the shop was closed.',
      checks: ['First sentence states the result', 'Reasons come after', 'Shorter than the original'], minWords: 10 },
    { type: 'speak', q: 'Point first in 20 seconds', prompt: 'Is it better to live in a big city or a small town? Your first sentence must be your answer.', seconds: 20,
      tips: ['"I\'d prefer a … because …"', 'One reason only', 'Stop when you have said it'] }
  ] },

/* ---------------- 5 ---------------- */
{ id: 'c1', pillar: 'social', section: 1, level: 'A2', title: 'First Meetings & Small Talk',
  objective: 'Start and keep a light conversation with someone new.',
  learn: [
    { h: 'Small talk has a job', t: 'Small talk is not meaningless. It shows you are friendly and finds common ground before serious topics.' },
    { h: 'Ask open questions', t: 'Closed: "Is this your first time here?" → "Yes."\nOpen: "What brings you here?" → a story. Open questions start with what, how, why.' },
    { h: 'Answer + add + ask', t: 'When asked something, answer, add one detail, then ask back. "Where are you from?" → "Ahmedabad. It\'s very hot right now! Where are you based?"' }
  ],
  example: { title: 'Tea break at a seminar', body: 'A: "Did you enjoy the first session?"\nB: "Yes, especially the part on sleep. I didn\'t know naps could be that useful. Which session are you going to next?"' },
  takeaway: 'Answer + add a detail + ask back.',
  exercises: [
    { type: 'mcq', q: 'Which question will most likely start a real conversation?',
      options: ['"Is it hot today?"', '"Are you a doctor?"', '"How did you get into this field?"', '"Do you like tea?"'], answer: 2,
      why: '"How did you get into this field?" is open. It invites a story, while the others can be answered with yes or no.' },
    { type: 'mcq', q: 'Someone asks, "Where are you from?" Which reply follows answer + add + ask?',
      options: ['"Surat."', '"Surat. It\'s famous for its food — have you been there?"', '"Why do you ask?"', '"I am from Surat, Gujarat, India, Asia."'], answer: 1,
      why: 'B answers, adds an interesting detail, and asks back, which gives the other person an easy way to continue.' },
    { type: 'scenario', id: 'sc_meet' },
    { type: 'speak', q: 'Small-talk practice', prompt: 'Imagine someone at a wedding asks, "So, how do you know the couple?" Answer, add one detail, and ask a question back.', seconds: 25,
      tips: ['Answer in one sentence', 'Add one fun or specific detail', 'Ask back: "And you?" / "How about you?"'] }
  ] },

/* ---------------- 6 ---------------- */
{ id: 't2', pillar: 'think', section: 1, level: 'A2', title: 'Fact, Opinion or Assumption?',
  objective: 'Separate facts, opinions and hidden assumptions in what you hear.',
  learn: [
    { h: 'Three kinds of statement', t: 'Fact: can be checked. "The train left at 9:10."\nOpinion: a judgement. "The train service is terrible."\nAssumption: something taken as true without checking. "He didn\'t reply, so he must be angry."' },
    { h: 'Why it matters', t: 'Many arguments happen because people treat an assumption as a fact. Clear thinkers ask: "How do we know this?"' }
  ],
  example: { title: 'At work', body: '"Sales fell 10% in March (fact). The new ad was a mistake (opinion). Customers obviously hated it (assumption — we haven\'t asked them)."' },
  takeaway: 'Ask: Can it be checked? Is it a judgement? Is it unproven?',
  exercises: [
    { type: 'match', q: 'Match each statement to its type.',
      pairs: [['The meeting started at 10:15.', 'Fact'], ['That was a boring meeting.', 'Opinion'], ['She left early, so she must be unhappy with the plan.', 'Assumption']],
      why: 'Times can be checked (fact). "Boring" is a judgement (opinion). Leaving early could have many causes (assumption).' },
    { type: 'mcq', q: '"My friend hasn\'t texted back in two hours. She must be upset with me." What is the assumption?',
      options: ['That two hours have passed', 'That the silence means she is upset', 'That she has a phone', 'That I sent a text'], answer: 1,
      why: 'She could be busy, driving, or asleep. "Silence = upset" is an assumption that has not been checked.' },
    { type: 'mcq', q: 'Which question best tests an assumption?',
      options: ['"Who is to blame?"', '"What evidence do we have for that?"', '"Why are you always negative?"', '"Can we move on?"'], answer: 1,
      why: 'Asking for evidence calmly separates what is known from what is guessed.' },
    { type: 'mcq', q: 'Situation: A new café is empty at 11 am on a Monday. A friend says, "This café will close soon." What is the most logical conclusion?',
      context: 'Evidence: one visit, a weekday morning.',
      options: ['The café will definitely close.', 'The food must be bad.', 'We cannot conclude much from one quiet weekday morning.', 'Cafés never succeed.'], answer: 2,
      why: 'One observation at a quiet time is weak evidence. A clear thinker would want more data, such as evenings and weekends.' },
    { type: 'write', q: 'Spot the assumption', prompt: 'Read: "Rahul was quiet in the meeting. He clearly doesn\'t care about the project."\nWrite the assumption, and give two other possible explanations.',
      model: 'Assumption: being quiet means not caring. Other explanations: he may have been tired or unwell, or he may prefer to think before speaking and share ideas later.',
      checks: ['Named the assumption', 'Gave two alternative explanations', 'Did not judge Rahul'], minWords: 15 }
  ] },

/* ---------------- 7 ---------------- */
{ id: 's2', pillar: 'speak', section: 1, level: 'A2', title: 'Asking Questions & Clarifying',
  objective: 'Form questions correctly and ask for clarification without feeling awkward.',
  learn: [
    { h: 'Question word order', t: 'Question word + helper verb + subject + verb.\n"Where do you work?" (not "Where you work?")\n"What did she say?" (not "What she said?")' },
    { h: 'Clarifying is a strength', t: 'Good communicators check understanding. Useful phrases:\n"Sorry, could you say that again?"\n"Do you mean…?"\n"Just to check, you want it by Friday?"' },
    { h: 'Indirect questions are softer', t: '"Could you tell me where the lab is?" — note the order: "where the lab is", not "where is the lab".' }
  ],
  example: { title: 'Taking instructions', body: '"Just to check I\'ve understood — you want the summary on one page, and the figures in a separate file?"' },
  takeaway: 'Wh- + do/does/did + subject + verb. Check, don\'t guess.',
  exercises: [
    { type: 'order', mode: 'words', q: 'Build the question.', items: ['Where', 'did', 'you', 'park', 'the', 'car?'],
      why: 'Wh- word + did + subject + base verb: "Where did you park the car?"' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['Could', 'you', 'tell', 'me', 'where', 'is', 'the', 'pharmacy?'], answer: 5,
      fix: 'Could you tell me where the pharmacy is?', why: 'In indirect questions, use statement order: "where the pharmacy is".' },
    { type: 'mcq', q: 'You didn\'t catch a number on a call. What is the most natural thing to say?',
      options: ['"What?"', '"Repeat."', '"Sorry, could you repeat the number?"', '"You are not clear."'], answer: 2,
      why: 'C is polite and specific. It asks only for the part you missed.' },
    { type: 'mcq', q: 'Which question is correct?',
      options: ['"What time the shop opens?"', '"What time does the shop open?"', '"What time does the shop opens?"', '"What time shop is open?"'], answer: 1,
      why: 'With "does", the main verb stays in base form: "does … open".' },
    { type: 'listen', say: 'Please send the final slides to Priya by Thursday evening, not to me.', q: 'Which clarifying question shows you understood?',
      options: ['"So I send the slides to you on Thursday?"', '"Just to check — the final slides go to Priya by Thursday evening?"', '"Slides are final?"', '"Who is Priya?"'], answer: 1,
      why: 'The instruction was: final slides → Priya → by Thursday evening. B repeats all three details.' },
    { type: 'speak', q: 'Clarify out loud', prompt: 'Your boss says, "Can you handle the visitors next week?" Ask two clarifying questions.', seconds: 25,
      tips: ['"Just to check, do you mean…?"', '"Which day…?" / "How many…?"', 'Use correct question order'] }
  ] },

/* ---------------- 8 ---------------- */
{ id: 'a2', pillar: 'artic', section: 1, level: 'A2', title: 'The PREP Framework',
  objective: 'Structure an opinion using Point, Reason, Example, Point.',
  learn: [
    { h: 'P-R-E-P', t: 'Point: your opinion in one sentence.\nReason: why you think so.\nExample: one concrete case.\nPoint: repeat your opinion briefly to close.' },
    { h: 'Why it works', t: 'Listeners can follow a clear start, a reason, proof, and a clear finish. It also stops you from wandering.' },
    { h: 'Useful starters', t: 'P: "I believe…" R: "The main reason is…" E: "For example,…" P: "So overall,…"' }
  ],
  example: { title: '"Should children learn to cook?"', body: 'P: Yes, every child should learn basic cooking.\nR: It builds independence and healthier habits.\nE: My nephew learned to make dal at twelve, and now he cooks when his parents work late.\nP: So cooking is a life skill worth teaching early.' },
  takeaway: 'Point → Reason → Example → Point.',
  exercises: [
    { type: 'order', mode: 'ideas', q: 'Arrange this PREP answer to "Is reading books still useful?"',
      items: ['Yes, reading books is still very useful.', 'The main reason is that books train deep focus.', 'For example, after a month of reading daily, I could concentrate in long meetings more easily.', 'So reading is worth the time, even in a digital world.'],
      why: 'Point → Reason → Example → Point. The final point restates the opinion and closes the answer.' },
    { type: 'mcq', q: 'Which sentence is a good EXAMPLE for "Public transport should be free"?',
      options: ['"I strongly believe this."', '"My cousin stopped driving to work once buses in her city became free."', '"Transport is important."', '"So it should be free."'], answer: 1,
      why: 'An example is specific and concrete, such as a place, a person or an event. The others are a point or a general statement.' },
    { type: 'mcq', q: 'What is the purpose of the final P?',
      options: ['To add a new argument', 'To restate your position and close clearly', 'To ask a question', 'To apologise'], answer: 1,
      why: 'The final point signals that you have finished and reminds the listener of your position.' },
    { type: 'write', q: 'Your PREP answer', prompt: 'Do you think social media is good or bad for society? Answer with PREP.', fields: ['Point', 'Reason', 'Example', 'Point'],
      model: 'P: Overall, social media does more harm than good for society.\nR: The main reason is that it rewards outrage, so people see the most extreme views.\nE: For example, a calm news story gets little attention, but an angry post about it can be shared thousands of times in an hour.\nP: So unless we use it carefully, social media pushes society towards division.',
      checks: ['Point states a clear position', 'Reason explains why', 'Example is specific', 'Final point closes without new ideas', 'Each part is 1–2 sentences'], minWords: 30 },
    { type: 'speak', q: 'Say your PREP', prompt: 'Now say a PREP answer aloud: "Should mobile phones be allowed in classrooms?"', seconds: 45,
      tips: ['P: "I believe…"', 'R: "The main reason is…"', 'E: "For example…"', 'P: "So overall…"'] }
  ] },

/* ---------------- 9 ---------------- */
{ id: 'w2', pillar: 'words', section: 1, level: 'A2', title: 'Transition Words',
  objective: 'Connect ideas with however, therefore, in addition, for instance and as a result.',
  words: ['however', 'therefore', 'in addition', 'for instance', 'as a result'],
  learn: [
    { h: 'Signposts for listeners', t: 'Transition words tell the listener what is coming: a contrast, a result, an extra point, or an example.' },
    { h: 'Five essentials', t: 'Contrast: however\nResult: therefore, as a result\nAdding: in addition\nExample: for instance' }
  ],
  example: { title: 'Connected speech', body: '"The new system is faster. However, it is expensive. In addition, staff need training. Therefore, I suggest we pilot it in one department first."' },
  takeaway: 'Transitions = signposts. Use them to guide the listener.',
  exercises: [
    { type: 'match', q: 'Match each transition to its job.',
      pairs: [['however', 'shows contrast'], ['therefore', 'shows a logical conclusion'], ['in addition', 'adds another point'], ['for instance', 'introduces an example'], ['as a result', 'shows a consequence']],
      why: 'Each transition tells the listener how the next idea relates to the last one.' },
    { type: 'mcq', q: '"The road was flooded. ___, we took the longer route."',
      options: ['However', 'For instance', 'As a result', 'In addition'], answer: 2,
      why: 'Taking the longer route is a consequence of the flood, so "As a result" fits.' },
    { type: 'mcq', q: '"The phone has a great camera. ___, the battery is weak."',
      options: ['Therefore', 'However', 'For instance', 'As a result'], answer: 1,
      why: 'A good camera and a weak battery are contrasting points, so "However" fits.' },
    { type: 'mcq', q: '"Many fruits are rich in vitamin C. ___, oranges and guavas."',
      options: ['For instance', 'However', 'Therefore', 'As a result'], answer: 0,
      why: 'Oranges and guavas are examples, so "For instance" fits.' },
    { type: 'write', q: 'Connect the ideas', prompt: 'Join these ideas using at least two transitions:\n• Our team is small.\n• We finished the project early.\n• We will get a bonus.',
      model: 'Our team is small. However, we finished the project early. As a result, we will get a bonus.',
      checks: ['Used at least two transitions', 'Each transition fits the logic', 'Ideas are in a sensible order'], minWords: 12 },
    { type: 'speak', q: 'Speaking challenge', prompt: 'Talk about your city for 30 seconds. Use "however", "in addition" and "for instance".', seconds: 30,
      tips: ['Start with something positive', '"However…" for a problem', '"For instance…" for a specific place or example'] }
  ] },

/* ---------------- 10 ---------------- */
{ id: 'c2', pillar: 'social', section: 1, level: 'A2', title: 'Disagreeing Politely',
  objective: 'Disagree respectfully without damaging the relationship.',
  learn: [
    { h: 'Acknowledge, then add', t: 'Show you heard the other person before you disagree: "I see your point, but…" or "That\'s fair. At the same time…"' },
    { h: 'Disagree with ideas, not people', t: '✗ "You\'re wrong."\n✓ "I see it differently."\n✗ "That\'s a stupid plan."\n✓ "I\'m worried this plan might cost too much."' },
    { h: 'Soften with "I"', t: 'Use "I" statements and words such as "might" and "perhaps". They sound confident but not aggressive.' }
  ],
  example: { title: 'In a team meeting', body: '"I understand why we want to launch in June. My concern is that testing won\'t be finished. Could we look at a July launch?"' },
  takeaway: 'Acknowledge → state your view with "I" → suggest a way forward.',
  exercises: [
    { type: 'mcq', q: 'Which response disagrees most politely?',
      options: ['"No, that\'s wrong."', '"I see your point, but I think the cost is too high."', '"Whatever you say."', '"You never think things through."'], answer: 1,
      why: 'B acknowledges the other view and then gives a specific reason. The others either attack, give in, or end the discussion.' },
    { type: 'order', mode: 'ideas', q: 'Arrange a polite disagreement.',
      items: ['That\'s a fair point about saving time.', 'My concern is that customers may find it confusing.', 'Could we test it with a small group first?'],
      why: 'Acknowledge → concern → suggestion. This keeps the discussion moving forward.' },
    { type: 'mcq', q: 'Which phrase attacks the person rather than the idea?',
      options: ['"I\'m not sure this will work."', '"I see it differently."', '"You obviously don\'t understand."', '"Could we consider another option?"'], answer: 2,
      why: '"You obviously don\'t understand" judges the person. The others discuss the idea.' },
    { type: 'scenario', id: 'sc_disagree' },
    { type: 'speak', q: 'Disagree politely', prompt: 'A friend says, "Exams are the best way to measure students." Disagree politely: acknowledge, give your view, suggest an alternative.', seconds: 35,
      tips: ['"I see why you say that…"', '"My view is…"', '"Maybe a mix of… would work better."'] }
  ] }
];
