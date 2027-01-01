// Coordinates are percentages of the miniature, never of the screen.
// A loose object gets a photograph, an object already in the set gets a lens.
function lensInfo(key){
 const view=scenery[key];
 if(view)return {name:view[0],front:view[1],action:view[2],back:view[3],key,view:true};
 if(arrival){
  const i=Number(key.slice(4)),[front,action]=keepsakes[i];
  return {key,name:faces[i][3],front,action,back:faces[i][4],tile:(i%3*50)+'% '+(Math.floor(i/3)*50)+'%'};
 }
 if(breakfast){
  const [,clue,name,front,action,back]=objects[key];
  return {name,front,action,back,key:clue,prop:key};
 }
 const [name,back]=finds[key],item=details[key];
 const [front,action]=item?item.slice(2):closeups[key];
 return {key,name,front,action,back,tile:item?.[1]};
}
for(const [key,[name,,,back]] of Object.entries(scenery))evidence[key]=[name,back];

function inspected(s,item){
 // The first and last letters share a notebook entry but turn independently.
 return item.prop?s.examined:s.clues.includes(item.key);
}
function recordLook(s,item){
 if(inspected(s,item))return;
 note(s,item.key);
 if(item.prop)s.examined=true;
 s.history.push({at:s.at,action:item.action,text:item.back,inspection:true});
}
function markLenses(s){
 for(const b of document.querySelectorAll('[data-find]')){
  const item=lensInfo(b.dataset.find),seen=inspected(s,item);
  b.dataset.seen=String(seen);
  const label=item.prop==='pair'?'the two letters':item.name.replace(/^(The|My|Her|A|An) /,word=>word.toLowerCase());
  b.setAttribute('aria-label',(seen?'Revisit ':'Inspect ')+label);
  b.querySelector('.seal').innerHTML=seen?'✓':'<svg class="icon"><use href="#lens"/></svg>';
 }
}
function lensPositions(s){
 if(cup&&s.alive&&s.at===0)return [['saucer',46,89],['chair',51,43]];
 return lensScenes[s.at]||[];
}
function showLenses(s,picture){
 const board=$('tableau'),floor=cup&&(s.at===2||s.at===3);
 if(cup){
  $('floor').hidden=$('hint').hidden=!floor;
  $('scene').classList.toggle('investigate',floor);
 }
 board.hidden=floor||s.expelled===true||(s.at===8&&!cup);
 $('scene').dataset.scene=s.at;
 $('scene').classList.toggle('mounted',!board.hidden);
 const shot=s.at+'-'+picture;
 if(board.dataset.at!==shot){
  board.dataset.at=shot;
  warmOpening(s);
  board.replaceChildren();
  if(!board.hidden){
   board.style.backgroundImage='url(/'+picture+'.webp)';
   const frame=picture.split('/')[1];
   board.dataset.frame=frame;
   openingPlayers(board,frame);
   for(const [key,x,y] of lensPositions(s)){
    const b=document.createElement('button');
    b.className='spot';b.dataset.find=key;
    b.style.left=x+'%';b.style.top=y+'%';
    board.append(b);
   }
  }
  for(const b of document.querySelectorAll('[data-find]')){
   if(!b.querySelector('.seal'))b.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="seal"></span>');
   b.onclick=()=>inspectLens(b.dataset.find);
  }
 }
 markLenses(s);
}
function lensArt(item){
 if(item.prop)return '<div class="flipper"><button class="piece"></button></div>';
 if(item.view){
  const [,x,y]=lensPositions(state).find(([id])=>id===item.key);
  // Same crop as the stage, including the square rooms.
  return '<div class="field"><div id="focusPhoto" style="--fx:'+x+'%;--fy:'+y+'%"></div></div>';
 }
 if(item.key==='face0'&&arrival)return '<div class="ticketFlip"><div class="miniature"></div><div class="reverse"><div class="fare" aria-hidden="true">Petrol &nbsp; 19/–</div><div class="sums" aria-label="John’s calculations">500 · &nbsp;0 · 0<br>0 · 19 · 0<hr>499 · &nbsp;1 · 0<br>497 · 17 · 6<hr>1 · &nbsp;3 · 6</div></div></div>';
 if(item.tile)return '<div class="detailArt"><div class="miniature" style="background-position:'+item.tile+'"></div></div>';
 return '<div class="study" data-object="'+item.key+'"><div></div></div>';
}
function inspectLens(key,fromBook=false){
 const item=lensInfo(key);
 let seen=inspected(state,item);
 pop(item.name,lensArt(item)+'<div id="detail" class="prose" aria-live="polite"></div><button class="primary" id="turn"></button><button class="plain" id="back">'+(fromBook?'Back to my notebook':'Back to the scene')+'</button>');
 if(item.view)$('focusPhoto').style.backgroundImage=$('tableau').style.backgroundImage;
 function draw(){
  $('detail').innerHTML=paras(seen?item.back:item.front);
  $('turn').textContent=seen?'Look again':item.action;
  if(item.prop){
   const piece=document.querySelector('.piece');
   piece.innerHTML=prop(item.prop,seen,'pop');
   piece.classList.toggle('turned',seen);
   piece.setAttribute('aria-label',$('turn').textContent);
   piece.onclick=turn;
  }else document.querySelector('.detailArt,.study,.field,.ticketFlip').classList.toggle('near',seen);
 }
 function turn(){
  seen=!seen;
  if(seen&&!inspected(state,item)){
   recordLook(state,item);save();markLenses(state);
   if(cup&&!state.reply&&key==='boot')options(state).forEach((label,i)=>$('moves').children[i].textContent=label);
  }
  draw();
 }
 draw();$('turn').onclick=turn;
 $('back').onclick=fromBook?()=>$('notes').click():hide;
}
