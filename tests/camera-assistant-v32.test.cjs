'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const assistant=html.slice(html.indexOf('let cameraTempUrl='),html.indexOf('function edit(id){'));
test('one temporary object URL, released on closing, switching tabs and saving',()=>{
 for(const key of ['URL.createObjectURL(f)','URL.revokeObjectURL(cameraTempUrl)','cameraForgetPhoto();closeMobileMenu()','cameraForgetPhoto();render()','cameraAttachAssistant(ed)',"$('cancel').onclick=()=>{cameraForgetPhoto();"])assert.ok(html.includes(key),key);
});
test('fuel mileage is manual, required and requests a numeric keyboard for 5 and 6 digits',()=>{
 const field=html.match(/\['odometer','Kilométeróra \(km\)','number',1\]/)[0];
 const ctx=vm.createContext({esc:String});vm.runInContext(html.slice(html.indexOf('function inputField('),html.indexOf('const vehicleGroups=')),ctx);
 for(const odometer of [40933,123456]){
  const input=ctx.inputField('fuel',vm.runInContext(field,ctx),{odometer});
  assert.match(input,/type="number".*inputmode="numeric".*step="1".*required/);assert.ok(input.includes('value="'+odometer+'"'));
  assert.doesNotMatch(input,/max=|maxlength|file/i);
 }
});
test('no image, raw text or implicit save in the receipt helper',()=>{
 assert.doesNotMatch(assistant,/state\.|persist\(|\.submit\(|requestSubmit\(|indexedDB|localStorage|fetch\(/);
 assert.match(assistant,/Fotók → Élő szöveg/);
});
function mounted(recognizePhoto=async()=>''){
 const fields=Object.fromEntries(['date','odometer','liters','unitPrice','totalCost','fuelType'].map(key=>[key,{value:'',dispatchEvent(){}}]));
 Object.assign(fields.fuelType,{tagName:'SELECT',options:[{value:'95'}]});
 const nodes={},node=id=>nodes[id]??={value:'',removeAttribute(key){delete this[key]}};
 const host={isConnected:true,querySelector:q=>node(q.slice(1))};
 const form={querySelector:q=>fields[q.split('"')[1]],insertBefore(){}};
 const revokes=[];
 const ctx=vm.createContext({document:{createElement:()=>host},$:node,Event,URL:{createObjectURL:f=>'blob:'+f.name,revokeObjectURL:u=>revokes.push(u)},fakeOcr:{recognizePhoto}});
 vm.runInContext(assistant.replace(/import\('\.\/ocr-engine\.js[^']*'\)/,'Promise.resolve(fakeOcr)'),ctx);
 ctx.cameraAttachAssistant({querySelector:()=>form});
 const pick=(name,type='image/jpeg',size=500)=>{
  const gallery=node('camera-gallery-input');gallery.files=name?[{size,name,type}]:[];gallery.onchange();
 };
 return {fields,node,revokes,pick,ctx};
}
const receipt='2026.11.28.\nFS 95\n43 L * 573 Ft/)\nÖSSZESEN: 24 639 Ft\nODO 123456 km';
const settle=()=>new Promise(r=>setImmediate(r));
test('manual transfer never touches the typed odometer, even with ODO digits in the text',()=>{
 const {node,fields}=mounted();
 for(const initial of ['','40933','123456']){
  fields.odometer.value=initial;
  node('camera-recognized-text').value=receipt;node('camera-apply-receipt').onclick();
  assert.equal(fields.odometer.value,initial);
  assert.deepEqual(Object.values(fields).map(f=>f.value),['2026-11-28',initial,'43','573','24639','95']);
 }
});
test('unavailable fuel is skipped without touching the previous selection',()=>{
 const {node,fields}=mounted();fields.fuelType.options=[{value:'Diesel'}];fields.fuelType.value='Diesel';
 node('camera-recognized-text').value=receipt;node('camera-apply-receipt').onclick();
 assert.equal(fields.fuelType.value,'Diesel');assert.match(node('camera-result').textContent,/nem választható/);
});
test('photo runs once, canceled picker keeps draft, discard removes preview and text',async()=>{
 const calls=[];const {fields,node,pick,revokes}=mounted(async url=>{calls.push(url);return receipt});
 fields.odometer.value='40933';pick('one');await settle();pick(null);
 assert.deepEqual(calls,['blob:one']);assert.equal(fields.odometer.value,'40933');assert.equal(fields.totalCost.value,'24639');
 assert.equal(node('camera-preview').src,'blob:one');assert.equal(node('camera-recognized-text').value,receipt);
 node('camera-discard').onclick();assert.deepEqual(revokes,['blob:one']);assert.equal(node('camera-preview').src,undefined);
 assert.equal(node('camera-recognized-text').value,'');assert.equal(fields.odometer.value,'40933');assert.equal(fields.totalCost.value,'24639');
});
test('discarded slow scan cannot overwrite a subsequent scan',async()=>{
 let finish;const {fields,node,pick}=mounted(url=>url==='blob:one'?new Promise(r=>finish=r):Promise.resolve('40 L * 500 Ft/L'));
 pick('one');await settle();node('camera-discard').onclick();pick('two');await settle();
 finish(receipt);await settle();assert.equal(fields.liters.value,'40');assert.equal(fields.totalCost.value,'20000');
 assert.equal(fields.odometer.value,'');assert.equal(node('camera-recognized-text').value,'40 L * 500 Ft/L');
});
test('invalid input and files larger than 15 MB cannot start recognition',async()=>{
 let n=0;const {pick}=mounted(async()=>{n++;return ''});
 pick('one','image/svg+xml');pick('two','image/png',15*1024*1024+1);pick('three','text/html');await settle();assert.equal(n,0);
});
test('offline failure keeps manual paste usable',async()=>{
 const {node,fields,pick}=mounted(async()=>{throw Error('offline')});
 pick('one');await settle();assert.equal(node('camera-apply-receipt').disabled,false);
 node('camera-recognized-text').value=receipt;node('camera-apply-receipt').onclick();assert.equal(fields.totalCost.value,'24639');
});
