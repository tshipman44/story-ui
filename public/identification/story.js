// Chapter VI • No confession can change who committed the crime.
// The witnesses supply facts. Hastings chooses what the police will hear.
const rooms=[
 ['A good customer','The village chemist','10.24 am',0],
 ['A very civil gentleman','The village chemist','10.26 am',0],
 ['The introduction','The village chemist','10.28 am',0],
 ['Three witnesses','The Abbey Farm road','10.46 am',1],
 ['A place at the table','Abbey Farm','11.02 am',2],
 ['Thursdays','Abbey Farm','11.05 am',2],
 ['The last pea','Abbey Farm','11.09 am',2],
 ['A name and a face','The lodge gates','11.48 am',3],
 ['Scotland Yard','The lodge gates','11.50 am',4]
];
const evidence={
 register:['The register','The entry for six yesterday bears Alfred Inglethorp’s name. Albert Mace says he served the man who wrote it.'],
 bell:['The counter bell','A remarkably penetrating note. Mace said he was fetching a parcel when he heard it.'],
 mirror:['The little mirror','From the dispensary one saw an excellent reflection of the door. A customer at the counter was quite out of it.'],
 churn:['A dented churn','Three pairs of initials scratched into the lid. B. S., N. S. and F. S.'],
 wheel:['The wheel','The red paint came off on my thumb. I noticed a streak of it on the side of the nearest churn.'],
 basket:['Pea pods','A second little heap of pods, very clumsily shelled. Poirot had been helping.'],
 cups:['The china','One of the cups had a crack in it. “It’s his favourite,” she said, and put it out of reach.'],
 stranger:['A first meeting','Mace had never spoken to Alfred before. He recognised the customer by his appearance.'],
 name:['A name exchanged','The customer addressed Mace by name. It was printed on the parcel in the window.'],
 voice:['The voice','Mace could describe the beard and the glasses. He had no idea what Alfred’s voice usually sounded like.'],
 girls:['Three accounts','Bessie, Nell and Flo each remembered Alfred near the farm at six. They can be questioned separately.'],
 alibi:['Six o’clock','Mrs Raikes walked home with Alfred at six yesterday. The shop is two and a half miles away.'],
 love:['In confidence','She loves John. I shall leave the rest of that conversation out of my report.'],
 hat:['A small courtesy','Alfred raised his hat to the girls on the cart. Mrs Raikes thought it odd.'],
 waited:['A very patient gentleman','Alfred waited behind the hedge until the cart came into view. Then he stepped out and raised his hat.'],
 disguise:['An experiment','The beard, the glasses, the clothes. How much of the man himself did Mace know?'],
 trap:['A conjecture','Could a premature trial be precisely what the guilty party wants? A conjecture still requires proof.']
};
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(!knows(s,k))s.clues.push(k)}
function fresh(){
 return {version:1,at:0,trail:[],history:[],clues:['register'],counts:{},aside:null,asides:0,ms:0,total:0,alive:false,
  prior:{},charges:0,kind:0,report:'',risk:'',outcome:''};
}
function inherit(s,v,first){
 s.alive=v.alive;
 s.prior={gate:!!v.prior?.gate,rumour:!!first?.clues?.includes('rumour'),cart:knows(v,'cart'),
  signal:knows(v,'diversion'),record:v.record,post:knows(v,'post')};
 return s;
}
// Keep the question and answer in the same room. A departure completes
// the decision, so the existing eight-part saves and report still line up.
const departures={
 2:{move:'Thank Mace and take the Abbey Farm road.',more:'“What did you hear before you saw him?”',
    cues:['The bell rang again.','Mace glanced at his waiting customer.','We were due at Abbey Farm.']},
 3:{move:'Ride on to Abbey Farm with the girls.',more:'“Flo, what could you see from your side?”',
    cues:['Bessie gathered up the reins.','“Room for two, if you’re coming.”','The cart was about to leave for Abbey Farm.']},
 6:{move:'Say goodbye and walk back to Styles.',more:'“Did he often walk you home?”',
    cues:['She set the bowl by the stove.','Poirot handed me my hat.','It was time to walk back to Styles.']},
 7:{move:'Turn to greet the new arrival.',cues:['The engine stopped.','A door swung open.','Somebody was calling to Poirot.']}
};
function options(s){
 if(s.reply){
  const {move,more}=departures[s.at];
  return more&&!s.reply.extra?[move,more]:[move];
 }
 return [
  ['“How well did you know him?”','“Tell me what he looked like.”'],
  ['“What did he call you?”','“What did he say he wanted it for?”'],
  ['“Would you know his voice again?”','Take down his statement as he gives it.'],
  ['Ask each in turn, out of earshot of the others.','“You saw Mr Inglethorp at six, I believe?”'],
  ['Take the empty chair and help with the peas.',s.prior.record==='confidence'?'“John asked me to keep something to myself.”':'“May I ask you about John?”'],
  ['“What would you like me to tell him?”','“Does his wife know?”'],
  ['Ask what struck her about the walk.','Ask if she’ll give the police her name.'],
  ['“Alfred was at the farm. He couldn’t have bought it.”','“Someone wanted Mace to recognise Alfred.”','“I’d sooner trust the man who sold it.”'],
  ['Read my account','Play this chapter again']
 ][s.at];
}
function reading(s){
 return s.reply?s.reply.text:opening(s);
}
function opening(s){
 const t=s.trail,p=s.prior;
 switch(s.at){
 case 0:return 'Mr Albert Mace had brought the register all the way to Styles. We went back with him because, in his agitation, he had left the shop open.\n'+
  (s.alive?'“Thank God she’s safe. I’ve been thinking what might have happened.”':'“If I’d known about the poor lady, sir, I’d have shut up shop rather than serve him.”')+
  '\nHe put a trembling finger on the entry. Six o’clock yesterday. Strychnine. Alfred Inglethorp.\n“Quite certain it was he?”\n“Oh, absolutely.”';
 case 1:return (t[0]?'“A black beard, sir. Gold spectacles. Ever so well dressed.” I could have supplied the colour of his necktie myself.':
  '“To speak to, sir? I’d never spoken to him before. I’ve only been here a fortnight.”')+
  '\n“But he knew me,” Mace added, brightening considerably.\nPoirot, who had been regarding two bottles with increasing displeasure, interchanged them.';
 case 2:return (t[1]?'“An old dog, sir. He couldn’t bear to see it suffer.” Mace looked relieved to have got as far as the dog.':
  '“Good evening, Mr Mace. Just like that.”\nThere was a parcel in the window addressed in letters an inch high to MR ALBERT MACE.')+
  '\n“Why, I knew you the minute you came in, Captain Hastings.”\nI was rather gratified until I recollected that Poirot had introduced us at the gates.';
 case 3:return 'We set out for Abbey Farm. Halfway up the lane we had to stand aside for a milk cart.'+
  (p.cart?' I counted the girls twice. Alfred had been perfectly right. There were three.':' Three girls peered down at us.')+
  '\n“Are you the gentlemen asking about yesterday?” said the eldest. “Only we’ve got to get this milk in.”';
 case 4:return (t[3]===2?'We found Mrs Raikes in the farmhouse kitchen. ':'The girls set us down at Abbey Farm. ')+(p.gate?'Mrs Raikes gave me the very smile I had seen at the gate.':'Mrs Raikes greeted us as if we had come to tea.')+
  '\n“Alfred Inglethorp? Of course. He walked me home at six yesterday. You’ll have to sit down. I’m taking orders from these peas.”\nThe shop was a good two and a half miles away.';
 case 5:return (t[4]?(p.record==='confidence'?'“Then for goodness’ sake keep it there.” She made room for me at the table.':'“You may. I believe everybody else has.” She pushed the bowl towards me.'):
  '“You’re a good deal better at that than your friend.” Poirot gravely removed a pea from his buttonhole.')+
  '\n'+(p.record==='published'?'“John came this morning. He said he’d have to tell Mary, because you’d written it all down.”':
   p.record==='confidence'?'“John told me about the line you left blank. I liked you for that.”':
   p.record==='suspicion'?'“John says you’ve put his name at the top of a page. That’s a very exposed position, Captain.”':
   '“John comes on Thursdays. There. I’ve saved you the trouble of working your way round to it.”')+
  '\n“It’s a funny thing. On Fridays I can get a whole week’s work done.”';
 case 6:return (knows(s,'love')?
  (t[5]?'“She knows he comes here. I’m going to ask you to tell him not to come on Thursday.”':'“Tell him not to come on Thursday.”')+
  '\nA pea fell wide of the bowl.\n“You see, if I tell him myself, he’ll hear how much I want him to come. I do love him so.”':
  'She picked a bad pea out of my little heap. “I’d sooner you asked John that. He’s had rather a lot of practice answering questions about me.”')+
  '\nShe took up the last pod. “Now, about the other gentleman. What was it you wanted to know?”';
 case 7:return (knows(s,'waited')?'On the walk back I kept seeing Alfred standing very still behind a hedge.':'We walked back to Styles in silence. I had to shorten my stride twice to keep from leaving Poirot behind.')+
  '\nAt the lodge gates Poirot stopped.\n“Mr Mace is an honest man. Mrs Raikes is an honest woman. At six o’clock they put the same gentleman two and a half miles apart.”\nHe put away his watch. “Well, Hastings?”';
 default:return '';
 }
}
function answer(s,i){
 switch(s.at){
 case 2:return (i?
  'Mace read over my account. At “a gentleman resembling Mr Inglethorp” he stopped.\n“If you don’t mind, sir, I’d like it to say I recognised him.”\nI made the alteration. He signed with evident relief.':
  '“Oh, I’d know that voice again, sir.”\n“And was it Mr Inglethorp’s?”\nHe peered at me over his spectacles. For the first time he looked his age.\n“Well, you see, sir, I’d never heard Mr Inglethorp speak.”')+
  '\nA lady at my elbow had been holding out a prescription for some little time.';
 case 3:return (i?
  '“Yes,” said Bessie.\n“Yes,” said Nell, looking at Bessie.\nFlo, who had been attending to the horse, asked what the question was. Nell told her the answer.':
  'I took Bessie a little way up the road. She remembered the gentleman. Nell, in her turn, remembered the hour, for the church had been striking.\n“And you?” I asked the youngest.\n“Both,” said Flo. “I counted six, and he said good evening to me by name.”')+
  '\nBessie moved a churn with her foot. “We’re going up to the farm. You can sit there if you don’t mind the rattling.”';
 case 6:return (i?
  (knows(s,'waited')?'“Of course I’ll tell them about the boot. They’ll think me a very odd witness.”':'“By all means. Mrs Raikes, Abbey Farm. They know the way. Half of them owe us for eggs.”'):
  knows(s,'waited')?'“It was the way he did it. All that trouble to be civil to three girls he generally walks straight past.”':
  '“He took his hat off to the girls.”\n“A very ordinary civility, surely?”\n“Very. Only he’s passed them every day for a month without so much as a nod.”')+
  '\nShe tipped the peas into a saucepan and held out a hand for my empty bowl.';
 case 7:return (s.report==='trap'?'For once Poirot had nothing to say. He took off his hat to me. I shall remember that small courtesy all my life.':
  s.report==='disguise'?(knows(s,'stranger')||knows(s,'voice')||knows(s,'disguise')?'“Good! And how much of Mr Inglethorp can be bought in a shop?”':'“Very possible. But you have neglected to ask Mace how well he knew the gentleman.”'):
  s.report==='alibi'?'“Agreed. We have cleared him of making a purchase. Shall we leave it at that?”':
  '“Then you have put a very heavy burden on a young man’s eyesight.”')+
  '\nA motor drew up behind us. Someone called out in a delighted voice, “Hullo! I know that back!”\nPoirot’s smile vanished.';
 }
}
function followUp(s){
 switch(s.at){
 case 2:note(s,'bell');return '“The bell. I was in the dispensary getting a parcel.”\n“Then you didn’t see him come in?”\n“No, sir. He was leaning on the counter when I came out.”';
 case 3:return (s.reply.choice?'Flo looked at her sisters. “Let me say it myself, Nell.”\n':'')+'“I could see him very well, sir. It was Mrs Raikes I couldn’t see. She was just the other side of him.”\nFor this distinction I was grateful to Flo.';
 case 6:return '“Once,” said Mrs Raikes. “Yesterday.”\nShe put the lid on the saucepan.\n“And how many times have you heard he did, Captain?”';
 }
}
function endTitle(s){return s.outcome==='dismissed'?'The end of my enquiries':'An old acquaintance'}
function ending(s){
 if(s.outcome==='dismissed')return 'At the third accusation Poirot shut my notebook.\n“You have made three charges, Hastings. I asked for one fact.”\nJohn sent my luggage down to the station. I did not go back to Styles.';
 return '“Well, if it isn’t old Poirot!” A man in a bowler hat seized both his hands. Inspector Japp of Scotland Yard.'+
  (s.alive?'\n“An attempt on a lady’s life, I hear.”':'\n“I’ve come about Mrs Inglethorp.”')+
  (s.risk==='imminent'?'\n“The husband, isn’t it? We’ll take him along now.” He had a hand on the gate before Poirot caught his sleeve.\n“Japp. If you are my friend, give me five minutes.”':
   s.risk==='urgent'?'\n“I’ll have a word with the husband. I shouldn’t think we’ll be long.”\nPoirot stepped between him and the gate. “A word with me first, if you please.”':
   '\nJapp read my notes. “I’d best see those girls before I take him in, then.”\nThe moment he was out of earshot Poirot seized my arm. “Quickly, Hastings. We must see Inglethorp before he knows we’ve bought him an hour.”');
}
const pulls=[
 ['He held the page open.','Mace was waiting.','How had he recognised his customer?'],
 ['Mace polished his glasses.','“He knew me, sir.”','What had the customer said?'],
 ['Someone rattled the handle.','A customer was waiting.','One last question, or take his statement.'],
 ['The horse stirred.','“We really must go.”','Together or separately?'],
 ['She pulled out a chair.','“Will you lend a hand?”','I could help, or ask about John.'],
 ['She waited.','She had stopped shelling.','What did she want me to say to John?'],
 ['Only one pod remained.','“About Mr Inglethorp?”','What had she noticed on the road?'],
 ['Poirot waited.','A motor sounded in the lane.','Whose account did I believe?']
];
function nudge(s){
 if(s.at===8)return 0;
 const lag=s.ms/1000-31*s.at;
 return Math.max(Math.min(3,s.asides),s.ms>=260000||s.total>=6&&s.asides?3:lag>70||s.total>=4&&s.asides?2:lag>36?1:0);
}

