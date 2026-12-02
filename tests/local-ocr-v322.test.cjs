const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');const h=read('index.html'),o=read('ocr-engine.js');
test('single unrestricted image picker for both photo types',()=>{assert.doesNotMatch(h,/id="camera-photo-input"/);assert.match(h,/pick\('receipt',gallery\)/);assert.match(h,/pick\('odo',gallery\)/);assert.match(h,/id="camera-gallery-input" type="file" accept="image\/\*" hidden/);assert.match(h,/gallery.onchange=\(\)=>selected\(gallery\)/)});
test('photo selection invokes OCR and stale results are blocked',()=>{assert.match(h,/void recognize\(\)/);assert.match(h,/generation===job&&cameraTempUrl===url/);assert.match(h,/if\(!active\(\)\)return;box.value=text/)});
test('pinned worker, language and local recognition',()=>{assert.match(o,/tesseract.js@6\.0\.1/);assert.match(o,/hun\+eng/);assert.match(o,/worker.recognize\(canvas\)/);assert.match(o,/worker.terminate/);assert.match(read('sw.js'),/ocr-engine\.js/)});
test('ODO region is cropped before enlargement; single line recognition and two-tap selection',async()=>{
 const m=await import('data:text/javascript;base64,'+Buffer.from(o).toString('base64'));
 assert.deepEqual(m.cropBounds(1536,1152,m.DEFAULT_ODO_REGION),{x:998,y:726,w:230,h:92});
 assert.deepEqual(m.cropBounds(100,100,{x:.9,y:.95,w:.5,h:.5}),{x:90,y:95,w:10,h:5});
 assert.equal(m.strongOdoText('40933km\n'),true);assert.equal(m.strongOdoText('526km'),false);assert.equal(m.strongOdoText('219.7km'),false);assert.equal(m.strongOdoText('40933km\n40133km'),false);
 assert.match(o,/gray>=205\?0:255/);assert.match(o,/mode==='odo'\?'7':'6'/);assert.match(h,/preview.onclick=e=>/);assert.match(h,/selectedRegion=region/);assert.match(h,/msg\},selectedRegion\)|textContent=msg\},selectedRegion\)/);
});
test('ODO selection marks first point, previews crop, and automatically rescans',()=>{assert.match(h,/cropBox\.classList\.add\('point'\)/);assert.match(h,/cropCanvas\.getContext\('2d'\)\.drawImage\(preview/);assert.match(h,/Kijelölés kész\. A felismerés automatikusan újraindul\.';void recognize\(\)/);assert.match(h,/busyButtons\.forEach\(b=>b\.disabled=v\)/);assert.match(h,/mode=pendingMode;cameraForgetPhoto\(\)/)});
