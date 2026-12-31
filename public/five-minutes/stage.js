const pan=document.getElementById('pan'),table=document.getElementById('table');
let dragged=false,down=null;
pan.addEventListener('pointerdown',e=>{dragged=false;if(e.pointerType==='mouse'&&e.button===0)down=[e.clientX,pan.scrollLeft]});
pan.addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-down[0];if(Math.abs(d)>5){if(!dragged)pan.setPointerCapture(e.pointerId);dragged=true;pan.scrollLeft=down[1]-d}});
for(let e of ['pointerup','pointercancel'])window.addEventListener(e,()=>{down=null;setTimeout(()=>dragged=false,40)});
function max(){return pan.scrollWidth-pan.clientWidth}
function middle(){return Math.min(max(),max()*.5+table.clientWidth*.016)}
function panTo(r,smooth=true){pan.scrollTo({left:r===.5?middle():max()*r,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});ribbon()}
function ribbon(){
 const room=!$('wide').hidden,can=room&&max()>3;
 if(room)places.forEach(([,x],i)=>{const pos=table.clientWidth*x/100-pan.scrollLeft;$('obj'+i).querySelector('span').style.visibility=pos<27||pos>pan.clientWidth-27?'hidden':'visible'});
 $('prev').hidden=$('next').hidden=!can;
 $('prev').disabled=pan.scrollLeft<3;$('next').disabled=pan.scrollLeft>max()-3;
 $('centre').disabled=!can;
 $('centre').textContent=!can?'The drawing room':Math.abs(pan.scrollLeft-middle())<25?'Swipe to look around':'Return to Alfred';
}
pan.onscroll=ribbon;
function step(n){panTo(n>0?(pan.scrollLeft<max()*.44?.5:1):(pan.scrollLeft>max()*.56?.5:0))}
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);document.getElementById('centre').onclick=()=>panTo(.5);
pan.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'||e.key==='End')panTo(e.key==='Home'?0:1);else step(e.key==='ArrowRight'?1:-1)}};
let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ww){ww=innerWidth;panTo(.5,false);ribbon()}});

