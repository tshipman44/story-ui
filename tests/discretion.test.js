import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const game=read('discretion/story.js'),reader=read('breakfast/app.js');
const {fresh,act,intent,reading,options,ending,evidence,consult,inherit,nudge}=vm.runInNewContext(game+';({fresh,act,intent,reading,options,ending,evidence,consult,inherit,nudge})');
const visit={version:1,at:8,outcome:'return',alive:true,trust:1,caught:true,prior:{report:'confidence'},run:50};
function play(...inputs){const s=fresh();for(const input of inputs)act(s,input);return s}
test('V plays through all 256 paths by touch and typed choices, with or without prior outcomes',()=>{
 for(const prior of [null,visit,{...visit,alive:false,told:'reserve',trust:-1}])for(const typed of [true,false])for(let mask=0;mask<256;mask++){
  let s=fresh();if(prior)inherit(s,prior,{clues:['money','john']});
  for(let j=0;j<8;j++){
   assert.equal(s.at,j);assert.ok(reading(s));assert.doesNotMatch(reading(s)+consult(s),/undefined/);
   const i=mask>>j&1;act(s,typed?options(s)[i]:i);s=JSON.parse(JSON.stringify(s));
  }
  assert.equal(s.at,8);assert.equal(s.outcome,'complete');assert.equal(s.charges,0);
  assert.equal(s.history.length,8);assert.ok(s.clues.every(k=>evidence[k]));
  assert.match(ending(s),/Alfred Inglethorp/);assert.equal(nudge(s),0);
  assert.ok(!s.clues.includes('glance'));assert.ok(!s.clues.includes('diversion'));
 }
});
test('a clear in-world warning precedes a loss on the third unsupported charge',()=>{
 const s=play('I accuse Alfred of murder',0,'Mary did it');
 assert.match(s.aside.text,/two accusations without evidence.*third.*leave Styles/i);assert.equal(s.at,1);
 act(s,'I retract my accusation');assert.equal(s.charges,2);
 act(s,'arrest John');assert.equal(s.at,8);assert.equal(s.outcome,'dismissed');assert.equal(s.trail.length,1);
 assert.equal(s.charges,3);assert.match(ending(s),/station/);assert.doesNotMatch(ending(s),/register/);
 act(s,0);assert.equal(s.outcome,'dismissed');
});
test('speculation, restraint, a bluff and a supported objection leave all three chances',()=>{
 const s=play(1,0,0);
 for(const q of ['I think John did it','Did Mrs Raikes kill her?','Could it have been murder?','I suspect Alfred','He is not the murderer','I refuse to accuse Mary','I wonder whether he lied','I suspect but do not accuse him']){
  act(s,q);assert.equal(s.charges,0,q);assert.equal(s.at,3,q);
 }
 act(s,'I bluff that both dairymaids saw you and spoke to the police');
 assert.ok(s.clues.includes('cart'));assert.equal(s.at,3);assert.ok(s.bluffed);
 act(s,'I accuse you of lying about the witnesses');assert.equal(s.aside.topic,'challenge');
 assert.equal(s.charges,0);assert.equal(nudge(s),3);
 act(s,'I accuse Alfred of murder because the girls saw him');assert.equal(s.charges,1);
});
test('a private conversation can earn a confidence and an unmarked gesture changes the options for discovery',()=>{
 const closed=play(0,0,0,0,0,1,0),open=play(0,0,0,0,0,0,0);
 assert.ok(!closed.confided&&open.confided);
 act(open,'I accuse John of having an affair with Mrs Raikes');assert.equal(open.charges,0);
 const s=play(0,0,0,1,'Nice beard');
 assert.equal(s.at,4);assert.ok(!s.clues.includes('glance'));
 act(s,'Why did you stop stroking your beard?');assert.ok(s.clues.includes('glance'));
 act(s,'Why did John shake his head?');assert.ok(s.clues.includes('diversion'));
 act(s,1);act(s,0);act(s,1);
 assert.ok(s.confided);act(s,0);assert.equal(s.record,'confidence');
 assert.doesNotMatch(consult(s),/Thursdays/);
});
test('physical comedy can yield evidence, threats and intimate acts cannot',()=>{
 const s=fresh();
 for(const q of ['kiss him','I threaten him','I punch Alfred','fuck off','I undress','I forge a confession',"I’m going to kill you", "I’ll poison Alfred", 'I kill him']){
  act(s,q);assert.equal(s.charges,0,q);assert.equal(s.at,0,q);assert.equal(s.clues.length,0,q);
  assert.ok(['rebuff','threat','language','forge'].includes(s.aside.topic),q);
 }
 act(s,'throw Alfred’s hat over the hedge');assert.ok(s.clues.includes('hat'));assert.match(s.aside.text,/retrieving/);
});
test('Poirot waits until consulted, remembers discretion and offers an optional debrief',()=>{
 const s=inherit(fresh(),visit);assert.match(reading(s),/medicine/);
 for(const choice of [0,0,0,0,0,0,0])act(s,choice);
 assert.ok(!s.confided);
 const snapshot=JSON.stringify(s);assert.ok(consult(s));assert.equal(JSON.stringify(s),snapshot);
 act(s,1);assert.equal(s.record,'suspicion');assert.match(ending(s),/thanked me/);
});
function restore(files){
 return vm.runInNewContext(game+'\n'+reader.slice(0,reader.indexOf('function save()'))+'\n;({state,key})',
  {location:{search:''},document:{body:{dataset:{chapter:'discretion'}}},URLSearchParams,localStorage:{getItem:k=>JSON.stringify(files[k]??null)}});
}
test('V restores the right IV interview including legacy saves, and an early loss stays lost',()=>{
 const files={'styles.arrival.v1':{at:8,journey:5,clues:['money','face8']},'styles.breakfast.linked':{at:8,version:4,alive:true,run:8,journey:5},
  'styles.cup.styles.breakfast.linked':{version:1,at:8,parent:8,run:32,clues:[],alive:true,journey:5},
  'styles.grey.styles.cup.styles.breakfast.linked':{...visit,parent:32,journey:5}};
 const {state,key}=restore(files);assert.ok(state.alive&&state.prior.gate&&state.prior.debt);
 for(let i=0;i<3;i++)act(state,'Alfred is guilty');
 files[key]=state;assert.equal(restore(files).state.outcome,'dismissed');
 files['styles.grey.styles.cup.styles.breakfast.linked'].run=51;assert.equal(restore(files).state.at,0);
 files['styles.grey.styles.cup.styles.breakfast.linked'].outcome='exile';assert.equal(restore(files).key,'styles.discretion.direct');
 assert.ok(restore({'styles.grey.direct':{...visit,run:undefined,alive:false}}).state.prior.impressed);
});
test('the optional model sees only the scene and action and cannot invent testimony',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='Alfred politely declined my invitation to dance.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:3,chapter:'discretion',action:'I dance a jig',notes:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/PRIVATE/);
 line='Alfred confessed to an affair.';assert.equal(await handler(req,res),204);
 req.body.scene=7;line='John contemplated my hat.';assert.equal(await handler(req,res),line);
});

