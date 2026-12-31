// The house is a view of the case, independent of the active conversation.
// Each room owns its label, camera centre and the account available so far.
const upstairs=[
 ['Mary',13,'Mary’s room',s=>knows(s,'confidence')?'“I was in Emily’s room.” I had given my word.':knows(s,'mary')?'Mary says she was dressing here when she heard the table fall.':'A bedroom at the far end of the gallery. Mary rises early for the dairy.','clock','Examine the alarm clock'],
 ['Gallery',36,'The long gallery',s=>evidence.experiment[1],'baize','Inspect the baize door'],
 ['Cynthia',60,'Cynthia’s room',s=>knows(s,'sleep')?'Cynthia heard nothing. Mary had to shake her awake.':'One thin wall between Cynthia’s bed and Emily’s. A door leads directly through.','door','Try the communicating door'],
 ['Emily',85,'Emily’s room',s=>knows(s,'confidence')?'Mary has placed herself here. She would tell me nothing more.':'It was here that Lawrence overturned the table. Cynthia’s pillow was nearer than the stairs.','door','Check the door to Cynthia’s room']
];
function viewHouse(s,first,rooms=upstairs){
 pop('Styles House','<p class="cap">Upstairs · Select a room</p><div class="model">'+rooms.map(([name],i)=>'<button class="wing" aria-pressed="false" data-room="'+i+'"><span>'+name+'</span></button>').join('')+'</div><div class="miniature" role="img"></div><div class="prose" aria-live="polite" id="roomNotes"></div><button class="primary" id="study"></button><button class="plain" id="back">Back to the scene</button>');
 const choices=[...document.querySelectorAll('[data-room]')],detail=document.querySelector('.miniature');
 function select(i){
  const [,x,title,account,k,label]=rooms[i],seen=knows(s,k);
  for(const b of choices)b.setAttribute('aria-pressed',String(Number(b.dataset.room)===i));
  detail.style.backgroundPosition=(4*x-50)/3+'% 83%';
  detail.setAttribute('aria-label',title);
  $('roomNotes').innerHTML='<h3>'+title+'</h3>'+paras(account(s))+
   (seen?paras(evidence[k][1]):'')+(k==='door'&&knows(s,'thread')?paras(evidence.thread[1]):'');
  $('study').textContent=label;$('study').hidden=seen||s.at===8;
  $('study').onclick=()=>{recordDetail(s,k,label);select(i);choices[i].focus({preventScroll:true})};
 }
 for(const b of choices)b.onclick=()=>select(Number(b.dataset.room));
 select(first);$('back').onclick=hide;
}
