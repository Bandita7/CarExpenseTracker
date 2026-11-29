const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
test('camera only transient object URL and release paths',()=>{for(const key of ['URL.createObjectURL(f)','URL.revokeObjectURL(cameraTempUrl)','cameraForgetPhoto();closeMobileMenu()','cameraForgetPhoto();render()','cameraAttachAssistant(ed)'])assert.ok(html.includes(key),key)});
test('manual approval and OCR capability warning',()=>{for(const key of ["typeof window.TextDetector!=='function'",'cameraFindFuelValues(box.value)','cameraFindOdometer(box.value,vehicleOdo())','Fotók → Élő szöveg','A javaslatok nem kerülnek automatikusan mentésre'])assert.ok(html.includes(key),key)});
test('no image inserted to persisted fuel record',()=>{assert.ok(!/state\.(photoDataUrl|receiptImage|odometerImage)\s*=/.test(html.slice(html.indexOf('function cameraAttachAssistant'),html.indexOf('function edit(id){'))))});
