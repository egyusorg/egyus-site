/* Egyptians United in USA - "inside the app" mode.
   When a page of this website is shown inside the EGYus mobile app, the website's own header and
   footer are hidden: the app supplies its own top bar and bottom tabs. Normal visitors are not
   affected. Every page must load this file in its <head>. */
(function () {
  var framed = false, own = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (!framed) return;
  /* frames the website makes of its own pages (the admin panel does) are left alone */
  try { own = window.top.location.host === location.host && window.top.location.pathname.indexOf('/app-preview') !== 0; } catch (e) { own = false; }
  if (own) return;
  var OK = /^(capacitor:\/\/localhost|https?:\/\/localhost(:\d+)?|https:\/\/(www\.)?egyus\.org)$/;
  var de = document.documentElement;
  de.classList.add('in-app');
  var st = document.createElement('style');
  st.textContent =
    'html.in-app header.top,html.in-app footer.foot,html.in-app footer.tfoot,html.in-app #egyIntro,html.in-app .skip-link{display:none!important}' +
    'html.in-app body{padding-top:0!important}' +
    'html.in-app main{padding-top:14px}' +
    /* bars that stick under the website header stick to the very top here, since that header is hidden */
    'html.in-app .stabs{top:0!important}' +
    /* admin pages that strip their own padding when framed get it back inside the app */
    'html.in-app.embed,html.in-app.embed body{background:#060606!important}' +
    'html.in-app.embed .wrap{padding:0 14px!important}' +
    'html.in-app.embed main{padding:14px 0 28px!important}' +
    'html.in-app .evl{flex-wrap:wrap}html.in-app .evl .grow{flex:1 1 58%}';
  (document.head || de).appendChild(st);
  function ready() { try { window.parent.postMessage({ egy: 'ready', path: location.pathname, title: document.title }, '*'); } catch (e) {} }
  window.addEventListener('message', function (e) {
    if (!OK.test(e.origin) || e.source !== window.parent) return;
    var d = e.data || {}; if (d.egy !== 'cfg') return;
    var again = false;
    try {
      if (d.lang === 'ar' || d.lang === 'en') {
        var cur = localStorage.getItem('egy-lang') === 'ar' ? 'ar' : 'en';
        if (cur !== d.lang) { localStorage.setItem('egy-lang', d.lang); again = true; }
      }
      if (d.tok && d.tok.t) {
        var k = 'egyus.admin.tok', old = null;
        try { old = JSON.parse(localStorage.getItem(k) || 'null'); } catch (x) {}
        if (!old || old.t !== d.tok.t) { localStorage.setItem(k, JSON.stringify({ t: d.tok.t, n: d.tok.n || '' })); again = true; }
      }
      /* reload once so the page starts in the app's language and already signed in */
      if (again && !sessionStorage.getItem('egy.app.r')) { sessionStorage.setItem('egy.app.r', '1'); location.reload(); return; }
      sessionStorage.removeItem('egy.app.r');
    } catch (x) {}
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
