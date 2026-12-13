/* THINK & SPEAK — Curriculum part 2: Section 2 "Building Blocks" (lessons 11–20) */
TS.LESSONS.push(
/* ---------------- 11 ---------------- */
{ id: 't3', pillar: 'think', section: 2, level: 'B1', title: 'Cause and Effect',
  objective: 'Tell the difference between "happened together" and "caused".',
  learn: [
    { h: 'Together is not the same as because', t: 'Ice-cream sales and drowning both rise in summer. Ice cream does not cause drowning; hot weather increases both. When two things move together, look for a third factor.' },
    { h: 'Three questions to ask', t: '1. Could it be a coincidence?\n2. Could a third factor cause both?\n3. Could the direction be reversed? (Do happy people exercise more, or does exercise make people happy?)' }
  ],
  example: { title: 'At school', body: '"Students who sit in the front row get better marks." Possible: front-row seats help focus. Also possible: motivated students choose the front row. The seat may not be the cause.' },
  takeaway: 'Correlation → ask: coincidence? third factor? reversed?',
  exercises: [
    { type: 'mcq', q: '"People who own expensive running shoes run faster. So expensive shoes make you faster." What is the most likely problem with this reasoning?',
      options: ['Shoes are not important at all.', 'Serious runners, who are already fast, are more likely to buy expensive shoes.', 'Running is unhealthy.', 'There is no problem.'], answer: 1,
      why: 'This is a third-factor or reversed-direction problem: being a serious runner explains both the speed and the shoes.' },
    { type: 'mcq', q: 'A town sees more umbrellas sold on days with more traffic accidents. What is the likely third factor?',
      options: ['Umbrellas distract drivers', 'Rain', 'Accidents make people buy umbrellas', 'Shop prices'], answer: 1,
      why: 'Rain increases umbrella sales and makes roads slippery. Rain probably explains both.' },
    { type: 'order', mode: 'ideas', q: 'Arrange the chain of cause and effect.',
      items: ['Heavy rain falls overnight', 'Low roads flood', 'Buses are delayed', 'Many staff arrive late', 'The morning meeting is postponed'],
      why: 'Each event causes the next. Laying out a chain like this helps you explain causes clearly.' },
    { type: 'write', q: 'Find alternative causes', prompt: '"Since the company installed a coffee machine, productivity has gone up 15%." Give two other possible explanations.',
      model: 'The rise could be due to other changes at the same time, such as new staff or a new software tool. It could also be seasonal: the busy season may have started, so everyone is producing more.',
      checks: ['Gave at least two alternatives', 'Alternatives are realistic', 'Did not simply accept the claim'], minWords: 20 },
    { type: 'speak', q: 'Explain a cause', prompt: 'Why do you think many people find it hard to sleep early? Give two causes and explain how one leads to the effect.', seconds: 45,
      tips: ['"One main cause is…"', '"This leads to…"', '"Another factor is…"'] }
  ] },

/* ---------------- 12 ---------------- */
{ id: 's3', pillar: 'speak', section: 2, level: 'B1', title: 'Tenses for Talking',
  objective: 'Use present simple, present continuous and past simple correctly in everyday speech.',
  learn: [
    { h: 'Present simple: habits and facts', t: '"I work in Pune." "She drinks tea every morning." Remember the -s with he/she/it.' },
    { h: 'Present continuous: now and temporary', t: '"I\'m working on a new project this month." "He\'s staying with his parents for a few weeks."' },
    { h: 'Past simple: finished stories', t: '"Yesterday I met an old friend. We talked for hours." Use it for completed events at a finished time.' }
  ],
  example: { title: 'One mini-story, three tenses', body: '"I usually take the bus (habit). This week I\'m driving (temporary) because the bus route changed. Yesterday I got stuck in traffic for an hour (finished event)."' },
  takeaway: 'Habit → simple. Now/temporary → continuous. Finished → past simple.',
  exercises: [
    { type: 'mcq', q: '"She ___ to the gym three times a week."', options: ['go', 'goes', 'is going', 'went'], answer: 1,
      why: 'A habit with she → present simple with -s: "goes".' },
    { type: 'mcq', q: '"Sorry, I can\'t talk now — I ___ dinner."', options: ['cook', 'cooks', 'am cooking', 'cooked'], answer: 2,
      why: 'Happening right now → present continuous: "am cooking".' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['Yesterday', 'I', 'go', 'to', 'the', 'market', 'with', 'my', 'mother.'], answer: 2,
      fix: 'Yesterday I went to the market with my mother.', why: '"Yesterday" is a finished time, so use past simple: "went".' },
    { type: 'order', mode: 'words', q: 'Build the sentence.', items: ['I', 'am', 'reading', 'a', 'great', 'book', 'these', 'days'],
      why: 'A temporary activity ("these days") uses present continuous.' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['My', 'brother', 'live', 'in', 'Canada', 'with', 'his', 'family.'], answer: 2,
      fix: 'My brother lives in Canada with his family.', why: 'He/she/it in present simple needs -s: "lives".' },
    { type: 'speak', q: 'Use three tenses', prompt: 'Talk about your routine (present simple), something you are doing these days (present continuous), and something you did last weekend (past simple).', seconds: 45,
      tips: ['"Usually I…"', '"These days I\'m…"', '"Last weekend I…"'] }
  ] },

/* ---------------- 13 ---------------- */
{ id: 'a3', pillar: 'artic', section: 2, level: 'B1', title: 'What – Why – How',
  objective: 'Explain an idea or proposal using What, Why and How.',
  learn: [
    { h: 'Three questions every listener has', t: 'What is it? Why does it matter? How does it work, or how do we do it? Answer them in this order.' },
    { h: 'Great for proposals', t: 'What: "I\'d like to start a weekly 15-minute case review."\nWhy: "We repeat the same mistakes because we never discuss them."\nHow: "Every Friday at 4, one person presents one case."' }
  ],
  example: { title: 'Explaining a habit to a friend', body: 'What: "I walk for 20 minutes after lunch."\nWhy: "It stops the afternoon sleepiness."\nHow: "I keep shoes at work and go with a colleague, so I can\'t skip it easily."' },
  takeaway: 'What it is → why it matters → how it works.',
  exercises: [
    { type: 'match', q: 'Label each sentence: What, Why or How.',
      pairs: [['"We should create a shared calendar for leave."', 'What'], ['"Right now, two people are often on leave at the same time."', 'Why'], ['"Everyone adds their dates by the 1st of each month."', 'How']],
      why: 'A complete explanation answers all three questions in this order.' },
    { type: 'order', mode: 'ideas', q: 'Arrange a What–Why–How explanation of a recycling bin.',
      items: ['I want to put a recycling bin in the staff room.', 'At the moment, most of our paper and bottles go into general waste.', 'We can empty it every Friday into the building\'s recycling point.'],
      why: 'What → Why → How. The listener understands the idea, then the reason, then the method.' },
    { type: 'mcq', q: 'Which part is missing? "Let\'s introduce a no-meeting Wednesday. Each team can block that day and move meetings to Tuesday or Thursday."',
      options: ['What', 'Why', 'How', 'Nothing is missing'], answer: 1,
      why: 'It says what (no-meeting Wednesday) and how (block the day, move meetings) but not why, for example "so people get uninterrupted time for deep work".' },
    { type: 'write', q: 'Your proposal', prompt: 'Propose one small change at your workplace, college or home using What, Why and How.', fields: ['What', 'Why', 'How'],
      model: 'What: We should keep a family whiteboard in the kitchen.\nWhy: We keep forgetting appointments and grocery items.\nHow: Anyone who notices something needed writes it down, and we check the board every Sunday evening.',
      checks: ['What is one clear sentence', 'Why describes a real problem or benefit', 'How is practical and specific'], minWords: 25 },
    { type: 'speak', q: 'Explain aloud', prompt: 'Explain one app or tool you use daily: what it is, why you use it, and how it works.', seconds: 45,
      tips: ['"It\'s a… that…"', '"I use it because…"', '"Basically, you just…"'] }
  ] },

/* ---------------- 14 ---------------- */
{ id: 'w3', pillar: 'words', section: 2, level: 'B1', title: 'Precise Describing Words',
  objective: 'Replace "good", "bad" and "nice" with precise words.',
  words: ['reliable', 'remarkable', 'tedious', 'vague', 'thorough'],
  learn: [
    { h: 'Vague words hide your meaning', t: '"The lecture was good." Good how? Interesting? Clear? Useful? Precise words tell the listener exactly what you mean.' },
    { h: 'Five useful upgrades', t: 'reliable = can be trusted to work or behave well\nremarkable = unusual in a way that deserves attention\ntedious = long and boring\nvague = not clear or detailed\nthorough = careful and complete' }
  ],
  example: { title: 'Upgrade', body: '"Our new assistant is good." → "Our new assistant is reliable and thorough; she never misses a detail."' },
  takeaway: 'Ask "good how?" and choose the exact word.',
  exercises: [
    { type: 'match', q: 'Match the word to its meaning.',
      pairs: [['reliable', 'can be trusted to work well'], ['remarkable', 'unusual and impressive'], ['tedious', 'long and boring'], ['vague', 'not clear or detailed'], ['thorough', 'careful and complete']],
      why: 'Each of these replaces a general word like "good" or "bad" with something exact.' },
    { type: 'mcq', q: '"The instructions were so ___ that nobody knew what to do."', options: ['thorough', 'vague', 'reliable', 'remarkable'], answer: 1,
      why: 'Not knowing what to do suggests unclear instructions, so "vague" fits.' },
    { type: 'mcq', q: '"Filling in the same form ten times was ___."', options: ['tedious', 'remarkable', 'thorough', 'vague'], answer: 0,
      why: 'Repetitive and boring work is "tedious".' },
    { type: 'mcq', q: 'Which word best replaces "good" in: "My old car is good — it has never broken down."', options: ['vague', 'tedious', 'reliable', 'remarkable'], answer: 2,
      why: 'Never breaking down means it can be trusted, so "reliable".' },
    { type: 'write', q: 'Upgrade the sentences', prompt: 'Rewrite with precise words:\n1. "The doctor checked me in a good way."\n2. "The talk was bad and long."',
      model: '1. The doctor examined me very thoroughly.\n2. The talk was vague and tedious.',
      checks: ['Replaced "good" with a precise word', 'Replaced "bad and long" with precise words', 'Sentences are natural'], minWords: 8 },
    { type: 'speak', q: 'Describe precisely', prompt: 'Describe a person you work or study with, using at least two of today\'s words. Give an example for each.', seconds: 40,
      tips: ['"She is very reliable — for example…"', 'Use "thorough" or "remarkable"', 'Avoid "good" and "nice"'] }
  ] },

/* ---------------- 15 ---------------- */
{ id: 'c3', pillar: 'social', section: 2, level: 'B1', title: 'Making Requests',
  objective: 'Ask for help or favours politely and effectively.',
  learn: [
    { h: 'Polite request patterns', t: '"Could you…?" "Would you mind …ing?" "Is there any chance you could…?" These soften a request without sounding weak.' },
    { h: 'Give a reason and a limit', t: 'People say yes more easily when they know why and how much: "Could you review my slides? It\'s for Monday\'s talk, and it should take about ten minutes."' },
    { h: 'Make "no" easy', t: 'Adding "No problem if you\'re busy" reduces pressure and keeps the relationship healthy.' }
  ],
  example: { title: 'To a colleague', body: '"Hi Sana, would you mind covering my 2 pm call? I have a family appointment. It\'s a short update call. Totally fine if you can\'t."' },
  takeaway: 'Polite pattern + reason + size of the task + easy way out.',
  exercises: [
    { type: 'mcq', q: 'Which request is most effective?',
      options: ['"Do my slides."', '"Could you look at my slides? It\'s for Monday\'s talk and should take ten minutes."', '"You are free, so check my slides."', '"Slides. Please."'], answer: 1,
      why: 'B is polite, gives a reason, and tells the person how big the task is.' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['Would', 'you', 'mind', 'to', 'close', 'the', 'window?'], answer: 3,
      fix: 'Would you mind closing the window?', why: '"Would you mind" is followed by -ing: "closing".' },
    { type: 'mcq', q: 'Someone asks, "Would you mind helping me move a table?" You are happy to help. What do you say?',
      options: ['"Yes, I mind."', '"No, not at all."', '"Yes."', '"I don\'t know."'], answer: 1,
      why: 'Tricky! "Would you mind…?" means "Is it a problem for you?" So "No, not at all" means you are happy to help. "Yes" would mean you object.' },
    { type: 'scenario', id: 'sc_request' },
    { type: 'speak', q: 'Make a request', prompt: 'Ask your neighbour to collect a parcel for you tomorrow. Use a polite pattern, a reason, and an easy way out.', seconds: 25,
      tips: ['"Is there any chance you could…?"', '"I\'ll be at work until 7…"', '"No problem if not!"'] }
  ] },

/* ---------------- 16 ---------------- */
{ id: 't4', pillar: 'think', section: 2, level: 'B1', title: 'Breaking Problems Down',
  objective: 'Split a big problem into smaller parts and work from basic facts.',
  learn: [
    { h: 'Big problems freeze us', t: '"Improve my health" is too big to act on. Break it into parts: sleep, food, movement, stress. Then break each part again until you reach an action.' },
    { h: 'First principles', t: 'Instead of copying what others do, ask: "What do I know for sure?" and build up from there. Example: "Why is our clinic wait long?" Basic facts: number of patients per hour, minutes per patient, number of doctors. The solution comes from these numbers.' },
    { h: 'Use simple arithmetic', t: '30 patients arrive per hour. Each needs 6 minutes. One doctor can see 10 per hour. So you need 3 doctors, or shorter visits, or fewer arrivals per hour.' }
  ],
  example: { title: 'Problem: "I never have time to read."', body: 'Parts: When could I read? (commute, lunch, bedtime) What stops me? (phone, tiredness) Smallest action: 10 pages at bedtime, phone charging outside the bedroom.' },
  takeaway: 'Big problem → parts → smallest action. Ask "What do I know for sure?"',
  exercises: [
    { type: 'mcq', q: 'Which is the best first step for the problem "Our team always misses deadlines"?',
      options: ['Tell everyone to work harder', 'List the last five missed deadlines and find where each one got delayed', 'Hire more people immediately', 'Remove all deadlines'], answer: 1,
      why: 'Looking at real cases breaks the problem into parts and shows the actual cause before you choose a solution.' },
    { type: 'mcq', q: 'A shop has 120 customers between 6 and 8 pm. Each billing takes 2 minutes. How many counters are needed so no queue builds, assuming customers arrive evenly?',
      context: '120 minutes in two hours.', options: ['1', '2', '4', '6'], answer: 1,
      why: '120 customers × 2 minutes = 240 minutes of billing work. 240 ÷ 120 minutes available = 2 counters. In real life, people arrive in bursts, so a third counter at peak times would help.' },
    { type: 'order', mode: 'ideas', q: 'Order these from biggest goal to smallest action.',
      items: ['Become a confident speaker', 'Speak more in meetings', 'Share one idea in Monday\'s meeting', 'Write my idea in one sentence on Sunday night'],
      why: 'Breaking a goal down until the last step is something you can do today makes progress possible.' },
    { type: 'write', q: 'Break it down', prompt: 'Choose a problem (for example, "I spend too much money" or "My mornings are rushed"). Break it into 3 parts, and write one small action for one part.',
      model: 'Problem: My mornings are rushed.\nParts: 1) I wake up late; 2) I decide what to wear in the morning; 3) I make breakfast from scratch.\nSmall action: Lay out clothes the night before.',
      checks: ['Named the problem', 'Listed three distinct parts', 'Chose one specific, doable action'], minWords: 20 },
    { type: 'speak', q: 'Think aloud', prompt: 'Think aloud: "How could a city reduce traffic jams?" Break the problem into parts before suggesting solutions.', seconds: 60,
      tips: ['"Let me break this down…"', '"First, there\'s the number of cars…"', '"Second…" / "Finally…"'] }
  ] },

/* ---------------- 17 ---------------- */
{ id: 's4', pillar: 'speak', section: 2, level: 'B1', title: 'Fewer Fillers, Stronger Pauses',
  objective: 'Replace "umm", "like" and "basically" with silent pauses.',
  learn: [
    { h: 'Why fillers happen', t: 'Fillers fill silence while your brain finds the next word. Everyone uses some. Too many make you sound unsure, even when you know the subject.' },
    { h: 'A pause sounds confident', t: 'A short silent pause sounds thoughtful. Practise this: when you feel "umm" coming, close your lips and breathe.' },
    { h: 'Common fillers', t: 'um, uh, like, you know, basically, actually, sort of, I mean, so (at the start of every sentence).' },
    { h: 'Train it', t: 'Record one minute. Count your fillers honestly. Next time, aim for fewer. The app can measure your pauses, and you count the fillers when you listen back.' }
  ],
  example: { title: 'Before and after', body: '✗ "So, umm, basically, the plan is, like, to start in March, you know?"\n✓ "The plan is to start in March." (pause) "We\'ll review it in April."' },
  takeaway: 'Silence is better than a filler. Close your lips and breathe.',
  exercises: [
    { type: 'mcq', q: 'How many fillers are in: "So, um, I basically think, like, we should, you know, wait."',
      options: ['2', '3', '5', '7'], answer: 2,
      why: 'So, um, basically, like, you know = 5 fillers. The real message is just "I think we should wait."' },
    { type: 'write', q: 'Remove the fillers', prompt: 'Rewrite without fillers: "Actually, I mean, the new canteen is, like, sort of expensive, you know, basically."',
      model: 'The new canteen is quite expensive.',
      checks: ['All fillers removed', 'Meaning kept', 'Sentence is short and clear'], minWords: 4 },
    { type: 'mcq', q: 'What is the best thing to do when you lose your next word in the middle of speaking?',
      options: ['Say "umm" until it comes', 'Pause silently and breathe', 'Apologise', 'Start the sentence again from the beginning'], answer: 1,
      why: 'A silent pause gives your brain time and sounds composed. Listeners rarely notice a one-second pause.' },
    { type: 'speak', q: 'Pause challenge', prompt: 'Describe your favourite food for 45 seconds. Every time you feel a filler coming, pause silently instead. Listen back and count your fillers.', seconds: 45,
      tips: ['Speak a little slower than usual', 'Pause at the end of each sentence', 'Count your fillers on playback'] }
  ] },

/* ---------------- 18 ---------------- */
{ id: 'a4', pillar: 'artic', section: 2, level: 'B1', title: 'Telling a Story',
  objective: 'Tell a short story with a clear beginning, middle and end.',
  learn: [
    { h: 'Beginning: set the scene', t: 'Who, where, when, in one or two sentences. "Last winter, I was on a night train to Jaipur."' },
    { h: 'Middle: the problem or turn', t: 'Something changes or goes wrong. This is what makes the listener lean in. "At 2 am, the train stopped in the middle of nowhere."' },
    { h: 'End: the outcome and the point', t: 'What happened, and why it matters. "We shared food with strangers for six hours. I still talk to two of them."' },
    { h: 'Tips', t: 'Use past simple. Add one sensory detail (cold, noise, smell). Keep it under a minute.' }
  ],
  example: { title: 'A 30-second story', body: 'B: "On my first day at work, I was asked to give a short talk."\nM: "Halfway through, the projector died, and I had no notes."\nE: "I just drew on the whiteboard. My boss said it was the clearest talk that week. I learned that slides aren\'t the message."' },
  takeaway: 'Scene → problem → outcome + lesson.',
  exercises: [
    { type: 'order', mode: 'ideas', q: 'Arrange the story.',
      items: ['Last month, I was cooking for twelve guests.', 'An hour before they arrived, the gas cylinder ran out.', 'My neighbour lent me her induction stove.', 'Dinner was only twenty minutes late, and now I keep a spare cylinder.'],
      why: 'Beginning (scene) → middle (problem) → turning point → end (outcome and lesson).' },
    { type: 'mcq', q: 'Which sentence is the best BEGINNING of a story?',
      options: ['"And that\'s why I never trust maps."', '"Two years ago, I got lost in Mumbai with a dead phone."', '"It was terrible."', '"Stories are interesting."'], answer: 1,
      why: 'B sets the scene: when, where and the situation. A is an ending, and C and D are too vague.' },
    { type: 'mcq', q: 'What makes a story\'s middle interesting?',
      options: ['A list of times', 'A problem, surprise or change', 'Many characters\' names', 'Perfect grammar'], answer: 1,
      why: 'A problem or change creates tension, and tension makes people want to hear the end.' },
    { type: 'write', q: 'Write a mini-story', prompt: 'Write a 3-part story about a time something went wrong but ended well.', fields: ['Beginning', 'Middle', 'End'],
      model: 'Beginning: Last year, I flew to Delhi for my cousin\'s wedding.\nMiddle: At the airport, I realised my suit was still hanging in my wardrobe at home.\nEnd: My cousin\'s tailor stitched me a kurta overnight. Now I pack the night before, and I have a kurta I love.',
      checks: ['Beginning gives who/where/when', 'Middle has a problem or surprise', 'End gives an outcome', 'Past tense used'], minWords: 35 },
    { type: 'speak', q: 'Tell it aloud', prompt: 'Tell a short story about a surprising day. Use beginning, middle and end. Aim for 45–60 seconds.', seconds: 60,
      tips: ['"It was a … day, and I was…"', '"Suddenly…" / "Then…"', '"In the end… What I learned was…"'] }
  ] },

/* ---------------- 19 ---------------- */
{ id: 'w4', pillar: 'words', section: 2, level: 'B1', title: 'Words for Feelings',
  objective: 'Name emotions precisely: frustrated, relieved, anxious, grateful, overwhelmed.',
  words: ['frustrated', 'relieved', 'anxious', 'grateful', 'overwhelmed'],
  learn: [
    { h: 'Beyond happy, sad, angry', t: 'Precise feeling words help others understand you and help you understand yourself. "I\'m angry" and "I\'m frustrated" lead to different conversations.' },
    { h: 'Five feeling words', t: 'frustrated = annoyed because you cannot do or change something\nrelieved = happy because a worry has ended\nanxious = worried about something that might happen\ngrateful = thankful\noverwhelmed = feeling there is too much to deal with' }
  ],
  example: { title: 'At home', body: '"I\'m not angry, I\'m just overwhelmed. I have three deadlines and the kids are on holiday. I\'d be really grateful for some help this weekend."' },
  takeaway: 'Name the exact feeling, then say what you need.',
  exercises: [
    { type: 'match', q: 'Match each feeling to the situation.',
      pairs: [['relieved', 'Your test results came back normal.'], ['anxious', 'Your exam is tomorrow and you feel unprepared.'], ['frustrated', 'The website keeps crashing when you try to pay.'], ['grateful', 'A stranger helped you carry your bags.'], ['overwhelmed', 'You have ten urgent tasks and two hours.']],
      why: 'Each word matches a different situation. Using the precise word helps people respond in the right way.' },
    { type: 'mcq', q: '"I was so ___ when I found my lost passport in my bag!"', options: ['anxious', 'relieved', 'frustrated', 'overwhelmed'], answer: 1,
      why: 'A worry ended, so the feeling is relief.' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['I', 'am', 'very', 'grateful', 'to', 'your', 'help.'], answer: 4,
      fix: 'I am very grateful for your help.', why: 'Use "grateful for" a thing and "grateful to" a person: "grateful to you for your help".' },
    { type: 'write', q: 'Feeling + need', prompt: 'Write two sentences: name a feeling you had this week precisely, and say what would help.',
      model: 'I felt frustrated on Tuesday because my train was cancelled twice. It would help to have a backup route planned.',
      checks: ['Used a precise feeling word', 'Explained the cause', 'Said what would help'], minWords: 15 },
    { type: 'speak', q: 'Speaking challenge', prompt: 'Talk about a time you felt relieved. What were you anxious about before, and what happened?', seconds: 45,
      tips: ['"I was anxious because…"', '"Then…"', '"I felt so relieved when…"'] }
  ] },

/* ---------------- 20 ---------------- */
{ id: 'c4', pillar: 'social', section: 2, level: 'B1', title: 'Responding to Criticism',
  objective: 'Respond to criticism calmly and professionally.',
  learn: [
    { h: 'Pause before defending', t: 'Criticism triggers a defensive reaction. The 3-second pause from Lesson 1 matters most here.' },
    { h: 'A 4-step response (our name for it: LACE)', t: 'Listen fully.\nAcknowledge: "Thank you for telling me."\nClarify: "Can you give me an example?"\nExplain or agree on next steps: "Next time I\'ll…"' },
    { h: 'Separate fair from unfair', t: 'You can accept the useful part and still calmly correct facts: "You\'re right about the typos. The figures were checked twice, though; I can show you."' }
  ],
  example: { title: 'Feedback on a presentation', body: 'Boss: "Your presentation was too long."\nYou: "Thanks for telling me. Which part felt longest to you? … Okay, next time I\'ll cut the background to two slides."' },
  takeaway: 'Listen → acknowledge → clarify → next step.',
  exercises: [
    { type: 'mcq', q: 'A colleague says, "Your emails are confusing." What is the best first response?',
      options: ['"Everyone else understands them."', '"Thanks for telling me. Could you show me one that was confusing?"', '"Fine, I won\'t email you."', '"Your emails are worse."'], answer: 1,
      why: 'B acknowledges and asks for a specific example, which turns vague criticism into something you can fix.' },
    { type: 'order', mode: 'ideas', q: 'Arrange a professional response to criticism.',
      items: ['I appreciate you pointing that out.', 'Can you tell me which section was unclear?', 'I see — the steps were out of order.', 'I\'ll rewrite that section and send it tomorrow.'],
      why: 'Acknowledge → clarify → understand → next step.' },
    { type: 'mcq', q: 'The criticism is partly wrong. What is the most professional approach?',
      options: ['Accept everything to avoid conflict', 'Reject everything', 'Accept the fair part and calmly correct the facts', 'Stay silent and complain later'], answer: 2,
      why: 'You can be open and accurate at the same time. This builds respect.' },
    { type: 'scenario', id: 'sc_criticism' },
    { type: 'speak', q: 'Respond calmly', prompt: 'A customer says, "Your service was slow and nobody explained anything." Respond with LACE.', seconds: 40,
      tips: ['"Thank you for telling us…"', '"Could you tell me when…?"', '"Next time we will…"'] }
  ] }
);
