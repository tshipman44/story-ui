import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const reader=read('breakfast/app.js');
const {fresh,act,options,inherit,reading,ending,nudge,knows,merit,evidence}=vm.runInNewContext(read("cards/story.js")+";({fresh,act,options,inherit,reading,ending,nudge,knows,merit,evidence})");
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification','five-minutes','earshot','extra-cup','dorcas','cards'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification','five-minutes','earshot','extra-cup','dorcas','cards'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';
function play(s,...inputs){for(const choice of inputs)act(s,choice);return s}
const advance=(s,n)=>{let i=0;while(s.at<n&&i++<32)act(s,0);assert.equal(s.at,n);return s};
test('the drawer rewards observation, while silence and the pig both cost an opportunity',()=>{
 const s=advance(fresh(),2);
 play(s,'Inspect the wool','Pass a note to Sir Ernest');
 assert.match(options(s)[0],/July/);
 play(s,0,0);
 assert.match(reading(s),/combinations/);
 assert.equal(merit(s),'strong');
 const pig=play(advance(fresh(),2),0,1,0);
 assert.equal(merit(pig),'precarious');assert.ok(knows(pig,'pig'));
 assert.equal(merit(play(advance(fresh(),2),1)),'precarious');
 assert.equal(merit(advance(fresh(),3)),'contested');
});
test('a postman Hastings actually checked is a second strong argument',()=>{
 const s=advance(inherit(fresh(),{clues:['check']}),2);
 play(s,'Pass Sir Ernest a note about the postman',0);
 assert.equal(s.sent,'post');assert.equal(merit(s),'strong');
 assert.match(reading(s),/front door/);
});
test('Emily remembers very little, and Lawrence can be helped at the expense of a confidence',()=>{
 const s=advance(inherit(fresh(),{alive:true,clues:['love'],confessed:true}),1);
 assert.match(reading(s),/attempted murder/);
 play(s,0,0);assert.match(reading(s),/sleeping draught/);
 act(s,0);assert.match(reading(s),/sugar/);
 advance(s,4);assert.match(options(s)[1],/Cynthia/);
 act(s,1);assert.ok(s.lawrenceHelped&&knows(s,'trust'));assert.match(reading(s),/no further questions/);
 const t=advance(fresh(),4);assert.doesNotMatch(options(t).join(' '),/Cynthia/);
 play(t,'Tell counsel Lawrence loves Cynthia');assert.ok(t.lawrenceHelped);
});
test('contempt costs Hastings the rest of the trial but he can still compare the two appointments',()=>{
 const s=play(advance(fresh(),1),'Objection!','I shout');
 assert.equal(s.at,5);assert.ok(s.removed);assert.match(reading(s),/Spinney/);
 play(s,0,'Knock over the house of cards',0);
 assert.ok(s.fallen&&knows(s,'twin'));assert.equal(s.defence,'precarious');
 advance(s,8);assert.equal(s.outcome,'complete');assert.equal(s.trail.length,8);
});
test('the sealed page is local, can be revised, or left blank, and follows the right X save',()=>{
 const files={},x=load(9,files);
 for(let i=0;i<32&&x.state.at<8;i++)x.do(0);
 x.state.clues.push('check');x.save();
 const xi=load(10,files);
 assert.ok(knows(xi.state,'check'));assert.equal(xi.state.parent,x.state.run);
 for(let i=0;i<32&&xi.state.at<7;i++)xi.do(0);
 assert.equal(xi.state.at,7);xi.do(0);
 assert.equal(xi.do(accusation),false);assert.equal(xi.state.charges,0);xi.save();
 const resumed=load(10,files);
 assert.equal(resumed.state.theory,accusation);
 resumed.do(1);resumed.do('Why would anyone want a perfect alibi?');resumed.do(0);resumed.save();
 const end=load(10,files).state;
 assert.ok(end.sealed);assert.match(end.theory,/alibi/);assert.equal(end.at,8);
 x.state.run++;x.save();assert.equal(load(10,files).state.at,0);
 const blank=play(advance(fresh(),7),1,0);assert.equal(blank.at,8);assert.ok(!blank.sealed);
});
test('repeated charges still end the game and are distinct from a private hunch',()=>{
 const s=advance(fresh(),1);
 play(s,'I suspect Alfred is guilty',accusation,accusation);assert.match(s.aside.text,/third/i);
 act(s,accusation);assert.equal(s.outcome,'dismissed');assert.equal(s.at,8);
});
test('all illustrated scenes have readable evidence on both routes',()=>{
 for(const alive of [false,true]){
  const s=inherit(fresh(),{alive,clues:['found','love','check','confidence','monday']});
  for(let i=0;i<30&&s.at<8;i++){
   assert.equal(typeof reading(s),'string');assert.ok(options(s).length);act(s,0);
  }
  assert.equal(s.at,8);assert.ok(s.clues.every(k=>evidence[k]));
 }
});
