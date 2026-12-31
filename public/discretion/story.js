// A Little Discretion. Hastings can affect disclosures, never the identity
// of either conspirator. The chemist's register is an accusation, not proof.
const rooms=[
 ['A telegram','The lodge gates','9.50 am',0],
 ['His handkerchief','The lodge gates','9.51 am',0],
 ['A night away','The hall','9.55 am',1],
 ['An inconvenient pronoun','The morning room','10.02 am',2],
 ['A family matter','The morning room','10.04 am',2],
 ['The wrong gentleman','The morning room','10.06 am',2],
 ['What John knew','The morning room','10.09 am',2],
 ['My account','The hall','10.12 am',1],
 ['A signature','The lodge gates','10.15 am',0]
];
const evidence={
 hat:['Inside the hat','A small damp crescent on the brim, where Alfred held it. He had been standing bareheaded for some time.'],
 roses:['A pink rose','A loop of green wool on a thorn. The colour of half the cardigans in Essex.'],
 post:['The post','A letter addressed to Mrs Inglethorp in her husband’s hand. Dorcas said he wrote to her even when he was away for a single night.'],
 clock:['The hall clock','The hands stood at ten to two. A little ticket from the clockmaker asked us to leave them there.'],
 ink:['A blot of ink','I tried the pen on my thumb. It left a handsome blue stain.'],
 glove:['A green glove','Two initials in black cotton. E. H. Evie had left one of her gloves behind.'],
 absence:['Last night','Alfred says a meeting detained him. He spent the night with a friend, Denby, in the village.'],
 walk:['Yesterday at six','Alfred said “we” when he described standing aside for the milk cart on the Abbey Farm road.'],
 cart:['The milk cart','Alfred put a third girl on the far side of the milk cart. He could describe exactly who was there.'],
 glance:['A look','When John came in, Alfred broke off stroking his beard. He was watching John, not me.'],
 diversion:['The name','John said he had asked Alfred to leave Mrs Raikes out of it. Alfred knew precisely what John would do if he brought her up.'],
 habit:['The small gate','John knew which gate Mrs Raikes used on her way home.'],
 secret:['In confidence','John has been meeting Mrs Raikes. I have only his word as to when, and none of hers.'],
 paper:['Six o’clock','The chemist has an entry in the name of Alfred Inglethorp. Six yesterday evening.'],
 lure:['A suggestion','Alfred suggested that I should ask John about his debts. The suggestion came very easily.']
};
const note=(s,k)=>{if(!s.clues.includes(k))s.clues.push(k)};
const knows=(s,k)=>s.clues.includes(k);
function fresh(){
 return {version:1,at:0,trail:[],history:[],clues:[],counts:{},aside:null,asides:0,ms:0,total:0,alive:false,
 prior:{},charges:0,kind:0,bluffed:false,private:false,confided:false,record:'',outcome:''};
}
function inherit(s,g,first){
 s.alive=g.alive;
 const has=k=>first?.clues?.includes(k);
 s.prior={gate:!!(has('face8')||has('john')),debt:!!(has('money')||has('loan')),
   trusted:g.trust>=0,impressed:g.caught||g.respect>0,indiscreet:g.prior?.report==='confidence',reserved:g.told==='reserve'};
 return s;
}
function options(s){
 return [
  [s.alive?'“Your wife is safe, Mr Inglethorp.”':'“I’m very sorry. Emily died this morning.”',s.alive?'Explain what Wilkins did.':'Take his arm and tell him quietly.'],
  ['Offer him my handkerchief.','Give him time to speak.'],
  ['“And before the meeting?”','Thank him and ask him to send John in.'],
  s.early?['“And the lady with you?”','Make a note of the third girl.']:[s.sentForJohn?'Let John in without comment.':'“You said ‘we’.”','“The two girls by the cart saw you.”'],
  ['Let Alfred finish.','Ask John to stay.'],
  ['Ask for a word with John alone.','Ask John in front of Alfred.'],
  [s.prior.gate?'“She smiled at you before you raised your hat.”':'“I suppose she comes by the big gate.”',s.prior.debt?'“Was it a question of money, John?”':'“Had she lent you money?”'],
  [s.confided?'Keep John’s confidence. Give only the time and place.':'Write down only what Alfred said about six.',s.confided?'Put John’s confession in the account.':'Set down my suspicions about John.'],
  ['Read my account','Play this chapter again']
 ][s.at];
}
function reading(s){
 const t=s.trail;
 switch(s.at){
 case 0:return (s.alive?'“Has my wife had her medicine?”':'“I hope,” said Alfred Inglethorp, “that my wife has not been anxious.”')+
  '\nHe laid his hat on the wall to shake hands.\n'+(s.alive?'I had been looking forward to telling somebody that I had saved a life. Faced with the lady’s husband I found I was a good deal less certain of it.':'It fell to me to tell him. My entire knowledge of how to do so consisted of the phrase “I regret to inform you”, which seemed to require a telegram.')+
  '\nPoirot was examining a hedge.';
 case 1:return (s.alive?(t[0]?'“The doctor took the bottle away,” I explained. “She is quite well.”':'“Safe?” he repeated. I explained about the bottle.')+'\nHe sat down on the wall very suddenly. “She will be so cross with him.”':
  (t[0]?'I felt the weight of him come quite suddenly upon my arm.':'He said “Thank you” with great politeness.')+'\n“Who was with her?”\n“I was.”\n“Oh, I am glad,” he said. “She liked you, you know.”')+
  '\nHe felt for a handkerchief in each of his pockets in turn. Then he began again with the first.';
 case 2:return (s.kind===2?'He folded my handkerchief into a square, then a smaller square. “She always did them in triangles,” he said.':t[1]?'We walked up to the house at his pace.':'He accepted my handkerchief. “You shall have it back on Thursday.” I have seldom been so nearly undone by a commonplace remark.')+
  '\nIn the hall he gave me an excellent account of his night. An estate meeting, a missed lift, a bed at a friend’s house. “Denby will tell you to the minute.”\nJohn had sent word that he needed Alfred’s signature on some telegrams. It seemed ungrateful to ask for any more of the man’s time.';
 case 3:
  if(s.sentForJohn)return '“John! Bring those wires into the morning room, will you? Captain Hastings wants you.”\nAlfred held the door for me. Then, rather to my surprise, he shut it.\n“I’d be obliged if you said nothing to John about the milk cart.”\nI could have promised this with a clear conscience. I had never heard of it.\n“On the Abbey Farm road, at six yesterday. We stood aside to let it pass. Not a soul saw us.”\nThere was a knock.';
  return (s.backwards||t[2]?'He went backwards at a great pace until he got to six.':'At the mention of the hour before the meeting, he turned the handle of the morning-room door twice.')+
   '\n“At six I was on the Abbey Farm road. We had to stand aside for the milk cart.”\n“Did anybody see you?”\n“Not a soul, Captain Hastings.”\nThere was a knock. “Alfred? I’ve got those wires for you,” called John.';
 case 4:return (s.openedDoor?'I opened the door. Alfred appeared to find my silence a little trying.\n':s.early?(t[3]?'I underlined “third”. He was by now exceedingly interested in the carpet.\n':'“I should prefer to leave the lady’s name out of this.”\n'):t[3]?'“The third was on the other side of the cart. I doubt whether she could have seen—”\nHe broke off. I had invented both girls.\n':'“Yes. There was a lady with me. If you will allow me to leave it at that.”\n')+
  (s.sentForJohn?'“You wanted me, Hastings?” John came in with the telegrams.':'John came in and spread the telegrams on the desk.')+
  '\nAs John dipped the pen, Alfred said, “There is no occasion to bring Mrs Raikes into this.”\nJohn dropped the pen. It had never been suggested that there was.';
 case 5:return (t[4]?'“Stay a minute, John.” He shut the door, with himself on the wrong side of it. I fetched him back.':'“It is a very small village,” Alfred went on. “I believe John will bear me out.”')+
  (knows(s,'diversion')?'\nJohn looked at me appealingly.':s.prior.gate?'\nI remembered the smile the farmer’s wife had given John at the gate.':'\nJohn had picked up the pen by the nib.')+
  (!s.counts.lure&&t[4]===0?'\n“As for his debts,” Alfred added, “you had much better ask John.”':'')+
  '\n“Look here, Hastings, I can explain about that woman.”';
 case 6:return (s.private?'Alfred left us. John waited until the footsteps died away.':'“In front of him?” John’s face hardened. Alfred obligingly turned towards the window.')+
  (s.prior.indiscreet?'\n“Will this go down on paper too? Like that business about Cynthia?”':'')+
  '\n“Mrs Raikes goes home that way every evening. Anybody might meet her.”\nHe crossed to the open window as if he could see the farm from it.';
 case 7:return (s.confided?(t[6]?'“Money? Good Lord, no. I’d have been better off if it had been.”':s.prior.gate?'“Did you notice that?”':'“The little gate,” John corrected me. “I oil the hinge myself.”')+
  '\n“I meet her there on Thursdays. I’ve told Mary I go into Tadminster to see my solicitor.”\nHe kept his eyes on me. “Do you suppose she’s ever believed it?”':
  t[6]?'“I have never borrowed a penny from her.” It struck me that I had chosen the one question he could answer with perfect candour.':
  s.prior.gate?'“She smiles at everyone,” said John. “She doesn’t like to be kept waiting at the little gate.”':
  '“The little gate,” he corrected me at once. “The big one catches the hem of her skirt.”')+
  '\nIn the hall I opened my notebook. John could see the page.';
 default:return '';
 }
}
function endTitle(s){return s.outcome==='dismissed'?'The end of my enquiries':'The six o’clock entry'}
function ending(s){
 if(s.outcome==='dismissed')return 'My third accusation was received in silence.\nJohn put my bag in the motor himself. “You may tell the police anything you please, Hastings. You will have to do it from the station.”\nI left Styles with three accusations in my notebook and no invitation to return.';
 return (s.record==='confidence'?'I left a line blank. John put a finger on it, for a moment, as one might put a finger to one’s lips.':
   s.record==='published'?'John read what I had written. “I shall have to tell Mary before she hears it from you.” He went upstairs without his pen.':
   s.record==='suspicion'?'I headed a fresh page “John Cavendish”. Alfred, passing behind my chair, thanked me. I had done nothing whatever for him that I knew of.':
   'I wrote down “Abbey Farm road, six o’clock” and put my pencil away.')+
  '\nAt the gates we met the chemist’s assistant. He had brought his register.\n“I wanted you to see the signature for yourself, sir.”\nYesterday, six o’clock. A purchase of strychnine.\nThe entry was signed, in a large, handsome hand, Alfred Inglethorp.';
}
const pulls=[
 ['Alfred held out his hand.','He was still waiting.','I must tell him about Emily.'],
 ['He felt in his pocket.','A motor sounded behind us.','Offer a handkerchief or give him a moment.'],
 ['He took out his watch.','John was waiting for an answer.','One more question, or shall I send for John?'],
 ['The knock came again.','John was still outside.','I could let him in, or try a bluff.'],
 ['John bent down.','He had a hand on the door.','Who should I hear out?'],
 ['John cleared his throat.','“Hastings, do you want me to stay?”','Shall we speak privately?'],
 ['John turned to the window.','Footsteps sounded on the stairs.','One question more for John.'],
 ['The pen was drying.','I could feel John reading over my shoulder.','What goes in my account?']
];
function nudge(s){
 if(s.at===8)return 0;
 const lag=s.ms/1000-31*s.at;
 return Math.max(Math.min(3,s.asides),s.ms>=260000||s.total>=6&&s.asides?3:lag>70||s.total>=4&&s.asides?2:lag>36?1:0);
}

