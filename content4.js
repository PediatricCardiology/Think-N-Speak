/* THINK & SPEAK — Word bank, conversation simulations, speaking studio prompts, warm-ups, placement test */

/* Each word is taught through: meaning, simple explanation, example, real-life usage, practice (in its lesson), speaking challenge. */
TS.WORDS = {
  'perspective': { pos: 'noun', meaning: 'a way of seeing or thinking about something', simple: 'Your point of view.', ex: 'From a patient\'s perspective, the waiting room is the first impression of the hospital.', usage: 'Use "From my perspective, …" to start an opinion politely.', speak: 'Describe your city from a tourist\'s perspective.' },
  'convinced': { pos: 'adjective', meaning: 'completely sure that something is true', simple: 'You have no doubt.', ex: 'I\'m convinced that walking after dinner helps me sleep.', usage: '"I\'m convinced that…" — for strong opinions you can support.', speak: 'Say one thing you are convinced about and why.' },
  'doubt': { pos: 'verb/noun', meaning: 'to feel unsure whether something is true or will happen', simple: 'You think it is probably not true.', ex: 'I doubt the train will be on time in this rain.', usage: 'For a simple query, say "I have a question", not "I have a doubt".', speak: 'Say something you doubt will happen this year.' },
  'suggest': { pos: 'verb', meaning: 'to put forward an idea for others to consider', simple: 'Offer an idea.', ex: 'I suggest that we start the meeting ten minutes earlier.', usage: '"I suggest (that) we…" or "I suggest …ing". Never "suggest you to".', speak: 'Suggest a weekend plan to a friend.' },
  'reasonable': { pos: 'adjective', meaning: 'fair, sensible and acceptable', simple: 'Makes sense; not extreme.', ex: '₹500 seems a reasonable price for a two-hour workshop.', usage: 'Common for prices, requests and decisions.', speak: 'Describe a reasonable rule for children\'s screen time.' },
  'however': { pos: 'transition', meaning: 'used to introduce a contrasting statement', simple: 'But (more formal).', ex: 'The hotel was clean. However, it was far from the station.', usage: 'Often at the start of a sentence, followed by a comma.', speak: 'Say one good and one bad thing about your phone using "however".' },
  'therefore': { pos: 'transition', meaning: 'for that reason; as a logical result', simple: 'So (more formal).', ex: 'The roads are flooded. Therefore, schools are closed today.', usage: 'Use when the second idea follows logically from the first.', speak: 'Give a reason and a conclusion using "therefore".' },
  'in addition': { pos: 'transition', meaning: 'also; as an extra point', simple: 'And also.', ex: 'The course is free. In addition, you get a certificate.', usage: 'Adds a point of the same kind.', speak: 'Give two benefits of exercise using "in addition".' },
  'for instance': { pos: 'transition', meaning: 'for example', simple: 'Here is an example.', ex: 'Some fruits are high in fibre — for instance, guavas and pears.', usage: 'Introduces a specific example after a general statement.', speak: 'Name a habit that saves time and give an instance.' },
  'as a result': { pos: 'transition', meaning: 'because of this', simple: 'This happened because of that.', ex: 'He practised daily. As a result, his speaking improved quickly.', usage: 'Links a cause to a consequence.', speak: 'Describe a change in your life and its result.' },
  'reliable': { pos: 'adjective', meaning: 'able to be trusted to work or behave well', simple: 'You can count on it.', ex: 'She\'s the most reliable person on our team; she never misses a deadline.', usage: 'For people, machines and information sources.', speak: 'Describe something reliable that you use every day.' },
  'remarkable': { pos: 'adjective', meaning: 'unusual in a way that deserves attention', simple: 'Surprisingly impressive.', ex: 'Her recovery after the accident was remarkable.', usage: 'Stronger and more specific than "good".', speak: 'Talk about a remarkable person you have met.' },
  'tedious': { pos: 'adjective', meaning: 'too long, slow or repetitive and therefore boring', simple: 'Boring because it goes on and on.', ex: 'Entering the same data in three systems is tedious.', usage: 'For tasks, journeys, processes.', speak: 'Describe a tedious task and how you could make it easier.' },
  'vague': { pos: 'adjective', meaning: 'not clear, detailed or exact', simple: 'Unclear.', ex: 'His answer was vague — he never said when he would finish.', usage: 'For answers, instructions, memories, plans.', speak: 'Turn a vague plan into a specific one, aloud.' },
  'thorough': { pos: 'adjective', meaning: 'careful and complete, with attention to every detail', simple: 'Checks everything.', ex: 'The inspector did a thorough check of the kitchen.', usage: 'Pronounced "THUH-ruh". Often "a thorough check/review/job".', speak: 'Describe how you would do a thorough job of packing for a trip.' },
  'frustrated': { pos: 'adjective', meaning: 'annoyed because you cannot do or change something', simple: 'Annoyed because something blocks you.', ex: 'I get frustrated when the Wi-Fi drops during a call.', usage: '"Frustrated with/by something".', speak: 'Describe a situation that frustrates you and how you handle it.' },
  'relieved': { pos: 'adjective', meaning: 'happy because a worry or problem has ended', simple: 'The worry is gone.', ex: 'I was relieved when the flight finally landed.', usage: '"Relieved to hear/see…", "relieved that…".', speak: 'Talk about a time you felt relieved.' },
  'anxious': { pos: 'adjective', meaning: 'worried and nervous about something that might happen', simple: 'Worried about the future.', ex: 'She felt anxious before her driving test.', usage: '"Anxious about something".', speak: 'Describe how you calm yourself when you feel anxious.' },
  'grateful': { pos: 'adjective', meaning: 'feeling or showing thanks', simple: 'Thankful.', ex: 'I\'m grateful for your patience this week.', usage: '"Grateful for something", "grateful to someone".', speak: 'Name three things you are grateful for today.' },
  'overwhelmed': { pos: 'adjective', meaning: 'feeling there is too much to deal with', simple: 'Too much at once.', ex: 'New parents often feel overwhelmed in the first few weeks.', usage: '"Overwhelmed by/with work, emotions, choices".', speak: 'Explain what you do when you feel overwhelmed.' },
  'prioritise': { pos: 'verb', meaning: 'to decide what is most important and deal with it first', simple: 'Do the most important thing first.', ex: 'Let\'s prioritise the safety issues before the paperwork.', usage: 'British spelling "prioritise"; American "prioritize".', speak: 'Explain how you prioritise your tasks on a busy day.' },
  'feasible': { pos: 'adjective', meaning: 'possible and practical to do', simple: 'Can realistically be done.', ex: 'Is it feasible to finish the renovation before Diwali?', usage: '"Is it feasible to…?" is common in planning.', speak: 'Discuss whether a 4-day work week is feasible in your field.' },
  'clarify': { pos: 'verb', meaning: 'to make something clearer or easier to understand', simple: 'Make clear.', ex: 'Could you clarify which form I need to fill in?', usage: '"Just to clarify, …" to check understanding.', speak: 'Ask someone to clarify an instruction, politely.' },
  'follow up': { pos: 'phrasal verb', meaning: 'to take further action or check on something later', simple: 'Check back later.', ex: 'I\'ll follow up with the supplier tomorrow.', usage: '"Follow up with someone on something". Noun: "a follow-up".', speak: 'Leave a voice message following up on a job application.' },
  'implement': { pos: 'verb', meaning: 'to put a plan or decision into action', simple: 'Make the plan happen.', ex: 'The school will implement the new timetable in June.', usage: 'For plans, policies, systems, changes.', speak: 'Describe a change you would like to implement at home.' },
  'to some extent': { pos: 'phrase', meaning: 'partly, but not completely', simple: 'Partly yes.', ex: 'To some extent, I agree that homework helps.', usage: 'Partial agreement; often followed by "but…".', speak: 'Respond "to some extent" to: "Technology makes life easier."' },
  'that\'s a fair point': { pos: 'phrase', meaning: 'I accept that what you said is reasonable', simple: 'You are right about that part.', ex: 'That\'s a fair point — the cost is high. But the long-term savings matter too.', usage: 'Acknowledges before you add your view.', speak: 'Use it in a mini-discussion about junk food in schools.' },
  'i\'m not entirely convinced': { pos: 'phrase', meaning: 'I am not fully sure that this is right', simple: 'Polite disagreement.', ex: 'I\'m not entirely convinced the new app will save time.', usage: 'Softer than "I disagree"; invites discussion.', speak: 'Politely doubt a popular opinion you\'ve heard.' },
  'it depends on': { pos: 'phrase', meaning: 'the answer changes according to something', simple: 'The answer is not the same every time.', ex: 'Whether I cycle to work depends on the weather.', usage: '"It depends on + noun" or "It depends on what/how…". Say "on", not "of".', speak: 'Answer: "Is it better to rent or buy a house?" using "it depends on".' },
  'i couldn\'t agree more': { pos: 'phrase', meaning: 'I completely agree', simple: 'Total agreement.', ex: '"Sleep is underrated." — "I couldn\'t agree more."', usage: 'Strong and natural in conversation.', speak: 'Say something you couldn\'t agree more with, and why.' }
};

