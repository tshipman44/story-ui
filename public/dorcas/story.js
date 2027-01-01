// Chapter X. Each trip is a deliberate departure. Questions and inspections stay put.
const rooms=[
 ['A naval engagement','Leastways Cottage','3.10 pm'],
 ['A useful woman','The morning room','3.45 pm'],
 ['Ring for Dorcas','The servants’ hall','3.52 pm'],
 ['An exhibition','The croquet lawn','3.55 pm'],
 ['An opening','The French windows','4.00 pm'],
 ['Two tickets','The French windows','4.05 pm'],
 ['Three photographs','Leastways Cottage','5.15 pm'],
 ['The homeward walk','The steps of Styles','5.40 pm'],
 ['Mr Cavendish','Styles Court','5.41 pm']
];
const evidence={
 coast:['The Essex coast','From a rise above Styles one can see the approaches to the harbour. The doctor was fond of walking there after dark.'],
 fleet:['Three men-of-war','Under one of the ships was a very small dab of marmalade. Poirot had evidently fought the action at breakfast.'],
 spy:['Dr Bauerstein','Espionage. He could watch our ships from the coast. I had supplied the connection with Styles myself.'],
 parcel:['The wrapper','A wrapper from Parkson’s, the theatrical costumiers, addressed to Lawrence Cavendish. Evie found it on top of John’s wardrobe.'],
 box:['A hatbox','Evie had been sensible enough to take a chair. Even so she had upset a box containing two hats and a quantity of lavender.'],
 access:['Deliveries','Parcels for an absent member of the household are put on the hall table. Anyone coming in can pick one up.'],
 hall:['The hall table','All the way from the front door to the stairs there is nothing to prevent a caller seeing the post.'],
 dining:['The dining room','An empty place at dinner has always seemed to me a much more personal thing than an empty chair.'],
 piano:['On the piano','The corner of Mary’s music still bore the doctor’s coffee ring.'],
 silver:['The pantry','From here one can see the whole row of bells in the servants’ hall.'],
 mary:['Mary’s account','Mary said she heard the crash from her bedroom.'],
 sleep:['Cynthia’s account','On the night of the alarm, Mary had to shake Cynthia awake.'],
 experiment:['The experiment','At the baize door I heard nothing when the table fell.'],
 clock:['The alarm clock','Set for half-past four. Mary was due at the dairy at five.'],
 baize:['The baize door','Even the keyhole has its own little flap.'],
 door:['The communicating door','It bolts on Emily’s side.'],
 thread:['In the bolt','A scrap of green material caught in the bolt.'],
 confidence:['My word to Mary','She told me in confidence that she was in Emily’s room.'],
 love:['Lawrence’s confidence','He loves Cynthia. I promised to keep it to myself.'],
 found:['The seventh cup','I took the cup from the brass vase and brought it to Poirot.'],
 sugar:['Sugar','Six specimens contained sugar. Cynthia never takes it in her coffee.'],
 join:['A silver sleeve','The middle wire has been joined. The short length of new wire is still bright.'],
 emilyBell:['Emily’s bell','An excellent ring. Poirot made me enter the date of my experiment.'],
 drawingBell:['The drawing room bell','A very small bell for a room of that size.'],
 diningBell:['The dining room bell','Dorcas says John rings twice if he wants the cloth taken away.'],
 repair:['The repair','Emily’s wire failed on Monday. It was mended on Tuesday morning.'],
 vigil:['Dorcas’s vigil','She moved a chair outside Emily’s room when the bell failed. She told nobody where she spent the night.'],
 away:['The room next door','Cynthia was staying with friends on Monday night.'],
 monday:['A day too late','I think the attempt was meant for Monday night. The bell was out of order and the adjoining bed empty.'],
 roses:['The roses','One green stem, cut this morning. I knew that particular rose. It grew beneath John’s study window.'],
 passage:['Going away','Mary means to leave Styles. She has made no arrangement for John to accompany her.'],
 train:['The first train','Mary knew the first train to town. She also knew at precisely what hour John would come home.'],
 thumb:['The first photograph','Lawrence’s thumb, very considerably enlarged.'],
 finger:['The second photograph','Cynthia’s print, supplied for comparison.'],
 bottle:['The third photograph','A bottle from the hospital dispensary. The print on the glass matches Lawrence’s.'],
 poisons:['Three sources','Emily’s tonic. The sale at the chemist’s. The dispensary bottle. All three contained strychnine.'],
 limit:['A distinction','The mark puts the bottle in Lawrence’s hand. It tells us neither when he held it nor what he took.'],
 check:['A request to Japp','I asked Japp to establish who took delivery of the parcel before relying on the address.'],
 release:['Alfred’s release','Japp checked the milk round and released Alfred before proceeding against anyone else.'],
 john:['The second arrest','John Cavendish has been arrested.']
};
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(!knows(s,k))s.clues.push(k)}
function fresh(){
 return {version:1,at:0,clues:['mary','sleep','experiment'],history:[],trail:[],ms:0,aside:null,asides:0,total:0,charges:0,waiting:'',outcome:'',alive:false,arrest:'delay',rings:0};
}
function inherit(s,ix,viii,ii){
 for(const k of ['alive','arrest','released','delivered','confessed'])s[k]=ix[k];
 s.predicted=ix.clues.includes('theory');
 for(const k of ['found','sugar','thread','confidence','baize','clock','door','love'])if(ix.clues.includes(k))note(s,k);
 s.indiscreet=!!(viii?.published||viii?.disclosed||ix.toldJohn);
 s.quiet=!!(ii?.quiet&&ii.trust>0);
 return s;
}
const locationX=s=>rooms[s.at][1];
const held=s=>s.arrest==='arrest'&&!s.released;
const bells=['drawingBell','emilyBell','diningBell'];
function options(s){
 switch(s.at){
 case 0:return !s.waiting?['“But what could he learn from a walk?”','Ask Poirot whether Mary was involved.']:
 ['Return to Styles with Poirot.',...(s.waiting==='walk'?['Ask what the doctor wanted with Mary.']:[])];
 case 1:return !s.waiting?['Ask Evie where she found the paper.','Ask who takes in Lawrence’s parcels.']:
 ['Follow Evie down to the servants’ hall.',...(!knows(s,'access')?['Who could have taken the parcel?']:[])];
 case 2:return s.waiting==='mended'?['Follow Poirot out to the lawn.',...(!knows(s,'vigil')?['Ask where Dorcas slept that night.']:[])]:
 knows(s,'emilyBell')?[knows(s,'join')?'Ask Dorcas when the wire was mended.':'Ask Dorcas why that wire shines.','“Has it always rung as well as that?”']:['Try Mrs Inglethorp’s bell.',...(s.waiting==='which'?[]:['Ask Dorcas which bell is which.'])];
 case 3:return ['Join Mary at the French windows.','Go over to Mary and ask what she makes of it.'];
 case 4:return ['“Where would you go if you could?”','Ask whether she is leaving on account of the doctor.'];
 case 5:return !s.waiting?['“Have you told John?”','Offer to arrange her journey.',...(knows(s,'roses')?['Ask who picked the fresh rose.']:[])]:
 ['Take my leave and call on Poirot at the cottage.',...(!s.cold&&s.waiting==='talk'?['“What time shall I order the car?”']:[])];
 case 6:return !s.waiting?['Compare the bottle with Lawrence’s print.','Ask why Poirot wanted Cynthia’s print.']:
 s.waiting==='prints'?['“It proves only that he touched it.”','Ask how many sources of strychnine that makes.',...(s.confessed?['Tell Poirot what Lawrence said about Cynthia.']:[])]:
 ['Walk back to Styles with Mary and Poirot.',...(!knows(s,'check')?['Telephone Japp about the parcel before we go.']:[])];
 case 7:return ['“You mean Mr Lawrence?”','Let Dorcas tell Mary herself.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function jappCall(s){
 if(s.releasedHere)return (s.delivered?'“I had your letter, Captain.':'“Never did get your letter, Captain.')+' Took me half the afternoon to run those three milk girls to earth. Flo knew the fellow by his voice. I let Inglethorp go at four.”';
 return s.released?'“You did me a good turn with that girl Flo. Her evidence still stands.”':'“The milk girls have settled Inglethorp’s alibi.”';
}
function reading(s){
 const w=s.waiting;
 switch(s.at){
 case 0:
 if(w==='mary')return '“The doctor could report our ships’ movements to Germany. A gentleman walking alone at night attracts the attention of the police. Give him a pretty companion and he attracts the attention of the ladies of the village. Which would you prefer?”\n“I see. And Mrs Cavendish?”\n“I think she too preferred the ladies to talk.”';
 if(w==='walk')return '“Count the ships at anchor this evening. Count them again at dawn. The difference, Hastings, is at sea.”\n“And a German submarine would find the information useful!”\n“Quite. You and I should call it good work if one of our fellows did it.”';
 return 'At Leastways Cottage Poirot had three little battleships drawn up in a line along the Essex coast.'+(knows(s,'found')?' I handed him my parcel. He put the cup well out of range.':'')+
 (s.predicted?'\n“Espionage, Hastings. You saw it before I did. My compliments.”':'\n“Dr Bauerstein has been arrested for espionage, my friend.”\n“Espionage!”')+
 '\n“Four miles from here our ships put out into the North Sea. We are at war with Germany, Hastings. The doctor walks those cliffs every night.”';
 case 1:
 if(w==='access')return '“Anyone could have taken it upstairs. There’s no sentry over the post.”\nEvie held the door open for us.';
 if(w)return (s.accessFirst?'“Lawrence was away. His things lay on the hall table for anybody to carry up.”\n':'')+'“Addressed to Lawrence, you see. And where do you suppose I found it? On top of John’s wardrobe.”'+
 '\nPoirot brushed a cobweb from her hair. “One more kindness, mademoiselle. Who mends the bells?”\n“Ask Dorcas. Come along. I want my chair back.”';
 return 'We were hardly inside Styles when Evie Howard bore down upon us with a crumpled sheet of brown paper.\n“There you are, Monsieur Poirot. Next time you want anything off the top of a wardrobe, send a taller woman.”\nHe took it as reverently as though she had brought him the Crown jewels.';
 case 2:
 if(w==='mended'&&s.askedVigil)return '“I sat outside her door. Three nights running, until my back was fit to break. Well, sir, she wouldn’t have had me there if she’d known.”\nFrom the garden came a most un-Poirot-like whoop.';
 if(w==='mended')return '“Monday it went wrong, sir. A mouse, the man said. He put it right on Tuesday morning.”\n'+(knows(s,'vigil')?'“So I took a chair up and sat outside her door. You’ll keep that to yourself, sir?”\n':'')+'Poirot shook Dorcas warmly by both hands. He made for the garden at a most extraordinary pace.';
 if(w==='which')return '“Drawing room on the left, dining room on the right. The middle one is the mistress’s. If you’ll pull the wire, sir, I’ll see to the bell.”';
 if(knows(s,'emilyBell'))return 'Emily’s bell gave an excellent ring.\n“You see, Poirot, there is nothing the matter with it.”\n“Put that down, my friend. And be very particular to put down to-day’s date.”\nDorcas looked from one to the other of us.';
 return 'Dorcas descended with some dignity from a chair beneath a row of brass bells. Evie bore it off in triumph.\n“Would you be so good,” said Poirot to me, “as to try the wire from Mrs Inglethorp’s room?”';
 case 3:return 'For the first time in our acquaintance I saw Hercule Poirot dance.\nHe kicked up his heels, bowed to the roller and, catching sight of Mary Cavendish at the window, adjusted his tie.\n“Does he often do that?” she called.';
 case 4:return (s.trail[3]?'“I think,” said Mary, “that I should like to do it myself.”':'“Only when the bells are in order,” I explained.')+
 '\nShe pushed the window wider. “When I was a girl my father would come in at breakfast and say, ‘Pack, Mary. We sail on Thursday.’ I never once asked where.”\nShe looked out across the lawn.\n“I am going away, Captain Hastings. John is staying here.”';
 case 5:
 if(w==='train')return '“The seven-ten will do very well. John comes home at a quarter past six.”\n“But the train is in the morning!”\n“Yes,” said Mary. “I was thinking of the evening.”\nShe turned the vase a little.';
 if(w)return s.response;
 if(s.trail[4])return '“The doctor! How very convenient for everybody if it were the doctor.”\nShe pulled a dead rose from the vase. “I told John before we married that I liked him very much. He said that was quite enough.”';
 if(s.indiscreet)return '“Somewhere a walk with a friend is still a walk by the time the news reaches the breakfast table.”\nShe took a rose out of the vase. “You needn’t trouble to put that down.”';
 return '“I don’t know. Isn’t it delicious?”\nShe touched a rose with the tip of her finger.\n'+(knows(s,'confidence')?'“You kept your word about that morning. I shall trust you once more.”\n':'')+'“John asked me to marry him three times. I gave him three different reasons for saying no. The fourth time he asked me what the real one was. I married him to save myself the trouble of finding out.”';
 case 6:
 if(w==='call')return (s.distinguished?'“Precisely. An excellent distinction.”\n':'')+(s.betrayed?'“Lawrence told you that in confidence, I suppose?” I wished I had held my tongue.':'“The tonic, the sale at the chemist’s, and now the dispensary. We have altogether too much strychnine.”')+
 '\nThe telephone rang. It was Japp.\n'+jappCall(s)+'\n“Now we’ve found a phial marked ‘Strychnine’ in a chap’s room at Styles. I’m going up to see him.”\nAt the gate Mary was waiting to walk home with us.';
 if(w==='checked')return '“Quite right, Captain. I’ll have the postman in before I swear who took that parcel upstairs. But I’ve the phial to account for too.”\nJapp rang off. Mary called up from the gate that we should be caught in the rain.';
 if(w==='prints')return (s.comparison?'“For comparison. She works at the dispensary. One would expect to find her marks there.”\n':'')+'“Lawrence’s thumb,” I said. “On that bottle. What was in it?”\n“Hydrochloride of strychnine.”\n“But he was only alone in the dispensary for a moment!”\n“How long does it take you to pick up a bottle?”';
 return (knows(s,'found')?'At the cottage my blue cup had acquired a place of honour on the mantelpiece.':'On my way out Lawrence stopped me. “Tell Poirot I found his cup. In the brass vase. He’ll have it by tea.”\nAt the cottage I delivered the message.')+
 (knows(s,'sugar')?' “And which of you noticed the sugar?” asked Poirot. “I did,” I said, with some satisfaction.':'')+
 '\nPoirot slid three photographs across the table. “Lawrence. Mademoiselle Cynthia. And a bottle from the hospital dispensary. Whose mark is on the glass?”';
 case 7:return 'The wind had got up. Mary walked very fast and spoke of small matters without a pause all the way to Styles.\nDorcas came running down the steps, twisting her apron.\n“Mrs Cavendish! Oh, ma’am, they’ve taken him away!”\n“Who?”\n“They’ve arrested Mr Cavendish!”';
 default:return ending(s);
 }
}
function endTitle(s){return s.outcome==='dismissed'?'The next train':'Mr Cavendish'}
function ending(s){
 if(s.outcome==='dismissed')return 'My third accusation was received in silence. By the time I got upstairs my bags were packed.';
 return (s.trail[7]?'Dorcas went straight to Mary. “It’s Mr John, ma’am.”':'“No, sir. Not Mr Lawrence. Mr John.”')+
 '\n“For the '+(s.alive?'attempted murder':'murder')+' of his stepmother.”\nMary gave one little cry. I caught her as she fell.\nOver her bowed head I saw Poirot’s face.\nThere was a look of quiet triumph in his eyes.';
}
function nudge(s){return s.at===8?0:Math.min(3,Math.max(s.asides,s.ms>=260000?3:s.ms>=195000?2:0))}
function promptX(s,n){return n===3?options(s)[0]:['Poirot had a finger on the map.','Evie wanted her chair.','Dorcas waited by the bells.','Mary beckoned.','Mary waited.','The light was going.','The wind had risen.','Dorcas could scarcely speak.'][s.at]}


function intent(s,raw){
 const q=raw.trim().toLowerCase().replace(/’/g,"'"),a=s.at,w=s.waiting;
 const topic=topic=>({topic}),pick=choice=>({choice});
 const i=options(s).findIndex(t=>t.toLowerCase().replace(/’/g,"'")===q);
 if(i>=0)return pick(i);
 if(/\b(fuck\w*|shit|bastard|bloody hell|threaten|punch|stab|slap|kick|kiss|fondle|grope|naked|sex\w*|undress|shag|strangle|assault|shoot|strip|blackmail)\b/.test(q)||/^(i |i'll )?kill /.test(q))return topic('rebuff');
 if(/\b(accuse|denounce|murderer|guilty|poisoned|did it|arrest|murdered|killed|killer|culprit)\b/.test(q)&&/\b(him|her|she|he|you|john|mary|evie|evelyn|howard|lawrence|cynthia|japp|poirot|alfred|dorcas|inglethorp|bauerstein|doctor|cavendish|raikes)\b/.test(q)&&!/\b(monday|night before|was arrested|was murdered|been arrested|arrest of|why|what|how)\b/.test(q))
  return topic(/\?|\b(private\w*|notebook|suspect|perhaps|ask|wonder|think|might|could|would|did|whether|if|not|don't|didn't|never|avoid|prevent)\b/.test(q)?'hunch':'charge');
 if(/\b(monday|night before|day before|day earlier|night earlier|wrong night|24 hours|too late)\b/.test(q)&&/\b(aim\w*|due|inten\w*|plan\w*|meant|supposed|expect\w*|attempt\w*|kill\w*|attack|die\w*|death|murder\w*|poison\w*|should have|a day late|wrong night|target\w*)\b/.test(q))return topic('monday');
 if(/cynthia|murdoch|next door|empty bed|who (else )?was (away|out|there)|who could (hear|help)|alone in the wing/.test(q)&&/monday|that night|away|staying|where|next door|room|alone|out|friends|bed|hear|absent|sleep/.test(q))return topic('away');
 if(/dance|waltz|sing |somersault|jig|cartwheel|leap|pirouette/.test(q))return topic('jig');
 if(/espionage|spy|spying|spies|submarine|navy|german|warship|coast|sea |harbour/.test(q))return a===0&&!w?pick(0):topic('spy');
 const move=/^(?:i |please |i'll )?(?:leave|go|return|move along|move on|walk|follow|head|join|go on|continue|next|wrap up|finish|goodbye|take my leave|back to|rejoin|let's go|thank )\b/.test(q);
 if(a===0&&!move&&/mary|wife|mrs cavendish/.test(q))return w==='mary'?topic('doctor'):pick(1);
 if(a===1&&!move&&/who|deliver|receive|access|pick|took|carry|carried/.test(q)&&/parcel|paper|took|deliver|carry|post|access|wrapper|receive/.test(q))return w&&knows(s,'access')?topic('access'):pick(1);
 if(a===1&&!move&&/paper|wardrobe|package|parcel|found|where|label|parkson/.test(q))return w?topic('parcel'):pick(0);
 if(a===2){
  if(/sleep|slept|sat|chair|vigil|outside|watch|where.*dorcas/.test(q))return w==='mended'&&!knows(s,'vigil')?pick(1):topic('vigil');
  if(/mouse|cut|inspect|examine|silver|splice|join/.test(q))return topic('join');
  if(/why.*(wire|shine)|wire.*bright/.test(q)&&knows(s,'emilyBell')&&w!=='mended')return pick(0);
  if(/monday|tuesday|repair|broken|mend|always|wrong|fail|when.*(bell|wire)/.test(q))return w==='mended'?topic('repair'):knows(s,'emilyBell')?pick(0):topic('join');
  if(/which bell|whose bell/.test(q)&&w!=='which'&&!knows(s,'emilyBell'))return pick(1);
  if(!move&&/ring|pull|bell|wire|try|test/.test(q))return topic(/drawing/.test(q)?'drawingBell':/dining/.test(q)?'diningBell':'emilyBell');
 }
 if(a===4||a===5){
  if(a===5&&w&&move&&/poirot|leave|cottage/.test(q))return pick(0);
  if(/love|in love|care for|feel about|happy|affection|real reason|fourth time|why.*marry/.test(q))return topic('heart');
  if(/roses?|vase|flowers?/.test(q))return a===5&&!w&&knows(s,'roses')?pick(2):topic('roses');
  if(/bauerstein|doctor/.test(q))return a===4?pick(1):topic('doctor');
  if(!move&&/john|husband|tell him|where|freedom|going|travel|tickets?|train|order.*car|journey|help|drive|luggage|want to go/.test(q)){
   if(a===4)return pick(0);
   if(!w)return pick(/john|husband|tell him/.test(q)?0:1);
   return options(s).length>1?pick(1):topic('heart');
  }
 }
 if(a===6){
  if(/japp|telephone|postman|parcel/.test(q))return w==='call'&&!knows(s,'check')?pick(1):topic('access');
  if(!w&&/mark|print|photo|bottle|lawrence|cynthia|glass|compare/.test(q))return pick(/cynthia/.test(q)?1:0);
  if(w==='prints'&&s.confessed&&/tell|betray|reveal/.test(q)&&/loves?|confidence/.test(q))return pick(2);
  if(/strychnine|three|source|tonic|chemist/.test(q))return w==='prints'?pick(1):topic(w?'poisons':'bottle');
  if(/touch|held|prove|proof|finger|mark|innocent|opportunity/.test(q))return w==='prints'?pick(0):topic('limit');
 }
 if(a===7&&/lawrence|john|which|who|dorcas|tell mary/.test(q))return pick(/lawrence/.test(q)?0:1);
 if(/alfred|arrest.*inglethorp/.test(q))return topic('alfred');
 if(/cup|sugar|coffee/.test(q))return topic('cup');
 if(a===2&&move&&s.waiting==='mended')return pick(0);
 if(a===0&&w&&!move&&/doctor|walk|bauerstein/.test(q))return topic('spy');
 if(move||a===0&&!w&&/walk|doctor|learn|why/.test(q))return pick(0);
 return {};
}
function reply(s,k){
 switch(k){
 case 'charge':
  s.charges++;return s.charges===2?'“Two accusations without a scrap of evidence, Captain. A third and you leave Styles on the next train.”':'I was asked for my evidence. The silence which followed was entirely my own.';
 case 'hunch':return 'I put it in my notebook, with a very decided question mark.';
 case 'rebuff':if(s.at===4||s.at===5)s.maryRude=true;return ['Poirot removed the ships to a place of safety.','Evie handed me the broom. “Make yourself useful instead.”','“I shall ring for somebody rather larger, sir.”','Poirot stopped in mid-bow.','Mary stepped back and closed one of the windows between us.','“You may order the car, Captain Hastings. For yourself.”','Poirot quietly put away the photographs.','Dorcas brushed straight past me.'][s.at];
 case 'jig':return s.at===3?'I attempted the same figure. My right foot went through the hoop. The gardener had to come.':'I executed a little step I had learnt in France. I was rather sorry that I had remembered it.';
 case 'heart':return s.cold||s.indiscreet?'“I have no desire to discuss my husband with you.”':'“You do ask the most extraordinary questions.”\nShe turned John’s rose round so that it faced into the room.';
 case 'doctor':return s.at===0?'“The doctor, mon ami, needed an excuse to walk. Madame needed an excuse to be seen.”':'“I have had quite enough of Dr Bauerstein. Haven’t you?”';
 case 'spy':return 'A man on the cliff with a watch might serve his country quite as well as a man in uniform. It was his choice of country that I objected to.';
 case 'cup':return knows(s,'sugar')?'“Six with sugar,” I reminded myself. “And Cynthia takes none.”':knows(s,'found')?'The seventh cup was safely in Poirot’s hands.':'There was still the question of the seventh cup.';
 case 'alfred':return held(s)?'Japp still had Alfred. Until he had satisfied himself about the milk girls he would keep him.':'The police had let Alfred go his way. I wished I knew which way it was.';
 case 'away':
  if(s.at<2||s.at>6)return 'I made a note to ask at Styles.';
  note(s,'away');return s.at===2?'“Miss Cynthia? Away with friends on Monday night, sir. The bed wasn’t turned down.”':'I remembered Cynthia saying she had stayed with friends on Monday. There had been nobody in the room next door.';
 case 'monday':
  if(!knows(s,'repair'))return 'It was an attractive idea. I should have liked a little evidence as to the date.';
  if(!knows(s,'away'))return 'The wire was certainly out of order on Monday. But the very next pillow was scarcely six feet from Emily’s. I found myself wondering about that pillow.';
  note(s,'monday');return 'I put the two things together. An empty room on one side. A useless bell on the other. By Tuesday evening she had a neighbour again and the bell was mended.\n“Good Lord,” I said. “It was Monday night they meant her to die!”';
 case 'drawingBell':case 'diningBell':case 'emilyBell':
  note(s,k);s.rings++;
  return (s.rings>3?'“If you are proposing to play a tune, sir, I should be obliged if you would give me my afternoon out.”\n':'')+(k==='emilyBell'?'The middle bell rang out clearly. A bright join in its wire caught my eye.':k==='drawingBell'?'A high, impatient tinkle. “That generally means tea, sir.”':'Two low notes. Dorcas took a step towards the dining room in spite of herself.');
 case 'vigil':note(s,k);return '“That chair was outside the mistress’s door. I took it up there myself. Well, sir, how was I to hear her otherwise?”';
 default:
  if(evidence[k]){note(s,k);return evidence[k][1]}
  return ['Poirot moved a battleship half an inch. “Your move, I believe.”','“You’ll want a ladder for that,” said Evie.','“Is that to go down in the book too, sir?”','I had, for once, been outdone by Poirot in the matter of making an exhibition of myself.','Mary looked at me. “Do you often say just what comes into your head?”','“I wonder that you have never married, Captain Hastings.”','Poirot turned a photograph face down. “Shall we attend to one mystery at a time?”','Dorcas could attend to nobody but Mary.'][s.at];
 }
}
function act(s,input){
 if(s.at===8)return;
 const a=s.at,raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=raw?intent(s,raw):{choice:input},i=d.choice,action=raw||options(s)[i];
 if(i===undefined){
  const topic=d.topic||'interrupt';
  if(topic==='monday'&&knows(s,'repair')&&/cynthia|empty (room|bed)|nobody next door/i.test(raw)&&/away|out|absent|empty|gone|nobody|friends/i.test(raw))note(s,'away');
  if(topic==='emilyBell'&&!knows(s,'emilyBell')){
   return act(s,0);
  }
  s.aside={at:a,action,topic,text:reply(s,topic)};if(!bells.includes(topic))s.asides++;s.total++;
  if(s.charges>=3){
   if(!s.waiting)s.history.push({at:a,main:true,text:reading(s),action:''});
   s.outcome='dismissed';s.at=8;s.waiting='';s.aside=null;
  }
  s.history.push(s.aside?{...s.aside}:{at:a,action,topic,text:'That made three.'});return;
 }
 if(!Number.isInteger(i)||!options(s)[i])return;
 if(!s.waiting)s.history.push({at:a,main:true,text:reading(s),action:''});
 s.asides=0;s.aside=null;
 function stay(step){s.waiting=step;s.history.push({at:a,dialogue:true,action,text:reading(s)})}
 if(a===0&&!s.waiting){note(s,'spy');return stay(i?'mary':'walk')}
 if(a===0&&i)return stay('mary');
 if(a===1&&(!s.waiting||i)){
  if(!s.waiting)s.accessFirst=!!i;
  note(s,'parcel');if(i)note(s,'access');return stay(s.waiting?'access':'paper');
 }
 if(a===2){
  if(!knows(s,'emilyBell')){
   if(!i){s.rings++;note(s,'emilyBell')}
   return stay(i?'which':'tested');
  }
  if(s.waiting!=='mended'||i){
   s.askedVigil=s.waiting==='mended';note(s,'repair');if(s.quiet||s.waiting==='mended')note(s,'vigil');
   return stay('mended');
  }
 }
 if(a===4)note(s,'passage');
 if(a===5&&(!s.waiting||i)){
  if(s.waiting){note(s,'train');return stay('train')}
  s.cold=!!(s.maryRude||s.indiscreet||s.trail[4]);
  s.response=s.cold?'“You are very kind. I have made my arrangements.”\nShe opened the window still wider. I could hardly have had a plainer invitation to go.':
   [ '“I told him at breakfast. He said, ‘You’ll want the small trunk. The lock on the other one sticks.’”\nShe gave a very good imitation of John.\n“He spent all the morning mending it.”',
    '“You can book me a seat, if you like. I have twice gone to the station to do it.”\n“And twice changed your mind?”\n“Twice asked for two.”',
    '“John. He thinks I change them every day. Every morning he brings me another and every morning I have to find room for it.”'][i];
  return stay('talk');
 }
 if(a===6){
  if(!s.waiting){s.comparison=!!i;note(s,'thumb');note(s,'finger');note(s,'bottle');return stay('prints')}
  if(s.waiting==='prints'){
   s.betrayed=i===2;s.distinguished=!i;note(s,'poisons');if(!i)note(s,'limit');
   if(held(s)){s.released=s.releasedHere=true;note(s,'release')}
   return stay('call');
  }
  if(i){note(s,'check');return stay('checked')}
 }
 if(a===7){s.outcome='complete';s.johnArrested=true;note(s,'john')}
 s.history.find(e=>e.at===a&&e.main).action=action;
 s.waiting='';s.trail.push(i);s.at++;
}

