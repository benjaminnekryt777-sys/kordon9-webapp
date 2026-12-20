

'use strict';
const $=id=>document.getElementById(id), txt=(id,v)=>{let n=$(id);if(n.textContent!==String(v))n.textContent=v},show=(id,b)=>{if($(id).hidden===!!b)$(id).hidden=!b};
const icons={
light:'M7 3h10v4l-2 4v10H9V11L7 7ZM7 7h10M9 11h6M12 14v2M5 4 3 2m16 2 2-2',sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',book:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3ZM12 6v15M6 9h3m-3 4h3m6-4h3m-3 4h3',full:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5',tune:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4h4v4H8ZM14 10h4v4h-4ZM6 16h4v4H6Z',heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z',run:'m5 21 5-6 4 1 1 6M2 14l4-1 4-6 5 2 2 4h5m-8-4-3 6M16 3a1.7 1.7 0 1 0 .1 0',rad:'M12 10a2 2 0 1 0 .1 0M8 12H2a10 10 0 0 1 5-8l3 5M16 12h6a10 10 0 0 0-5-8l-3 5m0 7 3 5a10 10 0 0 1-10 0l3-5',
fire:'M3 17 15 5l6-2-2 6L7 21ZM6 14l4 4M13 7l4 4M8 10l-6 3M5 8 2 9m11 10-1 3',aim:'M12 4a8 8 0 1 0 .01 0M12 1v6m0 10v6M1 12h6m10 0h6M12 12h.1',reload:'M20 8A9 9 0 1 0 20 16M20 3v6h-6M11 8l-1 2v6h4v-6l-1-2Z',scan:'M3 11a9 9 0 0 1 18 0M7 11a5 5 0 0 1 10 0M10 15h4l1 7H9ZM12 11h.1',bolt:'M11 6l4-4 7 7-4 4ZM13 9 3 19l2 2 10-10M5 15l4 4m-1-7 4 4',hand:'M7 13V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8l-3 6H9L2 12q0-3 3-1l2 2Z',jump:'M5 12l7-8 7 8M12 4v13M3 21h18',med:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',pill:'M5 11 12 4c5-5 13 3 8 8l-8 8c-5 5-13-3-7-9ZM8 8l8 8',cross:'m5 5 14 14m0-14L5 19',pause:'M8 5v14m8-14v14'};
function icon(k){return '<svg viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(n=>n.insertAdjacentHTML('afterbegin',icon(n.dataset.icon)));
let files={},assetsError='';
try{
 const el=$('assets');
 if(!el)throw Error('Элемент #assets отсутствует');
 try{
  files=JSON.parse(el.textContent);
  if(!files||typeof files!=='object'||Array.isArray(files))throw Error('Неверный формат #assets')
 }finally{el.textContent='';el.remove()}
}catch(e){
 files={};assetsError='СБОЙ ASSETS: '+(e&&e.message?e.message:e);
 txt('ready',assetsError)
}
const voiceText={"q1_begin": "Одиночка, глянь ящик на КПП. Пломбу не трогай. Запомни номер и дуй обратно.", "q1_done": "Девятка на пломбе? Стало быть, груз из лаборатории. Держи за работу.", "q2_begin": "В роще возле разлома детектор оживает. Принеси один артефакт с поверхности. И болт брось перед собой.", "q2_done": "Ещё тёплый. За такую находку хорошо платят. Твоя доля уже на счету.", "q3_begin": "Под старым мостом засели мародёры. Зачисти лагерь и забери кассету самописца.", "q3_done": "Слышишь этот стук на плёнке? Это код от гермодвери. Мы нашли вход.", "q4_begin": "Под подстанцией есть спуск в Икс-девять. Вынеси оттуда контейнер с данными. И захвати антирад.", "q4_done": "Контейнер цел. Тебя ждут на выезде. Решай сам, уезжать или остаться в полосе.", "warning": "Всем постам! Выброс! Бегом под крышу на стоянке, на КПП или вниз, в бункер!"};
const key='kordon9.tp.solo.1', cfgkey=key+'.options';
let safe=true;
function read(k,d){try{let v=JSON.parse(localStorage.getItem(k));return v?Object.assign(d,v):d}catch{safe=false;return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{safe=false}}
const fresh=()=>({fallen:{},signal:0,ending:0,relayTarget:-1,charge:100,cells:1,jobs:[],closed:0,proof:0,measure:0,invite:-1,callIn:26,raid:{x:0,z:0,t:0,active:false},drop:{x:0,z:0,t:0,active:false},sent:-1,retry:0,nextFight:51,dead2:0,looted2:0,kit:-1,hp:100,armor:60,med:3,anti:2,cash:650,bag:[0,0,0,0,0,0],store:Array(16).fill(0),
 supplies:[3,1,1,1,0,0,1,1],belt:[-1,-1],suit:0,owned:1,filter:0,boost:0,bleed:0,dose:0,caches:0,deck:false,entered:false,ammo:[48,105,22],clip:[8,30,2],dmg:[0,0,0],speed:[0,0,0],optic:[0,0,0],w:1,q:0,active:false,done:false,z:33,x:-7,yaw:.19,zone:0,dead:0,gone:0,looted:0,clock:30,time:0,kills:0,shots:0,hits:0,taken:0,falls:0,waves:0,finished:false,immune:0});
const opt=read(cfgkey,{sound:true,fps:false,quality:1,touch:matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0,sens:1,ads:null,cap:120,buttons:1,help:true});
let p=read(key,fresh()),existing=p.time>0||p.active||p.q>0||p.kit>=0,mode='menu',panel='',section=0,playing=false,booted=false,explore=false;
const MAX=Math.max,MIN=Math.min,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,sqrt=Math.sqrt,clamp=(v,l=0,h=1)=>MAX(l,MIN(v,h)),dist=(x,z,a,b)=>sqrt((x-a)*(x-a)+(z-b)*(z-b)),turn=a=>Math.atan2(sin(a),cos(a));
if(!p.fallen||typeof p.fallen!=='object')p.fallen={};
if(opt.ads==null)opt.ads=opt.sens;
let selectedKit=0,verticalAllowed=false,blocked=false;
const wide=matchMedia('(orientation: landscape)');
function orientation(){
 if(wide.matches)verticalAllowed=false;
 const next=playing&&mode==='play'&&!panel&&!wide.matches&&!verticalAllowed;
 $('rotate').classList.toggle('active',next);
 if(next!==blocked){blocked=next;if(next)resetInput();amb()}
}
function changeOrientation(){orientation()}
wide.addEventListener?.('change',changeOrientation);
window.addEventListener('orientationchange',changeOrientation);
screen.orientation?.addEventListener?.('change',changeOrientation);
$('keep').onclick=()=>{verticalAllowed=true;orientation();startAudio();lock()};
$('verticalMap').onclick=()=>openPanel('guide');
function padSize(){
 const size=MIN(clamp(innerHeight*.135,54,71)*opt.buttons,(innerHeight-126)/3.45,innerWidth*.15);
 $('pad').style.setProperty('--s',MAX(38,size)+'px')
}
let seed=934;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}const rr=(a,b)=>a+rnd()*(b-a);
const weapons=[['ПМ',8,30,.24,1.66,'pm'],['АКС-74У',30,22,.098,1.82,'ak'],['Обрез',2,16,.48,1.97,'saw']],arts=['Капля','Вспышка','Компас Х-9','Медуза','Бенгальский огонь','Каменный цветок'],prices=[450,800,1500,1250,1600,1950];
const qnames=['Разведка КПП','Первый улов','Сигнал под мостом','Спуск в Х-9','Свободная игра'],rewards=[500,790,1150,2100];
// Keep positions 0–4 of the old personal locker. Belt items leave the backpack.
const goods=['Бинт','Армейская аптечка','Энергетик','Фильтр противогаза','КПК погибшего','Хвост слепого пса','Консервы','Фляга'];
const buyAt=[55,215,95,165,0,0,65,45],sellAt=[25,100,45,75,285,95,30,20];
const suits=['Кожаная куртка','Комбинезон «Заря»','Тяжёлый бронекостюм'],protection=[.41,.54,.67];
const passive=['Радиация −40%','Восстановление сил +60%','Защита +15%'];
const locker=[...arts.slice(0,3),'Аптечка','Антирад',...arts.slice(3),...goods];
const stagesLog=['Проверить пломбу на КПП','Добыть артефакт на поверхности','Зачистить старый мост','Забрать кассету','Спуститься в Х-9','Вынести данные из архива','Передать контейнер торговцу'];
const towerMessage='Пост 9 • Мост — автоколонна. Насосы — сильный фон.';
while(p.bag.length<arts.length)p.bag.push(0);
while(p.store.length<locker.length)p.store.push(0);
if(p.zone){p.deck=false;if(p.q===3)p.entered=true}
let treating=0,wrapMode=false,climb=0,swap=0,nextGun=-1;
function hasArt(i){return p.belt[0]===i||p.belt[1]===i}
function stepNo(){
 if(p.q<2)return p.q;
 if(p.q===2)return p.done||p.active&&!bridgeLeft()?3:2;
 return p.q>3?7:p.done?6:p.entered||p.zone?5:4
}
function logBook(){
 const n=stepNo();
 return relayLog()+'<h3>'+qnames[p.q]+'</h3><p>'+objective()+'</p>'+stagesLog.map((s,i)=>'<p>'+(i<n?'✓ ':i===n?'◆ ':'○ ')+(i+1)+' · '+s+'</p>').join('')+
 ((p.caches&4)?'<h3>Запись с башни</h3><p>'+towerMessage+'</p>'+htmlBtn('Прослушать радиограмму','tape9'):'')+
 '<p>'+arts.map((s,i)=>s+' × '+p.bag[i]).join(' • ')+'</p>'+report()
}
let towerTape=null;
function recording(){
 speechText=towerMessage;spT=8;
 if(!opt.sound||!audio)return;
 if(!towerTape){
  // П9 / МОСТ / КОЛОННА / НАСОСЫ / ФОН
  const code='.--. ----. / -- --- ... - / -.- --- .-.. --- -. -. .- / -. .- ... --- ... -.-- / ..-. --- -.';
  const unit=Math.round(.053*audio.sampleRate);
  let length=0;
  for(const s of code)length+=s==='-'?4:2;
  towerTape=audio.createBuffer(1,length*unit,audio.sampleRate);
  const channel=towerTape.getChannelData(0);
  let t=0;
  for(const s of code){
   const len=unit*(s==='-'?3:1);
   if(s==='.'||s==='-')for(let j=0;j<len;j++){
    channel[t+j]=.118*sin(TAU*835*j/audio.sampleRate)*MIN(1,j/120,(len-j)/120)
   }
   t+=len+unit
  }
 }
 if(voice)try{voice.stop()}catch{}
 voice=audio.createBufferSource();voice.buffer=towerTape;voice.connect(radioFilter);voice.start();
 spT=MAX(spT,towerTape.duration)
}
function findCache(i){
 if(p.caches&(1<<i))return;
 p.caches|=1<<i;
 if(i===1||i===4||i===6){p.cells++;speechText='В тайнике найдена батарейка';spT=3}
 if(!i){p.ammo[0]+=24;p.ammo[1]+=60;notify('ПМ +24 • АКС +60')}
 if(i===5&&tasked(5))proof(5);
 if(i===1){p.ammo[2]+=12;p.supplies[3]++;p.supplies[6]++;notify('Картечь +12 • фильтр • консервы')}
 if(i===2){p.supplies[0]+=2;p.supplies[1]++;p.anti++;recording();notify('Бинты +2 • армейская аптечка • антирад')}
 if(i===3){p.bag[5]++;p.supplies[4]++;p.supplies[7]++;notify('Каменный цветок • КПК • фляга')}
 if(i===4){p.anti+=2;p.med++;notify('Запасы радиста • антирад ×2 и аптечка')}
 if(i===5){p.supplies[0]+=2;p.supplies[6]++;notify('У лесника • бинты и консервы')}
 if(i===6){p.bag[5]++;p.ammo[1]+=60;p.cash+=430;notify('Каменный цветок • АКС +60 • 430 ₽')}
 play('pick');save()
}
function useSupply(i){
 if(!playing||climb||treating||throwT||reloadT||swap)return notify('Руки заняты');
 if(!p.supplies[i])return notify('Нет в рюкзаке');
 if(i<2){
  if(p.hp>=100&&!p.bleed)return notify('Перевязка не нужна');
  p.hp=MIN(100,p.hp+(i?75:20));p.bleed=0;wrapMode=!i;treating=.83;aimed=false
 }else if(i===2){p.boost=12;energy=100;exhausted=false}
 else if(i===3){if(p.filter>0)return notify('Фильтр ещё работает');p.filter=120}
 else if(i===6||i===7){
  if(enemyNear||wave&&!covered())return notify('Для привала найдите укрытие вдали от врагов');
  if(i===6){if(p.hp>=100)return notify('Здоровье в норме');p.hp=MIN(100,p.hp+15)}
  else{if(energy>=100)return notify('Запас сил полон');energy=MIN(100,energy+55)}
 }else return;
 p.supplies[i]--;notify(goods[i]+' • '+['+20 HP','+75 HP','ускорение 12 с','защита 120 с','','','+15 HP','+55 сил'][i]);
 play('ui');save()
}
function packPanel(){
 const labels=['4 · Бинт +20','5 · Армейская +75','6 · Энергетик','Фильтр 120 с','','','Консервы +15','Фляга +55 сил'];
 let s='<p>'+Math.ceil(p.hp)+' HP • '+Math.ceil(energy)+' сил • '+p.dose.toFixed(1)+' мЗв'+(p.bleed?' • Кровотечение':'')+
 (p.filter?' • Фильтр '+Math.ceil(p.filter)+' с':'')+(p.boost?' • Бег '+Math.ceil(p.boost)+' с':'')+'</p><div class="grid gear">';
 for(const i of [0,1,2,3])s+=htmlBtn(labels[i],'use'+i,'×'+p.supplies[i]);
 s+=htmlBtn('B · Батарея '+Math.ceil(p.charge)+'%','replaceCell','×'+p.cells);
 s+=htmlBtn('Аптечка +54','med9','×'+p.med)+htmlBtn('Антирад','anti9','×'+p.anti)+'</div><h3>Броня • '+Math.ceil(p.armor)+'% прочности</h3><div class="grid gear">';
 for(let i=0;i<3;i++)if(p.owned&(1<<i))s+=htmlBtn(suits[i],'wear'+i,Math.round(protection[i]*100)+'%',p.suit===i?'on':'');
 s+='</div><h3>Пояс • нажмите для снятия</h3><div class="grid gear">';
 for(let i=0;i<2;i++)s+=htmlBtn((i+1)+' · '+(p.belt[i]<0?'Свободно':arts[p.belt[i]]),'off'+i,p.belt[i]<0?'':'×');
 s+='</div><p>Выберите артефакт для свободной ячейки. Одинаковые эффекты не суммируются.</p><div class="grid gear">';
 for(let i=3;i<6;i++)s+=htmlBtn(arts[i]+' ×'+p.bag[i],'equip'+i,passive[i-3]);
 return s+'</div><h3>Привал</h3><div class="grid gear">'+htmlBtn(labels[6],'use6','×'+p.supplies[6])+htmlBtn(labels[7],'use7','×'+p.supplies[7])+'</div><p>КПК ×'+p.supplies[4]+' • Хвосты ×'+p.supplies[5]+'</p>'
}
function stock(){
 let s='<h3>Снаряжение</h3><div class="grid gear">';
 for(let i=0;i<goods.length;i++)if(buyAt[i])s+=htmlBtn(goods[i]+' ×'+p.supplies[i],'stock'+i,buyAt[i]+' ₽');
 if(p.suit<2)s+=htmlBtn(suits[p.suit+1],'suit'+(p.suit+1),p.owned&(2<<p.suit)?'Надеть':(p.suit?2600:1200)+' ₽');
 return s+'</div>'
}
function gearAction(a,i){
 if(a==='tape9'){resume();recording();return}
 if(a==='med9'||a==='anti9'){resume();heal(a==='anti9');return}
 if(a.startsWith('use')){resume();useSupply(i);return}
 let message='',scroll=$('body').scrollTop;
 if(a.startsWith('move')){
  i=Number(a.slice(4));
  const arr=i<3?p.bag:i<5?p:i<8?p.bag:p.supplies,j=i<3?i:i===3?'med':i===4?'anti':i<8?i-2:i-8,d=section?1:-1;
  if(section?p.store[i]>0:arr[j]>0){p.store[i]-=d;arr[j]+=d;checkProgress()}else message='Нет предмета'
 }else if(a.startsWith('stock')){
  if(p.cash<buyAt[i])message='Не хватает денег';else{p.cash-=buyAt[i];p.supplies[i]++}
 }else if(a.startsWith('trade')){
  if(!p.supplies[i])message='Нет предмета';else{p.supplies[i]--;p.cash+=sellAt[i]}
 }else if(a.startsWith('suit')||a.startsWith('wear')){
  const cost=p.owned&(1<<i)?0:i===1?1200:2600;
  if(p.cash<cost)message='Не хватает денег';
  else if(i===p.suit)message='Уже надето';
  else{p.cash-=cost;p.owned|=1<<i;p.suit=i;if(cost)p.armor=100}
 }else if(a.startsWith('equip')){
  const slot=p.belt.indexOf(-1);
  if(hasArt(i))message='Уже на поясе';
  else if(!p.bag[i])message='Нет в рюкзаке';
  else if(slot<0)message='Снимите один из артефактов';
  else{p.bag[i]--;p.belt[slot]=i}
 }else if(a.startsWith('off')){
  if(p.belt[i]<0)message='Ячейка свободна';else{p.bag[p.belt[i]]++;p.belt[i]=-1}
 }
 txt('msg',message);
 if(!message){save();renderPanel();$('body').scrollTop=scroll;play('ui',.21)}
}
let audio=null,mix=null,noise=null,loops={},samples={},voice=null,noteT=0,spT=0;
let noticeText='',speechText='';
function notify(s,t=2){noticeText=s;noteT=t}
async function binary(path){
 const res=await fetch(path);
 if(!res.ok) throw Error(path+' HTTP '+res.status);
 return res.arrayBuffer()
}
const ambience=['wind','hum','fire'];
let hiss,radioFilter,beacon,signal=0,carrier=-1,beaconAt=0;
async function decodePack(){
 const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 if(!Offline)return;
 try{
  const decoder=new Offline(1,1,44100);
  const names=Object.keys(files).filter(n=>n.startsWith('mp3'));
  let count=0;
  await Promise.all(names.map(async n=>{
   try{samples[n.slice(3)]=await decoder.decodeAudioData(await binary(files[n]))}catch{}
   if(bootStep>=82)progress(82+14*(++count/names.length))
  }))
 }catch{}
}
function tune(){
 if(!audio||!hiss)return;
 const on=playing&&!blocked&&opt.sound,now=audio.currentTime;
 const gain=on?(wave?.09:spT>0?.15:carrier>=0?.085:p.active?.023:0):0;
 hiss.gain.setTargetAtTime(gain*(1-signal)**1.4,now,.08);
 radioFilter.frequency.setTargetAtTime(1150+signal*6300+(wave?1900:0),now,.08);
 if(on&&carrier>=0&&!wave&&spT<=0&&worldTime>=beaconAt){
  beaconAt=worldTime+1.55-signal*1.25;
  beacon.gain.setTargetAtTime(.035*signal,now,.008);
  beacon.gain.setTargetAtTime(0,now+.071,.018)
 }else if(!on)beacon.gain.setTargetAtTime(0,now,.01)
}
function radioHUD(){
 const tape=!wave&&!p.zone&&p.active&&p.q===2&&!p.done;
 const target=tape?tapePos:goal;
 carrier=tape?dist(p.x,p.z,tapePos.x,tapePos.z):-1;
 const d=target?dist(p.x,p.z,target.x,target.z):90;
 signal=1/(1+d/23);
 return tape
}
function setupChannel(){
 const src=audio.createBufferSource(),bp=audio.createBiquadFilter(),osc=audio.createOscillator();
 src.buffer=noise;src.loop=true;bp.type='bandpass';bp.frequency.value=2450;bp.Q.value=.94;
 hiss=audio.createGain();hiss.gain.value=0;src.connect(bp);bp.connect(hiss);hiss.connect(mix);src.start();
 radioFilter=audio.createBiquadFilter();radioFilter.type='lowpass';radioFilter.connect(mix);
 beacon=audio.createGain();beacon.gain.value=0;osc.frequency.value=936;osc.connect(beacon);beacon.connect(radioFilter);osc.start()
}

// Дубли для каждого отдельного эффекта. Буферы готовятся при первом нажатии.
const foley=Object.create(null),outsideFX=['far_dog','rust_squeal','far_thunder','call_a'];
let stride=0,callDelay=7,answerIn=0,ambIndex=0;
function buildFoley(){
 const sr=22050;
 function renderClip(name,l,make){
  if(samples[name])return;
  const buffer=audio.createBuffer(1,Math.ceil(sr*l),sr),a=buffer.getChannelData(0);
  let low=0,bass=0;
  for(let i=0;i<a.length;i++){
   const n=Math.random()*2-1;low+=(n-low)*.22;bass+=(low-bass)*.023;
   a[i]=Math.tanh(make(i/sr,n,low,bass))*MIN(1,(a.length-i)/192,i/28)
  }
  foley[name]=buffer
 }
 const osc=(t,h)=>sin(TAU*t*h),env=(t,at,d)=>t<at?0:Math.exp(-(t-at)*d);
 renderClip('forge',1.08,(t,n,m)=> (env(t,0,14)+env(t,.175,9)+.58*env(t,.52,15))*(osc(t,923)*.32+osc(t,1405)*.24+osc(t,2873)*.153+m*.43)+n*(env(t,.18,60)+env(t,.525,45)));
 renderClip('quiet_pm',.36,(t,n,m,b)=>env(t,0,28)*(m*1.6+osc(t,146-330*t)*.72)+n*env(t,.069,71)*.4);
 renderClip('brake_ak',.51,(t,n,m,b)=>env(t,0,19)*(m*3+b*5+osc(t,98)*.7)+n*(env(t,0,64)+.28*env(t,.104,26)));
 renderClip('brake_saw',.83,(t,n,m,b)=>(env(t,0,10)+.47*env(t,.031,10))*(b*7+m*1.91+osc(t,73-36*t)*.53)+n*env(t,0,32));
 renderClip('step_dirt',.31,(t,n,m,b)=>(m*.64+n*.16+b*2.7)*env(t,.012,16)+m*env(t,.105,21));
 renderClip('step_road',.24,(t,n,m,b)=>(m*1.3+osc(t,156-t*299)*.6)*env(t,0,28)+(m*.71+n*.3)*env(t,.079,33));
 renderClip('step_steel',.58,(t,n,m,b)=>(m*1.66+osc(t,226)*.67+osc(t,599)*.28)*env(t,0,12)+n*env(t,.053,38));
 renderClip('far_thunder',4.4,(t,n,m,b)=>b*(3+sin(t*18)+sin(7*t))*(env(t,0,1.42)+env(t,.49,1.36)+env(t,1.17,1.13))+.33*m*env(t,.4,9));
 renderClip('rust_squeal',2.4,(t,n,m,b)=>sin(PI*t/2.4)*(.12*m+.29*osc(t,478-74*t+sin(t*5))+.17*osc(t,891-45*t))*(.51+.43*sin(t*21)));
 renderClip('far_dog',1.8,(t,n,m,b)=>{let r=t% .69;return env(r,.01,11)*(.48*m+1.3*b+.33*osc(r,257-286*r)+.27*osc(r,411-520*r))});
 for(let j=0;j<2;j++)renderClip(j?'call_b':'call_a',1.41,(t,n,m,b)=>{
  const u=t%(j?.26:.32),v=sin(PI*clamp(u/.24)),f=(j?118:142)+sin(t*9)*7;
  return v*env(t,.01,1.16)*(.31*osc(t,f)+.2*osc(t,2*f)+.17*osc(t,(u<.1?4:6)*f)+.115*m)
 })
}
function footfall(d){
 if(!d)return;stride+=d;
 if(stride<(running?2.16:1.75))return;stride=0;
 const metal=p.deck||climb||p.zone||abs(p.x-67)<1.9&&p.z>=-45&&p.z<66;
 play(metal?'step_steel':abs(p.x-1)<4.25?'step_road':'step_dirt',running?.34:.24,.94+.09*sin(bob*1.74))
}
function soundscape(dt){
 if(answerIn>0&&(answerIn-=dt)<=0)play('call_b',.16,.94);
 if(p.zone||wave)return;
 if((callDelay-=dt)<=0){
  const n=outsideFX[ambIndex++%4];play(n,n==='far_thunder'?.38:.22,.93+.07*cos(worldTime));
  if(n==='call_a')answerIn=1.47;
  callDelay=12+6*abs(cos(worldTime))
 }
}

function startAudio(){
 if(!opt.sound)return;
 if(audio){audio.resume().catch(()=>{});mix.gain.value=.64;return}
 try{audio=new (window.AudioContext||window.webkitAudioContext)();mix=audio.createGain();mix.gain.value=.64;mix.connect(audio.destination);
 noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);let v=noise.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;
 setupChannel();buildFoley();
 if(booted)for(let f in files)if(f.startsWith('mp3')&&!samples[f.slice(3)])binary(files[f]).then(buf=>audio.decodeAudioData(buf)).then(b=>samples[f.slice(3)]=b).catch(()=>{});
 }catch{audio=null}
}
// Fixed storage for sound requests. Web Audio nodes and save serialization live outside the render callback.
const soundQueue=Array.from({length:48},()=>({name:'',vol:0,rate:1}));
const delivery=new MessageChannel();
let inFrame=false,soundCount=0,pendingSave=false,pendingDeath=false,pendingWarning=false;
function flushEvents(){
 if(pendingDeath){pendingDeath=false;openPanel('death')}
 if(pendingWarning){pendingWarning=false;say('warning')}
 for(let i=0;i<soundCount;i++){const e=soundQueue[i];play(e.name,e.vol,e.rate)}
 soundCount=0;
 if(pendingSave){pendingSave=false;save()}
}
delivery.port1.onmessage=flushEvents;
const hazardSounds=['spring','electra','heat'],hazardDamage=[28,35,24],burstColors=[0xe7d994,0x7dbaff,0xff771b],hitColors=[0xccbb88,0x52abff,0xff5922];
const reloadNames=['pm_reload','ak_reload','saw_reload'];
function play(name,vol=.5,rate=1,loop=false){
 if(!audio||!opt.sound)return null;
 if(inFrame&&!loop){
  if(soundCount<soundQueue.length){const e=soundQueue[soundCount++];e.name=name;e.vol=vol;e.rate=rate}
  return null
 }
 const buf=samples[name]||foley[name],g=audio.createGain(),beep=!buf&&/detector|bolt|ui|pick/.test(name);
 let s=beep?audio.createOscillator():audio.createBufferSource(),now=audio.currentTime;
 if(beep)s.frequency.value=name==='detector'?1350:name==='bolt'?2200:660;else{s.buffer=buf||noise;s.playbackRate.value=rate;s.loop=loop}
 g.gain.value=vol*(buf?1:beep?.24:.28);s.connect(g);g.connect(name==='warning'||name[0]==='q'?radioFilter:mix);
 s.start();if(!buf&&!loop){const len=name==='heat'?.6:name==='spring'?.36:.105;g.gain.exponentialRampToValueAtTime(.0001,now+len);s.stop(now+len)}
 return loop?g:s
}
function amb(){
 if(!audio)return;tune();for(let n of ambience){
 let level=playing&&!blocked&&opt.sound?(n==='wind'?!p.zone?.21:0:n==='hum'?p.zone?.16:0:!p.zone?.52*clamp(1-dist(p.x,p.z,drumX,drumZ)/11):0):0;
 if(level&&!loops[n]&&(samples[n]||p.time>4))loops[n]=play(n,0,1,true);
 if(loops[n])loops[n].gain.setTargetAtTime(level,audio.currentTime,.25)
 }
}
function say(n){if(voice)try{voice.stop()}catch{}voice=play(n,.96);speechText='148.60 МГц • '+(n==='warning'?'Дежурный':'Торговец')+' — '+voiceText[n];spT=MAX(5,samples[n]?.duration||6)}
function updateOpts(){
 $('sound').innerHTML=icon(opt.sound?'sound':'mute');if(mix)mix.gain.value=opt.sound?.64:0;
 padSize();document.body.classList.toggle('mobile',opt.touch);show('fps',opt.fps);put(cfgkey,opt)
}
$('sound').onclick=()=>{opt.sound=!opt.sound;startAudio();updateOpts();play('ui')};
function fullscreen(){if(K9.full())return;try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})}catch{}}
$('expand').onclick=fullscreen;
updateOpts();
let T,renderer,scene,cam,env,sun,hemi,sky,sunOrb,lamp,flame,torch,roomLight,glowTex,mat={},geo={},prefabs={},zones,zone,view,rig,hand,off,unit,bulletLight,flash,handsCam,headlight;
const G=()=>new T.Group(), V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),plain=(color,o={})=>new T.MeshBasicMaterial({color,...o}),std=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.83,...o});
let v1,v2,v3,obj,tmpColor,targetColor,white,night,gray,red,daylight,moonc,labColor,dusk,proj;
function add(parent,g,m,x=0,y=0,z=0){let a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
function block(parent,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){let a=add(parent,MIN(w,h,d)<.022?geo.box:geo.bevel,m,x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,rz);return a}
function canvas(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c}
function tex(c,srgb=true){let a=new T.CanvasTexture(c);if(srgb)a.encoding=T.sRGBEncoding;a.anisotropy=2;return a}
const stages=['WebGL','Сборка сектора','Звук и ресурсы','Готово'];
function progress(n){
 if(n<bootStep)return;
 bootStep=n;
 const i=n<20?0:n<80?1:n<100?2:3;
 $('load').style.width=n+'%';txt('ready','0'+(i+1)+' / 04 · '+stages[i].toUpperCase());
 txt('goLabel',stages[i]+'  '+Math.floor(n)+'%')
}
// Startup must also progress when Android suspends animation frames in a file viewer.
function repaint(){
 return new Promise(resolve=>setTimeout(resolve,24))
}
function limited(promise,ms,fallback){
 return new Promise(resolve=>{
  let timer=setTimeout(()=>resolve(fallback),ms);
  promise.then(value=>{clearTimeout(timer);resolve(value)},()=>{clearTimeout(timer);resolve(fallback)})
 })
}
let simpleGPU=false,bootStep=0;
function makeRenderer(retry=false){
 let canvas=$('view');
 if(retry){
  const next=canvas.cloneNode(false);
  canvas.replaceWith(next);canvas=next;simpleGPU=true
 }
 try{
  const r=retry
   ?new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'})
   :new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false,stencil:false,failIfMajorPerformanceCaveat:false});
  if(r.getContext().isContextLost())throw Error('Контекст WebGL потерян');
  r.autoClear=false;r.sortObjects=true;r.outputEncoding=T.sRGBEncoding;
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.94;
  r.shadowMap.type=T.PCFShadowMap;r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;
  return r
 }catch(e){
  if(!retry)return makeRenderer(true);
  return null
 }
}
async function loadCanvasDriver(){
 if(typeof canvasRenderer==='function')return;
 const loaded=new Promise((resolve,reject)=>{
  const driver=document.createElement('script');
  driver.onload=()=>resolve(true);driver.onerror=()=>reject(Error('CPU'));
  driver.src='software.js?v='+releaseKey;document.head.appendChild(driver)
 });
 if(!await limited(loaded,12000,false)||typeof canvasRenderer!=='function')throw Error('Не загружен резервный рендер. Проверьте соединение и повторите запуск.')
}
function environmentMap(source){
 let maker=null;
 env=null;scene.environment=view.environment=null;
 try{
  const gl=renderer.getContext();
  if(simpleGPU||!renderer.capabilities.isWebGL2||!gl.getExtension('EXT_color_buffer_float'))return;
  maker=new T.PMREMGenerator(renderer);
  env=maker.fromEquirectangular(source);
  if(!env?.texture||gl.isContextLost())throw Error('PMREM');
  scene.environment=view.environment=env.texture
 }catch(e){
  // Never feed the failed source back to scene.environment. Three would retry PMREM itself.
  try{env?.dispose()}catch{}
  env=null;scene.environment=view.environment=null;
  simpleGPU=true
 }finally{
  try{maker?.dispose()}catch{}
  source.dispose()
 }
}
function bootError(e){
 if(!$('ready').textContent.startsWith('СБОЙ СТАРТА:'))txt('ready','ЗАПУСК ПРЕРВАН');
 txt('goLabel','Повторить запуск');
 $('go').disabled=false;$('go').onclick=()=>location.reload();
 fail(e);
 const retry=document.createElement('button');
 retry.textContent='Повторить запуск';
 retry.style.cssText='display:block;margin:12px auto;padding:10px 18px;background:#d9ad67;color:#171712';
 retry.onclick=$('go').onclick;$('err').prepend(retry)
}
function paintNoise(c,w,h,amount=48){let i=c.getImageData(0,0,w,h),d=i.data;for(let j=0;j<d.length;j+=4){let a=(rnd()-.5)*amount;d[j]+=a;d[j+1]+=a;d[j+2]+=a}c.putImageData(i,0,0)}
function grunge(color,w=256){return canvas(w,w,(c,w,h)=>{c.fillStyle=color;c.fillRect(0,0,w,h);for(let i=0;i<420;i++){c.fillStyle=i%3?'#3b27141c':'#efe7bf19';c.fillRect(rr(0,w),rr(0,h),rr(1,6),rr(1,70))}paintNoise(c,w,h,58)})}
function mapFile(n,base,srgb){
 return new Promise(resolve=>{let img=new Image(),timer=setTimeout(()=>finish(null),6500),finish=im=>{
 clearTimeout(timer);img.onload=img.onerror=null;
 let m=new T.Texture(im||grunge(base));m.encoding=srgb?T.sRGBEncoding:T.LinearEncoding;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=2;m.needsUpdate=true;resolve(m)};
 img.onload=()=>finish(img);img.onerror=()=>finish(null);img.src=files['webp'+n]})
}
async function surface(n,tint,base,metalness=0){
 const [map,roughnessMap,normalMap]=await Promise.all(['diff','rough','nor_gl'].map((l,i)=>mapFile(n+'_'+l+'_1k',i===0?base:i===1?'#bbbbbb':'#8181ff',!i)));
 return std(tint,{map,roughnessMap,normalMap,bumpMap:normalMap.image instanceof HTMLCanvasElement?roughnessMap:null,bumpScale:.023,metalness,roughness:1,normalScale:new T.Vector2(.7,.7)})
}
// One set per finish. Preserve the world's random sequence when adding detail.
function wear(kind){
 const fabric=kind===1,wood=kind===2;
 const albedo=canvas(256,256,(c,w,h)=>{
  c.fillStyle=fabric?'#d8d2bf':wood?'#e4bc94':'#c6c6bf';c.fillRect(0,0,w,h);
  for(let i=0;i<380;i++){
   const x=rnd()*w,y=rnd()*h;
   c.strokeStyle=i%3?'#1e140d32':'#fff9de82';c.lineWidth=rr(.25,1.3);
   c.beginPath();c.moveTo(x,y);
   if(wood)c.bezierCurveTo(x+12,y+75,x-6,y+106,x+2,y+159);
   else c.lineTo(x+rr(-8,8),y+rr(1,fabric?6:34));
   c.stroke()
  }
  if(fabric)for(let i=0;i<w;i+=4){c.fillStyle='#372d2030';c.fillRect(0,i,w,1);c.fillRect(i,0,1,h)}
  paintNoise(c,w,h,fabric?63:36)
 });
 const relief=canvas(256,256,c=>{
  c.filter='grayscale(100%)';c.drawImage(albedo,0,0);c.filter='none';paintNoise(c,256,256,21)
 });
 const satin=canvas(256,256,c=>{
  c.drawImage(relief,0,0);c.fillStyle=fabric?'#fff5':'#392f2554';c.fillRect(0,0,256,256);
  for(let i=0;i<80;i++){c.fillStyle='#fff3';c.fillRect(rr(0,256),rr(0,256),rr(1,4),rr(5,30))}
 });
 return {map:tex(albedo),roughnessMap:tex(satin,false),bumpMap:tex(relief,false),bumpScale:fabric?.0012:.00056}
}
function bevel(){
 const pos=[],norm=[],uv=[],ix=[];
 for(let c=0;c<8;c++)for(let axis=0;axis<3;axis++){
  for(let k=0;k<3;k++){
   const sign=c&(1<<k)?1:-1;
   pos.push(sign*(k===axis?.5:.437));norm.push(sign*(k===axis?.99:.096))
  }
  uv.push((c>>((axis+1)%3))&1,(c>>((axis+2)%3))&1)
 }
 function tri(i,j,k){
  v1.fromArray(pos,i*3);v2.fromArray(pos,j*3).sub(v1);v3.fromArray(pos,k*3).sub(v1);
  if(v2.cross(v3).dot(v1)>0)ix.push(i,j,k);else ix.push(i,k,j)
 }
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
 for(let i=0;i<3;i++){
  const j=(i+1)%3,k=(i+2)%3;
  for(let s=0;s<2;s++){
   const a=3*(s<<i)+i;
   quad(a,a+(3<<j),a+(3<<j)+(3<<k),a+(3<<k))
  }
  for(let n=0;n<8;n++)if(!(n&(1<<i))){
   const a=3*n,b=a+(3<<i);
   quad(a+j,a+k,b+k,b+j)
  }
 }
 for(let n=0;n<24;n+=3)tri(n,n+1,n+2);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(ix);return g
}
// One-time Canvas work. Share each finish across all its instances.
function sectorFinishes(){
 const state=seed;seed=942719;
 function tile(c,srgb=true,u=1,v=1){
  const t=tex(c,srgb);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);return t
 }
 function runnel(c,x,y,len,width,ink){
  const grad=c.createLinearGradient(0,y,0,y+len);
  grad.addColorStop(0,ink);grad.addColorStop(1,'rgba(22,21,16,0)');
  c.fillStyle=grad;c.beginPath();c.moveTo(x,y);c.lineTo(x+width,y);
  c.lineTo(x+width*.48+rr(-3,3),y+len);c.fill()
 }
 function chips(c,x,y,n,size){
  for(let i=0;i<n;i++){
   const a=x+rr(-size,size),b=y+rr(-size*.6,size*.6),r=rr(.3,3.8);
   c.fillStyle='#eee6d778';c.fillRect(a,b+1,r,r*.75);
   c.fillStyle=i%3?'#3a382f99':'#807762d9';c.fillRect(a,b,r,r*.75)
  }
 }
 const panel=canvas(512,320,(c,w,h)=>{
  c.drawImage(mat.wall.map.image,0,0,w,h);
  c.fillStyle='#98998f99';c.fillRect(0,0,w,h);
  for(let row=0;row<5;row++)for(let col=-1;col<6;col++){
   let x=col*96+(row%2)*48+16,y=row*64+32;
   c.beginPath();c.moveTo(x,y-58);c.lineTo(x+44,y);c.lineTo(x,y+58);c.lineTo(x-44,y);c.closePath();
   const g=c.createLinearGradient(x-34,y-30,x+34,y+30);g.addColorStop(0,'#383b3480');g.addColorStop(.22,'#61615e33');g.addColorStop(1,'#d7d4be44');
   c.fillStyle=g;c.fill();c.lineWidth=4;c.strokeStyle='#2829219f';c.stroke();
   c.save();c.translate(1,2);c.strokeStyle='#c9c7b788';c.lineWidth=2;c.stroke();c.restore()
  }
  c.fillStyle='#67675b';c.fillRect(0,0,w,13);c.fillRect(0,h-19,w,19);
  c.fillStyle='#2529238a';c.fillRect(0,12,w,6);c.fillRect(0,0,6,h);
  for(let j=0;j<82;j++)runnel(c,rr(-4,w),j%4?13:rr(20,250),rr(32,251),rr(1,20),'#24271f84');
  for(let j=0;j<49;j++)chips(c,rr(0,w),rr(0,h),19,rr(3,14));
  paintNoise(c,w,h,34)
 });
 mat.po2=std(0xc8c9c1,{map:tile(panel),bumpMap:tile(panel,false),bumpScale:.043,roughness:.86});
 const wetWall=canvas(512,512,(c,w,h)=>{
  c.fillStyle='#e3e1d7';c.fillRect(0,0,w,h);c.globalAlpha=.31;c.drawImage(mat.wall.map.image,0,0,w,h);c.globalAlpha=1;
  c.fillStyle='#7da69e9c';c.fillRect(0,296,w,216);
  c.fillStyle='#3c4945';c.fillRect(0,289,w,7);
  for(let j=0;j<9;j++){c.fillStyle='#49524585';c.fillRect(j*64,296,1,216)}
  for(let j=0;j<128;j++){
   const x=rnd()*w,y=j%3?rr(293,510):rr(286,301),r=rr(2,19);
   c.fillStyle='#d3ccaf';c.beginPath();c.moveTo(x-r,y);
   for(let i=0;i<13;i++){let a=i*TAU/13;c.lineTo(x+cos(a)*r*rr(.35,1.3),y+sin(a)*r*rr(.32,1.4))}
   c.closePath();c.fill();chips(c,x,y,12,r+3)
  }
  for(let j=0;j<66;j++)runnel(c,rnd()*w,j%4?0:292,rr(42,435),rr(2,13),'#151c1370');
  const g=c.createLinearGradient(0,440,0,h);g.addColorStop(0,'#20271a00');g.addColorStop(1,'#131a10cf');c.fillStyle=g;c.fillRect(0,440,w,72);paintNoise(c,w,h,28)
 });
 mat.labWall=std(0x3d4234,{map:tile(wetWall),bumpMap:tile(wetWall,false),bumpScale:.018,roughness:.66,envMapIntensity:.22});
 mat.labWall.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#if defined(USE_INSTANCING) && defined(USE_UV)\n vUv.x*=max(1.,floor(.5+mix(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz),abs(normal.x))/3.5));\n#endif')
 };
 const rust=canvas(512,512,(c,w,h)=>{
  c.drawImage(mat.rust.map.image,0,0,w,h);
  c.fillStyle='#4b4d476b';c.fillRect(0,0,w,h);
  for(let i=0;i<98;i++){
   const x=rnd()*w,y=rnd()*h;
   runnel(c,x,y,rr(26,158),rr(2,12),'#542d19ab');
   chips(c,x,y,19,rr(3,14))
  }
  paintNoise(c,w,h,26)
 });
 mat.rust.map.dispose();mat.rust.map=tile(rust);mat.rust.roughness=.72;
 const base=mat.asphalt,road=canvas(512,1024,(c,w,h)=>{
  for(let i=0;i<2;i++)c.drawImage(base.map.image,0,i*512,512,512);
  c.fillStyle='#77777354';c.fillRect(0,0,w,h);
  for(let j=0;j<36;j++){
   let x=rr(0,512),y=rr(0,1024),a=rnd()*TAU;
   c.beginPath();c.moveTo(x,y);
   for(let k=0;k<23;k++){
    x+=cos(a)*rr(2,15);y+=sin(a)*rr(3,11);a+=rr(-.97,.97);c.lineTo(x,y);
    if(k%7===1){c.lineTo(x+rr(-18,18),y+rr(-19,19));c.moveTo(x,y)}
   }
   c.lineWidth=rr(3,6);c.strokeStyle='#2e29233b';c.stroke();c.lineWidth=rr(.6,1.85);c.strokeStyle='#151a17b9';c.stroke()
  }
  paintNoise(c,w,h,28)
 });
 const rc=road.getContext('2d');
 const finish=canvas(512,1024,(c,w,h)=>{
  c.fillStyle='rgb(232,232,232)';c.fillRect(0,0,w,h); // 232/255 = .91
  for(let j=0;j<19;j++){
   const x=rr(78,w-78),y=rr(100,h-100),rx=rr(10,62),ry=rr(22,89),puddle=new Path2D();
   let drift=1;
   for(let k=0;k<68;k++){const a=k*TAU/68;drift=clamp(drift+rr(-.16,.16),.57,1.11);
    puddle.lineTo(x+rx*cos(a)*drift,y+ry*sin(a)*drift)}
   puddle.closePath();rc.lineWidth=6;rc.strokeStyle='#28291f66';rc.stroke(puddle);
   rc.fillStyle='#1923278a';rc.fill(puddle);c.fillStyle='rgb(61,61,61)';c.fill(puddle) // 61/255 = .24
  }
 });
 base.map.dispose();base.roughnessMap.dispose();
 base.map=tile(road,true,1,7);base.roughnessMap=tile(finish,false,1,7);base.roughness=1;
 base.normalMap.repeat.set(1,7);base.normalScale.set(.29,.29);base.color.setHex(0xc8c8c0);
 seed=state
}
function refineSurfaces(){
 const state=seed,steel=wear(0),textile=wear(1),grain=wear(2);seed=state;
 for(const m of [mat.glove,mat.sleeve,mat.tattered,mat.leather])Object.assign(m,textile);
 for(const m of [mat.chrome,mat.metal,mat.black])Object.assign(m,steel);
 Object.assign(mat.wood,grain);
 mat.glove.color.setHex(0x5f5644);mat.black.color.setHex(0x222522);
 mat.metal.color.setHex(0x626765);mat.metal.roughness=.66;
 mat.sleeve.color.setHex(0x67684a);mat.chrome.roughness=.53;
 mat.wall.roughness=.82;sectorFinishes();finishOutdoors();
 geo.bevel=bevel()
}
function armoryDetails(a,k,m,b,c){
 const w=k===2?.081:k?.048:.034;
 for(let s of [-1,1]){
  const side=w*s;
  if(!k){
   block(a,c,side,.016,-.026,.002,.003,.218);
   block(a,b,side,-.04,.023,.009,.017,.087);
   block(a,m,side,-.101,.092,.008,.024,.021,.23);
   for(let j=0;j<7;j++)block(a,b,side,-.08-.009*j,.089+j*.002,.004,.002,.058,.24)
  }else if(k===1){
   cylinder(a,m,s*.025,.006,-.456,.008,.074);
   for(let j=0;j<4;j++)block(a,c,side,.035,-.107+.065*j,.006,.009,.009);
   block(a,m,side,.004,-.24,.006,.009,.187);
   block(a,b,s*.029,.12,-.371,.011,.036,.034,0,0,-s*.34);
   cylinder(a,b,s*.032,.038,.203,.01,.095)
  }else{
   for(let j=0;j<2;j++)block(a,c,side,.012,.08+.08*j,.008,.014,.014);
   block(a,m,s*.049,.055,.167,.022,.067,.031,-.63);
   block(a,c,s*.047,.083,.192,.022,.014,.038,-.32);
   for(let j=0;j<9;j++)block(a,b,s*.069,-.051,-.254+.021*j,.011,.042,.005)
  }
 }
 if(!k){
  block(a,b,0,.027,-.015,.031,.004,.117);block(a,c,0,.029,-.014,.011,.002,.098);
  block(a,m,0,-.076,.007,.013,.047,.013,-.27)
 }else if(k===1){
  block(a,m,0,.091,.153,.008,.009,.127);
  block(a,b,0,.032,.25,.043,.039,.014);block(a,c,0,.033,.257,.027,.014,.004)
 }else{
  block(a,c,0,.062,.105,.022,.017,.119,0,.14);block(a,b,0,.069,.154,.039,.012,.044,0,.14)
 }
}
function stationDetails(){
 for(const x of [24,39]){
  for(const s of [-1,1]){
   pole(x+s*1.36,2.16,-8.46,.065,1.34,0x684d39,'rust');
   beam(x+s*1.36,2.81,-8.46,x+s*1.36,2.81,-9.21,.066,0x87513a,'rust');
   beam(x+s,4.52,-11,x+s*1.17,6.91,-16,.036,0x262825)
  }
  box(x,2.99,-10.98,3.8,.19,4.66,0x635f4d,'rust');
  for(let i=0;i<9;i++)box(x-1.42+i*.355,.54,-8.49,.12,.17,.1,0x272b27)
 }
 for(let i=0;i<10;i++)box(28.63,1.15+.126*i,-10.48,1.32,.08,.23,0x40473c,'rust',0,.49);
 for(let i=0;i<6;i++)box(30.17+i*.33,2.33,-10.08,.11,.25,.03,0xc7994e,'flat',0,0,.64,false);
}
function hatch(x,z,dir){
 for(let side of [-1,1]){
  box(x+side*1.12,1.38,z,.092,2.72,.12,0x252a24,'rust');
  for(let i=0;i<3;i++){
   const y=.38+.98*i;
   pole(x+side*1.09,y,z+.09*dir,.092,.38,0x8c785a,'rust');
   box(x+side*.91,y,z+.09*dir,.33,.13,.087,0x594e3c,'rust');
   for(let k=0;k<2;k++)pole(x+side*(.83+k*.12),y,z+dir*.148,.033,.04,0xc3ac77,'rust',PI/2)
  }
  beam(x+side*.13,1.39,z+.034*dir,x+side*.73,1.39,z+.034*dir,.054,0x473e2f,'rust')
 }
 pole(x,1.39,z+.101*dir,.108,.27,0x705543,'rust',PI/2)
}
function createSky(){
 const noiseCanvas=canvas(512,512,(c,w,h)=>{c.fillStyle='#777';c.fillRect(0,0,w,h);for(let s=5;s<=320;s*=2){let k=canvas(s,s,(a,w,h)=>{a.fillStyle='#888';a.fillRect(0,0,w,h);paintNoise(a,w,h,250)});c.globalAlpha=s===5?1:Math.min(.51,7.1/s);c.drawImage(k,0,0,w,h)}});
 let noiseTex=tex(noiseCanvas,false);noiseTex.wrapS=noiseTex.wrapT=T.MirroredRepeatWrapping;
 sky=add(scene,new T.SphereGeometry(114,24,14),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:C(0x45473c)},horizon:{value:C(0xbdb395)},sunDir:{value:V(.42,.23,-.88).normalize()},sunColor:{value:C(0xffc073)},map:{value:noiseTex},time:{value:0},power:{value:1}},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 v;uniform vec3 horizon,top,sunColor,sunDir;uniform float time,power;uniform sampler2D map;void main(){vec3 n=normalize(v);float h=max(n.y,0.);vec2 uv=n.xz/(h+.125)*.162+vec2(.31+time*.001,.51);float f=texture2D(map,uv).r*.68+texture2D(map,uv*2.7).g*.23+texture2D(map,uv*6.2).b*.09;float d=length(n-sunDir);float a=smoothstep(.01,.29,h);vec3 c=mix(horizon,top,clamp(h*1.35,0.,1.));float cloud=smoothstep(.266,.745,f);c*=mix(1.,.43+cloud*1.32,a);c+=sunColor*power*(3.8*(1.-smoothstep(.028,.036,d))+.72*exp(-d*7.))*(.4+cloud);c+=sunColor*power*(.31*exp(-d*2.7)+.39*exp(-d*12.))*(.32+cloud);gl_FragColor=vec4(c,1.); \n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}));
 sky.renderOrder=10;
 // Faint silhouettes above the pylon line.
 for(let i=0;i<11;i++){let x=rr(-2,23),y=rr(10.3,14),z=rr(-22,-9);for(let j of [-1,1]){beam(x,y,z,x+j*.19,y+.105,z+.09,.025,0x211c14);beam(x+j*.19,y+.105,z+.09,x+j*.39,y+.06,z+.146,.014,0x211c14)}}
 
 let proc=tex(canvas(256,128,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#869494');g.addColorStop(.49,'#d7dadd');g.addColorStop(.54,'#544937');g.addColorStop(1,'#211d15');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#e2dfd3';c.fillRect(103,46,46,7)}));
 proc.mapping=T.EquirectangularReflectionMapping;
 environmentMap(proc)
}
const pools={},hpSprites=[],interactive=[],enemies=[],anom=[],artifacts=[],lamps=[],collisions=[[],[]],batches=new Map(),loot=[],covers=[];
let zi=0,beamRotation;
function batch(type,material,color,x,y,z,w,h,d,rx=0,ry=0,rz=0,shadow=true){
 let g=geo[type],m=typeof material==='string'?mat[material]:material;
 shadow=!!(shadow&&!zi&&g!==geo.plane&&g!==geo.wire&&g!==geo.rock&&m!==mat.light&&h>.66&&MAX(w,d)>.32);const key=zi+'_'+g.id+'_'+m.id+'_'+shadow;let list=batches.get(key);
 if(!list){list={g,m,values:[],zi,shadow};batches.set(key,list)}
 obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.scale.set(w,h,d);obj.updateMatrix();list.values.push([obj.matrix.clone(),C(color)])
}
function box(x,y,z,w,h,d,col=0xffffff,m='flat',ry=0,rx=0,rz=0,cast=true){
 if(!rx&&!rz&&w>=1&&d>=1&&h<=.3&&y+h/2>=0&&y+h/2<=.19)
  supportSlabs[zi].push({x,z,y:y+h/2,w:w/2,d:d/2,s:sin(ry),c:cos(ry)});
 batch('box',m,col,x,y,z,w,h,d,rx,ry,rz,cast)}
function pole(x,y,z,r,h,col,m='flat',rx=0,rz=0){batch('rod',m,col,x,y,z,r,h,r,rx,0,rz)}
function beam(x,y,z,a,b,c,r,col,m='flat'){
 v1.set(a-x,b-y,c-z);let len=v1.length();obj.quaternion.setFromUnitVectors(geo.up,v1.normalize());let rx=obj.rotation.x,ry=obj.rotation.y,rz=obj.rotation.z;
 batch('wire',m,col,(a+x)/2,(b+y)/2,(c+z)/2,r,len,r,rx,ry,rz,false)
}
const sparse=[],fastParts=[];
let lastCullX=999,lastCullZ=999,lastCullYaw=999,fastMode=false;
function prepareEconomy(){
 const alternates=new Map();
 function record(mesh){
  const m=mesh.material;
  if(!mesh.isMesh||!m?.isMeshStandardMaterial||m.transparent)return;
  if(!alternates.has(m)){
   let alt=new T.MeshLambertMaterial({color:m.color,emissive:m.emissive,map:m.map,side:m.side,alphaTest:m.alphaTest,vertexColors:m.vertexColors});
   if(m===mat.labWall)alt.onBeforeCompile=m.onBeforeCompile;
   alternates.set(m,alt)
  }
  fastParts.push({mesh,m,alt:alternates.get(m)})
 }
 scene.traverse(record);view.traverse(record);
}
function reduceCost(enabled){
 if(fastMode===enabled)return;fastMode=enabled;
 for(let t of fastParts)t.mesh.material=enabled?t.alt:t.m;
 lastCullX=999;
}
let cullZone=-1,cullHeight=999,cullPitch=0,cullFov=0,clipVolume,clipMatrix;
// Keep a conservative guard band, including nearby off-screen shadow casters.
// Only send a buffer to WebGL when its compacted index order changes.
function cullDecor(){
 const zi=zones[0].visible?0:1,x=cam.position.x,z=cam.position.z,a=-cam.rotation.y;
 if(abs(sectorTick-scene.fog.density)<.0006&&cullZone===zi&&abs(cullHeight-cam.position.y)<1&&abs(lastCullX-x)<2.5&&abs(lastCullZ-z)<2.5&&
    abs(turn(lastCullYaw-a))<.18&&abs(cullPitch-cam.rotation.x)<.18&&abs(cullFov-cam.fov)<4)return;
 cullHeight=cam.position.y;lastCullX=x;lastCullZ=z;lastCullYaw=a;cullPitch=cam.rotation.x;cullZone=zi;cullFov=cam.fov;
 cam.updateMatrixWorld();
 clipMatrix.copy(cam.projectionMatrix);
 clipMatrix.elements[0]*=.63;clipMatrix.elements[5]*=.63;
 clipMatrix.multiply(cam.matrixWorldInverse);
 clipVolume.setFromProjectionMatrix(clipMatrix);
 const planes=clipVolume.planes;
 sectorTick=scene.fog.density;streamCells(x,z,zi);
 for(let i=0;i<sparse.length;i++){
  const b=sparse[i];if(b.zi!==zi)continue;
  const q=b.q,arr=q.instanceMatrix.array,ca=q.instanceColor.array,centers=b.bounds;
  const range=fastMode?b.low:b.max*(opt.quality===2?1.26:1),keep=q.castShadow&&!zi&&!fastMode?14:3;
  let n=0,dirty=false,first=2147483647,last=0;
  each:for(let j=0,k=0;j<b.M.length;j+=16,k+=4){
  if(b.runs){const t=b.runs[k>>1];if(t&&!tiles[t-1].g.visible){k=4*(b.runs[(k>>1)+1]-1);j=k*4;continue}}
   const cx=centers[k],cy=centers[k+1],cz=centers[k+2],rad=centers[k+3],dx=cx-x,dz=cz-z,d=dx*dx+dz*dz;
   if(d>(range+rad)*(range+rad))continue;
   if(!zi&&rad<1.6&&b.max!==110){
    const detail=(fastMode?8:23)+rad*(fastMode?12:26);
    if(d>detail*detail)continue
   }
   if(d>(keep+rad)*(keep+rad)){
    for(let f=0;f<4;f++){
     const plane=planes[f],v=plane.normal;
     if(v.x*cx+v.y*cy+v.z*cz+plane.constant< -rad-2.7)continue each
    }
   }
   if(b.ids[n]!==j){
    b.ids[n]=j;dirty=true;first=MIN(n,first);last=n+1;
    for(let m=0;m<16;m++)arr[n*16+m]=b.M[j+m];
    const c=j/16*3;ca[n*3]=b.C[c];ca[n*3+1]=b.C[c+1];ca[n*3+2]=b.C[c+2]
   }
   n++
  }
  
  q.visible=n>0;q.count=n;
  if(dirty&&n){
   q.instanceColor.updateRange.offset=first*3;q.instanceMatrix.updateRange.offset=first*16;
   q.instanceColor.updateRange.count=(last-first)*3;q.instanceMatrix.updateRange.count=(last-first)*16;
   q.instanceColor.needsUpdate=q.instanceMatrix.needsUpdate=true
  }
 }
}
function finishBatches(){
 clipVolume=new T.Frustum();clipMatrix=new T.Matrix4();
 const sphere=new T.Sphere();
 for(const {g,m,values,zi,shadow} of batches.values()){
  const runs=zi?null:cellRuns(values);
  const shell=new T.BufferGeometry();
  shell.index=g.index;shell.attributes=g.attributes;shell.groups=g.groups;shell.drawRange=g.drawRange;
  const a=new T.InstancedMesh(shell,m,values.length);
  shell.boundingSphere=new T.Sphere();a.frustumCulled=true;
  const bounds=new Float32Array(values.length*4),ids=new Int32Array(values.length);
  if(!g.boundingSphere)g.computeBoundingSphere();
  for(let i=0;i<values.length;i++){
   const matrix=values[i][0];
   a.setMatrixAt(i,matrix);a.setColorAt(i,values[i][1]);ids[i]=i*16;
   sphere.copy(g.boundingSphere).applyMatrix4(matrix);
   if(!i)shell.boundingSphere.copy(sphere);else shell.boundingSphere.union(sphere);
   sphere.center.toArray(bounds,i*4);bounds[i*4+3]=sphere.radius
  }
  a.receiveShadow=true;a.castShadow=shadow;a.matrixAutoUpdate=false;zones[zi].add(a);
  const max=zi?74:m===mat.tree?110:m===mat.grass||g===geo.rock?33:m===mat.bush||m===mat.reeds?45:g===geo.bevel?62:118;
  const low=zi?39:m===mat.tree?63:m===mat.grass?15:m===mat.reeds||m===mat.bush?21:g===geo.wire?39:MIN(66,max*.72);
  sparse.push({q:a,zi,runs,bounds,ids,max,low,M:a.instanceMatrix.array.slice(),C:a.instanceColor.array.slice()});
  a.instanceMatrix.setUsage(T.DynamicDrawUsage);a.instanceColor.setUsage(T.DynamicDrawUsage)
 }
 batches.clear()
}
function barrier(x,z,w,d,h=3){let o={x,z,l:x-w*.5,r:x+w*.5,n:z-d*.5,s:z+d*.5,h};collisions[zi].push(o);return o}
function wall(x,z,w,d,h=3,c=0xa7a391,m='wall'){
 if(zi===1&&m==='wall'&&h>=3){m='labWall';c=0xffffff}
 box(x,h/2,z,w,h,d,c,m);return barrier(x,z,w,d,h)}
function marker(x,z,id,title,r=2.65){let q={x,z,zi,id,title,r};interactive.push(q);return q}
function sign(x,y,z,w,h,str,c='#d8cfaa',bg='#3b392b',angle=0){
 let im=canvas(512,MAX(64,Math.round(512*h/w)),(a,w,h)=>{a.fillStyle=bg;a.fillRect(0,0,w,h);a.strokeStyle=c;a.lineWidth=5;a.strokeRect(10,10,w-20,h-20);a.fillStyle=c;a.textAlign='center';a.textBaseline='middle';a.font='bold '+h*.62+'px K9, sans-serif';a.fillText(str,w*.5,h*.47,w*.90);for(let i=0;i<1500;i++){a.fillStyle=i%4?'#251f1844':'#ede7bc44';a.fillRect(rnd()*w,rnd()*h,rnd()*5,rnd()*6)}paintNoise(a,w,h)});
 let a=add(zone,geo.plane,std(0xffffff,{map:tex(im),side:T.FrontSide,emissive:0x100e08}),x,y,z);a.scale.set(w,h,1);a.rotation.y=angle;return a
}
function sprite(parent,x,y,z,col,s,opacity=.72){
 let a=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,blending:T.AdditiveBlending,opacity,transparent:true,depthWrite:false,fog:false}));
 a.position.set(x,y,z);a.scale.set(s,s,1);parent.add(a);return a
}
function bulb(x,y,z,s=3,col=0xdc8e32){
 box(x,y,z,.41,.13,.27,col,'light',0,0,0,false);
 let g=sprite(zone,x,y,z,col,s,.6);lamps.push({g,zi});return g
}
function normalizeModel(a,length,axis='y',center=false){
 const bb=new T.Box3().setFromObject(a),sz=bb.getSize(V()),mid=bb.getCenter(V());
 const factor=length/(sz[axis]||1),outer=G();outer.scale.setScalar(factor);outer.add(a);
 a.position.x-=mid.x;a.position.y-=center?mid.y:bb.min.y;a.position.z-=mid.z;return outer
}
function prop(id,x,y,z,l,angle=0,axis='y',clr=0xffffff){
 const pf=prefabs[id];if(!pf)return spareProp(id,x,y,z,l,angle)
 let root=pf.scene.clone(),a=normalizeModel(root,l,axis);
 a.position.set(x,y,z);a.rotation.y=angle;a.updateMatrixWorld(true);
 a.traverse(o=>{
  if(!o.isMesh)return;
  const caster=!zi&&l>1.3&&!id.includes('lamp');const key=zi+'_'+o.geometry.id+'_'+o.material.id+'_'+caster;
  let list=batches.get(key);
  if(!list){list={g:o.geometry,m:o.material,values:[],zi,shadow:caster};batches.set(key,list)}
  list.values.push([o.matrixWorld.clone(),C(clr)])
 });
 return a
}
function stain(x,z,w,d,opacity=.56){batch('plane','shade',0x121008,x,.023,z,w,d,1,-PI/2,0,0,false)}
function foliage(tree=false,bush=false){
 const t=tex(canvas(tree?512:128,tree?768:160,(c,w,h)=>{
 if(tree){
 function branch(x,y,ang,len,wid,lv){
 let ex=x+sin(ang)*len,ey=y-cos(ang)*len;
 c.strokeStyle=lv>3?'#6c6857':'#57543e';c.lineWidth=wid;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+ex)/2+rr(-8,8),(y+ey)/2,ex,ey);c.stroke();
 if(lv>0){for(let i=-1;i<=1;i++)if(i===0||rnd()>.12)branch(ex,ey,ang+i*rr(.35,.91)+rr(-.16,.16),len*(i===0?.8:.63),wid*.6,lv-1)}
 else if(rnd()<.42)for(let k=0;k<8;k++){c.fillStyle=rnd()>.5?'#99905a':'#686740';c.fillRect(ex+rr(-11,11),ey+rr(-9,9),rr(1,6),rr(3,8))}
 }
 branch(w/2,h+6,.02,177,28,7)
 }else for(let i=0;i<(bush?180:60);i++){let x=rnd()*w,y=rr(.1,.78)*h;c.fillStyle=['#a69758','#85824c','#b3ac66','#5a5f38'][i%4];c.beginPath();c.moveTo(x,h);c.lineTo(x+rr(-34,34),y);c.lineTo(x+rr(1,5),h);c.fill();if(bush){c.beginPath();c.ellipse(x,y,rr(2,7),rr(5,15),rr(-2,2),0,TAU);c.fill()}}
 }));return new T.MeshLambertMaterial({map:t,side:T.DoubleSide,alphaTest:.47})
}
function tree(x,z,h){for(let j=0;j<2;j++)batch('plane','tree',0x958e80,x,h*.49,z,h*.67,h,1,0,j*1.57+sin(x+z),0,false)}
function grass(x,z,s,b=false){for(let i=0;i<2;i++)batch('plane',b?'bush':'grass',rnd()<.5?0x958d80:0xb1a79a,x,.44*s,z,s*1.42,s,1,0,i*PI/2+x,0,false)}


function fence(x,z,n,cross=false){
 for(let i=0;i<n;i++){
 let a=x+(cross?0:i*3.65),b=z+(cross?i*3.65:0);
 barrier(a,b,cross?.22:3.58,cross?3.58:.22,2.25);
 box(a,1.125,b,3.58,2.25,.25,0xffffff,'po2',cross?PI/2:0);
 box(a,2.32,b,cross?.34:3.63,.18,cross?3.63:.34,0x777863,'wall');
 for(let s of [-1,1])box(a+(cross?0:s*1.32),.15,b+(cross?s*1.32:0),.55,.3,.76,0x8e8b75,'wall');
 if(!cross){pole(a,2.66,b,.035,.68,0x44291d);for(let l=0;l<2;l++)beam(a-1.82,2.56+l*.32,b,a+1.82,2.56+l*.32,b,.014,0x312c1f)}
 }
}
function shelter(x,z,w,d,h){
 for(let i of [-1,1])for(let j of [-1,1]){wall(x+i*(w/2-.28),z+j*(d/2-.25),.22,.22,h,0x937557,'rust')}
 box(x,h,z,w+.45,.2,d+.5,0x93785d,'rust');for(let i=-w/2;i<w/2;i+=.28)box(x+i,h+.11,z,.13,.06,d+.49,0x6d5943,'rust',0,0,0,false)
 box(x,h-.16,z+d/2,w,.29,.12,0x65402d,'rust');box(x,h-.16,z-d/2,w,.29,.12,0x745a41,'rust')
}
function cables(x,z,a,b,h){
 for(let i of [-1,0,1]){
 let ox=i*1.08;for(let j=0;j<12;j++){let t=j/12,u=(j+1)/12;
 beam(x+(a-x)*t+ox,h-Math.sin(t*PI)*1.25,z+(b-z)*t,a*u+x*(1-u)+ox,h-Math.sin(u*PI)*1.25,b*u+z*(1-u),.028,0x1b1b16,mat.cable)}
 }
}
function poleLine(x,z,num){
 for(let i=0;i<num;i++){let b=z-i*16;
 pole(x,4.3,b,.135,8.6,0x8c8670,'wall');box(x,8.2,b,2.8,.14,.12,0x474131);
 for(let j of [-1,0,1])pole(x+j*1.08,8.45,b,.105,.36,0x292a21);
 if(i)cables(x,b,x,b+16,8.55)}
}
function guardTower(x,z){
 for(let i of [-1,1])for(let j of [-1,1]){
 beam(x+2*i,0,z+2*j,x+1.42*i,6.6,z+1.42*j,.13,0x7d5032,'rust');
 beam(x+1.9*i,.6,z+1.9*j,x-1.44*i,6.3,z+1.44*j,.06,0x685039,'rust');
 beam(x+1.9*i,.6,z+1.9*j,x+1.44*i,6.3,z-1.44*j,.065,0x605239,'rust')}
 box(x,6.35,z,4.9,.26,4.9,0x81664d,'rust');box(x,7,z,3.8,1.1,3.8,0xb1a77d,'wall');for(let i=-1.85;i<=1.92;i+=.23)box(x+i,7,z+1.92,.026,1.04,.04,0x645e4c);
 box(x,8.15,z,3.64,1.1,3.64,0x292b22);
 for(let j=-1;j<2;j++)for(let i of [-1,1]){box(x+1.84*i,8.2,z+j*1.84,.13,1.5,.15,0x6d5840);box(x+j*1.84,8.2,z+1.84*i,.13,1.5,.15,0x6d5840)}
 for(let i of [-1,1]){box(x,8.99,z+i*1.15,4.9,.19,2.45,0x805a41,'rust',0,.22*i);box(x+2.35*i,7.15,z,.05,.06,4.72,0x422f23)}
 sign(x,6.97,z+1.95,2.27,.91,'09','#dad1aa','#352f24');pole(x+1.4,10,z,.054,4.1,0x25231a);
 pole(x+1.4,11.86,z,.12,.19,0xe04422,'light');sprite(zone,x+1.4,11.85,z,0xe35320,1.4,.74);
 bulb(x-.72,8.23,z+1.94,4.8);barrier(x,z,3.4,3.4,9)
}
function concreteCover(x,z,axis=false){
 let w=axis?.52:3.35,d=axis?3.35:.52;
 wall(x,z,w,d,1.32,0x999780);box(x,.18,z,w+.22,.36,d+.22,0x64634f,'wall');if(!axis){for(let j=-1;j<2;j++){box(x+j*.98,.75,z+.264,.75,.19,.028,0xa58b44,'flat',0,0,0,false);for(let s of [-1,0,1])box(x+j*.98+s*.24,.75,z+.286,.1,.211,.024,0x25231d,'flat',0,0,.49,false)}}
 box(x,1.26,z,w+.03,.12,d+.03,0x6b4c39);covers.push({x,z,zi})
}
const EDGE=300,NORTH=-300,TX=-62,TZ=52,DECK=8;
const landmarks=[[1,-71,'Автоколонна'],[TX,TZ,'Водонапорная башня'],[-67,-9,'Насосная'],[67,52,'Ж/д тупик']];
const windClock={value:0};
// Logical 100 m sectors feed shared instanced draws. Terrain and props stay resident.
const tiles=[],fieldNames=['A','B','C','D','E','F'];
const wild=[[-241,-243,'Метеостанция'],[235,-235,'Лесопилка'],[235,231,'Склад ГСМ'],[-232,235,'Вертолёт']];
const district=[[-9,31,'Хутор'],[8,7,'КПП'],[31,-10,'Х-9'],[-30,4,'Роща'],[1,-42,'Мост'],...landmarks,[22,26,'АТП'],...wild];
const northHUD=$('bearing').getContext('2d');
const warningLamps=[];let weatherVane,sectorTick=-1;
function sectorIndex(x,z){return clamp(3+Math.floor(x/100),0,5)+6*clamp(3+Math.floor(z/100),0,5)}
function sectorName(x,z){const i=sectorIndex(x,z);return fieldNames[i%6]+(1+Math.floor(i/6))}
// Последняя смена. Survey vertices in metres, clockwise on the PDA.
// Ground, the rock curtain, supply drops and both navigation views share this outline.
const rim=[
 [184,0],[158,38],[215,91],[196,135],[277,209],[269,260],[218,285],[157,256],
 [86,272],[48,211],[16,242],[0,292],[-38,268],[-68,189],[-118,250],[-190,269],
 [-247,277],[-280,229],[-239,157],[-267,121],[-181,65],[-210,42],[-274,0],
 [-247,-56],[-166,-71],[-207,-124],[-281,-198],[-267,-265],[-219,-281],
 [-162,-256],[-96,-285],[-51,-204],[-18,-226],[0,-288],[38,-259],[77,-183],
 [129,-254],[218,-276],[267,-253],[279,-209],[211,-141],[256,-122],[204,-75],[143,-28]
];
function inValley(x,z,r=0){
 if(!Number.isFinite(x)||!Number.isFinite(z))return false;
 if(abs(x)<126&&abs(z)<126&&r<10)return true;
 let inside=false;
 for(let j=rim.length-1,i=0;i<rim.length;j=i++){
  const a=rim[j],b=rim[i],dx=b[0]-a[0],dz=b[1]-a[1],u=x-a[0],v=z-a[1];
  if((a[1]>z)!==(b[1]>z)&&u<dx*v/dz)inside=!inside;
  if(r){
   const f=clamp((u*dx+v*dz)/(dx*dx+dz*dz)),ex=u-f*dx,ez=v-f*dz;
   if(ex*ex+ez*ez<=r*r)return false
  }
 }
 return inside
}
function escarpment(){
 const verts=[],uv=[],idx=[],shade=[];
 let length=0;
 for(let i=0;i<rim.length;i++){
  const a=rim[i],b=rim[(i+1)%rim.length],len=dist(...a,...b),steps=Math.ceil(len/5);
  for(let k=0;k<steps;k++){
   const x=a[0]+(b[0]-a[0])*k/steps,z=a[1]+(b[1]-a[1])*k/steps;
   const h=12+6*sin(x*.056+z*.073)+rr(0,7),y=grade(x,z),j=verts.length/3;
   for(const [scale,dy,tone] of [[1,-1,.29],[1.008,2+rr(0,1.3),.54],[1.06,h*.69,.46],[1.14,h,.75]]){
    verts.push(x*scale,y+dy,z*scale);uv.push(length/5,dy/5);
    shade.push(tone*.84,tone*.94,tone*.91)
   }
   if(j)for(let l=j;l<j+3;l++)idx.push(l-4,l,l+1,l-4,l+1,l-3);
   length+=len/steps;
   if(k%2===0)batch('rock','wall',0x635f50,x*1.014,y+.6,z*1.014,2.4,rr(2,5),2.3,.25,rr(0,PI),.2,false)
  }
 }
 const j=verts.length/3;
 for(let i=0;i<4;i++){verts.push(...verts.slice(3*i,3*i+3));shade.push(...shade.slice(3*i,3*i+3));uv.push(length/5,uv[2*i+1])}
 for(let i=0;i<3;i++)idx.push(j+i-4,j+i,j+i+1,j+i-4,j+i+1,j+i-3);
 const cliff=new T.BufferGeometry();
 for(const [key,data,size] of [['position',verts,3],['uv',uv,2],['color',shade,3]])cliff.setAttribute(key,new T.Float32BufferAttribute(data,size));
 cliff.setIndex(idx);cliff.computeVertexNormals();
 // Keep the continuous skyline independent of the sector containing its origin.
 const root=G();zones[0].add(root);
 add(root,cliff,new T.MeshLambertMaterial({map:mat.wall.map,vertexColors:true,side:T.DoubleSide}),0,0,0)
}
const relays=[
 [6.8,28,'Стоянка','03:11 • Лида','Коля, на КПП сказали, что колонна прошла. А я стою у шлагбаума и слышу, как ты просишь его поднять. Уже третий раз.'],
 [-7,-104,'Северная развилка','03:14 • Водитель','Лид, я заглушил мотор. По рации всё ещё слышно, как он работает. На первом грузовике мой номер. За рулём никого.'],
 [168,-104,'Каменный карман','03:17 • Х-9','Тест закончен. Петля держит шесть минут. По инструкции эфир стереть. Лида, если слышишь, выключи передатчик. Я уже дома.']
];
const relayGoals=relays.map(([x,z])=>({x,z:z+1.6}));
const safePosts=relays.slice(1).map(([x,z])=>({x,z:z-2.7}));
function relaySites(){
 const original=seed;seed=60914;zi=0;zone=zones[0];
 escarpment();
 // One instanced draw for diffuse occlusion, including the low-power preset.
 mat.contact=plain(0x0b1112,{map:glowTex,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 for(const b of collisions[0]){
  const w=b.r-b.l,d=b.s-b.n;
  if(b.h<.75||w>14||d>14||grade(b.x,b.z)!==0)continue;
  batch('plane','contact',0xffffff,b.x,.032,b.z,w*1.6+2.3,d*1.6+2.3,1,-PI/2,0,0,false)
 }
 for(let i=0;i<3;i++){
  const [x,z,name]=relays[i];
  marker(x,z,'relay','Радиопост 0'+(i+1)+' • запись',2.8).i=i;
  batch('plane','contact',0xffffff,x,.034,z,4,3.8,1,-PI/2,0,0,false);
  if(i)batch('plane','contact',0xffffff,x,.03,z-2.5,12,12,1,-PI/2,0,0,false);
  wall(x,z,1.38,.88,1.65,0x76807b,'rust');
  box(x,1.69,z,1.6,.09,1.04,0x5d6260,'rust');
  for(const a of [-1,1]){
   pole(x+a*.54,3.55,z,.054,3.8,0xb36a35,'rust');
   for(let j=0;j<4;j++)beam(x+a*.54,1.7+j*.89,z,x-a*.54,2.59+j*.89,z,.026,0x939789);
   for(let j=0;j<5;j++)box(x,.42+j*.075,z+a*.446,.91,.028,.03,0x161e23);
   sign(x,1.25,z+a*.451,1.23,.42,'РП–0'+(i+1),'#222521','#ffb04e',a<0?PI:0)
  }
  pole(x,5.75,z,.035,2.4,0x989d9e);
  for(let k=0;k<3;k++)box(x,5.45+k*.45,z,2.4-k*.53,.045,.045,0x343432);
  bulb(x,6.97,z,2.4,0xff6031);
  if(i){
   wall(x-3,z-3,.6,6,2.4,0x848782);
   wall(x,z-5.8,5.5,.5,2.4,0x94948b);
   for(let k=0;k<5;k++)box(x-2.4+k*1.1,2.55,z-5.8,.1,.38,.1,0x573922,'rust');
   sign(x,1.68,z-5.53,4,.79,name.toUpperCase());
   box(x,2.9,z-2.65,6.9,.13,6.8,0x694234,'rust',0,.055);
   pole(x+2.9,1.4,z+.4,.09,2.8,0x994833,'rust');barrier(x+2.9,z+.4,.19,.19,2.8);
   bulb(x,2.59,z-3,3,0xffbd63)
  }
 }
 seed=original
}
function relayLog(){
 let s='<div class="dispatch"><h3>148.60 МГц　/　Последняя смена</h3>';
 for(let i=0;i<3;i++){
  const [x,z,n,who,note]=relays[i];
  s+='<p><b>0'+(i+1)+'　'+n+' · '+sectorName(x,z)+'</b><br>'+((p.signal>>i)&1?who+'<br>«'+note+'»':'Найти мачту с красным огнём · X '+x+' / Z '+z)+'</p>';
  if(mode==='play'&&!p.zone&&!(p.signal&(1<<i)))s+=htmlBtn(p.relayTarget===i?'Снять метку':'Вести к посту 0'+(i+1),'tuneRelay'+i,Math.round(dist(x,z,p.x,p.z))+' м')
 }
 if(p.ending)s+='<p>'+ (p.ending===1?'Лида разомкнула цепь. В первый раз за ночь на частоте слышен только ветер. Получено две аптечки.':'Торговец спрятал кассету и отсчитал 650 ₽. Из запертого ящика донеслось «Лид, подними шлагбаум».')+'</p>';
 else if(p.signal===7&&mode==='play')s+=htmlBtn('Отключить петлю','silence','2 аптечки')+htmlBtn('Передать запись торговцу','sellTape','650 ₽');
 return s+'</div>'
}
function relayPins(c){
 for(let i=0;i<3;i++){
  const x=relays[i][0],z=relays[i][1];c.fillStyle=p.signal&(1<<i)?'#90a394':'#78ede1';
  c.beginPath();c.arc(x,z,6,0,TAU);c.fill();c.fillStyle='#122524';c.font='bold 10px monospace';c.textAlign='center';c.fillText(i+1,x,z+3.5)
 }
}

function grade(x,z){
 const hill=clamp((48-dist(x,z,-241,-243))/28),pit=clamp((46-dist(x,z,-232,235))/27);
 return 9*hill*hill*(3-2*hill)-4*pit*pit*(3-2*pit)
}
function makeTerrain(){
 const state=seed;seed=714693;
 for(let j=0;j<36;j++){
  const cx=j%6*100-250,cz=Math.floor(j/6)*100-250,g=G();
  g.updateMatrixWorld=visibleMatrices;g.matrixAutoUpdate=false;zones[0].add(g);
  tiles.push({g,cx,cz});
  const sloped=cx===-250&&abs(cz)===250;
  const mesh=new T.PlaneGeometry(100,100,sloped?40:16,sloped?40:16);
  mesh.rotateX(-PI/2);const pos=mesh.attributes.position;
  for(let k=0;k<pos.count;k++)pos.setY(k,grade(cx+pos.getX(k),cz+pos.getZ(k)));
  const tint=new Float32Array(pos.count*3);
  for(let k=0;k<pos.count;k++){
   const x=cx+pos.getX(k),z=cz+pos.getZ(k),moss=.5+.24*sin(.17*x+.11*z)+.26*cos(.32*z-.08*x);
   const v=.69+.21*sin(.61*x)*cos(.48*z)+.08*cos(.12*x+.2*z);
   tint[k*3]=v*(1.16-.37*moss);tint[k*3+1]=v*(.83+.24*moss);tint[k*3+2]=v*.77
  }
  mesh.setAttribute('color',new T.BufferAttribute(tint,3));mat.earth.vertexColors=true;
  mesh.computeVertexNormals();add(g,mesh,mat.earth,cx,0,cz).receiveShadow=true;
  if(abs(cx)<100&&abs(cz)<100)continue;
  for(let n=0;n<310;n++){
   const x=cx+rr(-50,50),z=cz+rr(-50,50);
   if(dist(x,z,168,-104)<10||dist(x,z,-7,-104)<7||abs(x-1)<6||abs(z)<4||abs(x+241)<54&&abs(z+243)<54||abs(x+232)<54&&abs(z-235)<54||
     abs(x-235)<24&&abs(abs(z)-233)<23||abs(z+235)<3&&abs(x)<242||abs(z-231)<3&&abs(x)<240)continue;
   if(n<48)tree(x,z,rr(6.7,17));
   else if(n%7===0)batch('rock','wall',0x716951,x,.1,z,.7,.43,.69,0,rr(0,3),0,false);
   else grass(x,z,rr(.34,1.27),n%5===0)
  }
 }
 for(let j=0;j<4;j++){
  const cx=wild[j][0],cz=wild[j][1];
  for(let i=0;i<580;i++){
   const a=rr(0,TAU),r=rr(6,56),x=cx+r*sin(a),z=cz+r*cos(a),y=grade(x,z);
   if(j===0&&abs(x+250)<4&&abs(z+246)<4||j===1&&abs(x-235)<10&&abs(z+235)<7)continue;
   if(i<110&&r>(j===0||j===3?19:24)){
    const h=rr(8,21);
    for(let n=0;n<2;n++)batch('plane','tree',0x907f6f,x,y+.48*h,z,.69*h,h,1,0,n*1.57+a,0,false)
   }else{
    const h=rr(.28,1.48);
    for(let n=0;n<2;n++)batch('plane',i%3?'grass':'bush',0x948869,x,y+.39*h,z,1.54*h,h,1,0,n*1.57+a,0,false)
   }
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<10;j++){
   const z=s*(105+j*20);
   box(1,.001,z,8.5,.034,20,0xffffff,'asphalt',0,0,0,false);
   for(let i=-8;i<=8;i+=4)box(1,.022,z+i,.105,.006,2.1,0xaaa18a,'flat',0,0,0,false)
  }
  poleLine(-5,s===1?288:-112,11);
  for(let j=0;j<(s===-1?9:10);j++)box(s*(14+20*j),.004,s===-1?-243:231,20,.022,4.2,0xa7a392,'wall',0,0,0,false);
  for(let j=0;j<(s===-1?9:10);j++)box(s*(14+20*j),.004,s===1?-235:235,20,.022,4.2,0x938872,'wall',0,0,0,false)
 }
 // Assign unique non-batched fixtures in each district to its sector.
 for(let i=0;i<4;i++){
  const a=wild[i];zone=tiles[sectorIndex(a[0],a[1])].g;
  if(!i)meteo();else if(i===1)mill();else if(i===2)fuelYard();else wreck()
 }
 zone=zones[0];seed=state
}
function streamCells(x,z,lab){
 const r=MIN(cam.far,1.78/scene.fog.density);
 for(let i=0;i<36;i++){
  const t=tiles[i],dx=MAX(0,abs(t.cx-x)-50),dz=MAX(0,abs(t.cz-z)-50);
  t.g.visible=!lab&&dx*dx+dz*dz<=r*r
 }
}
// Sort once and store the end of each run, so a hidden sector costs one branch.
function cellRuns(values){
 for(let i=0;i<values.length;i++){
  const v=values[i],m=v[0].elements;
  v[2]=sectorIndex(m[12],m[14])
 }
 values.sort((a,b)=>a[2]-b[2]);
 const runs=new Int32Array(values.length*2);
 for(let i=0;i<values.length;){
  const first=i,id=values[i][2];
  while(i<values.length&&values[i][2]===id)i++;
  runs[first*2]=id+1;runs[first*2+1]=i
 }
 return runs
}
function meteo(){
 const x=-241,z=-243;
 for(const i of [-1,1])for(const j of [-1,1]){
  const X=x+1.6*i,Z=z+1.6*j;
  pole(X,17,Z,.126,16,0x915c35,'rust');barrier(X,Z,.32,.32,25);
  for(let n=0;n<5;n++){
   beam(X,9+n*3,Z,X-3.2*i,12+n*3,Z,.062,0xa37758,'rust');
   beam(X,9+n*3,Z,X,12+n*3,Z-3.2*j,.054,0x976444,'rust')
  }
 }
 for(let n=0;n<48;n++)box(x,9.3+n*.412,z+1.61,.91,.047,.069,0x98876e,'rust');
 box(x,24.5,z,4.1,.21,4.1,0x786355,'rust');pole(x,26,z,.08,4,0xa39980,'rust');
 for(let j=0;j<4;j++){
  const h=13+j*3;
  box(x,h,z,3.54,.12,3.53,0x765540,'rust');
  for(let s of [-1,1])for(let n of [-1,1])box(x+1.6*s,h,z+1.6*n,.35,.47,.35,0x674537,'rust')
 }
 for(let s of [-1,1]){
  beam(x+s*1.5,20,z,x+12*s,9,z+8,.036,0x3f4339);
  pole(x+1.2*s,25.39,z,.053,1.66,0x595648,'rust');
  for(let n=0;n<4;n++)box(x+1.2*s,25.7+n*.18,z,.12,.064,1.16-n*.19,0xa9a594)
 }
 warningLamps.push(bulb(x,28.27,z,2.4,0xff5831));
 weatherVane=G();zone.add(weatherVane);weatherVane.position.set(x,27.7,z);
 block(weatherVane,mat.rust,0,0,0,4,.09,.11);
 block(weatherVane,mat.rust,-1.7,.32,0,1.1,.77,.1);
 for(let i of [-1,1])block(weatherVane,mat.rust,1.58,i*.23,0,1.04,.084,.093,0,0,-i*.48);
 combine(weatherVane);
 for(const i of [-1,1])wall(-250+i*3.5,-246,.36,7,12.4,0x968d73);
 wall(-250,-249.5,7,.35,12.4);
 box(-250,12.55,-246,7.8,.29,7.7,0x685340,'rust');
 box(-250,10.06,-248,3.8,.13,1.05,0x84654b,'rust');
 prop('radio',-250,10.15,-248,1.3,0,'x');
 sign(-250,11.86,-242.42,5,.72,'МЕТЕО  •  148.60');cacheBox(4,-248,-246,9,'Тайник радиста')
}
function mill(){
 shelter(235,-235,19,13,5.6);wall(235,-241,19,.4,5.6,0x978565,'rust');
 sign(235,4.85,-228.19,7,1,'ЛЕСНИЧЕСТВО');
 for(let s of [-1,1]){
  const x=235+11*s;
  for(let h=0;h<4;h++)for(let n=0;n<6-h;n++){
   const X=x+.61*(n-2.5+h*.5);
   pole(X,.34+h*.54,-224,.305,8.5,0x574732,'flat',PI/2);
   pole(X,.34+h*.54,-219.72,.252,.04,0xb99867,'flat',PI/2)
  }
  barrier(x,-224,3.8,8.52,2.28)
 }
 box(235,1,-237,7,.33,1.6,0x655240,'rust');barrier(235,-237,7,1.6,1.3);
 pole(235,1.17,-237,1.06,.08,0x89887b,'rust',PI/2);
 for(let i=0;i<20;i++)box(235+cos(i*PI/10),1.17+sin(i*PI/10),-237,.23,.22,.076,0xb8ab96,'rust',0,0,i*PI/10);
 cacheBox(5,242,-238,0,'Рюкзак лесника')
}
function fuelYard(){
 for(let j=0;j<3;j++){
  const X=224+j*10;
  pole(X,3.76,226,3.9,7.5,0x95644c,'rust');barrier(X,226,7.68,7.68,7.6);
  for(let h of [.31,2,4,6,7.44])pole(X,h,226,3.97,.145,0x645746,'rust');
  for(let n=0;n<12;n++)pole(X+3.68*cos(n*PI/6),7.95,226+3.68*sin(n*PI/6),.046,1,0x55422e,'rust');
  for(let n=0;n<16;n++){
   const a=n*PI/8;
   for(let h of [1.78,4.18,6.21])box(X+3.89*sin(a),h,226+3.89*cos(a),.12,.12,.17,0xb19778,'rust',a);
  }
  for(let n=0;n<19;n++)box(X,.3+n*.41,230,.93,.055,.14,0x765844,'rust');
  for(let s of [-1,1])pole(X+s*.45,4.1,230,.05,8.2,0xa9825e,'rust');
  sign(X,5.13,230.02,2.35,1.25,'Т–0'+(j+1),'#ded5b2','#603d29');
  warningLamps.push(bulb(X,8.56,226,2.2,0xe97837));
  batch('ring','rust',0x9d6c42,X,8.41,226,3.7,3.7,3.7,PI/2);
  pole(X,.84,232,.31,5.2,0x724536,'rust',PI/2)
 }
 box(235,4.12,236,30,.27,2.57,0x776451,'rust');
 for(let i=220;i<=250;i+=5){
  pole(i,2,236,.15,4,0x965833,'rust');barrier(i,236,.4,.4,4);
  pole(i,4.7,237,.05,1,0x935830,'rust')
 }
 box(235,5.14,237,.1,.09,30,0x91754c,'rust',PI/2);
 sign(235,3.67,237.4,5.74,1.21,'ГСМ   •   ОГНЕОПАСНО');
 fence(217,215,11);concreteCover(226,241);concreteCover(245,239);
 cacheBox(6,250,231,0,'Сейф начальника склада')
}
function wreck(){
 const x=-232,z=235;
 batch('ball','rust',0x716b4a,x,-2.16,z,2.38,1.94,5.44,.07,.07,-.32);
 batch('ball','flat',0x303d38,x,-1.89,z+3.49,2.01,1.58,2.53,0,0,-.28);
 for(let j=-1;j<2;j++)box(x+.99*j,-1.82,z+(j?5.76:6.04),.125,2.49,.18,0x807961,'rust',0,-.45,j*.28);
 for(let i of [-1,1]){
  box(x+.88*i,-1.65,z+5.69,1.47,1.07,.23,0x1e2523,'flat',i*.43,-.14,-.12);
  for(let s of [-1,1])box(x+.82*i,-1.65+s*.61,z+5.7,1.79,.15,.25,0x827659,'rust',i*.43,-.14,-.12);
  beam(x+.17*i,-2,z+6.08,x+1.2*i,-1.46,z+5.74,.043,0x171d1c);
  pole(x+1.3*i,-2.61,z+5.41,.236,.34,0x82715e,'rust',PI/2);
  pole(x+1.3*i,-2.61,z+5.61,.189,.04,0xc3b492,'flat',PI/2);
  box(x+2.18*i,-2,z,.2,2.6,3.9,0x4c4a37,'rust',0,0,-.2);
  box(x+2.3*i,-1.72,z,.07,1.05,2.77,0x242f2d);
  beam(x+i,-2.53,z,x+3.36*i,-3.65,z+1,.148,0x453e2c,'rust');
  pole(x+3.21*i,-3.53,z+.94,.55,.44,0x211e1a,'flat',0,PI/2)
 }
 for(let i=0;i<8;i++)pole(x+.52+i*.32,-2.4+i*.09,z-4.9-i*.93,1.06-i*.1,1.27,0x676044,'rust',PI/2);
 box(x+3,-.56,z-11,.33,3.8,1.53,0x817455,'rust',0,-.46,.12);
 pole(x+3.46,-.08,z-11,.18,1.36,0x413b32,'rust',0,PI/2);
 for(let i=0;i<3;i++)box(x+4,-.08,z-11,.109,.21,3.71,0x857654,'rust',0,i*PI/3,0);
 pole(x,.12,z,.31,2.32,0x605948,'rust',0,-.25);
 for(let i=0;i<3;i++)box(x+.5,1.14,z,.51,.107,i===2?9:16,0x494536,'rust',i*PI/3,.07+.08*i,.16);
 beam(x+.74,.98,z,x+7,-1.3,z+2,.16,0x524535,'rust');
 beam(x+7,-1.3,z+2,x+10,-3.95,z+4,.13,0x4c4438,'rust');
 for(let s of [-1,1]){
  pole(x+s*.87,-.39,z-1.11,.63,3.72,0x5d5547,'rust',PI/2);
  pole(x+s*.87,-.39,z+.77,.52,.11,0x211c18,'flat',PI/2);
  for(let i=0;i<8;i++){
   box(x+2.42*s,-2.36,z-1.31+i*.39,.094,.084,.085,0xc0ad8e,'rust');
   box(x+s*.87,-.26,z-.27-i*.19,1.27,.094,.074,0x39362f,'rust')
  }
  for(let i=-1;i<=1;i++)box(x+2.42*s,-1.7,z+.84*i,.1,1.14,.095,0x77734d,'rust');
  beam(x+2.2*s,-2.6,z+3.2,x+1.06*s,-.39,z+3.44,.102,0x6a6950,'rust')
 }
 pole(x,-.08,z,.8,.42,0x735441,'rust');
 for(let i=0;i<6;i++)pole(x+cos(i*PI/3)*.51,.35,z+sin(i*PI/3)*.51,.077,.91,0x3e3930,'rust');
 barrier(x,z,4.71,10.5,.2);
 for(let j=0;j<28;j++)box(x+rr(-12,12),-3.87,z+rr(-12,12),rr(.22,1.44),.17,.54,0x826550,'rust',rr(0,3),.15,.3);
 box(-236,-3.62,238,.79,.64,.59,0xcf5624,'rust');marker(-236,238,'blackbox','Чёрный ящик',2.2)
}
const compassNames=['С','СВ','В','ЮВ','Ю','ЮЗ','З','СЗ'],navInk=['#ffbd59','#91e4df','#efadf8','#fb8563','#e6ed96'];
// Contract IDs remain stable across saves. The main quest occupies a separate channel.
const listings=[
 {x:235,z:-231,name:'Стая у лесопилки',work:'Уничтожить четырёх слепых псов',pay:820},
 {x:235,z:233,name:'Засада на складе ГСМ',work:'Устранить четырёх мародёров',pay:1280},
 {x:-72.86,z:-2.46,name:'Каменный цветок',work:'Найти образец детектором у Электры на насосной',pay:1050},
 {x:-241,z:-243,name:'Сводка с метеовышки',work:'Стойте с детектором 8 с под мачтой',pay:750},
 {x:-235,z:237,name:'Замер в низине',work:'Стойте с детектором 8 с у кабины',pay:980},
 {x:242,z:-238,name:'Рюкзак лесника',work:'Забрать рюкзак в ангаре и вернуть на хутор',pay:740},
 {x:-236,z:238,name:'Чёрный ящик',work:'Забрать самописец у вертолёта и вернуть на хутор',pay:1250}
];
const callsigns=listings.map(a=>'148.60 МГц • '+a.name+' • Вызов в КПК'),measureText=Array.from({length:9},(_,i)=>'ЗАМЕР  '+i+' / 8 с • Не двигайтесь');
let scanning=-1,burstDelay=0,raidGroup,raidMen=[],crates=[],chute,crateMarks=[];
function tasked(id){return p.jobs.indexOf(id)>=0}
function quota(id){let n=0;for(let i=29+id*4;i<33+id*4;i++)if(killed(i))n++;return n}
function achieved(id){return !!(p.proof&(1<<id))||id<2&&quota(id)===4}
function navPoint(i){
 if(!i)return goal;
 if(p.zone)return null;
 if(i>=3){const evt=i===3?p.raid:p.drop;return evt.active?evt:null}
 if(i>p.jobs.length)return null;
 const id=p.jobs[i-1];
 if(achieved(id))return stationPos;
 if(id<2){
  let near=null,d=Infinity;
  for(let k=29+id*4;k<33+id*4;k++){
   const e=enemies[k];if(!e||!e.hp)continue;
   const r=dist(e.x,e.z,p.x,p.z);if(r<d){d=r;near=e}
  }
  if(near)return near
 }
 return listings[id]
}
function board(local){
 let s='<h3>Контракты • '+p.jobs.length+' / 2</h3>';
 for(let n=0;n<7;n++){
  const i=local?n:n<p.jobs.length?p.jobs[n]:n===p.jobs.length?p.invite:-1;
  if(i<0||p.closed&(1<<i))continue;
  const a=listings[i],active=tasked(i),done=achieved(i);
  s+='<div class="order"><strong style="color:'+(active?navInk[1+p.jobs.indexOf(i)]:'#e3c180')+'">◆ '+sectorName(a.x,a.z)+' · '+a.name+' · '+a.pay+' ₽</strong><p>'+
   (done?'Доложить торговцу на хуторе':a.work+(i<2?' • '+quota(i)+' / 4':''))+'</p>';
  if(active)s+=done?(local?htmlBtn('Сдать заказ','cashJob'+i,'+'+a.pay+' ₽'):'Награда на стоянке'):htmlBtn('Отказаться','skipJob'+i);
  else if(p.jobs.length<2)s+=htmlBtn(i===p.invite?'Ответить на вызов':'Принять заказ','takeJob'+i);
  s+='</div>'
 }
 if(!local){
  if(!p.jobs.length&&p.invite<0)s+='<p>Доска у торговца на хуторе. Слушайте 148.60 МГц.</p>';
  if(p.raid.active)s+='<p style="color:'+navInk[3]+'">◆ '+sectorName(p.raid.x,p.raid.z)+' • '+(p.raid.t?'Перестрелка':'Трофеи после боя')+'</p>';
  if(p.drop.active)s+='<p style="color:'+navInk[4]+'">◆ '+sectorName(p.drop.x,p.drop.z)+' • Аварийный контейнер</p>'
 }
 return s
}
function changeJob(cmd,i){
 const idx=p.jobs.indexOf(i),local=panel==='dealer';if(!listings[i]||mode!=='play')return;
 if(cmd==='takeJob'&&idx<0&&p.jobs.length<2&&!(p.closed&(1<<i))&&(local||p.invite===i)){
  if(i===2&&(p.gone&(1<<15)))return txt('msg','Образец появится после следующего Выброса');
  p.jobs.push(i);if(p.invite===i)p.invite=-1
 }else if(cmd==='skipJob'&&idx>=0&&!achieved(i)){p.jobs.splice(idx,1);p.measure=0}
 else if(cmd==='cashJob'&&idx>=0&&local&&achieved(i)){
  p.cash+=listings[i].pay;p.closed|=1<<i;p.jobs.splice(idx,1);p.proof&=~(1<<i);play('pick')
 }
 save();renderPanel()
}
function proof(i){
 if(!(p.proof&(1<<i))){p.proof|=1<<i;notify('Задание выполнено • к торговцу на хутор',4);play('pick');save()}
}
function radioJobs(dt){
 let scanId=-1;
 for(let j=0;j<p.jobs.length;j++){
  const i=p.jobs[j],a=listings[i];
  if(i<2&&quota(i)===4)proof(i);
  if(!p.zone&&(i===3||i===4)&&!achieved(i)&&dist(a.x,a.z,p.x,p.z)<4)scanId=i
 }
 if(scanId!==scanning||walking>.05||jumpY||!scannerOn||scanId<0)p.measure=0;
 scanning=scanId;
 if(scanning>=0&&walking<=.05&&!jumpY&&scannerOn){
  p.measure+=dt;if(p.measure>=8){proof(scanning);scanning=-1;p.measure=0}
 }
 if(!p.zone&&!wave&&spT<=0&&p.jobs.length<2&&(p.callIn-=dt)<=0){
  p.callIn=rr(64,129);
  let i=Math.floor(rnd()*7);
  for(let j=0;j<7;j++,i=(i+1)%7)if(!tasked(i)&&!(p.closed&(1<<i))&&(i!==2||!(p.gone&(1<<15)))){
   p.invite=i;play('ui',.55,.76);speechText=callsigns[i];spT=6;save();break
  }
 }
}
function makeEvents(){
 zone=zones[0];zi=0;
 raidGroup=G();zones[0].add(raidGroup);raidGroup.visible=false;raidGroup.updateMatrixWorld=visibleMatrices;
 for(let i=0;i<4;i++){
  const man=fallback(i<2?2:0);raidGroup.add(man);raidMen.push(man);
  if(i<2){block(man,mat.metal,.16,1.31,.45,.095,.16,.9);block(man,mat.black,.16,1.19,.46,.075,.29,.12)}
  man.rotation.y=i<2?PI/2:-PI/2
 }
 for(let i=0;i<2;i++){
  const crate=G();zones[0].add(crate);crate.visible=false;crates.push(crate);
  block(crate,i?mat.rust:mat.sleeve,0,.4,0,1.32,.8,.93);
  for(let s of [-1,1])block(crate,mat.metal,s*.45,.4,0,.088,.85,.96);
  if(i){block(crate,mat.light,0,.86,0,.12,.02,.57);block(crate,mat.light,0,.86,0,.54,.02,.12)}
  combine(crate);crateMarks.push(marker(0,0,'eventLoot',i?'Забрать аварийный запас':'Забрать трофеи',2.55));crateMarks[i].i=i
 }
 chute=G();crates[1].add(chute);
 const silk=add(chute,geo.ball,mat.sleeve,0,5.7,0);silk.scale.set(3.75,1.28,3.75);
 for(let i=0;i<8;i++){
  const cord=G();chute.add(cord);cord.rotation.y=i*PI/4;
  block(cord,mat.glove,1.85,3.04,0,.025,5.88,.025,0,0,-.52)
 }
 combine(chute);placeEvents()
}
function placeEvents(){
 for(let i=0;i<2;i++){
  const evt=i?p.drop:p.raid,mark=crateMarks[i];
  mark.x=evt.x;mark.z=evt.z;crates[i].position.set(evt.x,i?grade(evt.x,evt.z)+evt.t*2:0,evt.z);
  crates[i].visible=!!(evt.active&&(i||evt.t===0));if(i)chute.visible=evt.t>0
 }
 raidGroup.position.set(p.raid.x,0,p.raid.z);raidGroup.visible=!!(p.raid.active&&p.raid.t)
}
function dispatch(evt,air){
 for(let j=0;j<48;j++){
  const r=air?rr(15,35):rr(43,69),a=rr(0,TAU),x=p.x+r*sin(a),z=p.z+r*cos(a);
  if(!inValley(x,z,air?3:8)||!air&&abs(grade(x,z))>.001||solid(x,z,air?2:7))continue;
  evt.x=x;evt.z=z;evt.active=true;evt.t=air?10:12;
  if(air)p.sent=p.waves;else p.nextFight=rr(95,154);
  placeEvents();save();notify(air?'148.60 • Сброс аварийного контейнера':'148.60 • Стрельба в секторе, отмечаю на карте',5);return true
 }
 return false
}
function worldEvents(dt){
 radioJobs(dt);if(p.zone)return;
 const r=p.raid,d=p.drop;
 if(!r.active&&!wave&&(p.nextFight-=dt)<=0){p.nextFight=6;dispatch(r,false)}
 if(!d.active&&p.clock>=387&&p.clock<422&&p.sent!==p.waves&&(p.retry-=dt)<=0){p.retry=1;dispatch(d,true)}
 if(d.t>0){d.t=MAX(0,d.t-dt);crates[1].position.y=grade(d.x,d.z)+d.t*2;chute.rotation.y+=dt*.4;if(!d.t){placeEvents();save()}}
 if(r.t>0){
  r.t=MAX(0,r.t-dt);burstDelay-=dt;
  for(let j=0;j<4;j++){
   const a=raidMen[j],dog=j>=2;
   a.position.set(dog?-4+.84*r.t:-6,j===2&&r.t<5?0:abs(sin(worldTime*(dog?10:4)))*.1,j%2?1.65:-1.65);
   a.rotation.z=(r.t<1||j===2&&r.t<5)?1.46:sin(worldTime*9+j)*.11
  }
  if(burstDelay<=0&&r.t>1){
   const h=rnd()>.5?1.65:-1.65;burstDelay=rr(.14,.72);
   play(enemySound[1],clamp(12/MAX(1,dist(p.x,p.z,r.x,r.z)),.09,.6),.84);
   tracer(r.x-5.3,1.31,r.z+h,r.x-4+.84*r.t,.54,r.z+h);spark(r.x-5,1.31,r.z+h,0xffac44,2)
  }
  if(!r.t){placeEvents();notify('Огонь стих • на месте боя остались трофеи',4);save()}
 }
}

function drawBearing(){
 const c=northHUD;c.clearRect(0,0,520,74);c.textAlign='center';c.font='bold 24px monospace';
 c.fillStyle='#efe4c5';
 for(let i=0;i<32;i++){
  const x=260+turn(i*PI/16-p.yaw)*152;if(x<0||x>520)continue;
  if(i%4===0)c.fillText(compassNames[i>>2],x,26);
  c.fillRect(x,32,2,i%4===0?13:6)
 }
 c.fillRect(258,1,4,10);
 for(let i=4;i>=0;i--){
  const a=navPoint(i);if(!a)continue;
  const dx=turn(Math.atan2(a.x-p.x,p.z-a.z)-p.yaw)*152,x=260+clamp(dx,-244+22*i,244-22*i);
  c.fillStyle=navInk[i];c.fillText(dx< -244+22*i?'◀':dx>244-22*i?'▶':'◆',x,62+(i%2)*9)
 }
}
const siteNames='<div class="siteIndex">'+district.map(a=>'<span>'+sectorName(a[0],a[1])+' · '+a[2]+'</span>').join('')+'</div>';
function fieldMap(){
 const el=$('map'),narrow=innerHeight>innerWidth;
 el.className='surface';el.width=narrow?480:1000;
 const c=el.getContext('2d'),s=.68;if(narrow)c.translate(-260,0);
 objective();c.fillStyle='#141b16';c.fillRect(0,0,1000,455);
 c.save();c.translate(500,233);c.scale(s,s);surfacePlan(c);c.restore();
 c.font='bold 19px monospace';c.textAlign='center';
 for(let i=0;i<=6;i++){
  const x=296+i*68,y=29+i*68;
  c.fillStyle='#495140';c.fillRect(x,29,1,408);c.fillRect(296,y,408,1);
  if(i<6){c.fillStyle='#d5c9ab';c.fillText(fieldNames[i],x+34,22);c.fillText(i+1,282,y+41)}
 }
 c.font='bold 20px sans-serif';
 for(let i=0;i<district.length;i++){
  const a=district[i],x=500+a[0]*s,y=233+a[1]*s,L=i<7?12:726,H=63+i%7*54;
  c.textAlign='left';c.fillStyle=i>=10?'#f4c27c':'#d0c6a9';if(!narrow)c.fillText(sectorName(a[0],a[1])+'  '+a[2],L,H,252);
  c.fillRect(x-3,y-3,6,6);
  if(i>=10){c.textAlign='center';c.fillText(a[2],x+(x<500?24:-24),y+(y<233?24:-11),130)}
 }
 for(let i=0;i<5;i++){
  const a=navPoint(i);if(!a)continue;c.strokeStyle=navInk[i];c.lineWidth=3;
  c.save();c.translate(500+a.x*s,233+a.z*s);c.rotate(PI/4);c.strokeRect(-8-i,-8-i,16+i*2,16+i*2);c.restore()
 }
 c.save();c.translate(500,233);c.scale(s,s);relayPins(c);c.restore();
 c.textAlign='left';c.fillStyle='#a5d595';if(!narrow)c.fillText('Вы • '+sectorName(p.x,p.z)+'    /    100 м',12,433);
 c.save();c.translate(500+p.x*s,233+p.z*s);c.rotate(p.yaw);c.beginPath();c.moveTo(0,-11);c.lineTo(7,7);c.lineTo(0,4);c.lineTo(-7,7);c.fill();c.restore()
}
function killed(i){return !!((i<29?p.dead:p.dead2)&(1<<(i%29)))}
function takenLoot(i){return !!((i<29?p.looted:p.looted2)&(1<<(i%29)))}
function finishOutdoors(){
 const state=seed;seed=3853;
 mat.reeds=foliage(false,true);
 const albedo=canvas(512,512,c=>c.drawImage(mat.rust.map.image,0,0,512,512));
 const rough=canvas(512,512,c=>c.drawImage(mat.rust.roughnessMap.image,0,0,512,512));
 const height=canvas(512,512,c=>{c.fillStyle='#888';c.fillRect(0,0,512,512);paintNoise(c,512,512,28)});
 const layers=[albedo,rough,height].map(im=>im.getContext('2d'));
 for(let i=0;i<78;i++){
  const x=rr(0,512),y=rr(0,512),length=rr(17,223),width=rr(1,11);
  for(let k=0;k<3;k++){
   const c=layers[k],g=c.createLinearGradient(x,y,x,y+length);
   g.addColorStop(0,['#742802be','#fafafaac','#28282886'][k]);g.addColorStop(1,'transparent');
   c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.lineTo(x+width,y);c.lineTo(x+.34*width,y+length);c.fill()
  }
  for(let j=0;j<14;j++){
   const a=x+rr(-12,12),b=y+rr(-5,6),w=rr(.5,6);
   for(let k=0;k<3;k++){
    const c=layers[k];c.fillStyle=['#deb281aa','#eee','#eee'][k];c.fillRect(a,b+1,w,2);
    c.fillStyle=['#321d12bd','#555','#222'][k];c.fillRect(a,b,w,1.7)
   }
  }
 }
 // Irregular pitting and dried mud in the same UV positions on all three maps.
 for(let n=0;n<860;n++){
  const x=rr(0,512),y=512*sqrt(rnd()),w=rr(.7,6.2),h=w*rr(.17,.61);
  for(let k=0;k<3;k++){
   const c=layers[k];c.fillStyle=k===0?'#281c1490':k===1?'#fffffff2':'#38383887';
   c.beginPath();c.ellipse(x,y,w,h,n*.71,0,TAU);c.fill()
  }
 }
 mat.cable=plain(0xffffff);
 mat.cable.onBeforeCompile=shader=>{
  shader.uniforms.k9Wind=windClock;
  shader.vertexShader='uniform float k9Wind;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   vec4 wirePos=instanceMatrix*vec4(transformed,1.);
   float hang=clamp((8.55-wirePos.y)*.8,0.,1.);
   wirePos.x+=hang*(.135*sin(k9Wind*1.6+wirePos.z*.073)+.048*sin(3.1*k9Wind));
   vec4 mvPosition=modelViewMatrix*wirePos;
   gl_Position=projectionMatrix*mvPosition;`)
 };
 for(const t of [mat.rust.map,mat.rust.roughnessMap,mat.rust.normalMap])t?.dispose();
 Object.assign(mat.rust,{map:tex(albedo),roughnessMap:tex(rough,false),normalMap:null,bumpMap:tex(height,false),bumpScale:.018});
 for(const m of [mat.grass,mat.bush,mat.reeds])m.onBeforeCompile=shader=>{
  shader.uniforms.k9Wind=windClock;
  shader.vertexShader='uniform float k9Wind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    float phase=dot(instanceMatrix[3].xz, vec2(.37,.21));
    transformed.x += uv.y*uv.y*(.055*sin(k9Wind*1.84+phase)+.019*sin(k9Wind*3.2+phase*2.));
   #endif`)
 };
 seed=state
}
function clearTree(x,z){
 if(dist(x,z,-7,-104)<7||abs(x-1)<7||abs(x-67)<4&&z>-48&&z<69)return false;
 for(const a of landmarks)if(dist(a[0],a[1],x,z)<12)return false;
 return true
}
function truck(x,z,paint){
 const dark=0x29251f;
 for(const s of [-1,1]){
  box(x+s*.75,.74,z,.16,.29,6.65,dark,'rust');
  for(const d of [-2.3,-1.03,2.16]){
   pole(x+s*1.17,.54,z+d,.54,.39,0x1d1b19,'flat',0,PI/2);
   pole(x+s*1.4,.54,z+d,.29,.12,0x95836b,'rust',0,PI/2)
  }
  box(x+s*1.21,1.62,z-1,.105,1.01,4.35,paint,'rust');
  for(let i=0;i<5;i++)box(x+s*1.28,1.62,z-2.91+i*.95,.083,1.11,.1,0x695441,'rust');
  box(x+s*1.15,2.14,z+1.79,.075,.65,1.2,0x213035);
  box(x+s*1.22,1.77,z+1.66,.08,.063,.33,dark);
  pole(x+s*.86,1.32,z+3.33,.16,.1,0xb7aa86,'flat',PI/2);
  box(x+s*1.09,2.24,z+2.42,.13,.86,.12,paint,'rust')
 }
 box(x,1.06,z-1,2.5,.19,4.46,0x695443,'rust');
 box(x,1.61,z-3.18,2.5,1.05,.1,paint,'rust');
 box(x,1.37,z+2.16,2.37,.99,2.26,paint,'rust');
 box(x,2.18,z+1.79,2.24,.82,1.26,0x19282b);
 box(x,2.19,z+2.46,.08,.93,.12,paint,'rust',0,-.17);
 box(x,2.65,z+1.77,2.47,.16,1.64,paint,'rust');
 box(x,.88,z+3.4,2.65,.24,.27,dark,'rust');
 for(let i=0;i<7;i++)box(x,1.14+i*.089,z+3.31,1.18,.052,.09,dark);
 stain(x,z,4,8)
}
function cacheBox(i,x,z,y,title){
 box(x,y+.28,z,1.22,.54,.78,0x8c8454,'rust');
 for(const s of [-1,1])box(x+.4*s,y+.29,z,.064,.58,.82,0x37362c);
 box(x,y+.4,z+.407,.19,.14,.035,0xd4b463);
 if(!y)barrier(x,z,1.22,.8,.58);
 marker(x,z,'cache',title,2.05).i=i
}
function reservoir(){
 const x=TX,z=TZ;
 for(let s of [-1,1])for(let t of [-1,1]){
  const a=x+s*2,b=z+t*2;
  pole(a,4,b,.145,8,0x857157,'rust');
  beam(a,1,b,x-2*s,7.77,b,.064,0x8b6a4e,'rust');
  beam(a,1,b,a,7.77,z-2*t,.064,0x8b6a4e,'rust');
  pole(x+3*s,8.52,z+3*t,.054,1.1,0x6f5842,'rust')
 }
 barrier(x,z,4.16,4.16,8);
 box(x,7.89,z,6.3,.22,6.3,0x8f7358,'rust');
 pole(x,11.67,z,1.74,4.35,0x998473,'rust');
 pole(x,8.74,z,.57,1.53,0x896745,'rust');
 for(let j=0;j<5;j++)pole(x,9.58+j*1.04,z,1.81,.12,0x56493a,'rust');
 batch('flare','rust',0x907461,x,14.4,z,2.05,1.26,2.05);
 for(const s of [-1,1]){
  pole(x+s*.44,4.52,z+3.21,.059,9.04,0xa48259,'rust');
  for(const h of [8.44,9]){
   box(x+s*3,h,z,.064,.062,6,0xa17d53,'rust');
   box(x+s*1.8,h,z+3,2.4,.062,.064,0xa17d53,'rust')
  }
 }
 for(const h of [8.44,9])box(x,h,z-3,6,.062,.064,0xa17d53,'rust');
 for(let j=1;j<=23;j++)box(x,.35*j,z+3.2,.9,.052,.075,0xb6a27c,'rust');
 marker(x,z+3.56,'ladder','Подняться по лестнице',2.1);
 marker(x,z+2.58,'down','Спуститься с башни',1.72);
 cacheBox(2,x-1.6,z-1.72,DECK,'Медикаменты и запись связиста');
 sign(x,11.8,z+1.76,2.08,.96,'ВБ • 9')
}
function pumping(){
 for(let i=0;i<15;i++){
  const x=rr(-81,-57),z=rr(-19,-4);
  batch('disc','water',0x889588,x,.026+i*.0007,z,rr(3,6),rr(2,5),1,-PI/2,0,0,false);
  for(let j=0;j<8;j++){
   const a=x+rr(-4,4),b=z+rr(-4,4),h=rr(.96,1.65);
   for(let k=0;k<2;k++)batch('plane','reeds',0xd1bb83,a,.48*h,b,h,h,1,0,k*PI/2+a,0,false)
  }
 }
 wall(-67,-16,12,.54,3.8);wall(-73,-13,.48,6,2.48);wall(-61,-12,.55,2,1.37);
 box(-70,3.37,-14,6,.24,4,0x777368,'wall',0,.19,-.1);
 for(let j=0;j<3;j++){
  const x=-68+j*1.95;
  pole(x,1,-9,.35,5,0xb68153,'rust',PI/2);barrier(x,-9,.74,5,1.36);
  pole(x,1.43,-7.2,.11,1.1,0x805034,'rust');
  batch('ring','rust',0xdb5030,x,2,-7.2,.43,.43,.43,PI/2);
  for(let n=0;n<6;n++)beam(x,2,-7.2,x+.43*cos(n*PI/3),2,-7.2+.43*sin(n*PI/3),.038,0xc3532c,'rust');
  for(let n=0;n<4;n++)pole(x,1,-10+n,.42,.12,0x896448,'rust',PI/2)
 }
 sign(-66,2.8,-15.68,5.2,.92,'НАСОСНАЯ № 2')
}
function siding(){
 const x=67,z=52;
 for(let i=-45;i<66;i++)box(x,.067,i,2.74,.14,.24,0x5e4936,'rust',0,0,0,false);
 for(const s of [-1,1]){
  box(x+s*.78,.195,10,.1,.17,111,0x82786a,'rust');
  for(const a of [-4,-2.8,2.8,4])pole(x+s*.82,.59,z+a,.37,.22,0x372d25,'rust',0,PI/2);
  box(x,2.27,z+s*5.33,3,2.82,.14,0x995d40,'rust');
  box(x-1.5,2.28,z+s*3.33,.12,2.75,4.07,0xa76246,'rust');
  box(x-1.61,2.26+s*1.33,z,.14,.11,10.96,0x514031,'rust');
  for(let i=0;i<6;i++)box(x-1.59,2.24,z+s*(1.35+i*.77),.08,2.6,.096,0x644738,'rust')
 }
 box(x,1,z,3.14,.28,10.98,0x503b2e,'rust');box(x,3.75,z,3.4,.26,11.23,0x655346,'rust');
 box(x+1.49,2.3,z,.12,2.78,10.63,0x975938,'rust');
 box(x-1.68,2.3,z+2.43,.13,2.54,2.48,0xb66e40,'rust');
 box(x-1.79,2.24,z+1.51,.09,.46,.085,0x322926);
 barrier(x,z,3.24,10.94,3.86);
 sign(x-1.79,2.73,z-3,2.45,.76,'Т • 724','#d2ccb1','#573b29',-PI/2);
 wall(x,65,3,.54,1.32,0x864833,'rust');
 concreteCover(60,47);concreteCover(62,57);
 shelter(59,54,4,4,2.9);prop('bedroll_packed',58,.05,54,1.42,.1,'x');
 cacheBox(3,66,52,1.15,'Тайник в теплушке')
}
function outerSector(){
 const state=seed;seed=9377;
 for(const z of [-71,79]){
  const len=z<0?48:32;
  box(1,.001,z,8.5,.034,len,0xffffff,'asphalt',0,0,0,false);
  for(let a=z-len/2+2;a<z+len/2;a+=4){
   box(1,.021,a,.12,.006,2.1,0x9e946d,'flat',0,0,0,false);
   for(let s of [-1,1])box(1+s*3.96,.021,a,.09,.006,3.97,0x918865,'flat',0,0,0,false)
  }
 }
 for(let i=0;i<2750;i++){
  const x=rr(-99,99),z=rr(-94,99);
  if(abs(x)<56&&abs(z)<55||!clearTree(x,z))continue;
  if(i%11===0)tree(x,z,rr(6,18));
  else if(i%5===0)batch('rock','wall',0x8d8977,x,.03,z,.41,.19,.46,rr(0,2),0,rr(0,3),false);
  else grass(x,z,rr(.29,1.01),i%13===0)
 }
 fence(-76,38,7);fence(49,62,7);fence(-16,-82,4);
 for(const [x,z,c] of [[-.85,-67,0x95684a],[3,-72,0x797955],[-1,-78,0x985139]]){
  truck(x,z,c);barrier(x,z,2.84,6.89,2.75)
 }
 cacheBox(0,2,-65,0,'Патроны • ПМ и АКС');cacheBox(1,-1,-73,0,'Ящик снабжения');
 reservoir();pumping();siding();seed=state
}

// Перегон. Отдельные дворы связаны дорогой, с севера её пересекает насыпь.
function masonry(){
 const texel=canvas(512,256,(c,w,h)=>{
 c.fillStyle='#938575';c.fillRect(0,0,w,h);
 for(let i=0;i<16;i++)for(let j=-1;j<16;j++){
  const k=rr(.59,1.1);c.fillStyle='rgb('+Math.floor(k*158)+','+Math.floor(k*81)+','+Math.floor(k*51)+')';
  c.fillRect(j*32+(i%2)*16,16*i,31,15)
 }
 paintNoise(c,w,h,62);
 for(let j=0;j<90;j++){c.fillStyle='#30251f39';c.fillRect(rr(0,w),rr(0,h),rr(1,7),rr(6,84))}
 });
 mat.brick=std(0xffe6c6,{map:tex(texel),bumpMap:tex(texel,false),bumpScale:.042,roughness:.89})
}
function villageHouse(x,z,signZ,paint,damaged){
 const face=z+signZ*2.7;
 wall(x,z,7.6,5.4,2.77,paint);box(x,.35,z,7.76,.68,5.52,0xbfb8ab,'brick');
 for(let s of [-1,1]){
  const gable=s*1.52;
  box(x,3.38,z+gable,8.48,.14,3.56,damaged?0x644233:0x505045,'rust',0,.405*s);
  for(let i=-4;i<=4;i++)box(x+i*.9,3.471,z+gable,.04,.034,3.56,0x443832,'flat',0,.405*s,0,false);
  for(let j=0;j<6;j++)box(x+3.76*s,2.85+j*.19,z,.17,.2,5.7-.85*j,0x705038,'rust');
  const wx=x+2.28*s;box(wx,1.62,face+signZ*.04,1.29,1.37,.1,0x91a58a);
  box(wx,1.63,face+signZ*.1,1.09,1.17,.03,0x15201f);
  for(let b of [-1,1])box(wx+b*.18,1.63,face+signZ*.13,.045,1.15,.048,0x859e91);
  box(wx,1.87,face+signZ*.14,1.11,.05,.04,0xa0ad97);
  if(damaged||s>0)for(let j=0;j<2;j++)box(wx,1.4+j*.44,face+signZ*.18,1.62,.166,.08,0x875738,'rust',0,0,j?.16:-.31)
 }
 for(let i=0;i<16;i++)box(x+rr(-3.64,3.64),rr(.76,2.6),face+signZ*.014,rr(.04,.31),rr(.13,.41),.035,0x79735e,'wall',0,0,rr(-.5,.5),false);
 box(x,1.25,face+signZ*.06,1.23,2.48,.12,0x39463d,'rust');
 for(let j=0;j<3;j++)box(x,.34-j*.113,face+signZ*(.27+j*.31),1.7,.22,.38,0x868474,'wall');
 box(x-1.6,4.14,z+.6,.53,1.46,.57,0xffeedd,'brick');box(x-1.6,4.89,z+.6,.64,.12,.68,0x41403c);
 let cx=x+2.7,cz=face+signZ*1.53;
 barrier(cx,cz,1.74,2,.81);box(cx,.43,cz,1.74,.81,2,0x635e48,'wall');
 for(let s of [-1,1])box(cx+s*.418,.87,cz,.804,.12,2.2,0x624f38,'rust',0,.14*signZ);
 for(let j=0;j<2;j++)box(cx,.954,cz+(j-.5)*1.23,1.7,.056,.104,0x342b23,'rust',0,.14*signZ);
}
function settlement(){
 for(const row of [[-10,19,1,0xcac09a,true],[-29,17,1,0xa6aa89,false],[-27,29,1,0xe3d3a9,true],[-23,46,-1,0xb2b399,true],[-9,47,-1,0xe3c68a,false],[11,44,-1,0xacab92,true]])villageHouse(...row);
 for(let z of [25.5,40])for(let i=0;i<27;i++){
  if(i>=11&&i<17)continue;
  box(-25+i*.61,.62,z,.34,rr(1,1.62),.068,0x736144,'rust',0,0,rr(-.15,.15),false)
 }
 for(let x of [-21.9,-12])for(let y of [.44,1])box(x,y,25.56,6.45,.102,.09,0x604935);
 wall(-12.72,31,.99,2.29,.89,0x64513d,'rust');box(-12.65,.96,31,1.26,.15,2.44,0x92815b,'rust');
 prop('rifle',-12.47,1.06,31,.96,.04,'z');box(-12.4,1.115,30.18,.34,.25,.3,0x586354,'rust');
 sign(-12,1.77,31,1.88,.5,'ВЕРСТАК','#e9c477','#373827',PI/2);marker(-12.03,31,'bench','Верстак • оружие',2.4);
 sign(-6.42,2.88,28.94,1.81,.44,'ВЫХОД  →','#efdaaa','#3c493c');
}
function depot(){
 for(let z of [12,38]){
  for(let j=0;j<3;j++)wall(20+8*j,z,8,.49,2.69,0xf4cab7,'brick');
  box(28,2.73,z,24.3,.19,.68,0x6a6b60,'wall')
 }
 fence(40,13.8,7,true);
 for(let z of [16.4,33.6])wall(16,z,.53,8.73,2.98,0xeac4ad,'brick');
 for(let z of [20.9,29.1]){
  wall(16,z,.88,.94,4.5,0xa19986);
  box(17.94,1.66,z,3.92,3.28,.18,0x647466,'rust');
  for(let i=-1;i<2;i++)box(17.94,1.6+1.32*i,z,3.97,.112,.254,0x453526)
 }
 box(16,4.46,25,.86,.46,9.3,0x6f5842,'rust');sign(15.52,4.56,25,5.1,1.2,'АТП  •  06','#eadfbc','#713a2a',-PI/2);
 wall(35.9,25,7.55,20,4.31,0xe5b79e,'brick');box(35.9,4.4,25,8.51,.34,20.5,0x737465,'wall');
 for(let z of [18.1,25,31.9]){
  for(let i of [-1,1])box(32,1.81,z+i*1.45,.19,3.6,2.85,0x585941,'rust');
  box(31.87,3.93,z,.18,.33,5.85,0x2a2922)
 }
 for(let i=0;i<7;i++){let x=22+i%3,z=33+Math.floor(i/3);pole(x,.61,z,.44,1.2,0xb16b3f,'rust');for(let y of [.1,.84,1.19])pole(x,y,z,.462,.035,0x442f22,'rust')}
 barrier(23,34,3,3,1.24);concreteCover(24,22,true);concreteCover(29,29);concreteCover(21,17);
 prop('vehicle_truck',26,.05,17.2,6.1,1.34,'z',0x90725a);barrier(26,17.2,6.1,2.8,2.5);
 for(let z of [21.6,28.4])wall(17,z,.75,.75,.94,0xaaa18d)
}
function railCrossing(){
 for(let side of [-1,1]){
  let x=1+side*35;
  box(x,2.32,-40,56,4.64,6,0x695a41,'earth');barrier(x,-40,56,8,4.64);
  for(let j of [-1,1])box(x,2.21,-40+j*4.28,56,.34,5.38,0x7c7458,'earth',0,j*1.025);
  wall(1+side*6.6,-40,1.22,7.4,5.2,0x978972);
  box(1+side*6.6,5.13,-40,1.89,.38,8.23,0x696653,'wall');
  for(let s of [-1,1]){
   const z=-40+s*1.79;
   box(1+side*3.54,4.81,z,7.12,.51,.28,0x834328,'rust');
   beam(1+side*6.61,4.98,z,1+side*5,7.17,z,.127,0x743c26,'rust');
   box(1+side*3,7.13,z,4.24,.17,.21,0x553321,'rust',0,0,-.077*side);
   for(let j=0;j<3;j++)beam(1+side*(4.95-j*1.47),7.1,z,1+side*(4.26-j*1.47),4.97,z,.084,0x70412a,'rust')
  }
  for(let z of [-40.78,-39.22])box(1+side*30.5,5.17,z,60,.119,.125,0x665643,'rust');
  for(let j=1;j<=65;j++)box(1+side*j*.927,5,-40,.26,.17,3.19,0x493328,'flat',0,0,0,false);
  for(let j=0;j<4;j++)pole(1+side*(8+j*14),7.66,-42,.113,6.8,0x634237,'rust')
 }
 box(1,4.69,-40,13,.21,4.1,0x5b483b,'rust');sign(1,4.76,-38.01,3.75,.65,'ПЕРЕГОН 09','#e6cb99','#33423e');
 for(let j=0;j<4;j++)beam(.4+j*.39,7.06,-38.17,.65+j*.33,5.6+rr(-.46,.46),-38.08,.054,0x55321e,'rust');
 fence(-13,-31,3);fence(8,-33,3);concreteCover(-1,-30);concreteCover(3.2,-37);concreteCover(8,-25);
}
function causeway(){
 for(let i=-45;i<63;i+=9){
  for(let s of [-1,1]){
   box(1+s*4.67,.008,i,.87,.026,8.93,0x858375,'wall',0,0,0,false);
   box(1+s*4.78,.41,i,.19,.82,.16,0xb7b9ac);box(1+s*4.78,.66,i,.20,.14,.18,0x22241d)
  }
  batch('disc','water',0x667065,rr(-1.6,3.5),.03,i+2,rr(.4,1.23),rr(.64,2),1,-PI/2,0,0,false);
  for(let j=0;j<6;j++)box(rr(-2.2,4.3),.028,i+j*.83,rr(.23,1.47),.006,.049,0x332b23,'flat',rr(-.58,.58),0,0,false)
 }
 for(let j=0;j<4;j++)sign(5.78,.88,46-j*24,.48,.41,String(109-j),'#fff2ca','#313936');
 truck(-1.72,-19,0x6e4937);barrier(-1.72,-19,2.75,6.7,2.5);
 for(let j=0;j<30;j++){
  let a=j*2.4,x=30+cos(a)*(5+j%8),z=-1+sin(a)*(4+j%6);
  batch('disc','water',0x66796f,x,.022,z,rr(1.58,4.2),rr(1,2.47),1,-PI/2,0,0,false);
  for(let k=0;k<5;k++)batch('plane','reeds',0x897755,x+rr(-2,2),.64,z+rr(-1,1),.88,1.31,1,0,k,0,false)
 }
 sign(21,2.23,-4,3.73,.79,'НИЗИНА  •  Х-9','#e6d9a8','#35433e');pole(21,1.1,-4,.09,2.21,0x595441)
}

// One open steel drum, emissive vents and a small animated atlas shared by both renderers.
const drumX=-7.28,drumZ=30.37,fireW=144,fireH=256;
let fireCtx,fireFrame=-1,smokeBrush,haloBrush,blaze;
function buildDrum(){
 const x=drumX,z=drumZ;
 barrier(x,z,.83,.83,1.08);
 batch('tube','rust',0xac6745,x,.527,z,.391,.954,.391);
 for(const y of [.077,.333,.748,.998])batch('tube','flat',0x402c21,x,y,z,.409,.044,.409);
 for(const y of [.102,.357,.772])batch('tube','rust',0xbb9072,x,y,z,.403,.012,.403);
 batch('tube','light',0xeb5214,x,1.024,z,.35,.017,.35);
 for(let i=0;i<24;i++){
  const a=i*TAU/24,dx=sin(a),dz=cos(a);
  box(x+.384*dx,1.047,z+.384*dz,.106,.096,.043,0x44332b,'rust',a);
  if(i%2===0)box(x+.39*dx,.892,z+.39*dz,.036,.091,.012,0xff8222,'light',a);
  if(i%3===0)box(x+.16*dx,1.067+.023*(i%4),z+.16*dz,.122,.092,.388,0x39211a,'rust',a+.55,.18,.2)
 }
 for(let i=0;i<28;i++)rnd(); // Preserve the original sector's random sequence.
 const brush=(color)=>canvas(64,64,c=>{
  const g=c.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,64,64)
 });
 haloBrush=brush('#ff691a');smokeBrush=brush('#4b433b');
 const surface=canvas(fireW,fireH,c=>{
  fireCtx=c;blaze=c.createLinearGradient(0,234,0,116);
  blaze.addColorStop(0,'#fffaaf');blaze.addColorStop(.24,'#ffb32a');blaze.addColorStop(.63,'#ff5909');blaze.addColorStop(1,'#e3260000')
 });
 const map=tex(surface);map.generateMipmaps=false;map.minFilter=T.LinearFilter;
 flame=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
 flame.scale.set(1.44,2.56,1);flame.position.set(x,2.105,z);zone.add(flame);
 animateDrum(0)
}
function animateDrum(t){
 const pulse=.55*sin(11*t)+.26*sin(23*t+1)+.19*sin(6*t);
 lamp.intensity=8.6+1.85*pulse;
 lamp.position.set(drumX-.18+.078*sin(7*t),1.53+.103*pulse,drumZ+.52+.055*cos(11*t));
 flame.visible=dist(cam.position.x,cam.position.z,drumX,drumZ)<38;
 const frame=Math.floor(30*t);
 if(!flame.visible||frame===fireFrame)return;
 fireFrame=frame;
 const c=fireCtx;c.clearRect(0,0,fireW,fireH);
 for(let i=0;i<10;i++){
  const age=(t*.56+i*.1)%1,r=19+age*38;
  c.globalAlpha=.31*(1-age);
  c.drawImage(smokeBrush,72+age*(25+13*sin(i*31+t*2))-r,176-age*161-r,r*2,r*2)
 }
 c.globalAlpha=.58+.09*pulse;c.drawImage(haloBrush,0,92,144,168);
 c.globalCompositeOperation='lighter';
 for(let i=0;i<11;i++){
  const phase=i*2.39+t*(5+i%4),offset=(i-5)*5.5,x=72+offset+3*sin(phase),r=8+3*cos(phase);
  const height=(90-abs(offset)*1.65)*(1+.23*sin(phase)+.12*sin(2*phase)),y=231-height;
  const tip=x+12*sin(phase*.7)+7*sin(t*3),bend=14*cos(phase);
  c.globalAlpha=.58+.18*sin(phase);c.fillStyle=blaze;
  c.beginPath();c.moveTo(x-r,231);
  c.bezierCurveTo(x-r*1.6,210,x+r+bend,y+height*.56,tip,y);
  c.bezierCurveTo(tip+5,y+height*.46,x+2*r+bend,202,x+r,231);
  c.closePath();c.fill()
 }
 c.fillStyle='#ffae3d';
 for(let i=0;i<24;i++){
  const a=(t*(.64+.11*(i%6))+i*.619)%1;
  c.globalAlpha=1-a;
  c.fillRect(67+22*sin(i*7)+a*(18+18*sin(i+t*5)),222-a*(113+i%7*11),1.65-a,4-2*a)
 }
 c.globalAlpha=1;c.globalCompositeOperation='source-over';flame.material.map.needsUpdate=true
}
function surfaceWorld(){
 zi=0;zone=zones[0];

 box(1,.001,8,8.5,.034,110,0xffffff,'asphalt',0,0,0,false);
 for(let i=-42;i<63;i+=4){if(rnd()>.25)box(1,.021,i,.12,.006,2.1,0x9e946d,'flat',0,0,0,false);for(let j of [-1,1])box(1+j*3.96,.021,i,.09,.006,3.97,0x918865,'flat',0,0,0,false)}
 for(let i=0;i<370;i++){let x=rr(-56,56),z=rr(-64,62);if(abs(x-1)<4.4)continue;let w=rr(.09,.45);batch('rock','wall',0x797764,x,.04,z,w,w*.57,w*.9,rr(0,3),0,rr(0,3),false)}
 for(let i=0;i<960;i++){let x=rr(-60,60),z=rr(-65,58);if(abs(x-1)<4.5||dist(x,z,-8,32)<9||dist(x,z,31,-12)<12)continue;grass(x,z,rr(.22,.85))}
 for(let i=0;i<175;i++){let x=rr(-58,58),z=rr(-63,58);if(dist(x,z,6.8,28)<4||abs(x-1)<7||dist(x,z,-8,32)<9)continue;grass(x,z,rr(.55,1.42),true)}
 for(let i=0;i<175;i++){let a=rr(0,TAU),r=rr(58,98);let x=cos(a)*r,z=sin(a)*r,h=rr(9,24);if(clearTree(x,z))tree(x,z,h)}
 for(let i=0;i<90;i++){let x=rr(-52,50),z=rr(-53,51);if(abs(x-1)<14||z>10&&x>-32&&x<43||dist(x,z,-9,32)<12||dist(x,z,31,-12)<15)continue;tree(x,z,rr(5,14))}
 for(let i=0;i<35;i++)tree(rr(-42,-23),rr(-11,15),rr(6,16));
 for(let j=0;j<13;j++){let x=rr(-40,-20),z=rr(-8,16);batch('disc','water',0x818e78,x,.027,z,rr(1.9,5.1),rr(1.8,4.1),1,-PI/2,0,0,false);for(let k=0;k<8;k++)grass(x+rr(-3,3),z+rr(-2,2),1.2)}
 poleLine(-4.65,88,12);
 for(let i=0;i<9;i++){
 let x=rr(27,72),z=rr(-80,-56),h=rr(6,17);box(x,h/2,z,12,h,12,0x6d6856,'wall');barrier(x,z,12,12,h);
 if(i%3===0){pole(x,14,z,1.5,28,0x795141,'rust');for(let k=0;k<3;k++)pole(x,22+k*2,z,1.51,.92,0xb8a890)}
 }
 masonry();causeway();settlement();depot();
 shelter(-9,33,10,9,3.65);wall(-13.78,33,.32,8.9,3.55);wall(-9,37.28,9.8,.28,3.55);wall(-11.98,28.76,3.5,.29,3.42);
 box(-9,.02,33,10,.06,9,0x908778,'wall');sign(-9.45,3.01,28.55,4.8,.71,'СТОЯНКА  •  09','#d7cea6','#524d38',PI);sign(-9.45,3.01,28.92,4.8,.71,'СТОЯНКА  •  09');
 wall(-9,30.05,1.65,.86,.98,0x66573c,'rust');box(-9,1.43,30,1.04,.84,.69,0x30352b);box(-9,1.43,30.34,.99,.73,.11,0x171b11);for(let l=0;l<4;l++)box(-9.37+.24*l,1.08,30.405,.14,.037,.021,0x7d8060);pole(-9.45,2,30,.015,.64,0x242b23);box(-9,1.43,30.36,.88,.61,.05,0x91c189,'light');
 sign(-9,1.47,30.409,.79,.43,'ТОРГ','#c3f6b6','#1b4335');bulb(-9,2.33,30.04,1.9,0xffb258);
 marker(-9,30.32,'dealer','Терминал торговца',3.65);
 prop('chest',-12.4,.06,34,1.44,PI/2,'x',0xa59c79);barrier(-12.4,34,.86,1.6,.76);marker(-12.4,34,'stash','Личный ящик');
 prop('lever_double',-8.42,1.01,30.09,.34,0,'x');
 prop('shotgun',-12.31,.86,34,.97,1.49,'z',0x564f44);prop('pistol',-5.8,.85,35.88,.41,.26,'z',0x5c5443);
 prop('bedroll_packed',-12,.05,36,1.15,.88,'x');
 wall(-6.3,36,1.85,.89,.82,0x825c40,'rust');
 if(prefabs.radio)prop('radio',-6.28,.825,35.9,1.04,PI,'x',0x8e865e);else box(-6.28,1.12,35.9,.98,.58,.55,0x282b21);pole(-6.68,1.84,35.86,.014,.96,0x161b18);sign(-6.3,1.12,35.61,.91,.35,'148.60','#ffd078','#483625',PI);marker(-6.3,36,'radio','Радиоприёмник');
 buildDrum();
 prop('vehicle_pickup',-1,.05,24,5.1,-.28,'z',0x8e886f);barrier(-1,24,2.5,5,1.73);
 prop('water_tower',-18,0,24,13.4,0,'y',0xb2a58d);prop('pallet_broken',-3.1,.07,32,1.75,.4,'x');
 // Checkpoint
 fence(-22,5,7);fence(14.2,5,5);fence(12.45,-4,3,true);fence(-16,7,3,true);guardTower(10.1,.5);
 shelter(8,7.9,7.6,5.5,3.52);wall(9,5.46,6.2,.25,3.32);sign(8.13,2.1,5.63,2.35,.76,'ПРОПУСК','#302116','#ba9958');box(10.27,1.28,5.69,1.65,2.56,.16,0x514f3f,'rust');for(let u=0;u<7;u++)box(9.6+u*.205,1.3,5.83,.051,2.57,.1,0x473d2e);wall(11.45,8,.35,5,3.3);
 box(8,.022,7.9,7.6,.06,5.54,0x9e9886,'wall');sign(7.7,3.38,10.96,5.45,1.08,'КПП  •  09','#f1e7c2','#434836');bulb(6.7,2.99,9.9,5.3);
 prop('box_large_open',7.9,.08,7.12,1.7,0,'z',0x9e8564);barrier(7.9,7.12,1,1.68,.78);marker(7.9,7.12,'box','Осмотреть ящик');
 wall(4.3,6,.45,.54,1.3,0x76683a,'rust');
 for(let j=0;j<9;j++){let x=4.2-j*.57;box(x,1.25+j*.47,6,.747,.17,.14,j%2?0xb5311a:0xdfdbb3,'flat',0,0,-.685)}
 wall(-3.16,9,.14,.15,3.67,0x3e382b,'rust');sign(-3.16,2.53,9.12,2.3,1.2,'СТОП','#e0c999','#8f321c',.06);
 sign(-3.15,1.46,9.13,2.15,.58,'ОПАСНО','#312711','#d79d38');
 concreteCover(2.99,12);concreteCover(-.82,1.2);
 prop('debris_broken_car',-1.45,.05,-9,5.23,.36,'z',0xa89576);barrier(-1.45,-9,2.55,4.6,1.26);
 // Substation
 fence(22.7,-20,7);fence(42.4,-17.9,5,true);fence(21.3,-17.7,3,true);
 for(let j=0;j<3;j++){let a=23+j*7.9;pole(a,4,-16,.18,8,0x998e78,'wall');box(a,7.55,-16,3.5,.26,.23,0x453222);if(j)cables(a-7.9,-16,a,-16,7.96)}
 for(let a of [24,39]){wall(a,-11,3.55,4.5,2.98,0x7c836b,'rust');for(let k=0;k<12;k++)box(a-1.63+k*.296,1.49,-8.71,.12,2.54,.33,0x6f6954,'rust');for(let s of [-1,0,1]){pole(a+s,3.6,-11,.11,1.92,0x201e1c);for(let j=0;j<6;j++)pole(a+s,3.06+j*.24,-11,.28,.14,0x4c4230)}}
 wall(31,-13.6,7,6,3.5,0x888273);box(31,3.5,-13.2,7.7,.32,6.9,0x675c49,'wall');
 stationDetails();door(31,-10.51,'ЛАБОРАТОРИЯ Х-9');marker(31,-10,'gate','Спуск в Х-9',3.4);
 prop('utility_box_01',33.42,.05,-10.26,1.68,0);sign(25,2.1,-8.44,1,.95,'⚡','#201e16','#e6ac39');
 railCrossing();
  prop('chest',1,.15,-41.8,1.52,0,'x');marker(1,-41.8,'tape','Забрать кассету');barrier(1,-41.8,1.55,.88,.86);
 for(let i=0;i<12;i++){let x=rr(-2.6,4.6),z=rr(-31,20);if(abs(z-5)>4)box(x,.025,z,rr(.06,.22),.01,rr(.35,2.4),0x493f2d,'flat',rr(-1.5,1.5),0,0,false)}
}
function door(x,z,label){
 hatch(x,z+.33,1);
 box(x,1.5,z,3.2,3,.28,0x443d33,'rust');box(x,1.43,z+.19,2.12,2.85,.25,0x817b5e,'rust');
 for(let h of [.4,2.38])box(x, h,z+.35,2.14,.14,.13,0x484534);
 for(let a=0;a<6;a++)beam(x,1.4,z+.54,x+cos(a*PI/3)*.35,1.4+sin(a*PI/3)*.35,z+.54,.032,0x892d12);
 const ring=add(zone,geo.ring,mat.rust,x,1.4,z+.54);ring.scale.setScalar(.36);
 sign(x,3.06,z+.29,4.18,.66,label,'#ebc485','#453323');bulb(x,2.65,z+.48,3.6,0xf55527)
}
function bunker(){
 zi=1;zone=zones[1];box(0,-.11,0,33,.22,57,0x777d70,'wall');box(0,3.48,0,33,.18,57,0x77756a,'wall');
 for(let x of [-16,16])wall(x,0,.6,56,3.6);for(let z of [-27,27])wall(0,z,32,.65,3.6);
 for(let s of [-1,1]){
 wall(s*9.2,21,13.4,12,3.5);wall(s*9.4,1,12.9,11.9,3.5);wall(s*8.95,-18,5,15,3.5);
 for(let i=0;i<3;i++){let x=s*(1.9-i*.34);pole(x,3.16-i*.085,0,.129-i*.019,53,0xab7247,'rust',PI/2);
 for(let z=-25;z<=25;z+=4){
 const y=3.16-i*.085;pole(x,y,z,.17-i*.019,.17,0x574737,'rust',PI/2);
 if(i===0){pole(x,y,z+.129,.181,.045,0x9b692f,'rust',PI/2);
 for(let j=0;j<6;j++)pole(x+cos(j*PI/3)*.153,y+sin(j*PI/3)*.153,z+.16,.018,.061,0x47483f,'rust',PI/2);
 box(x,y+.13,z,.039,.32,.044,0x63503c,'rust')}
}}
 }
 wall(0,-11,9.3,.62,3.48);wall(-5,11,.49,7.6,3.52);wall(4.6,11,.49,7.6,3.52);
 for(let z=-25;z<=25;z+=5){box(0,3.32,z,6,.16,.34,0x44483e);if(z%10===0)bulb(0,2.99,z,3.22,0x9ea36b);else box(0,3.11,z,.41,.13,.27,0x353933);
 for(let i of [-1,1]){let x=i*(z>15?2.45:2.94);if(z<-5||z>7&&z<15)continue;
 box(x,1.74,z,.27,3.35,.27,0x73402b,'rust');box(x,1.1,z,.35,.1,.38,0xc0ad4a)}
 }
 for(let i of [-13,-9,9,13])for(let z of [-7.8,10.6]){wall(i,z,.89,1.24,2.3,0x6d725a,'rust');bulb(i,2.69,z,2.25,0x9ea36b)}
 for(let z of [1,5,18,23])prop('utility_box_01',z>10?-2.32:-2.75,.23,z,1.88,PI/2);
 for(let i of [-1,1])for(let z of [21,1]){let x=(z>10?2.45:2.88)*i;box(x,.09,z,.12,.18,11,0x52574a,'rust');box(x,1.46,z,.13,.058,11,0x9f9e89);box(x,2.87,z,.13,.18,11,0x382d22);for(let j=-5;j<6;j+=2)box(x,2.02,z+j,.16,1.71,.053,0x4a4b41)}
 
 prop('pipe_large_valve',2.45,1.03,20,1.05,-PI/2);
 prop('industrial_wall_lamp',-2.12,2.07,21.7,.62,PI/2);
 hatch(0,25.51,-1);wall(0,26,6,.66,3.5);sign(0,3.01,25.18,4,.63,'НА ПОВЕРХНОСТЬ','#e7d090','#4a4531',PI);box(0,1.35,25.62,2.39,2.7,.24,0x725440,'rust');let wheel=add(zone,geo.ring,mat.rust,0,1.35,25.4);wheel.scale.setScalar(.43);for(let j=0;j<6;j++)beam(0,1.35,25.4,.43*cos(j*PI/3),1.35+.43*sin(j*PI/3),25.4,.024,0xb1784f);marker(0,24.82,'exit','Выйти на поверхность',3);
 sign(0,2.17,-10.58,5.25,.83,'←  АРХИВ Х-9  →');sign(0,2.38,-26.5,4.8,.72,'СЕКТОР  •  09');
 concreteCover(1.39,8);concreteCover(-3,-7.65);concreteCover(3.61,-18,true);
 wall(0,-22.6,2.8,1.4,.83,0x555445,'rust');prop('chest',0,.84,-22.6,1.29,0,'x');bulb(0,1.95,-22.6,2.7,0xaab78c);marker(0,-22.6,'data','Забрать данные',3.12);
 for(let i=0;i<65;i++){let x=rr(-5,5),z=rr(-24,22);batch('rock','wall',0x938668,x,.04,z,.2,.16,.31,0,rr(0,3),0,false)}
}


let bolts=[],fx=[],tracers=[],fxCursor=0,trCursor=0,bCursor=0,beamMat,skyColors,damMat,threat,enemyNear=0,floorY=0;
function hazards(){
 const spots=[[-19,15,0,0],[-26,4,1,1],[37,4,2,0],[4,-17,1,1],[22,-3,0,0],[-22,-24,2,1],[30,5,1,0],[16,-51,2,1],[-32,-11,0,0],[0,13,1,2],[-1,-3,0,2],[4,-15,2,2],[13,-14,1,2],
 [-61,-6,1,3],[-70,-12,2,4],[-72,-3,1,5],[-63,-14,2,5],[6,-78,2,3],[-52,42,1,4]];
 for(let i=0;i<spots.length;i++){
 let [x,z,k,kind]=spots[i];zi=+(i>=9&&i<13);zone=zones[zi];
 let col=[0xcdddc9,0x81a8c9,0xc96a34][k],a=G();zone.add(a);a.position.set(x,0,z);
 let m=plain(col,{transparent:true,opacity:.54,depthWrite:false,blending:T.AdditiveBlending});
 let g=sprite(a,0,.49,0,col,4.2,.37);
 for(let j=0;j<3;j++){let ring=add(a,geo.ring,m,0,.12+j*.145,0);ring.scale.setScalar(1.63-.23*j);ring.rotation.x=PI/2+rr(-.12,.12)}
 let field=G();a.add(field);
 for(let j=0;j<8;j++){
 let t=TAU*j/8,q=add(field,k===1?geo.arc:k===0?geo.ring:geo.flare,m,sin(t)*1.13,.3,cos(t)*1.13);
 q.scale.setScalar(k===1?.79:k===0?.34:.24);q.rotation.set(rr(-.45,.45),t,k===0?rr(0,3):0)
 }
 combine(field);combine(a,field);anom.push({x,z,k,a,g,m,field,zi,cd:0,hit:0});
 let artifact=G();let ax=x+(i%2===0?.73:-.86),az=z+.54;artifact.position.set(ax,.47,az);zone.add(artifact);
 let material=std(0xffcd6b,{metalness:.65,emissive:[0x784500,0x245886,0x2da377,0x187564,0x99351c,0x695392][kind]});
 for(let j=0;j<4;j++){let q=add(artifact,geo.rock,material,sin(j*2.08)*.1,0,cos(j*2.08)*.1);q.scale.set(.088,.21,.076);q.rotation.z=j*.83;
 if(kind===3){q.scale.set(.146,.057,.12);q.position.y=.075*j-.11;q.rotation.z=.14*j}
 if(kind===4){q.scale.set(.041,.3,.042);q.rotation.x=j*.88}
 if(kind===5){q.scale.set(.11,.18,.11);q.rotation.x=1.1;q.rotation.y=j*PI*.5}}
 combine(artifact);const halo=sprite(artifact,0,0,0,[0xffd268,0x65caff,0x79ffce,0x60efda,0xff8822,0xdfa3ff][kind],1.28);
 artifact.visible=false;let r=marker(ax,az,'artifact','Взять • '+arts[kind],2.08);r.i=i;artifacts.push({x:ax,z:az,kind,halo,mesh:artifact,zi,i})
 }
}
function makePools(){
 const m=plain(0xffbc53);beamMat=m;
 for(let i=0;i<92;i++){const mesh=add(scene,i<20?geo.rod:geo.box,plain(0xffac38));mesh.visible=false;fx.push({mesh,t:0,x:0,y:0,z:0})}
 for(let i=0;i<18;i++){let a=add(scene,geo.box,m);a.visible=false;tracers.push({mesh:a,t:0})}
 for(let i=0;i<6;i++){let a=G();scene.add(a);block(a,mat.chrome,0,0,0,.065,.071,.18);block(a,mat.chrome,0,0,.072,.118,.123,.051);a.visible=false;bolts.push({mesh:a,t:0,x:0,y:0,z:0})}
}
function spark(x,y,z,col,count=5,shell=false){
 for(let j=0;j<count;j++){
 let f=fx[shell?(fxCursor++%20):20+(fxCursor++%72)],q=f.mesh;q.visible=true;q.material.color.setHex(col);q.position.set(x,y,z);
 q.scale.set(shell?.015:.024,shell?.079:rr(.027,.12),shell?.015:.024);f.t=shell?.82:rr(.18,.55);f.x=shell?cos(p.yaw)*2.5:rr(-2,2);f.y=rr(1.1,3.8);f.z=shell?sin(p.yaw)*2.5:rr(-2,2)
 }
}
function tracer(x,y,z,tx,ty,tz,width=.022){
 const r=tracers[trCursor++%tracers.length],q=r.mesh;
 q.position.set((x+tx)*.5,(y+ty)*.5,(z+tz)*.5);
 v1.set(tx,ty,tz);q.lookAt(v1);q.scale.set(width,width,2*q.position.distanceTo(v1));q.visible=true;r.t=.073
}
function pop(a){
 a.cd=3.5;play(hazardSounds[a.k],.71);
 if(a.k===1&&lightOn&&dist(p.x,p.z,a.x,a.z)<8)fault=.21;
 spark(a.x,1,a.z,burstColors[a.k],17);notify('Разрядка  •  проход открыт на 3,5 с')
}
function effects(dt){
 advanceRounds(dt);
 for(let i=0;i<fx.length;i++){const f=fx[i];if(f.t<=0)continue;let a=f.mesh;a.position.x+=f.x*dt;a.position.z+=f.z*dt;f.y-=9*dt;a.position.y+=dt*f.y;a.rotation.x+=dt*13;a.rotation.y+=dt*7;if((f.t-=dt)<=0||a.position.y<(p.zone?0:grade(a.position.x,a.position.z))){a.visible=false;f.t=0}}
 for(let i=0;i<tracers.length;i++){const r=tracers[i];if(r.t>0&&(r.t-=dt)<=0)r.mesh.visible=false}
 for(let i=0;i<bolts.length;i++){const r=bolts[i];if(r.t<=0)continue;
 const a=r.mesh,u=a.position;u.x+=r.x*dt;u.z+=r.z*dt;r.y-=15*dt;u.y+=r.y*dt;r.t-=dt;a.rotation.x+=dt*18;
 for(let j=0,h;j<anom.length;j++)if((h=anom[j]).zi===p.zone&&h.cd<=0&&dist(h.x,h.z,u.x,u.z)<1.92&&u.y<2.8){pop(h);r.t=0;break}
 const ground=p.zone?0:grade(u.x,u.z);if(u.y<ground+.09||solid(u.x,u.z,.05,u.y)||r.t<=0){a.visible=false;r.t=0;play('bolt',.64);spark(u.x,MAX(ground+.1,u.y),u.z,0xffc674,4)}
 }
}
function spareProp(id,x,y,z,l,angle){
 const rust=0x9a7957,iron=0x443b32;
 function part(a,b,c,w,h,d,color,finish='rust'){
  box(x+l*(a*cos(angle)+c*sin(angle)),y+l*b,z+l*(c*cos(angle)-a*sin(angle)),l*w,l*h,l*d,color,finish,angle)
 }
 if(id==='water_tower'){
  for(const s of [-1,1])for(const t of [-1,1]){
   const a=x+s*l*.13,b=z+t*l*.13;pole(a,l*.35,b,l*.012,l*.7,rust,'rust');
   beam(a,.4,b,x-s*l*.13,l*.68,b,.068,iron,'rust')
  }
  pole(x,l*.81,z,l*.16,l*.31,rust,'rust');
  for(let j=0;j<3;j++)pole(x,l*(.67+j*.14),z,l*.165,.12,iron,'rust')
 }else if(id==='vehicle_pickup'||id==='debris_broken_car'){
  part(0,.154,0,.42,.16,1,rust);part(0,.298,.05,.38,.16,.43,iron,'flat');
  part(0,.39,.05,.42,.04,.47,rust);
  for(const s of [-1,1])for(const j of [-1,1])part(s*.2,.09,.3*j,.09,.18,.19,0x211c16,'flat')
 }else if(id==='barrel_03'){
  pole(x,y+l*.5,z,l*.39,l,rust,'rust');pole(x,y+l,z,l*.35,.05,iron)
 }else if(id==='pipe_large_valve'){
  batch('ring','rust',0xe26e44,x,y+l*.5,z,l*.46,l*.46,l*.46,0,angle);
  part(0,.5,0,.08,.91,.08,rust);part(0,.5,0,.91,.08,.08,rust)
 }else if(id==='industrial_wall_lamp'){
  part(0,.45,0,.55,.92,.44,iron);part(0,.45,.25,.4,.7,.14,0xffcb76,'light')
 }else if(id==='bedroll_packed'){
  part(0,.16,0,1,.32,.4,0x666548,'flat');for(const j of [-1,1])part(.3*j,.16,0,.07,.35,.43,iron)
 }else if(id==='pallet_broken'){
  for(let j=0;j<5;j++)part(.18*j-.36,.05,0,.15,.1,1,rust)
 }else if(id==='shotgun'||id==='pistol'){
  part(0,.16,0,.09,.12,1,iron);part(0,.09,.33,.13,.18,.25,rust)
 }else if(id==='lever_double'||id==='utility_box_01'){
  part(0,.5,0,.57,1,.3,iron);part(0,.55,.18,.48,.78,.08,rust);
  for(const j of [-1,1])part(.12*j,.6,.24,.06,.24,.07,0xbf4f24)
 }else{
  part(0,.23,0,.91,.45,.66,rust);part(0,.48,0,.96,.08,.71,iron);
  for(const j of [-1,1])part(j*.31,.25,0,.056,.53,.74,iron);
  part(0,.38,.352,.12,.143,.044,0xb49662)
 }
}
function fallback(k){
 const a=G(),cloth=k===2?mat.sleeve:mat.tattered;
 const body=add(a,geo.ball,cloth,0,k?1.06:.48,k?0:.064);
 body.scale.set(k?.31:.183,k?.46:.213,k?.22:.475);
 const facePivot=G();facePivot.name='Head';a.add(facePivot);facePivot.position.set(0,k?1.405:.55,k?.092:.42);
 const skull=add(facePivot,geo.ball,k?mat.glove:cloth,0,k?.175:.12,k?.098:.09);
 skull.scale.set(k?.218:.161,k?.24:.167,k?.214:.183);
 if(k===1){
  block(a,cloth,-.125,1.33,-.1,.42,.31,.33,.26,0,.19);
  for(let j=0;j<6;j++)block(a,cloth,-.233+j*.092,.77,.15,.082,.18+.07*(j%3),.12,.13,0,.13)
 }
 if(!k){
  block(facePivot,cloth,0,.035,.286,.157,.128,.269,.23);block(facePivot,mat.black,0,.007,.413,.106,.085,.063);
  for(const s of [-1,1])block(facePivot,cloth,s*.093,.257,.037,.053,.155,.095,.35,0,.23*s)
 }
 combine(facePivot);combine(a,facePivot);
 for(let j=0;j<4;j++){
  const leg=G(),side=j%2?1:-1,arm=k&&j>=2,len=k?(arm?.62:.8):.46;
  leg.name='limb'+j;leg.position.set(side*(arm?.302:k?.15:.123),arm?1.36:k?.8:.46,k?0:j<2?.278:-.29);
  block(leg,cloth,0,-len*.46,0,k?.154:.086,len*.92,k?.18:.105);
  block(leg,mat.black,0,-len*.91,.03,k?.154:.09,len*.18,k?.24:.137);
  a.add(leg)
 }
 return a
}
function poseJoint(bone){
 if(!bone?.parent)return null;
 const joint=G();bone.parent.add(joint);joint.position.copy(bone.position);
 const offset=G();joint.add(offset);offset.position.copy(bone.position).multiplyScalar(-1);offset.add(bone);
 return joint
}
function fitEnemy(e,pf,skull){
 const a=e.a,k=e.k,model=e.model;
 e.attack=0;e.aim=0;e.phase=e.period;e.limbs=null;e.arm=null;e.tail=null;
 if(!pf)e.limbs=[0,1,2,3].map(n=>model.getObjectByName('limb'+n));
 if(!k){
  const ribs=G();a.add(ribs);
  for(const s of [-1,1])for(let i=0;i<5;i++)
   block(ribs,mat.tattered,s*(.137+.007*i),.479,.026+i*.058,.024,.185,.021,-.45,0,-s*.2);
  for(let i=0;i<8;i++)block(ribs,mat.tattered,0,.68-i*.009,.27-i*.067,.065,.09-i*.006,.082,.64);
  block(ribs,mat.tattered,0,.425,-.217,.294,.212,.39,-.27);
  combine(ribs);
  if(pf){
   const snout=G();skull.add(snout);
   block(snout,mat.tattered,0,.069,.147,.122,.085,.178,.12);
   block(snout,mat.black,0,.061,.234,.088,.054,.047);
   combine(snout);
   const haunch=model.getObjectByName('Back');if(haunch)haunch.scale.x*=.86;
   e.tail=poseJoint(model.getObjectByName('Tail1'))
  }else{
   e.tail=G();a.add(e.tail);e.tail.position.set(0,.49,-.341);
   block(e.tail,mat.tattered,0,-.116,-.198,.064,.067,.47,-.54)
  }
 }else if(k===1){
  if(pf)e.arm=poseJoint(model.getObjectByName('UpperArmL'));
  if(e.kind!==0)return;const hood=G();(pf&&skull!==e.eye?skull:a).add(hood);
  if(hood.parent===a)hood.position.set(0,1.4,.15);
  const cowl=add(hood,geo.ball,mat.tattered,-.041,.182,-.049);
  cowl.scale.set(.239,.269,.179);cowl.rotation.z=.26;
  for(let j=0;j<4;j++)block(hood,mat.tattered,-.219+j*.014,.067,.031+j*.042,.052,.23-.034*j,.046,.16,0,.24);
  combine(hood)
 }else{
  e.mount.position.set(-.164,1.2,.405)
 }
}
function poseEnemy(e,step,d,dt){
 const k=e.k,armed=k===2,a=e.a;
 const blend=1-Math.exp(-dt*10);
 e.gait+=((step?1:0)-e.gait)*blend;
 e.rush+=((step&&(k!==1||e.kind===3)&&d>4?1:0)-e.rush)*blend;
 e.phase+=dt*(2+e.gait*((k===1?zombieMove[e.kind]*3.84:k?7:10)-2)+e.rush*(k?2:5));
 if(e.neck){
  const listen=noiseZone===e.zi&&worldTime<noiseUntil&&dist(noiseX,noiseZ,e.x,e.z)<33;
  const h=listen||d<22?turn(Math.atan2((listen?noiseX:p.x)-e.x,(listen?noiseZ:p.z)-e.z)-a.rotation.y):0;
  e.turnHead+=(clamp(h,-.73,.73)-e.turnHead)*blend;
  e.neck.rotation.y=e.turnHead;
  e.neck.rotation.x=.056*sin(e.phase)-.1*e.flinch
 }
 const cycle=sin(e.phase),attackPose=e.attack>0?sin(PI*clamp(e.attack/(armed?.21:k?.52:.36))):0;
 e.kick+=(attackPose-e.kick)*(1-Math.exp(-dt*27));
 e.flinch+=(clamp(e.hurt/.21)-e.flinch)*(1-Math.exp(-dt*22));
 const push=e.kick,flinch=e.flinch;
 a.rotation.x=-flinch*.185+(k===1?.064+.066*cycle:0);
 a.position.x-=sin(a.rotation.y)*flinch*.13;a.position.z-=cos(a.rotation.y)*flinch*.13;
 if(!k){
  a.position.y+=(e.gait*.076*abs(cycle)+(1-e.gait)*.011*cycle)+.17*push;
  a.position.x+=sin(a.rotation.y)*.37*push;a.position.z+=cos(a.rotation.y)*.37*push;
  a.rotation.x+=.12*push+(e.gait*.086*cycle);
  if(e.tail)e.tail.rotation.y=cycle*.3
 }else if(!armed){
  a.rotation.z+=(e.kind===3?-.234:.051)+(e.kind===2?.037:.095)*cycle;
  a.position.y+=e.gait*(.037*cycle-.048*MAX(0,-cycle));
  if(e.arm){e.arm.rotation.x=.24+.37*cycle-1.29*push;e.arm.rotation.z=.18+.16*cycle}
  a.rotation.x+=push*.16+(e.kind===3?.232:e.kind===1?.14:0)
 }else{
  e.aim+=((e.alert>0&&e.los?1:0)-e.aim)*MIN(1,dt*6);
  e.model.rotation.y=.23*(1-e.aim);
  e.mount.position.set(-.164,1.17+.176*e.aim,.405-.073*push);
  e.mount.rotation.x=.32*(1-e.aim)-.13*push-e.aim*Math.atan2(floorY+.17,d);
  e.mount.rotation.y=.32*(1-e.aim)
 }
 if(e.limbs)for(let i=0;i<4;i++){
  const s=i%2?-1:1;
  e.limbs[i].rotation.x=!k?(e.gait*.79*sin(e.phase+(i>=2?PI:0)+s*.47)):
   i<2?(e.gait*s*cycle*.56):armed?-1.27-e.aim*.21:-.47+s*.43*cycle-(i===2?1.14*push:0)
 }
}
let noiseX=0,noiseZ=0,noiseUntil=0,noiseZone=0,lean=0;
let zCount=0,bCount=0;
const zRole=['Заря','Рабочий','Облучённый','Бегун'],bRole=['Дозорный','Штурмовик','Дробовик','Старший'];
const zombieMove=[1.57,1.31,1.08,3.52],banditMove=[3.04,2.38,2.92,1.94],holdRange=[9,14,6,17],enemySound=['pm','ak','saw','ak'];
// Один объединённый силуэт для дальней дистанции. Полная модель возвращается при приближении или прицеливании.
function distant(e){
 const mesh=G(),type=e.k,id=e.kind;
 const cloth=new T.MeshLambertMaterial({color:type===1?[0x545e40,0x405965,0x473e35,0x715249][id]:type===2?[0x4c382a,0x4c5139,0x736344,0x3e4543][id]:0x644d3e});
 function part(x,y,z,w,h,d,r=0){const u=add(mesh,geo.box,cloth,x,y,z);u.scale.set(w,h,d);u.rotation.x=r}
 if(type){
  const w=type===1&&id===2?.75:id===3&&type===1?.4:.52;
  part(0,1.08,0,w,.69,.38,type===1?.31:0);part(0,1.62,type===1?.17:.04,.37,.45,.36);
  for(let j of [-1,1]){
   part(.133*j,.406,0,.19,.81,.21,j*.12);
   part((w*.5+.046)*j,1.21,.218,.153,.65,.165,-.92)
  }
  if(type===2)part(-.13,1.3,.52,.094,.11,id===0?.36:1)
 }else{
  part(0,.47,0,.36,.33,.92);part(0,.63,.48,.32,.32,.38,.28);
  for(let j of [-1,1])for(let s of [-1,1])part(j*.13,.214,s*.32,.094,.447,.116,j*.16)
 }
 combine(mesh);mesh.scale.y=e.h/(type?1.86:.86);e.a.add(mesh);mesh.visible=false;e.far=mesh
}
function dress(e,skull,pf){
 if(!e.k)return;
 const v=e.kind,z=e.k===1,s=e.h/1.88,w=(z?[1,.92,1.15,.72]:[.89,1.05,1,1.17])[v];
 const color=(z?[0x69734c,0x3e6878,0x53463c,0x826455]:[0x4d3025,0x5d664b,0x7f714a,0x3e4947])[v];
 const cloth=mat.sleeve.clone();cloth.color.setHex(color);
 const kit=G(),hood=G();e.eye.add(kit);kit.scale.set(w,s,1);
 if(skull===e.eye){e.eye.add(hood);hood.position.set(0,1.39*s,.17)}else skull.add(hood);
 if(z){
  if(v===1||v===2){
   let helm=add(hood,geo.ball,v===1?mat.wood:mat.metal,0,.365,0);helm.scale.set(.278,.158,.286);
   block(hood,v===1?mat.wood:mat.metal,0,.316,.101,.56,.052,.56)
  }
  for(let n=0;n<6;n++)block(kit,cloth,(n-2.5)*.10,.885-(n%3)*.039,.213,.092,.218+(n%2)*.164,.093,.13,0,.22);
  for(let j=0;j<4;j++)block(kit,mat.scars,-.18+j*.04,1.28-j*.055,.289,.048,.161,.026,.07,0,.31);
  if(v===3){block(kit,cloth,-.247,1.27,.048,.13,.37,.31,.2,0,.3);e.model.rotation.z=.094}
 }else{
  const face=add(hood,geo.ball,v===2?cloth:mat.black,0,.19,.075);face.scale.set(.258,.257,.244);
  block(hood,mat.glove,0,.236,.297,.306,.066,.048);
  if(v===3||v===2){
   let cap=add(hood,geo.ball,cloth,0,.371,.008);cap.scale.set(.309,v===3?.216:.116,.317);
   block(hood,cloth,0,.342,.17,.48,.049,.368)
  }
  if(v===1){
   for(let j of [-1,1])cylinder(hood,mat.chrome,j*.114,.231,.314,.083,.051);
   cylinder(hood,mat.black,0,.069,.349,.096,.157);
   for(let j of [-1,1])block(kit,cloth,j*.192,.803,-.15,.367,.946,.21,-.19,0,j*.087)
  }
  if(v===3){
   cylinder(e.mount,mat.metal,.068,.017,.399,.039,.18);
   cylinder(e.mount,mat.light,.068,.017,.497,.034,.013);
   const gl=sprite(e.mount,.068,.017,.509,0xffd294,.48,.72);gl.material.depthTest=true
  }
  const rifleId=['pistol','ak','shotgun','rifle'][v],span=[.34,.9,.72,1.12][v];
  if(prefabs[rifleId]){
   const wpn=normalizeModel(prefabs[rifleId].scene.clone(),span,v===1?'x':'z',true);
   if(v===1)wpn.rotation.y=PI/2;else wpn.rotation.y=PI;
   wpn.position.z=v===0?.19:.08;e.mount.add(wpn)
  }
  const count=v===2?2:1;
  for(let j=0;j<count;j++)cylinder(e.mount,mat.black,(j-(count-1)*.5)*.057,.025,span*.42,.026,span*.49);
  block(e.mount,mat.black,0,-.041,.06,.085,.179,.136,-.17);combine(e.mount)
 }
 block(kit,cloth,0,1.194,-.029,.565,.49,.48);
 if((z&&v===2)||(!z&&v>=2)){
  block(kit,mat.metal,0,1.225,.221,.612,.486,.103);
  for(let j=-2;j<3;j++)block(kit,cloth,j*.119,1.058,.308,.108,.188,.095)
 }
 if(!z||v===0)for(let j of [-1,1])block(kit,cloth,j*.283,1.31,-.02,.148,.315,.445,0,0,j*.13);
 for(const side of [-1,1]){
  const bx=side*(.175+.012*v);
  block(kit,cloth,bx,1.281,.242,.062,.395,.061,0,0,side*(z?.17:.31));
  block(kit,cloth,bx,1.444,0,.078,.073,.51);
  block(kit,cloth,bx,1.117,-.268,.091,.47,.055);
  if(!z){
   for(let n=0;n<=v;n++)block(kit,cloth,bx,1.352-.071*n,.281,.081,.028,.039);
   block(kit,mat.metal,bx,1.29,.306,.054,.047,.021);
   block(kit,cloth,side*.26,1.067,.24,.135,.205,.152,0,side*.33);
   if(v===2)for(let n=0;n<3;n++)cylinder(kit,mat.metal,side*(.057+n*.06),1.205,.307,.022,.091).rotation.x=.18;
   if(v===3)block(kit,mat.metal,side*.326,1.412,0,.186,.142,.491,0,0,-.34*side)
  }else{
   for(let n=0;n<4;n++)block(kit,cloth,bx+side*(n-2)*.054,.924-(n+v)%3*.047,.193,.055,.24,.076,.24,0,.3*side);
   if(v===1)block(kit,cloth,side*.262,1.396,-.042,.144,.158,.51,.07,0,.37);
   if(v===2)block(kit,cloth,.06,1.326,-.282,.45,.43,.33,.13,0,.25);
   if(v===3)block(kit,cloth,-.137,1.473,-.125,.36,.226,.36,.16,0,.32)
  }
 }
 combine(kit);combine(hood);
 e.role=z?zRole[v]:bRole[v]
}
// Static prone meshes. The hit point, loot and body share one saved world anchor.
const remains=[],supportSlabs=[[],[]];
let groundUp,groundYaw;
function makeRemains(k){
 const root=G(),dog=k===0,armed=k===2;
 const hide=std(dog?0x80502e:armed?0x526047:0x727461),dark=std(0x282925),
 skin=std(dog?0xb07d48:armed?0x6c5139:0xa8ab88),trim=std(dog?0x493a2d:armed?0x847252:0x4a3733);
 const shape=new T.SphereGeometry(1,8,6);
 function part(m,x,y,z,w,h,d,angle=0,g=shape){
  const a=add(root,g,m,x,y,z);a.scale.set(w,h,d);a.rotation.y=angle;return a
 }
 function limb(m,a,b,r){
  const t=V(...b).sub(V(...a)),l=t.length();
  const o=part(m,a[0]+t.x/2,a[1]+t.y/2,a[2]+t.z/2,r,l/2+r*.63,r);
  o.quaternion.setFromUnitVectors(geo.up,t.normalize())
 }
 if(dog){
  // Shepherd on its side, bent hocks, dark saddle, muzzle and swept tail.
  part(hide,0,.17,0,.48,.17,.22);part(trim,-.03,.22,-.076,.41,.145,.16);
  limb(hide,[.25,.17,-.04],[.48,.126,-.09],.152);
  part(skin,.53,.127,-.06,.166,.127,.146);
  part(dark,.657,.081,.017,.155,.078,.081,-.61);
  for(const side of [-1,1]){
   const y=.151+.077*side;
   limb(skin,[.27,y,.042],[.35+.073*side,y,.29],.063);
   limb(hide,[.35+.073*side,y,.29],[.54+.1*side,.06,.47],.044);
   part(trim,.59+.1*side,.048,.48,.087,.048,.053);
   limb(hide,[-.29,y,.03],[-.17+.065*side,y,.24],.095);
   limb(skin,[-.17+.065*side,y,.24],[-.33+.1*side,.053,.426],.051);
   part(trim,-.28+.1*side,.05,.444,.087,.05,.055);
   part(trim,.47,y,-.211,.073,.181,.045,0,geo.flare).rotation.x=-1.52
  }
  limb(trim,[-.32,.153,-.044],[-.59,.069,-.182],.08);
  limb(dark,[-.59,.069,-.182],[-.81,.056,-.118],.056);
  part(dark,.593,.233,-.021,.031,.014,.017)
 }else{
  // Zombie lies face up, one arm turned out. Raider lies prone behind a field pack.
  part(hide,.148,.154,0,.369,.154,.239);part(trim,-.126,.134,0,.17,.13,.199);
  part(dark,-.049,.14,0,.052,.151,.21);
  part(skin,.541,.134,.021,.156,.134,.132,-.23);
  if(armed){
   part(dark,.572,.164,.014,.156,.146,.15);
   part(hide,.59,.229,.016,.144,.103,.154);
   part(dark,.2,.26,0,.43,.127,.375,0,geo.box);
   part(trim,.191,.357,0,.341,.11,.286,0,geo.box);
   for(const z of [-.105,.105])part(dark,.19,.414,z,.35,.024,.036,0,geo.box)
  }else{
   part(trim,.614,.191,-.015,.104,.085,.12);
   for(const z of [-.04,.054])part(dark,.555,.257,z,.034,.012,.021);
   part(skin,.505,.262,.011,.033,.03,.021);
   for(let j=0;j<3;j++)part(trim,.19-.065*j,.298,.03,.02,.011,.08,.28)
  }
  for(const s of [-1,1]){
   const knee=[-.51,s<0?.104:.155,s*(armed?.154:.209)],ankle=[s>0?-.889:-.822,.08,s>0?.25:-.106];
   limb(hide,[-.155,.121,.112*s],knee,.103);limb(trim,knee,ankle,.079);
   part(dark,ankle[0],.083,ankle[2]+s*.054,.109,.083,.15,.28*s);
   const elbow=[s<0?.087:.301,.087,.39*s];
   const wrist=armed?[s<0?.288:.56,.061,.316*s]:[s<0?-.133:.486,.061,s<0?-.499:.566];
   limb(hide,[.319,.153,.149*s],elbow,.089);limb(armed?hide:skin,elbow,wrist,.067);
   part(armed?dark:skin,wrist[0]+(armed||s>0?.055:-.055),.051,wrist[2],.092,.051,.064);
   if(armed)part(trim,.015,.235,s*.211,.118,.098,.067,0,geo.box)
  }
 }
 combine(root);
 const floor=new T.Box3().setFromObject(root).min.y;
 // Freeze each part in body space for exact contact tests. Share geometry across enemies.
 root.children.forEach(o=>{
  o.updateMatrix();o.geometry=o.geometry.clone().applyMatrix4(o.matrix).translate(0,-floor,0);
  o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);
  o.castShadow=o.receiveShadow=true;o.updateMatrix();o.matrixAutoUpdate=false
 });
 shape.dispose();root.updateMatrixWorld(true);return root
}
function supportY(iz,x,z,slabs=supportSlabs[iz]){
 // Interpolate the actual two triangles of each terrain quad, including sector seams.
 let y=0;
 if(!iz&&x<=-200&&abs(z)>=200){
  const u=Math.floor(x/2.5)*2.5,v=Math.floor(z/2.5)*2.5,dx=(x-u)/2.5,dz=(z-v)/2.5;
  const a=grade(u+2.5,v),b=grade(u,v+2.5);
  y=dx+dz<=1?grade(u,v)*(1-dx-dz)+a*dx+b*dz:grade(u+2.5,v+2.5)*(dx+dz-1)+a*(1-dz)+b*(1-dx)
 }

 for(let i=0;i<slabs.length;i++){
  const q=slabs[i],dx=x-q.x,dz=z-q.z;
  if(abs(dx*q.c-dz*q.s)<=q.w&&abs(dx*q.s+dz*q.c)<=q.d)y=MAX(y,q.y)
 }
 return y
}
const localSlabs=[];
function layDown(e,x,z,yaw){
 const body=e.body,iz=e.zi;
 localSlabs.length=0;
 for(const q of supportSlabs[iz]){
  const dx=x-q.x,dz=z-q.z;
  if(abs(dx*q.c-dz*q.s)<q.w+2&&abs(dx*q.s+dz*q.c)<q.d+2)localSlabs.push(q)
 }
 e.x=e.token.x=x;e.z=e.token.z=z;
 const y=supportY(iz,x,z);
 groundUp.set(supportY(iz,x-.5,z)-supportY(iz,x+.5,z),1,supportY(iz,x,z-.5)-supportY(iz,x,z+.5)).normalize();
 body.quaternion.setFromUnitVectors(geo.up,groundUp).multiply(groundYaw.setFromAxisAngle(geo.up,yaw));
 body.position.set(x,y,z);body.updateMatrix();
 let lift=-Infinity;
 for(const mesh of body.children){
  const pos=mesh.geometry.attributes.position;
  for(let i=0;i<pos.count;i++){
   groundUp.fromBufferAttribute(pos,i).applyMatrix4(body.matrix);
   lift=MAX(lift,supportY(iz,groundUp.x,groundUp.z,localSlabs)-groundUp.y)
  }
 }
 body.position.y+=lift+.001;body.visible=true;e.a.visible=false;
 e.drop.position.set(x,body.position.y+.49,z);e.drop.visible=!takenLoot(e.index)
}
function enemy(x,z,k,group=0,boss=false){
 const kind=k===1?(zCount++%4):k===2?(bCount++%4):0;
 const index=enemies.length,dead=killed(index),radius=k===0?.62:.5,h=k===0?.86:k===1?[1.86,1.76,2.07,1.71][kind]:[1.77,1.92,1.83,2][kind],health=(k===0?43:k===1?[86,77,125,61][kind]:[66,82,76,108][kind])*(boss?1.52:1);
 let a=G();zone.add(a);a.position.set(x,0,z);
 let pf=prefabs[k===1?['zombie_basic','zombie_basic','zombie_chubby','zombie_ribcage'][kind]:k===2?['characters_sam_single_weapon','characters_matt_single_weapon','characters_shaun_single_weapon','characters_matt_single_weapon'][kind]:'characters_german_shepherd'];
 let model=pf?T.SkeletonUtils.clone(pf.scene):fallback(k);let anims={},mixer=null;
 model.traverse(o=>{if(o.isMesh){o.castShadow=false;o.frustumCulled=true;if(o.name==='Knife'||o.name==='WoodenBat_Saw')o.visible=false;o.material=o.material.clone();o.material.color.multiply(C([0x756149,[0x868967,0x6694a7,0x78534c,0xab8270][kind],[0x745040,0x606d52,0xa48c6a,0x475861][kind]][k]));o.material.envMapIntensity=.32;
 if(o.material.isMeshStandardMaterial&&o.geometry.attributes.uv){
  o.material.bumpMap=mat.glove.bumpMap;o.material.bumpScale=.0008;o.material.roughnessMap=mat.glove.roughnessMap
 }}});
 let bb=new T.Box3().setFromObject(model),sz=bb.getSize(V()),scale=h/sz.y;
 if(k===1&&pf)scale*=1.025;if(k===2&&pf)scale*=1.03;
 model.scale.multiplyScalar(scale);model.scale.x*=k===1?[1,.94,1.11,.79][kind]:k===2?[.89,1.02,1.07,1.15][kind]:1;model.position.y=-bb.min.y*scale;a.add(model);
 if(pf){mixer=new T.AnimationMixer(model);for(let clip of pf.animations)anims[clip.name]=mixer.clipAction(clip)}
 let mount=G(),eye=G();a.add(eye);if(k===2)a.add(mount);
 let skull=model.getObjectByName('Head')||eye,shine=null;
 if(k===1){
  const spine=model.getObjectByName('Torso')||model.getObjectByName('Body');
  if(spine?.parent){
   const bend=G(),parent=spine.parent;
   parent.add(bend);bend.add(spine);bend.rotation.x=boss?.19:.27;bend.rotation.z=index%2?.054:-.062
  }else model.rotation.x=.15
 }
 if(k!==2){
  shine=plain(k?0xe49039:0xe4c18c,{toneMapped:false});
  const eyes=G();skull.add(eyes);
  if(skull===eye)eyes.position.set(0,k?(boss?1.13:1.57):.69,k?.4:.706);
  for(const s of [-1,1]){
   const glint=add(eyes,geo.ball,shine,s*(k?.126:.063),skull===eye?0:k?.178:.138,skull===eye?0:k?.19:.097);
   glint.scale.set(k?.027:.014,k?.022:.012,k?.021:.014)
  }
  combine(eyes)
 }
 if(k===1&&kind===0&&pf&&skull!==eye){
 let chest=model.getObjectByName('Torso');if(chest){const wrap=G();chest.add(wrap);
 const coat=add(wrap,geo.ball,mat.tattered,0,.055,-.046);coat.scale.set(.268,.223,.233);
 for(let d=0;d<6;d++)block(wrap,mat.tattered,-.2+d*.073,-.038,.106,.066,.19+rr(0,.15),.066,0,0,.13);
 block(wrap,mat.tattered,-.195,.145,-.046,.208,.146,.297,.11,.08,.28);
 combine(wrap)}}
 if(k===0&&pf){const muzzle=G();skull.add(muzzle);
 for(let j=0;j<4;j++)block(muzzle,mat.tattered,-.066+j*.044,.09,.078,.016,.051,.041,0,0,.41);
 let band=add(muzzle,geo.ball,mat.tattered,0,.082,.043);band.scale.set(.128,.078,.042);for(let j of [-1,1]){let scar=add(muzzle,geo.ball,mat.scars,j*.07,.134,.066);scar.scale.set(.036,.024,.021)}combine(muzzle);model.scale.x*=.88;model.scale.z*=1.08}
 const details=[];
 if(pf)a.traverse(n=>{
  if(n.isMesh&&(n.material===mat.tattered||n.material===mat.scars||n.material===mat.chrome||n.material===mat.black))details.push(n)
 });
 let casters=[];model.traverse(t=>{if(t.isMesh&&t.isSkinnedMesh){casters.push(t);let g=t.geometry;if(!g.boundingSphere)g.computeBoundingSphere();g.boundingSphere.radius=MAX(g.boundingSphere.radius,3)}});
 let hp=G();a.add(hp);hp.position.y=h+.26;let bg=add(hp,geo.plane,mat.black,0,0,0);bg.scale.set(.99,.106,1);
 let fill=add(hp,geo.plane,mat.blood,0,0,.008);fill.scale.set(.95,.063,1);hp.visible=false;
 const body=remains[k].clone();body.visible=false;zone.add(body);
 body.updateMatrixWorld=visibleMatrices;body.scale.setScalar(k?h/1.82:1);
 const drop=add(zone,geo.rock,mat.loot,x,.49,z);drop.scale.set(.051,.067,.051);drop.visible=dead&&!takenLoot(index);
 let token=marker(x,z,'loot','Обыскать',2.45);token.i=index;
 let e={a,body,pose:[0,0,0],kind,far:null,obscured:false,casters,casting:false,model,eye,mount,shine,details,fine:true,x,z,ox:x,oz:z,k,index,zi,group,h,hp:dead?0:health,max:health,r:radius,cd:rr(.52,1.6),alert:0,hurt:0,drop,token,bar:hp,fill,mixer,anims,action:null,think:0,cover:null,moveTime:0,flash:0,period:rr(0,6),boss};fitEnemy(e,pf,skull);dress(e,skull,pf);distant(e);enemies.push(e);a.visible=!dead;motion(e,k===2?'Idle_Gun':'Idle')
 e.neck=skull===eye?null:poseJoint(skull);
 e.gait=e.rush=e.kick=e.flinch=e.turnHead=0;
}
function motion(e,name){
 let b=e.anims[name]||e.anims.Idle;if(!b||e.action===b)return;
 if(e.action)e.action.fadeOut(.16);b.reset().fadeIn(.16).play();e.action=b
}
function populate(){
 groundUp=V();groundYaw=new T.Quaternion();
 for(let k=0;k<3;k++)remains.push(makeRemains(k));
 zi=0;zone=zones[0];
 enemy(-2,15,0);enemy(-8,12,0);enemy(-19,7,1);enemy(-25,11,1);enemy(2,-4,1);enemy(15,1,0);enemy(17,-4,0);enemy(25,27,2);enemy(36,-1,1);
 enemy(-3,-28,2,1);enemy(4,-35,2,1);enemy(10,-30,2,1);enemy(-11,-27,1);enemy(-28,-20,1);
 zi=1;zone=zones[1];enemy(-1,6,1,0,true);enemy(1,-2,2,0,true);enemy(-5.4,-7.2,1,0,true);enemy(5.1,-8,2,0,true);enemy(1,-19,2,0,true);enemy(-1.7,-16,1,0,true);
 // Preserve the original twenty save bits, including all six in X-9.
 zi=0;zone=zones[0];
 enemy(-5,-66,0);enemy(5.1,-74,0);enemy(6,-69,0);enemy(-4,-79,0);
 enemy(61,50,2);enemy(64,43,2);enemy(71,58,2);enemy(27,34,2);enemy(31,19,2);
 enemy(229,-231,0);enemy(232,-227,0);enemy(239,-234,0);enemy(242,-225,0);
 enemy(223,234,2);enemy(231,231,2);enemy(243,233,2);enemy(247,241,2);
}
const buckets=[[],[]];
function cellAt(x,z){return ((x+320)>>3)+(((z+320)>>3)*80)}
function indexWalls(){
 for(let zone=0;zone<2;zone++){
  const cells=buckets[zone];for(let i=0;i<6400;i++)cells[i]=[];
  for(const b of collisions[zone])for(let x=(b.l+317)>>3;x<=((b.r+323)>>3);x++)
   for(let z=(b.n+317)>>3;z<=((b.s+323)>>3);z++)cells[x+80*z].push(b)
 }
}
function solid(x,z,r,y=.12){
 if(!p.zone&&!inValley(x,z,r))return true;
 let arr=(r<=3&&buckets[p.zone][cellAt(x,z)])||collisions[p.zone];
 for(let i=0;i<arr.length;i++){let b=arr[i];if(b.h>y&&x>b.l-r&&x<b.r+r&&z>b.n-r&&z<b.s+r)return true}
 return false
}
function slide(e,dx,dz,r=.33,ht=.1){
 let xx=e.x+dx,zz=e.z+dz,b=p.zone?15.49:EDGE;
 if(abs(xx)<b&&!solid(xx,e.z,r,ht))e.x=xx;
 if(zz>(p.zone?-26.31:NORTH)&&zz<(p.zone?26.35:EDGE)&&!solid(e.x,zz,r,ht))e.z=zz
}
function rayWall(x,y,z,dx,dy,dz,max){
 let arr=(max<=2.5&&buckets[p.zone][cellAt(x,z)])||collisions[p.zone],ix=1/(dx||1e-8),iz=1/(dz||1e-8);
 for(let i=0;i<arr.length;i++){let b=arr[i],xl=(b.l-x)*ix,xr=(b.r-x)*ix,zn=(b.n-z)*iz,zs=(b.s-z)*iz;
 let enter=xl<xr?xl:xr,leave=xl>xr?xl:xr;
 const nearZ=zn<zs?zn:zs,farZ=zn>zs?zn:zs;
 if(nearZ>enter)enter=nearZ;if(enter<0)enter=0;
 if(farZ<leave)leave=farZ;if(max<leave)leave=max;
 if(leave>=enter){let t=dy<0?MAX(enter,(b.h-y)/dy):enter;if(t<=leave&&y+dy*t<=b.h+1e-5)max=t}}
 return max
}
function bridgeLeft(){let n=0;for(let i=0;i<enemies.length;i++)if(enemies[i].group&&enemies[i].hp>0)n++;return n}
function death(e){
 shadowDirty=true;
 if(e.index<29)p.dead|=1<<e.index;else p.dead2|=1<<(e.index-29);p.kills++;e.hp=0;e.bar.visible=false;
 e.pose[0]=e.x;e.pose[1]=e.z;e.pose[2]=e.a.rotation.y;
 p.fallen[e.index]=e.pose;
 layDown(e,e.x,e.z,e.pose[2]);
 if(e.group&&!bridgeLeft())notify('Мост свободен. Заберите кассету')
 save()
}
function visible(x,z,y,d){return rayWall(p.x,1.54+floorY+jumpY,p.z,(x-p.x)/d,(y-1.54-floorY-jumpY)/d,(z-p.z)/d,d)>=d-.04}
function updateAI(dt){
 enemyNear=0;
 const forwardX=sin(p.yaw),forwardZ=-cos(p.yaw);
 const limit=cos(MIN(PI,Math.atan(Math.tan(cam.fov*.008726646)*cam.aspect)+.1+abs(pitch)));
 for(let n=0;n<enemies.length;n++){
 const e=enemies[n];if(e.zi!==p.zone)continue;
 if(e.hp<=0){
  const close=dist(p.x,p.z,e.x,e.z)<39;
  e.body.visible=close;e.drop.visible=close&&!takenLoot(e.index);
  continue
 }
 let dx=p.x-e.x,dz=p.z-e.z,d=MAX(.01,sqrt(dx*dx+dz*dz)),k=e.k,armed=k===2,step=false;
 const cast=!fastMode&&!p.zone&&d<=22;
 if(cast!==e.casting){e.casting=cast;for(let j=0;j<e.casters.length;j++)e.casters[j].castShadow=cast}
 if(d>37||d>10&&(dx*sin(p.yaw)-dz*cos(p.yaw)) > d*.34&&e.alert<=0){e.a.visible=false;continue}e.a.visible=true;
 if(e.shine){
  let intensity=.042;
  if(lift>0&&d<30){
   const h=e.k?1.35:.63,dy=h-cam.position.y;
   const dot=(-dx*sin(p.yaw)+dz*cos(p.yaw))*cos(pitch)+dy*sin(pitch);
   const focus=clamp((dot/sqrt(d*d+dy*dy)-.973)*58);
   if(focus&&e.los)intensity+=lift*focus*2.35*(1-d/32)
  }
  e.shine.color.setRGB(intensity,intensity*(e.k?.46:.87),intensity*.19)
 }
 e.attack=MAX(0,e.attack-dt);e.think-=dt;e.cd-=dt;e.alert-=dt;e.hurt=MAX(0,e.hurt-dt);
 if(e.think<=0){
 e.los=visible(e.x,e.z,k===0?.61:1.38,d);e.obscured=!e.los&&d>9&&!visible(e.x,e.z,e.h+.19,d);e.think=.12+rr(0,.067);
 if(e.los&&d<(armed?25:k?14:18)&&!(nearCamp()&&!p.zone)){
 if(armed&&e.alert<=0&&callDelay<7){play('call_a',.32);answerIn=1.1;callDelay=18}
 e.alert=6}
 if(armed&&e.alert>0&&!e.cover){let best=9;for(let j=0;j<covers.length;j++){const c=covers[j];if(c.zi!==p.zone)continue;let r=dist(e.x,e.z,c.x,c.z);if(r<best){best=r;e.cover=c}}}
 }
 if(nearCamp()&&!p.zone)e.alert=0;
 if(e.alert>0){
 enemyNear++;let walk=d>(armed?holdRange[e.kind]:k?1.45:1.18),tx=dx/d,tz=dz/d,v=(k===0?4.8:k===1?zombieMove[e.kind]:banditMove[e.kind])*(e.boss?1.11:1);
 if(armed){
 let take=e.kind!==0&&e.cd>.96&&e.cover&&d>5;e.a.position.y=take?-.35:0;e.a.scale.y=1;
 if(e.kind===0&&d>6){const strafe=sin(worldTime*.85+e.index)*.86;tx+=tz*strafe;tz-=dx/d*strafe}
 else if(e.kind===2&&d>7){walk=true}
 else if(e.cover&&d>5&&d<21){
 let xx=e.cover.x+(take?0:((e.index+Math.floor(worldTime*.27))%2?2.36:-2.36))-tx*.91-e.x,zz=e.cover.z-tz*.96-e.z,t=MAX(.01,sqrt(xx*xx+zz*zz));tx=xx/t;tz=zz/t;walk=t>.26
 }else if(d<5){tx=-tx;tz=-tz;walk=true}
 if(e.cd<=0&&e.los&&d<(e.kind===2?14:e.kind===0?18:25)&&abs(turn(Math.atan2(dx,dz)-e.a.rotation.y))<.32){
 e.attack=.21;let hit=rnd()<(d<7?.79:.54)*(running?.57:1);
 tracer(e.x,1.31,e.z,p.x+(hit?0:rr(-1.6,1.6)),floorY+(hit?1.28:2.05),p.z);
 spark(e.x+dx/d*.76,1.29,e.z+dz/d*.76,0xffb345,3);
 play(enemySound[e.kind],clamp(7/d,.14,.56),.88);if(hit)damage(e.kind===2?17:e.kind===0?7:e.boss?14:10,true);e.cd=rr(1.75,2.7)*(e.kind===2?1.35:e.boss?.8:1)
 }
 }else if(!walk&&e.los&&e.cd<=0&&floorY+jumpY<.82){e.attack=k?.52:.36;damage(k?14:8,true);e.cd=k?1.52:1.14;play(k?'zombie':'dog',.47)}
 if(walk&&e.hurt<=0){
 let stepLen=v*dt,ex=e.x,ez=e.z;slide(e,tx*stepLen,tz*stepLen,.31);
 if(dist(ex,ez,e.x,e.z)<stepLen*.16){const s=e.index%2?-1:1;slide(e,-tz*stepLen*s,tx*stepLen*s,.31)}
 step=true;
 if(!armed&&e.cd<-.7&&d<13){play(k?'zombie':'dog',.28*clamp(10/d),rr(.81,1.03));e.cd=.56}
 }
 e.a.rotation.y+=turn(Math.atan2(dx,dz)-e.a.rotation.y)*MIN(1,dt*(armed?9:19))
 }else{e.a.rotation.y=sin(e.period+worldTime*.33)*1.8}
 e.a.position.set(e.x,armed&&e.alert>0?e.a.position.y:0,e.z);e.a.rotation.z=e.hurt*.68;
 // Cull drawing only. AI, line of sight, hit tests and loot stay active.
 e.a.visible=d<5||-dx*forwardX-dz*forwardZ>limit*d-1.6;
 if(e.obscured&&d>9)e.a.visible=false;
 if(!e.a.visible)continue;
 const far=fastMode&&d>(e.far.visible?18:20)&&cam.fov>55;
 if(far!==e.far.visible){
  e.far.visible=far;e.model.visible=e.eye.visible=e.mount.visible=!far
 }
 const fine=d<(e.fine?18:16)||cam.fov<50;
 if(fine!==e.fine){
  e.fine=fine;for(let i=0;i<e.details.length;i++)e.details[i].visible=fine
 }
 e.bar.visible=e.hp<e.max&&d<32;
 if(e.bar.visible){e.bar.quaternion.copy(e.a.quaternion).invert().multiply(cam.quaternion);e.fill.scale.x=.95*e.hp/e.max;e.fill.position.x=(e.fill.scale.x-.95)*.5}
 poseEnemy(e,step,d,dt);
 if(far)continue;motion(e,!armed&&e.attack?(k?'Idle_Attack':'Attack'):step?(armed?'Run_Gun':k?'Walk':'Run'):armed?'Idle_Gun':'Idle');
 if(e.mixer){e.moveTime+=dt;if(e.moveTime>(d<12?0:d<21?.033:.095)){e.mixer.update(e.moveTime);e.moveTime=0}}
 e.eye.position.y=sin(worldTime*(step?8:3)+e.index)*.044
 }
}


let guns=[],scanner,led,metalBolt,magazines=[],handTilt=0,aimed=false,scannerOn=false,zoom=0,recoil=0,reloadT=0,reloadD=1,throwT=0,cool=0,pitch=0,running=false,walking=0,bob=0,jumpY=0,jumpV=0,exhausted=false,energy=100,hitT=0,hurtT=0,burn=0,stun=0,rad=0,radT=0,clickT=0,nearest=90,nearHazard=null,activeItem=null,shake=0;
let idleTime=0,worldTime=0,keys={},axisX=0,axisZ=0,fireHold=false,lookDX=0,lookDY=0,joyId=-1,panId=-1,finger=-1,joyX=0,joyY=0,panX=0,panY=0,fireX=0,fireY=0,drag=false,radio=false;
// Combine rigid parts once, keeping the animated joints independent.
function combine(root,skip=null){
 root.updateMatrixWorld(true);
 const groups=new Map(),inverse=root.matrixWorld.clone().invert();
 function collect(node){
  if(node===skip)return;
  if(node.isMesh&&!Array.isArray(node.material)&&!node.isSkinnedMesh){
   if(!groups.has(node.material))groups.set(node.material,[]);
   groups.get(node.material).push(node)
  }
  for(const child of node.children)collect(child)
 }
 collect(root);
 for(const [m,meshes] of groups){
  if(meshes.length<2)continue;
  const g=new T.BufferGeometry(),verts=[],norms=[],uvs=[],ix=[];
  for(const part of meshes){
   const b=part.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,part.matrixWorld)),u=b.attributes,off=verts.length/3;
   for(let i=0;i<u.position.count;i++){verts.push(u.position.getX(i),u.position.getY(i),u.position.getZ(i));norms.push(u.normal.getX(i),u.normal.getY(i),u.normal.getZ(i));uvs.push(u.uv?u.uv.getX(i):0,u.uv?u.uv.getY(i):0)}
   for(let i=0;i<(b.index?b.index.count:u.position.count);i++)ix.push(off+(b.index?b.index.getX(i):i));
   part.removeFromParent();b.dispose()
  }
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('normal',new T.Float32BufferAttribute(norms,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(ix);
  add(root,g,m)
 }
}
// Rigid weapon sockets and continuous sleeves. All geometry is made during boot.
const mounts=[],sleeves=[];
let tmpMuzzle,tmpEject,tmpEnd,tmpDir,armDelta,localZ,toolPos,toolRot,wrist,
    supportShape,lightGrip,scanGrip,viewSpread=.509525,scannerWeight=0;
function socket(parent,name,x,y,z,rx=0,ry=0,rz=0){
 const node=G();node.name=name;node.position.set(x,y,z);node.rotation.set(rx,ry,rz);
 parent.add(node);return node
}
function glovePad(a,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 const pad=add(a,geo.mitt,m,x,y,z);
 pad.scale.set(w,h,d);pad.rotation.set(rx,ry,rz)
}
function triggerGlove(k){
 const a=G(),g=mat.glove,b=mat.black,l=mat.leather;
 const w=k===2?.052:.035,back=k===2?.062:.046;
 // Thenar pad, palm, wrist and three curled fingers around the front of the grip.
 glovePad(a,g,w+.019,-.009,.008,.032,.058,.068,-.1);
 glovePad(a,g,.024,-.009,back+.023,.058,.055,.041);
 glovePad(a,g,.045,-.024,back+.053,.052,.049,.058,-.15);
 glovePad(a,l,w+.041,-.005,.014,.014,.047,.05,.1);
 for(let i=0;i<3;i++){
  const y=.009-i*.03,z=-back+.004*i;
  glovePad(a,g,w+.006,y,z+.009,.019,.018,.042,-.13,0,.2);
  glovePad(a,g,.013,y-.003,z-.011,w+.019,.017,.017,0,.06,.02);
  glovePad(a,g,-w+.012,y-.003,z-.006,.019,.016,.018);
  block(a,b,w+.019,y,z+.007,.012,.02,.025);
  block(a,l,.014,y+.001,z-.027,.033,.01,.004)
 }
 // Index finger follows the outside of the trigger guard.
 const ix=w+.018;
 glovePad(a,g,ix,k===2?.049:.039,-.04,.017,.017,.067,k===2?.46:.18);
 glovePad(a,g,ix-.002,k===2?.09:.048,k===2?-.106:-.116,.016,.015,.039,k===2?.64:.13);
 glovePad(a,b,ix+.011,k===2?.061:.043,-.063,.008,.011,.029,k===2?.46:.18);
 glovePad(a,g,-w*.44,.004,back+.028,.034,.041,.031,.18,.21);
 glovePad(a,g,-w+.005,.016,back+.012,.024,.024,.038,.18,.31);
 glovePad(a,g,-w-.009,.029,back-.023,.019,.019,.046,-.06,.14);
 for(let i=0;i<6;i++)block(a,g,w+.054,-.032,.04-i*.01,.003,.004,.006);
 combine(a);return a
}
function supportGlove(){
 const a=G(),g=mat.glove,l=mat.leather,b=mat.black;
 // The origin is the underside of the handguard. The fingers curl up its far side.
 glovePad(a,g,-.018,-.029,.016,.062,.032,.082);
 glovePad(a,g,-.044,-.035,.069,.051,.041,.067,.25,-.28);
 glovePad(a,l,-.043,-.055,.024,.038,.011,.06,.07);
 glovePad(a,g,-.061,.014,.008,.021,.044,.058,.24,0,.18);
 glovePad(a,g,-.06,.043,-.042,.016,.02,.048,.12,-.07);
 for(let i=0;i<4;i++){
  const z=-.056+i*.034,h=.037-.006*abs(i-1);
  glovePad(a,g,.013,-.017,z,.05,.018,.019,0,0,.06);
  glovePad(a,g,.052,h*.5-.006,z,.016,h,.017,0,0,-.18);
  glovePad(a,g,.058,h+.006,z,.015,.018,.017);
  glovePad(a,b,.055,-.008,z,.014,.013,.012);
  block(a,b,-.023,-.059,z,.036,.009,.018,0,.03,.19)
 }
 for(let i=0;i<9;i++)block(a,g,-.066,-.05,-.024+i*.012,.006,.004,.006);
 combine(a);return a
}
function makeSleeve(side){
 const a=G();view.add(a);a.name=side<0?'leftSleeve':'rightSleeve';
 // Loft from a narrow glove seal to a broad jacket elbow. The wrist stays inside the glove.
 const rings=[[-.025,.042],[.008,.052],[.036,.054],[.071,.058],[.082,.071],[.103,.069],[.119,.076],[.145,.073],[.161,.079],[.209,.077],[.238,.087],[.262,.08],[.341,.091],[.37,.086],[.51,.1],[.55,.093],[.73,.11],[1,.114]];
 const points=rings.map(r=>new T.Vector2(r[1],r[0]));
 const tube=new T.LatheGeometry(points,12);tube.rotateX(PI/2);add(a,tube,mat.sleeve);
 cylinder(a,mat.glove,0,0,.014,.055,.085);
 cylinder(a,mat.black,0,0,.061,.07,.044);
 cylinder(a,mat.leather,0,0,.067,.072,.022);
 for(let i=0;i<2;i++)cylinder(a,mat.glove,0,0,.045+i*.033,.072,.005);
 block(a,mat.black,0,.069,.066,.059,.012,.037);
 for(let j=0;j<4;j++)block(a,mat.leather,-.019+.013*j,.076,.065,.006,.003,.022);
 combine(a);sleeves.push(a)
}
function fitSleeve(a,side,start){
 a.position.copy(start);
 const x=side<0?(p.w===0?-.616:-.47):MAX(.405,start.x+.21);
 armDelta.set(x,MIN(-.367,start.y-.13),-.052).sub(start);
 a.scale.z=armDelta.length();a.quaternion.setFromUnitVectors(localZ,armDelta.normalize())
}
function mountWeapon(k){
 const weaponPivot=socket(rig,'weaponPivot',0,0,0),body=createWeapon(k);
 body.name='weaponBody';weaponPivot.add(body);guns.push(body);
 const gripAnchor=socket(body,'gripAnchor',0,k===0?-.114:k===1?-.136:-.109,
  k===0?.098:k===1?.156:.241,k===2?-.68:-.22);
 const handguardAnchor=socket(body,'handguardAnchor',0,k===0?-.195:k===1?-.076:-.073,
  k===0?.112:k===1?-.251:-.185);
 const muzzlePoint=socket(body,'muzzlePoint',k===2?-.044:0,k===0?.009:k===1?.003:.008,
  k===0?-.1815:k===1?-.528:-.4745);
 const ejectPoint=socket(body,'ejectPoint',k===0?.04:k===1?.057:.084,
  k===1?.04:.012,k===0?-.006:k===1?-.055:.124);
 const glove=triggerGlove(k);gripAnchor.add(glove);
 const cuff=socket(gripAnchor,'wrist',.048,-.025,k===2?.124:.099);
 mounts.push({weaponPivot,body,gripAnchor,handguardAnchor,muzzlePoint,ejectPoint,cuff,glove,tip:muzzlePoint.position.z})
}
function setupArms(){
 tmpMuzzle=V();tmpEject=V();tmpEnd=V();tmpDir=V();armDelta=V();localZ=V(0,0,1);
 toolPos=V();toolRot=new T.Quaternion();wrist=V();
 geo.mitt=new T.SphereGeometry(1,9,6);
 for(let i=0;i<3;i++)mountWeapon(i);
 for(let i=0;i<3;i++)hardware(i);
 updateParts();hand=mounts[p.w].glove;
 off=G();off.name='supportHand';view.add(off);supportShape=supportGlove();off.add(supportShape);
 makeSleeve(1);makeSleeve(-1)
}
// Socket transforms in camera-local space, before the independent viewmodel projection.
function blendGrip(anchor,t,arc){
 if(t<=0)return;
 const item=anchor.parent;
 toolPos.copy(anchor.position).applyQuaternion(item.quaternion).add(item.position);
 toolRot.multiplyQuaternions(item.quaternion,anchor.quaternion);
 off.position.lerp(toolPos,t);off.position.y-=arc*4*t*(1-t);
 off.quaternion.slerp(toolRot,t)
}
function poseArms(k,r,t){
 const mount=mounts[k],guard=mount.handguardAnchor,grip=mount.gripAnchor;
 hand=mount.glove;
 wrist.copy(mount.cuff.position).applyQuaternion(grip.quaternion).add(grip.position)
  .applyQuaternion(rig.quaternion).add(rig.position);
 fitSleeve(sleeves[0],1,wrist);
 off.position.copy(guard.position).applyQuaternion(rig.quaternion).add(rig.position);
 off.quaternion.multiplyQuaternions(rig.quaternion,guard.quaternion);
 const carry=clamp(lift*1.72),edge=shoulder*shoulder*(3-2*shoulder);
 const s=carry*carry*(3-2*carry)*(1-edge);
 const reach=clamp(scannerWeight*1.65),taking=reach*reach*(3-2*reach);
 const wide=k===2?1.49:k===1?1:.97;
 
 supportShape.scale.x=wide+(1.42-wide)*taking+(.61-wide)*s*(1-taking);
 if(r>0){
  const m=magazines[k],pull=sin(PI*clamp((1-reloadT/reloadD-.69)/.23));
  toolPos.set(-.087-.051*pull,k===1?-.255:k===2?-.129:-.21,k===1?-.082:.134);
  toolPos.add(m.position).applyQuaternion(rig.quaternion).add(rig.position);
  off.position.lerp(toolPos,r);off.position.x-=.083*sin(PI*r);
  off.position.y-=.088*sin(PI*r);
  off.quaternion.slerp(rig.quaternion,r)
 }
 if(lift>0)blendGrip(lightGrip,s,.177);
 if(taking>0)blendGrip(scanGrip,taking,.098);
 if(throwT){
  const cast=clamp((.62-throwT)/.28);
  toolPos.set(-.265-.084*t,-.268+.264*t,-.44+.14*sin(PI*cast)-.33*t*cast);
  off.position.lerp(toolPos,t);off.rotation.x+=(-.97+1.49*cast)*t
 }else if(treating){
  const wrap=sin(PI*treating/.83),orbit=TAU*treating/.42;
  toolPos.set(-.118+.046*cos(orbit),-.18+.034*sin(orbit),-.453);
  off.position.lerp(toolPos,wrap);off.rotation.x-=.45*wrap;off.rotation.z+=.59*wrap
 }else if(climb){
  off.position.set(-.17,-.11+.17*sin(floorY*8),-.51);off.rotation.set(.34,0,.35)
 }
 wrist.set(-.058*supportShape.scale.x,-.039,.094).applyQuaternion(off.quaternion).add(off.position);
 fitSleeve(sleeves[1],-1,wrist)
}
function setupTools(){
 makeLantern();
 const vintage=!!prefabs.vintage_flashlight;
 lightGrip=socket(lantern,'lightGrip',0,vintage?.029:-.044,.012);
 scanGrip=socket(scanner,'detectorGrip',0,-.095,0);
 setupDischarge()
}
function placeTools(dt,b){
 const take=scannerOn&&!throwT&&!treating&&!reloadT&&!climb;
 scannerWeight=clamp(scannerWeight+(take?1:-1)*dt*4.9);
 const u=scannerWeight*scannerWeight*(3-2*scannerWeight);
 scanner.visible=scannerWeight>0;
 scanner.position.set((cam.aspect<1.3?-.196:-.248)+.009*sin(bob)*walking,-.109-.36*(1-u)+b,-.51+.134*(1-u));
 scanner.rotation.set(-.18-.7*(1-u),.33,.047*sin(worldTime*2.7)+walking*.051*cos(bob));
 metalBolt.visible=throwT>.34
}
function cylinder(parent,m,x,y,z,r,len){let a=add(parent,geo.tube,m,x,y,z);a.scale.set(r,len,r);a.rotation.x=PI*.5;return a}
const slides=[];
let needle,bandage,syringe;
function movingParts(a,k){
 const slide=G();slides.push(slide);
 if(!k){
  block(slide,mat.metal,0,.005,.024,.069,.047,.259);
  for(let j=0;j<7;j++)block(slide,mat.black,0,.008,.072+j*.011,.071,.038,.004,.18);
  block(slide,mat.black,0,.014,.162,.024,.032,.024,-.3)
 }else if(k===1){
  block(slide,mat.chrome,.053,.041,.046,.023,.025,.146);
  block(slide,mat.chrome,.074,.044,.096,.056,.019,.027);
  for(let j=0;j<4;j++)block(slide,mat.black,.09,.039+j*.004,.096,.021,.002,.029)
 }else{
  for(const s of [-1,1]){
   cylinder(slide,mat.leather,s*.044,.014,.148,.029,.106);
   cylinder(slide,mat.chrome,s*.044,.014,.198,.032,.017)
  }
 }
 combine(slide);a.add(slide)
}
function firstAid(){
 bandage=G();syringe=G();off.add(bandage,syringe);
 const cotton=std(0xcbbfa6,{map:mat.glove.map});
 cylinder(bandage,cotton,0,.087,0,.048,.095);
 for(let i=0;i<5;i++)cylinder(bandage,mat.sleeve,0,.087,-.04+.018*i,.0485,.002);
 cylinder(bandage,mat.black,0,.087,.048,.017,.002);
 cylinder(syringe,cotton,0,.078,0,.016,.14);cylinder(syringe,mat.blood,0,.078,0,.017,.056);
 cylinder(syringe,mat.chrome,0,.078,-.093,.003,.055);cylinder(syringe,mat.chrome,0,.078,.084,.026,.008);
 for(const a of [bandage,syringe]){combine(a);a.visible=false}
}
function actionPose(dt,k,r){
 const lower=swap?sin(PI*swap/.38):0,wrap=treating?sin(PI*treating/.83):0;
 const stage=reloadT?1-reloadT/reloadD:0,drop=clamp((stage-.1)/.23),insert=clamp((stage-.41)/.26);
 const m=drop*drop-insert*(2-insert);
 const pull=sin(PI*clamp((stage-.69)/.23));
 slides[k].position.z=(k===2?.107:.068)*pull+recoil*(k===2?0:.044);
 slides[k].position.y=k===2?.087*pull:0;
 magazines[k].position.set(m*(stage<.37?.034:-.09),-m*(k===1?.37:.25),m*(stage<.37?.138:.067));
 magazines[k].rotation.x=m*(stage<.37?.75:-.42);magazines[k].visible=stage<.33||stage>.41;
 rig.position.y-=lower*.54+wrap*.15+(climb?.43:0);rig.rotation.x-=.62*lower+.37*wrap;
 rig.rotation.z+=.14*pull;rig.position.z+=.043*pull;
 bandage.visible=!!(wrap&&wrapMode);syringe.visible=!!(wrap&&!wrapMode);

 const strafe=clamp(axisX+(keys.KeyD?1:0)-(keys.KeyA?1:0),-1,1);
 lean+=(strafe-lean)*(1-Math.exp(-dt*9));
 rig.rotation.z-=lean*.126*(1-zoom);rig.position.x-=lean*.029*(1-zoom);
 rig.position.y+=handTilt*.026*sin(bob*2);rig.rotation.y+=handTilt*.083*cos(bob);
 rig.rotation.x+=handTilt*.058*sin(2*bob)+.008*walking*sin(bob);
 needle.rotation.z=1.12-2.24*clamp(1-nearest/(p.kit===3?32:23));
}
function createWeapon(k){
 let a=G(),m=mat.metal,b=mat.black,c=mat.chrome,w=mat.wood,mag=G();a.add(mag);magazines.push(mag);
 if(!k){
 block(a,m,0,-.013,0,.066,.077,.326);block(a,b,0,-.097,.087,.063,.151,.093,-.24);
 block(a,mat.leather,0,-.106,.094,.069,.139,.088,-.24);
 cylinder(a,b,0,.009,-.105,.029,.153);
 for(let i=0;i<9;i++)block(a,b,0,.002,.078+i*.008,.069,.046,.003,.16);
 block(a,b,0,.037,.113,.057,.016,.025);block(a,c,0,.039,-.128,.01,.023,.013);
 block(mag,b,0,-.186,.116,.066,.018,.099)
 }else if(k===1){
 // Folding triangular stock, secured alongside the receiver.
 cylinder(a,m,-.058,.019,.063,.008,.348);
 block(a,m,-.058,-.025,.063,.016,.016,.354,-.222);
 block(a,b,-.058,-.028,-.106,.032,.129,.026,-.075);
 block(a,m,-.054,.003,.232,.029,.067,.028);
 for(let i=0;i<5;i++)block(a,b,-.073,-.065+.019*i,-.107,.006,.007,.024);
 block(a,m,0,-.019,.044,.094,.119,.403);cylinder(a,m,0,.038,.045,.049,.405);
 block(a,b,0,-.119,.15,.062,.154,.083,-.24);block(a,w,0,-.028,-.235,.092,.096,.221);
 for(let i=0;i<5;i++)block(a,b,0,.001,-.15-i*.037,.095,.028,.013);
 cylinder(a,m,0,.034,-.256,.026,.185);cylinder(a,b,0,.004,-.38,.023,.195);
 cylinder(a,m,0,.003,-.481,.034,.094);
 block(a,b,0,.054,-.371,.026,.125,.043);block(a,c,0,.118,-.371,.007,.024,.019);
 block(a,b,0,.088,.015,.082,.021,.067);for(let i of [-1,1])block(a,m,i*.033,.103,.015,.014,.026,.057);
 for(let i=0;i<4;i++)block(mag,mat.leather,0,-.1-i*.064,-.048-.008*i*i,.076,.085,.118,.24*i);
 for(let i=0;i<3;i++){cylinder(a,b,(i-1)*.025,.064,.148,.008,.181)}
 block(a,b,.048,.04,.064,.006,.034,.221);
 }else{
 for(let i of [-1,1]){cylinder(a,m,i*.044,.008,-.155,.044,.629);cylinder(a,c,i*.044,.008,-.453,.046,.016);cylinder(a,b,i*.044,.008,-.47,.038,.009);block(a,b,i*.044,.042,.148,.025,.054,.074,-.4)}
 block(a,w,0,-.048,-.161,.145,.05,.29);block(a,m,0,-.013,.126,.159,.119,.198);
 block(a,w,0,-.082,.223,.099,.149,.136,-.71);block(a,b,0,.054,-.116,.016,.014,.68);block(a,mat.fire,0,.071,-.439,.009,.023,.015)
 }
 if(k===1){
 for(let side of [-1,1]){block(a,c,side*.042,.031,.067,.006,.003,.302);for(let j=0;j<6;j++)block(a,b,side*.049,.013,.03+j*.021,.004,.046,.006,.22)}
 for(let j=0;j<10;j++)block(a,b,0,.084,.085+j*.014,.041,.009,.006);
 block(a,b,0,.083,.203,.074,.013,.025);block(a,c,0,.079,.13,.008,.003,.091);
 }
 for(let s of [-1,1]){block(a,b,s*(k===2?.06:.023),k===1?.061:.043,k===1?.184:.142,.015,.028,.028);block(a,mat.sight,s*(k===2?.06:.023),k===1?.067:.043,k===1?.201:.158,.009,.009,.004)}
 armoryDetails(a,k,m,b,c);
 if(!k)block(mag,b,0,-.116,.104,.051,.143,.067,-.24);
 if(k)block(a,m,0,-.094,.076,.013,.046,.012,-.31);
 for(let s of [-1,1])block(a,c,s*(k===1?.043:k?.073:.031),k===1?.048:.021,.018,.006,.006,k?.27:.23,0,0,s*.71);
 for(let s of [-1,1]){
  const sx=s*(k===2?.081:k?.048:.035);
  for(let j=0;j<3;j++){
   block(a,c,sx,.014-j*.009,.049+j*.054,.006,.012,.014);
   block(a,b,sx+s*.003,.014-j*.009,.049+j*.054,.002,.003,.011,.38)
  }
  block(a,c,sx*.88,k===1?.061:.027,.032,.006,.005,k===1?.303:.19,0,0,s*.71);
  if(k===1)for(let j=0;j<4;j++)block(mag,m,s*.039,-.124-j*.048,-.041-j*j*.006,.008,.01,.101,.21*j);
  if(k===2)for(let j=0;j<9;j++)block(a,b,s*.071,-.048,-.077-j*.021,.009,.039,.006,-.28)
 }
 if(!k)for(let j=0;j<5;j++)block(mag,b,0,-.145-j*.009,.149,.063,.003,.014);
 block(a,b,0,-.064,.026,k?.017:.01,.064,.013,-.27);
 const guardZ=k===1?.066:k===2?.11:.004,guardY=k===1?-.125:k===2?-.127:-.094;
 block(a,b,0,guardY,guardZ,.023,.012,k===2?.119:.083);
 block(a,b,0,guardY+.024,guardZ-(k===2?.056:.039),.022,.052,.013,-.19);
 if(k===2)block(a,w,0,-.139,.287,.097,.097,.125,-.54);
 combine(mag);combine(a,mag);movingParts(a,k);return a
}
let fieldLight,shaft,motes,lantern,lightOn=false,lift=0,shoulder=0;
let previousYaw=0,previousPitch=0,lagX=0,lagY=0,fault=0,clack=0,nextBlink=5,nearPower=1,axisMinusZ,beamDir,warmBeam,fullBeam;
const chargeLabels=Array.from({length:101},(_,i)=>' · ⚡'+i+'%');
function changeCell(){
 if(!p.cells||p.charge>99)return false;
 p.cells--;p.charge=100;fault=0;clack=0;nextBlink=5;play('pick',.36);save();return true
}
function replaceCell(){
 const msg=changeCell()?'Новая батарея • 100%':p.charge>99?'Батарея полная':'Нет батареек';
 if(panel){renderPanel();txt('msg',msg)}else notify(msg)
}
function lightState(dt){
 if(lightOn){
  p.charge=MAX(0,p.charge-dt*.077);
  if(!p.charge&&!changeCell()){lightOn=false;notify('Батарея села • купите новую на стоянке',4)}
  if(p.charge<20&&(nextBlink-=dt)<=0){fault=.17;clack=.48;nextBlink=rr(5,14)}
 }
 fault=MAX(0,fault-dt);clack=MAX(0,clack-dt);
 const damp=Math.exp(-dt*12);
 lagX=clamp(lagX*damp-turn(p.yaw-previousYaw)*.47,-.194,.194);
 lagY=clamp(lagY*damp-(pitch-previousPitch)*.47,-.144,.144);
 previousYaw=p.yaw;previousPitch=pitch
}
function aimBeam(dt,u,edge){
 const tap=clack?sin(clack*PI/.48)*sin(clack*31):0;
 const swing=walking*(.011+.032*handTilt);
 const ax=lagX+sin(bob)*swing+sin(worldTime*1.94)*.004+.028*recoil+.032*tap;
 const ay=lagY+cos(2*bob)*swing*.61+sin(worldTime*2.7)*.006+.087*recoil-.038*handTilt+.047*tap;
 lantern.rotation.y-=ax;lantern.rotation.x+=ay;lantern.position.y+=tap*.018;

 fieldLight.position.set(-.195-edge*.04,-.125+.06*edge,-.29).applyQuaternion(cam.quaternion).add(cam.position);
 beamDir.set(ax+.0195-edge*.002,ay+.0125,-1).normalize().applyQuaternion(cam.quaternion);
 fieldLight.target.position.copy(fieldLight.position).addScaledVector(beamDir,10);
 shaft.position.copy(fieldLight.position);shaft.quaternion.setFromUnitVectors(axisMinusZ,beamDir);
 let d=rayWall(cam.position.x,cam.position.y,cam.position.z,beamDir.x,beamDir.y,beamDir.z,2.5);
 if(beamDir.y<-.01)d=MIN(d,(cam.position.y-floorY)/-beamDir.y);
 nearPower+=(.105+.895*clamp(d/2.5)**2-nearPower)*(1-Math.exp(-dt*26));
 const strength=u*(fault>.015&&sin(fault*86)>-.31?.13:1)*(p.charge>0?1:0);
 fieldLight.color.copy(fullBeam).lerp(warmBeam,clamp(1-p.charge/20));
 fieldLight.intensity=strength*nearPower*(p.zone?8.3:9.6);
 shaft.children[0].material.uniforms.amount.value=strength*(p.zone?.018:.009)*nearPower;
 motes.rotation.z=.13*worldTime;motes.position.y=.044*sin(worldTime*.62);motes.material.opacity=.58*strength
}
function toggleLight(){
 if(!lightOn&&!p.charge&&!changeCell())return notify('Нет заряда • батарейки у торговца');
 lightOn=!lightOn;
 $('light').classList.toggle('on',lightOn);$('light').setAttribute('aria-pressed',String(lightOn));
 play('ui',.18,lightOn?1.26:.78)
}
function makeLantern(){
 lantern=G();view.add(lantern);
 const old=prefabs.vintage_flashlight;
 if(old){
  const shell=old.scene.clone();
  shell.scale.setScalar(.91);shell.rotation.y=PI;shell.position.set(0,-.045,0);
  shell.traverse(q=>{if(q.isMesh){
   const src=q.material;
   q.material=src.transparent?plain(0xfff6cc):std(0xc3bca7,{map:src.map,metalnessMap:src.metalnessMap,roughnessMap:src.roughnessMap,normalMap:src.normalMap,normalScale:new T.Vector2(.65,.65),metalness:.82,roughness:.72,envMapIntensity:.85})
  }});
  lantern.add(shell);
  // Clamped aluminium bezel with heat fins around the old reflector.
  cylinder(lantern,mat.metal,0,.052,-.136,.045,.089);
  for(let i=0;i<5;i++)cylinder(lantern,mat.chrome,0,.052,-.171+i*.011,.047,.0035);
  cylinder(lantern,mat.black,0,.052,-.178,.046,.017);
  cylinder(lantern,mat.fire,0,.052,-.188,.039,.006);
  cylinder(lantern,mat.metal,0,.052,-.018,.021,.172);
  for(let i=0;i<13;i++)cylinder(lantern,mat.black,0,.052,-.082+i*.011,.022,.003);
  const ringY=old?.052:0,ringR=old?.046:.06;
  for(let j=0;j<16;j++){
   const a=j*PI/8;
   block(lantern,mat.metal,cos(a)*ringR,ringY+sin(a)*ringR,old?-.155:-.126,.006,.007,.035,0,.12,a)
  }
  block(lantern,mat.black,0,ringY+(old?.023:.044),.015,.026,.014,.065);
  for(let i=0;i<6;i++)block(lantern,mat.metal,0,ringY+(old?.031:.052),-.006+i*.008,.018,.004,.004);
  combine(lantern)
 }else{
  cylinder(lantern,mat.metal,0,0,0,.043,.249);
  cylinder(lantern,mat.black,0,0,-.115,.06,.073);
  cylinder(lantern,mat.fire,0,0,-.154,.047,.005);
  for(let i=0;i<5;i++)cylinder(lantern,mat.chrome,0,0,-.148+i*.012,.061,.003);
  for(let i=0;i<12;i++)cylinder(lantern,mat.black,0,0,-.061+i*.014,.044,.005);
  cylinder(lantern,mat.chrome,0,0,.124,.045,.015);
  block(lantern,mat.leather,0,.044,-.05,.023,.012,.034);
  const ringY=old?.052:0,ringR=old?.046:.06;
  for(let j=0;j<16;j++){
   const a=j*PI/8;
   block(lantern,mat.metal,cos(a)*ringR,ringY+sin(a)*ringR,old?-.155:-.126,.006,.007,.035,0,.12,a)
  }
  block(lantern,mat.black,0,ringY+(old?.023:.044),.015,.026,.014,.065);
  for(let i=0;i<6;i++)block(lantern,mat.metal,0,ringY+(old?.031:.052),-.006+i*.008,.018,.004,.004);
  combine(lantern)
 }
 const glass=add(lantern,geo.ball,plain(0xffecb9,{transparent:true,opacity:.73}),0,old?.052:0,old?-.19:-.157);
 glass.scale.set(old?.04:.048,old?.04:.048,.009);
 // Constant light count avoids shader variants on every switch.
 // r146: one shadowless spot, one attenuation evaluation, two lobes.
 axisMinusZ=V(0,0,-1);beamDir=V();warmBeam=C(0xffb978);fullBeam=C(0xfff2d5);
 T.ShaderChunk.lights_pars_begin=T.ShaderChunk.lights_pars_begin.replace(
 'return smoothstep( coneCosine, penumbraCosine, angleCosine );',
 'return .21 * smoothstep(coneCosine,penumbraCosine,angleCosine) + .79 * smoothstep(.986, .9985, angleCosine);');
 fieldLight=new T.SpotLight(0xfff2d5,0,32,.391,.69,1.35);
 fieldLight.castShadow=false;scene.add(fieldLight,fieldLight.target);
 shaft=G();scene.add(shaft);beamRotation=new T.Quaternion().setFromEuler(new T.Euler(.012,-.02,0,'YXZ'));
 // Radial falloff on depth-tested sections. One draw call for the whole volume.
 const verts=[],uv=[],indices=[];
 for(let i=0;i<14;i++){
  const t=(i+.5)/14,z=.32+11*t*t,r=.06+z*.237,b=4*i;
  verts.push(-r,-r,-z,r,-r,-z,r,r,-z,-r,r,-z);
  uv.push(-1,-1,1,-1,1,1,-1,1);indices.push(b,b+1,b+2,b,b+2,b+3)
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(verts,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(indices);
 const fogMat=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{amount:{value:0}},
 vertexShader:'varying vec2 v;varying float fade;void main(){v=uv;fade=1.+position.z*.082;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;varying float fade;uniform float amount;void main(){float a=max(0.,1.-dot(v,v));gl_FragColor=vec4(.98,.91,.72,a*a*fade*amount);}'});
 add(shaft,geom,fogMat);
 const dots=new Float32Array(64*3);
 for(let i=0;i<dots.length;i+=3){let z=rr(.46,7.8),r=z*.18*sqrt(rnd()),a=rr(0,TAU);dots[i]=r*cos(a);dots[i+1]=r*sin(a);dots[i+2]=-z}
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.BufferAttribute(dots,3));
 motes=new T.Points(cg,new T.PointsMaterial({map:glowTex,color:0xffe6bb,size:.033,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 shaft.add(motes);shaft.visible=lantern.visible=false
}
function drawLight(dt,b){
 lightState(dt);
 lift=clamp(lift+(lightOn?1:-1)*dt*3.25);
 const carry=scannerOn||throwT>0||treating>0||!!climb||reloadT>0;
 shoulder=clamp(shoulder+(carry?1:-1)*dt*5.7);
 const u=lift*lift*(3-2*lift),edge=shoulder*shoulder*(3-2*shoulder);
 lantern.visible=lift>0;shaft.visible=lift>0;
 if(!lift){fieldLight.intensity=0;return}
 const reach=clamp(cam.aspect/1.82,.83,1),x=(-.213-.324*edge+sin(bob)*.006*walking)*reach;
 const y=-.146+b*.55-.37*(1-u)+.094*edge-.055*zoom,z=-.535+.19*(1-u)+.038*edge;
 lantern.position.set(x,y,z);
 lantern.rotation.set(-.56*(1-u)+.045,.04*(1-u)-.09,.04+.53*(1-u)+edge*.18);

 aimBeam(dt,u,edge);
}
function buildHands(){
 handsCam=new T.PerspectiveCamera(54,innerWidth/innerHeight,.014,5);
 unit=new T.HemisphereLight(0xc7c8c0,0x545450,1);view.add(unit);let keyL=new T.DirectionalLight(0xe1dbd6,1.13);keyL.position.set(-3,4,-1);view.add(keyL,keyL.target);
 bulletLight=new T.PointLight(0xffa43b,0,2);bulletLight.castShadow=false;view.add(bulletLight);
 rig=G();view.add(rig);
 setupArms();
 scanner=G();view.add(scanner);
 block(scanner,mat.sleeve,0,0,0,.144,.186,.078);block(scanner,mat.black,0,.022,.04,.119,.113,.01);let face=add(scanner,geo.plane,plain(0xffffff,{map:tex(canvas(128,115,(c,w,h)=>{c.fillStyle='#80965e';c.fillRect(0,0,w,h);c.strokeStyle='#253328';c.lineWidth=3;for(let i=1;i<=3;i++){c.beginPath();c.arc(64,68,i*19,3.54,5.88);c.stroke()}c.font='bold 22px monospace';c.fillStyle='#1c2718';c.fillText('ДП-9',39,98)}))}),0,.027,.049);face.scale.set(.099,.094,1);
 led=add(scanner,geo.ball,plain(0xbce078),.038,-.06,.044);led.scale.setScalar(.012);
 let antenna=add(scanner,geo.rod,mat.chrome,-.049,.135,0);antenna.scale.set(.0065,.118,.0065);
 for(let i=0;i<6;i++)block(scanner,mat.black,-.035+i*.011,-.059,.04,.004,.029,.008);
 for(let x of [-.059,.059])for(let y of [-.079,.078])cylinder(scanner,mat.chrome,x,y,.041,.004,.006);
 for(let i=0;i<5;i++)cylinder(scanner,mat.metal,-.049,.101+i*.006,0,.011,.004).rotation.x=0;
 block(scanner,mat.leather,.072,.036,0,.012,.042,.029);
 for(let i=0;i<6;i++)block(scanner,mat.black,.073,-.074+i*.013,.002,.009,.005,.064);
 for(let j=0;j<3;j++)block(scanner,mat.chrome,.003+.009*j,.08,.045,.004,.012,.003);
 block(scanner,mat.leather,-.074,-.021,0,.013,.129,.072);
 combine(scanner,led);firstAid();
 needle=G();needle.position.set(0,.018,.051);scanner.add(needle);
 block(needle,mat.blood,0,.018,0,.0028,.037,.002);
 metalBolt=G();off.add(metalBolt);cylinder(metalBolt,mat.chrome,0,.095,-.038,.017,.155);cylinder(metalBolt,mat.chrome,0,.095,-.119,.03,.027);
 setupTools()
}
function updateHands(dt){
 if(swap){
  swap=MAX(0,swap-dt);
  if(swap<=.19&&nextGun!==-1){p.w=nextGun;nextGun=-1}
 }
 treating=MAX(0,treating-dt);
 zoom+=(+(aimed&&!reloadT&&!throwT)-zoom)*MIN(1,dt*11);recoil=MAX(0,recoil-dt*4.9);
 const k=p.w,move=walking*clamp(1-zoom),a=sin(bob)*.017*move,b=abs(cos(bob))*.016*move;
 const r=reloadT>0?sin(PI*(1-reloadT/reloadD)):0,t=throwT?sin(PI*throwT/.62):0,s=running&&move>.1?1:0;handTilt+=(s-handTilt)*MIN(1,dt*9);
 const restY=k===1?.162:k===0?.102:.134;
 const sight=p.optic[k]?(k===1?.145:.101):k===1?.13:k===2?.084:.052;
 const depth=k===0?.789:k===1?.871:.81;
 rig.position.set(((k===0?.194:.225)+a)*(1-zoom)+r*.049,
  -restY+(restY-sight)*zoom+b-.035*handTilt+recoil*.022-r*.079-.07*t,
  -depth+recoil*.049+handTilt*.042+.05*zoom);
 rig.rotation.set(.052*(1-zoom)+recoil*.153+r*.29-.195*handTilt,
  .146*(1-zoom)+a*1.25+r*.39+handTilt*.41,-.047*(1-zoom)-r*.53+handTilt*.225+a);
 for(let i=0;i<3;i++)guns[i].visible=i===k;

 actionPose(dt,k,r);placeTools(dt,b);drawLight(dt,b);poseArms(k,r,t);
 led.material.color.setHex(scannerOn&&nearest<(p.kit===3?32:23)&&clickT>.08+nearest*.031?0xf9ff61:0x493a18);

 let f=74-zoom*(40+p.optic[k]*1.3);if(abs(cam.fov-f)>.08){if(abs(cam.fov-f)>6)lastCullX=999;cam.fov=f;cam.updateProjectionMatrix()}
 syncHandsCamera();updateDischarge(dt,k)
}
const parts=[],upgradeKeys=['dmg','speed','optic'],muzzleSpeed=[185,340,143],modShot=['quiet_pm','brake_ak','brake_saw'];
function capacity(i){return weapons[i][1]+p.speed[i]*(i===1?5:i===0?2:0)}
function bulletSpeed(i){return muzzleSpeed[i]*(1+p.dmg[i]*.16)}
function workbench(){
 let out='<p>Три уровня на узел. Цена указана за следующий уровень.</p>';
 for(let k=0;k<3;k++){
  const w=weapons[k];
  out+='<h3>'+w[0]+'　•　'+Math.round(w[2]*(1+.22*p.dmg[k]))+(k===2?' × 9':'')+' урона　'+Math.round(bulletSpeed(k))+' м/с　'+capacity(k)+' патр.　'+(w[4]/(1+.19*p.speed[k])).toFixed(2)+' с</h3><div class="smith">';
  for(let j=0;j<3;j++){
   let v=p[upgradeKeys[j]][k],name=j===0?k?'Усиленный ствол':'Усиленный затвор':j===1?k===2?'Экстрактор':'Магазин':k?'ДТК и коллиматор':'ПБС и коллиматор';
   const hint=j===0?'Урон +22%, скорость +16%':j===1?(k===2?'Извлечение гильз':k?'+5 патронов':'+2 патрона')+' • темп +19%':'Отдача −16%, точнее в прицеле';
   out+='<button data-cmd="up'+j+k+'" '+(v===3?'disabled class="built"':'')+'>'+name+'　'+v+'/3<small>'+hint+'</small><b>'+(v===3?'Установлено':310+220*v+' ₽')+'</b></button>'
  }
  out+='</div>'
 }
 return out
}
function hardware(k){
 const a=guns[k],core=G(),clip=G(),optic=G(),m=mat.metal,b=mat.black,c=mat.chrome;
 a.add(core,optic);(k===2?a:magazines[k]).add(clip);
 parts.push(core,clip,optic);
 const z=[-.182,-.516,-.477][k],y=k===1?.101:.057;
 for(let d of [-1,1]){
  const x=k===2?.044*d:0;
  if(k===2||d>0){
   cylinder(core,c,x,k===0?.009:k===1?.003:.008,z+.016,k===2?.047:.035,.069);
   cylinder(optic,b,x,k===0?.009:k===1?.003:.008,z-.064,k===2?.046:.041,k===0?.177:.121);
   for(let j=0;j<4;j++)cylinder(optic,m,x,k===0?.009:k===1?.003:.008,z-.035-j*.019,k===2?.048:.043,.006)
  }
  block(core,m,d*(k===2?.079:k?.048:.035),.001,.061,.009,.045,.171);
  for(let j=0;j<6;j++)block(core,c,d*(k===2?.084:k?.054:.041),.011,.029+j*.017,.004,.026,.004,.21);
  block(optic,m,.043*d,y+.042,.092,.012,.071,.036);
  if(k===2)for(let i=0;i<3;i++)cylinder(clip,mat.wood,d*.088,.009,.067+i*.046,.022,.04)
 }
 if(k!==2){
  block(clip,mat.leather,0,k?-.351:-.211,k?-.15:.12,k?.085:.076,k?.113:.059,.109,k?.54:.25);
  block(clip,b,0,k?-.397:-.237,k?-.18:.13,.091,.022,.134,k?.54:.25)
 }
 block(optic,b,0,y,.09,.106,.019,.119);block(optic,m,0,y+.078,.095,.089,.012,.038);
 cylinder(optic,mat.fire,0,y+.044,.1,.004,.008);
 for(let side of [-1,1]){
  for(let n=0;n<3;n++)block(optic,m,side*.05,y+.041,.08+n*.012,.008,.049,.004);
  block(clip,b,side*(k===1?.043:.034),k===1?-.352:k===2?.019:-.209,k===1?-.159:.122,.012,.013,.092);
  cylinder(core,c,side*(k===2?.069:.025),.01,z-.004,.006,.02)
 }
 for(const part of [core,clip,optic])combine(part)
}
function updateParts(){
 for(let k=0;k<3;k++)for(let j=0;j<3;j++){
  const part=parts[3*k+j],level=p[upgradeKeys[j]][k];
  if(part)part.visible=level>0;
  if(j===2)muzzleDepth(k)
 }
}
// Время пролёта считается по отрезкам. Статичную стену ищем один раз при выстреле.
let roundID=0,lastHit=-1;
const rounds=Array.from({length:48},()=>({active:false,x:0,y:0,z:0,dx:0,dy:0,dz:0,speed:0,limit:0,d:0,gun:0,id:0,damage:0,pellet:0,target:null}));
const smokePool=[];
let puffIndex=0,flashTime=0,triggerPending=false;
function setupDischarge(){
 flash=sprite(view,0,0,0,0xffd787,.24,.92);
 flash.visible=false;flash.material.depthTest=true;
 for(let i=0;i<6;i++){
  const mesh=sprite(scene,0,0,0,0xc0bbae,.064,.23);
  mesh.material.blending=T.NormalBlending;mesh.visible=false;
  smokePool.push({mesh,t:0,dx:0,dy:0,dz:0})
 }
}
// Keep the presentation FOV fixed while giving every socket a true world matrix.
// The independent depth pass and the world camera now project the same point to the same pixel.
function syncHandsCamera(){
 handsCam.position.copy(cam.position);handsCam.quaternion.copy(cam.quaternion);
 if(handsCam.fov!==cam.fov||handsCam.aspect!==cam.aspect){
  handsCam.aspect=cam.aspect;handsCam.fov=cam.fov;handsCam.updateProjectionMatrix()
 }
 view.position.copy(cam.position);view.quaternion.copy(cam.quaternion);
 const s=viewSpread/cam.projectionMatrix.elements[5];
 view.scale.set(s,s,1)
}
function muzzleDepth(k){
 const m=mounts[k],z=k===0?-.182:k===1?-.516:-.477;
 m.muzzlePoint.position.z=p.optic[k]?z-.064-(k===0?.177:.121)*.5:
   p.dmg[k]?z+.016-.069*.5:m.tip;
 if(k===2)m.muzzlePoint.position.x=p.clip[k]%2?.044:-.044
 if(k===0)m.handguardAnchor.position.set(0,p.speed[0]?-.255:-.195,p.speed[0]?.129:.116)
}
function showFlash(k){
 flash.position.copy(tmpMuzzle);view.worldToLocal(flash.position);
 bulletLight.position.copy(flash.position);
 const dim=p.optic[k]&&k===0,sz=dim?.085:k===2?.35:k===1?.26:.19;
 flash.scale.set(sz,sz,1);flash.visible=true;flashTime=.042;
 bulletLight.intensity=dim?.21:1.04
}
function updateDischarge(dt,k){
 if(flashTime>0){
  flashTime=MAX(0,flashTime-dt);flash.visible=flashTime>0;
  if(flash.visible){
   flash.position.copy(mounts[k].muzzlePoint.position).applyQuaternion(rig.quaternion).add(rig.position);
   bulletLight.position.copy(flash.position);flash.material.opacity=clamp(flashTime*32);
  }else bulletLight.intensity=0
 }
 for(let i=0;i<smokePool.length;i++){
  const s=smokePool[i];if(s.t<=0)continue;
  const a=s.mesh;s.t=MAX(0,s.t-dt);a.visible=s.t>0;
  a.position.x+=s.dx*dt;a.position.y+=s.dy*dt;a.position.z+=s.dz*dt;
  a.material.opacity=.22*s.t/.31;
  const size=.059+(.31-s.t)*.64;a.scale.set(size,size,1)
 }
}
function discharge(k){
 const mount=mounts[k],active=mount.body;
 if(k===2)mount.muzzlePoint.position.x=p.clip[k]%2?-.044:.044;
 syncHandsCamera();
 mount.weaponPivot.updateWorldMatrix(true,false);active.updateMatrixWorld(true);
 mount.muzzlePoint.getWorldPosition(tmpMuzzle);
 mount.ejectPoint.getWorldPosition(tmpEject);
 showFlash(k);flash.material.opacity=.94;
 const puff=smokePool[puffIndex++%smokePool.length];
 puff.t=.31;puff.mesh.position.copy(tmpMuzzle);puff.mesh.visible=true;
 puff.mesh.scale.set(.059,.059,1);puff.mesh.material.opacity=.22;
 tmpDir.set(0,0,-1).applyQuaternion(rig.quaternion).applyQuaternion(cam.quaternion);
 puff.dx=tmpDir.x*.45;puff.dy=.28+tmpDir.y*.45;puff.dz=tmpDir.z*.45;
 const casing=fx[fxCursor++%20],shell=casing.mesh;
 shell.position.copy(tmpEject);shell.visible=true;shell.material.color.setHex(k===2?0xa64a24:0xd9ac63);
 shell.scale.set(k===2?.013:.008,k===0?.036:k===1?.061:.073,k===2?.013:.008);
 tmpDir.set(2.16,1.58,.22).applyQuaternion(rig.quaternion).applyQuaternion(cam.quaternion);
 casing.x=tmpDir.x;casing.y=MAX(.85,tmpDir.y+.36);casing.z=tmpDir.z;casing.t=.82
}
// Camera ray uses the same blocking volumes and target radii as the moving rounds.
function sightRange(k,o,d,q){
 q.target=null;
 let limit=rayWall(o.x,o.y,o.z,d.x,d.y,d.z,k===2?24:60);
 if(d.y<-.001){
  const level=p.zone?0:grade(o.x,o.z);
  let t=(level-o.y)/d.y;
  if(!p.zone&&o.x< -120&&abs(o.z)>120){
   for(let j=0;j<4;j++)t=(grade(o.x+d.x*t,o.z+d.z*t)-o.y)/d.y
  }
  if(t>0&&t<limit)limit=t
 }
 const denom=MAX(.01,d.x*d.x+d.z*d.z);
 for(let j=0;j<enemies.length;j++){
  const e=enemies[j];if(e.zi!==p.zone||e.hp<=0)continue;
  const x=e.x-o.x,z=e.z-o.z,t=(d.x*x+d.z*z)/denom;
  if(t<=0||t>=limit)continue;
  const h=o.y+d.y*t;
  if(h<0||h>e.h*e.a.scale.y+e.a.position.y+.06)continue;
  const r=e.r+(opt.touch?.037:.012)*MIN(10,t);
  if((x-d.x*t)**2+(z-d.z*t)**2<r*r){limit=t;q.target=e}
 }
 return limit
}
function launchRound(k,index,dir){
 const origin=cam.position,q=rounds[roundID++%rounds.length];
 const distance=sightRange(k,origin,dir,q);
 tmpEnd.copy(origin).addScaledVector(dir,distance);
 q.active=true;q.x=tmpMuzzle.x;q.y=tmpMuzzle.y;q.z=tmpMuzzle.z;q.id=p.shots;q.gun=k;q.pellet=index;
 const dx=tmpEnd.x-q.x,dy=tmpEnd.y-q.y,dz=tmpEnd.z-q.z;
 q.limit=MAX(.00001,sqrt(dx*dx+dy*dy+dz*dz));
 q.dx=dx/q.limit;q.dy=dy/q.limit;q.dz=dz/q.limit;q.d=0;
 q.speed=bulletSpeed(k);q.damage=weapons[k][2]*(1+p.dmg[k]*.22);
 if(!index)tracer(q.x,q.y,q.z,tmpEnd.x,tmpEnd.y,tmpEnd.z,.009)
}
function advanceRounds(dt){
 for(let i=0;i<rounds.length;i++){
  const q=rounds[i];if(!q.active)continue;
  const start=q.d,k=q.gun;
  let end=MIN(q.limit,start+q.speed*dt),victim=null,head=false;
  for(let j=0;j<enemies.length;j++){
   const e=enemies[j];if(e.zi!==p.zone||e.hp<=0)continue;
   const x=e.x-q.x,z=e.z-q.z;let t=(q.dx*x+q.dz*z)/MAX(.01,q.dx*q.dx+q.dz*q.dz);
   if(e===q.target&&end===q.limit&&t>end)t=end;
   if(t<=start||t>end)continue;
   const height=q.y+q.dy*t,hmax=e.h*e.a.scale.y+e.a.position.y;
   if(height<0||height>hmax+.06)continue;
   const r=e.r+(opt.touch?.037:.012)*MIN(10,t);
   if((x-q.dx*t)**2+(z-q.dz*t)**2<r*r){end=t;victim=e;head=height>hmax*.76}
  }
  const x=q.x+end*q.dx,y=q.y+end*q.dy,z=q.z+end*q.dz;

  q.d=end;
  if(victim){
   q.active=false;const e=victim;e.hp-=q.damage*(head?1.78:1)*(k===2?clamp(1-end/31,.32,1):1);e.hurt=.21;e.alert=6;
   slide(e,q.dx*.09,q.dz*.09);spark(x,y,z,0xa84825,4);if(e.hp<=0)death(e);
   if(lastHit!==q.id){lastHit=q.id;p.hits++}hitT=.14
  }else if(end>=q.limit){q.active=false;if(end<45&&q.pellet<3)spark(x,y,z,0xffc86b,3)}
 }
}

function aimRay(){
 let cp=cos(pitch);v3.set(sin(p.yaw)*cp,sin(pitch),-cos(p.yaw)*cp)
}
function shoot(){
 if(swap||treating||climb||cool>0||reloadT>0||stun>0||throwT>0||!playing)return;
 let k=p.w,w=weapons[k];if(!p.clip[k]){reload();return}
 p.clip[k]--;p.shots++;cool=w[3];const damp=1-.16*p.optic[k];recoil=(k===1?.63:1)*damp;play(p.optic[k]?modShot[k]:w[5],.83,rr(.95,1.04));shake=(k===2?.05:.019)*damp;
 noiseX=p.x;noiseZ=p.z;noiseZone=p.zone;noiseUntil=worldTime+(p.optic[k]?.38:1.55);
 let top=.16*(aimed?.65:1),target=null,up=0,across=0;
 for(let n=0,e;n<enemies.length;n++)if((e=enemies[n]).hp>0&&e.zi===p.zone){
 let dx=e.x-p.x,dz=e.z-p.z,d=MAX(.02,sqrt(dx*dx+dz*dz));if(d<22)e.alert=5;
 let ax=turn(Math.atan2(dx,-dz)-p.yaw),ay=Math.atan2(e.h*e.a.scale.y*.64+e.a.position.y-1.6-floorY-jumpY,d)-pitch,err=sqrt(ax*ax+ay*ay);
 if(opt.help&&err<top&&visible(e.x,e.z,e.h*.68,d)){target=e;top=err;up=ay;across=ax}
 }
 if(target){const s=opt.touch?.53:.29;p.yaw+=across*s;pitch+=up*s;cam.rotation.set(cam.rotation.x+up*s,cam.rotation.y-across*s,cam.rotation.z,'YXZ')}
 discharge(k);
 v3.set(0,0,-1).applyQuaternion(cam.quaternion);
 launchRound(k,0,v3);
 if(k===2){
  const spread=.079*(aimed?1-.12*p.optic[k]:1);
  for(let i=1;i<9;i++){
   tmpDir.set(v3.x+rr(-spread,spread),v3.y+rr(-spread,spread),v3.z+rr(-spread,spread)).normalize();
   launchRound(k,i,tmpDir)
  }
 }
 pitch=MIN(1.33,pitch+(k===2?.074:k===1?.012:.028)*(aimed?.46:1)*damp);p.yaw+=rr(-.009,.009)*damp
}
function reload(){
 let w=weapons[p.w];if(swap||treating||climb||reloadT||throwT||!playing||p.clip[p.w]>=capacity(p.w))return;
 if(!p.ammo[p.w]){notify('Нет патронов • смените оружие',1);cool=.35;return}
 reloadD=reloadT=w[4]/(1+.19*p.speed[p.w]);aimed=false;play(reloadNames[p.w],.75,1+.19*p.speed[p.w])
}
function switchGun(k){if(k===p.w||swap||climb||treating||throwT||!playing)return;reloadT=0;aimed=false;nextGun=k;swap=.38;cool=MAX(cool,swap);play('ui',.21)}
function toss(){
 if(swap||climb||treating||throwT||reloadT||stun||!playing)return;throwT=.62;aimed=false
}
function castBolt(){
 let b=bolts[bCursor++%bolts.length],a=b.mesh;a.visible=true;aimRay();
 a.position.set(p.x-.18*cos(p.yaw),1.41+floorY+jumpY,p.z-.18*sin(p.yaw));b.t=1.85;b.x=v3.x*15;b.z=v3.z*15;b.y=v3.y*15+2
}
function jump(){if(!climb&&jumpY===0&&energy>=14&&!stun&&playing){energy-=14;jumpV=5.1}}
function heal(anti=false){
 if(!playing)return;
 if(anti){if(!p.anti)return notify('Антирада нет');p.anti--;p.immune=85;p.dose=rad=0;notify('Антирад • защита на 85 с')}
 else{if(climb||throwT||reloadT||treating||swap)return notify('Руки заняты');if(p.hp>=100)return notify('Здоровье в норме');if(!p.med)return notify('Аптечек нет');p.med--;p.hp=MIN(100,p.hp+54);burn=0;wrapMode=false;treating=.83;aimed=false;notify('Аптечка  +54')}
 play('ui');save()
}
function damage(n,armor=false){
 if(!playing||p.hp<=0)return;
 if(n>3&&lightOn)fault=.146;
 if(armor){
  const blockRate=(p.armor>0?protection[p.suit]:0);
  const absorbed=MIN(p.armor,n*blockRate);p.armor-=absorbed;
  n=MAX(0,n-absorbed-(hasArt(5)?n*.15:0));
  if(n>3&&rnd()<.29)p.bleed=24
 }
 p.hp=MAX(0,p.hp-n);hurtT=.4;shake=MAX(shake,.047);
 if(p.hp<=0){p.falls++;if(inFrame){playing=false;pendingDeath=true}else openPanel('death')}
}
function nearCamp(){return abs(p.x+9)<5&&abs(p.z-33)<4.56}
function covered(){for(let i=0;i<safePosts.length;i++){const a=safePosts[i];if(abs(p.x-a.x)<3&&abs(p.z-a.z)<3)return true}return abs(p.x+250)<3.35&&abs(p.z+246)<3.3||abs(p.x-235)<9.2&&abs(p.z+235)<6.2||abs(p.x-235)<14.8&&abs(p.z-236)<1.2||!!p.zone||nearCamp()||(abs(p.x-8)<3.9&&abs(p.z-7.9)<2.78)}
function scan(dt){
 let nearestA=Infinity;nearest=90;nearHazard=null;clickT-=dt;
 for(let i=0;i<artifacts.length;i++){const a=artifacts[i];
 if(a.zi!==p.zone)continue;let d=dist(p.x,p.z,a.x,a.z),found=p.gone&(1<<a.i);if(!found&&d<nearest)nearest=d;
 a.mesh.visible=!!(scannerOn&&!found&&d<(p.kit===3?11:7.8));if(a.mesh.visible){a.mesh.rotation.y+=dt*(1.6+a.kind*.17);a.halo.material.opacity=.58+.22*sin(worldTime*3.1+i);a.mesh.position.y=.54+sin(worldTime*2)*.112}
 }
 if(scannerOn&&nearest<(p.kit===3?32:23)&&clickT<=0){clickT=.125+nearest*.043;play('detector',.38,1.28-nearest*.016)}
 for(let i=0;i<anom.length;i++){const a=anom[i];
 a.cd=MAX(0,a.cd-dt);a.hit=MAX(0,a.hit-dt);if(a.zi!==p.zone)continue;
 let d=dist(p.x,p.z,a.x,a.z);a.a.visible=d<37;if(!a.a.visible)continue;
 if(d<nearestA&&d<6.4){nearHazard=a;nearestA=d}
 const disabled=a.cd>0;
 a.field.visible=!disabled;a.g.visible=!disabled;a.m.opacity=disabled?.065:.33+.19*sin(worldTime*(a.k===1?29:4));a.a.rotation.y+=dt*(a.k===1?3:.84);
 if(!disabled){
 a.field.position.y=.25+.42*sin(worldTime*(a.k===1?25:3.3)+a.x);a.field.rotation.z=cos(worldTime*4+a.z)*.18;if(a.k===2)a.field.scale.y=1.6+abs(sin(worldTime*6+a.x))*.69
 if(d<1.6&&!a.hit){
 a.hit=1.56;play(hazardSounds[a.k],.86);damage(hazardDamage[a.k]);spark(a.x,.74,a.z,hitColors[a.k],14);
 if(a.k===1&&lightOn)fault=.265;
 if(!a.k){slide(p,(p.x-a.x)/MAX(.12,d)*2.18,(p.z-a.z)/MAX(.12,d)*2.18);jumpV=4.2}
 else if(a.k===1)stun=.48;else burn=3
 }
 }
 }
 const bg=p.zone?1.05:dist(p.x,p.z,-232,235)<18?1.38:dist(p.x,p.z,30,-12)<12?.46:dist(p.x,p.z,-31,2)<12?.28:dist(p.x,p.z,1,-71)<14?.65:.025;
 p.immune=MAX(0,p.immune-dt);p.filter=MAX(0,p.filter-dt);p.boost=MAX(0,p.boost-dt);
 rad=bg*(p.immune?.04:1)*(p.filter?.25:1)*(hasArt(3)?.6:1);radT-=dt;
 p.dose=clamp(p.dose+dt*(rad-.04),0,100);
 if(p.bleed){const loss=MIN(dt,p.bleed);p.bleed-=loss;damage(loss*.62)}
 if(p.dose>40&&!p.immune)damage((p.dose-40)*.014*dt);
 if(radT<=0&&rad>.08){play('geiger',.26);radT=rr(.21,.64)/rad}
 if(rad>.25)damage(rad*dt*.69);
 if(burn>0){damage(3*MIN(dt,burn));burn=MAX(0,burn-dt)}
 stun=MAX(0,stun-dt)
}


let stationPos={x:-9,z:30.3},boxPos={x:7.9,z:7.12},gatePos={x:31,z:-10},tapePos={x:1,z:-41.8},dataPos={x:0,z:-22.6},exitPos={x:0,z:24.83},goal=stationPos;
const refuge=[...safePosts,boxPos,stationPos,gatePos,{x:-250,z:-246},{x:235,z:-233},{x:233,z:236}];
function save(){if(inFrame){pendingSave=true;return}if(p.hp>0){
 if(climb)put(key,{...p,x:TX,z:TZ+(p.deck?2.54:3.72)});else put(key,p)
 }}
function checkProgress(){
 if(!p.active||p.q>3)return;
 if(p.q===1)p.done=!!(p.bag[0]+p.bag[1])
}
function objective(){
 checkProgress();if(p.zone){goal=p.active&&p.q===3&&!p.done?dataPos:exitPos;return goal===dataPos?'Забрать контейнер в архиве':'Выйти на поверхность'}
 goal=stationPos;
 if(wave>0&&!covered()){
  let close=Infinity;
  for(let i=0;i<refuge.length;i++){const a=refuge[i],d=dist(a.x,a.z,p.x,p.z);if(d<close){goal=a;close=d}}
  return 'Укрыться под крышей или в Х-9'
 }
 if(relayGoals[p.relayTarget]){goal=relayGoals[p.relayTarget];return 'Последняя смена • '+relays[p.relayTarget][2]}
 if(p.q>3){goal=null;return 'Исследуйте сектор • КПК по радару'}
 if(!p.active)return 'Подойти к терминалу на стоянке';
 if(p.done)return 'Вернуться к торговцу';
 if(p.q===0){goal=boxPos;return 'Осмотреть ящик под навесом КПП'}
 if(p.q===1){let best=1e3;for(let e of artifacts){if(e.zi||e.kind>1||p.gone&(1<<e.i))continue;let d=dist(e.x,e.z,p.x,p.z);if(d<best){best=d;goal=e}}return 'Найти артефакт с детектором'}
 if(p.q===2){let left=bridgeLeft();goal=tapePos;if(left){for(let e of enemies)if(e.group&&e.hp>0){goal=e;break}}return left?'Зачистить мост • осталось '+left:'Забрать кассету под пролётом'}
 goal=gatePos;return 'Войти в Х-9 под подстанцией'
}
function findAction(){
 let best=99,item=null;
 for(let a of interactive){if(a.zi!==p.zone)continue;
 if(a.id==='eventLoot'){const ev=a.i?p.drop:p.raid;if(!ev.active||ev.t>0)continue}
 if(a.id==='blackbox'&&((p.proof|p.closed)&64))continue;
 if(climb||a.id==='ladder'&&p.deck||a.id==='down'&&!p.deck||
    a.id==='cache'&&!(a.i===5&&tasked(5)&&!achieved(5))&&(!!(p.caches&(1<<a.i))||p.deck!==(a.i===2)))continue;
 if(a.id==='artifact'&&!artifacts[a.i].mesh.visible||a.id==='loot'&&!enemies[a.i].drop.visible)continue;
 let d=dist(a.x,a.z,p.x,p.z);if(d>a.r||d>=best)continue;
 if(a.id==='gate'&&p.z< -10.77||a.id==='dealer'&&p.z<28.65)continue;
 item=a;best=d
 }
 return item
}
function act(){
 if(!playing)return;let a=findAction();
 if(!a){if(covered()&&wave>0)notify('Укрытие надёжно');else if(nearHazard)notify('Бросьте болт в центр аномалии');else notify('Подойдите ближе',1);return}
 let t=a.id,i=a.i;
 if(t==='relay'){if(p.relayTarget===i)p.relayTarget=-1;p.signal|=1<<i;play('pick');save();return openPanel('guide',1)}
 if(t==='blackbox'){if(!tasked(6))return notify('Самописец • заказ на доске у торговца');return proof(6)}
 if(t==='eventLoot'){
  (i?p.drop:p.raid).active=false;placeEvents();
  if(i){p.med+=2;p.anti++;p.supplies[3]++;notify('Аптечки ×2 • фильтр • антирад')}
  else{p.ammo[1]+=45;p.cash+=280;p.supplies[5]++;notify('АКС +45 • хвост • 280 ₽')}
  play('pick');return save()
 }
 if(t==='cache'&&i===5&&tasked(5)&&(p.caches&32))return proof(5);
 if(t==='cache')return findCache(i);
 if(t==='ladder'||t==='down'){
  if(throwT||reloadT||swap||treating)return notify('Руки заняты');
  climb=p.deck?-1:1;p.x=TX;p.z=TZ+(p.deck?2.54:3.72);p.yaw=0;pitch=0;
  jumpY=jumpV=0;aimed=fireHold=false;return
 }
 if(t==='bench')return openPanel('dealer',3);
 if(t==='dealer'||t==='stash'||t==='radio'){openPanel(t);return}
 if(t==='gate'||t==='exit'){travel(1-p.zone);return}
 if(t==='box'){if(p.q===0&&p.active){p.done=true;notify('Пломба № 09 • доложите торговцу')}else notify('Груз опечатан. Связь со стоянкой через КПК')}
 if(t==='artifact'){
 if(i===15&&tasked(2)&&!achieved(2)){p.gone|=1<<i;p.taken++;artifacts[i].mesh.visible=false;return proof(2)}
 let k=artifacts[i].kind;p.bag[k]++;p.gone|=1<<i;p.taken++;artifacts[i].mesh.visible=false;
 notify(arts[k]+'  •  '+prices[k]+' ₽');checkProgress()
 }
 if(t==='tape'){if(p.q===2&&p.active&&!bridgeLeft()){p.done=true;notify('Кассета с записью получена')}else notify(bridgeLeft()?'Сначала зачистите мост':'Самописец • задание у торговца')}
 if(t==='data'){if(p.q===3&&p.active){p.done=true;notify('Контейнер данных в рюкзаке')}else notify('Контейнер опечатан. Нужен заказ торговца')}
 if(t==='loot'){let e=enemies[i];p.supplies[e.k===0?5:4]++;if(e.k===2)p.supplies[i%2?7:6]++;e.drop.visible=false;if(i<29)p.looted|=1<<i;else p.looted2|=1<<(i-29);let k=e.k===0?0:e.k===1?2:1,amount=[8,18,4][k];p.ammo[k]+=amount;p.cash+=45;if(i%4===0)p.med++;
 notify(weapons[k][0]+'  +'+amount+' • 45 ₽ • '+goods[e.k?4:5]+(i%4===0?'   •   аптечка':''))}
 play('pick',.3);save()
}
function clearTimers(){triggerPending=false;flashTime=0;flash.visible=false;bulletLight.intensity=0;
 for(const f of smokePool){f.t=0;f.mesh.visible=false}stride=0;callDelay=8;for(const q of rounds)q.active=false;treating=swap=climb=floorY=0;nextGun=-1;p.deck=false;aimed=fireHold=false;zoom=reloadT=throwT=stun=jumpY=jumpV=burn=pitch=0;energy=100;for(let list of [tracers,fx,bolts])for(let f of list){f.t=0;f.mesh.visible=false}}
function syncZone(){
 floorY=p.deck?DECK:p.zone?0:grade(p.x,p.z);
 previousYaw=p.yaw;previousPitch=pitch;lagX=lagY=0;nearPower=1;
 shadowDirty=true;
 zone=zones[p.zone];zones[0].visible=!p.zone;zones[1].visible=!!p.zone;sky.visible=!p.zone;
 for(let e of enemies){
 e.a.visible=e.hp>0;
 if(!killed(e.index)&&e.hp<=0){e.hp=e.max;e.a.scale.set(1,1,1);e.x=e.ox;e.z=e.oz;e.a.visible=true;e.alert=0;e.a.position.set(e.x,0,e.z)}
 if(killed(e.index)){
  const pt=p.fallen[e.index];
  e.hp=0;
  if(Array.isArray(pt)&&pt.length===3&&pt.every(Number.isFinite))layDown(e,pt[0],pt[1],pt[2]);
  else layDown(e,e.ox,e.oz,e.period)
 }else{e.body.visible=e.drop.visible=false}
 }
 fogNow();amb()
 if(mode==='play'){cam.position.set(p.x,1.6+floorY,p.z);cam.rotation.set(pitch,-p.yaw,0,'YXZ');updateHands(0)}
 placeEvents();
}
function travel(n){
 resetInput();playing=false;mode='transition';$('fade').style.opacity=1;
 setTimeout(()=>{clearTimers();p.zone=n;if(n&&p.q===3)p.entered=true;p.x=n?0:31;p.z=n?22.2:-7.9;p.yaw=n?0:PI;
 mode='play';playing=true;orientation();syncZone();save();notify(n?'Лаборатория Х-9  •  высокий фон':'Тихая полоса  •  подстанция');$('fade').style.opacity=0;hud()},310)
}
const htmlBtn=(label,action,price='',s='')=>'<button data-cmd="'+action+'" class="'+s+'">'+label+(price?'<b>'+price+'</b>':'')+'</button>';
function tabs(names){$('tabs').innerHTML=names.map((n,i)=>htmlBtn(n,'tab'+i,'',i===section?'on':'')).join('')}
function report(){return '<div class="grid"><p>В секторе <b>'+Math.floor(p.time/60)+' мин '+Math.floor(p.time%60)+' с</b></p><p>Устранено <b>'+p.kills+'</b></p><p>Точность <b>'+Math.round(p.hits/MAX(1,p.shots)*100)+'%</b></p><p>Артефактов <b>'+p.taken+'</b></p><p>Падений <b>'+p.falls+'</b></p><p>Пережито выбросов <b>'+p.waves+'</b></p></div>'}
function slider(id,label,min,max){
 return '<label class="slider">'+label+'<input type="range" min="'+min+'" max="'+max+'" step="5" data-opt="'+id+'" value="'+Math.round(opt[id]*100)+'"><output>'+Math.round(opt[id]*100)+'%</output></label>'
}
$('body').oninput=e=>{
 const el=e.target,k=el.dataset.opt;if(!k)return;
 opt[k]=el.valueAsNumber/100;el.nextElementSibling.textContent=el.value+'%';padSize();put(cfgkey,opt)
};
// Field guide plate made from the same ground placement and geometry as combat.
// Render once on demand, without moving live enemies or changing player progress.
let remainsPlate;
function showRemains(canvasEl){
 const c=canvasEl.getContext('2d');
 if(remainsPlate){c.drawImage(remainsPlate,0,0);return}
 const a=V(),b=V(),d=V(),normal=V(),keyLight=V(-.4,.85,-.35).normalize();
 for(let k=0;k<3;k++){
  const body=remains[k].clone(),base=k*320,faces=[];
  layDown({body,zi:0,a:{},token:{},drop:{position:V()},index:0},0,0,.26);
  body.updateMatrixWorld(true);
  c.fillStyle='#242d29';c.fillRect(base+2,0,316,212);
  c.fillStyle='#101612';c.beginPath();c.ellipse(base+154,103,k?127:111,39,-.18,0,TAU);c.fill();
  for(const mesh of body.children){
   const geom=mesh.geometry,pos=geom.attributes.position,ix=geom.index.array;
   for(let j=0;j<ix.length;j+=3){
    a.fromBufferAttribute(pos,ix[j]).applyMatrix4(mesh.matrixWorld);
    b.fromBufferAttribute(pos,ix[j+1]).applyMatrix4(mesh.matrixWorld);
    d.fromBufferAttribute(pos,ix[j+2]).applyMatrix4(mesh.matrixWorld);
    T.Triangle.getNormal(a,b,d,normal);
    if(normal.y*.78+normal.z*.63<=0)continue;
    const light=.64+MAX(0,normal.dot(keyLight))*1.65;
    const color='#'+mesh.material.color.clone().multiplyScalar(light).convertLinearToSRGB().getHexString();
    faces.push({z:.78*(a.y+b.y+d.y)+.63*(a.z+b.z+d.z),color,points:[a.clone(),b.clone(),d.clone()]})
   }
  }
  faces.sort((a,b)=>a.z-b.z);
  for(const f of faces){
   c.fillStyle=c.strokeStyle=f.color;c.lineWidth=.65;c.beginPath();
   for(const v of f.points)c.lineTo(base+166+v.x*137,101+(.78*v.z-.63*v.y)*137);
   c.closePath();c.fill();c.stroke()
  }
  c.font='bold 22px K9,sans-serif';c.textAlign='center';c.fillStyle='#f4c283';
  c.fillText(['ПЁС','ЗОМБИ','БАНДИТ'][k],base+160,195)
 }
 remainsPlate=canvasEl
}
function renderPanel(){
 const body=$('body');let s='',title='',w=weapons[p.w],q=p.q;checkProgress();$('tabs').innerHTML='';show('close',!['end','death','result'].includes(panel));txt('money',p.cash+' ₽');
 if(panel==='dealer'){
 title='Торговец • Стоянка';tabs(['Задания','Припасы','Продать','Верстак','Доска']);
 if(!section){s='<h3>'+(q===4?'Свободная игра':'0'+(q+1)+' / 04   '+qnames[q])+'</h3>';
 if(q===4)s+='<p>Данные доставлены. Дорога на выход открыта.</p>'+htmlBtn('Подвести итоги','end');
 else s+='<p>'+voiceText['q'+(q+1)+'_begin']+'</p><p>Награда <b>'+rewards[q]+' ₽</b></p>'+(p.active?p.done?htmlBtn('Сдать задание','finish'):'<p>В работе • '+objective()+'</p>'+htmlBtn('Повторить сообщение','replay'):htmlBtn('Взять задание','accept'))}
 if(section===1){s='<div class="grid">'+weapons.map((w,i)=>htmlBtn(w[0]+' × '+[24,60,10][i],'buy'+i,[85,160,125][i]+' ₽')).join('')+htmlBtn('Аптечка  × 1','buy3','145 ₽')+htmlBtn('Антирад  × 1','buy4','115 ₽')+htmlBtn('Броня до 100','buy5','220 ₽')+'</div><p>Запас патронов  '+p.ammo.join(' / ')+' • Аптечки '+p.med+' • Антирад '+p.anti+'</p>'+stock()}
 if(section===1)s+=htmlBtn('Батарейка фонаря · в запасе '+p.cells,'getCell','90 ₽');
 if(section===2)s='<p>Укажите артефакт для продажи. Последний квестовый экземпляр остаётся в рюкзаке.</p><div class="grid">'+arts.map((n,i)=>htmlBtn(n+'  ×'+p.bag[i],'sell'+i,prices[i]+' ₽')).join('')+'</div>';
 if(section===2)s+='<h3>Хабар</h3><div class="grid gear">'+goods.map((n,i)=>htmlBtn(n+' ×'+p.supplies[i],'trade'+i,sellAt[i]+' ₽')).join('')+'</div>';
 if(section===3){title='Оружейный верстак';s=workbench()}
 if(section===4)s=board(true);
 }else if(panel==='stash'){
 title='Личный ящик';tabs(['Оставить','Забрать']);s='<p>Количество в рюкзаке и в ящике. За раз перемещается один предмет.</p><div class="grid">'+locker.map((n,i)=>htmlBtn(n,'move'+i,(i<3?p.bag[i]:i===3?p.med:i===4?p.anti:i<8?p.bag[i-2]:p.supplies[i-8])+' / '+p.store[i])).join('')+'</div>'
 }else if(panel==='radio'){
 title='Радиоприёмник';s='<h3>148.60 МГц  •  Дежурная частота</h3><p>'+weatherName()+' • '+(wave?'Тревога. Оставайтесь под крышей.':'До следующего выброса около '+Math.ceil(405-p.clock)+' с.')+'</p><p>'+objective()+'. Сигнал усиливается у цели. На частоте самописца импульсы учащаются по мере приближения к кассете.</p>'+(p.active&&q<4?htmlBtn('Подсказка торговца','replay'):'')+htmlBtn('Прослушать предупреждение','listen')
 }else if(panel==='pause'){
 title='КПК • Пауза';s='<h3>'+qnames[q]+'</h3><p>'+objective()+'</p><div class="grid">'+htmlBtn('Продолжить','resume')+htmlBtn('Рюкзак','pack')+htmlBtn('Карта и журнал','map')+htmlBtn('Настройки','opts')+htmlBtn('На стоянку','home')+htmlBtn('Сохранить и выйти','quit')+htmlBtn('Отправить баг / лог','report')+(q===4?htmlBtn('Завершить вылазку','end'):'')+'</div>';
 s+=htmlBtn('Вызовы и контракты','contracts',p.jobs.length+' / 2');
 }else if(panel==='prep'){
 title='Подготовка сектора';
 s='<h3>Один комплект на вылазку</h3><div class="grid kits">'+['ПМ • 24 патрона','АКС-74У • 60 патронов','Аптечка • 1 шт.','Усиленная батарея'].map((n,i)=>htmlBtn(n,'kit'+i,selectedKit===i?'✓':'○',selectedKit===i?'on':'')).join('')+'</div><p>'+(selectedKit===3?'Детектор слышит сигнал до 32 м и показывает артефакты с 11 м.':selectedKit===2?'В рюкзаке будет 4 аптечки.':'Запас патронов после выдачи — '+(p.ammo[selectedKit]+(selectedKit?60:24))+' шт.')+'</p>'+htmlBtn('Выйти в сектор','deploy','→','primary deploy')
 }else if(panel==='guide'){
 title='Полевой КПК';tabs(['Карта','Журнал','Кнопки','Угрозы',...(mode==='play'?['Рюкзак','Вызовы']:[])]);
 if(section===4&&mode==='play')s=packPanel();
 if(section===5&&mode==='play')s=board(false);
 if(!section)s='<div class="stage"><b>'+MIN(7,stepNo()+1)+' / 7 · '+qnames[q]+'</b> '+objective()+'</div><canvas id="map" width="1000" height="455"></canvas><div class="legend">◆ Цель　▲ Вы　•　Север сверху　•　X '+p.x.toFixed(1)+'　Z '+p.z.toFixed(1)+'</div>';
 if(!section)s+=(p.zone?'':'<p class="freq">● 1–3　Радиопосты · Последняя смена　/　КПК → Журнал</p>'+siteNames)+(mode==='play'?board(false):'');
 if(section===1)s=logBook()+"<details><summary style=\"cursor:pointer;color:#ecd6a5;padding:12px 0\">Модели CC0 · 26 файлов</summary><p>Quaternius · Kenney · Poly Haven и авторы из титров</p><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/quaternius-toonshootergamekit/models/ak/ak.glb\" target=\"_blank\" rel=\"noopener noreferrer\">ak.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/polyhaven-industrial-containers/models/barrel_03/barrel_03.glb\" target=\"_blank\" rel=\"noopener noreferrer\">barrel_03.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/kenney-survival-kit/models/bedroll_packed/bedroll_packed.glb\" target=\"_blank\" rel=\"noopener noreferrer\">bedroll_packed.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/kenney-survival-kit/models/box_large_open/box_large_open.glb\" target=\"_blank\" rel=\"noopener noreferrer\">box_large_open.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/characters_german_shepherd/characters_german_shepherd.glb\" target=\"_blank\" rel=\"noopener noreferrer\">characters_german_shepherd.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/characters_matt_single_weapon/characters_matt_single_weapon.glb\" target=\"_blank\" rel=\"noopener noreferrer\">characters_matt_single_weapon.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/characters_sam_single_weapon/characters_sam_single_weapon.glb\" target=\"_blank\" rel=\"noopener noreferrer\">characters_sam_single_weapon.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/characters_shaun_single_weapon/characters_shaun_single_weapon.glb\" target=\"_blank\" rel=\"noopener noreferrer\">characters_shaun_single_weapon.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/chest/chest.glb\" target=\"_blank\" rel=\"noopener noreferrer\">chest.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/quaternius-toonshootergamekit/models/debris_broken_car/debris_broken_car.glb\" target=\"_blank\" rel=\"noopener noreferrer\">debris_broken_car.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/polyhaven-industrial-containers/models/industrial_wall_lamp/industrial_wall_lamp.glb\" target=\"_blank\" rel=\"noopener noreferrer\">industrial_wall_lamp.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/9cfd381e85fd7903ac1bbe6d7cc5aeb16a085ddb/packs/kenney-factory-kit/models/lever_double/lever_double.glb\" target=\"_blank\" rel=\"noopener noreferrer\">lever_double.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/pallet_broken/pallet_broken.glb\" target=\"_blank\" rel=\"noopener noreferrer\">pallet_broken.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/9cfd381e85fd7903ac1bbe6d7cc5aeb16a085ddb/packs/kenney-factory-kit/models/pipe_large_valve/pipe_large_valve.glb\" target=\"_blank\" rel=\"noopener noreferrer\">pipe_large_valve.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/pistol/pistol.glb\" target=\"_blank\" rel=\"noopener noreferrer\">pistol.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/77343cac874f06b73d16ad0063339df7c9ca254c/packs/kenney-furniture-kit/models/radio/radio.glb\" target=\"_blank\" rel=\"noopener noreferrer\">radio.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/rifle/rifle.glb\" target=\"_blank\" rel=\"noopener noreferrer\">rifle.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/shotgun/shotgun.glb\" target=\"_blank\" rel=\"noopener noreferrer\">shotgun.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/polyhaven-industrial-containers/models/utility_box_01/utility_box_01.glb\" target=\"_blank\" rel=\"noopener noreferrer\">utility_box_01.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/vehicle_pickup/vehicle_pickup.glb\" target=\"_blank\" rel=\"noopener noreferrer\">vehicle_pickup.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/vehicle_truck/vehicle_truck.glb\" target=\"_blank\" rel=\"noopener noreferrer\">vehicle_truck.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/77343cac874f06b73d16ad0063339df7c9ca254c/packs/polyhaven-maritime-structures/models/vintage_flashlight/vintage_flashlight.glb\" target=\"_blank\" rel=\"noopener noreferrer\">vintage_flashlight.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/water_tower/water_tower.glb\" target=\"_blank\" rel=\"noopener noreferrer\">water_tower.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/zombie_basic/zombie_basic.glb\" target=\"_blank\" rel=\"noopener noreferrer\">zombie_basic.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/zombie_chubby/zombie_chubby.glb\" target=\"_blank\" rel=\"noopener noreferrer\">zombie_chubby.glb</a><a style=\"color:#e4b974;display:block;padding:7px\" href=\"https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/1be37e9207da9638286896439ddfb5a2f16475c9/packs/quaternius-zombieapocalypsekit/models/zombie_ribcage/zombie_ribcage.glb\" target=\"_blank\" rel=\"noopener noreferrer\">zombie_ribcage.glb</a></details>";
 if(section===2)s='<h3>Оружие</h3><p>Под навесом слева от торговца есть верстак. Улучшения также доступны при торговле. Шаги слышны на металле, асфальте и в траве.</p><h3>Замеры FPS</h3><p>F3 или счётчик FPS в настройках. ↑ показывает самый долгий кадр за интервал. Внизу указано время работы процессора в мс. GL включает отправку команд отрисовки, видеокарта выполняет их асинхронно.</p><h3>Телефон</h3><p>Слева движение, сильнее вперёд — бег. Справа обзор. Удерживайте огонь и ведите палец. Ладонь — действие, мишень — оптика, волны — детектор, стрелка вверх — прыжок. Кнопка фонаря над прицелом включает свет. Коснитесь боезапаса для смены ствола, радара для карты.</p><h3>Компьютер</h3><p>WASD — движение, Shift — бег, пробел — прыжок. Мышь — обзор, левая кнопка — огонь, правая — прицел. 1–3 — оружие, R — перезарядка, Q — болт, Tab — детектор, E — действие. 4 — бинт, 5 — армейская аптечка, 6 — энергетик, I — рюкзак, H — аптечка, X — антирад, M — карта, F — фонарик, F3 — FPS, Esc — пауза.</p>';
 if(section===3)s='<h3>Останки</h3><canvas id="remainsPlate" width="960" height="212" style="width:100%;display:block"></canvas><p>Метка над телом означает, что его можно обыскать. После обыска метка исчезнет.</p><h3>Аномалии</h3><p>Трамплин отбрасывает и снимает 28 HP. Электра оглушает и снимает 35 HP. Жарка снимает 24 HP и обжигает ещё 3 секунды. Цельтесь болтом в середину с 6–10 метров. После разрядки есть 3,5 секунды для прохода.</p><h3>Укрытия</h3><p>При выбросе бегите под навес КПП, на стоянку или в Х-9. Под крышей защита включается автоматически. В бункере принимайте антирад. Если заблудились, через паузу можно вернуться на стоянку.</p>'
 }else if(panel==='options'){
 title='Настройки';s='<div class="grid">'+htmlBtn('Звук','sound',opt.sound?'Вкл':'Выкл')+htmlBtn('Счётчик FPS','fps',opt.fps?'Вкл':'Выкл')+htmlBtn('Графика','quality',['Эконом','Баланс','Детали'][opt.quality])+htmlBtn('Управление','touch',opt.touch?'Сенсор':'ПК')+htmlBtn('Доводка','help',opt.help?'Вкл':'Выкл')+htmlBtn('Предел FPS','cap',opt.cap)+htmlBtn('Полный экран','full')+htmlBtn('Отправить баг / лог','report')+(existing?htmlBtn('Новая вылазка','erase'):'')+'</div>'+slider('sens','Обзор',40,200)+slider('ads','Прицел',40,200)+slider('buttons','Кнопки справа',85,120)+'<p>Сохранение — '+(safe?'в этом браузере':'в памяти вкладки')+'. Броня '+Math.ceil(p.armor)+'%.</p>'
 }else if(panel==='erase'){title='Сброс прогресса';s='<p>Начать заново? Текущее сохранение будет заменено.</p>'+htmlBtn('Начать заново','reset')+' '+htmlBtn('Отмена','opts')}
 else if(panel==='death'){title='Связь потеряна';s='<h3>Вас нашли у дороги</h3><p>Дежурный доставит вас на стоянку. Хабар и задания сохраняются.</p>'+report()+htmlBtn('Вернуться в сектор','revive')}
 else if(panel==='end'||panel==='result'){
 title=panel==='end'?'Данные доставлены':'Вылазка завершена';s='<h3>Тихая полоса • 07 / 07</h3><p>'+voiceText.q4_done+'</p>'+report()+'<div class="grid">'+(panel==='end'?htmlBtn('Завершить вылазку','finishRun'):htmlBtn('В главное меню','quit'))+htmlBtn('Свободная игра','free')+'</div>'
 }
 txt('title',title);body.innerHTML=s;body.scrollTop=0;show('tabs',!!$('tabs').children.length);if($('map'))drawMap();
 if(panel==='guide'&&section===3&&$('remainsPlate'))showRemains($('remainsPlate'));
}
function openPanel(type,tab=0){
 resetInput();playing=false;if(document.pointerLockElement)document.exitPointerLock();panel=type;orientation();section=tab;txt('msg','');renderPanel();show('panel',true);amb();if(mode==='play')save()
}
function lock(){if(!blocked&&!opt.touch&&!document.pointerLockElement)try{let prom=$('view').requestPointerLock();if(prom)prom.catch(()=>{})}catch{}}
function resume(){
 if(panel==='death'||panel==='end'||panel==='result')return;
 panel='';show('panel',false);if(mode==='play'){playing=true;orientation();startAudio();lock();hud();amb()}
}
function backToCamp(){p.zone=0;p.x=-7;p.z=33;p.yaw=0;clearTimers();syncZone();save()}
function returnMenu(){
 save();resetInput();playing=false;existing=true;mode='menu';show('panel',false);show('hud',false);show('home',true);$('visor').style.display='none';$('wound').style.opacity=0;txt('goLabel',p.finished?'Свободная игра':'Продолжить');menuView();panel='';orientation();amb()
}
function begin(){
 if(!booted)return;
 if(!p.zone&&!p.deck&&solid(p.x,p.z,.31,.12+grade(p.x,p.z))){p.x=-7;p.z=33;p.yaw=.19}
 startAudio();mode='play';playing=true;existing=true;p.finished=false;show('home',false);show('hud',true);show('panel',false);panel='';orientation();syncZone();lock();hud();notify(p.zone?'Лаборатория Х-9':p.time<2?'Терминал слева у навеса  •  '+(opt.touch?'ладонь':'E'):'Тихая полоса',3.3)
}
function cmd(a){
 const prevScroll=$('body').scrollTop;
 const i=+a.slice(-1),q=p.q;let message='';
 if(/^tuneRelay[0-2]$/.test(a)&&panel==='guide'&&mode==='play'){
  p.relayTarget=p.relayTarget===i?-1:i;save();resume();return
 }
 if((a==='silence'||a==='sellTape')&&mode==='play'&&panel==='guide'&&p.signal===7&&!p.ending){
  p.ending=a==='silence'?1:2;
  if(p.ending===1)p.med+=2;else p.cash+=650;
  play('pick');save();renderPanel();return
 }
 if(a==='report')return K9.report();
 if(a==='contracts')return openPanel('guide',5);
 if(/^(take|cash|skip)Job[0-6]$/.test(a))return changeJob(a.slice(0,-1),i);
 if(a==='getCell'&&panel==='dealer'){
  if(p.cash<90)return txt('msg','Не хватает денег');
  p.cash-=90;p.cells++;save();renderPanel();return
 }
 if(a==='replaceCell')return replaceCell();
 if(a.startsWith('tab'))return openPanel(panel,i);
 if(panel==='prep'&&!existing){
  if(a.startsWith('kit')){selectedKit=i;return renderPanel()}
  if(a==='deploy'){
   p.kit=selectedKit;if(p.kit<2)p.ammo[p.kit]+=p.kit?60:24;else if(p.kit===2)p.med++;
   save();return begin()
  }
 }
 if(a==='resume')return resume();
 if(a==='quit')return returnMenu();
 if(a==='home'||a==='revive'){if(a==='revive'){p.bleed=p.dose=p.boost=p.filter=0;p.hp=100;p.med=MAX(p.med,1);p.ammo[0]=MAX(p.ammo[0],24);p.clip[0]=8;p.w=0;p.anti=MAX(p.anti,1)}
 backToCamp();panel='';return resume()}
 if(a==='map')return openPanel('guide');
 if(a==='pack')return openPanel('guide',4);
 if(mode==='play'&&/^(use|med9|anti9|stock|trade|move|wear|suit|off|equip|tape9)/.test(a))return gearAction(a,i);
 if(a==='opts')return openPanel('options');
 if(a==='erase')return openPanel('erase');
 if(a==='reset'){p=fresh();updateParts();lastHit=-1;for(let e of enemies){e.hp=0;e.alert=0;e.cover=null}for(let h of anom)h.cd=h.hit=0;wave=0;clearTimers();syncZone();save();existing=false;selectedKit=0;if(lightOn)toggleLight();lift=shoulder=0;scannerOn=false;wave=0;
 menuView();$('visor').style.display='none';$('wound').style.opacity=0;
 noteT=spT=cool=hitT=hurtT=0;if(voice)try{voice.stop()}catch{}
 show('home',true);show('hud',false);txt('goLabel','Подготовка сектора');return openPanel('prep')}
 if(a==='full')return fullscreen();
 if(a==='accept'||a==='replay'){if(q===1&&(p.gone&511)===511&&!(p.bag[0]+p.bag[1]))p.gone&=~1;p.active=true;checkProgress();say('q'+(q+1)+'_begin');save();resume();return}
 if(a==='finish'&&p.active&&p.done&&q<4){
 if(q===1){let k=p.bag[0]?0:1;if(!p.bag[k])return;p.bag[k]--}
 p.cash+=rewards[q];p.q++;p.active=p.done=false;say('q'+(q+1)+'_done');save();if(q===3)return openPanel('end');message='Задание выполнено  •  +'+rewards[q]+' ₽'
 }
 if(a==='end')return openPanel('end');
 if(a==='finishRun'){p.finished=true;save();return openPanel('result')}
 if(a==='free'){p.finished=false;panel='';save();return resume()}
 if(a.startsWith('buy')){
 let cost=[85,160,125,145,115,220][i];if(p.cash<cost)message='Не хватает денег';else if(i===5&&p.armor>=100)message='Броня цела';else{p.cash-=cost;if(i<3)p.ammo[i]+=[24,60,10][i];if(i===3)p.med++;if(i===4)p.anti++;if(i===5)p.armor=100;message='Куплено • −'+cost+' ₽'}
 }
 if(a.startsWith('sell')){
 if(!p.bag[i])message='В рюкзаке пусто';else if(i<2&&p.q===1&&p.bag[0]+p.bag[1]===1)message='Оставьте артефакт для задания';
 else{p.bag[i]--;p.cash+=prices[i];message='Продано  •  +'+prices[i]+' ₽'}
 }
 if(a.startsWith('up')){
 let arr=p[upgradeKeys[+a[2]]],cost=310+arr[i]*220;
 if(arr[i]>=3)message='Максимальный уровень';else if(p.cash<cost)message='Не хватает денег';else{arr[i]++;p.cash-=cost;updateParts();play('forge',.78);message='Улучшение установлено'}
 }
 if(a==='listen'){say('warning');return resume()}
 if(panel==='options'){
 if(a==='cap'){opt.cap=opt.cap===60?120:60;slow=0;resFactor=1;resize()}
 else if(a==='quality'){opt.quality=(opt.quality+1)%3;resFactor=1;slow=0;resize()}
 else if(a in opt)opt[a]=!opt[a];updateOpts();startAudio()
 }
 play('ui',.21);txt('msg',message);if(mode==='play')save();renderPanel();if(a.startsWith('up'))$('body').scrollTop=prevScroll
}
$('panel').onclick=e=>{let b=e.target.closest('button[data-cmd]');if(b)cmd(b.dataset.cmd)};
$('close').onclick=resume;$('go').onclick=()=>existing?begin():openPanel('prep');$('guide').onclick=()=>openPanel('guide');$('settings').onclick=()=>openPanel('options');


let radar=$('radar').getContext('2d',{willReadFrequently:true}),frames=0,totalDt=0,fps=0,ms=0,wave=0,savedAt=0,menuAge=0,prevGoal=0;
const radarScale=4.7/1.8;
function surfacePlan(c){
 c.save();c.beginPath();for(const [x,z] of rim)c.lineTo(x,z);c.closePath();
 c.fillStyle='#283e36';c.fill();c.strokeStyle='#c48d46';c.lineWidth=2;c.stroke();c.clip();
 c.fillStyle='#414636';c.fillRect(-3.25,NORTH,8.5,EDGE-NORTH);
 c.fillRect(-204,-245,200,4);c.fillRect(-204,233,200,4);c.fillRect(4,-237,200,4);c.fillRect(4,229,200,4);
 c.fillStyle='#344c44';c.fillRect(20,-8,20,16);
 c.fillRect(-81,-19,24,15);c.beginPath();c.ellipse(-31,2,12,12,0,0,TAU);c.fill();
 c.fillStyle='#706b51';c.fillRect(-62,-41,124,2);c.strokeStyle='#c48d46';c.lineWidth=.85;c.strokeRect(16,12,24,26);
 c.fillRect(66.22,-45,.56,111);c.fillRect(67.78,-45,.56,111);
 c.restore()
}
function drawMap(){
 if(!p.zone)return fieldMap();
 const mapEl=$('map');mapEl.className='';mapEl.width=1000;const c=mapEl.getContext('2d');c.fillStyle='#1b211a';c.fillRect(0,0,1000,455);c.save();c.translate(500,p.zone?223:220);
 const sx=p.zone?7.4:418/(EDGE-NORTH),sz=sx;
 c.strokeStyle='#343f2f';c.lineWidth=1;for(let i=-500;i<520;i+=28){c.beginPath();c.moveTo(i,-225);c.lineTo(i,245);c.moveTo(-510,i);c.lineTo(520,i);c.stroke()}
 if(!p.zone){c.save();c.scale(sx,sz);surfacePlan(c);c.restore()}
 c.fillStyle='#706b51';for(let b of collisions[p.zone])c.fillRect(b.l*sx,b.n*sz,(b.r-b.l)*sx,(b.s-b.n)*sz);
 const marks=p.zone?[[0,24,'Выход'],[0,-22,'Архив'],[0,1,'Щитовая']]:
 [[-9,33,'Деревня'],[8,7,'КПП'],[31,-11,'Низина • Х-9'],[-30,4,'Роща'],[1,-41,'Ж/д мост'],...landmarks,[22,26,'АТП']];
 const offsets=[76,15,-42,5,-113,-176,-142,-59,157,83];
 c.font='bold 31px K9,sans-serif';
 for(let i=0;i<marks.length;i++){
  const a=marks[i],x=a[0]*sx,z=a[1]*sz,side=x<0?-1:1,dy=p.zone?z:offsets[i],end=side*(p.zone?95:230);
  c.strokeStyle='#aa9776';c.lineWidth=1.5;c.beginPath();c.moveTo(x,z);c.lineTo(end,dy);c.stroke();
  c.fillStyle=i<5?'#dfd4b1':'#f1cb85';c.fillRect(x-4,z-4,9,9);c.textAlign=side<0?'right':'left';c.fillText(a[2],end+side*9,dy+10,250)
 }
 objective();if(goal){c.save();c.translate(goal.x*sx,goal.z*sz);c.rotate(PI/4);c.strokeStyle='#f8b441';c.lineWidth=3;c.strokeRect(-10,-10,20,20);c.restore()}
 c.translate(p.x*sx,p.z*sz);c.rotate(p.yaw);c.fillStyle='#cdf6bf';c.beginPath();c.moveTo(0,-15);c.lineTo(10,9);c.lineTo(0,4);c.lineTo(-10,9);c.fill();c.restore()
}
const survey=[];
function chartSectors(){
 for(let n=0;n<2;n++)survey[n]=canvas(n?800:1400,n?800:1400,c=>{
 const sc=n?4:2,off=n?100:350;c.scale(sc,sc);c.translate(off,off);if(!n)surfacePlan(c);
  c.fillStyle='#756f52';
  for(let b of collisions[n])c.fillRect(b.l,b.n,MAX(.47,b.r-b.l),MAX(.47,b.s-b.n));
  if(!n)for(const m of district){c.fillStyle='#f1cb85';c.fillRect(m[0]-1.75,m[1]-1.75,3.5,3.5)}
 })
}
function drawRadar(){
 let c=radar;c.clearRect(0,0,270,270);c.save();c.translate(135,135);
 c.fillStyle='#101811dd';c.strokeStyle='#998861';c.lineWidth=4;c.beginPath();c.arc(0,0,130,0,TAU);c.fill();c.stroke();c.clip();c.lineWidth=1.5;
 c.strokeStyle='#515442';for(let i=1;i<=3;i++){c.beginPath();c.arc(0,0,38*i,0,TAU);c.stroke()}
 c.rotate(-p.yaw);let sc=p.zone?6.6:radarScale;c.save();c.scale(sc,sc);c.translate(-p.x,-p.z);
 const half=135/sc;
 const k0=p.zone?4:2,o=p.zone?100:350;c.drawImage(survey[p.zone],(o+p.x-half)*k0,(o+p.z-half)*k0,2*k0*half,2*k0*half,p.x-half,p.z-half,2*half,2*half);
 if(!p.zone)relayPins(c);
 c.restore();
 for(let e of enemies)if(e.hp>0&&e.zi===p.zone&&dist(e.x,e.z,p.x,p.z)<20){c.fillStyle='#ef7649';c.beginPath();c.arc((e.x-p.x)*sc,(e.z-p.z)*sc,6,0,TAU);c.fill()}
 c.fillStyle='#e2d7b4';c.font='bold 23px monospace';c.textAlign='center';c.fillText('С',0,-102);
 if(goal){
 let x=goal.x-p.x,z=goal.z-p.z,k=MIN(sc,107/MAX(1,sqrt(x*x+z*z)));c.translate(x*k,z*k);c.rotate(PI/4);c.strokeStyle='#ffc15d';c.lineWidth=4;c.strokeRect(-8,-8,16,16)
 }
 c.restore();c.fillStyle='#e2ecc1';c.beginPath();c.moveTo(135,118);c.lineTo(147,149);c.lineTo(135,143);c.lineTo(123,149);c.fill()
}
let hudAt=-Infinity,lastKnobX=0,lastKnobZ=0;
const radarState=new Float64Array(6+48*2);
radarState[0]=-1;
function radarChanged(){
 let dirty=radarState[0]!==p.zone||abs(radarState[1]-p.x)>.09||abs(radarState[2]-p.z)>.09||
  abs(radarState[3]-p.yaw)>.007||radarState[4]!== (goal?goal.x:999)||radarState[5]!== (goal?goal.z:999);
 if(dirty){radarState[0]=p.zone;radarState[1]=p.x;radarState[2]=p.z;radarState[3]=p.yaw}
 radarState[4]=goal?goal.x:999;radarState[5]=goal?goal.z:999;
 const sc=p.zone?6.6:radarScale;
 for(let i=0,j=6;i<enemies.length;i++,j+=2){
  const e=enemies[i],dx=e.x-p.x,dz=e.z-p.z,seen=e.hp>0&&e.zi===p.zone&&dx*dx+dz*dz<400;
  const x=seen?Math.round(dx*sc):999,z=seen?Math.round(dz*sc):999;
  if(radarState[j]!==x||radarState[j+1]!==z){dirty=true;radarState[j]=x;radarState[j+1]=z}
 }
 return dirty
}
function bar(n,t){
 const v=Math.round(clamp(t/100)*1000),el=$(n);
 if(el._v!==v){el._v=v;el.style.transform='scaleX('+v/1000+')'}
}
function hud(){
 const now=performance.now();if(now-hudAt<100)return;
 hudAt=now;
 if(joyId>=0&&(axisX!==lastKnobX||axisZ!==lastKnobZ)){
  $('knob').style.transform='translate('+axisX*38+'px,'+(-axisZ*38)+'px)';lastKnobX=axisX;lastKnobZ=axisZ
 }
 const o=objective(),k=p.w,tape=radioHUD();
 drawBearing();
 if(noteT>0)txt('notice',noticeText);
 if(spT>0)txt('speech',speechText);
 txt('channel',wave?'148.60 • СОС':tape?'148.60 • КАС':'148.60 МГц');
 txt('strength',Math.round(signal*100)+'%');
 txt('charge',chargeLabels[Math.ceil(p.charge)]);
 if($('light').classList.contains('on')!==lightOn){$('light').classList.toggle('on',lightOn);$('light').setAttribute('aria-pressed',lightOn?'true':'false')}
 txt('quest',qnames[p.q]+(goal?'  /  '+Math.ceil(dist(goal.x,goal.z,p.x,p.z))+' м':''));txt('objective',o);
 if(scanning>=0&&!wave)txt('objective',!scannerOn?'Включить детектор':walking>.05?'Остановитесь для замера':measureText[Math.floor(p.measure)]);
 bar('sta',energy);bar('hp',p.hp);bar('tail',p.hp);txt('health',Math.ceil(p.hp));txt('armor','◈'+Math.round(p.armor));
 show('filterRim',p.filter>0);
 txt('dose',p.bleed?'КРОВОТЕЧЕНИЕ • 4 / 5':stun?'ОГЛУШЕНИЕ':burn>0?'ОЖОГ  '+Math.ceil(burn)+' с':nearHazard?(nearHazard.cd>0?'БЕЗОПАСНО '+nearHazard.cd.toFixed(1)+' с':['ТРАМПЛИН','ЭЛЕКТРА','ЖАРКА'][nearHazard.k]):scannerOn&&nearest<(p.kit===3?32:23)?'СИГНАЛ '+nearest.toFixed(1)+' м':p.immune?'АНТИРАД '+Math.ceil(p.immune)+' с':p.filter?'ФИЛЬТР '+Math.ceil(p.filter)+' с':rad.toFixed(2)+' мЗв/с');
 txt('kits',p.med);txt('drugs',p.anti);txt('gun',weapons[k][0]);txt('loaded',reloadT>0?'↻':p.clip[k]);txt('reserve','/ '+p.ammo[k]);
 activeItem=findAction();show('prompt',!!activeItem);if(activeItem)txt('prompt',(opt.touch?'':'[E]  ')+activeItem.title);
 show('event',wave>0);if(wave)txt('event','ВЫБРОС  •  '+(covered()?'В УКРЫТИИ':wave===1?'ДО УДАРА '+Math.ceil(433-p.clock)+' с':'ИЩИТЕ УКРЫТИЕ!'));
 show('notice',noteT>0);show('speech',spT>0);$('ret').classList.toggle('hit',hitT>0);
 let scopeState=zoom>.88?'block':'none',opacity=clamp(hurtT*2.7+(p.hp<24?.29:0)).toFixed(2);if($('visor').style.display!==scopeState)$('visor').style.display=scopeState;if(+$('wound').style.opacity!==+opacity)$('wound').style.opacity=opacity;
 $('scan').classList.toggle('on',scannerOn);$('aim').classList.toggle('on',aimed);
 if(opt.fps)profileText();
 if(radarChanged())drawRadar();amb()
}
function resetInput(){
 keys={};triggerPending=drag=fireHold=aimed=false;axisX=axisZ=lookDX=lookDY=0;panId=joyId=finger=-1;
 $('stick').style.cssText='';$('knob').style.transform=''
}
function scanToggle(){scannerOn=!scannerOn;clickT=0;play('ui',.18);notify(scannerOn?'Детектор включён':'Детектор убран',1.2)}
function toggleAim(){if(!throwT&&!reloadT&&!climb&&!treating&&!swap)aimed=!aimed}
function bind(id,func){$(id).addEventListener('pointerdown',e=>{if(!playing||blocked)return;e.preventDefault();func(e)})}
function fpsToggle(){opt.fps=!opt.fps;updateOpts()}
function controls(){
 bind('light',toggleLight);bind('act',act);bind('prompt',act);bind('jump',jump);bind('bolt',toss);bind('scan',scanToggle);bind('reload',reload);bind('aim',toggleAim);bind('med',()=>heal());bind('anti',()=>heal(true));bind('ammo',()=>switchGun((p.w+1)%3));bind('pause',()=>openPanel('pause'));bind('radar',()=>openPanel('guide'));
 for(let id of ['move','look','fire','view'])bind(id,e=>{
 if(e.pointerType==='mouse'&&id!=='fire'){lock();if(e.button===2){if(!reloadT&&!throwT&&!climb&&!treating&&!swap)aimed=true;return}fireHold=true;drag=true;triggerPending=true;return}
 $(id).setPointerCapture(e.pointerId);
 if(id==='move'&&joyId===-1){
 joyId=e.pointerId;joyX=e.clientX;joyY=e.clientY;$('stick').style.cssText='left:'+(joyX-56)+'px;top:'+(joyY-56)+'px';
 }else if(id==='fire'){finger=e.pointerId;fireX=e.clientX;fireY=e.clientY;fireHold=true;triggerPending=true}
 else{panId=e.pointerId;panX=e.clientX;panY=e.clientY}
 });
 document.addEventListener('pointermove',e=>{
 if(!playing||blocked)return;
 let x=e.clientX,y=e.clientY;
 if(e.pointerId===joyId){let dx=x-joyX,dy=y-joyY,n=MAX(48,sqrt(dx*dx+dy*dy));axisX=dx/n;axisZ=-dy/n;return}
 let dx,dy;
 if(e.pointerId===finger){dx=x-fireX;dy=y-fireY;fireX=x;fireY=y}
 else if(e.pointerId===panId){dx=x-panX;dy=y-panY;panX=x;panY=y}
 else if(e.pointerType==='mouse'&&(drag||document.pointerLockElement)){lookDX+=e.movementX*.00235;lookDY+=e.movementY*.00235;return}
 else return;
 let speed=clamp(1.93/innerHeight,.002,.0067)*(1+MIN(.3,(abs(dx)+abs(dy))*.009));lookDX+=dx*speed;lookDY+=dy*speed
 });
 function release(e){
 if(e.pointerId===joyId){joyId=-1;lastKnobX=lastKnobZ=axisX=axisZ=0;$('stick').style.cssText='';$('knob').style.transform=''}
 if(e.pointerId===panId)panId=-1;
 if(e.pointerId===finger){fireHold=false;finger=-1}
 if(e.pointerType==='mouse'){if(e.button===2)aimed=false;else fireHold=drag=false}
 }
 document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release);
 document.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing&&!opt.touch)openPanel('pause')});
 window.addEventListener('keydown',e=>{
 if(e.code==='Escape'){if(panel)resume();else if(playing)openPanel('pause');return}
 if(!playing||blocked)return;if(e.code==='Tab'||e.code==='Space')e.preventDefault();if(e.repeat)return;keys[e.code]=true;
 switch(e.code){case 'KeyE':act();break;case 'Tab':scanToggle();break;case 'KeyR':reload();break;case 'KeyQ':toss();break;case 'KeyB':replaceCell();break;case 'KeyF':toggleLight();break;case 'F3':e.preventDefault();fpsToggle();break;case 'Space':jump();break;case 'KeyH':heal();break;case 'KeyX':heal(true);break;case 'Digit4':case 'Digit5':case 'Digit6':useSupply(+e.code.slice(-1)-4);break;case 'KeyI':openPanel('guide',4);break;case 'KeyM':openPanel('guide');break;case 'Digit1':case 'Digit2':case 'Digit3':switchGun(+e.code.slice(-1)-1)}
 });
 window.addEventListener('keyup',e=>keys[e.code]=false);
 window.addEventListener('blur',()=>{if(playing)openPanel('pause')});document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)openPanel('pause')});
 window.addEventListener('pagehide',()=>{if(existing)save()})
}
function move(dt){
 const smooth=1-Math.exp(-dt*39),sensitivity=opt.sens*(1-zoom)+opt.ads*.39*zoom;
 p.yaw=turn(p.yaw+lookDX*smooth*sensitivity);pitch=clamp(pitch-lookDY*smooth*sensitivity,-1.26,1.31);lookDX*=1-smooth;lookDY*=1-smooth;
 let x=axisX+(keys.KeyD?1:0)-(keys.KeyA?1:0),z=axisZ+(keys.KeyW?1:0)-(keys.KeyS?1:0),length=sqrt(x*x+z*z);walking=MIN(length,1);if(length>1){x/=length;z/=length}
 if(energy<1)exhausted=true;else if(energy>22)exhausted=false;
 running=!!(z>.46&&(keys.ShiftLeft||keys.ShiftRight||axisZ>.79)&&!aimed&&!fireHold&&!reloadT&&!exhausted);
 energy=clamp(energy+dt*(running?-14:hasArt(4)?16:10),0,100);let speed=(stun?0:running?(p.boost?9.75:7.8):aimed?2.36:4.32)*dt;
 if(jumpV||jumpY){jumpV-=12.8*dt;jumpY+=jumpV*dt;if(jumpY<0){jumpY=jumpV=0}}
 const dx=(cos(p.yaw)*x+sin(p.yaw)*z)*speed,dz=(sin(p.yaw)*x-cos(p.yaw)*z)*speed;
 if(climb){
  floorY=clamp(floorY+dt*climb*3.6,0,DECK);
  p.z=TZ+3.72-1.18*clamp(floorY-7);walking=1;running=false;
  if(!floorY||floorY===DECK){p.deck=!!floorY;climb=0;save()}
 }else if(p.deck){
  const a=clamp(p.x+dx,TX-2.7,TX+2.7),b=clamp(p.z+dz,TZ-2.7,TZ+2.7);
  if(dist(a,p.z,TX,TZ)>.9)p.x=a;if(dist(p.x,b,TX,TZ)>.9)p.z=b
 }else{const oldX=p.x,oldZ=p.z;slide(p,dx,dz,.31,floorY+jumpY+.12);
  if(!jumpY)footfall(dist(p.x,p.z,oldX,oldZ))}
 if(!p.zone&&!climb&&!p.deck)floorY=grade(p.x,p.z);
 if(p.deck&&walking||climb)footfall(speed*dt);
 soundscape(dt);
 bob+=dt*(running?13:8)*walking;
 if(cool>0)cool=MAX(0,cool-dt);
 if(reloadT>0){reloadT=MAX(0,reloadT-dt);if(!reloadT){let k=p.w,n=MIN(capacity(k)-p.clip[k],p.ammo[k]);p.clip[k]+=n;p.ammo[k]-=n}}
 if(throwT){let old=throwT;throwT=MAX(0,throwT-dt);if(old>.34&&throwT<=.34)castBolt()}

 shake=MAX(0,shake-dt*.24);
 cam.position.set(p.x,1.6+floorY+jumpY+abs(cos(bob))*.043*walking+shake*sin(worldTime*63),p.z);
 cam.rotation.set(pitch+shake*.33*sin(worldTime*58),-p.yaw,shake*.22*cos(worldTime*38),'YXZ');
 updateHands(dt)
 if(fireHold||triggerPending){triggerPending=false;shoot()}
}


let shadowX=999,shadowZ=999,lightsFrame=0,shadowDirty=true,cloudDay,cloudDusk,cloudNight;
function weatherName(){return wave?'Выброс':p.clock<190?'Пасмурный день':p.clock<277?'Рыжие сумерки':p.clock<402?'Свинцовая ночь':'Тревожное небо'}
function fogNow(){
 const menu=mode==='menu',lab=!menu&&p.zone,t=menu?110:p.clock;
 const evening=clamp((t-180)/35),dark=clamp((t-245)/45),storm=clamp((t-405)/25);
 const fog=scene.fog,uniforms=sky.material.uniforms;
 fog.color.copy(gray).lerp(dusk,evening).lerp(night,dark).lerp(red,storm);
 if(lab)fog.color.copy(labColor);
 fog.density=lab?.028:.012+.002*evening+.005*dark+storm*.009;
 scene.background.copy(fog.color);
 hemi.color.copy(white).lerp(moonc,dark).lerp(red,storm);
 hemi.intensity=lab?1.06:(fastMode?2.45:1.99)-(fastMode?1.51:1.05)*dark;
 sun.color.copy(daylight).lerp(moonc,dark).lerp(red,storm);
 sun.intensity=lab?0:1.17-dark*.47+storm*.85;
 uniforms.horizon.value.copy(fog.color).multiplyScalar(2.28-dark*.83);
 uniforms.top.value.copy(cloudDay).lerp(cloudDusk,evening).lerp(cloudNight,dark).lerp(red,storm);
 uniforms.power.value=.65+.35*evening-.93*dark;
 uniforms.sunColor.value.copy(daylight).lerp(moonc,dark).lerp(red,storm);
 uniforms.sunDir.value.set(menu?.72:.48,.34-evening*.19,-.93).normalize();
 roomLight.intensity=lab?2.45:0;
 torch.intensity=lab?.51:.09+dark*.23;torch.color.setHex(lab?0x9ea36b:0xc2cec8);
 unit.intensity=lab?.64:1.02-dark*.57;
 renderer.toneMappingExposure=lab?.96:1.08-.18*dark;
 mat.wall.envMapIntensity=lab?.14:.44-dark*.39;mat.rust.envMapIntensity=lab?.26:.59-dark*.51;
 mat.po2.envMapIntensity=.48-dark*.45;mat.earth.envMapIntensity=.38-dark*.34;
 mat.asphalt.envMapIntensity=.63-dark*.56;mat.water.envMapIntensity=.65-dark*.58
}
function tickLights(dt){
 windClock.value=worldTime;
 if(weatherVane&&weatherVane.parent.visible)weatherVane.rotation.y=.27*worldTime+.73*sin(worldTime*.62)+.12*sin(2.44*worldTime);
 const menu=mode==='menu',lab=p.zone&&!menu;
 sky.position.copy(cam.position);sky.material.uniforms.time.value=worldTime;
 if(lab){
  // One light follows the pool of illumination between ceiling fixtures.
  const near=clamp(Math.round(p.z/10)*10,-20,20);
  roomLight.position.set(0,2.77,near);
  const phase=(worldTime+near*.23+10)%8.7;
  const pulse=phase<.08||phase>.16&&phase<.217;
  roomLight.intensity=pulse?.38:2.85;
  torch.position.copy(cam.position);torch.position.y+=.14
 }else{
  animateDrum(worldTime);
  torch.position.copy(cam.position);torch.position.y+=.14
 }
 for(let i=0;i<lamps.length;i++){
  const l=lamps[i];if(l.zi!==+!!lab||!l.g.parent.visible)continue;
  const phase=(worldTime+l.g.position.z*.23+10)%8.7;
  l.g.material.opacity=lab?(phase<.08||phase>.16&&phase<.217?.09:.54):.51+.04*cos(worldTime+i)
 }
 for(let i=0;i<warningLamps.length;i++){
  const a=warningLamps[i];if(!a.parent.visible)continue;
  const phase=(worldTime+i*.24)%2.4;
  a.material.opacity=phase<.12||phase>.21&&phase<.33?.94:.095
 }
 const shadow=!lab&&!fastMode;
 sun.castShadow=shadow;
 if(!shadow)return;
 const dx=cam.position.x-shadowX,dz=cam.position.z-shadowZ;
 ++lightsFrame;
 if(shadowX===999||lightsFrame>=6&&(dx*dx+dz*dz>16||shadowDirty||enemyNear&&lightsFrame>=12)){
  lightsFrame=0;
  shadowX=Math.round(cam.position.x*2)*.5;shadowZ=Math.round(cam.position.z*2)*.5;
  sun.position.set(shadowX+14,17+floorY,shadowZ-26);sun.target.position.set(shadowX,floorY,shadowZ);
  renderer.shadowMap.needsUpdate=true;shadowDirty=false
 }
}
function weather(dt){
 p.clock+=dt;
 if(p.clock>=448){p.clock=0;p.waves++;wave=0;p.gone=0;
 for(let i=0,e;i<enemies.length;i++)if((e=enemies[i]).hp<=0&&!e.group&&!(i>=29&&tasked(i<33?0:1))&&(p.zone!==e.zi||dist(p.x,p.z,e.ox,e.oz)>22)){
  if(e.index<29){p.dead&=~(1<<e.index);p.looted&=~(1<<e.index)}else{p.dead2&=~(1<<(e.index-29));p.looted2&=~(1<<(e.index-29))}delete p.fallen[e.index];e.body.visible=false;e.hp=e.max;e.drop.visible=false;e.a.scale.set(1,1,1);e.x=e.ox;e.z=e.oz;e.alert=0;e.cover=null;e.a.position.set(e.x,0,e.z)
 }
 notify('Выброс завершён • появились новые артефакты',4)}
 let phase=p.clock<405?0:p.clock<433?1:2;
 if(phase!==wave){if(phase===1){if(inFrame)pendingWarning=true;else say('warning');play('thunder',.62);shake=.068}
 else if(phase===2){play('thunder',.9);shake=.12}
 wave=phase}
 if(wave===2&&!covered())damage(12*dt)
}
function menuView(){
 mode='menu';fieldLight.intensity=0;shaft.visible=false;zones[0].visible=true;zones[1].visible=false;sky.visible=true;for(let e of enemies)e.a.visible=e.body.visible=e.drop.visible=false;
 cam.position.set(-1.1,1.46,34.8);cam.rotation.set(.072,-.42,0,'YXZ');cam.fov=51;cam.updateProjectionMatrix();shadowX=999;fogNow()
}
let ratio=1,resFactor=1;
let distortion,glassScene,glassCam,patch,offset;
function initGlass(){
 const size=192;
 patch=new T.FramebufferTexture(size,size,T.RGBAFormat);
 patch.minFilter=T.LinearFilter;patch.magFilter=T.LinearFilter;
 offset=new T.Vector2();
 glassScene=new T.Scene();glassCam=new T.OrthographicCamera(-1,1,1,-1,0,2);
 distortion=add(glassScene,geo.plane,new T.ShaderMaterial({
  uniforms:{image:{value:patch},time:{value:0},heat:{value:0},radius:{value:1}},depthTest:false,depthWrite:false,transparent:true,
  vertexShader:'varying vec2 coord;void main(){coord=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 coord;uniform sampler2D image;uniform float heat,time,radius;void main(){vec2 q=coord-.5;float r=length(q)*radius;float k=1.-smoothstep(.15,.475,r);vec2 v=vec2(.019*sin(41.*q.y-time*6.)+.006*cos(112.*q.y-time*9.),.014*sin(25.*q.x-time*7.));vec2 u=coord+k*mix(q*.17*sin(31.*r-time*5.),v,heat);vec3 c=texture2D(image,u).rgb;gl_FragColor=vec4(c+vec3(.055,.016,.0)*k*heat,k);}'
 }),0,0,-1);
}
function shimmer(){
 let closest=14,source=null,px=0,py=0;
 const w=renderer.domElement.width,h=renderer.domElement.height;
 if(w<194||h<194||fastMode)return;
 for(let i=0;i<anom.length;i++){const a=anom[i];
  if(a.zi!==p.zone||a.cd>0||a.k===1)continue;
  const d=dist(p.x,p.z,a.x,a.z);if(d>closest||d<1.6)continue;
  v2.set(a.x,.89,a.z).project(cam);if(v2.z>1||v2.z<0||abs(v2.x)>.92||abs(v2.y)>.94||!visible(a.x,a.z,.89,d))continue;
  px=(v2.x+1)*w*.5;py=(v2.y+1)*h*.5;closest=d;source=a
 }
 if(!source)return;
 let side=clamp(h*1.72/(closest*Math.tan(cam.fov*.00872664626)),52,192);
 if(px<96||px>w-96||py<96||py>h-96)return;
 offset.set(Math.round(px)-96,Math.round(py)-96);
 renderer.copyFramebufferToTexture(offset,patch);
 distortion.scale.set(384/w,384/h,1);
 distortion.position.x=(offset.x+96)*2/w-1;distortion.position.y=(offset.y+96)*2/h-1;
 const u=distortion.material.uniforms;u.time.value=worldTime;u.heat.value=source.k===2?1:0;u.radius.value=192/side;
 renderer.render(glassScene,glassCam)
}
function resize(){
 padSize();orientation();if(!renderer||!handsCam)return;
 const w=MAX(1,innerWidth),h=MAX(1,innerHeight);
 const pixelRatio=Math.min(window.devicePixelRatio || 1,opt.cap===120?1.25:1.5);
 const scale=opt.quality===0?MIN(.78/pixelRatio,sqrt(600000/(w*h))/pixelRatio):opt.quality===1?resFactor*(opt.cap===120?.84:1):1;
 ratio=pixelRatio*scale;
 reduceCost(!!renderer.cpu||opt.quality===0||opt.quality===1&&opt.cap===120);
 lastCullX=999;shadowX=999;
 if(renderer.getPixelRatio()!==pixelRatio)renderer.setPixelRatio(pixelRatio);
 renderer.setSize(MAX(1,Math.round(w*scale)),MAX(1,Math.round(h*scale)),false);
 cam.aspect=w/h;cam.updateProjectionMatrix();handsCam.aspect=w/h;
 // Keep both hands inside the narrow portrait viewport without stretching their geometry.
 viewSpread=1/(Math.tan(27*PI/180)*MAX(1,1.22/handsCam.aspect));
 handsCam.updateProjectionMatrix();
 syncHandsCamera();
 renderer.shadowMap.enabled=!fastMode;renderer.shadowMap.needsUpdate=!fastMode
 if($('map')&&panel==='guide')drawMap();
}
let lastTime=0,menuRender=0,slow=0;
// The engine otherwise walks the skeletons in both sectors, even when hidden.
function visibleMatrices(force){
 if(this.visible)T.Group.prototype.updateMatrixWorld.call(this,force)
}
function cacheTransforms(){
 // Precompute lazy bounds before the first frame, even for holstered equipment.
 const warm=o=>{const g=o.geometry;if(g&&!g.boundingSphere)g.computeBoundingSphere();
 if(o.isMesh||o.isPoints)o.frustumCulled=true
 };
 scene.traverse(warm);view.traverse(warm);
 for(const a of artifacts)a.mesh.updateMatrixWorld=visibleMatrices;
 for(const a of anom)a.a.updateMatrixWorld=visibleMatrices;
 for(const g of [bandage,syringe,lantern,scanner,metalBolt])g.updateMatrixWorld=visibleMatrices;

 for(const g of zones)g.updateMatrixWorld=visibleMatrices;
 for(const e of enemies)e.a.updateMatrixWorld=visibleMatrices;
 for(const g of guns)g.updateMatrixWorld=visibleMatrices;
 for(const item of sparse){
  const q=item.q;
  if(q.material.alphaTest>0)q.renderOrder=1
 }
}
const phases=new Float64Array(6);
let peakFrame=0,previousPeak=0,shadowRequests=0;
function profileText(){
 txt('fps',fps+' FPS • '+ms.toFixed(1)+' мс • ↑'+previousPeak.toFixed(1)+'\nФиз '+phases[0].toFixed(2)+'  ИИ '+phases[1].toFixed(2)+'  HUD '+phases[3].toFixed(2)+'\nСвет '+phases[2].toFixed(2)+'  Отбор '+phases[4].toFixed(2)+'  GL '+phases[5].toFixed(2))
}
function render(){
 let st=performance.now();cullDecor();let draw=performance.now();phases[4]+=(draw-st-phases[4])*.14;
 if(renderer.cpu){renderer.present();return}
 renderer.clear();renderer.render(scene,cam);
 if(mode!=='menu'){shimmer();renderer.clearDepth();renderer.render(view,handsCam)}
 phases[5]+=(performance.now()-draw-phases[5])*.14
}
const errorBox=$('err');
let deadline=0,refreshNeeded=false,frameCost=0,costSum=0;
function service(){
 if(!playing||blocked||document.hidden||!errorBox.hidden)return;
 if(refreshNeeded){refreshNeeded=false;resize()}
 let h=performance.now();hud();fogNow();phases[3]+=(performance.now()-h-phases[3])*.25;
 if(savedAt>3.1){savedAt=0;save()}
}
function tick(now){
 requestAnimationFrame(tick);
 if(document.hidden||blocked||panel||!errorBox.hidden){lastTime=deadline=0;return}
 if(mode==='menu'){
  if(now-menuRender>95){menuRender=now;worldTime+=.066;tickLights(.066);render()}
  lastTime=deadline=0;return
 }
 if(!playing)return;
 const step=1000/(renderer.cpu?30:opt.cap);
 if(now+.55<deadline)return;
 deadline=deadline&&now-deadline<step?deadline+step:now+step;
 const start=performance.now(),rawDt=lastTime?MAX(0,(now-lastTime)*.001):step*.001,dt=MIN(rawDt,.05);
 lastTime=now;inFrame=true;
 worldTime+=dt;p.time+=dt;
 hitT-=dt;hurtT-=dt;noteT-=dt;spT-=dt;
 move(dt);scan(dt);effects(dt);let a=performance.now();
 if(playing)updateAI(dt);let b=performance.now();if(playing)weather(dt);
 if(playing)worldEvents(dt);
 tickLights(dt);let c=performance.now();
 phases[0]+=(a-start-phases[0])*.14;phases[1]+=(b-a-phases[1])*.14;phases[2]+=(c-b-phases[2])*.14;
 peakFrame=MAX(peakFrame,rawDt*1000);if(renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate)shadowRequests++;
 render();
 inFrame=false;
 if(soundCount||pendingSave||pendingDeath||pendingWarning)delivery.port2.postMessage(0);
 frames++;totalDt+=rawDt;costSum+=performance.now()-start;savedAt+=dt;
 if(totalDt>.7){
  previousPeak=peakFrame;peakFrame=0;fps=Math.round(frames/totalDt);ms=1000*totalDt/frames;frameCost=costSum/frames;
  totalDt=frames=costSum=0;
  if(opt.quality===1){
   // A 60 Hz display alone is no reason to lower quality at a 120 FPS cap.
   const late=ms>step*1.12&&(opt.cap!==120||abs(ms-16.67)>1.05||frameCost>step);
   slow=late?slow+1:0;
   if(slow>=2&&resFactor>.61){
    resFactor=MAX(.60,resFactor-(ms>step*1.85?.18:.09));refreshNeeded=true;slow=0
   }
  }
 }
}
async function boot(){
 try{
  T=window.THREE;
  if(!T)throw Error('Three.js не загрузился. Повторите запуск в Chrome.');
  if(T.ColorManagement)T.ColorManagement.legacyMode=false;
  progress(10);await repaint();v1=V();v2=V();v3=V();obj=new T.Object3D();tmpColor=C(0);white=C(0x99acb4);daylight=C(0xffbb78);moonc=C(0x527392);labColor=C(0x091b1e);gray=C(0x807d70);red=C(0x972d22);night=C(0x101512);dusk=C(0x56473a);
  cloudDay=C(0x38596b);cloudDusk=C(0x704450);cloudNight=C(0x16252c);
  renderer=makeRenderer();
  if(!renderer){
   await loadCanvasDriver();
   renderer=canvasRenderer($('view'))
  }
 }catch(e){
  txt('ready', 'СБОЙ СТАРТА: ' + (e && e.message ? e.message : e));
  throw e
 }
 progress(20);await repaint();
 scene=new T.Scene();scene.background=gray.clone();scene.fog=new T.FogExp2(0x666b5e,.012);view=new T.Scene();
 cam=new T.PerspectiveCamera(74,innerWidth/innerHeight,.055,126);zones=[G(),G()];scene.add(...zones);
 hemi=new T.HemisphereLight(0x8e9385,0x363026,1);sun=new T.DirectionalLight(0xbfa980,1.28);sun.castShadow=true;sun.shadow.mapSize.set(768,768);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:3,far:61});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00043;sun.shadow.normalBias=.038;
 scene.add(hemi,sun,sun.target);lamp=new T.PointLight(0xff852f,8.6,7);lamp.position.set(drumX,1.53,drumZ);zones[0].add(lamp);
 let sodium=new T.PointLight(0xdc8e32,3.85,10.6);sodium.position.set(6.7,2.55,9.9);zones[0].add(sodium);roomLight=new T.PointLight(0x93d4cc,2.85,10);torch=new T.PointLight(0xffe6c6,.4,10);lamp.castShadow=sodium.castShadow=roomLight.castShadow=torch.castShadow=false;
 zones[1].add(roomLight);scene.add(torch);
 const arcPoints=[];for(let i=0;i<8;i++)arcPoints.push(V(rr(-.2,.2),i*.22,rr(-.16,.16)));
 geo={up:V(0,1,0),box:new T.BoxGeometry(),rod:new T.CylinderGeometry(1,1,1,8),wire:new T.CylinderGeometry(1,1,1,5,1,true),tube:new T.CylinderGeometry(1,1,1,16),plane:new T.PlaneGeometry(),disc:new T.CircleGeometry(1,12),ring:new T.TorusGeometry(1,.031,5,32),rock:new T.DodecahedronGeometry(1),flare:new T.ConeGeometry(1,1,6),ball:new T.SphereGeometry(1,12,8),arc:new T.TubeGeometry(new T.CatmullRomCurve3(arcPoints),14,.025,4,false)};
 glowTex=tex(canvas(128,128,(c,w,h)=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.12,'#ffffffa8');g.addColorStop(.38,'#ffffff36');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,w,h)}));
 const grit=grunge('#80806c'),grain=canvas(180,180,(c,w,h)=>{c.fillStyle='#777';c.fillRect(0,0,w,h);paintNoise(c,w,h,246)});
 $('grain').style.backgroundImage='url('+grain.toDataURL()+')';
 const rough=tex(grit,false),pat=tex(grunge('#a59a80'));
 mat={flat:new T.MeshLambertMaterial({color:0xffffff}),light:plain(0xffffff,{toneMapped:false}),fire:plain(0xffc15d,{toneMapped:false}),ember:plain(0xf05914),black:std(0x101411),water:std(0x627765,{metalness:.28,roughness:.27}),glove:std(0x574d3d,{map:pat,bumpMap:rough,bumpScale:.004}),sleeve:std(0x67684a,{map:pat,bumpMap:rough,bumpScale:.005}),metal:std(0x454947,{metalness:.83,roughnessMap:rough,bumpMap:rough,bumpScale:.00013}),chrome:std(0x96948c,{metalness:.75,roughness:.43}),leather:std(0x834725,{map:pat,roughnessMap:rough}),wood:std(0x9b542b,{map:pat,roughness:.45}),sight:plain(0xb9db84),shade:plain(0xffffff,{map:glowTex,transparent:true,opacity:.77,depthWrite:false}),blood:plain(0xb43d27),loot:std(0xd29446,{emissive:0x493019})};
 mat.tattered=std(0x443d32,{map:pat,bumpMap:rough,bumpScale:.011});mat.scars=std(0x8c4b35);mat.grass=foliage();mat.tree=foliage(true);mat.bush=foliage(false);progress(22);await repaint();createSky();progress(24);await repaint();
 let loader=new T.GLTFLoader(),done=0;let names=Object.keys(files).filter(k=>k.startsWith('glb'));
 const loadAsset=async n=>{
  const id=n.slice(3);
  try{prefabs[id]=await limited(binary(files[n]).then(buf=>loader.parseAsync(buf,'assets/')),7500,null)}catch{prefabs[id]=null}
  progress(24+51*(++done/names.length))
 };
 let maps=Promise.all([surface('asphalt_02',0x919ba0,'#554f47'),surface('brown_mud_leaves_01',0x9e9b8a,'#69624a'),surface('concrete_wall_008',0xf3eddd,'#b3ac91'),surface('rusty_metal_02',0xf0ac76,'#965b35',.46)]);
 let cursor=0;
 async function loadNext(){while(cursor<names.length)await loadAsset(names[cursor++])}
 await Promise.all([loadNext(),loadNext(),loadNext(),loadNext()]);[mat.asphalt,mat.earth,mat.wall,mat.rust]=await maps;
 for(let [m,s,t] of [[mat.earth,18,18],[mat.asphalt,1.55,19],[mat.wall,1.3,1],[mat.rust,1,1]])for(let k of ['map','normalMap','roughnessMap'])m[k].repeat.set(s,t);
 refineSurfaces();for(let q of [mat.glove,mat.sleeve,mat.leather,mat.metal,mat.chrome])q.envMapIntensity=.63;
 for(let id of ['vintage_flashlight','water_tower','vehicle_pickup','box_large_open','utility_box_01','pipe_large_valve','pallet_broken','rifle','chest','characters_matt_single_weapon','zombie_basic','characters_german_shepherd']){
  const model=prefabs[id];if(!model)continue;
  model.scene.traverse(obj=>{if(!obj.isMesh)return;let m=obj.material;m.envMapIntensity=.24;
   if(!m.map?.image||m.transparent)return;
   let src=m.map.image,im=canvas(src.width,src.height,(a,w,h)=>{a.drawImage(src,0,0);let dat=a.getImageData(0,0,w,h),v=dat.data;for(let i=0;i<v.length;i+=4){let y=(v[i]*.32+v[i+1]*.54+v[i+2]*.14)*.72;v[i]=v[i]*.24+y+7;v[i+1]=v[i+1]*.24+y;v[i+2]=v[i+2]*.24+y*.9}a.putImageData(dat,0,0)});
   let texture=tex(im);texture.flipY=false;m.map=texture
  })
 }
 if(document.fonts)await limited(document.fonts.ready,1500,null);
 const soundPack=decodePack();progress(77);await repaint();surfaceWorld();outerSector();makeTerrain();relaySites();
 for(const ev of [p.raid,p.drop])if(ev.active&&!inValley(ev.x,ev.z,ev===p.raid?8:3)){ev.active=false;ev.t=0;if(ev===p.drop)p.sent=-1}
 makeEvents();bunker();hazards();finishBatches();indexWalls();chartSectors();
 for(const child of zones[0].children.slice()){
  if((child.isMesh&&!child.isInstancedMesh||child.isSprite)&&child!==flame){
   const v=child.position;tiles[sectorIndex(v.x,v.z)].g.add(child)
  }
 }
 progress(79);await repaint();makePools();populate();buildHands();initGlass();prepareEconomy();cacheTransforms();
 progress(82);await repaint();await limited(soundPack,1100,null);
 progress(97);await repaint();
 menuView();resize();controls();tickLights(.01);
 if(!renderer.cpu){
 renderer.compile(scene,cam);renderer.compile(view,handsCam);
 zones[0].visible=false;zones[1].visible=true;sun.castShadow=false;
 renderer.compile(scene,cam);zones[1].visible=false;zones[0].visible=true;sun.castShadow=!fastMode;
 renderer.compile(glassScene,glassCam);
 renderer.setViewport(0,0,96,48);
 for(let n=0;n<4;n++){
  zones[0].visible=n!==3;zones[1].visible=n===3;sun.castShadow=n!==3&&!fastMode;
  cam.position.set(n===3?0:-7,1.62,n===3?21:33);cam.rotation.set(0,n*2.094,0,'YXZ');
  for(let e of enemies)e.a.visible=true;
  guns[0].visible=guns[1].visible=guns[2].visible=true;
  cullDecor();renderer.clear();renderer.render(scene,cam);renderer.render(view,handsCam)
 }
 renderer.setViewport(0,0,renderer.domElement.width/renderer.getPixelRatio(),renderer.domElement.height/renderer.getPixelRatio());
 }
 menuView();tickLights(.01);render();window.addEventListener('resize',resize);
 const activeCanvas=$('view');
 activeCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(playing)openPanel('pause');fail('Графический контекст потерян. Ожидаю восстановления.')});
 activeCanvas.addEventListener('webglcontextrestored',()=>{
  show('err',false);scene.environment=view.environment=null;
  if(env)env.dispose();env=null;
  resize();tickLights(0);render()
 });
 progress(100);await repaint();booted=true;$('load').hidden=true;$('go').disabled=false;
 txt('goLabel',existing?(p.finished?'Свободная игра':'Продолжить'):'Подготовка сектора');
 txt('ready','ПЕРЕГОН 09  •  СЕКТОР ГОТОВ');if(assetsError)txt('ready',assetsError);
 else if(!safe)txt('ready','04 / 04 · ГОТОВО • ВО ВКЛАДКЕ');
 setInterval(service,101);requestAnimationFrame(tick)
}
K9.stats=()=>({fps,mode:panel||mode});
// A cached HTML document can run a newer script from the same Pages path.
// Revalidate the shell once, retaining Telegram's launch fragment and query.
const runtimeVersion='1.1.2',releaseKey=runtimeVersion+'-fx',releaseLabel='v'+runtimeVersion+' · FX';
async function startRelease(){
 const label=document.querySelector('.version'),page=new URL(location.href);
 const stale=label?.textContent.trim()!==releaseLabel;
 if(stale&&page.searchParams.get('k9build')!==releaseKey){
  page.searchParams.set('k9build',releaseKey);
  location.replace(page.href);
  return
 }
 if(label)label.textContent=releaseLabel;
 K9.build='K9-TG-'+runtimeVersion;
 await boot()
}
startRelease().catch(bootError);