/* Branching conversation simulations. Each choice: t (text), s (2 = strong, 1 = okay, 0 = weak), fb (feedback), next */
TS.SCENARIOS = {
  sc_meet: { title: 'Meeting someone new', pillar: 'social', level: 'A2', who: 'Kavya', role: 'a participant at a workshop',
    intro: 'It is the tea break at a one-day workshop. A woman standing next to you smiles.', start: 'n1',
    nodes: {
      n1: { say: 'Hi! Are you enjoying the workshop so far?', choices: [
        { t: 'Yes, a lot! The session on time management was really practical. I\'m Dev, by the way.', s: 2, fb: 'Answer + detail + your name. It gives Kavya lots to respond to.', next: 'n2' },
        { t: 'Yes.', s: 0, fb: 'A one-word answer can feel like you don\'t want to talk. Add a detail.', next: 'n2b' },
        { t: 'It is okay. Too long.', s: 1, fb: 'Honest, but starting with a complaint can feel negative to a stranger. Add something positive or a question.', next: 'n2b' } ] },
      n2: { say: 'Nice to meet you, Dev, I\'m Kavya. I loved that session too. What do you do?', choices: [
        { t: 'I\'m an accountant at a logistics company. What about you — what brings you here?', s: 2, fb: 'You answered and passed the conversation back with an open question.', next: 'n3' },
        { t: 'Accounts.', s: 0, fb: 'Too short. Try a full sentence and ask back.', next: 'n3' },
        { t: 'I work in accounts, it\'s very boring, nothing to say really, I don\'t like it much…', s: 1, fb: 'Being self-critical with a stranger makes the conversation heavy. Keep it light.', next: 'n3' } ] },
      n2b: { say: 'Oh, okay. I\'m Kavya. So… what do you do?', choices: [
        { t: 'Sorry, I\'m Dev! I\'m an accountant. How about you?', s: 2, fb: 'Good recovery: you introduced yourself and asked back.', next: 'n3' },
        { t: 'Accounts.', s: 0, fb: 'Short answers make the other person do all the work.', next: 'n3' } ] },
      n3: { say: 'I run a small bakery. I\'m here because I want to plan my week better — I\'m always busy!', choices: [
        { t: 'A bakery, that\'s great! What\'s the busiest part of your week?', s: 2, fb: 'You showed interest and asked a follow-up question about what she said. That builds connection.', next: 'end' },
        { t: 'Okay. Me too.', s: 0, fb: 'This closes the topic. Pick up something she said and ask about it.', next: 'end' },
        { t: 'Bakeries have a lot of competition these days.', s: 1, fb: 'It\'s related, but it may sound discouraging. Curiosity works better than commentary.', next: 'end' } ] },
      end: { end: true, say: 'Oh, it\'s Saturdays — weddings! Let\'s find a seat together after the break.' }
    } },

  sc_disagree: { title: 'A friend disagrees with you', pillar: 'social', level: 'A2', who: 'Imran', role: 'your colleague',
    intro: 'You suggested moving the team lunch to Friday. Imran does not like the idea.', start: 'n1',
    nodes: {
      n1: { say: 'Friday? No way. Half the team leaves early on Fridays.', choices: [
        { t: 'That\'s a fair point. I suggested Friday because more people are free from meetings. Could we do Friday but start at 12:30?', s: 2, fb: 'Acknowledge → your reason → a compromise. Excellent.', next: 'n2' },
        { t: 'You always say no to everything.', s: 0, fb: 'This attacks the person and turns a lunch plan into a conflict.', next: 'n2bad' },
        { t: 'Okay, forget it then.', s: 0, fb: 'Giving up immediately means your idea, and your reason, is never heard.', next: 'n2bad' } ] },
      n2: { say: 'Hmm, 12:30 could work. But what about the people working from home on Fridays?', choices: [
        { t: 'Good question. Let\'s ask everyone in a quick poll and pick the day most people can make.', s: 2, fb: 'You turned disagreement into a shared decision with evidence.', next: 'end' },
        { t: 'They should just come.', s: 1, fb: 'It\'s direct, but it ignores a real concern. Asking people is more persuasive.', next: 'end' } ] },
      n2bad: { say: 'Hey, I was only pointing out a problem…', choices: [
        { t: 'You\'re right, sorry. I chose Friday because there are fewer meetings. What day would you suggest?', s: 2, fb: 'Great repair: apologise, explain your reason, invite his idea.', next: 'end' },
        { t: 'Whatever.', s: 0, fb: 'This damages the relationship and solves nothing.', next: 'end' } ] },
      end: { end: true, say: 'Okay, let\'s do a quick poll. Good idea.' }
    } },

  sc_request: { title: 'Asking a busy colleague for help', pillar: 'social', level: 'B1', who: 'Ms Rao', role: 'a senior colleague',
    intro: 'You need someone to check your budget sheet before tomorrow. Ms Rao is experienced but busy.', start: 'n1',
    nodes: {
      n1: { say: '(looking at her screen) Yes? What is it?', choices: [
        { t: 'Sorry to disturb you. Would you have ten minutes today to check my budget sheet? It goes to finance tomorrow.', s: 2, fb: 'Polite, specific about the time, and gives a reason.', next: 'n2' },
        { t: 'Check my budget.', s: 0, fb: 'This sounds like an order. Add a polite pattern and a reason.', next: 'n2' },
        { t: 'Umm, so, I have this thing, it\'s like a sheet, with numbers, and…', s: 0, fb: 'Point first: say what you need in the first sentence.', next: 'n2' } ] },
      n2: { say: 'Today is packed. I might manage tomorrow at 9.', choices: [
        { t: 'Tomorrow at 9 is perfect — it\'s due at 11. I\'ll highlight the three cells I\'m unsure about to save you time.', s: 2, fb: 'You accepted her limit and made the task smaller. People appreciate that.', next: 'end' },
        { t: 'But I need it today.', s: 1, fb: 'Understandable, but you didn\'t check whether tomorrow still meets your deadline.', next: 'end' },
        { t: 'Fine, I\'ll ask someone who actually helps.', s: 0, fb: 'Rude and unnecessary: she did offer help.', next: 'end' } ] },
      end: { end: true, say: 'Good. Send it tonight and I\'ll look at 9.' }
    } },

  sc_criticism: { title: 'Criticism from your manager', pillar: 'social', level: 'B1', who: 'Mr Mehta', role: 'your manager',
    intro: 'You just presented the monthly report in a team meeting. Afterwards, your manager calls you aside.', start: 'n1',
    nodes: {
      n1: { say: 'Your report today was hard to follow. People were confused.', choices: [
        { t: 'Thanks for telling me. Which part was most confusing?', s: 2, fb: 'Acknowledge and clarify. Now you can fix the real problem.', next: 'n2' },
        { t: 'Nobody told me they were confused.', s: 0, fb: 'Defensive. It may be true, but it closes the conversation.', next: 'n2' },
        { t: 'Sorry, sorry. I\'m bad at presenting.', s: 1, fb: 'Self-criticism doesn\'t help you improve. Ask for specifics instead.', next: 'n2' } ] },
      n2: { say: 'You started with forty numbers before telling us whether we met the target.', choices: [
        { t: 'I see. Next time I\'ll start with the main result — met or not met — and then show the key numbers.', s: 2, fb: 'You applied "point first" and committed to a specific next step.', next: 'end' },
        { t: 'But all the numbers are important.', s: 1, fb: 'They may be, but the listener needs the conclusion first. Consider putting details in an appendix.', next: 'end' } ] },
      end: { end: true, say: 'Exactly. Lead with the answer. Thanks for taking it well.' }
    } },

  sc_negotiate: { title: 'Negotiating a deadline', pillar: 'social', level: 'B2', who: 'Neha', role: 'a client',
    intro: 'A client wants a project delivered one week earlier than planned. Your team is already busy.', start: 'n1',
    nodes: {
      n1: { say: 'We need the full project by the 10th, not the 17th.', choices: [
        { t: 'I understand. Can you help me understand what\'s happening on the 10th?', s: 2, fb: 'You looked for the interest behind the position.', next: 'n2' },
        { t: 'Impossible.', s: 0, fb: 'A flat no ends the negotiation before you know what she actually needs.', next: 'n2' },
        { t: 'Okay, we\'ll do it.', s: 0, fb: 'Saying yes without checking capacity risks poor quality and burnout.', next: 'n2' } ] },
      n2: { say: 'We have a board presentation on the 11th. They mainly want to see the dashboard.', choices: [
        { t: 'Then how about this: if we deliver a working dashboard by the 10th, could the full reports follow on the 17th as planned?', s: 2, fb: 'A conditional offer that meets her real interest. Win–win.', next: 'end' },
        { t: 'Then everything by the 10th, but it will cost 30% more.', s: 1, fb: 'A trade, but you missed that she only needs part of it early.', next: 'end' } ] },
      end: { end: true, say: 'That works perfectly. Dashboard on the 10th, the rest on the 17th.' }
    } },

  sc_unexpected: { title: 'A tough question after your talk', pillar: 'social', level: 'B2', who: 'An audience member', role: 'at a seminar',
    intro: 'You just gave a 10-minute talk recommending a new patient-reminder system. A hand goes up.', start: 'n1',
    nodes: {
      n1: { say: 'How do you know this will work for elderly patients who don\'t use smartphones?', choices: [
        { t: 'That\'s an important question. The system also sends voice calls to basic phones. In our pilot, about a third of patients were over sixty.', s: 2, fb: 'Acknowledge → answer with specific information you actually have.', next: 'n2' },
        { t: 'Everyone has a smartphone these days.', s: 0, fb: 'This is an assumption, and it dismisses a fair concern.', next: 'n2' },
        { t: 'Umm… I\'m not sure… maybe… I don\'t know.', s: 1, fb: 'Honest, but you can still pause, then share what you do know and offer to follow up.', next: 'n2' } ] },
      n2: { say: 'But did the elderly patients actually attend more appointments?', choices: [
        { t: 'I don\'t have that breakdown with me. I\'ll check the data and email it to you this week — could you leave your email with me?', s: 2, fb: 'Honest about limits, and you offered a concrete follow-up. That builds trust.', next: 'end' },
        { t: 'Yes, definitely, by about 50%.', s: 0, fb: 'Never invent a number. If it\'s wrong, you lose all credibility.', next: 'end' } ] },
      end: { end: true, say: 'Thank you, I\'d appreciate that.' }
    } },

  sc_explain: { title: 'Explaining an idea to your boss', pillar: 'artic', level: 'B1', who: 'Mrs D\'Souza', role: 'your department head',
    intro: 'You have an idea to reduce paper use: digital forms. You meet your boss in the corridor and have about a minute.', start: 'n1',
    nodes: {
      n1: { say: 'You wanted to tell me something? I\'ve got a minute.', choices: [
        { t: 'Yes — I\'d like to replace our paper leave forms with a simple online form. It would save about two hours of admin a week.', s: 2, fb: 'What + why in two sentences. Perfect for a one-minute chat.', next: 'n2' },
        { t: 'So, you know how we have the forms, and the printer is always jammed, and last week Ramesh…', s: 0, fb: 'Background first loses a busy listener. Lead with the idea.', next: 'n2' } ] },
      n2: { say: 'Interesting. But won\'t staff find it complicated?', choices: [
        { t: 'Fair concern. It\'s three fields on a phone. I could test it with our team for a month and report back.', s: 2, fb: 'Acknowledge, answer, and propose a low-risk next step.', next: 'end' },
        { t: 'No, it\'s very easy. Everyone can use it.', s: 1, fb: 'Confident, but you didn\'t give evidence or a way to test it.', next: 'end' } ] },
      end: { end: true, say: 'Okay, run a one-month trial and show me the results.' }
    } },

  sc_restaurant: { title: 'A problem at a restaurant', pillar: 'speak', level: 'A2', who: 'The waiter', role: 'at a restaurant',
    intro: 'Your food arrived, but it is not what you ordered.', start: 'n1',
    nodes: {
      n1: { say: 'Here you go — one paneer tikka. Enjoy!', choices: [
        { t: 'Sorry, I think there\'s been a mix-up. I ordered the vegetable biryani.', s: 2, fb: 'Polite and clear. "I think there\'s been a mix-up" doesn\'t blame anyone.', next: 'n2' },
        { t: 'This is wrong! You people never listen.', s: 0, fb: 'Blaming makes people defensive. State the problem calmly.', next: 'n2' },
        { t: '(Eat it silently and feel annoyed.)', s: 0, fb: 'Your needs matter. A polite sentence solves the problem.', next: 'end' } ] },
      n2: { say: 'Oh, I\'m so sorry! The biryani will take about fifteen minutes.', choices: [
        { t: 'That\'s fine, thank you. Could you bring some water while I wait?', s: 2, fb: 'Gracious, and you asked for something useful.', next: 'end' },
        { t: 'Fifteen minutes? Ugh. Fine.', s: 1, fb: 'Understandable, but it costs nothing to be gracious.', next: 'end' } ] },
      end: { end: true, say: 'Of course. Sorry again for the wait.' }
    } }
};

