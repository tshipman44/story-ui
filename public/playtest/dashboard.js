const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const date=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit'});
let data=[],model,links=[],epoch=0;
function lock(){
 epoch++;$('drawer').close();$('report').hidden=$('logout').hidden=true;$('login').hidden=false;
 data=[];model=null;links=[];for(const k of ['charts','stats','body','status','intro'])$(k).replaceChildren();
}
async function api(action,params={}){
 const r=await fetch('/api/playtest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...params})});
 const b=await r.json();
 if(r.status===401)lock();
 if(!r.ok)throw Error(b.error||'Please try again.');
 return b;
}
async function refresh(initial=false){
 const current=++epoch;
 try{
  $('status').textContent='Loading sessions…';
  const collected=[];
  for(;;){
   const {rows}=await api('report',{offset:collected.length});
   if(current!==epoch)return;
   collected.push(...rows);if(rows.length<400)break;
  }
  data=[...new Map(collected.map(e=>[e.id,e])).values()];
  $('login').hidden=true;$('report').hidden=$('logout').hidden=false;
  $('status').textContent='';render();
 }catch(e){if(!initial||$('login').hidden){$('status').textContent=e.message;if($('report').hidden)$('login').hidden=false}}
}
$('login').onsubmit=async e=>{
 e.preventDefault();
 try{await api('login',{password:$('password').value});$('password').value='';await refresh()}
 catch(e){$('status').textContent=e.message}
};
$('logout').onclick=async()=>{lock();try{await api('logout')}catch{$('status').textContent='Unable to sign out. Close this browser and clear site cookies.'}};
$('refresh').onclick=()=>refresh();
$('days').onchange=$('span').onchange=render;
$('close').onclick=()=>$('drawer').close();
function link(c,title,html){
 const id=links.push({c,title})-1;
 return '<button data-link="'+id+'" aria-label="'+esc(title+' · '+c.n+(c.base!=null?' of '+c.base:''))+'" '+(!c.n?'disabled':'')+'>'+html+'</button>';
}
function render(){
 links=[];model=reportModel(data,Date.now(),+$('days').value,+$('span').value);
 const period=$('span').selectedOptions[0].textContent;
 $('stats').innerHTML=model.stats.map(c=>link(c,c.label,esc(c.label)+'<strong>'+c.n+'</strong>')).join('');
 $('intro').textContent=model.sessions.length?'Select any nonzero value to see matching sessions. One player represents one browser. Sessions split after 30 minutes of inactivity. Return rates link both visits. Times are local.':'No sessions in this period. Charts will fill in as testers play.';
 function chart(title,desc,rows,mixed=false){
  const max=rows[0]?.slice(1).map((c,i)=>Math.max(1,...rows.map(r=>r[i+1].n)));
  const head=mixed?'':rows[0]?.slice(1).map(c=>'<th>'+esc(c.label)+'</th>').join('');
  return '<article><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p>'+(rows.length?
   '<div class="scroll"><table><thead><tr><th></th>'+head+'</tr></thead><tbody>'+rows.map(([name,...cells])=>'<tr><td>'+esc(name)+'</td>'+cells.map((c,i)=>{
    const percent=Math.round(100*c.n/(c.base??max[i]));
    const value=c.base===0?'—':c.base!=null?'<span>'+c.n+'/'+c.base+'</span>'+percent+'%':(mixed?esc(c.label)+' · ':'')+c.n;
    const bar=c.n?'<i class="'+(/Flags|Stops|Missed|No continuation|Errors|Flagged|Fallbacks/.test(c.label)?'warn':'')+'" style="width:'+percent+'%"></i>':'';
    return '<td>'+link(c,name+' · '+c.label,bar+value)+'</td>';
   }).join('')+'</tr>').join('')+'</tbody></table></div>':'<div class="empty">No matching activity yet.</div>')+'</article>';
 }
 $('charts').innerHTML=[
 chart('Where play slows down','Flags exclude undos. A possible stall means 2 minutes of estimated activity or 3 typed attempts in one part during a visit. Stops count sessions with no return within '+period+', excluding completed epilogues. A pause alone cannot tell us why someone left.',model.friction),
 chart('Chapter pull-through','Of players first seen entering each chapter in this period, how many reached the next chapter within each window? Chapter 13 measures finishing. Only full observation windows count. A dash means no eligible players. No continuation uses '+period+'.',model.chapters),
 chart('Clue discovery','Players who opened each clue divided by those shown its control, lowest first. Each browser counts once per clue and chapter. Missed shows the players who never opened it in this period.',model.clues),
 chart('Character interest','Counts of typed questions, nameplate clicks and portrait clicks. Questions use direct address or a single visible character. Ambiguous questions remain unassigned. Check the timeline for inferred matches.',model.people),
 chart('Replays and response quality','Restarts use the confirmed reset. Revisits are returns to a chapter after visiting another one. A fallback used the scripted reply after an unsuccessful Gemini request.',model.other,true),
 chart('Custom actions and return visits','Players who started a second session within 7 days of their first observed visit, grouped by first-session typing. Only full weeks count. This comparison cannot establish cause.',model.agency),
 chart('Detective work','Players who solved each element at least once among those with an observed answer or ending. Only outcomes are recorded from the deduction sheet.',model.metrics)
 ].join('');
}
$('report').onclick=e=>{
 const el=e.target.closest('[data-link]');if(!el)return;
 const {c,title}=links[el.dataset.link],ids=new Set(c.es.map(e=>e.session_id)),hits=new Set(c.es.map(e=>e.id));
 const list=model.sessions.filter(s=>ids.has(s.id)).reverse();
 function show(){
  $('title').textContent=title;
  $('body').innerHTML='<p>'+list.length+' matching sessions · newest first</p>'+list.map((s,i)=>'<button class="pick" data-i="'+i+'"><b>'+date(s.first.t)+' · '+esc(s.player.slice(0,8))+'</b><br>Ch '+s.first.chapter+' → '+s.last.chapter+' · '+Math.round((s.last.t-s.first.t)/60000)+' min · '+s.list.filter(e=>e.kind==='typed').length+' typed<br><small>'+esc(s.first.d.device)+'</small></button>').join('');
  $('body').querySelectorAll('.pick').forEach(b=>b.onclick=()=>timeline(list[b.dataset.i],hits,show));
  $('drawer').scrollTop=0;
 }
 show();$('drawer').showModal();
};
function timeline(s,hits,back){
 $('title').textContent='Player '+s.player.slice(0,8);
 $('body').innerHTML='<div class="actions"><button id="back">← Sessions</button><button id="ai">Review with Gemini</button></div><p>Session '+esc(s.id.slice(0,8))+' · '+date(s.first.t)+' · '+esc(s.first.d.device)+'</p><div id="analysis" role="status"></div>'+
 s.list.filter(e=>e.d.source!=='active').map(e=>{
  const d=e.d;
  const title=({screen:d.clues?'Presented':'Scene',typed:'Custom action',answer:'Game reply',flag:d.active?'Something felt off':'Flag removed',clue:'Examined',plate:'Nameplate',portrait:'Portrait',replay:'Restart',deduction:'Deduction'})[e.kind]||e.kind;
  const info=[d.step,d.place,d.source,d.person,d.name,d.label,d.outcome,...(d.clues||[]),...['pair','method','night','trap','partner','prevented'].filter(k=>typeof d[k]==='boolean'&&(k!=='prevented'||d[k])).map(k=>k+' '+(d[k]?'yes':'no'))].filter(Boolean);
  return '<div class="item '+(hits.has(e.id)?'hit':'')+'"><small>'+date(e.t)+' · Ch '+e.chapter+' / '+e.part+'</small><b>'+esc(title)+'</b>'+esc(info.join(' · '))+'<div>'+esc(d.text)+'</div></div>';
 }).join('');
 $('drawer').scrollTop=0;$('back').onclick=back;
 $('ai').onclick=async e=>{
  const out=$('analysis'),btn=e.currentTarget;btn.disabled=true;out.textContent='Reviewing the event timeline…';
  try{out.textContent=(await api('analyse',{session:s.id})).text}catch(err){out.textContent=err.message}finally{btn.disabled=false}
 };
}
refresh(true);
