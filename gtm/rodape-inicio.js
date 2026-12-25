/* Rodapé do celular (categorias abertas + página inicial) e "Início" no caminho do topo do produto.
   Substitui, desde 25/12/2026, o código da tag 8 do GTM. Não editar o GTM: editar aqui. */
(function () {
  if (window.__szRodape) return; window.__szRodape = 1;
  if (/^\/(checkout|cart|carrinho)/.test(location.pathname)) return;
  var d = document, MAX = 20;
  /* ordem das que ficam sempre à vista; se uma sair do menu, entra a próxima da lista completa */
  var ORDEM = ['placas-para-condominios', 'placas-personalizadas', 'estacionamento', 'transito', 'setores', 'cracha-veicular',
    'seguranca-e-monitoramento', 'acesso', 'avisos-diversos', 'animais', 'lixo', 'higiene', 'banheiro', 'eletricidade',
    'academia', 'placas-de-rua', 'placas-para-comercio', 'industria', 'meio-ambiente', 'acessorios'];
  var CASA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  var CSS = '.szrd-casa-ico svg{width:18px;height:18px;vertical-align:-3px}' +
    '@media(max-width:767px){' +
    '.szrd-casa{display:flex;align-items:center;gap:10px;min-height:52px;margin:0 0 4px;color:#fff!important;font-size:15px;font-weight:700;text-decoration:none!important;border-bottom:1px solid #4d4d4d}' +
    '.szrd-casa svg{width:22px;height:22px;flex:none}' +
    '.szrd .sz-acc-t{cursor:default}.szrd .sz-acc-t:after,.szrd .sz-acc-t:before{display:none!important}' +
    '.szrd-g{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}' +
    '.szrd-g a{display:flex;align-items:center;min-height:44px;color:#fff!important;font-size:14px;line-height:1.25;text-decoration:none!important}' +
    '.szrd.tudo .szrd-g{display:none}' +
    '.szrd-mais{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin:8px 0 16px;padding:0 12px;border:1px solid #8a8a8a;border-radius:8px;background:none;color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer}' +
    '.szrd-casa:focus-visible,.szrd-g a:focus-visible,.szrd-mais:focus-visible{outline:2px solid #ffc61a;outline-offset:2px}' +
    '.szrd ul.list>li.sz-cat{margin:0!important;padding:0!important}.szrd .sz-cat-row{min-height:44px;display:flex;align-items:center;margin:0!important;padding-top:0!important;padding-bottom:0!important}' +
    '}';
  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function el(t, c, s) { var e = d.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; }
  function lista(u) { return u ? [].slice.call(u.children) : []; }
  function chave(h) { try { return new URL(h, location.href).pathname.replace(/^\/|\/$/g, ''); } catch (e) { return ''; } }
  function seguro(f) { try { f(); } catch (e) { if (window.console) console.error('[rodape-inicio]', e); } }

  /* categorias lidas do menu do computador: mudou lá, muda aqui */
  function categorias() {
    var nav = d.querySelector('.js-nav-desktop-list'), itens = [], vistos = {}, out = [];
    if (!nav) return out;
    lista(nav).forEach(function (li) {
      if (!li.classList.contains('nav-main-item')) return;
      var a = li.querySelector('a'); if (!a) return;
      if (/^\+?\s*Categorias$/.test(txt(a))) itens = itens.concat(lista(li.querySelector('.list-subitems'))); else itens.push(li);
    });
    itens.forEach(function (li) {
      var a = li.querySelector('a'), h = a && a.getAttribute('href'), k = h && chave(h);
      if (!k || vistos[k]) return; vistos[k] = 1;
      out.push({ k: k, h: h, n: txt(a), subs: lista(li.querySelector('.list-subitems')).map(function (x) { var b = x.querySelector('a'); return b && b.getAttribute('href') ? [txt(b), b.getAttribute('href')] : null; }).filter(Boolean) });
    });
    return out;
  }

  function completa(u, cats) {
    u.innerHTML = '';
    cats.forEach(function (c) {
      var L = el('li', 'footer-menu-item sz-cat'), row = el('div', 'sz-cat-row'), A = el('a', 'footer-menu-link', c.n);
      A.href = c.h; row.appendChild(A); L.appendChild(row);
      if (c.subs.length) {
        var B = el('button', 'sz-plus', '+'), U = el('ul', 'sz-sub'); B.type = 'button';
        B.setAttribute('aria-expanded', 'false'); B.setAttribute('aria-label', 'Ver subcategorias de ' + c.n); row.appendChild(B);
        c.subs.forEach(function (p) { var i = el('li'), a = el('a', '', p[0]); a.href = p[1]; i.appendChild(a); U.appendChild(i); });
        L.appendChild(U);
        B.addEventListener('click', function () { var o = L.classList.toggle('open'); B.textContent = o ? '\u2212' : '+'; B.setAttribute('aria-expanded', o); });
      }
      u.appendChild(L);
    });
  }

  function abertas(c, t, u, cats) {
    var por = {}, sel = [];
    cats.forEach(function (x) { por[x.k] = x; });
    ORDEM.forEach(function (k) { if (por[k]) sel.push(por[k]); });
    cats.forEach(function (x) { if (sel.length < MAX && sel.indexOf(x) < 0) sel.push(x); });
    var g = el('div', 'szrd-g'), b = el('button', 'szrd-mais', 'Ver todas as categorias');
    sel.slice(0, MAX).forEach(function (x) { var a = el('a', '', x.n); a.href = x.h; g.appendChild(a); });
    /* direto no elemento: o CSS da loja força a lista aberta com !important */
    function mostra(o) { u.style.setProperty('display', o ? 'block' : 'none', 'important'); if (o) u.style.setProperty('max-height', 'none', 'important'); }
    b.type = 'button'; b.setAttribute('aria-expanded', 'false'); mostra(false);
    b.addEventListener('click', function () {
      var o = c.classList.toggle('tudo'); mostra(o); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Ver menos' : 'Ver todas as categorias';
      if (!o) t.scrollIntoView({ block: 'center' }); /* a lista encolhe: não deixa a pessoa perdida */
    });
    c.classList.add('sz-acc', 'open', 'szrd'); t.classList.add('sz-acc-t');
    completa(u, cats); c.insertBefore(g, u); c.insertBefore(b, u.nextSibling);
    if (location.pathname !== '/') {
      var h = el('a', 'szrd-casa'); h.href = '/'; h.innerHTML = CASA; h.appendChild(el('span', '', 'Página inicial')); c.insertBefore(h, t);
    }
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
      var cats = txt(t).toLowerCase() === 'categorias' ? categorias() : [];
      if (cats.length) abertas(c, t, u, cats); else sanfona(c, t);
    });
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

  function run() { var s = el('style'); s.setAttribute('data-sz', 'rodape-inicio'); s.textContent = CSS; d.head.appendChild(s); seguro(rodape); seguro(inicio); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
})();
