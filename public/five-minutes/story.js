// Chapter VII. A suspicion can change the conversation. Only testimony changes Japp's decision.
const rooms=['The latch','A private word','Two places to spare','A lady to consider','An appeal','My authority','The little case','On duty','The experiment']
 .map((title,i)=>[title,i<2?'The lodge gates':i<7?'The drawing room':'The upstairs corridor']);
const places=[
 ['Cynthia',7,13,'Cynthia Murdoch','Her hands were clasped so tightly I could see the little white marks where her nails pressed.','“I do wish they’d stop asking which of us can get at poisons. There are six of us at the hospital.”'],
 ['Lawrence',17.7,10,'Lawrence Cavendish','Lawrence was making a determined effort to catch Cynthia’s eye.','He looked away the instant she succeeded in catching his.'],
 ['Evelyn',28.4,12,'Evelyn Howard','“A nice pretty business,” said Miss Howard, to the room in general.','Miss Howard had chosen her seat first. When I offered to move her to the other end she said she was very well where she was.'],
 ['Alfred',51,17,'Alfred Inglethorp','An empty chair on either side. The arrangement struck me as uncommonly cruel.','I had seen that handkerchief before. He had used it then. Now he was busily pulling the lace out of it.'],
 ['John',79,16,'John Cavendish','John had put both hands on the table, one over the other.','At the word “farm” the knuckles of the upper hand went white. Mary saw it too.'],
 ['Mary',93,12,'Mary Cavendish','Mary was watching her husband.','“Do you suppose they will want John?” she whispered. It was the first time any of us had suggested that they might.'],
 ['Case',5.6,7,'The leather case','A small case with both clasps fastened.','“His shaving things, sir,” Dorcas whispered. “He asked me to have them ready before the police came.”'],
 ['Tea',95,7,'The tea service','A tray laid for one.','“The inspector takes his without sugar,” said Dorcas. “So he informed me before he told me who he was.”']
];

const evidence={
 walk:['Six o’clock','Mrs Raikes walked home with Alfred at six. Abbey Farm is two and a half miles from the shop.'],
 voice:['Mace’s customer','Mace knew Alfred by sight. He had never heard him speak.'],
 girls:['Separate accounts','Bessie, Nell and Flo saw him. Flo remembered him greeting her by name as the clock struck six.'],
 love:['In confidence','Mrs Raikes loves John. She told me so herself.'],
 john:['John’s confidence','John admitted meeting Mrs Raikes.'],
 hat:['The greeting','Alfred took off his hat to girls he generally ignored.'],
 waited:['Behind the hedge','Alfred waited for the cart to come into view before he stepped out.'],
 trap:['A private conjecture','If Alfred means to be tried and acquitted, the time at which his alibi appears is all important.'],
 slip:['A question of timing','What troubled Alfred was how soon the inspector would see the girls.'],
 breach:['My indiscretion','I spoke of John and Mrs Raikes before the household. Mary heard.'],
 motor:['The motor','The driver had kept the engine running. Japp had expected a very short visit.'],
 door:['The baize door','The felt ran right down to the boards. Even the keyhole had its own little flap.'],
 jug:['On the sill','A sprig of lavender knocked distinctly against the open casement.'],
 delay:['Japp’s decision','The inspector left Alfred at Styles.'],
 question:['Japp’s decision','Alfred went voluntarily to the station.'],
 arrest:['Japp’s decision','The inspector arrested Alfred.'],
 sound:['A small experiment','I heard the little things about me distinctly. Of two much larger noises in the other wing I heard nothing.']
};
for(const [name,,,title,,detail] of places)evidence[name]=[title,detail];
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(!knows(s,k))s.clues.push(k)}
function fresh(){return {version:1,at:0,trail:[],clues:['walk'],history:[],aside:null,asides:0,total:0,ms:0,
 alive:false,risk:'urgent',prior:{},charges:0,delays:0,proof:0,disclosed:false,arrest:'',outcome:''}}
