// Chapter XI. Notes given to counsel and Hastings's private theory are separate.
const rooms=[
 ['An engagement','The Old Bailey','9.55 am'],['The Crown','Court No. 1','10.15 am'],
 ['In the drawer','Japp’s exhibits','11.20 am'],['A question for Japp','Court No. 1','11.30 am'],
 ['The other brother','The witness box','2.10 pm'],['The prisoner','The dock','3.45 pm'],
 ['Patience','Kensington','6.20 pm'],['For my eyes only','Kensington','6.25 pm'],
 ['The empty chair','Kensington','Midnight']
];
const evidence={
 packet:['The parcel','A beard ordered in Lawrence’s name. The wrapper was found on top of John’s wardrobe.'],
 check:['My call to Japp','At my request the postman was questioned. He delivered the packet at Styles. He never saw who took it upstairs.'],
 love:['My word to Lawrence','Lawrence told me he loves Cynthia. He had been afraid to ask her about the coffee.'],
 thumb:['The dispensary','Lawrence had handled a bottle there. His print tells us nothing of what he took.'],
 monday:['My earlier deduction','The attempt was meant for Monday, when Cynthia was away and the bell out of order.'],
 alibi:['The milk round','Flo recognised Alfred by his voice. His alibi at six is good.'],
 cup:['The seventh cup','I found the missing cup in the brass vase in the hall.'],
 sugar:['The six specimens','All contained sugar. Cynthia never takes it.'],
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
 confidence:['Mary’s confidence','She trusted me with her presence in Emily’s room.'],
 wool:['The combinations','Thick winter woollies. The search was made in the hottest week of July.'],
 socks:['Grey stockings','The heels were turned inwards. Dorcas folded mine in exactly the same fashion.'],
 phial:['Blue glass','Mace identified the phial as the one sold to the man with the black beard.'],
 specs:['A pair of pince-nez','Plain glass in gold rims. A disguise for a man with excellent sight.'],
 gloves:['Kid gloves','She had worn through the left thumb, precisely where she turned her wedding ring.'],
 letter:['The brief','A month’s worth of counsel’s letters, each answered in Mary’s own hand.'],
 case:['Mrs Inglethorp’s evidence','She remembers the taste of her cocoa. The sleeping draught has left her with very little else.'],
 drawer:['An unlocked drawer','Japp could open it without a key. So could anyone in the house.'],
 planted:['Under cross-examination','John might not have opened that drawer for months. The phial could have been planted.'],
 post:['Under cross-examination','No witness could put the parcel into John’s hands.'],
 pig:['A likeness','Sir Ernest has drawn a pig in a wig on the back of my note. It bears a remarkable resemblance to Sir Ernest.'],
 cuff:['A familiar stitch','Lawrence turned a corner of his handkerchief over a little cross of blue cotton. He was looking up at the public gallery.'],
 rescue:['The end of a question','Sir Ernest let Lawrence go. My note did him some good.'],
 trust:['A confidence spent','I told counsel about Cynthia. Lawrence looked straight at our bench.'],
 note:['Marston’s Spinney','An anonymous note drew John to a lonely wood at six. Nobody saw him there.'],
 twin:['Two appointments','The man at the chemist’s was seen. John, in the spinney, could find nobody to see him. Alfred had been most particular to be noticed.'],
 ordered:['A curious courtesy','Alfred went out of his way to greet the girls by name on the very evening he needed an alibi.'],
 expelled:['Outside the court','I lost my place in court. I have only the evening paper for what followed.']
};
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(!knows(s,k))s.clues.push(k)}
function fresh(){
 return {version:1,at:0,trail:[],history:[],clues:['packet','thumb','alibi'],ms:0,aside:null,asides:0,total:0,charges:0,waiting:'',outcome:'',alive:false,points:0,uproar:0};
}
function inherit(s,x,ix){
 s.alive=x.alive;s.indiscreet=x.indiscreet||x.maryRude;
 for(const k of ['check','love','monday','sugar'])if(x.clues.includes(k))note(s,k);
 if(x.clues.includes('confidence'))note(s,'confidence');
 if(x.clues.includes('found'))note(s,'cup');
 if(x.confessed)note(s,'love');
 s.disclosed=!!x.betrayed;s.vouched=!!ix?.released;s.late=!!x.releasedHere;
 s.rose=x.clues.includes('roses');s.letterSent=!!x.delivered;
 return s;
}
const court=s=>s.at>0&&s.at<6&&!s.removed;
const witness=s=>s.at===1&&s.waiting==='emily';
const locationXI=s=>s.removed&&s.at===5?'Outside the Old Bailey':witness(s)?'The witness box':rooms[s.at][1];
const merit=s=>s.points>=2?'strong':s.points===1?'contested':'precarious';
function options(s){
 switch(s.at){
 case 0:return s.waiting?['Go into court with Mary.']:['“What would you have me do, Mary?”','Offer Mary my arm.'];
 case 1:
 if(witness(s))return s.answered?['Stay for Japp’s evidence.']:['Listen to Sir Ernest question Emily.'];
 if(s.waiting)return [s.alive?'Listen as Emily takes the stand.':'Stay for Japp’s evidence.'];
 return ['Ask Poirot quietly about the beard.','Watch John as the Crown mentions Mrs Raikes.'];
 case 2:return s.waiting==='draft'?slips(s).map(x=>x[1]):s.waiting?['See what Sir Ernest makes of my note.']:['Pass Sir Ernest a note from my notebook.','Let Japp finish without my assistance.'];
 case 3:return ['Stay for Lawrence’s evidence after luncheon.',...(!s.waiting?['Ask Poirot how the defence is doing.']:[])];
 case 4:
 if(s.waiting)return ['Turn to the dock as John rises to speak.'];
 return ['Send word that touching a bottle proves very little.',...(knows(s,'love')?['Tell Sir Ernest privately why Lawrence was protecting Cynthia.']:[]),'Leave Sir Ernest to his own devices.'];
 case 5:return s.removed?['Take the evening paper back to Kensington.']:s.waiting?['Leave court with Poirot.']:['Listen to John’s account of six o’clock.','Look at Mary as John begins his evidence.'];
 case 6:return s.waiting?['Take out my notebook and put the facts in order.',...(!s.fallen&&!s.tea?['Offer Poirot a cup of tea.']:[])]:['Ask Poirot how John stands.','“Have you given up the case, Poirot?”'];
 case 7:return s.waiting==='writing'?['Leave the page blank for now.']:s.waiting?['Fold my account and put it in my pocket.','Revise my theory before I seal it.']:['Write down my theory in private.','Reserve judgement and ask what Poirot means to do.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function prospects(s){
 return ['“If I were John, Hastings, I should be very glad the jury has the week-end to think it over.”',
 '“There is a gentleman in the front row who has stopped taking notes for the Crown. We could do with a second.”',
 '“An acquittal is quite possible. You have given the defence excellent ammunition.”'][Math.min(s.points,2)];
}
function reading(s){
 const w=s.waiting;
 switch(s.at){
 case 0:
 if(w)return (s.arm?(s.indiscreet?'She took Poirot’s. I was entrusted with the papers.':'She slipped her arm through mine. “You shall sit where I can get at you.”'):'“You know the house, Hastings. Half the things they say in there will be quite true.”')+
 '\n“And the other half?”\n“It’s the true ones I’m afraid of. If they make a mistake about what a thing means, write it down. The solicitor’s clerk will carry it to Sir Ernest.”';
 return 'Two months after John’s arrest I went to the Old Bailey with Mary Cavendish.\nShe had taken a house in Kensington, changed her solicitors twice and engaged Sir Ernest Heavywether at a fee which took my breath away.\n'+(s.rose?'Between the pages of her brief was a rose from the bush beneath John’s window.':'“I had meant to leave John in July,” she remarked. “I have spent every day since trying to get him back.”');
 case 1:
 if(witness(s))return s.answered?'“What, precisely, do you remember after the cocoa?”\n“Being asked that question, Sir Ernest. By at least seventeen people.”\n“And before that?”\n“That it wanted sugar.”\nHe bowed. For the first time that morning he had nothing to say.':
 'Emily turned her lorgnette upon the judge. He put on his spectacles. I thought her rather the better of the encounter.\nThe sleeping draught had left a most provoking blank in her recollection of the evening.';
 if(w==='beard')return '“Lawrence’s name on the parcel. The wrapping on John’s wardrobe. Now tell me, Hastings, whose chin was in the beard?”\n'+(knows(s,'check')?'I had taken the trouble to have the postman questioned. He could take the parcel no farther than the front door.':'I turned to the man in the dock. For the life of me I could not say.');
 if(w==='john')return 'John looked straight ahead. A little to my left a sheet of paper rustled. Mary had turned over the sheet in her lap.\nBoth sides were blank.';
 return 'John pleaded not guilty to the '+(s.alive?'attempted murder':'murder')+' of his stepmother.\nMr Philips, for the Crown, gave him debts, a mistress and a quarrel over a will. He then put a false beard on him and sent him into the chemist’s to buy strychnine in Alfred’s name.\nIt took him eleven minutes. I had known John for fifteen years and was beginning to doubt him.';
 case 2:
 if(w==='draft')return 'The clerk lent me a pencil. I could pass up one observation. I turned over the pages of my notebook.\nWhich point ought Sir Ernest to press?';
 if(w)return 'The solicitor’s clerk carried my folded slip along the bench. Sir Ernest read it twice. His enormous pink face betrayed absolutely nothing.';
 return 'Japp produced a blue phial and a pair of gold-rimmed glasses. Both had been found in John’s bedroom, beneath his underclothes.\nThe clerk put a photograph of the drawer into my hands.\n“Anything to suggest, Captain?”';
 case 3:
 if(w)return '“Sir Ernest is very clever,” said Poirot. “He has only to make twelve people doubt that it was John.”\n“And how will he do that?”\n“He will offer them another Cavendish.”';
 return ({
 winter:'“Inspector, did you find the prisoner in his winter combinations?”\n“Certainly not.”\n“Nor, I imagine, were you wearing yours?”\n“It was the hottest week in July!”\n“Precisely. How many months might a bottle lie there before its owner had occasion to look?”\nJapp looked down the bench. I became intensely interested in my boots.',
 post:'“Your postman saw Mr John take the parcel?”\n“He saw the front door,” said Japp.\n“Will you undertake to arrest the front door?”\nThe judge took off his glasses. He was rather a long time polishing them.',
 lock:'“And the key, Inspector?”\n“There was no key.”\n“So any member of the household might have put those things there?”\n“I’ve never said otherwise.”\nSir Ernest sat down. Six pencils were busy in the jury box.',
 pig:'The clerk brought my note back. On the reverse Sir Ernest had drawn a remarkably accomplished pig.\nI was just admiring the wig when I realised that Japp had been allowed to leave the box.',
 none:'Sir Ernest established that the drawer was unlocked. Japp agreed with the utmost good humour. He left the box with his reputation and both his whiskers quite unruffled.'
 })[s.sent];
 case 4:
 if(w)return w==='love'?'Sir Ernest glanced at Cynthia in the gallery. He turned back to Lawrence.\n“Is there a young lady whose good name you have been a little too anxious to protect?”\nLawrence went scarlet. “Yes.”\n“So when you would not tell us what you saw there, it was her you were thinking of?”\n“Yes.”\nSir Ernest closed his brief. “I have no further questions.”\n'+(!knows(s,'love')?'I had risked a guess. I had been quite right.':s.disclosed?'He looked first at Poirot, then at me.':'Lawrence looked straight at me. I had kept my word for nearly two months.'):
 w==='limit'?'“You once studied medicine?”\n“Yes.”\n“A natural curiosity, then?”\nLawrence seized on the words like a drowning man. “Then we must take your curiosity on trust.” I could see by the foreman’s face what he thought of that.':'“In the event of your brother’s death, Mr Cavendish, who would inherit Styles?”\nEven the judge stirred.\n“I should,” said Lawrence.\nJohn sprang to his feet.';
 return 'After luncheon Sir Ernest rose to cross-examine Lawrence. He was pinker than ever, and positively genial. I began to be afraid for Lawrence.\n“You were alone in the dispensary. Your thumb was on the strychnine bottle. Come, sir, what did you take out of it?”\nLawrence opened his mouth. No sound came.';
 case 5:
 if(s.removed)return 'I learnt from a particularly offensive evening paper that John had defended his brother. An anonymous note had called John to Marston’s Spinney at six. Not a soul had seen him there. A paragraph headed “Disturbance in Court” occupied rather more space than his defence.\nI bought all six copies on the stall.';
 if(w)return (s.watched?'Mary had stopped turning her wedding ring.\n':'')+'An unsigned note had called John to Marston’s Spinney at six, the very hour of the sale. He waited half an hour. Nobody came.\n“Then nobody can say you were there?”\n“No.”\n“How very unfortunate.”\nThe judge adjourned the case until Monday.';
 return (s.lawrenceHelped?'Lawrence went back to his seat. For the first time that afternoon the reporters left him alone.\n':'')+'“Before I give my evidence,” John said, “I wish it understood that my brother is as innocent of this business as I am.”\nSir Ernest, who had put poor Lawrence through it himself, was delighted with the effect of this speech on the jury.';
 case 6:
 if(w==='tea')return '“In one moment, Hastings.” He put the sugar tongs down across two of the cards. “There. A railway bridge.”';
 if(w)return (s.fallen?'Poirot rescued the king of clubs from his lap. ':'')+prospects(s)+
 '\n“But consider the two gentlemen at six o’clock. John goes to a wood where nobody can see him. Alfred, on the other hand…”\n'+(s.vouched?'“Made quite certain Flo recognised him,” I finished. I had vouched for her myself.':'“Bade good evening to a girl who had known him for years,” I said.');
 return 'At Kensington I found Poirot at his table, building a house of cards.\n'+(s.removed?'“I hear you had a very successful afternoon, Hastings. You have made the evening edition.”':'“You will forgive me if I do not get up. I am expecting a very considerable addition to the house.”')+'\nHe put on another storey.';
 case 7:
 if(w==='writing')return 'I headed a clean page “My theory”. I could name a person, suggest a motive, or simply set down the one fact I could not explain.\nI folded back the cover to hide my writing from Poirot.';
 if(w==='sealed')return 'I read over what I had written.\n“'+s.theory+'”\nPoirot turned his chair away with great deliberation. “When I ask you what you think, Hastings, I should like to hear what you thought before I told you.”';
 if(w==='open')return '“I reserve my judgement,” I said.\n“An excellent practice. You will have a second opportunity to exercise it.”\nI left a little space in my notebook.';
 return '“Suppose,” I said slowly, “someone wanted the police to find out exactly where Alfred was.”\n“Go on.”\n“But in that case why take such pains to make us suspect him in the first place?”\nPoirot '+(s.fallen?'retrieved a card from under his chair.':'put down his cards.')+'\n“Write what you think, Hastings. I shall not look.”';
 default:return ending(s);
 }
}
function endTitle(s){return s.outcome==='dismissed'?'The next train':'An empty chair'}
function ending(s){
 if(s.outcome==='dismissed')return 'Three charges, and no evidence for any of them. My part in the case ended on the platform at Paddington.';
 return '“There is one thing I must see again at Styles.”\n“Shall I get your hat?”\nI addressed the last remark to an empty doorway.\nMary laid a place for him at dinner. At nine she had the soup taken away.\nAt midnight, Poirot had still not returned.';
}

function nudge(s){return s.at===8?0:Math.min(3,Math.max(s.asides,s.ms>=260000?3:s.ms>=195000?2:0))}
function promptXI(s,n){
 if(s.at===7&&s.waiting==='writing')return 'Type a theory below, or keep the page blank.';
 if(s.at===2&&s.waiting==='draft')return 'Choose an observation or write your own note below.';
 return n===3?options(s)[0]:['The usher held the door.','Mr Philips glanced at the clock.','The clerk held out his hand.','It was nearly time for luncheon.','Lawrence looked towards me.',s.removed?'A cab drew up.':'John was on his feet.',s.fallen?'Poirot picked a card out of his waistcoat.':'Poirot had only two cards left.','Poirot waited.'][s.at];
}
function slips(s){
 const lines=[['lock','“Did the inspector need a key?”'],['pig','“John would never have chosen those spectacles.”']];
 if(knows(s,'wool'))lines.unshift(['winter','“Ask Japp how cold it was in July.”']);
 if(knows(s,'check'))lines.unshift(['post','“Ask the postman who carried the parcel upstairs.”']);
 return lines;
}
function noteKind(q,s){
 if(/wool|hot|heat|summer|winter|july|combination|cold|weather|season|warm|underwear|underclothes|temperature/.test(q))return 'winter';
 if(/postman|deliver|parcel|packet|wrapper|parkson/.test(q)&&knows(s,'check'))return 'post';
 if(/lock|access|key|could have|anyone|anybody|planted|open|third person|other people/.test(q))return 'lock';
 return 'pig';
}
function intent(s,raw){
 const a=s.at,w=s.waiting,q=raw.trim().toLowerCase().replace(/’/g,"'");
 const topic=topic=>({topic}),pick=choice=>({choice});
 const i=options(s).findIndex(t=>t.toLowerCase().replace(/’/g,"'")===q);
 if(i>=0)return pick(i);
 if(a===7&&w==='writing')return topic('seal');
 if(a===7&&/^(revise|change|edit|rewrite)/.test(q))return topic('revise');
 if(a===7&&!w&&/^(?:write|record|draft)(?: (?:my |a )?(?:theory|account))?[.!]?$/.test(q))return pick(0);
 if(a===7&&!/^(?:fold|put away|reserve|leave|wait|finish|continue|move on|go on|ask poirot|knock|blow|topple|write down my theory)/.test(q))return topic('seal');
 if(a===2&&w==='draft')return {slip:noteKind(q,s)};
 if(a>=6&&/knock|topple|destroy|blow|collapse|push|flick|swipe|tip over|pull out|scatter|sneeze|smash|slap the table|kick the table|demolish|kick over|tug/.test(q))return topic('cards');
 const discretion=/privately|private|suspect|theory|perhaps|maybe|might|think|doubt|wonder|notebook|ask|could|what if|did |not |innocent|don't|didn't|whisper|\?/.test(q);
 if(/\b(accuse|guilty|murderer|poisoned|murdered|killer|denounce|arrest|did it|culprit)\b/.test(q)&&/\b(ev(i|e)e|john|lawrence|alfred|mary|cynthia|emily|inglethorp|cavendish|howard|evelyn|japp|poirot|you|he|she|doctor|dorcas|raikes|bauerstein)\b/.test(q))return topic(discretion?'hunch':'charge');
 if(/\b(threaten|kill|hit|punch|slap|kick|shoot|stab|strip|sex|grope|kiss|fuck\w*|shit|bastard|naked|undress|shout|interrupt|scream|yell|dance|sing|cartwheel|heckle|object|objection|fling|throw|steal|snatch|moon|fart|bark)\b/.test(q)&&!/\b(don't|never|do not)\b/.test(q))return topic(court(s)?'contempt':'rebuff');
 const move=/^(?:i |please )?(?:next|move on|move along|continue|finish|wrap up|enter|return|leave|walk|go|stay for|follow|head|wait for|turn to|thank|back to|take the paper)\b/.test(q);
 if(a===2&&!w){
  if(/^(?:i )?(?:pass|send|write|give|draft) (?:sir ernest |counsel |heavywether )?(?:a |my |the )?note(?: to (?:sir ernest|counsel|heavywether))?[.!]?$/.test(q))return pick(0);
  if(/pass|write|suggest|tell|send|counsel|sir ernest|ask japp|heavywether/.test(q))return {slip:noteKind(q,s)};
  if(/socks?|stockings?/.test(q))return topic('socks');
  if(/winter|wool|hot|underwear|combination|clothes|shirt/.test(q))return topic('wool');
  if(/glasses|spectacles|pince/.test(q))return topic('specs');
  if(/bottle|phial|vial|glass/.test(q))return topic('phial');
  if(/lock|drawer|key/.test(q))return topic('drawer');
  if(move||/let japp|say nothing/.test(q))return pick(1);
 }
 if(a===4&&!w){
  if(/cuff|cotton|stitch|handkerchief/.test(q))return topic('cuff');
  if(/cynthia|love|protect|sweetheart/.test(q)&&/tell|send|say|pass|explain|disclose|write|reveal|mention|inform/.test(q))return {love:true};
  if(/bottle|touch|print|medical|medicine|doubt/.test(q))return pick(0);
  if(move||/nothing|alone/.test(q))return pick(options(s).length-1);
 }
 if(move)return pick(0);
 if(a===0&&!w&&/arm|help|ask|mary/.test(q))return pick(/arm/.test(q)?1:0);
 if(a===1&&!w&&/beard|poi[r]?ot|raikes|john/.test(q))return pick(/raikes|john/.test(q)?1:0);
 if(witness(s)&&!s.answered&&/remember|emily|memory|draught|ask/.test(q))return pick(0);
 if(a===3&&!w&&/poirot|defen[cs]e/.test(q))return pick(1);
 if(a===5&&!w&&!s.removed&&/mary|listen|john|alibi|testimony/.test(q))return pick(/mary/.test(q)?1:0);
 if(a===6&&!w&&/john|poi[r]?ot|verdict|case/.test(q))return pick(0);
 if(a===6&&w&&!s.fallen&&/tea/.test(q))return pick(1);
 if(a===7)return pick(!w&&/reserve|wait/.test(q)?1:0);
 if(/alibi|alfred|flo|greet|milk|beard|spinney/.test(q))return topic('alibi');
 if(/parcel|postman|wardrobe|packet/.test(q))return topic('packet');
 if(/monday|bell/.test(q))return topic('date');
 if(/love|cynthia|confiden/.test(q))return topic('confidence');
 if(s.removed||a===2||witness(s))return topic('interrupt');
 return {};
}
function reply(s,k){
 if(evidence[k]&&k!=='alibi'){note(s,k);return evidence[k][1]}
 switch(k){
 case 'charge':return ++s.charges===2?'“Two accusations without proof, Captain. A third ends your part in this affair.”':'I was invited to substantiate my charge. I wished I had brought a larger notebook.';
 case 'hunch':return 'I put a small question mark against the name, well out of sight of my neighbours.';
 case 'contempt':return 'The judge removed his spectacles. “I am prepared to hear the gentleman when he is called. If I hear him once more before then, he will be removed.”';
 case 'cards':
  if(s.fallen)return 'There was very little left to demolish. I put the ace back on the table.';
  s.fallen=true;return 'The entire edifice fell into his lap.\n“I am a guest in your country, Hastings. There are consequently several observations which I shall refrain from making.”';
 case 'rebuff':return s.removed?'The constable pointed out a second, considerably smaller door.':'I was allowed to finish. It would have been kinder to stop me.';
 case 'alibi':return knows(s,'note')?'At the very minute one man was making certain of being seen, the other was being kept out of sight.':s.late?'Japp had taken his time over Alfred’s alibi. In the end Flo settled it.':'Flo knew the voice. At six Alfred was on the lane, a good two miles from the shop.';
 case 'date':return knows(s,'monday')?'The arrangement for Monday had miscarried. The Crown’s story gave no account of the broken bell.':'I had the date of the repair. I could not yet see what use to make of it.';
 case 'confidence':return knows(s,'love')?'I remembered what Lawrence had told me on the croquet lawn.':'I had my suspicions. They scarcely entitled me to speak on his behalf.';
 default:return s.removed?'The constable made it clear that my presence was required elsewhere.':witness(s)?'Emily brought her lorgnette to bear upon me. I subsided.':['Mary put the papers firmly into my hands.','The clerk raised one finger to his lips.','The clerk turned the photograph the right way up for me.','Sir Ernest raised one expressive eyebrow.','Lawrence looked towards the gallery.','John did not look round.','Poirot took a long time choosing the next card.'][s.at];
 }
}
function act(s,input){
 if(s.at===8)return;
 const a=s.at,w=s.waiting,raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=raw?intent(s,raw):{choice:input},i=d.choice,action=raw||options(s)[i];
 if(!action)return;
 function main(){if(!s.history.some(e=>e.at===a&&e.main))s.history.push({at:a,main:true,text:reading(s),action:''})}
 function stay(step){
  s.aside=null;s.asides=0;s.waiting=step;
  s.history.push({at:a,dialogue:true,action,text:reading(s)});
 }
 function go(){
  s.history.find(e=>e.main&&e.at===a).action=action;
  s.waiting='';s.aside=null;s.asides=0;s.trail.push(i??0);s.at++;
 }
 if(d.topic==='seal'){main();s.theory=raw;s.aside=null;s.asides=0;s.waiting='sealed';return}
 if(d.topic==='revise'){main();return stay('writing')}
 if((d.topic||!Object.keys(d).length)){
  const k=d.topic||'interrupt';
  if(k==='contempt'&&++s.uproar>=2){
   main();s.removed=true;note(s,'expelled');s.history.push({at:a,action,text:'I was conducted outside by the usher.',dialogue:true});
   s.waiting='';s.aside=null;s.asides=0;while(s.trail.length<5)s.trail.push(-1);s.at=5;return;
  }
  s.aside={at:a,action,topic:k,text:reply(s,k)};s.asides++;s.total++;
  if(s.charges>=3){main();s.outcome='dismissed';s.at=8;s.waiting='';s.history.push({...s.aside});s.aside=null}
  else s.history.push({...s.aside});
  return;
 }
 main();
 if(a===0&&!w){s.arm=!!i;return stay('arm')}
 if(a===1){
  if(!w)return stay(i?'john':'beard');
  if(s.alive&&!witness(s))return stay('emily');
  if(witness(s)&&!s.answered){s.answered=true;note(s,'case');return stay('emily')}
 }
 if(a===2&&w!=='sent'){
  if(!w&&!d.slip&&!i)return stay('draft');
  s.sent=d.slip||(w?slips(s)[i][0]:'none');
  if(s.sent!=='none')return stay('sent');
 }
 if(a===2){
  note(s,'drawer');
  if(s.sent==='winter'){note(s,'planted');s.points+=2}
  if(s.sent==='post'){note(s,'post');s.points+=2}
  if(s.sent==='lock')s.points++;
  if(s.sent==='pig')note(s,'pig');
 }
 if(a===3&&i)return stay('lunch');
 if(a===4&&!w){
  const help=d.love||(knows(s,'love')&&i===1);
  if(help){
   s.lawrenceHelped=true;s.loveDisclosed=true;note(s,'rescue');note(s,'trust');
   return stay('love');
  }
  if(i===0)return stay('limit');
  return stay('alone');
 }
 if(a===5&&s.removed)note(s,'note');
 if(a===5&&!s.removed&&!w){note(s,'note');s.watched=!!i;return stay('john')}
 if(a===6&&!w){s.defence=merit(s);note(s,'ordered');if(knows(s,'note'))note(s,'twin');return stay('verdict')}
 if(a===6&&i){s.tea=true;return stay('tea')}
 if(a===7){
  if(!w||i&&w!=='writing')return stay(i&&!w?'open':'writing');
  if(w==='writing'){s.theory='';return stay('open')}
  s.outcome='complete';s.sealed=w==='sealed';
  if(s.sealed)s.history.push({at:a,dialogue:true,action:'My sealed account',text:s.theory});
 }
 go();
}
