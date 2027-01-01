const downstairs=[
 ['Drawing',12,'Drawing room',s=>'The window opens straight onto the lawn.','piano','Look on the piano'],
 ['Hall',37,'Entrance hall',s=>'The stairs, the hat stand and the long table for the post.','hall','Examine the table'],
 ['Dining',62,'Dining room',s=>'The parlourmaid rings the gong here.','dining','Look at the places'],
 ['Pantry',87,'The pantry',s=>'Dorcas has an ear for the lightest summons.','silver','Look through the doorway']
];
const pan=document.getElementById('pan'),table=document.getElementById('table');
let dragged=false,down=null;
pan.addEventListener('pointerdown',e=>{dragged=false;if(e.pointerType==='mouse'&&e.button===0)down=[e.clientX,pan.scrollLeft]});
pan.addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-down[0];if(Math.abs(d)>5){if(!dragged)pan.setPointerCapture(e.pointerId);dragged=true;pan.scrollLeft=down[1]-d}});
for(let e of ['pointerup','pointercancel'])window.addEventListener(e,()=>{down=null;setTimeout(()=>dragged=false,40)});
function max(){return pan.scrollWidth-pan.clientWidth}
function middle(){return Math.min(max(),max()*.5-table.clientWidth*.043)}
function panTo(r,smooth=true){pan.scrollTo({left:r===.5?middle():max()*r,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});ribbon()}
function ribbon(){
 const room=!$('wide').hidden,can=room&&max()>3;
 if(room)places.forEach(([,x],i)=>{const pos=table.clientWidth*x/100-pan.scrollLeft;$('obj'+i).querySelector('span').style.visibility=pos<27||pos>pan.clientWidth-27?'hidden':'visible'});
 $('prev').hidden=$('next').hidden=!can;
 $('prev').disabled=pan.scrollLeft<3;$('next').disabled=pan.scrollLeft>max()-3;
 $('centre').disabled=!can;
 $('centre').textContent=!can?'The drawing room':Math.abs(pan.scrollLeft-middle())<25?'Swipe to look around':'Return to Poirot';
}
pan.onscroll=ribbon;
function step(n){panTo(n>0?(pan.scrollLeft<max()*.44?.5:1):(pan.scrollLeft>max()*.56?.5:0))}
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);document.getElementById('centre').onclick=()=>panTo(.5);
pan.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'||e.key==='End')panTo(e.key==='Home'?0:1);else step(e.key==='ArrowRight'?1:-1)}};
let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ww){ww=innerWidth;panTo(.5,false);ribbon()}});

function caseNotes(s){
 const g=s.sheet;
 const actual=s.outcome==='complete'&&g?'<div class="entry"><h3>Poirot’s reconstruction</h3>'+paras('Alfred and Evelyn acted together. The tonic was meant for Monday. The purchase at the chemist’s was a decoy.')+'</div>':'';
 return '<p class="cap">Kensington · Sunday</p>'+
 (s.sealedText?'<div class="entry"><h3>Last night’s account</h3>'+paras(s.sealedText)+'</div>':'')+
 (g?'<div class="entry"><h3>My private deductions</h3>'+paras([g.lead&&'Principal — '+g.lead,g.ally&&'Accomplice — '+g.ally,g.method&&'Method — '+g.method,g.night&&'Intended night — '+g.night].filter(Boolean).join('\n'))+paras(g.text||'')+'</div>':'')+actual;
}
function recordDetail(s,k,label){
 if(s.at===8||knows(s,k))return;
 note(s,k);if(k==='door')note(s,'thread');
 s.history.push({at:s.at,action:label,text:evidence[k][1],inspection:true});save();
}

