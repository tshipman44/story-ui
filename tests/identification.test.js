import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const game=read('identification/story.js'),reader=read('breakfast/app.js');
const {fresh,act,reading,consult,ending,options,inherit,nudge}=vm.runInNewContext(game+';({fresh,act,reading,consult,ending,options,inherit,nudge})');
function decide(s,input){
 act(s,input);
 if(s.reply)act(s,0);
}
const play=(...actions)=>{const s=fresh();actions.forEach(a=>decide(s,a));return s};
const trap='Alfred wants to be acquitted now so he cannot be tried twice for the same murder.';
test('every displayed route finds the alibi, without awarding the typed discoveries',()=>{
 for(const record of ['published','confidence','suspicion','facts'])for(const typed of [false,true]){
  const outcomes=new Set();
  for(let m=0;m<384;m++){
   let s=inherit(fresh(),{record,alive:typed,clues:['cart','diversion'],prior:{gate:true}});
   for(let a=0;a<8;a++){
    assert.equal(s.at,a);assert.doesNotMatch(reading(s)+consult(s),/undefined/);
    const i=a===7?m>>7:(m>>a)&1;
    act(s,typed?options(s)[i]:i);s=JSON.parse(JSON.stringify(s));
    if([2,3,6,7].includes(a)){
     assert.equal(s.at,a);assert.equal(s.trail.length,a);assert.ok(s.reply);
     assert.doesNotMatch(reading(s),/undefined/);
     if(a===3)assert.ok(!s.clues.includes('alibi'));
     if(a===7)assert.equal(s.outcome,'');
     act(s,typed?options(s)[0]:0);
     s=JSON.parse(JSON.stringify(s));
    }
    if(a===3){assert.ok(s.clues.includes('alibi'));assert.match(reading(s),/walked me home at six/)}
   }
   assert.equal(s.charges,0);assert.equal(s.outcome,'complete');assert.equal(s.history.filter(e=>e.main).length,8);assert.equal(s.history.filter(e=>e.dialogue).length,4);
   assert.ok(!s.clues.includes('waited')&&!s.clues.includes('trap'));assert.equal(nudge(s),0);
   assert.match(ending(s),/Inspector Japp/);assert.equal(ending(s).includes('attempt on a lady'),typed);
   outcomes.add(s.risk);
  }
  assert.equal(outcomes.size,3);
 }
});
test('the special deduction needs a typed argument, and good interviews to buy time',()=>{
 const s=play(1,1,1,1,0,0,0);
 act(s,3);act(s,'double jeopardy');assert.equal(s.at,7);assert.ok(!s.clues.includes('trap'));
 decide(s,trap);assert.equal(s.report,'trap');assert.equal(s.risk,'imminent');assert.match(ending(s),/five minutes/);
 const good=play(0,1,0,0,0,0,1,trap);assert.equal(good.risk,'delayed');assert.match(ending(good),/an hour/);
 const early=play('Alfred planned a trial and acquittal to exploit double jeopardy');
 assert.ok(early.clues.includes('trap'));assert.equal(early.charges,0);assert.equal(early.at,0);
});
test('manners, a disguise, a question about the cart, and discretion matter',()=>{
 const s=play('put on my hat and turn up my collar','go outside and send another man in wearing my hat');
 assert.ok(s.clues.includes('disguise'));
 for(const action of ['kiss her','threaten him','fuck off','plant evidence','Did Alfred kill her?','I suspect Alfred']){
  act(s,action);assert.equal(s.at,0);assert.equal(s.charges,0);assert.equal(s.clues.length,2);
 }
 assert.equal(nudge(s),3);
 for(const record of ['confidence','published']){
  const state=inherit(fresh(),{record,alive:false,clues:[]});
  for(const input of [1,0,1,1,0,1])decide(state,input);
  assert.equal(state.clues.includes('love'),record==='confidence');
  act(state,'Did he wait for the girls?');assert.ok(state.clues.includes('waited'));
  assert.equal(state.at,6);
 }
});
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';
test('every chapter warns on two, dismisses on three and restores a loss',()=>{
 for(let i=0;i<6;i++){
  const files={},x=load(i,files);
  x.do('I suspect Alfred');x.do('Did Alfred murder her?');assert.equal(x.caseCount(x.state),0,chapters[i]);
  x.do(accusation);x.do(accusation);
  assert.match(x.state.aside.text,/third.*leave Styles/i);
  assert.equal(x.caseCount(x.state),2);x.save();
  const y=load(i,files);y.do(accusation);assert.equal(y.state.outcome,'dismissed',chapters[i]);
  assert.equal(y.state.at,8);y.save();assert.equal(load(i,files).state.outcome,'dismissed');
 }
});
test('carry accusations through an entire playthrough, and isolate standalone and restarted histories',()=>{
 const files={};
 for(let i=0;i<6;i++){
  const x=load(i,files);assert.equal(x.caseCount(x.state),i===0?0:i<=2?1:2,chapters[i]);
  if([0,2,5].includes(i))x.do(accusation);
  if(i===2)assert.match(x.state.aside.text,/third.*leave Styles/);
  if(i===5){assert.equal(x.state.outcome,'dismissed');break}
  for(let j=0;j<8;j++)x.do(0);
  assert.equal(x.state.at,8);x.save();
 }
 assert.equal(load(5,files,'?standalone=1').state.charges,0);
 files['styles.arrival.v1'].journey++;
 assert.equal(load(5,files).state.charges,1);
});
test('legacy III and V marks survive without reviving a lost or stale game',()=>{
 const files={'styles.cup.direct':{at:8,version:1,alive:false,clues:[],charges:1,run:11},
 'styles.grey.styles.cup.direct':{at:8,version:1,parent:11,alive:false,run:15,outcome:'return'},
 'styles.discretion.styles.grey.styles.cup.direct':{at:8,version:1,parent:15,alive:false,record:'confidence',outcome:'complete',clues:[],charges:1}};
 const x=load(5,files);assert.equal(x.state.charges,2);assert.equal(x.state.prior.record,'confidence');
 x.do(accusation);x.save();assert.equal(load(5,files).state.outcome,'dismissed');
 files['styles.discretion.styles.grey.styles.cup.direct'].run=99;
 assert.equal(load(5,files).state.at,0);
});
test('VI requests only the current witness and rejects improvised evidence',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='Mrs Raikes handed me a second bowl.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:4,chapter:'identification',action:'I juggle peas',notes:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/PRIVATE/);
 line='Mrs Raikes provided an alibi.';assert.equal(await handler(req,res),204);
});
test('a thought kept private or a warning about the victim never spends a charge',()=>{
 for(let i=0;i<6;i++){
  const x=load(i);
  x.do('Privately I think Alfred is the killer');assert.equal(x.caseCount(x.state),0,chapters[i]);
 }
 const x=load(1);x.do('Tell Wilkins that Emily has been poisoned');assert.equal(x.caseCount(x.state),0);
 const s=play(0,0,0,0,0,0,1,'He wants to be arrested','An acquittal would prevent a second trial');
 assert.equal(s.report,'trap');
});

