const downstairs=[
 ['Drawing',12,'Drawing room',s=>'The window opens straight onto the lawn.','piano','Look on the piano'],
 ['Hall',37,'Entrance hall',s=>'The stairs, the hat stand and the long table for the post.','hall','Examine the table'],
 ['Dining',62,'Dining room',s=>'The parlourmaid rings the gong here.','dining','Look at the places'],
 ['Pantry',87,'The pantry',s=>'Dorcas has an ear for the lightest summons.','silver','Look through the doorway']
];
function recordDetail(s,k,action){
 if(knows(s,k)||s.at===8)return;
 note(s,k);s.history.push({at:s.at,action,text:evidence[k][1],inspection:true});save();marksX(s);
 if(k==='wool'&&s.waiting==='draft')render();
}
function marksX(s){
 for(const b of document.querySelectorAll('[data-inspect]')){
  const k=b.dataset.inspect,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Examine ')+evidence[k][0].replace(/^[A-Z]/,c=>c.toLowerCase()));
  b.innerHTML='<span aria-hidden="true">'+(seen?'✓':'<svg class="icon"><use href="#lens"/></svg>')+'</span>';
 }
}
function inspectX(s,k){
 const [x,y,before,action]=detailsX[k],[title,text]=evidence[k],pos=$('stage').style.backgroundPosition;
 pop(title,'<div class="crop"><div class="photo" style="background-image:url(/'+stagePicture(s)+'.webp);background-position:'+pos+';background-size:'+('200% 200%')+';--x:'+x+'%;--y:'+y+'%"></div></div><div class="prose">'+paras(before)+'<div id="finding" aria-live="polite"></div></div><button class="primary" id="look">'+action+'</button><button class="plain" id="back">Back to the scene</button>');
 function reveal(){
  recordDetail(s,k,action);$('look').hidden=true;$('finding').innerHTML=paras(text);
  document.querySelector('.photo').classList.add('near');
 }
 $('back').onclick=hide;$('look').onclick=reveal;
 if(knows(s,k))reveal();
}
const pan=document.getElementById('pan'),table=document.getElementById('table');
let dragged=false,down=null;
pan.addEventListener('pointerdown',e=>{dragged=false;if(e.pointerType==='mouse'&&e.button===0)down=[e.clientX,pan.scrollLeft]});
pan.addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-down[0];if(Math.abs(d)>5){if(!dragged)pan.setPointerCapture(e.pointerId);dragged=true;pan.scrollLeft=down[1]-d}});
for(let e of ['pointerup','pointercancel'])window.addEventListener(e,()=>{down=null;setTimeout(()=>dragged=false,40)});
function max(){return pan.scrollWidth-pan.clientWidth}
function middle(){return Math.min(max(),max()*.5-table.clientWidth*.023)}
function panTo(r,smooth=true){pan.scrollTo({left:r===.5?middle():max()*r,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});ribbon()}
function ribbon(){
 const room=!$('wide').hidden,can=room&&max()>3;
 if(room)places.forEach(([,x],i)=>{const pos=table.clientWidth*x/100-pan.scrollLeft;$('obj'+i).querySelector('span').style.visibility=pos<27||pos>pan.clientWidth-27?'hidden':'visible'});
 $('prev').hidden=$('next').hidden=!can;
 $('prev').disabled=pan.scrollLeft<3;$('next').disabled=pan.scrollLeft>max()-3;
 $('centre').disabled=!can;
 $('centre').textContent=!can?'The Old Bailey':Math.abs(pan.scrollLeft-middle())<25?'Swipe to look around':'Return to John';
}
pan.onscroll=ribbon;
function step(n){panTo(n>0?(pan.scrollLeft<max()*.44?.5:1):(pan.scrollLeft>max()*.56?.5:0))}
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);document.getElementById('centre').onclick=()=>panTo(.5);
pan.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'||e.key==='End')panTo(e.key==='Home'?0:1);else step(e.key==='ArrowRight'?1:-1)}};
let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ww){ww=innerWidth;panTo(.5,false);ribbon()}});


