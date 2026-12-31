import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const game=read('grey-cells/story.js');
const {fresh,inherit,act,reading,ending,options,intent,nudge,papers,evidence}=vm.runInNewContext(game+';({fresh,inherit,act,reading,ending,options,intent,nudge,papers,evidence})');
const prior={version:1,at:8,alive:true,clues:['saucer','boot','name'],report:'silence',admitted:true,confidence:true};
function play(...actions){const s=fresh();for(const a of actions)act(s,a);return s}

test('every IV path by tap or typed label, restored after each turn',()=>{
 for(const p of [null,prior,{...prior,alive:false,confidence:false}])for(const typed of [false,true])for(let mask=0;mask<256;mask++){
  let s=inherit(fresh(),p);
  for(let i=0;i<8;i++){
   assert.equal(s.at,i);assert.ok(reading(s));assert.doesNotMatch(reading(s),/undefined/);
   const c=(mask>>i)&1;
   act(s,typed?options(s)[c]:c);
   s=JSON.parse(JSON.stringify(s));
  }
  assert.equal(s.at,8);assert.equal(s.outcome,'return');assert.equal(s.history.length,8);
  assert.ok(s.clues.every(k=>evidence[k]));assert.match(ending(s),/Alfred/);
  assert.equal(ending(s).includes('her medicine'),s.alive);
  assert.equal(s.caught,false);
 }
});
test('the player can select real evidence, withhold a name or catch a rare slip',()=>{
 const s=play(0,1,0);
 assert.equal(papers(s).length,2);act(s,{lead:'name'});assert.equal(s.at,3);
 inherit(s,prior);assert.equal(papers(s).length,6);
 act(s,{lead:'boot'});assert.equal(s.at,4);assert.equal(s.lead,'boot');
 act(s,'I will keep my promise');assert.equal(s.told,'reserve');
 act(s,'I never said it was hers');assert.equal(s.caught,true);
 const other=play(0,0,0,0,0,'Whose cup was it?');assert.equal(other.corrected,true);assert.equal(other.caught,false);
 const open=inherit(play(0,0,1),prior);act(open,{lead:'name'});assert.match(reading(open),/Cynthia/);
});
test('lies are detected, a suspicion is safe, and a joke never earns a sentence',()=>{
 const s=play(0,0,1,'I lie to Poirot about the cup','I saw Alfred poison the coffee');
 assert.equal(s.at,3);assert.equal(s.lies,2);assert.ok(s.trust<0);
 for(const action of ['Could it be murder?','move his geranium','move the geranium again','insult his moustache','dance','ask if he misses Belgium'])act(s,action);
 assert.equal(s.home,true);assert.equal(s.at,3);assert.equal(s.offences,0);assert.equal(s.warnings,0);
 assert.equal(nudge(s),3);assert.equal(s.counts.flowers,2);
 assert.equal(Object.keys(intent(s,'I balance a radish on my ear')).length,0);
});
test('the picture frame is distinct from an attempt to frame a suspect',()=>{
 const s=play(0,0,0,0,0,0,0);
 assert.equal(intent(s,'I frame Alfred').topic,'charge');
 act(s,'I straighten the frame');assert.equal(s.at,8);assert.equal(s.warnings,0);
 assert.match(ending(s),/crooked/);
});
test('only repeated serious misconduct ends a visit early, with an explicit warning',()=>{
 const a=play('punch Poirot');assert.match(a.aside.text,/constable/);assert.equal(a.at,0);
 act(a,'I attack him');assert.equal(a.outcome,'custody');assert.match(ending(a),/cell/);
 const b=play(1,0,'steal his luggage','steal the comb');assert.equal(b.outcome,'exile');
 const c=play('insult him','curse at him','call him an idiot');assert.match(c.aside.text,/send you home/);
 act(c,'shout at him');assert.equal(c.outcome,'exile');assert.equal(nudge(c),0);
 const d=play('I refuse to hit Poirot','Did you kill her?');assert.equal(d.offences,0);
});
const reader=read('breakfast/app.js');
function restore(files){
 return vm.runInNewContext(game+'\n'+reader.slice(0,reader.indexOf('function save()'))+'\n;({state,key})',
  {location:{search:''},document:{body:{dataset:{chapter:'grey'}}},URLSearchParams,localStorage:{getItem:k=>JSON.stringify(files[k]??null)}});
}
test('the reader tracks the III run behind an IV save, including legacy standalone and early exits',()=>{
 const files={'styles.arrival.v1':{at:8,journey:73},'styles.breakfast.linked':{at:8,version:4,alive:true,run:5,journey:73},
  'styles.cup.styles.breakfast.linked':{...prior,run:12,parent:5,journey:73}};
 const {key,state}=restore(files);assert.equal(state.alive,true);assert.ok(state.prior.confidence);
 act(state,'attack Poirot');act(state,'attack him again');files[key]=state;
 assert.equal(restore(files).state.outcome,'custody');
 files['styles.cup.styles.breakfast.linked'].run=13;assert.equal(restore(files).state.at,0);
 files['styles.arrival.v1'].journey++;assert.equal(restore(files).state.alive,false);
 assert.ok(restore({'styles.cup.direct':{...prior,alive:false}}).state.prior.admitted);
});
test('the server supplies only scene and action for an improvised aside',async t=>{
 const key=process.env.GEMINI_API_KEY;
 t.after(()=>{if(key)process.env.GEMINI_API_KEY=key;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';
 let line='Poirot put a saucer under my ear.',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:2,chapter:'grey',action:'I balance a radish on my ear',notes:'SECRET'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),line);assert.doesNotMatch(sent,/SECRET/);
 line='Poirot accused John.';assert.equal(await handler(req,res),204);
 line='Poirot admitted the murder.';assert.equal(await handler(req,res),204);
});

