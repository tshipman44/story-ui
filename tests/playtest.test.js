import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const context={};vm.runInNewContext(readFileSync(new URL('../public/playtest/model.js',import.meta.url),'utf8'),context);
const day=86400000,now=Date.now();
function ev(player,t,kind='screen',detail={},chapter=1,session_id=player){
 return {player,chapter,part:1,session_id,kind,detail:{screen:player,...detail},happened:new Date(now+t).toISOString()};
}
test('retention uses mature browsers, and links stops to sessions',()=>{
 const r=context.reportModel([ev('a',-9*day),ev('a',-9*day+1000),ev('a',-9*day+3000,'typed',{source:'action'}),ev('a',-8.5*day,'screen',{},2,'again'),ev('b',-2*day),ev('c',-500)],now);
 assert.equal(r.chapters[0][1].n,3);
 assert.equal(r.chapters[0][2].n,0);
 assert.equal(r.chapters[0][3].base,2);
 assert.equal(r.chapters[0][3].n,1);
 assert.equal(r.chapters[0][4].base,1);
 assert.equal(r.chapters[0][5].es[0].player,'b');
 assert.equal(r.agency[1][1].n,1);
});
test('deduplicates clue impressions, links flagged replies, respects undo',()=>{
 const rows=[ev('a',-14,'screen',{clues:['Cup']}),ev('a',-11,'screen',{clues:['Cup']}),ev('b',-10,'screen',{clues:['Cup']}),ev('a',-9,'clue',{name:'Cup'}),ev('a',-8,'typed',{person:'Mary',turn:'1'}),ev('a',-7,'answer',{turn:'1'}),ev('a',-6,'flag',{active:true})];
 const r=context.reportModel(rows,now);
 assert.equal(r.clues[0][1].base,2);assert.equal(r.clues[0][1].n,1);
 assert.equal(r.clues[0][3].es[0].player,'b');assert.equal(r.people[0][1].n,1);
 assert.equal(r.other[1][1].n,1);
 assert.equal(context.reportModel([...rows,ev('a',-4,'flag',{active:false})],now).stats[3].n,0);
});
test('report requires a valid signed cookie and collection discards extra fields',async()=>{
 process.env.STYLES_RESEARCH_PASSWORD='mock';process.env.SUPABASE_URL='https://example.invalid';process.env.SUPABASE_SERVICE_KEY='mock';
 const {default:handler}=await import('../api/playtest.js');
 const old=global.fetch;let sent;
 global.fetch=async(url,options)=>{sent=options.body;return {ok:true,json:async()=>[]}};
 const request=async(body,cookie='')=>{
  const res={setHeader(k,v){this[k]=v},status(n){this.code=n;return this},json(){},end(){}};
  await handler({method:'POST',body,headers:{cookie,'content-type':'application/json'}},res);return res;
 };
 try{
  assert.equal((await request({action:'report'})).code,401);
  const token=(await request({action:'login',password:'mock'}))['Set-Cookie'].split(';')[0];
  assert.equal((await request({action:'report'},token)).code,200);
  const event={...ev(crypto.randomUUID(),0,'typed',{text:'Ask Mary',sheet:'private'}),id:crypto.randomUUID()};
  assert.equal((await request({action:'collect',events:[event]})).code,204);
  assert.ok(!sent.includes('private')&&sent.includes('Ask Mary'));
 }finally{global.fetch=old}
});
