
/*!
 * MAX555 Entry Popup
 * Theme: Premium Black & Red
 * Vanilla JavaScript - No Dependencies
 */

(function () {
  'use strict';

  var CONFIG = {
    paths: [],
    delayShow: 800,
    frequency: 'once-per-session',
    debug: false,

    logoUrl: 'logo-max555.webp',
    logoAlt: 'MAX555',

    bannerUrl: 'max555banner.png',
    bannerAlt: 'MAX555',

    officialUrl: 'https://max555line.vip/line-max555',
    lineUrl: 'https://max555line.vip/line-max555',

    text: {
      title: 'MAX555 ทางเข้าเว็บไซต์',
      lineTitle: 'LINE',
      lineSub: 'ติดต่อฝ่ายบริการลูกค้า',
      noticeTitle: 'ตรวจสอบลิงก์ก่อนใช้งาน',
      noticeBody: 'โปรดใช้เฉพาะลิงก์ด้านล่างนี้ และระวังเว็บไซต์ปลอมที่ใช้ชื่อคล้ายกัน',
      copyHint: 'แตะเพื่อคัดลอกลิงก์',
      copied: 'คัดลอกแล้ว',
      close: 'ปิด',
      footer: '© ' + new Date().getFullYear() + ' MAX555'
    }
  };

  var KEY = 'max_popup_last';
  var ID = 'max-pop';

  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.slice(0, s.lastIndexOf('/') + 1) : '';
  })();

  function resolve(url) {
    if (!url || /^(https?:)?\/\/|^data:|^\//.test(url)) {
      return url;
    }
    return BASE + url;
  }

  function store(type) {
    try {
      return type === 'session'
        ? window.sessionStorage
        : window.localStorage;
    } catch (e) {
      return null;
    }
  }

  function shouldRun() {
    if (CONFIG.debug) return true;

    if (
      CONFIG.paths.length &&
      CONFIG.paths.indexOf(location.pathname) === -1
    ) {
      return false;
    }

    var s;

    if (CONFIG.frequency === 'once-per-session') {
      s = store('session');

      try {
        if (s && s.getItem(KEY)) return false;
      } catch (e) {}

    } else if (CONFIG.frequency === 'once-per-day') {
      s = store('local');

      try {
        var last = s && parseInt(s.getItem(KEY), 10);

        if (last && Date.now() - last < 864e5) {
          return false;
        }
      } catch (e) {}
    }

    return true;
  }

  function remember() {
    var s = store(
      CONFIG.frequency === 'once-per-day'
        ? 'local'
        : 'session'
    );

    try {
      if (s) s.setItem(KEY, String(Date.now()));
    } catch (e) {}
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }

  /* ===================================
     MAX555 BLACK & RED PREMIUM CSS
  =================================== */

  var CSS = `
    :host {
      all: initial;
    }

    * {
      box-sizing: border-box;
    }

    img, svg {
      display: block;
      max-width: 100%;
    }

    .ov {
      --bg: #141416;
      --bg-dark: #0d0d0d;
      --red: #ed1026;
      --red-dark: #a60919;
      --gold: #ffc65c;
      --txt: #ffffff;
      --muted: rgba(255,255,255,.65);
      --line: rgba(237,16,38,.35);
      --ok: #06c755;

      position: fixed;
      inset: 0;
      z-index: 2147483647;

      display: flex;
      align-items: center;
      justify-content: center;

      padding: 20px 16px;

      background: rgba(0,0,0,.78);

      -webkit-backdrop-filter: blur(7px);
      backdrop-filter: blur(7px);

      font-family:
        "Kanit",
        "Noto Sans Thai",
        "Leelawadee UI",
        system-ui,
        sans-serif;

      color: var(--txt);

      animation: maxFade .35s ease forwards;
      transition: opacity .3s ease;
    }

    .c {
      position: relative;

      width: 100%;
      max-width: 400px;

      max-height: calc(100vh - 40px);
      max-height: calc(100dvh - 40px);

      overflow: auto;

      border-radius: 20px;
      border: 1px solid var(--line);

      background:
        radial-gradient(
          ellipse at top,
          rgba(160,9,25,.25),
          transparent 65%
        ),
        #141416;

      box-shadow:
        0 25px 70px rgba(0,0,0,.85),
        0 0 25px rgba(237,16,38,.15),
        inset 0 1px 0 rgba(255,255,255,.06);

      animation: maxIn .5s cubic-bezier(.25,1,.2,1.1) forwards;

      transition:
        transform .3s ease,
        filter .3s ease;

      scrollbar-width: thin;
      scrollbar-color: #a60919 #141416;
    }

    .hd {
      display: flex;
      align-items: center;
      justify-content: center;

      position: relative;

      padding: 18px 60px;

      background: linear-gradient(
        180deg,
        #1d1013,
        #141416
      );

      border-bottom: 1px solid var(--line);
    }

    .logo {
      height: 48px;
      width: auto;
      max-width: 100%;
      object-fit: contain;

      filter: drop-shadow(
        0 0 8px rgba(237,16,38,.25)
      );
    }

    .word {
      font-size: 32px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: .03em;

      background: linear-gradient(
        180deg,
        #ffffff 0%,
        #ffc65c 45%,
        #b66b0d 100%
      );

      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .x {
      position: absolute;
      right: 14px;
      top: 50%;

      transform: translateY(-50%);

      width: 38px;
      height: 38px;

      border-radius: 50%;

      display: grid;
      place-items: center;

      cursor: pointer;
      color: #ffffff;

      background: linear-gradient(
        145deg,
        #ed1026,
        #a60919
      );

      border: 1px solid #ff3447;

      box-shadow:
        0 3px 12px rgba(237,16,38,.25);

      transition:
        background .2s,
        transform .2s;
    }

    .x:hover {
      background: #ff263b;
    }

    .x:active {
      transform: translateY(-50%) scale(.94);
    }

    .bd {
      padding: 20px 18px 18px;
      display: grid;
      gap: 14px;
    }

    h2 {
      margin: 0;

      text-align: center;
      font-size: 21px;
      font-weight: 700;

      color: #ffffff;

      text-shadow:
        0 2px 10px rgba(237,16,38,.25);
    }

    .ban {
      position: relative;
      overflow: hidden;

      border-radius: 12px;
      border: 1px solid var(--line);

      aspect-ratio: 2 / 1;

      background: #21090d;
    }

    .ban.img {
      aspect-ratio: auto;
    }

    .ban img {
      width: 100%;
      height: auto;
      display: block;
    }

    .ban::after {
      content: "";

      position: absolute;
      top: 0;
      left: -150%;

      width: 60%;
      height: 100%;

      pointer-events: none;

      background: linear-gradient(
        100deg,
        transparent,
        rgba(255,255,255,.18),
        transparent
      );

      transform: skewX(-20deg);

      animation: maxShine 4s ease-in-out 1s infinite;
    }

    .ph {
      height: 100%;

      display: grid;
      place-items: center;

      text-align: center;
      padding: 12px;

      font-size: 13px;
      color: var(--muted);

      border: 2px dashed var(--line);
      border-radius: 12px;
    }

    .row {
      display: flex;
      align-items: center;
      gap: 14px;

      min-height: 66px;
      padding: 12px 14px;

      border-radius: 12px;

      text-decoration: none;
      color: #ffffff;

      background: linear-gradient(
        100deg,
        #ed1026 0%,
        #b5091b 100%
      );

      border: 1px solid rgba(255,75,90,.65);

      box-shadow:
        0 5px 16px rgba(237,16,38,.22);

      transition:
        transform .2s,
        background .2s,
        box-shadow .2s;
    }

    .row:hover {
      transform: translateY(-2px);

      background: linear-gradient(
        100deg,
        #ff263b,
        #d60d21
      );

      box-shadow:
        0 5px 20px rgba(237,16,38,.4);
    }

    .ic {
      flex: none;

      width: 44px;
      height: 44px;

      border-radius: 10px;

      display: grid;
      place-items: center;

      background: #111111;
      color: #06c755;

      border: 1px solid rgba(255,255,255,.12);
    }

    .row b {
      display: block;
      font-size: 18px;
      font-weight: 800;
    }

    .row small {
      display: block;
      font-size: 13px;
      color: rgba(255,255,255,.85);
    }

    .row .ch {
      margin-left: auto;
      color: #ffffff;
    }

    .nt {
      border-radius: 12px;
      padding: 15px;

      background: #0d0d0d;

      border: 1px solid var(--line);
      border-left: 3px solid #ed1026;
    }

    .nt h3 {
      display: flex;
      align-items: center;
      gap: 10px;

      margin: 0 0 10px;

      font-size: 15px;
      font-weight: 700;

      color: #ffffff;
    }

    .nt h3 svg {
      flex: none;
      color: #ed1026;
      animation: maxPulse 2.4s ease-in-out infinite;
    }

    .nt p {
      margin: 0 0 12px;

      font-size: 14px;
      line-height: 1.7;

      color: var(--muted);
    }

    .cp {
      width: 100%;
      min-height: 48px;

      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;

      padding: 10px 12px;

      cursor: pointer;

      font: inherit;
      font-size: 14px;
      font-weight: 600;

      color: #ffffff;

      border: 1px solid #ed1026;
      border-radius: 9px;

      background: #18181b;

      box-shadow:
        inset 0 2px 4px rgba(0,0,0,.5);

      transition:
        background .2s,
        transform .15s,
        box-shadow .2s;
    }

    .cp svg {
      flex: none;
      color: #ed1026;
    }

    .cp:hover {
      background: #260d12;

      box-shadow:
        0 0 12px rgba(237,16,38,.2);
    }

    .cp:active {
      transform: scale(.98);
    }

    .cp span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .nt .hint {
      margin: 12px 0 2px;

      text-align: center;

      font-size: 12px;
      line-height: 1.5;

      color: var(--muted);

      min-height: 1.5em;
    }

    .hint.ok {
      color: #06c755;
    }

    .ft {
      padding: 0 20px 18px;

      text-align: center;

      font-size: 12px;
      color: #888888;
    }

    :focus-visible {
      outline: 2px solid #ed1026;
      outline-offset: 3px;
    }

    @keyframes maxFade {
      from {
        opacity: 0;
      }

      to {
        opacity: 1;
      }
    }

    @keyframes maxIn {
      0% {
        opacity: 0;

        transform:
          perspective(1000px)
          rotateX(12deg)
          scale(.9)
          translateY(40px);

        filter: blur(4px);
      }

      100% {
        opacity: 1;
        transform: none;
        filter: none;
      }
    }

    @keyframes maxShine {
      0% {
        left: -150%;
      }

      50%, 100% {
        left: 150%;
      }
    }

    @keyframes maxPulse {
      0%, 100% {
        transform: scale(1);
      }

      50% {
        transform: scale(1.1);
      }
    }

    @media (max-width: 480px) {
      .ov {
        padding: 12px;
      }

      .c {
        max-width: 380px;
        border-radius: 16px;
      }

      .bd {
        padding: 16px 14px;
        gap: 12px;
      }

      .logo {
        height: 42px;
      }

      h2 {
        font-size: 19px;
      }

      .cp {
        font-size: 13px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .ov, .c {
        animation: maxFade .2s ease forwards;
      }

      .nt h3 svg {
        animation: none;
      }

      .ban::after {
        display: none;
      }
    }
  `;

  /* ===================================
     SVG ICONS
  =================================== */

  var ICON_X = `
    <svg width="18" height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18"/>
    </svg>
  `;

  var ICON_CHAT = `
    <svg width="25" height="25"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true">
      <path d="M12 3C6.5 3 2 6.6 2 11c0 3.9
      3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7
      0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5
      8-6C21.4 14.3 22 12.7 22 11
      c0-4.4-4.5-8-10-8z"/>
    </svg>
  `;

  var ICON_CHEV = `
    <svg width="20" height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true">
      <path d="M9 6l6 6-6 6"/>
    </svg>
  `;

  var ICON_SHIELD = `
    <svg width="20" height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linejoin="round"
      aria-hidden="true">
      <path d="M12 3l8 3v6c0 4.5-3.4
      8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  `;

  var ICON_COPY = `
    <svg width="18" height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true">
      <rect x="9" y="9"
        width="12" height="12" rx="2"/>
      <path d="M5 15V5a2 2 0 012-2h10"/>
    </svg>
  `;

  var prevFocus = null;
  var host = null;
  var root = null;

  /* ===================================
     CLOSE POPUP
  =================================== */

  function close() {
    if (!host || host.dataset.closing) return;

    var h = host;
    var el = root.querySelector('.ov');

    h.dataset.closing = '1';

    el.style.animation = 'none';
    el.style.opacity = '1';

    var c = el.querySelector('.c');

    var reduce = window.matchMedia &&
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    if (c && !reduce) {
      c.style.animation = 'none';

      c.style.transform =
        'perspective(1000px) rotateX(12deg) scale(.9) translateY(40px)';

      c.style.filter = 'blur(4px)';
    }

    requestAnimationFrame(function () {
      el.style.opacity = '0';
    });

    document.removeEventListener(
      'keydown',
      onKey,
      true
    );

    setTimeout(function () {
      h.remove();

      host = null;
      root = null;

      document.documentElement.style.overflow =
        h.dataset.ov || '';

      if (prevFocus && prevFocus.focus) {
        prevFocus.focus();
      }

    }, 300);
  }

  /* ===================================
     KEYBOARD SUPPORT
  =================================== */

  function onKey(e) {
    if (!host) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }

    if (e.key !== 'Tab') return;

    var f = root.querySelectorAll(
      'a[href],button:not([disabled])'
    );

    if (!f.length) return;

    var first = f[0];
    var last = f[f.length - 1];

    var active =
      root.activeElement || document.activeElement;

    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();

    } else if (
      !e.shiftKey &&
      (
        active === last ||
        !host.contains(document.activeElement)
      )
    ) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ===================================
     COPY LINK
  =================================== */

  function copy(text, done) {
    if (navigator.clipboard && window.isSecureContext) {

      navigator.clipboard.writeText(text).then(
        done,
        function () {
          fallback(text, done);
        }
      );

    } else {
      fallback(text, done);
    }
  }

  function fallback(text, done) {
    var ta = document.createElement('textarea');

    ta.value = text;
    ta.setAttribute('readonly', '');

    ta.style.cssText =
      'position:fixed;top:-1000px;opacity:0';

    document.body.appendChild(ta);

    ta.select();

    try {
      if (document.execCommand('copy')) {
        done();
      }
    } catch (e) {}

    ta.remove();
  }

  /* ===================================
     OPEN POPUP
  =================================== */

  function open() {
    if (host) return;

    prevFocus = document.activeElement;

    var T = CONFIG.text;

    var logo = CONFIG.logoUrl
      ? '<img class="logo" src="' +
        esc(resolve(CONFIG.logoUrl)) +
        '" alt="' +
        esc(CONFIG.logoAlt) +
        '">'
      : '<span class="word">' +
        esc(CONFIG.logoAlt) +
        '</span>';

    var banner = CONFIG.bannerUrl
      ? '<img src="' +
        esc(resolve(CONFIG.bannerUrl)) +
        '" alt="' +
        esc(CONFIG.bannerAlt) +
        '" decoding="async">'
      : '<div class="ph">MAX555 BANNER</div>';

    var line = CONFIG.lineUrl
      ? '<a class="row" href="' +
        esc(CONFIG.lineUrl) +
        '" target="_blank" rel="noopener noreferrer">' +

        '<span class="ic">' +
        ICON_CHAT +
        '</span>' +

        '<span><b>' +
        esc(T.lineTitle) +
        '</b><small>' +
        esc(T.lineSub) +
        '</small></span>' +

        '<span class="ch">' +
        ICON_CHEV +
        '</span></a>'

      : '';

    host = document.createElement('max-popup');

    host.id = ID;

    host.setAttribute(
      'style',
      'all:initial;position:fixed;inset:0;' +
      'z-index:2147483647;display:block'
    );

    root = host.attachShadow
      ? host.attachShadow({ mode: 'open' })
      : host;

    var st = document.createElement('style');

    st.textContent = CSS;

    root.appendChild(st);

    var el = document.createElement('div');

    el.className = 'ov';

    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', ID + '-t');

    el.innerHTML =
      '<div class="c">' +

        '<div class="hd">' +
          logo +

          '<button type="button" class="x" aria-label="' +
          esc(T.close) +
          '">' +
          ICON_X +
          '</button>' +

        '</div>' +

        '<div class="bd">' +

          '<h2 id="' +
          ID +
          '-t">' +
          esc(T.title) +
          '</h2>' +

          '<div class="ban' +
          (CONFIG.bannerUrl ? ' img' : '') +
          '">' +
          banner +
          '</div>' +

          line +

          '<div class="nt">' +

            '<h3>' +
            ICON_SHIELD +
            esc(T.noticeTitle) +
            '</h3>' +

            '<p>' +
            esc(T.noticeBody) +
            '</p>' +

            '<button type="button" class="cp" aria-label="' +
            esc(T.copyHint + ' ' + CONFIG.officialUrl) +
            '">' +

              '<span>' +
              esc(
                CONFIG.officialUrl.replace(
                  /^https?:\/\//,
                  ''
                )
              ) +
              '</span>' +

              ICON_COPY +

            '</button>' +

            '<p class="hint" aria-live="polite">' +
            esc(T.copyHint) +
            '</p>' +

          '</div>' +

        '</div>' +

        '<div class="ft">' +
        esc(T.footer) +
        '</div>' +

      '</div>';

    root.appendChild(el);

    host.dataset.ov =
      document.documentElement.style.overflow;

    document.documentElement.style.overflow =
      'hidden';

    document.body.appendChild(host);

    el.addEventListener('click', function (e) {
      if (e.target === el) close();
    });

    el.querySelector('.x').addEventListener(
      'click',
      close
    );

    var hint = el.querySelector('.hint');

    el.querySelector('.cp').addEventListener(
      'click',
      function () {

        copy(CONFIG.officialUrl, function () {

          hint.textContent = T.copied;
          hint.classList.add('ok');

          setTimeout(function () {

            hint.textContent = T.copyHint;
            hint.classList.remove('ok');

          }, 2000);

        });
      }
    );

    document.addEventListener(
      'keydown',
      onKey,
      true
    );

    el.querySelector('.x').focus({
      preventScroll: true
    });

    remember();
  }

  /* ===================================
     PUBLIC CONFIGURATION
  =================================== */

  var override =
    window.MAX_POPUP_CONFIG ||
    window.SWD_POPUP_CONFIG;

  if (override) {

    for (var k in override) {

      if (k === 'text') {

        for (var t in override.text) {
          CONFIG.text[t] = override.text[t];
        }

      } else {
        CONFIG[k] = override[k];
      }
    }
  }

  window.MAXPopup = {
    open: open,
    close: close
  };

  window.SWDPopup = window.MAXPopup;

  function boot() {
    if (shouldRun()) {
      setTimeout(open, CONFIG.delayShow);
    }
  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      boot
    );

  } else {
    boot();
  }

})();
