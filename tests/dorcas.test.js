import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const reader=read('breakfast/app.js');
const {fresh,act,options,inherit,reading,ending,nudge,knows,held,evidence}=vm.runInNewContext(read("dorcas/story.js")+";({fresh,act,options,inherit,reading,ending,nudge,knows,held,evidence})");
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification','five-minutes','earshot','extra-cup','dorcas'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification','five-minutes','earshot','extra-cup','dorcas'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';
function play(s,...inputs){for(const choice of inputs)act(s,choice);return s}
const advance=(s,n)=>{let i=0;while(s.at<n&&i++<22)act(s,0);assert.equal(s.at,n);return s};
test('all default routes converge on John without exposing the intended night',()=>{
 let ends=0;
 function walk(s){
  assert.ok(s.history.length<26);assert.equal(s.trail.length,s.at);
  assert.ok(s.clues.every(k=>evidence[k]));assert.doesNotMatch(reading(s),/undefined|NaN/);
  if(s.at===8){
   assert.ok(s.johnArrested&&!held(s));assert.equal(s.outcome,'complete');
   assert.ok(!knows(s,'monday')&&!knows(s,'away'));assert.match(ending(s),/Mr John/);
   assert.equal(s.history.filter(x=>x.main).length,8);ends++;return;
  }
  for(const [i,label] of options(s).entries()){
   const x=JSON.parse(JSON.stringify(s));act(x,i);
   assert.ok(x.at>s.at||x.waiting!==s.waiting||options(x).join()!==options(s).join(),label);
   walk(x);
  }
 }
 walk(fresh());assert.ok(ends>100);
});
test('Japp checks Flo himself if needed, acknowledges prior help and uses the correct charge',()=>{
 for(const arrest of ['arrest','delay','question'])for(const released of [true,false])for(const alive of [true,false])for(const delivered of [true,false]){
  if(released&&arrest!=='arrest')continue;
  const s=inherit(fresh(),{alive,arrest,released,delivered,clues:['found','theory','sugar','love'],confessed:true});
  assert.match(reading(s),/compliments/);advance(s,6);assert.match(reading(s),/mantelpiece/);
  play(s,1,2);assert.equal(s.betrayed,true);
  if(arrest==='arrest'&&!released){
   assert.match(reading(s),/let Inglethorp go/);assert.ok(s.releasedHere);
   assert.match(reading(s),delivered?/had your letter/:/Never did get/);
  }else if(released)assert.match(reading(s),/good turn/);
  act(s,1);assert.ok(knows(s,'check'));advance(s,8);assert.equal(/attempted murder/.test(ending(s)),alive);
 }
});
test('the bell and the empty room need a typed inference, repeat pulls do not count as interruptions',()=>{
 const s=advance(fresh(),2);
 play(s,'Ring the drawing room bell','Ring the dining room bell','Ring Emily’s bell','Ring Emily’s bell');
 assert.equal(s.rings,4);assert.equal(nudge(s),0);assert.equal(s.at,2);
 act(s,'When was the bell mended?');assert.ok(knows(s,'repair'));
 act(s,'Was the murder planned for Monday?');assert.ok(!knows(s,'monday'));
 act(s,'Where was Cynthia on Monday?');assert.ok(knows(s,'away'));
 act(s,'Was Emily meant to die a day earlier?');assert.ok(knows(s,'monday'));assert.equal(s.at,2);
 assert.equal(s.charges,0);act(s,'Follow Poirot');assert.equal(s.at,3);
});
test('Dorcas volunteers the vigil for a discreet Hastings and Mary keeps her feelings private',()=>{
 const s=inherit(fresh(),{arrest:'delay',clues:['confidence']},null,{quiet:true,trust:2});
 advance(s,3);assert.ok(knows(s,'vigil'));advance(s,5);assert.match(reading(s),/kept your word/);
 play(s,'Ask Mary if she loves John');assert.doesNotMatch(s.aside.text,/I love/i);
 assert.equal(s.at,5);act(s,1);assert.match(reading(s),/Twice asked for two/);
 const t=inherit(fresh(),{arrest:'delay',clues:[]},{published:true});advance(t,5);act(t,1);assert.ok(t.cold);
});
test('a finished IX links to X, with restart boundaries and cumulative accusations',()=>{
 const files={},ix=load(8,files);ix.do(accusation);while(ix.state.at<8)ix.do(0);ix.save();
 const x=load(9,files);assert.equal(x.state.parent,ix.state.run);assert.equal(x.state.charges,1);
 x.do('I threaten Evie');assert.equal(x.state.aside.topic,'rebuff');
 x.do('Privately I suspect John is guilty');assert.equal(x.state.charges,1);
 x.do(0);x.do(accusation);x.save();const y=load(9,files);assert.equal(y.state.waiting,'walk');assert.equal(y.state.charges,2);
 y.do(accusation);y.save();assert.equal(load(9,files).state.outcome,'dismissed');
 files[ix.key].run++;assert.equal(load(9,files).state.at,0);
});
test('the model sees just the interruption and cannot supply a key revelation',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='Mary raised an eyebrow.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:4,chapter:'dorcas',action:'I bow',notes:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/PRIVATE/);
 line='Mary confessed her love.';assert.equal(await handler(req,res),204);
 line='Mary recalled Monday.';assert.equal(await handler(req,res),204);
});
