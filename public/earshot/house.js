// The house is a view of the case, independent of the active conversation.
// Each room owns its label, camera centre and the account available so far.
const upstairs=[
 ['Mary',13,'Mary’s room',s=>knows(s,'confidence')?'“I was in Emily’s room.” I had given my word.':knows(s,'mary')?'Mary says she was dressing here when she heard the table fall.':'A bedroom at the far end of the gallery. Mary rises early for the dairy.','clock','Examine the alarm clock'],
 ['Gallery',36,'The long gallery',s=>evidence.experiment[1],'baize','Inspect the baize door'],
 ['Cynthia',60,'Cynthia’s room',s=>knows(s,'sleep')?'Cynthia heard nothing. Mary had to shake her awake.':'One thin wall between Cynthia’s bed and Emily’s. A door leads directly through.','door','Try the communicating door'],
 ['Emily',85,'Emily’s room',s=>knows(s,'confidence')?'Mary has placed herself here. She would tell me nothing more.':'It was here that Lawrence overturned the table. Cynthia’s pillow was nearer than the stairs.','door','Check the door to Cynthia’s room']
];
function viewHouse(s,first,lower=null){
 const levels=lower?[lower,upstairs]:[upstairs],tabs=lower?'<div class="levels"><button data-floor="0">Downstairs</button><button data-floor="1">Upstairs</button></div>':'<p class="cap">Upstairs · Select a room</p>';
 pop('Styles House',tabs+'<div class="model"></div><div class="miniature" role="img"></div><div class="prose" aria-live="polite" id="roomNotes"></div><button class="primary" id="study"></button><button class="plain" id="back">Back to the scene</button>');
 const floors=[...document.querySelectorAll('[data-floor]')],model=document.querySelector('.model'),detail=document.querySelector('.miniature');
 const last=[first,0];
 function floor(level){
  const rooms=levels[level],down=!!lower&&level===0;
  for(const b of floors)b.setAttribute('aria-pressed',String(Number(b.dataset.floor)===level));
  model.classList.toggle('downstairs',down);detail.classList.toggle('downstairs',down);
  model.innerHTML=rooms.map(([name],i)=>'<button class="wing" aria-pressed="false" data-room="'+i+'"><span>'+name+'</span></button>').join('');
  const choices=[...model.children];
  function select(i){
   last[level]=i;
   const [,x,title,account,k,label]=rooms[i],seen=knows(s,k);
   for(const b of choices)b.setAttribute('aria-pressed',String(Number(b.dataset.room)===i));
   // Use the same right-hand door as the corridor scene, even on narrow screens.
   const gallery=k==='baize';
   detail.style.backgroundImage=gallery?'url(/five-minutes/corridor.webp)':'';
   detail.style.backgroundSize=gallery?'cover':'';
   detail.style.backgroundPosition=gallery?'right center':(4*x-50)/3+'% '+(down?76:83)+'%';
   detail.setAttribute('aria-label',title);
   $('roomNotes').innerHTML='<h3>'+title+'</h3>'+paras(account(s))+
    (seen?paras(evidence[k][1]):'')+(k==='door'&&knows(s,'thread')?paras(evidence.thread[1]):'');
   $('study').textContent=label;$('study').hidden=seen||s.at===8;
   $('study').onclick=()=>{recordDetail(s,k,label);select(i);choices[i].focus({preventScroll:true})};
  }
  choices.forEach((b,i)=>b.onclick=()=>select(i));
  select(last[level]);
 }
 floors.forEach((b,i)=>b.onclick=()=>floor(i));
 floor(0);$('back').onclick=hide;
}
