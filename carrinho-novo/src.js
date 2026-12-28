/* Carrinho lateral novo (celular). Só reorganiza e estiliza o que o tema já desenha:
   quantidade, frete, cupom e compra continuam sendo os botões da Nuvemshop. */
(function () {
  if (window.__szCarrinhoNovo || window.innerWidth >= 768) return;
  window.__szCarrinhoNovo = 1;

  var FAIXAS = [[3, 10], [5, 15], [10, 20]];
  /* não entram na promoção de placas (ver categoria oculta "Placas") */
  var FORA = /^(pedestal|crach[aá]|tag veicular|cavalete)|com estaca/i;
  var PIX = 5; /* % de desconto no Pix, fora o frete */
  var M;

  function $(s, r) { return (r || M).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || M).querySelectorAll(s)); }
  function cl(e, c) { if (e && !e.classList.contains(c)) e.classList.add(c); }
  function tira(e, c) { if (e && e.classList.contains(c)) e.classList.remove(c); }
  function texto(e, t) { if (e && e.textContent !== t) e.textContent = t; }
  function num(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function brl(v) { return 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function visivel(e) { for (; e && e !== M; e = e.parentElement) if (e.style.display === 'none') return false; return !!e; }
  function comum(a, b) { while (a && !a.contains(b)) a = a.parentElement; return a; }
  function nos(r) { var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), n, l = []; while ((n = w.nextNode())) l.push(n); return l; }

  /* "desfaz" as caixas entre a raiz e cada peça; o que sobra solto recebe a classe extra */
  function aplainar(raiz, pecas, extra) {
    pecas = pecas.filter(Boolean);
    (function desce(pai) {
      [].forEach.call(pai.children, function (f) {
        if (pecas.indexOf(f) > -1) return;
        if (pecas.some(function (p) { return f.contains(p); })) {
          if (f.style.display === 'none') tira(f, 'szc-c'); else cl(f, 'szc-c');
          desce(f);
        } else if (extra) cl(f, extra);
      });
    })(raiz);
  }

  /* ---------- itens ---------- */
  function item(it) {
    var img = $('img', it), sub = $('.js-cart-item-subtotal', it), q = $('.js-cart-quantity-input', it);
    var del = $('[onclick*="removeItem"]', it), men = $('[onclick*="minusQuantity"]', it), mai = $('[onclick*="plusQuantity"]', it);
    var nome = $$('a', it).filter(function (a) { return a.textContent.trim(); })[0];
    if (!img || !sub || !q || !del || !men || !mai || !nome) return 0;
    img = img.closest('a') || img;
    var qtd = comum(men, mai);
    if (!it.contains(qtd) || qtd.contains(sub) || qtd.contains(nome)) return 0;
    var n0 = nos(nome).filter(function (n) { return n.nodeValue.trim(); })[0];
    if (n0) {
      var curto = n0.nodeValue.replace(/^(\s*)placa (de )?sinaliza[cç][aã]o\s*-?\s*/i, '$1');
      if (curto.trim() && curto !== n0.nodeValue) n0.nodeValue = curto;
    }
    var v = $('small,.font-small,.cart-item-variant', nome);
    if (v) { var t = v.textContent.trim(), s = t.replace(/^\((.*)\)$/, '$1'); if (s !== t) v.textContent = s; }
    cl(img, 'szc-img'); cl(nome, 'szc-nome'); cl(qtd, 'szc-qtd'); cl(del, 'szc-del'); cl(sub, 'szc-sub');
    cl(men, 'szc-men'); cl(mai, 'szc-mai');
    men.setAttribute('aria-label', 'Diminuir quantidade'); mai.setAttribute('aria-label', 'Aumentar quantidade'); del.setAttribute('aria-label', 'Remover');
    aplainar(it, [img, nome, qtd, del, sub], 'szc-extra');
    $$('.szc-extra', it).forEach(function (e) {
      var l = $('.js-cart-item-promotion-label', e), t = e.textContent.replace(l ? l.textContent : '', '').trim();
      e.classList.toggle('szc-some', !t || /^Até \d+% OFF em quantidade$/i.test(t));
    });
    cl(it, 'szc-item');
    return FORA.test(nome.textContent.trim()) ? 0 : (parseInt(q.value, 10) || 0);
  }

  /* ---------- aviso de desconto no topo ---------- */
  function desconto(lista, q) {
    var b = $('.szc-desc');
    if (!b) {
      b = document.createElement('div'); b.className = 'szc-desc'; b.setAttribute('role', 'status');
      b.innerHTML = '<strong></strong><span></span>';
    }
    if (b.nextElementSibling !== lista) lista.parentNode.insertBefore(b, lista);
    var p = $('.js-total-promotions'), ganho = 0;
    if (p && visivel(p)) (p.textContent.match(/-\s*R\$\s?[\d.,]+/g) || []).forEach(function (x) { ganho += num(x); });
    var prox = FAIXAS.filter(function (f) { return q < f[0]; })[0], falta = prox && prox[0] - q;
    texto(b.firstChild, ganho > 0 ? 'Você ganhou ' + brl(ganho) + ' de desconto' : '');
    texto(b.lastChild, q > 0 && prox ? 'Adicione +' + falta + (falta === 1 ? ' placa' : ' placas') + ' para ganhar ' + prox[1] + '%' : '');
    b.hidden = !b.textContent;
  }

  /* ---------- entrega ---------- */
  function entrega(ent) {
    cl(ent, 'szc-ent');
    if (!$('.szc-tit', ent)) {
      var h = document.createElement('div'); h.className = 'szc-tit'; h.textContent = 'Meios de envio';
      ent.insertBefore(h, ent.firstChild);
    }
    cl($('.js-shipping-calculator-form .form-label', ent), 'szc-some');
    var cf = $('.sz-cf'), cab = $('.js-shipping-calculator-head', ent);
    if (cf && cab && cab.nextElementSibling !== cf) cab.parentNode.insertBefore(cf, cab.nextSibling);
    if (cf) nos(cf).forEach(function (n) { if (/^ para [A-ZÀ-Ú][^.]*\.$/.test(n.nodeValue)) n.nodeValue = ''; });
    var alt = $('.js-shipping-calculator-change-zipcode', ent);
    if (alt && /Alterar CEP/i.test(alt.textContent)) texto(alt, 'Alterar');
    $$('.js-shipping-list-item', ent).forEach(function (li) {
      var r = $('input[type=radio]', li);
      li.classList.toggle('szc-on', !!(r && r.checked));
      nos(li).forEach(function (n) {
        var t = n.nodeValue;
        if (/^\s*Manda[eê]:\s*/.test(t)) n.nodeValue = t.replace(/^\s*Manda[eê]:\s*/, '');
        else if (/^\s*Sinalizo - Rua dos Vianas/.test(t)) n.nodeValue = 'Retirar em São Bernardo';
      });
    });
    nos(ent).forEach(function (n) {
      if (/^\s*Entregas para o CEP:\s*$/.test(n.nodeValue)) n.nodeValue = 'Entrega em ';
      if (/^\s*(Envio a domic[ií]lio|Retirar em)\s*$/.test(n.nodeValue)) cl(n.parentElement, 'szc-some');
    });
  }

  /* ---------- cupom fechado ---------- */
  function cupom(c) {
    cl(c, 'szc-cup');
    var tg = $('.js-accordion-private-toggle', c), corpo = $('.js-coupon-body', c), rot = tg && $('.font-small', tg);
    texto(rot, 'Cupom de desconto');
    c.setAttribute('data-sz-aberto', '1');
    if (!c.getAttribute('data-szc')) {
      c.setAttribute('data-szc', '1');
      c.addEventListener('click', function (e) { if (e.isTrusted) c.setAttribute('data-szc', 'cliente'); }, true);
    }
    /* fica fechado até o cliente tocar, mesmo que a tag antiga abra sozinha */
    if (c.getAttribute('data-szc') === 'cliente' || !corpo || corpo.style.display === 'none') return;
    corpo.style.display = 'none';
    var fe = $('.js-accordion-private-toggle-inactive', c), ab = $('.js-accordion-private-toggle-active', c);
    if (fe) fe.style.display = 'inline';
    if (ab) ab.style.display = 'none';
  }

  /* ---------- total e botões, no fim do carrinho ---------- */
  function rodape(pe) {
    cl(pe, 'szc-pe');
    var t = $('.szc-tot', pe);
    if (!t) { t = document.createElement('div'); t.className = 'szc-tot'; t.innerHTML = '<span>Total <b></b></span><em></em>'; pe.insertBefore(t, pe.firstChild); }
    var tot = $('.js-cart-total'), pc = $('.js-payment-discount-price-cart-container'), px = $('.js-payment-discount-price-cart');
    texto($('b', t), tot ? tot.textContent.trim() : '');
    var v = px && pc && visivel(pc) ? num(px.textContent) : 0;
    if (!v && tot) { /* o tema esconde o valor do Pix até a primeira mudança no carrinho */
      var fr = $('#shipping-cost'), T = num(tot.textContent), F = fr && visivel(fr) ? num(fr.textContent) : 0;
      if (T > F) v = T - (T - F) * PIX / 100;
    }
    texto($('em', t), v ? brl(v) + ' no Pix' : '');
    t.hidden = !tot;
    var caixa = tot && (tot.closest('.js-cart-total-container') || tot.parentElement);
    if (caixa && !caixa.contains(pe) && !$('.js-cart-subtotal', caixa) && !$('.js-total-promotions', caixa)) cl(caixa, 'szc-some');
    if (pc && !pc.contains(pe)) cl(pc, 'szc-some');
    nos(pe).forEach(function (n) {
      if (!/^\s*OU\s*$/i.test(n.nodeValue)) return;
      var e = n.parentElement;
      while (e.parentElement && e.parentElement !== pe && !$('.btn', e.parentElement)) e = e.parentElement;
      cl(e, 'szc-some');
    });
  }

  function roda() {
    var lista = $('.js-ajax-cart-list'), cta = $('[name=go_to_checkout]') || $('.js-ajax-cart-submit input,.js-ajax-cart-submit button');
    var ent = $('.js-fulfillment-info'), cup = $('.js-accordion-private-container');
    if (!lista || !cta) return;
    var itens = $$('.js-cart-item', lista), q = 0;
    M.classList.toggle('szc-vazio', !itens.length);
    itens.forEach(function (i) { q += item(i); });
    desconto(lista, q);
    if (ent) entrega(ent);
    if (cup) cupom(cup);
    var pe = $('.js-ajax-cart-submit') || cta.parentElement;
    var nv = $$('button,a,[role=button],.btn').filter(function (b) { return b !== cta && /^\s*Comprar com/i.test(b.textContent) && !b.closest('.js-cart-item'); })[0];
    if (nv) {
      var j = comum(cta, nv);
      if (!j.contains(ent) && !(cup && j.contains(cup)) && !j.contains(lista)) pe = j;
      cl(nv, 'szc-nuvem');
    }
    cl(cta, 'szc-cta');
    rodape(pe);
    var corpo = comum(lista, pe), mais = $$('a.js-modal-close').filter(function (a) { return /mais produtos/i.test(a.textContent) && !pe.contains(a); })[0];
    if (!corpo || corpo === M.parentElement) return;
    cl(corpo, 'szc-corpo'); cl(lista, 'szc-lista'); cl(mais, 'szc-mais');
    aplainar(corpo, [$('.szc-desc'), lista, ent, cup, pe, mais, $('.js-total-promotions')], 'szc-linha');
    cl($('.js-total-promotions'), 'szc-promo');
    $$('.cart-promotion-label').forEach(function (l) {
      nos(l).forEach(function (n) {
        var t = n.nodeValue.trim(), m = t.match(/^(\d+)% OFF\s+em Placas$/);
        if (m) { n.nodeValue = 'Desconto de ' + m[1] + '%'; cl(l, 'szc-curta'); }
        else if (t === ':' && l.classList.contains('szc-curta')) n.nodeValue = '';
      });
    });
    var st = $$('.cart-subtotal-label')[0];
    if (st) texto(st, 'Subtotal');
    var fl = $('.cart-shipping-costs-label');
    if (fl) texto(fl, 'Frete');
    cl(M, 'szc');
  }

  function diag() {
    var c = M.cloneNode(true);
    [].forEach.call(c.querySelectorAll('svg,script,style'), function (e) { e.parentNode.removeChild(e); });
    var p = document.createElement('pre');
    p.style.cssText = 'white-space:pre-wrap;font:11px monospace;background:#fff;color:#000;padding:8px;position:relative;z-index:99999';
    p.textContent = c.outerHTML.replace(/\s*\n\s*/g, '\n').replace(/srcset="[^"]*"/g, '');
    document.body.insertBefore(p, document.body.firstChild);
  }

  function inicia() {
    M = document.getElementById('modal-cart');
    if (!M) return;
    if (/[?&]carrinho=diag/.test(location.search)) { setTimeout(diag, 2500); return; }
    var s = document.createElement('style'); s.setAttribute('data-sz', 'carrinho-novo'); s.textContent = '__CSS__'; document.head.appendChild(s);
    var ag, obs = new MutationObserver(pede);
    function pede() {
      if (ag) return;
      ag = setTimeout(function () {
        ag = 0; obs.disconnect();
        try { roda(); } catch (e) { M.classList.remove('szc'); if (window.console) console.error('carrinho-novo', e); }
        obs.observe(M, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'value'] });
      }, 60);
    }
    M.addEventListener('change', pede);
    var c = $('.js-accordion-private-container');
    if (c) cupom(c); /* antes da tag antiga abrir o cupom */
    pede();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
