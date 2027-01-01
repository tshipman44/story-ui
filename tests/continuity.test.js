import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root=new URL('../',import.meta.url);
const read=path=>fs.readFileSync(new URL(path,root),'utf8');

test('chapter openings have a single scene title and no visible duplicate on the page',()=>{
 const pages=['index.html',...fs.readdirSync(new URL('public/',root))
  .map(dir=>'public/'+dir+'/index.html').filter(path=>fs.existsSync(new URL(path,root)))];
 for(const path of pages){
  const html=read(path);
  if(!html.includes('data-chapter='))continue;
  assert.equal(html.match(/<h1>/g)?.length,1,path);
  if(!html.includes('id="familyTitle"'))continue;
  // Full-width group scenes move the title to the page only while the scene title is hidden.
  const css=[...html.matchAll(/href="(\/[^"]+\.css)\?/g)].map(m=>read('public'+m[1])).join('\n');
  assert.match(css,/^(?:body:not\(\.tableau\) )?#familyTitle\{display:none\}/m,path);
  assert.match(css,/\.tableau #familyTitle\{display:flex/,path);
  assert.match(css,/\.tableau #scene :is\(\.title,[^)]*\)\{display:none/,path);
 }
});

test('the gallery, house inspection and recollection share the brass-studded baize door',()=>{
 for(const path of ['five-minutes/stage.js','earshot/stage.js','earshot/house.js','epilogue/manuscript.js']){
  assert.ok(read('public/'+path).includes('five-minutes/corridor'),path);
 }
});
