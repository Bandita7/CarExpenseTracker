// Tesseract.js 6.0.1, Apache-2.0. Images are processed in the browser only.
const CDN='https://cdn.jsdelivr.net/npm/';
let loading;
function loadEngine(){
 if(globalThis.Tesseract?.createWorker)return Promise.resolve(globalThis.Tesseract);
 if(!loading)loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=CDN+'tesseract.js@6.0.1/dist/tesseract.min.js';
  const timer=setTimeout(()=>{script.remove();reject(Error('OCR betöltési időtúllépés'));},45000);
  script.onload=()=>{clearTimeout(timer);globalThis.Tesseract?.createWorker?resolve(globalThis.Tesseract):reject(Error('OCR API hiányzik'))};script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('OCR könyvtár nem érhető el'))};document.head.appendChild(script);
 }).catch(e=>{loading=null;throw e});return loading;
}
async function prepare(url,mode){
 const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('A kép nem olvasható; próbálj JPEG képet'));i.src=url});
 const scale=Math.min(1.5,2200/Math.max(img.naturalWidth,img.naturalHeight));
 const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
 const pixels=ctx.getImageData(0,0,c.width,c.height),d=pixels.data;for(let i=0;i<d.length;i+=4){const gray=.299*d[i]+.587*d[i+1]+.114*d[i+2];const v=Math.max(0,Math.min(255,(gray-128)*1.25+128));d[i]=d[i+1]=d[i+2]=v}ctx.putImageData(pixels,0,0);return c;
}
export async function recognizePhoto(url,mode,progress=()=>{}){
 const canvas=await prepare(url,mode);let worker, timer,expired=false;
 const operation=async()=>{
  const T=await loadEngine();if(expired)throw Error('Időtúllépés');
  worker=await T.createWorker(mode==='odo'?'eng':'hun+eng',1,{workerPath:CDN+'tesseract.js@6.0.1/dist/worker.min.js',corePath:CDN+'tesseract.js-core@6.0.0',langPath:'https://tessdata.projectnaptha.com/4.0.0_fast',logger:m=>progress('OCR: '+(m.status==='recognizing text'?'szöveg felismerése':m.status)+' '+Math.round((m.progress||0)*100)+'%')});
  if(expired){await worker.terminate();throw Error('Időtúllépés')}
  await worker.setParameters({tessedit_pageseg_mode:mode==='odo'?'11':'6',...(mode==='odo'?{tessedit_char_whitelist:'0123456789 ODOTRIPkm.,'}:{})});
  const {data}=await worker.recognize(canvas);return data.text||'';
 };
 try{return await Promise.race([operation(),new Promise((_,reject)=>{timer=setTimeout(()=>{expired=true;reject(Error('OCR időtúllépés'));},150000)})])}finally{clearTimeout(timer);if(worker)await worker.terminate().catch(()=>{});canvas.width=canvas.height=0}
}
