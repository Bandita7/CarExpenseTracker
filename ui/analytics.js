/* CarExpense Tracker 3.4.0 – számítások a meglévő rekordokból, helyi nézetbeállítások. */
const TripStats=(()=>{
 'use strict';
 const DAY=86400000;
 const lists=(d,k)=>Array.isArray(d?.[k])?d[k]:[];
 const val=v=>typeof v==='number'||typeof v==='string'&&v.trim()!==''?Number(v):NaN;
 const nonneg=v=>Number.isFinite(val(v))&&val(v)>=0;
 const positive=v=>nonneg(v)&&val(v)>0;
 function day(v){
  if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||v<'1900-01-01')return null;
  const t=Date.parse(v+'T00:00:00Z');
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v?t/DAY:null;
 }
 const iso=n=>new Date(n*DAY).toISOString().slice(0,10);
 const dateValid=v=>day(v)!==null;
 function rangeValid(start,end){return (!start||dateValid(start))&&(!end||dateValid(end))&&(!start||!end||start<=end)}
 function inRange(v,start,end){return dateValid(v)&&rangeValid(start,end)&&(!start||v>=start)&&(!end||v<=end)}
 const rowsFor=(d,k,id)=>lists(d,k).filter(r=>r&&r.vehicleId===id);
 function periodBefore(start,end){
  if(!start||!end||!rangeValid(start,end))return null;
  const a=day(start),b=day(end),from=iso(a-(b-a+1));return dateValid(from)?{start:from,end:iso(a-1)}:null;
 }
 function mileage(d,id,limit){
  const marks=[],bad=[],invalid=[];
  const car=lists(d,'vehicles').find(x=>x.id===id);
  const present=v=>v!==''&&v!=null;
  const add=(when,odo,source,kind,r,field,flag,required=false)=>{
   const ref={date:when,odo,source,kind,id:r.id,field,estimated:r[flag]===true};
   let reason='';
   if(!dateValid(when))reason=when?'Érvénytelen dátum':'Hiányzó dátum';
   else if(!nonneg(odo)||!Number.isInteger(val(odo)))reason=present(odo)?'Érvénytelen kilométeróra':'Hiányzó kilométeróra';
   else if(limit&&when>limit)reason='Jövőbeli mérés';
   if(reason){
    if(required||when&&present(odo)||present(odo)){bad.push(source+' · '+String(when||'dátum nélkül'));invalid.push({...ref,reason})}
    return;
   }
   marks.push({...ref,odo:val(odo)});
  };
  if(car&&(car.purchaseDate||present(car.purchaseOdo)))add(car.purchaseDate,car.purchaseOdo,'Vásárlás','vehicles',car,'purchaseOdo','estimatedPurchase',true);
  for(const [key,source] of [['fuel','Tankolás'],['services','Szerviz'],['expenses','Kiadás']])
   for(const r of rowsFor(d,key,id))if(!r.baseline&&(key==='fuel'||key==='services'||present(r.odometer)||r.estimatedOdo===true))add(r.date,r.odometer,source,key,r,'odometer','estimatedOdo',key!=='expenses');
  for(const r of rowsFor(d,'cycles',id)){
   if(r.mountedDate||present(r.mountedOdo))add(r.mountedDate,r.mountedOdo,'Gumi felszerelése','cycles',r,'mountedOdo','estimatedMounted',true);
   if(r.removedDate||present(r.removedOdo))add(r.removedDate,r.removedOdo,'Gumi leszerelése','cycles',r,'removedOdo','estimatedRemoved',true);
  }
  marks.sort((a,b)=>a.date.localeCompare(b.date)||a.odo-b.odo);
  const days=[],seen=new Map(),points=[];
  for(const r of marks){
   const key=r.date+'|'+r.odo,p=seen.get(key);
   if(p){p.refs.push(r);p.estimated=p.estimated&&r.estimated}
   else{const point={...r,refs:[r]};seen.set(key,point);points.push(point)}
  }
  for(const p of points){
   const last=days.at(-1);
   if(last?.date===p.date){last.high=p.odo;last.highPoint=p;last.sources.add(p.source)}
   else days.push({date:p.date,n:day(p.date),low:p.odo,high:p.odo,lowPoint:p,highPoint:p,sources:new Set([p.source])});
  }
  const spans=[],conflicts=[];
  days.forEach((v,i)=>{
   const p=days[i-1];
   if(p){
    if(v.low<p.high)conflicts.push({from:p.date,to:v.date,previous:p.high,current:v.low,refs:[...p.highPoint.refs,...v.lowPoint.refs]});
    else spans.push({first:p.n+1,last:v.n,km:v.low-p.high,days:v.n-p.n,sameDay:false,estimated:p.highPoint.estimated||v.lowPoint.estimated});
   }
   if(v.high>v.low)spans.push({first:v.n,last:v.n,km:v.high-v.low,days:1,sameDay:true,estimated:v.highPoint.estimated||v.lowPoint.estimated});
  });
  return {points,days,spans,conflicts,bad,invalid,marks};
 }
 // A különböző napokra rögzített értékek különbségét egyenletesen osztjuk el a köztes napokra.
 // Csak mérések által határolt napokra számolunk. A mérés napját követő naptól a következő mérés napjáig.
 function distance(m,start,end){
  if(!start||!end||!rangeValid(start,end))return {km:null,days:0,totalDays:0,conflict:false,estimated:false};
  const a=day(start),b=day(end),totalDays=b-a+1;
  const conflict=m.conflicts.some(v=>day(v.from)<=b&&day(v.to)>=a);
  let length=0,km=0,estimated=false;
  for(const s of m.spans){
   const overlap=Math.min(b,s.last)-Math.max(a,s.first)+1;
   if(overlap<=0)continue;
   km+=s.km*overlap/s.days;
   if(!s.sameDay)length+=overlap; // az egy napon belüli út nem ad újabb teljes lefedett napot
   if(s.estimated||overlap!==s.days&&s.km>0)estimated=true;
  }
  const same=m.spans.some(s=>s.sameDay&&s.first>=a&&s.first<=b);
  return {km:conflict||(!length&&!same)?null:km,days:length,totalDays,conflict,estimated};
 }
 function periods(start,end,by){
  if(!start||!end||!rangeValid(start,end))return [];
  const result=[];
  let y=+start.slice(0,4),m=by==='year'?1:+start.slice(5,7);
  const pad=n=>String(n).padStart(2,'0');
  while(true){
   const key=by==='year'?String(y):y+'-'+pad(m);
   const from=key+(by==='year'?'-01-01':'-01');
   if(from>end)break;
   const next=by==='year'?(y+1)+'-01-01':(m===12?y+1:y)+'-'+pad(m===12?1:m+1)+'-01';
   const last=iso(day(next)-1);
   result.push({key,start:from<start?start:from,end:last>end?end:last});
   if(last>=end||y>=9998)break;
   if(by==='year'||m===12){m=1;y++}else m++;
  }
  return result;
 }
 function mileageGroups(model,start,end,by){return periods(start,end,by).map(p=>({...p,...distance(model,p.start,p.end)}))}
 const types={fuel:'Üzemanyag',services:'Szerviz',expenses:'Egyéb'};
 function costRows(d,id){
  const out=[],bad=[];
  for(const k of Object.keys(types))for(const r of rowsFor(d,k,id)){
   if(k==='services'&&r.baseline||k!=='fuel'&&r.paidByMe===false)continue;
   const amount=k==='fuel'?r.totalCost:r.cost;
   if(!dateValid(r.date)||!nonneg(amount)){bad.push({date:r.date,type:k});continue}
   const category=String((k==='fuel'?r.fuelType:r.category)||'Besorolatlan');
   out.push({date:r.date,key:JSON.stringify([k,category]),type:k,category,cost:val(amount),title:String(r.title||category)});
  }
  return {rows:out,bad};
 }
 const catalog=rows=>[...new Map(rows.map(r=>[r.key,{key:r.key,type:r.type,label:types[r.type]+' · '+r.category}])).values()].sort((a,b)=>Object.keys(types).indexOf(a.type)-Object.keys(types).indexOf(b.type)||a.label.localeCompare(b.label,'hu'));
 function costSummary(all,start,end,keys){
  const selected=new Set(keys),grouped=new Map(),monthly=new Map(),rows=[];
  for(const r of all.rows)if(inRange(r.date,start,end)&&selected.has(r.key)){
   rows.push(r);const grp=grouped.get(r.key)||{type:r.type,category:r.category,cost:0,count:0};
   grp.cost+=r.cost;grp.count++;grouped.set(r.key,grp);
   const m=r.date.slice(0,7);const bucket=monthly.get(m)||{fuel:0,services:0,expenses:0};
   bucket[r.type]+=r.cost;monthly.set(m,bucket);
  }
  const categories=[...grouped.values()].sort((a,b)=>Object.keys(types).indexOf(a.type)-Object.keys(types).indexOf(b.type)||a.category.localeCompare(b.category,'hu'));
  return {rows,categories,monthly,total:rows.reduce((n,r)=>n+r.cost,0),bad:all.bad.filter(r=>!dateValid(r.date)||inRange(r.date,start,end)).length};
 }
 function fuelMetrics(d,id,start,end){
  if(!rangeValid(start,end))return null;
  const values=rowsFor(d,'fuel',id).filter(r=>dateValid(r.date)).slice().sort((a,b)=>a.date.localeCompare(b.date)||(val(a.odometer)||0)-(val(b.odometer)||0));
  let km=0,liters=0,cost=0,count=0,skipped=0,overlap=0,estimated=0;
  let considered=0;
  for(let i=0;i<values.length;i++){
   const r=values[i],prev=values[i-1];
   if(!inRange(r.date,start,end))continue;
   considered++;
   // Minden érvényes szakaszhoz azonos mintából számoljuk az árat, fogyasztást és tényleges összeget.
   if(!prev||!nonneg(prev.odometer)||!nonneg(r.odometer)||val(r.odometer)<=val(prev.odometer)||!positive(r.liters)||!nonneg(r.totalCost)){
    skipped++;continue
   }
   if(start&&prev.date<start)overlap++;
   if(prev.estimatedOdo===true||r.estimatedOdo===true)estimated++;
   km+=val(r.odometer)-val(prev.odometer);liters+=val(r.liters);cost+=val(r.totalCost);count++;
  }
  return count?{km,liters,cost,count,skipped,considered,overlap,estimated,price:cost/liters,consumption:100*liters/km,rate:100*cost/km}:null;
 }
 // Szimmetrikus felbontás: az egységár és fogyasztás középértékével számolva a két hatás összege a Ft/100 km változása.
 function compareFuel(old,current){
  if(!old||!current)return null;
  const priceEffect=(current.price-old.price)*(current.consumption+old.consumption)/2;
  const consumptionEffect=(current.consumption-old.consumption)*(current.price+old.price)/2;
  return {priceEffect,consumptionEffect,difference:current.rate-old.rate};
 }
 function overlapCycle(r,start,end){
  return dateValid(r.mountedDate)&&(!r.removedDate||dateValid(r.removedDate)&&r.removedDate>=r.mountedDate)&&(!end||r.mountedDate<=end)&&(!start||!r.removedDate||r.removedDate>=start);
 }
 // Szűrőprofilok, külön jármű és lista szerint. Csak localStorage; a biztonsági mentések és szinkron nem tartalmazzák.
 const presetKey='carListFilterPresets_v330';
 function savedPresets(){
  try{
   const p=JSON.parse(localStorage.getItem(presetKey)||'[]');
   if(!Array.isArray(p))return [];
   return p.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&typeof x.tab==='string'&&typeof x.vehicle==='string'&&typeof x.query==='string'&&typeof x.start==='string'&&typeof x.end==='string'&&typeof x.category==='string'&&rangeValid(x.start,x.end)).slice(0,120)
  }catch(_){return []}
 }
 function savePresets(rows){try{localStorage.setItem(presetKey,JSON.stringify(rows));return true}catch(_){return false}}
 function presetTools(){
  if(!['fuel','services','expenses','cycles','deadlines','master','tyres','vehicles','fuelTypes'].includes(tab))return;
  const scope=['master','vehicles','fuelTypes'].includes(tab)?'':vehicle;
  const panel=document.createElement('details');panel.className='a-presets';panel.id='filter-presets';
  panel.innerHTML='<summary>Mentett szűrések</summary><div class="a-preset-controls"><label>Korábbi szűrés<select id="preset-select" aria-label="Mentett szűrés"></select></label><div class="a-actions"><button type="button" id="preset-apply">Betöltés</button><button type="button" id="preset-delete">Eltávolítás</button></div><label>Új szűrés neve<input id="preset-name" maxlength="60" placeholder="Pl. Idei szervizek"></label><button type="button" id="preset-save">Jelenlegi szűrés mentése</button></div><small id="preset-msg" class="muted" role="status">A mentett dátumok konkrét napok. A profilok csak ezen az eszközön érhetők el.</small>';
  $('toolbar').append(panel);
  const own=()=>savedPresets().filter(x=>x.tab===tab&&x.vehicle===scope);
  const refill=id=>{
   const sel=$('preset-select');sel.replaceChildren(new Option('Válassz…',''),...own().map(x=>new Option(x.name,x.id)));
   if(id)sel.value=id;
   $('preset-apply').disabled=$('preset-delete').disabled=!sel.value;
  };
  refill();
  $('preset-select').onchange=()=>{$('preset-apply').disabled=$('preset-delete').disabled=!$('preset-select').value};
  $('preset-save').onclick=()=>{
   const name=$('preset-name').value.trim(),msg=$('preset-msg');
   if(!name){msg.textContent='Adj nevet a szűrésnek.';return}
   if(!rangeValid(listStart,listEnd)){msg.textContent='A dátumtartomány hibás.';return}
   const all=savedPresets();
   if(all.length>=120){msg.textContent='Elérted a 120 mentett szűrés határát. Törölhetsz egy régi profilt.';return}
   if(own().some(x=>x.name===name)){msg.textContent='Ilyen nevű szűrés már létezik. Válassz másik nevet.';return}
   const p={id:uid(),name,tab,vehicle:scope,query:filter,start:listStart,end:listEnd,category:listCategory};
   if(!savePresets([...all,p])){msg.textContent='Nem sikerült a helyi mentés.';return}
   refill(p.id);$('preset-name').value='';msg.textContent='Szűrés elmentve.';
  };
  $('preset-apply').onclick=()=>{
   const p=own().find(x=>x.id===$('preset-select').value);if(!p)return;
   filter=p.query;listStart=p.start;listEnd=p.end;listCategory=p.category;
   renderList();$('filter-presets').open=true;$('preset-select').value=p.id;$('preset-select').onchange();
   $('preset-msg').textContent='Szűrés betöltve.';
  };
  $('preset-delete').onclick=()=>{
   const p=own().find(x=>x.id===$('preset-select').value);if(!p)return;
   if(!savePresets(savedPresets().filter(x=>x.id!==p.id))){$('preset-msg').textContent='Nem sikerült az eltávolítás.';return}
   refill();$('preset-msg').textContent='Szűrés eltávolítva.';
  };
 }
 const fmtKm=v=>v==null?'—':money(v,0)+' km';
 const fmtFt=v=>v==null?'—':money(v,0)+' Ft';
 const fmtSigned=v=>(v>0?'+':v<0?'−':'')+money(Math.abs(v),0)+' Ft';
 const periodText=(a,b)=>date(a)+' – '+date(b);
 const statusDist=r=>r.km===null?(r.conflict?'Óraállás-ellentmondás':'Nincs elég mérés'):((r.estimated?'Becsült érték / eloszlás':'Mért határok között')+(r.days<r.totalDays?' · részleges':''));
 function bounds(d,id,today){
  const car=lists(d,'vehicles').find(x=>x.id===id);
  const m=mileage(d,id,today);
  const dates=[...m.points.map(r=>r.date),...costRows(d,id).rows.map(r=>r.date)].filter(x=>x<=today).sort();
  return {first:dates[0]||today,purchase:dateValid(car?.purchaseDate)&&car.purchaseDate<=today?car.purchaseDate:null};
 }
 function windowFor(d,id,kind,today){
  const y=+today.slice(0,4),b=bounds(d,id,today),n=day(today);
  if(kind==='year')return {start:y+'-01-01',end:today};
  if(kind==='prevyear')return {start:(y-1)+'-01-01',end:(y-1)+'-12-31'};
  if(kind==='90')return {start:iso(n-89),end:today};
  if(kind==='all')return {start:b.first,end:today};
  if(kind==='purchase')return {start:b.purchase||b.first,end:today};
  return {start:iso(n-364),end:today};
 }
 function svgChart(items,bar=false){
  const values=items.filter(x=>Number.isFinite(x.value));
  if(!values.length)return '<p class="a-empty">Nincs megjeleníthető mérés ebben az időszakban.</p>';
  const w=620,h=250,L=112,R=20,T=22,B=44,inner=w-L-R;
  const max=values.reduce((n,x)=>Math.max(n,x.value),0),min=bar?0:values.reduce((n,x)=>Math.min(n,x.value),Infinity);
  const pad=bar?Math.max(max*.1,1):Math.max((max-min)*.08,1);
  const lo=bar?0:Math.max(0,min-pad),hi=max+pad;
  const y=v=>T+(h-T-B)*(1-(v-lo)/(hi-lo));
  const x=i=>L+(i+.5)*inner/Math.max(1,items.length);
  const firstDay=items[0]?.time,lastDay=items.at(-1)?.time;
  const px=i=>bar?x(i):L+(firstDay===lastDay?.5:(items[i].time-firstDay)/(lastDay-firstDay))*inner;
  let svg=`<svg class="a-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${bar?'Időszaki futás (km)':'Óraállás (km)'}" data-chart-tooltip="1">`;
  for(let i=0;i<4;i++){const value=lo+(hi-lo)*i/3,yy=y(value);svg+=`<path d="M${L} ${yy}H${w-R}" stroke="var(--line)" stroke-dasharray="3 5"/><text x="${L-7}" y="${yy+6}" text-anchor="end">${money(value,0)}</text>`}
  if(!bar){
   // A dátumokat időarányosan ábrázoljuk; az azonos napi mérések függőlegesen helyezkednek el.
   svg+='<polyline stroke="var(--mint)" fill="none" stroke-width="2.7" points="'+items.map((v,i)=>Number.isFinite(v.value)?px(i)+','+y(v.value):'').filter(Boolean).join(' ')+'"/>';
  }
  for(const [i,v] of items.entries()){
   if(Number.isFinite(v.value)){
    const tip=esc(v.tip||v.label+' · '+fmtKm(v.value)),xx=px(i),yy=y(v.value);
    svg+=bar?`<rect class="chart-point" tabindex="0" aria-label="${tip}" data-tip="${tip}" x="${xx-Math.min(16,inner/items.length*.35)}" y="${yy}" width="${Math.min(32,inner/items.length*.7)}" height="${Math.max(.5,h-B-yy)}" rx="3" fill="${v.estimated?'var(--warn)':'var(--mint)'}"><title>${tip}</title></rect>`:
    `<circle class="chart-point" tabindex="0" aria-label="${tip}" data-tip="${tip}" cx="${xx}" cy="${yy}" r="15" fill="transparent"><title>${tip}</title></circle><circle cx="${xx}" cy="${yy}" r="5" fill="var(--panel)" stroke="${v.estimated?'var(--warn)':'var(--mint)'}" stroke-width="2.5" pointer-events="none"/>`;
   }
   if(bar&&(i%Math.max(1,Math.ceil(items.length/4))===0||i===items.length-1)){
    if(i!==items.length-1&&items.length-1-i<Math.ceil(items.length/4))continue;
    svg+=`<text x="${px(i)}" y="${h-12}" text-anchor="${i===0&&!bar?'start':i===items.length-1&&!bar?'end':'middle'}">${esc(v.label)}</text>`;
   }
  }
  if(!bar){
   const n=Math.min(3,lastDay-firstDay+1);
   for(let i=0;i<n;i++){
    const f=n===1?.5:i/(n-1),d=n===1?firstDay:Math.round(firstDay+f*(lastDay-firstDay));
    svg+='<text x="'+(L+f*inner)+'" y="'+(h-12)+'" text-anchor="'+(n===1?'middle':i===0?'start':i===n-1?'end':'middle')+'">'+esc(iso(d).slice(2).replaceAll('-','.'))+'</text>';
   }
  }
  return svg+'</svg>';
 }
 function tbl(headers,rows){
  return rows.length?'<div class="scroll a-table">'+reportTable(headers,rows)+'</div>':'<p class="muted">Nincs rögzített adat.</p>';
 }
 function metric(label,value,sub=''){return `<div class="a-metric"><span>${esc(label)}</span><strong>${esc(value)}</strong>${sub?'<small>'+esc(sub)+'</small>':''}</div>`}
 let state={kind:'365',start:'',end:'',by:'month',selection:null,car:'',details:false};
 function render(){
  $('toolbar').innerHTML=vselector();$('vsel').onchange=e=>{vehicle=e.target.value;setTab('statistics')};
  if(!veh()){$('body').innerHTML='<p class="muted">Először adj hozzá egy járművet.</p>';return}
  if(state.car!==vehicle){state.car=vehicle;state.selection=null}
  const today=todayISO();
  const available=bounds(data,vehicle,today);
  if(state.kind==='purchase'&&!available.purchase)state.kind='all';
  if(state.kind!=='custom')Object.assign(state,windowFor(data,vehicle,state.kind,today));
  const all=costRows(data,vehicle),cats=catalog(all.rows);
  $('body').innerHTML=`<div class="a-page">
   <div class="a-filter"><label>Időszak<select id="a-period"><option value="365">Utolsó 365 nap</option><option value="90">Utolsó 90 nap</option><option value="year">Idei év</option><option value="prevyear">Előző év</option><option value="purchase" ${available.purchase?'':'disabled'}>Vásárlás óta</option><option value="all">Összes adat</option><option value="custom">Egyéni időszak</option></select></label>
   <label>Kezdőnap<input type="date" id="a-start" max="${today}"></label><label>Zárónap<input type="date" id="a-end" max="${today}"></label></div>
   <div id="a-quality"></div><div id="a-content"></div></div>`;
  $('a-period').value=state.kind;$('a-start').value=state.start;$('a-end').value=state.end;
  const periodChange=()=>{
   state.start=$('a-start').value;state.end=$('a-end').value;state.kind='custom';$('a-period').value='custom';paint();
  };
  $('a-start').onchange=$('a-end').onchange=periodChange;
  $('a-period').onchange=()=>{state.kind=$('a-period').value;if(state.kind!=='custom')Object.assign(state,windowFor(data,vehicle,state.kind,today));$('a-start').value=state.start;$('a-end').value=state.end;paint()};
  const model=mileage(data,vehicle,today);
  DataQuality.render($('a-quality'),data,vehicle,today,model);
  function paint(){
   const {start,end}=state;
   if(!start||!end||!rangeValid(start,end)||end>today){$('a-content').innerHTML='<p class="warning" role="status">Adj meg érvényes, nem jövőbeli kezdő- és zárónapot.</p>';return}
   const m=distance(model,start,end),first=model.points[0]?.date,last=model.points.at(-1)?.date;
   const annual=m.km!==null&&m.days>=30?m.km/m.days*365:null;
   const p=veh(),since=dateValid(p.purchaseDate)&&p.purchaseDate<=today?distance(model,p.purchaseDate,today):null;
   const points=model.points.filter(r=>inRange(r.date,start,end));
   const lastPoint=points.at(-1),firstPoint=points[0];
   const group=mileageGroups(model,start,end,state.by);
   const comparison=periodBefore(start,end),previous=comparison?fuelMetrics(data,vehicle,comparison.start,comparison.end):null,current=fuelMetrics(data,vehicle,start,end);
   const fuelConflict=model.conflicts.some(v=>v.from<=end&&v.to>=(comparison?.start||start));
   const effect=fuelConflict?null:compareFuel(previous,current);
   const chartGroup=group.slice(-24).map(v=>({label:v.key,value:v.km,estimated:v.estimated,tip:v.key+' · '+fmtKm(v.km)+' · '+statusDist(v)}));
   const chartPoints=points.map(v=>({label:v.date.slice(2).replaceAll('-','.'),time:day(v.date),value:v.odo,estimated:v.estimated,tip:date(v.date)+' · '+fmtKm(v.odo)+' · '+v.source+(v.estimated?' · becsült':'')}));
   $('a-content').innerHTML=`<section class="a-panel"><div class="a-section-head"><h3>Futásteljesítmény</h3><span class="a-period-label">${esc(periodText(start,end))}</span></div>
   <div class="a-metrics">${metric('Időszak megtett útja',fmtKm(m.km),statusDist(m))}${metric('Óraállással határolt napok',m.days+' / '+m.totalDays,m.days<m.totalDays?'Hiányos lefedettség':'Teljes lefedettség')}${metric('Évesített futás',fmtKm(annual),annual==null?'Legalább 30 határolt nap kell':'Becslés a lefedett napok alapján')}${metric('Vásárlás óta',fmtKm(since?.km),since?statusDist(since):'Vásárlási dátum hiányzik')}</div>
   ${m.conflict?'<p class="warning">Az időszakban ellentmondásos óraállás van. A megtett út nem számolható ki. Fent az Adatminőség panelen javítható.</p>':''}
   <div class="a-chart-grid"><article class="a-chart-card"><h4>Kilométeróra-előzmény</h4><p class="muted">${firstPoint?esc(fmtKm(firstPoint.odo)+' – '+fmtKm(lastPoint.odo)):'Az időszakban nincs óraállás.'}</p>${svgChart(chartPoints)}<small class="muted">Időarányos tengely · a pontokon a forrás és a dátum. Borostyán: becsült.</small></article>
   <article class="a-chart-card"><div class="a-section-head"><h4>Megoszlás</h4><select id="a-group" aria-label="Futásteljesítmény bontása"><option value="month">Havi</option><option value="year">Éves</option></select></div>${svgChart(chartGroup,true)}<small class="muted">Időszakhatáron átnyúló szakaszoknál becsült eloszlás; hiányzó adatoknál nincs oszlop. Borostyán: becsült.</small>${group.length>24?'<small class="muted">A diagram az utolsó 24 időszakot mutatja. A táblázat teljes.</small>':''}</article></div>
   <details class="a-detail"><summary>Futásteljesítmény részletei</summary>${tbl(['Időszak','Megtett út','Határolt napok','Számítás'],group.map(v=>[v.key,fmtKm(v.km),v.days+' / '+v.totalDays,statusDist(v)]))}
    <p class="muted">Az előző mérés utáni naptól a következő mérésig egyenletes eloszlást feltételezünk, ha a szakasz átlép egy időszakhatárt. A méréseken kívüli napokra nincs becslés. Az azonos napi mérések különbsége az adott naphoz tartozik, teljes lefedett napot nem ad. Az évesített érték nem garantált előrejelzés.</p>
    <p class="muted">Teljes megfigyelési tartomány: ${first?esc(periodText(first,last)):'—'}.</p></details>
    <details class="a-detail"><summary>Óraállás-előzmények (${points.length})</summary>${tbl(['Dátum','Óraállás','Forrás'],points.slice().reverse().map(v=>[date(v.date),fmtKm(v.odo),v.source+(v.estimated?' · becsült':'')]))}
    </details></section>
   <section class="a-panel"><div class="a-section-head"><h3>Üzemanyagköltség változása</h3><span class="a-period-label">Ft / 100 km</span></div>
    <p class="muted">Tájékoztató számítás a tankolásokból, azonos hosszúságú közvetlenül előző időszakkal összevetve. ${comparison?esc(periodText(comparison.start,comparison.end)):''}</p>
    ${effect?`${previous.estimated||current.estimated?'<p class="warning">Az összehasonlítás becsült óraállásokat is tartalmaz.</p>':''}<div class="a-metrics a-effect">${metric('Korábbi költség',fmtFt(previous.rate))}${metric('Jelenlegi költség',fmtFt(current.rate))}${metric('Árhatás',fmtSigned(effect.priceEffect))}${metric('Fogyasztási hatás',fmtSigned(effect.consumptionEffect))}${metric('Együttes változás',fmtSigned(effect.difference))}</div>
    ${tbl(['Mutató','Előző','Kiválasztott'],[['Átlagos fizetett egységár',money(previous.price,2)+' Ft/L',money(current.price,2)+' Ft/L'],['Szakaszfogyasztás',money(previous.consumption,2)+' L/100 km',money(current.consumption,2)+' L/100 km'],['Szakaszok száma',previous.count,current.count],['Értékelhető út',fmtKm(previous.km),fmtKm(current.km)],['Kimaradt bejegyzések',previous.skipped,current.skipped],['Átnyúló szakaszok',previous.overlap,current.overlap],['Becsült óraállású szakaszok',previous.estimated,current.estimated]])}`:'<p class="a-empty">'+(fuelConflict?'Az összehasonlítás elmaradt: az érintett óraállások ellentmondásosak.':'Az összehasonlításhoz mindkét időszakban kell legalább egy értékelhető tankolási szakasz.')+'</p>'}
    <details class="a-detail"><summary>Számítás és korlátok</summary><p class="muted">A lezáró tankolás dátuma dönti el, melyik időszakhoz tartozik egy szakasz. Az effektív ár a szakaszok kifizetett összege osztva a literrel; a fogyasztás összes liter / összes km × 100. Az árhatás az árváltozás és a két fogyasztás középértékének szorzata. A fogyasztási hatás hasonlóan a fogyasztásváltozás és a két ár középértékének szorzata. Az eredmény a Ft/100 km változása, a futástáv változásától függetlenül. Kerekítés miatt 1 Ft eltérés lehet. Részleges és összevont tankolások, üzemanyag-keverék vagy hiányzó rekordok torzíthatnak.</p></details></section>
   <section class="a-panel"><div class="a-section-head"><h3>Időszaki költségriport</h3><button type="button" id="a-export" class="primary">PDF mentése</button></div>
    <details class="a-detail a-category"><summary>Költségkategóriák (<span id="a-cat-count"></span>)</summary>
     <div class="a-actions"><button type="button" id="a-all">Mind kijelölése</button><button type="button" id="a-none">Kijelölés törlése</button></div><div class="a-options">${cats.map((c,i)=>`<label><input type="checkbox" data-cost-key="${i}" ${state.selection===null||state.selection.includes(c.key)?'checked':''}>${esc(c.label)}</label>`).join('')||'<p class="muted">Még nincs költségkategória.</p>'}</div></details>
    <div id="a-cost-result"></div><label class="a-detail-toggle"><input type="checkbox" id="a-details" ${state.details?'checked':''}> Tételes lista a PDF-ben</label></section>`;
   $('a-group').value=state.by;$('a-group').onchange=()=>{state.by=$('a-group').value;paint()};
   $('a-details').onchange=()=>{state.details=$('a-details').checked};
   function refreshCost(){
    const keys=cats.filter((c,i)=>document.querySelector('[data-cost-key="'+i+'"]').checked).map(c=>c.key);
    const summary=costSummary(all,start,end,keys);
    $('a-cat-count').textContent=keys.length+' / '+cats.length;
    $('a-export').disabled=!keys.length;
    $('a-cost-result').innerHTML=`<div class="a-metrics">${metric('Kiválasztott költségek',keys.length?fmtFt(summary.total):'—')}${metric('Rekordok',String(summary.rows.length))}${metric('Kategóriák',String(keys.length))}</div>
     ${summary.bad?'<p class="warning">'+summary.bad+' hibás dátumú vagy összegű költségrekord kimaradt.</p>':''}
     ${tbl(['Típus','Kategória','Tételek','Összeg'],summary.categories.map(r=>[types[r.type],r.category,r.count,ft(r.cost)]))}
     <details class="a-detail"><summary>Havi bontás</summary>${tbl(['Hónap','Üzemanyag','Szerviz','Egyéb','Összesen'],[...summary.monthly].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[k,ft(v.fuel),ft(v.services),ft(v.expenses),ft(v.fuel+v.services+v.expenses)]))}</details>
     <p class="muted">Saját költségek; a gyári szerviz-alapértékek és a más által fizetett tételek kimaradnak.</p>`;
    $('a-export').onclick=()=>downloadCost(summary,periodText(start,end),keys.length);
   }
   const capture=()=>{state.selection=cats.filter((c,i)=>document.querySelector('[data-cost-key="'+i+'"]').checked).map(c=>c.key);refreshCost()};
   document.querySelectorAll('[data-cost-key]').forEach(x=>x.onchange=capture);
   for(const [id,value] of [['a-all',true],['a-none',false]])$(id).onclick=()=>{document.querySelectorAll('[data-cost-key]').forEach(x=>x.checked=value);if(value){state.selection=null;refreshCost()}else capture()};
   Cockpit.checks($('body'));refreshCost();
  }
  paint();
 }
 async function downloadCost(s,period,categoryCount){
  const carName=veh()?.name||'Jármű',pdfButton=$('a-export');pdfButton.disabled=true;
  const report=document.createElement('article');
  report.className='history-report';
  const sec=(h,headers,rows)=>'<section><h3>'+esc(h)+'</h3>'+reportTable(headers,rows)+'</section>';
  report.innerHTML='<h2>Időszaki költségriport</h2><h3>'+esc(carName)+'</h3><p>'+esc(period)+'</p><p class="report-meta">CarExpense Tracker v3.4 RC1 · Helyi adatállomány · Saját költségek · '+categoryCount+' kiválasztott kategória</p><p>Összesen '+esc(ft(s.total))+' · '+s.rows.length+' rekord.</p>'+
   (s.bad?'<p>Hibás dátumú vagy összegű kihagyott rekordok: '+s.bad+'</p>':'')+
   sec('Költségkategóriák',['Típus','Kategória','Tételek','Összeg'],s.categories.map(r=>[types[r.type],r.category,r.count,ft(r.cost)]))+
   sec('Havi bontás',['Hónap','Üzemanyag','Szerviz','Egyéb','Összesen'],[...s.monthly].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[k,ft(v.fuel),ft(v.services),ft(v.expenses),ft(v.fuel+v.services+v.expenses)]))+
   (state.details?sec('Tételek',['Dátum','Kategória','Megnevezés','Összeg'],s.rows.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(r=>[date(r.date),types[r.type]+' / '+r.category,r.title,ft(r.cost)])):'');
  try{await shareReportPdf(makeHistoryPdf(report),'CarExpense_koltsegriport_'+todayISO()+'.pdf','Időszaki költségriport PDF')}
  catch(e){safeMsg('PDF-hiba: '+(e?.message||String(e)))}
  finally{pdfButton.disabled=false}
 }
 function openFromDashboard(){
  state.kind=year==='all'?'all':year===todayISO().slice(0,4)?'year':'custom';
  if(state.kind==='custom'){state.start=year+'-01-01';state.end=year+'-12-31'}
  setTab('statistics');
 }
 return {day,iso,rangeValid,inRange,periodBefore,mileage,distance,periods,mileageGroups,costRows,catalog,costSummary,fuelMetrics,compareFuel,overlapCycle,windowFor,presetTools,render,openFromDashboard};
})();
