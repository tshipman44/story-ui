const voiceNames=['Hercule Poirot','Mary Cavendish','Cynthia Murdoch','Hercule Poirot'];
const backdrops=['five-minutes/corridor','earshot/mary','earshot/cynthia','five-minutes/corridor'];
const roomAt=[1,0,2,1];
const props={
 baize:[84,54,'A row of brass studs. The door swung back on me as I let go.','Examine the sill'],
 clock:[19,66,'The little brass alarm clock fairly bristled with hands.','Find the alarm hand'],
 glove:[75,71,'The leather was worn quite smooth at the palm.','Examine the stitching'],
 china:[78,74,'Blue and white. I had seen that pattern somewhere before.','Count the sets'],
};
function stagePicture(s){return s.outcome==='dismissed'?'arrival/01':backdrops[voiceVIII(s)]}
function caseNotes(s){
 return '<p class="cap">The upper floor</p><div class="prose">'+paras(s.arrest==='arrest'?'Japp has arrested Alfred. Poirot is trying to have the alibi checked.':s.arrest==='question'?'Alfred went to the station voluntarily.':'Japp left Alfred at Styles.')+'</div>';
}
function recordDetail(s,k,action){
 if(knows(s,k)||s.at===8)return;
 note(s,k);s.history.push({at:s.at,action,text:evidence[k][1],inspection:true});save();marksVIII(s);
}
function marksVIII(s){
 for(const b of document.querySelectorAll('[data-inspect]')){
  const k=b.dataset.inspect,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Examine ')+evidence[k][0]);
  b.innerHTML='<span aria-hidden="true">'+(seen?'✓':'<svg class="icon"><use href="#lens"/></svg>')+'</span>';
 }
}
function inspectVIII(s,k){
 const [x,y,before,action]=props[k],[title,text]=evidence[k];
 const shot=k==='baize'?'cover':'200% 200%';
 pop(title,'<div class="crop"><div class="photo" style="background-image:url(/'+stagePicture(s)+'.webp);background-size:'+shot+';--x:'+x+'%;--y:'+y+'%"></div></div><div class="prose">'+paras(before)+'<div id="finding" aria-live="polite"></div></div><button class="primary" id="look">'+action+'</button><button class="plain" id="back">Back to the scene</button>');
 function reveal(){
  recordDetail(s,k,action);$('look').hidden=true;$('finding').innerHTML=paras(text);
  const photo=document.querySelector('.photo');
  if(k==='baize'){
   // Keep the lower edge in view throughout the zoom.
   photo.style.transformOrigin='right bottom';
   photo.style.translate='0 0';
  }
  photo.classList.add('near');
 }
 $('back').onclick=hide;$('look').onclick=reveal;
 if(knows(s,k))reveal();
}
function profile(s,v){
 const detail=[
  '“If once you can get Mrs Cavendish to say where she stood, you may leave the rest to the house.”',
  'John’s wife. I had once flattered myself that she listened to me with quite exceptional attention. I have since seen her listen to a clock in precisely the same manner.',
  'Emily’s protégée works in the hospital dispensary. She could face an entire ward with perfect composure. At Styles she had lately taken to coming in by the side door.',
  s.at===8&&knows(s,'message')?'“You will permit me a little disappointment, Hastings. I had rehearsed it.”':s.at===8?'“The mud I forgive you, Hastings. It is the hour at which you elect to mention it.”':'“A man may have excellent reasons for telling a lie, Hastings. He is seldom generous enough to give them to us.”'
 ][v];
 const pos=v===1?'100% 0':v===2?'100% 50%':'';
 pop(voiceNames[v],'<span class="portrait visit '+(pos?'':'belgian')+'" '+(pos?'style="background-position:'+pos+'"':'')+'></span><div class="prose">'+paras(detail)+'</div><button class="primary" id="back">Back to the scene</button>');
 $('back').onclick=hide;
}
let sequence;
function perform(s,v){
 clearTimeout(sequence);
 const portrait=v===1||v===2,k=s.aside?.topic;
 const frames=v===1?(k==='flirt'||k==='rebuff'?[2,3]:k==='confidence'?[3,2,1]:k==='experiment'||s.at===3&&!s.trail[2]?[1,2,2,3]:s.at===2?[0,1]:[1,0]):
 v===2?(k==='propose'?[2,1,3,3,0,3]:k==='returned'||k==='heart'||k==='cuff'?[1,2,0]:s.at===4?[2,0]:s.at===5?[0,1]:[1,2]):
 s.at===8?(knows(s,'message')?[9,10,1,2]:[4,9,9,10]):s.waiting?[3,0,2,1,2]:s.at===0?[4,1,2,3]:[6,7,5,4];
 function pose(n){
  if(portrait)$('stage').style.backgroundPosition=(n%2*100)+'% '+Math.floor(n/2)*100+'%';
  else $('puppet').style.backgroundPosition=(n%4*100/3)+'% '+Math.floor(n/4)*50+'%';
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return pose(frames.at(-1));
 function tick(){const n=frames.shift();pose(n);if(frames.length)sequence=setTimeout(tick,portrait?510:n===1?145:390)}
 tick();
}
function showStage(s){
 const v=voiceVIII(s),lost=s.outcome==='dismissed',portrait=v===1||v===2;
 clearTimeout(sequence);
 $('stage').hidden=lost;$('consult').hidden=true;
 $('scene').dataset.act=lost?'dismissed':portrait?'portrait':'hall';
 $('house').onclick=()=>viewHouse(s,roomAt[v]);
 if(lost)return;
 $('stage').style.backgroundImage='url(/'+stagePicture(s)+'.webp)';
 $('stage').style.backgroundPosition=portrait?'0 0':'center';
 $('puppet').hidden=portrait;
 $('who').textContent=voiceNames[v]+' ›';
 $('actor').setAttribute('aria-label',voiceNames[v]);
 $('who').onclick=$('actor').onclick=()=>profile(s,v);
 $('objects').replaceChildren();
 for(const k of (s.at===8?[]:v===1?['glove','clock']:v===2?['china']:['baize'])){
  const [x,y]=props[k],b=document.createElement('button');
  b.dataset.inspect=k;b.style.left=x+'%';b.style.top=y+'%';
  b.onclick=()=>inspectVIII(s,k);$('objects').append(b);
 }
 marksVIII(s);perform(s,v);
 if(!navigator.connection?.saveData&&[0,3].includes(s.at))(new Image()).src='/'+backdrops[v+1]+'.webp';
}
