'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const a=html.indexOf('function cameraNumber('),b=html.indexOf('function cameraAttachAssistant(');
assert.ok(a>0&&b>a,'Parser methods are present');
const ctx=vm.createContext({});vm.runInContext(html.slice(a,b),ctx);
test('HU receipt date remains 29, not 2, and liter/price/total extract',()=>{
 const {values}=ctx.cameraFindFuelValues('2026.11.29.\nMennyiség: 43,68 L\nEgységár: 585,9 Ft/L\nÖsszesen: 25592 Ft');
 assert.equal(values.date,'2026-11-29');assert.equal(values.liters,43.68);assert.equal(values.unitPrice,585.9);assert.equal(values.totalCost,25592);
});
test('numeric consistency rejects mismatched receipt total',()=>{
 const {values,notes}=ctx.cameraFindFuelValues('2026.11.29\nMennyiség: 43,68 L\nEgységár: 585,9 Ft/L\nÖsszesen: 15592 Ft');
 assert.equal(values.totalCost,undefined);assert.ok(notes.join(' ').includes('eltér'));
});
test('ambiguous quantity is never silently selected',()=>{
 const {values}=ctx.cameraFindFuelValues('Mennyiség: 40 L\nMennyiség: 45 L');assert.equal(values.liters,undefined);
});
test('ODO and trip distance: selects only plausible recent ODO',()=>{
 assert.equal(ctx.cameraFindOdometer('ODO 41 247 km\nTRIP 123,4 km',39000).value,41247);
 assert.equal(ctx.cameraFindOdometer('ODO 41 247 km\nODO 42 250 km',39000).value,null);
});
