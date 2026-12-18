'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=n=>fs.readFileSync(path.resolve(__dirname,'..',n),'utf8');
const ctx=vm.createContext({esc:v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),date:String,km:v=>v+' km',money:(v,n)=>Number(v).toFixed(n),ft:v=>v+' Ft',localStorage:{getItem(){return '[]'}}});
const html=src('index.html');
vm.runInContext(src('ui/analytics.js')+'\nthis.stats=TripStats;',ctx);
vm.runInContext(html.slice(html.indexOf('const REPORT_DEFAULTS='),html.indexOf('/* v2.8: offline, kliensoldali'))+'\nthis.report=vehicleReportHtml;this.recipe=reportPreset;',ctx);
ctx.vehiclePhotoHtml=(v,c)=>v.photoDataUrl?'<img class="'+c+'">':'';
const s=ctx.stats;
const tank=(date,odometer,liters=20,totalCost=10000,vehicleId='c')=>({date,odometer,liters,totalCost,vehicleId,fuelType:'95'});
const blank=()=>({vehicles:[{id:'c',name:'Titkos rendszám a névben',make:'Kia',model:'Ceed',plate:'PRIVATE-PLATE',vin:'PRIVATE-VIN',photoDataUrl:'image',purchaseDate:'2025-12-31',purchaseOdo:10000}],fuel:[],services:[],expenses:[],tyres:[],cycles:[]});
function demo(){
 const d=blank();d.fuel=[
 tank('2026-01-01',10000),tank('2026-01-15',10200),tank('2026-01-31',10400),
 tank('2026-02-14',10600,16,9600),tank('2026-02-28',10800,16,9600),tank('2026-03-10',10900,10,5500),
 tank('2026-02-15',2,3,2000,'other')];
 return d;
}
test('UTC dátumkezelés, szökőév, hibás és fordított dátumok',()=>{
 assert(s.inRange('2024-02-29','2024-02-29','2024-02-29'));
 assert.equal(s.day('2026-02-29'),null);assert.equal(s.day('2026-04-31'),null);assert.equal(s.day('2026-13-01'),null);
 assert.equal(s.day('2026-01-01')-s.day('2025-12-31'),1);
 assert(!s.rangeValid('2026-03-01','2026-02-01'));assert(s.rangeValid('','2026-02-01'));
 assert(!s.inRange('','2026-01-01',''));assert(s.inRange('2026-01-01','',''));
});
test('Azonos hosszúságú közvetlenül korábbi időszak, évváltás/szökőév',()=>{
 for(const dates of [['2026-02-01','2026-02-28'],['2024-02-01','2024-02-29'],['2026-01-01','2026-01-01']]){
  const p=s.periodBefore(...dates);assert.equal(s.day(p.end)+1,s.day(dates[0]));assert.equal(s.day(p.end)-s.day(p.start),s.day(dates[1])-s.day(dates[0]));
 }
});
test('Havi és éves futás, a vásárláskori állástól elindulva, adatmódosítás nélkül',()=>{
 const d=demo(),before=JSON.stringify(d),m=s.mileage(d,'c','2026-03-10');
 assert.equal(m.points[0].odo,10000);assert.equal(m.points.at(-1).odo,10900);
 assert.equal(s.distance(m,'2026-02-01','2026-02-28').km,400);
 assert.equal(s.distance(m,'2025-12-31','2026-03-10').km,900);
 assert.equal(s.mileageGroups(m,'2026-01-01','2026-03-10','month').reduce((n,r)=>n+r.km,0),900);
 assert.equal(s.mileageGroups(m,'2025-12-31','2026-03-10','year')[1].km,900);
 assert.equal(JSON.stringify(d),before);
});
test('Időszakhatárra eső út arányosítása, részleges lefedettség, nincs extrapoláció',()=>{
 const d=blank();d.vehicles=[];d.fuel=[tank('2026-01-26',100),tank('2026-02-05',200)];
 const m=s.mileage(d,'c');
 const jan=s.distance(m,'2026-01-01','2026-01-31'),feb=s.distance(m,'2026-02-01','2026-02-28');
 assert.equal(jan.km,50);assert.equal(feb.km,50);assert.equal(jan.days,5);assert(jan.estimated);assert(feb.estimated);
 assert.equal(s.distance(m,'2026-03-01','2026-03-31').km,null);
 assert.equal(s.distance(m,'2026-01-26','2026-02-05').km,100);
});
test('Azonos napi óraállás, duplikált forrás, részleges mérések és álló autó',()=>{
 const d=blank();d.vehicles=[];d.fuel=[tank('2026-02-01',100),tank('2026-02-01',120),tank('2026-02-02',120)];
 d.services=[{vehicleId:'c',date:'2026-02-01',odometer:120}];
 const m=s.mileage(d,'c');
 assert.equal(m.points.length,3);assert.equal(s.distance(m,'2026-02-01','2026-02-01').km,20);
 assert.equal(s.distance(m,'2026-02-01','2026-02-02').days,1);assert.equal(s.distance(m,'2026-02-02','2026-02-02').km,0);
});
test('Csökkenő óraállás összege nem számolható ki',()=>{
 const d=demo();d.fuel[4].odometer=100;
 const m=s.mileage(d,'c');assert.equal(m.conflicts.length,1);assert.equal(s.distance(m,'2026-02-01','2026-02-28').km,null);assert(s.distance(m,'2026-02-01','2026-02-28').conflict);
 assert.equal(s.distance(m,'2026-01-01','2026-01-31').km,400);
});
test('A mérések forrásai, hibás és jövőbeli mérés, gyári alapérték kihagyása',()=>{
 const d=demo();
 d.services=[{vehicleId:'c',date:'2026-02-12',odometer:10500},{vehicleId:'c',date:'2026-02-13',odometer:10,baseline:true}];
 d.expenses=[{vehicleId:'c',date:'2026-02-16',odometer:10620,paidByMe:false}];
 d.cycles=[{vehicleId:'c',mountedDate:'2026-02-18',mountedOdo:10650,removedDate:'2026-02-20',removedOdo:10680}];
 d.fuel.push(tank('2026-02-30',0),tank('2026-04-01',10),tank('2026-01-03','bad'));
 const m=s.mileage(d,'c','2026-03-15');assert.equal(m.bad.length,3);assert.equal(m.conflicts.length,0);
 for(const n of [10500,10620,10650,10680])assert(m.points.some(p=>p.odo===n));
 assert(!m.points.some(p=>p.odo===10));
});
test('Mérés nélküli és egyetlen méréssel rendelkező járműnél nincs hamis nulla',()=>{
 const d=blank();assert.equal(s.distance(s.mileage(d,'c'),'2026-01-01','2026-02-01').km,null);
 assert.equal(s.distance(s.mileage(d,'other'),'2026-01-01','2026-02-01').km,null);
});
test('Ár- és fogyasztási hatás pontosan a megfigyelt Ft/100 km változásra adódik',()=>{
 const d=demo(),p=s.fuelMetrics(d,'c','2026-01-04','2026-01-31'),c=s.fuelMetrics(d,'c','2026-02-01','2026-02-28');
 assert.equal(p.price,500);assert.equal(p.consumption,10);assert.equal(p.rate,5000);
 assert.equal(c.price,600);assert.equal(c.consumption,8);assert.equal(c.rate,4800);assert.equal(c.overlap,1);
 const diff=s.compareFuel(p,c);assert.equal(diff.priceEffect,900);assert.equal(diff.consumptionEffect,-1100);assert.equal(diff.difference,-200);
 assert.equal(diff.priceEffect+diff.consumptionEffect,diff.difference);
 assert.equal(s.compareFuel(null,c),null);
});
test('Szakaszminta: érvénytelen adatok, nulla út, hiányzó előzmény, tényleges ár',()=>{
 const d=blank();d.fuel=[tank('2026-01-01',100),tank('2026-01-02',100),tank('2026-01-03',200,20,''),tank('2026-01-04',300,10,4500)];
 const v=s.fuelMetrics(d,'c','2026-01-01','2026-01-04');assert.equal(v.count,1);assert.equal(v.skipped,3);assert.equal(v.price,450);assert.equal(v.km,100);
});
test('Költségriport: külön kategóriák, saját költség, gyári alapérték, nulla és hibás összeg, dátumhatárok',()=>{
 const d=demo();d.services=[{vehicleId:'c',date:'2026-02-01',category:'Olaj',cost:15000},{vehicleId:'c',date:'2026-02-28',category:'Olaj',cost:30000,baseline:true},{vehicleId:'c',date:'2026-02-15',category:'Olaj',cost:900,paidByMe:false}];
 d.expenses=[{vehicleId:'c',date:'2026-02-08',category:'Olaj',title:'Kihagyandó',cost:17,paidByMe:false},{vehicleId:'c',date:'2026-02-28',category:'Olaj',cost:3000},{vehicleId:'c',date:'2026-02-11',category:'Díj',cost:0},{vehicleId:'c',date:'2026-02-11',category:'Díj',cost:''}];
 const all=s.costRows(d,'c'),cats=s.catalog(all.rows),r=s.costSummary(all,'2026-02-01','2026-02-28',cats.map(x=>x.key));
 assert.equal(r.total,37200);assert.equal(r.rows.length,5);assert.equal(r.bad,1);assert.equal(r.monthly.get('2026-02').fuel,19200);
 const single=s.costSummary(all,'2026-02-01','2026-02-28',cats.filter(x=>x.type==='services').map(x=>x.key));assert.equal(single.total,15000);
 assert.equal(s.costSummary(all,'2026-02-01','2026-02-28',[]).total,0);
 assert.equal(cats.filter(x=>x.label.includes('Olaj')).length,2);
});
test('Gumiciklus átfedése és nyitott végű időszakok',()=>{
 const r={mountedDate:'2025-11-02',removedDate:'2026-02-01'};
 assert(s.overlapCycle(r,'2026-02-01','2026-02-28'));assert(!s.overlapCycle(r,'2026-02-02','2026-02-28'));
 assert(s.overlapCycle({...r,removedDate:''},'2026-02-02',''));
 assert(!s.overlapCycle({...r,mountedDate:'2026-03-01'},'','2026-01-31'));
});
test('Járműelőélet időszaka, megosztási sablon, idegen jármű, azonosító és költség elrejtése',()=>{
 const d=demo();
 d.services=[{vehicleId:'c',date:'2026-01-31',title:'JAN Szerviz',cost:456789},{vehicleId:'c',date:'2026-02-01',title:'FEB Szerviz',notes:'PRIVATE-NOTE',cost:777777},{vehicleId:'other',date:'2026-02-01',title:'OTHER-VEHICLE',cost:456789},{vehicleId:'c',date:'2026-02-28',title:'<Hibás markup>',baseline:false}];
 const opts={...ctx.recipe('sale'),start:'2026-02-01',end:'2026-02-28'};
 const preview=ctx.report(d,'c',opts);
 assert.match(preview,/FEB Szerviz/);assert.match(preview,/&lt;Hibás markup&gt;/);assert.match(preview,/2026-02-01/);
 assert.doesNotMatch(preview,/JAN Szerviz|OTHER-VEHICLE|PRIVATE-|777777|Titkos rendszám|report-photo/);
 const own=ctx.report(d,'c',{...ctx.recipe('own'),start:'2026-02-01',end:'2026-02-28'});
 assert.match(own,/PRIVATE-PLATE/);assert.match(own,/PRIVATE-NOTE/);assert.match(own,/777777/);assert.match(own,/report-photo/);
 assert.doesNotMatch(own,/JAN Szerviz/);
 assert.match(ctx.report(d,'c',{start:'2026-03-01',end:'2026-02-01'}),/Érvénytelen időszak/);
});
test('Szűrőprofilok külön kliensoldali kulcs alatt, explicit mentéssel',()=>{
 const js=src('ui/analytics.js');
 assert.match(js,/carListFilterPresets_v330/);assert.match(js,/localStorage.setItem\(presetKey,JSON.stringify\(rows\)\)/);
 assert.match(js,/x.tab===tab&&x.vehicle===scope/);
 assert.doesNotMatch(js,/\bpersist\(|\bqueueAutoSync\(|\bfetch\(|\bindexedDB\b/);
});

