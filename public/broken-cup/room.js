// A portrait is a conversation partner. A small lens marks a closer look.
const details={
 saucer:['The saucer','0% 0%','There was a blue flower on the saucer. I asked Dorcas how many cups there were to match.','Count the matching cups'],
 latch:['The door','50% 0%','Someone had left a mark in the polish of the brass.','Compare my thumb'],
 boot:['The boot','100% 0%','He held the boot by the laces. I could see no stone.','Study the edge of the heel'],
 tray:['My teacup','0% 100%','My tea had gone quite cold. The pattern on the cup was oddly familiar.','Compare the flowers'],
 pen:['John’s pen','50% 100%','John had unscrewed the cap. He was considering the first two words of his statement.','Read over his shoulder']
};
const nearby=['saucer','latch',null,null,'boot','tray','tray','pen',null];
const closeups={
 lamp:['The little brass lamp had rolled clear. The two pieces of its chimney lay where they had fallen.','Fit the edges together'],
 cup:['A spray of blue flowers. Between two petals the carpet glistened oddly.','Look between the fragments'],
 stain:['The spoon had a brown deposit in its bowl. There was a decided smell of chocolate.','Look under the spoon']
};
function markObjects(s){
 for(const b of document.querySelectorAll('[data-find]')){
  const k=b.dataset.find,seen=knows(s,k);
  b.dataset.seen=String(seen);
  b.setAttribute('aria-label',(seen?'Revisit ':'Inspect ')+finds[k][0].replace(/^The /,'the ').replace(/^My /,'my '));
  b.querySelector('.seal').innerHTML=seen?'<svg class="icon" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>':'<svg class="icon"><use href="#lens"/></svg>';
 }
}
function showFloor(s){
 const active=s.at===2||s.at===3,company=$('company');
 $('floor').hidden=$('hint').hidden=!active;
 $('scene').classList.toggle('investigate',active);
 const k=nearby[s.at];
 if(k&&!company.querySelector('[data-find]')){
  const b=document.createElement('button');
  b.className='keepsake';b.dataset.find=k;
  b.innerHTML='<span class="miniature" style="background-position:'+details[k][1]+'"></span><span class="signature">'+details[k][0]+'</span>';
  company.append(b);
 }
 for(const b of document.querySelectorAll('[data-find]')){
  if(!b.querySelector('.seal'))b.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="seal"></span>');
  b.onclick=()=>inspectObject(b.dataset.find);
 }
 markObjects(s);
}
function inspectObject(k){
 const [name,detail]=finds[k],item=details[k];
 const [first,action]=item?item.slice(2):closeups[k];
 let close=knows(state,k);
 const image=item?'<div class="detailArt"><div class="miniature" style="background-position:'+item[1]+'"></div></div>':'<div class="study" data-object="'+k+'"><div></div></div>';
 pop(name,image+'<div class="prose" id="detail"></div><button id="turn" class="primary"></button><button id="back" class="plain">Back to the scene</button>');
 const display=()=>{
   document.querySelector('.study,.detailArt').classList.toggle('near',close);
   $('detail').innerHTML=paras(close?detail:first);
   $('turn').textContent=close?'Look again':action;
 };
 display();
 $('turn').onclick=()=>{
  close=!close;
  if(close&&!knows(state,k)){
   note(state,k);state.history.push({at:state.at,action,text:detail,inspection:true});save();
   markObjects(state);
   if(k==='boot')options(state).forEach((label,i)=>$('moves').children[i].textContent=label);
  }
  display();
 };
 $('back').onclick=hide;
}
function showReaction(s,out){
 const kind=s.aside?.topic;
 if(kind==='charge'||kind==='hunch'||kind==='retract'){
  const label=document.createElement('div');label.className='cap verdict '+kind;
  label.textContent=kind==='charge'?'A false step':kind==='hunch'?'A private suspicion':'A retraction';
  out.prepend(label);
 }
 if(s.unretracted&&s.at<8){
  const undo=document.createElement('button');
  undo.className='retract';undo.textContent='Withdraw my accusation';
  undo.onclick=()=>play('I withdraw my accusation.');
  out.append(undo);
 }
}
function privateNotes(s){
 const notes=s.history.filter(o=>o.topic==='hunch');
 let content='';
 if(notes.length)content+='<section class="entry"><h3>My suspicions</h3>'+notes.map(o=>'<q>'+html(o.action)+'</q>').join('<br>')+'</section>';
 if(s.charges)content+='<section class="entry"><h3>A false step</h3><p>'+(s.unretracted?'I made an accusation I could not support.':s.charges>1?'I withdrew my charges. I had tried their patience once too often.':'I withdrew an accusation I could not support.')+'</p></section>';
 if(s.clues.length)content+='<h3 class="cap">Observations</h3>';
 return content;
}
