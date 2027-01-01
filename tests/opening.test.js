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
