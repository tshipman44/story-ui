import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const reader=read('breakfast/app.js');
const {fresh,act,options,inherit,reading,consult,ending,voiceVII,nudge,hourVII,premiseVII}=vm.runInNewContext(read('five-minutes/story.js')+';({fresh,act,options,inherit,reading,consult,ending,voiceVII,nudge,hourVII,premiseVII})');
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification','five-minutes'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification','five-minutes'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';

function start(risk='urgent',clues=[],alive=false){
 return inherit(fresh(),{risk,clues,alive,prior:{record:'facts'}});
}
test('every VII button route survives a restore, and typed choices match without revealing the hidden inference',()=>{
 const outcomes=new Set();
 function explore(s){
  if(s.at===8){
   assert.equal(s.outcome,'complete');assert.equal(s.history.filter(e=>e.main).length,8);
   assert.match(ending(s),/Twice/);outcomes.add(s.arrest);
   assert.equal(s.clues.includes('slip'),false);return;
  }
  assert.doesNotMatch(reading(s)+consult(s),/undefined|NaN/);
  assert.equal(s.at,s.trail.length);
  assert.ok(s.history.length<12);
  if(s.at===6&&s.arrest==='arrest')assert.equal(reading(s).includes('attempted'),s.alive);
  for(const [i,label] of options(s).entries()){
   const a=structuredClone(s),b=structuredClone(s);
   act(a,i);act(b,label);
   assert.equal(JSON.stringify(a),JSON.stringify(b),label);
   explore(JSON.parse(JSON.stringify(a)));
  }
 }
 for(const risk of ['delayed','urgent','imminent'])for(const alive of [false,true])
 for(const clues of [[],['voice','love','girls','trap','waited']])explore(start(risk,clues,alive));
 assert.equal(outcomes.size,3);
});
test('discretion, timing, proof, impatient interruptions and private suspicions are independent',()=>{
 const x=start('urgent',['girls','love']);
 for(const a of [1,0,'Tell Alfred the girls are enough without naming Mrs Raikes','Alfred wants to be arrested for double jeopardy','Did John murder her?','I suspect Alfred'])act(x,a);
 assert.ok(x.clues.includes('slip')&&x.clues.includes('trap'));
 assert.equal(x.charges,0);assert.equal(x.proof,0);assert.equal(x.at,2);
 for(const a of [0,1])act(x,a);
 const y=structuredClone(x);
 for(const a of [0,0])act(x,a);
 for(const a of [1,'punch Alfred','kiss him','forge the register',0])act(y,a);
 assert.equal(x.disclosed,false);assert.equal(y.disclosed,true);
 assert.equal(x.arrest,'delay');assert.equal(y.arrest,'question');
 act(x,'Follow Poirot upstairs');act(x,'leave my post');act(x,0);
 assert.match(ending(x),/boots/);
 const z=start('delayed');assert.equal(voiceVII(z),1);
 for(const a of [0,0,'Tell Alfred the girls alone will do'])act(z,a);
 assert.match(z.aside.text,/Already/);
 z.ms=300000;assert.equal(nudge(z),3);assert.equal(z.delays,0);
});
test('link from a completed VI carries evidence and warnings, replaces stale runs and excludes losses',()=>{
 const files={},a=load(5,files);
 a.do(accusation);
 for(let i=0;i<8;i++){a.do(0);if(a.state.reply)a.do(0)}
 assert.equal(a.state.outcome,'complete');a.save();
 const b=load(6,files);assert.equal(b.state.risk,a.state.risk);assert.ok(b.state.clues.includes('girls'));
 assert.equal(b.state.charges,1);
 b.do(0);b.do(0);b.do(accusation);assert.match(b.state.aside.text,/third.*leave Styles/);b.save();
 const c=load(6,files);assert.equal(c.state.charges,2);c.do(accusation);c.save();
 assert.equal(load(6,files).state.outcome,'dismissed');
 files[a.key].run++;assert.equal(load(6,files).state.at,0);
 files[a.key].outcome='dismissed';assert.equal(load(6,files).state.charges,0);
});
test('old VI saves with no run id and pre-existing waiting state remain playable',()=>{
 const files={'styles.identification.direct':{version:1,at:8,clues:['voice'],risk:'imminent',alive:false,outcome:'complete'}};
 const x=load(6,files);for(let i=0;i<8;i++)x.do(0);x.save();
 const y=load(6,files);assert.equal(y.state.waiting,true);y.do(0);
 assert.equal(y.state.at,8);assert.equal(y.state.risk,'imminent');
});
test('minutes aside requests send just the authorised speaker and reject invented evidence',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='Japp corrected the angle of his hat.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:0,chapter:'minutes',action:'I do a jig',notes:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/PRIVATE/);
 line='Japp had arrested him.';assert.equal(await handler(req,res),204);
 line='Poirot inclined his head.';assert.equal(await handler(req,res),204);
});
test('stage can load before the shared reader on a cold visit',()=>{
 const listeners=()=>{},context={document:{getElementById:()=>({addEventListener:listeners})},window:{addEventListener:listeners},innerWidth:390,addEventListener:listeners};
 const stage=vm.runInNewContext(read('five-minutes/story.js')+'\n'+read('five-minutes/stage.js')+'\n;stagePicture(fresh())',context);
 assert.equal(stage,'five-minutes/japp');
});
test('a private report can be typed and action pressure cannot be triggered by reading',()=>{
 const a=start('urgent');for(const i of [0,0,0,0,0])act(a,i);
 a.ms=350000;
 act(a,'Give Japp the facts about Mrs Raikes privately');
 assert.equal(a.arrest,'delay');assert.equal(a.disclosed,false);
 assert.equal(a.delays,0);
});

