const $=id=>document.getElementById(id);
const fourth=document.body.dataset.chapter==='grey';
const fifth=document.body.dataset.chapter==='discretion';
const staged=fourth||fifth;
const cup=document.body.dataset.chapter==='cup';
const arrival=!staged&&!cup&&typeof showCompany==='function';
const breakfast=!arrival&&!cup&&!staged;
const bookKey='styles.arrival.v1';
const standalone=new URLSearchParams(location.search).has('standalone');
function saved(id){try{return JSON.parse(localStorage.getItem(id))}catch{return null}}
const first=saved(bookKey);
const linked=!arrival&&first?.at===8&&!standalone;
const breakfastKey=linked?'styles.breakfast.linked':'styles.breakfast.v4';
const second=(cup||staged)?saved(breakfastKey):null;
const continued=second?.version===4&&second.at===8&&typeof second.alive==='boolean'&&(!linked||second.journey===first.journey);
const cupKey=continued?'styles.cup.'+breakfastKey:'styles.cup.direct';
const previous=staged?saved(cupKey):null;
const third=previous?.version===1&&previous.at===8&&Array.isArray(previous.clues)&&
  (!linked||previous.journey===first.journey)&&previous.alive===(continued?second.alive:false)&&
  previous.parent===(continued?second.run??'original':undefined)?previous:null;
const greyKey=third?'styles.grey.'+cupKey:'styles.grey.direct';
const greyParent=third?(third.run??('first-'+String(third.parent))):undefined;
const interview=fifth?saved(greyKey):null;
const priorVisit=interview?.version===1&&interview.at===8&&interview.outcome==='return'&&
 (!linked||interview.journey===first.journey)&&interview.parent===greyParent&&interview.alive===(third?.alive??false)?interview:null;
const key=fifth?(priorVisit?'styles.discretion.'+greyKey:'styles.discretion.direct'):arrival?bookKey:cup?cupKey:fourth?greyKey:breakfastKey;
const chapter=fifth?'A Little Discretion':fourth?'The Little Grey Cells':arrival?'I Go to Styles':cup?'The Broken Cup':'Two Breakfasts';
const number=fifth?'V':fourth?'IV':arrival?'I':cup?'III':'II';
const suffix=standalone?'?standalone=1':'';
const fileState=s=>{
 if(arrival)s.journey=Date.now();
 else if(linked)s.journey=first.journey;
 if(breakfast||cup||fourth)s.run=Date.now();
 if(fifth&&priorVisit){
  s.parent=priorVisit.run??('legacy-'+String(greyParent));
  inherit(s,priorVisit,linked?first:null);
 }
 if(fourth&&third){
  s.parent=greyParent;
  inherit(s,third);
 }
 if(cup&&continued){
  s.parent=second.run??'original';
  s.alive=second.alive;
 }
 return s;
};