function caseNotes(s){return '<p class="cap">The matter of six o’clock</p>'}
const groupScene=s=>s.at>=2&&s.at<=6;
function stagePicture(s){
 return s.outcome==='dismissed'?'arrival/01':groupScene(s)?'five-minutes/room':s.at>=7?'five-minutes/corridor':away(s)?'discretion/sets':'five-minutes/japp';
}
const props={
 motor:[77,66,'The brasswork of the big motor was in excellent order.','Listen to the motor'],
 door:[83,54,'Green baize. I felt rather foolish examining a door I had known for years.','Examine the edges'],
 jug:[9,55,'I could hear a faint tapping, very close at hand.','Look at the lavender']
};
function inspectVII(k,x,y,before,action){
 const s=state,seen=knows(s,k),[name,detail]=evidence[k],room=groupScene(s);
 const size=room?290:180;
 const pos=Math.max(0,Math.min(100,(x*size-5000)/(size-100)));
 pop(name,'<div class="study" style="background-image:url(/'+stagePicture(s)+'.webp);background-size:'+size+'% auto;background-position:'+pos+'% '+y+'%"></div><div class="prose">'+paras(before)+'<div id="finding" aria-live="polite"></div></div><button class="primary" id="look">'+action+'</button><button class="plain" id="back">Back to the scene</button>');
 function reveal(){
  $('finding').innerHTML=paras(detail);
  $('look').hidden=true;
  if(!knows(s,k)){
   note(s,k);
   s.history.push({at:s.at,action,text:detail,inspection:true});save();marksVII(s);
  }
 }
 $('back').onclick=hide;$('look').onclick=reveal;
 if(seen)reveal();
}
function marksVII(s){
 for(const b of document.querySelectorAll('[data-inspect]')){
  const k=b.dataset.inspect,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Examine ')+evidence[k][0]);
  if(b.classList.contains('face'))continue;
  b.innerHTML='<span aria-hidden="true">'+(seen?'✓':'<svg class="icon"><use href="#lens"/></svg>')+'</span>';
 }
}
function setupTable(){
 $('group').src='/five-minutes/room.webp';
 places.forEach(([k,x,w,title,before],i)=>{
  const b=document.createElement('button');
  b.id='obj'+i;b.dataset.inspect=k;b.style.left=x+'%';b.style.width=w+'%';
  b.className=i<6?'face':'prop';
  b.innerHTML='<span>'+k+'</span>';
  b.onclick=()=>{if(!dragged)inspectVII(k,x,i>=6?100:21,before,i<6?'Watch a little longer':'Ask Dorcas')};
  table.append(b);
 });
 // Separate eyelids at the original camera coordinates. Stagger the holds by character.
 const eyes=[[146,255,180,254,35],[369,202,405,202,35],[601,263,633,261,30],[1088,208,1121,208,34],[1704,228,1738,230,32],[2004,228,2038,242,32]];
 eyes.forEach(([x,y,u,v,size],i)=>{
  for(const [cx,cy] of [[x,y],[u,v]]){
   const lid=document.createElement('i');
   lid.className='lid';
   lid.style.cssText='left:'+cx/21.72+'%;top:'+cy/7.24+'%;width:'+size/21.72+'%;animation-delay:'+(i*1.1+.6)+'s;animation-duration:'+(6.3+i*.34)+'s';
   table.append(lid);
  }
 });
}
let animation;
function performVII(s){
 clearTimeout(animation);
 const frames=s.at===8?(s.strayed?[10,5,7,10]:[4,1,2,1,3]):s.waiting?[0,6,4,5]:s.at===1?[7,8,1,4]:[6,7,0,3];
 function pose(n){$('puppet').style.backgroundPosition=(n%4*100/3)+'% '+Math.floor(n/4)*50+'%'}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return pose(frames.at(-1));
 function tick(){const n=frames.shift();pose(n);if(frames.length)animation=setTimeout(tick,n===1?160:n===2?410:365)}
 tick();
}
function showStage(s){
 const wide=groupScene(s),lost=s.outcome==='dismissed',corridor=s.at>=7,poirot=away(s)||corridor&&(s.waiting||s.at===8);
 const entering=wide&&$('wide').hidden;
 document.body.classList.toggle('tableau',wide);
 document.body.classList.toggle('departing',s.at===1||s.at===6);
 $('scene').dataset.act=lost?'dismissed':wide?'family':corridor?'hall':poirot?'gates':'motor';
 $('wide').hidden=!wide;$('stage').hidden=wide||lost;
 $('consult').hidden=lost||s.at===7&&!s.waiting;
 $('ask').textContent=s.at===8?'Debrief with Poirot':'Consult Poirot';
 $('consult').onclick=()=>{
  pop('Hercule Poirot','<span class="portrait visit belgian"></span><div class="prose">'+paras(consult(s))+'</div><button class="primary" id="back">Back to the scene</button>');
  $('back').onclick=hide;
 };
 $('objects').replaceChildren();
 if(wide){
  if(!$('obj0'))setupTable();
  marksVII(s);
  if(entering)panTo(.5,false);
  return;
 }
 if(lost)return;
 $('stage').style.backgroundImage='url(/'+stagePicture(s)+'.webp)';
 $('actor').hidden=$('who').hidden=corridor&&!poirot;
 $('puppet').hidden=!poirot;
 $('who').textContent=poirot?'Hercule Poirot ›':'Inspector Japp ›';
 $('actor').setAttribute('aria-label',poirot?'Hercule Poirot':'Inspector Japp');
 $('who').onclick=$('actor').onclick=()=>{
  if(poirot)return $('consult').click();
  pop('Inspector Japp','<div class="prose">'+paras('He had the disconcerting habit of finishing one’s sentences correctly. I had known men who could do it incorrectly for hours.')+'</div><button class="primary" id="back">Back to the scene</button>');
  $('back').onclick=hide;
 };
 $('fly').hidden=!corridor||poirot;
 if(poirot)performVII(s);
 else for(const k of corridor?['door','jug']:['motor']){
  const [x,y,before,action]=props[k],b=document.createElement('button');
  b.dataset.inspect=k;b.style.left=x+'%';b.style.top=y+'%';
  b.onclick=()=>inspectVII(k,x,y,before,action);$('objects').append(b);
 }
 marksVII(s);
 if(!navigator.connection?.saveData){
  if(s.at<=1&&!$('group').src)$('group').src='/five-minutes/room.webp';
  if(s.at===7&&!poirot)(new Image()).src='/grey-cells/poirot.webp';
 }
}
