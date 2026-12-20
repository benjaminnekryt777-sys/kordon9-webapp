'use strict';
window.K9=(()=>{
  const REPORT_URL = "https://kordon9-reports.lariska6373.workers.dev/api/report"; // K9_REPORT_CONFIG
  let app, last='', pending=false, timeout, locked=false;
  const landscape=matchMedia('(orientation: landscape)');
  const supported=v=>app && (!app.isVersionAtLeast || app.isVersionAtLeast(v));
  const call=(key,...args)=>{
    try { if(typeof app?.[key]==='function'){app[key](...args);return true} } catch{}
    return false;
  };
  function insets(){
    for(const k of ['top','bottom','left','right']){
      const n=(app.safeAreaInset?.[k]||0)+(app.contentSafeAreaInset?.[k]||0);
      document.documentElement.style.setProperty('--tg-'+k,n+'px');
    }
  }
  // Telegram locks the current orientation. Never freeze a portrait launch.
  function orient(){
    if(!supported('8.0')||locked)return;
    if(landscape.matches)locked=call('lockOrientation','landscape');
    else try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
  }
  function full(){
    if(!supported('8.0'))return false;
    const ok=call(app.isFullscreen?'exitFullscreen':'requestFullscreen');
    orient();return ok;
  }
  function init(){
    const tg=window.Telegram?.WebApp;
    if(!tg || tg===app || tg.platform==='unknown'&&!tg.initData)return;
    app=tg;
    call('ready');call('expand');
    if(supported('7.7'))call('disableVerticalSwipes');
    if(supported('8.0')){
      insets();
      for(const event of ['safeAreaChanged','contentSafeAreaChanged','viewportChanged'])call('onEvent',event,insets);
      call('onEvent','fullscreenChanged',orient);
      landscape.addEventListener?.('change',orient);
      if(!app.isFullscreen)call('requestFullscreen');
      orient();
    }
  }
  function record(e){
    last=String(e?.message||e||'').replace(/https?:\/\/[^\s]+/g,'[URL]').replace(/data:[^\s]+/g,'[data]').slice(0,440);
  }
  function status(msg){
    const el=document.getElementById('reportStatus');
    el.hidden=false;el.textContent=msg;
    clearTimeout(timeout);timeout=setTimeout(()=>el.hidden=true,4200);
  }
  async function report(){
    if(pending)return;
    const payload={type:'k9.report',build:window.K9.build||'K9-TG-1.1.2',screen:innerWidth+'×'+innerHeight+' @'+devicePixelRatio,
      fps:window.K9.stats?.()?.fps ?? 0,error:last||'Ошибок JS не зарегистрировано'};
    if(!app)return status('Откройте игру кнопкой «Играть» в Telegram.');
    if(!app.initData){
      if(!call('sendData',JSON.stringify(payload)))status('Не удалось передать отчёт боту.');
      return;
    }
    const url=window.K9.reportURL;
    if(!url)return status('Сервер отчётов ещё не подключён. Напишите боту через «Баг / Идея».');
    pending=true;
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
    try{
      const r=await fetch(url,{method:'POST',credentials:'omit',redirect:'error',signal:ctrl.signal,
        headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:app.initData,report:payload})});
      if(r.status===401)return status('Откройте игру в Telegram заново и повторите отправку.');
      if(r.status===429)return status('Слишком много отчётов. Попробуйте через минуту.');
      if(!r.ok||!(await r.json()).ok)throw Error();
      status('Отчёт доставлен. Спасибо!');
    }catch{status('Нет связи с сервером отчётов. Напишите боту через «Баг / Идея».')}
    finally{clearTimeout(timer);pending=false}
  }
  return {init,full,record,report,reportURL:REPORT_URL};
})();
