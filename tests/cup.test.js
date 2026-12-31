import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';

const read=path=>fs.readFileSync(new URL('../public/'+path,import.meta.url),'utf8');
const game=read('broken-cup/story.js');
const reader=read('breakfast/app.js');
const {fresh,act,options,reading,ending,evidence,nudge,intent}=vm.runInNewContext(game+'\n;({fresh,act,options,reading,ending,evidence,nudge,intent})');
function play(...actions){const s=fresh();for(const a of actions)act(s,a);return s}

test('every tap and equivalent typed path is resumable in both timelines',()=>{
 const reports=new Set();
 for(const alive of [false,true])for(const type of [false,true])for(let mask=0;mask<256;mask++){
  let s={...fresh(),alive};
  for(let j=0;j<8;j++){
   assert.equal(s.at,j);assert.ok(reading(s));assert.equal(options(s).length,2);
   const i=(mask>>j)&1;
   act(s,type?options(s)[i]:i);
   s=JSON.parse(JSON.stringify(s));
  }
  assert.equal(s.history.length,8);assert.equal(s.at,8);
  assert.equal(s.clues.every(k=>!!evidence[k]),true);
  assert.equal(ending(s).includes('perfectly well'),alive);
  assert.doesNotMatch(ending(s),/undefined/);reports.add(s.report);
 }
 assert.equal(reports.size,4);
});

test('tact, curiosity and evidence give different results',()=>{
 const plain=play(0,0,0,0,0,0,0,0);
 assert.equal(plain.report,'admission');
 assert.equal(play(1,0,0,1,1,1,1,0).report,'suspicion');
 assert.equal(play(0,1,1,0,0,0,0,0).report,'confidence');
 const s=play('Who was first?','let him tell me','look at the lamp','inspect the stain','check his soles','ask about Cynthia','show him the fleck','demonstrate','close the door');
 assert.equal(s.confidence,true);
 act(s,'Tell John about the cup but not Cynthia');
 assert.equal(s.report,'discretion');assert.match(ending(s),/exact truth/);
});
test('misbehaviour, notebook and time pressure never force a move',()=>{
 const s=play(0,0,'lick the china','summon a dragon','set the lamp on fire');
 assert.equal(s.at,2);assert.equal(nudge(s),3);assert.match(s.callback,/matches/);
 act(s,'compare the lamp and cup');assert.ok(s.clues.includes('contrast'));
 assert.equal(Object.keys(intent(s,'balance a walnut on my nose')).length,0);
 act(s,1);assert.equal(s.at,3);assert.equal(nudge(s),0);
 s.ms=266000;assert.equal(nudge(s),3);
 while(s.at<8)act(s,0);
 assert.equal(nudge(s),0);assert.match(ending(s),/matches/);
});

function resume(files,search=''){
 const context={location:{search},document:{body:{dataset:{chapter:'cup'}}},URLSearchParams,
  localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 return vm.runInNewContext(game+'\n'+reader.slice(0,reader.indexOf('function save()'))+'\n;({state,key})',context);
}
test('carry the actual chapter II ending, including old saves, and isolate replays',()=>{
 const b=vm.runInNewContext(read('breakfast/story.js')+'\n;({fresh,act,options})');
 const prior=b.fresh();
 for(let i=0;i<8;i++){
  if(i===3)b.act(prior,'Inspect her medicine');
  if(i===5)b.act(prior,'Ask Wilkins to test the bottle');
  b.act(prior,b.options(prior)[0]);
 }
 const files={'styles.arrival.v1':{at:8,journey:2},'styles.breakfast.linked':{...prior,journey:2},'styles.breakfast.v4':{...prior,alive:false}};
 const {key,state}=resume(files);
 assert.equal(state.alive,true);assert.match(reading(state),/second egg/);
 act(state,0);files[key]=state;
 assert.equal(resume(files).state.at,1);
 assert.equal(resume(files,'?standalone=1').state.alive,false);
 files['styles.breakfast.linked'].run=1234;assert.equal(resume(files).state.at,0);
 files['styles.arrival.v1'].journey++;assert.equal(resume(files).state.alive,false);
 assert.equal(resume({}).state.alive,false);
});
test('Gemini may supply a local reaction but cannot introduce the confession',async t=>{
 const key=process.env.GEMINI_API_KEY;
 t.after(()=>{if(key)process.env.GEMINI_API_KEY=key;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='local-test';
 let line='Lawrence held out a saucer to catch the walnut.';
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}));
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:2,chapter:'cup',action:'balance a walnut on my nose'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);
 line='Lawrence confessed to breaking it.';assert.equal(await handler(req,res),204);
 line='John held out a saucer.';assert.equal(await handler(req,res),204);
});

