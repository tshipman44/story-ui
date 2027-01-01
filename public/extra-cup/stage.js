const downstairs=[
 ['Drawing',12.5,'Drawing room',s=>knows(s,'seven')?'It was there I remembered the doctor’s muddy sleeve.':'The piano was very seldom opened, and in constant use.','piano','Look on the piano'],
 ['Hall',37,'Entrance hall',s=>knows(s,'found')?evidence.found[1]:'The hall table by the door. A large brass vase full of walking sticks stands under the stairs.','hall','Examine the hall table'],
 ['Dining',62,'Dining room',s=>'Our places at dinner. Coffee was brought into the drawing room afterwards.','dining','Recall who took coffee'],
 ['Pantry',87,'The pantry',s=>knows(s,'six')?evidence.six[1]:'Dorcas kept the good Worcester on the middle shelf.','silver','Ask Dorcas about the tray']
];
const castIX=['Hercule Poirot','Inspector Japp','Mr Pritchard','Lawrence Cavendish','Dorcas','Mrs Pike'];
const portraits=[
 'I had seen him face a German patrol with considerably less dismay than he displayed at the approach of a second gust.',
 'A man who dislikes wasting a minute. I have known him spend twenty in establishing the precise whereabouts of one.',
 'Analytical chemist of Tadminster. He had a way of holding an object up to the light that made one hope it had led a blameless life.',
 'John’s younger brother, a doctor by training and a poet by inclination. His present opponent at croquet was himself. He appeared to be losing.',
 'Forty years in service had taught Dorcas that there were very few things a gentleman could be trusted to carry without assistance.',
 'Dr Bauerstein’s landlady. Her first glance took in my boots. I gathered that her previous callers had been careless of the mat.'
];
const propsIX={
 cocoa:[26,61,'Two knots in the string. I had watched Poirot tie the second with the greatest care.','Ask about the seal'],
 bottle:[88,66,'An emerald bottle with a particularly sinister stopper.','Read the small label'],
 stitch:[47,81,'Lawrence made a great business of straightening the end of his sleeve.','Watch his thumb'],
 mallet:[20,46,'The handle was quite smooth where his fingers had worn it.','Turn the mallet over'],
 silver:[60,73,'Dorcas supported the little cup on the palm of her hand.','Ask to see the tray'],
 rim:[24,26,'A little light ran round the gold edge.','Follow the gilding'],
 grounds:[49,27,'A dark deposit marked one side of the cup.','Look at the dregs'],
 sprig:[73,27,'A spray of blue flowers on the white china.','Turn the cup round'],
 slip:[54,77,'A corner of folded paper showed beneath the napkin.','Read the analyst’s note'],
 handle:[22,61,'This handle had been set very slightly askew.','Look at the join'],
 base:[47,62,'I turned it over with some care.','Read the mark'],
 shards:[74,65,'The pieces were laid out on a folded napkin.','Examine the handle'],
 scope:[78,31,'A copy of the request lay by the scales.','Ask Pritchard to read it'],
 letter:[54,63,'Poirot had covered both sides of the paper.','Read over Japp’s shoulder']
};
const recovered=s=>s.aside?.topic==='vase'&&knows(s,'found');
function stagePicture(s){
 if(s.outcome==='dismissed')return 'arrival/01';
 return 'extra-cup/'+(recovered(s)?'company':s.at===6?'tray':['motor','company','pritchard','lawrence','company','company'][voiceIX(s)]);
}
function caseNotes(s){
 const status=s.arrest==='arrest'?(s.released?'Japp has released Alfred.':s.delivered?'Japp has the letter. Alfred remains in custody.':'Alfred remains in custody.'):(s.arrest==='question'?'Alfred went to the station voluntarily.':'Japp left Alfred at Styles.');
 return '<p class="cap">After dinner</p><div class="prose">'+paras(status)+'</div>';
}
function recordDetail(s,k,action){
 if(knows(s,k)||s.at===8)return;
 note(s,k);s.history.push({at:s.at,action,text:evidence[k][1],inspection:true});save();marksIX(s);
 if(s.at===6&&s.waiting&&['slip','dining'].includes(k))render();
}
function marksIX(s){
 for(const b of document.querySelectorAll('[data-inspect]')){
  const k=b.dataset.inspect,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Examine ')+(k==='silver'?evidence[k][0]:evidence[k][0].replace(/^[A-Z]/,c=>c.toLowerCase())));
  if(b.classList.contains('china')){b.textContent=seen?'✓':'';continue}
  b.innerHTML='<span aria-hidden="true">'+(seen?'✓':'<svg class="icon"><use href="#lens"/></svg>')+'</span>';
 }
}
function inspectIX(s,k){
 const [x,y,before,action]=propsIX[k],[title,text]=evidence[k];
 const pos=$('stage').style.backgroundPosition;
 pop(title,'<div class="crop"><div class="photo" style="background-image:url(/'+stagePicture(s)+'.webp);background-position:'+pos+';background-size:'+(s.at===6?'cover':'200% 200%')+';--x:'+x+'%;--y:'+y+'%"></div></div><div class="prose">'+paras(before)+'<div id="finding" aria-live="polite"></div></div><button class="primary" id="look">'+action+'</button><button class="plain" id="back">Back to the scene</button>');
 function reveal(){
  recordDetail(s,k,action);$('look').hidden=true;$('finding').innerHTML=paras(text);
  const photo=document.querySelector('.photo');
  if(k==='silver'){
   photo.style.backgroundImage='url(/extra-cup/tray.webp)';
   photo.style.backgroundSize='cover';
   photo.style.backgroundPosition='center';
   photo.style.translate='0 0';
   photo.style.transition='none';
   photo.style.transform='none';
  }else photo.classList.add('near');
 }
 $('back').onclick=hide;$('look').onclick=reveal;
 if(knows(s,k))reveal();
}
let poseTimer;
function performIX(s,v){
 const motor=v===0,actor=$('puppet'),stage=$('stage'),k=s.aside?.topic;
 const frames=motor?(s.waiting?[5,6,3,4]:s.early?[0,1,2,4]:[10,7,8,1,10]):
 v===2?(k==='draught'?[1,0,3]:s.waiting==='second'?[1,2,3]:s.waiting?[1,3,2,3]:[0,1,2,0]):
 s.confessed?[1,2,1,3]:s.at===2?[1,0]:s.at===3?(s.trail[2]?[0,2]:[2,1,3,1]):s.at===4?[2,0,1]:[0,1,0];
 function pose(n){
  if(motor)actor.style.backgroundPosition=(n%4*100/3)+'% '+Math.floor(n/4)*50+'%';
  else stage.style.backgroundPosition=(n%2*100)+'% '+Math.floor(n/2)*100+'%';
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return pose(frames.at(-1));
 function tick(){const n=frames.shift();pose(n);if(frames.length)poseTimer=setTimeout(tick,motor? n===1?160:420:500)}
 tick();
}
function showStage(s){
 clearTimeout(poseTimer);
 const v=voiceIX(s),lost=s.outcome==='dismissed',found=recovered(s),tray=s.at===6&&!found;
 const motor=v===0,staticShot=found||tray;
 $('stage').hidden=lost;
 $('scene').dataset.act=lost?'dismissed':motor?'motor':tray?'tray':'portrait';
 $('scene').dataset.cast=staticShot?'object':String(v);
 $('house').onclick=()=>viewHouse(s,s.at===5||s.at===6?3:s.at>=2?1:0,downstairs);
 $('consult').hidden=lost||s.at!==8;
 $('consult').onclick=()=>{
  pop('Consult with Poirot','<span class="portrait visit belgian"></span><div class="prose">'+paras(consultIX(s))+'</div><button class="primary" id="back">Back to the village</button>');
  $('back').onclick=hide;
 };
 if(lost)return;
 $('stage').style.backgroundImage='url(/'+stagePicture(s)+'.webp)';
 $('stage').style.backgroundPosition=found?'100% 100%':v===1?'0% 100%':v===5?'100% 0%':tray||motor?'center':'0% 0%';
 $('moving').hidden=$('puppet').hidden=!motor;
 $('actor').hidden=staticShot;
 $('who').textContent=(found?'The brass vase':tray?'Examine the tray':castIX[v])+' ›';
 $('actor').setAttribute('aria-label',castIX[v]);
 $('who').onclick=$('actor').onclick=()=>{
  if(tray)return inspectIX(s,knows(s,'slip')?'rim':'slip');
  const title=found?evidence.found[0]:castIX[v];
  pop(title,'<div class="prose">'+paras(found?evidence.found[1]:portraits[v])+'</div><button class="primary" id="back">Back to the scene</button>');
  $('back').onclick=hide;
 };
 if(!staticShot&&[0,2,3].includes(v))performIX(s,v);
 $('objects').replaceChildren();
 const keys=found?[]:tray?['rim','grounds','sprig','handle','base','shards','slip']:[[],['letter'],['cocoa','bottle','scope'],['stitch','mallet'],['silver'],[]][v];
 for(const k of keys){
  const [x,y]=propsIX[k],b=document.createElement('button');
  if(tray&&k!=='shards'&&k!=='slip')b.className='china';
  b.dataset.inspect=k;b.style.left=x+'%';b.style.top=y+'%';
  b.onclick=()=>inspectIX(s,k);$('objects').append(b);
 }
 marksIX(s);
 if(!navigator.connection?.saveData&&!navigator.connection?.effectiveType?.includes('2g')){
  const next=({0:s.arrest==='arrest'&&!atStation(s)?'company':'pritchard',1:'lawrence',4:'company',5:'tray'})[s.at];
  if(next)(new Image()).src='/extra-cup/'+next+'.webp';
 }
}