test('a late bluff adds evidence without rewriting the interview above it',()=>{
 const s=play(0,0,0,0),before=reading(s);
 act(s,'Both girls saw you by the cart');
 assert.ok(s.clues.includes('cart'));assert.equal(reading(s),before);
});
test('sending for John leaves room for Alfred to volunteer his story before the door opens',()=>{
 for(const request of [1,'Ask Alfred to send in John','Send for John','Please fetch Mr Cavendish','Can I speak with John?','Thank him and ask him to send John in.']){
  const s=play(0,0);
  assert.match(reading(s),/signature on some telegrams/);
  assert.match(options(s)[1],/send John in/);
  act(s,request);assert.equal(s.at,3);assert.ok(s.sentForJohn,request);
  assert.match(reading(s),/I had never heard of it[^]*There was a knock/);
  assert.doesNotMatch(reading(s),/Did anybody see you/);
  const resumed=JSON.parse(JSON.stringify(s));
  act(resumed,request===1?0:'Let John in');
  assert.equal(resumed.at,4);assert.match(reading(resumed),/I opened the door.*\n“You wanted me, Hastings/);
  assert.ok(resumed.clues.includes('walk'));assert.ok(!resumed.clues.includes('cart'));
  act(resumed,1);act(resumed,0);act(resumed,0);
  assert.ok(resumed.confided);
 }
});
test('pressing Alfred and waiting for John both support the bluff and a typed follow-up',()=>{
 for(const request of [0,1,'Ask him to take me through yesterday, backwards.']){
  const s=play(0,0,request);
  if(request!==1)assert.match(reading(s),/Did anybody see you[^]*knock[^]*called John/);
  if(typeof request==='string')assert.match(reading(s),/went backwards/);
  const bluff=JSON.parse(JSON.stringify(s));act(bluff,1);
  assert.match(reading(bluff),/I had invented both girls/);
  assert.ok(bluff.clues.includes('cart'));
  act(s,'You said we');assert.match(reading(s),/There was a lady with me/);
  assert.match(reading(s),/John came in.*telegrams/);
 }
});
