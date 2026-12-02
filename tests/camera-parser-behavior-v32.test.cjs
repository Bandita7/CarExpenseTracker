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
test('Shell OCR: duplicate purchase dates, coupon deadline, Ft/1 and separate grouped totals',()=>{
 const {values}=ctx.cameraFindFuelValues('SHELL HUNGARY ZRT.\nCOO *04 FS 95 #NB#\n43 L * 573 Ft/1\nRESZÖSSZESEN:\nÖSSZESEN:\nÉrték\n24 639\n24 639 Ft\n24 639 Ft\n2026/11/28 19:55\nÖSSZEG/AMOUNT:\n24.639 Ft\najándékokra 2026.12.31-ig!\n2026-11-28 19:55:03 0087\nNYUGTASZAM:\n2026.11.28.');
 assert.equal(values.date,'2026-11-28');assert.equal(values.liters,43);assert.equal(values.unitPrice,573);assert.equal(values.totalCost,24639);assert.equal(values.fuelType,'95');
});
test('conflicting timed dates stay unresolved',()=>{assert.equal(ctx.cameraFindFuelValues('2026/11/28 19:55\n2026/11/29 12:00').values.date,undefined)});
test('grouped explicit total and premium fuel',()=>{const {values}=ctx.cameraFindFuelValues('Benzin 95+\n43 L * 573 Ft/L\nÖsszesen: 24.639 Ft');assert.equal(values.totalCost,24639);assert.equal(values.fuelType,'95+')});
test('ambiguous fuel types stay unresolved',()=>{assert.equal(ctx.cameraFindFuelValues('FS 95\nDiesel').values.fuelType,undefined)});
test('calculated total is disclosed',()=>{const r=ctx.cameraFindFuelValues('43 L * 573 Ft/L');assert.equal(r.values.totalCost,24639);assert.ok(r.notes.join(' ').includes('számított'))});
test('invalid calendar date stays unresolved',()=>{assert.equal(ctx.cameraFindFuelValues('2026.02.30.').values.date,undefined)});
test('ODO label takes priority over other dashboard integers',()=>{assert.equal(ctx.cameraFindOdometer('ODO 41 247 km\n12345\nTRIP 123,4 km',39000).value,41247)});
test('decimal trip is not an odometer',()=>{assert.equal(ctx.cameraFindOdometer('TRIP 1234,5 km',0).value,null)});
