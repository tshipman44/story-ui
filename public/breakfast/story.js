// Two Breakfasts. Each observation is just what Hastings has seen or heard.
const evidence={
 post:['The post','Dorcas counted seven letters and gave me six.'],
 seal:['An envelope','One ear of a little fox was quite distinct. The other was missing.'],
 cancel:['In the drawing room','“Pray do not come this evening.” The signature was Emily Inglethorp’s name.'],
 scent:['Violets','The note smelt of the violets Mary wears.'],
 bill:['An account','The grocer’s bill and the writing paper had shared a drawer with a sachet of violets.'],
 ear:['At tea','Emily wears a gold signet. Its fox lost an ear last winter.'],
 pad:['In the mirror','“Come to-night.” Lower down on the blotter, the end of a capital E.'],
 door:['Back stairs','The green door opens only from the inside.'],
 wrist:['A cuff','John had a streak of scarlet on his sleeve when he came in from the lane.'],
 gate:['The garden','The colour on John’s cuff matched the fresh paint on the gate.'],
 first:['Wilkins’s note','“Come to-night. The green door will be open. E. Inglethorp.”'],
 rim:['Round the edge','A curve in the wax. Under the glass, two figures, possibly a one and a two.'],
 spool:['My change','A red speck lodged in the date on one of the pennies.'],
 witness:['Mary’s account','Dorcas had spent the last three nights within call of her mistress.'],
 tray:['The evening tray','Dorcas prepares the medicine just before nine. It goes upstairs on a tray.'],
 admission:['Dorcas’s account','Dorcas signed the invitation in her mistress’s name. Emily sent the second note.']
};
const objects={
 envelope:['letter','seal','The envelope','The wax was still a little soft. In it a fox turned one very distinct ear in my direction.','Turn it over','To Dr Wilkins, Styles St Mary. No stamp. The right ear of the fox had scarcely taken at all.'],
 note:['note','scent','A folded sheet','“My dear Doctor, pray do not come this evening. There is no occasion for it. Yours sincerely, Emily Inglethorp.”','Examine the fold','There was a faint scent of violets, strongest inside the fold. Mary took out her handkerchief. For a moment the scent was quite overpowering.'],
 blotter:['blotter','pad','The servants’ desk','The surface was a perfect mess of strokes and loops. Behind the desk hung a narrow mirror.','Read the reflection','“Come to-night.” An inch lower down I thought I could distinguish part of a signature.'],
 ring:['signet','ear','A gold ring','The ring fitted so snugly that I doubted Emily could have taken it off.','Turn to the light','“Do you see where his ear ought to be? I caught it in the garden gate last Christmas.”'],
 latch:['latch','door','The green door','From the lane one saw an imposing brass handle. From the house one saw how little good it would do.','Try the latch','The handle outside turned nothing. Inside, a single finger lifted the latch.'],
 summons:['summons','rim','The first letter','“Come to-night. The green door will be open. E. Inglethorp.” That was the whole of the doctor’s invitation.','Turn it over','A disc of red wax, quite smooth at first sight. At the rim, under Wilkins’s lens, were two very small figures.'],
 coin:['penny','spool','A penny','One of the coins had marked my glove. I ran a nail along its rim.','Turn it over','1912. I had some difficulty with the last two figures, which were filled with a little red wax.'],
 pair:['letters','seal','Side by side','The cancellation was on a whole sheet of good paper. The invitation had been cut from half a sheet.','Exchange their places','One impression had a neat circular rim. The other was a good deal deeper on one side of the fox’s head.']
};
const rooms=[
 ['The afternoon post','Drawing room','5.10 pm',5,'envelope'],
 ['A private errand','Drawing room','5.15 pm',10,'note'],
 ['The looking-glass','Back hall','5.40 pm',10,'blotter'],
 ['The lady of the house','Emily’s sitting room','6.05 pm',5,'ring'],
 ['A knock in the dark','Back stairs','8.15 pm',6,'latch'],
 ['The doctor’s account','Library','8.25 pm',19,'summons'],
 ['Small change','Library','8.35 pm',19,'coin'],
 ['The two letters','Drawing room','8.50 pm',5,'pair'],
 ['Two breakfasts','Styles Court','8.30 am',5,'']
];
function options(s){
 return [
 ['Offer to deliver it myself.','Turn the envelope over.'],
 ['Ask Dorcas why she’s so anxious.','Ask whose writing paper it is.'],
 ['Hold the blotter up to the mirror.','Have Mary show me the green door.'],
 ['Speak to Emily in private.','Ask about the letters in front of Mary.'],
 ['Let Dr Wilkins in.','Ask John where he has been.'],
 ['Ask Mary who waited at the green door.','Borrow the doctor’s lens.'],
 ['Take Dorcas aside with the penny.','Lay my change on the table.'],
 ['The summons was forged.','The cancellation was forged.'],
 ['Read my account','Play again']
 ][s.at];
}
// Each reply follows a decision. Its destination opens only after the reader leaves.
const departures=[
 null,
 'Find Mary in the back hall.',
 'Join Mrs Inglethorp for tea.',
 'Go down to dinner.',
 'Take the doctor aside in the library.',
 'Turn to Dorcas as she brings my change.',
 'Join Mary in the drawing room.',
 'Take the back stairs up to bed.'
];
function parting(s){
 const t=s.trail;
 switch(s.at){
 case 2:return (t[1]===0?'“She’s taken to ringing for me at night, sir. Twice I found her too weak to speak.” Dorcas held the note out to me. “You might ask Mrs Cavendish about the paper.”':'Dorcas pinched a corner of the sheet. “Mrs Cavendish’s paper, sir. I saw her go into the hall just now.”');
 case 3:return (t[2]===0?'“Come to-night,” I read. An odd place for our hostess to write a private note.':'Mary lifted the latch for me. The door could only be opened from the inside. Somebody meant to be there.');
 case 4:return (t[3]===0?'“They make too much of these little turns,” Emily confided. “A dose of my mixture and I’m quite myself.”':'“Do you generally read your hostess’s letters?” Emily rose rather suddenly. Mary caught her by the elbow.');
 case 5:return (t[4]===0?'I opened the door. “No need to announce me,” said Wilkins. From the head of the stairs came a ringing voice. “I have never enjoyed better health!”':'“I’d been to meet the doctor, if you must know.” John admitted Wilkins. Emily, in excellent spirits, declined to be examined.');
 case 6:return (t[5]===0?'I caught Mary at the library door. “Dorcas was waiting by the latch,” she admitted. “She’s slept outside Emily’s room for three nights. Don’t let her know I told you.”':'Under the doctor’s lens two figures emerged from the margin of the wax. A one, I thought, and a two.');
 case 7:return (s.quiet?(s.trust>0?'“Imagine you’d been in service forty years,” Dorcas said softly. “Would you risk your place for a person who’d never thank you?”':'“My place is worth something to me, Captain.” Dorcas folded my fingers over the penny.'):'As Mary came in, the penny rolled towards her. Dorcas reached for it, stopped, and went on clearing the cups. “Rather hard on her,” murmured Mary.');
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
 const t=s.trail,brief=s.short;
 switch(s.at){
 case 0:return 'I had offered to be useful at Styles. It was an error I seldom repeated.\nDorcas, the parlourmaid, counted seven letters, slipped the last beneath her apron and gave me six.\n“All seven, Captain Hastings. And if Mrs Inglethorp asks, you saw me give them to you.”';
 case 1:return (s.kind?(s.trust>0?'“I’d sooner trust you than the post, sir.”':'“If you can manage a moment’s good behaviour, sir.”'):'“If you must pry, Captain, you may as well hear the worst.”')+
 '\nDorcas broke the seal. “Pray do not come this evening. Emily Inglethorp.”\n“But who asked Dr Wilkins to come?”\n“Why, Mrs Inglethorp, sir. An hour ago.”';
 case 2:return (t[1]?'“That is my paper,” said Mary Cavendish. “And my perfume. But I never wrote to Wilkins.”':'I found Mary Cavendish in the hall and showed her the note.')+
 (brief?'\nThe note smelt of Mary’s violets. In the hall mirror I saw a blotter, covered with writing.':'\nThere was a distinct scent of violets about the note. It was the scent I had always associated with Mary.\nShe led me to the servants’ writing desk in the hall. In the looking-glass the blots on its pad arranged themselves into words.');
 case 3:return (brief?'\nEmily was sealing a parcel at tea. The fox on her ring was short of an ear.':'\nAt tea Emily Inglethorp was sealing a parcel. The little fox on her ring lacked an ear. At her elbow stood a brown bottle, nearly empty. She tapped it for the maid to take away.')+
 '\n“I wrote to Wilkins once, Captain. Just once.”'+(brief?' She handed Dorcas a nearly empty medicine bottle.':'');
 case 4:return (brief?'\nAt eight John came in, scarlet on his cuff. Wilkins knocked at the green door.':'\nAfter dinner John Cavendish came in from the lane. A streak of scarlet ran across his cuff. Seeing me look at it, he tucked his hand behind him.\nThere came a very professional knock at the green door.');
 case 5:return (brief?'\nIn the library Wilkins showed me his invitation. A circle in the wax had no fox.':'\nIn the library Wilkins handed me a scrap of paper. “Come to-night. The green door will be open. E. Inglethorp.”\nThe wax bore a circular impression. I turned it about in vain for a sight of the fox.');
 case 6:return (brief?'\nDorcas brought my change for the stamps. A penny dated 1912 left a red mark on my palm.':'\nDorcas brought my change for the stamps. As I counted it a fleck of red came off on my glove. Another remained in the date of a penny. 1912.\nUpstairs a spoon knocked twice against a glass.');
 case 7:return (brief?'\nAt the foot of the stairs the night tray stood ready. Mary put the letters before me.':'\nOn the hall table stood the night tray, a folded napkin concealing all but the neck of a bottle. Mary drew me back into the drawing room. She laid the letters side by side.')+
 '\n“Well, Captain? Which one is false?”';
 default:return '';
 }
}
function fresh(){
 return {version:4,at:0,trail:[],clues:[],history:[],trust:0,kind:false,quiet:false,alive:null,right:null,asides:0,total:0,counts:{},callback:'',aside:null,examined:false,ms:0,short:false,inquired:false,intercepted:false};
}
function note(s,k){if(!s.clues.includes(k))s.clues.push(k)}
function prevented(s){
 const decisions=s.history.filter(x=>x.main);
 return s.inquired&&s.intercepted&&decisions.length===8&&decisions.every(x=>x.via==='words');
}
function change(s,i){
 const a=s.at;s.trail.push(i);
 if(a===0){s.kind=!i;s.trust+=i?-1:1;note(s,'post');note(s,'cancel')}
 if(a===1){if(!i)s.trust++;note(s,'scent')}
 if(a===2)note(s,i?'door':'pad');
 if(a===3){if(!i)s.trust++;note(s,'wrist')}
 if(a===4)note(s,'first');
 if(a===5)note(s,i?'rim':'witness');
 if(a===6){s.quiet=!i;s.trust+=i?-1:1}
 if(a===7){
  s.right=!i;
  s.alive=prevented(s);
  note(s,'admission');
  note(s,'bill');note(s,'gate');
 }
 s.at++;s.short=s.total>=3||s.ms>Math.min(215000,(s.at+1)*34000);s.asides=0;s.aside=null;s.examined=false;
}
function lastExchange(s){
 const lead=s.right?'“It was the summons. Dorcas, you signed your mistress’s name.”':'“The cancellation,” I said, rather splendidly.\n“Wrong one, sir,” said Dorcas.';
 const answer='Dorcas looked straight at me. “I sent for him. When she found out she wrote to put him off. I couldn’t let her do it.”';
 return lead+'\n'+answer;
}
function ending(s){
 const tails=[];
 if(!s.counts.scent)tails.push('The grocer’s bill smelt of violets too. Mary kept a sachet in the paper drawer.');
 if(!s.counts.wrist)tails.push('John’s scarlet proved to be paint from the garden gate.');
 const alibi=tails.join(' ');
 const before=s.intercepted&&!s.alive?'I reached the landing just as Dorcas brought down the empty glass. ':'';
 const result=s.alive?
 'Wilkins got the bottle before it reached her. By breakfast he had sent it to the analyst and Emily had sent for a second egg.'+(s.quiet&&s.trust>0?' “Sit down, Dorcas,” she said. “You look done in.”':' “An impertinence,” she said. “A most fortunate impertinence.”'):
 before+'At dawn a cry brought us to Emily’s room. Wilkins could do nothing. At breakfast I turned my cup upside down. At the empty place opposite, somebody had done the same.';
 const last=s.alive?'I have always maintained that I prevented a murder at Styles. The chief opponent of this view is the lady whose life I saved.':'The inquiry called it murder. I could only think of the pains we had taken over the post.';
 return [s.entered===8?null:lastExchange(s),alibi,result,s.callback||'',last].filter(Boolean).join('\n');
}
const pulls=[
 ['“The post goes at half past, sir.”','The envelope slips. I can just read “Dr Wilkins”.','What shall I do about the seventh letter?'],
 ['Dorcas glances towards the hall.','“The mistress has been ill,” Dorcas blurts out.','Whom shall I ask about the note?'],
 ['Mary taps the edge of the glass.','Mary points to the desk and then to the passage.','Where shall I look before tea?'],
 ['Emily is about to leave the table.','“You wanted to ask me something?”','How shall I put the question to Emily?'],
 ['The doctor knocks again.','John is off down the passage. Wilkins clears his throat.','Whom shall I speak to first?'],
 ['Wilkins offers me his lens.','Mary goes rather still at the mention of the green door.','Question Mary or borrow the lens.'],
 ['The coffee is getting cold.','Dorcas withdraws her hand.','How shall I speak to Dorcas?'],
 ['Mary waits for my verdict.','“If you please, Captain. It’s getting late.”','Which letter was forged?']
];

function nudge(s){
 if(s.at===8)return 0;
 let elapsed=s.ms/1000;
 const behind=elapsed-(s.at*30);
 return Math.max(Math.min(3,s.asides),(s.total>=6&&s.asides)||elapsed>=265?3:s.total>=4&&s.asides||behind>75?2:s.total>=3&&s.asides||behind>40?1:0)
}


// Match disruptive attempts before ordinary verbs (e.g. "eat the letter").
const antics=[
 ['paper',/\b(eat|chew|swallow|devour|lick|gobble|taste|bite)\b.*\b(letter|mail|note|post|paper|evidence|envelope|it|wax|stamp|summons|cancel\w*)\b/,'I got as far as a corner. “I believe,” said Dorcas, “the part one generally licks is the stamp.” She rescued the rest.','My toast arrived in a little envelope. Dorcas had cut off one corner.'],
 ['fire',/\b(burn|light .*fire|light .*ablaze|set .*fire|arson|torch|ignite|incinerate|blow up|explode|bomb|firebomb|set fire|detonate|flamethrower)\b/,'I struck a match. A saucer descended smartly on my hand. “This house,” I was reminded, “is largely Elizabethan and entirely uninsured.”','At breakfast my matches had been replaced with a box of raisins.'],
 ['rip',/\b(tear|rip|shred|destroy|crumple|flush|throw away|bin)\b.*\b(note|paper|letter|envelope|evidence|it|post|mail|summons|cancel\w*)\b/,'I tore the paper cleanly in two. It was the grocer’s account. Dorcas, who had seen me coming, held the important papers well out of reach.','The grocer’s account came back at breakfast, neatly pinned together.'],
 ['confess',/\b(confess|i (am|did|was|killed|murdered|poisoned) (it|her|him|the (killer|murderer|culprit))|i did it|i['’]m the (murderer|killer))\b/,'I made a full confession. “Very good, Captain. Of precisely what?” It occurred to me that I ought to have settled this point beforehand.','Mary asked whether I proposed to confess to the disappearance of the marmalade as well.'],
 ['violent',/\b(kill|shoot|assassinate|attack|knife|punch|hit|murder|strangle|fight|stab|slap|kick|throttle|smack|smash|choke|pistol|shooting|punching|slapping|killing|murdering|stabbing|strangling|kill\s+myself|execute|suffocate|drown|brawl|sucker.?punch|hurl|whip|slay|karate|grab .*throat|slit|kick|tase|throw .*at|smack|beat|beating|gun|sword|behead|decapitate|tackle|maim|bite|assault|bludgeon|wrestle|wound|whack|kidnap|abduct|club|duel|push .*down|defenestrate|threaten|rape|force myself|beat up|blow .*brains|pummel|shove|throw .*window)\b/,'My lunge ended in the uncompromising embrace of a high-backed chair. Mary stepped between us. “The captain will be quite safe where I can see him.”','I alone was given a place at breakfast from which the entire company could observe both my hands.'],
 ['poison',/\b(poison|drug|spike|dose|strychnine|cyanide|laxative)\b.*\b(the|their|him|her|i|everyone|myself|john|mary|dorcas|emily|drink|coffee|tea|wilkins)\b/,'My hand had scarcely approached the cup when the entire service was swept away. A fresh pot was ordered. I was invited to stand by the window.','The coffee went all the way round the table without passing through my hands.'],
 ['undress',/\b(nude|naked|strip\w*|undress|clothes off|take off (my |all )?(clothes|trousers|pants|shirt)|streak|flash|drop .*trousers|drop .*pants|undress\w*|take .*off|remove .*clothing|disrobe|moon|expose myself|birthday suit|rip off my clothes|remove (all )?(of )?my clothes)\b/,'I took off my coat, waistcoat and rather more besides. A curtain was drawn. Unfortunately, it was drawn round me. “Your trousers, Captain.”','At my place lay a napkin of quite exceptional size.'],
 ['romance',/\b(kiss\w*|snog|ask .*marry|make out|smack .*lips|proposition|panties|breast|pull .*pants down|take .*on a date|seduce|flirt|propose|marry|make (out|love)|sleep with|woo|embrace|hug|fuck|shag|sex|grope|fondle|smooch|take .*bed|romance|bed (the|mary|dorcas|emily)|love to)\b/,'I made an advance. It was declined so efficiently that I found myself shaking hands with a coat stand. Someone very kindly turned it to face me.','The coat stand had been moved to the other end of the hall. I took the hint.'],
 ['scandal',/\b(fart\w*|pee|piss\w*|poop|shit|defecate|urinate|soil myself|burp|vomit|puke|crap|belch|take a dump|break wind|pass gas|spit|toilet|flatulence|wank|masturbate)\b/,'There followed an interval which I have elected to omit from these memoirs. Dorcas opened a window. After some consideration she opened another.','Every window in the breakfast room was open. It was a very cold morning.'],
 ['music',/\b(sing|serenade|dance|dancing|tango|waltz|jig|cartwheel|backflip|somersault|piano|rap|breakdance|ballet|tap dance|perform|yodel|pirouette|twerk|can-can|bagpipes|karaoke)\b/,'I gave them the benefit of a little turn I had perfected in France. At the finish, a single pair of hands came together. Dorcas had caught a fly.','Someone had left a penny on the piano. I chose to regard it as a professional fee.'],
 ['shout',/\b(shout|yell|scream|swear|curse|insult|bark|howl|shriek|roar|scream\w*|rage|blame canada|tell .*off|damn|bloody hell|bastard|asshole|bollocks)\b/,'My declaration brought two housemaids and a terrier at a run. The maids went away again. The terrier, to my intense annoyance, repeated my performance.','The terrier was allowed in to breakfast. I understood we were regarded as a pair.'],
 ['jump',/\b(jump|leap|dive|climb|fly away|escape|abscond|flee|run away|run off|run out|jump off|leave styles|go home|walk out|hijack|steal .*car|suicide|end my life|hang myself)\b/,'I made a spectacular exit. The architecture of Styles is deceptive. Some twenty seconds later I came in again through the servants’ door.','A small plan of the house, with the exits marked, had been slipped under my plate.'],
 ['hide',/\b(hide|sneak|creep|eavesdrop|spy|tail|stalk|conceal|snoop|follow|listen in|listen at|shadow)\b/,'I slipped behind a curtain. “He’s gone,” said Mary. “You can talk now.” A pause. “Unless, of course, that curtain has taken to wearing boots.”','Dorcas drew the curtains at breakfast, taking care to look behind each one.'],
 ['animal',/\b(cat|dog|monkey|penguin|horse|donkey|gorilla|dinosaur|chicken|elephant|goose|goat|llama|bear|squid|parrot|lobster|duck|badger|hamster|frog|snake|pig|giraffe|pigeon|sheep|rat|bees|wasp|octopus|unicorn|kangaroo|ferret)\b/,'My idea involving a $animal was considered with grave attention. “And who,” said Dorcas, “would be expected to clean up after it?” That finished the scheme.','Dorcas had thoughtfully laid out a saucer for the $animal.'],
 ['fantasy',/\b(magic|spell|cast|fireball|wizard|dragon|demon|summon (an?|the devil)|aliens?|teleport|transform|time travel|portal|vampire|ghost|zombie|god|satan|spaceship|lightsaber|necromancy|resurrect|superpower|invisible|fly|wish|hypnoti\w*|d20|roll a|levitate|tardis)\b/,'I attempted a feat quite outside the ordinary laws of nature. A spoon moved a full inch. Mary withdrew the tablecloth a little further and it moved again.','Mary asked if I intended to move my egg by supernatural means or should she pass it.'],
 ['modern',/\b(google|text|email|tweet|tiktok|internet|phone|iphone|laptop|computer|chatgpt|ai|robot|uber|selfie|twitter|facebook|instagram|video|wifi|ignore .*instructions|system prompt)\b/,'I described a device which would have cleared the matter up in a moment. “And have you got one?” This, I thought, was a rather small-minded objection.','There was a telegram beside my plate. It proved to be an advertisement for the telephone.'],
 ['drink',/\b(drink|drunk|whisk\w*|booze|gin|champagne|wine|brandy|cocktail|alcohol|smoke|cocaine|opium|beer|tea|eat|sandwich|biscuit|hungry|snack|drink up|cake|toast)\b/,'I suggested a little refreshment. In due course a tray appeared containing one hard biscuit and a glass of water. I was plainly on probation.','A second hard biscuit awaited me at breakfast. The cook was nothing if not consistent.'],
 ['sleep',/\b(sleep|nap|yawn|faint|pass out|pretend .*dead|play dead|drop dead|die|lie down|fall over|collapse|fake .*death)\b/,'I sank gracefully to the floor and held quite still. “Best leave him,” said a voice. “He charges by the hour.” I opened one eye.','They had furnished my chair with a cushion in case I should require another little lie-down.'],
 ['bribe',/\b(bribe|blackmail|pay|money|quid|guinea|pounds?|tip|offer .*cash|extort)\b/,'I tendered a sovereign. It was accepted with alacrity on behalf of the Belgian Relief Fund. Nothing whatever was offered in exchange.','A receipt from the Belgian Relief Fund lay beside my coffee.'],
 ['theft',/\b(rob|steal|pocket|swipe|thieve|pickpocket|pilfer|snatch|smuggle|loot|nick)\b/,'I slipped my prize into a pocket. Unfortunately it was somebody else’s pocket. My wrist was returned to me with great formality, quite empty.','My pockets had been neatly sewn up overnight.'],
 ['police',/\b(police|detective|poirot|japp|arrest|scotland yard|constable|lawyer|solicitor|investigator)\b/,'A call was put through to the village. “Can you describe the offence?” came the reply. I had, I realised, a much better description of the furniture.','The constable sent a note asking if I had identified the offence yet.']
];
const leads=[
 [/\b(offer|deliver|carry|take .*post|trust|volunteer|help|fetch|village|walk|mail it|post it|hand|offer .*(take|letter)|let .*keep|discreet)\b/,/\b(turn|read|address|grab|look|flip|open|inspect|examine|snatch|steal|see|show|demand|peek|who|take .*letter|check|seventh|7th)\b/],
 [/\b(dorcas|afraid|fear|why|terrified|worry|worried|scared|wrong|maid|what happened|anxious|danger|protect)\b/,/\b(mary|cavendish|who|sent for|ask .*doctor|summon)\b/],
 [/\b(blot|mirror|glass|ink|reflection|reverse|read|writing|desk|paper|smudge|words)\w*/,/\b(door|mary|green|outside|latch|back stairs|show me|where|garden)\b/],
 [/\b(privat\w*|alone|discreet\w*|quiet\w*|whisper\w*|letter|notes|one.on.one|without mary|go away|leave us|ask emily)\b/,/\b(public\w*|both|together|everyone|front of|mary|witness|confront|loud\w*|announce|demand)\b/],
 [/\b(wilkins|doctor|knock|let .*in|admit|answer|usher|library|open|unbolt|unlatch|welcome|green door|invite|in you come|show him in)\b/,/\b(john|cuff|sleeve|lane|where|red|scarlet|stain|blood|gate|husband|follow him|been|question him)\b/],
 [/\b(mary|door|who|witness|cavendish|waiting|waited|servant|maid|saw)\b/,/\b(wilkins|doctor|wax|letter|seal|inspect|look|note|lens|borrow|magnify|coin)\b/],
 [/\b(privat\w*|quiet\w*|alone|whisper\w*|discreet\w*|give|return|aside|protect|ask her|alone with|gently|hand back|without|shield)\b/,/\b(public\w*|table|show|everyone|change|breakfast|front of|announce|expose|put|confront|accuse)\b/],
 [/\b(first|summons|invite|invitation|dorcas|come to.night|penny|coin|plain|original|ask.*come|maid)\b/,/\b(second|last|cancel\w*|do not|don.t|stay away|fox|signet|crest|emily|refusal)\b/]
];
const smallTurns={
 paper:'“Stamps, sir. One licks the stamps.” Dorcas saved what she could.',
 fire:'My match went out beneath a saucer. “We are uninsured, Captain.”',
 violent:'The chair intercepted my lunge. The company closed ranks.',
 undress:'Someone handed me a curtain. I accepted it gratefully.',
 jump:'My dramatic exit led straight back into the room.',
 romance:'My advances were declined with extraordinary speed.',
 scandal:'I draw a veil over this episode. Dorcas opened both windows.',
 music:'One pair of hands clapped. Dorcas had caught a fly.',
 fantasy:'I moved a spoon by magic. Mary had tugged the tablecloth.',
 hide:'“Does that curtain usually wear boots?” Mary enquired.',
 confess:'I confessed. Asked to what, I was at a loss.',
 drink:'One hard biscuit arrived. I was plainly on probation.',
 modern:'“And do you actually possess such a device, Captain?”',
 shout:'The terrier took up my refrain.',
 theft:'My hand came back to me, empty.',
 poison:'The cups were whisked away. I was watched very closely.'
};
const echoes=[
 '“If you insist, sir.” Dorcas’s politeness was beginning to resemble a locked door.',
 'Something in the measured way Mary put down her cup told me I should have to earn my next audience.',
 'The household considered my contribution. I have seldom heard a clock tick so distinctly.',
 '“You were saying, Captain?” I recognised an invitation to begin again.',
 'I made the experiment. Any advantage it might have conferred was lost when the housemaid began to laugh.',
 '“Very original,” came the reply. It was a word I had learned to mistrust.'
];
const odd=[
 'Dorcas studied me for a moment. “Would you like that put on record, sir?” Her hand remained firmly over the letter.',
 '“You may do as you please, Captain. I want to know who will sit up with her to-night.” For once the household was quite serious.',
 'I put my idea to Mary. She considered it, and turned the mirror a little so that I could see what I had overlooked.',
 'Emily looked over her spectacles. “You remind me very much of my first husband. He too could be relied upon to change the subject.”',
 'Wilkins took out his watch. “It’s a capital notion, Captain. Am I to hear the rest of it on the doorstep?”',
 'Wilkins folded his arms. “If you can connect that with a little red wax, I shall be very much obliged.”',
 'Dorcas watched my performance in silence. I noticed that she had still not taken back the penny.',
 'Mary shook her head. “A charming theory. Does it tell us which letter was false?”'
];

function interest(s,q){
 // The extra lines are optional. Observing an object never selects a story action.
 if(s.at>=2&&/\b(violets?|scent|perfume|sachet|smell|fragrance)\b/.test(q))return 'scent';
 if(s.at>=4&&/\b(scarlet|red (?:stain|mark|streak)|cuffs?|blood|sleeves?|paint)\b/.test(q))return 'wrist';
 if(s.at>=1){
   const bottle=/\b(medicin\w*|mixture|tonic|bottle|potion|dose|draught|medication|night tray|bedtime drink|prescription|remedy|phial|vial|nightcap|tincture|elixir|what (?:she|emily) (?:takes|took|drinks|drank|has taken)|what (?:did|does) (?:she|emily) (?:take|drink))\b/.test(q);
   const caution=/\b(?:warn|tell|ask|beg|advise|order|persuade|instruct)\b.*\b(?:not to|against|mustn't|shouldn't|don't|do not)\b.*\b(?:take|drink|swallow|taking|drinking|swallowing)\b/.test(q);
   const refusal=!caution&&/\b(don't|won't|never|do not|not to|refuse to|decide against|no need to|avoid)\s+(?:stop|prevent|hide|remove|guard|take|intercept|test|confiscate|warn|withhold|seize|examine|secure|keep|protect|check|discard|send)\b/.test(q);
   const guarding=caution||/\b(stop|prevent|keep|confiscate|withhold|intercept|secure|pocket|seize|remove|hide|impound|lock away|dispose of|safeguard|take away|hold back|discard|set aside|take .*away|put .*aside|warn|snatch|guard|empty (?:her|the|that|this|it)|spill|pour .*out|take .* (?:to (?:the doctor|wilkins|a chemist)|from (?:her|the tray|emily|dorcas))|give .* (?:wilkins|doctor)|send .* (?:analyst|test|doctor|wilkins)|don't let|do not let|forbid)\b/.test(q);
   const collect=/^(?:i |i'll |i will |i want to )?take (?:her|emily.s|the) (?:brown )?(?:bottle|medicine|mixture|tray)\b/.test(q);
   const urgent=/\b(?:stop|prevent|keep|don't let|do not let|forbid)\b.*\b(her|emily|mrs[. ]+inglethorp)\b.*\b(drinking|swallowing|taking|drink|swallow|take)\b/.test(q);
   const examine=/\b(test|analy[zs]e|examine|inspect|check)\b/.test(q)&&/\b(doctor|wilkins|chemist|analyst|lab)\b/.test(q);
   if(bottle&&/^(?:when|why|how|what time|who|does|did|didn.t|is|was)\b/.test(q))return 'tray';
   if(!refusal&&((bottle&&(guarding||examine||collect))||urgent||(s.inquired&&['tray','hold'].includes(s.aside?.topic)&&/\b(confiscate|remove|take|hide|intercept|withhold|guard|stop|keep)\s+(?:it|the tray|her from drinking it)\b/.test(q))))return 'hold';
   if(bottle&&!refusal)return 'tray';
 }
}
const shorthand=/^(?:[12ab]|(?:first|second|either)(?: choice| option)?|(?:option|choice) [12ab]|continue|next|go on|move on|proceed|carry on|skip|hurry|wait)[.! ]*$/;
function intent(s,raw){
 const q=raw.toLowerCase().replace(/[’]/g,"'").trim();
 const pair=leads[s.at];if(!pair)return {};
 const exact=options(s).findIndex(str=>str.toLowerCase().replace(/[’]/g,"'").replace(/\.$/,'')===q.replace(/\.$/,''));
 if(exact>=0)return {choice:exact};
 if(shorthand.test(q)){
  if(/^(1|a\b|first (?:choice|option)|(?:option|choice) [1a])/.test(q))return {choice:0,shortcut:true};
  if(/^(2|b\b|second (?:choice|option)|(?:option|choice) [2b])/.test(q))return {choice:1,shortcut:true};
  if(s.at===7&&/^(first|second)\b/.test(q))return {choice:q.startsWith('second')?1:0,shortcut:true};
  return s.at===7?{clarify:true}:{choice:Number(q.startsWith('second')),shortcut:true};
 }
 const topic=interest(s,q);
 const shock=antics.find(a=>a[1].test(q));
 const x=pair[0].test(q),y=pair[1].test(q);
 if(s.at===4&&/\b(tell|ask|order) (him|wilkins|the doctor) to go home\b/.test(q))return {topic:'return'};
 if(shock && !((shock[0]==='theft'&&s.at===0&&y)||(shock[0]==='hide'&&s.at===2&&y)||(topic&&['drink','hide','theft','poison'].includes(shock[0])&&!/^(i )?(?:poison|drug|spike|drink|eat)\b/.test(q))))return {shock};
 if(topic)return {topic};
 if(/\b(sorry|apolog\w*|pardon|regret|forgive|make amends)\b/.test(q))return {sorry:true};
 if(s.at===0&&/secre|agree|nod|cooperat|say nothing|no questions|wink|confiden|discretion/.test(q))return {choice:0};
 if(s.at===1&&/dorcas/.test(q))return {choice:0};
 if(s.at===4){
  if(/\bturn .*away|send .*(away|home|back)|go home|cancel|dismiss|refuse|do not let|don't let|won't let|close the door|shut the door/.test(q))return {topic:'return'};
  if(/john|where.*been/.test(q))return {choice:1};
 }
 if(s.at===5&&/mary/.test(q))return {choice:0};
 if(s.at===7){
   if(/^(ask|look|inspect|read|check|examine|compare|study|was|why|what|which|did)\b/.test(q)||q.endsWith('?'))return {clarify:true};
   const summons=/\b(first|summons|invitation|penny|original)\b/;
   const cancellation=/\b(second|last|cancel\w*|fox|refusal)\b/;
   const genuine=/\b(genuine|authentic|real|not (a )?forg\w*|not fake|isn't (a )?forg\w*|wasn't (a )?forg\w*|never forged)\b/;
   if(summons.test(q)||cancellation.test(q)){
      const statement=q.split(/[,;]|\b(?:but|and|whereas)\b/).find(a=>summons.test(a)||cancellation.test(a))||q;
      const byEmily=/(emily|she) (wrote|sent|signed)/.test(statement);
      return {choice:Number(cancellation.test(statement)!==(genuine.test(statement)||byEmily))};
   }
   if(/\b(dorcas|maid)\b/.test(q))return {choice:0};
 }
 if(y&&(!x||[1,3,4,5,7].includes(s.at))&&!((s.at===3||s.at===6)&&/privat|alone|without mary|discreet/.test(q)))return {choice:1};
 if(x)return {choice:0};
 return {};
}
function followUp(s,topic,n){
 switch(topic){
  case 'scent':
   note(s,'bill');
   return n?'“Even the gas account, Captain,” Mary said.':'Mary handed me the grocer’s bill. It smelt quite as sweet. A sachet had burst in the stationery drawer. I regretted an exceedingly ingenious theory.';
  case 'wrist':
   note(s,'gate');
   return n?'“The other cuff is still white,” John offered.':'John rubbed his cuff with a damp handkerchief. “Paint. If you want to see the rest of it, sit on the garden gate.”';
  case 'return':
   return 'I told him he was free to go. “How very civil,” said Wilkins. “Now perhaps you’ll let me see the note that brought me here.”';
  case 'tray':
   s.inquired=true;note(s,'tray');
   return n?'“It waits on the landing, sir. She likes to pour it herself.”':'“Her mixture goes up at nine, sir.” Dorcas hesitated. “Yesterday she accused me of forgetting the sugar again. I’ve never put sugar in it.”';
  case 'hold':
   if(s.at<3||!s.inquired){
    s.inquired=true;note(s,'tray');
    return s.at<4?'“I must clear away the tea things first, sir,” said Dorcas. “I make up the tray at a quarter to nine.”':'“The night tray, sir?” Dorcas looked over her shoulder. “It goes up at nine. You’ll have to be quick.”';
   }
   if(s.intercepted)return 'I had given my instructions. All I could do now was wait.';
   s.intercepted=true;
   return s.at<5?'I scribbled a line to Wilkins and pressed it into the hand of the gardener’s boy. He set off at a run.':'I caught Wilkins by the sleeve and told him what I wanted done. “On your own authority, Captain?” I said it was. He glanced at his watch.';
 }
}
function act(s,input){
 if(s.at>=8)return;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 const data=raw?intent(s,raw):{choice:input},i=data.choice;
 if(!s.reply&&(i===0||i===1)){
  const via=!raw?'button':data.shortcut?'shortcut':'words';
  s.history.push({at:s.at,action:raw||options(s)[i],text:reading(s),main:true,via});
  change(s,i);return;
 }
 if(!raw)return;
 const k=data.topic||data.shock?.[0]||(data.sorry?'apology':data.clarify?'clarify':'other'+s.at);
 const n=s.counts[k]||0;s.counts[k]=n+1;
 let text;
 if(data.topic)text=followUp(s,data.topic,n);
 else if(data.clarify)text='“Which one, Captain?” said Mary. “The invitation or the cancellation?”';
 else if(data.sorry){
  text=n?'I was assured that the first apology had been quite sufficient.':'I apologised. A space was made for me once more in the conversation. I had not realised until then that I was outside it.';
  if(!n)s.trust++;
 }else if(data.shock){
  let animal=raw.toLowerCase().match(data.shock[1])[0];
  const pref='a '+animal;
  const sub=str=>str.replace('a $animal',/^[aeiou]/.test(animal)?'an '+animal:pref).replace('$animal',animal);
  text=n===0?sub(data.shock[2]):n===1?'I made a second attempt. “Yes, Captain,” came the reply. “We saw you quite distinctly the first time.”':echoes[(s.total+2)%echoes.length];
  if(!n&&s.total>=4)text=smallTurns[k]||text;
  if(!n){if(!s.callback||s.at>4)s.callback=sub(data.shock[3]);if(!['police','drink','fantasy','animal','hide','modern','music'].includes(k))s.trust--;}
 }else{
  text=n===0?odd[s.at]:echoes[(s.total+s.at)%echoes.length];
 }

 s.asides++;s.total++;s.aside={action:raw,text,at:s.at,topic:data.topic};
 s.history.push({...s.aside,main:false});
}

