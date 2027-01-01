// Chapter IX. The eight parts keep the reader's existing save and journal format.
// A reply within a part never moves Hastings on to the next witness.
const rooms=[
 ['An excellent road','The Tadminster road'],['A second opinion','Pritchard’s laboratory'],
 ['Two messages','The croquet lawn'],['A matter of taste','The croquet lawn'],
 ['A confidence','The croquet lawn'],['As usual','The pantry'],['The extra cup','The pantry'],
 ['A call in the village','The doctor’s lodgings'],['The landlady','The doctor’s lodgings']
];
const evidence={
 experiment:['The experiment','At the baize door I could hear a fly. The fall of a bedside table in Emily’s room was quite inaudible.'],
 mary:['Mary’s account','Mary says she heard the crash from her bedroom.'],
 sleep:['Cynthia’s account','Cynthia heard nothing in the adjoining room. Mary shook her awake.'],
 clock:['The alarm clock','Set for half-past four. Mary was to be at the dairy by five.'],
 baize:['The baize door','The baize reaches down to the boards. Even the keyhole has its own little flap.'],
 door:['The communicating door','The door between the bedrooms bolts on Emily’s side.'],
 thread:['In the bolt','A scrap of green material caught in the bolt on Emily’s side.'],
 confidence:['My word to Mary','Mary admitted to me in confidence that she was in Emily’s room.'],
 visit:['Dr Bauerstein','He came to Styles after dinner, covered in mud. He specialises in poisons.'],
 cotton:['Cynthia’s commission','To let Lawrence know, quite casually, that she now has white cotton to mend his cuff.'],
 errand:['Poirot’s commission','Tell Lawrence, in private, that when he finds the extra coffee cup he may sleep soundly.'],
 letter:['An envelope for Japp','The times of the milk round and the names of the three girls from Abbey Farm.'],
 alibi:['What I told Japp','Flo remembered Alfred greeting her by name as the clock struck six. Japp checked her account and released him.'],
 cocoa:['The second sample','Poirot kept some cocoa from Emily’s saucepan. It had never been in Dr Bauerstein’s hands.'],
 bottle:['The emerald bottle','“For my digestion,” said Mr Pritchard. “You are standing between me and my luncheon.”'],
 scope:['A narrow question','Dr Bauerstein asked the analyst to look for strychnine in the cocoa. The answer was negative.'],
 draught:['A different question','A sleeping draught would not have been ruled out by the first report. The second report is still to come.'],
 stitch:['Blue cotton','A neat line of blue stitches on a white cuff. He had folded it outwards, where he could see it.'],
 mallet:['An old mallet','The head bore two sets of initials. L.C. had been cut deep into the wood. C.M. was scarcely a scratch.'],
 love:['In strict confidence','Lawrence loves Cynthia. He could not bear to ask her about the cup for fear of the answer.'],
 affection:['The answer to Cynthia','Lawrence would be much obliged if she would leave the blue stitches exactly as they are.'],
 piano:['The drawing room','Dr Bauerstein stood his coffee on the piano. I remember Mary slipping a piece of music under the saucer.'],
 hall:['The hall table','Alfred put down Emily’s coffee here when he went to admit Dr Bauerstein. The cup had gone when he returned.'],
 dining:['After dinner','Emily, John, Mary, Lawrence, Cynthia and I took coffee. Alfred never drank it.'],
 silver:['Dorcas’s cup','Dorcas set the cup beside the others. There was room on the silver tray for one more.'],
 found:['Inside the brass vase','I lifted out an intact blue coffee cup with its saucer. I wrapped them separately for Poirot.'],
 six:['Dorcas’s reckoning','Five cups collected downstairs and one broken upstairs. Six accounted for by Dorcas.'],
 seven:['The extra place','With Dr Bauerstein there were seven of us taking coffee. Dorcas could account for six.'],
 rim:['A gilded rim','An almost imperceptible chip. Dorcas showed me three more like it in the cupboard.'],
 sprig:['The blue sprig','I turned the cup in my hands. “You’ll find the very same little flower on all of them, sir,” said Dorcas.'],
 grounds:['The last mouthful','The dregs had dried to a dark crescent. Somebody had turned the cup on its side. “I did, sir. To see underneath it.”'],
 slip:['A folded slip','The analyst’s note was tucked under the napkin. There had been sugar in every one of the six coffee specimens, even the scrapings from the broken cup.'],
 handle:['A repair','Two tiny metal staples held the handle fast. “Before the war, sir. One could get things mended then.”'],
 base:['The underside','A blue mark beneath the glaze. Dorcas replaced the cup firmly. “They are all Worcester, sir.”'],
 shards:['The broken handle','The handle survived. There is no way to identify the drinker by the pattern alone.'],
 sugar:['The sweet tooth','The analyst found sugar in the remains from all six cups. Cynthia never takes sugar in her coffee.'],
 theory:['A private doubt','Supposing the doctor had business in the village quite unconnected with Styles?'],
 arrest:['Mrs Pike’s lodger','Dr Bauerstein has been arrested.']
};
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(!knows(s,k))s.clues.push(k)}
function fresh(){return {version:1,at:0,trail:[],history:[],clues:['experiment','mary','sleep','visit'],aside:null,
 ms:0,asides:0,total:0,charges:0,outcome:'',alive:false,arrest:'delay',waiting:'',start:740}}
