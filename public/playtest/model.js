// All denominators count distinct browsers unless the row explicitly measures sessions or events.
function reportModel(rows,now=Date.now(),days=90,windowMs=86400000){
 const day=86400000,cut=now-days*day;
 const group=(xs,key)=>{
  const map=new Map();
  for(const x of xs){const k=key(x);if(!map.has(k))map.set(k,[]);map.get(k).push(x)}
  return map;
 };
 const events=rows.map(e=>({...e,t:Date.parse(e.happened),d:e.detail})).sort((a,b)=>a.t-b.t);
 const all=[...group(events,e=>e.session_id)].map(([id,list])=>({id,list,player:list[0].player,first:list[0],last:list.at(-1)}));
 const sessions=all.filter(s=>s.last.t>=cut);
 const recent=events.filter(e=>e.t>=cut);
 const players=group(events,e=>e.player);
 const count=es=>new Set(es.map(e=>e.player)).size;
 const cell=(label,es,n=es.length,base=null)=>({label,es,n,base});
 const rate=(label,es,base)=>cell(label,es,count(es),count(base));
 const view=e=>e.kind==='screen'&&e.d.source!=='exposure';
 const screens=events.filter(view);
 const here=e=>'Ch '+e.chapter+' · '+e.part+' · '+(e.d.place||'Scene')+' / '+(e.d.step||'Scene');
 const flags=[...group(events.filter(e=>e.kind==='flag'),e=>e.player+e.d.screen).values()].map(a=>a.at(-1)).filter(e=>e.t>=cut&&e.d.active);
 const chapters=[];
 for(let i=1;i<=13;i++){
  const starts=[...group(screens.filter(e=>e.chapter===i),e=>e.player).values()].map(a=>a[0]).filter(e=>e.t>=cut);
  const cells=[cell('Reached',starts)];
  for(const [title,span] of [['30 min',1800000],['24 hours',day],['7 days',day*7]]){
   const mature=starts.filter(e=>now-e.t>=span);
   const yes=mature.flatMap(e=>{
    const next=players.get(e.player).find(x=>view(x)&&x.t>=e.t&&x.t-e.t<=span&&(i===13?x.chapter===13&&x.d.complete:x.chapter===i+1));
    return next?[e,next]:[];
   });
   cells.push(rate(title,yes,mature));
  }
  const ready=starts.filter(e=>now-e.t>=windowMs);
  cells.push(cell('No continuation',ready.filter(e=>!players.get(e.player).some(x=>view(x)&&x.t>=e.t&&x.t-e.t<=windowMs&&(i===13?x.chapter===13&&x.d.complete:x.chapter===i+1)))));
  chapters.push(['Chapter '+i,...cells]);
 }
 const clues=new Map(), people=new Map(), friction=new Map();
 const bucket=(map,k)=>{if(!map.has(k))map.set(k,[[],[],[]]);return map.get(k)};
 for(const e of recent){
  if(e.kind==='clue'||e.kind==='screen'){
   for(const name of (e.kind==='clue'?[e.d.name]:e.d.clues||[])){
    if(name)bucket(clues,'Ch '+e.chapter+' · '+name)[e.kind==='clue'?1:0].push(e);
   }
  }
  if(e.d.person&&['typed','plate','portrait'].includes(e.kind)&&e.d.source!=='action'){
   bucket(people,e.d.person)[['typed','plate','portrait'].indexOf(e.kind)].push(e);
  }
 }
 for(const e of flags)bucket(friction,here(e))[0].push(e);
 for(const s of sessions){
  const last=s.list.filter(view).at(-1);
  if(!last)continue;
  const end=s.last.t;
  if(now-end>=windowMs&&!players.get(s.player).some(e=>e.t>end&&e.t<=end+windowMs)&&!(last.chapter===13&&last.d.complete))bucket(friction,here(last))[2].push(last);
  for(const cluster of group(s.list,e=>e.chapter+'-'+e.part).values()){
   const start=cluster.find(view);
   if(!start||start.t<cut)continue;
   let active=0;
   for(let i=1;i<cluster.length;i++){
    const p=cluster[i-1],e=cluster[i];
    if(p.kind!=='pause'&&p.d.screen===e.d.screen)active+=Math.min(25000,e.t-p.t);
   }
   if(active>=120000||cluster.filter(e=>e.kind==='typed').length>=3)bucket(friction,here(start))[1].push(start);
  }
 }
 const replay=recent.filter(e=>e.kind==='replay'), revisits=[];
 const cohorts=[[],[]],back=[[],[]];
 for(const list of players.values()){
  const seen=new Set();let prev;
  for(const e of list.filter(view)){
   if(prev!==e.chapter&&seen.has(e.chapter)&&e.t>=cut)revisits.push(e);
   seen.add(e.chapter);prev=e.chapter;
  }
  const first=list[0];
  if(first.t<cut||now-first.t<7*day)continue;
  const i=Number(list.some(e=>e.session_id===first.session_id&&e.kind==='typed'));
  cohorts[i].push(first);
  const next=list.find(e=>e.session_id!==first.session_id&&e.t-first.t<=7*day&&view(e));
  if(next)back[i].push(first,next);
 }
 const detective=recent.filter(e=>e.kind==='deduction');
 const metrics=[['pair','Both culprits'],['method','Poisoning method'],['night','Correct night'],['trap','Courtroom trap'],['partner','Accomplice evidence']].map(([k,name])=>{
  const base=detective.filter(e=>typeof e.d[k]==='boolean');
  return [name,rate('Solved',base.filter(e=>e.d[k]),base),cell('Attempts',base,count(base))];
 });
 const actions=recent.filter(e=>e.kind==='typed');
 const replies=recent.filter(e=>e.kind==='answer');
 const flaggedScreens=new Set(flags.map(f=>f.player+f.d.screen));
 const flaggedTurns=new Set(replies.filter(e=>flaggedScreens.has(e.player+e.d.screen)).map(e=>e.d.turn));
 const risk=actions.filter(e=>flaggedTurns.has(e.d.turn));
 const rank=r=>r.sort((a,b)=>b.slice(1).reduce((n,c)=>n+c.n,0)-a.slice(1).reduce((n,c)=>n+c.n,0));
 return {sessions,stats:[cell('Players',recent,count(recent)),cell('Sessions',sessions.map(s=>s.first)),cell('Custom actions',actions),cell('Felt off',flags)],
 chapters,friction:rank([...friction].map(([k,[a,b,c]])=>[k,cell('Flags',a),cell('Stalls',b),cell('Stops',c)])),
 clues:[...clues].map(([k,[a,b]])=>{
  const base=a.concat(b),opened=new Set(b.map(e=>e.player));
  return [k,rate('Examined',b,base),cell('Presented',base,count(base)),cell('Missed',a.filter(e=>!opened.has(e.player)),count(base)-opened.size)];
 }).sort((a,b)=>a[1].n/a[1].base-b[1].n/b[1].base),
 people:rank([...people].map(([k,[a,b,c]])=>[k,cell('Questions',a),cell('Nameplates',b),cell('Portraits',c)])),
 agency:cohorts.map((a,i)=>[i?'Typed in session one':'No typing in session one',rate('Returned',back[i],a),cell('Players',a)]),
 metrics,other:[['Replay',cell('Restarts',replay),cell('Revisits',revisits)],['Custom replies',cell('Flagged',risk),cell('Fallbacks',replies.filter(e=>e.d.source==='fallback'))],['Diagnostics',cell('Interrupted',replies.filter(e=>e.d.source==='interrupted')),cell('Errors',recent.filter(e=>e.kind==='error'))]]};
}
