import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=file=>fs.readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
function load(name,extras){
 const source=[name+'/story.js',name+'/'+extras+'.js','breakfast/lenses.js'].map(read).join('\n');
 return vm.runInNewContext(source+';({fresh,act,lensScenes,lensInfo,recordLook,inspected,evidence,options})',
  {arrival:name==='arrival',breakfast:name==='breakfast',cup:name==='broken-cup'});
}
const chapters={
 arrival:load('arrival','keepsakes'),
 breakfast:load('breakfast','props'),
 cup:load('broken-cup','room')
};
for(const [chapter,game] of Object.entries(chapters)){
 test(chapter+' inspections, including revisits, cost no turns and survive a restore',()=>{
  let state=game.fresh();
  for(let i=0;i<8;i++){
   const markers=game.lensScenes[i].length?game.lensScenes[i]:['lamp','cup','stain'].map(k=>[k,50,50]);
   assert.ok(markers.length>=2);
   for(const [key,x,y,kind] of markers){
    assert.ok(x>0&&x<100&&y>0&&y<100);
    const item=game.lensInfo(key);
    assert.ok(game.evidence[item.key]&&item.name&&item.front&&item.action&&item.back);
    if(kind==='loose')assert.ok(item.tile);
    if(kind==='prop')assert.ok(item.prop);
    game.recordLook(state,item);
    const n=state.history.length;
    state=JSON.parse(JSON.stringify(state));
    assert.ok(game.inspected(state,item));
    game.recordLook(state,item);
    assert.equal(state.history.length,n);
    assert.equal(state.at,i);assert.equal(state.asides,0);
    assert.ok(state.clues.includes(item.key));
   }
   game.act(state,0);
  }
  assert.equal(state.at,8);assert.equal(state.trail.length,8);
  if(chapter==='breakfast')assert.equal(state.alive,false);
 });
}
test('each keepsake is reachable from the scene and maps to its portrait note',()=>{
 const a=chapters.arrival;
 const placed=new Set(a.lensScenes.flat().map(([k])=>k));
 for(let i=0;i<9;i++){
  const k='face'+i;
  assert.ok(placed.has(k));assert.equal(a.lensInfo(k).back,a.evidence[k][1]);
 }
 const s=a.fresh();a.recordLook(s,a.lensInfo('face0'));
 for(const i of [1,0,0,0,0,0,1])a.act(s,i);
 a.act(s,'Ask John about the figures on my railway ticket');assert.ok(s.clues.includes('loan'));
});
test('turning the first envelope does not mark the final comparison as examined',()=>{
 const g=chapters.breakfast,s=g.fresh();
 g.recordLook(s,g.lensInfo('teapot'));assert.equal(s.examined,false);
 g.recordLook(s,g.lensInfo('envelope'));assert.equal(s.examined,true);
 for(let i=0;i<7;i++)g.act(s,0);
 assert.equal(g.inspected(s,g.lensInfo('pair')),false);
 g.recordLook(s,g.lensInfo('pair'));assert.equal(s.examined,true);
 assert.equal(s.clues.filter(k=>k==='seal').length,1);
});
test('finding the fleck on the landing changes the next question immediately',()=>{
 const g=chapters.cup,s=g.fresh();
 for(const i of [0,0,0,1])g.act(s,i);
 assert.doesNotMatch(g.options(s)[0],/fleck/);
 g.recordLook(s,g.lensInfo('boot'));assert.match(g.options(s)[0],/fleck/);
});
