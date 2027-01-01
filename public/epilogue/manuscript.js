// The shelf contains only narrative flags. Private notes and typed input stay in the chapter save.
const shelfKey='styles.volumes.v1';
function volumes(store){
 const list=JSON.parse(store.getItem(shelfKey)||'[]');
 return Array.isArray(list)?list.filter(b=>b&&Number.isSafeInteger(b.id)&&b.facts&&b.cuts):[];
}
function fileVolume(store,s){
 const list=volumes(store);
 let b=list.find(v=>v.id===s.run);
 if(!b){
  b={id:s.run,facts:{...s.facts},alive:s.alive,credit:credits(s)[0],cuts:{},standalone:typeof standalone!=='undefined'&&standalone};
  list.unshift(b);
 }
 if(s.at===8){b.finished=true;b.error=!!s.error;b.last=ending(s)}
 store.setItem(shelfKey,JSON.stringify(list));
 return b;
}
function editVolume(store,id,n){
 const list=volumes(store),b=list.find(v=>v.id===id);
 if(!b)throw Error('Missing manuscript');
 b.cuts[n]=!b.cuts[n];store.setItem(shelfKey,JSON.stringify(list));
 return b;
}
const roman='I II III IV V VI VII VIII IX X XI XII XIII'.split(' ');
function pages(b){
 const f=b.facts;
 const leaves=[];
 function add(place,title,art,body,note,full,privateLine,privateNote){
  const i=leaves.length,cut=!!b.cuts[i];
  leaves.push({place,title,art,body,note:cut&&privateNote?privateNote:note,editable:!!full,cut,quote:cut?privateLine:full});
 }
 add('Essex','The lodge gates','arrival/01','I had known Styles as a boy. What a comfort it was, coming back from the Front, to find the same bend in the drive. I quite forgot that the people might have changed.',f['1-rumour']?'You asked her whether she had seen them together. Keep that question.':'A most respectable beginning. I have made only six alterations.',
 f['1-money']?'John told me he was very hard up.':null,'John and I discussed old times.','The state of his affairs was hardly yours to disclose.');
 add('Two breakfasts',b.alive?'The second egg':'An empty place','arrival/tea',b.alive?'To see Mrs Inglethorp take the top off a second egg gave me greater satisfaction than any breakfast I have eaten since. I had got the bottle to Wilkins in time.':'I can recall the pattern of the china and the exact position of the marmalade. I cannot recall who first spoke of Mrs Inglethorp in the past tense.',b.alive?'The best sentence in the book, Hastings. She lived to read it.':f['2-bill']?'You traced the violets to a drawer. Very sound.':'You may leave this page as it stands.');
 add('The bedroom','The broken cup','broken-cup/floor','The lamp had broken into great curved pieces. Beside the cup lay a little heap of powder. Lawrence had put his heel on it.',f['3-contrast']?'You saw at once that the two things had fallen very differently.':'It is a curious thing to destroy a cup before one knows whose it is.',
 f['3-name']?'He feared it had belonged to Cynthia.':null,'He had a reason he could not give the police.','There are other people in this history besides the police.');
 add('Leastways Cottage','A little out of true','grey-cells/room','Mrs Inglethorp had found a Belgian refugee work on the books of her relief fund. On the wall hung a picture of the square in his own town.',f['4-photograph']?'You took the trouble to turn it over. I am glad.':'It is still the best likeness I have of the place.',
 'She left it crooked to give him something to put right.','I shall say nothing of the little custom they had between them.','Thank you, my friend.');
 add('The morning room','A gentleman’s hat','discretion/sets:1','I had rehearsed a great many questions for Alfred Inglethorp. When he stood before me, hat in hand, I found it extraordinarily hard to put the first.',f['5-cart']?'You got him to count the girls on the cart. A most useful indiscretion.':'Sympathy is an excellent beginning to an interview.');
 add('Abbey Farm','At six o’clock','identification/places:1','At six a gentleman with a black beard bought strychnine. Two and a half miles away a gentleman with precisely the same beard raised his hat to three girls on a cart.',f['6-waited']?'You discovered that he waited for the cart. A witness by appointment!':f['6-stranger']?'You asked Mace when he had first met his customer. Excellent.':'A beard, you see, has no alibi.',
 f['6-love']?'Mrs Raikes told me it was John she loved.':null,'I have her permission to say where Alfred was. That will suffice.','You have kept faith with the lady.');
 add('The long gallery','Five minutes','five-minutes/corridor',f.earlyArrest?'Japp had arrested the very man who most desired to be arrested. I have seldom seen an inspector so put out by the discovery of an alibi.':'Japp wished to make an arrest. Poirot wished for five minutes. It was some time before I understood what a close thing it had been.',f.trap?'You understood why a guilty man might welcome a trial.':f.reversed?'You overturned that table with considerable spirit.':'I am obliged to you for allowing me five minutes.');
 add('The west wing','Within earshot','earshot/mary:0','I had believed that a person who heard a noise could tell me where it came from. Poirot asked instead where the person must have been to hear it.',f.kept&&!f.disclosed?'You left her to speak in her own time. A kindness.':f.brokeWord||f.disclosed?'An omission now will hardly recall a confidence once given away.':'An experiment saves a great deal of argument.',
 f.confidence?'Mary had told me in private that she was in Emily’s room.':null,'Mary gave her own account of that morning.',f.disclosed||f.brokeWord?'You have at least spared her a second telling.':'You kept your word on paper, too.');
 add('On the croquet lawn','The Blue Cotton','extra-cup/lawrence:0',f.love?'I had scarcely looked at Lawrence before he put a finger to his cuff. Cynthia had mended it with blue cotton. He had a drawer full of shirts. He went on wearing that one.':'Cynthia had mended Lawrence’s shirt with blue cotton. I learnt in due course why a man with a drawer full of good shirts went on wearing that one.',f.love?'You got him to speak, Hastings. I got a very full account of the weather.':'He wore it again. An entire love letter in three stitches.',
 f.love?'“I’m in love with her, Hastings. Absurdly.”':'She showed me the other wrist. He had asked her to do that one too.','What he told me next I have no right to set down here.','A very good omission, mon ami. I shall make no corrections.');
 add('The servants’ hall','Ring for Dorcas','dorcas/board','The bell had been out of order on Monday. By Tuesday it was mended. We had been considering the events of a night when everything went wrong for the conspirators.',f.monday?'You had the right night before John’s arrest. I have put a star beside it.':'One day too late. A most expensive delay.');
 add('The Old Bailey','A house of cards','cards/counsel:0',f.removed?'I regret that the concluding portion of this account must depend upon the observations of others. An usher had taken a particular interest in me.':'Sir Ernest was pink, exceedingly cheerful and, to my considerable relief, quite as formidable as he appeared frivolous.',f.check?'You asked who had actually taken delivery. An excellent question.':f.lawrenceHelped?'Your note got Lawrence out of the box. He had had enough.':'A black gown makes a remarkably good background for pink.',
 f.loveDisclosed?'I had given counsel Lawrence’s reason for fearing for Cynthia.':null,'I sent a few words to the defence.','Leave the name out. The court has heard enough.');
 add('Kensington','The last link','last-link/turn:2','The letter was in three pieces. I was obliged to unroll them very carefully. I had seen the name at the head of it a hundred times. I had never seen it preceded by “Dearest”.\nIt was addressed to Evelyn Howard. Alfred had written it. The shop, the alibi, the parcel — all had been arranged between them. The danger had lain in the last dose of Mrs Inglethorp’s own tonic.',b.credit,
 'Poirot told me later that he could have spared John the trial. He believed it would bring Mary and John together.','John came home. I was there to see how Mary received him.','You are entitled to criticise me, Hastings. Even in print.');
 if(b.finished)add('Leastways Cottage','Thursday','grey-cells/window',b.last,b.error?'I have left the total as you wrote it.':'I have no corrections to make.');
 return leaves;
}
