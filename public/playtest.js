// Optional instrumentation. Nothing in the game depends on a network acknowledgement.
(()=>{
 const by=id=>document.getElementById(id), ls=localStorage, uid=()=>crypto.randomUUID();
 const chapter=['arrival','breakfast','cup','grey','discretion','identification','five-minutes','earshot','extra-cup','dorcas','cards','last-link','epilogue'].indexOf(document.body.dataset.chapter)+1;
 const off='styles.research.off', params=new URLSearchParams(location.search);
 if(params.get('playtest')==='exclude'){
  ls.setItem(off,'owner');params.delete('playtest');
  history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
 }
 const safe=fn=>(...args)=>{try{return fn(...args)}catch{return undefined}};
 const personNames=[
  ['John Cavendish','john'],['Mary Cavendish','mary'],['Lawrence Cavendish','lawrence'],
  ['Evelyn Howard','evelyn|evie|howard'],['Emily Inglethorp','emily|mrs inglet[h]?orp'],
  ['Alfred Inglethorp','alfred|mr inglethorp'],['Cynthia Murdoch','cynthia|murdoch'],
  ['Hercule Poirot','poirot|hercule'],['Dorcas','dorcas'],['Inspector Japp','japp'],
  ['Dr Bauerstein','bauerstein'],['Dr Wilkins','wilkins'],['Mrs Raikes','raikes'],
  ['Albert Mace','mace'],['The sisters','the sisters|bessie|nell|flo'],['Mr Pritchard','pritchard'],
  ['Mrs Pike','pike'],['Sir Ernest','heavywether|sir ernest'],['The judge','judge|his lordship'],
  ['Mr Philips','philips'],['Mr Wells','wells'],['Annie','annie']
 ].map(([name,s])=>[name,new RegExp('\\b(?:'+s+')\\b','i')]);
 function identify(text){
  let first=Infinity,who='';text=text.replace(/\b(Mrs?|Dr)\./gi,'$1');
  for(const [name,re] of personNames){const i=text.search(re);if(i>=0&&i<first){who=name;first=i}}
  return who;
 }
 const label=b=>(b.getAttribute('aria-label')||b.textContent||'').trim().replace(/^(Inspect|Examine|Revisit|Meet)\s+/i,'').replace(/\s*›$/,'');
 const charSelector='.player,.portrait,#actor,#john,#who,#table .face,#labels .tag,#labels .face';
 const clueSelector='[data-find],#objects button,[data-inspect]:not(.face),#labels .lens,#study,#closer';
 function target(text){
  const direct=text.match(/^(?:(?:please |i )?(?:ask|question|tell|approach|press|speak to|talk to|turn to|confront|interview|say to|whisper to|address)\s+)?((?:(?:miss|mr|mrs|dr|inspector|sir)\.?\s+)?[\w’'-]+)/i);
  const explicit=direct&&identify(direct[1].replaceAll('.',''));
  if(!/\?|^(?:ask|question|interview|press|talk to|speak to|inquire|why|what|how|when|where|who|did|does|can|could|would|is|are|was|were)\b/i.test(text))return ['Other action','action'];
  if(explicit)return [explicit,'addressed'];
  const names=new Set([...document.querySelectorAll('#scene '+charSelector.split(',').join(',#scene '))].filter(b=>b.getClientRects().length).map(b=>identify(label(b))).filter(Boolean));
  return names.size===1?[[...names][0],'inferred']:['Unassigned','unclear'];
 }
 const form=by('type'),improv=by('improv');
 const opts=document.createElement('div');opts.className='trialOptions';
 improv.before(opts);opts.append(improv);
 const flag=document.createElement('button');flag.id='feltOff';flag.type='button';
 flag.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 17q4-5 8 0M7 9h3m4 0h3"/></svg> Something felt off';
 flag.setAttribute('aria-pressed','false');opts.append(flag);
 const notice=document.createElement('div');notice.id='trialInfo';form.before(notice);
 function display(){
  const mode=ls.getItem(off);
  flag.hidden=!!mode;
  notice.replaceChildren(document.createTextNode(mode?(mode==='owner'?'Tester analytics excluded on this browser. ':'Playtest tracking off. '):'Playtest · We record play, submitted actions and replies. Omit personal details. '));
  const info=document.createElement('button');info.type='button';info.textContent='Privacy';notice.append(info);
  info.onclick=()=>{
   pop('Playtest privacy','<div class="prose"><p>A random browser ID links visits. The game records screens, choices, clues, feedback and submitted actions with their replies. Neither names nor IP addresses are used as player IDs. Please leave personal details out of your writing.</p><p>The tester dashboard can review the last 90 days. Session analysis may send event patterns and Gemini-enabled exchanges to Google. Private deduction text is excluded from this log. The Gemini controls for gameplay are separate.</p><p>Turning tracking off stops new events on this browser. It does not erase earlier events or your saved game.</p></div><button id="toggleTrial" class="primary">'+(mode?'Enable playtest tracking':'Turn off playtest tracking')+'</button><button id="back" class="plain">Back to the scene</button>');
   by('back').onclick=hide;by('toggleTrial').onclick=()=>{
    if(mode)ls.removeItem(off);else ls.setItem(off,'off');
    queue=[];hide();display();if(mode)screen(currentView(),true);
   };
  };
 }
 let player,session,ctx,queue=[],timer,lastTime=0,observed=new Set(),shown=new Set(),lastInput=Date.now(),lastPulse=0;
 function identity(){
  player=ls.getItem('styles.pid')||uid();ls.setItem('styles.pid',player);
  let t=Date.now(),sid=ls.getItem('styles.sid');
  if(!sid||t-Number(ls.getItem('styles.seen'))>=1800000){sid=uid();ls.setItem('styles.sid',sid)}
  ls.setItem('styles.seen',String(t));return sid;
 }
 function add(kind,data={},at=ctx){
  if(!at||ls.getItem(off)||navigator.webdriver)return;
  const t=Date.now();
  if(!session||t-Number(ls.getItem('styles.seen'))>=1800000||ls.getItem('styles.sid')!==session){
   const old=session;session=identity();
   if(old&&kind!=='screen'){add('screen',{source:'return'},ctx);observed.clear();scan()}
  }else ls.setItem('styles.seen',String(t));
  lastTime=Math.max(lastTime+1,t);
  const {part,...base}=at;
  queue.push({id:uid(),player,session_id:session,happened:new Date(lastTime).toISOString(),chapter,part,kind,detail:{...base,...data}});
  if(queue.length>120)queue.shift();
  if(!timer)timer=setTimeout(flush,550);
 }
 function flush(){
  clearTimeout(timer);timer=0;
  if(ls.getItem(off)){queue=[];return}
  const batch=queue.splice(0,16);
  if(!batch.length)return;
  fetch('/api/playtest',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
   body:JSON.stringify({action:'collect',events:batch})}).then(r=>{if(!r.ok&&r.status!==400)throw Error()}).catch(()=>{
   if(!ls.getItem(off)&&queue.length<100){queue.unshift(...batch);if(!timer)timer=setTimeout(flush,10000)}
  });
  if(queue.length)timer=setTimeout(flush,200);
 }
 function clue(b){return b?.matches(clueSelector)&&!b.matches('.face')?label(b).replace(/\s*→$/,'').slice(0,90):''}
 function expose(name){
  if(!ctx||!name||observed.has(name))return;
  observed.add(name);add('screen',{source:'exposure',clues:[name]});
 }
 const eye=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting&&e.target.isConnected&&!document.hidden)expose(clue(e.target))
 },{threshold:0.15});
 function scan(){
  eye.disconnect();
  document.querySelectorAll(clueSelector).forEach(b=>{if(clue(b)&&b.getClientRects().length)eye.observe(b)});
 }
 function screen(s,force=false){
  if(ls.getItem(off))return;
  const part=Math.min(9,s.at+1),place=by('place').textContent;
  const step=s.at===8?'Ending':s.aside?'Custom reply':s.reply?'Reply':s.waiting?'Follow-up '+(typeof s.waiting==='string'?s.waiting:''): 'Scene';
  if(force||!ctx||ctx.part!==part||ctx.step!==step||ctx.place!==place){
   ctx={part,place,step,screen:uid(),device:innerWidth<=900?'Mobile layout':'Desktop layout'};
   flag.title='Flag this moment';flag.setAttribute('aria-pressed','false');observed.clear();
   add('screen',{complete:part===9&&!s.expelled&&!['dismissed','exile','custody'].includes(s.outcome),outcome:s.outcome||'',prevented:part===9&&!!s.alive});
   if(chapter===12&&s.sheet&&!shown.has('sheet')){
    shown.add('sheet');const g=s.sheet;
    add('deduction',{pair:[g.lead,g.ally].sort().join('/')==='Alfred/Evelyn',method:g.method==='Tonic',night:g.night==='Monday'});
   }
   if(chapter===12&&part===9)add('deduction',{trap:!!s.solvedTrap,partner:!!s.partner});
  }
  scan();
 }
 const renderHook=safe(screen);
 function typed(text){
  if(!ctx||ls.getItem(off))return;
  const [person,source]=target(text),turn=uid(),share=!improv.hidden&&by('improvise').checked;
  add('typed',{turn,text,person,source,share});
  return {turn,share,person};
 }
 function answer(ref,source){
  if(!ref||ls.getItem(off))return;
  const panel=source==='interrupted'?'':by('modal').open?by('modalTitle').innerText:[...by('passage').children].filter(n=>!['Q','DETAILS'].includes(n.tagName)).map(n=>n.innerText).join('\n');
  add('answer',{...ref,source,text:panel});
 }
 flag.onclick=safe(()=>{
  const active=flag.getAttribute('aria-pressed')!=='true';
  flag.setAttribute('aria-pressed',String(active));add('flag',{active});
  flag.title=active?'Remove feedback':'Flag this moment';
 });
 document.addEventListener('click',safe(e=>{
  if(ls.getItem(off))return;
  const b=e.target.closest('button,#labels .face');if(!b)return;
  if(b.id==='reset')add('replay');
  else if(b.id==='notes'||b.id==='house')add(b.id==='notes'?'notebook':'house');
  else if(b.closest('#moves'))add('choice',{label:label(b)});
  else if(clue(b)){const name=clue(b);expose(name);add('clue',{name})}
  else if(b.closest('#scene')&&b.matches(charSelector)){
   const person=identify(b.innerText||b.getAttribute('data-person')||'')||identify(label(b))||(b.id==='john'?'John Cavendish':'');
   if(person)add(b.matches('#who,.tag')||e.target.closest('.signature,#table .face span')?'plate':'portrait',{person});
  }
 }),true);
 new MutationObserver(safe(()=>{if(by('modal').open){for(const b of document.querySelectorAll('#study,#closer')){eye.unobserve(b);if(b.getClientRects().length)eye.observe(b)}}})).observe(by('body'),{childList:true,subtree:true});
 for(const event of ['click','keydown','scroll','pointerdown'])addEventListener(event,safe(()=>{
  const t=Date.now();lastInput=t;
  if(ctx&&!ls.getItem(off)&&t-Number(ls.getItem('styles.seen'))>=1800000)add('resume');
 }),{passive:true,capture:true});
 setInterval(safe(()=>{if(!document.hidden&&Date.now()-lastInput<60000&&Date.now()-lastPulse>=20000){lastPulse=Date.now();add('resume',{source:'active'})}}),20000);
 document.addEventListener('visibilitychange',safe(()=>{if(document.hidden){if(Date.now()-lastInput<1800000)add('pause');flush()}else{lastInput=Date.now();add('resume');scan()}}));
 addEventListener('pagehide',safe(flush));
 addEventListener('error',safe(e=>{if(e instanceof ErrorEvent)add('error',{label:e.error?.name||'Script error'})}));
 addEventListener('unhandledrejection',safe(()=>add('error',{label:'Unhandled promise'})));
 addEventListener('storage',e=>{if(e.key===off){queue=[];display();if(!e.newValue)renderHook(currentView(),true)}});
 display();window.stylesTrial={screen:renderHook,typed:safe(typed),answer:safe(answer)};
})();
