/* THINK & SPEAK — "Speak It" situations: everyday phrases + 2 fancy upgrades, "say it your way" tasks, and a conversation.
   build: shorter pieces (each part of the full phrase) said first, to build up long sentences.
   task keys: every key must be heard; "a|b" = either. */
TS.SPEAKIT = [
{ id: 'meet', title: 'Meeting someone new', icon: '👋', intro: 'Say hello, introduce yourself and keep a first chat going.',
  phrases: [
    { p: 'Hi, I\'m Priya. Nice to meet you.', note: 'The simplest friendly start.' },
    { p: 'How do you know the hosts?', note: 'Perfect at weddings and parties.', build: ['the hosts', 'know the hosts'] },
    { p: 'What do you do for a living?', note: 'A natural way to ask about someone\'s job.', build: ['for a living'] },
    { p: 'I work in a bank, in the loans department.', note: 'Say your job, then one detail.' },
    { p: 'That sounds really interesting.', note: 'Shows you are listening.' },
    { p: 'It\'s a pleasure to finally meet you.', fancy: true, note: '"A pleasure" sounds warmer and more polished than "nice".', build: ['a pleasure', 'finally meet you'] },
    { p: 'I\'ve heard so much about you.', fancy: true, note: 'Lovely when you meet a friend\'s family or colleague.' }
  ],
  tasks: [
    { task: 'Introduce yourself and say where you\'re from.', answers: [{ text: 'Hi, I\'m Priya. I\'m from Surat.', keys: ['i am|my name', 'from'] }] },
    { task: 'Ask the other person what they do for work.', answers: [{ text: 'What do you do for a living?', keys: ['what', 'do', 'living'] }, { text: 'What do you do for work?', keys: ['what', 'work'] }, { text: 'What is your job?', keys: ['what', 'job'] }] }
  ],
  convo: [
    { who: 'them', text: 'Hi there! I don\'t think we\'ve met. I\'m Rohan.' },
    { who: 'me', text: 'Hi Rohan, I\'m Priya. Nice to meet you.' },
    { who: 'them', text: 'Nice to meet you too. How do you know the hosts?' },
    { who: 'me', text: 'I studied with Neha at college.' },
    { who: 'them', text: 'Oh lovely. And what do you do for a living?' },
    { who: 'me', text: 'I work in a bank. What about you?' },
    { who: 'them', text: 'I\'m a teacher. It was great talking to you!' },
    { who: 'me', text: 'It was a pleasure. See you around.' }
  ] },

{ id: 'cafe', title: 'Café & restaurant', icon: '☕', intro: 'Order food, ask questions and pay politely.',
  phrases: [
    { p: 'Could I have a cup of tea, please?', note: '"Could I have…" is polite and natural.', build: ['tea', 'a cup of tea', 'could I have a cup of tea'] },
    { p: 'What would you recommend?', note: 'Ask the waiter for their suggestion.' },
    { p: 'Is this dish very spicy?', note: 'Useful anywhere!' },
    { p: 'Could we get the bill, please?', note: 'The polite way to ask to pay.', build: ['the bill', 'get the bill'] },
    { p: 'Can I pay by card?', note: 'Before you pay.' },
    { p: 'This is absolutely delicious.', fancy: true, note: '"Absolutely delicious" is stronger and more natural than "very tasty".', build: ['absolutely delicious'] },
    { p: 'I\'d like to make a reservation for four.', fancy: true, note: '"A reservation" is the polished word for booking a table.', build: ['a reservation', 'for four'] }
  ],
  tasks: [
    { task: 'Order a coffee politely.', answers: [{ text: 'Could I have a coffee, please?', keys: ['coffee', 'could|can|may|like'] }] },
    { task: 'Ask for the bill.', answers: [{ text: 'Could we get the bill, please?', keys: ['bill|check'] }] }
  ],
  convo: [
    { who: 'them', text: 'Good evening! Are you ready to order?' },
    { who: 'me', text: 'Yes. What would you recommend?' },
    { who: 'them', text: 'The paneer tikka is very popular.' },
    { who: 'me', text: 'Is this dish very spicy?' },
    { who: 'them', text: 'Just a little. Would you like it mild?' },
    { who: 'me', text: 'Yes please, and a cup of tea.' },
    { who: 'them', text: 'Here you go. How is everything?' },
    { who: 'me', text: 'This is absolutely delicious. Could we get the bill, please?' }
  ] },

{ id: 'late', title: 'Running late', icon: '⏰', intro: 'Let people know you\'re delayed, apologise and give a new time.',
  phrases: [
    { p: 'Sorry, I\'m running late.', note: '"Running late" is what people actually say.', build: ['running late'] },
    { p: 'I\'ll be there in ten minutes.', note: 'Give a clear new time.', build: ['in ten minutes'] },
    { p: 'The traffic is really bad today.', note: 'A simple reason.' },
    { p: 'Please start without me.', note: 'Polite when others are waiting.' },
    { p: 'Thanks for waiting.', note: 'Say it when you arrive.' },
    { p: 'I\'m running a tad late, I do apologise.', fancy: true, note: '"A tad" means "a little"; "I do apologise" sounds very polite.', build: ['a tad late', 'I do apologise'] },
    { p: 'Something came up at the last minute.', fancy: true, note: 'A graceful way to explain a sudden delay.', build: ['came up', 'at the last minute'] }
  ],
  tasks: [
    { task: 'Tell your friend you will be ten minutes late.', answers: [{ text: 'I\'ll be ten minutes late.', keys: ['late|there', 'ten|10|few'] }, { text: 'I\'m running late, ten minutes.', keys: ['running late', 'ten|10|few'] }] },
    { task: 'Ask your colleagues to start the meeting without you.', answers: [{ text: 'Please start without me.', keys: ['start', 'without'] }, { text: 'Please go ahead without me.', keys: ['go ahead', 'without'] }] }
  ],
  convo: [
    { who: 'them', text: 'Hello? Where are you? The meeting starts now.' },
    { who: 'me', text: 'Sorry, I\'m running late.' },
    { who: 'them', text: 'Oh no. What happened?' },
    { who: 'me', text: 'The traffic is really bad today.' },
    { who: 'them', text: 'How long will you be?' },
    { who: 'me', text: 'I\'ll be there in ten minutes. Please start without me.' },
    { who: 'them', text: 'No problem, see you soon.' },
    { who: 'me', text: 'Thanks for waiting.' }
  ] },

{ id: 'phone', title: 'On the phone', icon: '📞', intro: 'Start a call, ask for someone and handle a bad line.',
  phrases: [
    { p: 'Hi, this is Priya calling from the bank.', note: 'Say who you are first.' },
    { p: 'Is this a good time to talk?', note: 'Polite before a long call.' },
    { p: 'Could I speak to Mr Shah, please?', note: 'Asking for someone.', build: ['speak to Mr Shah'] },
    { p: 'Sorry, the line isn\'t very clear.', note: 'When the connection is bad.' },
    { p: 'Could you say that again, please?', note: 'When you missed something.', build: ['say that again'] },
    { p: 'Let me get back to you on that.', fancy: true, note: 'A professional way to say "I\'ll reply later".', build: ['get back to you'] },
    { p: 'I won\'t keep you much longer.', fancy: true, note: 'Polite near the end of a call.', build: ['keep you', 'much longer'] }
  ],
  tasks: [
    { task: 'Ask the person to repeat what they said.', answers: [{ text: 'Could you say that again, please?', keys: ['again'] }, { text: 'Could you repeat that?', keys: ['repeat'] }, { text: 'Sorry, pardon?', keys: ['pardon'] }] },
    { task: 'Ask if it is a good time to talk.', answers: [{ text: 'Is this a good time to talk?', keys: ['good time'] }, { text: 'Are you free to talk?', keys: ['free', 'talk'] }] }
  ],
  convo: [
    { who: 'them', text: 'Hello, City Clinic.' },
    { who: 'me', text: 'Hi, this is Priya. Could I speak to Mr Shah, please?' },
    { who: 'them', text: 'He\'s in a meeting. Can I take a message?' },
    { who: 'me', text: 'Sorry, the line isn\'t very clear. Could you say that again, please?' },
    { who: 'them', text: 'He\'s in a meeting. Shall I ask him to call you?' },
    { who: 'me', text: 'Yes please. My number is on his file.' },
    { who: 'them', text: 'Sure. Anything else?' },
    { who: 'me', text: 'No, thank you. I won\'t keep you much longer. Bye!' }
  ] },

{ id: 'shop', title: 'Shopping', icon: '🛍️', intro: 'Ask for sizes, prices and help in a shop.',
  phrases: [
    { p: 'How much is this?', note: 'The basic price question.' },
    { p: 'Do you have this in a bigger size?', note: 'Asking for another size.', build: ['a bigger size', 'in a bigger size'] },
    { p: 'Can I try it on?', note: 'For clothes.' },
    { p: 'I\'m just looking, thanks.', note: 'When you don\'t need help yet.' },
    { p: 'Is there any discount on this?', note: 'Polite way to ask for a better price.' },
    { p: 'It\'s a bit out of my budget.', fancy: true, note: 'A graceful way to say "too expensive".', build: ['out of my budget'] },
    { p: 'I\'ll think it over and come back.', fancy: true, note: 'A polite way to leave without buying.', build: ['think it over', 'come back'] }
  ],
  tasks: [
    { task: 'Ask the shopkeeper for a smaller size.', answers: [{ text: 'Do you have this in a smaller size?', keys: ['smaller'] }] },
    { task: 'Say politely that something is too expensive.', answers: [{ text: 'It\'s a bit out of my budget.', keys: ['budget'] }, { text: 'It\'s too expensive for me.', keys: ['expensive'] }, { text: 'That\'s a little too costly.', keys: ['costly'] }] }
  ],
  convo: [
    { who: 'them', text: 'Hello! Can I help you find something?' },
    { who: 'me', text: 'I\'m just looking, thanks.' },
    { who: 'them', text: 'Take your time. That shirt is new this week.' },
    { who: 'me', text: 'How much is this?' },
    { who: 'them', text: 'It\'s two thousand rupees.' },
    { who: 'me', text: 'It\'s a bit out of my budget. Is there any discount on this?' },
    { who: 'them', text: 'I can give you ten percent off.' },
    { who: 'me', text: 'Thank you. I\'ll think it over and come back.' }
  ] },

{ id: 'work', title: 'Small talk at work', icon: '💼', intro: 'Chat easily with colleagues before or after work.',
  phrases: [
    { p: 'How was your weekend?', note: 'The classic Monday question.' },
    { p: 'It was quite relaxing, thanks.', note: 'A simple, positive answer.' },
    { p: 'Are you busy these days?', note: 'Friendly check-in.' },
    { p: 'Let\'s grab a coffee sometime.', note: '"Grab a coffee" is casual and friendly.', build: ['grab a coffee'] },
    { p: 'Have a good evening!', note: 'Leaving for the day.' },
    { p: 'I\'m swamped with work this week.', fancy: true, note: '"Swamped" means extremely busy.', build: ['swamped with work'] },
    { p: 'We should catch up properly soon.', fancy: true, note: '"Catch up" means talk about each other\'s news.', build: ['catch up', 'properly soon'] }
  ],
  tasks: [
    { task: 'Ask a colleague how their weekend was.', answers: [{ text: 'How was your weekend?', keys: ['weekend'] }] },
    { task: 'Say that you are very busy this week.', answers: [{ text: 'I\'m swamped with work this week.', keys: ['swamped'] }, { text: 'I\'m very busy this week.', keys: ['busy'] }, { text: 'I have a lot of work this week.', keys: ['lot of work'] }] }
  ],
  convo: [
    { who: 'them', text: 'Morning! How was your weekend?' },
    { who: 'me', text: 'It was quite relaxing, thanks. How about yours?' },
    { who: 'them', text: 'Busy, family visiting. Are you busy these days?' },
    { who: 'me', text: 'I\'m swamped with work this week.' },
    { who: 'them', text: 'Same here. We hardly talk anymore!' },
    { who: 'me', text: 'We should catch up properly soon. Let\'s grab a coffee sometime.' },
    { who: 'them', text: 'Great idea. Friday?' },
    { who: 'me', text: 'Friday works. Have a good day!' }
  ] },

{ id: 'help', title: 'Asking for help', icon: '🙋', intro: 'Ask for directions and favours without feeling awkward.',
  phrases: [
    { p: 'Excuse me, could you help me?', note: 'The polite start to any request.' },
    { p: 'How do I get to the station?', note: 'Asking for directions.', build: ['the station', 'get to the station'] },
    { p: 'Is it far from here?', note: 'Checking the distance.' },
    { p: 'Could you show me on the map?', note: 'When directions are confusing.' },
    { p: 'Thank you so much for your help.', note: 'Always end with thanks.' },
    { p: 'Sorry to bother you, but could I ask a quick favour?', fancy: true, note: 'Very polite way to start asking for help.', build: ['sorry to bother you', 'a quick favour'] },
    { p: 'I really appreciate it.', fancy: true, note: 'A warmer way to say thank you.', build: ['appreciate it'] }
  ],
  tasks: [
    { task: 'Ask a stranger how to get to the bus stop.', answers: [{ text: 'How do I get to the bus stop?', keys: ['bus stop', 'how|where'] }] },
    { task: 'Thank someone warmly for helping you.', answers: [{ text: 'I really appreciate it.', keys: ['appreciate'] }, { text: 'Thank you so much for your help.', keys: ['thank', 'help|much'] }] }
  ],
  convo: [
    { who: 'me', text: 'Excuse me, could you help me?' },
    { who: 'them', text: 'Of course. What do you need?' },
    { who: 'me', text: 'How do I get to the station?' },
    { who: 'them', text: 'Go straight and turn left at the signal.' },
    { who: 'me', text: 'Is it far from here?' },
    { who: 'them', text: 'About five minutes on foot.' },
    { who: 'me', text: 'Thank you so much. I really appreciate it.' }
  ] },

{ id: 'no', title: 'Saying no politely', icon: '🙅', intro: 'Refuse invitations and requests without sounding rude.',
  phrases: [
    { p: 'Thanks for asking, but I can\'t make it.', note: '"Make it" means "come / attend".', build: ['make it', 'I can\'t make it'] },
    { p: 'I\'m afraid I\'m busy that day.', note: '"I\'m afraid" softens bad news.' },
    { p: 'Maybe another time?', note: 'Keeps the door open.' },
    { p: 'I\'d love to, but I already have plans.', note: 'Friendly refusal.', build: ['I\'d love to', 'already have plans'] },
    { p: 'Sorry, I can\'t help with that right now.', note: 'Refusing a request.' },
    { p: 'I\'ll have to pass this time.', fancy: true, note: '"Pass" means politely say no.', build: ['have to pass'] },
    { p: 'Let me check my schedule and get back to you.', fancy: true, note: 'Buys time without saying yes.', build: ['check my schedule', 'get back to you'] }
  ],
  tasks: [
    { task: 'Say no to a party invitation, politely.', answers: [{ text: 'Thanks for asking, but I can\'t make it.', keys: ['make it|come|join'] }, { text: 'I\'ll have to pass this time.', keys: ['pass'] }, { text: 'I already have plans.', keys: ['plans'] }] },
    { task: 'Suggest meeting on another day instead.', answers: [{ text: 'Maybe another time?', keys: ['another'] }, { text: 'How about next week?', keys: ['next'] }, { text: 'Could we do a different day?', keys: ['different|other'] }] }
  ],
  convo: [
    { who: 'them', text: 'We\'re having a dinner party on Saturday. Will you come?' },
    { who: 'me', text: 'Thanks for asking, but I can\'t make it.' },
    { who: 'them', text: 'Oh, that\'s a shame! Are you busy?' },
    { who: 'me', text: 'I\'d love to, but I already have plans.' },
    { who: 'them', text: 'No worries. What about next Sunday?' },
    { who: 'me', text: 'Let me check my schedule and get back to you.' },
    { who: 'them', text: 'Sure, just let me know.' },
    { who: 'me', text: 'Will do. Thanks again!' }
  ] },

{ id: 'compliment', title: 'Compliments & thanks', icon: '🌟', intro: 'Praise people naturally and accept compliments gracefully.',
  phrases: [
    { p: 'You look great today.', note: 'A simple compliment.' },
    { p: 'I love your new haircut.', note: 'Be specific — it sounds sincere.' },
    { p: 'That was a lovely meal, thank you.', note: 'Thanking a host.' },
    { p: 'You did a fantastic job.', note: 'Praising someone\'s work.' },
    { p: 'Thank you, that\'s very kind of you.', note: 'How to accept a compliment.', build: ['very kind of you'] },
    { p: 'I\'m genuinely impressed.', fancy: true, note: '"Genuinely" makes praise sound sincere.', build: ['genuinely impressed'] },
    { p: 'You\'ve outdone yourself this time.', fancy: true, note: 'Means "this is even better than usual".', build: ['outdone yourself'] }
  ],
  tasks: [
    { task: 'Compliment a friend on their new dress.', answers: [{ text: 'I love your new dress.', keys: ['dress', 'love|like|beautiful|lovely|nice|great'] }] },
    { task: 'Accept a compliment politely.', answers: [{ text: 'Thank you, that\'s very kind of you.', keys: ['thank|kind'] }] }
  ],
  convo: [
    { who: 'them', text: 'Welcome! Come in, dinner is ready.' },
    { who: 'me', text: 'Thank you. You look great today.' },
    { who: 'them', text: 'That\'s sweet of you! Please, help yourself.' },
    { who: 'me', text: 'This is wonderful. You\'ve outdone yourself this time.' },
    { who: 'them', text: 'I\'m so glad you like it. Your sari is beautiful, by the way.' },
    { who: 'me', text: 'Thank you, that\'s very kind of you.' },
    { who: 'them', text: 'Would you like some dessert?' },
    { who: 'me', text: 'Yes please. That was a lovely meal, thank you.' }
  ] },

{ id: 'bye', title: 'Ending a conversation', icon: '🚪', intro: 'Leave a chat or a call smoothly and warmly.',
  phrases: [
    { p: 'It was really nice talking to you.', note: 'A warm close.' },
    { p: 'I should get going now.', note: 'A gentle signal that you are leaving.', build: ['get going'] },
    { p: 'Let\'s stay in touch.', note: 'After meeting someone new.' },
    { p: 'See you next week!', note: 'When you\'ll meet again.' },
    { p: 'Take care of yourself.', note: 'Caring goodbye.' },
    { p: 'I won\'t keep you any longer.', fancy: true, note: 'Polite exit — puts the other person first.', build: ['keep you', 'any longer'] },
    { p: 'Give my regards to your family.', fancy: true, note: '"Regards" means good wishes.', build: ['my regards', 'to your family'] }
  ],
  tasks: [
    { task: 'Tell someone politely that you need to leave.', answers: [{ text: 'I should get going now.', keys: ['get going|leave|go'] }] },
    { task: 'Ask someone to stay in touch.', answers: [{ text: 'Let\'s stay in touch.', keys: ['touch'] }, { text: 'Let\'s keep in contact.', keys: ['contact'] }] }
  ],
  convo: [
    { who: 'them', text: '…and that\'s how we ended up in Goa!' },
    { who: 'me', text: 'What a story! It was really nice talking to you.' },
    { who: 'them', text: 'You too! Are you leaving already?' },
    { who: 'me', text: 'Yes, I should get going now. I won\'t keep you any longer.' },
    { who: 'them', text: 'Okay. Let me give you my number.' },
    { who: 'me', text: 'Great. Let\'s stay in touch.' },
    { who: 'them', text: 'Definitely. Take care!' },
    { who: 'me', text: 'You too. Give my regards to your family.' }
  ] }
];
