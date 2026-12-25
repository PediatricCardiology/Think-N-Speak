/* THINK & SPEAK — Speak It, part 2: more situations, idioms and fancy-word upgrades.
   idiom: true marks a common idiom (note explains it). cat groups situations on the home screen. */
(function () {
  const CATS = { cafe: 'out', shop: 'out', phone: 'out', help: 'out', meet: 'people', compliment: 'people', no: 'people', bye: 'people', late: 'work', work: 'work' };
  TS.SPEAKIT.forEach(s => { s.cat = s.cat || CATS[s.id] || 'people'; });
  TS.SPEAKIT_CATS = [
    { id: 'out', title: 'Out and about' },
    { id: 'people', title: 'Friends & family' },
    { id: 'work', title: 'Work & clients' },
    { id: 'words', title: 'Opinions, idioms & word power' }
  ];
  TS.SPEAKIT.push(
  /* ---------------- restaurant dinner ---------------- */
  { id: 'dinner', cat: 'out', title: 'Dinner at a restaurant', icon: '🍽️', intro: 'Book a table, order for the family, ask for changes and sort out a problem politely.',
    phrases: [
      { p: 'A table for four, please.', note: 'The first thing you say at the entrance.' },
      { p: 'Could we sit by the window?', note: 'Asking for a particular table.', build: ['by the window'] },
      { p: 'Could we see the menu, please?', note: 'Polite and simple.' },
      { p: 'We\'re ready to order.', note: 'Tells the waiter to come over.' },
      { p: 'Could you make it less spicy for the kids?', note: 'Asking for a change to a dish.', build: ['less spicy', 'for the kids'] },
      { p: 'Excuse me, I think there\'s been a mix-up with our order.', note: 'A polite way to say the order is wrong — it blames nobody.', build: ['a mix-up', 'with our order'] },
      { p: 'Could we have this packed, please?', note: 'For taking leftovers home.', build: ['packed'] },
      { p: 'The food was exquisite.', fancy: true, note: '"Exquisite" means extremely fine and beautiful.' },
      { p: 'Let\'s split the bill.', idiom: true, note: '"Split the bill" means each person pays a share.', build: ['split the bill'] },
      { p: 'It\'s my treat tonight.', fancy: true, note: '"My treat" means "I\'ll pay for everyone".', build: ['my treat'] }
    ],
    tasks: [
      { task: 'Ask the waiter to make a dish less spicy.', answers: [{ text: 'Could you make it less spicy?', keys: ['less spicy|mild|not spicy|not too spicy'] }] },
      { task: 'Tell your friends that you will pay for dinner.', answers: [{ text: 'It\'s my treat tonight.', keys: ['treat'] }, { text: 'I\'ll pay tonight.', keys: ['pay'] }, { text: 'Dinner is on me.', keys: ['on me'] }] },
      { task: 'Tell the waiter politely that your order is wrong.', answers: [{ text: 'I think there\'s been a mix-up with our order.', keys: ['mix up|mixup|mistake|wrong'] }] }
    ],
    convo: [
      { who: 'them', text: 'Good evening! Do you have a reservation?' },
      { who: 'me', text: 'No, we don\'t. A table for four, please.' },
      { who: 'them', text: 'Of course. Please follow me.' },
      { who: 'me', text: 'Could we sit by the window?' },
      { who: 'them', text: 'Sure. Are you ready to order?' },
      { who: 'me', text: 'Yes. Could you make the pasta less spicy for the kids?' },
      { who: 'them', text: 'No problem. Anything else?' },
      { who: 'me', text: 'That\'s all, thank you.' },
      { who: 'them', text: 'How was everything?' },
      { who: 'me', text: 'The food was exquisite. Could we have the rest packed, please?' }
    ] },

  /* ---------------- movie theatre ---------------- */
  { id: 'movies', cat: 'out', title: 'At the movie theatre', icon: '🎬', intro: 'Buy tickets, find seats, chat about the film afterwards.',
    phrases: [
      { p: 'Two tickets for the seven o\'clock show, please.', note: 'Buying tickets at the counter.', build: ['two tickets', 'the seven o\'clock show'] },
      { p: 'Could we get seats in the middle?', note: 'Choosing seats.' },
      { p: 'Excuse me, I think you\'re in my seat.', note: 'A polite way to solve a seat mix-up.' },
      { p: 'Could you please lower your voice?', note: 'Polite request during the film.' },
      { p: 'Let\'s grab some popcorn before it starts.', note: '"Grab" means quickly get.' },
      { p: 'That movie was gripping from start to finish.', fancy: true, note: '"Gripping" means so exciting you can\'t look away.', build: ['gripping', 'from start to finish'] },
      { p: 'The ending was a bit predictable.', note: '"Predictable" means you could guess it.' },
      { p: 'No spoilers, please!', note: 'A spoiler tells you what happens before you watch.' },
      { p: 'It\'s a must-watch.', fancy: true, note: '"A must-watch" means everyone should see it.', build: ['a must watch'] },
      { p: 'It wasn\'t my cup of tea.', idiom: true, note: '"Not my cup of tea" means "not the kind of thing I like".', build: ['my cup of tea'] }
    ],
    tasks: [
      { task: 'Buy two tickets for the evening show.', answers: [{ text: 'Two tickets for the evening show, please.', keys: ['two|2', 'ticket|tickets'] }] },
      { task: 'Tell your friend you didn\'t enjoy the film, politely.', answers: [{ text: 'It wasn\'t my cup of tea.', keys: ['cup of tea'] }, { text: 'I didn\'t really enjoy it.', keys: ['enjoy'] }, { text: 'It wasn\'t great, honestly.', keys: ['not great|wasn\'t great|was not great'] }] }
    ],
    convo: [
      { who: 'them', text: 'Hi! Which show would you like?' },
      { who: 'me', text: 'Two tickets for the seven o\'clock show, please.' },
      { who: 'them', text: 'Where would you like to sit?' },
      { who: 'me', text: 'Could we get seats in the middle?' },
      { who: 'them', text: 'Row F, seats 10 and 11. Enjoy the movie!' },
      { who: 'me', text: 'Thank you. Let\'s grab some popcorn before it starts.' },
      { who: 'them', text: 'So, what did you think of the film?' },
      { who: 'me', text: 'It was gripping from start to finish. It\'s a must-watch!' }
    ] },

  /* ---------------- friends group ---------------- */
  { id: 'friends', cat: 'people', title: 'In a group of friends', icon: '🧑‍🤝‍🧑', intro: 'Join group plans, share your view, tease gently and keep the fun going.',
    phrases: [
      { p: 'So, what\'s the plan for Saturday?', note: 'Starting group plans.' },
      { p: 'Count me in!', idiom: true, note: '"Count me in" means "I\'ll join".', build: ['count me in'] },
      { p: 'I\'m up for anything.', idiom: true, note: '"Up for" means happy to do.', build: ['up for anything'] },
      { p: 'How about a movie and then dinner?', note: 'Making a suggestion.' },
      { p: 'Sorry, I can\'t make it this time.', note: 'Saying no to a plan.' },
      { p: 'Wait, let me tell you what happened!', note: 'Getting the group\'s attention for a story.' },
      { p: 'You\'re pulling my leg!', idiom: true, note: '"Pulling my leg" means "you\'re joking with me".', build: ['pulling my leg'] },
      { p: 'That\'s hilarious!', fancy: true, note: '"Hilarious" means extremely funny.' },
      { p: 'Let\'s not leave it till the last minute.', note: 'Encouraging the group to decide early.', build: ['the last minute'] },
      { p: 'We should do this more often.', fancy: true, note: 'A warm line at the end of a good evening.' }
    ],
    tasks: [
      { task: 'Tell your friends you want to join the trip.', answers: [{ text: 'Count me in!', keys: ['count me in'] }, { text: 'I\'m in!', keys: ['i am in'] }, { text: 'I\'ll come too.', keys: ['come|join'] }] },
      { task: 'Suggest a plan for the weekend.', answers: [{ text: 'How about a movie on Saturday?', keys: ['how about|what about|let\'s|lets|why don\'t we'] }] }
    ],
    convo: [
      { who: 'them', text: 'Guys, it\'s been ages. Let\'s meet this weekend!' },
      { who: 'me', text: 'Count me in! What\'s the plan?' },
      { who: 'them', text: 'Maybe dinner on Saturday?' },
      { who: 'me', text: 'How about a movie and then dinner?' },
      { who: 'them', text: 'Great idea. Did you hear Ravi is learning salsa?' },
      { who: 'me', text: 'You\'re pulling my leg! That\'s hilarious!' },
      { who: 'them', text: 'I\'m serious! He\'ll show us on Saturday.' },
      { who: 'me', text: 'I can\'t wait. We should do this more often.' }
    ] },

  /* ---------------- chitchat with a friend ---------------- */
  { id: 'chitchat', cat: 'people', title: 'Chitchat with a close friend', icon: '☕', intro: 'Catch up, share news, react to their news and keep the chat flowing.',
    phrases: [
      { p: 'Long time no see! How have you been?', note: '"Long time no see" is a friendly informal greeting.', idiom: true, build: ['long time no see', 'how have you been'] },
      { p: 'What\'s new with you?', note: 'Asking for their news.' },
      { p: 'Things have been pretty hectic lately.', fancy: true, note: '"Hectic" means very busy and rushed.', build: ['pretty hectic', 'lately'] },
      { p: 'No way! Tell me everything.', note: 'Reacting to big news.' },
      { p: 'I\'m so happy for you.', note: 'When a friend shares good news.' },
      { p: 'That must have been tough.', note: 'When a friend shares bad news.' },
      { p: 'Between you and me…', idiom: true, note: 'Means "this is a secret, just for you".' },
      { p: 'I\'ve been meaning to call you.', fancy: true, note: 'Means "I wanted to call you but kept delaying".', build: ['meaning to call you'] },
      { p: 'Let\'s catch up over coffee soon.', note: '"Catch up" means share each other\'s news.' },
      { p: 'Keep me posted!', idiom: true, note: '"Keep me posted" means "tell me what happens".', build: ['keep me posted'] }
    ],
    tasks: [
      { task: 'Ask your friend what is new in their life.', answers: [{ text: 'What\'s new with you?', keys: ['new'] }, { text: 'How have you been?', keys: ['how', 'been'] }, { text: 'What\'s going on with you these days?', keys: ['going on'] }] },
      { task: 'Your friend got a new job. Congratulate them.', answers: [{ text: 'I\'m so happy for you!', keys: ['happy for you'] }, { text: 'Congratulations on the new job!', keys: ['congratulations|congrats'] }] }
    ],
    convo: [
      { who: 'them', text: 'Hey! Long time no see!' },
      { who: 'me', text: 'I know! How have you been?' },
      { who: 'them', text: 'Good, busy. I finally got that promotion!' },
      { who: 'me', text: 'No way! I\'m so happy for you.' },
      { who: 'them', text: 'Thanks! What\'s new with you?' },
      { who: 'me', text: 'Things have been pretty hectic lately. Work and kids!' },
      { who: 'them', text: 'I can imagine. We must meet properly.' },
      { who: 'me', text: 'Let\'s catch up over coffee soon. Keep me posted!' }
    ] },

  /* ---------------- talking to your child ---------------- */
  { id: 'child', cat: 'people', title: 'Talking to your 7-year-old', icon: '🧒', intro: 'Everyday English at home: routines, praise, gentle rules and bedtime.',
    phrases: [
      { p: 'Time to wake up, sleepyhead!', note: 'A playful morning greeting.' },
      { p: 'Have you brushed your teeth?', note: 'Daily routine question.' },
      { p: 'Don\'t forget to pack your water bottle.', note: 'Morning reminder.', build: ['your water bottle'] },
      { p: 'How was school today?', note: 'Better still: "What was the best part of your day?"' },
      { p: 'I\'m so proud of you.', note: 'Praise that children remember.' },
      { p: 'Let\'s finish your homework first, then you can play.', note: 'A gentle rule with a reward.', build: ['homework first', 'then you can play'] },
      { p: 'Please put your toys away.', note: '"Put away" means put back in their place.' },
      { p: 'Use your inside voice, please.', note: 'A kind way to say "speak softly".' },
      { p: 'That was very thoughtful of you.', fancy: true, note: '"Thoughtful" means caring about others.', build: ['very thoughtful'] },
      { p: 'You handled that brilliantly.', fancy: true, note: 'Praise for how they dealt with something hard.', build: ['brilliantly'] },
      { p: 'Sweet dreams, see you in the morning.', note: 'A warm bedtime line.' }
    ],
    tasks: [
      { task: 'Ask your child about their day at school.', answers: [{ text: 'How was school today?', keys: ['school'] }, { text: 'What was the best part of your day?', keys: ['best part'] }] },
      { task: 'Tell your child to finish homework before playing.', answers: [{ text: 'Finish your homework first, then you can play.', keys: ['homework', 'play'] }] }
    ],
    convo: [
      { who: 'me', text: 'Hi sweetheart! How was school today?' },
      { who: 'them', text: 'Good! I got a star for drawing.' },
      { who: 'me', text: 'Wow, I\'m so proud of you!' },
      { who: 'them', text: 'Can I play now?' },
      { who: 'me', text: 'Let\'s finish your homework first, then you can play.' },
      { who: 'them', text: 'Okay. I gave my friend half my lunch today.' },
      { who: 'me', text: 'That was very thoughtful of you.' },
      { who: 'them', text: 'Can we read a story at bedtime?' },
      { who: 'me', text: 'Of course. Sweet dreams later!' }
    ] },

  /* ---------------- child's teacher ---------------- */
  { id: 'teacher', cat: 'people', title: 'With your child\'s teacher', icon: '🏫', intro: 'Parent–teacher meetings, asking about progress and raising a concern respectfully.',
    phrases: [
      { p: 'Good morning, I\'m Aarav\'s father.', note: 'Introduce yourself through your child.' },
      { p: 'How is he doing in class?', note: 'The main question at a parent–teacher meeting.', build: ['doing in class'] },
      { p: 'Is there anything we can work on at home?', note: 'Shows you want to help.', build: ['work on at home'] },
      { p: 'He seems a little anxious about maths.', note: 'Raising a concern gently.' },
      { p: 'Could you keep an eye on that for me?', idiom: true, note: '"Keep an eye on" means watch carefully.', build: ['keep an eye on'] },
      { p: 'Thank you for your patience with him.', note: 'Thanking the teacher.' },
      { p: 'We really appreciate the extra effort.', fancy: true, note: '"Appreciate" is a warmer, more formal "thank you for".', build: ['appreciate', 'the extra effort'] },
      { p: 'Please feel free to message me anytime.', note: 'Offering to stay in touch.', build: ['feel free'] },
      { p: 'Could we schedule a short meeting next week?', fancy: true, note: '"Schedule" is the professional word for "fix a time".' }
    ],
    tasks: [
      { task: 'Ask the teacher how your child is doing.', answers: [{ text: 'How is he doing in class?', keys: ['how', 'doing'] }, { text: 'How is her progress?', keys: ['progress'] }] },
      { task: 'Ask what you can do at home to help.', answers: [{ text: 'Is there anything we can work on at home?', keys: ['home'] }] }
    ],
    convo: [
      { who: 'them', text: 'Hello, please have a seat.' },
      { who: 'me', text: 'Good morning, I\'m Aarav\'s father. How is he doing in class?' },
      { who: 'them', text: 'He\'s doing well. He\'s very curious and asks good questions.' },
      { who: 'me', text: 'That\'s lovely to hear. He seems a little anxious about maths.' },
      { who: 'them', text: 'Yes, he rushes sometimes. Practice will help.' },
      { who: 'me', text: 'Is there anything we can work on at home?' },
      { who: 'them', text: 'Ten minutes of tables every day would be great.' },
      { who: 'me', text: 'We\'ll do that. Thank you, we really appreciate the extra effort.' }
    ] },

  /* ---------------- foreign clients ---------------- */
  { id: 'clients', cat: 'work', title: 'Talking to foreign clients', icon: '🌍', intro: 'Video calls, small talk, clear updates and polite disagreement with international clients.',
    phrases: [
      { p: 'Thank you for taking the time to meet with us.', note: 'A professional opening.', build: ['taking the time'] },
      { p: 'Can you hear me clearly?', note: 'Start of a video call.' },
      { p: 'How\'s the weather over there?', note: 'Easy small talk with someone abroad.' },
      { p: 'Let me give you a quick update.', note: 'Starts a progress report.' },
      { p: 'We\'re on track to deliver by Friday.', idiom: true, note: '"On track" means progressing as planned.', build: ['on track', 'by Friday'] },
      { p: 'Just to make sure we\'re on the same page…', idiom: true, note: '"On the same page" means agreeing on the details.', build: ['on the same page'] },
      { p: 'I completely understand your concern.', note: 'Acknowledging before you respond.' },
      { p: 'Would it be possible to extend the deadline?', fancy: true, note: 'A polite way to ask for more time.', build: ['extend the deadline'] },
      { p: 'I\'ll follow up with an email today.', note: '"Follow up" means send the next step.' },
      { p: 'It\'s been a pleasure working with you.', fancy: true, note: 'A warm professional close.' }
    ],
    tasks: [
      { task: 'Tell the client the project is going as planned.', answers: [{ text: 'We\'re on track.', keys: ['on track'] }, { text: 'Everything is going as planned.', keys: ['as planned|according to plan'] }, { text: 'We are on schedule.', keys: ['on schedule'] }] },
      { task: 'Ask the client politely for more time.', answers: [{ text: 'Would it be possible to extend the deadline?', keys: ['extend|extension|more time'] }] }
    ],
    convo: [
      { who: 'them', text: 'Hi! Good to see you. Can you hear me okay?' },
      { who: 'me', text: 'Yes, loud and clear. Thank you for taking the time to meet with us.' },
      { who: 'them', text: 'My pleasure. So, where are we with the project?' },
      { who: 'me', text: 'Let me give you a quick update. We\'re on track to deliver by Friday.' },
      { who: 'them', text: 'Great. Could you also add the new report?' },
      { who: 'me', text: 'Of course. Would it be possible to extend the deadline by two days?' },
      { who: 'them', text: 'That works for us.' },
      { who: 'me', text: 'Wonderful. I\'ll follow up with an email today.' }
    ] },

  /* ---------------- opinions on the news ---------------- */
  { id: 'news', cat: 'words', title: 'Your opinion on the news', icon: '📰', intro: 'Share a view on daily news calmly, give a reason, and respond to others.',
    phrases: [
      { p: 'Did you see the news about the new metro line?', note: 'Starting a news conversation.' },
      { p: 'In my opinion, it\'s a step in the right direction.', idiom: true, note: '"A step in the right direction" means a good start.', build: ['a step in the right direction'] },
      { p: 'I\'m not so sure about that.', note: 'Polite disagreement.' },
      { p: 'It depends on how they implement it.', fancy: true, note: '"Implement" means put into action.', build: ['how they implement it'] },
      { p: 'On the one hand, it\'s cheaper; on the other hand, it\'s slower.', note: 'Showing both sides.', build: ['on the one hand', 'on the other hand'] },
      { p: 'The main reason is that it saves time.', note: 'Giving a reason.' },
      { p: 'I see your point, but I think differently.', note: 'Disagreeing respectfully.', build: ['I see your point'] },
      { p: 'Only time will tell.', idiom: true, note: 'Means "we\'ll know later what happens".' },
      { p: 'It\'s a controversial issue.', fancy: true, note: '"Controversial" means people strongly disagree about it.' },
      { p: 'That\'s food for thought.', idiom: true, note: 'Means "that is worth thinking about".' }
    ],
    tasks: [
      { task: 'Give your opinion: is the new metro line a good idea? Give a reason.', answers: [{ text: 'In my opinion, it\'s a good idea because it saves time.', keys: ['because|reason|since'] }] },
      { task: 'Disagree politely with a friend\'s opinion.', answers: [{ text: 'I see your point, but I think differently.', keys: ['point|but|not so sure|disagree'] }] }
    ],
    convo: [
      { who: 'them', text: 'Did you see the news? They\'re raising the price of petrol again.' },
      { who: 'me', text: 'Yes, I saw it. It\'s a controversial issue.' },
      { who: 'them', text: 'I think it\'s terrible for ordinary people.' },
      { who: 'me', text: 'I see your point, but it might push people to use public transport.' },
      { who: 'them', text: 'Hmm. But the buses are always crowded.' },
      { who: 'me', text: 'True. It depends on how they improve the buses.' },
      { who: 'them', text: 'So you think it\'s a good idea?' },
      { who: 'me', text: 'It\'s a step in the right direction. Only time will tell.' }
    ] },

  /* ---------------- everyday idioms ---------------- */
  { id: 'idioms', cat: 'words', title: 'Everyday idioms', icon: '🗝️', intro: 'Common idioms that make your English sound natural — each used in a real sentence.',
    phrases: [
      { p: 'Let\'s break the ice with a quick game.', idiom: true, note: '"Break the ice" means make people feel relaxed at the start.', build: ['break the ice'] },
      { p: 'The exam was a piece of cake.', idiom: true, note: '"A piece of cake" means very easy.', build: ['a piece of cake'] },
      { p: 'I\'m feeling a bit under the weather.', idiom: true, note: '"Under the weather" means slightly unwell.', build: ['under the weather'] },
      { p: 'Let\'s call it a day.', idiom: true, note: '"Call it a day" means stop working for today.', build: ['call it a day'] },
      { p: 'You hit the nail on the head.', idiom: true, note: 'Means "you said exactly the right thing".', build: ['hit the nail on the head'] },
      { p: 'We eat out once in a blue moon.', idiom: true, note: '"Once in a blue moon" means very rarely.', build: ['once in a blue moon'] },
      { p: 'The ball is in your court now.', idiom: true, note: 'Means "it\'s your turn to decide".', build: ['the ball is in your court'] },
      { p: 'Stop beating around the bush.', idiom: true, note: 'Means "stop avoiding the main point".', build: ['beating around the bush'] },
      { p: 'That phone costs an arm and a leg.', fancy: true, idiom: true, note: '"Costs an arm and a leg" means very expensive.', build: ['an arm and a leg'] },
      { p: 'In a nutshell, we need more time.', fancy: true, idiom: true, note: '"In a nutshell" means "in short".', build: ['in a nutshell'] }
    ],
    tasks: [
      { task: 'Say that a test was very easy, using an idiom.', answers: [{ text: 'It was a piece of cake.', keys: ['piece of cake'] }] },
      { task: 'Tell your colleagues to stop work for today, using an idiom.', answers: [{ text: 'Let\'s call it a day.', keys: ['call it a day'] }] },
      { task: 'Say that you feel a little unwell, using an idiom.', answers: [{ text: 'I\'m feeling a bit under the weather.', keys: ['under the weather'] }] }
    ],
    convo: [
      { who: 'them', text: 'You look tired. Are you okay?' },
      { who: 'me', text: 'I\'m feeling a bit under the weather.' },
      { who: 'them', text: 'Then let\'s finish this report quickly.' },
      { who: 'me', text: 'Good idea. It should be a piece of cake.' },
      { who: 'them', text: 'Done! Should we start the next one?' },
      { who: 'me', text: 'No, let\'s call it a day.' },
      { who: 'them', text: 'Fair enough. Dinner out tonight?' },
      { who: 'me', text: 'Sure! We only eat out once in a blue moon.' }
    ] },

  /* ---------------- fancy word upgrades ---------------- */
  { id: 'upgrades', cat: 'words', title: 'Fancy word upgrades', icon: '✨', intro: 'Swap plain words for richer ones: good → excellent, very tired → exhausted.',
    phrases: [
      { p: 'The view from the hotel was breathtaking.', fancy: true, note: 'Instead of "very beautiful".', build: ['breathtaking'] },
      { p: 'I\'m absolutely exhausted today.', fancy: true, note: 'Instead of "very tired".', build: ['absolutely exhausted'] },
      { p: 'Her presentation was outstanding.', fancy: true, note: 'Instead of "very good".' },
      { p: 'The traffic was dreadful this morning.', fancy: true, note: 'Instead of "very bad".', build: ['dreadful'] },
      { p: 'I was thrilled to hear the news.', fancy: true, note: 'Instead of "very happy".', build: ['thrilled'] },
      { p: 'The meeting was rather tedious.', fancy: true, note: '"Tedious" means long and boring.', build: ['rather tedious'] },
      { p: 'He gave a brilliant answer.', fancy: true, note: 'Instead of "very clever".' },
      { p: 'The instructions were quite vague.', fancy: true, note: '"Vague" means unclear.' },
      { p: 'It was an incredibly generous gift.', fancy: true, note: '"Generous" means giving a lot.', build: ['incredibly generous'] },
      { p: 'The hotel staff were remarkably helpful.', fancy: true, note: '"Remarkably" makes praise stronger.', build: ['remarkably helpful'] }
    ],
    tasks: [
      { task: 'Say that you are very tired — use a fancier word.', answers: [{ text: 'I\'m exhausted.', keys: ['exhausted|drained|worn out'] }] },
      { task: 'Say a view was very beautiful — use a fancier word.', answers: [{ text: 'The view was breathtaking.', keys: ['breathtaking|stunning|spectacular|magnificent|gorgeous'] }] },
      { task: 'Say you were very happy about some news — use a fancier word.', answers: [{ text: 'I was thrilled.', keys: ['thrilled|delighted|overjoyed|ecstatic'] }] }
    ],
    convo: [
      { who: 'them', text: 'How was your trip to the hills?' },
      { who: 'me', text: 'The view was breathtaking!' },
      { who: 'them', text: 'And the hotel?' },
      { who: 'me', text: 'The staff were remarkably helpful.' },
      { who: 'them', text: 'You must be tired after the drive.' },
      { who: 'me', text: 'I\'m absolutely exhausted. The traffic was dreadful.' },
      { who: 'them', text: 'Well, welcome back!' },
      { who: 'me', text: 'Thanks! I was thrilled to see the mountains.' }
    ] }
  );
})();
