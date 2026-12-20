/* v3.4 RC1 – olvasási audit és explicit, eredeti rekordszerkesztőhöz vezető műveletek. */
const DataQuality=(()=>{
 'use strict';
 const list=(d,k)=>(Array.isArray(d?.[k])?d[k]:[]).filter(r=>r&&typeof r==='object');
 const present=v=>v!==''&&v!=null;
 const number=v=>(typeof v==='number'||typeof v==='string'&&v.trim()!=='')&&Number.isFinite(Number(v));
 const odo=v=>number(v)&&Number.isInteger(Number(v))&&Number(v)>=0;
 const validDate=v=>TripStats.day(v)!==null;
 const flagByType={vehicles:[['estimatedPurchase','Vásárláskori óraállás becsült']],fuel:[['estimatedOdo','Kilométeróra becsült']],services:[['estimatedOdo','Kilométeróra becsült']],expenses:[['estimatedOdo','Kilométeróra becsült']],cycles:[['estimatedMounted','Felszerelési dátum / óraállás becsült'],['estimatedRemoved','Leszerelési dátum / óraállás becsült']]};
 const find=(d,r)=>list(d,r.kind).find(x=>x.id===r.id);
 const cycleRef=(r,end=false)=>({kind:'cycles',id:r.id,source:end?'Gumi leszerelése':'Gumi felszerelése',field:end?'removedOdo':'mountedOdo',date:end?r.removedDate:r.mountedDate,odo:end?r.removedOdo:r.mountedOdo,estimated:(end?r.estimatedRemoved:r.estimatedMounted)===true});
 function cycleIssues(d,id,today){
  const issues=[],cycles=list(d,'cycles').filter(r=>r.vehicleId===id),sets=list(d,'tyres').filter(r=>r.vehicleId===id);
  const add=(code,title,detail,refs,level='warning')=>issues.push({code,title,detail,refs,level});
  const valid=[];
  for(const r of cycles){
   const start=cycleRef(r),end=cycleRef(r,true),closed=present(r.removedDate);
   const reasons=[];
   if(!validDate(r.mountedDate))reasons.push('a felszerelés dátuma hiányzik vagy érvénytelen');
   else if(today&&r.mountedDate>today)reasons.push('jövőbeli felszerelés');
   if(!odo(r.mountedOdo))reasons.push('hibás vagy hiányzó kezdő km');
   if(closed){
    if(!validDate(r.removedDate))reasons.push('érvénytelen leszerelési dátum');
    else if(today&&r.removedDate>today)reasons.push('jövőbeli leszerelés');
    if(!odo(r.removedOdo))reasons.push('hibás vagy hiányzó záró km');
    if(validDate(r.mountedDate)&&validDate(r.removedDate)&&r.removedDate<r.mountedDate)reasons.push('a leszerelés megelőzi a felszerelést');
    if(odo(r.mountedOdo)&&odo(r.removedOdo)&&Number(r.removedOdo)<Number(r.mountedOdo))reasons.push('a leszerelés km-e kisebb a felszerelésénél');
   }else if(present(r.removedOdo))reasons.push('záró km szerepel lezárási dátum nélkül');
   const setMatches=sets.filter(t=>t.name===r.setName);
   if(!r.setName||setMatches.length!==1)reasons.push(setMatches.length>1?'nem egyértelmű garnitúranév':'hiányzó vagy nem található garnitúra');
   if(present(r.currentMounted)&&[true,false,0,1,'0','1'].includes(r.currentMounted)&&([true,1,'1'].includes(r.currentMounted)===closed))reasons.push('a felszerelt állapot nem egyezik a lezárással');
   if(reasons.length)add('cycle-invalid','Hiányos vagy hibás gumiciklus',reasons.join('; ')+'.',closed||present(r.removedOdo)?[start,end]:[start]);
   if(closed&&odo(r.mountedOdo)&&odo(r.removedOdo)&&Number(r.removedOdo)>=Number(r.mountedOdo)&&present(r.cycleKm)&&(!odo(r.cycleKm)||Number(r.cycleKm)!==Number(r.removedOdo)-Number(r.mountedOdo)))
    add('cycle-total','Eltérő ciklus-kilométer','A tárolt ciklus km eltér a kezdő és záró óraállás különbségétől. A rekord mentése újraszámolja.',[start,end]);
   // Az időrendi ellenőrzés a hibás km mezőktől függetlenül fut, ha a határnapok értelmezhetők.
   if(validDate(r.mountedDate)&&(!closed||validDate(r.removedDate)&&r.removedDate>=r.mountedDate))valid.push(r);
  }
  valid.sort((a,b)=>a.mountedDate.localeCompare(b.mountedDate)||(odo(a.mountedOdo)?Number(a.mountedOdo):Infinity)-(odo(b.mountedOdo)?Number(b.mountedOdo):Infinity)||String(a.removedDate||'9999-12-31').localeCompare(String(b.removedDate||'9999-12-31'))||String(a.id).localeCompare(String(b.id)));
  let frontier=null;
  for(const r of valid){
   if(frontier){
    const from=cycleRef(frontier,true),to=cycleRef(r),end=frontier.removedDate;
    const known=odo(frontier.removedOdo)&&odo(r.mountedOdo);
    const difference=known?Number(r.mountedOdo)-Number(frontier.removedOdo):null;
    if(!end||r.mountedDate<end||r.mountedDate===end&&known&&difference<0){
     add('cycle-overlap','Átfedő gumiciklusok',!end?'Az előző ciklus még nyitott.':r.mountedDate<end?'A következő garnitúra felszerelése megelőzi az előző leszerelését.':'Azonos napra eső, egymást átfedő kilométer-tartományok.',[end?from:cycleRef(frontier),to]);
    }else if(r.mountedDate>end||known&&difference!==0){
     const dayGap=TripStats.day(r.mountedDate)-TripStats.day(end);
     add('cycle-gap','Megszakadt gumiciklus-sorozat',[
      dayGap>0?dayGap+' nap eltérés a két csere között':'Azonos csere-dátum',
      known?(difference>0?'+':'')+difference+' km eltérés':'A csere km-e nem ellenőrizhető'
     ].join(' · ')+'. Hiányzó előzmény vagy szándékos szünet is lehet.',[from,to],'notice');
    }
   }
   // A legtovább tartó korábbi ciklus megőrzése: a beágyazott átfedések se vesszenek el.
   if(!frontier||frontier.removedDate&&(!r.removedDate||r.removedDate>frontier.removedDate||r.removedDate===frontier.removedDate&&odo(r.removedOdo)&&(!odo(frontier.removedOdo)||Number(r.removedOdo)>Number(frontier.removedOdo))))frontier=r;
  }
  return issues;
 }
 function inspect(d,id,today,model=TripStats.mileage(d,id,today)){
  const issues=model.conflicts.map(c=>({code:'odo-decrease',title:'Csökkenő óraállás',detail:'−'+(c.previous-c.current)+' km. Bármelyik érték vagy dátum lehet hibás. A megtett út az érintett időszakban nem számolható ki.',refs:c.refs,level:'warning'}));
  // Gumiciklusok hiányzó/hibás adatát a részletes ciklusaudit mutatja, csak egyszer.
  for(const r of model.invalid)if(r.kind!=='cycles')issues.push({code:'odo-invalid',title:r.reason,detail:'A mérés kimaradt a futásteljesítményből.',refs:[r],level:'warning'});
  for(const k of ['fuel','services','expenses']){
   for(const r of list(d,k).filter(r=>r.vehicleId===id&&!r.baseline)){
    const ref={kind:k,id:r.id,source:k==='fuel'?'Tankolás':k==='services'?'Szerviz':'Kiadás',date:r.date,odo:r.odometer,field:'odometer',estimated:r.estimatedOdo===true};
    const reasons=[];
    if((!validDate(r.date)||today&&r.date>today)&&!model.invalid.some(x=>x.kind===k&&x.id===r.id))reasons.push('hibás, hiányzó vagy jövőbeli dátum');
    if(k==='fuel'){
     if(!number(r.liters)||Number(r.liters)<=0)reasons.push('hibás vagy hiányzó mennyiség');
     if(!number(r.unitPrice)||Number(r.unitPrice)<=0)reasons.push('hibás vagy hiányzó egységár');
     if(!number(r.totalCost)||Number(r.totalCost)<0)reasons.push('hibás vagy hiányzó végösszeg');
     if(!r.fuelType)reasons.push('hiányzó üzemanyagtípus');
    }else if(r.paidByMe!==false&&(!number(r.cost)||Number(r.cost)<0))reasons.push('hibás vagy hiányzó saját költség');
    if(reasons.length)issues.push({code:'record-invalid',title:'Ellenőrizendő rekord',detail:reasons.join('; ')+'.',refs:[ref],level:'warning'});
   }
  }
  issues.push(...cycleIssues(d,id,today));
  return {issues,estimated:model.marks.filter(r=>r.estimated)};
 }
 let open=false,estOpen=false;
 function editRef(ref){
  const r=find(data,ref);
  if(!r||!flagByType[ref.kind]||(ref.kind==='vehicles'?r.id!==vehicle:r.vehicleId!==vehicle)){safeMsg('A rekord már nem található ennél a járműnél.');return}
  open=true;
  setTab(ref.kind);
  edit(r.id,true);
 }
 function recordLabel(d,ref){
  const r=find(d,ref)||{};
  return [ref.source,r.setName||r.title||r.category||r.fuelType||r.name||''].filter(Boolean).join(' · ');
 }
 function render(host,d,id,today,model){
  if(!host)return;
  const result=inspect(d,id,today,model),links=[];
  function renderRef(ref){
   const index=links.push(ref)-1;
   return `<div class="q-record"><div><strong>${esc(recordLabel(d,ref))}</strong><span>${esc(validDate(ref.date)?date(ref.date):String(ref.date||'Dátum nélkül'))} · ${esc(odo(ref.odo)?km(ref.odo):present(ref.odo)?String(ref.odo):'Nincs km-adat')}${ref.estimated?' · becsült':''}</span></div>${ref.id?'<button type="button" data-q-edit="'+index+'">Szerkesztés</button>':''}</div>`;
  }
  const n=result.issues.length,est=result.estimated.length,errors=result.issues.filter(x=>x.level==='warning').length;
  host.innerHTML=`<section class="a-panel q-panel" aria-label="Adatminőség"><div class="a-section-head"><h3>Adatminőség</h3><span class="q-status ${errors?'q-warn':n?'q-notice':'q-ok'}">${errors?errors+' ellenőrizendő':n?n+' észrevétel':'Nincs jelzett anomália'}</span></div>
  <p class="muted">A kiválasztott jármű teljes előzménye, az időszakszűrőtől függetlenül.</p>
  <details id="q-issues" class="a-detail" ${open?'open':''}><summary>${n?'Anomáliák megtekintése ('+n+')':'Ellenőrzés részletei'}</summary>
  ${n?result.issues.map(x=>`<article class="q-issue ${x.level==='notice'?'q-info':''}"><h4>${esc(x.title)}</h4><p>${esc(x.detail)}</p><div class="q-records">${x.refs.map(renderRef).join('')}</div></article>`).join(''):'<p class="muted">A vizsgált adatok között nincs talált időrendi vagy formai ellentmondás. A hiányzó történeti rekordok ettől még nem igazolhatók.</p>'}
  </details><details id="q-estimates" class="a-detail" ${estOpen?'open':''}><summary>Becsült előzmények (${est})</summary><p class="muted">A becslés elfogadása nem szünteti meg a valódi ellentmondást. Jelölés a rekord szerkesztésekor, a Becsült előzmény résznél.</p>${est?'<div class="q-records">'+result.estimated.map(renderRef).join('')+'</div>':'<p class="muted">Nincs megjelölt becslés.</p>'}</details></section>`;
  host.querySelectorAll('[data-q-edit]').forEach(b=>b.onclick=()=>editRef(links[Number(b.dataset.qEdit)]));
  const q=host.querySelector('#q-issues'),e=host.querySelector('#q-estimates');
  q.ontoggle=()=>{open=q.open};e.ontoggle=()=>{estOpen=e.open};
 }
 function reveal(){
  open=true;const el=$('q-issues');if(el){el.open=true;el.scrollIntoView({block:'start',behavior:'smooth'})}
 }
 function cycleLink(host){
  const issues=cycleIssues(data,vehicle,todayISO());
  if(!issues.length)return;
  const el=document.createElement('div');el.className='q-cycle-link';
  el.innerHTML=`<span>${issues.length} ellenőrizendő gumiciklus-eset</span><button type="button">Adatminőség</button>`;
  el.querySelector('button').onclick=()=>{setTab('statistics');reveal()};
  host.prepend(el);
 }
 function editorControls(editor,kind,r,fromQuality=false){
  const fields=flagByType[kind];if(!fields)return;
  const form=editor.querySelector('#editform'),actions=form?.querySelector(':scope > .actions');
  if(!form||!actions)return;
  const el=document.createElement('details');el.className='q-editor';el.open=fromQuality||fields.some(([k])=>r[k]===true);
  el.innerHTML=`<summary>Becsült előzmény${fields.some(([k])=>r[k]===true)?' · megjelölve':''}</summary><p class="muted">A korábbi, nem dokumentált óraállás megjelölése. A mentés elfogadja a becslést, de nem írja felül az időrendi ellenőrzést.</p><div class="q-checks">${fields.map(([k,label])=>`<label><input type="checkbox" data-key="${k}" ${r[k]===true?'checked':''}>${esc(label)}</label>`).join('')}</div>`;
  if(kind==='cycles')el.querySelector('p').textContent='A korábbi, nem dokumentált cserehatárokat külön jelölheted. A mentés elfogadja a becslést, de nem írja felül az időrendi ellenőrzést.';
  if(kind==='cycles'){
   const get=k=>form.querySelector('[data-key="'+k+'"]');
   const total=get('cycleKm'),mounted=get('currentMounted');
   total.readOnly=true;mounted.disabled=true;
   const refresh=()=>{
    const start=get('mountedDate').value,end=get('removedDate').value,a=get('mountedOdo').value,b=get('removedOdo').value;
    total.value=end&&odo(a)&&odo(b)&&Number(b)>=Number(a)?Number(b)-Number(a):'';
    mounted.checked=!!start&&!end;
   };
   for(const k of ['mountedDate','removedDate','mountedOdo','removedOdo'])get(k).addEventListener('input',refresh);
   refresh();
  }
  form.insertBefore(el,actions);
  if(fromQuality){const note=document.createElement('p');note.className='q-return muted';note.textContent='Az Adatminőségből nyitott rekord. Mentés vagy Mégse után visszatérsz az ellenőrzéshez.';form.insertBefore(note,el)}
 }
 function normalizeEdited(state,kind){
  for(const [k] of flagByType[kind]||[])if(state[k]!==true)delete state[k];
  if(kind==='cycles'){
   if(!present(state.removedDate)&&!present(state.removedOdo))delete state.estimatedRemoved;
   state.currentMounted=!!state.mountedDate&&!state.removedDate;
   state.cycleKm=state.removedDate&&odo(state.mountedOdo)&&odo(state.removedOdo)&&Number(state.removedOdo)>=Number(state.mountedOdo)?Number(state.removedOdo)-Number(state.mountedOdo):'';
  }
  return state;
 }
 function cellNote(kind,col,r){
  const k=kind==='cycles'?(col==='mountedOdo'?'estimatedMounted':col==='removedOdo'?'estimatedRemoved':''):col==='odometer'?'estimatedOdo':'';
  return k&&r[k]===true?' <span class="q-estimate-tag">becsült</span>':'';
 }
 return {inspect,cycleIssues,render,reveal,cycleLink,editorControls,normalizeEdited,cellNote};
})();
