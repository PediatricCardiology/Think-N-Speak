/* THINK & SPEAK — Curriculum part 3: Section 3 "Confident Communicator" (lessons 21–30) */
TS.LESSONS.push(
/* ---------------- 21 ---------------- */
{ id: 't5', pillar: 'think', section: 3, level: 'B2', title: 'Thinking Traps (Cognitive Biases)',
  objective: 'Recognise three common thinking traps: confirmation bias, anchoring and the sunk-cost fallacy.',
  learn: [
    { h: 'Confirmation bias', t: 'We notice information that supports what we already believe and ignore the rest. Antidote: ask "What would change my mind?"' },
    { h: 'Anchoring', t: 'The first number we hear influences our judgement. If a shirt is "₹4,000, now ₹2,000", ₹2,000 feels cheap, even if the shirt is worth ₹800. Antidote: decide your own value before looking at the price.' },
    { h: 'Sunk-cost fallacy', t: 'We continue something because we have already invested in it, not because it is still worth it. "I paid for the course, so I must finish it" — even if it is useless. Antidote: ask "If I were starting today, would I choose this?"' }
  ],
  example: { title: 'Everyday trap', body: 'You have watched 3 hours of a boring series. "I\'ve come this far, I might as well finish." The 3 hours are gone either way; the only question is whether the next hour is worth it.' },
  takeaway: 'What would change my mind? What is it really worth? Would I start this today?',
  exercises: [
    { type: 'match', q: 'Match the trap to the example.',
      pairs: [['Confirmation bias', 'Reading only news that agrees with your opinion'], ['Anchoring', 'A car seems cheap because the first one you saw was far more expensive'], ['Sunk-cost fallacy', 'Staying in a failing project because you have already spent two years on it']],
      why: 'Naming the trap is the first step to avoiding it.' },
    { type: 'mcq', q: '"I\'ve already paid for this gym for a year, so I\'ll keep going even though my knee hurts every time." Which trap is this?',
      options: ['Anchoring', 'Sunk-cost fallacy', 'Confirmation bias', 'None'], answer: 1,
      why: 'The money is already spent either way. The decision should be about your knee and your health now.' },
    { type: 'mcq', q: 'A seller says, "Most people pay ₹50,000 for this, but I\'ll give it to you for ₹35,000." What should a clear thinker do first?',
      options: ['Accept quickly before the price rises', 'Check what similar items actually cost elsewhere', 'Offer ₹34,000', 'Feel happy about the discount'], answer: 1,
      why: '₹50,000 is an anchor. Your decision should be based on the real market value, not the first number you heard.' },
    { type: 'mcq', q: 'Which question best protects you from confirmation bias?',
      options: ['"Who agrees with me?"', '"What evidence would prove me wrong?"', '"How can I win this argument?"', '"Why are others confused?"'], answer: 1,
      why: 'Actively looking for disconfirming evidence balances our natural habit of looking for support.' },
    { type: 'write', q: 'Spot your own trap', prompt: 'Describe a time you (or someone you know) fell into one of these three traps. What would a clearer decision have looked like?',
      model: 'I kept repairing my old scooter because I had already spent ₹15,000 on repairs (sunk cost). A clearer decision would have compared the cost of future repairs with the price of a second-hand scooter.',
      checks: ['Named one trap correctly', 'Described the real situation', 'Explained a better decision'], minWords: 25 }
  ] },

/* ---------------- 22 ---------------- */
{ id: 's5', pillar: 'speak', section: 3, level: 'B2', title: 'Speaking Up in Meetings',
  objective: 'Enter a discussion, share a point briefly, and build on others\' ideas.',
  learn: [
    { h: 'Getting in', t: '"Can I add something here?"\n"Just to build on what Anil said…"\n"Could I come in on that point?"' },
    { h: 'Say it short', t: 'Meetings reward short, clear points: one point, one reason, then stop. Long speeches lose attention.' },
    { h: 'Useful meeting moves', t: 'Building: "Building on that…"\nChecking: "So are we agreeing that…?"\nRedirecting: "Could we come back to the budget?"\nClosing: "So the next step is… Who will…?"' }
  ],
  example: { title: 'Joining in', body: '"Can I add something? Building on Priya\'s point about cost, if we buy in bulk, the price drops by about 10%. That might solve the budget issue."' },
  takeaway: 'Signal → point → reason → stop.',
  exercises: [
    { type: 'mcq', q: 'Two people are discussing and you want to join. What is most natural?',
      options: ['Wait until the meeting ends', '"Can I add something here?"', 'Start talking loudly', '"Excuse me, I am speaking now."'], answer: 1,
      why: 'A short signal phrase lets you enter politely without interrupting rudely.' },
    { type: 'match', q: 'Match each phrase to its purpose.',
      pairs: [['"Building on that…"', 'adding to someone\'s idea'], ['"So are we agreeing that…?"', 'checking agreement'], ['"Could we come back to the budget?"', 'redirecting the discussion'], ['"So who will send the summary?"', 'agreeing on next steps']],
      why: 'Knowing these phrases helps you take part confidently in any meeting.' },
    { type: 'listen', say: 'I agree the venue is too small. But rather than cancelling, could we split the event into two smaller sessions on different days?', q: 'What is the speaker suggesting?',
      options: ['Cancel the event', 'Find a bigger venue', 'Run two smaller sessions', 'Postpone the event'], answer: 2,
      why: 'The speaker agrees with the problem but proposes splitting the event into two smaller sessions.' },
    { type: 'order', mode: 'words', q: 'Build the meeting phrase.', items: ['Could', 'we', 'come', 'back', 'to', 'the', 'main', 'question?'],
      why: 'A polite way to redirect a discussion that has drifted.' },
    { type: 'speak', q: 'Meeting contribution', prompt: 'Your team is discussing whether to start work at 8 am instead of 9 am. Enter the discussion, make one point with a reason, and suggest a next step. Keep it under 40 seconds.', seconds: 40,
      tips: ['"Can I add something?"', 'One point + one reason', '"Maybe we could try it for a month and…"'] }
  ] },

/* ---------------- 23 ---------------- */
{ id: 'a5', pillar: 'artic', section: 3, level: 'B2', title: 'Problem – Analysis – Solution',
  objective: 'Present an issue in three parts: the problem, why it happens, and what to do.',
  learn: [
    { h: 'Problem', t: 'State it clearly and show its size. "Patients wait an average of two hours for reports."' },
    { h: 'Analysis', t: 'Explain why it happens, using what you know. "Reports are printed only twice a day, at 11 am and 4 pm."' },
    { h: 'Solution', t: 'Propose an action that addresses the cause. "Send reports electronically as soon as they are ready."' },
    { h: 'Why this order', t: 'If you jump to the solution, people argue about it. If they first agree on the problem and cause, the solution feels logical.' }
  ],
  example: { title: 'Home example', body: 'Problem: Our electricity bill doubled this summer.\nAnalysis: The old air conditioner runs eight hours a night and is not energy-efficient.\nSolution: Set it to 24°C with a timer, and plan to replace it with an efficient model.' },
  takeaway: 'Agree on the problem and cause before proposing the fix.',
  exercises: [
    { type: 'order', mode: 'ideas', q: 'Arrange this PAS explanation.',
      items: ['Many new staff leave within three months.', 'Exit interviews show they felt unsupported in their first weeks.', 'Most were given no named person to ask for help.', 'We should assign every new joiner a buddy for their first month.'],
      why: 'Problem → evidence → cause → solution that addresses the cause.' },
    { type: 'mcq', q: 'Problem: "Students are failing the reading test." Analysis: "Most of them never read outside class." Which solution best matches the analysis?',
      options: ['Make the test easier', 'Start a 15-minute daily reading period with interesting books', 'Punish low scores', 'Hire a new principal'], answer: 1,
      why: 'The cause is lack of reading practice. B directly increases reading practice.' },
    { type: 'mcq', q: 'Why should you analyse the cause before proposing a solution?',
      options: ['It makes the talk longer', 'The solution may otherwise treat the symptom, not the cause', 'Analysis sounds intelligent', 'It is a rule of grammar'], answer: 1,
      why: 'Without analysis, you might fix the wrong thing.' },
    { type: 'write', q: 'Your PAS', prompt: 'Describe a real problem around you using Problem – Analysis – Solution.', fields: ['Problem', 'Analysis', 'Solution'],
      model: 'Problem: Our apartment lift breaks down almost every month.\nAnalysis: It is serviced only when it fails, and nobody owns the maintenance contract.\nSolution: The committee should sign an annual maintenance contract with quarterly checks, and one member should be responsible for following up.',
      checks: ['Problem is specific', 'Analysis gives a cause', 'Solution addresses that cause', 'Solution is practical'], minWords: 35 },
    { type: 'speak', q: 'Present it', prompt: 'In under 60 seconds, present a problem in your city (for example, waste, traffic or noise) using Problem – Analysis – Solution.', seconds: 60,
      tips: ['"The problem is…"', '"The main reason is…"', '"So I\'d suggest…"'] }
  ] },

/* ---------------- 24 ---------------- */
{ id: 'w5', pillar: 'words', section: 3, level: 'B2', title: 'Professional Vocabulary',
  objective: 'Use prioritise, feasible, clarify, follow up and implement naturally at work.',
  words: ['prioritise', 'feasible', 'clarify', 'follow up', 'implement'],
  learn: [
    { h: 'Words that sound professional', t: 'These words appear in meetings and emails every day. They are precise and widely understood.' },
    { h: 'Meanings', t: 'prioritise = decide what is most important and do it first\nfeasible = possible and practical\nclarify = make clearer\nfollow up = check on something later or take the next action\nimplement = put a plan into action' }
  ],
  example: { title: 'Email', body: '"Thanks for the meeting. To clarify, we\'ll prioritise the billing issue this week. Implementing the new form is feasible by May. I\'ll follow up on Friday."' },
  takeaway: 'Professional ≠ complicated. These five words are precise and common.',
  exercises: [
    { type: 'match', q: 'Match the word to its meaning.',
      pairs: [['prioritise', 'do the most important thing first'], ['feasible', 'possible and practical'], ['clarify', 'make something clearer'], ['follow up', 'check or act on something later'], ['implement', 'put a plan into action']],
      why: 'These five words cover common workplace actions.' },
    { type: 'mcq', q: '"Is it ___ to finish the whole audit in one week with two people?"', options: ['feasible', 'clarify', 'prioritise', 'implement'], answer: 0,
      why: '"Feasible" is an adjective meaning possible and practical. It fits "Is it ___ to…".' },
    { type: 'mcq', q: '"Could you ___ what you mean by \'soon\'? Is that this week or this month?"', options: ['implement', 'clarify', 'follow up', 'prioritise'], answer: 1,
      why: 'You are asking them to make their meaning clearer.' },
    { type: 'spot', q: 'Tap the wrong word.', words: ['I', 'will', 'follow', 'with', 'you', 'on', 'Monday.'], answer: 3,
      fix: 'I will follow up with you on Monday.', why: 'The phrase is "follow up with someone".' },
    { type: 'write', q: 'Write a short email', prompt: 'Write a 3–4 sentence email to a colleague after a meeting. Use at least three of today\'s words.',
      model: 'Hi Raj, thanks for today. To clarify, we\'ll prioritise the patient-feedback form this month. The online version is feasible if IT can help. I\'ll follow up with them tomorrow.',
      checks: ['Used at least three target words', 'Words used with correct meaning', 'Email is short and clear'], minWords: 25 },
    { type: 'speak', q: 'Speaking challenge', prompt: 'Explain what you would prioritise if you had only one free hour tomorrow, and why. Use "prioritise" and "feasible".', seconds: 35,
      tips: ['"I\'d prioritise…"', '"It\'s feasible because…"', 'Give one reason'] }
  ] },

/* ---------------- 25 ---------------- */
{ id: 'c5', pillar: 'social', section: 3, level: 'B2', title: 'Negotiating Win–Win',
  objective: 'Negotiate by understanding interests, not just positions.',
  learn: [
    { h: 'Position vs interest', t: 'Position: what someone says they want ("I want Friday off").\nInterest: why they want it ("I need to take my mother to the hospital").\nThere may be several ways to meet an interest.' },
    { h: 'Ask "why" gently', t: '"Help me understand what matters most to you here." When you know the interest, you can find options that work for both.' },
    { h: 'Trade, don\'t just give', t: '"If I cover your Friday, could you take my Sunday shift?" Conditional offers (if…, then…) keep things fair.' }
  ],
  example: { title: 'Two siblings, one car', body: 'Both "want the car on Saturday". Interests: one needs to reach a 10 am exam; the other is going to a wedding at 7 pm. Solution: both can use it.' },
  takeaway: 'Find the interest behind the position. Offer "If…, then…".',
  exercises: [
    { type: 'mcq', q: 'A client says, "We need a 20% discount." What is the best first response?',
      options: ['"No."', '"Okay, 20% it is."', '"Can you help me understand what\'s driving that? Is it budget, or a competitor\'s offer?"', '"Other clients pay full price."'], answer: 2,
      why: 'Asking about the interest opens up options, such as payment in instalments or a smaller order.' },
    { type: 'match', q: 'Match each position to a possible interest.',
      pairs: [['"I want a higher salary."', 'feeling valued and keeping up with rising costs'], ['"I want to work from home."', 'avoiding a two-hour daily commute'], ['"I want this delivered by Monday."', 'having it ready for a Tuesday launch']],
      why: 'Interests explain positions. Once you know the interest, more solutions become possible.' },
    { type: 'mcq', q: 'Which is a conditional (fair-trade) offer?',
      options: ['"Fine, I\'ll do it."', '"If you can confirm the order this week, we can include free delivery."', '"Take it or leave it."', '"I\'ll think about it."'], answer: 1,
      why: '"If…, then…" offers trade value, so you are not simply giving in.' },
    { type: 'scenario', id: 'sc_negotiate' },
    { type: 'speak', q: 'Negotiate', prompt: 'You want to leave work two hours early every Thursday for a course. Speak to your manager: state your request, explain your interest, and offer something in return.', seconds: 45,
      tips: ['"I\'d like to ask about…"', '"The reason is…"', '"If I…, would that work?"'] }
  ] },

/* ---------------- 26 ---------------- */
{ id: 't6', pillar: 'think', section: 3, level: 'B2', title: 'Asking Better Questions',
  objective: 'Use open, probing and "what if" questions to think and learn faster.',
  learn: [
    { h: 'Questions shape thinking', t: 'A weak question gets a weak answer. "Is this good?" → "Yes." A better question: "What would make this twice as useful?"' },
    { h: 'Four powerful types', t: 'Open: "What happened?"\nProbing: "What makes you say that?"\nConsequence: "What would happen if…?"\nPerspective: "How would a customer see this?"' },
    { h: 'The 5 Whys', t: 'Ask "why?" several times to reach the root cause. The car won\'t start → why? Battery dead → why? Lights left on → why? No warning beep → fix the beep.' }
  ],
  example: { title: 'In a review meeting', body: 'Instead of "Did the event go well?", ask "What was the one thing attendees enjoyed most, and what would we drop next time?"' },
  takeaway: 'Ask open, probing, consequence and perspective questions.',
  exercises: [
    { type: 'match', q: 'Match each question to its type.',
      pairs: [['"What makes you say that?"', 'Probing'], ['"What would happen if we doubled the price?"', 'Consequence'], ['"How would a new employee see this process?"', 'Perspective'], ['"What happened at the meeting?"', 'Open']],
      why: 'Different questions open different kinds of thinking.' },
    { type: 'mcq', q: 'Which question will produce the most useful feedback on your presentation?',
      options: ['"Was it okay?"', '"Did you like it?"', '"Which part was least clear, and how could I improve it?"', '"Was I good?"'], answer: 2,
      why: 'C is specific and open, so it invites useful detail instead of a polite "yes".' },
    { type: 'order', mode: 'ideas', q: 'Arrange a "5 Whys" chain for: "We lost a big client."',
      items: ['We lost a big client.', 'They said our replies were too slow.', 'Their emails sat unread for days.', 'They went to a general inbox that nobody checks daily.', 'Fix: assign each key client a named contact person.'],
      why: 'Each step asks "why?" about the previous one until you reach a cause you can fix.' },
    { type: 'write', q: 'Upgrade the questions', prompt: 'Rewrite these as better questions:\n1. "Is the new system good?"\n2. "Any problems?"',
      model: '1. What has the new system made easier, and what has it made harder?\n2. What is the one thing slowing you down most this week?',
      checks: ['Both are open questions', 'Both are specific', 'They invite detailed answers'], minWords: 12 },
    { type: 'speak', q: 'Question storm', prompt: 'Topic: "Why do so many people stop going to the gym after a month?" Ask at least four different questions about it aloud, including one "what if" question.', seconds: 45,
      tips: ['"What usually happens in week three…?"', '"What makes people…?"', '"What would happen if gyms…?"'] }
  ] },

/* ---------------- 27 ---------------- */
{ id: 's6', pillar: 'speak', section: 3, level: 'B2', title: 'Job Interviews: Answering with SAR',
  objective: 'Answer "Tell me about a time…" questions using Situation, Action, Result.',
  learn: [
    { h: 'Situation – Action – Result', t: 'Situation: the context, briefly.\nAction: what YOU did (use "I", not "we").\nResult: what happened, with a number if possible, and what you learned.' },
    { h: '"Tell me about yourself"', t: 'Present → past → future: "Currently I… Before that I… Now I\'m looking for…" Keep it to about one minute.' },
    { h: 'Common mistakes', t: 'Talking only about the team, giving no result, or spending most of the time on the situation. The action should be the longest part.' }
  ],
  example: { title: '"Tell me about a time you solved a problem."', body: 'S: "In my last job, customer complaints about late deliveries doubled in one quarter."\nA: "I mapped each delay and found most came from one warehouse. I proposed moving our two busiest routes to another warehouse."\nR: "Late deliveries fell by 40% in two months."' },
  takeaway: 'Short situation, detailed action, clear result.',
  exercises: [
    { type: 'order', mode: 'ideas', q: 'Arrange this SAR answer.',
      items: ['Last year, our team had to launch a product two weeks early.', 'I broke the work into daily goals and held a 10-minute check-in every morning.', 'I also took over the testing myself so developers could keep building.', 'We launched on time, and the client renewed their contract.'],
      why: 'Situation → actions (the longest part) → result.' },
    { type: 'mcq', q: 'Which ACTION sentence is strongest for an interview?',
      options: ['"We worked hard."', '"The team did many things."', '"I created a shared tracker and called each supplier personally."', '"Things got better."'], answer: 2,
      why: 'It uses "I" and describes specific actions the interviewer can picture.' },
    { type: 'mcq', q: 'Which RESULT is strongest?',
      options: ['"It went fine."', '"Waiting time dropped from 40 to 15 minutes."', '"Everyone was happy, I think."', '"We finished."'], answer: 1,
      why: 'A specific, measurable result makes your story convincing.' },
    { type: 'write', q: 'Your SAR story', prompt: 'Answer: "Tell me about a time you handled a difficult situation." Use SAR.', fields: ['Situation', 'Action', 'Result'],
      model: 'Situation: During my internship, a senior colleague fell ill the day before a training session he was running.\nAction: I volunteered to cover it. I studied his slides that evening, called two participants to understand their questions, and simplified the session into three practical exercises.\nResult: The feedback averaged 4.5 out of 5, and I was asked to run the next session too.',
      checks: ['Situation is brief', 'Action uses "I" and is the most detailed part', 'Result is specific'], minWords: 40 },
    { type: 'speak', q: 'Mock interview', prompt: '"Tell me about yourself." Answer using present → past → future in about 60 seconds.', seconds: 60,
      tips: ['"Currently, I\'m…"', '"Before that, I…"', '"Now I\'m looking to…"'] }
  ] },

/* ---------------- 28 ---------------- */
{ id: 'a6', pillar: 'artic', section: 3, level: 'B2', title: 'Explaining Complex Ideas Simply',
  objective: 'Explain a complicated idea using plain words, an analogy and one example.',
  learn: [
    { h: 'Know your listener', t: 'Ask: "What do they already know?" Start from there. Explaining to a 12-year-old is a good test.' },
    { h: 'Use an analogy', t: 'Connect the new idea to something familiar. "A firewall is like a security guard at a building\'s gate. It checks who comes in and out."' },
    { h: 'Cut the jargon', t: 'Replace technical words, or explain them once. "Hypertension" → "high blood pressure". "Latency" → "delay".' },
    { h: 'Check understanding', t: 'End with a check: "Does that make sense?" or, better, "Which part should I explain more?"' }
  ],
  example: { title: 'What is inflation?', body: 'Plain: "Inflation means prices go up over time, so the same money buys less."\nAnalogy: "It\'s like a slowly leaking water tank. The money is still there, but it holds less value each year."\nExample: "A meal that cost ₹100 a few years ago might cost ₹130 today."' },
  takeaway: 'Plain words → analogy → example → check.',
  exercises: [
    { type: 'mcq', q: 'Which is the clearest explanation of "cloud storage" for a beginner?',
      options: ['"Distributed data persistence on remote servers."', '"Saving your files on someone else\'s computers over the internet, so you can open them from any device."', '"It\'s the cloud. Everyone uses it."', '"A type of RAM."'], answer: 1,
      why: 'B uses plain words and explains why it is useful. A is jargon, and C and D explain nothing.' },
    { type: 'match', q: 'Match the idea to a helpful analogy.',
      pairs: [['Vaccine', 'a training drill that teaches the body\'s guards what an intruder looks like'], ['Computer memory (RAM)', 'a work desk: bigger desks let you keep more open at once'], ['Interest on a loan', 'a rental fee for using someone else\'s money']],
      why: 'A good analogy maps the key feature of the new idea onto something familiar.' },
    { type: 'write', q: 'Rewrite simply', prompt: 'Rewrite for a 12-year-old: "Regular physical activity reduces cardiovascular morbidity by improving endothelial function and lipid profiles."',
      model: 'Exercising regularly keeps your heart and blood vessels healthy. It helps your blood vessels stay flexible and lowers the bad fats in your blood, so you are less likely to get heart disease.',
      checks: ['No jargon left', 'Kept the main meaning', 'A child could understand it'], minWords: 15 },
    { type: 'write', q: 'Explain with an analogy', prompt: 'Explain one thing from your own work or studies to a friend who knows nothing about it. Use plain words, one analogy and one example.', fields: ['Plain explanation', 'Analogy', 'Example'],
      model: 'Plain explanation: A spreadsheet is a grid where you can store numbers and let the computer do the calculations.\nAnalogy: It\'s like a smart notebook that adds up your columns automatically.\nExample: If you type your monthly expenses, it can instantly show your total spending.',
      checks: ['Plain explanation has no jargon', 'Analogy is familiar', 'Example is concrete'], minWords: 30 },
    { type: 'speak', q: 'Explain aloud', prompt: 'Explain how the internet reaches your phone to someone who has never used one. Use one analogy.', seconds: 60,
      tips: ['"Basically, it\'s like…"', 'Avoid technical words', 'End with: "Does that make sense?"'] }
  ] },

/* ---------------- 29 ---------------- */
{ id: 'w6', pillar: 'words', section: 3, level: 'B2', title: 'Agreeing, Disagreeing & Hedging',
  objective: 'Show degrees of agreement with natural phrases.',
  words: ['to some extent', 'that\'s a fair point', 'I\'m not entirely convinced', 'it depends on', 'I couldn\'t agree more'],
  learn: [
    { h: 'Agreement is a scale', t: 'Full: "I couldn\'t agree more."\nPartial: "To some extent." / "That\'s a fair point, but…"\nUnsure: "It depends on…"\nPolite disagreement: "I\'m not entirely convinced."' },
    { h: 'Hedging sounds intelligent', t: 'Hedging means not overstating. "This will definitely work" → "This is likely to work." Thoughtful people show how sure they are.' }
  ],
  example: { title: 'Discussion', body: 'A: "Online classes are as good as in-person ones."\nB: "To some extent, yes, for lectures. But for practical skills, I\'m not entirely convinced. It depends on the subject."' },
  takeaway: 'Show exactly how much you agree.',
  exercises: [
    { type: 'order', mode: 'ideas', q: 'Arrange from strongest agreement to strongest disagreement.',
      items: ['I couldn\'t agree more.', 'That\'s a fair point.', 'To some extent.', 'It depends on the situation.', 'I\'m not entirely convinced.'],
      why: 'These phrases form a scale. Choosing the right one shows exactly where you stand.' },
    { type: 'mcq', q: '"I couldn\'t agree more" means:', options: ['I disagree', 'I completely agree', 'I am not able to agree', 'I partly agree'], answer: 1,
      why: 'It is a strong agreement phrase: it is impossible to agree more than I already do.' },
    { type: 'mcq', q: 'Which is the best hedged version of "Remote work kills creativity"?',
      options: ['"Remote work always kills creativity."', '"Remote work may reduce some kinds of creative collaboration."', '"Remote work is creativity."', '"Nobody knows anything."'], answer: 1,
      why: '"May reduce some kinds of" avoids overclaiming while still making a point.' },
    { type: 'write', q: 'Respond with nuance', prompt: 'Someone says: "Money can\'t buy happiness." Respond in 2–3 sentences using at least two of today\'s phrases.',
      model: 'To some extent, I agree. Money can\'t buy friendship or purpose. But I\'m not entirely convinced, because having enough money to pay for health care and housing removes a lot of stress. It depends on how much you have to begin with.',
      checks: ['Used two target phrases', 'Showed partial agreement or disagreement', 'Gave a reason'], minWords: 20 },
    { type: 'speak', q: 'Speaking challenge', prompt: '"Everyone should learn a second language." Respond for 40 seconds using at least two phrases from today\'s scale.', seconds: 40,
      tips: ['Start with a scale phrase', 'Give one reason for and one against', '"It depends on…"'] }
  ] },

/* ---------------- 30 ---------------- */
{ id: 'c6', pillar: 'social', section: 3, level: 'B2', title: 'Handling Unexpected Questions',
  objective: 'Stay composed and answer well when a question surprises you.',
  learn: [
    { h: 'Buy time honestly', t: '"That\'s a good question. Let me think for a second."\n"Interesting — I haven\'t thought about it that way."\nA calm pause is better than a rushed answer.' },
    { h: 'Bridge to what you know', t: 'If you don\'t know the full answer, say what you do know: "I don\'t have the exact figure, but I know it\'s increased over the last year. I\'ll confirm by tomorrow."' },
    { h: 'Defend calmly', t: 'If challenged: acknowledge, restate your reason, and invite evidence. "I understand the concern. My reason is X. If there\'s data showing otherwise, I\'d like to see it."' }
  ],
  example: { title: 'After a talk', body: 'Q: "Isn\'t this approach too expensive for small hospitals?"\nA: "Fair question. The setup cost is high, but most of it is one-time. Over three years, it costs less than the current method. I can share the numbers after the session."' },
  takeaway: 'Pause → acknowledge → answer what you know → offer to follow up.',
  exercises: [
    { type: 'mcq', q: 'You are asked a question you cannot fully answer. What is best?',
      options: ['Make up a number', '"I don\'t know." (and stop)', '"I don\'t have the exact figure, but here\'s what I know… I\'ll confirm and get back to you."', 'Change the subject'], answer: 2,
      why: 'C is honest, still useful, and promises a follow-up. Making things up damages trust.' },
    { type: 'order', mode: 'ideas', q: 'Arrange a calm defence of your position.',
      items: ['I understand why that worries you.', 'My reason for recommending it is that it cut errors by half in the pilot.', 'If you have data that shows a different result, I\'d genuinely like to look at it.'],
      why: 'Acknowledge → reason with evidence → openness. Firm but respectful.' },
    { type: 'mcq', q: 'Which phrase buys thinking time most naturally?',
      options: ['"Umm… umm… umm…"', '"That\'s a good question. Let me think for a moment."', '"Why are you asking me?"', '"Next question."'], answer: 1,
      why: 'It is honest, calm and normal in professional settings.' },
    { type: 'scenario', id: 'sc_unexpected' },
    { type: 'speak', q: 'Random question', prompt: 'Answer this unexpected question: "If you could change one rule in your workplace or college, what would it be and why?" Pause first, then answer with a point and a reason.', seconds: 45,
      tips: ['Pause and breathe', '"If I could change one thing, it would be…"', '"The reason is…"'] }
  ] }
);
