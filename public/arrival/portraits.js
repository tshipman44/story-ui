function portrait(i){
 const position=(i%3*50)+'% '+(Math.floor(i/3)*50)+'%';
 return '<span class="likeness" data-face="'+i+'" aria-hidden="true" style="background-position:'+position+'"></span>';
}
function showCompany(s){
 const company=$('company');
 // Only the floor close-up still needs a separate portrait of the witness.
 const ids=s.at===2||s.at===3?rooms[s.at][4]:[];
 company.hidden=!ids.length;
 $('scene').dataset.scene=s.at;
 if(company.dataset.at===String(s.at))return;
 company.dataset.at=s.at;company.replaceChildren();
 for(const i of ids){
   const b=document.createElement('button');
   b.className='portrait';b.setAttribute('aria-label','Meet '+faces[i][0]);
   b.innerHTML=portrait(i)+'<span class="signature">'+faces[i][0]+'</span>';
   b.onclick=()=>meet(i,false);company.append(b);
 }
}
function castList(){
 const met=[...new Set(rooms.slice(0,state.at+1).flatMap(r=>r[4]))];
 return '<h3 class="cap">People I’ve met</h3><div class="roster">'+met.map(i=>
  '<button data-person="'+i+'">'+portrait(i)+'<span>'+faces[i][0]+'<small>'+faces[i][1]+'</small></span></button>').join('')+'</div>';
}
function meet(i,fromBook){
 const [name,role,about,detail,back]=faces[i];
 const memo='face'+i;
 pop(name,'<div class="visit">'+portrait(i)+'<div class="cap">'+role+'</div><div class="prose">'+paras(about)+'</div></div><button class="primary" id="closer">'+detail+' &nbsp; →</button><div id="memo" hidden></div><button id="back" class="plain">'+(fromBook?'Back to my notebook':'Back to the scene')+'</button>');
 $('closer').onclick=()=>{
   if(arrival){inspectLens(memo,fromBook);return}
   $('memo').innerHTML='<h3>'+detail+'</h3>'+paras(back);
   $('memo').hidden=false;$('closer').hidden=true;
   if(!state.clues.includes(memo)){
    note(state,memo);
    state.history.push({at:state.at,action:name+' · '+detail,text:back,inspection:true});save();
   }
   $('memo').scrollIntoView({block:'nearest'});
 };
 $('back').onclick=fromBook?()=>$('notes').click():hide;
}
