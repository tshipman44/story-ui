const downstairs=[
 ['Drawing',12,'Drawing room',s=>'The window opens straight onto the lawn.','piano','Look on the piano'],
 ['Hall',37,'Entrance hall',s=>'The stairs, the hat stand and the long table for the post.','hall','Examine the table'],
 ['Dining',62,'Dining room',s=>'The parlourmaid rings the gong here.','dining','Look at the places'],
 ['Pantry',87,'The pantry',s=>'Dorcas has an ear for the lightest summons.','silver','Look through the doorway']
];
const tenCast=[
 ['Hercule Poirot','A refugee from Belgium. I think I have never seen a man set greater store by the exact position of a destroyer.'],
 ['Evelyn Howard','My old friend Evie. If I were ever in a shipwreck I should choose her for a companion. She would have us both dry before I had finished explaining how it happened.'],
 ['Dorcas','Forty years at Styles. She could tell which member of the family had rung merely by the violence done to the spring.'],
 ['Hercule Poirot','He afterwards informed me that the second figure was exceedingly difficult.'],
 ['Mary Cavendish','John’s wife. The open air suited her. In a room, however large, she had a way of moving towards a window.']
];
const detailsX={
 coast:[47,78,'His finger rested on a little headland.','Follow the coast'],
 fleet:[71,86,'Three toy ships lay at anchor.','Look under the flagship'],
 parcel:[74,72,'A wrapper from a London firm of theatrical costumiers.','Ask Evie about the address'],
 box:[14,17,'A length of ribbon dangled from the lid.','Ask what else came down'],
 join:[50,10,'One wire caught the light.','Examine the join'],
 roses:[84,67,'One stem was still green.','Look at the cut end'],
 thumb:[22,56,'A great whorl like the end of a sawn log.','Turn over the first print'],
 finger:[50,55,'A much smaller impression.','Read the name on the back'],
 bottle:[78,58,'The third print curved with the glass.','Compare the marks']
};
function stagePicture(s){
 if(s.outcome==='dismissed')return 'arrival/01';
 return 'dorcas/'+['desks','evie','board','skip','mary','mary','desks','steps','steps'][s.at];
}
function caseNotes(s){
 return '<p class="cap">At Styles</p><div class="prose">'+paras((held(s)?'Japp still has Alfred.':s.released?'Japp has released Alfred.':'Alfred is at liberty.')+(s.alive?' Emily is recovering at Styles.':''))+'</div>';
}
function recordDetail(s,k,action){
 if(knows(s,k)||s.at===8)return;
 note(s,k);s.history.push({at:s.at,action,text:evidence[k][1],inspection:true});save();marksX(s);
 if(k==='roses'&&s.at===5&&!s.waiting)render();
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
 pop(title,'<div class="crop"><div class="photo" style="background-image:url(/'+stagePicture(s)+'.webp);background-position:'+pos+';background-size:'+(s.at===2?'cover':'200% 200%')+';--x:'+x+'%;--y:'+y+'%"></div></div><div class="prose">'+paras(before)+'<div id="finding" aria-live="polite"></div></div><button class="primary" id="look">'+action+'</button><button class="plain" id="back">Back to the scene</button>');
 function reveal(){
  recordDetail(s,k,action);$('look').hidden=true;$('finding').innerHTML=paras(text);
  document.querySelector('.photo').classList.add('near');
 }
 $('back').onclick=hide;$('look').onclick=reveal;
 if(knows(s,k))reveal();
}
// Short inharmonic brass impacts, only on a player's pull of a wire.
let ctx,output,muted=false,lastPull,poseTimer;
try{muted=localStorage.getItem('styles.muteBells')==='yes'}catch{}
function soundLabel(){
 $('mute').textContent=muted?'Sound off':'Sound on';
 $('mute').setAttribute('aria-label',muted?'Turn bell sounds on':'Mute the bells');
}
$('mute').onclick=()=>{
 muted=!muted;soundLabel();
 if(output)output.gain.value=muted?0:1;
 try{localStorage.setItem('styles.muteBells',muted?'yes':'no')}catch{}
};
function strike(i){
 if(muted)return;
 try{
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   output=ctx.createGain();output.connect(ctx.destination);
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const start=ctx.currentTime,base=[1087,823,651][i];
  for(const delay of i===2?[0,.23]:[0]){
   for(const [ratio,level,tail] of [[1,.082,1.2],[1.008,.035,.84],[2.61,.044,.45],[4.73,.023,.19],[6.2,.012,.032]]){
    const t=start+delay,o=ctx.createOscillator(),g=ctx.createGain();
    o.frequency.value=base*ratio;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.004);
    g.gain.exponentialRampToValueAtTime(.00001,t+tail);
    o.connect(g);g.connect(output);o.start(t);o.stop(t+tail+.01);
   }
  }
 }catch{/* The visible motion and the written result work without Web Audio. */}
}
function mountBells(s){
 soundLabel();
 const pull=lastPull!==undefined&&s.rings>lastPull;
 lastPull=s.rings;
 const which=bells.includes(s.aside?.topic)?s.aside.topic:'emilyBell';
 ['Drawing','Emily','Dining'].forEach((name,i)=>{
  const b=document.createElement('button');
  b.className='pull';b.style.left=[20.5,50,79.5][i]+'%';
  b.innerHTML='<i></i><b>'+name+'</b>';
  b.setAttribute('aria-label','Ring '+['the drawing room bell','Emily’s bell','the dining room bell'][i]);
  b.onclick=()=>play(['Ring the drawing room bell','Ring Emily’s bell','Ring the dining room bell'][i]);
  $('objects').append(b);
  if(pull&&which===bells[i]){b.classList.add('ring');strike(i)}
 });
}
function animateX(s){
 const stage=$('stage'),dance=s.at===3;
 clearTimeout(poseTimer);
 const frames=[
  s.waiting?[1,0,1]:[0,1,0],
  s.waiting?[2,1,3]:[0,1,0],
  [0],
  [0,1,2,3,0,1,2,3,4,5],
  [0,1,0],
  s.cold?[1,3]:s.waiting?[3,2,3]:[1,3,2],
  [s.waiting?3:2],[0,1],[1,2,3]
 ][s.at];
 const position=n=>{stage.style.backgroundPosition=dance?(n%3*50)+'% '+Math.floor(n/3)*100+'%':(n%2*100)+'% '+Math.floor(n/2)*100+'%'};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return position(dance?2:frames.at(-1));
 function tick(){
  const n=frames.shift();position(n);
  if(frames.length)poseTimer=setTimeout(tick,dance?[260,145,200,165,440][n]:s.at===8?920:540);
 }
 tick();
}
function showStage(s){
 clearTimeout(poseTimer);
 const lost=s.outcome==='dismissed',a=s.at,stage=$('stage'),who=$('who'),board=a===2,prints=a===6&&!s.waiting;
 stage.hidden=lost;$('scene').dataset.act=lost?'dismissed':board?'board':a===3?'skip':'portrait';
 $('house').onclick=()=>viewHouse(s,board?3:a===1?1:0,downstairs);
 if(lost)return;
 stage.style.backgroundImage='url(/'+stagePicture(s)+'.webp)';
 const v=[0,1,2,3,4,4,0,2,0][a], [name,bio]=tenCast[v];
 $('mute').hidden=!board;
 $('actor').hidden=board||prints;
 $('actor').setAttribute('aria-label',name);
 who.textContent=(prints?'The photographs':a===3?'See it again':a===8?'One last look':name)+' ›';
 $('actor').onclick=()=>{
  pop(name,'<div class="prose">'+paras(bio)+'</div><button class="primary" id="back">Back to the scene</button>');
  $('back').onclick=hide;
 };
 who.onclick=prints?()=>inspectX(s,'thumb'):a===3||a===8?()=>animateX(s):$('actor').onclick;
 $('objects').replaceChildren();
 if(board)mountBells(s);else lastPull=undefined;
 animateX(s);
 const keys=[['coast','fleet'],['box','parcel'],['join'],[],['roses'],['roses'],prints?['thumb','finger','bottle']:[],[],[]][a];
 for(const k of keys){
  const [x,y]=detailsX[k],b=document.createElement('button');
  b.dataset.inspect=k;b.style.left=x+'%';b.style.top=y+'%';
  b.onclick=()=>inspectX(s,k);$('objects').append(b);
 }
 marksX(s);
 if(a<8&&!navigator.connection?.saveData&&!navigator.connection?.effectiveType?.includes('2g')){
  const next=stagePicture({at:a+1});if(next!==stagePicture(s))(new Image()).src='/'+next+'.webp';
 }
}