/* ---------- Speaking studio prompt banks ---------- */
TS.STUDIO = {
  read: [
    { title: 'Morning routine', text: 'Every morning, I wake up at six and drink a glass of warm water. Then I walk for twenty minutes before the streets get busy. It is the quietest part of my day, and it helps me plan what matters most.' },
    { title: 'A small change', text: 'Last year, our office stopped printing meeting agendas. At first, people complained. Within a month, nobody missed the paper. Meetings also became shorter, because the agenda was on everyone\'s screen.' },
    { title: 'Why sleep matters', text: 'Sleep is not wasted time. While we sleep, the brain sorts the day\'s memories and clears out waste. People who sleep well usually learn faster, make fewer mistakes, and handle stress better.' },
    { title: 'Asking for directions', text: 'Excuse me, could you tell me how to get to the railway station? Is it within walking distance, or should I take an auto-rickshaw? Thank you very much for your help.' },
    { title: 'The power of questions', text: 'Children ask hundreds of questions every day. As adults, we often stop asking because we are afraid of looking foolish. But a good question can save hours of work and prevent costly mistakes.' },
    { title: 'A professional update', text: 'Good morning, everyone. Here is a quick update on the project. We have finished the design phase, and testing begins next Monday. The main risk is the supplier delay, which we expect to resolve by Friday.' }
  ],
  shadow: [
    'Could you say that again, please?',
    'That\'s a fair point, but I see it a little differently.',
    'Let me think about that for a moment.',
    'The main reason is that it saves time.',
    'Just to check, you need it by Friday?',
    'I\'d like to add something here.',
    'Thank you for pointing that out.',
    'In my experience, small habits make the biggest difference.',
    'I\'m not entirely convinced that this will work.',
    'So, to sum up, we have two options.',
    'Would you mind sending me the details by email?',
    'It depends on how much time we have.'
  ],
  topics: [
    'Is money more important than happiness?', 'Why is discipline difficult?', 'What makes someone a good leader?',
    'Should people read more books?', 'What is the biggest problem facing young people?', 'Is it better to be a specialist or a generalist?',
    'Should children have smartphones?', 'What habit would you like to build, and why?', 'Is failure necessary for success?',
    'Should working hours be shorter?', 'What makes a city a good place to live?', 'Is it better to save money or to spend it on experiences?',
    'What is one skill everyone should learn?', 'Do we rely too much on technology?', 'What makes a good teacher?',
    'Should sport be compulsory in schools?', 'Is honesty always the best policy?', 'What is the best way to learn a new language?',
    'Are social media influencers good role models?', 'How can people manage stress better?'
  ],
  explain: [
    { thing: 'How a mobile phone camera works', hint: 'Light, lens, sensor, image' },
    { thing: 'Why we have seasons', hint: 'The Earth is tilted' },
    { thing: 'What a budget is and why it helps', hint: 'Plan for money before you spend it' },
    { thing: 'How to make a cup of tea, to someone who has never made one', hint: 'Steps in order' },
    { thing: 'What a vaccine does', hint: 'Training the body\'s defences' },
    { thing: 'Why recycling matters', hint: 'Resources, waste, energy' },
    { thing: 'What an email password protects', hint: 'Your identity and information' },
    { thing: 'How a bank loan works', hint: 'Borrow, interest, repay' },
    { thing: 'Why exercise improves mood', hint: 'Body and mind' },
    { thing: 'What your job involves, to a 10-year-old', hint: 'Plain words, one analogy' },
    { thing: 'How GPS knows where you are', hint: 'Satellites and signals' },
    { thing: 'Why the sky looks blue', hint: 'Sunlight scattering' }
  ],
  random: [
    'If you could have dinner with anyone, living or dead, who would it be?', 'What is a small thing that makes your day better?',
    'Describe the best advice you have ever received.', 'If you had an extra hour every day, how would you use it?',
    'What is something you changed your mind about?', 'What would you do if you won a large amount of money?',
    'Describe a place where you feel calm.', 'What is a skill you learned recently?', 'Who has influenced you the most, and how?',
    'What is the most useful app on your phone, and why?', 'If you could live in any city for a year, which would you choose?',
    'What does a perfect weekend look like for you?', 'What is a common belief you disagree with?',
    'What would you tell your younger self?', 'What is one thing you would change about your daily routine?',
    'Describe a time you helped someone.', 'What makes a conversation interesting?', 'What is a book or film that changed how you think?',
    'If you could master one skill instantly, what would it be?', 'What does success mean to you?',
    'What job would you do if money didn\'t matter?', 'What is something people often misunderstand about your work?',
    'What tradition in your family do you value?', 'What is the hardest decision you have made?', 'What problem would you like to solve in your city?'
  ],
  stories: [
    'You missed the last bus home. Tell what happened next.', 'You found a wallet on the street.',
    'Your first day at a new job did not go as planned.', 'A power cut happened during an important event.',
    'You got lost in a new city.', 'You met an old friend after many years.',
    'You had to cook for guests with almost nothing in the kitchen.', 'Your phone died at the worst possible moment.',
    'A stranger did something kind for you.', 'You learned something important from a mistake.'
  ]
};