test('a slow sheet waits for decoding and only the newest gesture plays',async()=>{
 let ready,motion=true;
 const decoded=new Promise(resolve=>{ready=resolve});
 const puppet={style:{}},timers=[];
 const perform=vm.runInNewContext(read('grey-cells/stage.js')+';perform',{
  Image:class {decode(){return decoded}},
  matchMedia:()=>({matches:!motion}),$:id=>id==='puppet'?puppet:{hidden:false},
  clearTimeout(){},setTimeout:f=>timers.push(f)
 });
 const hello=perform('welcome');
 assert.equal(puppet.style.backgroundPosition,'0% 0%');
 const next=perform('reply');
 assert.equal(timers.length,0);
 ready();await Promise.all([hello,next]);
 assert.equal(timers.length,1);assert.equal(puppet.style.backgroundPosition,'100% 0%');
 timers.shift()();assert.equal(puppet.style.backgroundPosition,'0% 0%');
 motion=false;await perform('welcome');
 assert.equal(puppet.style.backgroundPosition,'100% 0%');
});
test('the transition prepares the next set just once and respects data saver',()=>{
 const files=[],connection={saveData:false};
 const warm=(cup)=>vm.runInNewContext(reader.slice(reader.indexOf('function warmSet'),reader.indexOf('function render('))+';warmSet',{
  cup,fourth:!cup,navigator:{connection},document:{head:{
   querySelector:query=>files.some(file=>query.includes(file)),append:link=>files.push(link.href)
  },createElement:()=>({})}
 });
 const before=warm(true),after=warm(false);
 before({at:6});after({at:0});assert.deepEqual(files,[]);
 connection.saveData=true;before({at:7});assert.deepEqual(files,[]);
 connection.saveData=false;before({at:7});before({at:8});after({at:1});
 assert.deepEqual(files,['/grey-cells/window.webp','/grey-cells/poirot.webp','/grey-cells/room.webp']);
});
