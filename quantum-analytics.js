/* Quantum: opt-in website measurement. No quote fields, personal identifiers or form contents are collected. */
(function () {
  'use strict';
  var id = 'G-HY7X2G279M', key = 'quantum_analytics_choice_v1', choice = '', loaded = false, lastPage = '';
  var pages = {'/':'메인','/inheritance/':'상속 감정평가','/gift/':'증여 감정평가','/goodwill/':'영업권 감정평가','/corporate/':'법인전환 감정평가','/revaluation/':'자산재평가','/commercial/':'상업용 부동산','/land-compensation/':'토지보상','/trademark/':'상표권 감정평가','/personal-rehabilitation/':'개인회생 감정평가','/quote.html':'무료견적'};
  var sections = {home:'메인',appraiser:'대표 소개',services:'서비스',faq:'자주 묻는 질문',portfolio:'감정평가 사례',reviews:'고객 후기',location:'오시는 길',quote:'무료견적'};
  if (location.hostname !== 'quantum-appr.github.io') return;
  var path = location.pathname.replace(/index\.html$/, '');
  if (!Object.prototype.hasOwnProperty.call(pages, path)) return;
  try { choice = localStorage.getItem(key) || ''; } catch (_) {}
  if (choice !== 'allow' && choice !== 'deny') choice = '';
  var origin = location.origin, ref = '';
  try { var r = new URL(document.referrer); if (r.protocol === 'https:' || r.protocol === 'http:') ref = r.origin + '/'; } catch (_) {}
  function current() {
    if (path !== '/') return {url:origin+path,title:pages[path]};
    var active = document.querySelector('[data-page].is-active');
    var section = new URLSearchParams(location.search).get('view') === 'quote' && document.documentElement.classList.contains('quote-only') ? 'quote' : active && active.getAttribute('data-page');
    section = Object.prototype.hasOwnProperty.call(sections, section) ? section : 'home';
    return {url:origin+'/'+(section === 'home' ? '' : section === 'quote' ? '?view=quote' : '#'+section),title:sections[section]};
  }
  function sendView() {
    if (choice !== 'allow' || !loaded) return;
    var p = current();
    if (p.url === lastPage) return;
    lastPage = p.url;
    window.gtag('set', {page_location:p.url,page_title:p.title,page_referrer:ref});
    window.gtag('event','page_view',{send_to:id,page_location:p.url,page_title:p.title,page_referrer:ref});
  }
  function start() {
    if (choice !== 'allow' || loaded) return;
    loaded = true; window['ga-disable-'+id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    var p = current();
    window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,allow_ad_user_data:false,page_location:p.url,page_title:p.title,page_referrer:ref,cookie_expires:15552000,cookie_update:false});
    var tag = document.createElement('script'); tag.async = true;
    tag.referrerPolicy='no-referrer'; tag.src='https://www.googletagmanager.com/gtag/js?id='+id; document.head.appendChild(tag);
    sendView();
  }
  function clearCookies() {
    document.cookie.split(';').forEach(function(c) {
      var n=c.trim().split('=')[0];
      if (n === '_ga' || /^_ga_[A-Z0-9]+$/.test(n)) {
        document.cookie=n+'=; Max-Age=0; path=/; SameSite=Lax; Secure';
        document.cookie=n+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax; Secure';
      }
    });
  }
  var style=document.createElement('style');
  style.textContent='#qa-choice{box-sizing:border-box;position:fixed;z-index:90;bottom:max(12px,env(safe-area-inset-bottom));left:12px;right:12px;max-width:540px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 4px 22px #0f29432b;padding:12px 14px;color:#25435d;font:14px/1.5 system-ui,sans-serif;text-align:left}#qa-choice[hidden],#qa-settings[hidden]{display:none!important}#qa-choice p{margin:0 0 9px;font-size:13px}#qa-choice a{color:#25435d;text-decoration:underline}#qa-choice div{display:flex;gap:8px;flex-wrap:wrap}#qa-choice button,#qa-settings{font:600 12px/1.4 system-ui,sans-serif;cursor:pointer;border:1px solid #899aad;border-radius:6px;padding:7px 12px;background:#fff;color:#25435d}#qa-choice button:first-child{background:#25435d;color:#fff}#qa-settings{position:fixed;bottom:max(6px,env(safe-area-inset-bottom));left:8px;z-index:48;font-size:11px;padding:4px 7px;opacity:.9}';
  document.head.appendChild(style);
  var panel=document.createElement('aside'); panel.id='qa-choice'; panel.setAttribute('aria-label','방문통계 설정');
  var p=document.createElement('p'); p.append('홈페이지 이용 개선을 위해 선택적으로 Google Analytics 방문통계를 수집합니다. 거부해도 상담·견적 이용에는 영향이 없습니다. ');
  var link=document.createElement('a'); link.href='/analytics-privacy.html';link.textContent='통계 및 개인정보 안내';p.appendChild(link);panel.appendChild(p);
  var controls=document.createElement('div'), yes=document.createElement('button'), no=document.createElement('button'), settings=document.createElement('button');
  yes.type=no.type=settings.type='button';yes.textContent='방문통계 허용';no.textContent='거부';settings.textContent='통계 설정';settings.id='qa-settings';
  controls.append(yes,no);panel.appendChild(controls);document.body.append(panel,settings);
  function render(){panel.hidden=!!choice;settings.hidden=!choice;}
  function choose(v){var previous=choice;choice=v;try{localStorage.setItem(key,v);}catch(_){}render();if(v==='allow'){start();}else{window['ga-disable-'+id]=true;clearCookies();if(previous==='allow'&&loaded){location.reload();}}}
  yes.addEventListener('click',function(){choose('allow');});no.addEventListener('click',function(){choose('deny');});
  settings.addEventListener('click',function(){panel.hidden=false;settings.hidden=true;yes.focus();});
  render(); start();
  document.addEventListener('click', function(e){
    if (choice !== 'allow' || !loaded || !e.target.closest) return;
    var a=e.target.closest('a[href]'), nav=e.target.closest('[data-go]'), name='';
    if(a){
      var h=a.getAttribute('href')||'';
      if(h==='#quote-section'||h==='/quote.html'||h==='/?view=quote')name='quote_click';
      else if(h==='tel:02-6367-0711')name='phone_click';
      else if(h==='https://pf.kakao.com/_hxjADX/chat')name='kakao_click';
    }
    if(name){var p=current();window.gtag('event',name,{send_to:id,page_location:p.url,page_title:p.title,page_referrer:ref});}
    if(nav || (a && (a.getAttribute('href')||'').charAt(0)==='#')) setTimeout(sendView,0);
  },true);
  if(path==='/' && window.MutationObserver) {
    var mo=new MutationObserver(function(){sendView();});
    document.querySelectorAll('[data-page]').forEach(function(n){mo.observe(n,{attributes:true,attributeFilter:['class']});});
  }
})();