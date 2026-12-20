// Isolated device VMs with the exact production merge/orchestration. Only I/O is mocked.
'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function slice(start,end){const a=html.indexOf(start),b=html.indexOf(end,a+start.length);assert(a>=0&&b>a);return html.slice(a,b)}
const source=[
 slice('const DATA_REQUIRED=','// No IndexedDB schema upgrade'),
 slice('const SYNC_KEYS=','async function syncList('),
 slice('async function syncLoadHistory(files,mediaCache=null){','async function syncUpload('),
 slice('async function syncConfirmStableHead(','let syncDecisions='),
 slice('async function syncNowCore(','function driveLogout(')
].join('\n');
const copy=structuredClone;
const blank=()=>({schemaVersion:2,vehicles:[{id:'v',name:'Teszt'}],fuel:[{id:'f',vehicleId:'v',date:'2026-01-10',odometer:1000,liters:20,unitPrice:500,totalCost:10000}],services:[],master:[],tyres:[],cycles:[],expenses:[],fuelTypes:[],maintenanceOverrides:[],deadlines:[]});
function fakeDrive(root){
 const files=new Map([['root',{format:'carexpense-sync-v2',parents:[],data:copy(root)}]]);
 let posts=0,release;
 const ready=new Promise(r=>release=r);
 const metadata=()=>[...files.keys()].map(id=>({id,name:'CarExpense_sync_'+id+'.json',createdTime:'2026-01-01T12:00:00Z'}));
 return {files,metadata,posts:()=>posts,read:async url=>{
  const id=decodeURIComponent(url.split('/files/')[1].split('?')[0]);
  assert(files.has(id));return {json:async()=>copy(files.get(id))};
 },async upload(data,parents){
  const n=++posts,id='p'+n;
  assert(!files.has(id));files.set(id,{format:'carexpense-sync-v2',parents:copy(parents),data:copy(data)});
  if(n<=2){if(n===2)release();await ready}
  return id;
 }};
}
function device(root,local,drive){
 let base={remoteId:'root',snapshot:copy(root)},commits=0,paused=false,review=[],notice='';
 const noop=()=>{};
 const ctx=vm.createContext({
  structuredClone,Map,Set,URLSearchParams,Date,JSON,Error,Number,String,Array,Object,console,
  data:copy(local),vehicle:'v',driveBusy:false,syncStage:'teszt',syncMetrics:null,syncDecisions:{},syncPending:null,
  confirm:()=>true,$:()=>null,driveButtons:noop,syncStep:noop,render:noop,updateSyncLocalState:noop,cloudUpdateSet:noop,syncShowResult:noop,syncResultSummary:noop,syncDeltaCount:()=>0,safeMsg:noop,
  syncNotice:s=>notice=s,setAutoSyncPaused:v=>paused=v,hideSyncReview:()=>review=[],renderSyncReview:v=>review=copy(v),
  syncBaseRead:async()=>copy(base),syncVerifiedMediaRead:async()=>new Map(),syncVerifiedMediaWrite:async()=>{},
  syncList:async()=>drive.metadata(),driveFetch:drive.read,syncUpload:(d,p)=>drive.upload(d,p),
  syncCommitLocal:async(next,id,expected,canonical)=>{assert(ctx.same(ctx.data,expected));ctx.data=copy(next);base={remoteId:id,snapshot:copy(canonical||next)};commits++},
  setTimeout:fn=>queueMicrotask(fn)
 });
 vm.runInContext(source+'\nthis.same=syncCompare;this.now=syncNowCore;this.load=syncLoadHistory;this.sameRecords=syncSameRecords;',ctx);
 ctx.syncNotice=s=>notice=s;ctx.syncStep=noop;ctx.syncShowResult=noop;
 return {ctx,run:()=>ctx.now(false),get base(){return base},get commits(){return commits},get paused(){return paused},get review(){return review},get notice(){return notice}};
}
test('Két elszigetelt készülék azonos szülőről párhuzamosan ment: a független rekordok és becslés megmaradnak',async()=>{
 const root=blank(),a=copy(root),b=copy(root),drive=fakeDrive(root);
 a.fuel[0].estimatedOdo=true;b.expenses.push({id:'expense',vehicleId:'v',date:'2026-01-11',cost:1200});
 const A=device(root,a,drive),B=device(root,b,drive);
 await Promise.all([A.run(),B.run()]);
 assert(drive.posts()>=2&&drive.posts()<=4,A.notice+" | "+B.notice);
 assert.equal(drive.files.get('p1').parents[0],'root');assert.equal(drive.files.get('p2').parents[0],'root');
 assert(drive.files.has('root'));
 for(const D of [A,B]){
  if(!D.commits)assert(D.ctx.same(D.ctx.data,D===A?a:b));
 }
 // A bounded stop is also a safe outcome; retry in sequence.
 await A.run();await B.run();
 const history=await A.ctx.load(drive.metadata());
 assert.equal(history.heads.length,1,A.notice+' / '+B.notice);
 assert(A.ctx.sameRecords(A.ctx.data,B.ctx.data));
 assert(A.ctx.data.fuel[0].estimatedOdo);assert.equal(A.ctx.data.expenses[0].id,'expense');
 assert.equal(A.base.remoteId,B.base.remoteId);
 assert(drive.posts()<=5);
});
test('Becsült jelölés és ugyanazon rekord eltérő km-je: mindkét felhőág megmarad, explicit feloldás szükséges',async()=>{
 const root=blank(),a=copy(root),b=copy(root),drive=fakeDrive(root);
 a.fuel[0].estimatedOdo=true;b.fuel[0].odometer=1200;
 const A=device(root,a,drive),B=device(root,b,drive);
 await Promise.all([A.run(),B.run()]);
 assert.equal(drive.posts(),2,A.notice+" | "+B.notice);assert.equal(A.commits+B.commits,0);
 assert(A.paused&&B.paused);assert(A.ctx.same(A.ctx.data,a));assert(B.ctx.same(B.ctx.data,b));
 await A.run();assert.equal(A.review.length,1);assert.equal(drive.posts(),2);
 assert.equal((await B.ctx.load(drive.metadata())).heads.length,2);
});
