'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=n=>fs.readFileSync(path.resolve(__dirname,'..',n),'utf8');
const ctx=vm.createContext({esc:String,km:v=>v+' km',date:String,money:(v,n)=>Number(v).toFixed(n),ft:v=>v+' Ft'});
vm.runInContext(src('ui/analytics.js')+'\n'+src('ui/quality.js')+'\nthis.stats=TripStats;this.quality=DataQuality;',ctx);
const m=ctx.stats,q=ctx.quality,today='2026-12-20';
const fuel=(id,date,odometer,vehicleId='car')=>({id,date,odometer,vehicleId,liters:20,unitPrice:500,totalCost:10000,fuelType:'95'});
const cycle=(id,mountedDate,mountedOdo,removedDate='',removedOdo='',setName='A')=>({id,vehicleId:'car',setName,mountedDate,mountedOdo,removedDate,removedOdo,cycleKm:removedDate?Number(removedOdo)-Number(mountedOdo):'',currentMounted:!removedDate});
const blank=()=>({schemaVersion:2,vehicles:[{id:'car',name:'Jármű'},{id:'other',name:'Másik'}],fuel:[],services:[],expenses:[],tyres:[{id:'tA',vehicleId:'car',name:'A'},{id:'tB',vehicleId:'car',name:'B'}],cycles:[],master:[],fuelTypes:[],maintenanceOverrides:[],deadlines:[]});
const codes=d=>Array.from(q.inspect(d,'car',today).issues,x=>x.code);
test('Minden csökkenés konkrét forrásrekordot hordoz; az azonos napi duplikált értékek mind szerkeszthetők',()=>{
 const d=blank();d.fuel=[fuel('f1','2026-01-02',110),fuel('f2','2026-01-03',100),fuel('foreign','2026-01-02',900,'other')];
 d.services=[{id:'s',vehicleId:'car',date:'2026-01-02',odometer:110,cost:0},{id:'baseline',vehicleId:'car',date:'2026-01-03',odometer:1,baseline:true}];
 const before=JSON.stringify(d),r=q.inspect(d,'car',today),x=r.issues.find(i=>i.code==='odo-decrease');
 assert.equal(r.issues.length,1);assert.deepEqual(Array.from(x.refs,r=>r.id),['f1','s','f2']);assert.match(x.detail,/10 km/);assert.equal(JSON.stringify(d),before);
 d.fuel[1].odometer=120;assert.equal(q.inspect(d,'car',today).issues.length,0);
});
test('Hiányzó, nem egész, hibás és jövőbeli mérés forrásazonosítóval; az opcionális kiadási km nem kötelező',()=>{
 const d=blank();d.fuel=[fuel('bad-date','2026-02-31',100),fuel('bad-number','2026-02-01',10.5),fuel('missing','2026-02-02',''),fuel('future','2027-01-01',200)];
 d.services=[{id:'s',vehicleId:'car',date:'2026-02-01',cost:0}];d.expenses=[{id:'exp',vehicleId:'car',date:'2026-02-01',cost:0}];
 const r=q.inspect(d,'car',today).issues;
 assert.equal(r.length,5);assert(r.every(x=>x.code==='odo-invalid'));assert(!r.some(x=>x.refs.some(v=>v.id==='exp')));
});
test('Becsült óraállás nem rejti el a csökkenést, javítás után a megtett út is becslés',()=>{
 const d=blank();d.fuel=[fuel('a','2026-01-01',100),{...fuel('b','2026-01-11',90),estimatedOdo:true}];
 let model=m.mileage(d,'car',today);assert.equal(q.inspect(d,'car',today).estimated.length,1);assert.equal(model.conflicts.length,1);assert.equal(m.distance(model,'2026-01-02','2026-01-11').km,null);
 d.fuel[1].odometer=120;model=m.mileage(d,'car',today);const t=m.distance(model,'2026-01-02','2026-01-11');assert.equal(t.km,20);assert.equal(t.estimated,true);
 assert.equal(m.fuelMetrics(d,'car','2026-01-01','2026-01-11').estimated,1);
});
test('Azonos becsült és dokumentált mérésnél a dokumentált mérés az elsődleges',()=>{
 const d=blank();d.fuel=[fuel('a','2026-01-01',100),{...fuel('b','2026-01-11',120),estimatedOdo:true}];
 d.services=[{id:'s',vehicleId:'car',date:'2026-01-11',odometer:120,cost:0}];
 const model=m.mileage(d,'car',today);
 assert.equal(model.points.at(-1).estimated,false);assert.equal(m.distance(model,'2026-01-02','2026-01-11').estimated,false);
});
test('Azonos napon és óraállásnál váltó, nyitott végű gumiciklusok rendben vannak',()=>{
 const d=blank();d.cycles=[cycle('a','2025-10-31',0,'2026-04-30',1000),cycle('b','2026-04-30',1000,'2026-10-31',3000,'B'),cycle('c','2026-10-31',3000)];
 assert.equal(q.cycleIssues(d,'car',today).length,0);
});
test('Ugyanaz a csere időben/kilométerben folytonos; hiányzó időszak vagy km-rés jelzett',()=>{
 const d=blank();d.cycles=[cycle('a','2026-01-01',100,'2026-02-01',200),cycle('b','2026-02-02',220,'', '', 'B')];
 let x=q.cycleIssues(d,'car',today);assert.equal(x.length,1);assert.equal(x[0].code,'cycle-gap');assert.equal(x[0].level,'notice');assert.match(x[0].detail,/1 nap.*20 km/);
 d.cycles[1].mountedDate='2026-02-01';assert.equal(q.cycleIssues(d,'car',today)[0].code,'cycle-gap');
 d.cycles[1].mountedOdo=200;assert.equal(q.cycleIssues(d,'car',today).length,0);
});
test('Több nyitott ciklus, dátumátfedés és ugyanazon napi km-átfedés',()=>{
 const d=blank();d.cycles=[cycle('a','2026-01-01',100),cycle('b','2026-02-01',200)];
 assert.equal(q.cycleIssues(d,'car',today)[0].code,'cycle-overlap');
 d.cycles[0]=cycle('a','2026-01-01',100,'2026-02-01',250);
 assert(q.cycleIssues(d,'car',today).some(x=>x.code==='cycle-overlap'));
 d.cycles[1].mountedDate='2026-01-20';assert(q.cycleIssues(d,'car',today).some(x=>x.code==='cycle-overlap'));
});
test('Beágyazott ciklusoknál a legtovább tartó előzményhez is van átfedési figyelmeztetés',()=>{
 const d=blank();d.cycles=[cycle('a','2026-01-01',0,'2026-06-30',600),cycle('b','2026-02-01',100,'2026-03-01',200),cycle('c','2026-04-01',300,'2026-05-01',400)];
 const issues=q.cycleIssues(d,'car',today);assert.equal(issues.filter(x=>x.code==='cycle-overlap').length,2);assert(issues.every(x=>x.refs[0].id==='a'));
});
test('A lezárt ciklusban hiányzó km, rossz dátum, rossz állapot és hiányzó garnitúra észlelhető',()=>{
 const d=blank();d.cycles=[{...cycle('a','2026-02-01',100,'2026-01-01','','not-found'),currentMounted:true}];
 const issues=q.cycleIssues(d,'car',today);assert.equal(issues[0].code,'cycle-invalid');assert.match(issues[0].detail,/záró km/);assert.match(issues[0].detail,/megelőzi/);assert.match(issues[0].detail,/garnitúra/);assert.match(issues[0].detail,/állapot/);
});
test('Eredeti ciklusösszeg javításkor frissül, a becslés opcionális marad, az azonosító nem változik',()=>{
 const d=blank();const r={...cycle('a','2026-01-01',100,'2026-02-01',200),cycleKm:7,estimatedMounted:true,estimatedRemoved:false};d.cycles=[r];
 assert(codes(d).includes('cycle-total'));const fixed=q.normalizeEdited(structuredClone(r),'cycles');assert.equal(fixed.id,r.id);assert.equal(fixed.cycleKm,100);assert.equal(fixed.estimatedMounted,true);assert(!('estimatedRemoved' in fixed));assert.equal(r.cycleKm,7);
});
test('Becsült cserehatárok megjelölhetők külön, tényleges lezárás nélkül nem marad hamis becsült végpont',()=>{
 const r=cycle('a','2026-01-01',100);r.estimatedMounted=true;r.estimatedRemoved=true;q.normalizeEdited(r,'cycles');assert.equal(r.estimatedMounted,true);assert(!('estimatedRemoved'in r));assert.equal(r.cycleKm,'');assert.equal(r.currentMounted,true);
});
test('Becsült érték a PDF-ben is olvasható, a régi nulla km sem tűnik el',()=>{
 const h=src('index.html');vm.runInContext(h.slice(h.indexOf('const REPORT_DEFAULTS='),h.indexOf('/* v2.8: offline, kliensoldali'))+'\nthis.report=vehicleReportHtml;',ctx);
 const d=blank();d.cycles=[{...cycle('a','2026-01-01',0,'2026-02-01',120),estimatedMounted:true,estimatedRemoved:true}];
 const pdf=ctx.report(d,'car',{cycles:true,services:false,tyres:false,photo:false});assert.match(pdf,/0 km \(becsült\)/);assert.match(pdf,/120 km \(becsült\)/);
});
test('Az OCR motor és felület nincsen a futtatható kiadásban, a járműkép megmarad',()=>{
 const h=src('index.html'),sw=src('sw.js'),dash=src('ui/dashboard.js');
 assert(!fs.existsSync(path.resolve(__dirname,'../ocr-engine.js')));
 assert.doesNotMatch([h,sw,dash].join('\n'),/cameraAttachAssistant|camera-receipt|ocr-engine\.js|tesseract\.js|cdn\.jsdelivr\.net/);
 assert.match(h,/function compressVehiclePhoto/);assert.match(h,/inputmode="numeric" min="0" step="1"/);
});
