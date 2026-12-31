// A locked camera and twelve separately posed clay figures. The actor holds
// the last exposure until the next cue, including while a reader is thinking.
const poses={
 welcome:[0,1,2,1,0,3],reply:[3,0,1,2,0],pay:[7,6,3,0],quiet:[0,4,5,11],
 listen:[5,4,4,7,4],wait:[7,4,5],consider:[4,5,8,4],doubt:[4,7,10],surprise:[4,9,9,5,0],
 home:[5,11],twist:[7,8,8,4],flowers:[4,7,6,7,4],joke:[7,0,1,2,0],point:[5,4,3],
 offence:[9,4,10],warm:[11,5,1,0],toast:[5,6,3,0],depart:[5,7,4]
};
let cueTimer,restTimer,pose=-1,stageToken='';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function stagePicture(s){return s.outcome==='custody'?'breakfast/6':s.outcome==='exile'?'arrival/01':rooms[s.at][3]}
function expose(i){
 if(i===pose)return;
 pose=i;
 $('puppet').style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';
}
// Start the gesture when its first exposure can actually be seen. Never
// block reading, or play a stale gesture if the player moves on meanwhile.
const puppetSheet=new Image();
puppetSheet.src='/grey-cells/poirot.webp';
let cueId=0;
const sheetReady=puppetSheet.decode?.().catch(()=>{});
async function perform(name){
 const id=++cueId;
 clearTimeout(cueTimer);clearTimeout(restTimer);
 const strip=poses[name]||poses.listen,settle=strip[strip.length-1];
 let i=0;
 if(reduced()){expose(settle);return}
 expose(strip[0]);
 await sheetReady;
 if(id!==cueId||$('stage').hidden)return;
 function next(){
  const f=strip[i++];expose(f);
  if(i<strip.length)cueTimer=setTimeout(next,f===1?110:f===9?310:f===11?850:f===8?370:220);
  else if(![10,11].includes(settle))restTimer=setTimeout(glance,6500);
 }
 function glance(){
  if(!document.hidden&&!$('modal').open&&!reduced()){
   expose(settle===0?1:settle===3?8:settle===5?4:5);
   cueTimer=setTimeout(()=>expose(settle),settle===0?125:620);
  }
  restTimer=setTimeout(glance,9300);
 }
 next();
}
function direction(s){
 const k=s.aside?.topic;
 if(k==='correct')return s.caught?'surprise':'point';
 if(k==='flowers')return s.counts.flowers===1?'flowers':'doubt';
 if(k==='moustache')return 'twist';
 if(k==='home')return 'home';
 if(['theft','attack','plant','insult'].includes(k))return 'offence';
 if(k==='lie'||k==='charge')return 'doubt';
 if(s.aside)return s.at<2||['magic','scandal','dance','kiss'].includes(k)?'joke':'consider';
 return ['welcome',s.trail[0]?'reply':'pay','quiet','listen',s.lead==='noise'?'consider':'wait',
   s.told==='lie'?'doubt':'point',s.caught?'welcome':'twist',s.trail[6]?'toast':'home','depart'][s.at];
}
// Coordinates belong to the 3:2 sets, not the viewport.
const objects={
 geranium:['The geraniums',10,44,21,34,'window',15,59,'Look at the sill','One of the pots appeared to have been moved.','flowers'],
 boots:['The soles',69,47,19,31,'window',89,20,'Examine my own soles','Poirot was studying my feet from above. I thought I might improve upon his view.','consider'],
 photograph:['The photograph',4,60,18,31,'room',1,89,'Turn the frame over','I knew the tower. I had seen it from a train in the first autumn of the war.','home'],
 wax:['The green tin',31,78,25,19,'room',31,98,'Ask what it is for','The little tin was worn quite smooth round the rim.','twist'],
 toast:['The breakfast plate',68,65,27,28,'room',91,90,'Lift the saucer','I should have said that he had made an excellent breakfast.','toast'],
 case:['The travelling bag',85,28,15,28,'room',100,37,'Examine the handle','I had last seen the bag on a very different sort of journey.','consider']
};
function markObjects(s){
 for(const b of $('objects').children){
  const key=b.dataset.key,seen=knows(s,key);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Inspect ')+objects[key][0].toLowerCase());
  b.innerHTML='<span aria-hidden="true">'+(seen?'✓':'<svg class="icon"><use href="#lens"/></svg>')+'</span>';
 }
}
function examine(k){
 const [name,,,,,picture,x,y,label,front,cue]=objects[k];
 perform(cue);
 const image=k==='photograph'?'<div class="frame"><div class="front"></div><div class="verso"><i>To be returned to<br>its proper place.</i></div></div>':k==='boots'?'<div class="study boot"></div>':'<div class="study" style="background-image:url(/grey-cells/'+picture+'.webp);background-position:'+x+'% '+y+'%"></div>';
 pop(name,image+'<div id="finding" class="prose" aria-live="polite"></div><button class="primary" id="look"></button><button class="plain" id="back">Back to Poirot</button>');
 let seen=knows(state,k);
 function draw(){
  $('finding').innerHTML=paras(seen?evidence[k][1]:front);
  $('look').textContent=seen?'Look again':label;
  document.querySelector('.study,.frame').classList.toggle('near',seen);
 }
 draw();
 $('look').onclick=()=>{
  seen=!seen;
  if(seen&&!knows(state,k)){
   note(state,k);state.history.push({at:state.at,action:label,text:evidence[k][1],inspection:true});
   markObjects(state);save();
  }
  draw();
 };
 $('back').onclick=()=>{hide();perform(cue)};
}
function meetFriend(){
 const s=state,publicFace=s.at<2;
 perform(publicFace?'welcome':'consider');
 const detail=publicFace?'He is speaking to me. His eyes, however, keep travelling to the windows opposite.':
  s.at===2||s.at===7?'He has straightened the comb twice. The photograph remains crooked.':'The little movements of his hands are deceptive. When I hesitate over a word his fingers become quite still.';
 pop('Hercule Poirot','<div class="portraitStill"></div><p class="cap">My old friend · Belgium</p><div class="prose">'+paras(detail)+'</div><button class="primary" id="speak">'+(publicFace?'Compliment the moustache':'Ask if he misses home')+'</button><button class="plain" id="back">Back to the scene</button>');
 $('speak').onclick=()=>{hide();play(publicFace?'Compliment his moustache.':'Do you miss Belgium?')};
 $('back').onclick=hide;
}
function caseNotes(s){
 const offer=s.at===3;
 let body='<h3 class="cap">'+(offer?'What shall I tell Poirot?':'From Styles')+'</h3>';
 for(const [key,label,line] of papers(s)){
  body+='<section class="entry"><h3>'+html(label)+'</h3>'+paras(line);
  if(offer)body+='<button class="plain" data-tell="'+key+'">Tell Poirot'+(key==='name'?' in confidence':'')+' →</button>';
  body+='</section>';
 }
 if(s.clues.length)body+='<h3 class="cap">At Leastways Cottage</h3>';
 return body;
}
function bindPapers(){
 for(const b of document.querySelectorAll('[data-tell]'))b.onclick=()=>{hide();play({lead:b.dataset.tell})};
}
function showStage(s){
 const done=s.at===8;
 $('papers').hidden=s.at!==3;
 $('papers').onclick=()=>$('notes').click();
 $('scene').dataset.location=done?'finish':s.at<2?'street':'inside';
 $('stage').hidden=done;
 $('arrival').hidden=s.outcome!=='return';
 $('arrival').onclick=()=>{pop('Alfred Inglethorp','<div class="portraitStill alfred"></div><div class="prose">'+paras('His hat was in his hand. I should have said, seeing him at a distance, that he had just taken it off. A little ring of moisture had formed on the brim where his fingers held it.')+'</div><button id="back" class="primary">Back to the gates</button>');$('back').onclick=hide};
 if(done){
  clearTimeout(cueTimer);clearTimeout(restTimer);
  cueId++;stageToken='';return;
 }
 $('actor').onclick=$('who').onclick=meetFriend;
 const token=s.at+'-'+s.history.length;
 if(stageToken===token)return;
 stageToken=token;
 const keys=s.at<2?['geranium','boots']:['photograph','wax','toast','case'];
 $('objects').replaceChildren();
 for(const k of keys){
  const [,x,y,w,h]=objects[k];
  const b=document.createElement('button');b.dataset.key=k;
  b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
  b.onclick=()=>examine(k);$('objects').appendChild(b);
 }
 markObjects(s);perform(direction(s));
}
