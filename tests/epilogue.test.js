import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';
const read=path=>fs.readFileSync(new URL('../public/'+path,import.meta.url),'utf8');
const code=read('epilogue/story.js')+'\n'+read('epilogue/manuscript.js');
const {fresh,act,reading,credits,options,inherit,ending,pages,fileVolume,editVolume,volumes,questionXIII}=vm.runInNewContext(code+'\n'+read('epilogue/stage.js')+';({fresh,act,reading,credits,options,inherit,ending,pages,fileVolume,editVolume,volumes,questionXIII})');
function reach(s,n){for(let i=0;s.at<n&&i<24;i++){assert.ok(reading(s));assert.ok(options(s).length);act(s,s.at===6?1:0)}assert.equal(s.at,n);return s}
const store=()=>{const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)}};
test('The private interview never spends a turn or a warning',()=>{
 const s=reach(fresh(),1);s.charges=2;
 for(const q of ['Why didn’t you tell me?','What about the coffee?','Was it a mistake?','What about his alibi?','What if John had been hanged?','Was Bauerstein a spy?','Could Mace have known?','I accuse you of murder','An absurd inquiry']){act(s,q);assert.ok(s.aside.text);assert.equal(s.at,1);assert.equal(s.charges,2)}
 act(s,0);act(s,0);act(s,'What if they had hanged him?');assert.match(reading(s),/precisely as I did/);assert.equal(s.at,2);
 act(s,'Did Evelyn really love her?');assert.match(s.aside.text,/add nothing/);
 act(s,0);assert.equal(s.at,3)
});
test('The sheet, introduced hints and later discoveries earn distinct comments',()=>{
 const s=inherit(fresh(),{alive:false,clues:['cup','sugar','monday','love','confidence'],sheet:{lead:'Evelyn',ally:'Alfred',method:'Tonic',night:'Monday',text:'PRIVATE'},guided:true,kept:true});
 const lines=credits(s).join(' ');
 for(const term of ['both','tonic','Monday','jury','brass vase','sugar','Lawrence','Mary'])assert.match(lines,new RegExp(term,'i'));
 assert.doesNotMatch(lines,/saving his witnesses|PRIVATE/);
 assert.doesNotMatch(credits(fresh()).join(' '),/jury|witnesses|Monday|tonic/);
 assert.doesNotMatch(JSON.stringify(questionXIII(s,'Your hat?')),/PRIVATE|Cynthia|Evelyn/);
});
test('Both timelines, the court disclosure, proposal, and quiet ordinary ending',()=>{
 for(const alive of [true,false]){
 const s=inherit(fresh(),{alive,clues:['love'],loveDisclosed:true},Array.from({length:11},()=>({proposed:true})));
 reach(s,4);assert.match(options(s)[1],/proposal/);act(s,0);assert.match(reading(s),/ask me first/);
 act(s,0);assert.equal(reading(s).includes('This morning'),alive);
 reach(s,7);act(s,'check the total');assert.equal(s.at,7);act(s,0);assert.equal(s.at,8);assert.equal(s.trail.length,8);assert.match(ending(s),/geranium/);
 }
});
test('The additional Thursday is available only by an intentional typed action at the desk',()=>{
 for(const q of ['add 3s 6d','make a mistake of three shillings and sixpence','Repeat Emily’s mistake','Leave a discrepancy of 3/6']){
  const s=reach(fresh(),6);act(s,q);assert.equal(s.at,6);act(s,1);assert.doesNotMatch(options(s).join(' '),/six|error|Thursday/);
  act(s,'Do not add 3s 6d');assert.equal(s.at,7);act(s,q);assert.equal(s.at,8);assert.match(ending(s),/arithmetic/);
 }
});
test('The shelf retains cuts across replays. Every editorial passage has distinct prose and a private comment',()=>{
 const local=store(),facts={'1-money':true,'3-name':true,'6-love':true,confidence:true,love:true,loveDisclosed:true};
 for(const love of [true,false]){
  const s=Object.assign(fresh(),{run:love?1:2,facts:{...facts,love},sheet:{text:'PRIVATE'}});
  reach(s,6);let b=fileVolume(local,s);assert.equal(pages(b).length,12);
  const before=pages(b);assert.equal(before.filter(p=>p.editable).length,8);
  for(const [i,p] of before.entries()){
   if(!p.editable)continue;
   b=editVolume(local,s.run,i);const after=pages(b)[i];
   assert.ok(after.quote);assert.notEqual(p.quote,after.quote);assert.notEqual(p.note,after.note);
   assert.doesNotMatch(after.quote,/corrections|good omission/);
   assert.equal(pages(editVolume(local,s.run,i))[i].quote,p.quote);
   editVolume(local,s.run,i);
  }
  reach(s,8);b=fileVolume(local,s);
  assert.equal(pages(b).length,13);assert.ok(pages(b)[8].cut);assert.doesNotMatch(JSON.stringify(b),/PRIVATE/);
 }
 assert.equal(volumes(local).length,2);assert.equal(volumes(local)[1].facts.love,true)
});
test('A completed XII flows into XIII. Wrong parents, dismissed games and old chapters cannot supply credit',()=>{
 const app=read('breakfast/app.js'),local=store();
 function load(chapter){
  return vm.runInNewContext(read(chapter+'/story.js')+'\n'+app.slice(0,app.indexOf('function save()'))+';({state,key,act})',{localStorage:local,document:{body:{dataset:{chapter}}},location:{search:''},URLSearchParams})
 }
 const x=load('last-link');x.act(x.state,{sheet:{lead:'Alfred',ally:'Evelyn',method:'Tonic'}});
 for(let tries=0;tries<40&&x.state.at<8;tries++)x.act(x.state,0);
 assert.equal(x.state.outcome,'complete');local.setItem(x.key,JSON.stringify(x.state));
 const next=load('epilogue');assert.equal(next.state.parent,x.state.run);assert.equal(next.state.sheet.lead,'Alfred');
 next.act(next.state,0);local.setItem(next.key,JSON.stringify(next.state));assert.equal(load('epilogue').state.at,1);
 x.state.run++;local.setItem(x.key,JSON.stringify(x.state));assert.equal(load('epilogue').state.at,0);
 x.state.outcome='dismissed';local.setItem(x.key,JSON.stringify(x.state));assert.equal(load('epilogue').state.sheet,null);
});
test('Interview uses only scene, timeline and question. No saved notes, template leaks or action changes',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='“There are two biscuits left, Hastings.”',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:2,chapter:'epilogue',action:'What is for tea?',alive:true,sheet:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v},end(){return this.code}};
 assert.deepEqual(await handler(req,res),{text:line});assert.match(sent,/Emily survived/);assert.doesNotMatch(sent,/PRIVATE/);
 line='I made a mistake.';assert.equal(await handler(req,res),204);
 req.body.scene=4;assert.equal(await handler(req,res),400);
});
test('Attempted murder carries prison stakes and the reader can press the point by typing',()=>{
 const s=reach(Object.assign(fresh(),{alive:true}),2);act(s,'What about Mary?');
 assert.match(options(s)[0],/prison/);act(s,'What if they’d sent John to prison?');
 assert.match(reading(s),/Years in prison/);assert.doesNotMatch(reading(s),/hang/);assert.equal(s.at,2);
});
const {interviewXIII,enterXIII}=vm.runInNewContext(code+'\n'+read('epilogue/stage.js')+';({interviewXIII,enterXIII})',{URLSearchParams});
test('Back to Poirot allows more questions without rolling back either ending or losing the page',()=>{
 for(const hidden of [false,true]){
  const storage=store(),s=Object.assign(reach(fresh(),7),{run:184});
  act(s,hidden?'Repeat Emily’s mistake':0);
  const last=ending(s),t=s.trail.slice();
  fileVolume(storage,s);
  const b=editVolume(storage,s.run,8);
  const visit=interviewXIII(s,b,new URLSearchParams('page=8&draft=1&leaf=10'));
  assert.match(reading(visit),/Only one/);
  assert.match(visit.bookURL,/id=184&page=8&draft=1&leaf=10/);
  assert.match(options(visit).at(-1),/ending/);
  act(visit,'Could you have cleared John before the trial?');
  assert.match(visit.aside.text,/kept John/);
  act(visit,'What about the coffee?');
  assert.match(visit.aside.text,/brass vase/);
  assert.equal(s.history.at(-1).text,visit.aside.text);
  assert.equal(s.aside,null);assert.deepEqual(s.trail,t);assert.equal(s.at,8);assert.equal(ending(s),last);
  assert.equal(volumes(storage).length,1);assert.equal(pages(volumes(storage)[0])[8].cut,true);
 }
});
test('The garden and the writing desk are resumable and archived copies never borrow current notes',()=>{
 for(const at of [3,4,5,6,7]){
  const s=Object.assign(reach(fresh(),at),{run:12,sheet:{text:'Private notes'}});
  const before=reading(s),visit=interviewXIII(s);
  act(visit,'Why did you keep me in the dark?');
  assert.match(visit.aside.text,/eyebrows/);assert.equal(reading(s),before);assert.equal(s.at,at);
  const count=s.history.length,archived=interviewXIII(s,{id:11,alive:true,facts:{},credit:'Well done.'});
  assert.equal(archived.sheet,null);assert.equal(archived.alive,true);assert.equal(credits(archived)[0],'Well done.');
  act(archived,'Why the trial?');assert.equal(s.history.length,count);
 }
});