test('the title belongs to each opening, and the watch agrees with the dialogue',()=>{
 const clock=s=>{const [h,m,period]=hourVII(s).split(/[. ]/);return ((+h%12)+(period==='pm'?12:0))*60+Number(m)};
 for(const risk of ['urgent','imminent','delayed']){
  const s=start(risk),gate=clock(s);
  assert.match(reading(s),/five minutes/i);
  assert.match(premiseVII(s),/five minutes/i);
  if(risk==='imminent')assert.match(reading(s),/five to twelve/);
  if(risk==='urgent')assert.match(reading(s),/in private, Inspector/);
  if(risk==='delayed')assert.match(reading(s),/If possible, nothing/);
  act(s,0);
  if(risk==='urgent'){
   assert.equal(clock(s)-gate,5);
   assert.match(reading(s),/compliments to Mrs Raikes/);
  }
  if(risk==='imminent')assert.match(reading(s),/Four minutes/);
  while(s.at<5)act(s,0);
  if(risk==='delayed')assert.equal(clock(s)-gate,60);
  if(risk==='imminent')assert.match(reading(s),/One minute/);
  act(s,1);
  if(risk==='imminent')assert.equal(clock(s)-gate,5);
  act(s,0);
  const before=clock(s);
  assert.match(reading(s),/five minutes/i);
  s.ms+=360000;assert.equal(clock(s),before);
  act(s,1);assert.equal(clock(s)-before,5);
  assert.match(reading(s),/five minutes later/);
  act(s,0);assert.equal(clock(s)-before,5);
  assert.match(ending(s),/Twice/);
 }
});
test('the speaker, the witness and the extent of Hastings’s knowledge are explicit',()=>{
 for(const risk of ['urgent','imminent']){
  const s=start(risk);
  assert.match(options(s)[0],/^Ask Japp to check whether Mace/);
  assert.match(options(s)[1],/Japp/);
  assert.match(options(start(risk,['voice']))[0],/^Tell Japp that Mace/);
  act(s,'Ask Japp whether Mace knew the voice');assert.equal(s.proof,1);
  act(s,0);assert.match(options(s)[1],/Alfred/);
 }
 const d=start('delayed');
 act(d,'Ask Japp whether Mace knew Alfred’s voice');
 assert.equal(d.at,0);assert.match(d.aside.text,/Abbey Farm/);
 act(d,'ask Poirot why an hour matters');act(d,0);act(d,0);act(d,0);
 assert.match(options(d)[0],/^Wait for Japp/);
 act(d,0);act(d,0);act(d,0);act(d,0);
 act(d,'Tell Poirot I heard nothing');
 assert.equal(d.trail[7],0);
});
