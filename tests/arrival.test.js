import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';

function load(which) {
 const source=fs.readFileSync(new URL('../public/'+which+'/story.js',import.meta.url),'utf8');
 return vm.runInNewContext(source+';({fresh,act,note,evidence,reading,options,intent,nudge,ending,rooms})');
}
const a=load('arrival');
test('every itinerary completes by tapping or typing, including after interruptions and restores',()=>{
 const results=new Set();
 for(const mode of ['tap','type','detour']){
  for(let mask=0;mask<256;mask++){
   let s=a.fresh();
   for(let j=0;j<8;j++){
    assert.equal(s.at,j);
    assert.ok(a.reading(s).length);
    const choice=mask>>j&1;
    const label=a.options(s)[choice];
    assert.equal(a.intent(s,label).choice,choice);
    if(mode==='detour'&&j===0){
      for (const line of ['I eat the letter','I summon a dragon','I perform a waltz'])a.act(s,line);
      assert.equal(a.nudge(s),3);assert.equal(s.at,j);
    }
    a.act(s,mode==='type'?label:choice);
    assert.ok(s.clues.every(k=>a.evidence[k]));
    s=JSON.parse(JSON.stringify(s));
   }
   assert.equal(s.at,8);assert.equal(a.nudge(s),0);
   assert.doesNotMatch(a.ending(s),/undefined/);
   if(mode==='detour')assert.match(a.ending(s),/repertoire/);
   results.add(a.ending(s));
  }
 }
 assert.ok(results.size>=6);
 assert.deepEqual([...new Set(a.rooms.flatMap(r=>r[4]))].sort(),[0,1,2,3,4,5,6,7,8]);
});

test('a remembered detail earns a private disclosure, while a fresh puzzle has its own choices',()=>{
 const s=a.fresh();
 a.act(s,'What are those sums on my ticket?');
 assert.ok(s.clues.includes('face0'));
 for(const item of ['I promise', 'Help in the garden', 'I want to be a detective', 'Ask Evie about murder', 'sit with Cynthia', 'Call down to Lawrence','I give my word'])a.act(s,item);
 assert.equal(s.at,7);
 a.act(s,'Ask John about the figures on my railway ticket');
 assert.ok(s.clues.includes('loan'));a.act(s,0);assert.match(a.ending(s),/borrow/);
 const b=load('breakfast'),next=b.fresh();
 assert.equal(next.history.length,0);
 for(let j=0;j<8;j++){
  if(j===3)b.act(next,'Inspect her medicine');
  if(j===5)b.act(next,'Ask Wilkins to test the bottle');
  b.act(next,b.options(next)[0]);
 }
 assert.equal(next.alive,true);
});

test('the same action goes to a different witness in each chapter', async t=>{
 const key=process.env.GEMINI_API_KEY;
 t.after(()=>{if(key)process.env.GEMINI_API_KEY=key;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='local-test';
 const line='John glanced at my boots.';
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}));
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:0,action:'I balance a teaspoon on my nose'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v.text},end(){return this.code}};
 assert.equal(await handler(req,res),204);
 req.body.chapter='arrival';assert.equal(await handler(req,res),line);
 req.body.chapter='other';assert.equal(await handler(req,res),400);
});