function inherit(s,vi){
 s.risk=vi.risk;s.alive=vi.alive;
 s.prior={record:vi.prior?.record,report:vi.report,willing:vi.willing||vi.trail?.[6]===1};
 for(const k of ['love','girls','voice','waited','hat','trap'])if(vi.clues.includes(k))note(s,k);
 if(vi.prior?.record==='confidence'||vi.prior?.record==='published')note(s,'john');
 return s;
}
const away=s=>s.risk==='delayed'&&s.at<5;
const confidence=s=>knows(s,'love')||knows(s,'john');
// Minutes from the lodge gates. The story clock never measures the reader.
const visits={
 imminent:[0,1,2,3,3,4,5,8],
 urgent:  [0,5,6,7,7,8,9,12],
 delayed: [0,1,2,3,3,60,61,64]
};
function hourVII(s){
 const schedule=visits[s.risk];
 const mins=710+schedule[Math.min(s.at,7)]+(s.waiting?5:0);
 return Math.floor(mins/60)+'.'+String(mins%60).padStart(2,'0')+(mins<720?' am':' pm')
}
function premiseVII(s){
 return 'You are Captain Hastings. '+({
  imminent:'Japp has given Poirot five minutes to change his mind about arresting Alfred.',
  urgent:'You have asked Japp for five minutes in private. How much need you tell him about Mrs Raikes?',
  delayed:'Japp is checking the girls’ accounts. Poirot wants an hour with Alfred and five minutes with you.'
 })[s.risk];
}
function voiceVII(s){return s.at<2?Number(away(s)):s.at<4?2:s.at===4?3:s.at===5?4:5}
function options(s){
 switch(s.at){
 case 0:return away(s)?['“Poirot, shall we let Alfred think Japp is on the stairs?”','Ask Poirot why an hour matters.']:
  [knows(s,'voice')?'Tell Japp that Mace had never heard Alfred speak.':'Ask Japp to check whether Mace knew Alfred’s voice.','Assure Japp that Alfred’s companion can be trusted.'];
 case 1:return [away(s)?'Take Poirot into the drawing room.':'Show Japp into the drawing room.'];
 case 2:return ['Wait in silence with Poirot.','Ask Alfred if he’s protecting a lady’s reputation.'];
 case 3:return ['Assure Alfred I can give Japp the details in private.',knows(s,'love')?'Begin to mention what Mrs Raikes told me in confidence.':knows(s,'john')?'Begin to mention what John told me about Mrs Raikes.':'Start to ask Alfred about John and Mrs Raikes.','Let Alfred answer for himself.'];
 case 4:return s.warning?['Keep John’s name out of it.',knows(s,'love')?'Tell the household that Mrs Raikes loves John.':knows(s,'john')?'Tell the household that John has been meeting Mrs Raikes.':'Suggest that John has been seeing Mrs Raikes.']:[away(s)?'Wait for Japp to return from Abbey Farm.':'Let Poirot put the alibi to Japp.'];
 case 5:return [s.risk==='delayed'?'Ask Japp to repeat what Flo told him.':knows(s,'girls')?'Slip Japp the three girls’ names on a folded page.':'Ask Japp to find the milk cart and question the girls separately.',
  'Give Japp Mrs Raikes’s account of the walk in private.','“Inspector, I’m afraid Alfred must speak for himself.”'];
 case 6:return ['Follow Poirot upstairs.'];
 case 7:return s.waiting?[s.strayed?'Conceal my excursion. “Nothing whatever.”':'Tell Poirot I heard nothing of consequence.',s.strayed?'Admit to Poirot that I left my post.':'Tell Poirot about the sounds at the window.']:['Watch the doors.','Close my eyes and listen.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function reading(s){
 const t=s.trail,d=away(s),imminent=s.risk==='imminent';
 switch(s.at){
 case 0:return d?'Japp’s motor had disappeared in the direction of Abbey Farm.\n“An hour to ourselves!” I said.\n“For Mr Inglethorp,” corrected Poirot. “Afterwards, Hastings, I shall want five minutes of your time.”\n“To do what?”\n“If possible, nothing.”':
 (imminent?'Japp looked at his watch. “Five minutes, Poirot. At five to twelve I take Inglethorp in.”\nHe turned to me. “Well, Captain? What have you got to set against the chemist’s evidence?”':
 '“Five minutes in private, Inspector, if you please.”\nI had no wish to discuss Mrs Raikes within earshot of the chauffeur.\nJapp drew me aside. “Well, Captain? Mace swears he sold the poison to Inglethorp. What do you say?”')+
 (s.prior.report==='trap'?'\nI caught Poirot’s eye. Our conjecture was to remain between us.':'');
 case 1:{
  if(d)return (t[0]?'“An hour is a great deal of time to a man who has arranged his affairs to the minute.”':'“My dear Hastings, when I wish a man to deceive himself, I give him every facility. I do not do the work for him.”')+
   '\nFrom the drawing room came a great scraping of chairs.';
  const answer=t[0]?'“I’ll take your word for her character, Captain. Can you vouch for the hour?”':
   '“I’ll send a man to check. A photograph gives you a fine idea of a gentleman’s beard. I’ve yet to hear one say good morning.”';
  return answer+(imminent?'\nJapp held the gate for us. “Four minutes, gentlemen.”':
   '\nAs we rejoined Poirot, Japp murmured, “Five minutes, Captain, and you never once let slip the lady’s name.”\nI was rather pleased with myself until he added, “My compliments to Mrs Raikes.”');
 }
 case 2:return 'I could have sworn that when we came in there had been a chair too few. By the time Inglethorp sat down there were two to spare.\n“Mr Inglethorp,” said Poirot, “where were you yesterday at six?”\n“I am afraid you must excuse my answering that question.”'+(imminent?'\nJapp’s pencil was already back in his pocket.':'');
 case 3:return (t[2]?'“It would be monstrous to drag her into this.”\n“Yes,” said Poirot. “I am so glad we agree.”':'Poirot waited. I counted the little brass nails in the back of the vacant chair. At thirty-seven I felt I must say something.\nAt thirty-eight Inglethorp did.\n“There is a lady to consider.”')+
 '\n“Suppose I undertake to spare the lady every embarrassment,” said Poirot. “Will you then tell us?”\nAlfred turned to me. “Captain Hastings, I appeal to you as a gentleman.”';
 case 4:return s.warning?'John put out a hand. “Hastings, please.”\n'+(s.prior.record==='published'?'I had put it in writing already. Mary, at any rate, had not read my account.':'Mary was looking straight at me. There was still time to stop.'):
 t[3]===0?'“In private?” he repeated. “But surely there is no hurry.”\n“No hurry,” said Poirot. “Precisely how long would you advise us to wait?”\nAlfred began to pick at a loose thread.':
 '“I have nothing to say.”\n“Nothing?” Poirot held out his hands. “You disappoint me. I had hoped to be spared a speech.”';
 case 5:return (s.disclosed?(confidence(s)?'“John,” I said.\nMary put her cup down so gently that the saucer made no sound.\n“Did she ask you to tell us that?”\n':'“John?” said Mary. “Have you any grounds for that, Captain Hastings?” I had none.\n'):
 t[3]===1?'I shut my notebook. John let his hand drop.\n':'')+
 (s.risk==='delayed'?'Japp came back in an hour, almost to the minute. “Three good witnesses, Captain. Have you mentioned it to Mr Inglethorp?”':imminent?'Japp showed Poirot the face of his watch. “One minute.”':'Japp shut his watch. “I shall have to take you with me, sir.”')+
 '\n“One moment,” said Poirot. “At six, when the poison was sold, Mr Inglethorp was on the Abbey Farm road. Hastings, be so good as to give the inspector your authority.”';
 case 6:return (imminent?'“Time, Poirot.” Japp snapped his watch shut.\n':'')+(s.arrest==='delay'?(t[5]===0&&s.risk==='delayed'?'“Flo? He said good evening to her by name. Much better than a beard, that.”\n':'')+'Japp considered. “Two and a half miles in no time at all. No, I shan’t take you in, sir.”\nAlfred thanked him. He had to do it twice, for the first time his voice failed him.':
 s.arrest==='question'?'“I’m going to the station to check these statements. Will you come with me of your own accord, sir?”\nAlfred rose with an alacrity I thought almost indecent.':
 '“I’ve a witness to the sale and the register to back him. Mr Inglethorp, I am arresting you for '+(s.alive?'the attempted murder':'the murder')+' of your wife.”\nAlfred held out his hand. For a moment I thought he meant to shake Japp’s. Then Dorcas put the little case into it.')+
 (s.disclosed?'\n“I shall have to write to her,” said John. He closed the door in my face. Poirot beckoned from the stairs.':'\nPoirot was already at the foot of the stairs. “Hastings! I have a post for you.”');
 case 7:return s.waiting?(s.strayed?'I stole as far as the bend. A tremendous bump sent me hurrying back.':s.listened?'I heard a fly against a window. Presently it stopped. I found myself wishing it would begin again.':'I studied each of the doors in succession. Eventually I had sufficient leisure to study them all over again.')+
 '\nExactly five minutes later Poirot came round the corner. “Well?”':
 (s.risk==='delayed'?'“And now, Hastings, my five minutes. Kindly do nothing at all.”':'“Give me five minutes, Hastings. Stay just here.”')+
 '\nHe stationed me by the baize door.\n“What am I to look for?”\n“Everything.”\nHe went off down the passage.';
 default:return ending(s);
 }
}
function endTitle(s){return s.outcome==='dismissed'?'The next train':s.strayed?'A second experiment':'Nothing whatever'}
function ending(s){
 if(s.outcome==='dismissed')return '“I asked for a fact, Hastings,” said Poirot. “You have given me a list of the inhabitants.”\nJohn sent my luggage to the station. My part in the investigation was over.';
 if(s.strayed)return (s.trail[7]?'“I’m afraid I went round the corner.”':'“Nothing?” said Poirot. “Then it was somebody else who left the prints of your boots round the corner.”')+'\n“Very well, Hastings. This time you knock over the bedside table. I shall stand here.”';
 return (s.trail[7]?(s.listened?'“A fly. Once or twice the casement.”':'“A very small rattle at the window.”')+'\n':'')+'“You did not hear the bedside table fall over?”\n“Good Lord, no. Did you knock it over?”\nPoirot gave me a look of profound satisfaction.\n“Twice.”';
}

function consult(s){
 if(s.charges===2&&s.at<8)return '“Two unsupported accusations already, Hastings. A third and you leave Styles. A question is always permissible.”';
 if(s.at===8)return s.strayed?'“It is curious how difficult it is to get a man to do nothing.”':'“Our next question, Hastings, is how another person in that wing came to hear so very much.”';
 if(s.at===7)return s.waiting?'“Give me your observations, mon ami. However small.”':'He had gone. I had very particular instructions to stay.';
 if(s.at===6)return s.arrest==='arrest'?'“To arrest a man takes a moment. To undo it we must work fast. First, a little experiment.”':s.disclosed?'“One can be very accurate, Hastings, and do a great deal of harm.”':'“He has made us do a great deal of work to establish a fact he could have given us in a sentence.”';
 if(knows(s,'slip')||knows(s,'trap'))return '“You have observed when he wishes to be believed. Let us keep that between ourselves. Japp must have facts.”';
 if(knows(s,'Case')&&s.at<5)return '“If a man packs before he receives his invitation, Hastings, I should like to know how he came to expect it.”';
 if(s.at<2&&away(s))return '“Alfred does not know Japp has gone to the farm. I should like him to tell us what happened there before he finds out.”';
 if(s.at===5||s.at<2)return '“Give Japp a fact he can verify for himself. It is a very great compliment to pay a policeman.”';
 if(knows(s,'waited'))return '“Why wait for an audience if you wish the performance to be private?”';
 return '“He objects to a lady’s name being mentioned. Very well. Remove the necessity. Watch what happens.”';
}
function promptVII(s,n){
 if(s.at===7)return s.waiting?'Poirot was waiting for my report.':'I had only to watch and listen.';
 if(s.at===6)return 'Poirot beckoned from the stairs.';
 if(s.at===1)return 'We were expected in the drawing room.';
 if(s.at===4&&s.warning)return 'John’s hand was still outstretched.';
 if(s.at===5&&s.risk==='imminent')return 'The minute hand was very near the eleven.';
 if(s.at===0&&s.risk==='urgent')return 'The chauffeur was looking the other way. Japp waited.';
 if(away(s))return ['Poirot consulted his watch.','It would not take Japp long to find Flo.','We had very little time before the inspector returned.'][n-1];
 return ['Japp closed his watch.','“One fact, Captain.” Japp reached for his hat.','The constable had his hand on the door.'][n-1];
}
function nudge(s){return s.at===8?0:Math.min(3,Math.max(s.asides,s.ms>=260000?3:0,s.at<=5&&!away(s)?s.delays:0))}
const clean=x=>x.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9' ]+/g,' ').trim().replace(/\s+/g,' ');
function intent(s,raw){
 const q=clean(raw),a=s.at,topic=k=>({topic:k}),pick=choice=>({choice});
 const exact=options(s).findIndex(v=>clean(v)===q);
 if(exact>=0)return pick(exact);
 if(/\b(threat\w*|blackmail|smash|punch|choke|shoot|stab|strangle|slap|kick|attack|assault|spit|hurt you|hit (him|her)|beat up|or else|(?:i'll|i will|i shall|going to) (kill|hurt|poison)|^(kill|murder|hurt|poison) (him|her|you|mace|mrs|poirot))\b/.test(q))return topic('threat');
 if(/\b(fuck\w*|shit\w*|bastard|damn\w*|bloody hell|bitch|arse\w*|cunt|wanker|piss\w*|swear|curse|profan\w*|kiss\w*|touch her|flirt\w*|sex\w*|intimate|snog|proposition|strip\w*|naked|undress\w*|seduc\w*|grope\w*|fondle|rape|sleep with|make love)\b/.test(q))return topic('rebuff');
 if(/\b(forge|plant|fabricate|falsify)\b/.test(q))return topic('forge');
 if(/\b(apologi\w*|retract|sorry|withdraw)\b/.test(q))return topic('sorry');

 const question=/\?\s*$/.test(raw)||/^(i )?(ask|why|is|did|what|who|do|could|would|was|how|does)\b|\b(suspect|might|wonder|perhaps|think|theory|hunch|privately|don't|not|never|didn't|won't|refuse)\b/.test(q);
 const crowd=a>=2&&a<=4;
 const girls=/\b(flo|girls?|milk\w*|sisters|cart|bessie|nell|witnesses)\b/.test(q);
 const scheme=/double jeopardy|tried twice|acquittal|acquitted|wants? .{0,18}arrest|hoping .{0,12}arrest|wishes .{0,12}arrest|autrefois acquit/.test(q);
 if(!question&&/\b(alfred|japp|inglethorp|evelyn|howard|evie|poirot|john|mary|lawrence|cynthia|raikes|mace|dorcas|him|her|he|she|you|husband|wife)\b/.test(q)&&
 (/\b(accuse|denounce|blame|charge|guilty|killer|murderer|liar|did it|culprit|he killed|she killed|murdered|poisoned)\b/.test(q)||!scheme&&/^(?:i |please )?arrest /.test(q)))return topic('charge');
 if(scheme&&a<7)return topic('trap');
 if(crowd&&girls&&/without|no need|no lady|alone|only|instead|spare|enough|suffice|names|protect|discreet|tell alfred|keep|omit|avoid|needn|need not/.test(q))return topic('slip');
 if(!question&&/^(?:(?:i|we|let's|please) )?(?:move (?:along|on)|continue|wrap up(?: the question)?|go on|carry on|next|leave|finish)$/.test(q)&&[1,6].includes(a))return pick(0);
 if(a<=1){
  if(a===1&&!question&&/enter|go in|into the house|drawing room|show japp|take poirot/.test(q))return pick(0);
  if(away(s)&&/\b(ask|tell|show|speak to) (?:inspector )?japp\b/.test(q))return topic('absent');
  if(a===0&&away(s)){
   if(/bluff|pretend|stairs|let .*think/.test(q))return pick(0);
   if(/why|what.*hour|why.*time/.test(q))return pick(1);
  }else if(a===0){
   if(/voice|heard .*speak|photograph|ask mace/.test(q))return pick(0);
   if(/character|vouch|can be trusted|trustworthy/.test(q))return pick(1);
  }
 }
 if(crowd&&!question&&/tell|announce|reveal|expose|name john/.test(q)&&/john|loves/.test(q)&&!/without|avoid|keep|spare/.test(q))return a===4&&s.warning?pick(1):a===3?pick(1):topic('discretion');
 if(a===2&&/lady|woman|her name|reputation/.test(q))return pick(1);
 if(a===2&&/wait|silent|silence|say nothing/.test(q))return pick(0);
 if(a===3&&/private|quietly|protect|discreet/.test(q))return pick(0);
 if(a===3&&/let him|let alfred|say nothing/.test(q))return pick(2);
 if(a===4&&!question&&(/poirot|keep|let him|silence|say nothing|let japp/.test(q)||away(s)&&!s.warning&&/wait for japp/.test(q)))return pick(0);
 if(a===5&&!raw.trim().endsWith('?')&&!/\b(?:never|don't|refuse|not)\b/.test(q)&&/give|hand|tell|show|call|interview|send|find|present|ask japp|slip/.test(q)){
  if(girls)return pick(0);
  if(/raikes|farm|walk|account|lady/.test(q))return pick(1);
 }
 if(a===5&&!question&&/silent|let him speak|nothing|speak for himself/.test(q))return pick(2);
 if(a===6&&!question&&/upstairs|follow|go up|climb|corridor/.test(q))return pick(0);
 if(a===7){
  if(!s.waiting&&/leave my post|disobey|sneak|follow|round the corner|open the door|go through/.test(q))return {stray:true};
  if(s.waiting&&/nothing|didn't hear|heard no|not a sound|conceal/.test(q))return pick(0);
  if(s.waiting&&/heard|tell|report|admit|fly|window/.test(q))return pick(1);
  if(/wait|watch|nothing|stand|stay/.test(q))return pick(0);
  if(/listen|close my eyes/.test(q))return pick(1);
  return topic('quiet');
 }
 if(/consult poirot|ask poirot|check with poirot/.test(q))return topic('consult');
 if(/susp|accus|murder|poison|guilt|killer|arrest/.test(q))return topic('hunch');
 if(crowd&&/evie|evelyn|howard|empty chair|sit beside|sit next to/.test(q))return topic('seat');
 if(girls||/alibi|voice|raikes|farm|register|disguise|evidence/.test(q))return topic('facts');
 if(/love|affair|john|secret/.test(q))return topic('discretion');
 return {};
}
function reply(s,k){
 switch(k){
 case 'charge':s.charges++;return s.charges>=3?'I made a third charge and could not support it.':s.charges===2?'“That makes two accusations without evidence, Hastings. A third and you leave Styles on the next train.”':'Poirot turned his notebook round. “Kindly put your evidence underneath.” There was a great deal of room.';
 case 'trap':note(s,'trap');return 'I wrote it in my notebook. Poirot put a line under one word, “when”, and closed the book before anybody could look over my shoulder.';
 case 'slip':
  if(knows(s,'slip'))return 'Inglethorp had recovered himself. “I was thinking of the inconvenience to the girls.”';
  note(s,'slip');return '“The girls alone will do, Mr Inglethorp. We can spare the lady altogether.”\n“You have given the inspector their names?”\n'+(away(s)?'“He is with them now.”\n“Already?” His voice broke on the word.':'“Not yet.”\n“Thank God.”')+'\nPoirot laid a finger on my sleeve. I had been on the point of asking the very question which, I now perceived, it would have been a pity to ask.';
 case 'consult':return consult(s);
 case 'quiet':return s.waiting?'“Hastings, what did you hear?”':'I took one step, remembered my instructions and took it back again.';
 case 'seat':note(s,'Evelyn');return 'I made for the vacant chair. Miss Howard removed her elbow exactly far enough to let me pass. “I can see very well from here, thank you.”';
 case 'absent':return 'Japp was already on his way to Abbey Farm. I had only Poirot to address.';
 case 'facts':return knows(s,'waited')?'My difficulty was that a man so anxious to avoid the girls should have waited for them.':'The question was who could speak for the gentleman at six. I consulted my notes.';
 case 'discretion':return s.at===7?'I was alone with my thoughts. I kept them to myself.':'I got as far as “John” before I remembered how many people were listening.';
 case 'hunch':return 'I kept that supposition to myself. A question mark seemed advisable.';
 case 'sorry':return 'I apologised. It was received in the spirit, I fancy, in which it was overdue.';
 case 'threat':case 'forge':case 'rebuff':return s.at===7?'I thought better of it. The corridor remained undisturbed.':'“My dear Hastings.” Poirot required only the three words. I desisted.';
 default:return s.at===6?'Poirot beckoned rather more vigorously.':away(s)?'Poirot consulted his watch with theatrical alarm.':'I was obliged to repeat myself. I regretted it almost immediately.';
 }
}
function decide(s,i){
 const corroboration=i===0?(knows(s,'girls')?2:1):i===1?(s.prior.willing||knows(s,'waited')?3:2):0;
 const score=(s.risk==='urgent'?1:0)+s.proof+corroboration-Number(s.delays>=3);
 s.arrest=s.risk==='delayed'||score>=3?'delay':score>=2?'question':'arrest';
 note(s,s.arrest);
}
function act(s,input){
 if(s.at>=8)return;
 const a=s.at,raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=raw?intent(s,raw):{choice:input},i=d.stray?0:d.choice;
 if(i===undefined){
  if(!raw)return;
  const k=d.topic||'odd';
  if(a<=5&&!away(s)&&['odd','threat','forge','rebuff'].includes(k))s.delays++;
  s.aside={action:raw,at:a,topic:k,text:reply(s,k)};
  s.total++;s.asides++;
  if(s.charges===3){
   s.history.push({main:true,at:a,text:reading(s),action:''},s.aside);
   s.at=8;s.outcome='dismissed';s.aside=null;
  }else s.history.push({...s.aside});
  return;
 }
 if(!Number.isInteger(i)||!options(s)[i])return;
 const action=raw||options(s)[i],text=reading(s);
 s.aside=null;s.asides=0;
 if(a===7&&!s.waiting){
  s.history.push({at:a,main:true,text,action:''});
  s.waiting=true;s.listened=i===1;s.strayed=!!d.stray;
  s.history.push({at:a,dialogue:true,action,text:reading(s)});
  return;
 }
 if(a===7){
  s.history.find(x=>x.at===a&&x.main).action=action;
  if(!s.strayed)note(s,'sound');
  s.outcome='complete';
 }else s.history.push({main:true,at:a,text,action});
 if(a===0&&i===0&&!away(s))s.proof++;
 if(a===3)s.warning=i===1;
 if(a===4&&s.warning&&i===1){s.disclosed=true;note(s,'breach')}
 if(a===5)decide(s,i);
 s.trail.push(i);s.at++;
}
