// The same three regions are available by touch, keyboard, and typed commands.
function showFloor(s){
 const active=s.at===2||s.at===3;
 $('floor').hidden=$('hint').hidden=!active;
 $('scene').classList.toggle('investigate',active);
 if(!active)return;
 for(const b of $('floor').children)b.onclick=()=>inspectFloor(b.dataset.find);
}
const closeups={
 lamp:['The little brass lamp had rolled clear. The two pieces of its chimney lay where they had fallen.','Fit the edges together'],
 cup:['A spray of blue flowers. Between two petals the carpet glistened oddly.','Look between the fragments'],
 stain:['The spoon had a brown deposit in its bowl. There was a decided smell of chocolate.','Look under the spoon']
};
function inspectFloor(k){
 const [name,detail]=finds[k], [first,action]=closeups[k];
 let close=knows(state,k);
 pop(name,'<div class="study" data-object="'+k+'"><div></div></div><div class="prose" id="detail"></div><button id="turn" class="primary"></button><button id="back" class="plain">Back to the room</button>');
 const display=()=>{
   document.querySelector('.study').classList.toggle('near',close);
   $('detail').innerHTML=paras(close?detail:first);
   $('turn').textContent=close?'Look again':action;
 };
 display();
 $('turn').onclick=()=>{
  close=!close;
  if(close&&!knows(state,k)){
   note(state,k);state.history.push({at:state.at,action,text:detail,inspection:true});save();
  }
  display();
 };
 $('back').onclick=hide;
}
