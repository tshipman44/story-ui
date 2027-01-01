import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const reader=read('breakfast/app.js');
const {fresh,act,options,inherit,reading,ending,nudge,knows,intent,evidence}=vm.runInNewContext(read("last-link/story.js")+";({fresh,act,options,inherit,reading,ending,nudge,knows,intent,evidence})");
const chapters=['arrival','breakfast','broken-cup','grey-cells','discretion','identification','five-minutes','earshot','extra-cup','dorcas','cards','last-link'];
function load(i,files={},search=''){
 const context={location:{search},document:{body:{dataset:{chapter:['arrival','breakfast','cup','grey','discretion','identification','five-minutes','earshot','extra-cup','dorcas','cards','last-link'][i]}}},URLSearchParams,
 localStorage:{getItem:k=>JSON.stringify(files[k]??null)}};
 const src=read(chapters[i]+'/story.js')+(i?'':'\nfunction showCompany(){}')+
 '\n'+reader.slice(0,reader.indexOf('function save()'))+'\n'+reader.slice(reader.indexOf('const sentAway'),reader.indexOf('function play(input)'))+
 '\n;({state,key,caseCount,takeTurn,options})';
 const ctx=vm.runInNewContext(src,context);
 return {...ctx,do(input){return ctx.takeTurn(ctx.state,input)},save(){files[ctx.key]=JSON.parse(JSON.stringify(ctx.state))}};
}
const accusation='I accuse Alfred of murder';
function play(s,...inputs){for(const choice of inputs)act(s,choice);return s}
import handler from '../api/aside.js';
function reach(s,n){let i=0;while(s.at<n&&i++<32){assert.ok(reading(s));assert.ok(options(s).length);act(s,0)}assert.equal(s.at,n);return s}
test('both timelines reach a quiet ending, with and without assistance',()=>{
 for(const alive of [true,false])for(const reverse of [true,false]){
  const s=inherit(fresh(),{clues:['confidence','cup','sugar','monday'],alive},{clues:[],strayed:reverse,arrest:'arrest'});
  reach(s,2);act(s,0);assert.match(reading(s),/I was in Emily’s room/);assert.ok(s.kept);
  reach(s,4);assert.equal(s.history.some(o=>o.text.includes('marmalade')),alive);
  assert.match(reading(s),/release/);
  reach(s,8);assert.equal(s.outcome,'complete');assert.match(ending(s),/E\. H\. in black thread/);assert.match(read('arrival/story.js'),/E\. H\. in black thread/);assert.ok(s.clues.every(k=>evidence[k]));
 }
});
test('theory distinguishes both conspirators from knowing the means',()=>{
 const s=play(fresh(),{sheet:{lead:'Alfred',ally:'Evelyn',method:'Tonic',night:'Monday',text:'He planned double jeopardy.'}});
 assert.match(reading(s),/took off his hat/);assert.equal(s.reason.timing,true);
 reach(s,3);act(s,'inspect the tonic');assert.equal(s.waiting,'');act(s,1);assert.ok(s.methodRight);
 reach(s,4);act(s,'He hoped for an acquittal!');assert.equal(s.solvedTrap,true);
});
test('choosing the right face requires a reason, discreet guesses are free',()=>{
 const s=reach(fresh(),5);
 act(s,{candidate:'Mary',proof:'packet'});assert.ok(!s.partner&&!s.waiting);
 act(s,{candidate:'Evelyn',proof:'seat'});assert.ok(!s.partner&&!s.waiting);
 play(s,'Ask Miss Howard about Mrs Raikes','Watch Evie');assert.ok(s.slip);
 act(s,{candidate:'Evelyn',proof:'slip'});assert.equal(s.partner,true);assert.equal(s.charges,0);
 const t=reach(fresh(),5);act(t,'I whisper to Poirot that Evie planted the parcel');assert.ok(t.partner);
});
test('letter reveals recipient last and never before an action',()=>{
 const s=reach(fresh(),6);act(s,0);
 for(let i=0;i<3;i++){assert.doesNotMatch(reading(s),/Dearest/);act(s,0)}
 assert.match(reading(s),/Dearest Evelyn/);assert.equal(s.at,6);
 act(s,0);assert.match(reading(s),/Alfred Inglethorp wrote/);
 act(s,0);assert.match(reading(s),/love her/);
});
test('actual XI save carries the sealed page and two warnings, private notes survive resume',()=>{
 const files={},xi=load(10,files);
 xi.do(accusation);xi.do(accusation);
 for(let i=0;i<28&&xi.state.at<7;i++)xi.do(0);
 xi.do(0);xi.do('Alfred saved his alibi for court');xi.do(0);xi.save();
 const xii=load(11,files);assert.equal(xii.state.sealedText,xi.state.theory);
 assert.equal(xii.state.charges,2);xii.do({sheet:{lead:'John',ally:'Mary'}});xii.do(0);
 xii.do('I suspect Mary is guilty');assert.equal(xii.state.charges,2);xii.save();
 const resume=load(11,files);assert.equal(resume.state.sheet.ally,'Mary');
 resume.do(accusation);assert.equal(resume.state.outcome,'dismissed');assert.equal(resume.state.at,8);
 xi.state.run++;xi.save();assert.equal(load(11,files).state.at,0);
});
test('Gemini gets only opted-in supplementary text, never returns prose for a deduction',async t=>{
 const old=process.env.GEMINI_API_KEY;t.after(()=>{if(old)process.env.GEMINI_API_KEY=old;else delete process.env.GEMINI_API_KEY});
 process.env.GEMINI_API_KEY='test';let line='{"timing":true,"delay":false,"disguise":true,"extra":"spoiler"}',sent;
 t.mock.method(globalThis,'fetch',async(url,opts)=>{sent=opts.body;return {ok:true,json:async()=>({candidates:[{finishReason:'STOP',content:{parts:[{text:line}]}}]})}});
 const req={method:'POST',headers:{host:'test.example',origin:'https://test.example','content-type':'application/json'},body:{scene:'sheet',chapter:'last-link',action:'They wanted a trial',sealedText:'PRIVATE'}};
 const res={setHeader(){},status(n){this.code=n;return this},json(v){return v},end(){return this.code}};
 assert.equal(await handler(req,res),400);assert.equal(sent,undefined);
 req.body.consent=true;assert.deepEqual(await handler(req,res),{timing:true,delay:false,disguise:true});assert.doesNotMatch(sent,/PRIVATE/);
 line='{"timing":"true"}';assert.equal(await handler(req,res),204);
 req.body.scene=1;line='Poirot pointed to the accomplice.';assert.equal(await handler(req,res),204);
 line='Poirot examined his cuffs.';assert.equal((await handler(req,res)).text,line);
});
