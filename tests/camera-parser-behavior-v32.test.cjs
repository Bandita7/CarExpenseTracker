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
test('real Shell Tesseract transcript: damaged year, voucher date, Ft/}, comma grouped HUF and missing total line',()=>{
 const raw=`SHELL. HUNGARY 2RT,
1113 BUDAPEST
: 2800 TATABANYA
AFA Megnevezés
Menny. ME 67 Bayedoar os
000 104 FS 95 #NB#
43 L * 573 Ft/} 24 639
RESZOSSZESEN: 24 639 Ft
RESZOSSZESEN: 24 639 Ft
Fizetőterminál kártya 24 639 Ft
ELADAS - SALE
OSSZEG/AMOUNT :
24,639 Ft
Gyűjtött pontok: 43
Pontegyenleg: 5821
váltsa be kedvezményekre ,
ajándékokra 2026.12.31-ig!
9026-11-28 19:55:03 9087 20
NYUGTASZAM: 19:55
2026.11.28,`;
 const {values,notes}=ctx.cameraFindFuelValues(raw);assert.equal(values.date,'2026-11-28');assert.equal(values.liters,43);assert.equal(values.unitPrice,573);assert.equal(values.totalCost,24639);assert.equal(values.fuelType,'95');assert.ok(!notes.join(' ').includes('számított'));
});
test('subtotals are fallback only and must agree with the product',()=>{const r=ctx.cameraFindFuelValues('43 L * 573 Ft/}\nRESZOSSZESEN: 24 639 Ft');assert.equal(r.values.totalCost,24639);assert.ok(!r.notes.join(' ').includes('számított'));assert.equal(ctx.cameraFindFuelValues('43 L * 573 Ft/}\nRESZOSSZESEN: 12 345 Ft').values.totalCost,undefined)});
test('targeted ODO line accepts attached km and rejects the supplied failed full-frame OCR',()=>{assert.equal(ctx.cameraFindOdometer('40933km',40000).value,40933);assert.equal(ctx.cameraFindOdometer('OR\nmI\nk\n2\n.\nm\n.\nOO\nmm\n5\n3\n20\n87\n8\n0\nm',40000).value,null)});
test('v3.2.4 real Shell OCR with Ft/) and flattened lines',()=>{
 const raw=`SHELL HUNGARY ZRT, 1113 BUDAPEST BOCSKAI ut 134-146, ADOSZAM: 10891810-2-44 " 2800 TATABÁNYA KÖZTÁRSASÁG út 5767/11. AFA Megneve § Menny Mt SZEGyebőti tn, COO #04 FS 95 #NBE 43 L * 573 Ft/) 24 639 RESZOSSZESEN: 24 639 Ft RESZOSSZESEN: 24 639 Ft Fizetéterminal kártya 24 639 Ft 2 B2C új 3 SHELL HUNGARY ZRT. SHELL TOLTOALL, 087 fa TATABÁNYA KÖZTÁRSASÁG ÚT TERMINAL ID; [redacted] ELSZAMOLO/ACQ: OTP BANK KARTYA/CARD ; VISA 2026/1 i NN 20 AID: [redacted] ENG.SZ/AUTH: [redacted] VALASZ/RESPONSE: ELFOGADVA CTLS CDCYM ELADAS - SALE OSSZEG/AMOUNT : 24,639 Ft HIVATKOZÁS : [redacted] CLUBSMART : [redacted] Ű Gyűjtött pontok: 43 | Pontegyenleg: 5821 | Ne veszitse el 0 pontjat! váltsa be kedvezményekre , ajándékokra 2026.12.31-ig! Sorkirakó feloldva a Shell Appban! 9026-11-28 19:55:03 9087 20 [redacted] (ia) Es La] 7H ot 1859/00379 NYUGTASZAM : 19:55 2026.11.28,`;
 const {values,notes}=ctx.cameraFindFuelValues(raw);assert.equal(values.date,'2026-11-28');assert.equal(values.liters,43);assert.equal(values.unitPrice,573);assert.equal(values.totalCost,24639);assert.equal(values.fuelType,'95');assert.ok(!notes.join(' ').includes('számított'));
});
test('damaged Ft unit accepted only in quantity-price multiplication row',()=>{
 assert.equal(ctx.cameraFindFuelValues('43 L * 573 Ft/)\nÖsszesen: 24 639 Ft').values.unitPrice,573);
 assert.equal(ctx.cameraFindFuelValues('43 L * 573 Ft/?\nÖsszesen: 24 639 Ft').values.unitPrice,573);
 assert.equal(ctx.cameraFindFuelValues('43 L\n573 Ft/)').values.unitPrice,undefined);
});
test('damaged unit does not override conflicting prices or totals',()=>{
 assert.equal(ctx.cameraFindFuelValues('43 L * 573 Ft/)\nEgységár: 600 Ft/L').values.unitPrice,undefined);
 assert.equal(ctx.cameraFindFuelValues('43 L * 573 Ft/) Összesen: 12 345 Ft').values.totalCost,undefined);
 assert.equal(ctx.cameraFindFuelValues('43 L * 573 Ft/) RESZOSSZESEN: 24 639 Ft').values.totalCost,24639);
});
test('promotional dates ignored even when purchase date shares same OCR line',()=>{
 assert.equal(ctx.cameraFindFuelValues('ajándékokra 2026.12.31-ig! NYUGTASZAM: 2026.11.28,').values.date,'2026-11-28');
});
