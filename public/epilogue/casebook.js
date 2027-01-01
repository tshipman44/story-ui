const $=id=>document.getElementById(id);
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const params=new URLSearchParams(location.search);
let list=[];
try{list=volumes(localStorage)}catch{}
let book=list.find(v=>v.id===Number(params.get('id')))||list[0];
let n=Math.max(0,Math.min(book?pages(book).length-1:11,Number.parseInt(params.get('page'))||0)),reading=params.get('draft')==='1';
const target=$('pageText');
function page(p,j){
 const [file,q]=p.art.split(':');
 const position=q?'background-size:202% auto;background-position:'+(q%2?'99%':'1%')+' '+(q>1?'88%':'10%'):'';
 return '<section class="folio"><div class="running">The memoirs of Capt. Hastings</div><b class="ribbon">'+roman[j]+'</b><div class="locality">'+p.place+'</div><h1>'+p.title+'</h1><div class="flourish">── ◇ ──</div>'+
 '<div aria-hidden="true" class="plate" style="background-image:url(/'+file+'.webp);'+position+'"></div>'+
 '<div class="copy">'+escapeText(p.body).split('\n').map(t=>'<p>'+t+'</p>').join('')+
 (p.quote?'<p class="confidence">'+escapeText(p.quote)+'</p>':'')+'</div>'+
 (reading?'':'<p class="ink">'+escapeText(p.note)+' &nbsp; H. P.</p>')+'</section>';
}
function render(focus=true){
 if(!book){target.innerHTML='<h2>My manuscripts</h2><p>Return from the garden in the epilogue to start your first manuscript on this device.</p><a href="./">Go to the epilogue</a>';$('read').hidden=$('index').hidden=true;return}
 const back=new URLSearchParams({talk:book.id,page:n});
 if(book.standalone)back.set('standalone','1');
 if(reading)back.set('draft','1');
 $('return').href='./?'+back;
 const sheets=pages(book),p=sheets[n];
 const url=new URL(location.href);url.searchParams.set('id',book.id);url.searchParams.set('page',n);
 if(reading)url.searchParams.set('draft','1');else url.searchParams.delete('draft');
 history.replaceState(null,'',url);
 $('editor').classList.toggle('reading',reading);
 $('read').textContent=reading?'Edit pages':'Read draft';
 if(reading){
  target.innerHTML='<div class="actions"><button id="print">Print or save as PDF</button><small>Only the text of this draft will appear. Your notes and unused passages stay private.</small></div>'+sheets.map(page).join('');
  $('print').onclick=()=>window.print();
 }else{
  target.innerHTML=page(p,n)+'<div class="actions">'+(p.editable?'<button id="edit">'+(p.cut?'Restore the passage':'Leave this passage out')+'</button><small role="status">'+(p.cut?'Omitted from':'Included in')+' this draft · saved in this browser</small>':'')+
   '<div class="browse"><button id="prev" '+(!n?'disabled':'')+'>‹ Previous</button><span>'+(n+1)+' / '+sheets.length+'</span><button id="next">'+(n===sheets.length-1?'Read draft':'Next ›')+'</button></div></div>';
  $('prev').onclick=()=>{if(n){n--;render()}};
  $('next').onclick=()=>{if(n+1<sheets.length)n++;else reading=true;render()};
  if(p.editable)$('edit').onclick=()=>{
   try{book=editVolume(localStorage,book.id,n);const y=scrollY;render(false);window.scrollTo(0,y);$('edit').focus({preventScroll:true})}
   catch{$('edit').nextElementSibling.textContent='Could not save your change. Check browser storage.'}
  };
 }
 if(focus){target.focus({preventScroll:true});window.scrollTo(0,0)}
}
$('index').onclick=()=>{
 let content='<label>Saved copy <select id="copies">';
 list.forEach((v,i)=>content+='<option value="'+i+'" '+(book.id===v.id?'selected':'')+'>No. '+(list.length-i)+' · '+escapeText(new Date(v.id).toLocaleDateString())+' · '+(v.finished?'Complete':'In progress')+'</option>');
 $('chapters').innerHTML=content+'</select></label><p>Each copy stays in this browser, even when you replay a chapter.</p><div id="links"></div>';
 function show(){
  const v=list[$('copies').value];
  $('links').innerHTML=pages(v).map((p,i)=>'<button data-i="'+i+'"><b>'+roman[i]+'</b> '+p.title+(p.editable?' <i>'+(p.cut?'cut':'edit')+'</i>':'')+'</button>').join('');
  $('links').querySelectorAll('button').forEach(el=>el.onclick=()=>{book=volumes(localStorage).find(b=>b.id===v.id)||v;n=Number(el.dataset.i);reading=false;$('contents').close();render()})
 }
 $('copies').onchange=show;show();$('contents').showModal()
};
$('read').onclick=()=>{reading=!reading;render()};
render(false);
// A long draft can be many screens deep. Remember where the reader stopped.
$('return').addEventListener('click',()=>{
 if(!reading)return;
 const anchor=[...target.querySelectorAll('.folio')].findIndex(el=>el.getBoundingClientRect().bottom>60);
 if(anchor>=0){
  const back=new URL($('return').href);
  back.searchParams.set('leaf',anchor);
  $('return').href=back;
 }
});
const leaf=params.get('leaf');
if(reading&&leaf!==null)target.querySelectorAll('.folio')[Number(leaf)]?.scrollIntoView();
