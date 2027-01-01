// Within Earshot. Times are story time. Looking through the house costs no turns.
const rooms=[
 ['Excellent hearing','The gallery'],['A compliment','Mary’s doorway'],['Half-past four','Mary’s doorway'],
 ['The third finger','Mary’s doorway'],['The adjoining room','Cynthia’s doorway'],['An unkindness','Cynthia’s doorway'],
 ['A visitor','Cynthia’s doorway'],['Two confidences','The gallery'],['An omission','The gallery']
];
const evidence={
 experiment:['The experiment','From the baize door one could hear a fly at the window. One could not hear the bedside table fall in Emily’s room.'],
 clock:['The alarm','The little hand was set midway between four and five. I should have thought twice about marrying into a family which rose at such an hour.'],
 glove:['A gardening glove','The seam had been let out to accommodate a wedding ring. Mary still wore it.'],
 baize:['The green door','Thick baize, a felt strip along the sill and a spring to pull it shut. A great convenience to anyone wishing to sleep.'],
 mary:['Mary’s account','She was dressing in her own room for the dairy. She heard the table fall in Emily’s room and went to wake Cynthia.'],
 doubt:['The distance','In Mary’s place I could not have heard what she said she heard. I had yet to put her in mine.'],
 door:['The communicating door','A step from Cynthia’s bed to Emily’s room. The bolt was on Emily’s side.'],
 thread:['In the bolt','A tiny triangle of green stuff caught in the bolt on Emily’s side. A torn edge, no more.'],
 confidence:['Strictly between ourselves','Mary had been in Emily’s room. I had given my word to go no further.'],
 china:['The saucer','Five dozen of one pattern at Styles. A saucer without its cup was a melancholy sight, but hardly an identification.'],
 sleep:['Cynthia’s account','She slept through the crash. Mary had to shake her awake.'],
 cuff:['Blue cotton','Cynthia had mended Lawrence’s cuff with blue cotton. He had other shirts. He went on wearing that one.'],
 returned:['A small commission','Cynthia wanted Lawrence to know she had some white cotton now. I was to say it quite casually.'],
 visit:['An evening caller','Dr Bauerstein came to Styles last night after dinner, covered in mud. I saw him myself.'],
 message:['My message','I made certain that Poirot knew of Dr Bauerstein’s visit before I made my report.'],
 cup:['Lawrence’s fear','He told me he had ground up the cup because he thought it might be Cynthia’s. He had never asked her.'],
 laughter:['An engagement of very short duration','I proposed. Cynthia laughed. I believe it did her a great deal of good.']
};
function fresh(){return {version:1,at:0,trail:[],clues:['experiment'],history:[],aside:null,asides:0,total:0,ms:0,
 alive:false,risk:'urgent',arrest:'delay',charges:0,outcome:'',waiting:false}}
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(!knows(s,k))s.clues.push(k)}
function inherit(s,vii,cup){
 for(const k of ['risk','alive','arrest','strayed','disclosed'])s[k]=vii[k];
 s.published=vii.prior?.record==='published';
 s.toldJohn=cup?.report==='confidence';
 s.admitted=!!cup?.admitted;
 if(cup?.confidence)note(s,'cup');
 if(vii.clues.includes('door'))note(s,'baize');
 return s;
}
function hourVIII(s){
 // VII ends five minutes after Hastings takes his post. Keep IX's departure fixed.
 const endVII=({imminent:723,urgent:727,delayed:779}[s.risk]||727);
 const m=endVII+(s.strayed?3:0)+[0,2,3,4,6,8,9,11,13][s.at];
 return (Math.floor(m/60)%12||12)+'.'+String(m%60).padStart(2,'0')+(m<720?' am':' pm');
}
const voiceVIII=s=>s.at===0?0:s.at<=3?1:s.at<=6?2:3;
const crossed=s=>knows(s,'doubt')||knows(s,'confidence');
function options(s){
 switch(s.at){
 case 0:return ['Knock at Mary’s door and ask for a word.','Take the long way round to Mary’s room.'];
 case 1:return ['“Mary, what woke you this morning?”','Compliment Mary on her hands.'];
 case 2:return [crossed(s)?'Ask Mary why she went to Cynthia first.':'Tell Mary about our experiment.','Ask Mary how hard it was to wake Cynthia.'];
 case 3:return ['Thank Mary and go to Cynthia’s door.',...(crossed(s)?[]:['Tell Mary what I heard in the gallery.'])];
 case 4:return ['“Cynthia, did you hear the crash?”','“Whom did you see when you woke?”'];
 case 5:return ['“What has Lawrence done to make you think so?”',knows(s,'cup')?'Describe a man who tried to protect a girl. Omit the names.':'“What ought Lawrence to have done?”'];
 case 6:return ['Leave Cynthia and find Poirot in the gallery.',...(knows(s,'returned')?[]:['“Shall I give Lawrence a message?”'])];
 case 7:return s.waiting?[knows(s,'message')?'Ask Poirot what he made of my news about the doctor.':'Mention Dr Bauerstein’s muddy boots in passing.']:
 ['Tell Poirot why I doubt Mary’s account.','Tell Poirot about Cynthia and Lawrence.','Ask Poirot how Cynthia could sleep through it.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function reading(s){
 const t=s.trail;
 switch(s.at){
 case 0:return (s.strayed?'I upset the table with such vigour that I was quite sure I had broken it. When I got back to the baize door Poirot was consulting his watch.\n“Do you intend to begin soon, Hastings?”':
 (s.parent?'“Twice,” repeated Poirot.':'“I upset the bedside table in Emily’s room,” said Poirot. “Twice.”')+'\n“Well, what on earth does that prove?”\n“That you have excellent hearing.”\n“But I heard nothing!”\n“Precisely.”')+
 (s.alive?'\nFrom the far end of the gallery came a perfectly audible demand from Emily that we should desist.':'')+
 '\n“Now, my friend, be so good as to discover whether Mrs Cavendish is similarly afflicted.”';
 case 1:return (t[0]?'I counted forty-seven paces from Emily’s door to Mary’s. I took the last six rather slowly.':'Mary was at her dressing-table, peeling off the second of her gardening gloves.')+
 (s.disclosed?'\n“Is there anything else you would care to tell the household about my husband, Captain Hastings?” She gave me no assistance whatever.':s.published?'\n“I have seen your account of John’s walk,” she said. “I wonder if I shall be in the next one.”':'\nShe looked up. I had prepared an exceedingly tactful opening. For the life of me I could not think what it was.');
 case 2:return (t[1]?'“I have always admired your hands,” I began.\n“How fortunate. Here is a glove. Hold it.”\nI fell back upon the events of the morning.':'“My alarm, of course. I milk at five.”')+
 '\n“At half-past four I got up. I was dressing here when I heard that dreadful crash. The table in Emily’s room. I went at once to wake Cynthia.”\n“Here?”\nShe glanced about her. “It is where I dress.”';
 case 3:return (t[2]?'“I shook her till my arms ached. She opened her eyes at last and asked me if it was Sunday.”':s.repeated?'“Because she sleeps next door to Emily. What would you have done?”':experiment(s))+
 '\nShe turned back to her glass. “Cynthia is in her room, if you wish to ask her.”';
 case 4:return 'I knocked at Cynthia’s door, the next along from Emily’s. Cynthia sat on the bed, turning an empty saucer in her hands.\n“Do come in. Or rather, stay just there. If you come in you’ll sit on my best hat.”\nOn the only chair lay a straw hat with a quite enormous cherry on it.';
 case 5:return (t[4]?'“Mary. She was shaking me dreadfully. I hadn’t heard a thing.”':'“No. Isn’t it awful? Right against that very wall, and I slept till Mary shook me.”')+
 '\n“I asked Lawrence whether he thought I could possibly have slept through it. Do you know what he did? He walked straight out of the room.”\nShe turned the saucer round.\n“He dislikes me exceedingly.”'+
 (knows(s,'cup')?'\nI thought of that heel grinding a cup to powder.'+(s.toldJohn?' I had already told one person too many.':''):s.admitted?'\nI remembered how carefully he had ground the china under his heel.':'\n“Does he?”');
 case 6:return (t[5]?(knows(s,'cup')?'“You’ve left out the wrong name,” she said, quite low. “I could have guessed the girl’s.”':'“He might have stayed. I didn’t want him to say anything clever.”'):
 '“Yesterday I mended his cuff. I had only blue cotton. He said it didn’t matter. This morning he hid it the instant he saw me.”\n“But he had put the shirt on again?”\nShe looked up quickly.')+
 '\nShe looked down at the saucer. “If only I’d gone to bed early! I sat up half the evening getting the mud off Dr Bauerstein’s coat.”\nI remembered the extraordinary figure he had cut after dinner.';
 case 7:if(s.waiting)return [
 '“The poor woman must have been in quite another part of the house,” I concluded.\n“And you have come all this way to tell me how sorry you are for her.”',
 '“She is convinced he detests her.”\n“Has she asked him?”\n“Of course not!”\n“And he, I imagine, has been equally thorough.”',
 '“One young lady sleeps through a crash next door,” said Poirot. “Another hears it through half the house. And which do you disbelieve?”\nI was rather distressed to find how much my answer depended upon which I had seen last.'
 ][s.theory]+'\n“Mon ami, everyone in this house is a liar! And what do they all lie to conceal?”\n“Murder?”\n“L’amour, Hastings! L’amour!”';
 return (s.arrest==='arrest'?'Poirot was at the telephone in the gallery. “Then have the girls brought to Inspector Japp at once. An arrest can be undone.” He hung up.':s.arrest==='question'?'“Mr Inglethorp is still at the station, of his own free will,” said Poirot, replacing the receiver in the gallery. “It is an expression of which Japp is very fond.”':'I found Poirot watching Alfred from the gallery window. He drew me well away from the stairs.')+
 (s.performance?'\n“Incidentally, Hastings, you can be heard quite distinctly from downstairs.”':'')+
 (knows(s,'returned')?'\nI had promised to deliver a message. It seemed to me a pity to spoil it by explaining it.':'')+
 '\n“Well, my friend? What have you learnt?”';
 default:return ending(s);
 }
}
function experiment(s){
 return 'I described our experiment. Mary got as far as the third finger of her glove.\n“Did you indeed?”\n“'+(s.strayed?'Poirot heard':'I heard')+' absolutely nothing.”\nShe began to put the glove on again.';
}
function endTitle(s){return s.outcome==='dismissed'?'The next train':knows(s,'message')?'A wasted reproach':'A trifling omission'}
function ending(s){
 if(s.outcome==='dismissed')return '“Three charges, Hastings,” said John. “I shall spare you the trouble of making a fourth.”\nMy bag was in the hall. So was my hat.';
 if(knows(s,'message'))return '“I was preparing, Hastings, to be very angry with you for neglecting to mention Dr Bauerstein.”\n“But I did mention him.”\n“Exactly! You have spoilt a magnificent reproach.”\nHe took up his hat. “The motor is already here. We go to Tadminster. I have a question to ask about the coffee.”';
 return '“Talking of love,” I said, “you should have seen Dr Bauerstein here last night. Mud up to his ears.”\n“He was WHERE?”\n“At Styles. After dinner.”\n“And since when have you known this?”\n“Since last night, of course.”\nPoirot put on his hat, took it off, and put it on again back to front.\n“Get the motor, Hastings. Immediately!”';
}
function nudge(s){return s.at===8?0:Math.min(3,Math.max(s.asides,s.ms>=260000?3:s.ms>=205000?2:0))}
function promptVIII(s,lv){
 if(lv===3)return options(s)[0];
 return (lv===1?['Poirot looked towards Mary’s door.','Her hand rested on the alarm clock.','I thought of the long gallery.','Mary held the door for me.','She waited for my question.','The saucer turned very slowly.','Poirot would be waiting.','Poirot raised one eyebrow.']:
 ['I had better see Mary.','I wanted her account of the morning.','What had Mary heard?','Cynthia was just down the passage.','What had Cynthia heard?','I ought to ask her about Lawrence.','It was time to find Poirot.',s.waiting?'There was still the matter of the doctor.':'I owed Poirot an account.'])[s.at];
}

function intent(s,raw){
 const q=raw.toLowerCase().replace(/’/g,"'").trim(),a=s.at,v=voiceVIII(s);
 const topic=topic=>({topic}),pick=choice=>({choice});
 const i=options(s).findIndex(x=>x.toLowerCase().replace(/’/g,"'")===q);
 if(i>=0)return pick(i);
 if(/\b(threaten|strike|punch|shoot|slap|stab|kiss|grope|undress|fuck\w*|shit|sex|naked|strangle|kick|assault|bastard|bitch|rape|strip|shag)\b/.test(q)||/^(?:i |i will |i'll )?kill\b/.test(q))return topic('rebuff');
 const charge=/\b(accuse|denounce|blame|guilty|murderer|killer|culprit|did it|poisoned|murdered|killed|arrest)\b/.test(q)&&
 /\b(you|she|he|her|him|mary|lawrence|cynthia|john|alfred|evie|howard|evelyn|dorcas|raikes|wilkins|poirot|bauerstein|doctor|cavendish|inglethorp|mace|japp)\b/.test(q);
 const privateTheory=/\?|^(?:was|is|did|has|could|would)\b|\b(ask|think|wonder|theory|perhaps|suspect|privately|private|quietly|notebook|might|could|didn't|don't|not|never|why|whether|is it|if)\b/.test(q)||a===7&&!/public|shout|announce|police|everyone/.test(q);
 if(charge)return topic(privateTheory?'hunch':'charge');
 if(a===7&&s.waiting&&/bauerstein|baurstein/.test(q))return pick(0);
 if(/\b(propos(?:e|ing)|marry|marriage|wed|my wife|hand in marriage)\b/.test(q)&&!/lawrence|john|alfred/.test(q))return topic(v===2?'propose':v===1?'flirt':'wedding');
 if(/bauerstein|baurstein|muddy|doctor.*(visit|evening|night|dinner|here|styles)/.test(q)){
  if(v===0||v===3||/send|wire|message|note|tell poirot|inform poirot/.test(q))return topic('message');
  return topic('visitor');
 }
 if(/\b(bolt|latch|green (scrap|cloth|thread|fabric|stuff)|armlet)\b/.test(q)&&/inspect|examine|look|check|search|study|feel|under|inside/.test(q))return topic('bolt');
 if(/connecting door|communicating door|adjoining door/.test(q)&&/inspect|look|check|examine|try/.test(q))return topic('door');
 const move=/^(?:i |please )?(?:move (?:along|on)|continue|go on|leave|wrap up|finish|depart|goodbye|next|thank (?:her|him|you|mary|cynthia))\b/.test(q);
 if(/\b(?:jig|dance|pirouette|cartwheel|somersault|yodel)\b/.test(q))return topic('performance');
 if(a===0&&(move||/mary|cavendish|knock/.test(q)))return pick(/long|count|paces/.test(q)?1:0);
 if(v===1){
  if(/flirt|love you|love mary|beautiful|gorgeous|my feelings|in love with (?:you|mary)/.test(q))return topic('flirt');
  if(/examine.*glove|ring|check.*glove/.test(q))return topic('glove');
  if(/clock/.test(q)&&/check|look|examine/.test(q))return topic('clock');
  if(a===1&&/hand|compliment/.test(q))return pick(1);
  if(a===1&&(move||/woke|hear|heard|table|alarm|morning|crash|dairy|wake|where/.test(q)))return pick(0);
  if(a>=2){
   const discretion=/between us|privat|quietly|discreet|confidence|secret|no one|nobody|won't tell|word of honour|promise|keep .*name|i shall not|in confidence/.test(q);
   const position=/emily|inglethorp|next door|bolt|green|room|bedside|other wing|where were you/.test(q);
   const proof=/couldn.?t|could not|impossible|experiment|nothing|inaudible|baize|too far|cannot|can't hear|didn't hear|could never|i heard|poirot.*table/.test(q);
   if(discretion&&position&&(knows(s,'thread')||knows(s,'door')&&crossed(s)&&proof)&&!s.disclosed&&!s.published&&!s.rude)return topic('confidence');
   if(discretion&&position||/where were you|in emily|bolt|green|armlet/.test(q))return topic('evade');
   if(a===3&&(move||/^(?:i )?(?:go|walk|find|see|visit|call on|knock|head|leave).*cynthia/.test(q)))return pick(0);
   if(a===2&&/cynthia|shake|sleep|asleep/.test(q))return pick(1);
   if(a===2&&move)return pick(0);
   if(proof||/experiment|table|gallery|crash|sound|hear|heard/.test(q))return a===2&&!crossed(s)?pick(0):topic('experiment');
  }
  if(/john|raikes|husband/.test(q))return topic('john');
  if(/cynthia|wake|shake/.test(q))return topic('shake');
 }
 if(v===2){
  if(/saucer|china|inspect.*cup/.test(q))return topic('china');
  if(/cotton|stitch|cuff|mend|shirt|sew/.test(q))return topic('cuff');
  if(a===6&&(move||/^(?:i )?(?:go|walk|find|see|visit|return|head|leave|join|report|debrief).*poirot/.test(q)))return pick(0);
  if(/message|tell lawrence|pass .*on|word for him/.test(q))return topic('returned');
  if(a===4&&(move||/mary|hear|heard|wake|woke|asleep|sleep|crash|shake|morning|table/.test(q)))return pick(/who|whom|mary/.test(q)?1:0);
  if(a===5&&(move||/why|what|dislike|hate|done/.test(q)))return pick(/should|ought|protect/.test(q)?1:0);
  if(/lawrence|loves?|likes?|care for|sweet on|fond|protect|cup/.test(q))return topic('heart');
  if(/sleep|wake|woke|heard|mary|shake|crash/.test(q))return topic('shake');
 }
 if(a===7){
  if(s.waiting&&(move||/doctor|boots|mud|motor|dinner/.test(q)))return pick(0);
  if(!s.waiting){
   if(/lawrence|love|heart|protect|cotton|cuff/.test(q))return pick(1);
   if(/mary|account|liar|experiment|table|couldn't|heard|gallery/.test(q))return pick(0);
   if(/cynthia|slept|sleep|drug|narcotic/.test(q))return pick(2);
  }
 }
 if(/murder|poison|suspicion|accomplice|double jeopardy|spy|espionage|bromide|strychnine/.test(q))return topic('hunch');
 return {};
}
function reply(s,k){
 const v=voiceVIII(s),again=s.history.some(e=>e.topic===k);
 switch(k){
 case 'performance':if(s.at<7)s.performance=true;return v===1?'Mary went to the door and shut it. “I was thinking of you,” she said.':v===2?'Cynthia placed the saucer on the floor. For an instant I was touched. Then I realised she was inviting contributions.':'“Once more, Hastings. I wish to see if the people in the other wing object.”';
 case 'charge':s.charges++;return s.charges===3?'I had made a third charge without evidence.':s.charges===2?'“That is twice, Captain Hastings. One more accusation without evidence and you leave Styles on the next train.”':'“On what evidence?”\nIt was a reasonable question. I wished I had put it to myself a little earlier.';
 case 'hunch':return 'I put the notion down in my private book. It looked rather less conclusive in ink.';
 case 'rebuff':s.rude=true;return v===1?'“When you are quite yourself again, Captain Hastings, you may ring.” She put me on the other side of the threshold.':v===2?'“I work in a hospital, Captain Hastings. I can get you seen to.” I apologised at once.':'“No, Hastings.” He consulted his watch. “That was the whole of my reply.”';
 case 'propose':
  if(again)return '“You mustn’t go on doing it, you know. People will begin to expect it of you.”';
  note(s,'laughter');return 'For one awful instant I thought she was going to cry. Then she laughed till she had to put the saucer down.\n“Oh, you dear! No, of course not. But I shall always remember that you asked me just when I needed it.”';
 case 'wedding':return '“You have forgotten to bring the lady,” said Poirot.';
 case 'flirt':return '“I had no idea I had given you that impression, Captain Hastings. I am very sorry.”\nIt was the apology that finished me.';
 case 'message':
  if(knows(s,'message'))return '“Once, Hastings, is enough.” It was the first time I had known him object to a fact being repeated.';
  note(s,'visit');note(s,'message');return v===1||v===2?'I scribbled a line about the doctor’s visit and gave it to Dorcas for Poirot. She returned with a pencilled request for the exact hour.':'“Dr Bauerstein was here last night?” Poirot looked at me very hard. “Thank you, Hastings. One moment.”\nHe went to the telephone and ordered a motor.';
 case 'visitor':note(s,'visit');return '“You surely remember him, Captain Hastings? You asked if he’d come by road or by river.”';
 case 'bolt':
  note(s,'door');
  if(s.at<2)return 'The bolt was on Emily’s side. I wanted to hear Mary’s account before going any further.';
  note(s,'thread');return evidence.thread[1]+' I left it exactly where it was.';
 case 'confidence':
  if(again)return '“I think, Captain Hastings, that we agreed you would not ask me why.”';
  note(s,'confidence');note(s,'doubt');return '“You will give me your word? Even if John asks you?”\nI gave it.\n“I was in Emily’s room.”\nI waited.\n“That was the whole of your question, Captain Hastings.”';
 case 'evade':return s.disclosed||s.published?'“Privately? As privately as you spoke of my husband?”':'“I wonder which you want of me, Captain Hastings. An answer, or an explanation?”';
 case 'experiment':if(crossed(s))return '“You have already told me, Captain Hastings. I heard you quite distinctly.”';
  note(s,'doubt');return experiment(s);
 case 'john':return '“How odd that you should ask me. I was about to ask you.” I let the matter drop.';
 case 'shake':return v===1?'“Hard enough to make her cross with me. I was so relieved when she was cross.”':'“She shook me by both shoulders. I was quite rude to her, I’m afraid.”';
 case 'cuff':note(s,'cuff');return '“How on earth did you know I did it? I ought to have used white.”\n“Did he complain?”\n“No. He wore it.” She said the last three words over again, to herself.';
 case 'returned':
  if(again)return '“Quite casually, mind.” I rehearsed it. “Oh, dear,” she said.';
  note(s,'cuff');note(s,'returned');return '“Only that I’ve got some white cotton now, if he’d like his cuff done properly.”\nI had reached the door before she added, “You won’t make it sound as though I’d asked you?”';
 case 'heart':return '“Supposing he did care for me,” she said, “why won’t he let me be any comfort to him?”\nIt struck me that I had been considering the wrong person’s unhappiness.';
 case 'door':case 'clock':case 'glove':case 'china':note(s,k);return evidence[k][1];
 default:return ['Poirot let me finish. He then opened the door to see if anyone else had heard me.','Mary studied the empty fingers of her glove. “I am afraid you will have to do the other hand yourself.”','“Do you often do that?” asked Cynthia. I was obliged to admit that I had never tried it before.','Poirot drew a very small square in his book. I had the uncomfortable feeling that he had put me in it.'][v];
 }
}
function act(s,input){
 if(s.at>=8)return;
 const a=s.at,raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=raw?intent(s,raw):{choice:input};
 if(d.choice===1&&(a===3||a===6)&&options(s)[1]){
  d.topic=a===3?'experiment':'returned';
  delete d.choice;
 }
 const i=d.choice;
 if(i===undefined){
  if(!raw&&!d.topic)return;
  const action=raw||options(s)[input],k=d.topic||'odd',text=reply(s,k);
  s.aside={at:a,action,topic:k,text};s.asides++;s.total++;
  if(s.charges===3){
   if(!s.waiting)s.history.push({main:true,at:a,text:reading(s),action:''});
   s.history.push(s.aside);s.at=8;s.outcome='dismissed';s.aside=null;
  }else s.history.push({...s.aside});
  return;
 }
 if(!Number.isInteger(i)||!options(s)[i])return;

 const action=raw||options(s)[i],text=reading(s);
 s.aside=null;s.asides=0;
 if(a===7&&!s.waiting){
  s.history.push({at:a,main:true,text,action:''});
  s.theory=i;s.waiting=true;
  s.history.push({at:a,dialogue:true,action,text:reading(s)});return;
 }
 if(a===7){
  s.history.find(e=>e.at===7&&e.main).action=action;
  s.outcome='complete';
 }else s.history.push({at:a,main:true,text,action});
 if(a===1)note(s,'mary');
 if(a===2&&i===0){s.repeated=crossed(s);note(s,'doubt')}
 if(a===4)note(s,'sleep');
 if(a===5){note(s,'visit');if(!i)note(s,'cuff')}
 s.trail.push(i);s.at++;
}
