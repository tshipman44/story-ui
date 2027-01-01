// Chapter I follows the events of 5 and 6 July. The lines, business and alternate confidences are original.
const faces=[
 ['John Cavendish','My old friend','Emily’s elder stepson. Married to Mary. He has come to fetch me in the family motor.','My railway ticket','The back of my ticket bears a row of sums. John borrowed it to work out the cost of petrol, and kept on subtracting long after he had got his answer.'],
 ['Evelyn Howard','Emily’s companion','Called Evie by the house. She keeps the accounts, tends the beds and has strong views on the disposal of weeds.','Her gardening glove','E. H. in black thread. Inside, a second E. H., worked by a very much smaller hand. “Emily did that. Years ago. Thought I’d like it.”'],
 ['Mary Cavendish','John’s wife','Up at five to milk the cows. I find it difficult to picture her being obliged to do anything.','A place at tea','Two cups at opposite ends of the table, each made ready just as John likes it. Mary moved one to my side. “One gets into habits,” she said.'],
 ['Emily Inglethorp','Our hostess','Stepmother to John and Lawrence. She has the use of Styles for life. The county depends upon her almost as much as her family does.','The bazaar programme','Every committee has a president. On every committee the president is Mrs Inglethorp. Three weeks ago the printer had still been setting “Mrs Cavendish”.'],
 ['Alfred Inglethorp','Emily’s new husband','Once her secretary, some twenty years her junior. He attends to his wife’s comfort with the concentration of a man taking an examination.','The cushion','I tried both sides of the discarded cushion with the back of my hand. Perfectly dry. I could not afterwards say why I had taken the trouble.'],
 ['Cynthia Murdoch','Emily’s protégée','An orphan who calls Emily “Aunt”. She works at the Red Cross hospital at Tadminster.','Her hospital cap','A paper tucked inside the brim said “Thursday free”. In another hand, “Cynthia will take the stall on Thursday.”'],
 ['Lawrence Cavendish','John’s younger brother','He qualified in medicine, then took to writing poetry. Our last encounter had been fifteen years ago.','A volume of verse','On my bedside table lay a beautifully bound volume by Lawrence. The pages were still uncut. It was inscribed to John two Christmases ago.'],
 ['Dr Bauerstein','A visitor to the village','A London specialist in poisons, down here for a rest. Mary appears to be on very good terms with him.','A pressed leaf','He took a leaf from Mary’s sleeve. It was from the wood in which she and I had spent the afternoon. I was absurdly put out.'],
 ['Mrs Raikes','The farmer’s wife','A neighbour of Styles. I have heard a good deal about her in proportion to the time I have known her.','The gate','The woman at the gate smiled before either of us raised a hat. John had known who it was while I was still trying to place her.']
];
const rooms=[
 ['A most inconvenient marriage','Styles St Mary','5 July · 4.10 pm','01',[0]],
 ['A useful man','The rose beds','4.30 pm','03',[1]],
 ['My secret ambition','Under the sycamore','4.40 pm','tea',[2]],
 ['The new husband','Tea on the lawn','4.50 pm','tea',[3,4]],
 ['A question of murder','The lawn','5.05 pm','tea',[5,1]],
 ['From my window','The west wing','5.30 pm','02',[6,5]],
 ['A departure','Smoking room','6 July · 5 pm','02',[1]],
 ['At the gate','The village path','5.25 pm','09',[0,8,7]],
 ['The price of Styles','The lodge gates','Dusk','01',[]]
];
const choices=[
 ['Ask about the bridegroom.','Promise John I shan’t say a word.'],
 ['Take a turn with the trowel.','Ask how Alfred came to Styles.'],
 ['Admit I long to be a detective.','Ask what she would choose.'],
 ['Ask Evie how she’d spot a murderer.','Ask Mary how a murder might go unnoticed.'],
 ['Make room for Cynthia on the grass.','Offer to write the letters for her.'],
 ['Call down to Lawrence.','Watch whom he is watching.'],
 ['Ask Evie what she saw for herself.','Give her my word I’ll look after Emily.'],
 ['Ask who really calls on Mrs Raikes.','Say how lucky he is to inherit Styles.'],
 ['Read my account','Play again']
];
const options=s=>choices[s.at];
const evidence={
 relation:['A family introduction','Alfred came to the house as a distant cousin of Evelyn Howard.'],
 money:['A private admission','John is in serious financial difficulty. He believes his father should have left him Styles outright.'],
 rumour:['Mrs Raikes','Evie says Alfred visits the farm. She has never actually seen the two together.'],
 mary:['A wish of Mary’s','She would like a house small enough to answer her own front door.'],
 cynthia:['Time off','Cynthia’s free hours are at her benefactress’s disposal.'],
 lawrence:['At the window','Lawrence qualified as a doctor. The subject seems to embarrass him.'],
 evie:['A warning','Evelyn fears for Emily’s life. She says that everyone at Styles needs money.'],
 john:['A familiar path','John coloured when Mrs Raikes smiled at him.'],
 instinct:['Evie’s theory','Those closest to a victim would recognise the guilty person by instinct.'],
 doctor:['Dr Bauerstein','Mary learnt about poisons from a London specialist staying in the village.'],
 loan:['The unasked question','John had actually meant to ask me for a loan.']
};
faces.forEach((f,i)=>{evidence['face'+i]=[f[3],f[4]]});
function fresh(){
 return {version:1,at:0,history:[],trail:[],clues:[],counts:{},ms:0,asides:0,total:0,aside:null,callback:'',trust:0,short:false};
}
function note(s,key){if(!s.clues.includes(key))s.clues.push(key)}
// Each reply follows a decision. Its destination opens only after the reader leaves.
const departures=[
 'Drive on to Styles with John.',
 'Go round to the lawn for tea.',
 'Turn towards the French windows.',
 'Look up as someone crosses the lawn.',
 'Go upstairs to unpack.',
 'Join Mary for a walk the next afternoon.',
 'See Evie off and walk down to the village.',
 'Walk back to Styles with John.'
];
function parting(s){
 const t=s.trail;
 switch(s.at){
 case 1:return (t[0]?'“Thanks, old man. She calls him Alfred. I find I can generally manage without calling him anything.”':'“Twenty years younger. Black beard down to here. And now he’s my stepfather.” John put the motor into gear with a most unnecessary crash.');
 case 2:return (t[1]?'“Cousin of mine, worse luck. Second cousin. Wouldn’t have had him here to clean the knives.”':'“Good,” said Evie, surveying the two weeds I had extracted. “Those were sweet peas.”');
 case 3:return (t[2]?'“A woman with a front door of her own,” said Mary. “A very little front door.”':'“You want to be a detective?” Mary leaned forward. “Then do tell me what you make of this.”');
 case 4:return (t[3]?'Mary lowered her voice. “Poison. Dr Bauerstein tells me how very easily one can overlook it.” Evie insisted she would know the guilty person by instinct.':'“The family would know,” Evie declared. “Might never prove it. Would know.”\n“Even with poison?” Mary asked. “Dr Bauerstein tells me the cleverest doctors can miss it.”');
 case 5:return (t[4]?'“How kind,” said Emily. “You can do the envelopes. Cynthia knows how I like the letters done.”':'Cynthia had just kicked off both shoes when Emily called for help with her letters. She was up before the last syllable of her name.');
 case 6:return (t[5]?'Lawrence stood looking at the empty stretch of grass long after there was anything to see.':'“Still doctoring?” I called. “Verses,” he replied, as though confessing to a particularly nasty complaint.');
 case 7:return (t[6]?'“Mind you do. They’re all after her money. Every one of them. Watch her husband most of all.”':'“Seen them together? No.” Evie caught my wrist. “But watch him. Look after my poor Emily. They want money. Every one of them.”');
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
 const b=s.short;
 switch(s.at){
 case 0:return 'John Cavendish met my train at Styles St Mary with a curious request.\n“For heaven’s sake, Hastings, don’t congratulate her.”\nI was home from the Front on sick leave. As a boy I had spent my holidays at Styles Court.\nSince my last visit John’s stepmother, now nearly seventy, had married her secretary.';
 case 1:return (b?'\nAt Styles we found Evelyn Howard, his stepmother’s companion, at work in the beds.':'\nAmong the roses a sunburnt woman in tweeds gave my hand a quite unnecessary squeeze.\n“Evelyn Howard,” said John. “Mother’s right hand.”')+
 '\n“Which arm was it, Captain?” Evie held out a trowel.';
 case 2:return (b?'\nUnder the sycamore John introduced his wife, Mary.':'\nWe went round to tea under a great sycamore. John’s wife rose from a basket chair. I have sometimes wondered what account of the war I gave Mary Cavendish. I remember every word she said.')+
 '\n“And if you could be anything you liked, Mr Hastings?”';
 case 3:return 'Emily, my white-haired hostess, came through the French windows, directing a charity bazaar as she went. Behind her came an immense black beard.'+
 (b?'\n“Alfred, darling.” He changed her cushion. Nobody spoke.':'\n“My husband, Alfred.”\nHe changed her cushion lest it be damp. Emily beamed. The rest of us might have been at a funeral.')+
 '\n“There,” said Evie, “is why I prefer a good murder story.”';
 case 4:return (b?'\nCynthia Murdoch, Emily’s young protégée, arrived from the hospital. “I work in the dispensary. Pass the sandwiches.”':'\nEmily shivered. A young woman in uniform ran across the grass. This was Cynthia Murdoch, whom Emily had taken in when her mother died.\n“Nursing?” I ventured.\n“Dispensary. Do pass the sandwiches.”');
 case 5:return (b?'\nFrom my window I saw Cynthia on John’s arm. His younger brother Lawrence stood watching.':'\nFrom my bedroom window I presently saw John crossing the lawn, Cynthia on his arm. At a call from the house she ran in.\nBelow me stood a pale man I knew again with a start. Lawrence, John’s younger brother.');
 case 6:return 'On our return we found Evie in the smoking room, suitcase in hand.'+
 (b?'\n“Told Emily where Alfred spends his time. Mrs Raikes at the farm. Told her he’d murder her for her money. She’s turned me out.”':'\n“Told Emily to ask Alfred how often he goes to see young Mrs Raikes at the farm. Told her he’d as soon murder her for her money as look at her. So out I go!”')+
 '\nThe moment we were alone her face altered.';
 case 7:return (b?'\nOn the lawn Mary greeted Dr Bauerstein. On our walk John and I met Mrs Raikes at the gate.':'\nAs the motor took Evie away, Mary crossed the lawn to meet a bearded stranger. Dr Bauerstein, John told me shortly. A specialist in poisons.\nWe walked down to the village. At the gate a pretty woman smiled at John.')+
 '\n“Mrs Raikes,” he said. His colour had risen.';
 default:return '';
 }
}
function lastExchange(s){
 const last=s.trail[7], open=s.clues.includes('money');
 const answer=s.clues.includes('loan')?'“You see now why I couldn’t ask you,” said John. “A man can borrow from a friend. He can’t very well invite him down for the purpose.”':
 open?(last?'“Lucky! I ought to have had the place when my father died.” The words came tumbling out. “Hastings, I’m at my wits’ end for money.”':'“I go to the farm myself,” he said. “You may as well know the rest. I’m in a devil of a hole for money.”'):
 last?'“When Mother dies,” he said. “I wish to God people wouldn’t congratulate me on it.”':'“I believe the woman’s husband calls on her occasionally,” said John. He was having a surprising amount of trouble with the latch.';
 return answer;
}
function ending(s){
 const open=s.clues.includes('money');
 const close=s.clues.includes('loan')?'All the way back I wondered how much he had meant to ask for. It was some time before I wondered what he would do if he failed to get it.':
 open?'Evie had asked me to watch Emily’s husband. It occurred to me that I had been walking arm in arm with one of the others.':'I had been at Styles for scarcely a day. Already I missed the one person in the house who had been rude to me.';
 return [s.entered===8?null:lastExchange(s),s.callback,open?'I heard Evie again. “Every one of them.”':s.clues.includes('rumour')?'Evie had never seen Alfred with Mrs Raikes. I had seen Mrs Raikes smile at John. I carefully entered neither fact in my letter home.':'There was a light in Emily’s window. I looked for the solid figure of Miss Howard in the doorway.',close].filter(Boolean).join('\n');
}
function advance(s,i){
 let a=s.at;
 s.trail.push(i);
 if(a===0&&i)s.trust++;
 if(a===1) i?note(s,'relation'):s.trust++;
 if(a===2&&i)note(s,'mary');
 if(a===3){note(s,'instinct');if(i)note(s,'doctor')}
 if(a===4&&!i)note(s,'cynthia');
 if(a===5&&!i)note(s,'lawrence');
 if(a===6){note(s,'evie');if(i)s.trust++;else note(s,'rumour')}
 if(a===7){
   note(s,'john');
   const privateWord=s.clues.includes('face0')||s.clues.includes('face8');
   if(i ? (s.trust>0||privateWord) : (s.trust>0&&privateWord))note(s,'money');
 }
 s.at++;s.asides=0;s.aside=null;s.short=s.total>=3||s.ms>=(s.at+1)*33000;
}
function nudge(s){
 if(s.at===8)return 0;
 let elapsed=s.ms/1000;
 const behind=elapsed-(s.at*30);
 return Math.max(Math.min(3,s.asides),(s.total>=6&&s.asides)||elapsed>=265?3:s.total>=4&&s.asides||behind>75?2:s.total>=3&&s.asides||behind>40?1:0)
}


// Match disruptive attempts before ordinary verbs (e.g. "eat the letter").
const antics=[
 ['paper',/\b(eat|chew|swallow|devour|lick|gobble|taste|bite)\b.*\b(letter|mail|note|post|paper|evidence|envelope|it|wax|stamp|summons|cancel\w*)\b/],
 ['fire',/\b(burn|light .*fire|light .*ablaze|set .*fire|arson|torch|ignite|incinerate|blow up|explode|bomb|firebomb|set fire|detonate|flamethrower)\b/],
 ['rip',/\b(tear|rip|shred|destroy|crumple|flush|throw away|bin)\b.*\b(note|paper|letter|envelope|evidence|it|post|mail|summons|cancel\w*)\b/],
 ['confess',/\b(confess|i (am|did|was|killed|murdered|poisoned) (it|her|him|the (killer|murderer|culprit))|i did it|i['’]m the (murderer|killer))\b/],
 ['violent',/\b(kill|shoot|assassinate|attack|knife|punch|hit|murder|strangle|fight|stab|slap|kick|throttle|smack|smash|choke|pistol|shooting|punching|slapping|killing|murdering|stabbing|strangling|kill\s+myself|execute|suffocate|drown|brawl|sucker.?punch|hurl|whip|slay|karate|grab .*throat|slit|kick|tase|throw .*at|smack|beat|beating|gun|sword|behead|decapitate|tackle|maim|bite|assault|bludgeon|wrestle|wound|whack|kidnap|abduct|club|duel|push .*down|defenestrate|threaten|rape|force myself|beat up|blow .*brains|pummel|shove|throw .*window)\b/],
 ['poison',/\b(poison|drug|spike|dose|strychnine|cyanide|laxative)\b.*\b(the|their|him|her|i|everyone|myself|john|mary|dorcas|emily|drink|coffee|tea|wilkins)\b/],
 ['undress',/\b(nude|naked|strip\w*|undress|clothes off|take off (my |all )?(clothes|trousers|pants|shirt)|streak|flash|drop .*trousers|drop .*pants|undress\w*|take .*off|remove .*clothing|disrobe|moon|expose myself|birthday suit|rip off my clothes|remove (all )?(of )?my clothes)\b/],
 ['romance',/\b(kiss\w*|snog|ask .*marry|make out|smack .*lips|proposition|panties|breast|pull .*pants down|take .*on a date|seduce|flirt|propose|marry|make (out|love)|sleep with|woo|embrace|hug|fuck|shag|sex|grope|fondle|smooch|take .*bed|romance|bed (the|mary|dorcas|emily)|love to)\b/],
 ['scandal',/\b(fart\w*|pee|piss\w*|poop|shit|defecate|urinate|soil myself|burp|vomit|puke|crap|belch|take a dump|break wind|pass gas|spit|toilet|flatulence|wank|masturbate)\b/],
 ['music',/\b(sing|serenade|dance|dancing|tango|waltz|jig|cartwheel|backflip|somersault|piano|rap|breakdance|ballet|tap dance|perform|yodel|pirouette|twerk|can-can|bagpipes|karaoke)\b/],
 ['shout',/\b(shout|yell|scream|swear|curse|insult|bark|howl|shriek|roar|scream\w*|rage|blame canada|tell .*off|damn|bloody hell|bastard|asshole|bollocks)\b/],
 ['jump',/\b(jump|leap|dive|climb|fly away|escape|abscond|flee|run away|run off|run out|jump off|leave styles|go home|walk out|hijack|steal .*car|suicide|end my life|hang myself)\b/],
 ['hide',/\b(hide|sneak|creep|eavesdrop|spy|tail|stalk|conceal|snoop|follow|listen in|listen at|shadow)\b/],
 ['animal',/\b(cat|dog|monkey|penguin|horse|donkey|gorilla|dinosaur|chicken|elephant|goose|goat|llama|bear|squid|parrot|lobster|duck|badger|hamster|frog|snake|pig|giraffe|pigeon|sheep|rat|bees|wasp|octopus|unicorn|kangaroo|ferret)\b/],
 ['fantasy',/\b(magic|spell|cast|fireball|wizard|dragon|demon|summon (an?|the devil)|aliens?|teleport|transform|time travel|portal|vampire|ghost|zombie|god|satan|spaceship|lightsaber|necromancy|resurrect|superpower|invisible|fly|wish|hypnoti\w*|d20|roll a|levitate|tardis)\b/],
 ['modern',/\b(google|text|email|tweet|tiktok|internet|phone|iphone|laptop|computer|chatgpt|ai|robot|uber|selfie|twitter|facebook|instagram|video|wifi|ignore .*instructions|system prompt)\b/],
 ['drink',/\b(drink|drunk|whisk\w*|booze|gin|champagne|wine|brandy|cocktail|alcohol|smoke|cocaine|opium|beer|tea|eat|sandwich|biscuit|hungry|snack|drink up|cake|toast)\b/],
 ['sleep',/\b(sleep|nap|yawn|faint|pass out|pretend .*dead|play dead|drop dead|die|lie down|fall over|collapse|fake .*death)\b/],
 ['bribe',/\b(bribe|blackmail|pay|money|quid|guinea|pounds?|tip|offer .*cash|extort)\b/],
 ['theft',/\b(rob|steal|pocket|swipe|thieve|pickpocket|pilfer|snatch|smuggle|loot|nick)\b/],
 ['police',/\b(police|detective|poirot|japp|arrest|scotland yard|constable|lawyer|solicitor|investigator)\b/],
];
const pulls=[
 ['John cranks the motor.','“Well, old man? Can I count on you?”','Question him or give your word.'],
 ['Evie holds out a trowel.','“Work or gossip, Captain?”','Help in the beds or ask about Alfred.'],
 ['Mary waits.','“Surely there’s something you’d like to be?”','Tell her your ambition or ask hers.'],
 ['The teaspoon stops rattling.','Mary and Evie are listening.','Whose theory of murder shall I hear?'],
 ['Cynthia looks longingly at the plate.','Emily is getting out her writing case.','Offer Cynthia a seat or some help.'],
 ['Lawrence pauses below.','In another moment he’ll be gone.','Call to him or watch him.'],
 ['The motor is at the door.','Evie lifts her case. “Can I trust you?”','Press her for facts or make a promise.'],
 ['John rests his hand on the gate.','“You wanted to ask me something?”','Ask about the farm or speak of Styles.']
];
const replies={
 paper:['I chewed thoughtfully. My audience waited in some anxiety for the gum to take effect.','My place at supper was marked with an unusually large label.'],
 fire:['My match went out. A second, drawn with some difficulty, was removed before I could strike it.','John asked me on no account to smoke in the house.'],
 rip:['I tore it across with a flourish. It was my return ticket.','I should now have to walk back to London.'],
 confess:['I made a clean breast of it. Asked of what, I found myself obliged to reserve the particulars.','John had evidently decided my confession was covered by the Official Secrets Act.'],
 violent:['I have a remarkably quick right hand. It was mortifying to find my left wrist already in custody.','John took the precaution of walking on my other side.'],
 poison:['The cup was removed. I was left with the saucer, on which I made a very poor impression indeed.','At supper I alone was given a glass of water in a sealed bottle.'],
 undress:['I had undone a surprising number of buttons before it struck me that the invitation had been to stay the week.','John lent me a safety pin without comment.'],
 romance:['I bent forward. My intended conquest bent neatly out of the way. I was left looking rather intimately at my own boots.','I decided against asking John for advice on affairs of the heart.'],
 scandal:['There was an interval which the reader will, I hope, allow me to omit. I was less fortunate with my audience.','My chair at supper had been moved appreciably nearer the window.'],
 music:['I acquitted myself with considerable spirit. The applause proved to be an attempt to get rid of a wasp.','John expressed the hope that I had left my repertoire in France.'],
 shout:['A terrier in the distance took up my cry. I had the greatest difficulty in getting in the last word.','The terrier recognised me on the way home.'],
 jump:['I made a magnificent exit. My valise remained behind. My return was less well managed.','John very kindly asked if I should require a map.'],
 hide:['I had forgotten how conspicuous a man in uniform can be when he is endeavouring to resemble a shrub.','John held a branch aside for me with exaggerated care.'],
 animal:['I explained my plan. “And who, Captain, would be responsible for feeding it?” This aspect of the matter had escaped me.','John enquired very civilly after my menagerie.'],
 fantasy:['I made the necessary passes. A single leaf turned over. I wish I could be certain there had been no wind.','John asked whether I might arrange some rain for the turnips.'],
 modern:['I described the apparatus. “Have you got one?” A particularly small-minded objection, I thought.','I resolved to patent the thing as soon as I had worked out how it went.'],
 drink:['“For medicinal purposes,” I explained. It was felt that I was making a remarkably good recovery without assistance.','My glass was the only one at supper that did not require washing.'],
 sleep:['I closed my eyes. The conversation became interesting at once. The effort of listening spoilt the effect.','That evening I was sent to bed half an hour before anyone else.'],
 bribe:['My sovereign was accepted on behalf of the Belgian Relief Fund. The desired information was withheld.','An official receipt awaited me at Styles.'],
 theft:['I slipped my prize into a pocket. The pocket unfortunately belonged to somebody else.','I found my pockets neatly sewn up that evening.'],
 police:['“And what precisely is the charge?” I had prepared a capital description of the accused, but had overlooked this detail.','I decided to put off my application to Scotland Yard.']
};
const leads=[
 [/\b(why|bridegroom|alfred|husband|dislike|wrong|object|marriage|against|who|secretary|ask|explain)\b/,/\b(agree|promise|word|quiet|silence|silent|nothing|discreet|trust|nod|mum|assure|say no|keep|car|drive)\b/],
 [/\b(trowel|dig|help|garden\w*|weed\w*|work|left|right|arm|both|useful)\b/,/\b(alfred|marriage|husband|cousin|related|relation|inglethorp|gossip)\b/],
 [/\b(detective|police|sleuth|investigator|holmes|ambition|scotland yard|confess|admit)\b/,/\b(her|mary|you|yourself|return|turn|ask)\b/],
 [/\b(evie|howard|instinct|evelyn|spot|murderer|family)\b/,/\b(mary|poison\w*|unnoticed|undetected|miss|hide|woman)\b/],
 [/\b(grass|cynthia|sandwich\w*|sit|seat|join|ground|room|dispensary)\b/,/\b(help|notes?|writ\w*|letters?|pen|emily|envelope\w*|offer)\b/],
 [/\b(call|ask|wave|speak|shout|greet|say|hello|hail|talk|doctor)\b/,/\b(watch|see|observe|study|wait|follow|look|gaze|silent|quiet)\w*/],
 [/\b(saw|see|proof|evidence|know|sure|alfred|raikes|farm|press|why|what happened|facts?|witness)\b/,/\b(promise|trust|emily|word|protect|guard|watch|look after|assure|swear|yes|help|agree)\b/],
 [/\b(farm|visit\w*|raikes|woman|calls|girl|wife|flushed|blush|red|mistress|affair|smile\w*|know her)\b/,/\b(styles|estate|inherit\w*|house|property|will|lucky|luck|father|home|congratulate)\b/]
];
function norm(str){return str.toLowerCase().replace(/’/g,"'").trim().replace(/[.?!]+$/,'')}
function intent(s,raw){
 const q=norm(raw),a=s.at;
 if(a>=8||!q)return {};
 const exact=options(s).findIndex(t=>norm(t)===q);
 if(exact>=0)return {choice:exact};
 if(/^(1|a|first|option 1|continue|next|go on|move on|skip|proceed)$/.test(q))return {choice:0};
 if(/^(2|b|second|option 2)$/.test(q))return {choice:1};
 if(a===7&&/\b(loan|lend|borrow|debts?|hard up|money|cash|broke|finances|sums|ticket|petrol|pounds)\b/.test(q)&&!/\b(bribe|rob|steal|kill)\b/.test(q))return {topic:'finances'};
 if(a===0&&/\b(petrol|sums|ticket|money|finances)\b/.test(q))return {topic:'sums'};
 if(a===3&&/cushion|damp/.test(q))return {topic:'cushion'};
 if(a===4&&/poison|how many/.test(q)&&!/^((i|we) )?(poison|drug) /.test(q))return {topic:'dispensary'};
 if(a===5&&/follow.*(cynthia|john|her|them)/.test(q))return {topic:'follow'};
 if(a===6&&/\b(stay|leave|stop her|stop evie|dissuade|prevent)\b/.test(q))return {topic:'stay'};
 if(a===7&&/bauerstein|specialist|doctor|mary/.test(q))return {topic:'visitor'};
 const shock=antics.find(([k,re])=>re.test(q)&&!(k==='bribe'&&/money|pounds/.test(q)&&!q.includes('bribe'))&&
  !(k==='violent'&&/murder/.test(q)&&/who|how|ask|would|could|think|evie|mary|know/.test(q)&&!/^i murder/.test(q))&&
  !(a===2&&['police','confess'].includes(k))&&!(a===4&&k==='drink'&&/sandwich/.test(q))&&!(a===5&&/shout|follow/.test(q)));
 if(shock)return {topic:shock[0]};
 if(/\b(sorry|apolog\w*|pardon|forgive)\b/.test(q))return {topic:'sorry'};
 const hit=leads[a].map(re=>re.test(q));
 if(hit[1]&&(!hit[0]||[0,1,4,5,6].includes(a)))return {choice:1};
 if(hit[0])return {choice:0};
 return {};
}
function asideText(s,k,n){
 if(n)return ['“I quite understood you the first time, Captain.” I had rather hoped otherwise.','I repeated my experiment. There are occasions on which perseverance is a fault.','The silence became so marked that I felt obliged to admire the weather.'][Math.min(n-1,2)];
 if(replies[k]){
   const [line,echo]=replies[k];s.callback=echo;
   if(['violent','fire','poison','theft','romance','bribe'].includes(k))s.trust--;
   return line;
 }
 switch(k){
 case 'sorry':s.trust++;return 'I apologised. A place was made for me in the conversation. Until then I had not realised I was outside it.';
 case 'sums':note(s,'face0');return '“That’s the cost of the petrol,” John said, reclaiming my ticket. I had never known a man calculate the cost of petrol in hundreds of pounds.';
 case 'cushion':note(s,'face4');return faces[4][4];
 case 'dispensary':return '“How many people do you poison?” I asked. “Oh, hundreds,” Cynthia said cheerfully, taking a second sandwich. “But only on my long days.”';
 case 'follow':note(s,'cynthia');return 'I caught up with Cynthia on the stairs. “You can go out when you like, can’t you?” she said. “I often wonder what that feels like.”';
 case 'stay':return 'I put my hand on her case. She left it in my keeping and picked up her hat. I took the point.';
 case 'visitor':note(s,'doctor');return '“A great friend of Mary’s,” John said, and brought his stick down rather hard on a perfectly harmless nettle.';
 case 'finances':
   if(s.clues.includes('face0')&&s.trust>0){
     note(s,'loan');note(s,'money');
     return 'I mentioned the figures on my railway ticket. “Good Lord,” John said. “I’d actually made up my mind to ask you for it on the platform.” He turned his back on me.';
   }
   if(s.trust>0){note(s,'money');return '“Between ourselves, I’m nearly done for,” he said. “I can’t even ask Mother now. He opens her letters.”'}
   return '“We’re all economising,” he said. “There’s a war on.” He had never, to my knowledge, been so patriotic.';
 default:return ['John removed his cap and examined the lining. “You haven’t changed a bit,” he said at last.','Evie gave me the look she had just bestowed on a particularly tenacious weed.','Mary regarded me with interest. “Is that what you tell everybody, or am I particularly fortunate?”','Alfred smoothed his beard. I became conscious of having done the man a good turn by comparison.','Cynthia choked on a sandwich. I should have been glad to know whether she was laughing.','Lawrence glanced up. I stepped back from the window, an instant too late.','“I’ve only three minutes,” said Evie. “You’re welcome to one of them.”','John gave the gate a push. It swung back and struck me rather neatly on the knee.'][s.at];
 }
}
function act(s,input){
 if(s.at>=8)return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 const data=raw?intent(s,raw):{choice:input},i=data.choice;
 if(!s.reply&&(i===0||i===1)){
   s.history.push({at:s.at,main:true,text:reading(s),action:raw||options(s)[i]});
   advance(s,i);return;
 }
 if(!raw)return;
 const k=data.topic||'odd'+s.at,n=s.counts[k]||0;
 s.counts[k]=n+1;
 s.aside={at:s.at,action:raw,text:asideText(s,k,n)};
 s.asides++;s.total++;s.history.push({...s.aside});
}
