/* Quantum live chat: load the Channel Talk SDK only on a visitor's request. */
(function () {
  'use strict';
  if (document.getElementById('quantum-chat-launcher')) return;
  var style = document.createElement('style');
  style.textContent = '#quantum-chat-launcher{position:fixed;right:20px;bottom:20px;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));z-index:90;display:inline-flex;align-items:center;gap:9px;box-sizing:border-box;min-height:0;background:#15385f;color:#fff;border:1px solid #15385f;border-radius:8px;padding:10px 13px;font-family:inherit;font-weight:800;font-size:.9rem;line-height:1.4;box-shadow:none;cursor:pointer;letter-spacing:normal;white-space:nowrap}#quantum-chat-launcher[hidden]{display:none!important}#quantum-chat-launcher:hover{background:#102a4a}#quantum-chat-launcher:focus-visible{outline:3px solid #89b7ed;outline-offset:3px}#quantum-chat-launcher:disabled{cursor:wait;opacity:.8}#quantum-chat-launcher .qc-icon{width:18px;height:15px;border:1.6px solid currentColor;border-radius:5px;position:relative;box-sizing:border-box;flex:none}#quantum-chat-launcher .qc-icon:after{content:"";position:absolute;left:3px;bottom:-4px;width:5px;height:5px;border-left:1.6px solid currentColor;transform:skewY(-40deg);background:inherit}#quantum-chat-launcher .qc-icon:before{content:"";position:absolute;left:3px;right:3px;top:4px;height:1.5px;background:currentColor;box-shadow:0 4px 0 currentColor}@media(max-width:680px){#quantum-chat-launcher{padding:8px 9px;font-size:.8rem}}@media(max-width:560px){#quantum-chat-launcher{right:max(12px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom))}}html.quote-only #quantum-chat-launcher{display:none!important}@media (max-width:520px){html body #ch-plugin-script.ch-desk-messenger{left:8px!important;right:8px!important;width:auto!important;min-width:0!important;max-width:calc(100vw - 16px)!important;min-height:0!important;max-height:calc(100vh - 108px)!important;max-height:calc(100dvh - 108px)!important;box-sizing:border-box!important}}';
  document.head.appendChild(style);
  var button = document.createElement('button');
  button.id = 'quantum-chat-launcher';
  button.type = 'button';
  button.setAttribute('aria-label','채널톡 채팅 상담 열기');
  button.title = '채널톡을 통해 퀀텀에 문의하기';
  var icon = document.createElement('span');
  icon.className = 'qc-icon';
  icon.setAttribute('aria-hidden','true');
  var label = document.createElement('span');
  label.textContent = '채팅 상담';
  button.appendChild(icon);
  button.appendChild(label);
  document.body.appendChild(button);
  var ready = false, pending = false, timer;
  function reset(message) {
    clearTimeout(timer);
    pending = false;
    button.disabled = false;
    label.textContent = message || '채팅 상담';
    button.removeAttribute('aria-busy');
  }
  function start() {
    window.ChannelIO('boot', {
      pluginKey: 'ab48361a-69c8-45e4-b2e7-b3adacbc546e',
      language: 'ko',
      appearance: 'light',
      hideChannelButtonOnBoot: true,
      hidePopup: true,
      mobileMessengerMode: 'iframe',
      trackDefaultEvent: false,
      trackUtmSource: false
    }, function (error) {
      if (error) { reset('상담 다시 시도'); return; }
      ready = true;
      reset();
      var opening = true;
      window.ChannelIO('onShowMessenger', function () { opening = false; button.hidden = true; });
      window.ChannelIO('onHideMessenger', function () { opening = false; button.hidden = false; });
      window.ChannelIO('showMessenger');
      // A newly booted messenger may not be ready for the first open command yet.
      setTimeout(function () { if (opening) window.ChannelIO('showMessenger'); }, 900);
      setTimeout(function () { if (opening) { opening = false; window.ChannelIO('showMessenger'); } }, 2200);
    });
  }
  button.addEventListener('click', function () {
    if (ready) { window.ChannelIO('showMessenger'); return; }
    if (pending) return;
    pending = true;
    button.disabled = true;
    button.setAttribute('aria-busy','true');
    label.textContent = '연결 중…';
    timer = setTimeout(function () { reset('상담 다시 시도'); }, 20000);
    if (window.ChannelIO && window.ChannelIOInitialized) { start(); return; }
    var w = window;
    if (!w.ChannelIO) {
      var ch = function () { ch.c(arguments); };
      ch.q = [];
      ch.c = function (args) { ch.q.push(args); };
      w.ChannelIO = ch;
    }
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://cdn.channel.io/plugin/ch-plugin-web.js';
    tag.referrerPolicy = 'no-referrer';
    w.ChannelIOInitialized = true;
    tag.onerror = function () {
      w.ChannelIOInitialized = false;
      if (w.ChannelIO && w.ChannelIO.q) delete w.ChannelIO;
      tag.remove();
      reset('상담 다시 시도');
    };
    document.head.appendChild(tag);
    start();
  });
})();
