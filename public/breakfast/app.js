const $=id=>document.getElementById(id);
const fourth=document.body.dataset.chapter==='grey';
const fifth=document.body.dataset.chapter==='discretion';
const sixth=document.body.dataset.chapter==='identification';
const seventh=document.body.dataset.chapter==='five-minutes';
const eighth=document.body.dataset.chapter==='earshot';
const ninth=document.body.dataset.chapter==='extra-cup';
const tenth=document.body.dataset.chapter==='dorcas';
const epilogue=document.body.dataset.chapter==='epilogue';
const twelfth=document.body.dataset.chapter==='last-link';
const eleventh=document.body.dataset.chapter==='cards';
const staged=fourth||fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue;
const cup=document.body.dataset.chapter==='cup';
const arrival=!staged&&!cup&&typeof showCompany==='function';
const breakfast=!arrival&&!cup&&!staged;
const bookKey='styles.arrival.v1';
const standalone=new URLSearchParams(location.search).has('standalone');
function saved(id){try{return JSON.parse(localStorage.getItem(id))}catch{return null}}
const first=saved(bookKey);
const linked=!arrival&&first?.at===8&&!first.expelled&&!standalone;
const breakfastKey=linked?'styles.breakfast.linked':'styles.breakfast.v4';
const second=(cup||staged)?saved(breakfastKey):null;
const continued=second?.version===4&&second.at===8&&!second.expelled&&typeof second.alive==='boolean'&&(!linked||second.journey===first.journey);
const cupKey=continued?'styles.cup.'+breakfastKey:'styles.cup.direct';
const previous=staged?saved(cupKey):null;
const third=previous?.version===1&&previous.at===8&&!previous.expelled&&Array.isArray(previous.clues)&&
  (!linked||previous.journey===first.journey)&&previous.alive===(continued?second.alive:false)&&
  previous.parent===(continued?second.run??'original':undefined)?previous:null;
const greyKey=third?'styles.grey.'+cupKey:'styles.grey.direct';
const greyParent=third?(third.run??('first-'+String(third.parent))):undefined;
const interview=fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue?saved(greyKey):null;
const priorVisit=interview?.version===1&&interview.at===8&&interview.outcome==='return'&&
 (!linked||interview.journey===first.journey)&&interview.parent===greyParent&&interview.alive===(third?.alive??false)?interview:null;
const visitParent=priorVisit?(priorVisit.run??('legacy-'+String(greyParent))):undefined;
const visitKey=priorVisit?'styles.discretion.'+greyKey:'styles.discretion.direct';
const fifthSave=sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue?saved(visitKey):null;
const visit=fifthSave?.version===1&&fifthSave.at===8&&fifthSave.outcome==='complete'&&
 Array.isArray(fifthSave.clues)&&(!linked||fifthSave.journey===first.journey)&&
 fifthSave.parent===visitParent&&fifthSave.alive===(priorVisit?.alive??false)?fifthSave:null;
// Recover only charges actually recorded in this chain, including pre-VI saves.
// An old save can resume on a final warning, never a retroactive dismissal.
function localCharges(s){
 return s?.history?.filter(e=>e.topic==='charge').length??s?.charges??0;
}
const identificationKey=visit?'styles.identification.'+visitKey:'styles.identification.direct';
const identificationParent=visit?(visit.run??('legacy-V-'+String(visitParent))):undefined;
const vi=seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue?saved(identificationKey):null;
const inquiry=vi?.version===1&&vi.at===8&&vi.outcome==='complete'&&Array.isArray(vi.clues)&&
 ['delayed','urgent','imminent'].includes(vi.risk)&&(!linked||vi.journey===first.journey)&&
 vi.parent===identificationParent&&vi.alive===(visit?.alive??false)?vi:null;
const minutesKey=inquiry?'styles.minutes.'+identificationKey:'styles.minutes.direct';
const minutesParent=inquiry?(inquiry.run??('legacy-VI-'+String(identificationParent))):undefined;
const vii=eighth||ninth||tenth||eleventh||twelfth||epilogue?saved(minutesKey):null;
const minutes=vii?.version===1&&vii.at===8&&vii.outcome==='complete'&&Array.isArray(vii.clues)&&
 ['delay','question','arrest'].includes(vii.arrest)&&(!linked||vii.journey===first.journey)&&
 vii.parent===minutesParent&&vii.alive===(inquiry?.alive??false)?vii:null;