function consult(s){
 if(s.at===8)return s.report==='trap'?'“Now find me the person who could have been in that shop. And tell nobody what we suspect.”':s.risk==='imminent'?'“I am afraid we have given Japp one very convenient answer. He is a busy man.”':'“Two honest witnesses. One impossible conclusion. We shall have to part with the conclusion.”';
 if(s.charges===2)return '“A third unfounded charge and you leave Styles, my friend. Ask as many questions as you please.”';
 if(s.reply)return ({
  2:'“Which words in your account would Mr Mace be prepared to swear to?”',
  3:s.reply.choice?'“You asked three people. I heard one answer.”':'“Three accounts. Keep them separate, if you please.”',
  6:'“She is an excellent witness, Hastings. You will be careful how much of her business you repeat.”',
  7:'“One moment. I know that voice.”'
 })[s.at];
 if(knows(s,'trap'))return '“I remember your suggestion perfectly. What independent fact would persuade a stranger of it?”';
 return [
  '“He is afraid of losing his position. You may be able to spare him that fear.”',
  '“I have known the King of England by sight for years. He has shown very little sign of knowing me.”',
  '“The bottles? But the labels were facing the wall, Hastings. A most dangerous practice.”',
  '“I count three young ladies. How many answers will you get?”',
  '“You have your answer already. What will you do with the hospitality?”',
  '“A confidence, once given, does not become the property of the detective.”',
  '“You know where he went. Make the walk with her, in imagination.”',
  '“Begin with one thing of which you are quite certain. You have a surprising choice.”'
 ][s.at];
}
const clean=x=>x.toLowerCase().replace(/[’‘]/g,"'").replace(/[“”".!?,]/g,'').trim();
const paths=[
 [/know|knew|met|recognis\w*|recogniz\w*|spoken|before|familiar/,/appearance|look\w*|wear\w*|describe|clothes|glasses|beard/],
 [/call\w*|address\w*|name|introduc\w*|greet\w*/,/dog|reason|why|want\w*|for what|purpose/],
 [/voice|sound|hear|accent|recognis\w*|recogniz\w*/,/statement|write|record|sign/],
 [/separate\w*|each|one by one|individually|apart|alone|one at a time|independent\w*/,/together|all|group|six|6|saw|see|alfred/],
 [/peas?|help|chair|sit|shell\w*|lend/,/john|thursday\w*|cavendish|love|confidence/],
 [/message|tell|say|want|listen|love|comfort|thursday/,/wife|mary|know|married/],
 [/unusual|notice\w*|odd|walk|happen\w*|struck|behav\w*|remember|describe/,/police|name|account|testif\w*|statement/],
 [/farm|alibi|raikes|couldn't|cannot|can't|innocent|two places/,/disguis\w*|impersonat\w*|resembl\w*|lookalike|looked like|fram\w*|someone else|somebody else|pretend\w*|mistaken|impost\w*|double|different man|mistook|deceiv\w*/,/trust mace|believe mace|trust the man|register|bought it/]
];
// A reader may volunteer the solution. Never suggest it in a visible choice.
function scheme(q){
 const second=/\b(double jeopardy|autrefois acquit|twice|second (?:time|trial)|again|re-?tried|re-?trial|re-?prosecut\w*|try him again|immun\w*)\b/.test(q);
 return second&&/\b(alfred|inglethorp|he|him|himself|husband)\b/.test(q)&&
  /\b(want\w*|plan\w*|arrang\w*|deliberate\w*|hop\w*|trying|seeking|intend\w*|so (?:he|they)|aim\w*|trap|avoids?|escape|purpose|engineer\w*)\b/.test(q)&&
  /\b(acquit\w*|trial|tried|try|prosecut\w*|convict\w*|get off|let off|cleared|found innocent|not guilty|walk free|autrefois acquit)\b/.test(q);
}
function departureIntent(s,q){
 if(!departures[s.at]||(!s.reply&&s.at===7))return false;
 if(/^(?:i |let's |we |please )?(?:wrap (?:it )?up(?: (?:the |my )?(?:question(?:s|ing)?|interview|conversation|here))?|move (?:on|along)|let's go|leave|go on|carry on|finish (?:up|the interview|questioning)|say goodbye|goodbye|no (?:more|further) questions|that's all|continue|next)$/.test(q))return true;
 const travel={
  2:/^(?:(?:thank (?:mr |the )?(?:mace|chemist|assistant|him) and )?(?:leave (?:the )?(?:shop|chemists?|chemist's)|(?:take|follow) (?:the )?(?:abbey farm )?road|(?:walk|head|go|set out|move on) (?:up |on )?(?:to|for|towards) (?:the )?(?:lane|road|(?:abbey )?farm|mrs raikes)))$/,
  3:/^(?:(?:accept|take) (?:their |the |a )?(?:lift|ride|offer)|(?:climb|hop|get) (?:up |on |in )?(?:(?:in|on|into|onto) )?(?:the )?cart|(?:ride|go|head|walk|move) (?:on )?(?:with (?:them|the girls)|(?:to|for) (?:the )?(?:abbey )?farm))$/,
  6:/^(?:(?:say goodbye|thank (?:her|mrs raikes)) and )?(?:leave (?:the )?(?:kitchen|farm|abbey farm)|(?:go|head|walk|return|move) (?:back )?(?:to )?(?:styles(?: court)?|the gates|the lodge gates|home)|(?:walk|go|head) back)$/,
  7:/^(?:turn (?:around|round)|(?:greet|meet|approach|go to|turn to|look at) (?:the )?(?:motor|car|arrival|new arrival|inspector|japp|visitor|driver))$/
 };
 return travel[s.at].test(q.replace(/^(?:i |we |let's )/,''));
}
function optionIntent(s,i){
 if(!s.reply)return {choice:i};
 if(i===0)return {leave:true};
 return i===1&&departures[s.at].more&&!s.reply.extra?{follow:true}:{};
}
function intent(s,raw){
 const q=clean(raw),a=s.at,topic=k=>({topic:k});
 if(!q||a>=8)return {};
 const exact=options(s).findIndex(x=>clean(x)===q);
 if(exact>=0)return optionIntent(s,exact);
 if(departureIntent(s,q)&&!raw.trim().endsWith('?'))return {leave:true};
 if(/\b(threat\w*|blackmail|smash|punch|choke|shoot|stab|strangle|slap|kick|attack|assault|spit|hurt you|hit (him|her)|beat up|or else|(?:i'll|i will|i shall|going to) (kill|hurt|poison)|^(kill|murder|hurt|poison) (him|her|you|mace|mrs|poirot))\b/.test(q))return topic('threat');
 if(/\b(fuck\w*|shit\w*|bastard|damn\w*|bloody hell|bitch|arse\w*|cunt|wanker|piss\w*|swear|curse|profan\w*|kiss\w*|touch her|flirt\w*|sex\w*|intimate|snog|proposition|strip\w*|naked|undress\w*|seduc\w*|grope\w*|fondle|rape|sleep with|make love)\b/.test(q))return topic('rebuff');
 if(/\b(forge|plant|fabricate|falsify)\b/.test(q))return topic('forge');
 if(/\b(apologi\w*|retract|sorry|withdraw)\b/.test(q))return topic('sorry');
 if(scheme(q)||(s.aside?.topic==='why'&&scheme(clean(s.aside.action)+' '+q)))return a===7&&!s.reply?{choice:3}:topic('trap');
 if(/\b(double jeopardy|autrefois acquit|wants? to (?:be|get) arrested|wants? (?:us|them) to arrest|trying to get arrested|acquittal|acquitted|tried twice)\b/.test(q))return topic('why');
 const direct=/\b(accus(?:e|ing)|blame|denounce|arrest|declare guilty|charge (?:him|her|alfred|john|mace)|point the finger)\b/.test(q);
 const alleged=/\b(alfred|inglethorp|mace|john|mary|raikes|lawrence|cynthia|howard|evie|evelyn|dorcas|poirot|you|he|she|they|him|her|husband|assistant)\b/.test(q)&&/\b(murderer|killer|guilty|did it|murdered|killed|poisoned|culprit|liar|you lied|responsible|poisoner)\b/.test(q);
 const privateGuess=/\?\s*$/.test(raw)||/^(?:i )?(ask|is|did|do|does|why|could|can|what if|would|who|was|how|wonder)\b|\b(privately|suspect|suspicion|think|hunch|maybe|possibly|perhaps|theory|might|could|don't|didn't|not|refuse|innocent|never|won't)\b/.test(q);
 if(!s.reply&&a===7&&!direct&&/\b(framed|impersonat\w*|disguis\w*|someone else|impost\w*)\b/.test(q))return {choice:1};
 if(direct||alleged){
  if(!privateGuess&&knows(s,'love')&&/\bjohn\b.*\b(affair|seeing|meeting)\b/.test(q)&&!alleged)return topic('confidence');
  return topic(privateGuess?'hunch':'charge');
 }
 if(s.reply&&!s.reply.extra&&(
  a===2&&/\b(?:before you saw|hear first|heard first|hear him come|see him enter)\b/.test(q)||
  a===3&&/\b(?:flo|far side|your side|youngest)\b/.test(q)||
  a===6&&/\b(?:how often|often walk|first time|how many times|usually walk)\b/.test(q)))return {follow:true};
 if(a<3&&/\b(hat|collar|disguis\w*|pretend|dress up|impersonat\w*|false beard|wear his|cover my|turn my back)\b/.test(q))
  return topic(/\b(outside|leave|return|another|other|stranger|swap|exchange|friend|send|without|look away|close your eyes|turn around|back in|re-enter|reenter)\b/.test(q)?'experiment':'hat');
 if(a<3&&/\b(known|know|spoken|met|talked|speak|recognise)\b.*\b(before|previously|well|already|ever)\b/.test(q))return a===0?{choice:0}:topic('stranger');
 if(a===2&&/\b(farm|road|lane)\b/.test(q))return topic('directions');
 if(a===2&&/\b(leave|left|depart)\b/.test(q))return topic('left');
 if(a<3&&/\b(handwriting|letter|signature|compare)\b/.test(q))return topic('writing');
 if(a<3&&/\b(bell|mirror|parcel)\b/.test(q))return topic(q.includes('bell')?'bell':q.includes('mirror')?'mirror':'name');
 if(a>=4&&a<=6){
  if(/\b(wait\w*|delay\w*|linger\w*|stall\w*|hid|hide|held back|timing|time it|pause\w*|stop\w*|seen|ensure\w*|deliberate\w*|on purpose|made sure|attract\w*|attention|show off|tip\w*|rais\w*|salut\w*|lift\w*|doff\w*|hat|witnesses)\b/.test(q)&&
    /\b(cart|girls?|alfred|he|him|inglethorp|milk|witness\w*|hat|road|hedge)\b/.test(q)){
   return topic(knows(s,'hat')||s.prior.cart||s.prior.signal||knows(s,'girls')||/\b(wait\w*|linger\w*|hid|deliberate\w*|on purpose|made sure|timing|seen|attention|pause\w*|delay\w*)\b/.test(q)?'waited':'hatTip');
  }
  if(/\b(missed|fell|dropped|slipped|miss|drop|spilt|spilled)\b/.test(q)&&/\b(pea|bowl)\b/.test(q))return topic('pea');
  if(/\b(evie|miss howard|evelyn|rumour|rumor)\b/.test(q))return topic('rumour');
  if(/\b(six|time|o'clock|how far|distance|confirm|alibi|miles|where)\b/.test(q))return topic('alibi');
  if(a===6&&/\b(john|love|thursday)\b/.test(q))return topic('confidence');
 }
 if(s.reply){
  if(a===2&&/voice|accent/.test(q))return topic('voice');
  if(a===3&&/girls|clock|six|alfred|time|hour|who|when/.test(q))return topic('cart');
  if(a===6&&/police|testify|statement/.test(q))return topic('willing');
  if(/poirot|consult|debrief/.test(q))return topic('consult');
  return {};
 }
 if(a===7&&paths[7][1].test(q))return {choice:1};
 if(/\b(poirot|belgian|consult|debrief)\b/.test(q)&&a!==7)return topic('consult');
 const i=paths[a].findIndex(re=>new RegExp('\\b(?:'+re.source+')\\b').test(q));
 return i<0?{}:{choice:i};
}
function reaction(s,k){
 switch(k){
 case 'directions':return 'Mace pointed out the road to Abbey Farm through the window. “Keep to the left at the fork, sir. Unless you’re going by motor. In that case I shouldn’t go at all.”';
 case 'left':return '“I couldn’t tell you which way he went, sir. I was putting the book away.”';
 case 'voice':note(s,k);return '“I’d know the voice if I heard it again. But I’d never spoken to Mr Inglethorp before, sir.”';
 case 'cart':return s.reply.choice?'“Six, you said, didn’t you?” Bessie looked to me for confirmation.':'“Six,” said Flo. “The last stroke came just as we passed him.”';
 case 'willing':s.willing=true;return '“Send them along, Captain. I’ll tell them just what I told you about the walk.”';
 case 'charge':
  s.charges++;
  if(s.charges===3){s.outcome='dismissed';return 'I made a third charge which I could not substantiate.'}
  return s.charges===2?'Poirot laid a hand on my arm. “That makes two accusations without evidence, Hastings. A third and you leave Styles on the next train.”':'“It is a serious thing to say of anybody,” said Poirot. “Do you wish me to take it down?” I did not.';
 case 'hunch':return 'I pencilled it in the margin with a question mark. There was room for several more.';
 case 'sorry':return 'I apologised. I was forgiven more readily than I deserved.';
 case 'threat':case 'rebuff':return s.at<3?'“I can serve you with a little soap,” said Mace. “Otherwise I think we’ve finished.”':s.at===3?'The horse was the only member of the party that continued to pay me any attention.':s.at<7?'Mrs Raikes set down the bowl. “You can try that sentence again, Captain.” I did. It was considerably shorter.':'“We shall walk the rest of the way in silence,” said Poirot.';
 case 'forge':return 'Poirot took my pencil. “It is a great convenience, to be able to manufacture one’s own facts.”';
 case 'trap':note(s,'trap');
  if(s.at===7){s.report='trap';return 'Poirot looked from me to the motor. “Hastings, I should like you to remember that you thought of that before he arrived.”'}
  return 'I drew Poirot aside and whispered my idea. He listened without moving. “Write that down. Date it. I shall be very pleased, later, to have been beaten by you. Now, the proof.”';
 case 'why':return '“A very interesting phrase,” said Poirot quietly. “Let us have the whole argument. What does he stand to gain?”';
 case 'hat':return 'I turned up my collar and pulled down my hat. “Who am I?”\n“Captain Hastings, sir.”\n“And how did you know?”\n“I watched you do it.”';
 case 'experiment':note(s,'disguise');return 'I went out. A minute later my hat and coat reappeared in the doorway. “Forgotten something, Captain?” Mace called.\nPoirot emerged from my collar. “A good six inches, I fear.”';
 case 'stranger':note(s,k);return '“I’d seen him go by, sir. On the other side of the street. Yesterday was the first time we’d exchanged so much as a good morning.”';
 case 'writing':return s.prior.post?'I remembered the envelope at Styles. I should have liked Dorcas’s opinion. Mace could offer none.':'“I saw him write it, sir. I couldn’t tell you if he usually wrote like that.”';
 case 'bell':case 'mirror':case 'name':note(s,k);return evidence[k][1];
 case 'hatTip':note(s,'hat');return '“He did quite a flourish with his hat when the girls came along. I’d never seen him do that before.”';
 case 'waited':note(s,'waited');return '“Wait? Why, yes. He stopped behind the hedge to do up his boot. When the wheels came round the bend he stepped straight out and took his hat off to the girls.”\n“Had he finished tying it?”\nShe laughed. “Captain, he wears elastic-sided boots.”';
 case 'pea':return s.at===6&&knows(s,'love')?'I picked it up. “There’s a good fellow,” she said. She kept hold of my hand for an instant.':'She handed me the bowl. “Let’s see how many you can get in.”';
 case 'rumour':return s.prior.rumour?'“Miss Howard said that? She might have come and asked me. She knows the way.”':'“If all the people who say they’ve been here had come, I should have had to put on another kettle.”';
 case 'alibi':return '“Six. The church clock struck as we stepped off the road. You can check with the girls.”';
 case 'confidence':return knows(s,'love')?'“I told you. I didn’t tell Scotland Yard.” I closed the notebook.':'“There are some things I should like John to be brave enough to tell you himself.”';
 case 'consult':return consult(s);
 default:return s.asides%2?'I was invited, very civilly, to explain myself. I found I couldn’t.':'There was a short pause. I felt I had better make the next move a more conventional one.';
 }
}
function act(s,input){
 if(s.at>=8)return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=raw?intent(s,raw):optionIntent(s,input);
 const i=d.choice,a=s.at;
 if(d.leave){
  if(s.reply){
   const turn=s.history.find(e=>e.at===a&&e.main);
   turn.action=raw||departures[a].move;
   finishPart(s,s.reply.choice);
  }else if(a!==7){
   s.history.push({at:a,main:true,text:opening(s),action:raw,via:'words'});
   finishPart(s,2); // Left without putting the last question.
  }
  return;
 }
 if(d.follow&&s.reply&&!s.reply.extra){
  const text=followUp(s);
  s.history.push({at:a,dialogue:true,action:raw||departures[a].more,text});
  s.reply.extra=true;s.reply.text=text;s.aside=null;s.asides=0;
  return;
 }
 if(s.reply&&!raw)return;
 if(i===undefined||s.reply){
  if(!raw)return;
  const k=d.topic||'odd'+a;
  s.counts[k]=(s.counts[k]||0)+1;
  s.aside={at:a,topic:k,action:raw,text:reaction(s,k)};
  s.asides++;s.total++;
  if(s.outcome&&!s.reply)s.history.push({main:true,at:a,text:reading(s),action:''});
  s.history.push({...s.aside});
  if(s.outcome){s.at=8;s.aside=null;s.reply=null}
  return;
 }
 if(i!==0&&i!==1&&!(a===7&&(i===2||i===3&&raw)))return;
 const action=raw||options(s)[i];
 s.history.push({main:true,at:a,text:opening(s),action:departures[a]?'':action,via:raw?'words':'tap'});
 if(a===0&&!i)note(s,'stranger');
 if(a===1&&!i)note(s,'name');
 if(a===2&&!i)note(s,'voice');
 if(a===3&&!i)note(s,'girls');
 if(a===4&&!i)s.kind++;
 if(a===5){
  if(!i)s.kind++;
  if(s.kind+(s.prior.record==='confidence'?1:s.prior.record==='published'?-1:0)>=1&&s.charges<2)note(s,'love');
 }
 if(a===6&&!i&&!knows(s,'waited'))note(s,'hat');
 if(a===7){
  if(i===3)note(s,'trap');
  s.report=knows(s,'trap')&&i!==2?'trap':['alibi','disguise','mace'][i];
  // The police need independent testimony, even if Hastings knows the book.
  const doubts=['stranger','voice','disguise'].some(k=>knows(s,k));
  const corroborated=knows(s,'girls');
  const willing=s.willing||s.trail[6]===1||knows(s,'waited');
  const weight=Number(doubts)+Number(corroborated)+Number(willing)-Number(i===2);
  s.risk=weight>=3?'delayed':weight>=2?'urgent':'imminent';
 }
 if(departures[a]){
  const text=answer(s,i);
  s.reply={choice:i,text};
  s.history.push({at:a,dialogue:true,action,text});
  s.aside=null;s.asides=0;
  return;
 }
 finishPart(s,i);
}
function finishPart(s,i){
 if(s.at===3)note(s,'alibi');
 if(s.at===7)s.outcome='complete';
 s.reply=null;
 s.trail.push(i);s.at++;s.aside=null;s.asides=0;
}
