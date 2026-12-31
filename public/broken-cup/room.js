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

const scenery={
 chair:['The armchair','A chair had been pulled up to the table at an odd angle.','Sit down','One could see the stairs reflected in the glass of the picture. I had been wondering how John knew the instant Lawrence came down.'],
 light:['The nearest lamp','The landing was quite brilliantly lit. Lawrence said that at dawn he could see very little.','Shade the light','I stood with my back to the light. My own shadow fell across the threshold and a good six feet into the room.'],
 books:['The books','A little pile of books stood where I proposed to put my cup.','Lift the top book','Under it I found yesterday’s paper, still folded at the cricket. I had been prepared to swear I had read it in bed.'],
 chimney:['The fireplace','A neat little pyramid of coal lay in the grate.','Look for burnt paper','I got down on my knees and looked up the chimney. John waited until I was quite black to tell me the fire had not been lit since April.']
};
// Keep the carpet at its original scale. Its three targets live on the floor.
const lensScenes=[
 [[nearby[0],83,65,'loose'],['chair',13,59]],
 [[nearby[1],81,57],['light',21,20]],
 [],[],
 [[nearby[4],79,67,'loose'],['light',21,20]],
 [[nearby[5],71,62,'loose'],['books',50,71]],
 [[nearby[6],71,62,'loose'],['books',50,71]],
 [[nearby[7],22,59,'loose'],['chimney',53,61]]
];
