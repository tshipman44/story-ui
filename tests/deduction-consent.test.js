import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const stage=fs.readFileSync(new URL('../public/last-link/stage.js',import.meta.url),'utf8');

test('Gemini consent can precede typing and sends only a nonblank opted-in explanation',async()=>{
 for(const [text,checked] of [['',true],['  ',true],['My theory',false],['My theory',true]]){
  const state={draft:{lead:'John'}},requests=[],nodes={modal:{open:true}};
  const noop=()=>{}, $=id=>nodes[id];
  const context={
   state,$,available:true,people:[],means:[],innerWidth:1300,html:String,
   document:{getElementById:()=>({addEventListener:noop}),querySelectorAll:()=>[]},
   addEventListener:noop,window:{addEventListener:noop},save:noop,hide:noop,play:noop,
   localReason:noop,AbortSignal,
   pop(title,body){
    assert.match(body,/<input type="checkbox" id="assess12" autocomplete="off">/);
    for(const [,id] of body.matchAll(/ id="(\w+)"/g))nodes[id]={};
   },
   fetch:async(url,opts)=>{requests.push(JSON.parse(opts.body));return {status:503}}
  };
  vm.runInNewContext(stage+'\ndeductionSheet(state)',context);
  assert.ok(!$('assess12').disabled);
  $('assess12').checked=checked;
  $('margin12').value=text;
  $('margin12').oninput();
  assert.ok(!$('assess12').disabled);
  await $('hand12').onclick();
  assert.deepEqual(requests,checked&&text.trim()?
   [{chapter:'last-link',scene:'sheet',consent:true,action:text}]:[]);
 }
});
