// XIII. Conversation and private disagreements cost no turns.
const rooms=[
 ['In blue ink','Leastways Cottage','3.15 pm'],['My share','At the window','3.20 pm'],
 ['A question of time','Leastways Cottage','3.32 pm'],['A pair of conspirators','The rose garden','4.05 pm'],
 ['A small repair','The croquet lawn','4.12 pm'],['On the way back','Leastways Cottage','5.10 pm'],
 ['The author','The writing table','5.20 pm'],['A final account','Leastways Cottage','5.45 pm'],
 ['Two cups','Thursday','6.00 pm']
];
const evidence={
 experiment:['The experiment','The crash could not be heard in Mary’s room.'],
 pen:['Blue ink','He had put a very small star against a sentence of mine. It was the first mark on the page that did not require an alteration.'],
 frame:['The market square','Emily had found him this little picture of Belgium. It hung a shade lower on the left.'],
 cotton:['Blue cotton','He put on the shirt again the next day.'],
 paper:['The manuscript','Poirot had changed “the little man” to “my distinguished friend” on seventeen occasions.'],
 clock:['The alarm','Mary had meant to be up before the household.'],door:['The door','Mary had passed through from Cynthia’s room.'],baize:['Green baize','We tested the door with the whole house listening.'],
 hall:['The hall table','Alfred left the coffee here to answer the door.'],piano:['A mark on the piano','We had omitted the doctor when we counted the cups.'],dining:['The dining room','John had been sitting with his back to the window.'],silver:['The pantry','Dorcas counted six cups. Cynthia’s made seven.']
};
function fresh(){return {version:1,at:0,ms:0,history:[],trail:[],asides:0,total:0,aside:null,outcome:'',alive:false,clues:[],facts:{},sheet:null}}
const knows=(s,k)=>s.clues.includes(k);
const garden=s=>s.at===3||s.at===4;
function inherit(s,x,earlier=[]){
 s.alive=x.alive;
 const f=s.facts;
 for(const name of ['kept','brokeWord','disclosed','partner','solvedTrap','guided','methodRight','caughtMonday','linkedNight','vouched','lawrenceHelped','loveDisclosed','removed','spills','told','reversed','fallen']) f[name]=!!x[name];
 for(const k of ['cup','sugar','love','confidence','monday','check','trap','thread'])f[k]=x.clues.includes(k);
 f.strong=x.defence==='strong';f.earlyArrest=x.arrest==='arrest';
 if(x.sheet){
  s.sheet={};
  for(const k of ['lead','ally','method','night','text'])if(typeof x.sheet[k]==='string')s.sheet[k]=x.sheet[k].slice(0,240);
  f.timing=!!x.reason?.timing;f.mask=!!x.reason?.disguise;f.delay=!!x.reason?.delay;
 }
 // A direct start can have unrelated saves earlier in the chain.
 for(let n=10;n>=0&&earlier[n];n--){
  const old=earlier[n];
  for(const k of old.clues||[])f[(n+1)+'-'+k]=true;
  if(n===8)f.proposed=!!old.proposed;
 }
 return s;
}
function credits(s){
 if(s.archivedCredit)return [s.archivedCredit];
 const f=s.facts,g=s.sheet||{},names=[g.lead,g.ally],a=[];
 if(s.alive)a.push('You took that bottle to Wilkins. I have been congratulated on the solution of this case. Mrs Inglethorp is in a position to congratulate you herself.');
 if(names.includes('Alfred')&&names.includes('Evelyn'))a.push('On your paper, together, the two people who had taken such exquisite pains to be seen quarrelling. You had them both, Hastings.');
 else if(names.includes('Evelyn'))a.push('You put down Miss Howard. Half the household had made her their detective. You were quite right to question her.');
 else if(names.includes('Alfred'))a.push('You kept Alfred on your sheet after his alibi was established. Excellent. It cleared him of shopping.');
 if(g.method==='Tonic')a.push('The tonic, in your own hand, before I unpacked a single exhibit. I should like Japp to see that.');
 else if(f.methodRight)a.push('There were five objects on the baize. You put your finger on the one that mattered. The medicine bottle.');
 if(f.monday||f.caughtMonday)a.push('You had Monday before they took John. An empty bed and a broken bell. I wish you could have seen my face.');
 else if(g.night==='Monday')a.push('Monday. You had the right night on your sheet before I asked the question.');
 else if(f.delay||f.linkedNight)a.push('You saw why the night mattered. A bell that works on Tuesday may spoil a very pretty arrangement for Monday.');
 if(f.trap||f.timing||f.solvedTrap)a.push('You saw that Alfred was saving his witnesses for a jury. Even the inspector went on offering him his liberty.');
 else if(f.guided)a.push('I gave you the jury. You supplied the acquittal. Between us we made a very good barrister for Alfred.');
 if(f.partner)a.push('Miss Howard. You whispered her name, and you had a reason. I was very pleased with you.');
 else if(f.mask)a.push('You questioned the identity of the customer before I produced the disguise. Very good.');
 if(f.cup)a.push('It was you who brought the seventh cup out of that hideous brass vase. I had looked straight at it.');
 if(f.sugar)a.push('You remembered how Cynthia took her coffee. Six sweet cups, and the one girl who never took sugar. Admirable.');
 if(f.love)a.push('You got Lawrence to tell you whom he loved. With me he discussed the weather. At considerable length.');
 if(f.check)a.push('You asked for the postman. A parcel delivered to a house is a long way from a parcel delivered to a man.');
 if(f.kept&&!f.disclosed&&!f.brokeWord)a.push('You let Mary speak for herself. It is very difficult, when one knows a thing, to hold one’s tongue. I have observed this in others.');
 if(f['6-waited']||f['6-alibi'])a.push('You established where Alfred was at six. It is extraordinary how many people were content to establish where his beard was.');
 if(f['3-contrast'])a.push('You compared the china with the lamp glass. Both fell. Only one was ground to powder.');
 if(f['1-rumour'])a.push('You distinguished, on your first day, between what Miss Howard had seen and what she wished you to see.');
 if(!a.length)a.push(s.at?'You have put in even the things that tell against yourself. It is the first requisite of a good witness. Quite rare, I assure you.':'You have brought me your first draft. That, my friend, is a form of courage.');
 return a;
}
const trial='“I could have kept John Cavendish out of the dock.”\nI put my cup down rather badly.\n“Alfred and Miss Howard would have known at once that I was after them. I had still to find the letter.”\nHe dabbed at the saucer. “There was also the question of Mary.”';
const marriage='“Those two were quite prepared to spend fifty years waiting for the other to speak. The evening he was arrested she asked me, quite simply, to bring her husband home.”\n“You let a man stand trial in order to reconcile him to his wife?”\n“I have given you two reasons, Hastings. You are at liberty to dislike them both.”';
const jeopardy=s=>s.alive?'“Years in prison, yes. It is a very long time to take from a man.”\n“Would you do it again?”\nPoirot folded the napkin once, very exactly. “Yes.”':hanging;
const hanging='“You wish to know if I was afraid. Yes, Hastings. I was afraid.”\nHe took some time over the sugar.\n“I should do precisely as I did.”';
function options(s){
 if(s.returnVisit)return ['Go through my deductions with Poirot.',...(s.bookURL?['Back to my manuscript']:[]),s.resumeLabel];
 switch(s.at){
 case 0:return ['Ask to see Poirot’s corrections.','“You’ve crossed out ‘little’ again.”'];
 case 1:return ['“When could you have cleared John?”','Ask why he kept me in the dark.','Go through my deductions with Poirot.'];
 case 2:return !s.pressed?['“What had Mary to do with it?”','“You could have spared him the trial?”']:!s.verdict?[s.alive?'“What if they’d sent him to prison for years?”':'“What if they’d hanged him?”','“You had no right to do it.”','“I think I understand.”']:['Walk over to Styles for tea with Poirot.','Ask Poirot another question.'];
 case 3:return ['Ask Cynthia about the white cotton.',s.facts.love?'Give Lawrence a chance to tell me himself.':'Ask Lawrence what on earth is going on.'];
 case 4:return !s.farewell?[s.facts.loveDisclosed?'Apologise to Lawrence for telling counsel.':'Congratulate Lawrence privately.',s.facts.proposed?'Ask Cynthia what became of my proposal.':'Offer Cynthia my congratulations.']:['Walk back to the cottage with Poirot.'];
 case 5:return ['Set the manuscript before him again.','Ask about the little photograph.'];
 case 6:return ['Read and edit my manuscript.','Put the pages away for the evening.'];
 case 7:return ['Close my notebook and stay for tea.','Ask if I may call again.'];
 default:return ['Open my manuscript','Read the afternoon’s conversation','Spend the afternoon again'];
 }
}
function reading(s){
 if(s.returnVisit)return '“Just one more question, Poirot.”\nHe put a finger between the pages to keep my place. “Only one, Hastings?”';
 const f=s.facts;
 switch(s.at){
 case 0:return 'On the first Thursday after John came home I took the manuscript of this affair to Leastways Cottage.\nPoirot read for twenty minutes without speaking. I counted the strokes of his pen. At the forty-third I could bear it no longer.\n“Is it very bad?”\n“My dear Hastings, I am still upon the first page.”';
 case 1:return (s.trail[0]?'“You have given my height nine times. The reader who has forgotten it by page six deserves to remain in ignorance.”':'He turned the page. There, to my great surprise, he had written “Excellent” in the margin.')+'\n“'+credits(s)[0]+'”'+(credits(s).length>1?'\nHe had marked several other passages. I began to enjoy myself.':'');
 case 2:return s.verdict?s.verdict+'\nFrom the garden below came a bicycle bell. “Ah. Our invitation to tea.”':s.pressed?marriage:trial;
 case 3:return 'Mary and John were tying up a rose. She held out a hand behind her and he put the scissors into it without interrupting what he was saying. '+(f.brokeWord||f.disclosed?'Mary bowed to me and went on with her work.':'Mary smiled at me over his shoulder.')+'\nCynthia came flying across the lawn, kissed me, kissed Poirot and ran back to Lawrence.\n'+(f.love?'Lawrence looked at me with the air of a man who has at last posted a very difficult letter.':'“Well!” I said. “What on earth have we done?”\n“I fancy,” said Poirot, “it is Monsieur Lawrence who has done something.”');
 case 4:if(s.farewell)return s.farewell+'\nBy the time Poirot and I reached the gate, Lawrence had contrived to lose a button. Cynthia was looking for it in his pocket.';
 return (s.trail[3]?'“I’ve asked her,” said Lawrence.\n“To marry you?”\n“Well, eventually. I began by asking her to mend my shirt.”':'“Did you ever offer to do that cuff in white?” I asked.')+'\n“I offered,” said Cynthia. “Look what he’s brought me.”\nShe held up his other wrist.\n“The first one was perfectly good,” said Lawrence with dignity. “I wanted them to match.”';
 case 5:return 'At the cottage Poirot went straight to the little photograph of the square in Belgium. He put one finger to the frame. It remained crooked.\n'+(s.alive?'“Did you ever thank Mrs Inglethorp?”\n“This morning. She took both my hands. Then she asked me if I could possibly look at a column of figures for her.”':'“I was going to thank her properly, Hastings. One Thursday, when we had a little time.”\nA cart went by in the lane. We listened to it until it reached the main road.');
 case 6:return '“I shall have to leave a good deal out,” I said.\n“Certainly. People have told you things because you are their friend. It does not follow that they wish to tell the subscribers to Mudie’s.”\nHe pulled his chair round beside mine. “Come. Let us see what sort of friend you are.”';
 case 7:return 'I tied up the manuscript. At the back of my notebook I still had to add up a few trifling expenses incurred in the course of the affair.\nPoirot brought in a second cup and placed it opposite his own.\n“Must you go just yet?”';
 default:return ending(s);
 }
}
const endTitle=s=>s.error?'Thursday':'At the window';
function ending(s){
 if(s.error)return '“Hastings. You have made an error of three shillings and sixpence.”\n“Have I?”\nHe looked at me for quite a long time.\n“I am afraid, my friend, that I cannot possibly put it right before Thursday.”\n“And the following Thursday?”\n“That,” said Poirot, “will depend upon your arithmetic.”';
 return (s.trail[7]?'“When may I come again?”\nHe looked surprised. “I thought we had arranged for Thursday.”':'“No,” I said. “As a matter of fact, I needn’t go at all.”')+'\nI moved the geranium a little to the left so that we could both see down the lane. I waited for him to move it back.\nWe sat there until it was too dark to see the lane.\nThe geranium remained where I had put it.';
}
function nudge(s){return s.returnVisit||s.at===8?0:Math.min(3,Math.max(s.asides-1,s.ms>300000?2:0))}
function promptXIII(s){return s.at===6?'Your pages will keep. You may put them away whenever you like.':s.at===7?'The tea was getting cold.':options(s)[0]}
function ask(s,q){
 const f=s.facts;
 if(/\b(?:punch|slap|shoot|stab|grope|fuck|undress|spit|strangle|threaten|sex|shit|arsehole|bastard)\b/.test(q))return '“I believe we shall omit that passage altogether.” I found my pen had been taken away.';
 if(garden(s)&&!/poirot|hercule/.test(q)){
  if(/propos|marry me/.test(q))return f.proposed?'“You asked me at the very moment I thought nobody ever would,” said Cynthia. “I shall always like you for it.”':'“Captain Hastings! Do let me finish answering Lawrence first.”';
  if(/ask lawrence about his cuff/.test(q))return '“She wanted to take the stitches out,” he said. “I had to speak rather sharply.” He looked down at his sleeve. “At least, I said please twice.”';
  if(/lawrence|love|marry|kiss|wedding/.test(q))return '“How long have you known?” I asked her.\n“About twenty minutes. It appears I might have known last summer if only I’d asked.”';
  if(/cotton|shirt|cuff|sew/.test(q))return 'Cynthia smoothed the sleeve. “He has been to three shops to find me precisely the wrong shade of blue.”';
  return 'Cynthia considered my interruption. “You know, Captain Hastings, I’ve waited rather a long time to have him to myself.”';
 }
 if(/\b(?:will|testament|inheritance|fortune|inherit|estate)\b/.test(q)&&!/will you|will i|will he|will she|will they/.test(q))return '“A will tells us who will profit. You would be astonished how many quite innocent people are put to considerable inconvenience by that fact.”';
 if(/why.*(?:tell|trust).*me|(?:why|what).*hide.*me/.test(q)&&!/why.*tell me about/.test(q))return ask(s,'in the dark');
 if(/(?:triumph|pleased|delight|happy|smil|grin|look on your face).*(?:arrest|john)|(?:arrest|john).*(?:triumph|pleased|delight|happy|smil|grin)/.test(q))return '“I was watching Mary. She put out her hand to John, just so. You saw me, did you? I should have preferred that you had been looking at her.”';
 if(/war |front|army|soldier|wound/.test(q))return '“When you speak of the Front, my friend, you become exceedingly interested in the pattern of the carpet. Shall we leave each other one or two things?”';
 if(/\b(?:tea|biscuits?|cake|hungry)\b/.test(q))return '“The last biscuit? But certainly.” He divided it with a knife and, after some consideration, transferred a crumb to my half.';
 if(/why.*(?:cup|saucer).*(?:break|crush)|why.*(?:crush|break|destroy|smash).*cup/.test(q))return '“Lawrence believed the cup to be Cynthia’s. He had no idea what was in it. He was so afraid of the answer that he put his heel through the question.”';
 if(/why.*(?:letter|write|wrote).*?(?:alfred|evelyn)|why.*alfred.*(?:write|letter)/.test(q))return '“The wrong night, Hastings. He had to get word to his accomplice that Emily had missed the dose. For the first time in the affair they could not afford to wait.”';
 if(/parcel|wardrobe|wrapper|theatrical/.test(q))return '“Miss Howard knew exactly where to search for the wrapper because she had put it there herself. John was to be the second suspect, after Alfred.”';
 if(/dorcas|servants?/.test(q))return '“Dorcas knew the habits of that house. It is all very well to hear a bell. She could tell you on which day it would not have rung.”';
 if(/when.*(?:suspect|know|first|realise|realize|see through|certain)/.test(q)&&/howard|evelyn|evie|alfred|guilty|murder|answer/.test(q))return '“I suspected the pair when I saw how neatly her stories supplied the deficiencies of his. I knew when I unrolled that last piece of paper.”';
 if(/hang|gallows|execut|convict.*john|john.*convict|sent.*prison|wrong verdict|prison for years/.test(q))return jeopardy(s);
 if(/mistake|regret|ashamed|wrong of you|apologi|how dare|your fault|no right|gambl|risked/.test(q))return '“You may put down exactly what I did, Hastings. I shall be much obliged if you will also put down exactly what you think of it.”';
 if(/evie|evelyn|howard/.test(q)&&/love|feel|meant|last words|really care/.test(q))return 'Poirot closed the book gently. “I shall add nothing to what she said.”';
 if(/what.*(?:get|got|do|did).*right|my (?:part|deduction|contribution)|how did i do|proud of me/.test(q))return '“'+credits(s)[s.asides%credits(s).length]+'”';
 if(/didn.t you tell|tell me|in the dark|trust me|kept.*from me|why.*secret/.test(q)&&!/murder|letter|cup|tonic|about /.test(q))return f.kept&&!f.disclosed?'“You kept Mrs Cavendish’s confidence admirably. But then, she did not expect you to breakfast every morning with the people from whom you were keeping it.”':'“I have complete confidence in your discretion, Hastings. I have very little in your eyebrows.”';
 if(/moustache|mustache|wax|whisker/.test(q))return '“I have devoted forty years to it. You have devoted half a sentence.”';
 if(/bauerstein|spy|espionage/.test(q))return '“A spy, Hastings. In wartime a man may have excellent reasons for being out at three in the morning, quite independent of his neighbours’ misfortunes.”';
 if(/raikes/.test(q))return '“Mrs Raikes walked with Alfred. It was John she loved. You see how convenient it was to confuse the two.”';
 if(/trial|could.*clear|why.*john|spare.*john|why.*wait|arrest.*john/.test(q)&&!/alfred|twice/.test(q))return s.pressed?trial:trial+'\n'+marriage;
 if(/bromide|tonic|strychnine|poison|medicine|last dose|how.*(?:died|die|kill)/.test(q))return '“The tonic was dangerous only at the very end of the bottle. Every earlier dose appeared to confirm its innocence. That was the beauty of the thing.”'+(s.alive?'\n“And you put the bottle in Wilkins’s hands in time.”':'\nHe glanced at the photograph. “A very ugly beauty.”');
 if(/monday|tuesday|bell|night late|intended night/.test(q))return '“On Monday the bell was broken and Cynthia away. Emily missed her dose. By Tuesday the bell was mended and the girl back. One day cost them everything.”';
 if(/double jeopardy|alibi|acquitt|alfred.*arrest|trial.*alfred|arrest.*alfred|twice|japp/.test(q))return '“Alfred wanted a trial. His witnesses would have demolished the chemist’s evidence in court. Once acquitted, he believed himself safe from a second trial for the same crime. We spoilt it by finding his witnesses too soon.”';
 if(/mace|chemist|beard|disguise|impersonat|milkmaid/.test(q))return '“Mace had never spoken to Alfred. He recognised the beard and the spectacles. Both went to the shop with Miss Howard. The owner was walking by the farm.”';
 if(/cup|coffee|sugar|cocoa|draught|drugged|saucer/.test(q))return '“Lawrence destroyed a cup he feared was Cynthia’s. Her own was safe in the brass vase. Mary had given her a sleeping draught. There was some in the cocoa, too.”';
 if(/letter|spills|mantel|paper|despatch/.test(q))return '“Alfred tore his letter to Evelyn into strips. The paper for lighting the fire was on the mantelpiece. What a very English place to keep the evidence against oneself!”';
 if(/mary|crash|baize|table|door/.test(q))return '“Mary wanted a letter she believed concerned her husband. She could not have heard the table fall from her own room. We proved that together.”';
 if(/lawrence|cynthia|stitch|shirt|cotton|cuff/.test(q))return '“He had a drawer full of good shirts. Why wear the one with the conspicuous mend? Because, Hastings, she had done it.”';
 if(/alfred|evie|evelyn|howard|who.*(?:killed|murder|guilty)|motive/.test(q))return '“Alfred Inglethorp and Evelyn Howard. They wished to have the money and one another. The quarrel gave them the most useful of all disguises. Everybody believed them enemies.”';
 if(/belgi|frame|photograph|emily|refugee|picture/.test(q))return s.alive?'“I thanked her today. I had practised a little speech. I got as far as ‘Madame’.”':'“She gave me work when I had none. It took me a little longer to understand how much trouble she took to do it.”';
 if(/friend|miss me|fond of me|like me|love me/.test(q))return '“When something amusing occurred at the trial I turned to tell you. You were three rows behind me. I found that exceedingly inconvenient.”';
 if(/^(why|why so|how so|go on|really|explain|what do you mean)\W*$/.test(q)&&s.aside)return s.aside.text===trial?marriage:s.aside.text===marriage?jeopardy(s):'“Begin with the thing that everyone took for granted. In your book, Hastings, I find it is usually in the first sentence.”';
 return '';
}
function intent(s,raw){
 const q=raw.toLowerCase().replaceAll('’',"'");
 if(s.returnVisit){
  const answer=ask(s,q);
  return answer?{text:answer}:{};
 }
 if(s.at===7&&!/\b(?:not|never|don.t|won.t|avoid)\b/.test(q)&&/\b(?:add|subtract|miscalculate|make|leave|put|slip|enter|write|wrong|misadd|miscount|miscalculate|misstate|overstate|alter|introduce|overcharge|err|repeat|fudge|insert|deduct|inflate|copy|deliberate\w*|undercharge)\b/.test(q)&&/(?:\b3\s*(?:s\.?\s*|\/\s*|shillings?\s*(?:and )?)6|(?:three|3) (?:shillings? )?(?:and |& )?(?:six|6)\b|three and sixpence|3s ?6d|(?:three|3) shillings? and sixpence|emily.s (?:old )?(?:error|mistake))/.test(q))return {error:true};
 if(s.at===0&&/^(?:ask to see|read|look at|see|show me|check).*correct/.test(q))return {move:0};
 if(s.at===1&&/clear.*john|john.*(?:trial|cleared)|prevent.*trial/.test(q)&&!/hang|prison/.test(q))return {move:0};
 if(s.at===2&&!s.pressed&&/mary|marriage|wife/.test(q))return {move:0};
 if(s.at===2&&s.pressed&&!s.verdict&&/no right|unforgivable/.test(q))return {move:1};
 if(s.at===3&&/white cotton|other cuff/.test(q))return {move:0};
 if(s.at===4&&!s.farewell&&/congratulat|apologi|farewell|say goodbye/.test(q))return {move:/cynthia/.test(q)?1:0};
 if(s.at===5&&/^(?:give|offer|set|show|return|hand).*manuscript/.test(q))return {move:0};
 if(s.at===2&&s.verdict&&/^(?:go|leave|walk|head|return).*styles/.test(q))return {move:0};
 if(s.at===4&&s.farewell&&/^(?:go|leave|walk|head|return).*cottage/.test(q))return {move:0};
 if(s.at===6&&/^(?:put|close|finish|set aside).*(?:pages|manuscript|book|draft|writing)|^finish$/.test(q))return {move:1};
 if(s.at===7&&/^(?:close|stay|take tea|drink tea|have tea|ask if i may call)/.test(q))return {move:0};
 if(s.at===7&&/^(?:ask|offer|suggest|invite|come|visit).*?(?:thursday|call again|next week|another day)/.test(q))return {move:1};
 const text=ask(s,q);return text?{text}:{};
}
function act(s,input){
 if(s.at>=8||s.returnVisit&&typeof input!=='string')return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'',d=raw?intent(s,raw):{};
 const a=s.at,i=raw?d.move:input;
 const before=reading(s),label=raw||options(s)[i];
 function aside(text,topic='question'){
  s.aside={at:a,text,topic,action:raw||options(s)[i]};s.history.push(s.aside);s.total++;s.asides++;
 }
 if(raw&&i===undefined&&!d.error){
  if(a===2&&s.pressed&&!s.verdict&&d.text===jeopardy(s)){record();s.verdict=d.text;return}
  return aside(d.text||'“There you have me, Hastings. I should be inventing the answer, and that is your department.”','question');
 }
 if(a===1&&i===1)return aside(ask(s,'in the dark'));
 function record(){s.history.push({at:a,text:before,action:label,main:!s.history.some(h=>h.at===a&&h.main),dialogue:true});s.aside=null;s.asides=0}
 if(a===2&&!s.verdict){
  record();
  if(!s.pressed)s.pressed=true;
  else s.verdict=[jeopardy(s),ask(s,'no right'),'“I wonder,” said Poirot. He stirred his tea. There was no sugar in it.'][i];
  return;
 }
 if(a===4&&!s.farewell){
  record();
  s.farewell=i?(s.facts.proposed?ask(s,'proposal'):'“I do hope you’ll be very happy,” I said.\n“So do I,” said Cynthia. “I’ve had quite enough practice at the other thing.”'):s.facts.loveDisclosed?'“I had no business telling Sir Ernest,” I began.\n“No,” said Lawrence. “But it got me out of that box. Next time you want to do me a good turn, Hastings, ask me first.”':s.facts.love?'“Thank you for letting me tell her,” said Lawrence.\n“It took you long enough.”\n“Yes. She mentioned that.”':'“I had a speech ready,” he said. “I’d worked at it for weeks.”\n“Did she like it?”\n“I don’t know. She said yes during the first sentence.”';
  return;
 }
 if(a===5&&i===1)return aside('“She used to leave it a little crooked. That way, as soon as she arrived, I had something to put right.”');
 record();s.trail.push(i??0);s.at++;s.error=!!d.error;
 if(s.at===8)s.outcome='complete';
}