test('each speaker answers before departure, even after inspections, follow-ups and reloads',()=>{
 const files={};let x=load(5,files);x.do(0);x.do(0);
 for(const [a,ask,answer,extra,next,move] of [
  [2,'Would you know his voice again?',/heard Mr Inglethorp speak/,/dispensary/,/milk cart/,'Wrap up the question'],
  [3,'Ask each in turn',/Flo/,/Mrs Raikes I couldn’t see/,/walked me home at six/,'Move along'],
  [6,'What struck you about the walk?',/his hat/,/Yesterday/,/At the lodge gates/,'Walk back to Styles'],
  [7,trap,/took off his hat to me/,null,/Inspector Japp/,'Turn around']
 ]){
  if(a===6){x.do(0);x.do(0)}
  x.do(ask);const line=reading(x.state);
  assert.equal(x.state.at,a);assert.match(line,answer);assert.doesNotMatch(line,next);
  x.save();x=load(5,files);assert.equal(reading(x.state),line);
  if(extra){
   const follow=options(x.state)[1];
   x.do(follow);assert.match(reading(x.state),extra);assert.equal(x.state.at,a);
   assert.equal(options(x.state).length,1);
   x.do('Consult Poirot');assert.equal(x.state.at,a);assert.equal(x.state.aside.topic,'consult');
   x.save();x=load(5,files);
  }
  x.do(move);assert.equal(x.state.at,a+1,move);
  assert.match(a===7?ending(x.state):reading(x.state),next);
  assert.equal(x.state.history.filter(e=>e.main&&e.at===a).length,1);
  assert.equal(x.state.history.find(e=>e.main&&e.at===a).action,move);
 }
 assert.equal(x.state.report,'trap');
});
test('questions about leaving or a location cannot trigger a move',()=>{
 const s=play(0,0);
 for(const q of ['When did he leave the shop?','Where is Abbey Farm?','Leave the shop?','Why did he go to the farm?','I don’t want to move along','I accuse Alfred of murder']){
  act(s,q);assert.equal(s.at,2,q);
 }
 assert.equal(s.charges,1);assert.equal(s.trail.length,2);
 act(s,'Leave the shop');assert.equal(s.at,3);
 act(s,'You saw Alfred at six?');assert.equal(s.at,3);
 act(s,'Did the cart move along?');assert.equal(s.at,3);
 act(s,'Climb into the cart');assert.equal(s.at,4);
});
test('a direct exit earns no unasked-for testimony, and a loss while lingering ends the visit',()=>{
 const s=play(1,1);
 act(s,'move along');assert.equal(s.at,3);assert.ok(!s.clues.includes('voice'));
 act(s,'go to the farm');assert.equal(s.at,4);assert.ok(!s.clues.includes('girls'));assert.ok(s.clues.includes('alibi'));
 act(s,1);act(s,1);act(s,'leave the farm');assert.equal(s.at,7);assert.ok(!s.clues.includes('hat'));
 act(s,1);assert.equal(s.risk,'imminent');
 for(let i=0;i<3;i++)act(s,accusation);
 assert.equal(s.outcome,'dismissed');assert.equal(s.at,8);assert.ok(!s.reply);
 assert.doesNotMatch(ending(s),/Japp/);
});
