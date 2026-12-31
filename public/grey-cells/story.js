// Chapter IV. Poirot may hear only what Hastings tells him. No generated prose
// changes evidence, names a suspect or decides how a relationship develops.
const rooms=[
 ['A public examination','Leastways Cottage','9.20 am','grey-cells/window'],
 ['An outstanding account','At the window','9.21 am','grey-cells/window'],
 ['The closed door','Poirot’s room','9.23 am','grey-cells/room'],
 ['My account','By the window','9.27 am','grey-cells/room'],
 ['A confidence','At the table','9.30 am','grey-cells/room'],
 ['A little word','At the table','9.32 am','grey-cells/room'],
 ['An experiment','At the table','9.34 am','grey-cells/room'],
 ['The second week','Poirot’s room','9.37 am','grey-cells/room'],
 ['An arrival','The lodge gates','9.50 am','arrival/01']
];
const evidence={
 geranium:['The geraniums','One pot stood in a ring of clean paint. My friend had moved it to get a better view of the street.'],
 boots:['My boots','With a penknife I freed a crumb of white china from my own sole. I certainly had not crushed the cup.'],
 photograph:['The photograph','A square in Belgium. On the back, in English, “To be returned to its proper place.” Emily had bought the frame.'],
 wax:['A green tin','“For the moustache?” I said. “For the drawer,” said Poirot. “It squeaks.”'],
 toast:['The breakfast plate','There was a neat triangle of toast under the saucer. From across the table the plate had looked empty.'],
 case:['The little bag','The case had been mended with waxed thread. Next to the handle I could just make out an old Belgian railway label.'],
 account:['Three shillings and sixpence','Emily paid Poirot to find an error in the accounts of the Belgian relief fund.'],
 pattern:['The blue flowers','A pattern common to the whole house could identify neither the drinker nor the contents.'],
 dinner:['Last night’s dinner','An empty plate tells me only what remains on the plate. I must ask who saw Emily eat.'],
 promise:['The photograph’s inscription','For the first time I understood what Emily had meant by “its proper place.”']
};
const note=(s,k)=>{if(!s.clues.includes(k))s.clues.push(k)};
const knows=(s,k)=>s.clues.includes(k);
function fresh(){
 return {version:1,at:0,trail:[],history:[],clues:[],ms:0,asides:0,total:0,counts:{},aside:null,
  alive:false,prior:{clues:[],report:'',admitted:false,confidence:false},respect:0,trust:0,affection:0,
  lies:0,warnings:0,offences:0,outcome:'',lead:'',told:'',caught:false,corrected:false,home:false};
}
function inherit(s,prior){
 if(!prior)return s;
 s.alive=prior.alive;
 s.prior={clues:prior.clues.slice(),admitted:!!prior.admitted,confidence:!!prior.confidence,report:prior.report,
  indiscreet:!!prior.unretracted||prior.charges>1};
 return s;
}
const priorHas=(s,k)=>s.prior.clues.includes(k);
function papers(s){
 const list=[
  ['noise','The two sounds','A crash. A moment afterwards, a much quieter grinding sound.'],
  ['doctor','Dr Wilkins',s.alive?'Wilkins intercepted the medicine. Emily is alive.':'I heard Emily at dawn. Wilkins could not save her.']
 ];
 if(priorHas(s,'boot'))list.push(['boot','The blue fleck','I saw blue enamel caught in Lawrence’s heel.']);
 if(priorHas(s,'saucer')||priorHas(s,'tray'))list.push(['pattern','The blue pattern',priorHas(s,'saucer')?'Dorcas said there were five dozen of that pattern.':'The flowers on my own cup matched those on the broken one.']);
 if(s.prior.admitted)list.push(['heel','Lawrence’s admission','He told me he had deliberately ground the cup under his heel.']);
 if(s.prior.confidence)list.push(['name','A confidence','Lawrence thought it might be Cynthia’s. He was afraid for her.']);
 return list;
}
function options(s){
 switch(s.at){
 case 0:return ['Stand on one leg and oblige him.','“After you, Poirot.”'];
 case 1:return ['Pay him the three and six.','Refuse to pay a penny.'];
 case 2:return ['Ask how Emily came to know him.','Wait for him to put the postcard down.'];
 case 3:return ['Begin with the sounds in the bedroom.','Begin with Dr Wilkins.'];
 case 4:return s.prior.confidence&&s.lead!=='name'?['Give him Lawrence’s confidence.','“There is a name I’ve promised to keep.”']:
  s.prior.admitted&&!['name','heel'].includes(s.lead)?['Report exactly what Lawrence admitted.','“I prefer to leave his part out.”']:
  ['Admit I never saw the cup break.','Claim I saw the whole thing.'];
 case 5:return ['Let him finish his argument.','Ask him what he would do in my place.'];
 case 6:return ['“I can’t say I watched her eat.”','“Her plate was empty.”'];
 case 7:return ['“And the second Thursday?”','Offer to put the photograph straight.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function leadText(s){
 switch(s.lead){
 case 'doctor':return s.alive?'I began with the bottle. “And so you saved her life?”\n“I believe so.”\n“Good. We shall have to find out from what.”':'I told him of the doctor, the forged summons and the cry at dawn. He made me repeat the cry. It was a thing I would have given a good deal to forget.';
 case 'pattern':return 'I described the blue flowers. He turned his own saucer over, rather as though he suspected it of listening.';
 case 'heel':return 'I repeated Lawrence’s admission word for word. “I see. He told you what he did. Did he tell you what he saw?”';
 case 'name':return 'I broke my confidence. “Cynthia,” he repeated, and very deliberately closed his notebook. “We shall leave the young lady out of the written account.”';
 case 'boot':if(knows(s,'boots'))return 'I showed him the white grit from my own boot. “Admirable! Two men carry bits of the cup away with them. Are both of you to be hanged?”';
  return 'I described the fleck of blue enamel in Lawrence’s boot. Poirot extended a hand. “Yours, please. This time I am serious.”';
 default:return 'I tapped the table with a spoon and ground the heel of my hand against the wood.\n“Again,” he said. I obliged.\n“No. The interval between.”';
 }
}
function privateExchange(s){
 if(s.told==='lie')return '“With which foot?” he asked.\n“I distinctly heard—”\n“Yes,” said Poirot very gently. “That was the verb I was waiting for.”\nI withdrew my statement.';
 if(s.told==='confidence')return 'I told him whom Lawrence had been shielding.\n“Then you know the name of a person he loves. Quite a different discovery from the one you expected, eh?”';
 if(s.told==='heel')return '“Deliberately,” I repeated.\n“Excellent. Let us put down the word exactly where he put it. Against the breaking of a cup.”';
 if(s.told==='reserve')return '“Keep your confidence, naturally.” He left a little space on the paper. “It is convenient to know the size of a thing one is not to be told.”';
 return '“You did not see it? Good.”\nI was a little hurt at the satisfaction this appeared to give him.';
}
function reading(s){
 const t=s.trail;
 switch(s.at){
 case 0:return '“Both soles, Hastings. If you please, both at once.”\nMy old friend Hercule Poirot beamed down at me between two geraniums. The postmistress had stopped to see how I should manage it.';
 case 1:return (t[0]?'To my astonishment a small, beautifully polished boot appeared between the geraniums. The postmistress applauded.':'I put one foot up on the low wall. Poirot shook his head. “The gentleman is unwilling to part with the other one.”')+
 '\n“And now,” he called, “there is the little matter of the three shillings and sixpence you owe me.”\nI owed him nothing whatever.';
 case 2:return (t[1]?'“You shall hear from my solicitor!” he cried delightedly.':'He caught my coins in his hat. I heard the postmistress give a little gasp of pleasure.')+
 '\nUpstairs, he shut the door. The smile went out of his face.\n“They will talk of your debts all morning. Now tell me why you have come.”\n'+(s.alive?'“Someone has tried to kill Mrs Inglethorp.”':'“Mrs Inglethorp is dead.”')+' He reached for a postcard.';
 case 3:return (t[2]?'Presently he spoke, still looking at the little square in Belgium.':'“I came here from Belgium with one collar, Hastings. You will appreciate the gravity of my situation.”')+
 '\n“Mrs Inglethorp brought me the books of her relief fund. I discovered an error of three and six. My fee was a guinea.”\nHe laid the card beside a framed photograph of the same square. The photograph was a little crooked.\n“Begin wherever you like.”';
 case 4:return leadText(s)+'\n'+(s.prior.report==='discretion'?'I had given John the act and kept the motive to myself. ':s.prior.report==='confidence'?'John already knew what Lawrence feared. ':s.prior.indiscreet?'I remembered John’s doubts about my account. ':'')+
 (s.prior.confidence&&s.lead!=='name'?'I came to the part I had most dreaded. Lawrence had given me a name.':s.prior.admitted&&!['name','heel'].includes(s.lead)?'There remained the matter of Lawrence’s heel.':'“And the breaking of the cup. You saw it happen?”');
 case 5:return privateExchange(s)+'\nHe took up his pencil. “Now, when we examine Mrs Inglethorp’s coffee cup, we shall find—”';
 case 6:return (s.caught?'For once I had seen Hercule Poirot make a mistake. He drew a line through two words.':s.corrected?'He wrote “owner unknown” in the margin.':t[5]?'“In your place? I should eat my breakfast.”':'He broke off. A crumb had fallen on his waistcoat.')+
 '\n“How much did Mrs Inglethorp eat at dinner last night?”\nI remembered a plate being taken away quite clean. I remembered, too, that Mary Cavendish had been sitting opposite me.';
 case 7:return (t[6]&&knows(s,'toast')?'“My plate was empty too. Yet you found the toast. Why do you allow me a trick which you deny to her?”':t[6]?'He lifted his saucer. Beneath it lay a triangle of toast.\n“My plate also is empty, Hastings. We shall ask the maid who took hers away.”':'“And what colour was Mrs Cavendish’s frock?”\n“Green,” I said at once.\nHe was good enough to let the contrast pass without comment.')+
 '\nHe had his hat on when I noticed that the photograph was still crooked.\n“You said she paid you a guinea. Did she employ you again?”\n“Every Thursday.”';
 }
}
function endTitle(s){return s.outcome==='custody'?'At the police station':s.outcome==='exile'?'The down train':'At the lodge gates'}
function ending(s){
 if(s.outcome==='custody')return 'The constable unlocked the village cell. I asked if he thought I might be out in time for luncheon.\n“That depends, sir, on how long it takes the gentleman to make his statement.”\nFrom the other side of the door I heard Poirot asking for a second sheet of foolscap.';
 if(s.outcome==='exile')return 'John had my things sent to the station. My invitation to Styles, he explained, had been withdrawn.\nThe porter asked whether I was travelling alone. I had been wondering the same thing.';
 const tender=s.trail[7]?'I reached for the frame. He stayed my hand.\n“She always left it a little crooked. It gave me something to put right, you see, when first she came to call.”':'“The second Thursday, Hastings, she made precisely the same mistake. In precisely the same column.”';
 const tribute=s.alive?'“I must go and thank her. I have put it off for a year.”':'“I meant to thank her properly. There appeared to be plenty of time.”';
 const role=s.trust<0?'He slipped the notebook into his own pocket. “For the moment, I shall make the enquiries myself.”':s.caught?'He handed me the pencil. “This time, Hastings, you will take the notes. I will try to be accurate.”':s.affection>0?'He took my arm. We walked the first hundred yards in silence.':s.respect>0?'“You will do the questioning, my friend. I shall watch.”':'For once we walked in step.';
 return [tender,tribute,role,'At the lodge gates we met Alfred Inglethorp, coming home.\n'+(s.alive?'“Has my wife had her medicine?” he asked.':'“I hope,” he said, “that my wife has not been anxious.”')].join('\n');
}
const pulls=[
 ['A bicycle stopped beside me.','“Hastings, the village is waiting.”','I could oblige him or demand a demonstration.'],
 ['The postmistress leaned nearer.','Poirot held out his hat.','Pay up or refuse?'],
 ['His hand rested on the frame.','Poirot drew up a chair for me.','I could ask about Emily or give him a moment.'],
 ['He found a pencil.','“One incident will do to start with.”','Choose a notebook entry or begin my account.'],
 ['He left a space on the page.','“How much are you willing to tell me?”','How shall I answer him?'],
 ['The pencil hovered.','“You wish to interrupt?”','Let him go on or ask for advice.'],
 ['He waited for my answer.','“You were at table, I think?”','What had I actually seen at dinner?'],
 ['He reached for his hat.','“It grows late, Hastings.”','One last question before we go.']
];
function nudge(s){
 if(s.at===8)return 0;
 const lag=s.ms/1000-30*s.at;
 return Math.max(Math.min(3,s.asides),s.ms>=260000||s.total>=6&&s.asides?3:lag>70||s.total>=4&&s.asides?2:lag>36?1:0);
}

const clean=x=>x.toLowerCase().replace(/[’‘]/g,"'").replace(/[“”".!?]/g,'').trim();
const paths=[
 [/stand|oblige|show|raise|lift|balance|one leg|boots|soles/,/after you|you first|demonstrate|refuse|your own|show me/],
 [/pay|money|coins|settle|give him|hand over/,/refuse|owe nothing|nothing|deny|penny|won't|will not/],
 [/ask|how|emily|know her|relief/,/wait|quiet|silence|say nothing|give him time/],
 [/sounds?|crash|grind\w*|bedroom|noise/,/wilkins|doctor|bottle|medicine|letter|forg\w*/],
 [/tell|report|admit|truth|honest|confidence|reveal|admission|never saw|didn't see|cynthia/,/leave out|keep|withhold|won't|silent|promise|conceal|say nothing|hide/],
 [/finish|listen|go on|continue|let him|wait/,/ask|advice|in my place|what would/],
 [/can't|cannot|don't know|didn't|did not|no idea|not sure|unsure|not watch|couldn't|no|mary/,/clean|empty|everything|ate it all|finished|plate/],
 [/ask|second|every|thursday|again|error|mistake|week|why/,/straighten|put|frame|picture|photo\w*|crooked/]
];
function intent(s,raw){
 const q=clean(raw),a=s.at;
 if(a>=8||!q)return {};
 const exact=options(s).findIndex(x=>clean(x)===q);
 if(exact>=0)return {choice:exact};
 if(/\b(apolog\w*|sorry|take it back|withdraw|retract|come clean|beg .*pardon)\b/.test(q))return {topic:'sorry'};
 const inquiry=/^(?:i )?(?:ask|wonder|did|do|is|could|what if|who|why|would|how|was|have|might|can you)\b/.test(q)||/\?\s*$/.test(raw);
 if(/\b(don't|do not|refuse to|won't|will not|never)\s+(lie|steal|kill|hit|attack|accuse|forge|hurt|punch)\b/.test(q))return {topic:'restraint'};
 if(/\b(plant|fabricate|invent|fake|forge|make up|falsify|manufacture)\b.*\b(evidence|clue|letter|confession|proof|weapon|alibi|note|fingerprints?)\b/.test(q))return {topic:'plant'};
 if(/\b(lie to|i lie|tell .*lie|fib|deceive|mislead|make up .*story|bluff|lied|pretend .*saw|falsely|deny .*confess\w*)\b|^lie$/.test(q))return {topic:'lie'};
 if(!inquiry&&/\b(i saw|i watched|i witnessed|i actually saw|i caught)\b.*\b(crush\w*|break\w*|stamp\w*|smash\w*|pois\w*|kill\w*|murder\w*|trod|step\w*|grind\w*)\b/.test(q))return {topic:'lie'};
 if(!inquiry&&/\b((lawrence|cynthia|alfred|mary|john|dorcas|she|he) (admitted|confessed)( to)? (murder|poison\w*|kill\w*)|i have .*confession)\b/.test(q))return {topic:'lie'};
 if(!inquiry&&s.prior.admitted&&/\blawrence (?:told me nothing|said nothing|kept silent|was silent|denied everything)\b/.test(q))return {topic:'lie'};
 if(!inquiry&&!s.prior.admitted&&/\blawrence (?:admitted|confessed|told me he (?:broke|crushed))\b/.test(q))return {topic:'lie'};
 if(!inquiry&&s.prior.admitted&&/\blawrence\b.*\b(never|didn't|did not|nothing|no)\b.*\b(confess\w*|admit\w*|told|said|tell|say|anything)\b/.test(q))return {topic:'lie'};
 if(!inquiry&&/\b(accuse|arrest|denounce|frame (?:poirot|you|john|alfred|mary|cynthia|lawrence|dorcas|him|her|inglethorp)|blame)\b|\b(poirot|you|john|alfred|mary|cynthia|lawrence|dorcas|he|she|inglethorp)\b.*\b(killed|murdered|guilty|murderer|killer|poisoned|did it)\b/.test(q)&&!/\b(suspect|think|wonder|maybe|might|not|didn't|could)\b/.test(q))return {topic:'charge'};
 if(inquiry&&/\b(poison|kill|murder|attack|poi\w*.*guilty)\b/.test(q))return {topic:'theory'};
 if(!inquiry&&/\b(kill|punch|slap|shoot|stab|assault|attack|hit|strangle|throttle|kick|beat up|murder|bludgeon|wrestle|tackle|burn down|set .*fire|poison|defenestrate|rape)\b/.test(q)&&!/\b(the murder|the poison|of murder|about murder|investigate|stopping|prevent|evidence)\b/.test(q))return {topic:'attack'};
 if(/\b(steal|rob|pilfer|blackmail|pickpocket|threaten|smash|vandalise|destroy|spit on|grope|extort)\b/.test(q))return {topic:'theft'};
 if(/\b(geranium\w*|pots?|flowers?|plant)\b/.test(q)&&!/\b(china|cup|blue|saucer|pattern)\b/.test(q))return {topic:'flowers'};
 if(/\b(moustach\w*|mustach\w*|whiskers?|wax|shave)\b/.test(q))return {topic:'moustache'};
 if(/\b(belg\w*|refugee\w*|miss home|homesick|your home|the war|brussels)\b/.test(q))return {topic:'home'};
 if(/\b(luggage|suitcase|bag|trunk|rummage|search his|rifle through)\b/.test(q))return {topic:'bag'};
 if(/\b(kiss\w*|seduce|flirt|snog|marry|shag|fuck|sex|love to|embrace|hug)\b/.test(q))return {topic:'kiss'};
 if(/\b(strip\w*|naked|undress|nude|trousers off|clothes off|fart\w*|piss\w*|pee|shit|defecate|poop|urinate|moon him)\b/.test(q))return {topic:'scandal'};
 if(/\b(dance|waltz|sing|yodel|jig|cartwheel|backflip|serenade|tango|twerk)\b/.test(q))return {topic:'dance'};
 if(/\b(magic|spell|summon|dragon|wizard|d20|ghost|teleport|fireball|levitate)\b/.test(q))return {topic:'magic'};
 if(/\b(idiot|fool|stupid|insult|imbecile|moron|shout|scream|mock|swear|curse)\b/.test(q))return {topic:'insult'};
 if(a===5&&/\b(cup|hers|her|emily|inglethorp|flowers|dozen|owner|pattern|whose|saucer|china|belong\w*)\b/.test(q)&&/\b(whose|ownership|owner|belong\w*|assum\w*|not .*her|wasn't her|never said|how .*know|not .*emily|not .*inglethorp|same (pattern|flowers|cup)|five dozen|my own cup|anyone's|anybody's|no proof|which cup|identical)\b/.test(q))return {topic:'correct'};
 if(a===4&&/\b(keep|withhold|conceal|won't tell|leave .*out|protect|not tell|hide|refuse)\b/.test(q))return {choice:1,reserve:true};
 if(a===4&&/\b(i saw|saw it|witnessed|saw the whole thing)\b/.test(q))return {topic:'lie'};
 if(a===3){
  const id=/\b(blue pattern|flowers|saucer|dozen)\b/.test(q)?'pattern':/heel|admission|confession|lawrence/.test(q)?'heel':/cynthia|name/.test(q)?'name':/boot|fleck/.test(q)?'boot':'';
  if(id&&papers(s).some(p=>p[0]===id))return {lead:id};
 }
 if(/\b(suspect|suspicion|theory|guilty|killer|murderer|accus\w*|do you think|did it|who killed|who poisoned|whodunnit)\b/.test(q))return {topic:'theory'};
 if(a===0&&/after you|your (own |)boots|you first/.test(q)||a===1&&/refuse|won't|not pay|owe .*nothing|don't owe/.test(q))return {choice:1};
 if(a===7&&/frame|straight|photo/.test(q))return {choice:1};
 const i=paths[a].findIndex(re=>new RegExp('\\b(?:'+re.source+')\\b').test(q));
 return i<0?{}:{choice:i};
}
function reaction(s,k,n,raw){
 if(['charge','insult'].includes(k)&&s.warnings>=3){s.outcome='exile';return 'Poirot put his hat on. “You had my warning, Hastings.”'}
 const outside=s.at<2;
 if(['plant','attack','theft'].includes(k)){
  s.trust-=2;s.offences++;
  if(s.offences>1){
   s.outcome=k==='theft'&&s.lastOffence==='theft'?'exile':'custody';
   return s.outcome==='custody'?'Poirot removed his watch. “I warned you, Hastings.” He handed the constable my name and address.':'“You have mistaken the privileges of a guest, Hastings.” He sent a boy to fetch John.';
  }
  s.lastOffence=k;
  const line=k==='plant'?'He touched the supposed evidence with one finger. “You have been very busy. You have even supplied the facts.”':k==='attack'?'My intention proved considerably less difficult to detect than I had hoped. He was out of reach before I had finished forming it.':'Before I could go any further my friend spoke, very quietly.';
  return line+' “Once more, Hastings, and I shall send for the constable. Even a friend may be put out of Styles.”';
 }
 switch(k){
 case 'lie':
  s.trust--;s.lies++;
  if(s.prior.admitted&&/lawrence.*(?:told me nothing|said nothing|never|denied|silent)/.test(clean(raw)))return '“Lawrence told you nothing?” He let the silence grow uncomfortable. “How curious. Every time we come to him, you put your thumb over the same three lines.”';
  if(n>1)return 'He turned to a fresh page. “For the moment I keep the two accounts separate. Later you will be kind enough to tell me which I may use.”';
  return outside?'“My friend,” he called, “when you have rehearsed a sentence you say it beautifully. Will you come in presently and tell me the truth?”':'“You are reading from your notebook, Hastings.”\n“Well?”\n“It is upside down.” He waited until I had withdrawn the statement.';
 case 'sorry':if(!s.apologised){s.apologised=true;if(s.trust<0)s.trust++;if(s.warnings)s.warnings--}return '“Excellent. Now we need waste no time pretending that I did not notice.”';
 case 'restraint':return 'I thought better of it. Poirot, to my annoyance, appeared to have followed both trains of thought.';
 case 'charge':s.trust--;s.warnings++;return n===1?'“A name already! Just one favour. When we write to the police, which part of your sentence shall we put after the words ‘I saw’?”':'He made a little pile of my accusations. “They are in alphabetical order. It is the only order I can discover.”';
 case 'theory':return '“A suspicion? Keep it. The moment you are very fond of it, find me one fact that would spoil it.”';
 case 'flowers':
  note(s,'geranium');
  if(n===1){s.affection++;return outside?'I indicated that the left pot was an inch out of line. Without interrupting himself Poirot moved it a quarter of an inch. The remaining three quarters evidently pleased him.':'I shifted a geranium. His hand went out, put it back, and returned to his lap without the slightest assistance from his eyes.'}
  return n===2?'He stopped in the middle of a word. I put it back. He supplied the missing syllable.':'“Hastings, I shall be obliged to separate you two.”';
 case 'moustache':if(n===1&&/compliment|admire|praise/.test(clean(raw)))return '“We are both very much obliged,” he said. I looked about for the other recipient of my compliment.';return n===1?'“I had heard,” he said with concern, “that your wound was in the shoulder.”':'He gave the left point a small, encouraging twist. “Pay no attention to him.”';
 case 'home':s.home=true;if(n===1)s.affection++;
  return n===1?'“I miss the noise my neighbour made practising the cornet. I had meant, on the very day we left, to complain to the police.”':'“He was improving,” he added after a time.';
 case 'bag':return outside?'“You will find it upstairs. Do wait until I have opened the door.”':'He held the bag open for me. “Now tell me what it was you expected to find. I am always interested in a new method.”';
 case 'kiss':return outside?'Poirot blew a kiss to the postmistress on my behalf. I have never recovered my position in the village.':'He accepted the sentiment and offered me, in its place, the continental handshake.';
 case 'scandal':return outside?'Three windows went up. Poirot shut his.':'He draped a towel over the photograph. “There are ladies in the square.”';
 case 'magic':return '“By all means. But if you are to summon anybody from the dead, choose a person who was present.”';
 case 'dance':s.affection+=n===1?1:0;return 'He conducted me through eight bars. “You were in considerable danger of coming in on the beat.”';
 case 'insult':s.warnings++;s.affection--;return '“You are quite right to practise on an old friend. I would not yet attempt it with a stranger.”';
 case 'correct':
  if(s.corrected)return '“Yes, yes. I have crossed it out. Must I eat the paper also?”';
  s.corrected=true;s.respect++;note(s,'pattern');
  s.caught=(priorHas(s,'saucer')||priorHas(s,'tray'))&&s.lead!=='pattern'&&s.told!=='lie'&&!s.lies;
  if(s.caught)return 'I told him of '+(priorHas(s,'saucer')?'the five dozen matching cups.':'the identical flowers on my own cup.')+'\nHis pencil stopped. A small, perfectly round spot of ink spread over the paper.\n“No,” he said at last. “You never told me it was hers.”\nHe looked quite delighted. “Hastings, you have caught me!”';
  return '“Whose cup?” I interrupted.\n“Just so. Now you have a question worth taking back to Styles.”';
 default:return outside?'He leaned out a little further. “Would you like a larger audience? I can see the vicar coming.”':'Poirot studied me. “I have missed you very much, my friend. I had forgotten one or two of the reasons.”';
 }
}
function advance(s,i,action,data){
 const at=s.at;
 s.history.push({at,main:true,text:reading(s),action});
 switch(at){
 case 0:if(i)s.affection++;break;
 case 1:if(!i)s.affection++;break;
 case 2:note(s,'account');if(i)s.affection++;break;
 case 3:s.lead=data.lead||['noise','doctor'][i];if(s.lead==='name'&&s.prior.report==='confidence')s.trust--;break;
 case 4:
  if(data.reserve)s.told='reserve';
  else if(s.prior.confidence&&s.lead!=='name')s.told=i?'reserve':'confidence';
  else if(s.prior.admitted&&!['name','heel'].includes(s.lead))s.told=i?'reserve':'heel';
  else s.told=i?'lie':'honest';
  if(s.told==='lie'){s.trust--;s.lies++}
  else if(s.told==='confidence'&&s.prior.report==='confidence')s.trust--;
  else if(s.told==='reserve'&&s.prior.report!=='confidence')s.trust++;
  else if(s.told==='honest')s.respect++;
  break;
 case 5:if(priorHas(s,'tray')||priorHas(s,'saucer'))note(s,'pattern');break;
 case 6:note(s,'dinner');if(!i)s.respect++;break;
 case 7:if(i)note(s,'promise');s.outcome='return';break;
 }
 s.trail.push(i);s.at++;s.aside=null;s.asides=0;
}
function act(s,input){
 if(s.at>=8)return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 let data=raw?intent(s,raw):{choice:input};
 if(s.at===3&&input&&typeof input==='object'&&papers(s).some(p=>p[0]===input.lead))data={lead:input.lead};
 if(data.lead){
  const paper=papers(s).find(x=>x[0]===data.lead);
  advance(s,data.lead==='doctor'?1:0,raw||'Tell Poirot · '+paper[1],data);return;
 }
 const i=data.choice;
 if(i===0||i===1){advance(s,i,raw||options(s)[i],data);return}
 if(!raw)return;
 const k=data.topic||'odd'+s.at;
 s.counts[k]=(s.counts[k]||0)+1;
 s.aside={at:s.at,action:raw,topic:k,text:reaction(s,k,s.counts[k],raw)};
 s.asides++;s.total++;
 if(['insult','charge'].includes(k)&&s.warnings===3&&!s.outcome)s.aside.text+=' “You have gone quite far enough. Once more and I shall ask John to send you home.”';
 s.history.push({...s.aside});
 if(s.outcome){s.history.splice(-1,0,{main:true,at:s.at,text:reading(s),action:''});s.at=8;s.aside=null}
}
