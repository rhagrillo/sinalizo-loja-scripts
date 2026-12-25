/* Rodapé do celular (tudo aberto: categorias, institucional, pagamento), "Início" no caminho do topo do produto e
   "Categorias" uma vez só no menu e no rodapé do computador.
   Substitui, desde 25/12/2026, o código da tag 8 do GTM. Não editar o GTM: editar aqui. */
(function () {
  if (window.__szRodape) return; window.__szRodape = 1;
  if (/^\/(checkout|cart|carrinho)/.test(location.pathname)) return;
  var d = document;
  /* só estas ficam sempre à vista, nesta ordem; as outras estão na página /categorias/. Lista fixa: não depende do menu. */
  var ORDEM = [['placas-para-condominios', 'Condomínios'], ['placas-personalizadas', 'Placas Personalizadas'], ['estacionamento', 'Estacionamento'], ['transito', 'Trânsito'], ['cracha-veicular', 'Crachá Veicular'], ['avisos-diversos', 'Avisos Diversos'], ['lixo', 'Lixo'], ['higiene', 'Higiene'], ['banheiro', 'Banheiro'], ['eletricidade', 'Eletricidade'], ['academia', 'Academia'], ['placas-de-rua', 'Placas de Rua'], ['placas-para-comercio', 'Comércio'], ['industria', 'Indústria'], ['meio-ambiente', 'Meio Ambiente'], ['acessorios', 'Acessórios']];
  /* Institucional: [endereço, nome]. "Início" sai (já há "Página inicial"); link novo do menu entra no fim. */
  var INST = [['contato', 'Contato'], ['sobre', 'Quem Somos'], ['envios-e-retiradas', 'Envios e retiradas'], ['trocas-e-devolucoes', 'Trocas e Devoluções'],
    ['rastreamento', 'Rastreamento'], ['garantias', 'Garantias'], ['frete-gratis', 'Frete Grátis'], ['formas-de-pagamento', 'Boleto para CNPJ']];
  /* só somem da vista no rodapé do celular; o pagamento continua aceito */
  var SEM_BANDEIRA = /diners|aura|bradesco|discover|santander/i;
  var PIX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#32BCAD" d="M5.283 18.36a3.505 3.505 0 0 0 2.493-1.032l3.6-3.6a.684.684 0 0 1 .946 0l3.613 3.613a3.504 3.504 0 0 0 2.493 1.032h.71l-4.56 4.56a3.647 3.647 0 0 1-5.156 0L4.85 18.36ZM18.428 5.627a3.505 3.505 0 0 0-2.493 1.032l-3.613 3.614a.67.67 0 0 1-.946 0l-3.6-3.6A3.505 3.505 0 0 0 5.283 5.64h-.434l4.573-4.572a3.646 3.646 0 0 1 5.156 0l4.559 4.559ZM1.068 9.422 3.79 6.699h1.492a2.483 2.483 0 0 1 1.744.722l3.6 3.6a1.73 1.73 0 0 0 2.443 0l3.614-3.613a2.482 2.482 0 0 1 1.744-.723h1.767l2.737 2.737a3.646 3.646 0 0 1 0 5.156l-2.736 2.736h-1.768a2.482 2.482 0 0 1-1.744-.722l-3.613-3.613a1.77 1.77 0 0 0-2.444 0l-3.6 3.6a2.483 2.483 0 0 1-1.744.722H3.791l-2.723-2.723a3.646 3.646 0 0 1 0-5.156"/></svg>Pix<small>5% OFF</small>';
  var CASA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  var CSS = '.szrd-casa-ico svg{width:18px;height:18px;vertical-align:-3px}' +
    '@media(max-width:767px){' +
    '.szrd-casa{display:flex;align-items:center;gap:10px;min-height:52px;margin:0 0 4px;color:#fff!important;font-size:15px;font-weight:700;text-decoration:none!important;border-bottom:1px solid #4d4d4d}' +
    '.szrd-casa svg{width:22px;height:22px;flex:none}' +
    '.szrd .sz-acc-t{cursor:default;padding-right:0!important}.szrd .sz-acc-t:after,.szrd .sz-acc-t:before{display:none!important}' +
    '.szrd-g{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}' +
    '.szrd-g a{display:flex;align-items:center;min-height:44px;color:#fff!important;font-size:14px;line-height:1.25;text-decoration:none!important}' +
    '.szrd-tit{display:flex;justify-content:space-between;align-items:center;min-height:44px;margin:-14px 0;color:#fff!important;text-decoration:none!important}' +
    '.szrd-tit em{font-style:normal;font-size:14px;font-weight:700;text-transform:none;color:#ffc61a}' +
    '.szrd-pg{display:flex!important;flex-wrap:wrap;align-items:center;gap:8px}.szrd-pg img{margin:0!important}' +
    '.szrd-pix{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 12px;border-radius:6px;background:#fff;color:#1a1a1a;font-size:17px;font-weight:700;line-height:1}' +
    '.szrd-pix svg{width:24px;height:24px}.szrd-pix small{font-size:12px;font-weight:700;color:#0b7a43}' +
    '.szrd-end{margin:0 0 10px;font-size:12px;line-height:1.55;color:#fff}.szrd-end a{display:inline-flex;align-items:center;min-height:32px;color:#fff!important}' +
    '.szrd-casa:focus-visible,.szrd-g a:focus-visible,.szrd-tit:focus-visible,.szrd-end a:focus-visible{outline:2px solid #ffc61a;outline-offset:2px}' +
    '}';
  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function el(t, c, s) { var e = d.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; }
  function lista(u) { return u ? [].slice.call(u.children) : []; }
  function chave(h) { try { return new URL(h, location.href).pathname.replace(/^\/|\/$/g, ''); } catch (e) { return ''; } }
  function seguro(f) { try { f(); } catch (e) { if (window.console) console.error('[rodape-inicio]', e); } }

  function grade(links) {
    var g = el('div', 'szrd-g');
    links.forEach(function (x) { var a = el('a', '', x[0]); a.href = x[1]; g.appendChild(a); });
    return g;
  }
  /* direto no elemento: o CSS da loja força a lista aberta com !important */
  function some(e) { e.style.setProperty('display', 'none', 'important'); }
  function aberto(c, t, u, links) {
    c.classList.add('sz-acc', 'open', 'szrd'); t.classList.add('sz-acc-t'); some(u); c.insertBefore(grade(links), u);
  }

  function abertas(c, t, u) {
    aberto(c, t, u, ORDEM.map(function (x) { return [x[1], '/' + x[0] + '/']; }));
    var a = el('a', 'szrd-tit'); a.href = '/categorias/'; a.appendChild(el('span', '', txt(t))); a.appendChild(el('em', '', 'Ver todas \u203a'));
    t.textContent = ''; t.appendChild(a);
    if (location.pathname !== '/') {
      var h = el('a', 'szrd-casa'); h.href = '/'; h.innerHTML = CASA; h.appendChild(el('span', '', 'Página inicial')); c.insertBefore(h, t);
    }
  }

  function institucional(c, t, u) {
    var por = {}, resto = [], sel = [];
    [].slice.call(u.querySelectorAll('a')).forEach(function (a) { var k = chave(a.getAttribute('href') || ''); if (k && !por[k]) { por[k] = a.href; resto.push([txt(a), a.href, k]); } });
    INST.forEach(function (i) { if (por[i[0]]) { sel.push([i[1], por[i[0]]]); resto = resto.filter(function (x) { return x[2] !== i[0]; }); } });
    aberto(c, t, u, sel.concat(resto));
  }

  /* Fale Conosco sai do rodapé: telefone e WhatsApp ficam em Contato; endereço e e-mail vão para junto do copyright */
  function contato(c, t, u, f) {
    var copy = [].slice.call(f.querySelectorAll('*')).filter(function (e) { return /^copyright/i.test(txt(e)); }).pop();
    var mail = u.querySelector('a[href^="mailto:"]'), rua = lista(u).filter(function (l) { return !l.querySelector('a') && txt(l); }).pop();
    if (!copy || !mail || !rua) return sanfona(c, t);
    var p = el('div', 'szrd-end'), a = el('a', '', txt(mail)); a.href = mail.getAttribute('href');
    p.appendChild(el('div', '', txt(rua))); p.appendChild(a); copy.parentNode.insertBefore(p, copy); some(c);
  }

  function pagamento(f) {
    var px = f.querySelector('img[alt*="pix" i]'); if (!px) return;
    var cx = px.parentElement, chip = el('span', 'szrd-pix'); chip.innerHTML = PIX;
    [].slice.call(cx.querySelectorAll('img')).forEach(function (i) { if (i === px || SEM_BANDEIRA.test(i.alt)) some(i); });
    cx.classList.add('szrd-pg'); cx.insertBefore(chip, cx.firstChild);
  }

  function sanfona(c, t) {
    c.classList.add('sz-acc'); t.classList.add('sz-acc-t');
    t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0'); t.setAttribute('aria-expanded', 'false');
    function tog() { t.setAttribute('aria-expanded', c.classList.toggle('open')); }
    t.addEventListener('click', tog);
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
  }

  function rodape() {
    if (!window.matchMedia('(max-width:767px)').matches) return;
    var f = d.querySelector('footer'); if (!f || f.querySelector('.sz-acc')) return;
    [].slice.call(f.querySelectorAll('ul.list')).forEach(function (u) {
      var c = u.parentElement, t = u.previousElementSibling; if (!t) return;
      var n = txt(t).toLowerCase();
      if (n === 'categorias') abertas(c, t, u);
      else if (n === 'institucional') institucional(c, t, u);
      else if (n === 'fale conosco') contato(c, t, u, f);
      else sanfona(c, t);
    });
    seguro(function () { pagamento(f); });
  }

  /* produto no celular: o tema traz "Início >" no caminho do topo, mas escondido. Aqui ele volta a aparecer. */
  function inicio() {
    if (!window.matchMedia('(max-width:767px)').matches) return;
    var bc = d.querySelector('.js-product-detail .breadcrumbs'), a1 = bc && bc.querySelector('a');
    if (!a1) return;
    var antes = bc.offsetHeight, a = a1, s;
    if (/^in[ií]cio$/i.test(txt(a1))) {
      s = a.nextElementSibling;
      [a, s].forEach(function (e) { if (e && (e === a || !e.matches('a')) && getComputedStyle(e).display === 'none') e.style.setProperty('display', 'inline', 'important'); });
    } else {
      a = a1.cloneNode(false); a.removeAttribute('id'); a.href = '/'; a.textContent = 'Início';
      s = bc.querySelector('.separator'); s = s ? s.cloneNode(true) : el('span', 'separator', '>');
      a1.parentNode.insertBefore(a, a1); a1.parentNode.insertBefore(s, a1);
    }
    var cx = bc.parentElement;
    if (bc.offsetHeight > antes + 4 || cx.scrollWidth > cx.clientWidth + 1) { a.innerHTML = CASA; a.classList.add('szrd-casa-ico'); a.setAttribute('aria-label', 'Página inicial'); } /* não coube: vira casinha */
  }

  /* computador: menu e rodapé saem da mesma lista da Nuvemshop, que tem dois "Categorias": o que abre a lista (link "#")
     e o da página /categorias/. No menu fica só o que abre a lista; no rodapé, só o da página. */
  function categorias() {
    function morto(a) { return /^#?$/.test(a.getAttribute('href') || ''); }
    function acha(links) { return links.filter(function (a) { return a && /^\+?\s*Categorias$/.test(txt(a)); }); }
    var m = acha(lista(d.querySelector('.js-nav-desktop-list')).map(function (li) { return li.querySelector('a'); }));
    var abre = m.filter(morto)[0], pag = m.filter(function (a) { return !morto(a) && chave(a.getAttribute('href')) === 'categorias'; })[0]; /* '#' dentro de /categorias/ também daria 'categorias' */
    if (abre && pag) {
      some(pag.closest('li'));
      var w = d.createTreeWalker(abre, 4), n; while ((n = w.nextNode())) if (n.nodeValue.trim() === 'Categorias') { n.nodeValue = n.nodeValue.replace('Categorias', '+ Categorias'); break; }
    }
    acha([].slice.call(d.querySelectorAll('footer ul.list a'))).filter(morto).forEach(function (a) { some(a.closest('li') || a); });
  }

  function run() { var s = el('style'); s.setAttribute('data-sz', 'rodape-inicio'); s.textContent = CSS; d.head.appendChild(s); seguro(categorias); seguro(rodape); seguro(inicio); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
})();
