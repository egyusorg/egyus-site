/* Egyptians United in USA - landing intro. Plays a short animated scene, then the home page appears unchanged. */
function egyIntroRun(forceK, forceAll) {
  try {
    var oldO = document.getElementById('egyIntro'); if (oldO) oldO.remove();
    var oldS = document.getElementById('egyIntroCss'); if (oldS) oldS.remove();
    document.documentElement.style.overflow = '';
    var d = document, de = d.documentElement, q = location.search;
    if (/[?&]nointro\b/.test(q)) return;
    var force = !!forceAll || /[?&]intro\b/.test(q);
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    var internal = false;
    try { internal = d.referrer && new URL(d.referrer).origin === location.origin; } catch (e) {}
    if (!force && internal && nav.type !== 'reload') return;

    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- drawing helpers (viewBox 800 x 400) ---------- */
    function r1(n) { return Math.round(n * 10) / 10; }
    function lg(id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
    function rg(id, c, o) { return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + o + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }
    var DEFS = '<defs>' + lg('egLit', '#a8802c', '#3b2a10') + lg('egSh', '#3d2c12', '#110b04') + lg('egD1', '#2e200c', '#070402') + lg('egD2', '#403014', '#0e0a04') + lg('egW', '#2b1e0a', '#070402') + lg('egSn', '#caa043', '#6d5018') +
      rg('egGl', '#F1D58A', .5) + rg('egGl2', '#E2A93B', .45) + rg('egSun', '#FFE9A8', 1) +
      '<g id="egCam"><path d="M2 22Q4 13 13 13Q20 11 28 14Q33 15 35 11L37 4Q39 2 42 3L45 6Q45 9 41 9L39 13Q37 21 34 23L34 38L31 38L30 25L25 25L24 38L21 38L20 24L12 24L11 38L8 38L9 24Z" fill="#080502"/></g>' +
      '<g id="egLan"><path d="M8 0H16L18 6H6Z" fill="#8a6521"/><path d="M6 6H18L21 27Q12 36 3 27Z" fill="url(#egSn)"/><path d="M12 8V30M8 10L6 27M16 10L18 27" stroke="#2a1b06" stroke-width=".8" fill="none"/><path d="M10 34L12 40L14 34Z" fill="#8a6521"/></g></defs>';
    function path(d, f, c) { return '<path pathLength="1"' + (c ? ' class="' + c + '"' : '') + ' d="' + d + '" fill="' + (f || 'none') + '"/>'; }
    function poly(pts, f) { return path('M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z', f); }
    function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
    function pyr(A, L, C, R, n) {
      var s = poly([A, L, C], 'url(#egLit)') + poly([A, C, R], 'url(#egSh)'), a = '', b = '';
      for (var i = 1; i < n; i++) { var t = i / n, p = lerp(A, L, t), q = lerp(A, C, t), z = lerp(A, R, t); a += 'M' + r1(p[0]) + ' ' + r1(p[1]) + 'L' + r1(q[0]) + ' ' + r1(q[1]); b += 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(z[0]) + ' ' + r1(z[1]); }
      return s + path(a, 'none', 'ln') + path(b, 'none', 'ln');
    }
    function felucca(tx, ty, s) {
      return '<g transform="translate(' + tx + ' ' + ty + ') scale(' + s + ')">' +
        path('M150 330Q250 346 372 328L346 352Q262 362 178 352Z', 'url(#egSh)') +
        path('M270 330V140', 'none') +
        path('M165 322L305 100Q352 214 338 324Z', 'url(#egSn)') +
        path('M175 316L300 126M215 318L318 156M262 320L330 200', 'none', 'ln') +
        path('M150 330Q158 318 168 322', 'none') + '</g>';
    }
    function palm(x, y, h) {
      return path('M' + x + ' ' + y + 'Q' + (x + 6) + ' ' + (y - h / 2) + ' ' + (x + 2) + ' ' + (y - h), 'none') +
        path('M' + (x + 2) + ' ' + (y - h) + 'Q' + (x - 20) + ' ' + (y - h - 10) + ' ' + (x - 34) + ' ' + (y - h + 12) + 'M' + (x + 2) + ' ' + (y - h) + 'Q' + (x + 26) + ' ' + (y - h - 12) + ' ' + (x + 40) + ' ' + (y - h + 10) + 'M' + (x + 2) + ' ' + (y - h) + 'Q' + (x - 6) + ' ' + (y - h - 26) + ' ' + (x - 18) + ' ' + (y - h - 20) + 'M' + (x + 2) + ' ' + (y - h) + 'Q' + (x + 12) + ' ' + (y - h - 26) + ' ' + (x + 24) + ' ' + (y - h - 18), 'none');
    }

    /* ---------- five scenes ---------- */
    var S = [];

    /* 0  Great Pyramids of Giza */
    S.push({ n: 'THE PYRAMIDS OF GIZA', s: DEFS +
      '<g class="bg"><circle cx="610" cy="110" r="150" fill="url(#egGl)"/><circle cx="610" cy="110" r="24" fill="#F1D58A"/><circle cx="270" cy="40" r="1.6" fill="#F1D58A"/><circle cx="470" cy="22" r="1.4" fill="#F1D58A"/></g>' +
      path('M0 332Q120 304 240 324T480 320T800 328V400H0Z', 'url(#egD2)') +
      pyr([96, 258], [28, 340], [108, 348], [176, 338], 4) +
      pyr([588, 166], [468, 342], [612, 352], [738, 340], 6) +
      pyr([330, 58], [104, 342], [362, 356], [566, 338], 9) +
      path('M0 354Q150 332 300 352T620 348T800 354V400H0Z', 'url(#egD1)') +
      path('M0 372Q200 358 400 372T800 368', 'none', 'ln') + path('M0 386Q220 376 420 388T800 384', 'none', 'ln') +
      '<g class="bg2"><use href="#egCam" transform="translate(612 352) scale(.55)"/><use href="#egCam" transform="translate(646 354) scale(.5)"/><use href="#egCam" transform="translate(678 355) scale(.46)"/></g>' });

    /* 1  Feluccas on the Nile at sunset */
    S.push({ n: 'FELUCCAS ON THE NILE', s: DEFS +
      '<g class="bg"><circle cx="400" cy="250" r="230" fill="url(#egGl2)"/><circle cx="400" cy="252" r="48" fill="url(#egSun)"/></g>' +
      path('M0 262Q100 250 200 258T420 256T800 262V282H0Z', 'url(#egD2)') +
      palm(90, 262, 52) + palm(128, 262, 40) + palm(706, 262, 56) + palm(742, 262, 44) +
      path('M0 276H800V400H0Z', 'url(#egW)') +
      path('M352 284H448M362 296H438M372 308H428M380 320H420M388 332H412', 'none', 'ln') +
      path('M0 300Q50 296 100 300T200 300T300 300M500 300Q550 296 600 300T700 300T800 300M0 340Q60 336 120 340T240 340M560 346Q620 342 680 346T800 346', 'none', 'ln') +
      felucca(10, -18, 1.1) + felucca(430, 52, .62) +
      path('M600 90q6-8 12 0q6-8 12 0M650 118q5-6 10 0q5-6 10 0M520 70q4-6 8 0q4-6 8 0', 'none', 'ln') });

    /* 2  The Great Sphinx */
    S.push({ n: 'THE GREAT SPHINX', s: DEFS +
      '<g class="bg"><circle cx="190" cy="96" r="130" fill="url(#egGl)"/><circle cx="190" cy="96" r="22" fill="#F1D58A"/><circle cx="520" cy="40" r="1.5" fill="#F1D58A"/><circle cx="700" cy="70" r="1.4" fill="#F1D58A"/></g>' +
      path('M0 326Q140 306 300 322T620 318T800 324V400H0Z', 'url(#egD2)') +
      pyr([612, 84], [432, 328], [624, 340], [790, 326], 8) +
      path('M0 352Q160 336 330 350T640 346T800 352V400H0Z', 'url(#egD1)') +
      path('M44 350L44 322Q48 298 84 294L246 288Q298 286 320 272L326 240Q330 206 350 190Q372 168 404 170Q436 172 448 194L451 212Q453 222 448 230L458 240L448 248L450 258Q448 268 438 274L436 294Q472 302 524 306L546 314L546 350Z', 'url(#egLit)') +
      path('M350 190Q336 232 342 280L372 274Q364 232 380 200Z', 'url(#egSh)') +
      path('M372 182L392 268M394 176L412 264M414 174L426 258', 'none', 'ln') +
      path('M422 206Q430 201 440 206M432 212V228', 'none', 'ln') +
      path('M110 308Q150 290 200 302M260 296Q290 300 316 288M440 300Q470 306 520 308', 'none', 'ln') +
      path('M0 372Q200 360 400 374T800 370', 'none', 'ln') });

    /* 3  Luxor Temple at night */
    var cols = '', ci;
    for (ci = 0; ci < 5; ci++) { var cx = 668 + ci * 26; cols += poly([[cx, 344], [cx, 206], [cx + 15, 206], [cx + 15, 344]], 'url(#egLit)') + path('M' + (cx - 4) + ' 206Q' + (cx + 7.5) + ' 182 ' + (cx + 19) + ' 206Z', 'url(#egSh)'); }
    S.push({ n: 'LUXOR TEMPLE', s: DEFS +
      '<g class="bg"><circle cx="150" cy="80" r="120" fill="url(#egGl)"/><circle cx="150" cy="80" r="20" fill="#F1D58A"/><circle cx="420" cy="320" r="190" fill="url(#egGl2)"/></g>' +
      path('M0 340H800V400H0Z', 'url(#egD1)') +
      poly([[196, 344], [224, 126], [370, 126], [392, 344]], 'url(#egLit)') +
      poly([[428, 344], [448, 126], [594, 126], [622, 344]], 'url(#egLit)') +
      poly([[370, 126], [448, 126], [448, 168], [370, 168]], 'url(#egSh)') +
      poly([[390, 344], [390, 196], [410, 176], [430, 196], [430, 344]], '#070402') +
      path('M216 126Q296 110 378 126M440 126Q520 110 602 126', 'none') +
      path('M246 140V344M270 140V344M338 140V344M474 140V344M542 140V344M566 140V344M214 190H378M210 240H382M206 290H386M440 190H606M436 240H610M432 290H614', 'none', 'ln') +
      poly([[110, 344], [124, 150], [142, 150], [156, 344]], 'url(#egLit)') + poly([[124, 150], [133, 112], [142, 150]], 'url(#egSn)') +
      path('M130 344V196M136 344V196', 'none', 'ln') +
      path('M220 344V306H252V344Z', 'url(#egSh)') + path('M226 306V268Q236 258 246 268V306', 'url(#egSh)') + path('M236 252m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0', 'url(#egSn)') +
      path('M560 344V306H592V344Z', 'url(#egSh)') + path('M566 306V268Q576 258 586 268V306', 'url(#egSh)') +
      cols + poly([[660, 206], [794, 206], [794, 196], [660, 196]], 'url(#egSh)') +
      path('M0 366Q200 356 400 368T800 364', 'none', 'ln') });

    /* 4  Abu Simbel */
    function colossus(cx) {
      return poly([[cx - 31, 344], [cx - 31, 298], [cx + 31, 298], [cx + 31, 344]], 'url(#egLit)') +
        poly([[cx - 25, 298], [cx - 27, 204], [cx + 27, 204], [cx + 25, 298]], 'url(#egLit)') +
        poly([[cx - 22, 206], [cx - 15, 170], [cx + 15, 170], [cx + 22, 206], [cx + 12, 214], [cx - 12, 214]], 'url(#egSh)') +
        path('M' + (cx - 13) + ' 204V178Q' + (cx - 13) + ' 164 ' + cx + ' 164Q' + (cx + 13) + ' 164 ' + (cx + 13) + ' 178V204Z', 'url(#egSn)') +
        path('M' + (cx - 9) + ' 166L' + (cx - 5) + ' 142H' + (cx + 5) + 'L' + (cx + 9) + ' 166Z', 'url(#egSn)') +
        path('M' + (cx - 19) + ' 250H' + (cx - 5) + 'V298H' + (cx - 19) + 'ZM' + (cx + 5) + ' 250H' + (cx + 19) + 'V298H' + (cx + 5) + 'Z', 'url(#egSh)') +
        path('M' + (cx - 4) + ' 180H' + (cx + 4) + 'M' + cx + ' 184V192', 'none', 'ln');
    }
    var bab = '', bi;
    for (bi = 0; bi < 26; bi++) { var bx = 212 + bi * 14.5; bab += 'M' + r1(bx) + ' 128V120Q' + r1(bx + 3) + ' 112 ' + r1(bx + 6) + ' 120V128'; }
    S.push({ n: 'ABU SIMBEL', s: DEFS +
      '<g class="bg"><circle cx="690" cy="86" r="120" fill="url(#egGl)"/><circle cx="690" cy="86" r="20" fill="#F1D58A"/><circle cx="130" cy="60" r="1.5" fill="#F1D58A"/><circle cx="330" cy="34" r="1.4" fill="#F1D58A"/></g>' +
      path('M70 344Q150 200 250 124Q400 58 550 124Q650 200 730 344Z', 'url(#egSh)') +
      poly([[186, 344], [214, 112], [586, 112], [614, 344]], 'url(#egLit)') +
      poly([[206, 112], [594, 112], [594, 130], [206, 130]], 'url(#egSh)') +
      path(bab, 'none', 'ln') +
      path('M196 190H300M192 240H300M500 190H604M500 240H608M190 290H300M500 290H610', 'none', 'ln') +
      colossus(262) + colossus(338) + colossus(462) + colossus(538) +
      poly([[378, 344], [378, 262], [400, 246], [422, 262], [422, 344]], '#070402') +
      path('M392 232V212H408V232Z', 'url(#egSn)') + path('M400 204m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0', 'url(#egSn)') + path('M384 232H416', 'none', 'ln') +
      path('M0 350Q160 334 330 350T640 346T800 352V400H0Z', 'url(#egD1)') +
      path('M0 372Q200 360 400 374T800 370M300 392Q400 384 500 392', 'none', 'ln') +
      '<g class="bg2"><circle cx="400" cy="322" r="70" fill="url(#egGl2)"/></g>' });

    var last = -1;
    try { last = parseInt(localStorage.getItem('egy-intro') || '-1', 10); } catch (e) {}
    var k; if (typeof forceK === 'number') { k = forceK; } else if (last >= 0 && last < S.length) { k = (last + 1) % S.length; } else { k = Math.floor(Date.now() / 30000) % S.length; }
    try { localStorage.setItem('egy-intro', String(k)); } catch (e) {}
    var sc = S[k];

    var css = '#egyIntro{position:fixed;inset:0;z-index:2147483000;background:#060606;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;font-family:Outfit,Cairo,system-ui,sans-serif;color:#F5F0E4;transition:opacity .6s ease,visibility .6s;opacity:1}' +
      '#egyIntro.out{opacity:0;visibility:hidden}' +
      '#egyIntro .bg0{position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 100%,rgba(212,164,55,.14),transparent 70%),radial-gradient(70% 45% at 22% 6%,rgba(120,40,30,.18),transparent 70%),#060606}' +
      '#egyIntro .st{position:absolute;border-radius:50%;background:#F1D58A;opacity:0;animation:egTw 3.2s ease-in-out infinite}' +
      '@keyframes egTw{0%,100%{opacity:0}50%{opacity:.85}}' +
      '#egyIntro{--clear:calc(min(100vw,100vh,1000px)/2*.8)}@media(max-aspect-ratio:1/1){#egyIntro{--clear:calc(70vw*.8)}}@media(max-aspect-ratio:1/1) and (max-height:900px){#egyIntro .lg{width:min(34vw,170px,20vh)}#egyIntro .en,#egyIntro .ar{font-size:clamp(19px,5vw,30px)}#egyIntro .cap{margin-top:30px}}' +
      '#egyIntro .mid{position:absolute;top:0;left:0;right:0;bottom:var(--clear);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;padding:max(14px,env(safe-area-inset-top)) 24px 0}#egyIntro .mid .lg{margin-top:auto}#egyIntro .mid .cap{margin-bottom:auto}' +
      '#egyIntro .lg{position:relative;width:min(40vw,210px,25vh);min-width:96px;aspect-ratio:1}' +
      '#egyIntro .lg img{position:absolute;inset:9%;width:82%;height:82%;border-radius:50%;object-fit:contain;opacity:0;transform:scale(.7);animation:egLg .8s .3s cubic-bezier(.2,.8,.2,1) forwards;background:#000}' +
      '#egyIntro .lg svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);overflow:visible;filter:drop-shadow(0 0 10px rgba(212,164,55,.55))}' +
      '#egyIntro .lg circle{fill:none;stroke:#D4A437;stroke-width:2.5;stroke-dasharray:1;stroke-dashoffset:1;animation:egRing .9s .05s ease forwards}' +
      '@keyframes egLg{to{opacity:1;transform:scale(1)}}@keyframes egRing{to{stroke-dashoffset:0}}' +
      '#egyIntro .en{margin-top:24px;font-weight:600;font-size:clamp(21px,5.6vw,34px);opacity:0;transform:translateY(8px);animation:egUp .6s .8s ease forwards}' +
      '#egyIntro .orn{display:flex;align-items:center;gap:12px;margin-top:14px;opacity:0;animation:egUp .6s 1.1s ease forwards}' +
      '#egyIntro .orn i{display:block;width:clamp(36px,9vw,64px);height:1px;background:linear-gradient(90deg,transparent,#D4A437)}' +
      '#egyIntro .orn i:last-child{transform:scaleX(-1)}#egyIntro .orn b{width:7px;height:7px;background:#D4A437;transform:rotate(45deg);box-shadow:0 0 10px #D4A437}' +
      '#egyIntro .ar{margin-top:14px;font-family:Cairo,Outfit,sans-serif;font-weight:500;font-size:clamp(21px,5.6vw,34px);color:#F1D58A;direction:rtl;opacity:0;transform:translateY(8px);animation:egUp .6s 1.4s ease forwards}' +
      '#egyIntro .cap{margin-top:clamp(56px,8.5vh,90px);display:flex;align-items:center;gap:14px;font-size:clamp(11px,2.8vw,14px);letter-spacing:.3em;color:#D4A437;opacity:0;animation:egUp .8s 3.8s ease forwards}' +
      '#egyIntro .cap i{display:block;width:30px;height:1px;background:rgba(212,164,55,.6)}' +
      '@keyframes egUp{to{opacity:1;transform:none}}' +
      '#egyIntro .art{position:absolute;left:0;right:0;bottom:0;pointer-events:none;overflow:hidden}' +
      '#egyIntro .art svg{display:block;width:min(100vw,100vh,1000px);height:auto;aspect-ratio:2/1;margin:0 auto;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent),linear-gradient(180deg,transparent,#000 18%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent),linear-gradient(180deg,transparent,#000 18%);mask-composite:intersect}' +
      '@media(max-aspect-ratio:1/1){#egyIntro .art svg{width:140vw;margin-left:-20vw}}' +
      '@media(max-height:520px) and (min-aspect-ratio:1/1){#egyIntro{--clear:calc(min(100vw,100vh,1000px)/2*.5)}#egyIntro .lg{min-width:0;width:min(40vw,22vh)}#egyIntro .en,#egyIntro .ar{font-size:18px;margin-top:8px}#egyIntro .orn{display:none}#egyIntro .cap{margin-top:34px;font-size:11px}}' +
      '#egyIntro .art [pathLength]{stroke:#D4A437;stroke-width:.9;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;fill-opacity:0;animation:egDr .8s ease forwards,egFo .7s ease forwards}' +
      '#egyIntro .art .ln{opacity:.42}' +
      '@keyframes egDr{to{stroke-dashoffset:0}}@keyframes egFo{to{fill-opacity:1}}' +
      '#egyIntro .art .bg{opacity:0;animation:egFade 1.4s .2s ease forwards}#egyIntro .art .bg2{opacity:0;animation:egFade 1s 2.5s ease forwards}' +
      '@keyframes egFade{to{opacity:1}}' +
      '#egyIntro .bar{position:absolute;left:50%;bottom:16px;width:min(54vw,220px);height:2px;margin-left:calc(min(54vw,220px)/-2);background:rgba(245,240,228,.16);border-radius:2px;overflow:hidden;z-index:2}' +
      '#egyIntro .bar u{display:block;height:100%;width:0;background:#D4A437;box-shadow:0 0 8px #D4A437;animation:egBar 5.4s linear forwards}' +
      '@keyframes egBar{to{width:100%}}' +
      '#egyIntro .sk{position:absolute;top:16px;right:16px;z-index:3;background:rgba(0,0,0,.4);border:1px solid rgba(212,164,55,.5);color:#F1D58A;font:500 12px Outfit,Cairo,sans-serif;letter-spacing:.08em;padding:8px 14px;border-radius:99px;cursor:pointer}' +
      '#egyIntro .sk:hover{background:rgba(212,164,55,.18)}' +
      '@media(prefers-reduced-motion:reduce){#egyIntro *{animation-duration:.01s!important;animation-delay:0s!important}}';

    var st = d.createElement('style'); st.id = 'egyIntroCss'; st.textContent = css; de.appendChild(st);
    var portrait = innerWidth < innerHeight;
    var o = d.createElement('div'); o.id = 'egyIntro'; o.setAttribute('role', 'presentation'); o.setAttribute('aria-hidden', 'true');
        var stars = '';
    for (var i = 0; i < 46; i++) { var sz = Math.random() < .2 ? 3 : 2; stars += '<span class="st" style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 60).toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;animation-delay:' + (Math.random() * 3).toFixed(2) + 's;animation-duration:' + (2.4 + Math.random() * 2.4).toFixed(1) + 's"></span>'; }
    o.innerHTML = '<div class="bg0"></div>' + stars +
      '<div class="art"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax meet">' + sc.s + '</svg></div>' +
      '<div class="mid"><div class="lg"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" pathLength="1"/></svg><img src="assets/logo.png" alt=""></div>' +
      '<div class="en">Egyptians United in USA</div><div class="orn"><i></i><b></b><i></i></div>' +
      '<div class="ar" lang="ar">الاتحاد العام للمصريين في امريكا</div>' +
      '<div class="cap"><i></i><span>' + sc.n + '</span><i></i></div></div>' +
      '<div class="bar"><u></u></div><button class="sk" type="button">Skip &nbsp;·&nbsp; تخطي</button>';
    de.appendChild(o);
    /* stagger the build-up of the drawing */
    var els = o.querySelectorAll('.art [pathLength]'), n = els.length;
    for (var j = 0; j < n; j++) { var dl = 0.35 + j * (2.3 / Math.max(n, 1)); els[j].style.animationDelay = dl.toFixed(2) + 's,' + (dl + 0.3).toFixed(2) + 's'; }
    de.style.overflow = 'hidden';

    var done = false;
    function end() {
      if (done) return; done = true;
      o.classList.add('out'); de.style.overflow = '';
      setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); if (st.parentNode) st.parentNode.removeChild(st); }, 700);
    }
    o.addEventListener('click', end);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') end(); });
    setTimeout(end, reduce ? 1500 : 5600);
    setTimeout(end, 10000);
  } catch (e) { try { var x = document.getElementById('egyIntro'); if (x) x.remove(); document.documentElement.style.overflow = ''; } catch (_) {} }
}
window.__egyIntroRun = egyIntroRun;
if (!window.__egyIntroManual) egyIntroRun();
