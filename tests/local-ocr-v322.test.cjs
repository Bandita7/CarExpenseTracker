'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');const h=read('index.html'),o=read('ocr-engine.js');
test('one unrestricted image picker for receipts',()=>{
 const ui=h.slice(h.indexOf('function cameraAttachAssistant('),h.indexOf('function edit(id){'));
 assert.equal((ui.match(/type="file"/g)||[]).length,1);
 assert.match(ui,/id="camera-gallery-input" type="file" accept="image\/\*" hidden/);
 assert.doesNotMatch(ui,/capture=|odometer|[Kk]m-óra/);
 assert.doesNotMatch(h,/camera-odo|camera-apply-odo|camera-crop|cameraFindOdometer|Km-óra beolvasása/);
});
test('no dashboard region, crop, digit-only whitelist or separate recognition mode remains',()=>{
 assert.doesNotMatch(o,/odometer|odo|cropBounds|char_whitelist|region|selectedRegion/i);
});
test('versioned module in service worker matches the lazy import, worker and language are pinned',()=>{
 const url=h.match(/import\('(\.\/ocr-engine\.js\?v=[\d.]+)'\)/)[1];
 assert.ok(read('sw.js').includes("'"+url+"'"));assert.match(o,/tesseract.js@6\.0\.1/);assert.match(o,/hun\+eng/);
});
for(const fail of [false,true])test('full receipt with mocked Tesseract cleans up after '+(fail?'error':'success'),async()=>{
 let stops=0,config,draw,seen;
 const canvas={getContext:()=>({fillRect(){},drawImage:(img,...a)=>draw=a,getImageData:()=>({data:new Uint8ClampedArray([160,160,160,255])}),putImageData(){}})};
 const worker={setParameters:async p=>config=p,terminate:async()=>{stops++},recognize:async c=>{seen=[c.width,c.height];if(fail)throw Error('read error');return {data:{text:'43 L * 573 Ft/L'}}}};
 const ctx=vm.createContext({setTimeout,clearTimeout,document:{createElement:()=>canvas},
  Image:class{set src(url){this.naturalWidth=1500;this.naturalHeight=3000;this.onload()}},
  Tesseract:{createWorker:async(lang)=>{assert.equal(lang,'hun+eng');return worker}}
 });
 vm.runInContext(o.replace('export async function','async function'),ctx);
 if(fail)await assert.rejects(ctx.recognizePhoto('blob:mock'),/read error/);
 else assert.equal(await ctx.recognizePhoto('blob:mock'),'43 L * 573 Ft/L');
 assert.deepEqual(draw,[0,0,1500,3000,0,0,1100,2200]);assert.deepEqual(seen,[1100,2200]);
 assert.deepEqual({...config},{tessedit_pageseg_mode:'6'});assert.equal(stops,1);assert.equal(canvas.width+canvas.height,0);
});
