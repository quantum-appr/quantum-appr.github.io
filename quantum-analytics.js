/* Quantum: opt-in website measurement. No quote fields, personal identifiers or form contents are collected. */
(function () {
  'use strict';
  var id = 'G-HY7X2G279M', key = 'quantum_analytics_choice_v1', choice = '', loaded = false, lastPage = '';
  var pages = {'/':'메인','/inheritance/':'상속 감정평가','/gift/':'증여 감정평가','/goodwill/':'영업권 감정평가','/corporate/':'법인전환 감정평가','/revaluation/':'자산재평가','/vat/':'부가가치세 안분 감정평가','/land-compensation/':'토지보상','/trademark/':'상표권 감정평가','/personal-rehabilitation/':'개인회생 감정평가','/tax-partners/':'전문직 업무협력','/quote.html':'무료견적'};
  var sections = {home:'메인',appraiser:'대표 소개',services:'서비스',faq:'자주 묻는 질문',portfolio:'감정평가 사례',reviews:'고객 후기',location:'오시는 길',partner:'전문직 업무협력','partner-quote':'전문직 협업 탁상검토 신청',quote:'무료견적'};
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
    return {url:origin+'/'+(section === 'home' ? '' : section === 'quote' ? '?view=quote' : section === 'partner-quote' ? '#partner-quote-section' : '#'+section),title:sections[section]};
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
  style.textContent='#qa-settings{box-sizing:border-box;max-width:540px;margin:12px auto;padding:0 12px;color:inherit;font:14px/1.5 system-ui,sans-serif;text-align:center}#qa-settings summary{display:inline-block;cursor:pointer;text-decoration:underline;text-underline-offset:3px}#qa-settings summary::-webkit-details-marker{display:none}#qa-choice{margin:8px auto 0;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#25435d;text-align:left}#qa-choice p{margin:0 0 9px;font-size:13px}#qa-choice a{color:#25435d;text-decoration:underline}#qa-choice div{display:flex;gap:8px;flex-wrap:wrap}#qa-choice button{font:600 12px/1.4 system-ui,sans-serif;cursor:pointer;border:1px solid #899aad;border-radius:6px;padding:7px 12px;background:#fff;color:#25435d}#qa-choice button[aria-pressed="true"]{background:#25435d;color:#fff}';
  document.head.appendChild(style);
  var settings=document.createElement('details'); settings.id='qa-settings';
  var label=document.createElement('summary'); label.textContent='방문통계 설정'; settings.appendChild(label);
  var panel=document.createElement('div'); panel.id='qa-choice';
  var p=document.createElement('p'); p.append('홈페이지 이용 개선을 위해 선택적으로 Google Analytics 방문통계를 수집합니다. 거부해도 상담·견적 이용에는 영향이 없습니다. ');
  var link=document.createElement('a'); link.href='/analytics-privacy.html';link.textContent='통계 및 개인정보 안내';p.appendChild(link);panel.appendChild(p);
  var status=document.createElement('p');status.setAttribute('role','status');panel.appendChild(status);
  var controls=document.createElement('div'), yes=document.createElement('button'), no=document.createElement('button');
  yes.type=no.type='button';yes.textContent='방문통계 허용';no.textContent='거부';
  controls.append(yes,no);panel.appendChild(controls);settings.appendChild(panel);
  var footer=document.documentElement.classList.contains('quote-only') ? null : document.querySelector('footer');
  (footer || document.body).appendChild(settings);
  function render(){
    yes.setAttribute('aria-pressed',String(choice==='allow'));
    no.setAttribute('aria-pressed',String(choice==='deny'));
    status.textContent=choice==='allow' ? '현재 방문통계 수집을 허용한 상태입니다.' : '현재 방문통계를 수집하지 않습니다.';
  }
  function choose(v){var previous=choice;choice=v;try{localStorage.setItem(key,v);}catch(_){}render();if(v==='allow'){start();}else{window['ga-disable-'+id]=true;clearCookies();if(previous==='allow'&&loaded){location.reload();}}}
  yes.addEventListener('click',function(){choose('allow');});no.addEventListener('click',function(){choose('deny');});
  render(); start();
  document.addEventListener('click', function(e){
    if (choice !== 'allow' || !loaded || !e.target.closest) return;
    var a=e.target.closest('a[href]'), nav=e.target.closest('[data-go]'), name='';
    if(a){
      var h=a.getAttribute('href')||'';
      if(h==='#quote-section'||h==='/quote.html'||h==='/?view=quote'||h===origin+'/quote.html')name='quote_click';
      else if(h==='#partner-quote-section'||h==='/#partner-quote-section'||h===origin+'/#partner-quote-section')name='partner_quote_click';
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