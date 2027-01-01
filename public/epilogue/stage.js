// A visit is a view of the interview. Never rewind the saved story or refile a volume.
let visitXIII=null;
function interviewXIII(s,book=null,params=new URLSearchParams()){
 const archived=book&&book.id!==s.run;
 const source=archived?{...fresh(),facts:book.facts,alive:book.alive,archivedCredit:book.credit}:s;
 const page=Math.max(0,Math.min(12,parseInt(params.get('page'),10)||0));
 let bookURL='';
 if(book){
  const q=new URLSearchParams({id:book.id,page});
  if(params.get('draft')==='1'){
   q.set('draft','1');
   if(params.has('leaf'))q.set('leaf',Math.max(0,Math.min(12,parseInt(params.get('leaf'),10)||0)));
  }
  bookURL='/epilogue/casebook.html?'+q;
 }
 return {...source,returnVisit:true,at:1,asides:0,aside:null,bookURL,
  resumeLabel:s.at===8?'Back to the ending':'Continue the epilogue',clues:source.clues.slice()};
}
function enterXIII(s){
 const params=new URLSearchParams(location.search);
 if(!params.has('talk'))return;
 const volume=(saved(shelfKey)||[]).find(b=>b.id===Number(params.get('talk')));
 if(volume)visitXIII=interviewXIII(s,volume,params);
}
function speakXIII(s){
 cancelReply();
 if($('modal').open)hide();
 visitXIII=interviewXIII(s);
 $('action').value='';
 render(true);
 $('action').focus({preventScroll:true});
}
function leaveXIII(){
 cancelReply();
 visitXIII=null;
 const url=new URL(location.href);
 for(const name of ['talk','page','draft','leaf'])url.searchParams.delete(name);
 history.replaceState(null,'',url);
 $('action').value='';
 render(true);
}
const downstairs=[
 ['Drawing',12,'Drawing room',()=> 'We forgot a visitor when we counted the coffee cups.','piano','Look on the piano'],
 ['Hall',37,'The hall',()=> 'Cynthia’s cup was in the brass vase.','hall','Examine the table'],
 ['Dining',62,'Dining room',()=> 'John is home again.','dining','Look at the places'],
 ['Pantry',87,'The pantry',()=> 'The bell failed on Monday.','silver','Ask about the cups']
];
const stagePicture=s=>garden(s)?'arrival/tea':'grey-cells/room';
function recordDetail(s,k,label){
 if(!knows(s,k)){s.clues.push(k);s.history.push({at:s.at,inspection:true,action:label,text:evidence[k][1]});save()}
}
function caseNotes(s){
 const g=s.sheet;
 return '<p class="cap">In blue ink · H. P.</p>'+credits(s).map(c=>'<div class="entry ink">'+html(c)+'</div>').join('')+
 (g?'<section class="entry"><h3>My private sheet</h3>'+paras([g.lead&&'Principal — '+g.lead,g.ally&&'Accomplice — '+g.ally,g.method&&'Method — '+g.method,g.night&&'Night — '+g.night,g.text].filter(Boolean).join('\n'))+
 '<h3>The reconstruction</h3>'+paras('Alfred and Evelyn acted together. The tonic was meant for Monday. The purchase was staged.')+'</section>':'')
}
function reviewXIII(s){
 pop('Poirot’s corrections',caseNotes(s)+'<button class="primary" id="back">Back to our conversation</button>');
 $('back').onclick=hide;
}
function chooseXIII(s,i){
 if(s.returnVisit){
  if(i===0)return reviewXIII(s);
  if(i===1&&s.bookURL){save();return location.assign(s.bookURL)}
  return leaveXIII();
 }
 if(s.at===8)return i===0?openBook(s):i===1?journal():restart();
 if(s.at===6&&i===0)return openBook(s);
 if(s.at===1&&i===2)return reviewXIII(s);
 if(s.at===2&&s.verdict&&i===1)return $('action').focus();
 play(i);
}
function interceptXIII(s,input){
 if(typeof input!=='string')return false;
 if(s.at>0&&/^(?:read|open|check|look at|review|see|show).*?(?:deductions?|sheet|corrections)/i.test(input)){reviewXIII(s);return true}
 if(s.returnVisit&&s.bookURL&&/^(?:open|return to|back to|edit|read).*?(?:manuscript|casebook|draft)/i.test(input)){location.assign(s.bookURL);return true}
 if(s.at>=6&&/^(?:read|open|edit|review|look at).*?(?:casebook|manuscript|draft)/i.test(input)){openBook(s);return true}
 return false;
}
function openBook(s){
 save();
 try{
  const b=fileVolume(localStorage,s);
  location.assign('/epilogue/casebook.html?id='+b.id+'&page='+(s.at===6?8:0));
 }catch{
  pop('My manuscript','<p>This browser could not save the manuscript. You can still read and print your draft here.</p>'+pages({facts:s.facts,cuts:{},credit:credits(s)[0],alive:s.alive,finished:s.at===8,last:ending(s)}).map(p=>'<section class="entry"><h3>'+html(p.title)+'</h3>'+paras(p.body)+(p.quote?paras(p.quote):'')+'</section>').join('')+'<button class="primary" id="print">Print my draft</button>');
  $('print').onclick=()=>window.print()
 }
}
function questionXIII(s,action){return {chapter:'epilogue',scene:s.at,action,alive:s.alive}}
function afterXIII(s){
 $('consult').hidden=s.returnVisit||s.at<3;
 $('ask').textContent='Back to Poirot';
 $('consult').onclick=()=>speakXIII(s);
 $('leaf').classList.toggle('visiting',!!s.returnVisit);
 if(s.returnVisit){
  $('place').textContent='In conversation with Poirot';
  $('progress').textContent='';
  $('progress').hidden=true;
 }else $('progress').hidden=false;
 const typing=$('action'),place=garden(s)?'Speak to Cynthia or Lawrence…':s.at===7?'Try your own action…':'Ask Poirot anything…';
 typing.placeholder=place;typing.setAttribute('aria-label',place);$('type').querySelector('button').textContent=garden(s)||s.at===7?'Act':'Ask';
 if(s.at>=6&&!s.returnVisit){
  try{fileVolume(localStorage,s)}catch{stored=false}
 }
 if(!stored)$('progress').append(' · Changes cannot be saved in this browser');
 if(s.at===8)$('moves').firstChild.classList.add('strong');
}
function showStage(s){
 const a=s.at,pic=$('picture'),labels=$('labels'),pair=garden(s);
 $('house').onclick=()=>viewHouse(s,0,downstairs);
 $('scene').dataset.stage=pair?'garden':a===8?'end':'study';
 const sober=a===2||a===5||a===0&&!s.aside||s.aside&&/hang|trial|afraid|mary|john|emily|death|murder|mistake|betray|dead|regret/i.test(s.aside.action);
 const cell=pair?(a===4?3:2):sober?1:0;
 const mood=pic.dataset.cell;
 if(mood&&mood!==String(cell)&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&Math.floor(Number(mood)/2)===Math.floor(cell/2)){
  const old=pic.cloneNode(false);old.removeAttribute('id');old.className='still';old.setAttribute('aria-hidden','true');
  pic.after(old);
  old.animate([{opacity:1},{opacity:0}],{duration:240,easing:'steps(3,end)'}).finished.then(()=>old.remove());
 }
 pic.style.backgroundPosition=(cell%2?'99.75%':'0.25%')+' '+(cell>=2?'99.75%':'0.25%');
 pic.setAttribute('aria-label',pair?'Cynthia inspects the blue stitches on Lawrence’s cuff in the rose garden.':sober?'Poirot considers the manuscript by his geraniums.':'Poirot makes a correction to my manuscript.');
 if(pic.dataset.cell!==String(cell)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  pic.animate([{opacity:.45,transform:'translateY(2px)'},{opacity:1,transform:'translateY(0)'}],{duration:290,easing:'steps(5,end)'})
 }
 pic.dataset.cell=cell;
 labels.replaceChildren();
 function make(label,x,y,fn,kind='tag'){
  const b=document.createElement(kind==='face'?'span':'button');b.style.left=x+'%';b.style.top=y+'%';b.className=kind;
  if(kind==='tag')b.textContent=label;
  else if(kind==='lens')b.innerHTML='<span class="hotspot"><svg class="icon"><use href="#'+(knows(s,label)?'spark':'lens')+'"/></svg></span>';
  if(kind==='face'){b.dataset.person=label;b.setAttribute('aria-hidden','true')}
  else b.setAttribute('aria-label',kind==='lens'?evidence[label][0]:label);
  if(kind==='lens')b.dataset.clue=label;
  b.onclick=fn;labels.append(b);
 }
 function lens(k,x,y){make(k,x,y,()=>{
  recordDetail(s,k,evidence[k][0]);showStage(s);
  pop(evidence[k][0],'<div class="prose">'+paras(evidence[k][1])+'</div><button class="plain" id="back">Back</button>');
  $('back').onclick=hide;
 },'lens')}
 function actor(name,x,y,action){
  make(name,x,y,action,'face');make(name,x,99,action);
 }
 if(pair){
  actor('Cynthia',29,36,()=>play('Ask Cynthia how long she has known Lawrence loves her.'));
  actor('Lawrence',69,25,()=>play('Ask Lawrence about his cuff.'));
  lens('cotton',a===4?66:59,a===4?76:91);
 }else{
  actor('Hercule Poirot',50,32,()=>reviewXIII(s));
  lens('frame',12,73);lens(a===6?'paper':'pen',a===6?77:58,83);
 }
}