function inherit(s,viii,vii){
 s.alive=viii.alive;s.arrest=viii.arrest;
 s.start=({imminent:736,urgent:740,delayed:792}[viii.risk]||740)+(viii.strayed?3:0);
 s.early=viii.clues.includes('message');s.proposed=viii.clues.includes('laughter');
 s.toldJohn=viii.toldJohn;s.trusted=viii.clues.includes('cup')&&!s.toldJohn;
 s.girls=!!vii?.clues?.includes('girls');
 for(const k of ['clock','baize','door','thread','confidence'])if(viii.clues.includes(k))note(s,k);
 if(viii.clues.includes('returned'))note(s,'cotton');
 return s;
}
const atStation=s=>['station','released'].includes(s.waiting);
function voiceIX(s){return s.at===0?(atStation(s)?1:0):s.at===1?2:s.at<=4?3:s.at<=6?4:5}
function locationIX(s){return s.aside?.topic==='vase'&&knows(s,'found')?'The entrance hall':atStation(s)?'Tadminster police station':rooms[s.at][1]}
function hourIX(s){
 const m=s.start+[4,24,73,75,78,81,83,98,99][s.at]+(atStation(s)?15:0)+(s.released?9:0);
 return (Math.floor(m/60)%12||12)+'.'+String(m%60).padStart(2,'0')+' pm';
}
function options(s){
 switch(s.at){
 case 0:
  if(s.waiting==='station')return [s.girls?'Remind Japp how Alfred greeted Flo at six.':'Tell Japp how Flo knew the man she saw.', 'Leave the letter with Japp without vouching for the witnesses.'];
  if(s.waiting==='released'&&!s.released)return ['Vouch for Flo before I go.','Leave Alfred in custody and rejoin Poirot at the laboratory.'];
  if(s.waiting==='road'&&s.arrest==='arrest')return ['Stop at the station and take Poirot’s letter to Japp.','Keep the letter in my pocket and go straight to the laboratory.'];
  if(s.waiting)return [atStation(s)?'Rejoin Poirot at Pritchard’s laboratory.':'Go into the laboratory with Poirot.'];
  return ['“Poirot, do you suspect Dr Bauerstein?”','Ask Poirot what is to become of Alfred.'];
 case 1:return s.waiting?['Return to Styles and find Lawrence on the lawn.',...(s.waiting==='report'?['Ask Pritchard why Poirot wants another opinion.']:[])]:
 ['Ask Pritchard exactly what the doctor asked him to test.','“Could Dr Bauerstein have sent you different cocoa?”'];
 case 2:return [knows(s,'cotton')?'Mention casually that Cynthia has some white cotton.':'Admire the blue stitching on Lawrence’s cuff.', 'Give Lawrence Poirot’s message about the extra cup.',...(s.proposed?['Tell Lawrence I proposed to Cynthia.']:[])];
 case 3:return s.trail[2]===1?['“I think you were trying to protect somebody.”','Tell him that Cynthia thinks he dislikes her.']:
 s.trail[2]===2?['Tell him at once that she refused me.','Make him ask what she said.']:
 ['“You might tell her yourself, old fellow.”','“She thinks you dislike her, you know.”'];
 case 4:
  if(!s.waiting)return ['Put down the mallet and give him time.',s.trail[2]===1?'Ask him outright if he loves Cynthia.':'Give him Poirot’s message about the cup.'];
  return ['Leave Lawrence and take the question to Dorcas in the pantry.',...(s.waiting==='answer'&&!s.confessed?['“What are you afraid of, Lawrence?”']:[])];
 case 5:return ['Ask Dorcas how many coffee cups she cleared away.','Ask whether the doctor took coffee at Styles.'];
 case 6:return s.waiting?['Walk to the village and call on Dr Bauerstein.',...(!knows(s,'sugar')&&(knows(s,'dining')||knows(s,'slip'))?['Ask Dorcas how Cynthia takes her coffee.']:[])]:
 ['Count last night’s company on my fingers.','Ask Dorcas to go through the service with me.'];
 case 7:return ['“Mrs Pike, may I speak to Dr Bauerstein?”','Show Mrs Pike my card and ask where the doctor is.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function alfred(s){
 return s.arrest==='arrest'?'“Japp has Alfred in custody. I have sent the girls to the station. I need someone who has spoken to them.”':
 s.arrest==='question'?'“Alfred came and went of his own accord. He was exceedingly disappointed at the ease with which he went.”':
 '“Alfred is free. It would interest me very much to know if he is pleased.”';
}
function reading(s){
 const t=s.trail;
 switch(s.at){
 case 0:
  if(s.waiting==='station')return 'I left Poirot at the laboratory and took his envelope round the corner. Japp read the letter twice.\n“Three girls saw a black beard. So did the chap at the chemist’s. Give me one thing a black beard can’t do, Captain.”';
  if(s.waiting==='released')return s.released?'“It can’t say ‘Good evening, Flo’ in a voice she’s known for years.”\nJapp had Flo in alone. Ten minutes later he opened the door for Alfred himself.\n“Off you go, sir.” He turned to me. “Odd. I’ve seen men look more cheerful going in.”':
  '“You’ll leave me to make the introductions, will you?” Japp put the letter under his blotter. “Then I’m afraid your friend will have to wait.”\nI could still put in a word for Flo.';
  if(s.waiting==='road')return (s.askedAlfred?alfred(s):'“The doctor called just as Alfred put his wife’s coffee down in the hall. Who passed that cup, Hastings?”\n“The doctor!”\n“Among others. And who has since had the cocoa examined?”')+
   '\n“Give Lawrence a message, in private. When he finds the extra coffee cup, he may sleep soundly.”'+
   (s.arrest==='arrest'?'\nHe pressed an envelope upon me. “And take this to Japp. Speak for the girls from Abbey Farm.”':'\n“What extra cup?”\n“That is why I address the message to Lawrence.”');
  return (s.early?'Poirot beamed at me across the back seat. “Your news of Dr Bauerstein’s visit has saved us an entire journey.”\nIt was distinctly unsettling to have been so useful.':
  'After three miles of absolute silence I ventured a remark upon the excellence of the road.\n“Admirable,” said Poirot. “Had you mentioned Dr Bauerstein last night, I might have enjoyed it last night.”')+
  '\nA gust of wind took the end of his moustache. He attended to it without looking at me.';
 case 1:
  if(s.waiting==='second')return '“But the cocoa has been examined!” I protested.\nMr Pritchard lowered his spectacles. Beneath them was a much smaller pair of eyes than I had supposed.\n“Captain Hastings, if you ask me whether a man is a Baptist, I do not also ascertain whether he plays the violin.”';
  if(s.waiting==='report')return (s.substitution?'“I can certify what was in the bottle, Captain. I cannot certify what the doctor put into it.”':'“He asked one question. Was there strychnine in the cocoa? There was none.”')+
   '\n“And the second examination?”\n“On Monsieur Poirot’s sample. His instructions are quite different.”\nThe doctor had chosen both the specimen and the question. I began to see daylight.';
  return 'In Tadminster, Poirot placed a jar on the counter. Mr Pritchard inspected it through enormous spectacles and gave a very small sniff.\n“Mrs Inglethorp’s cocoa again?”\n“Again?” I cried.\n“Dr Bauerstein brought me a sample himself.”';
 case 2:return 'On our return to Styles I found Lawrence playing croquet alone. He had contrived to put the ball on the wrong side of the hoop and was waiting, apparently, for it to come back.\n'+(knows(s,'cotton')?'I had two messages for him. It seemed to me a matter of some delicacy which to deliver first.':'As I approached he folded his cuff over a row of little blue stitches.');
 case 3:return [
  (knows(s,'cotton')?'“Cynthia has got some white cotton now,” I remarked, with studied carelessness.\n“Did she ask you to tell me?”':'“A pretty piece of work,” I said, indicating his cuff.\n“Cynthia did it. She thinks I mind the colour.”')+
  '\nHe rubbed a stitch with his thumb. “I rather like the blue.”',
  '“An extra cup?”\nThe red ball went through two hoops, over a bed of geraniums and out of sight.\n“Why the devil should he send that message to me?”'+(s.toldJohn?'\n“The last time I told you anything, John got to hear of it.”':''),
  '“You proposed to Cynthia?”\n“Yesterday I should have thought it most unlikely myself.”\nHe laid the mallet very carefully on the grass. “Well?”'
 ][t[2]];
 case 4:
  if(s.waiting)return s.answer;
  if(t[2]===2)return t[3]?'“Did she accept you?”\nI shook my head. To my annoyance, he laughed.\n“Forgive me, Hastings. For a moment I thought I was going to be sick.”':'“She refused me, of course.”\nLawrence sat down very suddenly on the roller. “Thank God.”';
  if(t[3])return '“Dislike her?” He stared at me.\n“She says you walked out when she asked you about sleeping through the crash.”\n“I had to. Another minute and I should have told her.”\nHe offered me his mallet, handle foremost.';
  return (t[2]?'“Protect somebody? And what if I was?”':'“Tell her myself? I can’t even ask if she’s had a decent night.”')+
   '\nHe gave me the mallet. “Do you know, she came down this morning and apologised to me for having slept.”';
 case 5:return 'In the pantry I found Dorcas restoring the blue Worcester to its proper shelf.\n“Another of you, sir? First Monsieur Poirot, then the doctor, and now yourself.”\n“Dr Bauerstein came in here?”\n“Very anxious to know if I’d washed the things.”';
 case 6:
  if(s.waiting==='sweet')return '“Sugar? Miss Cynthia never touches it, sir.”\nI unfolded the analyst’s slip. All six specimens contained sugar.\nI could now put a name to the seventh cup.';
  if(s.waiting)return (s.withDorcas?'Dorcas touched each handle in turn as I recited the names.\n':'')+'Emily, John, Mary, Lawrence, Cynthia and myself. Alfred never drank coffee.\nSix. I was about to congratulate Dorcas when I saw again, with extraordinary distinctness, a muddy sleeve resting on the piano.\n“Good Lord, Dorcas! Dr Bauerstein makes seven.”\n'+(knows(s,'found')?'I knew where the seventh cup had been. How had it got there?':'Someone had removed a cup.')+(knows(s,'sugar')?'\nI thought of the one person who never took sugar.':'');
  return (t[5]?'“Certainly he did, sir. Mrs Cavendish put a sheet of music under his saucer to save the piano.”':'“Five downstairs, sir. And the one that got broken in Mrs Inglethorp’s room.”')+
   '\nShe showed me the five cups and the pieces of a sixth. Poirot had insisted that they be kept apart.\n“Six, you see. Just as usual.”';
 case 7:return 'A specialist in poisons. A convenient visit. A cup left unguarded. And who had taken charge of the cocoa?\nI walked to the village determined to give nothing away.\n“About the doctor, I suppose?” said his landlady, opening the door.';
 default:return ending(s);
 }
}
function endTitle(s){return s.outcome==='dismissed'?'The next train':'An unexpected absence'}
function ending(s){
 if(s.outcome==='dismissed')return '“Three accusations and no evidence, Hastings,” said John. “I daresay the police will manage without you.”\nMy luggage had preceded me to the station.';
 return (s.trail[7]?'Mrs Pike studied my card and returned it. “It won’t be any use leaving that.”':'“You can’t see him, sir.”\n“Gone out?”\n“Gone away.”')+
 '\n“When do you expect him back?”\n“Well, sir, that rather depends upon the police.”\n“The police?”\n“Yes, sir. They arrested Dr Bauerstein this morning.”';
}
function consultIX(s){
 return 'I got Poirot on the telephone at Leastways Cottage.\n“Poirot! They’ve arrested him!”\n“Who, my friend?”\n“Bauerstein, of course!”\n'+
 (knows(s,'theory')?'“Ah, you have thought of a second explanation. Keep it to yourself for the moment.”':
 '“Excellent. Now tell me, in the very words of Mrs Pike, what it was they arrested him for.”')+
 (knows(s,'found')?'\n“And Hastings, bring me that cup yourself.”':'');
}
function nudge(s){return s.at===8?0:Math.min(3,Math.max(s.asides,s.ms>=260000?3:s.ms>=195000?2:0))}
function promptIX(s,level){
 return level===3?options(s)[0]:['The motor was slowing down.','Japp laid a finger on the letter.','Mr Pritchard looked wistfully at his luncheon.','Lawrence waited for me to go on.','Dorcas had other work.','Mrs Pike was closing the door.'][voiceIX(s)];
}

function intent(s,raw){
 const q=raw.toLowerCase().replace(/’/g,"'").trim(),a=s.at,v=voiceIX(s);
 const topic=topic=>({topic}),pick=choice=>({choice});
 const i=options(s).findIndex(x=>x.toLowerCase().replace(/’/g,"'")===q);
 if(i>=0)return pick(i);
 if(/\b(threaten|punch|shoot|slap|stab|kiss|grope|undress|fuck\w*|shit|sex|naked|strangle|kick|assault|bastard|bitch|rape|strip|shag|blackmail)\b/.test(q)||/^(?:i |i will |i'll )?kill\b/.test(q))return topic('rebuff');
 const charge=/\b(accuse|denounce|blame|guilty|murderer|killer|culprit|did it|poisoned|murdered|killed|arrest)\b/.test(q)&&
 /\b(you|she|he|her|him|mary|lawrence|john|cynthia|alfred|evie|howard|evelyn|dorcas|raikes|wilkins|poirot|bauerstein|doctor|cavendish|inglethorp|mace|japp|pritchard|pike)\b/.test(q);
 const theory=/\?|^(?:was|is|did|has|could|would|why|do|how|who)\b|\b(ask|think|wonder|theory|perhaps|suspect|privately|private|quietly|notebook|might|could|didn't|don't|not|never|why|whether|if|avoid|prevent|stop|release|free|alibi|innocent)\b/.test(q);
 if(charge)return topic(theory?'hunch':'charge');
 if(/spy|spying|espionage|intelligence service|secret agent|german agent/.test(q))return topic('spy');
 if(/\b(vases?|umbrella[ -]?(?:stand|jar|holder|pot)|brass (?:pot|jar|urn|stand|receptacle)|urn|stick[ -]?stand)\b/.test(q)&&!/ignore|leave alone|don't|not look/.test(q))return topic('vase');
 if(/sleeping|narcotic|sedative|soporific|drugged|bromide|sleep draught|sleeping powder|other (?:poison|drug)/.test(q))return topic('draught');
 if(/dance|yodel|jig|cartwheel|somersault|backflip|sing an? |whistle/.test(q))return topic('performance');
 const move=/^(?:i |please )?(?:move (?:along|on)|continue|go on|leave|wrap up|finish|depart|goodbye|next|thank (?:her|him|you|poirot|pritchard|japp|lawrence|dorcas))\b/.test(q);
 const travel=/^(?:i |please )?(?:walk|head|go|drive|return|find|stop|visit|leave|call|take|rejoin|travel|knock|proceed|let's go|set off)\b/.test(q);
 if(v===0){
  if(s.waiting){
   if(s.arrest==='arrest'&&/letter|deliver|station|japp|police/.test(q)&&/^(?:i |please )?(?:take|stop|visit|call|give|hand|bring|leave|go|see|skip|keep|ignore|deliver|speak|talk)/.test(q))return pick(/skip|keep|later|ignore|don't|without/.test(q)?1:0);
   if(move||travel&&/lab|chem|pritchard/.test(q))return pick(s.arrest==='arrest'?1:0);
  }
  if(/alfred|inglethorp|japp|letter/.test(q))return s.waiting?topic('alfred'):pick(1);
  if(/bauerstein|doctor|suspect|road|why|coffee/.test(q)||move&&!s.waiting)return s.waiting?topic('doctor'):pick(0);
  if(/moustache|mustache|hat|wind/.test(q))return topic('moustache');
 }
 if(v===1){
  if(s.waiting==='station'&&/say nothing|without|leave|decline|move along|only|silence/.test(q))return pick(1);
  if(/flo|girls|voice|introduce|knew|greeting|recogn|milk|witness|vouch|speak|name|alibi/.test(q))return s.waiting==='station'?pick(0):topic('vouch');
  if(move||travel&&/lab|chem|pritchard|poirot/.test(q))return s.waiting==='station'||!s.released?pick(1):pick(0);
 }
 if(v===2){
  if(s.waiting&&(move||travel&&/styles|lawn|lawrence|home/.test(q)))return pick(0);
  if(/green|emerald|indigestion/.test(q))return topic('bottle');
  if(/inspect|examine|look at/.test(q)&&/sample|cocoa|jar/.test(q))return topic('cocoa');
  if(!s.waiting&&/switch|differ|substitut|swap|fraud|tamper/.test(q))return pick(1);
  if(/test|analys|exam|sample|report|doctor|bauerstein|cocoa|strychnine/.test(q)||move)return !s.waiting?pick(0):s.waiting==='report'?pick(1):topic('scope');
 }
 if(v===3){
  if(a===4&&s.waiting&&(move||travel&&/pantry|dorcas|house/.test(q)))return pick(0);
  if(/look|inspect|examine|study/.test(q)&&/cuff|stitch|thread|cotton/.test(q))return topic('stitch');
  if(/mallet|croquet|ball/.test(q)&&!/put down|give .*time|wait/.test(q))return topic('mallet');
  if(a===2){
   if(s.proposed&&/propos|marry/.test(q))return pick(2);
   if(/poirot|coffee|cup|message from him/.test(q))return pick(1);
   if(/cotton|blue|cuff|cynthia|shirt|sew|stitch|mend/.test(q)||move)return pick(0);
  }
  if(a===3){
   if(s.trail[2]===2&&/refuse|rejected|said no|declined/.test(q))return pick(0);
   if(/dislike|hate|doesn.t like|thinks|ask what/.test(q))return pick(1);
   if(/protect|yourself|tell her|care|keep|promise|confidence/.test(q)||move)return pick(0);
  }
  if(/love|adore|fond|sweet on|in confidence|between us|won't tell|secret|heart|feel about|marry|confide|afraid|silence|silent|say nothing|wait|give .*time/.test(q)){
   if(a===4&&!s.waiting&&/love|marry/.test(q))return topic('heart');
   if(a===4&&!s.waiting)return pick(0);
   return topic('heart');
  }
  if(a===4&&!s.waiting&&(move||/message|cup|poirot/.test(q)))return pick(s.trail[2]===1?0:1);
  if(/cynthia|white cotton|cuff|stitch|shirt/.test(q))return topic('cotton');
  if(/cup|coffee|poirot|message/.test(q))return topic('cup');
 }
 if(v===4){
  if(a===6&&s.waiting&&(move||travel&&/village|doctor|bauerstein|lodg/.test(q)))return pick(0);
  if(/sugar|sweet|unsweetened|how .*cynthia.*(?:coffee|take|drink)/.test(q))return topic('sugar');
  if(/hall|table/.test(q))return topic('hall');
  if(/piano/.test(q))return topic('piano');
  if(/broken|handle|shard|fragment/.test(q))return topic('shards');
  if(move||/who|how many|coffee|cup|count|service|tray|doctor|guest|seven|bauerstein|missing|extra/.test(q)){
   if(a===5)return pick(/doctor|guest|bauerstein/.test(q)?1:0);
   if(!s.waiting)return pick(/service|dorcas|ask/.test(q)?1:0);
   return topic('seven');
  }
 }
 if(v===5&&(move||/where|doctor|bauerstein|call|card|lodger|speak|police|visit/.test(q)))return pick(/card|where/.test(q)?1:0);
 if(/susp|murder|guilty|poison|accuse|jeopardy|acquittal|killer/.test(q))return topic('hunch');
 return {};
}
function confession(s){
 if(s.confessed)return '“You will let me tell her in my own way, Hastings?”\nI promised. He looked alarmed. “I didn’t say when.”';
 s.confessed=true;note(s,'love');
 return 'He drew the toe of his shoe along the white line.\n“I’m in love with her, Hastings. Absurdly. When I thought that cup was hers I was quite prepared to go to prison for her.”\n“Why didn’t you ask her?”\n“Suppose she’d said it was?”';
}
function release(s){
 s.released=true;note(s,'alibi');s.waiting='released';
}
function reply(s,k){
 const v=voiceIX(s),again=s.history.some(e=>e.topic===k);
 switch(k){
 case 'charge':s.charges++;return s.charges>=3?'My third charge was as poorly supported as the others.':s.charges===2?'“Two accusations without evidence, Captain Hastings. Make a third and you leave Styles on the next train.”':'“Would you care to put that in writing?”\nI found that I would not.';
 case 'hunch':return 'I entered it privately, in pencil. The more certain I felt of a thing, the more useful I had found a pencil.';
 case 'rebuff':if(v===3)s.rude=true;return ['“If you persist, Hastings, I shall ask the driver to slow down just sufficiently.”','Japp raised one eyebrow. “I can always find room for one more.”','Mr Pritchard removed his spectacles. “I can have you put outside without even seeing you.”','Lawrence put the entire length of the croquet lawn between us. I had to apologise before he would come back.','“You will find the tradesmen’s entrance more convenient for that sort of thing, sir.”','The door shut on my boot. I withdrew it and began again.'][v];
 case 'spy':note(s,'theory');return 'I wondered privately what a London specialist found to occupy him on long walks in the dark. It was, after all, wartime.';
 case 'vase':
  if(knows(s,'found'))return 'I had already wrapped the cup for Poirot. I resisted an impulse to unwrap it merely to make sure.';
  if(s.at>6)return 'I had come all the way to the village. The brass vase would have to wait until my return.';
  if(s.at<2)return 'I made a private note to look inside it when next I was at Styles.';
  note(s,'found');return 'I slipped into the hall and lifted out the walking sticks. Something chinked.\nAt the bottom of the brass vase, a tiny blue flower looked up at me. A whole cup, sitting neatly in its saucer.\nI wrapped the two separately and returned to my interrupted conversation.';
 case 'draught':
  if(v!==2)return 'I wrote “a sleeping draught?” below Cynthia’s account. For the present I kept my question to myself.';
  if(again)return '“We must allow the poor man time to work,” said Poirot.';
  note(s,'draught');return '“Would a sleeping draught have escaped the first examination?”\n“Quite easily,” said Mr Pritchard.\n“Repeat that, Hastings,” said Poirot.\nI did so.\n“Excellent. I wished to enjoy it a second time.”';
 case 'performance':return ['The chauffeur looked round. I should greatly have preferred him to look ahead.','Japp took down a description of me.','Mr Pritchard waited until I had finished. “Does it occur at regular intervals?”','Lawrence applauded with the mallet. A gardener appeared to see what was wanted.','Dorcas put a penny on the tray. “I suppose it’s for the hospital, sir.”','Mrs Pike shut the door on the first bar and opened it again to see if I had gone.'][v];
 case 'alfred':return alfred(s);
 case 'doctor':return '“If he wished to pass that table without being observed, my friend, he chose an excellent moment to arrive covered in mud. Everyone looked at his boots.”';
 case 'moustache':return '“It is the wind, Hastings. There is no occasion to offer me your comb.”';
 case 'vouch':
  if(s.released)return '“He’s gone, Captain. I don’t propose to fetch him back for an encore.”';
  release(s);return reading(s);
 case 'heart':
  if(s.confessed)return confession(s);
  if(s.rude)return '“I should hardly choose you as a confidant, Hastings.”';
  if(s.at===4&&s.waiting&&(s.open||s.kind))return confession(s);
  if(s.at===4&&!s.waiting&&(s.kind||s.trail[2]===0||s.trusted))return confession(s);
  s.kind=true;return '“If I tell you a thing, Hastings, will you undertake not to be helpful?”\nIt seemed a singular request. I gave him my word.';
 case 'cotton':s.kind=true;note(s,'affection');return '“You might say I like it as it is. If she takes out the stitches, you see, there won’t be anything left that she’s done for me.”';
 case 'cup':return '“An extra cup would mean that one of the others might never have been hers. You see that, don’t you?”';
 case 'sugar':note(s,'sugar');return '“Miss Cynthia? Never a grain, sir.”\nI unfolded the analyst’s slip. There had been sugar in every one of the six specimens. I read it again.';
 case 'seven':return knows(s,'found')?'Dorcas counted again. I put my hand on the little parcel in my pocket.':'“What I can’t understand, sir, is anybody taking the saucer as well.”';
 case 'odd':return ['Poirot raised the speaking tube to his lips. “The next turning, please. The Captain requires air.”','Japp turned to a fresh page, thought better of it and put the pencil away.','“For that,” said Mr Pritchard, “you want the gentleman two doors down.”','Lawrence gravely offered me the use of the lawn.','Dorcas reversed the tray so that I could have another go at it from my own end.','“You’re the second today,” said Mrs Pike. I should very much have liked to meet the first.'][v];
 default:note(s,k);return evidence[k][1];
 }
}
// Keep every spoken answer on the current set. A subsequent departure is explicit.
function act(s,input){
 if(s.at>=8)return;
 const a=s.at,raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=raw?intent(s,raw):{choice:input},i=d.choice;
 if(i===undefined){
  if(!raw)return;
  const k=d.topic||'odd',text=reply(s,k);
  s.aside={at:a,action:raw,topic:k,text};s.total++;s.asides++;
  if(s.charges>=3){
   if(!s.waiting)s.history.push({main:true,at:a,text:reading(s),action:''});
   s.history.push(s.aside);s.at=8;s.waiting='';s.outcome='dismissed';s.aside=null;
  }else s.history.push({...s.aside});
  return;
 }
 if(!Number.isInteger(i)||!options(s)[i])return;
 const action=raw||options(s)[i];
 if(!s.waiting)s.history.push({at:a,main:true,text:reading(s),action:''});
 s.aside=null;s.asides=0;
 function stay(step){
  s.waiting=step;s.history.push({at:a,dialogue:true,action,text:reading(s)});
 }
 if(a===0){
  if(!s.waiting){
   s.askedAlfred=!!i;note(s,'errand');if(s.arrest==='arrest')note(s,'letter');
   return stay('road');
  }
  if(s.waiting==='road'&&s.arrest==='arrest'&&!i){s.delivered=true;return stay('station')}
  if(s.waiting==='station'||s.waiting==='released'&&!s.released&&!i){if(!i)release(s);return stay('released')}
 }
 if(a===1){
  if(!s.waiting){s.substitution=!!i;if(!i)note(s,'scope');return stay('report')}
  if(i)return stay('second');
 }
 if(a===2&&i===0)note(s,'stitch');
 if(a===3&&s.trail[2]===0)note(s,'affection');
 if(a===4){
  if(!s.waiting){
   const gentle=s.trail[2]===0||s.trail[2]===2&&!s.trail[3]||s.trusted||s.kind;
   s.open=!s.rude&&(gentle||!!s.trail[3]||knows(s,'stitch'));
   const reveal=s.open&&!i&&(s.trail[3]===1&&gentle||s.kind||s.trusted);
   s.answer=s.confessed?'“It’s her I ought to be telling, isn’t it?”':reveal?confession(s):i&&s.trail[2]!==1?'At the words “extra cup” his hand closed over the blue stitches. “You might have given me that message first.”':
    '“I have been a damned fool,” he said at last. “She asked me a perfectly simple question. I ran away.”';
   if(s.trail[2]!==1&&(!i||s.confessed))s.answer+='\nWhen I gave him Poirot’s message about the extra cup, he gripped my arm.';
   s.answer+='\n“Ask Dorcas, Hastings. Ask her how many she brought away.”';
   return stay('answer');
  }
  if(i){
   s.answer=s.open?confession(s):'“You’d better ask Dorcas,” he repeated. He walked off to retrieve the ball.';
   return stay('last');
  }
 }
 if(a===5){note(s,'six');if(i)note(s,'piano')}
 if(a===6){
  if(!s.waiting){s.withDorcas=!!i;note(s,'seven');return stay('count')}
  if(i){note(s,'sugar');return stay('sweet')}
 }
 if(a===7){s.outcome='complete';note(s,'arrest')}
 s.history.find(e=>e.main&&e.at===a).action=action;
 s.waiting='';s.trail.push(i);s.at++;
}
