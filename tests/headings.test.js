import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root=new URL('../',import.meta.url);
const pages=['index.html',...fs.readdirSync(new URL('public/',root))
 .map(dir=>'public/'+dir+'/index.html').filter(path=>fs.existsSync(new URL(path,root)))];

test('chapter titles belong to the illustration, with a separate heading only for panoramas',()=>{
 for(const path of pages){
  const html=fs.readFileSync(new URL(path,root),'utf8');
  if(!html.includes('data-chapter='))continue;
  const [scene,leaf]=html.split('id="leaf"');
  assert.equal(scene.match(/<h1\b/g)?.length,1,path);
  assert.match(scene,/id="scene"[\s\S]*class="title"[\s\S]*<h1\b/,path);
  if(scene.includes('id="wide"')){
   assert.match(leaf,/<h1 id="familyTitle">/,path);
   assert.equal(leaf.match(/<h1\b/g)?.length,1,path);
  }else{
   assert.doesNotMatch(leaf,/<h1\b/,path);
  }
 }
});