const earshotKey=minutes?'styles.earshot.'+minutesKey:'styles.earshot.direct';
const earshotParent=minutes?(minutes.run??('legacy-VII-'+String(minutesParent))):undefined;
const viii=ninth||tenth||eleventh||twelfth||epilogue?saved(earshotKey):null;
const earshot=viii?.version===1&&viii.at===8&&viii.outcome==='complete'&&Array.isArray(viii.clues)&&
 ['delay','question','arrest'].includes(viii.arrest)&&(!linked||viii.journey===first.journey)&&
 viii.parent===earshotParent&&viii.alive===(minutes?.alive??false)?viii:null;
const extraKey=earshot?'styles.extra.'+earshotKey:'styles.extra.direct';
const extraParent=earshot?(earshot.run??('legacy-VIII-'+String(earshotParent))):undefined;
const ix=tenth||eleventh||twelfth||epilogue?saved(extraKey):null;
const extra=ix?.version===1&&ix.at===8&&ix.outcome==='complete'&&Array.isArray(ix.clues)&&
 ['delay','question','arrest'].includes(ix.arrest)&&(!linked||ix.journey===first.journey)&&
 ix.parent===extraParent&&ix.alive===(earshot?.alive??false)?ix:null;
const dorcasKey=extra?'styles.dorcas.'+extraKey:'styles.dorcas.direct';
const dorcasParent=extra?(extra.run??('legacy-IX-'+String(extraParent))):undefined;
const xSave=eleventh||twelfth||epilogue?saved(dorcasKey):null;
const dorcas=xSave?.version===1&&xSave.at===8&&xSave.outcome==='complete'&&Array.isArray(xSave.clues)&&
 (!linked||xSave.journey===first.journey)&&xSave.parent===dorcasParent&&xSave.alive===(extra?.alive??false)?xSave:null;
const cardsKey=dorcas?'styles.cards.'+dorcasKey:'styles.cards.direct';
const xi=twelfth||epilogue?saved(cardsKey):null;
const cards=xi?.version===1&&xi.at===8&&xi.outcome==='complete'&&Array.isArray(xi.clues)&&
 (!linked||xi.journey===first.journey)&&xi.parent===(dorcas?(dorcas.run??('legacy-X-'+String(dorcasParent))):undefined)&&xi.alive===(dorcas?.alive??false)?xi:null;
const earlier=[linked&&first,continued&&second,third,priorVisit,visit,inquiry,minutes,earshot,extra,dorcas,cards];
const carried=Math.min(2,earlier.reduce((n,s)=>n+localCharges(s),0));
const linkKey=cards?'styles.link.'+cardsKey:'styles.link.direct';
const xii=epilogue?saved(linkKey):null;
const finale=xii?.version===1&&xii.at===8&&xii.outcome==='complete'&&Array.isArray(xii.clues)&&
 (!linked||xii.journey===first.journey)&&xii.parent===(cards?(cards.run??'legacy-XI'):undefined)&&xii.alive===(cards?.alive??false)?xii:null;
