import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function chapter(name){
 const file=new URL('../public/'+name+'/story.js',import.meta.url);
 const context=vm.createContext({});
 vm.runInContext(fs.readFileSync(file,'utf8'),context);
 return context;
}

test('the experiment finishes before Mary’s interview and the drive to Tadminster',()=>{
 const vii=chapter('five-minutes'),viii=chapter('earshot'),ix=chapter('extra-cup');
 function minutes(clock){
  const match=/^(\d+)\.(\d\d) (am|pm)$/.exec(clock);
  assert.ok(match && +match[1]>=1 && +match[1]<=12,clock);
  return (+match[1]%12)*60+Number(match[2])+(match[3]==='pm'?720:0);
 }
 for(const risk of ['imminent','urgent','delayed'])for(const strayed of [false,true]){
  const end=minutes(vii.hourVII({at:8,risk,waiting:true}));
  const s={...viii.fresh(),risk,strayed};
  const times=Array.from({length:9},(_,at)=>minutes(viii.hourVIII({...s,at})));
  assert.equal(times[0],end+(strayed?3:0));
  times.push(minutes(ix.hourIX(ix.inherit(ix.fresh(),s))));
  assert.ok(times.every((m,i)=>!i||m>times[i-1]),String(times));
 }
});

test('Poirot asks for evidence when a player supplies an identity',()=>{
 const x=chapter('last-link');
 function reply(text){
  const sheet={lead:'Alfred',ally:'Evelyn',method:'Tonic',night:'Monday',text};
  return x.greeting({sheet,reason:x.localReason(text)});
 }
 for(const text of ['Evelyn disguised herself as Alfred.','John wore a false beard.','Miss Howard impersonated Alfred.']){
  assert.match(reply(text),/show a jury/);
  assert.doesNotMatch(reply(text),/person inside/);
 }
 for(const text of ['A false beard.','Someone disguised as Alfred.'])assert.match(reply(text),/person inside/);
 assert.doesNotMatch(reply(''),/show a jury|person inside/);
});

test('the folded slip opens the sugar question without another clue',()=>{
 const ix=chapter('extra-cup');
 const s={...ix.fresh(),at:6,waiting:'count'};
 const hasQuestion=()=>ix.options(s).some(t=>t.includes('Cynthia takes her coffee'));
 assert.equal(hasQuestion(),false);
 ix.note(s,'slip');
 assert.equal(hasQuestion(),true);
 ix.note(s,'sugar');
 assert.equal(hasQuestion(),false);
});