const places=[
 ['Mary',6.5,12,'Mary Cavendish','I could have borne it much better had she so much as once looked at the man speaking. She looked only at John.'],
 ['Poirot',18,11,'Hercule Poirot','The little man was counting something on his fingers. I was astonished to discover that it was the jurymen.'],
 ['Sir Ernest',32.5,17,'Sir Ernest Heavywether','Counsel for John. I had never seen so much pink in a wig. He was drawing little spirals on his brief, one for each of Mr Philips’s points.'],
 ['John',47.5,12,'John Cavendish','The man I had known since boyhood held the rail so tightly that his knuckles showed white.'],
 ['Judge',61,13,'His Lordship','His eyes were shut. A reporter scratched out a word. “Precisely,” said the judge, without opening them.'],
 ['Philips',78,12,'Mr Philips','For the Crown. His habit of calling everything perfectly simple was beginning to make me extremely nervous.'],
 ['Japp',92,14,'Inspector Japp','Japp wore the contented expression of a man whose train home was booked.']
];
const detailsX={
 gloves:[58,83,'Mary had been twisting the thumb of her glove.','Look at the seam'],
 letter:[72,70,'The bundle was secured with a bootlace.','Look at the dates'],
 socks:[16,43,'A remarkably orderly pair.','Look at the heels'],
 wool:[49,51,'The thickest garment lay directly over the bottle.','Feel the weight of it'],
 phial:[77,37,'The label was turned towards the light.','Read Japp’s exhibit list'],
 specs:[79,62,'They looked exactly like Alfred’s.','Look through the lenses'],
 cuff:[61,83,'There was a speck of blue between his fingers.','Follow his glance']
};
function setupCourt(){
 places.forEach(([label,x,width,name,bio],i)=>{
  const b=document.createElement('button');b.id='obj'+i;b.className='face';b.style.left=x+'%';b.style.width=width+'%';
  b.innerHTML='<span>'+label+'</span>';b.setAttribute('aria-label',name);
  b.onclick=()=>{
   if(dragged)return;
   const comment=state.waiting==='john'&&i===0?'Mary had laid a finger on the bare page. It moved steadily down a column of imaginary print.':
    state.waiting==='beard'&&i===6&&state.late?'When the milk girls were mentioned, Japp examined the crown of his hat with exceptional care.':bio;
   const p=Math.max(0,Math.min(100,(x-12.5)/.75));
   pop(name,'<div class="watch" style="background-position:'+p+'% 8%"></div><div class="prose">'+paras(comment)+'</div><button class="primary" id="back">Back to court</button>');$('back').onclick=hide;
  };
  table.append(b);
 });
}
const sceneXI=s=>{
 if(s.outcome==='dismissed')return ['arrival/01',0];
 if(s.at===0)return ['box',0,'Mary Cavendish','Mary had arranged every detail of the defence. When I asked if there was anything I could do, she gave me a list.',['gloves','letter']];
 if(witness(s))return ['box',1,'Emily Inglethorp','No one had ventured to suggest to Emily that she might sit down. She had done so.'];
 if(s.at===1)return ['bar',0];
 if(s.at===2)return s.waiting==='sent'?['counsel',0,'Sir Ernest','I had a very good view of the back of my note.']:['bar',3,'The exhibits','Photographed by the police. The phial and the glasses have been brought to the surface for the photograph.',['socks','wool','phial','specs']];
 if(s.at===3)return s.sent==='pig'&&!s.waiting?['bar',2,'My souvenir','The more I looked at it, the more I liked it. I decided to keep it.']:['counsel',s.waiting||s.sent==='none'?0:1,'Sir Ernest','A great deal of his success consisted in letting people laugh at him just before he made them look ridiculous.'];
 if(s.at===4)return ['box',2,'Lawrence Cavendish','John’s younger brother. He appeared equally alarmed by the questions he could answer and the ones he could not.',['cuff']];
 if(s.at===5)return s.removed?['counsel',2,'The constable','Immovable.']:['box',3,'John Cavendish','His first words in his own defence were on behalf of his brother.'];
 if(s.at<8)return ['fort',s.fallen?2:1,'Hercule Poirot','I could not tell whether he was more worried about the case or the draught from the door.'];
 return ['counsel',3,'The empty chair','His coffee was quite cold.'];
};
function stagePicture(s){const id=sceneXI(s)[0];return id.includes('/')?id:'cards/'+id}
function caseNotes(s){
 const theory=s.theory&&s.sealed?'<h3>My sealed account</h3>'+paras(s.theory):'';
 const pig=knows(s,'pig')?'<div class="souvenir" role="img" aria-label="The pig Sir Ernest drew in a wig"></div>':'';
 return '<p class="cap">The Old Bailey</p><div class="prose">'+paras((s.alive?'Attempted murder':'Murder')+' · John Cavendish pleads not guilty.')+theory+pig+'</div>';
}
let poseTimer,prevShot;
function frame(n){$('stage').style.backgroundPosition=(n%2*100)+'% '+Math.floor(n/2)*100+'%'}
function fall(){
 const stage=$('stage');
 for(let i=0;i<9;i++){
  const card=document.createElement('i');
  card.className='fall';card.textContent=i%2?'♦':'♣';stage.append(card);
  const steps=[];
  for(let n=0;n<=12;n++){
   const t=n/12;
   steps.push({left:(20+5*(i%5)+(i-4)*t*3)+'%',top:(28+4*i-37*t+(86-4*i)*t*t)+'%',transform:'perspective(240px) rotateZ('+(70*i+170*t)+'deg) rotateY('+(220*t)+'deg) rotateX('+(70*t)+'deg)',opacity:n<10?1:(12-n)/2});
  }
  card.animate(steps,{duration:440+35*i,easing:'steps(13)',fill:'both'}).onfinish=()=>card.remove();
 }
}
function showStage(s){
 clearTimeout(poseTimer);
 const wide=s.at===1&&!witness(s),stage=$('stage'),lost=s.outcome==='dismissed',a=s.at;
 const [id,n,name,bio,keys=[]]=sceneXI(s);
 const draft=a===2&&s.waiting==='draft',writing=a===7&&s.waiting==='writing';
 const prompt=writing?'My theory…':draft?'My note to Sir Ernest…':'Try your own action…';
 $('action').placeholder=prompt;$('action').setAttribute('aria-label',prompt);
 if(writing&&!$('action').value&&s.theory)$('action').value=s.theory;
 $('type').querySelector('button').textContent=writing?'Keep':draft?'Pass':'Act';
 $('leaf').classList.toggle('writing',writing||draft);
 document.body.classList.toggle('tableau',wide);
 $('wide').hidden=!wide;stage.hidden=wide||lost;
 $('scene').dataset.act=lost?'dismissed':wide?'court':'portrait';
 $('house').onclick=()=>viewHouse(s,a===2?1:0,downstairs);
 if(lost)return;
 if(wide){
  if(!table.children.length)setupCourt();
  if(prevShot!=='court')panTo(.5,false);
  ribbon();prevShot='court';
 }else{
  stage.style.backgroundImage='url(/'+stagePicture(s)+'.webp)';
  $('who').textContent=name+' ›';$('actor').hidden=id==='bar'&&n===3||a===8;
  $('actor').setAttribute('aria-label',name);
  $('who').onclick=$('actor').onclick=()=>{
   pop(name,'<div class="prose">'+paras(bio)+'</div><button class="primary" id="back">Back to the scene</button>');
   $('back').onclick=hide;
  };
  $('objects').replaceChildren();
  for(const k of keys){
   const [x,y]=detailsX[k],b=document.createElement('button');
   b.dataset.inspect=k;b.style.left=x+'%';b.style.top=y+'%';b.onclick=()=>inspectX(s,k);$('objects').append(b);
  }
  marksX(s);frame(n);
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(motion&&id==='fort'&&prevShot!=='fort'&&!s.fallen){frame(0);poseTimer=setTimeout(()=>frame(1),1350)}
  if(motion&&id==='fort'&&s.fallen&&prevShot==='fort')fall();
  if(motion&&a===8&&prevShot?.startsWith('fort')){
   stage.style.backgroundImage='url(/cards/fort.webp)';frame(3);
   poseTimer=setTimeout(()=>{stage.style.backgroundImage='url(/cards/counsel.webp)';frame(3)},1950);
  }
  prevShot=id==='fort'&&s.fallen?'fortDown':id;
 }
 if(a<8&&!navigator.connection?.saveData&&!navigator.connection?.effectiveType?.includes('2g')){
  const next=stagePicture({...s,at:a+1,waiting:''});if(next!==stagePicture(s))(new Image()).src='/'+next+'.webp';
 }
}