const key=epilogue?'styles.epilogue.'+(finale?linkKey:'direct'):twelfth?linkKey:eleventh?cardsKey:tenth?dorcasKey:ninth?extraKey:eighth?earshotKey:seventh?minutesKey:sixth?identificationKey:fifth?visitKey:arrival?bookKey:cup?cupKey:fourth?greyKey:breakfastKey;
const chapter=epilogue?'Poirot Explains':twelfth?'The Last Link':eleventh?'A House of Cards':tenth?'Ring for Dorcas':ninth?'The Extra Cup':eighth?'Within Earshot':seventh?'Five Minutes':sixth?'A Question of Identification':fifth?'A Little Discretion':fourth?'The Little Grey Cells':arrival?'I Go to Styles':cup?'The Broken Cup':'Two Breakfasts';
const number=epilogue?'XIII':twelfth?'XII':eleventh?'XI':tenth?'X':ninth?'IX':eighth?'VIII':seventh?'VII':sixth?'VI':fifth?'V':fourth?'IV':arrival?'I':cup?'III':'II';
const suffix=standalone?'?standalone=1':'';
const fileState=s=>{
 if(arrival)s.journey=Date.now();
 else if(linked)s.journey=first.journey;
 if(breakfast||cup||fourth||fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue)s.run=Date.now();
 if(epilogue&&finale){
  s.parent=finale.run??'legacy-XII';
  inherit(s,finale,earlier);
 }
 if(twelfth&&cards){
  s.parent=cards.run??'legacy-XI';inherit(s,cards,minutes,inquiry,third);
 }
 if(eleventh&&dorcas){
  s.parent=dorcas.run??('legacy-X-'+String(dorcasParent));
  inherit(s,dorcas,extra);
 }
 if(tenth&&extra){
  s.parent=extra.run??('legacy-IX-'+String(extraParent));
  inherit(s,extra,earshot,continued?second:null);
 }
 if(ninth&&earshot){
  s.parent=earshot.run??('legacy-VIII-'+String(earshotParent));
  inherit(s,earshot,minutes);
 }
 if(eighth&&minutes){
  s.parent=earshotParent;
  inherit(s,minutes,third);
 }
 if(seventh&&inquiry){
  s.parent=minutesParent;
  inherit(s,inquiry);
 }
 if(sixth&&visit){
  s.parent=identificationParent;
  inherit(s,visit,linked?first:null);
 }
 if(fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue)s.charges=carried;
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
 if(prev?.version===state.version&&(!linked||prev.journey===first.journey)&&(!(cup||staged)||(prev.parent===state.parent&&prev.alive===state.alive))&&Number.isInteger(prev.at)&&prev.at>=0&&prev.at<=8&&Array.isArray(prev.trail)&&(prev.trail.length===prev.at||prev.expelled&&prev.at===8||(fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue)&&prev.at===8&&prev.outcome==='dismissed'||fourth&&prev.at===8&&['exile','custody'].includes(prev.outcome)))state=prev;
}catch{stored=false}
function caseCount(s){
 return s.outcome==='dismissed'?3:Math.min(2,carried+localCharges(s));
}
if(fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue)state.charges=caseCount(state);
function save(){try{if((breakfast||fifth||sixth)&&!state.run)state.run=Date.now();localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}}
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
function currentView(){return (epilogue&&visitXIII)||state}
function promptLead(){
 const s=currentView(),cue=$('cue');
 if(!staged&&s.reply){
  cue.hidden=true;
  $('moves').firstElementChild.classList.add('strong');
  return;
 }
 const lv=nudge(s);cue.hidden=!lv;cue.dataset.level=lv;
 if(lv)cue.textContent=epilogue?promptXIII(s):twelfth?promptXII(s,lv):eleventh?promptXI(s,lv):tenth?promptX(s,lv):ninth?promptIX(s,lv):eighth?promptVIII(s,lv):seventh?promptVII(s,lv):(sixth&&s.reply?departures[s.at].cues:pulls[s.at])[lv-1];
 [...$('moves').children].forEach((b,i)=>{
   // Never mark either consequential decision as the preferred one.
   b.classList.toggle('strong',lv>=2 && !epilogue && (sixth&&s.reply?!i:lv===3||!breakfast||[4,7].includes(s.at)||!i));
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
function localScene(s){
 return epilogue?garden(s):twelfth?privateXII(s):eleventh&&(s.at===2||s.at===7||s.removed||witness(s));
}
function render(scroll=false){
 const s=currentView(),done=s.at===8;
 const [name,place,hour]=rooms[s.at];
 const picture=staged?(s.expelled?'arrival/01':stagePicture(s)):openingPicture(s);
 if(cup)rooms[0][4]=s.alive?[0,3]:[0];
 if(cup)showCompany(s);
 if(staged)showStage(s);
 if(!staged)showLenses(s,picture);
 if(cup||fourth)warmSet(s);
 if($('set').dataset.src!==String(picture)){
  const room=document.createElement('div');room.className='room';room.style.backgroundImage='url(/'+picture+'.webp)';
  $('set').dataset.src=picture;$('set').appendChild(room);
  setTimeout(()=>{if(room.isConnected)while(room.previousElementSibling)room.previousElementSibling.remove()},700);
 }
 $('place').textContent=staged&&done&&['exile','custody','dismissed'].includes(s.outcome)?endTitle(s):twelfth?locationXII(s):eleventh?locationXI(s):tenth?locationX(s):ninth?locationIX(s):place;
 document.querySelector('time').textContent=ninth?hourIX(s):eighth?hourVIII(s):seventh?hourVII(s):hour;
 document.querySelector('.colophon').hidden=!done;
 let out=$('passage');out.className=done?'end':s.aside?'incident':s.at>0?'cont':'';
 if(s.expelled){
  $('place').textContent='The end of my visit';
  out.innerHTML='<h2>The next train</h2>'+paras(sentAway);
 }else if(done)out.innerHTML='<h2>'+(staged?endTitle(s):arrival?'At the lodge gates':cup?'A voice from above':s.alive?'The second egg':'An empty place')+'</h2>'+paras(ending(s));
 else if(s.aside)out.innerHTML='<q>'+html(s.aside.action)+'</q>'+paras(s.aside.text)+'<details><summary>Reread the scene</summary>'+paras(reading(s))+'</details>';
 else if(!staged&&s.reply){
  out.className='cont';
  const last=s.history.find(o=>o.main&&o.at===s.at);
  out.innerHTML='<q style="quotes:none">'+html(s.reply.action)+'</q>'+paras(s.reply.text)+
   '<details><summary>Reread the scene</summary>'+paras(last.text)+'</details>';
 }else out.innerHTML=paras(reading(s));
 if(cup)showReaction(s,out);
 if(!epilogue&&!s.reply&&s.at===0&&!s.aside&&carried===2){
  const warning=document.createElement('p');
  warning.className='bridge';
  warning.textContent=twelfth?'“Two accusations already, Hastings. A third without proof and you must leave. On paper you may suspect anybody you please.”':'I had made two charges without evidence. A third would put me on the next train.';
  out.appendChild(warning);
 }
 if(breakfast&&linked&&!s.reply&&s.at===0&&!s.aside){
  const bridge=document.createElement('p');
  bridge.className='bridge';
  bridge.textContent=first.clues?.includes('money')?'Three days later, I was still wondering how much John owed.':'Three days had passed since Evie left Styles.';
  out.prepend(bridge);
 }
 if(scroll&&!matchMedia('(prefers-reduced-motion: reduce)').matches)out.animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
 $('moves').replaceChildren();
 if(done&&!s.expelled&&!epilogue&&(!twelfth||s.outcome==='complete')&&(!eleventh||s.outcome==='complete')&&(!tenth||s.outcome==='complete')&&(!ninth||s.outcome==='complete')&&(!eighth||s.outcome==='complete')&&(!seventh||s.outcome==='complete')&&(!sixth||s.outcome==='complete')&&(!fifth||s.outcome==='complete')&&(!fourth||s.outcome==='return')){
  const next=document.createElement('button');next.textContent=twelfth?'Continue to Poirot Explains →':eleventh?'Continue to The Last Link →':tenth?'Continue to A House of Cards →':ninth?'Continue to Ring for Dorcas →':eighth?'Continue to The Extra Cup →':seventh?'Continue to Within Earshot →':sixth?'Continue to Five Minutes →':fifth?'Continue to A Question of Identification →':fourth?'Continue to A Little Discretion →':cup?'Continue to The Little Grey Cells →':arrival?'Continue to Two Breakfasts →':'Continue to The Broken Cup →';
  next.onclick=()=>{save();location.assign(twelfth?'/epilogue/'+suffix:eleventh?'/last-link/'+suffix:tenth?'/cards/'+suffix:ninth?'/dorcas/'+suffix:eighth?'/extra-cup/'+suffix:seventh?'/earshot/'+suffix:sixth?'/five-minutes/'+suffix:fifth?'/identification/'+suffix:fourth?'/discretion/'+suffix:cup?'/grey-cells/'+suffix:arrival?'/two-breakfasts/':'/broken-cup/'+suffix)};$('moves').appendChild(next);
 }
 const awaiting=!staged&&s.reply;
 const moves=awaiting?[departures[s.at]]:options(s);
 moves.forEach((label,i)=>{
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>epilogue?chooseXIII(s,i):done?(i?restart():journal()):twelfth?chooseXII(s,i):play(i);
  $('moves').appendChild(b)
 });
 $('type').hidden=done;
 if(!staged)$('action').placeholder=awaiting?'Ask a follow-up…':'Try your own action…';
 $('improv').hidden=done||!available||localScene(s);
 $('progress').innerHTML=done?'End of Chapter '+number:'<span aria-hidden="true">'+Array.from({length:8},(_,n)=>'<b class="'+(n<=s.at?'done':'')+'"></b>').join('')+'</span>Part '+(s.at+1)+' of 8';
 if(epilogue)afterXIII(s);
 promptLead();if(done)$('moves').firstChild.classList.add('strong');
 window.stylesTrial?.screen(s,scroll);
 if(scroll){window.scrollTo(0,0);if(document.activeElement===$('action'))$('action').blur()}
}
function cancelReply(){
 if(!pending)return;
 window.stylesTrial?.answer(pending.trial,'interrupted');pending.abort();pending=null;
 $('passage').removeAttribute('aria-busy');
}
const sentAway='John rang for the motor.\n“You have accused people three times, Hastings, and proved nothing. There is a train in twenty minutes.”\nI had never before been packed for with such dispatch.';
function earlyAccusation(raw){
 const q=raw.toLowerCase().replace(/’/g,"'").trim();
 if(/\?$|^(?:i )?(?:ask|who|why|is|did|what|could|would|was|how|do)\b|\b(?:privately|in my notebook|suspect|theory|think|wonder|might|could|perhaps|maybe|never|not|don't|didn't|won't|refuse|apologise|withdraw|retract)\b/.test(q))return false;
 if(/\b(was|been|being|is|got|be)\s+(murdered|poisoned|killed)\b/.test(q)&&!/\b(accuse|blame|denounce|arrest|by)\b/.test(q))return false;
 const person=/\b(alfred|inglethorp|emily|john|mary|cavendish|lawrence|dorcas|raikes|cynthia|evie|evelyn|howard|wilkins|bauerstein|you|he|she|him|her|them|maid|husband|wife|doctor|butler|poirot|mace)\b/.test(q);
 return person&&/\b(accuse|arrest|denounce|blame|guilty|did it|killer|culprit|murderer|poisoner|murdered|killed|poisoned)\b/.test(q);
}
function takeTurn(s,input){
 if(s.at>=8)return false;
 const raw=typeof input==='string'?input.trim().slice(0,240):'';
 const data=raw?intent(s,raw):{};
 const count=caseCount(s);
 const charge=data.topic==='charge'||((arrival||breakfast)&&raw&&earlyAccusation(raw));
 if(charge&&/\b(privately|in my notebook|to myself|my private (?:theory|suspicion))\b/i.test(raw)){
  s.aside={at:s.at,topic:'hunch',action:raw,text:'I wrote the name where nobody else could see it, with a question mark beside it.'};
  s.history.push({...s.aside});s.asides++;s.total++;
  return false;
 }
 if(!charge){act(s,input);return !!raw&&Object.keys(data).length===0}
 // V–XI use the running total in their own dialogue and endings.
 if(fifth||sixth||seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue){act(s,input);return false}
 if(count===2){
  if(!s.reply)s.history.push({at:s.at,main:true,text:reading(s),action:''});
  s.history.push({at:s.at,action:raw,topic:'charge',text:'I had no evidence to offer.'});
  if(s.reply)delete s.reply;
  s.outcome='dismissed';s.expelled=true;s.at=8;s.aside=null;
  return false;
 }
 if(cup||fourth)act(s,input);
 else{
  s.aside={at:s.at,topic:'charge',action:raw,text:'“Indeed, Hastings? And what is your evidence?” I had expected to be asked almost anything else.'};
  s.history.push({...s.aside});s.asides++;s.total++;
 }
 if(count===1&&s.aside){
  s.aside.text+='\n“That makes two accusations without evidence, Hastings. A third and you leave Styles on the next train.”';
  s.history[s.history.length-1].text=s.aside.text;
 }
 return false;
}
function play(input,trial){
 const view=currentView();
 if(epilogue&&interceptXIII(view,input))return window.stylesTrial?.answer(trial,'dialog');
 if(twelfth&&interceptXII(state,input))return window.stylesTrial?.answer(trial,'dialog');
 cancelReply();
 clock();
 const request=(staged?takeTurn(view,input):openingTurn(view,input))&&!localScene(view)&&!(seventh&&state.at===7)&&available&&$('improvise').checked&&input.length>=2;
 $('action').value='';save();render(true);
 if(request&&view.aside)improvise(view,trial);
 else window.stylesTrial?.answer(trial,'local');
}
async function improvise(s,trial){
 const entry=s.history[s.history.length-1], aside=s.aside;
 const controller=new AbortController();pending=controller;controller.trial=trial;
 const timer=setTimeout(()=>controller.abort(),5100);
 const passage=$('passage');
 passage.setAttribute('aria-busy','true');
 const line=passage.querySelector('p');
 if(line)line.textContent='There was a short silence…';
 try{
  const response=await fetch('/api/aside',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify(epilogue?questionXIII(s,aside.action):{chapter:twelfth?'last-link':eleventh?'cards':tenth?'dorcas':ninth?'extra-cup':eighth?'earshot':seventh?'minutes':sixth?'identification':fifth?'discretion':fourth?'grey':arrival?'arrival':cup?'cup':'breakfast',scene:ninth?voiceIX(s):eighth?voiceVIII(s):seventh?voiceVII(s):s.at,action:aside.action}),signal:controller.signal});
  if(response.status!==200)return;
  const data=await response.json();
  if(pending!==controller||s!==currentView()||s.aside!==aside||controller.signal.aborted)return;
  if(typeof data.text==='string'&&data.text.trim()&&data.text.length<=(epilogue?640:300)){
   aside.text=entry.text=data.text;entry.improvised=true;save();
  }
 }catch{}finally{
  clearTimeout(timer);
  if(pending===controller){
   pending=null;
   if(line)line.textContent=aside.text;
   if(epilogue)afterXIII(s);
   passage.removeAttribute('aria-busy');
   window.stylesTrial?.answer(trial,entry.improvised?'Gemini':'fallback');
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
 available=data?.enabled===true;$('improv').hidden=!available||currentView().at>=8||localScene(currentView());
}).catch(()=>{});
$('type').onsubmit=e=>{e.preventDefault();const a=$('action').value.trim();if(a)play(a,window.stylesTrial?.typed(a));else $('action').focus()};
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
 if(epilogue){
  if(state.at<8)records.push({at:state.at,text:reading(state),main:true,action:''});
  else records.push({at:8,text:ending(state),main:true,action:''});
  const lines=records.map(o=>'<section class="entry">'+(o.main||o.dialogue?paras(o.text)+(o.action?'<p><i>'+html(o.action)+'</i></p>':''):'<p><i>'+html(o.action)+'</i></p>'+paras(o.text))+'</section>').join('');
  pop('Our conversation',(state.at>=3&&!visitXIII?'<button class="primary" id="again13">Back to Poirot</button>':'')+lines+'<button class="plain" id="back">Close</button>');$('back').onclick=hide;
  if($('again13'))$('again13').onclick=()=>speakXIII(state);
  return;
 }
 if(state.at<8&&!state.reply&&!((seventh||eighth||ninth||tenth||eleventh||twelfth||epilogue)&&state.waiting))records.push({at:state.at,text:reading(state),main:true,action:''});
 else if(state.at===8)records.push({at:8,text:state.expelled?sentAway:ending(state),main:true,action:''});
 let content='<p class="cap">Chapter '+number+' · '+chapter+'</p>';
 for(let i=0;i<=state.at;i++){
  let turn=records.find(o=>o.at===i&&o.main);if(!turn)continue;
  content+='<section class="entry"><h3>'+rooms[i][0]+'</h3>'+paras(turn.text);
  records.filter(o=>o.at===i&&!o.main).forEach(o=>{
   if(o.dialogue){content+='<p><i>'+html(o.action)+'</i></p>'+paras(o.text);return}
   content+='<div class="small">'+(o.topic==='charge'?'An accusation I couldn’t support':o.topic==='hunch'?'A private suspicion':o.inspection?'I looked more closely.':o.improvised?'My interruption · Gemini':'My interruption')+'</div><q>'+html(o.action)+'</q>'+paras(o.text)});
  if(turn.action)content+='<p><i>'+html(turn.action)+'</i></p>';
  content+='</section>'
 }
 pop('My account',content+'<button class="primary" id="print">Print my account</button><button class="plain" id="back">Close</button>');
 $('print').onclick=()=>window.print();$('back').onclick=hide;
}
$('notes').onclick=()=>{
 const content=state.clues.slice().reverse().map(k=>'<div class="entry"><h3>'+evidence[k][0]+'</h3>'+paras(evidence[k][1])+'</div>').join('');
 const count=caseCount(state);
 const warning=count&&!fifth?'<section class="entry"><h3>Unsupported accusations · '+count+' of 3</h3><p>'+(count===3?'I was sent away.':'A third will cost me my place at Styles.')+'</p></section>':'';
 pop('My notebook',warning+(staged?caseNotes(state):!breakfast?castList():'')+(cup?privateNotes(state):'')+(content||(!breakfast?'':'<div class="prose"><p>I have yet to put pencil to paper.</p></div>'))+'<button class="primary" id="journal">Read my account</button>'+(epilogue&&state.at>=6?'<button class="plain" id="myBook">Open my manuscript</button>':'')+'<button class="plain" id="back">Back to Styles</button>');
 if(epilogue&&state.at>=6)$('myBook').onclick=()=>openBook(state);
 if(fourth)bindPapers();
 if(arrival||cup)document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>meet(Number(b.dataset.person),true));
 $('journal').onclick=journal;$('back').onclick=hide;
};
function restart(){
 pop('Begin again?','<div class="prose"><p>This will replace '+(arrival?'all thirteen chapters of this playthrough and their notebooks':breakfast?'Chapters II to XIII of this playthrough and their notebooks':epilogue?'the epilogue and its notebook. Filed manuscripts are kept separately':'this chapter and all that follow it in this playthrough')+' on this device.</p></div><button id="back" class="primary">Keep my account</button><button id="reset" class="plain">Start over</button>');
 $('back').onclick=hide;$('reset').onclick=()=>{cancelReply();if(epilogue&&visitXIII)leaveXIII();state=fileState(fresh());$('action').value='';hide();save();render(true)};
}
$('menuBtn').onclick=()=>{
 const premise=epilogue?'John is home. Poirot is correcting your manuscript. You may ask him anything.':twelfth?'You are Captain Hastings. John is on trial. Poirot has been missing since last night.':eleventh?'You are Captain Hastings. Two months have passed since John’s arrest. Mary has engaged Sir Ernest Heavywether for the defence.':tenth?'You are Captain Hastings. Dr Bauerstein has been arrested. You are about to learn what for.':ninth?'You are Captain Hastings. Dr Bauerstein paid an unexpected visit to Styles last night. Poirot has a message for Lawrence.':eighth?'You are Captain Hastings. You have just failed to hear a table fall. Someone at Styles has better ears.':seventh?premiseVII(state):sixth?'You are Captain Hastings. Two honest people have seen Alfred Inglethorp in different places at the same time.':fifth?'You are Captain Hastings. Alfred Inglethorp has just come home. Poirot is listening.':fourth?'You are Captain Hastings. An old friend has just asked to see the soles of your shoes.':cup?'You are Captain Hastings. Two sounds, a moment apart. What happened in Emily’s room before dawn?':arrival?'You are Captain Hastings, on leave from the Front. You’ve known the house since boyhood. How well do you know the people who live in it?':'You are Captain Hastings, a guest at Styles Court. Dorcas has counted seven letters. You have six.';
 const help=epilogue?'Speak freely in private. Questions never move you on. The manuscript will be available when you return from the garden.':twelfth?'Mark your private deductions before the gathering. Touch the people and objects, or type a question. Private guesses are safe.':eleventh?'Look around the court, examine Japp’s photograph and pass a note to the defence. At Kensington you can save a private theory on this device.':tenth?'Tap a face or a lens to look closer. Try the bells in the servants’ hall. The sound switch there remembers your preference.':ninth?'The house beside Notebook now opens on two floors. Choose a room to look around. A question lets you stay with a witness. Choose a departure when you are ready to go.':eighth?'Tap the house beside Notebook to compare the rooms and the accounts of those who slept in them. Touch a face or a magnifying glass to look closer. Taking a look never costs a turn.':seventh?'Look along the table and touch a face or a magnifying glass. Looking and reading cost you nothing. Keeping the inspector waiting with interruptions may try his patience.':sixth?'Question the witnesses. Examine the scene or consult Poirot in private.':fifth?'Examine a detail, question a witness or consult Poirot privately. A bluff may draw a correction.':fourth?'Touch Poirot and the objects around him. When he asks for your account, you can show him an entry from your notebook.':cup?'Touch a face to get acquainted or a magnifying glass to examine an object. A tick means you’ve looked closely. Try typing a suspicion in private before you risk an accusation.':arrival?'Touch a portrait to meet someone. Use a magnifying glass to look closer. A tick marks discoveries in your notebook.':'Touch a face or name to meet someone. Use a magnifying glass to examine an object. A tick marks a closer look. You can return to any marked object in the scene.';
 const one='<a class="plain toChapter" href="/">Chapter I · I Go to Styles</a>';
 const two='<a class="plain toChapter" href="/two-breakfasts/'+suffix+'">Chapter II · Two Breakfasts</a>';
 const three='<a class="plain toChapter" href="/broken-cup/'+suffix+'">Chapter III · The Broken Cup</a>';
 const four='<a class="plain toChapter" href="/grey-cells/'+suffix+'">Chapter IV · The Little Grey Cells</a>';
 const five='<a class="plain toChapter" href="/discretion/'+suffix+'">Chapter V · A Little Discretion</a>';
 const six='<a class="plain toChapter" href="/identification/'+suffix+'">Chapter VI · A Question of Identification</a>';
 const seven='<a class="plain toChapter" href="/five-minutes/'+suffix+'">Chapter VII · Five Minutes</a>';
 const eight='<a class="plain toChapter" href="/earshot/'+suffix+'">Chapter VIII · Within Earshot</a>';
 const nine='<a class="plain toChapter" href="/extra-cup/'+suffix+'">Chapter IX · The Extra Cup</a>';
 const ten='<a class="plain toChapter" href="/dorcas/'+suffix+'">Chapter X · Ring for Dorcas</a>';
 const eleven='<a class="plain toChapter" href="/cards/'+suffix+'">Chapter XI · A House of Cards</a>';
 const shelf=saved('styles.volumes.v1');
 const books=Array.isArray(shelf)&&shelf.length?'<a class="plain toChapter" href="/epilogue/casebook.html">My manuscripts</a>':'';
 const navigation=epilogue?one+two+three+four+five+six+seven+eight+nine+ten+eleven+'<a class="plain toChapter" href="/last-link/'+suffix+'">Chapter XII · The Last Link</a>':twelfth?one+two+three+four+five+six+seven+eight+nine+ten+eleven:eleventh?one+two+three+four+five+six+seven+eight+nine+ten:tenth?one+two+three+four+five+six+seven+eight+nine:ninth?one+two+three+four+five+six+seven+eight:eighth?one+two+three+four+five+six+seven:seventh?one+two+three+four+five+six:sixth?one+two+three+four+five:fifth?one+two+three+four:fourth?one+two+three:arrival?two:cup?one+two:one+(state.at===8&&!state.expelled?three:'');
 pop(chapter,'<div class="cap">Chapter '+number+' · About '+(twelfth?'seven':'five')+' minutes</div><div class="prose"><p>'+premise+'</p><p>'+help+(epilogue?'':' Choose a line, or type an action of your own. A third unsupported accusation across the whole investigation ends your visit. Private suspicions are safe.')+'</p></div><p class="small">An original variation on Agatha Christie’s <i>The Mysterious Affair at Styles</i>. The chapter uses written responses and recognises a range of typed actions. '+(available?'With improvisation on, unfamiliar typed actions and a short description of the scene go to Google Gemini. Untick the box to play locally. Keep personal details out of your commands. ':'')+(stored?'Your notebook is saved in this browser.':'This browser is blocking local saves.')+'</p><button class="primary" id="back">Return to Styles</button><button class="plain" id="journal">Read my account</button><button class="plain" id="restart">Begin again</button>'+books+navigation);
 $('back').onclick=hide;$('journal').onclick=journal;$('restart').onclick=restart
};
if(epilogue)enterXIII(state);
if(!staged)restoreOpening(state);
render();