const places=[
 ['Cynthia',8,14,'Cynthia Murdoch','Cynthia sat on the edge of her chair, with the air of a schoolgirl about to be asked a question in French.','She went to take Lawrence’s hand, missed it in her agitation and took hold of his sleeve.'],
 ['Lawrence',19,10,'Lawrence Cavendish','He had written something on his cuff. I could make out the first line of a sonnet.','He let her keep the sleeve.'],
 ['Mary',29,11,'Mary Cavendish','The inside of her wedding ring was quite bright.','She was looking at the place she had put out for John.'],
 ['Poirot',46,21,'Hercule Poirot','He had rehearsed that bow in the glass. I had seen him do it. Twice.','The vanity had gone out of him. I had seen that face just once before, in Belgium.'],
 ['Evelyn',64,13,'Evelyn Howard','She had brought her gardening gloves to London. There was still a little earth on them.','She had been watching Poirot’s face. The instant he spoke of the chemist she looked at Alfred.'],
 ['Alfred',78,13,'Alfred Inglethorp','He had folded his handkerchief to show the monogram.','Once more the lace was coming away in his hands.'],
 ['Japp',92,13,'Inspector Japp','Japp had taken off his hat, thought better of it, and put it on again.','Japp shifted his weight. It left the door entirely clear, except for Japp.']
];
function showPerson(i){
 const s=state,[person,x,,title,early,late]=places[i],m=s.at===5&&!s.waiting,items=[['farm','The story about Mrs Raikes'],['packet','The wrapper on John’s wardrobe'],['thumb','The print at the dispensary'],['seat','A choice of seat']];
 if(s.bluff)items.unshift(['bluff','The promise Alfred nearly mentioned']);
 if(s.slip)items.unshift(['slip','A visit to the shop']);
 const comment=s.at===5?late:early;
 pop(title,'<div class="faceView" style="background-position:'+Math.max(0,Math.min(100,(x-12.5)/.75))+'% '+(s.at===5?86:7)+'%"></div><div class="prose">'+paras(comment)+'</div>'+
 (m?'<p class="caption">Which fact connects '+person+' to the deception? Whisper it to Poirot.</p>'+items.map(([k,t])=>'<button class="plain" data-proof="'+k+'">'+t+'</button>').join(''):'')+
 '<button class="primary" id="back">Back to the room</button>');
 document.querySelectorAll('[data-proof]').forEach(b=>b.onclick=()=>{hide();play({candidate:person,proof:b.dataset.proof,label:person+' — '+b.textContent})});
 $('back').onclick=hide;
}
function seatCompany(){
 places.forEach(([label,x,width,name],i)=>{
  const b=document.createElement('button');b.id='obj'+i;b.className='face';b.style.left=x+'%';b.style.width=width+'%';
  b.innerHTML='<span>'+label+'</span>';b.setAttribute('aria-label',name);
  b.onclick=()=>{if(!dragged)showPerson(i)};table.append(b);
 });
}
const likeness=[0,2,6,5,4,1,7,9];
function deductionSheet(s){
 const g=s.draft;
 const mark=(field,value,desc)=>'<button type="button" class="piece mark" data-field="'+field+'" data-mark="'+value+'" aria-label="'+desc+'"></button>';
 const rows=people.map((person,i)=>{
  const n=likeness[i];
  return '<div class="line12"><span><i class="portrait '+(n===9?'dorcas12':'')+'" style="background-position:'+((n%3)*50)+'% '+(n===9?0:Math.floor(n/3)*50)+'%"></i>'+person+'</span>'+mark('lead',person,person+' as principal')+mark('ally',person,person+' as accomplice')+'</div>';
 }).join('');
 const method=means.map((t,i)=>'<button class="piece token12" data-field="method" data-mark="'+t+'"><i style="background-position:'+['29% 2%','11% 31%','40% 29%','27% 31%'][i]+'"></i>'+t+'</button>').join('');
 pop('My deductions','<div id="scores"><p class="cap">Private · A. Hastings</p>'+
 (s.sealedText?'<details><summary>Read last night’s sealed page</summary>'+paras(s.sealedText)+'<button class="plain" id="copyNote">Copy into my explanation</button></details>':'')+
 '<p>Mark one name per column. Leave any doubt blank.</p><div class="grid12"><div class="line12 tops"><b>Suspect</b><b>Principal</b><b>Accomplice</b></div>'+rows+'</div>'+
 '<div class="label12">How was it to be done?</div><div class="methods12">'+method+'</div>'+
 '<div class="line12 night"><strong>Intended night</strong>'+['Monday','Tuesday'].map(t=>'<button class="piece" data-field="night" data-mark="'+t+'">'+t+'</button>').join('')+'</div>'+
 '<label class="label12" for="margin12">My explanation · optional</label><textarea id="margin12" rows="2" maxlength="240" placeholder="What gave them away?">'+html(g.text||'')+'</textarea>'+
 (available?'<label id="consent12"><input type="checkbox" id="assess12">Send only this explanation to Google Gemini for interpretation. Optional.</label>':'<small>Stays on this device. Local interpretation only.</small>')+
 '<button class="primary" id="hand12">Show Poirot my sheet</button><button class="plain" id="back">Save draft and return</button></div>');
 const marks=document.querySelectorAll('#scores [data-field]');
 function draw(){
  marks.forEach(b=>b.setAttribute('aria-pressed',String(g[b.dataset.field]===b.dataset.mark)));
  if($('assess12'))$('assess12').disabled=!g.text?.trim();
 }
 marks.forEach(b=>b.onclick=()=>{
  const {field,mark}=b.dataset;
  if(field==='lead'&&g.ally===mark)delete g.ally;
  if(field==='ally'&&g.lead===mark)delete g.lead;
  if(g[field]===mark)delete g[field];else g[field]=mark;
  draw();save();
 });
 $('margin12').oninput=()=>{g.text=$('margin12').value.slice(0,240);draw();save()};
 if($('copyNote'))$('copyNote').onclick=()=>{$('margin12').value=s.sealedText;$('margin12').oninput();$('margin12').focus()};
 $('back').onclick=hide;
 const submit=$('hand12');
 submit.onclick=async()=>{
  const sheet={...g},t=sheet.text?.trim()||'';
  let reason=localReason(t),ai=false;
  if(t&&$('assess12')?.checked){
   submit.textContent='Poirot considers…';document.querySelectorAll('#scores button, #scores input, #scores textarea').forEach(b=>b.disabled=true);
   try{
    const resp=await fetch('/api/aside',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chapter:'last-link',scene:'sheet',consent:true,action:t}),signal:AbortSignal.timeout(5100)});
    if(resp.status===200){
     const result=await resp.json();
     if(['timing','disguise','delay'].every(k=>typeof result[k]==='boolean')){
      reason={timing:result.timing,disguise:result.disguise,delay:result.delay};ai=true;
     }
    }
   }catch{}
  }
  if(s!==state||!$('modal').open||$('hand12')!==submit)return;
  hide();play({sheet,reason,ai,label:'I handed Poirot my deductions.'});
 };
 draw();
}
function openHouse(s,reconstruct=false){
 viewHouse(s,0,downstairs);
 if(reconstruct){
  document.querySelector('[data-floor="1"]').click();
  const b=document.createElement('button');b.className='primary';b.textContent='Describe the experiment to Poirot';
  b.onclick=()=>{hide();play(0)};$('back').before(b);
 }
}
function chooseXII(s,i){
 if(s.at===0&&!s.waiting&&!i)return deductionSheet(s);
 if(s.at===2&&!s.waiting&&i===1)return openHouse(s,true);
 if(s.at===5&&!s.waiting&&i===1)return $('notes').click();
 play(i);
}
function interceptXII(s,input){
 if(typeof input!=='string')return false;
 if(s.at===0&&!s.waiting&&/^(?:open|fill|mark|show|review|write|see|read).*(?:sheet|deduction|sealed|theory|account)/i.test(input)){deductionSheet(s);return true}
 if(s.at===2&&!s.waiting&&/^(?:open|reconstruct|look at|visit).*house|^reconstruct/i.test(input)){openHouse(s,true);return true}
 if(s.at===5&&!s.waiting&&/^(open|review|read|consult).*notebook/i.test(input)){$('notes').click();return true}
 if(s.charges===2&&s.at<7&&intent(s,input).topic==='charge'){
  pop('One last warning','<div class="prose">'+paras('“Hastings, you have twice accused somebody without proof. Say that aloud and I shall have you put out. I mean it.”')+'</div><button id="back" class="primary">Keep it to myself</button><button id="insist" class="plain">Make the accusation and leave the case</button>');
  $('back').onclick=()=>{hide();$('action').value=''};
  $('insist').onclick=()=>{hide();play({topic:'charge',label:input})};return true;
 }
 return false;
}
const glass='<span aria-hidden="true"><svg class="icon"><use href="#lens"/></svg></span>';
const exhibits={broken:[29,26],seventh:[64,22],pan:[29,68],blue:[61,68],amber:[84,60]};
function inspect(s,k){
 const [name,text]=evidence[k],pos=exhibits[k];
 recordDetail(s,k,'Examine '+name.toLowerCase());s.examined=k;save();render();
 pop(name,'<div class="sample12" style="--cx:'+pos[0]+'%;--cy:'+pos[1]+'%"></div><div class="prose">'+paras(text)+'</div><button id="point" class="primary">Choose this as the method</button><button id="back" class="plain">Look at another object</button>');
 $('point').onclick=()=>{hide();play({item:k,offer:true,label:'I pointed to '+name.toLowerCase()+'.'})};
 $('back').onclick=hide;
}
function imageXII(s){
 if(s.outcome==='dismissed')return ['turn',3];
 switch(s.at){
 case 0:return ['turn',s.sheet?2:s.waiting?1:0,'Hercule Poirot','I had seen a man return from the winning of the Derby with considerably less ceremony.'];
 case 1:case 5:return ['salon',s.at===5?1:0];
 case 2:return s.waiting?['finale',0,'Mary Cavendish','She made no attempt to wipe her eyes.']:['turn',3,'Hercule Poirot','There had been eight of us talking. Now I could hear the clock.'];
 case 3:return s.waiting==='emily'?['objects',3,'Emily Inglethorp','She had brought a list of corrections.']:['objects',0];
 case 4:return ['turn',3,'Hercule Poirot','He had turned his back to the clock. For the first time in the proceedings there was no mistaking whom he addressed.'];
 case 6:return ['objects',s.waiting?1:2];
 case 7:return s.waiting==='evie'?['finale',1,'Evelyn Howard','There was a great deal I should have liked to ask her. I could not think of any way of beginning.']:['finale',2];
 default:return ['finale',3];
 }
}
const stagePicture=s=>'last-link/'+imageXII(s)[0];
let lastFrame='',bowTimer;
function layPaper(s){
 const el=$('paper');
 el.replaceChildren();
 for(const n of [2,0,1]){
  const b=document.createElement('button'),open=s.strips>n;
  b.className=open?'flat':'roll';b.disabled=n!==s.strips;
  b.setAttribute('aria-label',open?pieces[n]:n===s.strips?'Unroll strip '+(n+1):'Rolled paper');
  b.textContent=open?pieces[n]:'';
  if(open&&n===s.strips-1)b.classList.add('fresh');
  b.onclick=()=>play(0);el.append(b);
 }
}
function showStage(s){
 const [id,n,who,bio]=imageXII(s),wide=id==='salon',paper=s.at===6&&!!s.waiting,stage=$('stage');
 const changed=lastFrame!==id+n;
 document.body.classList.toggle('tableau',wide);
 $('wide').hidden=!wide;stage.hidden=wide;
 $('house').onclick=()=>openHouse(s,s.at===2&&!s.waiting);
 $('scene').dataset.act=wide?'panorama':'portrait';
 $('action').placeholder=s.at===5&&!s.waiting?'Whisper a name and reason…':s.at===4&&!s.waiting?'Why keep an alibi secret?':'Try your own action…';
 if(wide){
  if(!table.children.length)seatCompany();
  table.style.backgroundPosition='center '+(n*100)+'%';
  if(changed)panTo(.5,false);
  ribbon();
 }else{
  const atFrame=i=>stage.style.backgroundPosition=(i%2*100)+'% '+Math.floor(i/2)*100+'%';
  stage.style.backgroundImage='url(/last-link/'+id+'.webp)';atFrame(n);
  $('actor').hidden=$('who').hidden=!who;$('who').textContent=who?who+' ›':'';
  $('actor').setAttribute('aria-label',who||'');
  $('actor').onclick=$('who').onclick=()=>{pop(who,'<div class="prose">'+paras(bio)+'</div><button class="primary" id="back">Back to the room</button>');$('back').onclick=hide};
  $('paper').hidden=!paper;
  if(paper)layPaper(s);
  $('objects').replaceChildren();
  if(s.at===3&&!s.waiting){
   for(const [k,[x,y]] of Object.entries(exhibits)){
    const b=document.createElement('button');b.style.left=x+'%';b.style.top=y+'%';b.dataset.seen=String(knows(s,k));
    b.setAttribute('aria-label','Examine '+evidence[k][0].toLowerCase());b.innerHTML=knows(s,k)?'<span>✓</span>':glass;
    b.onclick=()=>inspect(s,k);$('objects').append(b);
   }
  }
  if(s.at===6&&!s.waiting){
   const b=document.createElement('button');b.style.left='53%';b.style.top='34%';b.setAttribute('aria-label','Examine the paper spills');b.innerHTML=glass;
   b.onclick=()=>{pop('The spills','<div class="prose">'+paras('The twists in a spill vase are usually made from old newspapers. Three of these had been made from expensive writing paper.')+'</div><button id="point" class="primary">Have Poirot open the parcel</button><button class="plain" id="back">Go back</button>');$('back').onclick=hide;$('point').onclick=()=>{hide();play(0)}};$('objects').append(b);
  }
  if(changed&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   clearTimeout(bowTimer);
   if(s.at===0&&!s.waiting){
    bowTimer=setTimeout(()=>{atFrame(1);bowTimer=setTimeout(()=>atFrame(0),1100)},1350);
   }
   if(s.at===7&&!s.waiting)stage.animate([{scale:1.15,rotate:'-2deg'},{scale:1.04,rotate:'1deg'},{scale:1,rotate:'0deg'}],{duration:480,easing:'steps(8)'});
  }
 }
 lastFrame=id+n;
 if(!navigator.connection?.saveData&&s.at<8){
  const next=stagePicture({...s,at:s.at+1,waiting:''});if(next!==stagePicture(s))(new Image()).src='/'+next+'.webp';
 }
}