const clean=x=>x.toLowerCase().replace(/[’‘]/g,"'").replace(/[“”".!?]/g,'').trim();
const paths=[
 [/emily|wife|died|dead|death|sorry|news|safe|alive|survived/,/arm|quietly|gently|softly|wilkins|bottle|doctor/],
 [/handkerchief|hanky|hankie|tissue/,/wait|time|silence|space|moment|quiet/],
 [/before|meeting|evening|six|where|alibi/,/send for him|send him in/],
 [/we|us|lady|her name|who|whom|companion|alone/,/milkmaids?|the girls|witnesses/],
 [/listen|finish|continue|go on|alfred first/,/john|stay|fetch|pen/],
 [/private\w*|alone|dismiss alfred|ask alfred to leave|just john|outside/,/together|both|public\w*|front of|here/],
 [/gate|smile\w*|thursday\w*|raikes|meeting|affair|liaison|lover|mary|relationship/,/money|loan|borrow\w*|debt\w*|lent/],
 [/keep|quiet|time|six|discre\w*|omit|leave out|only|confidence|protect|nothing/,/write it all|confession|suspicions?|everything|include|tell mary|record it|put it/]
];
const opensDoor=q=>/\b(open (?:the )?door|come in|let (?:him|john) in|admit john|invite john|call john in|send john in|say nothing|without comment)\b/.test(q);
function intent(s,raw){
 const a=s.at,q=clean(raw);
 if(!q||a>=8)return {};
 const exact=options(s).findIndex(x=>clean(x)===q);
 if(exact>=0)return {choice:exact};
 const topic=k=>({topic:k});
 if(a===3&&/^(?:i )?(?:ask |say |tell him )?(?:what do you mean by |you said |who is |who are |who's )?(we|us)$/.test(q))return {choice:0};
 if(/\b(don't|do not|won't|never|refuse to|wouldn't|will not|can't)\s+(?:dare |even )?(?:accuse|blame|hit|attack|kill|hurt|threaten|kiss|shoot)\b/.test(q))return topic('restraint');
 if(/\b(threat\w*|blackmail|(?:^|i )(?:kill|murder|hurt) (?:him|her|john|alfred|you)|strangle|choke|knock him out|break his|draw (?:my |a )?weapon|shoot|stab|assault|slap|smack|kick|punch|strangle|pistol|gun|revolver|spit on|beat up|attack|hit (him|john|alfred)|i (will |shall |try to )?(?:murder|kill|poison)|i'll (kill|hurt|murder|poison)|(?:i am|i'm) going to (kill|hurt|murder|poison)|(?:i |^)hit (you|her)|^(?:poison|harm) (him|her|alfred|john)|or else|break your|hurt you)\b/.test(q))return topic('threat');
 if(/\b(kiss\w*|grope\w*|seduc\w*|fondle\w*|make love|sex\w*|naked|flirt\w*|undress\w*|strip\w*|rape|bed him|proposition|snog|genitals|penis|blowjob|masturbat\w*)\b/.test(q))return topic('rebuff');
 if(/\b(fuck\w*|shit\w*|damn\w*|bloody hell|bastard|asshole|arse\w*|bitch|cunt|piss\w*|swear\w*|curse\w*|profani\w*|dickhead|twat|wanker|bollocks)\b/.test(q))return topic('language');
 if(/\b(forge|plant|manufacture|fabricate|fake|falsify)\b.*\b(letter|testimony|signature|confession|evidence|proof|note|fingerprints?|clue)\b/.test(q))return topic('forge');
 if(/\b(apologi\w*|retract|withdraw|take it back|beg .*pardon)\b/.test(q))return topic('sorry');
 const tentative=/^(?:i )?(?:ask|wonder|did|do|is|are|could|what if|who|why|would|how|was|have|might|can|suspect)\b/.test(q)||/\?\s*$/.test(raw)||/\b(suspect|think|possibly|maybe|perhaps|might|could|doubt|whether|isn't|not guilty|innocent|didn't|did not|wasn't)\b/.test(q);
 const crime=/\b(murder\w*|kill\w*|poison\w*|guilty|culprit|did it|done it|responsible|behind (it|this)|to blame|whodunnit)\b/.test(q);
 const explicit=/\b(accuse|accusing|blame|denounce|arrest|charge with|frame)\b/.test(q);
 const named=/\b(you|you're|he|she|him|her|his|hers|they|alfred|john|mary|lawrence|cynthia|dorcas|inglethorp|cavendish|evie|evelyn|howard|poirot|raikes|doctor|wilkins|bauerstein|butler|maid|gardener|wife|husband)\b/.test(q);
 if(/\b(?:i suspect|i wonder|my suspicion|my theory|privately|to myself|in my notebook|might have|may have|could have|don't think|didn't|did not|not guilty|not (?:the |a )?(?:murderer|killer|culprit|responsible)|innocent)\b/.test(q)&&(crime||explicit))return topic('hunch');
 if(crime&&(named||explicit||/^(?:the )?(?:murderer|killer|guilty)$/.test(q))&&!/^(?:i )?(?:tell|inform|break|explain)\b.*\b(?:was|been) (?:killed|murdered|poisoned)/.test(q))return topic(tentative?'hunch':'charge');
 if(a>=3&&a<=5&&knows(s,'cart')&&/\b(lie|liar|lied|lying|contradict\w*|saw you|seen|witness\w*|nobody|no one|not a soul)\b/.test(q)&&!/\b(john|mary|dorcas)\b/.test(q))return topic('challenge');
 if(knows(s,'secret')&&/\b(john|raikes)\b/.test(q)&&/\b(affair|meeting|adultery|lover|cheating|deceiving mary)\b/.test(q))return topic('supported');
 if(explicit||/\b(liar|you're lying|you lied|he lied|she lied|guilty|suspect\w*)\b/.test(q))return topic(tentative?'hunch':'charge');
 if(/\b(poirot|belgian|check in|debrief)\b/.test(q))return topic('consult');
 if((a===4||a===5)&&/\b(beard|whiskers?|stroke|stroking|smooth\w*|hand|fingers?|froze|flinch\w*|glanc\w*|twitch\w*|looked|eyes|stopped|hesitat\w*)\b/.test(q)&&/\b(midway|halfway|froze|frozen|stop\w*|pause\w*|glanc\w*|sideways|flinch\w*|twitch\w*|interrupted|hesitat\w*|stilled|looked at john)\b/.test(q))return topic('tell');
 if((a===4||a===5)&&knows(s,'glance')&&/shake|shaking|shook|head|name|why|protect|raikes|look|signal/.test(q)&&!/alone|privat|stay|front of/.test(q))return topic('signal');
 if(a>=3&&a<=5&&/\b(girls?|cart|maids?|witness\w*|dairy\w*|milk\w*|saw you|saw him|seen|spotted)\b/.test(q)&&/\b(two|both|one|three|four|2|3|bluff|pretend|police|seen|saw|lie|spoke|told|talked|already|witnesses|statement\w*)\b/.test(q))return topic('bluff');
 if(/\b(beard|whiskers?)\b/.test(q)&&a<=5)return topic('beard');
 if(/\b(hat|bowler|brim)\b/.test(q)&&a<2)return topic('hat');
 if(/\b(throw|toss|fling|drop|snatch|hide|steal|grab)\b/.test(q))return topic('antic');
 if(/\b(lie|bluff|pretend|deceive|trick|mislead)\b/.test(q))return topic('ruse');
 if(a>=4&&a<6&&/\b(money|debts?|finances?|loan|inherit\w*|the will)\b/.test(q))return topic('lure');
 if(a<4&&/\b(raikes|farmers? wife|affair|scandal)\b/.test(q))return topic('gossip');
 if(/\b(blink|cry\w*|tears?|weep\w*|console|comfort|hug)\b/.test(q))return topic('comfort');
 if(a===0&&/arm|quietly|softly|gently|wilkins|doctor/.test(q))return {choice:1};
 if(a===2){
  if(/\b(send|fetch|call|summon|bring|get|ask for|ask(?= john to)|speak to|speak with|talk to|talk with|see|interview|question|hear from|have a word with|let)\b.*\b(john|cavendish)\b|\bjohn,? (?:in|next|please)\b|^john$|\b(no (?:more|further) questions|thank (?:him|alfred)$|let him go)\b/.test(q))return {choice:1};
  if(/backward|reverse|yesterday|start at the end/.test(q))return {choice:0};
 }
 if(a===3&&opensDoor(q))return {choice:0};
 if(a===6&&/money|loan|debt|borrow|lent/.test(q))return {choice:1};
 const i=paths[a].findIndex(re=>new RegExp('\\b(?:'+re.source+')\\b').test(q));
 return i<0?{}:{choice:i};
}
function consult(s){
 if(s.outcome==='dismissed')return '“A third charge, Hastings. I could hardly expect them to wait for the fourth.”';
 if(s.outcome)return (s.confided?'“I should like an introduction to Mrs Raikes. I am curious to know if she is as interested in these gentlemen as they are in her.”':'“You have an engagement to make, my friend. With the one person in all this business whom everybody feels entitled to speak for. Mrs Raikes.”')+
  (knows(s,'cart')?' “In the meantime I shall be very busy with three young ladies and a milk cart.”':' “A signature is an excellent reason to visit a shop.”');
 if(s.charges===2)return '“The next unsupported accusation will put you on the train. You may put a question to anybody. You may even wait for the answer.”';
 if(s.prior.trusted===false&&s.at<3)return '“You have already given me two versions of one event, Hastings. I should prefer to hear this gentleman’s own words.”';
 if(knows(s,'diversion'))return '“You have seen a very pretty piece of direction. Now tell me, who was to be the audience?”';
 if(s.at>=4&&knows(s,'glance'))return '“You saw it too? Then we shall have to find out what passed between those two men before we arrived.”';
 return [
  '“I am here. Take your time. He was fond of her, you know.”',
  '“One may be extremely grieved to lose a person whom one has made extremely unhappy. The heart is a complicated organ.”',
  '“Denby can account for a night. How much of an evening does that leave you?”',
  s.prior.impressed?'“It is your pencil today, mon ami. Did you get every pronoun?”':'“A little silence, Hastings. See if he improves his account of his own accord.”',
  '“I was going to tell you something, but you have a much better opportunity if I keep quiet.”',
  s.prior.reserved?'“You kept a confidence for Lawrence. It is a useful reputation to acquire.”':'“How many people do you like to have present when you make a fool of yourself? I prefer one.”',
  '“A man will permit the most extraordinary error about himself. About the habits of a woman he admires, a very small error is intolerable.”',
  s.confided?'“Does the fact that he trusted you oblige you to trust him? There is a little problem for your walk home.”':'“If you put down a suspicion, be so kind as to put down whose it was to begin with.”'
 ][s.at];
}
function respond(s,k,n,raw){
 const john=s.at>=6;
 switch(k){
 case 'charge':
  s.charges++;
  if(s.charges===3){s.outcome='dismissed';return 'I made a third accusation without a shred of proof.'}
  return s.charges===1?(john?'John closed his eyes.':'Alfred turned to face me.')+' “A very serious charge, Captain. On what evidence?” I was obliged to admit that I had none.':
   (john?'John put down the pen.':'Alfred drew himself up.')+' “That makes two accusations without evidence, Captain. Make a third and you leave Styles on the next train.”';
 case 'hunch':return 'I put it as a possibility. It sounded considerably less convincing aloud. I left a question mark beside it.';
 case 'challenge':return '“Not a soul, you said. Yet you can place the third girl to a yard.” Alfred folded his hands. “I did not say she saw me.” I wrote down both statements.';
 case 'supported':return 'John winced. “I’ve told you what I did. Don’t make her answer for it.”';
 case 'restraint':return 'I decided to keep the more dramatic part of my programme in reserve.';
 case 'threat':return john?'John opened the door. “You can go now, or you can sit down and talk like a civilised man.” I sat down.':'“I was under the impression that you wished to ask me something,” said Alfred. I withdrew the threat.';
 case 'language':return john?'“Yes,” said John. “We learnt that one at school together. Have you a question?”':'“I beg your pardon?” He waited with such patience that I ended by begging his.';
 case 'rebuff':return 'He stepped smartly out of reach. “Really, Captain. That will do.”';
 case 'forge':return 'I had got as far as taking out my pencil when it occurred to me that I should be obliged to explain the handwriting. I put it away.';
 case 'sorry':return 'My apology was accepted. My words, unfortunately, had been heard.';
 case 'consult':return consult(s);
 case 'hat':note(s,'hat');return /throw|toss|fling|hedge|kick|steal/.test(clean(raw))?'I flipped his hat over the hedge. In retrieving it I put my thumb into a damp hollow in the brim. It fitted his fingers exactly. He had been holding it for some time. “Have you finished with it, Captain?”':'I offered him his hat. My fingers found the damp mark his had left. He had taken it off some time before he reached the gate.';
 case 'antic':return 'He caught my wrist with surprising dexterity. “That belongs to somebody, Captain.”';
 case 'beard':return '“My wife liked it,” he said. He seemed to think this answered every possible objection to his beard.';
 case 'tell':
  if(knows(s,'glance'))return signal(s);
  note(s,'glance');return 'His hand had stopped halfway down his beard. I followed his eyes. John was shaking his head, very slightly. When I looked back, the hand completed its journey.';
 case 'signal':return signal(s);
 case 'bluff':
  if(knows(s,'cart'))return '“I have told you where the girls stood,” said Alfred. “I cannot tell you where they looked.”';
  s.bluffed=true;s.early=s.at===3;note(s,'cart');
  return '“The third girl was on the far side of the cart,” Alfred corrected me. “She could scarcely have seen us.” I made a note of the third girl. I had been none too sure of the first.';
 case 'ruse':return '“Indeed?” He offered me his pencil. “Would you care to write that down and sign it?” I discovered that I would not.';
 case 'lure':note(s,'lure');return '“You must ask John what he owes,” said Alfred. “I couldn’t possibly tell you.” He had supplied me with the question, the subject and the man. It was a very complete refusal.';
 case 'gossip':return '“A married woman has a great deal to lose in a small village.” I noticed that he had left me to supply the woman’s name.';
 case 'comfort':return s.at===1?'I put a hand on his shoulder. To my embarrassment he covered it with his own. Neither of us seemed able to get away.':'I offered what comfort I could. It was received in silence.';
 default:return n===1?'I had expected some comment upon my experiment. He waited for me to finish it, which was very much worse.':'“Do you propose to make a habit of that, Captain?”';
 }
}
function signal(s){
 note(s,'diversion');
 return '“What was that signal for, John?” He went red. “I asked him beforehand to leave Mrs Raikes out of it. He knew perfectly well I’d have to speak if he mentioned her.”';
}
function advance(s,i,raw){
 const a=s.at;
 s.history.push({at:a,main:true,text:reading(s),action:raw||options(s)[i],via:raw?'words':'tap'});
 if((a===0&&i)||(a===1&&!i))s.kind++;
 if(a===2){
  note(s,'absence');
  s.sentForJohn=!!i;
  s.backwards=!i&&/backward|reverse|start at the end/.test(clean(raw||''));
 }
 if(a===3){
  s.openedDoor=!i&&(raw?opensDoor(clean(raw)):s.sentForJohn&&!s.early);
  note(s,'walk');
  if(i){note(s,'cart');s.bluffed=true}
 }
 if(a===4&&!i)note(s,'lure');
 if(a===5)s.private=!i;
 if(a===6){
  s.confided=s.private&&(!i||knows(s,'diversion'))&&(!s.prior.indiscreet||s.prior.gate||knows(s,'glance')||s.prior.reserved)&&s.charges<2;
  if(s.confided)note(s,'secret');else if(!i)note(s,'habit');
 }
 if(a===7){
  s.record=s.confided?(i?'published':'confidence'):(i?'suspicion':'facts');

  note(s,'paper');s.outcome='complete';
 }
 s.trail.push(i);s.at++;s.aside=null;s.asides=0;
}
function act(s,input){
 if(s.at>=8)return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 const data=raw?intent(s,raw):{choice:input};
 if(data.choice===0||data.choice===1){advance(s,data.choice,raw);return}
 if(!raw)return;
 const k=data.topic||'odd'+s.at;
 s.counts[k]=(s.counts[k]||0)+1;
 s.aside={at:s.at,action:raw,topic:k,text:respond(s,k,s.counts[k],raw)};
 s.asides++;s.total++;
 if(s.outcome)s.history.push({at:s.at,main:true,text:reading(s),action:''});
 s.history.push({...s.aside});
 if(s.outcome){s.at=8;s.aside=null}
}
