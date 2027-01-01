// XII. Only authored events change the verdict, charges or the public reconstruction.
const rooms=[
 ['The parcel','Kensington','3.02 pm'],['Places, please','The drawing room','3.05 pm'],
 ['Within earshot','The communicating door','3.08 pm'],['The last dose','On the green baize','3.12 pm'],
 ['A disappointment','Two appointments','3.16 pm'],['The first warning','The drawing room','3.18 pm'],
 ['An unsent letter','The mantelpiece','3.21 pm'],['One question','The drawing room','3.23 pm'],
 ['Two chairs','Kensington','3.35 pm']
];
const people=['John','Mary','Lawrence','Cynthia','Alfred','Evelyn','Bauerstein','Dorcas'];
const means=['Coffee','Cocoa','Tonic','Phial'];
const evidence={
 hall:['The hall table','The post lay where anyone coming in might take it.'],
 dining:['The dining room','John sat with his back to the window. He ought to have been here today.'],
 piano:['A ring on the piano','Dr Bauerstein had coffee at Styles. We had forgotten to count him.'],
 silver:['The pantry','On Monday the bell from Emily’s room was out of order. It was mended on Tuesday.'],
 clock:['The alarm clock','Mary was due at the dairy at five. Her alarm was set for half past four.'],
 baize:['The baize door','Even the keyhole has its own little felt flap.'],
 door:['The communicating door','It bolts on Emily’s side. Only Mary had tried it before the room filled with people.'],
 thread:['The bolt','The green thread matches a tear in Mary’s land armlet.'],
 mary:['The account','Mary said she heard a crash from her own room.'],
 sleep:['Next door','Mary had to shake Cynthia awake.'],
 experiment:['The experiment','Poirot had the table overturned. Nothing could be heard in Mary’s wing.'],
 confidence:['My promise','I had given Mary my word that I would keep her confidence.'],
 cup:['My discovery','I took the seventh cup out of the brass vase in the hall.'],
 sugar:['A matter of taste','Six cups with sugar. Cynthia never takes it.'],
 monday:['The intended night','I had put the broken bell and the empty bed next door together before John was arrested.'],
 trap:['My conjecture','I had wondered whether Alfred hoped to keep his alibi until his trial.'],
 love:['The blue stitches','Lawrence trusted me with the reason he had been so afraid for Cynthia.'],
 check:['The parcel','At my request the postman was questioned. He could not put the parcel in John’s hands.'],
 alibi:['Six o’clock','Flo recognised Alfred on the lane while a man in his clothes was buying poison. John was waiting alone at the spinney.'],
 packet:['The wardrobe','Evie found a wrapper from the theatrical costumiers on John’s wardrobe. It was addressed to Lawrence.'],
 farm:['Mrs Raikes','It was Evie who put me on to the farm. Had she ever seen Alfred there with Mrs Raikes?'],
 admitted:['Mary’s explanation','Mary wanted a letter she believed would settle the question of John and Mrs Raikes.'],
 broken:['The broken cup','Lawrence ground the fragments under his heel. He thought the cup might be Cynthia’s.'],
 seventh:['The seventh cup','Cynthia’s missing cup contained a sleeping draught. Mary hid it in the brass vase in the hall.'],
 pan:['The saucepan','A second analysis of the cocoa showed a sleeping draught. No strychnine.'],
 blue:['The blue phial','The purchase at Mace’s made a splendid case against a man with a splendid alibi.'],
 amber:['The tonic','Wilkins confirmed that his prescription contained a medicinal quantity of strychnine.'],
 dose:['The last dose','The danger lay in the last of the tonic, intended for Monday. Emily missed her dose that night.'],
 acquit:['An excellent defence','Alfred wanted his alibi discovered only at his trial. He counted on an acquittal protecting him against a second trial for the same crime.'],
 letter:['The last link','Alfred’s letter to Evelyn explains the change of night. He credits her with the plan.'],
 glove:['Inside the glove','E. H. in two hands. The little initials inside were Emily’s work.']
};
const knows=(s,k)=>s.clues.includes(k);
function note(s,k){if(evidence[k]&&!knows(s,k))s.clues.push(k)}
function fresh(){
 return {version:1,at:0,trail:[],clues:['mary','experiment','sleep','alibi','packet','farm'],history:[],aside:null,asides:0,total:0,charges:0,ms:0,waiting:'',outcome:'',alive:false,draft:{},strips:0,pressure:0};
}
function inherit(s,xi,vii,vi,iii){
 for(const k of ['alive','defence','lawrenceHelped','loveDisclosed','removed','fallen','late','vouched','disclosed'])s[k]=xi[k];
 for(const k of ['cup','sugar','love','confidence','monday','check','thread','baize','door','clock'])if(xi.clues.includes(k))note(s,k);
 if(vii?.clues.includes('trap')||vi?.clues.includes('trap'))note(s,'trap');
 s.reversed=!!vii?.strayed;s.told=!!iii?.admitted;s.arrest=vii?.arrest||(xi.late?'arrest':'delay');
 if(xi.sealed&&typeof xi.theory==='string')s.sealedText=xi.theory.slice(0,240);
 return s;
}
const locationXII=s=>s.at===6&&s.waiting?'The letter':s.waiting==='emily'?'Mrs Inglethorp':s.at===2?'The drawing room':rooms[s.at][1];
const privateXII=s=>s.at===0||s.at>=4||s.at===3||!!s.waiting;
function nudge(s){return s.at===8?0:Math.min(3,Math.max((s.at===5||s.at===3)&&!s.waiting?1:0,s.asides,s.ms>=380000?3:s.ms>=300000?2:0))}
function promptXII(s,n){
 if(s.at===5&&!s.waiting)return 'Touch a face, then choose a fact to put to Poirot. Or let him continue.';
 if(s.at===6&&s.waiting&&s.strips<3)return 'Tap the highlighted roll to open it.';
 if(s.at===3&&!s.waiting)return 'Touch an exhibit to examine it or put it to Poirot.';
 if(n===3)return options(s)[0];
 return ['Japp held the door for us.','The last chair scraped the floor.','Mary waited for me to speak.','A bottle caught the light.','When would an alibi do him most good?','Poirot picked up the parcel.','Japp cleared a space.','There was a motor waiting outside.'][s.at];
}
const pieces=['Only one day late. She missed her dose.','Your idea about the bromides was a stroke of genius. Once she is dead we shall be free.','Dearest Evelyn,'];
const letterText=()=>[pieces[2],pieces[0],pieces[1]].join('\n');
function options(s){
 const w=s.waiting;
 switch(s.at){
 case 0:return w?['Go into the drawing room with Poirot.']:['Mark my private deduction sheet.','Keep my thoughts to myself.'];
 case 1:return w?['Listen to Poirot’s first question.']:['Watch Miss Howard choose her seat.','Ask how John stands.'];
 case 2:return w?['Look at the five things Poirot sets on the table.']:['Describe the experiment at the baize door.','Reconstruct the night in Styles House.',...(knows(s,'confidence')?['Repeat what Mary told me in confidence.']:[])];
 case 3:
 if(w==='emily')return ['Hear what Poirot has to say to Alfred.'];
 if(w==='dose')return [s.alive?'See what Emily makes of this.':'Hear what Poirot has to say to Alfred.'];
 if(w==='night')return [...(knows(s,'monday')?['Remind him of my deduction about Monday.']:[]),'Compare the broken bell with Cynthia’s night away.','Ask why the day mattered.'];
 return ['Ask Poirot to account for the five objects.',...(s.examined?['Point to '+evidence[s.examined][0].toLowerCase()+'.']:[])];
 case 4:return w==='answered'?['Ask who went to the chemist’s.']:w==='hint'?['“He meant to save his alibi for the jury!”','Let Poirot finish the argument.']:['Ask when Alfred wanted the truth to come out.',...(knows(s,'trap')?['Remind Poirot of my conjecture about a trial.']:[]),'Suggest he was protecting somebody.'];
 case 5:return w?['See what Poirot brought back from Styles.']:['Let Poirot follow the evidence.','Review the facts in my notebook.'];
 case 6:return !w?['Watch Poirot untie the parcel.']:s.strips<3?['Unroll '+['the first strip.','the next strip.','the last strip.'][s.strips]]:['Look up from the letter.'];
 case 7:return !w?['Watch Miss Howard.','Ask what this means for John.']:w==='john'?['Turn to Miss Howard.']:['Stay until they have gone.'];
 default:return ['Read my account','Play this chapter again'];
 }
}
function disguiseReply(sheet){
 const words=(sheet.text||'').replace(/\b(?:as|impersonat(?:ed|ing|es?))\s+(?:mr\.?\s+)?(?:alfred|inglethorp)\b/gi,'');
 // Ask for evidence without confirming the culprit before the reconstruction.
 if(/\b(evelyn|evie|howard|john|mary|lawrence|cynthia|dorcas|bauerstein|alfred)\b/i.test(words))
  return '“And what would you show a jury, Hastings, to prove who wore the beard?”';
 return '“Very good. The clothes, certainly. But the person inside them?”';
}
function greeting(s){
 if(!s.sheet)return '“Nothing to tell me, Hastings?”\n“I prefer to hear your conclusions first.”\n“A precaution which, if generally adopted, would put an end to a great many books.”';
 const g=s.sheet,both=g.lead==='Alfred'&&g.ally==='Evelyn',pair=both||g.lead==='Evelyn'&&g.ally==='Alfred';
 return (pair&&g.method==='Tonic'?'He read the page twice. I saw him turn it over in search of something on the back.\n“Who has been to see you since I went away?”\n“Nobody.”\nHe took off his hat to me. We were alone in the passage.':
 pair?'“Both of them?” He looked at me with a new respect. “You must admit you have made rather an odd couple of them.”':
 g.method==='Tonic'?'“How long,” he asked, “had that bottle stood on her table before it occurred to you to suspect it?”':
 g.lead==='Alfred'||g.ally==='Alfred'?'“Ah, yes. A gentleman whose innocence it has cost us a great deal of trouble to establish.”':
 g.lead==='Evelyn'||g.ally==='Evelyn'?'His pencil stopped beside Miss Howard’s name. “You have known her a much shorter time than I have, Hastings. It may be an advantage.”':
 g.text&&!g.lead&&!g.ally?'“You prefer to put it in your own words. Quite right. The police have a form for everything except an idea.”':
 (g.lead||g.ally||g.method)?'Poirot covered the names with one exceedingly neat thumb.\n“Now tell me, Hastings, if I remove the names, how much of your case remains?”':'“You have left yourself room for improvement,” said Poirot, handing it back.')+
 (s.reason?.timing?' \nHe tapped my last sentence. “You have considered the use a man might make of the courts. Very few people do.”':'')+
 (s.reason?.disguise?'\n'+disguiseReply(g):s.reason?.delay||g.night==='Monday'?'\nHe underlined the date. “I am glad you have given me two evenings to work with.”':'');
}
function reading(s){
 const w=s.waiting;
 switch(s.at){
 case 0:return w?greeting(s):'At three on Sunday afternoon a motor horn sounded beneath our windows. It went on sounding until Mary came out on the balcony. Then it played a little tune.\nPoirot had returned. He brought Inspector Japp, a parcel tied up with string and an air of such intolerable satisfaction that I knew at once the case was solved.\n“Quick, Hastings! Before they come in. '+(s.sealedText?'Have you the page you folded up last night?':'Put down your solution. I shall be the only person to see it.')+'”';
 case 1:
 if(w==='john')return (s.defence==='strong'?'“Your note to Sir Ernest did John a very good turn. Indeed, it presents me with a difficulty.”\n“What difficulty?”\n“The jury may get there first.”':s.removed?'“The papers were very full of the proceedings. Especially the proceedings of Captain Hastings.”':'“The jury have till Monday. I propose to save them a journey.”')+'\nJapp took up a position by the door.';
 if(w)return '“I won’t sit in the same room with that man,” said Evie.\nI fetched her a chair at the further end. She thanked me, put her bag on it and sat down beside Alfred.';
 return '“A little family party,” said Poirot. He made a bow which included even the clock.\nDorcas and Annie were at the window. '+(s.alive?'Emily had taken the best chair. ':'')+'There was one chair too many.\n“I put it out for John,” Mary said. “How very stupid of me.”\nNobody volunteered to take it away.';
 case 2:
 if(w)return (s.brokeWord?'Mary looked at me. “I see. I thought it was only you I had told.”':s.reversed?'“You overturned the table yourself, Hastings. From the far side of the baize door I heard nothing.”':'“And when I overturned that table, Hastings, what did you hear?”\n“Nothing whatever.”')+
 '\nMary slipped off her wedding ring.\n“I was in Emily’s room. I went through Cynthia’s door. I thought Emily had a letter about John and Mrs Raikes. I meant to read it.”\nShe looked round the room. “I put a sleeping draught in Cynthia’s coffee. And in Emily’s cocoa. When they said poison, I thought for one dreadful minute—”\n“Madame,” said Poirot gently, “you have told us a lie. You have also told us how to save your husband.”';
 return '“Mrs Cavendish heard the bedside table fall. I accept that absolutely.”\nMary raised her head.\n“Where I differ from Madame is in the matter of a few yards. She says she heard it from her bedroom.”\nHe turned to me. “We made a little experiment, did we not?”'+(knows(s,'confidence')?'\nI had given her my word.':'');
 case 3:
 if(w==='emily')return '“You owe your presence here, madame, to the gentleman beside you. It was Hastings who got that bottle to Dr Wilkins.”\n“I am aware of it. I have already thanked him.”\n“Indeed?”\n“I sent him some marmalade.”';
 if(w==='dose')return (s.caughtMonday?'“Just so. You had seen the importance of Monday before the police took John.”':s.linkedNight?'“Precisely. Monday. A dead bell. An empty bedroom next door.”':'“On Monday the bell was out of order and Cynthia was away. No one was to hear a thing.”')+
 '\n“Only Emily went out in a hurry on Monday and missed her dose. On Tuesday the bell had been mended, Cynthia was back and somebody had made a very dangerous mistake.”\n“What mistake?”\n“He wrote a letter.”';
 if(w==='night')return (s.methodRight?(s.sheet?.method==='Tonic'?'“You marked it on your paper before I had taken it out of my bag. My compliments, Hastings.”':'“Yes, Hastings. The very bottle.”'):s.examined&&s.offered?'“A very natural choice. That is what somebody counted upon.”':'Poirot picked up the brown bottle.')+
 '\n“Lawrence crushed a cup to save Cynthia. '+(knows(s,'cup')?'Hastings found her real cup, intact, in the hall vase.':'Her own cup was in the hall vase. Lawrence found it.')+(knows(s,'sugar')?' Hastings had noticed she took no sugar.':'')+' Mary hid it in a panic. The cocoa, too, contained her sleeping draught. Neither contained strychnine. The broken cup, also, was innocent.”\n“Then what was left?”\n“Emily’s own tonic contained strychnine. It was there in small doses. The bromides made it settle at the bottom. All those little doses, waiting for her in the last glass! '+(s.alive?'The dose Wilkins intercepted.':'The dose she swallowed on Tuesday.')+' But when was she meant to take it?”\nHe looked at the little clock. “There was one evening when she could have rung and rung for help.”';
 return 'Poirot uncovered five objects. Lawrence gave a start at the sight of the broken china.'+(s.lawrenceHelped?' He looked towards Cynthia. This time she looked back.':knows(s,'love')?' I knew rather too well whom he was thinking of.':'')+'\n“Which of these, Hastings, was intended to kill Mrs Inglethorp?”\nHe slid the tray towards me.';

 case 4:
 if(w==='hint')return (s.scandal?'“Mrs Raikes? My friend, the gentleman she might compromise is at present on trial for his life.”\n':'')+'“Suppose the milk girls speak on Wednesday. Japp lets his prisoner go. Suppose instead they speak for the first time in the witness box. What must the jury say?”';
 if(w)return (s.solvedTrap?'“Excellent, Hastings.” Japp had the grace to take his hat off to me.':s.guided?'“Just so. Let a jury hear those girls for the first time and what becomes of the Crown’s case?”':'“The jury say, of course, ‘Not guilty.’ And there, for Mr Inglethorp, is the beauty of it.”')+
 '\n“He meant to be tried on the evidence of the chemist, then produce his witnesses. Once acquitted, he believed himself safe from a second trial for the same crime. An arrest alone would never do.”\n'+(s.arrest==='arrest'?'Japp said slowly, “And I had him in the very cell he wanted.”':'“And I was within five minutes of obliging him,” said Japp.')+
 '\n“The powder he was supposed to have bought was never needed. The whole purchase was a performance.”';
 return 'Poirot turned to Alfred. “I owe you an apology. '+(s.arrest==='arrest'?'I was instrumental in securing your release.':'I prevented your coming to trial.')+' It must have been a bitter disappointment.”\nJapp stopped polishing his hat.\n“At six you took particular pains to be recognised on the lane. Afterwards, wild horses would not drag your witnesses’ names from you. Why go to such trouble to procure an alibi you will not use?”';
 case 5:
 if(w)return (s.partner?({farm:'“She told me about Alfred and Mrs Raikes,” I whispered. “It gave him an excuse for holding his tongue.”',packet:'“She found the wrapper,” I whispered. “A remarkably high shelf to begin looking on.”',bluff:'I repeated what Alfred had let slip. Poirot’s eyebrows went up.',slip:'I repeated Evie’s indignant denial. “And you had not mentioned the shop? Excellent.”',mask:'I whispered my idea about the beard. Poirot glanced at Miss Howard’s square shoulders.'}[s.proof]+'\n“Very good, Hastings. Now observe.”'):s.attempt?'“That would account for one thing,” he whispered. “I want the person who arranged two.”':'Poirot took the wrapper between two fingers.')+
 '\n“First we are to suspect Alfred. Then, when the milk girls speak, we are to suspect John. A beard, a convenient parcel, an appointment in a lonely wood. Such industry!”\nHe put away the wrapper. “But a clever theory will not get John out of the dock.”';
 return '“Somebody wore his clothes at the chemist’s. Somebody made sure the police would find a second suspect when the first one failed them.”\nHe bent towards me.\n“Go back to your first day at Styles. Who was it, Hastings, who told you where to look?”\nI looked round the room. I could whisper a name to him, if I had something to go on.';
 case 6:
 if(!w)return (s.spills?'“Emily found a letter. Her husband stole it back. You asked me about the spills, Hastings. I went to Styles to ask them a question myself.”':'“Emily found a letter, Hastings. Her husband stole it back from her despatch-case. Now picture him. A man has a letter in his hand. He hears footsteps. If he burns it, the smell betrays him. If he takes it out, he may be searched. Where does he put it?”')+
 '\nI thought of Emily’s mantelpiece. A little vase full of spills, the twists of paper one uses to light a fire.\n“Quite so. What better place to hide a piece of paper?”';
 if(s.strips===3)return letterText()+'\n\nI had scarcely got the name out when I heard the sharp scrape of a chair behind me.';
 return ['“I found three spills of good writing paper among the twists of newspaper. They had been torn from a single sheet.”\nThree rolls lay on the green baize. Poirot offered me the one in the middle.\n“Gently. It has been rolled a long time.”','“Only one day late,” I read. “She missed her dose.”\n“And that one day,” said Poirot, “gave us this letter.”','At the word “free” I stopped. The little roll at the top, which bore the address, was still curled tight.'][s.strips];
 case 7:
 if(w==='john')return (s.defence==='strong'?'“Sir Ernest had all but got him off,” said Japp. “Now he can get him home.”':'“I’ll get straight on to the Director about Cavendish,” said Japp. “No more nights than I can help.”')+'\nMiss Howard had made no attempt to leave.';
 if(w==='evie')return (s.alive?'Emily held out her hand. Evie took a step towards her, checked herself and put her gardening gloves into it instead.\n“Keep them, Evie,” said Emily.':'Evie was holding her old gardening gloves against her breast.\n“She used to wait up for me,” she said. “However late I got back. I told her a hundred times she needn’t.”')+
 '\n“I suppose you think I didn’t love her.”\nFor once Poirot made no bow.\n“No, mademoiselle. I have never thought that.”';
 return '“Where did you get that? I tore it—”\nAlfred was over the chair before I could move. Poirot took one very short step to the left. Japp received Mr Inglethorp in both arms.\n“Inspector, you wished to arrest this gentleman. I am happy to withdraw my objection.”\nThen the smile went.\n“Alfred Inglethorp wrote that letter. Evelyn Howard wore his beard at the chemist’s. It was she who put us on to Mrs Raikes. She who found the very wrapper she had put on John’s wardrobe. They meant to have Emily’s money, and one another.”\nHe looked at Evie. “You will take them both.”';
 default:return ending(s);
 }
}
function endTitle(s){return s.outcome==='dismissed'?'On the landing':'Two chairs'}
function ending(s){
 if(s.outcome==='dismissed')return '“I gave you my word, Hastings.” Poirot opened the door for me himself.\nI heard the bolt go home. What passed in that room I learnt, with the rest of England, from the papers.';
 return 'When I went back for my notebook the two chairs stood side by side. On one lay Alfred’s handkerchief. On the other, Evie’s gloves.\n'+(s.alive?'Emily had gone upstairs. She had turned back the cuff of one glove.':'I turned back the cuff of one glove.')+'\nE. H. in black thread. And inside, in very small stitches, E. H. again.\nEmily had done the second pair.';
}
const trapWords=q=>/acquitt|acquit\b|double jeopardy|twice|can.t (?:retry|try)|re-?tried|not guilty|autrefois|second trial|save.*(?:trial|jury)|until .*(?:court|trial)|immunit/.test(q);
const proofWords=q=>/rumou?r|farm|raikes/.test(q)?'farm':/wrap|wardrobe|parcel|packet|costum|plant/.test(q)?'packet':/beard|disguis|impersonat|dress(?:ed)? as|chemists?|mace/.test(q)?'mask':'';
function objectKey(q){
 return /tonic|amber|medicine|mixture|bromide|last dose|brown bottle/.test(q)?'amber':/phial|vial|blue bottle|mace|chemist/.test(q)?'blue':/cocoa|saucepan/.test(q)?'pan':/cynthia|intact|seventh|whole cup/.test(q)?'seventh':/coffee|cup|china/.test(q)?'broken':'';
}
const isPublic=q=>/\b(?:i |we )?(?:accuse|denounce|arrest|blame|guilty|did it|murderer|killed|poisoned|murdered|killer|culprit|poisoner)\b/.test(q)&&/\b(?:john|alfred|lawrence|cynthia|evie|evelyn|howard|mary|japp|poirot|dorcas|inglethorp|bauerstein|annie|raikes|he|she|you)\b/.test(q)&&!/(?:\?|suspect|privat|whisper|guess|perhaps|think|theory|wonder|maybe|ask|could|might|don.t|not |didn.t|innocent|^why|^how|^was |^did )/.test(q);
function intent(s,raw){
 const a=s.at,w=s.waiting,q=raw.trim().toLowerCase().replace(/’/g,"'"),pick=choice=>({choice}),topic=topic=>({topic});
 const idx=options(s).findIndex(t=>t.toLowerCase().replace(/’/g,"'")===q);
 if(idx>=0)return pick(idx);
 const ev=/\b(?:evie|evelyn|howard)\b/.test(q),proof=proofWords(q);
 if(a===5&&!w&&ev&&proof&&!/\?|\b(?:ask|watch|question)\b/.test(q)&&/suspect|whisper|privat|accuse|because|tell poirot|it was|she was|she wore|she found|^ev/.test(q))return {candidate:'Evelyn',proof};
 if(a<7&&isPublic(q)&&!(a===0&&!w&&!/shout|everyone|public|accuse|yell|denounce/.test(q))&&!(a===4&&trapWords(q))&&!(a===5&&!w&&!/shout|everyone|public|accuse|yell|denounce/.test(q)))return topic('charge');
 if(/\b(?:punch|swear|spit|threaten|strangle|strike|kiss|strip|grope|fuck\w*|shit|naked|undress|hit|slap|shoot|shout|smash|jump|dance|fart|throw|steal|kick|stab|scream|sex|kill)\b/.test(q))return topic('uproar');
 const move=/^(?:(?:i|please) )?(?:go|listen|move on|continue|next|let poirot|finish|proceed|wait|stay|turn|leave|follow|wrap up|keep quiet|remain silent|say nothing|look up|hear|watch poirot|unroll|unfold|read the letter|open the parcel)\b/.test(q);
 if(a===0&&!w){
  if(move||/keep.*self|reserve|skip/.test(q))return pick(1);
  if(!q.includes('?')&&/suspect|guess|theory|think|murder|poison|alfred|evie|evelyn|howard|acquit|double jeopardy|tonic|medicine|did it/.test(q))return {draft:raw};
 }
 if(a===1&&!w&&/john|trial|verdict/.test(q))return pick(1);
 if(a===1&&!w&&ev)return pick(0);
 if(a===2&&!w&&/repeat|betray|reveal|disclose/.test(q)&&knows(s,'confidence'))return pick(2);
 if(a===2&&!w&&/baize|experiment|sound|heard nothing|no sound|armlet|thread/.test(q))return pick(0);
 if(a===3&&!w&&objectKey(q))return {item:objectKey(q),offer:!/\?|inspect|examine|look|study|smell/.test(q)};
 if(a===3&&w==='night'&&/monday|wire|bell|cynthia|alone/.test(q))return {night:true};
 if(a===4&&w!=='answered'&&trapWords(q))return {solved:true};
 if(a===4&&!w&&/scandal|protect|raikes/.test(q))return pick(options(s).length-1);
 if(a===4&&!w&&/when|alibi|why/.test(q))return pick(0);
 if(a===5&&!w){
  if(/bluff|already confessed|says? .*confessed|has confessed/.test(q)&&ev)return topic('bluff');
  if(ev&&/ask|watch|question|press|wear|worn/.test(q))return topic(proof||'watch');
  if(ev&&!move)return topic('name');
 }
 if(a===6&&w&&/unroll|strip|unfold|read|paper/.test(q))return pick(0);
 if(a===7&&ev&&!w)return pick(0);
 if(a===7&&!w&&/john/.test(q))return pick(1);
 if(move)return pick(0);
 if(/spill|mantel|mantle|taper/.test(q))return topic('spills');
 if(/charge|guilt|accus|suspect|murder|poison|evie|alfred|howard|evelyn|acquit|double jeopardy/.test(q))return topic('hunch');
 if(privateXII(s))return topic('interrupt');
 return {};
}
function reply(s,k){
 if(k==='charge'){
  s.charges++;
  return s.charges===2?'Poirot took me aside. “That is twice, Hastings. Make one more public accusation without proof and I shall put you outside. Ask me in private, if you please.”':'“On what evidence, Hastings?” I took some time over the answer. In the end I asked for the question again.';
 }
 if(k==='uproar')return ['Japp relieved me of my hat. “I’ll hang this up, Captain. Be a pity if you had to follow it.”','“It is quite all right,” Poirot assured the company. “I have seen him like this before.”','Dorcas put a glass of water beside me. There was a coaster under it. Even in disgrace I was not to mark the furniture.'][Math.min(2,s.total)];
 if(k==='hunch')return 'I put it down in pencil. It is extraordinary what a difference a question mark makes to one’s courage.';
 if(k==='spills'){s.spills=true;return '“You would like to know what was on the mantelpiece?” He drew the parcel a little nearer to him.'}
 if(k==='name')return '“A name, yes. Now, Hastings, give me one thing she did.” I could touch her portrait and show him my grounds.';
 if(k==='bluff'){s.bluff=true;return '“Miss Howard has told us everything,” I whispered to Alfred.\n“Impossible. She promised—”\nHe blew his nose. For the first time Poirot appeared to approve of my telling a lie.'}
 if(['watch','mask','packet','farm'].includes(k)){
  if(!s.pressed)s.pressed=[];
  if(!s.pressed.includes(k)){s.pressed.push(k);s.pressure++}
  if(s.pressure>1&&!s.slip){s.slip=true;return '“I never set foot in that shop on Tuesday!”\n“I hadn’t mentioned the shop,” I said.\nFor the first time since I had known her, Miss Howard had nothing whatever to say.'}
  return {watch:'The moment Poirot said “medicine”, Evie looked at Alfred’s hands.',mask:'“Have I ever worn a man’s coat? In the garden every day of my life. Do try to be interesting, Captain.”',packet:'“Yes, I found it. If I’d wanted you to find it, I’d have told you where to look.”\nI remembered the trouble she had taken to fetch a chair.',farm:'“I never said I saw them. You put that in yourself.”\nIt was perfectly true. I had.'}[k];
 }
 return ['“Presently, Hastings. Before I know what you think, I must be very careful not to tell you what I think.”','Poirot arranged us in order of height. This put me behind a palm.','Mary turned her ring round once more. I had my answer.','“One exhibit at a time, mon ami.”','“Ask yourself which is the more useful place for an honest witness. A police station? Or a witness box?”','“A fact, Hastings. A very little one will do.”','Japp held out a large, very clean palm for the paper.','Japp looked at me. “I think I can manage from here, Captain.”'][s.at];
}
function localReason(t){
 const q=t.toLowerCase();
 return {timing:trapWords(q),disguise:/impersonat|disguis|false beard|dressed as/.test(q),delay:/monday|missed.*dose|bell.*cut/.test(q)};
}
function act(s,input){
 if(s.at>=8)return;
 const a=s.at,w=s.waiting,raw=typeof input==='string'?input.trim().slice(0,240):'';
 const d=typeof input==='object'?input:raw?intent(s,raw):{choice:input},i=d.choice;
 const action=raw||d.label||options(s)[i]||'I waited.';
 function main(){if(!s.history.some(o=>o.main&&o.at===a))s.history.push({at:a,text:reading(s),main:true,action:''})}
 function aside(topic,text){
  s.aside={at:a,topic,action,text};s.history.push({...s.aside});s.asides++;s.total++;
 }
 function stay(step){
  main();s.waiting=step;s.aside=null;s.asides=0;
  s.history.push({at:a,action,text:reading(s),dialogue:true});
 }
 function next(){
  main();s.history.find(o=>o.main&&o.at===a).action=action;
  s.at++;s.waiting='';s.aside=null;s.asides=0;s.trail.push(i??0);
 }
 if(d.topic||!Object.keys(d).length){
  const k=d.topic||'interrupt';
  if(k==='charge'&&s.charges>=2)main();
  aside(k,reply(s,k));
  if(s.charges>=3){s.outcome='dismissed';s.at=8;s.waiting='';s.aside=null}
  return;
 }
 if(d.draft){s.draft.text=d.draft;return aside('hunch','I pencilled it in the margin of my deduction sheet. I could still change it.')}
 if(a===0&&!w){
  if(d.sheet){s.sheet={...d.sheet};s.reason=d.reason||localReason(s.sheet.text||'');s.interpreted=!!d.ai;s.draft={}}
  return stay('private');
 }
 if(a===1&&!w)return stay(i?'john':'seat');
 if(a===2&&!w){
  s.brokeWord=i===2;s.kept=knows(s,'confidence')&&!s.brokeWord;
  note(s,'admitted');return stay('confession');
 }
 if(a===3){
  if(!w){
   if(d.item){s.examined=d.item;note(s,d.item);if(!d.offer)return aside('inspection',evidence[d.item][1])}
   s.offered=!!(d.offer||i===1);s.methodRight=s.offered&&s.examined==='amber';
   note(s,'dose');return stay('night');
  }
  if(w==='night'){
   s.caughtMonday=knows(s,'monday')&&(i===0||!!d.night);
   s.linkedNight=!!d.night||i===(knows(s,'monday')?1:0);return stay('dose');
  }
  if(w==='dose'&&s.alive)return stay('emily');
 }
 if(a===4&&w!=='answered'){
  if(!w&&!d.solved&&!(knows(s,'trap')&&i===1)){s.scandal=!!i;return stay('hint')}
  s.solvedTrap=!!d.solved||!w;s.guided=!s.solvedTrap&&i===0;note(s,'acquit');return stay('answered');
 }
 if(a===5&&!w&&d.candidate){
  s.attempt=d.candidate;s.proof=d.proof;
  s.partner=d.candidate==='Evelyn'&&['farm','packet','slip','bluff','mask'].includes(d.proof);
  if(!s.partner)return aside('hunch','“Perhaps,” said Poirot very low. “But can you connect that person with the first story we were told about Alfred?”');
  return stay('case');
 }
 if(a===5&&!w)return stay('case');
 if(a===6){
  if(!w)return stay('opened');
  if(s.strips<3){main();s.strips++;if(s.strips===3)note(s,'letter');return stay('opened')}
 }
 if(a===7){
  if(!w)return stay(i?'john':'evie');
  if(w==='john')return stay('evie');
  note(s,'glove');s.outcome='complete';
 }
 next();
}
