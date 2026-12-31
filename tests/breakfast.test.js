import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import handler from '../api/aside.js';

const source = fs.readFileSync(new URL('../public/breakfast/story.js',import.meta.url),'utf8');
const { fresh, act, options, intent, nudge, ending } = vm.runInNewContext(source + '\n;({fresh,act,options,intent,nudge,ending})');

test('all ordinary routes leave the hidden ending closed', () => {
  for (let mask=0;mask<256;mask++) {
    const s=fresh();
    for(let i=0;i<8;i++) {
      const choice=mask>>i&1;
      assert.equal(intent(s,options(s)[choice]).choice,choice);
      act(s,choice);
    }
    assert.equal(s.at,8);
    assert.equal(s.alive,false);
    assert.equal(s.right,!(mask&128));
  }
});

test('only the entirely typed route can earn the alternative ending, including across reloads', () => {
  for(let mask=0;mask<256;mask++){
    let s=fresh();
    for(let i=0;i<8;i++) {
      if(i===3)act(s,'I examine the medicine bottle');
      if(i===5)act(s,'I ask Wilkins to test the bottle');
      act(s,mask>>i&1 ? 0 : options(s)[0]);
      assert.equal(s.at,i+1);
      s=JSON.parse(JSON.stringify(s));
    }
    assert.equal(s.alive,!mask);
  }
});

test('disruptions keep their authored reactions and nudges', () => {
  const s=fresh();
  assert.equal(Object.keys(intent(s,'I balance a teaspoon on my nose')).length,0);
  for(const line of ['I eat the letter','summon a dragon','sing an aria']){
    assert.ok(intent(s,line).shock);
    act(s,line);
    assert.equal(s.at,0);
  }
  assert.equal(nudge(s),3);
  while(s.at<8)act(s,0);
  assert.match(ending(s),/toast arrived/);
});

const headers={origin:'https://example.org',host:'example.org','content-type':'application/json'};
const action='I balance a teaspoon on my nose';
async function call(method='POST',body={scene:0,action},extra={}){
  const res={
    setHeader(){},status(n){this.code=n;return this},
    json(data){return {code:this.code,data}},end(){return {code:this.code}}
  };
  return handler({method,headers:{...headers,...extra},body},res);
}

test('optional Gemini reporter returns only a line and fails back to local play',async t=>{
  const original=process.env.GEMINI_API_KEY;
  t.after(()=>{if(original===undefined)delete process.env.GEMINI_API_KEY;else process.env.GEMINI_API_KEY=original});
  delete process.env.GEMINI_API_KEY;
  assert.equal((await call('GET')).data.enabled,false);
  assert.equal((await call()).code,204);
  process.env.GEMINI_API_KEY='unit-test-placeholder';
  assert.deepEqual(await call('GET'),{code:200,data:{enabled:true}});
  assert.equal((await call('PUT')).code,405);
  assert.equal((await call('POST',{scene:8,action})).code,400);
  assert.equal((await call('POST',{scene:0,action:'a'.repeat(241)})).code,400);
  assert.equal((await call('POST',undefined,{origin:'https://example.net'})).code,403);
  const line='Dorcas counted the spoons a second time.';
  let output=line;
  const mock=t.mock.method(globalThis,'fetch',async()=>({
    ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:output}]}}]})
  }));
  const result=await call('POST',{scene:0,action,history:['private'],alive:true});
  assert.deepEqual(result,{code:200,data:{text:line}});
  const [url,options]=mock.mock.calls[0].arguments;
  assert.ok(!url.includes('unit-test-placeholder'));
  assert.equal(options.headers['x-goog-api-key'],'unit-test-placeholder');
  assert.ok(!options.body.includes('private'));
  assert.ok(options.body.includes(action));
  for(output of ['<script>','The culprit was a gardener.','', 'b'.repeat(302)]){
    assert.equal((await call()).code,204);
  }
  for(output of ['Lady Bracknell stared at Dorcas.', 'Dorcas announced breakfast.', 'I made Mary laugh.', 'I caused Mr Smith and Dorcas some embarrassment.']){
    assert.equal((await call('POST',{scene:0,action},{'x-vercel-forwarded-for':'192.0.2.2'})).code,204);
  }
  mock.mock.mockImplementation(async()=>{throw new Error('offline')});
  assert.equal((await call()).code,204);
  assert.equal((await call()).code,429);
});