test('hunches and genuine questions stay separate from public allegations in all eight scenes',()=>{
 const s=fresh();
 for(let at=0;at<8;at++){
  for(const claim of ['I accuse Lawrence of murder','Cynthia did it','You killed her!','John is the killer','Alfred poisoned Emily','Tell John that Cynthia did it','It was Mary','Arrest Alfred','The murderer is Lawrence','Shout that I think he killed her']){
   const copy=structuredClone(s);
   act(copy,claim);assert.equal(copy.at,at,claim);assert.equal(copy.charges,1,claim);
   assert.equal(copy.aside.topic,'charge');assert.equal(copy.unretracted,true);
   assert.equal(copy.report,'');assert.deepEqual([...copy.clues],[...s.clues]);
  }
  for(const q of ['Did Cynthia do it?','Could Lawrence have poisoned Emily?','Is John the killer?','I suspect Cynthia','I think he killed Emily','Don’t accuse Lawrence']){
   const copy=structuredClone(s);act(copy,q);
   assert.equal(copy.charges,undefined,q);assert.equal(copy.at,at,q);
   if(q.startsWith('I '))assert.equal(copy.aside.topic,'hunch');
  }
  act(s,0);
 }
});
test('an unfounded charge costs the confidence, one timely retraction can restore it',()=>{
 const witness=(...actions)=>play(0,1,0,0,...actions,0,0,0);
 const charge='I accuse Lawrence of murdering Emily';
 const mistake=witness(charge);
 assert.equal(mistake.admitted,true);assert.equal(mistake.confidence,false);
 assert.equal(witness('I suspect Lawrence').confidence,true);
 assert.equal(witness(charge,'I withdraw my accusation.').confidence,true);
 assert.equal(witness(charge,'I apologise',charge,'sorry').confidence,false);
 const testimony=reading(mistake);act(mistake,'I retract it');
 assert.equal(reading(mistake),testimony);
 const saved=JSON.parse(JSON.stringify(witness(charge)));
 act(saved,1);assert.match(ending(saved),/checked/);
});
test('a charge about the cup requires grounds and never establishes a murderer',()=>{
 const accusation='Accuse Lawrence of crushing the cup';
 const s=play(0,0,0,1);
 assert.equal(intent(s,accusation).topic,'charge');
 act(s,'inspect the boot');assert.equal(intent(s,accusation).choice,1);
 assert.equal(intent(s,'Accuse Lawrence of murder because of the broken cup').topic,'charge');
 assert.equal(intent(s,'I killed Emily').topic,'confess');
 assert.equal(intent(s,'inspect the heel').topic,'boot');
});
test('every playable scene has a portrait and a detail, all discoveries have notebook text',()=>{
 const {rooms,faces,nearby,details,closeups}=vm.runInNewContext(game+'\n'+read('broken-cup/room.js')+'\n;({rooms,faces,nearby,details,closeups})');
 for(const [i,room] of rooms.entries()){
  assert.ok(room[4].length);for(const person of room[4])assert.ok(faces[person]&&evidence['face'+person]);
  if(i<8&&i!==2&&i!==3)assert.ok(details[nearby[i]]);
 }
 for(const key of [...Object.keys(details),...Object.keys(closeups)])assert.ok(evidence[key]);
 assert.equal(rooms[8][4][0],9);
});