const html=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paras=x=>x.split('\n').filter(Boolean).map(p=>'<p>'+html(p)+'</p>').join('');
let available=false, pending=null;
let stored=true, state=fileState(fresh()),last=Date.now(),idle=last;
try{
 let prev=JSON.parse(localStorage.getItem(key));
 if(prev?.version===state.version&&(!linked||prev.journey===first.journey)&&(!(cup||staged)||(prev.parent===state.parent&&prev.alive===state.alive))&&Number.isInteger(prev.at)&&prev.at>=0&&prev.at<=8&&Array.isArray(prev.trail)&&(prev.trail.length===prev.at||fifth&&prev.at===8&&prev.outcome==='dismissed'||fourth&&prev.at===8&&['exile','custody'].includes(prev.outcome)))state=prev;
}catch{stored=false}
function save(){try{if(breakfast&&!state.run)state.run=Date.now();localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}}
function clock(){
 const now=Date.now();
 if(!document.hidden&&state.at<8&&now-idle<60000)state.ms+=Math.min(1000,Math.max(0,now-last));
 last=now;
}
for(const ev of ['keydown','pointerdown','scroll','input'])window.addEventListener(ev,()=>{idle=Date.now()},{passive:true});
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{last=idle=Date.now();save()});
setInterval(()=>{let t=nudge(state);clock();if(nudge(state)!==t)promptLead()},500);
for(let j=0;j<23;j++){
 const z=document.createElement('b');z.className='dust';z.style.cssText='left:'+Math.random()*96+'%;width:'+(2+Math.random()*2)+'px;aspect-ratio:1;animation-duration:'+(7+Math.random()*12)+'s;animation-delay:-'+Math.random()*12+'s;bottom:'+Math.random()*53+'%';$('dust').appendChild(z);
}
function promptLead(){
 const s=state,lv=nudge(s),cue=$('cue');cue.hidden=!lv;cue.dataset.level=lv;
 if(lv)cue.textContent=pulls[s.at][lv-1];
 [...$('moves').children].forEach((b,i)=>{
   // Never mark either consequential decision as the preferred one.
   b.classList.toggle('strong',lv>=2 && (lv===3||(!breakfast||[4,7].includes(s.at))||!i));
 });
}
// Prepare the next set while the reader finishes the current scene.
function warmSet(s){
 if(navigator.connection?.saveData||navigator.connection?.effectiveType?.includes('2g'))return;
 const files=cup&&s.at>=7?['window','poirot']:fourth&&s.at===1?['room']:[];
 for(const file of files){
  const href='/grey-cells/'+file+'.webp';
  if(document.head.querySelector('link[href="'+href+'"]'))continue;
  const hint=document.createElement('link');
  hint.rel='prefetch';hint.as='image';hint.fetchPriority='low';hint.href=href;
  document.head.append(hint);
 }
}
function render(scroll=false){
 const s=state,done=s.at===8;
 const [name,place,hour,img,which]=rooms[s.at];
 const picture=staged?stagePicture(s):cup?img:arrival?'arrival/'+img:'breakfast/'+(done&&!s.alive?7:img);
 if(cup)rooms[0][4]=s.alive?[0,3]:[0];
 if(arrival||cup)showCompany(s);
 if(staged)showStage(s);
 if(!staged)showLenses(s,picture);
 if(cup||fourth)warmSet(s);
 if($('set').dataset.src!==String(picture)){
  const room=document.createElement('div');room.className='room';room.style.backgroundImage='url(/'+picture+'.webp)';
  $('set').dataset.src=picture;$('set').appendChild(room);
  setTimeout(()=>{if(room.isConnected)while(room.previousElementSibling)room.previousElementSibling.remove()},700);
 }
 $('place').textContent=staged&&done&&['exile','custody','dismissed'].includes(s.outcome)?endTitle(s):place;
 document.querySelector('time').textContent=hour;
 document.querySelector('.colophon').hidden=!done;
 let out=$('passage');out.className=done?'end':s.aside?'incident':s.at>0?'cont':'';
 if(done)out.innerHTML='<h2>'+(staged?endTitle(s):arrival?'At the lodge gates':cup?'A voice from above':s.alive?'The second egg':'An empty place')+'</h2>'+paras(ending(s));
 else if(s.aside)out.innerHTML='<q>'+html(s.aside.action)+'</q>'+paras(s.aside.text)+'<details><summary>Reread the scene</summary>'+paras(reading(s))+'</details>';
 else out.innerHTML=paras(reading(s));
 if(cup)showReaction(s,out);
 if(breakfast&&linked&&s.at===0&&!s.aside){
  const bridge=document.createElement('p');
  bridge.className='bridge';
  bridge.textContent=first.clues?.includes('money')?'Three days later, I was still wondering how much John owed.':'Three days had passed since Evie left Styles.';
  out.prepend(bridge);
 }
 if(scroll&&!matchMedia('(prefers-reduced-motion: reduce)').matches)out.animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
 $('moves').replaceChildren();
 if(done&&!fifth&&(!fourth||s.outcome==='return')){
  const next=document.createElement('button');next.textContent=fourth?'Continue to A Little Discretion →':cup?'Continue to The Little Grey Cells →':arrival?'Continue to Two Breakfasts →':'Continue to The Broken Cup →';
  next.onclick=()=>{save();location.assign(fourth?'/discretion/'+suffix:cup?'/grey-cells/'+suffix:arrival?'/two-breakfasts/':'/broken-cup/'+suffix)};$('moves').appendChild(next);
 }
 options(s).forEach((label,i)=>{
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>done?(i?restart():journal()):play(i);
  $('moves').appendChild(b)
 });
 $('type').hidden=done;
 $('improv').hidden=done||!available;
 $('progress').innerHTML=done?'End of Chapter '+number:'<span aria-hidden="true">'+Array.from({length:8},(_,n)=>'<b class="'+(n<=s.at?'done':'')+'"></b>').join('')+'</span>Part '+(s.at+1)+' of 8';
 promptLead();if(done)$('moves').firstChild.classList.add('strong');
 if(scroll){window.scrollTo(0,0);if(document.activeElement===$('action'))$('action').blur()}
}
function cancelReply(){
 if(!pending)return;
 pending.abort();pending=null;
 $('passage').removeAttribute('aria-busy');
}
function play(input){
 cancelReply();
 const request=available&&$('improvise').checked&&typeof input==='string'&&input.length>=2
   &&Object.keys(intent(state,input)).length===0;
 clock();act(state,input);$('action').value='';save();render(true);
 if(request&&state.aside)improvise(state);
}
async function improvise(s){
 const entry=s.history[s.history.length-1], aside=s.aside;
 const controller=new AbortController();pending=controller;
 const timer=setTimeout(()=>controller.abort(),5100);
 const passage=$('passage');
 passage.setAttribute('aria-busy','true');
 const line=passage.querySelector('p');
 if(line)line.textContent='There was a short silence…';
 try{
  const response=await fetch('/api/aside',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({chapter:fifth?'discretion':fourth?'grey':arrival?'arrival':cup?'cup':'breakfast',scene:s.at,action:aside.action}),signal:controller.signal});
  if(response.status!==200)return;
  const data=await response.json();
  if(pending!==controller||s!==state||s.aside!==aside||controller.signal.aborted)return;
  if(typeof data.text==='string'&&data.text.trim()&&data.text.length<=300){
   aside.text=entry.text=data.text;entry.improvised=true;save();
  }
 }catch{}finally{
  clearTimeout(timer);
  if(pending===controller){
   pending=null;
   if(line)line.textContent=aside.text;
   passage.removeAttribute('aria-busy');
  }
 }
}
const preference='styles.breakfast.localOnly';
$('improvise').checked=true;
try{$('improvise').checked=localStorage.getItem(preference)!=='yes'}catch{}
$('improvise').onchange=()=>{
 try{localStorage.setItem(preference,$('improvise').checked?'no':'yes')}catch{}
 if(pending){cancelReply();render()}
};
fetch('/api/aside',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{
 available=data?.enabled===true;$('improv').hidden=!available||state.at>=8;
}).catch(()=>{});
$('type').onsubmit=e=>{e.preventDefault();const a=$('action').value.trim();if(a)play(a);else $('action').focus()};
function pop(title,body){
 $('modalTitle').textContent=title;$('body').innerHTML=body;
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;$('close').focus({preventScroll:true});
}
function hide(){$('modal').close();last=idle=Date.now()}
$('modal').onclose=()=>{last=idle=Date.now()};
$('modal').onclick=e=>{if(e.target===$('modal'))hide()};
$('close').onclick=hide;
function journal(){
 let records=state.history.slice();
 if(state.at<8)records.push({at:state.at,text:reading(state),main:true,action:''});
 else records.push({at:8,text:ending(state),main:true,action:''});
 let content='<p class="cap">Chapter '+number+' · '+chapter+'</p>';
 for(let i=0;i<=state.at;i++){
  let turn=records.find(o=>o.at===i&&o.main);if(!turn)continue;
  content+='<section class="entry"><h3>'+rooms[i][0]+'</h3>'+paras(turn.text);
  records.filter(o=>o.at===i&&!o.main).forEach(o=>{content+='<div class="small">'+(o.topic==='charge'?'An accusation I couldn’t support':o.topic==='hunch'?'A private suspicion':o.inspection?'I looked more closely.':o.improvised?'My interruption · Gemini':'My interruption')+'</div><q>'+html(o.action)+'</q>'+paras(o.text)});
  if(turn.action)content+='<p><i>'+html(turn.action)+'</i></p>';
  content+='</section>'
 }
 pop('My account',content+'<button class="primary" id="print">Print my account</button><button class="plain" id="back">Close</button>');
 $('print').onclick=()=>window.print();$('back').onclick=hide;
}
$('notes').onclick=()=>{
 const content=state.clues.slice().reverse().map(k=>'<div class="entry"><h3>'+evidence[k][0]+'</h3>'+paras(evidence[k][1])+'</div>').join('');
 pop('My notebook',(staged?caseNotes(state):!breakfast?castList():'')+(cup?privateNotes(state):'')+(content||(!breakfast?'':'<div class="prose"><p>I have yet to put pencil to paper.</p></div>'))+'<button class="primary" id="journal">Read my account</button><button class="plain" id="back">Back to Styles</button>');
 if(fourth)bindPapers();
 if(arrival||cup)document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>meet(Number(b.dataset.person),true));
 $('journal').onclick=journal;$('back').onclick=hide;
};
function restart(){
 pop('Begin again?','<div class="prose"><p>This will replace '+(arrival?'all five chapters of this playthrough and their notebooks':breakfast?'Chapters II to V of this playthrough and their notebooks':cup?'Chapters III and IV of this playthrough and their notebooks':'this chapter and its notebook')+' on this device.</p></div><button id="back" class="primary">Keep my account</button><button id="reset" class="plain">Start over</button>');
 $('back').onclick=hide;$('reset').onclick=()=>{cancelReply();state=fileState(fresh());$('action').value='';hide();save();render(true)};
}
$('menuBtn').onclick=()=>{
 const premise=fifth?'You are Captain Hastings. Alfred Inglethorp has just come home. Poirot is listening.':fourth?'You are Captain Hastings. An old friend has just asked to see the soles of your shoes.':cup?'You are Captain Hastings. Two sounds, a moment apart. What happened in Emily’s room before dawn?':arrival?'You are Captain Hastings, on leave from the Front. You’ve known the house since boyhood. How well do you know the people who live in it?':'You are Captain Hastings, a guest at Styles Court. Dorcas has counted seven letters. You have six.';
 const help=fifth?'Examine a detail, question a witness or consult Poirot privately. A bluff may draw a correction. Three accusations without evidence will end your visit.':fourth?'Touch Poirot and the objects around him. When he asks for your account, you can show him an entry from your notebook.':cup?'Touch a face to get acquainted or a magnifying glass to examine an object. A tick means you’ve looked closely. Try typing a suspicion in private before you risk an accusation.':arrival?'Touch a portrait to meet someone. Use a magnifying glass to look closer. A tick marks discoveries in your notebook.':'Touch a magnifying glass to examine something. A tick marks a closer look. You can return to any marked object in the scene.';
 const one='<a class="plain toChapter" href="/">Chapter I · I Go to Styles</a>';
 const two='<a class="plain toChapter" href="/two-breakfasts/'+suffix+'">Chapter II · Two Breakfasts</a>';
 const three='<a class="plain toChapter" href="/broken-cup/'+suffix+'">Chapter III · The Broken Cup</a>';
 const four='<a class="plain toChapter" href="/grey-cells/'+suffix+'">Chapter IV · The Little Grey Cells</a>';
 const navigation=fifth?one+two+three+four:fourth?one+two+three:arrival?two:cup?one+two:one+(state.at===8?three:'');
 pop(chapter,'<div class="cap">Chapter '+number+' · About five minutes</div><div class="prose"><p>'+premise+'</p><p>'+help+' Choose a line, or type an action of your own. Even bad manners may have their uses.</p></div><p class="small">An original variation on Agatha Christie’s <i>The Mysterious Affair at Styles</i>. The chapter uses written responses and recognises a range of typed actions. '+(available?'With improvisation on, unfamiliar typed actions and a short description of the scene go to Google Gemini. Untick the box to play locally. Keep personal details out of your commands. ':'')+(stored?'Your notebook is saved in this browser.':'This browser is blocking local saves.')+'</p><button class="primary" id="back">Return to Styles</button><button class="plain" id="journal">Read my account</button><button class="plain" id="restart">Begin again</button>'+navigation);
 $('back').onclick=hide;$('journal').onclick=journal;$('restart').onclick=restart
};
render();

