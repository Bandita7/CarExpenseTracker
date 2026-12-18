/* CarExpense Tracker 3.3.0. A felület a meglévő adatkezelőt és az eredeti űrlapmezőket használja. */
const Cockpit=(()=>{
 'use strict';
 const icons={
  pump:'<path d="M3 21h12m-10 0V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M5 10h10m0 4h1.7a2 2 0 0 1 2 2v1.4a1.7 1.7 0 1 0 3.4 0V9L18 5m2 2v2a1 1 0 0 0 1 1h1"/>',
 book:'<rect x="4" y="3" width="17" height="18" rx="3"/><path d="M8 3v18M2 8h3m-3 8h3m7-8h5m-5 4h5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 dash:'<path d="M4 19a10 10 0 1 1 16 0zM5 13h1m1-5 .7.7M12 5v1m5 2-5 6m6-1h1"/><circle cx="12" cy="14" r="1"/>',
 car:'<path d="M4 10l2.4-5.3A1.5 1.5 0 0 1 7.8 4h8.4a1.5 1.5 0 0 1 1.4.7L20 10M2 9l2 1m16 0 2-1M2 17v-4l2-3h16l2 3v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm4 1v2H3v-3m18 0v3h-3v-2M5.5 14h2m9 0h2"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 previous:'<path d="M19 12H5m7-7-7 7 7 7"/>',
 arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
 check:'<path d="m4 12 5 5 11-11"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-9 7h3m4 0h3m-10 3h3"/>',
 scan:'<path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M2 12h20M8 8h8m-8 8h5"/>',
 receipt:'<path d="M5 3l2.3 1.5L9.7 3 12 4.5 14.3 3l2.4 1.5L19 3v18l-2.3-1.5-2.4 1.5-2.3-1.5L9.7 21l-2.4-1.5L5 21zM9 8h6m-6 4h6m-6 4h3"/>',
 trend:'<path d="M3 17l6-6 4 4 8-9m-6 0h6v6"/>',
 bars:'<path d="M4 19V9m5 10V4m6 15v-7m5 7V7"/>',
 wallet:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 11V7q0-2 2-2l11-2 1 3m4 5h-5a2.5 2.5 0 0 0 0 5h5m-4.5-2.5h.2"/>',
 drop:'<path d="M12 2c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12zM9 15q0 2 2 2.5"/>',
 road:'<path d="M3 21 7 3m14 18L17 3M12 4v3m0 4v3m0 4v3"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2.5"/>',
 edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4M3 21h16"/>',
 bolt:'<path d="m14 2-11 12h8l-1 8 11-12h-8z"/>',
 refresh:'<path d="M21 5v6h-6m-12 8v-6h6M5 7a9 9 0 0 1 16 4m-18 2a9 9 0 0 0 16 4"/>',
 phone:'<rect x="5.5" y="2" width="13" height="20" rx="3"/><path d="M11 18.5h2"/>',
 computer:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4 0v-4"/>',
 columns:'<rect x="2" y="3" width="5" height="18" rx="1.5"/><rect x="9.5" y="3" width="5" height="18" rx="1.5"/><rect x="17" y="3" width="5" height="18" rx="1.5"/>',
  wrench:'<path d="M21 5a6 6 0 0 1-7.5 8L6 20.5a2.1 2.1 0 0 1-3-3L10.5 10A6 6 0 0 1 18 2.5L14 6.5 17 9.5Z"/>',
  gear:'<circle cx="12" cy="12" r="3.3"/><path d="m9 4 1-2h4l1 2 2 1 2-.3 2 3.5-1.6 1.7v4.2l1.6 1.7-2 3.5-2-.3-2 1-1 2h-4l-1-2-2-1-2 .3-2-3.5 1.6-1.7V9.9L3 8.2l2-3.5L7 5z"/>',
  tyre:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5.6"/><path d="M12 6.5V12l-4.5-3m9 0L12 12l3.5 4M12 12l-3.5 4"/>',
  shield:'<path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5Z"/><path d="m8 12 3 3 5-6"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9c0-4 6-4 6 0 0 2-3 2-3 4m0 3v.4"/>',
  menu:'<path d="M4 5h16M4 12h16M4 19h16"/>',
  paste:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M9 12h6m-6 4h4"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  theme:'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>',
  file:'<path d="M5 3h10l4 4v14H5zM14 3v5h5m-10 4h6m-6 4h4"/>'
 };
 const navIcons={dashboard:'grid',statistics:'bars',fuel:'book',services:'wrench',maintenance:'shield',expenses:'wallet',cycles:'tyre',report:'file',help:'help',appearance:'theme',settings:'shield',vehicles:'car',tyres:'tyre',fuelTypes:'drop',overrides:'wrench',deadlines:'calendar',master:'book'};
 const icon=key=>`<svg class="b-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[key]||icons.grid}</svg>`;
 const checkSvg='<svg class="rpa-checkbox-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path class="rpa-checkbox-path" pathLength="575.0541381835938" d="M 0 16 V 56 A 8 8 90 0 0 8 64 H 56 A 8 8 90 0 0 64 56 V 8 A 8 8 90 0 0 56 0 H 8 A 8 8 90 0 0 0 8 V 16 L 32 48 L 64 16 V 8 A 8 8 90 0 0 56 0 H 8 A 8 8 90 0 0 0 8 V 56 A 8 8 90 0 0 8 64 H 56 A 8 8 90 0 0 64 56 V 16"/><path class="rpa-checkbox-mixed" d="M16 32H48"/></svg>';
 function checks(root){
  root.querySelectorAll('input[type="checkbox"]:not(.b-tick)').forEach(input=>{
   const label=input.closest('label');
   if(!label)return;
   input.classList.add('b-tick');label.classList.add('b-choice');
   input.insertAdjacentHTML('afterend',checkSvg);
  });
 }
 function top(){window.scrollTo({top:0,behavior:'instant'})}
 function newFuel(){
  closeMobileMenu();
  if(tab==='fuel'&&document.body.classList.contains('b-writing')){top();return}
  if(tab!=='fuel')setTab('fuel');
  edit(null);
 }
 function setupFirst(){
  const types=data.fuelTypes.some(f=>f.active&&(!veh()||f.system===veh().fuelSystem));
  const target=types?'vehicles':'fuelTypes';
  setTab(target);edit(null);
  if(!types&&veh()){
   const system=$('editor').querySelector('[data-key="system"]');
   if(system)system.value=veh().fuelSystem;
  }
  safeMsg(types?'A tankolás előtt add meg az autó adatait.':'Először adj hozzá egy üzemanyagtípust, például a 95-ös benzinhez írd be, hogy 95.');
  top();
 }
 function nav(){
  if(!veh())vehicle=data.vehicles.find(v=>v.active!==false)?.id||data.vehicles[0]?.id||'';
  const page=document.body;
  page.dataset.page=tab;page.classList.remove('b-writing');
  $('editor').classList.remove('b-transaction');
  $('editor').replaceChildren();
  $('body').classList.remove('b-dashboard','b-no-cars','b-journal');
  if($('status').textContent==='Betöltés…')$('status').textContent='';
  const names={dashboard:'Áttekintés',fuel:'Tankolási napló',help:'Súgó'};
  $('title').textContent=names[tab]||tabs[tab];
  $('mobile-menu-toggle').innerHTML=icon('menu');
  const btn=$('settings-toggle');
  btn.innerHTML=icon('gear')+'Beállítások'+icon('down');
  $('about-open').innerHTML=icon('help')+'Névjegy';
  for(const node of document.querySelectorAll('#mobile-menu-panel [data-tab]')){
   const key=node.dataset.tab;
   node.innerHTML=icon(navIcons[key])+`<span>${esc(key==='fuel'?'Napló':key==='help'?'Súgó':tabs[key])}</span>`;
   if(key===tab)node.setAttribute('aria-current','page');
  }
  const main=$('nav');
  const entry=document.createElement('button');entry.type='button';entry.id='b-new';
  entry.innerHTML=icon('pump')+'Új tankolás';entry.onclick=newFuel;
  main.querySelector('[data-tab="fuel"]').after(entry);
  $('b-quick').innerHTML=[['dashboard','grid','Áttekintés'],['new','pump','Tankolás'],['fuel','book','Napló']].map(([key,ic,label])=>
   `<button type="button" data-quick="${key}"><span>${icon(ic)}</span>${label}</button>`).join('');
  $('b-quick').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   if(b.dataset.quick==='new')newFuel();else setTab(b.dataset.quick);
  });
  const car=veh();
  $('b-car').innerHTML=car?icon('car')+'<span>'+esc(car.name)+'</span>':'';
  $('b-fuel').innerHTML=car?icon('pump')+'<span>'+esc(car.fuelSystem==='diesel'?'Dízel':car.fuelSystem==='petrol'?'Benzin':car.defaultFuel||'')+'</span>':'';
  selectPage(false);
  if(settingsOpen)requestAnimationFrame(()=>{
    if(settingsOpen&&!mobileMenuOpen&&window.innerWidth>760)$('mobile-menu-panel').querySelector('#subnav .active')?.scrollIntoView({block:'nearest'});
  });
 }
 function selectPage(editingFuel){
  const active=editingFuel?'new':tab;
  $('b-quick').querySelectorAll('button').forEach(b=>{
   const selected=b.dataset.quick===active;b.classList.toggle('active',selected);
   if(selected)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  const naplo=$('nav').querySelector('[data-tab="fuel"]');
  for(const [b,on] of [[naplo,active==='fuel'],[$('b-new'),active==='new']]){
   b.classList.toggle('active',on);
   if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  }
 }
 function hero(){
  const car=veh();if(!car)return '';
  const info=[car.variant,car.modelYear||car.productionYear].filter(Boolean).join(' · ');
  const actual=vehicleOdo();
  const pic=validVehiclePhoto(car.photoDataUrl);
  return `<article class="b-hero${pic?' has-pic':''}">
   <div class="b-car-label"><div><span class="b-eyebrow">Jármű</span><h3>${esc(car.name)}</h3>${info?'<p>'+esc(info)+'</p>':''}</div>
   <div class="b-latest"><b>${actual>0?km(actual):'—'}</b><span>Utolsó óraállás</span></div></div>
   ${pic?'<div class="b-photo-space">'+vehiclePhotoHtml(car,'b-userphoto')+'</div>':'<img class="b-estate" src="./ui/estate.svg" alt="" width="480" height="156">'}</article>`;
 }
 // Ugyanazok az értékelhető szakaszok, mint a részletes fogyasztási kimutatásban.
 function sampleWindow(points,size){
  const samples=points.filter(p=>Number.isFinite(p.consumption)&&p.distance>0&&p.liters>0).slice(-size);
  const kmTotal=samples.reduce((n,p)=>n+p.distance,0);
  return {samples,avg:kmTotal?samples.reduce((n,p)=>n+p.liters,0)*100/kmTotal:null};
 }
 function lineChart(samples){
  if(!samples.length)return `<div class="b-empty-chart">${icon('trend')}<p>Két eltérő óraállású tankolás után itt látod a fogyasztást.</p></div>`;
  const vals=samples.map(p=>p.consumption),max=Math.max(...vals),min=Math.min(...vals);
  const gap=Math.max(.15,(max-min)*.22),lo=Math.max(0,Math.floor((min-gap)*10)/10),hi=Math.ceil((max+gap)*10)/10;
  const xy=samples.map((p,i)=>[samples.length===1?227:51+i*346/(samples.length-1),17+120*(hi-p.consumption)/(hi-lo)]);
  let path='M'+xy[0].join(' ');
  for(let i=1;i<xy.length;i++){
   const [x0,y0]=xy[i-1],[x1,y1]=xy[i],mid=(x0+x1)/2;
   path+=' C'+mid+' '+y0+' '+mid+' '+y1+' '+x1+' '+y1;
  }
  const lines=[0,1,2].map(n=>`<text x="0" y="${22+n*60}">${money(hi-(hi-lo)*n/2,1)}</text><path d="M46 ${17+n*60}H404" stroke="var(--line)" stroke-dasharray="4 5"/>`).join('');
  const marks=xy.map(([x,y],i)=>{
   const p=samples[i],tip=date(p.date)+' · '+money(p.consumption,2)+' L/100 km · '+km(p.distance);
  const label=samples.length<=6||(samples.length-1-i)%2===0;
   return `${label?`<text x="${x}" y="167" text-anchor="middle">${esc(p.date.slice(5).replace('-','.'))}</text>`:''}
   ${i===samples.length-1?`<circle cx="${x}" cy="${y}" r="10" fill="var(--mint)" opacity=".22"/>`:''}
   <circle class="chart-point" tabindex="0" data-tip="${esc(tip)}" aria-label="${esc(tip)}" cx="${x}" cy="${y}" r="4.7" fill="var(--panel)" stroke="var(--mint)" stroke-width="2.6"><title>${esc(tip)}</title></circle>`;
  }).join('');
  return `<svg class="b-plot" viewBox="0 0 424 178" role="group" aria-label="Fogyasztás tankolási szakaszonként" data-chart-tooltip="1">
   <defs><linearGradient id="b-fade" x2="0%" y2="100%"><stop stop-color="var(--mint)" stop-opacity=".24"/><stop offset="100%" stop-color="var(--mint)" stop-opacity=".012"/></linearGradient></defs>
   ${lines}${samples.length>1?`<path d="${path}V137H51Z" fill="url(#b-fade)"/><path d="${path}" fill="none" stroke="var(--mint)" stroke-width="2.7"/>`:''}${marks}</svg>`;
 }
 let count=6;
 function trend(){
  return `<article class="b-trend"><div class="b-trend-title"><h3>Átlagfogyasztás</h3>
   <select id="b-count" aria-label="Megjelenített tankolási szakaszok száma">${[3,6,12].map(n=>`<option value="${n}" ${count===n?'selected':''}>Utolsó ${n}</option>`).join('')}</select></div>
   <div id="b-series"></div></article>`;
 }
 function bindTrend(){
  const select=$('b-count');
  if(!select)return;
  const points=fuelStats().points.filter(p=>tab!=='dashboard'||year==='all'||p.date.startsWith(year));
  const paint=()=>{
   count=Number(select.value);
   const {samples,avg}=sampleWindow(points,count);
   $('b-series').innerHTML=`<div class="b-number">${avg===null?'—':money(avg,2)} <small>L/100 km</small></div>${lineChart(samples)}`;
  };
  select.onchange=paint;paint();
 }
 function dashboard(){
  const root=$('body'),toolbar=$('toolbar');
  root.classList.add('b-dashboard');
  const car=veh();
  if(!car){
   toolbar.replaceChildren();root.classList.add('b-no-cars');
   const hasTypes=data.fuelTypes.some(x=>x.active);
   root.innerHTML=`<div class="b-welcome"><div class="b-hero"><img class="b-estate" src="./ui/estate.svg" width="480" height="156" alt=""></div>
    <div><h3>Az első autód</h3><p>${hasTypes?'Add meg az autó adatait.':'Először vedd fel az üzemanyagtípust, majd add meg az autó adatait.'} Ha már használtad az alkalmazást, betöltheted a korábbi JSON-mentésedet.</p>
    <div class="actions"><button type="button" class="primary" id="b-setup">${icon('plus')}${hasTypes?'Jármű hozzáadása':'Üzemanyagtípus hozzáadása'}</button>
    <button type="button" id="b-import">${icon('file')}Mentés betöltése</button><button type="button" id="b-drive">Adatkezelés és Drive</button></div></div></div>`;
   $('b-setup').onclick=setupFirst;$('b-import').onclick=()=>$('upload').click();$('b-drive').onclick=()=>setTab('settings');
   return;
  }
  $('yr').setAttribute('aria-label','A kimutatás éve');
  const add=toolButton('Új tankolás',newFuel);add.className='primary b-add';add.insertAdjacentHTML('afterbegin',icon('plus'));
  const stats=root.querySelector(':scope > .stats'),events=root.querySelector('.deadline-summary'),service=root.querySelector('.maintenance-summary');
  const meta=stats.nextElementSibling;
  const detail=document.createElement('div');detail.className='b-analytics';
  while(meta.nextSibling)detail.append(meta.nextSibling);
  const head=document.createElement('div');head.className='b-dashboard-head';head.innerHTML=hero()+trend();
  const reminders=document.createElement('div');reminders.className='b-reminders';reminders.append(service,events);
  const more=document.createElement('details');more.className='b-info';more.innerHTML='<summary>Hogyan számoljuk a költséget és a fogyasztást?</summary>';more.append(meta);
  stats.classList.add('b-costs');
  [...stats.children].forEach((el,i)=>{
   const symbol=['pump','wrench','wallet','bars','trend'][i];
   const span=document.createElement('span');span.innerHTML=icon(symbol);span.append(el.firstChild);el.prepend(span);
   if(i===4){span.lastChild.textContent='Átlagfogyasztás (összes év)';span.title='Az összes értékelhető tankolási szakasz alapján'}
  });
  const link=document.createElement('div');link.className='a-dash-link';
  link.innerHTML='<div><h3>Futásteljesítmény és költségek</h3><p>Havi és éves futás, költségváltozás, időszaki riport.</p></div><button type="button">'+icon('bars')+'Statisztikák</button>';
  link.querySelector('button').onclick=()=>TripStats.openFromDashboard();
  root.replaceChildren(head,stats,link,more,reminders,detail);bindTrend();
 }
 function journal(){
  if(tab!=='fuel')return;
  const root=$('body');root.classList.add('b-journal');
  const shortLabels={liters:'Mennyiség',unitPrice:'Egységár',odometer:'Óraállás',aggregate:'Összevont'};
  root.querySelectorAll('tbody tr').forEach(row=>{
   [...row.cells].forEach((cell,i)=>{
    const key=show.fuel[i];
    if(!key)return;
    cell.dataset.label=shortLabels[key]||label('fuel',key);
    if(key==='notes'&&['','—'].includes(cell.textContent.trim()))cell.classList.add('b-blank');
    if(['full','aggregate'].includes(key)&&cell.textContent==='✓')cell.classList.add('b-yes');
   });
  });
  const hint=root.querySelector('.scroll-hint');
  if(hint)hint.textContent=root.querySelector('tbody tr')?'A legutóbbi tankolás látható legfelül.':(filter||listStart||listEnd?'A szűrésnek nincs megfelelő tankolás.':'Itt jelennek majd meg a mentett tankolások.');
  const toggle=$('b-filters');
  if(toggle)toggle.classList.toggle('has-filter',!!(listStart||listEnd));
 }
 // A dátum és az óraállás együtt határozza meg az előzményt. Egy rekord sosem saját előzménye.
 function distanceInfo(records,id,day,raw){
  if(raw===''||!day||!Number.isFinite(Number(raw)))return '';
  const odo=Number(raw);
  const prior=records.filter(a=>a.id!==id&&a.date&&a.odometer!==''&&a.odometer!=null&&Number.isFinite(Number(a.odometer))&&
    (a.date<day||(a.date===day&&num(a.odometer)<odo)))
   .sort((a,b)=>b.date.localeCompare(a.date)||num(b.odometer)-num(a.odometer))[0];
  if(!prior)return '';
  const delta=odo-num(prior.odometer);
  return delta<0?'Ellenőrizd az óraállást':(delta>0?'+':'')+km(delta);
 }
 // Magyar tagolású értékek a nyugalmi állapotban. A fókusz és a bevitel a natív mezőn marad.
 function formatFields(form,control){
  const displays=[];
  const decimal=new Intl.NumberFormat('hu-HU',{minimumFractionDigits:2,maximumFractionDigits:8});
  for(const key of ['date','odometer','liters','unitPrice','totalCost']){
   const el=control(key);
   if(key==='date'){
    const wrap=document.createElement('span');wrap.className='b-input';
    el.before(wrap);wrap.append(el);wrap.insertAdjacentHTML('beforeend',icon('calendar'));
   }
   const box=el.parentElement;
   const formatted=document.createElement('b');
   formatted.className='b-pretty';formatted.setAttribute('aria-hidden','true');
   box.append(formatted);
   displays.push(()=>{
    const v=el.value;
    box.classList.toggle('b-filled',v!=='');
    formatted.textContent=!v?'':key==='date'?date(v):(key==='liters'||!Number.isInteger(Number(v)))?decimal.format(Number(v)):money(v,0);
    if(key==='totalCost')formatted.classList.toggle('b-long',formatted.textContent.length>9);
   });
  }
  const paint=()=>displays.forEach(draw=>draw());
  for(const ev of ['input','change','focusout'])form.addEventListener(ev,paint);
  paint();
 }
 function fuelForm(editor,id){
  const form=$('editform'),grid=$('formfields'),actions=form.querySelector('.actions'),host=editor.querySelector('.camera-assist');
  document.body.classList.add('b-writing');editor.classList.add('b-transaction');selectPage(true);
  if(id)$('b-new').innerHTML=icon('pump')+'Szerkesztés';
  const context=document.createElement('div');context.className='b-context';context.innerHTML=hero()+trend();
  editor.replaceChildren(context,form);bindTrend();
  const title=document.createElement('div');title.className='b-action-title';
  title.innerHTML=`<h3>${id?'Tankolás módosítása':'Új tankolás'}</h3>`;
  const scan=$('camera-receipt-gallery');
  scan.innerHTML=icon('scan')+'Blokk beolvasása';title.append(scan);form.prepend(title);
  const control=key=>form.querySelector('[data-key="'+key+'"]');
  const order=['odometer','date','liters','unitPrice','fuelType','notes','full','aggregate','totalCost'];
  const labels={odometer:'Kilométeróra',liters:'Mennyiség',unitPrice:'Egységár',date:'Dátum',totalCost:'Fizetendő'};
  const units={odometer:'km',liters:'L',unitPrice:'Ft/L',totalCost:'Ft'};
  for(const key of order){
   const el=control(key),parent=el.closest('label');
   parent.classList.add('b-'+key);grid.append(parent);
   if(labels[key])parent.querySelector('.field-caption').textContent=labels[key];
   else if(key==='fuelType')parent.querySelector('.field-caption').textContent='Üzemanyag';
   if(units[key]){
    const wrap=document.createElement('span');wrap.className='b-input';
    parent.append(wrap);wrap.append(el);const u=document.createElement('span');u.textContent=units[key];wrap.append(u);
    if(key!=='odometer')el.inputMode='decimal';
   }
   if(key==='notes')el.placeholder='Opcionális';
   if(key==='totalCost')el.placeholder='0';
  }
  formatFields(form,control);
  const delta=document.createElement('span');delta.id='b-delta';delta.setAttribute('aria-live','polite');
  const cost=control('totalCost').closest('label');
  cost.querySelector('.field-caption').append(delta);
  const update=()=>{
   const value=distanceInfo(vehicleRows('fuel'),id,control('date').value,control('odometer').value);
   delta.textContent=value;delta.classList.toggle('b-invalid',value.startsWith('Ellenőrizd'));
  };
  for(const e of ['input','change'])form.addEventListener(e,event=>{if(['date','odometer'].includes(event.target.dataset.key))update()});
  update();
  const save=actions.querySelector('[type="submit"]');
  save.innerHTML=icon('check')+(id?'Módosítás mentése':'Tankolás mentése');
  const details=host.querySelector('details');
  const summary=details.querySelector('summary');
  summary.innerHTML=icon('paste')+'Blokkszöveg / Élő szöveg';
  host.insertBefore(save,details);actions.prepend(details);
  const result=$('camera-result'),initial=result.textContent;
  result.textContent='';
  details.ontoggle=()=>{
   if(details.open&&!result.textContent)result.textContent=initial;
   if(!details.open&&result.textContent===initial)result.textContent='';
  };
  $('cancel').addEventListener('click',()=>{render();top()});
  top();
 }
 function listTools(){
  if(tab!=='fuel')return;
  const bar=$('toolbar'),plus=bar.querySelector('.primary');
  plus.innerHTML=icon('plus')+'Új tankolás';
  const [,scan,bulk,reset,backupButton]=bar.querySelectorAll('button');
  scan.innerHTML=icon('scan')+'Blokk beolvasása';scan.className='b-scan-shortcut';
  const search=bar.querySelector('[type=search]');
  const filters=document.createElement('div');filters.id='b-extra';filters.hidden=!(listStart||listEnd);
  const more=document.createElement('button');more.type='button';more.id='b-filters';
  more.setAttribute('aria-controls',filters.id);more.setAttribute('aria-expanded',String(!filters.hidden));
  more.innerHTML='Szűrők és műveletek'+icon('down');
  more.onclick=()=>{filters.hidden=!filters.hidden;more.setAttribute('aria-expanded',String(!filters.hidden))};
  for(const el of bar.querySelectorAll('[type=date]')){
   const hint=document.createElement('label');hint.textContent=el.title;
   hint.append(el);filters.append(hint);
  }
  filters.append(reset,backupButton,bulk);
  bar.append(scan,search,more,filters);
 }
 return {checks,nav,hero,newFuel,selectPage,dashboard,journal,fuelForm,setupFirst,listTools,distanceInfo,sampleWindow,lineChart};
})();
