const drawings={
shop:'<path d="M3 10v11h18V10M2 9l2-6h16l2 6M2 9q2 5 5 0 2 5 5 0 2 5 5 0 3 5 5 0M9 21v-6h6v6"/>',
money:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5 9h1m12 6h1"/>',
install:'<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M9 11h6m-3-3v6m-1 4h2"/>',
qibla:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/>',
mos:'<path d="M2 21h20M4 20V8m16 12V8M2.5 8h3l-1.5-4zM18.5 8h3l-1.5-4zM7 20v-7h10v7M7 13C5 9 10 8 12 5c2 3 7 4 5 8M10 21v-3a2 2 0 0 1 4 0v3M12 5V3"/>',
food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M19 21V3c-4 2-5 7-5 11h5"/>',
room:'<path d="M4 21v-9c0-4 4-7 8-10 4 3 8 6 8 10v9H4zm3 0v-8q0-3.5 5-7 5 3.5 5 7v8M2 21h20"/>',
search:'<circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/>',
fav:'<path d="M6 3h12q1 0 1 2v16l-7-4.6L5 21V5q0-2 1-2z"/>',
map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
loc:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
list:'<path d="M9 5h12m-12 7h12M9 19h12M3 5h1m-1 7h1m-1 7h1" stroke-width="2.2"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h12"/>',
plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
down:'<path d="m6 9 6 6 6-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
route:'<path d="M9 6h8a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h7"/><circle cx="5" cy="6" r="3"/><circle cx="18" cy="20" r="2.6"/>',
}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+drawings[k]+'</svg>'
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(id,t,cls='')=>'<button class="'+cls+'" data-do="'+id+'">'+t+'</button>'
const cities={'Казань':[55.77977,49.11553],'Альметьевск':[54.90079,52.28544],'Набережные Челны':[55.74358,52.43288],'Зеленодольск':[55.8463,48.5158],'Нижнекамск':[55.64366,51.7998],'Елабуга':[55.7576,52.03136],'Бугульма':[54.53529,52.8104],'Чистополь':[55.364,50.628],'Болгар':[54.975,49.03]}
const firstBashkirCity=Object.keys(cities).length
Object.assign(cities,{"Уфа":[54.7261409,55.947499],"Стерлитамак":[53.6194416,55.9616172],"Салават":[53.361687,55.924641],"Нефтекамск":[56.0884031,54.2478094],"Октябрьский":[54.4809722,53.4660062],"Сибай":[52.720425,58.665466],"Туймазы":[54.6019135,53.6952117],"Белорецк":[53.9680705,58.4099549],"Ишимбай":[53.4546454,56.0439119],"Кумертау":[52.760975,55.796482],"Бирск":[55.4206774,55.5407179],"Дюртюли":[55.4855494,54.8732988],"Белебей":[54.106495,54.107811],"Мелеуз":[52.96328,55.928612],"Учалы":[54.316597,59.384636],"Янаул":[56.2657877,54.9291819],"Благовещенск":[55.046236,55.9611693],"Агидель":[55.8989632,53.9341908],"Давлеканово":[54.2129656,55.0307219],"Баймак":[52.597919,58.30756],"Межгорье":[54.2410247,57.9736815]})
const dlg=$('dialog'),input=$('input'),result=$('#results')
let points=[],filtered=[],kind='all',favorites=false,saved=new Set(),anchor=cities['Казань'],city='Казань',from='city',limit=24,mode='pd',chosen,timer,request=0
try{saved=new Set(JSON.parse(localStorage.getItem('namaz-saved')||'[]'))}catch{}
const map=L.map('map',{zoomControl:false,attributionControl:false,zoomSnap:.25,minZoom:5,maxZoom:19}).setView(anchor,15.25)
L.control.attribution({prefix:false,position:'bottomleft'}).addTo(map).addAttribution('<a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>')
let fallback=false
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).on('tileerror',()=>{
 if(fallback)return;fallback=true
 notify('Часть карты не загрузилась. Список и маршруты доступны.')
}).addTo(map)
const marks=L.layerGroup().addTo(map)
const pin=(p,html,s,anchor,title)=>L.marker(p,{icon:L.divIcon({html,className:'',iconSize:[s,s],iconAnchor:anchor}),title,alt:title,keyboard:true,riseOnHover:true})
const firstVolga=Object.keys(cities).length
Object.assign(cities,{"Самара": [53.1956255, 50.1014927], "Пермь": [58.0108531, 56.2318528], "Саратов": [51.530018, 46.034683], "Оренбург": [51.7671248, 55.0978517], "Пенза": [53.1953477, 45.0190437], "Нижний Новгород": [56.3264816, 44.0051395], "Йошкар-Ола": [56.6315556, 47.8868803], "Саранск": [54.18671, 45.18383], "Ульяновск": [54.3150278, 48.403373], "Чебоксары": [56.1399598, 47.2480999], "Ижевск": [56.8529729, 53.2103071], "Киров": [58.6035661, 49.6666241]})
const firstRussia=Object.keys(cities).length
Object.assign(cities,{"Москва": [55.7505412, 37.6174782], "Санкт-Петербург": [59.938732, 30.316229], "Калининград": [54.710128, 20.5105838], "Грозный": [43.3197031, 45.6934308], "Нальчик": [43.4769604, 43.5966578], "Назрань": [43.2319005, 44.7540343], "Черкесск": [44.2285229, 42.048257], "Ставрополь": [45.0433245, 41.9690934], "Владикавказ": [43.024593, 44.68211], "Краснодар": [45.0351532, 38.9772396], "Ростов-на-Дону": [47.2222596, 39.7198736], "Волгоград": [48.7081906, 44.5153353], "Астрахань": [46.3498308, 48.0326203], "Майкоп": [44.6062079, 40.104053], "Екатеринбург": [56.8382071, 60.6007886], "Тюмень": [57.153534, 65.542274], "Челябинск": [55.1598408, 61.4025547], "Сургут": [61.2419217, 73.3952717], "Салехард": [66.5298656, 66.6146311], "Новосибирск": [55.0288307, 82.9226887], "Омск": [54.991375, 73.371529], "Иркутск": [52.2891225, 104.279829], "Красноярск": [56.0091173, 92.872586], "Улан-Удэ": [51.8357841, 107.5839105], "Чита": [52.033409, 113.500893]})
Object.assign(cities,{"Владивосток": [43.1150678, 131.8855768], "Якутск": [62.0274078, 129.7319787], "Петропавловск-Камчатский": [53.0199838, 158.6471356], "Южно-Сахалинск": [46.9574273, 142.727438], "Хабаровск": [48.4812568, 135.0762968], "Благовещенск": [50.2600417, 127.5337378], "Магадан": [59.5645655, 150.8078832]})
const firstDA=Object.keys(cities).length;Object.assign(cities,{"\u041c\u0430\u0445\u0430\u0447\u043a\u0430\u043b\u0430": [42.9830241, 47.5048717], "\u041a\u0430\u0441\u043f\u0438\u0439\u0441\u043a": [42.8921817, 47.6372105], "\u0414\u0435\u0440\u0431\u0435\u043d\u0442": [42.057858, 48.2887648], "\u0425\u0430\u0441\u0430\u0432\u044e\u0440\u0442": [43.246916, 46.5855184], "\u0411\u0443\u0439\u043d\u0430\u043a\u0441\u043a": [42.8260906, 47.1219624], "\u0418\u0437\u0431\u0435\u0440\u0431\u0430\u0448": [42.5647434, 47.8697153], "\u041a\u0438\u0437\u043b\u044f\u0440": [43.8546727, 46.7139329], "\u041a\u0438\u0437\u0438\u043b\u044e\u0440\u0442": [43.1999049, 46.8713343], "\u0414\u0430\u0433\u0435\u0441\u0442\u0430\u043d\u0441\u043a\u0438\u0435 \u041e\u0433\u043d\u0438": [42.1152434, 48.1864201], "\u042e\u0436\u043d\u043e-\u0421\u0443\u0445\u043e\u043a\u0443\u043c\u0441\u043a": [44.6592701, 45.6501591]});
let my,dataReady=false,autoPending=false,dialogOpener=null
let autoLocation=true,autoLocationAttempted=false,gpsFix=null
try{
 autoLocation=localStorage.getItem('muslimap-no-auto-location')!=='1'
 autoLocationAttempted=localStorage.getItem('muslimap-location-requested')==='1'
}catch{}
function rememberLocationRequest(){
 autoLocationAttempted=true
 try{localStorage.setItem('muslimap-location-requested','1')}catch{}
}
async function startLocation(){
 if(!autoLocation)return
 if(!autoLocationAttempted){gps(true);return}
 const currentRequest=request
 try{
  const permission=await navigator.permissions.query({name:'geolocation'})
  if(autoLocation&&request===currentRequest&&permission.state==='granted')gps(true)
 }catch{}
}
function locationPreference(value){autoLocation=value;try{if(value)localStorage.removeItem('muslimap-no-auto-location');else localStorage.setItem('muslimap-no-auto-location','1')}catch{}}
function clearLocation(){gpsFix=null;request++;autoPending=false;locationPreference(false);position(cities['Казань'],'Казань','city',14);if(my){my.remove();my=null}}
function privacySettings(){modal('Настройки данных','<p>Геопозиция нужна только для поиска ближайших мест. Она не сохраняется в хранилище сайта. Карта загружается с OpenStreetMap; область просмотра может указывать на ваше примерное местоположение.</p><p>Автоматический запрос при открытии: <strong>'+(autoLocation?'включён':'выключен')+'</strong>.</p>'+btn('location-pref',autoLocation?'Отключить автозапрос':'Включить автозапрос','more')+btn('forget-location','Сбросить текущую геопозицию','more')+btn('clear-favorites','Удалить избранное с этого устройства','more')+'<p>Чтобы полностью отозвать разрешение, измените доступ к геопозиции в настройках браузера. Поиск по городу доступен без неё.</p><p><a href="privacy.html">Конфиденциальность</a> · <a href="terms.html">Условия использования</a></p>')}
const fmt=d=>d<1000?Math.round(d)+' м':(d/1000).toLocaleString('ru',{maximumFractionDigits:1})+' км'
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9әөңүҗһғҡҙҫұ]+/gi,' ').trim()
function notify(message){clearTimeout(timer);$('#note').hidden=false;$('#note').textContent=message;timer=setTimeout(()=>$('#note').hidden=true,4300)}
// Keep the map fixed underneath a freely resizable mobile sheet.
const mobileSheet=matchMedia('(max-width:740px)'),sheet=$('#sheet'),head=$('#head'),grip=$('#grip')
let sheetHeight=0,sheetDrag=null,suppressSheetClick=0,sheetResizeFrame=0,sheetStop=1
function sheetBounds(){
 const viewport=$('main').clientHeight
 const top=Math.ceil($('header').getBoundingClientRect().bottom)+10
 const safe=parseFloat(getComputedStyle(document.body).getPropertyValue('--sheet-safe'))||0
 const min=54+safe,max=Math.max(min,viewport-top)
 return {min,max,mid:Math.min(max,Math.max(min,Math.round(viewport*(viewport<=700?.47:.48))))}
}
function sheetStops(){
 const {min,mid,max}=sheetBounds()
 return [min,mid,max]
}
function nearestSheetStop(stops,height){
 return stops.reduce((best,stop,index)=>Math.abs(stop-height)<Math.abs(stops[best]-height)?index:best,0)
}
function settleSheet(start,height,velocity){
 const stops=sheetStops()
 const nearest=nearestSheetStop(stops,height)
 if(Math.abs(velocity)<.45)return nearest
 const direction=Math.sign(velocity)
 return Math.max(0,Math.min(2,direction>0?Math.max(nearest,start+1):Math.min(nearest,start-1)))
}
function setSheetHeight(value,animate=false){
 if(!mobileSheet.matches)return
 const {min,max}=sheetBounds()
 const h=Math.round(Math.max(min,Math.min(max,value)))
 sheetHeight=h
 if(!sheetDrag)sheetStop=nearestSheetStop(sheetStops(),h)
 sheet.classList.toggle('sheet-animate',animate)
 document.body.style.setProperty('--sheet-height',h+'px')
 const closed=h<=min+4,compact=h<Math.min(max,204),full=h>=max-8
 document.body.classList.toggle('sheet-closed',closed)
 document.body.classList.toggle('sheet-compact',compact)
 document.body.classList.toggle('sheet-full',full)
 document.body.classList.toggle('sheet-tools-hidden',h>max-150)
 for(const el of [$('#results'),sheet.querySelector('nav')]){
  el.inert=closed||(compact&&el!==$('#results'))
 }
 $('#toggle').innerHTML=icon(full?'map':'list')+(full?'Карта':'Список')
 $('#toggle').setAttribute('aria-expanded',String(full))
 grip.setAttribute('aria-expanded',String(!closed))
 grip.setAttribute('aria-label',closed?'Развернуть список мест':'Изменить высоту списка; стрелки вверх и вниз, Home — свернуть, End — развернуть')
}
function expand(state){
 if(!mobileSheet.matches)return
 const {mid,max}=sheetBounds()
 setSheetHeight(state?max:mid,true)
}
function toggleSheet(){
 const {min,mid,max}=sheetBounds()
 setSheetHeight(sheetHeight<=min+5?mid:sheetHeight>=max-8?mid:max,true)
}
function visibleMapCenter(){
 if(!mobileSheet.matches)return map.getCenter()
 const size=map.getSize()
 return map.containerPointToLatLng([size.x/2,Math.max(0,(size.y-sheetHeight)/2)])
}
function move(p,z){map.setView(p,z,{animate:false});$('#here').hidden=true}
function center(p,z){if(mobileSheet.matches){const {mid}=sheetBounds();const offset=Math.min(sheetHeight||mid,map.getSize().y-40)/2;p=map.unproject(map.project(p,z).add([0,offset]),z)}move(p,z)}
function showPins(){
 marks.clearLayers()
 const buckets=new Map(),z=map.getZoom(),b=map.getBounds().pad(.15)
 for(let p of filtered){
  if(!b.contains(p.ll))continue
  let q=map.project(p.ll,z),key=Math.floor(q.x/51)+'x'+Math.floor(q.y/51)
  if(!buckets.has(key))buckets.set(key,[])
  buckets.get(key).push(p)
 }
 for(let a of buckets.values()){
  let p=a[0],cluster=a.length>1,pt=cluster?L.latLngBounds(a.map(x=>x.ll)).getCenter():p.ll
  let m=pin(pt,cluster?'<span class="cl">'+a.length+'</span>':'<span class="marker '+p.type+'">'+icon(p.type)+'</span>',39,cluster?[19,19]:[19,43],cluster?'Приблизить группу из '+a.length:p.name)
  m.on('click',()=>{
   if(!cluster)detail(p)
   else if(z>=18||a.every(item=>item.ll.equals(p.ll)))modal('Места рядом',a.map(item=>btn('place:'+item.id,esc(item.name),'more')).join(''))
   else center(pt,Math.min(18,z+2))
  }).addTo(marks)
 }
}
map.on('moveend',showPins).on('dragend',()=>{cancelAuto();$('#here').hidden=false})
map.on('click',e=>{if(picking)position(e.latlng,'Точка','manual',map.getZoom())})
let picking=false
function position(ll,label,source,z=15.25){
 request++;autoPending=false;picking=false;$('#here').textContent='Искать в этой области';anchor=L.latLng(ll);city=label;from=source;input.value='';favorites=false;kind='all';expand(false)
 if(my)my.remove()
 my=pin(anchor,'<div class="origin '+(from==='gps'?'':'manual')+'"></div>',20,[10,10],from==='gps'?'Вы здесь':'Центр поиска').addTo(map)
 center(anchor,z);if(dataReady)update()
}
const categoryBar=$('#chips')
const categorySlider=categoryBar.querySelector('.category-slider')
function positionCategorySlider(){
 const selected=categoryBar.querySelector('button.on')
 if(!selected)return
 categorySlider.style.width=selected.offsetWidth+'px'
 categorySlider.style.height=selected.offsetHeight+'px'
 categorySlider.style.transform='translate('+selected.offsetLeft+'px,'+selected.offsetTop+'px)'
 categoryBar.classList.add('has-slider')
}
const categoryResize=new ResizeObserver(positionCategorySlider)
categoryResize.observe(categoryBar)
for(const button of categoryBar.querySelectorAll('button'))categoryResize.observe(button)
let foodGroup='cafe'
const foodTabs=$('#food-tabs')
function update(focus=false){
 let words=norm(input.value).split(' ').filter(Boolean)
 filtered=points.filter(p=>(kind==='all'||kind===p.type)&&(!favorites||saved.has(p.id))&&words.every(w=>p.search.includes(w)))
 foodTabs.hidden=kind!=='food'
 if(kind==='food'){
  const shops=filtered.filter(p=>p.shop)
  const cafes=filtered.filter(p=>!p.shop)
  for(const button of foodTabs.querySelectorAll('button')){
   const group=button.dataset.do
   button.setAttribute('aria-pressed',String(group===foodGroup))
   button.querySelector('strong').textContent=group==='shop'?shops.length:cafes.length
  }
  filtered=foodGroup==='shop'?shops:cafes
 }
 const query=words.join(' ')
 for(const p of filtered){
  p.dist=map.distance(anchor,p.ll)
  p.nameMatch=query&&norm(p.name).includes(query)?1:0
 }
 filtered.sort((a,b)=>b.nameMatch-a.nameMatch||a.dist-b.dist)
 all('#chips button').forEach(b=>{b.classList.toggle('on',b.dataset.do===kind);b.setAttribute('aria-pressed',String(b.dataset.do===kind))})
 positionCategorySlider()
 all('[data-do=fav]').forEach(b=>{b.classList.toggle('active',favorites);b.setAttribute('aria-pressed',String(favorites))})
 all('[data-do=cities]').forEach(b=>b.innerHTML=esc(city)+icon('down'))
 $('h1').textContent=favorites?'Избранное':words.length?'Результаты поиска':from==='gps'?'Рядом с вами':from==='manual'?'Рядом с точкой':'Места поблизости'
 $('#caption').textContent=(words.length?"Сначала совпадения по названию":from==='city'?'От центра города':from==='gps'?'От вашей позиции':'От выбранной точки')+' · по прямой'
 result.scrollTop=0;limit=24;rows();showPins()
 if(focus&&filtered.length)center(filtered[0].ll,15.25)
}
function star(p){return '<button data-do="save:'+p.id+'" class="bookmark '+(saved.has(p.id)?'active':'')+'" aria-pressed="'+saved.has(p.id)+'" aria-label="'+(saved.has(p.id)?'Убрать из избранного':'В избранное')+'">'+icon('fav')+'</button>'}
function rows(){
 result.innerHTML=filtered.slice(0,limit).map(p=>{
  const category=(p.category||(p.type==='room'?'Молельная комната':'Мечеть'))+(p.pending?' · Не подтверждено':'')
  const link=routeURL(from==='city'?null:anchor,p.ll,'pd')
  return `<article>
   <button class="row" data-do="place:${p.id}">
    <span class="thumb ${p.type}" aria-hidden="true">${icon(p.type)}</span>
    <span class="meta"><strong>${esc(p.name)}</strong><small>${esc(p.address)}</small>${p.type==='food'?venueRating(p):''}
    <em>${fmt(p.dist)} <span class="${p.type}"> · ${category}</span></em></span>
   </button>${star(p)}
   <div class="row-actions">
   ${p.type==='food'?'<button class="venue-find" data-do="place:'+p.id+'">'+icon('search')+'Найти информацию</button>':''}
   <a class="row-route" href="${esc(link)}" target="_blank" rel="noreferrer" aria-label="Составить маршрут к ${esc(p.name)}">${icon('route')}Составить маршрут</a></div>
  </article>`
 }).join('')+(filtered.length>limit?btn('more','Показать ещё','more'):'')
 if(!filtered.length)result.innerHTML='<div class="empty">'+(favorites?'Нет сохранённых мест по этим условиям. Используйте значок закладки у места.':'Места не найдены. Попробуйте другое название или город.')+'</div>'+btn('reset','Показать все места','more')
}
function showThemeSettings(){
 modal('Оформление','<div class="theme-options" role="group" aria-label="Тема">'+Object.entries(themeLabels).map(([key,label])=>'<button data-do="theme-choice:'+key+'" aria-pressed="'+(key===themeChoice)+'">'+label+'</button>').join('')+'</div>'+btn('project-menu','Назад в меню','more'))
}
function modal(title,html){if(!dlg.open)dialogOpener=document.activeElement;dlg.innerHTML='<div class="line"><h2 id="dialog-title" tabindex="-1">'+esc(title)+'</h2><button data-do="close" aria-label="Закрыть">'+icon('close')+'</button></div>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#dialog-title').focus()}
dlg.addEventListener('close',()=>{if(dialogOpener?.isConnected)dialogOpener.focus();else $('#results').focus();dialogOpener=null})
function suggestPlace(){
 const recipient='dunaevkamil27@gmail.com'
 modal('Предложить место',`
  <form class="suggest-form" id="place-proposal">
   <label>Категория<select name="category" required>
    <option value="">Выберите категорию</option><option>Мечеть</option>
    <option>Молельная комната</option><option>Халяльное кафе или ресторан</option>
   </select></label>
   <label>Название места<input name="title" required maxlength="80" placeholder="Например, ТЦ «Центральный»"></label>
   <label>Адрес, координаты или ссылка на карту<input name="address" required maxlength="220" placeholder="Город, улица и дом"></label>
   <label>Комментарий (необязательно)<textarea name="notes" rows="2" maxlength="250" placeholder="Этаж, вход, часы работы"></textarea></label>
   <input type="text" name="_honey" hidden tabindex="-1" autocomplete="off">
   <small>Заявку проверит команда Muslimap. Укажите только общедоступные сведения о месте. Для отправки используется FormSubmit. <a href="privacy.html" target="_blank" rel="noopener">Подробнее</a></small>
   <button class="primary" type="submit">Отправить на проверку</button>
   <div role="status" aria-live="polite"></div>
  </form>`)
 const form=$('#place-proposal'),status=form.querySelector('[role=status]')
 const send=form.querySelector('button')
 form.oninput=e=>{e.target.setCustomValidity('');status.replaceChildren()}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(send.disabled||form.elements._honey.value)return
  const {category,title,address,notes}=form.elements
  for(const field of [title,address]){
   if(!field.value.trim()){
    field.setCustomValidity('Заполните поле.')
    field.reportValidity()
    return
   }
  }
  const payload={
   _subject:'Muslimap — новое место',
   'Категория':category.value,'Название':title.value.trim(),
   'Адрес или ссылка':address.value.trim(),'Комментарий':notes.value.trim()
  }
  const controls=Array.from(form.elements)
  controls.forEach(el=>el.disabled=true)
  send.textContent='Отправляем…'
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),130000)
  const slow=setTimeout(()=>status.textContent='Ждём ответа почтового сервиса. Не закрывайте форму.',8000)
  try{
   const response=await fetch('https://formsubmit.co/ajax/'+recipient,{
    method:'POST',headers:{'Accept':'application/json'},
    body:new URLSearchParams(payload),signal:controller.signal,credentials:'omit',referrerPolicy:'origin'
   })
   if(!response.ok)throw Error()
   const data=await response.json()
   if(data.success!==true&&data.success!=='true')throw Error()
   if(form.isConnected&&dlg.open)modal('Спасибо!','<p>Сервис принял заявку. Место появится на карте после проверки.</p>'+btn('close','Готово','primary'))
  }catch{
   controls.forEach(el=>el.disabled=false)
   send.textContent='Попробовать снова'
   status.textContent='Подтверждение не получено. Заявка могла дойти, поэтому не отправляйте её повторно сразу. Для связи: '+recipient
   if(form.isConnected&&dlg.open)status.scrollIntoView({block:'nearest'})
  }finally{clearTimeout(timer);clearTimeout(slow)}
 }
}
function routeURL(start,end,mode){
 const coordinates=p=>p.lat.toFixed(6)+','+p.lng.toFixed(6)
 return 'https://yandex.ru/maps/?mode=routes&rtext='+(start?coordinates(start):'')+'~'+coordinates(end)+'&rtt='+mode
}
function route(){let a=$('#route');a.href=routeURL(from==='city'?null:anchor,chosen.ll,mode);all('.modes button').forEach(b=>{b.classList.toggle('on',b.dataset.do==='mode:'+mode);b.setAttribute('aria-pressed',String(b.dataset.do==='mode:'+mode))})}
const venueCards=new Map([
 ['Казань, Татарстан, 7',{id:'87736339326',rating:4.9}],
 ['Казань, Спартаковская, 12',{id:'191205451731',rating:4.7}],
 ['Казань, проспект Ямашева, 76',{id:'104775674406',rating:5}],
 ['Казань, улица Родины, 33А к9',{id:'82461877325',rating:5,description:'В кафе подают плов, шашлык и люля-кебаб.'}],
 ['Казань, улица Некрасова, 9',{id:'233627152480',rating:5,description:'Суши-бар с завтраками и роллами, в том числе «Филадельфия».'}],
 ['Казань, проспект Победы, 141',{id:'169728707018',rating:4.8,description:'Ресторан в ТЦ «МЕГА». В меню татарская кухня и блюда народов мира.',source:'https://mega.gusrest.ru/'}],
 ['Казань, Баумана, 47/9',{description:'Татарская кухня. В основе меню — кыстыбый, лепёшка с картофельной начинкой.',source:'https://visit-tatarstan.com/places/cafes-and-restaurants/tyubetej/'}],
 ['Казань, Газовая улица, 14',{id:'46290569785',description:'Татарская выпечка, зур бэлиш с говядиной, кыстыбый с картофелем и грибами, пироги.',source:'https://eniem-ashlary.ru/reczepty/'}],
 ['Казань, улица Маршала Чуйкова, 15Б',{description:'Татарская, узбекская и русская кухня. Есть завтраки и десерты.',source:'https://www.kafezamzam.ru/'}]
])
function venueRating(place){
 const rating=venueCards.get(place.address)?.rating
 if(!rating)return ''
 const label=rating.toFixed(1).replace('.',',')
 return '<span class="venue-rating" aria-label="Оценка Яндекс Карт '+label+' из 5"><span aria-hidden="true" class="rating-stars"><span class="stars-'+rating*10+'">★★★★★</span>★★★★★</span> '+label+'</span>'
}
const kazanMenus=new Map([
 ['Медина Food',{menu:'https://medinafoodkzn.ru/',photo:'medina',description:'В меню кафе есть завтраки, бизнес-ланчи, шашлык, пицца и японские блюда.'}],
 ['Кыстыбый',{menu:'https://kstbcafe.ru/menu/kistibii',photo:'kystybiy',description:'Кафе татарской кухни. В меню сети есть кыстыбый с разными начинками, завтраки и горячие блюда.'}],
 ['Урман',{menu:'https://cafeurman.ru/',description:'Семейное кафе. В меню есть татарские и восточные блюда, пицца и десерты.'}],
 ['Азу',{menu:'https://azu.cafe/',description:'Кафе татарской кухни. В меню есть выпечка, супы и горячие блюда.'}],
 ['Тюбетей',{menu:'https://tubatay.com/',description:'Ресторан татарской кухни. В меню есть кыстыбый и эчпочмаки.'}],
 ['Туган авылым',{menu:'https://tugan-avilim.ru/kitchen',description:'Ресторан татарской кухни в комплексе «Туган авылым».'}]
])
function venueDetails(place){
 const card=venueCards.get(place.address)
 const id=card?.id
 const query=encodeURIComponent((place.type==='mos'?'мечеть ':place.type==='room'?'молельная комната ':'')+place.name+' '+place.address)
 const url=id?'https://yandex.ru/maps/org/'+id+'/':'https://yandex.ru/maps/?text='+query
 const panel=document.createElement('section')
 panel.className='venue-details'
 if(card?.rating)panel.insertAdjacentHTML('beforeend',venueRating(place)+'<small>Оценка Яндекс Карт на момент проверки</small>')
 if(card?.description){
  const description=document.createElement('p')
  description.textContent=card.description
  panel.append(description)
  if(card.source){
   const source=document.createElement('a')
   source.href=card.source
   source.target='_blank'
   source.rel='noopener noreferrer'
   source.textContent='Источник описания'
   panel.append(source)
  }
 }
 const profile=place.address.startsWith('Казань')&&kazanMenus.get(place.name)
 if(profile){
  if(profile.photo){
   const photo=document.createElement('img')
   photo.src='venue-photos/'+profile.photo+'.jpg'
   photo.alt='Блюдо из меню '+place.name
   panel.append(photo)
  }
  const description=document.createElement('p')
  description.textContent=profile.description
  const menu=document.createElement('a')
  menu.href=profile.menu
  menu.target='_blank'
  menu.rel='noopener noreferrer'
  menu.className='venue-menu'
  menu.textContent='Открыть меню'
  if(profile.photo)menu.title='Меню и источник фото'
  panel.append(description,menu)
 }
 if(id){
  const reviews=document.createElement('details')
  reviews.innerHTML='<summary>Оценки и отзывы на Яндекс Картах</summary><small>При открытии Яндекс получит IP-адрес и данные браузера.</small>'
  reviews.addEventListener('toggle',()=>{
   if(!reviews.open||reviews.querySelector('iframe'))return
   const frame=document.createElement('iframe')
   frame.title='Отзывы о заведении '+place.name
   frame.referrerPolicy='no-referrer'
   frame.src='https://yandex.ru/maps-reviews-widget/'+id+'?comments'
   reviews.append(frame)
  })
  panel.append(reviews)
 }
 const link=document.createElement('a')
 link.href=url
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.className='venue-find'
 link.innerHTML=icon('search')+'Найти информацию'
 panel.append(link)
 const hint=document.createElement('small')
 hint.textContent='Оценки, отзывы и фотографии в Яндекс Картах'
 panel.append(hint)
 $('#route-options').before(panel)
}
const donationUrl='https://t.tb.ru/pm_short/Ao7sXPTTAr9'
function donationLink(){
 if(!donationUrl)return ''
 return '<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(donationUrl)+'">Пожертвовать через Т-Банк</a><p><small>В Т-Банке сбор называется «Сбор на общедомовые нужды». Организатор — Камиль Д.</small></p>'
}
let placeDetails={}
function showPlaceDetails(place){
 const data=placeDetails[place.url]
 if(!data)return
 const block=document.createElement('div')
 if(data.photo?.startsWith('venue-photos/mosque-')){
  const image=document.createElement('img')
  image.src=data.photo
  image.alt=place.name
  image.style.width='100%'
  image.style.borderRadius='12px'
  const credit=document.createElement('small')
  credit.innerHTML='<a href="'+esc(data.photoSource)+'" target="_blank" rel="noopener noreferrer">Фото: '+esc(data.author)+'</a> · <a href="'+esc(data.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(data.license)+'</a> · Уменьшено'
  block.append(image,credit)
 }
 const labels={hours:'Часы работы',floor:'Этаж',cuisine:'Кухня'}
 for(const [key,label] of Object.entries(labels)){
  if(!data[key])continue
  const line=document.createElement('p')
  line.textContent=label+' — '+data[key]
  block.append(line)
 }
 if(data.wheelchair==='yes'||data.wheelchair==='limited'){
  const line=document.createElement('p')
  line.textContent=data.wheelchair==='yes'?'Доступно для колясок':'Доступ для колясок ограничен'
  block.append(line)
 }
 if(data.phone){
  const phone=document.createElement('a')
  phone.href='tel:'+data.phone.replace(/[^+0-9]/g,'')
  phone.textContent=data.phone
  block.append(phone)
 }
 if(data.site&&/^https?:[/][/]/.test(data.site)){
  const site=document.createElement('a')
  site.href=data.site
  site.target='_blank'
  site.rel='noopener noreferrer'
  site.textContent='Сайт организации'
  block.append(document.createTextNode(' '),site)
 }
 if(data.certificateSource?.startsWith('https://qmdi.ru/')){
  const note=document.createElement('p')
  note.textContent=data.certificate+' '
  const source=document.createElement('a')
  source.href=data.certificateSource
  source.target='_blank'
  source.rel='noopener noreferrer'
  source.textContent='Публикация ДУМК'
  note.append(source)
  block.append(note)
 }
 if(data.contactSource?.startsWith('https://vremyanamaza.org/')){
  const source=document.createElement('a')
  source.href=data.contactSource
  source.target='_blank'
  source.rel='noopener noreferrer'
  source.textContent='Источник контактов'
  block.append(document.createTextNode(' '),source)
 }
 if(block.childNodes.length)$('#route-options').before(block)
}
function detail(p){
 const sourceInfo='<p>'+(p.pending?'<strong>Не подтверждено.</strong> Место на модерации в «Где намаз». Перед поездкой уточните адрес и доступность входа. ':'' )+(p.info?esc(p.info):'Мечеть. Часы работы и доступность входа уточните на месте.')+' <a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">Источник</a></p>'
 chosen=p;expand(false);center(p.ll,16)
 const category=p.category||(p.type==='room'?'Молельная комната':'Мечеть')
 const distance=fmt(map.distance(anchor,p.ll))
 const origin=from==='gps'?'от вас':from==='city'?'от центра города':'от выбранной точки'
 const info='<div class="place-summary"><span class="thumb '+p.type+'" aria-hidden="true">'+icon(p.type)+'</span><div><strong>'+esc(category)+'</strong><small>'+distance+' '+origin+' по прямой</small></div></div>'
 modal(p.name,info+'<div class="line"> <strong>'+esc(p.address)+'</strong>'+star(p)+'</div>'+(p.type==='food'?'':sourceInfo)+'<details id="route-options"><summary class="primary">'+icon('route')+'Построить маршрут</summary><div class="modes">'+btn('mode:pd','Пешком')+btn('mode:auto','На авто')+btn('mode:mt','Транспорт')+'</div><a id="route" class="btn" rel="noreferrer" target="_blank">'+icon('route')+'Открыть в Яндекс Картах</a><p><small>'+(from==='city'?'Старт определят Яндекс Карты. При необходимости укажите его вручную.':from==='gps'?'Яндекс Карты получат вашу позицию и адрес места.':'Маршрут в Яндекс Картах от выбранной точки.')+'</small></p>'+btn('pick','Выбрать старт на карте','more')+'</details>')
 showPlaceDetails(p)
 venueDetails(p)
 if(p.type==='food'){
  dlg.insertAdjacentHTML('beforeend','<details class="venue-source"><summary aria-label="Информация о халяльных блюдах и источник">'+icon('info')+'</summary>'+sourceInfo+'</details>')
 }
 route()
}
function fitGps(){
 if(filtered[0]?.dist>1400){map.fitBounds([anchor,filtered[0].ll],{paddingTopLeft:[45,60],paddingBottomRight:[45,mobileSheet.matches?sheetHeight+24:60],maxZoom:14});if(filtered[0].dist>50000)notify('Выберите ближайший город для просмотра.')}
}
function cancelAuto(){if(autoPending){autoPending=false;request++}}
function gps(automatic=false){
 if(!automatic&&dlg.open)dlg.close();
 let id=++request;autoPending=automatic
 function error(){
  if(id!==request)return;autoPending=false;$('#note').hidden=true
  if(automatic)return
  modal('Не удалось найти вас','<p>Разрешите доступ к геопозиции в браузере или отметьте начало маршрута на карте.</p>'+btn('pick','Указать точку на карте','primary')+btn('cities','Выбрать город','more'))
 }
 if(!navigator.geolocation)return error()
 if(!automatic)notify('Определяем местоположение…')
 rememberLocationRequest()
 try{navigator.geolocation.getCurrentPosition(({coords:c})=>{
  if(id!==request)return;autoPending=false;$('#note').hidden=true
  gpsFix={coords:c,time:Date.now()}
  position([c.latitude,c.longitude],'Моя точка','gps')
  if(dataReady)fitGps()
 },error,{timeout:15000,maximumAge:45000,enableHighAccuracy:true})}catch{error()}
}
function qiblaBearing(latitude, longitude) {
 const radians=Math.PI/180
 const lat=latitude*radians
 const kaabaLat=21.4225*radians
 const delta=(39.8262-longitude)*radians
 const y=Math.sin(delta)*Math.cos(kaabaLat)
 const x=Math.cos(lat)*Math.sin(kaabaLat)-Math.sin(lat)*Math.cos(kaabaLat)*Math.cos(delta)
 if(Math.hypot(x,y)<1e-10)return null
 return (Math.atan2(y,x)/radians+360)%360
}
function openQibla() {
 modal('Компас Киблы','<p id="qibla-status" role="status">Определяем местоположение…</p><div class="qibla-dial" hidden aria-hidden="true"><span>С</span><div class="qibla-arrow"></div></div><button id="qibla-sensor" class="btn" hidden>Включить компас</button>')
 const status=$('#qibla-status')
 const dial=$('.qibla-dial')
 const arrow=$('.qibla-arrow')
 const sensor=$('#qibla-sensor')
 const active=()=>dlg.open&&status.isConnected
 const unavailable=()=>{if(active())status.textContent='Разрешите доступ к геопозиции в браузере и откройте Киблу снова.'}
 function show({latitude,longitude}) {
  if(!active())return
  const bearing=qiblaBearing(latitude,longitude)
  if(bearing===null){status.textContent='Для этой точки направление не определено.';return}
  const label='Кибла · '+(Math.round(bearing)%360)+'° от севера'
  status.textContent=label+'. Север на шкале сверху.'
  arrow.style.transform='rotate('+bearing+'deg)'
  dial.hidden=false
  if(!window.DeviceOrientationEvent)return
  sensor.hidden=false
  sensor.onclick=async()=>{
   sensor.disabled=true
   const controller=new AbortController()
   dlg.addEventListener('close',()=>controller.abort(),{once:true})
   try{
    if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')throw new Error()
    if(!active()||controller.signal.aborted)return
    status.textContent=label+'. Держите телефон горизонтально.'
    let received=false
    function orient(event) {
     const compass=event.webkitCompassHeading
     const heading=Number.isFinite(compass)&&compass>=0&&event.webkitCompassAccuracy!==-1
      ?compass
      :event.absolute&&Number.isFinite(event.alpha)?360-event.alpha:null
     if(heading===null)return
     received=true
     const top=heading+(screen.orientation?.angle??window.orientation??0)
     arrow.style.transform='rotate('+(bearing-top)+'deg)'
     dial.firstElementChild.hidden=true
     status.textContent=label+'. Стрелка показывает направление относительно телефона.'
     sensor.hidden=true
    }
    const options={signal:controller.signal}
    window.addEventListener('deviceorientationabsolute',orient,options)
    window.addEventListener('deviceorientation',orient,options)
    setTimeout(()=>{
     if(received||!active())return
     controller.abort()
     status.textContent=label+'. Датчик компаса недоступен. Север на шкале сверху.'
     sensor.disabled=false
    },2500)
   }catch{
    controller.abort()
    if(active()){status.textContent=label+'. Разрешение на компас не получено.';sensor.disabled=false}
   }
  }
 }
 if(!navigator.geolocation)return unavailable()
 if(gpsFix&&Date.now()-gpsFix.time<45000){show(gpsFix.coords);return}
 rememberLocationRequest()
 navigator.geolocation.getCurrentPosition(({coords})=>{
  if(!active())return
  gpsFix={coords,time:Date.now()}
  show(coords)
 },unavailable,{timeout:12000,maximumAge:45000})
}
const installTip=$('#install-tip')
const installTipKey='muslimap-install-tip-seen'
const appleMobile=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const android=/Android/i.test(navigator.userAgent)
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
let installEvent=null,appInstalled=false
const installShortcut=$('#install-shortcut')
installShortcut.hidden=(!appleMobile&&!android)||standalone()
function hideInstallTip(){
 installTip.hidden=true
 try{localStorage.setItem(installTipKey,'1')}catch{}
}
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 installEvent=event
})
window.addEventListener('appinstalled',()=>{
 appInstalled=true
 installShortcut.hidden=true
 installEvent=null
 hideInstallTip()
})
setTimeout(()=>{
 if((!appleMobile&&!android)||standalone()||appInstalled||dlg.open||document.activeElement===input)return
 try{if(localStorage.getItem(installTipKey))return;localStorage.setItem(installTipKey,'1')}catch{}
 installTip.hidden=false
},12000)
async function showInstall(){
 hideInstallTip()
 if(standalone()||appInstalled){
  modal('Muslimap установлен','<p>Открывайте Muslimap со значка на главном экране.</p>')
  return
 }
 if(installEvent){
  const event=installEvent
  installEvent=null
  try{await event.prompt();return}catch{}
 }
 const ios='<p>В Safari нажмите «Поделиться» → «На экран „Домой“» → «Добавить». Если доступен пункт «Открыть как веб-приложение», включите его.</p><p>Если сайт открыт внутри мессенджера, сначала откройте его в Safari.</p>'
 const other='<p>Откройте меню браузера (⋮) и выберите «Установить приложение» или «Добавить на главный экран».</p><p>Если такой команды нет, откройте Muslimap в Chrome.</p>'
 modal('На главный экран',appleMobile?ios:other)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-do]');if(!a)return
 let [key,id]=a.dataset.do.split(':'),p=points.find(t=>t.id===id)
 if(key!=='gps')cancelAuto()
 if(key==='close')dlg.close()
 else if(key==='gps')gps()
 else if(key==='qibla')openQibla()
 else if(key==='pick'){dlg.close();if(mobileSheet.matches)setSheetHeight(sheetBounds().min,true);picking=true;$('#here').hidden=false;$('#here').textContent='Взять центр карты за старт';notify('Коснитесь карты, чтобы выбрать старт. Затем откройте нужное место.')}
 else if(key==='here')position(visibleMapCenter(),'Точка','manual',map.getZoom())
 else if(key==='cities')modal('Где искать?',btn('gps','Рядом со мной','primary')+btn('pick','Указать точку на карте','more')+'<h3>Татарстан</h3><div class="cities">'+Object.keys(cities).map((s,i)=>(i===firstDA?'</div><h3>Дагестан</h3><div class="cities">':i===firstRussia?'</div><h3>Другие города России</h3><div class="cities">':i===firstVolga?'</div><h3>Другие города Поволжья</h3><div class="cities">':i===firstBashkirCity?'</div><h3>Башкортостан</h3><div class="cities">':'')+btn('city:'+i,s)).join('')+'</div><p>Другие населённые пункты можно найти через поиск.</p>')
 else if(key==='city'){let c=Object.keys(cities)[id];dlg.close();position(cities[c],c,'city',14)}
 else if(key==='expand'){if(performance.now()>suppressSheetClick)toggleSheet()}
 else if(key==='plus'||key==='minus')map.setZoom(map.getZoom()+(key==='plus'?1:-1))
 else if(key==='fav'){favorites=!favorites;kind='all';input.value='';expand(favorites);update(true)}
 else if(key==='save'){saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('namaz-saved',JSON.stringify([...saved]))}catch{};if(favorites)filtered=filtered.filter(t=>saved.has(t.id));rows();if(dlg.open)a.outerHTML=star(p)}
 else if(key==='shop'||key==='cafe'){
  foodGroup=key
  update(true)
 }
 else if(key==='place')detail(p)
 else if(key==='mode'){mode=id;route()}
 else if(key==='more'){limit+=30;rows()}
 else if(key==='reset'){input.value='';favorites=false;kind='all';update();center(anchor,15.25)}
 else if(['all','mos','room','food'].includes(key)){
  const changed=kind!==key
  kind=key
  update(true)
  if(changed&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   result.animate([{opacity:.72},{opacity:1}],{duration:160,easing:'ease-out'})
 }
 else if(key==='suggest')suggestPlace()
 else if(key==='privacy')privacySettings()
 else if(key==='location-pref'){if(autoLocation)clearLocation();else locationPreference(true);privacySettings()}
 else if(key==='forget-location'){clearLocation();privacySettings();notify('Геопозиция сброшена. Автозапрос отключён.')}
 else if(key==='clear-favorites'){modal('Удалить избранное?','<p>Все сохранённые места будут удалены из этого браузера.</p>'+btn('confirm-clear','Удалить избранное','primary')+btn('privacy','Отмена','more'))}
 else if(key==='confirm-clear'){saved.clear();try{localStorage.removeItem('namaz-saved')}catch{};update();privacySettings();notify('Избранное удалено.')}
 else if(key==='install-app')showInstall()
 else if(key==='dismiss-install')hideInstallTip()
 else if(key==='theme-settings')showThemeSettings()
 else if(key==='theme-choice'){setTheme(id);all('.theme-options button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.do==='theme-choice:'+themeChoice)))}
 else if(key==='project-menu')modal('Меню проекта','<div class="project-menu">'+btn('install-app','На главный экран','more')+btn('sadaqa','Садака','primary')+btn('info','О проекте','more')+'<a href="privacy.html">Политика конфиденциальности</a><a href="terms.html">Условия использования</a>'+btn('theme-settings','Оформление','more')+btn('privacy','Настройки данных','more')+'</div>')
 else if(key==='sadaqa-map'){
  const mosque=points.find(place=>place.url==='https://www.openstreetmap.org/way/290716445')
  if(!mosque){
   notify('Не удалось загрузить место. Обновите страницу.')
   dlg.close()
   return
  }
  dlg.close()
  favorites=false
  kind='mos'
  input.value=mosque.address
  expand(false)
  update()
  center(mosque.ll,17)
 }
 else if(key==='sadaqa')modal('Садака','<p>Вся сумма переводов предназначена мечети «Нур» в селе Айша Зеленодольского района.</p><dl class="sadaqa-split"><div><dt>100%</dt><dd>Мечети «Нур»</dd><dd>'+btn('sadaqa-map',icon('map')+'Показать на карте','more')+'</dd></div></dl>'+donationLink()+'<p>Перевод поступает Дунаеву Камилю Радиковичу. Он перечисляет средства мечети отдельно.</p><p>Номер карты для перевода<br><strong id="sadaqa-card">2204 2402 4578 3867</strong></p>'+btn('copy-sadaqa-card','Скопировать номер','primary')+'<p id="sadaqa-copy-status" role="status"></p>'+btn('project-menu','Назад в меню','more'))
 else if(key==='copy-sadaqa-card'){
  const card=$('#sadaqa-card'),status=$('#sadaqa-copy-status')
  navigator.clipboard?.writeText(card.textContent.replaceAll(' ','')).then(()=>{
   status.textContent='Номер карты скопирован.'
  },()=>{
   status.textContent='Выделите номер карты и скопируйте его вручную.'
  })
  if(!navigator.clipboard)status.textContent='Выделите номер карты и скопируйте его вручную.'
 }
 else if(key==='info')modal('Muslimap','<p>Карта России. Расстояние считается по прямой. Чтобы изменить точку поиска, переместите карту или выберите «Рядом со мной».</p><p>Метки основаны на данных © OpenStreetMap contributors (ODbL) и открытых публикациях, включая «Где намаз». Источники указаны в карточках. Расположение входов и доступность помещений могут измениться.</p><p>Избранное хранится в браузере. При открытии маршрута его координаты передаются Яндекс Картам.</p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> · <a href="places.json" download>Данные карты</a> · <a href="dining.json" download>Заведения</a><p>Источники заведений — © OpenStreetMap contributors (ODbL) и справочники по ссылкам в карточках. Отметка «Есть халяль» относится к отдельным блюдам.</p>')
})
dlg.onclick=e=>{if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()}
input.oninput=()=>{cancelAuto();favorites=false;expand(!!input.value);update(true);if(!input.value)center(anchor,15.25)}
input.onkeydown=e=>{if(e.key==='Enter'){input.blur();expand(false);if(filtered[0])center(filtered[0].ll,15.5)}}
// One pointer stream for touch, mouse and pen. Scrolling the results stays native.
head.addEventListener('pointerdown',e=>{
 if(!mobileSheet.matches||!e.isPrimary||e.button!==0||e.target.closest('#toggle'))return
 cancelAuto()
 const capture=e.target.closest('#grip')||head
 sheetDrag={id:e.pointerId,startY:e.clientY,startHeight:sheet.getBoundingClientRect().height,moved:false,capture,startStop:sheetStop,lastY:e.clientY,lastTime:e.timeStamp,velocity:0}
 capture.setPointerCapture(e.pointerId)
})
head.addEventListener('pointermove',e=>{
 if(!sheetDrag||e.pointerId!==sheetDrag.id)return
 const elapsed=e.timeStamp-sheetDrag.lastTime
 if(elapsed>0){
  const velocity=(sheetDrag.lastY-e.clientY)/elapsed
  sheetDrag.velocity=elapsed>100?0:sheetDrag.velocity*.3+velocity*.7
 }
 sheetDrag.lastY=e.clientY
 sheetDrag.lastTime=e.timeStamp
 const delta=sheetDrag.startY-e.clientY
 if(!sheetDrag.moved&&Math.abs(delta)<5)return
 if(!sheetDrag.moved){
  sheetDrag.moved=true
  cancelAuto()
  document.body.classList.add('sheet-dragging')
 }
 if(e.cancelable)e.preventDefault()
 setSheetHeight(sheetDrag.startHeight+delta)
})
function endSheetDrag(e){
 if(!sheetDrag||e.pointerId!==sheetDrag.id)return
 const drag=sheetDrag;sheetDrag=null
 if(drag.moved){
  suppressSheetClick=performance.now()+350
  document.body.classList.remove('sheet-dragging')
  const velocity=e.type==='pointerup'&&e.timeStamp-drag.lastTime<100?drag.velocity:0
  setSheetHeight(sheetStops()[settleSheet(drag.startStop,sheetHeight,velocity)],true)
 }
 if(drag.capture.hasPointerCapture(e.pointerId))drag.capture.releasePointerCapture(e.pointerId)
}
head.addEventListener('pointerup',endSheetDrag)
head.addEventListener('pointercancel',endSheetDrag)
head.addEventListener('lostpointercapture',endSheetDrag)
grip.addEventListener('keydown',e=>{
 if(!mobileSheet.matches)return
 const stops=sheetStops()
 const target={ArrowUp:stops[Math.min(2,sheetStop+1)],ArrowDown:stops[Math.max(0,sheetStop-1)],Home:stops[0],End:stops[2]}[e.key]
 if(target!==undefined){e.preventDefault();setSheetHeight(target,true)}
})
function resizeSheet(){
 cancelAnimationFrame(sheetResizeFrame)
 sheetResizeFrame=requestAnimationFrame(()=>{
  if(mobileSheet.matches)setSheetHeight(sheetDrag?sheetHeight:sheetStops()[sheetStop])
  else{
   sheetHeight=0;sheetStop=1;document.body.style.removeProperty('--sheet-height')
   document.body.classList.remove('sheet-closed','sheet-compact','sheet-full','sheet-tools-hidden','sheet-dragging')
   for(const el of [$('#results'),sheet.querySelector('nav')])el.inert=false
  }
  map.invalidateSize({pan:false,debounceMoveend:true})
 })
}
window.addEventListener('resize',resizeSheet)
mobileSheet.addEventListener('change',resizeSheet)
$('.skip').addEventListener('click',()=>{if(mobileSheet.matches)expand(true)})
all('[data-i]').forEach(b=>b.innerHTML=icon(b.dataset.i))
all('#tools button').forEach(b=>b.innerHTML=icon(b.dataset.do==='gps'?'loc':b.dataset.do==='install-app'?'install':b.dataset.do))
if(mobileSheet.matches){setSheetHeight(sheetBounds().mid);center(anchor,15.25)}
all('[data-do=cities]').forEach(b=>b.innerHTML=esc(city)+icon('down'))
startLocation()
async function loadData(file){
 const response=await fetch(file)
 if(!response.ok)throw new Error(file)
 return response.json()
}
loadData('details.json?v=night14').then(data=>{placeDetails=data}).catch(()=>{})
Promise.all([loadData('places.json?v=night19'),loadData('dining.json?v=night14').catch(()=>{
 notify('Не удалось загрузить заведения. Обновите страницу.')
 return []
})]).then(([data,dining])=>{
 points=data.map(([name,addr,town,lat,lng,pic,info,url,area,tt,status])=>({pending:status==="pending",name,address:[town,addr].filter(Boolean).join(', '),ll:L.latLng(lat,lng),pic,info,url,type:info?'room':'mos',id:lat+'_'+lng,search:norm([name,addr,town,area,tt,info?'молельная комната':'мечеть'].join(' '))}))
 const descriptions = {
  goods:'В OpenStreetMap указаны халяльные товары. Уточните ассортимент и сертификаты в магазине.',
  listed:'В названии или характеристиках на OpenStreetMap указано «халяль». Уточните состав блюд или ассортимент у сотрудников.',
  directory:'Халяльная кухня по данным справочника.',
  official:'Заведение указывает, что готовит по стандартам халяль.',
  review:'Халяльную кухню упоминают гости в отзывах. Уточните состав блюд у сотрудников.',
  store:'Халяльные продукты по данным продавца или справочника.',
  yes:'По данным OpenStreetMap, есть халяльные блюда. Уточните состав выбранного блюда.',
  only:'По данным OpenStreetMap, всё меню халяльное.'
 }
 for(const [name,address,lat,lng,category,url,status,region] of dining){
  points.push({
   shop:['Магазин','Супермаркет','Мясная лавка'].includes(category),name,address,url,type:'food',id:'food_'+lat+'_'+lng,ll:L.latLng(lat,lng),
   category:category+(status==='goods'?' · Есть халяльные товары':status==='review'?' · Халяль по отзывам':status==='listed'?' · Указано халяль':status==='yes'?' · Есть халяль':' · Халяль'),
   info:status==='goods'?descriptions.goods:descriptions[status]+' Наличие действующего сертификата уточните в заведении.',
   search:norm([name,address,region,category,'халяль еда кухня halal'].join(' '))
  })
 }
 dataReady=true
 update()
 if(from==='gps')fitGps()
}).catch(err=>{console.error(err);result.textContent='Ошибка загрузки. Обновите страницу.'})
