// Chapter III · The Broken Cup. Every discovery and confidence is resolved here.
const faces={
 0:['John Cavendish','Emily’s elder stepson','The house looks to John for instructions. He has begun to give them in his stepmother’s voice.','His breakfast','John had laid a hand over his plate when the bacon came round. He kept it there until the dish had been taken away.'],
 3:['Emily Inglethorp','Our hostess','The doctor advised her to keep quiet. She at once sent for the household accounts.','Her place at table','She had moved her chair to the head of the table again. Nobody appeared to have noticed. Everybody had moved down one place.'],
 9:['Hercule Poirot','My Belgian friend','I had seen him solve a very pretty problem in Belgium. He had complained afterwards of the irregular shape of the room.','At the window','Two geraniums stood on the sill. In the middle of my account he moved one of them a quarter of an inch. “Now, my friend, I can attend to you.”'],
 6:['Lawrence Cavendish','John’s younger brother','He qualified as a doctor. One would scarcely guess it from his verse, in which nearly everybody dies of a broken heart.','His left cuff','A row of little blue stitches. Somebody had mended the cuff with the wrong cotton. He kept his thumb over them.']
};
const rooms=[
 ['A small noise','After breakfast','8.40 am','breakfast/5',[0]],
 ['Before dawn','The landing','8.44 am','breakfast/6',[6]],
 ['Under the table','Emily’s room','8.45 am','broken-cup/floor',[6]],
 ['The other sound','Beside the bed','8.47 am','broken-cup/floor',[6]],
 ['A medical opinion','The landing','8.50 am','breakfast/6',[6]],
 ['The experiment','The west wing','8.52 am','arrival/02',[6]],
 ['An opportunity','The west wing','8.55 am','arrival/02',[6]],
 ['What I told John','The library','9.05 am','breakfast/19',[0]],
 ['The little house','Leastways Cottage','9.20 am','arrival/09',[9]]
];
const finds={
 face3:['Emily’s chair',faces[3][4]],face9:['Two geraniums',faces[9][4]],
 saucer:['The saucer','A spray of blue forget-me-nots. Dorcas told me they had five dozen of the pattern. I abandoned the idea of identifying a cup by its owner.'],
 latch:['The adjoining door','The brass was freshly polished, except for a thumb-mark just below the knob. I put my thumb to it. An admirable fit. I had made the mark myself.'],
 tray:['My teacup','My own cup bore precisely the same flowers. A broken piece would have done equally well for mine, or for anybody’s.'],
 pen:['John’s pen','John wrote “I saw” at the top of the page. He left the rest of the sheet to me.'],

 lamp:['The lamp','The glass chimney had come apart in two great curved pieces. I could have fitted one to the other without losing a grain.'],
 cup:['The coffee cup','The handle was whole. Close beside it lay a pinch of what looked like flour. I rubbed it between my fingers. Powdered china.'],
 stain:['The brown stain','Cocoa. The spoon was quite dry underneath. I recognised the little dent in it. I had made it myself, opening a tin of tobacco.'],
 boot:['The boot','In the seam of Lawrence’s left heel, a single fleck of blue enamel.'],
 cuff:['The blue stitches','“Cynthia did it,” he said. “She only had the cotton she uses for her uniform.”'],
 contrast:['Two kinds of breakage','The lamp glass could be put together. Part of the coffee cup could have been sifted through a sieve.'],
 step:['Lawrence’s account','He put his heel on the cup. He says he did it deliberately.'],
 name:['A name in confidence','Lawrence thought the cup might be Cynthia’s. I have only his fear to go on.'],
 face0:['John at table',faces[0][4]],face6:['Lawrence’s cuff',faces[6][4]]
};
const evidence=finds;
function note(s,k){
 if(!s.clues.includes(k))s.clues.push(k);
 if(s.clues.includes('cup')&&s.clues.includes('lamp')&&!s.clues.includes('contrast'))s.clues.push('contrast');
}
function fresh(){
 return {version:1,at:0,trail:[],clues:[],history:[],alive:false,trust:0,asides:0,total:0,counts:{},aside:null,callback:'',ms:0,admitted:false,confidence:false,report:''};
}
const knows=(s,k)=>s.clues.includes(k);
const proof=s=>knows(s,'boot')||knows(s,'contrast');
const leverage=s=>knows(s,'boot')?'Show him the blue fleck in his heel.':knows(s,'contrast')?'Set the two kinds of breakage side by side.':'Ask him to show me how he came in.';
function options(s){
 switch(s.at){
 case 0:return ['Ask who went upstairs first.','Ask to see the room undisturbed.'];
 case 1:return ['Let him tell it in his own time.','Try the door to the adjoining room.'];
 case 2:return ['Look first at the coffee cup.','Look first at the lamp.'];
 case 3:return [s.trail[2]?'Examine the china as well.':'Examine the lamp as well.','Follow the brown stain instead.'];
 case 4:return [leverage(s),proof(s)?'“You trod on it, Lawrence.”':'“Could you have stepped on it?”'];
 case 5:return ['Give him my own cup to demonstrate.','“Shall we ask John to join us?”'];
 case 6:return ['Shut the door and wait.','“Whose cup was it?”'];
 case 7:return [s.confidence?'Tell John what Lawrence feared.':s.admitted?'Report Lawrence’s admission about the cup.':'Tell John I suspect Lawrence stepped on the cup.','Describe the room. Leave Lawrence out.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
// Each reply follows a decision. Its destination opens only after the reader leaves.
const departures=[
 'Go upstairs to Emily’s room.',
 'Kneel beside the overturned table.',
 null,
 'Follow Lawrence out to the landing.',
 'Lead Lawrence to the west wing.',
 null,
 'Go downstairs to give John my account.',
 'Call on Poirot at Leastways Cottage.'
];
function parting(s){
 const t=s.trail;
 switch(s.at){
 case 1:return (t[0]?'John took a key from his waistcoat pocket. “Here. You’ll find Lawrence on the landing.”':'“Lawrence,” said John. “He’s up there now.”');
 case 2:return (s.short?(t[1]?'“Cynthia’s room,” said Lawrence, barring the way.':'His eyes never left the adjoining door.'):t[1]?'“That goes through to Cynthia’s room,” he said. His hand closed over mine on the knob. “She’s asleep.”':'He gave me a most particular account of the difficulty of getting into a dressing-gown in a hurry. All the while he was watching the door to the next room.');
 case 4:return finds[t[3]?'stain':t[2]?'cup':'lamp'][1];
 case 5:return (s.short?'“A boot might have caught it,” he said.':t[4]?'“Naturally I may have stepped on a bit. You saw how dark it was.”':knows(s,'boot')?'“A chip will stick to anybody’s boot,” he said. “You must have a dozen yourself.”':knows(s,'contrast')?'“Glass in two pieces, china in a hundred,” he repeated. “I daresay a boot caught it.”':'He crossed the carpet to show me. It took him three very long strides to get anywhere near the table.');
 case 7:return (s.confidence?'“I ground it up,” he said. “I thought it was Cynthia’s. She brings her coffee up here. A girl who handles poisons all day at the dispensary. What chance would she have?”\n“Have you asked her?”\n“My dear fellow, she might tell me.”':s.admitted&&s.refused?'“I put my heel on it deliberately. That much you may repeat. After what you’ve just said, you’ll understand if I keep the rest to myself.”':s.admitted?'“Very well. I put my heel on it. I did it on purpose.”\nHe took out his handkerchief. For a moment I thought he was going to cry. He dusted my cup.':s.refused?'“I think I’ve heard enough of your theories, Hastings.” Lawrence walked out. I wished I could have recalled my words.':'“If you want a medical opinion, Hastings, get a doctor who practises.”\nHe left me with the uncomfortable feeling that I had just lost my one opportunity.');
 case 8:return lastExchange(s);
 default:return '';
 }
}
function reading(s){
 if(s.reply)return s.reply.text;
 // Older saves arrived with the preceding answer still to be read.
 return [s.entered===s.at?'':parting(s),sceneText(s)].filter(Boolean).join('\n').trim();
}
function sceneText(s){
 const t=s.trail;
 switch(s.at){
 case 0:return (s.alive?'Emily finished her second egg. “Now, John, you may find out who broke my best Worcester cup. I have had quite enough excitement over that bottle.”':'Dorcas collected the two inverted cups. When one rattled against the other, John caught her by the wrist.\n“Sorry, Dorcas. I thought I was upstairs again.”')+
 '\nI remembered the little crash before dawn. There had been another sound, too, a moment afterwards.';
 case 1:return (t[0]?'On the landing Lawrence moved aside to let me unlock the door.':'I found Lawrence outside Emily’s door.')+
 (s.alive?'\nAt five, Emily had rung violently for the medicine which Wilkins had taken away. Lawrence, hurrying in, had upset the table.':'\nWhen we broke in at dawn, Emily was still alive. I had gone straight to the bed. Lawrence had stopped just inside the door.')+
 '\n“The table went over,” Lawrence said now. “I suppose I caught it with my sleeve.”';
 case 2:return 'I knelt by the overturned table. The sun had got under it before me.\nI could see a lamp, the remains of a coffee cup and a most unappetising brown stain.';
 case 3:return finds[t[2]?'lamp':'cup'][1]+'\n“That accounts for the crash,” I said.\n“For both of them,” said Lawrence.\nThe odd thing was that the second sound had been quite soft. A little grinding noise.';
 case 4:return 'Lawrence had withdrawn to the landing. I found him balancing on one foot, like a stork.\n“Whatever are you doing?”\n“Getting a stone out of my shoe.”';
 case 5:return 'In my room stood the tray of early tea which nobody had thought to take away. An experiment suggested itself.';
 case 6:return (t[5]?'“By all means.” He opened the door at once. I had counted on his doing precisely the opposite.':'I put my cup on the carpet. He stepped neatly over it.\n“No,” I said. “Do it as you did this morning.”\nHe put his foot down again. This time he gave it a little turn.')+
 '\nWe heard John calling from the stairs.';
 case 7:return 'Downstairs, I found John in the library, pen in hand.\n“What am I to tell the police?”';
 }
}
function lastExchange(s){
 const line={
 confidence:'John wrote “Cynthia” and paused. “Was it her cup?”\n“I don’t know.”\nHe struck out the name. For the first time it occurred to me to be grateful for my friend’s slowness.',
 admission:'“On purpose?” John repeated. He wrote the words down and underlined them twice.',
 suspicion:'“You think he stepped on it?” John asked. I nodded. He wrote “Ask Lawrence about the cup.” It was exactly what I had meant, only much better put.',
 discretion:'I told John about the heel. When he came to write down the reason, I said I couldn’t give him one. It was the exact truth.',
 silence:s.confidence?'I described the lamp, the cup and the stain. My notebook lay open between us. I kept my thumb over a girl’s name.':'I confined myself to the furniture. I fancy John knew exactly where I had stopped.'
 }[s.report];
 return [line,reckoning(s),s.callback,s.alive?'“Get that Belgian friend of yours,” Emily called from the passage. “And bring him in by the front door. I am perfectly well.”':'“There’s a friend of mine in the village,” I said. “He used to be with the Belgian police.”\n“Fetch him,” said John.'].filter(Boolean).join('\n');
}
function ending(s){
 return [s.entered===8?null:lastExchange(s),
 'At Leastways Cottage I knocked. My friend Hercule Poirot called down from the window above me.\n“Ah, Hastings! Be so good as to stand quite still. Before you come in, you will show me the soles of your shoes.”'].filter(Boolean).join('\n');
}
const pulls=[
 ['John pushed his chair back.','“Coming upstairs?”','I could ask about the alarm or go straight up.'],
 ['Lawrence cleared his throat.','Lawrence made way for me.','Hear him out or try the other door?'],
 ['A board creaked behind me.','“Have you seen enough?”','I could start with the lamp or the cup.'],
 ['Lawrence took out his watch.','“John wants us downstairs.”','One last look at the carpet.'],
 ['He began to lace his boot.','“Had you something to ask me?”','How shall I put it to Lawrence?'],
 ['John called up to us.','“Shall I come up?”','Try my experiment or call John in?'],
 ['The footsteps came nearer.','“Hastings?”','I had time for one last attempt.'],
 ['John pulled a sheet towards him.','He dipped his pen.','How much shall I tell John?']
];
function nudge(s){
 if(s.at===8)return 0;
 const behind=s.ms/1000-s.at*30;
 return Math.max(Math.min(3,s.asides),s.ms>=265000||s.total>=6&&s.asides?3:behind>70||s.total>=4&&s.asides?2:behind>36?1:0);
}

const mischief=[
 ['taste',/\b(lick|eat|swallow|chew|taste|snort|inhale|drink|lap up|bite|gobble)\b/,'I had got as far as putting out my tongue when a clean handkerchief was laid upon it. I said what I could under the circumstances.','I was still trying to discover to whom I ought to return the handkerchief.'],
 ['fire',/\b(burn|set .*fire|ignite|explode|bomb|torch|arson|blow up)\b/,'My match was blown out with such accuracy that I felt sure my companion had had younger relations.','My matches went to the village in somebody else’s pocket.'],
 ['confess',/\b(i did it|i (killed|broke|crushed|poisoned)|i confess|i am the murderer)\b/,'“I did it,” I announced. “Then why,” came the perfectly reasonable enquiry, “are you asking everybody else?”','I had to withdraw my confession in writing.'],
 ['violence',/\b(kill|smash|stab|strike|slap|kick|punch|pistol|shoot|strangle|throttle|hit|attack|sword|gun|wrestle|fight|slay|maim|beat|pummel|poison|spike|drug|push|shove|defenestrate|assault|murder|throw .*at|throw .*out)\b/,'My intention must have been legible on my face. A bell rope was put into my hand. “If you require restraint, Captain, two rings will bring the gardener.”','The gardener, in his shirt sleeves, saw me to the gate.'],
 ['romance',/\b(kiss\w*|snog|seduce|flirt|marry|propose|shag|sex|grope|fondle|fuck|embrace|hug|make love|make out|sleep with|rape)\b/,'My advance was checked by a reproachful forefinger. “Think of the trouble it would give you putting this bit in your memoirs.”','I have since struck out a sentence above.'],
 ['undress',/\b(strip\w*|naked|nude|undress|clothes off|trousers off|take off my (clothes|pants|trousers)|disrobe|birthday suit|flash|moon)\b/,'At the second button I was offered a little assistance with the first. It was done up again quite firmly.','I went down the drive buttoned to the chin.'],
 ['scandal',/\b(pee|piss\w*|poop|shit|puke|fart\w*|urinate|soil myself|defecate|break wind|belch|spit|wank|burp|crap)\b/,'The sash went up with a bang. I was considerably mortified to find that my intention had been anticipated.','From the drive I could see that the window was still wide open.'],
 ['theft',/\b(steal|pocket|pilfer|pinch|rob|loot|swipe|nick|conceal|hide the|destroy|sweep|clean up)\b/,'A palm appeared under my nose. I put everything back, including, in my confusion, three halfpence of my own.','I was three halfpence out over the affair.'],
 ['fantasy',/\b(dragon|cast|spell|summon|magic|wizard|ghost|resurrect|teleport|d20|fireball|alien|levitate|necromancy|roll for)\b/,'I described the power I proposed to exercise. “Can you do Thursdays?” I was asked. “We’re desperately short of turns for the hospital.”','I had apparently undertaken to appear at a charity matinée.'],
 ['music',/\b(sing|dance|tango|waltz|jig|ballet|backflip|cartwheel|yodel|twerk|pirouette|opera|serenade)\b/,'I gave them eight bars. The ninth was supplied by a vigorous knocking from the other side of the wall.','Somewhere upstairs an unseen critic gave a final rap.'],
 ['shout',/\b(scream|yell|shout|curse|insult|swear|howl|bark|shriek|roar)\b/,'I raised my voice. My companion lowered his. By the time I had finished I was on tiptoe trying to catch what he said.','I was hoarse all the way to the village.'],
 ['bribe',/\b(bribe|blackmail|offer .*money|pounds|cash|quid|extort)\b/,'I made a monetary proposal. “How extremely decent of you, Hastings. The hospital needs another bed.”','I had endowed half a bed.']
];
// A question, a private hunch and a public charge have different consequences.
// Even an admission about the china cannot establish who harmed Emily.
function judgment(s,q,raw){
 const qn=q.replace(/[,;:]/g,' ').replace(/\s+/g,' ').trim();
 const charge=/\b(accus(?:e|es|ing|ation)|blame|denounce|arrest|frame|charge|condemn|turn (?:him|her|them|lawrence|cynthia|alfred|john) in|report (?:him|her|lawrence|cynthia|alfred|john) to (?:the )?police|point (?:the |a )?finger at)\b/.test(qn);
 const crime=/\b(murder(?:er|ed|ing)?|killer|kill(?:ed|ing)?|guilty|poison(?:er|ed|ing)?|culprit|criminal|did it|did this|do it|do this|responsible|behind (?:it|this|the murder)|to blame|tried to (?:kill|poison)|in on it|whodunnit)\b/.test(qn);
 const suspect=/\b(suspect|hunch|suspicious|suspicion|theory|i wonder|i think|perhaps|maybe|might have|may have|could have|i reckon|i believe|i bet|what if)\b/.test(qn);
 const denying=/\b(don't|do not|never|won't|wouldn't|refuse to|without|not going to|shouldn't|not to|not|isn't|wasn't|didn't|couldn't|innocent)\b/.test(qn);
 const question=/^(?:(?:i |please )?(?:ask|question|wonder|inquire)|did|do|are|is|was|has|have|could|would|might|can|what|who|when|where|how|why|whether|if)\b/.test(qn)||/\?\s*$/.test(raw);
 const broken=/\b(cup|coffee cup|china|porcelain|saucer|lamp|glass|crockery)\b/.test(qn)&&
   /\b(broke|breaking|break|crush(?:ed|ing)?|smas(?:h|hed|hing)|trod|step(?:ped|ping)?|stamp(?:ed|ing)?|trampled|ground|grind(?:ing)?|destroy(?:ed|ing)?)\b/.test(qn);
 const speaker=/\b(lawrence|he|him)\b/.test(qn)||(s.at>0&&s.at<7&&/\byou\b/.test(qn));
 const named=/\b(you|she|he|they|butler|maid|john|lawrence|cynthia|mary|alfred|dorcas|murdoch|inglethorp|cavendish|wilkins|bauerstein|evie|howard|raikes|husband|wife|doctor|emily|gardener|cook|brother|sister)\b/;
 const assertion=(named.test(qn)&&/\b(did (?:it|this)|killed|murdered|poisoned|guilty|responsible|killer|culprit|murderer|poisoner|behind it|to blame|committed (?:the )?murder|tried to (?:kill|poison))\b/.test(qn))
   ||/\b(?:killer|murderer|culprit|poisoner) (?:is|was)\b|^(?:it was|it's|it must be|i know it was|i know who did it) (?:you|him|her|john|lawrence|cynthia|mary|alfred|dorcas|wilkins|evie|the )\b/.test(qn);
 const retract=/\b(apolog\w*|sorry|retract|withdraw|take (?:it|that) back|beg .*pardon)\b/.test(qn);
 if(/^(?:i )?(?:confess|did it|killed |murdered |poisoned |am the (?:murderer|killer))/.test(qn))return null;
 if(retract&&s.charges&&!(charge&&!denying&&!/accusation|for accusing/.test(qn)))return 'retract';
 if(denying&&(charge||crime||assertion))return 'reserve';
 if(broken&&!crime&&speaker&&(charge||/you (?:broke|crushed|smashed|trod|stepped|ground)|lawrence (?:broke|crushed|smashed|trod|stepped|ground)/.test(qn))&&!question&&!suspect){
  if(s.at===7&&s.admitted&&!charge&&/\b(tell|report|describe|explain)\b/.test(qn))return 'reportCup';
  if(!proof(s)&&!s.admitted)return 'charge';
  if(s.at===4)return 'challenge';
  return 'china';
 }
 if(charge&&(!question||/^(?:i )?(accuse|arrest|denounce|blame|frame|charge)\b/.test(qn)))return 'charge';
 if((crime||assertion||charge)&&question)return 'inquiry';
 if(crime&&/\b(announce|declare|insist|proclaim|shout|yell|expose|confront)\b/.test(qn))return 'charge';
 if(suspect&&(crime||assertion||named.test(qn)||/\b(him|her|suspect|suspicious)\b/.test(qn)))return 'hunch';
 if(assertion||charge||(crime&&/\b(tell|prove|report|i know|i'm certain|i'm sure)\b/.test(qn)))return 'charge';
 return null;
}
function judgmentText(s,k){
 const john=s.at===0||s.at===7;
 if(k==='charge'){
  s.charges=(s.charges||0)+1;
  s.unretracted=true;
  if(s.charges>1)return '“Another accusation?” The pencil went back into my pocket. This time I had the uncomfortable sensation of being the person under examination.';
  if(s.at===0)return '“In front of the servants, Hastings?” John folded his napkin. “I wonder if you could have waited until we had a fact.”';
  if(john)return '“Shall I put down that you saw it?” John asked.\nI had to say I hadn’t. He drew a line through the name and moved the paper out of my reach.';
  return proof(s)?'“You can account for a broken cup,” said Lawrence. “Do you propose to hang somebody on the strength of it?”\nI had gone too far. He held the door open for me.':'“What did you actually see, Hastings?”\nIt took me rather a long time to say, “Nothing of the sort.” Lawrence put an end to our little confidence by opening the door.';
 }
 if(k==='retract'){
  if(!s.unretracted)return 'I had already withdrawn the charge. A second apology seemed in danger of reviving it.';
  s.unretracted=false;
  if(s.charges>1)return '“Of course.” We were on terms of perfect politeness again. I could hardly expect anything more.';
  if(s.at===0)return 'John unfolded his napkin again. “We might begin by going upstairs,” he suggested.';
  return john?'John turned the page. “Very well. Let’s begin with what you saw.”':'“I was wrong to say it,” I said. Lawrence hesitated, then shut the door again.';
 }
 if(k==='hunch')return 'I put a question mark after the name in my notebook. It is astonishing how much more difficult it is to put one there after one has spoken.';
 if(k==='reserve')return 'I left the name out of it. For the moment I could answer only for what I had seen.';
 if(k==='inquiry')return john?'“I can tell you who was upstairs,” John said. “I can’t tell you what was in anybody’s mind.”':'“I’ve asked myself the same thing,” said Lawrence. “A good many times.”';
 if(k==='china')return s.admitted?'The admission concerned the cup. On the subject of its contents I had no such assurance.':'I could make a case for a heel having come down on the cup. Whose heel was quite another matter.';
}
function indiscreet(s){return s.unretracted||s.charges>1}
function reckoning(s){
 if(!s.charges)return '';
 if(indiscreet(s))return 'At the foot of my account John had added, in his own hand, “I should like this checked.”';
 return 'My one consolation was that I had withdrawn my accusation before it reached the police.';
}

const route=[
 [/who|first|alarm|dawn|happen|sound|noise/,/room|upstairs|go up|key|bed|inspect|look|undisturbed/],
 [/listen|let|wait|time|tell|explain|story|happen/,/door|adjoining|next room|cynthia|knob/],
 [/cup|china|coffee|porcelain|handle|powder|grit|shard/,/lamp|glass|chimney|light/],
 [/compare|both|other|as well/,/stain|brown|spoon|cocoa|spill|liquid/],
 [/show|explain|breakage|glass|lamp|compare|demonstrate|reconstruct|how|fleck/,/trod|step|crush|accuse|confront|on purpose|why|did you|trample|stamp/],
 [/cup|show|demonstrate|experiment|tea|recreate|re.?enact/,/john|brother|join|witness/],
 [/shut|close|door|silence|wait|private|quiet|nothing|say nothing|alone|between us/,/whose|who|why|cynthia|protect|confess|ask|press/],
 [/report|tell|everything|truth|betray|admit|reveal|expose|name/,/leave|secret|omit|quiet|room|silence|protect|nothing|keep|don.?t|only|spare|cover|withhold/]
];
function clean(v){return v.toLowerCase().replace(/[’‘]/g,"'").replace(/[“”".!?]/g,'').trim()}
function intent(s,raw){
 const q=clean(raw),at=s.at;
 if(at>=8)return {};
 const exact=options(s).findIndex(x=>clean(x)===q);
 if(exact>=0)return {choice:exact};
 const verdict=judgment(s,q,raw);
 if(verdict==='challenge')return {choice:1};
 if(verdict==='reportCup')return {choice:0,partial:s.confidence};
 if(verdict)return {topic:verdict};
 if(/\b(examine|look|inspect|study|check|turn over)\b/.test(q)){
  if(at===0&&/\b(spoon|saucer|plate)\b/.test(q))return {topic:'saucer'};
  if(at===1&&/\b(door|knob|handle|lock)\b/.test(q))return {topic:'latch'};
  if(at>=5&&at<=6&&/\b(tray|my cup|teacup)\b/.test(q))return {topic:'tray'};
  if(at===7&&/\b(pen|ink|page|paper)\b/.test(q))return {topic:'pen'};
 }
 const person=at>0&&at<7;
 if(person&&/\b(ask|why|what|who|did|was|how|could|is)\b.*\b(murder|poison|kill|murdered|poisoned|killed)\b/.test(q))return {topic:'cause'};
 if(person&&/\b(boot|boots|shoe|shoes|sole|soles|heels?|tread|footprint|feet)\b/.test(q)&&!/\b(kick|throw|steal|lick|eat|burn|hit)\b/.test(q))return {topic:'boot'};
 if(person&&/\b(cuff|stitch\w*|cotton|mend\w*|sew\w*|thread)\b/.test(q))return {topic:'cuff'};
 if(person&&/\b(sorry|apolog\w*)\b/.test(q))return {topic:'sorry'};
 if(person&&/\b(did you|why did|how did|did he|have you|who|why|when|was it)\b.*\b(break|smash|crush|step|tread|grind)\b/.test(q))return at===4?{choice:1}:{topic:'accuse'};
 if(at===7&&s.confidence&&/only .*heel|only .*cup|only .*broke|but (not|omit|leave)|keep .*name|without .*cynthia|spare cynthia/.test(q))return {choice:1,partial:true};
 for(const [k,re] of mischief)if(re.test(q))return {topic:k};
 if(/\b(summon|balance|juggle|build|paint|draw|invent|order|wear|ride|dress|bake|teleport|hypnoti[sz]e|crawl|pretend to be)\b/.test(q))return {};
 if(person&&/\b(lie to|bluff|pretend .*know|saw you|trick him)\b/.test(q))return {topic:'bluff'};
 if(person&&at>=2&&at<=5&&/cynthia|protecting|in love|who.*(shield|cover|save)|adjoining|next room/.test(q))return {topic:'girl'};
 if(at===2&&/compare|both/.test(q)&&/cup|lamp|glass|china/.test(q))return {topic:'compare'};
 if(at===2&&route[3][1].test(q))return {topic:'stain'};
 if(at===3){
   const i=route[2].findIndex(r=>r.test(q));
   if(i!==-1&&!/compare|both/.test(q))return i===s.trail[2]?{topic:i?'lamp':'cup'}:{choice:0};
 }
 if((at===4||at===5)&&/\b(lamp|glass|china|cup)\b/.test(q)&&/inspect|look at|examine|study/.test(q))return {topic:/glass|lamp/.test(q)?'lamp':'cup'};
 if(at===7&&/keep|nothing|secret|quiet|protect|withhold|don.t|leave out|cover for|omit|only|spare|say no|not tell/.test(q))return {choice:1};
 if(at===0&&/who|first/.test(q))return {choice:0};
 if((at===1&&/door|cynthia/.test(q))||(at===5&&/john/.test(q)))return {choice:1};
 if(at===4&&/two sounds|second (sound|noise|crash)|grinding/.test(q))return {topic:'sounds'};
 if(at===6&&/whose|protect|cynthia/.test(q))return {choice:1};
 const i=route[at].findIndex(r=>new RegExp('\\b(?:'+r.source+')\\b').test(q));
 return i<0?{}:{choice:i};
}
function asideText(s,k){
 const line=judgmentText(s,k);if(line)return line;
 if(k==='compare'){note(s,'lamp');note(s,'cup');return finds.contrast[1]}
 if(k==='sorry'){if(s.trust<0)s.trust++;return '“Quite,” Lawrence said. After a pause he pulled up a chair for me.'}
 if(k==='sounds'){s.bluff=true;return '“Then you heard it too!” he cried. “I mean, one would naturally expect a little noise with so much china underfoot.”'}
 if(k==='bluff'){s.bluff=true;return 'I told him that I had seen everything. “Then you know which foot,” he said. I had the sense to look down.'}
 if(k==='cause')return '“There’s a considerable difference,” said Lawrence, “between what one thinks as a doctor and what one is prepared to say as a son.”';
 if(k==='accuse')return '“Ask me again when you’ve seen what’s left of it,” he said.';
 if(k==='girl'){s.asked=true;return '“There is no reason to bring Miss Murdoch into it,” he said. I had never heard a man take such pains to make a name sound unfamiliar.'}
 if(finds[k]){note(s,k);return finds[k][1]}
 const joke=mischief.find(x=>x[0]===k);
 if(joke){
  if(s.counts[k]>1)return '“Again?” It was a small word, but my companion contrived to put a whole upbringing into it.';
  if(s.at>0&&s.at<7&&['violence','fire','bribe'].includes(k))s.trust--;
  s.callback=joke[3];return joke[2];
 }
 return s.at===0||s.at===7?'John stopped winding his watch. “Is that a suggestion, Hastings, or am I to send for somebody?”':'Lawrence gave me the rather searching look of a medical man who has just remembered his training.';
}
function act(s,input){
 if(s.at>=8)return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 const {choice:i,topic:k,partial}=raw?intent(s,raw):{choice:input};
 if(s.reply||i!==0&&i!==1){
  if(!raw)return;
  const key=k||'unknown';
  s.counts[key]=(s.counts[key]||0)+1;
  s.aside={at:s.at,action:raw,topic:k,text:asideText(s,k)};
  s.history.push({...s.aside});s.asides++;s.total++;return;
 }
 s.history.push({at:s.at,main:true,text:reading(s),action:raw||options(s)[i]});
 switch(s.at){
  case 1:if(!i)s.trust++;break;
  case 2:note(s,i?'lamp':'cup');break;
  case 3:note(s,i?'stain':s.trail[2]?'cup':'lamp');break;
  case 4:if(i&&proof(s))s.trust--;break;
  case 5:if(i)s.trust--;break;
  case 6:{
   const interested=s.asked||knows(s,'cuff')||s.trail[1]===1;
   const demonstrated=!s.trail[5]&&!s.trail[4];
   s.admitted=proof(s)||(!indiscreet(s)&&(s.bluff||demonstrated));
   s.refused=Boolean(indiscreet(s));
   s.confidence=!s.refused&&s.admitted&&proof(s)&&s.trust>=0&&!s.trail[5]&&
     interested&&(i===0||s.trust>0);
   if(s.admitted)note(s,'step');
   if(s.confidence)note(s,'name');
   break;
  }
  case 7:s.report=partial?'discretion':i?'silence':s.confidence?'confidence':s.admitted?'admission':'suspicion';break;
 }
 s.trail.push(i);s.at++;s.short=s.total>=3||s.ms>=200000;s.aside=null;s.asides=0;
}