/* ---------- Warm-ups (quick 2-minute brain starters) ---------- */
TS.WARMUPS = [
  { type: 'mcq', q: 'All doctors in this hospital wear ID badges. Sam wears an ID badge. Can we conclude Sam is a doctor?', options: ['Yes', 'No'], answer: 1, why: 'Nurses, technicians and visitors may also wear badges. "All doctors have badges" does not mean "all badge-wearers are doctors".' },
  { type: 'mcq', q: 'Which word does not belong: quickly, slowly, carefully, careful?', options: ['quickly', 'slowly', 'carefully', 'careful'], answer: 3, why: '"Careful" is an adjective; the others are adverbs ending in -ly.' },
  { type: 'mcq', q: 'If it takes 5 machines 5 minutes to make 5 widgets, how long do 100 machines take to make 100 widgets?', options: ['100 minutes', '5 minutes', '20 minutes', '1 minute'], answer: 1, why: 'Each machine makes one widget in 5 minutes. 100 machines make 100 widgets in the same 5 minutes.' },
  { type: 'mcq', q: 'Choose the most natural reply: "Thanks so much for your help!"', options: ['"Welcome."', '"You\'re welcome, happy to help."', '"Mention not."', '"Okay."'], answer: 1, why: '"You\'re welcome" is natural everywhere. "Mention not" is a regional phrase that many international listeners won\'t recognise.' },
  { type: 'mcq', q: 'A bat and a ball cost ₹110 together. The bat costs ₹100 more than the ball. How much is the ball?', options: ['₹10', '₹5', '₹15', '₹1'], answer: 1, why: 'If the ball is ₹5, the bat is ₹105 and together they make ₹110. ₹10 feels right but gives a total of ₹120.' },
  { type: 'mcq', q: '"I look forward to ___ from you."', options: ['hear', 'hearing', 'heard', 'be hearing'], answer: 1, why: '"Look forward to" is followed by -ing, because "to" here is a preposition.' },
  { type: 'mcq', q: 'Which is the best evidence that a new medicine works?', options: ['A famous actor recommends it', 'Patients who took it, compared with similar patients who did not, recovered faster', 'It is expensive', 'Many people are talking about it online'], answer: 1, why: 'A fair comparison with similar people is much stronger evidence than popularity, price or celebrity.' },
  { type: 'mcq', q: 'Pick the correct sentence.', options: ['"I am knowing him."', '"I know him for years."', '"I have known him for years."', '"I am know him."'], answer: 2, why: '"Know" is not normally used in continuous form, and "for years" up to now needs the present perfect.' },
  { type: 'mcq', q: 'Rahul is taller than Amit. Amit is taller than Ravi. Who is the shortest?', options: ['Rahul', 'Amit', 'Ravi', 'Cannot tell'], answer: 2, why: 'Rahul > Amit > Ravi, so Ravi is the shortest.' },
  { type: 'mcq', q: 'Which word means "to make something easier to understand"?', options: ['complicate', 'clarify', 'confuse', 'conclude'], answer: 1, why: '"Clarify" means to make clear.' },
  { type: 'mcq', q: 'A survey of gym members finds that 90% think exercise is important. What is the problem with concluding that "90% of people think exercise is important"?', options: ['Nothing', 'Gym members are not representative of all people', 'Surveys are always wrong', '90% is too high'], answer: 1, why: 'People who joined a gym are more likely to value exercise. The sample is biased.' },
  { type: 'mcq', q: 'Choose the most natural question.', options: ['"What you are doing?"', '"What are you doing?"', '"What doing you are?"', '"You are doing what?"'], answer: 1, why: 'Question word + helper verb + subject + verb: "What are you doing?"' }
];

