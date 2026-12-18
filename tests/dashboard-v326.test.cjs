'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const file=name=>fs.readFileSync(path.join(root,name),'utf8');
const js=file('ui/dashboard.js'),css=file('ui/dashboard.css'),sw=file('sw.js'),html=file('index.html');
const ctx=vm.createContext({
 num:v=>Number(v)||0,km:v=>v+' km',money:(v,n)=>Number(v).toFixed(n),date:String,
 esc:v=>String(v).replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
});
vm.runInContext(js+'\nthis.ui=Cockpit;',ctx);
const {distanceInfo,sampleWindow,lineChart,hero}=ctx.ui;
const previous={id:'a',odometer:40310,date:'2026-11-08'};
const current={id:'b',odometer:40933,date:'2026-11-28'};
const later={id:'c',odometer:41235,date:'2026-12-01'};
test('Két tankolás közötti távolság kézi óraállás alapján',()=>{
 assert.equal(distanceInfo([later,previous],null,current.date,'40933'),'+623 km');
 assert.equal(distanceInfo([previous],null,current.date,'123456'),'+83146 km');
});
test('Módosításkor a szerkesztett tankolás és a későbbi dátumok kimaradnak',()=>{
 const rows=[later,previous,current];
 assert.equal(distanceInfo(rows,'b',current.date,'40940'),'+630 km');
 assert.deepEqual(rows,[later,previous,current]);
 assert.equal(distanceInfo(rows,'a',previous.date,'40000'),'');
});
test('Egy napon belül a legközelebbi kisebb óraállás az előzmény',()=>{
 const r=[previous,current,{id:'x',date:current.date,odometer:41001}];
 assert.equal(distanceInfo(r,null,current.date,'41000'),'+67 km');
});
test('Hiányzó adatoknál nincs hamis táv, csökkenő óraállásnál van figyelmeztetés',()=>{
 assert.equal(distanceInfo([],null,current.date,40933),'');
 for(const v of ['','szöveg'])assert.equal(distanceInfo([previous],null,current.date,v),'');
 assert.equal(distanceInfo([{...previous,odometer:'?'}],null,current.date,40933),'');
 assert.equal(distanceInfo([previous],null,current.date,'40310'),'0 km');
 assert.match(distanceInfo([previous],null,current.date,'39999'),/Ellenőrizd/);
});
const segment=(liters,distance,day=10)=>({date:'2026-12-'+day,liters,distance,consumption:100*liters/distance});
test('Az átlagot a teljes mennyiség és a teljes út hányadosa adja',()=>{
 assert.equal(sampleWindow([segment(10,100),segment(12,300,11)],6).avg,5.5);
 assert.equal(sampleWindow([],6).avg,null);
});
test('A 3, 6 és 12 szakaszos nézetek a legutóbbi érvényes szakaszokat mutatják',()=>{
 const list=Array.from({length:14},(_,i)=>segment(i+1,100,10+i));
 list.push(segment(0,100),segment(1,0),segment(1,-10),segment(NaN,100));
 for(const n of [3,6,12]){
  const {samples,avg}=sampleWindow(list,n);
  assert.equal(samples.length,n);assert.equal(samples[0].liters,15-n);assert.equal(samples.at(-1).liters,14);
  assert.equal(avg,14-(n-1)/2);
 }
});
test('Üres adatsor, egy adatpont és azonos fogyasztások esetén is megjelenik az ábra',()=>{
 assert.match(lineChart([]),/b-empty-chart/);
 for(const n of [1,3,6,12]){
  const chart=lineChart(Array.from({length:n},(_,i)=>segment(35,500,10+i)));
  assert.doesNotMatch(chart,/NaN|Infinity|undefined/);
  assert.equal((chart.match(/class="chart-point"/g)||[]).length,n);
  assert.match(chart,/tabindex="0"/);
 }
});
test('A járműkártya az aktív járművet használja, a név szöveges, a fotó opcionális',()=>{
 ctx.veh=()=>null;assert.equal(hero(),'');
 ctx.veh=()=>({name:'<autó>',modelYear:'2023'});ctx.vehicleOdo=()=>40933;ctx.validVehiclePhoto=()=>false;
 const base=hero();assert.match(base,/&lt;autó&gt;/);assert.match(base,/40933 km/);assert.match(base,/estate\.svg/);
 ctx.validVehiclePhoto=()=>true;ctx.vehiclePhotoHtml=(v,klass)=>'<img class="'+klass+'">';
 assert.match(hero(),/b-userphoto/);assert.doesNotMatch(hero(),/estate\.svg/);
});
test('A sötét alapbeállítás megtartja az eltárolt sémát',()=>{
 const source=html.slice(html.indexOf('function readThemePreference()'),html.indexOf('function readRollingWindow()'));
 for(const val of ['system','light','dark',null,'invalid']){
  const value=vm.runInNewContext(source+';readThemePreference()',{THEME_KEY:'carAppearanceTheme',localStorage:{getItem:k=>k==='carAppearanceTheme'?val:null}});
  assert.equal(value,['light','system','dark'].includes(val)?val:'dark');
 }
});
test('A felület helyi fájlokra épül, az adatkezelés az eredeti alkalmazásban marad',()=>{
 const paths=vm.runInNewContext(sw.match(/const ASSETS=(\[.*?\]);/)[1]);
 for(const x of paths){assert(x.startsWith('./'));assert(fs.existsSync(path.join(root,x.split('?')[0])),x)}
 for(const asset of fs.readdirSync(path.join(root,'ui')).filter(fn=>!fn.endsWith('.txt'))){
  const suffix=/\.(js|css)$/.test(asset)?'?v=3.2.7':'';
  assert(paths.includes('./ui/'+asset+suffix),asset);
  if(suffix)assert(html.includes('./ui/'+asset+suffix));
 }
 for(const ref of css.matchAll(/url\(([^)]+)\)/g))assert(paths.includes('./ui/'+ref[1]),ref[1]);
 assert.doesNotMatch(js,/\bfetch\(|\bindexedDB\b|\blocalStorage\b|googleapis\.com/);
 assert.equal(JSON.parse(file('manifest.webmanifest')).theme_color,'#091211');
});
test('Natív jelölőnégyzet, animáció, csökkentett mozgás és mobilmenü',()=>{
 assert.match(js,/input\[type="checkbox"\]/);assert.match(css,/\.b-tick:checked\+\.rpa-checkbox-icon/);
 assert.match(css,/\.b-tick:focus-visible/);assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(html,/id="b-quick" aria-label="Gyorsmenü"/);assert.match(js,/data-quick/);
 assert.match(css,/env\(safe-area-inset-bottom\)/);
});
test('A fotóválasztó kizárólag a blokké, a kézi óraállást a felület nem írja felül',()=>{
 assert.match(html,/inputmode="numeric" min="0" step="1"/);
 assert.match(js,/const scan=\$\('camera-receipt-gallery'\)/);
 assert.match(js,/Blokkszöveg \/ Élő szöveg/);
 assert.doesNotMatch(js,/camera-(odo|km)|control\('odometer'\)\.value\s*=[^=]/);
});
