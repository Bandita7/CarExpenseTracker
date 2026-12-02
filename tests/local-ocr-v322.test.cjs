const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');const h=read('index.html'),o=read('ocr-engine.js');
test('camera and unrestricted gallery inputs are separate',()=>{assert.match(h,/id="camera-photo-input"[^>]+capture="environment"/);assert.match(h,/id="camera-gallery-input" type="file" accept="image\/\*" hidden/);assert.match(h,/gallery.onchange=\(\)=>selected\(gallery\)/)});
test('photo selection invokes OCR and stale results are blocked',()=>{assert.match(h,/void recognize\(\)/);assert.match(h,/generation===job&&cameraTempUrl===url/);assert.match(h,/if\(!active\(\)\)return;box.value=text/)});
test('pinned worker, language and local recognition',()=>{assert.match(o,/tesseract.js@6\.0\.1/);assert.match(o,/hun\+eng/);assert.match(o,/worker.recognize\(canvas\)/);assert.match(o,/worker.terminate/);assert.match(read('sw.js'),/ocr-engine\.js/)});
