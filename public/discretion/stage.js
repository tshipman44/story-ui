// Four sets share one atlas. The cart is a recollection, never proof of a face.
const setPosition=['0% 0%','100% 0%','0% 100%','100% 100%'];
const details={
 hat:[0,14,55,'His hat lay on the wall where he had put it. The nap of the felt ran rather beautifully under my finger.','Feel the brim'],
 roses:[0,92,69,'One of the lowest sprays had caught on something.','Examine the thorn'],
 post:[1,12,58,'Among the envelopes waiting for Emily I recognised a very distinctive capital I.','Ask Dorcas about the writing'],
 clock:[1,87,19,'I glanced at the clock and was on the point of asking what had become of luncheon.','Look inside the case'],
 ink:[2,11,61,'There was a little blue bottle on the writing desk. A pen lay across a clean sheet.','Try the pen'],
 glove:[2,88,65,'A single gardening glove lay on the chair. The palm had been darned with great care.','Look inside the cuff']
};
const gestures={
 wait:[0,1,0],shock:[0,2,3,4,4],relief:[2,3,4,7],
 dab:[4,5,5,6,0],recover:[4,6,6,0],smooth:[0,8,9,10,0],
 falter:[0,8,9,11,11,11],listen:[6,1,0],recoil:[2,1,6],resume:[11,10,0]
};
const sheet=new Image();
sheet.src='/discretion/alfred.webp';
const prepared=sheet.decode?.().catch(()=>{});
let cue=0,timer,token='';
function expose(n){
 $('puppet').style.backgroundPosition=(n%4*100/3)+'% '+Math.floor(n/4)*50+'%';
}
async function animate(name){
 const id=++cue,frames=gestures[name];
 clearTimeout(timer);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){expose(name==='shock'||name==='relief'?4:frames.at(-1));return}
 expose(frames[0]);await prepared;
 let i=0;
 function next(){
  if(cue!==id)return;
  const n=frames[i++];expose(n);
  if(i<frames.length)timer=setTimeout(next,n===1?125:n===4?710:n===5?550:n===11?800:310);
  else if([0,7].includes(n))timer=setTimeout(()=>{if(cue!==id)return;expose(1);timer=setTimeout(()=>{if(cue===id)expose(n)},120)},5600);
 }
 next();
}
function direction(s){
 if(['language','rebuff','threat','charge'].includes(s.aside?.topic))return 'recoil';
 if(knows(s,'glance')&&s.at===4)return 'resume';
 return ['wait',s.alive?'relief':'shock',s.trail[1]?'recover':'dab','smooth','falter','listen','listen'][s.at];
}
function stagePicture(s){return s.outcome==='dismissed'?'arrival/01':'discretion/sets'}
function marks(s){
 for(const b of $('objects').children){
  const k=b.dataset.key,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Inspect ')+(k==='hat'?'the hat':evidence[k][0].toLowerCase()));
  b.innerHTML='<span aria-hidden="true">'+(seen?'✓':'<svg class="icon"><use href="#lens"/></svg>')+'</span>';
 }
}
function study(k){
 const [set,x,y,front,action]=details[k];
 let seen=knows(state,k);
 pop(evidence[k][0],'<div class="crop"><div class="photo" style="background-position:'+setPosition[set]+';--x:'+x+'%;--y:'+y+'%"></div></div><div id="finding" aria-live="polite" class="prose"></div><button class="primary" id="look"></button><button class="plain" id="back">Back to the scene</button>');
 function draw(){
  $('finding').innerHTML=paras(seen?evidence[k][1]:front);
  $('look').textContent=seen?'Look again':action;
  document.querySelector('.photo').classList.toggle('near',seen);
 }
 $('look').onclick=()=>{
  seen=!seen;
  if(seen&&!knows(state,k)){
   note(state,k);state.history.push({at:state.at,action,text:evidence[k][1],inspection:true});save();marks(state);
  }
  draw();
 };
 $('back').onclick=hide;draw();
}
function profile(john){
 const s=state;
 const lines=john?['He had ink on his fingers and a pen in his hand. Neither appeared to be of the least use to him.',s.confided?'He had told me something he could not bring himself to tell his wife.':'I had known John for years. He had never yet addressed me as “Captain” except when thoroughly annoyed.']:
 ['It was difficult to say which of us had been waiting for the other.',s.alive?'The question about the medicine had cost him an effort.':'A tear had lodged inside the little gold rim of his spectacles.',
 'His account of the night came out in one piece. He gave me Denby’s address twice.','He seemed particularly anxious to spare the lady the least inconvenience.',
 'He had turned towards me. His attention, however, appeared to be elsewhere.','He courteously offered us the use of a room which had been John’s since boyhood.','He was making a very thorough study of the view.'];
 const line=john?lines[s.at>=6?1:0]:lines[s.at];
 pop(john?'John Cavendish':'Alfred Inglethorp','<span class="portrait visit '+(john?'john':'alfred')+'"></span><div class="prose">'+paras(line)+'</div><button id="back" class="primary">Back to the interview</button>');
 $('back').onclick=hide;
}
function asideWithPoirot(){
 pop('Hercule Poirot','<span class="portrait visit belgian"></span><div class="prose">'+paras(consult(state))+'</div><button class="primary" id="back">'+(state.at===8?'Back to my account':'Back to the interview')+'</button>');
 $('back').onclick=hide;
}
function caseNotes(s){
 let out='<div class="cap">My interview</div>';
 if(s.charges)out+='<section class="entry"><h3>Unsupported accusations · '+s.charges+' of 3</h3><p>'+(s.charges===3?'John sent me away.':'A third will cost me my place at Styles.')+'</p></section>';
 if(knows(s,'cart'))out+='<div class="crop memory"><div class="photo" style="background-position:100% 100%"></div></div>';
 if(!s.clues.length)out+='<p class="prose">I had yet to put pencil to paper.</p>';
 return out;
}
function showStage(s){
 const done=s.at===8,john=s.at>=4&&!done,alone=s.at>=7||s.at===6&&s.private,scene=rooms[s.at][3];
 const mood=s.at===7&&s.confided?2:s.at===6&&s.private?3:s.at===4&&!knows(s,'glance')?0:1;
 document.body.style.setProperty('--mood',setPosition[mood]);
 $('consult').hidden=s.outcome==='dismissed';
 $('ask').textContent=done?'Debrief with Poirot':'Consult Poirot';
 $('consult').onclick=asideWithPoirot;
 $('scene').dataset.act=done?s.outcome:alone?'john':john?'both':'alfred';
 $('stage').hidden=s.outcome==='dismissed';
 $('stage').style.backgroundPosition=setPosition[scene];
 $('scene').style.setProperty('--set',setPosition[scene]);
 $('actor').hidden=$('who').hidden=alone;
 $('john').hidden=!john;
 $('john').onclick=()=>profile(true);
 $('who').onclick=$('actor').onclick=()=>profile(false);
 const next=[s.at,s.history.length,s.outcome].join('-');
 if(token!==next){
  token=next;cue++;clearTimeout(timer);
  $('objects').replaceChildren();
  if(!done)for(const [k,[id,x,y]] of Object.entries(details)){
   if(id!==scene||john&&!alone&&k==='glove')continue;
   const b=document.createElement('button');
   b.dataset.key=k;b.style.left=x+'%';b.style.top=y+'%';
   b.onclick=()=>study(k);$('objects').append(b);
  }
  if(!alone)animate(direction(s));
  if(s.at===2&&!$('johnHint')&&!navigator.connection?.saveData){
   const hint=document.createElement('link');hint.id='johnHint';hint.rel='preload';hint.as='image';hint.href='/discretion/john.webp';hint.fetchPriority='low';document.head.append(hint);
  }
 }
 marks(s);
}
