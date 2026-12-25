/* THINK & SPEAK — Offline practice for the advanced course (used when Claude is not available).
   Order matches each step's `practice` list in content6.js. All passages are invented examples.
   Item: { type, prompt, material, model, checks } */
(function () {
  const A = (prompt, material, model, checks) => ({ type: 'analyse', prompt, material, model, checks });
  const S = (prompt, model, checks) => ({ type: 'speak', prompt, material: '', model, checks });
  const W = (prompt, material, model, checks) => ({ type: 'rewrite', prompt, material, model, checks });
  TS.COURSE_OFFLINE = {
  th1: [
    A('Name the claim, the evidence and the hidden assumption.', 'Since our society put up a "No Parking" board at the gate, two cars have been scratched in the lane outside. The board is clearly pushing people to park on the street, where cars get damaged.',
      'Claim: the board is causing the scratched cars. Evidence: two cars were scratched after the board went up. Assumption: the cars were scratched because they were parked on the street, and nothing else changed — but two cases could easily be chance.', ['I named the claim in one sentence', 'I named the evidence', 'I stated the unstated assumption']),
    A('Find the claim, the evidence and the assumption.', 'My cousin started drinking green tea every morning and lost four kilos in two months. Anyone who wants to lose weight should drink green tea.',
      'Claim: green tea causes weight loss for anyone. Evidence: one cousin lost four kilos. Assumptions: the tea caused it rather than other changes, and what worked for one person will work for everyone.', ['Claim, evidence and assumption each identified', 'I noticed it rests on a single case', 'I spoke in complete sentences']),
    S('Think of an argument you heard recently — on the news, at work or at home. Say aloud its claim, its evidence and its hidden assumption.',
      'Example: "My neighbour said online classes are useless because his son\'s marks dropped. The claim is that online classes don\'t work; the evidence is one child\'s marks; the assumption is that the format, not something else that year, caused the drop."', ['I described the argument briefly', 'I separated claim, evidence and assumption', 'I sounded calm and structured'])
  ],
  th2: [
    A('What has to be true for this conclusion to follow? Name the most important hidden assumption.', 'The new café near the station is always crowded, so opening a second café nearby would be a guaranteed success.',
      'Hidden assumptions: the crowd is there because of demand for cafés rather than this café\'s location or novelty; the market isn\'t already full; a second café wouldn\'t simply split the same customers. The most important is that demand would grow, not just divide.', ['I listed more than one assumption', 'I picked the most important one', 'I explained why it matters']),
    A('Spot the hidden assumptions.', 'Students who attend extra coaching get higher marks. So every school should make extra coaching compulsory.',
      'Assumptions: coaching causes the higher marks, rather than motivated or wealthier students choosing coaching; the same effect would appear when coaching is forced; there are no costs such as tiredness or less free time.', ['I questioned cause versus selection', 'I asked whether forcing it changes the effect', 'I mentioned possible costs']),
    S('Your colleague says, "We should hire more people — everyone is staying late." Say aloud the assumptions behind this, and one question you would ask first.',
      '"That assumes the late hours come from too much work, not from unclear priorities or long meetings. It also assumes new people would reduce the load quickly, though training takes time. Before hiring, I\'d ask: what exactly are people doing in those extra hours?"', ['I named at least two assumptions', 'I asked one useful question', 'I stayed respectful'])
  ],
  th3: [
    A('Name the reasoning flaw and explain it.', 'Ever since the new mayor took office, there has been more rain. People should think carefully before voting for him again.',
      'False cause: rain followed the new mayor, but that doesn\'t mean he caused it. Weather has nothing to do with who is mayor; the timing is coincidence.', ['I named the pattern (false cause)', 'I explained the flaw in plain words', 'I kept it short']),
    A('Which pattern is this, and what is wrong with it?', 'If we allow staff to work from home one day a week, soon they will want two days, then the whole week, and the office will become pointless.',
      'Slippery slope: it assumes one small step will inevitably lead to an extreme result without showing why. The organisation can simply set a limit and keep it.', ['I named slippery slope', 'I explained why the chain isn\'t inevitable', 'I offered a sensible alternative']),
    A('Find the flaw.', 'Look at these five successful founders who dropped out of college. Clearly, a degree is a waste of time for anyone who wants to succeed.',
      'Cherry-picking (and survivorship): five famous examples are chosen, while the many dropouts who struggled, and the many graduates who succeeded, are ignored.', ['I named cherry-picking', 'I mentioned the ignored cases', 'I avoided overstating the opposite'])
  ],
  th4: [
    S('Choose a view you disagree with (for example: "Children should not have homework"). Give its strongest case in 45 seconds, as its smartest supporter would.',
      '"Supporters argue that beyond a modest amount, homework adds stress without improving learning, especially for younger children. They point out that free time builds creativity, sleep and family bonds, and that unequal home support makes homework unfair. In their view, school hours should be enough."', ['I argued it fairly, without mocking', 'I gave two or three real reasons', 'A supporter would agree with my summary']),
    S('Steelman the other side: "Cities should ban private cars from their centres." If you agree, argue against it; if you disagree, argue for it.',
      'For: "Car-free centres are quieter, safer and cleaner; shops often gain customers as walking increases; public transport becomes more reliable." Against: "Older and disabled people may lose access; businesses depending on deliveries suffer; without good transport, people simply go elsewhere."', ['I argued the side I don\'t hold', 'My reasons were the strongest ones', 'I used a clear structure']),
    A('This is a weak (straw man) version of an argument. Restate it as a steelman.', '"People who want a four-day work week are just lazy and don\'t want to work."',
      'Steelman: "Supporters believe that a shorter week can keep output the same by cutting wasted time, while improving health, focus and staff retention."', ['I removed the insult', 'I stated the real reasoning', 'I kept it to one or two sentences'])
  ],
  th5: [
    A('How strong is this evidence? Use sample size, source and comparison.', 'An energy-drink company surveyed 50 of its customers and found that 80% said the drink improves their concentration.',
      'Weak: 50 people is small; they are existing customers who already like the drink; the company benefits from the result; "said it improves" is self-reported with no comparison group.', ['I mentioned sample size', 'I mentioned the source\'s interest', 'I noted the lack of comparison']),
    A('Compare these two pieces of evidence. Which is stronger, and why?', 'A) A friend says her son became calmer after switching to a new school. B) A study followed 2,000 students who changed schools and compared them with similar students who did not.',
      'B is much stronger: it is larger and includes a comparison group, so it can separate the effect of changing schools from ordinary growing up. A is one story, which may be true but can\'t be generalised.', ['I chose B with reasons', 'I mentioned the comparison group', 'I was fair to the anecdote']),
    S('Think of a claim you believe (for example, "walking after dinner helps sleep"). Say aloud what evidence supports it and how strong that evidence really is.',
      '"I believe walking after dinner helps me sleep. My evidence is my own experience over a few months, which is real but personal — I might also be sleeping better because I\'m less stressed. I\'d trust it more if I saw a study comparing walkers with non-walkers."', ['I stated the claim and my evidence', 'I judged its strength honestly', 'I said what would make it stronger'])
  ],
  th6: [
    S('Should you accept a better-paid job in another city? Talk through what you know, what you don\'t know, the cost of being wrong, and whether it is reversible.',
      '"I know the salary is higher and the role is interesting. I don\'t know the team or how my family would settle. If I take it and it goes badly, I could probably find work back home within a year — so it\'s partly reversible. Turning it down might mean missing a rare chance. I\'d visit, meet the team, then decide."', ['I separated known and unknown', 'I considered the cost of being wrong both ways', 'I mentioned reversibility']),
    S('Your phone is three years old and slowing down. Decide aloud whether to replace it now or wait, using the same method.',
      '"Known: it\'s slower and the battery is weak. Unknown: whether a new model is coming soon. Being wrong is cheap either way — it\'s not a huge cost and I can change my mind. So it\'s a reversible, low-stakes decision: I\'ll replace the battery now and decide in six months."', ['I kept it proportionate', 'I named what I don\'t know', 'I reached a clear decision']),
    A('What is missing from this decision?', 'We should definitely move our wedding outdoors. The garden looks beautiful in the photos and it will make the day special.',
      'It ignores uncertainty and the cost of being wrong: weather, heat, insects, guests who can\'t walk on grass. A clear thinker would ask what the backup plan is if it rains — the decision is hard to reverse on the day.', ['I spotted the missing uncertainty', 'I named the cost of being wrong', 'I suggested a backup or check'])
  ],
  th7: [
    S('Describe the trade-off between living near your work and living in a quieter area far away. End with your choice.',
      '"Living near work saves time and energy every day, at the cost of noise, higher rent and less space. Living farther away gives me peace and room, at the cost of a long commute. I\'d choose near work — time is the one thing I can\'t buy back."', ['I described gains and costs for both', 'I used "at the cost of" or similar', 'I made a clear choice with a reason']),
    S('Explain the trade-off in buying an expensive, high-quality item versus a cheap one.',
      '"A high-quality item costs more up front but usually lasts longer and works better, so it can be cheaper over time. A cheap one saves money now, at the cost of replacing it sooner. For things I use daily, I pay for quality; for things I rarely use, cheap is fine."', ['I named both sides honestly', 'I avoided saying one is simply "better"', 'I gave a rule I would follow']),
    W('Rewrite this one-sided statement as a fair trade-off, aloud.', '"Online shopping is just better than going to shops. Full stop."',
      '"Online shopping is faster and more convenient, at the cost of not seeing or trying the product, and of losing the experience of local shops."', ['I kept the original point', 'I added what it costs', 'It sounds balanced, not weak'])
  ],
  th8: [
    A('The family is arguing in circles. What question would move this discussion forward?', 'Two parents argue for an hour about which school is "best" for their daughter. One wants the school with top exam results; the other wants the smaller school five minutes away.',
      'The useful question is: "Best for what?" — exam results, her happiness, or a short journey? Once they agree on what matters most, the choice becomes much easier.', ['I asked about goals or definitions', 'I explained why it helps', 'I avoided taking sides']),
    S('Your team keeps arguing about whether a project was a "success". Ask aloud the question that would settle it, and explain why.',
      '"Before we argue further — what did we say success would look like when we started? If we agree on that measure, we can simply check the result instead of debating opinions."', ['My question clarified the goal or measure', 'I explained how it moves things forward', 'I sounded constructive']),
    S('Someone says, "Social media is ruining young people." Ask two questions that would make the discussion clearer.',
      '"What exactly do you mean by ruining — their sleep, their mood, their attention? And how would we know — are we comparing them with young people who use it less?"', ['I asked about the definition', 'I asked about the evidence', 'I stayed neutral'])
  ],
  th9: [
    A('Separate the facts from the interpretation, and offer another interpretation.', 'After the new manager joined, three senior staff resigned within a month. Clearly, nobody can work with her.',
      'Fact: three senior staff resigned in the month after she joined. Interpretation: nobody can work with her. Alternative: they may have planned to leave anyway, received better offers, or disagreed with a change she was asked to make.', ['I named the fact', 'I named the interpretation', 'I offered a different interpretation']),
    A('What is fact and what is interpretation here?', 'Ticket sales for the city film festival fell by a quarter this year — proof that people have lost interest in cinema.',
      'Fact: ticket sales fell by a quarter. Interpretation: people have lost interest in cinema. Alternatives: higher prices, a clash with another event, worse weather, or more festival films available online.', ['Fact and interpretation separated', 'At least two alternative explanations', 'I didn\'t overclaim myself']),
    S('Think of a headline or a remark you heard this week. Say aloud which part was fact and which was interpretation.',
      'Example: "A friend said the traffic police are useless because the junction near his office jammed again. The fact is that the junction jammed; that the police are useless is his interpretation — a broken signal or roadworks could explain it."', ['I described it briefly', 'I separated the two clearly', 'I offered another reading'])
  ],
  th10: [
    S('Describe something you changed your mind about. Say your old view, what changed it, and your view now.',
      '"I used to think reading on a phone was as good as reading a book. After noticing that I remembered far less from articles on my phone, I changed my mind. Now I think phones are fine for news, but for anything I want to remember, I read on paper."', ['Old view stated', 'What changed it was specific', 'New view stated with the right confidence']),
    S('Imagine you strongly supported a plan at work, and new figures show it isn\'t working. Say aloud how you would admit the change of mind to your team.',
      '"When we started, I was confident this plan would cut delays. The last two months\' figures show it hasn\'t — delays are about the same. So I\'ve changed my view: I think we should pause it and look at why. I\'d rather change course now than defend something that isn\'t working."', ['I admitted it clearly', 'I referred to the evidence', 'I proposed a next step']),
    W('This sounds defensive. Say it as a confident change of mind.', '"Well, I mean, maybe I was a bit wrong, but anyway everyone thought the same, so it doesn\'t matter."',
      '"I was wrong about this. The evidence showed something different from what I expected, and I\'ve updated my view."', ['No excuses or blaming others', 'Short and clear', 'Sounds confident, not embarrassed'])
  ],
  th11: [
    A('Work back from the solution to the real problem. Does the solution fit?', 'Our apartment committee wants to install CCTV cameras on every floor because residents complain that parcels go missing.',
      'Ask why: parcels go missing because they are left unattended at the gate. The real problem is that there\'s no safe place for deliveries. A parcel locker or a rule that guards sign for parcels might solve it more cheaply than cameras everywhere.', ['I asked why at least twice', 'I found the underlying problem', 'I judged whether the solution fits']),
    S('A friend says, "I need a better laptop — I can\'t finish my work." Ask "why" questions aloud to find the real problem.',
      '"Why can\'t you finish? — I keep getting distracted. Why? — Notifications and messages. So is the laptop really the problem? It sounds like the real problem is interruptions — turning off notifications might help more than a new laptop."', ['I asked a chain of why questions', 'I reached a different root problem', 'I suggested a fitting solution']),
    A('Is this the real problem?', 'The school wants to buy tablets for every classroom because students\' reading scores have dropped.',
      'The real problem is falling reading scores. Before buying tablets, ask why scores dropped — less reading time, fewer books at home, a teacher shortage? Tablets only help if the cause is a lack of materials; otherwise more reading time or library hours may fit better.', ['I identified the real problem', 'I asked about causes', 'I judged the solution\'s fit'])
  ],
  th12: [
    S('Think aloud: "Should our town build a new stadium?" Announce two or three parts, go through them, then conclude.',
      '"Let me look at cost, benefit and alternatives. Cost: high, and paid by taxpayers. Benefit: events and some jobs, but mainly on match days. Alternatives: improving parks and local grounds would help more people every day. So on balance, I\'d prefer smaller sports facilities over one big stadium."', ['I announced the parts first', 'I took them in order', 'I ended with a clear conclusion']),
    S('Think aloud: "Is it better to rent or to buy a home?"',
      '"I\'ll consider money, freedom and security. Money: buying builds an asset, but rent can be cheaper month to month. Freedom: renting makes moving easy. Security: owning means no landlord can ask you to leave. So it depends on how settled you are — if you\'ll stay many years, buying usually makes sense."', ['Clear structure announced', 'Each part brief', 'Conclusion follows from the parts']),
    S('Think aloud: "Should children learn to code at school?"',
      '"Let me think in two parts: benefits and costs. Benefits: logical thinking, problem-solving and useful job skills. Costs: time taken from other subjects and a shortage of trained teachers. On balance, yes — but as a short, practical course rather than a major subject."', ['I used two or three parts', 'I sounded organised', 'I finished with a decision'])
  ],
  ar1: [
    S('Answer at once with PREP: "Is it important to be on time?"',
      '"Yes, I think punctuality really matters (P). Being on time shows respect for other people\'s time (R). When a meeting starts fifteen minutes late because one person is delayed, ten people lose those minutes (E). So being punctual is a small habit with a big effect (P)."', ['Point stated first', 'Reason and example both present', 'Final point closes the answer']),
    S('Answer with PREP: "Should people be allowed to use phones at the dinner table?"',
      '"I don\'t think so (P). Meals are one of the few times families talk properly (R). In our house, when we keep phones away at dinner, conversations last much longer (E). So I\'d keep phones off the table (P)."', ['Clear structure', 'A specific example', 'Under one minute']),
    S('Answer with PREP: "Is it better to work in a big company or a small one?"',
      '"For early in a career, I\'d choose a small company (P), because you get responsibility quickly and learn many skills (R). A friend in a ten-person firm was handling clients within six months (E). So for learning fast, small is better (P)."', ['Point first', 'Example supports the reason', 'Clear close'])
  ],
  ar2: [
    W('Say this bottom-line first.', '"So, I spoke to the supplier, and they said the truck had a problem, and then there was a holiday on Monday, and the warehouse is short-staffed, so basically the delivery will now come next Thursday."',
      '"The delivery will arrive next Thursday instead of Monday. The supplier\'s truck broke down, and Monday\'s holiday added a delay."', ['First sentence gives the conclusion', 'Only the necessary reasons', 'Much shorter than the original']),
    S('A friend asks, "How was your holiday?" Answer with the bottom line first, then two details.',
      '"Wonderful — the most relaxing week I\'ve had in years. The hotel was right on the beach, and we didn\'t look at a single email."', ['First sentence answers the question', 'Two specific details', 'No long build-up']),
    S('Your boss asks, "Can we launch on the 1st?" Answer bottom line first.',
      '"Not on the 1st — the 8th is realistic. Testing needs one more week, and I\'d rather launch late than launch with bugs."', ['Clear yes/no at the start', 'A realistic alternative', 'Brief reason'])
  ],
  ar3: [
    W('Say this in about half the words.', '"What I basically want to say is that, in my personal opinion, I really feel that we should probably think about maybe starting the meeting a little bit earlier than usual."',
      '"I think we should start the meeting earlier."', ['Filler removed', 'Meaning kept', 'About half the length or less']),
    W('Cut this to half its length without losing meaning.', '"The reason why I am calling you today is because I wanted to ask whether it might be possible for you to send me the report that we discussed in our meeting last week, if that is okay with you."',
      '"I\'m calling to ask for the report we discussed last week. Could you send it?"', ['Purpose stated early', 'Polite but short', 'No repetition']),
    S('Explain your morning routine in exactly three short sentences.',
      '"I wake up at six and drink water. I walk for twenty minutes. Then I plan my day over breakfast."', ['Three sentences only', 'Each sentence short', 'Nothing repeated'])
  ],
  ar4: [
    S('Give two reasons why you like (or dislike) your city. Use signposts: "There are two reasons… The first… The second…"',
      '"There are two reasons I love Ahmedabad. The first is the food — you can eat brilliantly at any hour. The second, and more important, is the people: strangers will go out of their way to help you."', ['I announced the number of points', 'I used "the first / the second"', 'I signalled which matters more']),
    S('Explain how to prepare for an important meeting in three steps, with clear signposts.',
      '"I\'d prepare in three steps. First, decide the one thing you want from the meeting. Second, write down the likely questions and your answers. Finally, arrive five minutes early to settle your mind."', ['Steps announced', 'First / second / finally', 'Each step one sentence']),
    W('Add signposts so this is easy to follow.', '"Exercise helps your heart and it helps your mood and also it helps you sleep better at night."',
      '"Exercise helps in three ways. First, it strengthens your heart. Second, it lifts your mood. And third, it helps you sleep better."', ['Number of points announced', 'Each point separated', 'Sounds natural, not robotic'])
  ],
  ar5: [
    S('Explain what a credit score is to a teenager, using one analogy and one example.',
      '"A credit score is a number that shows how reliable you are with borrowed money. It\'s like a school report card for paying back loans. For example, if you always pay your phone bill on time, your score goes up, and banks are happier to lend to you later."', ['Plain explanation first', 'One everyday analogy', 'One concrete example']),
    S('Explain how a vaccine works to someone with no science background.',
      '"A vaccine teaches your body to recognise a germ before you ever meet the real thing. It\'s like showing a security guard a photo of a thief, so he spots him instantly later. For example, after a measles vaccine, your body can fight off measles quickly if you\'re exposed."', ['No jargon', 'A clear analogy', 'An example']),
    W('Say this in plain English a 12-year-old would understand.', '"Compound interest refers to the accumulation of interest on both the principal amount and the previously accrued interest over successive periods."',
      '"Compound interest means you earn interest on your interest. If you save ₹1,000 and earn ₹100 interest, next year you earn interest on ₹1,100 — so your money grows faster and faster, like a snowball rolling downhill."', ['Jargon removed', 'Meaning kept', 'An image or example added'])
  ],
  ar6: [
    S('Persuade a friend who never exercises to start walking. Link to their interests, answer their objection, and end with a request.',
      '"You keep saying you\'re exhausted by the evening — a short walk actually gives most people more energy, not less. I know you say there\'s no time, but it\'s only twenty minutes. How about we walk together after dinner on Tuesday and Thursday this week?"', ['I linked to what they care about', 'I answered a likely objection', 'I ended with a concrete ask']),
    S('Persuade your family to have one screen-free evening a week.',
      '"We all say we never get time to talk properly. One evening a week without screens would give us that. I know there\'s a favourite show on Fridays, so let\'s pick Wednesday. Can we try it for a month and see how it feels?"', ['Started from their interest', 'Handled an objection', 'Clear, small first step']),
    S('Persuade your manager to let you attend a two-day training course.',
      '"You mentioned we need someone who can handle the new reporting system. This course covers exactly that, and I\'d come back able to train the team. I\'ve arranged cover for both days. Could I go ahead and register?"', ['Linked to the manager\'s needs', 'Removed the main obstacle', 'Ended with a direct question'])
  ],
  ar7: [
    S('Tell a short story about a time something went wrong while travelling. Setup, tension, turn, point — under a minute.',
      '"Last winter I reached the airport and realised my ID was at home, forty minutes away. The flight was in ninety minutes. My brother raced across the city on his scooter and handed it to me at the gate with ten minutes to spare. Since then, I check my documents the night before — every single time."', ['Quick setup', 'A clear moment of tension', 'A point at the end']),
    S('Tell a story about meeting someone who changed how you think.',
      '"In my first job, an older colleague never raised his voice, even in crises. One day a client shouted at him for ten minutes; he listened, then calmly solved the problem. The client apologised. That day I learned that calm is more powerful than loud."', ['Vivid but short', 'One specific moment', 'A clear lesson']),
    W('This story drags. Say it in a tighter, more vivid way.', '"So there was this one time, I think it was maybe a Sunday or Saturday, we went to a restaurant, and it was okay, and then the lights went off, and everyone was confused, and then after some time they came back on."',
      '"One Saturday, halfway through dinner, the whole restaurant went dark. For a moment there was total silence — then someone started singing "Happy Birthday" to nobody in particular, and the entire room joined in."', ['Specific time and place', 'One vivid detail', 'Something memorable at the end'])
  ],
  ar8: [
    S('Someone says, "Your idea sounds expensive and pointless." Respond calmly: acknowledge, answer honestly, offer a follow-up.',
      '"That\'s a fair concern. It does cost more at the start, but most of that is one-time, and it should save time every week after that. I don\'t have the full figures with me — I\'ll share them by Friday so we can judge properly."', ['Acknowledged the concern', 'Answered honestly without inventing facts', 'Offered a follow-up']),
    S('You are asked a question you can\'t answer: "What will this cost in five years?" Respond well.',
      '"Good question — I don\'t have a reliable five-year figure yet. What I can say is that the yearly running cost is small compared with the setup. I\'ll work out a five-year estimate and send it to you."', ['Admitted what I don\'t know', 'Shared what I do know', 'Committed to a next step']),
    S('In a discussion, someone says sharply, "You clearly don\'t understand the problem." Respond without getting defensive.',
      '"I may well be missing something — tell me which part you think I\'ve got wrong. As I see it, the main issue is the delay in approvals; if there\'s more to it, I\'d genuinely like to hear it."', ['Stayed calm', 'Invited their view', 'Restated my position clearly'])
  ],
  ar9: [
    S('A friend says, "Exams are the only fair way to judge students." Disagree with grace.',
      '"You\'re right that exams treat everyone the same on the day. Where I\'d push back is that one bad day can outweigh a whole year of work. Maybe a mix of exams and coursework would be fairer to everyone?"', ['Acknowledged their point', 'Disagreed with a reason', 'Offered a way forward']),
    S('Your colleague insists, "We should cancel the team outing to save money." Disagree respectfully.',
      '"I understand the budget is tight. I\'m not convinced cancelling is the best saving, though — the outing is one of the few things that keeps the team together. Could we do something simpler and cheaper instead?"', ['Respectful tone', 'A clear reason', 'An alternative']),
    W('This disagreement is too harsh. Say it with grace but stay firm.', '"No, that\'s completely wrong. You don\'t know what you\'re talking about."',
      '"I see it differently. From what I\'ve seen, the numbers point the other way — can I show you why?"', ['No personal attack', 'Still clearly disagrees', 'Invites further discussion'])
  ],
  ar10: [
    W('Say this message in casual, neutral and formal registers.', '"I can\'t come to the meeting tomorrow."',
      'Casual: "I can\'t make it tomorrow, sorry!" Neutral: "I\'m afraid I can\'t attend the meeting tomorrow." Formal: "Unfortunately, I will be unable to attend tomorrow\'s meeting. Please accept my apologies."', ['Three clearly different registers', 'Casual uses contractions', 'Formal uses fuller forms']),
    W('Make this formal for an email to a senior person.', '"Hey, can you send me that file ASAP? Thanks!"',
      '"Could you please send me the file when you have a moment? Thank you very much."', ['Polite request form', 'No slang or abbreviations', 'Still short']),
    S('Tell the same piece of news — "I\'m changing jobs" — first to a close friend, then to your boss.',
      'Friend: "Guess what — I\'m switching jobs! I start next month." Boss: "I wanted to let you know that I\'ve accepted a new position. My last day will be the 30th, and I\'ll make sure the handover is smooth."', ['Clear difference in tone', 'Boss version is professional', 'Friend version sounds natural'])
  ],
  ar11: [
    W('Replace the vague words with precise ones.', '"The movie was very good and the acting was nice, but the story was a bit bad."',
      '"The film was gripping and the acting convincing, though the plot was predictable."', ['"Very good", "nice", "bad" replaced', 'Words fit the meaning exactly', 'Sounds natural']),
    W('Make this description precise.', '"Our new manager is good. She does things in a nice way and is very okay with everyone."',
      '"Our new manager is decisive and fair. She explains her decisions clearly and treats everyone with respect."', ['Vague words replaced', 'Specific qualities named', 'Natural sentences']),
    S('Describe a meal you enjoyed recently without using "good", "nice", "tasty" or "very".',
      '"Last night\'s biryani was fragrant and perfectly spiced, the rice light and separate, with tender pieces of chicken that fell apart at a touch."', ['Avoided the banned words', 'Used precise, vivid words', 'Painted a clear picture'])
  ],
  ar12: [
    W('This ending trails off. Give it a crisp closing line.', '"…so yeah, that\'s basically it, I think, more or less, that\'s all I wanted to say really."',
      '"So that\'s my proposal: a short trial for one month, and we decide based on the results."', ['Summarises the point', 'No filler', 'Ends cleanly']),
    S('Give a 30-second opinion on "Should people learn a second language?" and finish with a strong closing line.',
      '"…A second language opens doors at work, deepens friendships and even keeps the brain sharp. So learning one isn\'t a luxury — it\'s one of the best investments of time you can make."', ['A clear final sentence', 'Memorable or summarising', 'Stopped after the close']),
    S('End a short talk about saving money with a closing line that tells people what to do next.',
      '"…So here\'s my one request: tonight, set up an automatic transfer of even a small amount into savings. Start small — but start this week."', ['Clear call to action', 'Short and direct', 'Ended without trailing off'])
  ]
  };
})();
