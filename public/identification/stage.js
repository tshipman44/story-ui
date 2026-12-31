const setPosition=['0% 0%','100% 0%','0% 100%','0% 0%','100% 100%'];
const details={
 bell:[0,11,71,'I touched the bell with one finger. Mace winced in anticipation.','Ring it'],
 mirror:[0,89,51,'An oval glass, inclined very slightly towards the door.','Step behind the counter'],
 churn:[1,11,43,'Someone had scratched the top of the churn.','Read the marks'],
 wheel:[1,22,77,'A splendid job of painting. I leaned against it.','Examine my hand'],
 basket:[2,12,70,'Two heaps of empty pods lay beside the basket.','Compare the heaps'],
 cups:[2,85,76,'I offered to help put away the china.','Pick up the nearer cup']
};
const labels=['Albert Mace','The sisters','Mrs Raikes','Hercule Poirot','Inspector Japp'];
const bios=['He was very young. His spectacles descended at regular intervals, as if by clockwork.',
 'Bessie, Nell and Flo. I had never seen three people take such an interest in my intentions with regard to a horse.',
 'Her smile arrived a little before the joke. One had the pleasant impression of being in on it.',
 'His tie was perfectly straight. He had made three quite unnecessary adjustments to mine.',
 'A Scotland Yard man. From the way he greeted Poirot I gathered they had once been in a very tight corner together.'];
const backgrounds=['shop','road','farm','gates','motor'];
function stagePicture(s){return s.outcome==='dismissed'?'arrival/01':s.at===7?'discretion/sets':s.at===8?'five-minutes/japp':'identification/places'}
const sheets={};
function prepare(id){
 if(!sheets[id]){
  const image=new Image();
  image.src=['/identification/mace.webp','','/identification/raikes.webp','/grey-cells/poirot.webp'][id];
  sheets[id]=image.decode?.().catch(()=>{})||Promise.resolve();
 }
 return sheets[id];
}
let cue=0,timer,token='';
function pose(frame,cols){
 $('puppet').style.backgroundPosition=(frame%cols*100/(cols-1))+'% '+Math.floor(frame/cols)*(cols===4?50:100)+'%';
}
async function perform(s,id,now){
 const cols=id===3?4:3;
 const sequence=[[2,0,1,0],[0,3,4,0],[5,3,4,2],[],[0,1,2,0,5],[5,2,0,1,0],knows(s,'love')?[2,3,4]:[2,5,0],[0,1,0,3,5]][s.at];
 const replies={2:s.reply?.choice?[2,1,0]:[0,3,4,2],6:[5,2,0],7:s.report==='trap'?[5,9,11]:[5,4,3,7]};
 const frames=s.aside&&id!==3?(id===0?[5,3,4,2]:[3,5,0]):s.reply?replies[s.at]:sequence;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){pose(frames.at(-1),cols);return}
 pose(frames[0],cols);
 await prepare(id);
 let i=0;
 function tick(){
  if(now!==cue)return;
  const n=frames[i++];
  pose(n,cols);
  if(s.at===6&&!s.reply&&!s.aside&&n===3&&knows(s,'love'))$('pea').className='miss';
  if(i<frames.length)timer=setTimeout(tick,n===1?125:n===3&&id===2?980:n===3?230:n===4?260:410);
  else if(id===2&&s.at===4)timer=setTimeout(()=>{i=0;tick()},4800);
  else if(id===0&&s.at===1)timer=setTimeout(()=>{i=0;tick()},7100);
 }
 tick();
}
function marks(s){
 for(const b of $('objects').children){
  const k=b.dataset.key,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Inspect ')+evidence[k][0].toLowerCase());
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

function caseNotes(s){
 return '<div class="cap">The six o’clock accounts</div>'+(s.prior.cart?'<p class="prose">Alfred mentioned a third girl on the far side of the cart.</p>':'');
}
function interviewDetail(id){
 pop(labels[id],'<div class="prose">'+paras(bios[id])+'</div><button class="primary" id="back">Back to the scene</button>');
 $('back').onclick=hide;
}
function showStage(s){
 const id=rooms[s.at][3],done=s.at===8,lost=s.outcome==='dismissed';
 const next=[s.at,s.history.length,s.outcome].join('-');
 if(next===token)return;
 token=next;clearTimeout(timer);cue++;
 $('pea').className='';
 document.body.classList.toggle('can-leave',!!s.reply);
 $('consult').hidden=lost;
 $('consult').onclick=()=>{
  pop('Hercule Poirot','<span class="portrait visit belgian"></span><div class="prose">'+paras(consult(s))+'</div><button id="back" class="primary">Back to the scene</button>');
  $('back').onclick=hide;
 };
 $('ask').textContent=done?'Debrief with Poirot':'Consult Poirot';
 $('scene').dataset.act=lost?'dismissed':backgrounds[id];
 $('stage').hidden=lost;
 $('stage').style.backgroundPosition=setPosition[id];
 $('scene').style.setProperty('--set',setPosition[id]);
 $('who').textContent=labels[id]+' ›';
 $('actor').setAttribute('aria-label',labels[id]);
 $('who').onclick=$('actor').onclick=()=>id===3?$('consult').click():interviewDetail(id);
 $('objects').replaceChildren();
 for(const [k,[location,x,y]] of Object.entries(details)){
  if(location!==id)continue;
  const b=document.createElement('button');
  b.dataset.key=k;b.style.left=x+'%';b.style.top=y+'%';
  b.onclick=()=>study(k);$('objects').append(b);
 }
 marks(s);
 const animated=id===0||id===2||id===3;
 $('puppet').hidden=!animated;
 if(animated)perform(s,id,cue);
 if(!navigator.connection?.saveData){
  if(s.at===2)prepare(2);
  if(s.at===6)prepare(3);
 }
}
