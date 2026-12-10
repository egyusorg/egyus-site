/* Builds the share-ready pages for every news item that has a `page` field.
   Usage: node build-articles.js <site folder>
   Reads news-data.js and news.html (for the shared header, footer and base styles).
   Writes, for each item:  n/short-name.html      (English share preview)
                           n/short-name-ar.html   (Arabic share preview, opens in Arabic)
   and sitemap.xml in the site folder (and robots.txt if there is none). */
const fs=require('fs'),path=require('path');
const dir=process.argv[2];const SITE='https://egyus.org/';
global.window={};eval(fs.readFileSync(path.join(dir,'news-data.js'),'utf8'));
/* newest first; stories with no date yet stay on top in the order they were added */
const NEWS=window.EGY_NEWS.map((n,k)=>[n,k]).sort((a,b)=>{const x=a[0].d||'9999',y=b[0].d||'9999';return x<y?1:x>y?-1:a[1]-b[1]}).map(p=>p[0]);
const shell=fs.readFileSync(path.join(dir,'news.html'),'utf8');
const cut=(a,b)=>{const i=shell.indexOf(a),j=shell.indexOf(b,i);if(i<0||j<0)throw new Error('shell marker missing: '+a);return shell.slice(i,j+b.length)};
const baseStyle=cut('<style>','</style>');
const fonts=shell.split('\n').filter(l=>/fonts\.g/.test(l)).join('\n');
const headerBlock=shell.slice(shell.indexOf('<style>\n#bar'),shell.indexOf('</header>')+9).replace(' aria-current="page"','');
const footStart=shell.indexOf('<style>\n.foot');let footerBlock=shell.slice(footStart,shell.indexOf('</footer>')+9);
// keep extra footer styles (for example the app store badges) that news.html keeps in their own <style> blocks
{const re=/<style>\/\* app badges \*\/[\s\S]*?<\/style>/g;const extra=(shell.match(re)||[]).filter(function(x){return footerBlock.indexOf(x)<0}).join('\n');if(extra)footerBlock=extra+'\n'+footerBlock;}
if(shell.indexOf('<style>\n#bar')<0||footStart<0)throw new Error('news.html header or footer block not found');
const up=h=>h.replace(/(href|src)="(?!https?:|mailto:|tel:|#|\.\.\/)([^"]+)"/g,'$1="../$2"');
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KL={news:['News','خبر'],event:['Event','فعالية'],media:['Media','وسائط'],article:['Article','مقال']};
const inl=x=>esc(x).replace(/https?:\/\/[^\s<]+/g,u=>'<a href="'+u+'" target="_blank" rel="noopener" dir="ltr">'+u+'</a>');
/* text format: blank line = new paragraph; a paragraph starting with "## " = heading; lines starting with "* " = bullet list */
const body=t=>String(t||'').split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).map(b=>{
  if(/^## /.test(b))return '<h2>'+inl(b.slice(3))+'</h2>';
  const L=b.split('\n');if(L.every(l=>/^\* /.test(l.trim())))return '<ul>'+L.map(l=>'<li>'+inl(l.trim().slice(2))+'</li>').join('')+'</ul>';
  return '<p>'+inl(b).replace(/\n/g,'<br>')+'</p>'}).join('');
const first=t=>{const s=(String(t||'').split(/\n\s*\n/).map(b=>b.trim()).filter(b=>b&&!/^(## |\* )/.test(b))[0]||'').replace(/\s+/g,' ').trim();return s.length>200?s.slice(0,197).replace(/\s+\S*$/,'')+'...':s};
const dUS=d=>{if(!d)return'';const p=d.split('-');return p[1]+'/'+p[2]+'/'+p[0]};
const arPage=p=>p.replace(/\.html$/,'-ar.html');
const pages=NEWS.filter(a=>a.page);
let n=0;
pages.forEach((a,idx)=>{
  const urlEn=SITE+a.page, urlAr=SITE+arPage(a.page);
  const share=a.share||a.img||'assets/share-default.jpg', lab=a.label?[a.label,a.labela]:KL[a.k];
  const pics=(a.img?[a.img]:[]).concat(a.photos||[]);
  const more=[1,2,3].map(k=>pages[(idx+k)%pages.length]).filter((m,k,arr)=>m!==a&&arr.indexOf(m)===k);
  const ld=l=>JSON.stringify({'@context':'https://schema.org','@type':'NewsArticle',headline:(l==='ar'&&a.ta?a.ta:a.t).slice(0,110),
    image:[SITE+share],datePublished:a.d||undefined,inLanguage:l,mainEntityOfPage:l==='ar'?urlAr:urlEn,
    author:{'@type':'Organization',name:'Egyptians United in USA',url:SITE},
    publisher:{'@type':'Organization',name:'Egyptians United in USA',logo:{'@type':'ImageObject',url:SITE+'assets/icon-192.png'}},
    description:first(l==='ar'&&a.xa?a.xa:a.x)}).replace(/</g,'\\u003c');
  const render=l=>{const sl=l==='ar', sTitle=sl&&a.ta?a.ta:a.t, sDesc=first(sl&&a.xa?a.xa:a.x), url=sl?urlAr:urlEn;
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(sTitle)} | ${sl?'الاتحاد العام للمصريين في امريكا':'Egyptians United in USA'}</title>
<meta name="description" content="${esc(sDesc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${urlEn}">
<link rel="alternate" hreflang="ar" href="${urlAr}">
<link rel="icon" href="../favicon.ico?v=2" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="../assets/icon-192.png">
<link rel="apple-touch-icon" href="../assets/icon-180.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${sl?'الاتحاد العام للمصريين في امريكا':'Egyptians United in USA'}">
<meta property="og:title" content="${esc(sTitle)}">
<meta property="og:description" content="${esc(sDesc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE+share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${sl?'ar_AR':'en_US'}">
<meta property="og:locale:alternate" content="${sl?'en_US':'ar_AR'}">
${a.d?'<meta property="article:published_time" content="'+a.d+'">':''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(sTitle)}">
<meta name="twitter:description" content="${esc(sDesc)}">
<meta name="twitter:image" content="${SITE+share}">
<script type="application/ld+json">${ld(l)}</script>
${fonts}
${baseStyle}
</head>
<body>

${up(headerBlock)}

<style>
.nav a[href="../news.html"]{color:var(--gold-2)}
.art{padding:118px 0 60px}
.art .in{width:min(860px,100% - 40px);margin-inline:auto}
.art .back{display:inline-block;color:var(--gold-2);text-decoration:none;font-weight:600;font-size:14.5px;margin-bottom:22px}
.art .back:hover{text-decoration:underline}
.art .meta{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.art .pill{background:var(--gold);color:#16130a;font:700 11.5px/1 var(--body);letter-spacing:.14em;text-transform:uppercase;padding:6px 10px;border-radius:999px}
html[lang="ar"] .art .pill{letter-spacing:0;font-size:13px}
.art .dt{color:var(--muted);font-size:14px;letter-spacing:.04em}
.art h1{font-size:clamp(26px,3.6vw,40px);line-height:1.2;margin:0 0 24px;overflow-wrap:anywhere}
.art .hero{border-radius:16px;overflow:hidden;border:1px solid rgba(212,164,55,.45);margin:0 0 28px;background:#0B0A07}
.art .hero img{width:100%;height:auto;display:block}
.art .hero figcaption{padding:10px 14px;font-size:13px;color:var(--muted);border-top:1px solid var(--line);background:#0B0A07}
.art [data-lb]{cursor:zoom-in}
.art .body{color:#E6DFCF;font-size:17px;line-height:1.85;overflow-wrap:anywhere}
.art .body p{margin:0 0 18px}.art .body h2{font-size:clamp(19px,2.2vw,23px);color:var(--gold-2);margin:32px 0 12px}.art .body ul{margin:0 0 18px;padding-inline-start:22px}.art .body li{margin:0 0 6px}.art .body a{color:var(--gold-2)}
.art .pics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:30px 0 0}
.art .pics img{width:100%;height:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;border:1px solid var(--line);display:block;transition:transform .5s,border-color .3s}
.art .pics img:hover{border-color:var(--gold)}
.art .share{margin-top:34px;padding-top:24px;border-top:1px solid var(--line);display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.art .share b{font:600 13px/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-inline-end:6px}
html[lang="ar"] .art .share b{letter-spacing:0;font-size:15px}
.art .share a,.art .share button{background:rgba(255,255,255,.07);border:1px solid var(--line);color:#fff;text-decoration:none;padding:10px 16px;border-radius:999px;font:600 14px/1 var(--body);cursor:pointer}
.art .share a:hover,.art .share button:hover{border-color:var(--gold);color:var(--gold-2)}
.rel{margin-top:46px}
.rel h2{display:flex;align-items:center;gap:14px;margin:0 0 18px;font:800 15px/1 "Outfit","Alexandria",sans-serif;letter-spacing:.16em;text-transform:uppercase}
html[lang="ar"] .rel h2{letter-spacing:0;font-size:19px}
.rel h2 span{border-inline-start:4px solid var(--gold);padding-inline-start:12px}.rel h2::after{content:"";flex:1;height:1px;background:rgba(212,164,55,.4)}
.rel .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.rel a{display:block;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:#12100B;color:var(--text);text-decoration:none;transition:border-color .3s,transform .4s}
.rel a:hover{border-color:var(--gold);transform:translateY(-3px)}
.rel .th{display:block;aspect-ratio:16/10;background:radial-gradient(120% 120% at 20% 0,rgba(212,164,55,.28),transparent 60%),#0B0A07}
.rel .th img{width:100%;height:100%;object-fit:cover;display:block}
.rel h3{font:600 15px/1.4 "Outfit","Alexandria",sans-serif;margin:0;padding:12px 14px 4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.rel small{display:block;padding:0 14px 14px;color:var(--muted);font-size:12.5px}
.lbx{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.93);display:none;align-items:center;justify-content:center;padding:56px 14px}
.lbx.open{display:flex}
.lbx img{max-width:100%;max-height:100%;border-radius:8px;display:block}
.lbx button{position:absolute;background:rgba(255,255,255,.1);border:1px solid var(--line);color:#fff;width:46px;height:46px;border-radius:50%;font-size:20px;cursor:pointer}
.lbx button:hover{border-color:var(--gold);color:var(--gold-2)}
.lbx .x{top:14px;inset-inline-end:14px}.lbx .p{left:14px;top:50%;margin-top:-23px}.lbx .nx{right:14px;top:50%;margin-top:-23px}
.lbx .c{position:absolute;bottom:16px;left:0;right:0;text-align:center;color:var(--muted);font-size:13.5px}
@media (max-width:700px){.art{padding-top:96px}.art .body{font-size:16px}.art .pics{grid-template-columns:1fr}.rel .g{grid-template-columns:1fr}.rel a{display:grid;grid-template-columns:110px minmax(0,1fr)}.rel .th{aspect-ratio:auto;height:100%;min-height:84px}.lbx .p,.lbx .nx{top:auto;bottom:10px;margin:0}}
</style>
<main>
<article class="art"><div class="in">
  <a class="back" href="../news.html" data-ar="&rarr; كل الأخبار والفعاليات">&larr; All news and events</a>
  <div class="meta"><span class="pill" data-ar="${esc(lab[1])}">${esc(lab[0])}</span>${a.d?'<span class="dt" dir="ltr">'+dUS(a.d)+'</span>':''}${a.where?'<span class="dt">'+esc(a.where)+'</span>':''}</div>
  <h1 data-ar="${esc(a.ta||a.t)}">${esc(a.t)}</h1>
  ${a.img?'<figure class="hero"><img src="../'+esc(a.img)+'" alt="" data-lb="0">'+(a.credit?'<figcaption data-ar="'+esc(a.credita||a.credit)+'">'+esc(a.credit)+'</figcaption>':'')+'</figure>':''}
  <div class="body" data-ar-html="${esc(body(a.xa||a.x))}">${body(a.x||a.xa)}</div>
  ${(a.photos||[]).length?'<div class="pics">'+a.photos.map((p,k)=>'<img src="../'+esc(p)+'" alt="" loading="lazy" data-lb="'+(k+(a.img?1:0))+'">').join('')+'</div>':''}
  <div class="share"><b data-ar="شارك">Share</b>
    <a data-sh="fb" href="#" target="_blank" rel="noopener">Facebook</a>
    <a data-sh="wa" href="#" target="_blank" rel="noopener">WhatsApp</a>
    <a data-sh="x" href="#" target="_blank" rel="noopener">X</a>
    <a data-sh="in" href="#" target="_blank" rel="noopener">LinkedIn</a>
    <button type="button" id="copy" data-ar="نسخ الرابط">Copy link</button>
  </div>
  ${more.length?'<section class="rel"><h2><span data-ar="أخبار أخرى">More news</span></h2><div class="g">'+more.map(m=>'<a href="'+esc(path.basename(m.page))+'"><span class="th">'+(m.img?'<img src="../'+esc(m.img)+'" alt="" loading="lazy">':'')+'</span><div><h3 data-ar="'+esc(m.ta||m.t)+'">'+esc(m.t)+'</h3>'+(m.d?'<small dir="ltr">'+dUS(m.d)+'</small>':'<small></small>')+'</div></a>').join('')+'</div></section>':''}
</div></article>
</main>
<div class="lbx" id="lbx" role="dialog" aria-modal="true" aria-label="Picture viewer"><button type="button" class="x" aria-label="Close">&times;</button><button type="button" class="p" aria-label="Previous picture">&larr;</button><img alt=""><button type="button" class="nx" aria-label="Next picture">&rarr;</button><div class="c"></div></div>

${up(footerBlock)}

<script>
(function(){
  var root=document.documentElement,FORCE=${JSON.stringify(sl?'ar':'')};
  var SH={en:{u:${JSON.stringify(urlEn)},t:${JSON.stringify(a.t).replace(/</g,'\\u003c')}},ar:{u:${JSON.stringify(urlAr)},t:${JSON.stringify(a.ta||a.t).replace(/</g,'\\u003c')}}};
  var nodes=[].slice.call(document.querySelectorAll('[data-ar],[data-ar-html]'));
  nodes.forEach(function(n){ if(n.hasAttribute('data-ar-html')) n.dataset.enHtml=n.innerHTML; else n.dataset.en=n.textContent; });
  var lbtn=document.getElementById('lang');
  function shareLinks(){var s=SH[root.lang==='ar'?'ar':'en'],u=encodeURIComponent(s.u),t=encodeURIComponent(s.t);
    var m={fb:'https://www.facebook.com/sharer/sharer.php?u='+u,wa:'https://wa.me/?text='+t+'%20'+u,x:'https://x.com/intent/tweet?url='+u+'&text='+t,'in':'https://www.linkedin.com/sharing/share-offsite/?url='+u};
    [].forEach.call(document.querySelectorAll('[data-sh]'),function(a){a.href=m[a.getAttribute('data-sh')]})}
  function setLang(l){root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
    nodes.forEach(function(n){ if(n.hasAttribute('data-ar-html')) n.innerHTML=l==='ar'?n.getAttribute('data-ar-html'):n.dataset.enHtml; else n.textContent=l==='ar'?n.getAttribute('data-ar'):n.dataset.en; });
    lbtn.textContent=l==='ar'?'English':'العربية';shareLinks();try{localStorage.setItem('egy-lang',l)}catch(e){}}
  lbtn.addEventListener('click',function(){setLang(root.lang==='ar'?'en':'ar')});
  var menu=document.getElementById('menu'),nav=document.getElementById('nav');
  menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
  var cp=document.getElementById('copy');
  cp.addEventListener('click',function(){var u=SH[root.lang==='ar'?'ar':'en'].u,done=function(){var o=cp.textContent;cp.textContent=root.lang==='ar'?'تم النسخ':'Copied';setTimeout(function(){cp.textContent=o},1600)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,function(){});});
  shareLinks();
  var want=FORCE;try{ if(!want&&localStorage.getItem('egy-lang')==='ar') want='ar'; }catch(e){}
  if(want==='ar') setLang('ar');
  /* picture viewer */
  var PICS=${JSON.stringify(pics.map(p=>'../'+p))},lb=document.getElementById('lbx'),li=lb.querySelector('img'),lc=lb.querySelector('.c'),cur=0;
  function showP(i){cur=(i+PICS.length)%PICS.length;li.src=PICS[cur];lc.textContent=PICS.length>1?(cur+1)+' / '+PICS.length:'';lb.classList.add('open');document.body.style.overflow='hidden'}
  function closeP(){lb.classList.remove('open');document.body.style.overflow=''}
  [].forEach.call(document.querySelectorAll('[data-lb]'),function(im){im.addEventListener('click',function(){showP(+im.getAttribute('data-lb'))})});
  lb.querySelector('.x').addEventListener('click',closeP);
  lb.querySelector('.p').addEventListener('click',function(e){e.stopPropagation();showP(cur-1)});
  lb.querySelector('.nx').addEventListener('click',function(e){e.stopPropagation();showP(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)closeP()});
  if(PICS.length<2){lb.querySelector('.p').style.display='none';lb.querySelector('.nx').style.display='none'}
  addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeP();if(e.key==='ArrowLeft')showP(cur-1);if(e.key==='ArrowRight')showP(cur+1)});
  var bar=document.getElementById('bar'),top=document.getElementById('top'),tick=false;
  function onScroll(){var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform='scaleX('+(h>0?y/h:0)+')';top.classList.toggle('solid',y>40);tick=false}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
})();
</script>
</body>
</html>
`};
  const out=path.join(dir,a.page);fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,render('en'));fs.writeFileSync(path.join(dir,arPage(a.page)),render('ar'));n++;console.log('built',a.page,'+ -ar');
});
/* sitemap for search engines */
const today=new Date().toISOString().slice(0,10);
const sitePages=['','about.html','services.html','team.html','news.html','gallery.html','membership.html','contact.html'];
const urls=sitePages.map(p=>({loc:SITE+p,mod:today})).concat(pages.flatMap(a=>[{loc:SITE+a.page,mod:a.d||today},{loc:SITE+arPage(a.page),mod:a.d||today}]));
fs.writeFileSync(path.join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u.loc+'</loc><lastmod>'+u.mod+'</lastmod></url>').join('\n')+'\n</urlset>\n');
if(!fs.existsSync(path.join(dir,'robots.txt')))fs.writeFileSync(path.join(dir,'robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: '+SITE+'sitemap.xml\n');
console.log(n+' article(s), '+(n*2)+' pages, sitemap.xml with '+urls.length+' links');