/* ---------- Placement test (level: weight) ---------- */
TS.PLACEMENT = [
  { q: 'She ___ to work by bus every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1, lvl: 1 },
  { q: 'Choose the correct question.', options: ['Where you live?', 'Where do you live?', 'Where lives you?', 'Where you do live?'], answer: 1, lvl: 1 },
  { q: 'Yesterday we ___ a great film.', options: ['see', 'seen', 'saw', 'seeing'], answer: 2, lvl: 1 },
  { q: 'I have lived here ___ 2019.', options: ['for', 'since', 'from', 'by'], answer: 1, lvl: 2 },
  { q: '"Tedious" most nearly means:', options: ['exciting', 'boring and long', 'difficult', 'short'], answer: 1, lvl: 2 },
  { q: 'Which sentence is most polite?', options: ['Give me the file.', 'I want the file now.', 'Could you send me the file when you have a moment?', 'File, please, fast.'], answer: 2, lvl: 2 },
  { q: 'If I ___ more time, I would learn the piano.', options: ['have', 'had', 'will have', 'having'], answer: 1, lvl: 3 },
  { q: '"The results were inconclusive." This means:', options: ['The results were clear', 'The results did not lead to a firm conclusion', 'The results were wrong', 'There were no results'], answer: 1, lvl: 3 },
  { q: 'Ice-cream sales and sunburn cases rise together. The best explanation is:', options: ['Ice cream causes sunburn', 'Sunburn makes people want ice cream', 'Hot, sunny weather increases both', 'It is pure chance'], answer: 2, lvl: 3 },
  { q: 'Choose the best hedged statement.', options: ['This will definitely solve everything.', 'This is likely to reduce delays.', 'This might maybe possibly perhaps work.', 'This is the only solution ever.'], answer: 1, lvl: 4 }
];
