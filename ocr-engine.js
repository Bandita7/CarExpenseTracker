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
// Starting region for a dashboard photo composed like the tested Kia photo;
// not a universal vehicle profile. User can override with two taps.
export const DEFAULT_ODO_REGION=Object.freeze({x:.65,y:.63,w:.15,h:.08});
export function cropBounds(width,height,region){
 const x=Math.max(0,Math.min(width-1,Math.round(width*region.x))),y=Math.max(0,Math.min(height-1,Math.round(height*region.y)));
 return {x,y,w:Math.max(1,Math.min(width-x,Math.round(width*region.w))),h:Math.max(1,Math.min(height-y,Math.round(height*region.h)))};
}
async function loadPhoto(url){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('A kép nem olvasható; próbálj JPEG képet'));i.src=url})}
function prepare(img,mode,region,variant){
 const isOdo=mode==='odo';
 const b=isOdo?cropBounds(img.naturalWidth,img.naturalHeight,region||DEFAULT_ODO_REGION):{x:0,y:0,w:img.naturalWidth,h:img.naturalHeight};
 const scale=isOdo?Math.min(4,1000/b.w,450/b.h):Math.min(1.5,2200/Math.max(b.w,b.h));
 const pad=isOdo?12:0,c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.w*scale))+pad*2;c.height=Math.max(1,Math.round(b.h*scale))+pad*2;
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.imageSmoothingQuality='high';ctx.drawImage(img,b.x,b.y,b.w,b.h,pad,pad,c.width-pad*2,c.height-pad*2);
 const pixels=ctx.getImageData(pad,pad,c.width-pad*2,c.height-pad*2),d=pixels.data;
 for(let i=0;i<d.length;i+=4){const gray=.299*d[i]+.587*d[i+1]+.114*d[i+2];const v=isOdo?(variant==='bright'?gray>=205?0:255:Math.max(0,Math.min(255,(128-gray)*1.7+128))):Math.max(0,Math.min(255,(gray-128)*1.25+128));d[i]=d[i+1]=d[i+2]=v}ctx.putImageData(pixels,pad,pad);return c;
}
export function strongOdoText(text){return /^\s*\d{4,7}\s*km\s*$/i.test(String(text||''));}
export async function recognizePhoto(url,mode,progress=()=>{},region=null){
 const img=await loadPhoto(url);let worker,timer,expired=false;const canvases=[];
 const operation=async()=>{
  const T=await loadEngine();if(expired)throw Error('Időtúllépés');
  worker=await T.createWorker(mode==='odo'?'eng':'hun+eng',1,{workerPath:CDN+'tesseract.js@6.0.1/dist/worker.min.js',corePath:CDN+'tesseract.js-core@6.0.0',langPath:'https://tessdata.projectnaptha.com/4.0.0_fast',logger:m=>progress('OCR: '+(m.status==='recognizing text'?'szöveg felismerése':m.status)+' '+Math.round((m.progress||0)*100)+'%')});
  if(expired){await worker.terminate();throw Error('Időtúllépés')}
  await worker.setParameters({tessedit_pageseg_mode:mode==='odo'?'7':'6',...(mode==='odo'?{tessedit_char_whitelist:'0123456789km., '}:{})});
  const scan=async variant=>{if(expired)throw Error('Időtúllépés');const canvas=prepare(img,mode,region,variant);canvases.push(canvas);try{const {data}=await worker.recognize(canvas);return data.text||''}finally{canvas.width=canvas.height=0}};
  if(mode!=='odo')return scan('receipt');
  progress('ODO: kijelölt képrészlet felismerése…');const first=await scan('bright');if(strongOdoText(first))return first;
  progress('ODO: alternatív kontrasztos felismerés…');const second=await scan('contrast');if(strongOdoText(second))return second;
  // Avoid guessing from disconnected digits or concatenating multiple attempts.
  if(region){const single=t=>/^\s*\d{4,7}\s*$/.test(t);if(single(first)&&(!single(second)||first.trim()===second.trim()))return first;if(single(second)&&!single(first))return second;}
  return '';
 };
 try{return await Promise.race([operation(),new Promise((_,reject)=>{timer=setTimeout(()=>{expired=true;reject(Error('OCR időtúllépés'));},150000)})])}finally{clearTimeout(timer);if(worker)await worker.terminate().catch(()=>{});for(const canvas of canvases)canvas.width=canvas.height=0}
}
