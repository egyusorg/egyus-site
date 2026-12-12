/* Egyptians United in USA - the drawn artwork above each page title.
   One Egyptian and one American landmark per page, same gold line style, drawn on as the page opens.
   Every page with a title band (section.thero) loads this file in its <head>.
   To give a new page its own drawing, add an entry to ART under the page's file name. */
(function () {
  var css =
    '.thero::before{background:none!important}' +
    '.thero div.rays{position:static!important;display:block!important;width:min(560px,100% - 40px)!important;height:auto!important;margin:0 auto 22px!important;opacity:.85!important;background:none!important;-webkit-mask-image:none!important;mask-image:none!important;animation:none!important;transform:none!important;left:auto!important;top:auto!important}' +
    '.thero div.rays svg{display:block;width:100%;height:auto;animation:evfloat 9s ease-in-out 3.4s infinite}' +
    '.thero div.rays svg path{stroke-dasharray:1;animation:evdraw 3.2s cubic-bezier(.6,0,.2,1) both}' +
    '.thero div.rays svg circle{transform-box:fill-box;transform-origin:center;animation:evsun 1.2s 1.8s ease both,evglow 5s 3.4s ease-in-out infinite}' +
    '.thero .wrap>*{animation:evrise .9s cubic-bezier(.16,.84,.2,1) both}' +
    '.thero .wrap>.eyebrow{animation-delay:.5s}.thero .wrap>h1{animation-delay:.7s}.thero .wrap>p{animation-delay:.9s}' +
    '@keyframes evdraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}' +
    '@keyframes evsun{from{opacity:0;transform:scale(.4)}}' +
    '@keyframes evglow{50%{opacity:.5}}' +
    '@keyframes evfloat{50%{transform:translateY(-6px)}}' +
    '@keyframes evrise{from{opacity:0;transform:translateY(26px)}}' +
    '@media (prefers-reduced-motion:reduce){.thero div.rays svg,.thero div.rays svg path,.thero div.rays svg circle,.thero .wrap>*{animation:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function p(d) { return '<path pathLength="1" d="' + d + '"/>'; }
  function sun(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function palm(x, y) { var m = 'M' + x + ' ' + y; return m + 'q-22-14-36 2' + m + 'q-10-24-32-18' + m + 'q22-14 36 2' + m + 'q10-24 32-18' + m + 'q0-20-4-30'; }
  var G = 'M20 190H620';
  var ART = {
    /* Pyramids of Giza + Statue of Liberty */
    events: p(G + 'M110 190L220 62L330 190M220 62L256 190M36 190L92 124L148 190M92 124L110 190M300 190L340 140L380 190M340 140L352 190') +
      p('M436 190H544M448 190V170H532V190M458 170L464 146H516L522 170M472 146L479 92H501L508 146M483 92V80H497V92M481 80L476 71M486 79L485 68M494 79L495 68M499 80L504 71M481 98L467 62M462 62H472L470 53H464ZM467 53q-6-9 0-16q6 7 0 16M501 100L512 116L504 124M484 112L490 146M496 112L498 146') +
      p('M560 196q10-5 20 0t20 0M388 196q10-5 20 0M150 44q8-8 16 0q8-8 16 0') + sun(372, 52, 20),
    /* Abu Simbel + US Capitol */
    about: p(G + 'M50 190L72 84H268L290 190M68 84V74H272V84M160 190V138H180V190M96 190V136H122V190M101 136V116H117V136M128 190V136H154V190M133 136V116H149V136M186 190V136H212V190M191 136V116H207V136M218 190V136H244V190M223 136V116H239V136M150 74V62H190V74') +
      p('M370 190V152H590V190M436 152V122H524V152M448 152V126M462 152V126M476 152V126M490 152V126M504 152V126M516 152V126M456 122V104H504V122M464 122V104M472 122V104M480 122V104M488 122V104M496 122V104M456 104Q456 64 480 64Q504 64 504 104M474 64V52H486V64M480 52V38M384 164V180M398 164V180M412 164V180M426 164V180M534 164V180M548 164V180M562 164V180M576 164V180M366 152H594') +
      sun(330, 52, 20),
    /* Karnak temple + Golden Gate Bridge */
    team: p(G + 'M52 190L57 72L63 56L69 72L74 190M57 72H69M104 190L114 92H176L180 190M212 190L216 92H278L288 190M180 190V128H212V190M110 92V84H180V92M212 92V84H282V92M128 110H160M232 110H264') +
      p('M330 150H620M398 190V58M414 190V58M398 58H414M398 82H414M398 106H414M398 130H414M538 190V58M554 190V58M538 58H554M538 82H554M538 106H554M538 130H554M414 60Q476 150 538 60M398 60Q364 118 330 150M554 60Q588 118 620 150M436 96V150M456 122V150M476 136V150M496 122V150M516 96V150M372 112V150M352 132V150M580 112V150M600 132V150') +
      p('M340 198q10-5 20 0t20 0M450 198q10-5 20 0t20 0M560 198q10-5 20 0t20 0') + sun(476, 40, 16),
    /* Sphinx and pyramid + the hills of Los Angeles */
    gallery: p(G + 'M44 190Q44 150 86 148H150M150 150L144 108Q166 82 188 108L182 150M144 108L134 150M188 108L198 150M156 122H176M160 134H172M182 150V172H240V190M196 172V190M262 190L314 118L366 190M314 118L328 190') +
      p('M372 190Q420 96 486 112Q548 72 620 150M434 124V110H442V124M448 121V107H456V121M462 118V104H470V118M476 116V102H484V116M490 114V100H498V114M504 111V97H512V111M518 107V93H526V107M532 103V89H540V103M546 99V85H554V99M590 190Q596 160 588 134' + palm(588, 134)) +
      sun(350, 50, 20),
    /* Lighthouse of Alexandria + Washington Monument */
    contact: p(G + 'M108 190L118 112H202L212 190M112 112H208M136 112L142 64H178L184 112M138 64H182M150 64V42H170V64M146 42H174M160 42V26M152 190V166a8 8 0 0 1 16 0V190M160 140v-12M160 94v-10M172 30L236 18M172 36L236 44M148 30L84 18M148 36L84 44') +
      p('M467 190L472 52L480 34L488 52L493 190M472 52H488M420 190V168M420 168h10v7h-10M444 190V164M444 164h10v7h-10M516 190V164M516 164h10v7h-10M540 190V168M540 168h10v7h-10M400 198H560') +
      p('M40 198q10-5 20 0t20 0M250 198q10-5 20 0t20 0M300 60q7-7 14 0q7-7 14 0') + sun(330, 110, 18),
    /* Sailboat on the Nile + Lincoln Memorial */
    services: p(G + 'M84 172H244L226 188H104ZM164 172V58M170 158V64L236 158ZM158 158V86L108 158M40 180Q46 146 38 116' + palm(42, 116) + 'M60 198q10-5 20 0t20 0M250 198q10-5 20 0t20 0') +
      p('M380 190V182H600V190M392 182V174H588V182M404 174V122H576V174M418 174V126M434 174V126M450 174V126M466 174V126M482 174V126M498 174V126M514 174V126M530 174V126M546 174V126M562 174V126M398 122H582V112H398ZM414 112V102H566V112') +
      sun(320, 52, 20),
    /* Temple columns and obelisk + Liberty Bell */
    membership: p(G + 'M60 190L65 70L71 54L77 70L82 190M65 70H77M124 190V112M136 190V112M120 112H140L137 104H123ZM164 190V112M176 190V112M160 112H180L177 104H163ZM204 190V112M216 190V112M200 112H220L217 104H203ZM244 190V112M256 190V112M240 112H260L257 104H243ZM116 104H264M116 104V94H264V104') +
      p('M410 190H550M424 190V66M536 190V66M416 66H544M448 66V56H512V66M458 66Q454 128 438 158H522Q506 128 502 66M438 158V166H522V158M480 166V178M476 178h8M484 118L478 134L486 146L480 158M452 96H508') +
      sun(330, 52, 20)
  };
  function key() {
    var f = (location.pathname.split('/').pop() || '').replace(/\.html$/, '').toLowerCase();
    return f;
  }
  function run() {
    var th = document.querySelector('section.thero'); if (!th) return;
    var a = ART[key()]; if (!a) return;
    var el = th.querySelector('.rays');
    if (!el) { el = document.createElement('div'); el.className = 'rays'; el.setAttribute('aria-hidden', 'true'); th.insertBefore(el, th.firstChild); }
    if (el.tagName !== 'DIV') { var d = document.createElement('div'); d.className = 'rays'; d.setAttribute('aria-hidden', 'true'); el.parentNode.replaceChild(d, el); el = d; }
    el.innerHTML = '<svg viewBox="0 0 640 200" fill="none" stroke="#D4A437" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + a + '</svg>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
