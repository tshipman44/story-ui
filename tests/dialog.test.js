import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root=new URL('../',import.meta.url);
const pages=['index.html',...fs.readdirSync(new URL('public/',root))
 .map(dir=>'public/'+dir+'/index.html').filter(path=>fs.existsSync(new URL(path,root)))];

test('each chapter reserves the modal close ID for its button, separate from the icon',()=>{
 for(const path of pages){
  const html=fs.readFileSync(new URL(path,root),'utf8');
  if(!html.includes('<dialog'))continue;
  assert.equal(html.match(/\bid="close"/g)?.length,1,path);
  assert.match(html,/<dialog\b[^>]*>[\s\S]*?<button\b[^>]*\bid="close"/,path);
  const icon=html.match(/<button\b[^>]*\bid="close"[^>]*>\s*<svg[^>]*>\s*<use href="#([^"]+)"/)?.[1];
  assert.ok(icon && html.includes('<symbol id="'+icon+'"'),path);
 }
});
