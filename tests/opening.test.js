import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const base=new URL('../public/',import.meta.url);
function chapter(name,extra){
 const files=[name+'/story.js',name+'/'+extra+'.js','opening/scenes.js','breakfast/lenses.js'];
 return vm.runInNewContext(files.map(path=>fs.readFileSync(new URL(path,base),'utf8')).join('\n')+
  '\n;({openingCast,openingPicture,rooms,postPortraits,postActions,lensPositions,lensInfo,eyelids})',
  {arrival:name==='arrival',breakfast:name==='breakfast',cup:name==='broken-cup'});
}
for(const [name,extra] of [['arrival','keepsakes'],['breakfast','props'],['broken-cup','room']]){
 test(name+' has a matching in-scene cast and reachable inspections for every shot',()=>{
  const game=chapter(name,extra);
  for(const alive of [true,false])for(let at=0;at<=8;at++){
   const s={alive,at},path=game.openingPicture(s);
   assert.ok(fs.existsSync(new URL(path+'.webp',base)),path);
   if(name==='broken-cup'&&[2,3].includes(at)){
    assert.equal(path,'broken-cup/floor');
    continue;
   }
   if(at===8&&name!=='broken-cup')continue;
   const frame=path.split('/')[1],players=game.openingCast[frame];
   assert.ok(players?.length&&game.eyelids[frame]?.length);
   if(name==='breakfast'){
    assert.ok(game.postPortraits[at]&&game.postActions[at]);
    assert.equal(typeof players[0][0],'string');
    assert.equal(game.rooms[at][4],game.lensPositions(s)[0][0]);
   }else{
    const cast=at===0&&alive&&name==='broken-cup'?[0,3]:game.rooms[at][4];
    assert.deepEqual(Array.from(players,p=>p[0]).sort(),Array.from(cast).sort());
   }
   const spots=game.lensPositions(s);
   if(at<8)assert.equal(spots.length,2);
   for(const [id,x,y] of spots){
    assert.ok(game.lensInfo(id).name);
    for(const [,a,b] of players)assert.ok(Math.hypot((x-a)*3,(y-b)*2)>42,frame+' '+id);
   }
  }
 });
}

// Exercise the reader path as well as the individual chapter rules.
const readOpening=p=>fs.readFileSync(new URL(p,base),'utf8');
const reader=readOpening('breakfast/app.js');
function openChapter(name,files={}){
 const src=[name+'/story.js','opening/scenes.js'].map(readOpening).join('\n')+
 (name==='arrival'?'\nfunction showCompany(){}':'')+'\n'+
 reader.slice(0,reader.indexOf('function save()'))+'\n'+
 reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,fresh,options,openingPicture,openingTurn,departures,reading,ending,restoreOpening,act})';
 return vm.runInNewContext(src,{URLSearchParams,location:{search:''},
  document:{body:{dataset:{chapter:name==='broken-cup'?'cup':name}}},
  localStorage:{getItem:k=>JSON.stringify(files[k]??null)}});
}
for(const name of ['arrival','breakfast','broken-cup']){
 test(name+' keeps each reply in its original scene and records it once across reloads',()=>{
  const g=openChapter(name);
  for(const typed of [true,false])for(let mask=0;mask<256;mask++){
   let s=g.fresh();
   if(name==='broken-cup')s.alive=typed;
   for(let i=0;i<8;i++){
    const picture=g.openingPicture(s),choice=(mask>>i)&1;
    if(name==='breakfast'){
     if(i===3)g.openingTurn(s,'Inspect the medicine bottle');
     if(i===5)g.openingTurn(s,'Ask Wilkins to test the bottle');
    }
    g.openingTurn(s,typed?g.options(s)[choice]:choice);
    if(g.departures[i]){
     assert.equal(s.at,i);
     assert.equal(s.trail.length,i);
     assert.equal(g.openingPicture(s),picture);
     const reply=g.reading(s);
     assert.ok(reply&&!reply.includes('undefined'));
     assert.equal(s.history.filter(o=>o.at===i&&o.dialogue&&o.text===reply).length,1);
     s=JSON.parse(JSON.stringify(s));
     g.openingTurn(s,typed?g.departures[i]:0);
     assert.ok(!(i===7?g.ending(s):g.reading(s)).includes(reply));
    }
    assert.equal(s.at,i+1);
    assert.equal(s.trail[i],choice);
   }
   assert.equal(s.history.filter(o=>o.main).length,8);
   if(name==='breakfast')assert.equal(s.alive,typed);
  }
 });
}
test('John stays at the station through a follow-up, and keeps his reply after a real save restore',()=>{
 const a=openChapter('arrival'),s=a.state;
 a.openingTurn(s,0);
 assert.match(a.reading(s),/stepfather/);
 const b=openChapter('arrival',{[a.key]:s});
 assert.equal(b.state.reply.text,s.reply.text);
 b.openingTurn(b.state,'What are those sums on my ticket?');
 assert.ok(b.state.clues.includes('face0'));
 assert.equal(b.state.at,0);
 b.openingTurn(b.state,'move on');
 assert.match(b.reading(b.state),/trowel/);
 assert.doesNotMatch(b.reading(b.state),/stepfather/);
 assert.equal(b.state.trail.length,1);
});
test('Lawrence confides before the report and John answers before Poirot appears',()=>{
 const g=openChapter('broken-cup'),s=g.state;
 for(const choice of [0,1,1,0,0,0]){
  g.openingTurn(s,choice);
  if(s.reply)g.openingTurn(s,0);
 }
 g.openingTurn(s,0);
 assert.equal(s.at,6);assert.match(g.reading(s),/she might tell me/);
 g.openingTurn(s,'Continue');
 assert.equal(s.at,7);assert.match(g.reading(s),/police/);
 g.openingTurn(s,0);
 assert.match(g.reading(s),/struck out the name/);
 g.openingTurn(s,0);
 assert.match(g.ending(s),/^At Leastways/);
});
test('an old arrival save stays at the roses with the earlier reply filed under the station',()=>{
 const g=openChapter('arrival'),s=g.state;
 g.act(s,0);
 g.restoreOpening(s);g.restoreOpening(s);
 assert.equal(s.at,1);
 assert.match(g.reading(s),/trowel/);
 assert.doesNotMatch(g.reading(s),/stepfather/);
 assert.equal(s.history.filter(o=>o.at===0&&o.dialogue&&/stepfather/.test(o.text)).length,1);
});
test('the typed-only ending counts decisions, never page turns or follow-up questions',()=>{
 const g=openChapter('breakfast');
 for(const tap of [false,true]){
  const s=g.fresh();
  for(let i=0;i<=7;i++){
   if(i===3)g.openingTurn(s,'Examine the medicine bottle');
   g.openingTurn(s,i===0&&tap?0:g.options(s)[0]);
   if(i!==7&&s.reply)g.openingTurn(s,0);
  }
  assert.match(s.reply.text,/sent for him/);
  g.openingTurn(s,'Ask Wilkins to test the bottle');
  g.openingTurn(s,'Move on');
  assert.equal(s.at,8);assert.equal(s.alive,!tap);
 }
});
