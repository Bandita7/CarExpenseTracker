'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const html=src('index.html');
const ctx=vm.createContext({});
vm.runInContext(html.slice(html.indexOf('const VEHICLE_PHOTO_MAX_BYTES='),html.indexOf('function vehicleForm(r)')),ctx);
const pixels=(alpha)=>Uint8ClampedArray.from(alpha.flatMap(a=>[255,255,255,a]));
test('A teljesen átlátszó margó levágása megőrzi a fehér karosszériát és a 1/255 alfájú árnyékot',()=>{
 const rgba=pixels([0,0,0,0,0, 0,0,255,0,0, 0,1,128,255,0, 0,0,0,0,0]);
 assert.deepEqual({...ctx.vehiclePhotoBounds(rgba,5,4)},{x:1,y:1,width:3,height:2,alpha:true});
});
test('Az egyszínű fehér kép átlátszatlan, és a kerete változatlan',()=>{
 assert.deepEqual({...ctx.vehiclePhotoBounds(pixels([255,255,255,255]),2,2)},{x:0,y:0,width:2,height:2,alpha:false});
});
test('A szemközti sarkokat is megtartja, üres képre figyelmeztet',()=>{
 assert.deepEqual({...ctx.vehiclePhotoBounds(pixels([255,0,0,255]),2,2)},{x:0,y:0,width:2,height:2,alpha:true});
 assert.throws(()=>ctx.vehiclePhotoBounds(pixels([0,0]),2,1),/teljesen átlátszó/);
});
test('A JPEG, PNG és WebP megjelenik az adatlapon, más adat és távoli hivatkozás kimarad',()=>{
 for(const type of ['jpeg','webp','png']){
  const photoDataUrl='data:image/'+type+';base64,AA==';
  assert(ctx.validVehiclePhoto(photoDataUrl));
  assert(ctx.vehiclePhotoHtml({photoDataUrl}).includes('src="'+photoDataUrl+'"'));
 }
 for(const v of [null,undefined,'','data:image/png;base64,','data:image/png;base64,AA==" onclick="','data:image/svg+xml;base64,AA==','https://example.com/image.jpg']){
  assert.equal(ctx.vehiclePhotoHtml({photoDataUrl:v}),'');
 }
});
test('A 95 kB-os határt a bájtok tényleges száma dönti el',()=>{
 for(const n of [94999,95000,95001])assert.equal(ctx.vehiclePhotoFits('data:image/png;base64,'+Buffer.alloc(n).toString('base64')),n<=95000);
});
test('A kódolás PNG-t választ, ha belefér, és átlátszóság esetén kihagyja a JPEG-et',()=>{
 const attempts=[];
 ctx.document={createElement:()=>({
  getContext:()=>({drawImage(){},getImageData(){return {data:pixels([0,255,255,255])}}}),
  toDataURL(type){attempts.push(type);return 'data:'+type+';base64,AA=='}
 })};
 assert.equal(ctx.encodeVehiclePhoto({},2,2),'data:image/png;base64,AA==');
 assert.deepEqual(attempts,['image/png']);
});
test('WebP-kódoló hiányában kisebb PNG készül az eredeti képből',()=>{
 const tried=[];
 ctx.document={createElement:()=>({
  getContext:()=>({drawImage(){},getImageData(){return {data:pixels([0,...Array(899).fill(255)])}}}),
  toDataURL(type){tried.push(type);return 'data:image/png;base64,'+(this.width>800?'A'.repeat(130000):'AA==')}
 })};
 assert.equal(ctx.encodeVehiclePhoto({},900,1),'data:image/png;base64,AA==');
 assert.deepEqual(tried,['image/png','image/webp','image/png']);
});
test('A kép külön helyre kerül a cím és az óraállás után, a régi magasságkorlát nélkül',()=>{
 const js=src('ui/dashboard.js'),css=src('ui/dashboard.css');
 assert(js.indexOf('class="b-photo-space"')>js.indexOf('class="b-car-label"'));
 assert.match(css,/\.b-photo-space img\.b-userphoto\{[^}]+height:100%[^}]+object-fit:contain/);
 assert.doesNotMatch(css,/\.b-userphoto\{[^}]+height:(?:165|94)px/);
});
