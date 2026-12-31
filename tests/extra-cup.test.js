import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const reader=read('breakfast/app.js');
const {fresh,act,options,inherit,reading,ending,voiceIX,nudge,hourIX,evidence}=vm.runInNewContext(read("extra-cup/story.js")+";({fresh,act,options,inherit,reading,ending,voiceIX,nudge,hourIX,evidence})");
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification','five-minutes','earshot','extra-cup'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification','five-minutes','earshot','extra-cup'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';

function start(arrest='delay',clues=[],alive=false){
 return inherit(fresh(),{arrest,clues,alive,risk:'urgent'},{clues:['girls']});
}
function play(s,...actions){for(const a of actions)act(s,a);return s}
test('every IX choice route survives JSON restore and ends on the arrest, without automatically finding the cup',()=>{
 const outcomes=new Set();
 function explore(s){
  assert.equal(s.at,s.trail.length);
  assert.ok(s.history.length<24);
  assert.ok(s.clues.every(k=>evidence[k]));
  assert.doesNotMatch(reading(s)+hourIX(s),/undefined|NaN/);
  if(s.at===8){
   assert.equal(s.history.filter(e=>e.main).length,8);
   assert.equal(s.outcome,'complete');assert.match(ending(s),/arrested Dr Bauerstein this morning/);
   assert.equal(s.clues.includes('found'),false);
   assert.ok(s.clues.includes('seven'));
   if(s.released)assert.ok(s.delivered);
   outcomes.add([!!s.released,!!s.confessed].join());return;
  }
  for(const [i,label] of options(s).entries()){
   const x=JSON.parse(JSON.stringify(s)),y=JSON.parse(JSON.stringify(s));
   act(x,i);act(y,label);assert.deepEqual(x,y);explore(x);
  }
 }
 explore(fresh());explore(start('arrest',['returned','laughter'],true));
 assert.equal(outcomes.size,4);
});
test('the letter alone does not secure release and a witness can still be vouched for',()=>{
 const x=play(start('arrest'),1,0,1);
 assert.equal(x.delivered,true);assert.ok(!x.released);assert.equal(voiceIX(x),1);
 act(x,'Tell Japp about Flo and the greeting');assert.ok(x.released);
 act(x,'go to the laboratory');assert.equal(voiceIX(x),2);
 const y=play(start('arrest'),0,1);assert.equal(y.at,1);assert.ok(!y.released&&!y.delivered);
});
test('an earned confession, a poor approach and a previous proposal have distinct replies',()=>{
 const toLawn=s=>play(s,0,0,0,0);
 const x=play(toLawn(fresh()),0,1,0);
 assert.ok(x.confessed);assert.match(reading(x),/in love with her/);assert.equal(x.at,4);
 const y=play(toLawn(start('question',['returned','laughter'])),2,0);assert.match(reading(y),/Thank God/);
 const z=play(toLawn(fresh()),1,0,1,1);assert.ok(!z.confessed);
 const a=play(toLawn(fresh()),'Threaten Lawrence',0,1,0);assert.ok(!a.confessed);
});
test('the typed discovery is local, persists and changes Hastings’s deduction',()=>{
 const s=play(fresh(),0,0,'Ask about a sleeping draught');
 assert.ok(s.clues.includes('draught'));assert.equal(s.at,1);
 play(s,0,0,'Look inside the large brass vase in the hall');
 assert.ok(s.clues.includes('found'));assert.equal(s.at,2);
 play(s,0,1,0,0,'ask how Cynthia takes her coffee',0,0);
 assert.ok(s.clues.includes('sugar'));assert.equal(s.at,6);assert.match(reading(s),/knew where/);
 act(s,'move along');assert.equal(voiceIX(s),5);
});
test('a linked VIII inherits optional discoveries, earlier charges and warnings across saved replies',()=>{
 const files={},a=load(7,files);a.do(accusation);
 for(const k of [0,0,0,0,'I propose to Cynthia',0,0,1,0,0,0])a.do(k);
 assert.equal(a.state.outcome,'complete');a.save();
 const x=load(8,files);assert.equal(x.state.parent,a.state.run);
 assert.equal(x.state.charges,1);assert.ok(x.state.proposed&&x.state.clues.includes('cotton'));
 x.do(0);x.do('Privately I suspect Dr Bauerstein is the murderer');assert.equal(x.state.charges,1);
 x.do('I accuse Dr Bauerstein of murder');assert.match(x.state.aside.text,/third/);x.save();
 const y=load(8,files);assert.equal(y.state.waiting,'road');y.do(accusation);y.save();
 assert.equal(load(8,files).state.outcome,'dismissed');
 files[a.key].run++;assert.equal(load(8,files).state.at,0);
 files[a.key].outcome='dismissed';assert.equal(load(8,files).state.charges,0);
});
test('ordinary typed questions stay on the set, the strongest cue offers a way forward',()=>{
 const s=play(fresh(),'Ask about Dr Bauerstein');
 assert.equal(voiceIX(s),0);act(s,'go to Pritchard');assert.equal(voiceIX(s),2);
 act(s,'What did the doctor ask you to test?');assert.equal(voiceIX(s),2);
 act(s,'go back to Styles');assert.equal(voiceIX(s),3);
 play(s,'I dance','I dance','I dance');assert.equal(nudge(s),3);
});
test('IX rejects a model invention or a reference to another witness',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='Mr Pritchard polished his spectacles.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:2,chapter:'extra-cup',action:'I bow',notes:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/PRIVATE/);
 line='Mr Pritchard found the cup.';assert.equal(await handler(req,res),204);
 line='Cynthia inclined her head.';assert.equal(await handler(req,res),204);
});
test('the slip unlocks the sugar follow-up without advancing and the afternoon clock uses a twelve-hour dial',()=>{
 const s=play(fresh(),0,0,0,0,0,1,0,0,0,0);
 assert.equal(s.at,6);assert.match(hourIX(s),/^1\./);assert.equal(options(s).length,1);
 s.clues.push('slip');assert.equal(options(s).length,2);act(s,1);
 assert.match(reading(s),/never touches/);assert.ok(s.clues.includes('sugar'));assert.equal(s.at,6);
});
