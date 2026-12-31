import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const reader=read('breakfast/app.js');
const {fresh,act,options,inherit,reading,ending,voiceVIII,nudge,hourVIII,evidence}=vm.runInNewContext(read("earshot/story.js")+";({fresh,act,options,inherit,reading,ending,voiceVIII,nudge,hourVIII,evidence})");
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification','five-minutes','earshot'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification','five-minutes','earshot'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';

test('every VIII button path restores, recognises typed labels and finishes without granting hidden discoveries',()=>{
 let count=0;
 function explore(s){
  assert.equal(s.trail.length,s.at);
  assert.ok(s.history.length<14);
  assert.ok(s.clues.every(k=>evidence[k]));
  assert.doesNotMatch(reading(s),/undefined|NaN/);
  if(s.at===8){
   count++;assert.equal(s.outcome,'complete');assert.match(ending(s),/WHERE/);
   assert.equal(s.history.filter(e=>e.main).length,8);
   assert.equal(s.clues.some(k=>['confidence','laughter','thread'].includes(k)),false);
   return;
  }
  if(s.waiting)assert.match(reading(s),/L’amour/);
  for(const [i,label] of options(s).entries()){
   const a=structuredClone(s),b=structuredClone(s);
   act(a,i);act(b,label);
   assert.deepEqual(a,b);
   explore(JSON.parse(JSON.stringify(a)));
  }
 }
 explore(fresh());assert.ok(count>=100);
});
test('Mary confides only on a discreet, informed approach, without revealing her purpose',()=>{
 for(const disclosed of [false,true]){
  const s=fresh();s.disclosed=disclosed;
  act(s,0);act(s,'I flirt with Mary');assert.match(s.aside.text,/apology/);
  act(s,0);
  const appeal="Privately ask Mary whether she was in Emily's room. I will tell nobody.";
  act(s,appeal);assert.ok(!s.clues.includes('confidence'));
  act(s,'Examine the inside of the bolt');act(s,appeal);
  assert.equal(s.clues.includes('confidence'),!disclosed);assert.equal(s.at,2);
 }
});
test('questions stay put, departures move, a proposal and an early message have distinct consequences',()=>{
 const s=fresh();
 for(const a of [0,0,1,'Tell Mary I heard nothing from the gallery'])act(s,a);
 assert.equal(s.at,3);assert.ok(s.clues.includes('doubt'));
 act(s,'Go to Cynthia');assert.equal(s.at,4);
 act(s,'What did you hear?');act(s,0);act(s,'Cynthia, will you marry me?');
 assert.equal(s.at,6);assert.ok(s.clues.includes('laughter'));
 act(s,'Send Poirot a note about Dr Bauerstein');act(s,1);
 assert.ok(s.clues.includes('returned'));assert.equal(s.at,6);
 act(s,'Move along');act(s,'I suspect Mary murdered Emily');
 assert.equal(s.charges,0);act(s,1);assert.match(reading(s),/L’amour/);
 act(s,0);assert.match(ending(s),/magnificent reproach/);
});
test('all three police outcomes and both morning timelines continue, even after leaving the post',()=>{
 for(const arrest of ['delay','question','arrest'])for(const alive of [true,false]){
  const s=inherit(fresh(),{arrest,alive,risk:'imminent',strayed:true,clues:[]},{confidence:true});
  assert.equal(reading(s).includes('Emily'),alive);
  assert.match(reading(s),/begin soon/);assert.ok(s.clues.includes('cup'));
  for(let i=0;i<7;i++)act(s,0);
  if(arrest==='arrest')assert.match(reading(s),/undone/);
  act(s,1);act(s,0);assert.equal(s.outcome,'complete');
 }
});
test('VII carries its chain, final warning and valid saved ending only',()=>{
 const files={},a=load(6,files);a.do(accusation);for(let i=0;i<9;i++)a.do(0);a.save();
 const b=load(7,files);assert.equal(b.state.parent,a.state.run);
 b.do(accusation);assert.match(b.state.aside.text,/twice/);b.save();
 const c=load(7,files);assert.equal(c.state.charges,2);
 c.do('Privately accuse Alfred of murder');assert.equal(c.state.charges,2);
 c.do(accusation);c.save();assert.equal(load(7,files).state.outcome,'dismissed');
 files[a.key].run++;assert.equal(load(7,files).state.at,0);
 files[a.key].outcome='dismissed';assert.equal(load(7,files).state.charges,0);
});
test('VIII keeps the debrief on reload and has a separate linked notebook',()=>{
 const files={},a=load(6,files);for(let i=0;i<9;i++)a.do(0);a.save();
 const b=load(7,files);for(let i=0;i<8;i++)b.do(0);b.save();
 const c=load(7,files);assert.ok(c.state.waiting);c.do(0);c.save();
 assert.equal(load(7,files).state.outcome,'complete');
 assert.notEqual(a.key,b.key);
});
test('aside requests contain no notebook and cannot supply testimony or a new witness',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='Mary surveyed me with polite astonishment.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:1,chapter:'earshot',action:'I do a jig',notes:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/PRIVATE/);
 line='Mary heard the crash.';assert.equal(await handler(req,res),204);
 line='Cynthia inclined her head.';assert.equal(await handler(req,res),204);
});
