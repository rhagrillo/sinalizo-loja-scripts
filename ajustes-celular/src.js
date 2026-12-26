/* Ajustes da loja: cards, compra rápida e menus em qualquer largura; o resto só no celular (até 767 px). Ver README.md. */
(function () {
  if (window.__szAjustes) return; window.__szAjustes = 1;
  if (/^\/(checkout|cart|carrinho)/.test(location.pathname)) return;

  const cel = window.matchMedia('(max-width:767px)');
  const d = document, html = d.documentElement;
  const css = d.createElement('style'); css.setAttribute('data-sz', 'ajustes-celular'); css.textContent = '__CSS__'; d.head.appendChild(css);
  const env = (n, p) => { try { if (window.gtag) window.gtag('event', n, p); } catch (e) {} };
  const num = t => parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0;
  const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const el = (tag, cls, txt) => { const e = d.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const seguro = f => { try { f(); } catch (e) { if (window.console) console.error('[ajustes-celular]', e); } };

  /* ---------- faixa de temas (mesma origem do painel lateral: o menu do computador) ---------- */
  function temas() {
    const sec = d.querySelector('section.page-header');
    if (!sec || !/template-category/.test(d.body.className) || d.querySelector('.szaj-temas')) return;
    const cam = h => { try { return new URL(h, location.href).pathname; } catch (e) { return ''; } };
    const own = li => li && li.querySelector(':scope > a, :scope > .nav-item-container > a');
    const subUl = li => li && li.querySelector(':scope > ul, :scope > div > ul');
    const path = location.pathname.replace(/\/page\/\d+\/?$/, '/'), cands = []; /* página 2 em diante: mesma categoria */
    d.querySelectorAll('.nav-desktop a').forEach(a => {
      if (cam(a.getAttribute('href')) !== path) return;
      const l = a.closest('li'); if (own(l) === a) cands.push(l);
    });
    const li = cands.filter(l => {
      const u = subUl(l), f = u && u.querySelector('a[href]'), p = f && cam(f.getAttribute('href'));
      return p && p !== path && p.indexOf(path) === 0;
    })[0] || cands.filter(l => !subUl(l))[0];
    if (!li) return;
    const sub = subUl(li), ul = sub || li.parentElement;
    let todos = path;
    if (!sub) {
      const pai = own(ul.closest('li')), h = pai && pai.getAttribute('href');
      if (!h || h === '#') return; /* categoria principal sem temas */
      todos = h;
    }
    const itens = [];
    ul.querySelectorAll(':scope > li').forEach(x => {
      const a = own(x); if (!a) return;
      const n = a.textContent.trim(), h = a.getAttribute('href');
      if (n && h && h !== '#' && cam(h) !== cam(todos) && !/^ver (tudo|todos)/i.test(n)) itens.push({ n, h });
    });
    if (itens.length < 2) return;
    itens.unshift({ n: 'Todos', h: todos });
    const nav = el('ul', 'szaj-temas'); nav.setAttribute('aria-label', 'Temas');
    itens.forEach(x => {
      const l = el('li'), a = el('a', '', x.n); a.href = x.h;
      if (cam(x.h) === path) a.setAttribute('aria-current', 'page');
      l.appendChild(a); nav.appendChild(l);
    });
    sec.parentNode.insertBefore(nav, sec.nextSibling);
    const r = nav.getBoundingClientRect(); /* de ponta a ponta, mesmo dentro de uma caixa com margem */
    nav.style.marginLeft = -r.left + 'px'; nav.style.marginRight = (r.right - html.clientWidth) + 'px';
    const on = nav.querySelector('[aria-current]');
    if (on) nav.scrollLeft = Math.max(0, on.parentNode.offsetLeft - nav.offsetLeft - 15);
    nav.addEventListener('click', e => { const a = e.target.closest('a'); if (a) env('clique_tema_celular', { tema_nome: a.textContent }); });
  }

  /* ---------- texto da categoria: depois da paginação, para os produtos subirem ---------- */
  function descricao() {
    const sec = d.querySelector('section.page-header'), grade = d.querySelector('.js-product-table');
    if (!sec || !grade || !/template-category/.test(d.body.className) || d.querySelector('.szaj-desc')) return;
    const nos = [];
    for (let e = sec.nextElementSibling; e; e = e.nextElementSibling) { /* só texto solto logo abaixo do título */
      if (e.classList.contains('szaj-temas')) continue;
      if (e.contains(grade) || !e.textContent.trim() || !/^(P|DIV)$/.test(e.tagName) || e.querySelector('input,select,button,form,.js-item-product') || /^\s*\d+\s+produtos?\s*$/i.test(e.textContent)) break;
      nos.push(e);
    }
    if (!nos.length) return;
    let bloco = grade; /* sobe até o bloco que tem os produtos e a paginação, mas não o título */
    while (bloco.parentElement && !bloco.parentElement.contains(sec)) bloco = bloco.parentElement;
    if (!bloco.parentElement || bloco.contains(sec)) return;
    const cx = el('div', 'szaj-desc'); nos.forEach(e => cx.appendChild(e));
    bloco.parentNode.insertBefore(cx, bloco.nextSibling);
  }

  /* ---------- cards ---------- */
  const PRE = /^(\s*placas?\s+(?:de\s+)?sinaliza[çc][ãa]o\b\s*(?:[-–—:]\s*)?)(\S[\s\S]*)$/i;
  /* no bloco Placas Personalizadas da home o título da seção já diz isso */
  const PREP = /^(\s*placas?\s+(?:de\s+sinaliza[çc][ãa]o\s+)?personaliz(?:[áa]ve(?:l|is)|adas?)\s*(?:[-–—:]\s*|de\s+)?)(\S[\s\S]*)$/i;
  const imp = (e, o) => Object.keys(o).forEach(k => e.style.setProperty(k, o[k], 'important')); /* vence as regras da loja */
  function botao(c) {
    if (c.querySelector('.szaj-cta')) return;
    const rot = e => (e.tagName === 'INPUT' ? e.value : [].map.call(e.childNodes, n => n.nodeType === 3 ? n.nodeValue : '').join('')).trim();
    const txt = [].filter.call(c.querySelectorAll('input[type=submit],button,a,span,div'), e => /^(comprar|personalizar)$/i.test(rot(e)) && e.getClientRects().length)[0];
    if (!txt) return;
    let b = txt; /* o botão é quem tem a cor de fundo */
    while (b && b !== c && /^(transparent|rgba\(.*,\s*0\))$/.test(getComputedStyle(b).backgroundColor)) b = b.parentElement;
    if (!b || b === c || b.querySelector('img, .js-item-name, .item-name')) b = txt;
    b.classList.add('szaj-cta');
    imp(b, { 'min-height': '44px', height: 'auto', 'box-sizing': 'border-box', 'border-radius': '8px', 'font-size': '14px' });
    if (b.tagName !== 'INPUT') imp(b, { display: 'flex', 'align-items': 'center', 'justify-content': 'center' });
    if (txt !== b) imp(txt, { 'font-size': 'inherit', color: 'inherit' });
    /* sem compra rápida, o tema põe a cesta solta ao lado do <input>, em posição fixa: troca por uma presa ao botão (style.css) */
    if (/^(INPUT|BUTTON)$/.test(txt.tagName) && [].some.call(txt.parentElement.children, e => e.tagName.toLowerCase() === 'svg')) txt.classList.add('szaj-ci');
    if (/^comprar$/i.test(rot(txt))) imp(b, Object.assign(b.classList.contains('szaj-ci') ? { 'background-color': '#0b7a43' } : { background: '#0b7a43' }, { 'border-color': '#0b7a43', color: '#fff' }));
  }
  const VERDE = '#0b7a43';
  const nomeDe = c => c.querySelector('.js-item-name, .item-name');
  /* nome, desconto e preço legíveis; o tema não dá classe própria a todos, então acha pelo texto */
  function leitura(c) {
    const nome = nomeDe(c); if (!nome) return;
    if (!nome.szajL) nome.szajL = 1; /* tamanho fixo de duas linhas: style.css */
    c.querySelectorAll('*').forEach(e => { /* código e desconto entram depois, por outras tags */
      if (e.contains(nome) || nome.contains(e) || e.closest('del,s,.szaj-cta')) return;
      if (!e.szajP && /^\s*$|R\$|pix/i.test(e.textContent)) { /* "no Pix": texto direto do elemento ou conteúdo vindo do CSS da loja */
        const proprio = [].some.call(e.childNodes, n => n.nodeType === 3 && /pix/i.test(n.nodeValue));
        const css = /pix/i.test(getComputedStyle(e, '::after').content + getComputedStyle(e, '::before').content);
        if (proprio) imp(e, { color: VERDE });
        if (css) e.classList.add('szaj-px');
        if (proprio || css) e.szajP = 1;
      }
      if (e.szajL) return;
      const t = e.textContent.replace(/\s+/g, ' ').trim();
      if (/^até \d+ ?% off( em quantidade)?$/i.test(t)) [e].concat([].slice.call(e.querySelectorAll('*'))).forEach(x => { x.szajL = 1; imp(x, { color: '#8a5200' }); });
      else if (/^(R\$ ?[\d.,]+)?( ?no pix)?$/i.test(t) && t && !e.closest('del,s,.szaj-cta')) { /* só o que já é verde: o "no Pix" pode vir do CSS da loja */
        const k = (getComputedStyle(e).color.match(/\d+/g) || []).map(Number);
        if (k[1] > k[0] + 40 && k[1] > k[2] + 20) { e.szajL = 1; imp(e, { color: VERDE }); }
      }
    });
  }
  /* placa que pede texto: a compra rápida não tem campo de texto, então o botão leva à página do produto */
  const ehPers = c => { const n = nomeDe(c); return !!n && /personaliz/i.test(n.textContent); };
  function personalizar(c) {
    const b = c.querySelector('.szaj-cta'); if (!b || !ehPers(c)) return;
    b.classList.add('szaj-cta-p');
    [b].concat([].slice.call(b.querySelectorAll('*'))).forEach(e => {
      if (e.tagName === 'INPUT') { if (/^comprar$/i.test(e.value.trim())) e.value = 'Personalizar'; return; }
      e.childNodes.forEach(n => { if (n.nodeType === 3 && /^\s*comprar\s*$/i.test(n.nodeValue)) n.nodeValue = 'Personalizar'; });
    });
    for (let e = b; e && e !== c; e = e.parentElement) ['title', 'aria-label'].forEach(k => { const v = e.getAttribute(k); if (v && /^compra rápida de/i.test(v)) e.setAttribute(k, v.replace(/^compra rápida de/i, 'Personalizar')); });
  }
  function cliquePers(ev) {
    const b = ev.target.closest && ev.target.closest('.szaj-cta'), c = b && b.closest('.js-item-product'); if (!c || !ehPers(c)) return;
    const a = c.querySelector('a[href*="/produtos/"]'); if (!a) return; /* sem endereço: fica como hoje */
    ev.preventDefault(); ev.stopImmediatePropagation(); env('clique_personalizar_card', { produto: a.pathname }); location.href = a.href;
  }
  /* todos os cards do bloco com a mesma altura. Usa offsetTop, que ignora a animação de entrada do tema, e nunca encolhe:
     medir pela tela durante a rolagem fazia os cards mudarem de tamanho */
  const posY = e => { let y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; };
  function alinhar() {
    const blocos = new Map();
    d.querySelectorAll('.js-item-product').forEach(c => {
      const b = c.querySelector('.szaj-cta'), n = nomeDe(c); if (!b || !n || !c.getClientRects().length) return;
      const h = posY(b) - posY(n) - (b.szajM || 0), cx = c.parentElement.parentElement;
      if (!blocos.has(cx)) blocos.set(cx, []); blocos.get(cx).push({ b, h });
    });
    blocos.forEach((it, cx) => { const mx = cx.szajMx = Math.max(cx.szajMx || 0, Math.max.apply(null, it.map(x => x.h))); it.forEach(x => {
      const m = Math.round(mx - x.h); if (m === (x.b.szajM || 0) || m > 80) return; if (x.b.szajB == null) x.b.szajB = parseFloat(getComputedStyle(x.b).marginTop) || 0;
      x.b.szajM = m; imp(x.b, { 'margin-top': (x.b.szajB + m) + 'px' });
    }); });
  }
  let larg = window.innerWidth; /* no iPhone a barra do navegador encolhe ao rolar e dispara resize: só vale se a largura mudar */
  function redimensionar() {
    if (window.innerWidth === larg) return; larg = window.innerWidth;
    d.querySelectorAll('.js-item-product').forEach(c => { c.parentElement.parentElement.szajMx = 0; }); alinhar();
  }
  /* sem a animação de entrada do tema: o card já aparece no lugar */
  function parado(c) {
    if (c.szajA) return; c.szajA = 1;
    [c.parentElement, c].concat([].slice.call(c.children)).forEach(e => {
      const k = getComputedStyle(e); if (k.position === 'absolute') return;
      if (+k.opacity < 1 || k.transform !== 'none' || k.animationName !== 'none') imp(e, { opacity: '1', transform: 'none', animation: 'none', transition: 'none' });
    });
  }
  function verTodas() {
    if (location.pathname !== '/' || d.querySelector('.szaj-vt')) return;
    const h = [].filter.call(d.querySelectorAll('h2'), e => /^placas personalizadas$/i.test(e.textContent.trim()) && !e.querySelector('a') && !e.closest('a'))[0]; if (!h) return;
    let bl = h.parentElement; while (bl && bl !== d.body && !bl.querySelector('.js-item-product')) bl = bl.parentElement;
    if (bl && bl !== d.body) bl.setAttribute('data-szaj-pers', '1');
    const cx = el('div', 'szaj-vt'), a = el('a', '', 'Ver todas'); a.href = '/placas-personalizadas/'; a.setAttribute('aria-label', 'Ver todas as placas personalizadas');
    h.parentNode.insertBefore(cx, h); cx.appendChild(h); cx.appendChild(a);
  }
  function cards() {
    const busca = /^\/search/.test(location.pathname); /* a busca lê e reordena pelos nomes: não mexer */
    d.querySelectorAll('.js-item-product').forEach(c => {
      parado(c); botao(c); /* outra tag pode trocar o botão depois: confere sempre */
      leitura(c); personalizar(c);
      const nome = nomeDe(c);
      if (busca || !nome || c.hasAttribute('data-szaj')) return;
      c.setAttribute('data-szaj', '1');
      const t = [].filter.call(nome.childNodes, n => n.nodeType === 3 && n.nodeValue.trim())[0];
      const m = t && t.nodeValue.match(c.closest('[data-szaj-pers]') ? PREP : PRE); if (!m) return;
      t.parentNode.insertBefore(el('span', 'szaj-pre', m[1]), t);
      t.nodeValue = m[2].charAt(0).toUpperCase() + m[2].slice(1);
    });
    alinhar(); janela();
  }

  /* ---------- compra rápida: preço no Pix verde e botão no mesmo verde da loja ---------- */
  function janela() {
    d.querySelectorAll('.js-addtocart').forEach(b => {
      /* no tema a janela tem um .js-item-product por dentro (ou por fora); card comum não está dentro de janela nenhuma */
      const m = b.closest('#quickshop-modal,[id*="quickshop-modal"],.modal'); if (!m) return;
      imp(b, { background: VERDE, 'border-color': VERDE, color: '#fff' });
      m.querySelectorAll('*').forEach(e => {
        if (e.szajP || !/R\$/.test([].map.call(e.childNodes, n => n.nodeType === 3 ? n.nodeValue : '').join(''))) return;
        const k = (getComputedStyle(e).color.match(/\d+/g) || []).map(Number); /* só o que está em laranja */
        if (k[0] > 190 && k[1] > 90 && k[1] < 200 && k[2] < 90) { e.szajP = 1; imp(e, { color: VERDE }); }
      });
    });
  }

  /* ---------- menus ---------- */
  function menus() {
    /* menu lateral: a lista da Nuvemshop tem dois "Categorias"; fica o da página /categorias/ */
    d.querySelectorAll('ul').forEach(ul => {
      if (ul.closest('.nav-desktop,.js-nav-desktop-list,footer')) return;
      const a = [].map.call(ul.children, li => li.querySelector('a')).filter(x => x && /^\s*Categorias\s*$/.test(x.textContent));
      const abre = a.filter(x => /^#?$/.test(x.getAttribute('href') || ''))[0], pag = a.filter(x => /\/categorias\/?$/.test(x.getAttribute('href') || ''))[0];
      if (!abre || !pag) return;
      abre.closest('li').style.setProperty('display', 'none', 'important');
      const w = d.createTreeWalker(pag, 4); let n; while ((n = w.nextNode())) if (n.nodeValue.trim() === 'Categorias') { n.nodeValue = 'Todas as categorias'; break; }
    });
    /* computador: painel que passa da borda direita volta para dentro da tela */
    const lista = d.querySelector('.js-nav-desktop-list'); if (!lista) return;
    [].forEach.call(lista.children, li => {
      const caber = () => {
        const u = li.querySelector('ul'); if (!u) return; let p = u;
        for (let e = u; e && e !== li; e = e.parentElement) if (getComputedStyle(e).position === 'absolute') p = e;
        const sobra = p.getBoundingClientRect().right + (p.szajT || 0) - (html.clientWidth - 8), t = Math.max(0, Math.ceil(sobra));
        if (t !== (p.szajT || 0)) { p.szajT = t; p.style.setProperty('translate', t ? -t + 'px 0' : 'none'); }
      };
      li.addEventListener('mouseenter', () => [0, 80, 350].forEach(t => setTimeout(() => seguro(caber), t)));
    });
  }

  /* ---------- produto (placas comuns) ---------- */
  function produto() {
    const form = d.querySelector('#product_form'), det = d.querySelector('.js-product-detail');
    if (!form || !det) return;
    const personalizada = () => {
      if (form.querySelector('textarea[name^="properties["], .sz-cp')) return true;
      return ['.breadcrumbs', '.js-product-name'].some(s => { const e = det.querySelector(s); return e && /personaliz/i.test(e.textContent); });
    };
    if (personalizada()) return;
    const filho = e => { while (e && e.parentElement !== form) e = e.parentElement; return e; };
    const linha = filho(form.querySelector('.js-addtocart')), qtd = form.querySelector('.js-quantity-input');
    if (!linha) return;

    /* WhatsApp abaixo do frete */
    const frete = filho(form.querySelector('#product-shipping-container, .product-shipping-calculator'));
    const flut = () => d.querySelector('.szwa');
    const zap = el('a', 'szaj-zap'); zap.href = 'https://wa.me/5511916846036'; zap.target = '_blank'; zap.rel = 'noopener';
    zap.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8 8 0 1 1 12 20z"/></svg><span>Dúvidas? Fale no WhatsApp</span>';
    if (flut()) zap.href = flut().href;
    const alvo = frete || linha; alvo.parentNode.insertBefore(zap, alvo.nextSibling);
    html.classList.add('szaj-wa');

    /* descontos lidos da própria tabela "Compre mais, pague menos" */
    const niveis = () => {
      const r = [];
      det.querySelectorAll('.js-product-promo-container tr').forEach(tr => {
        const p = tr.textContent.match(/(\d+)\s*%\s*OFF/i), q = tr.textContent.match(/Comprando\s+(\d+)\s+unidades?\s+ou\s+mais/i);
        if (p && q) r.push({ pct: +p[1], q: +q[1] });
      });
      return r.sort((a, b) => a.q - b.q);
    };
    const caixa = el('div', 'szaj-buy'), tit = el('div', 'szaj-tit', 'Desconto por quantidade'), fx = el('div', 'szaj-faixas'), res = el('div', 'szaj-res');
    res.setAttribute('aria-live', 'polite'); tit.id = 'szaj-tit'; fx.setAttribute('role', 'group'); fx.setAttribute('aria-labelledby', tit.id);
    caixa.appendChild(tit); caixa.appendChild(fx); caixa.appendChild(res);
    form.insertBefore(caixa, linha);
    const mudarQtd = n => {
      if (!qtd) return; qtd.value = n;
      ['input', 'change'].forEach(t => qtd.dispatchEvent(new Event(t, { bubbles: true })));
      desenhar();
    };
    let ultimo = '';
    function desenhar() {
      const unit = num((d.querySelector('#price_display') || {}).textContent);
      const ns = niveis(), q = Math.max(1, parseInt(qtd && qtd.value, 10) || 1);
      const pixEl = det.querySelector('.js-payment-discount-price-product'), pixU = pixEl ? num(pixEl.textContent) : 0;
      const pix = pixU && pixU < unit ? Math.round((1 - pixU / unit) * 100) : 0;
      const sel = [].map.call(form.querySelectorAll('.btn-variant.selected'), b => {
        const o = b.getAttribute('data-option'); if (o) return o;
        const c = b.cloneNode(true); c.querySelectorAll('.lumen-preco').forEach(x => x.remove());
        return c.textContent.replace(/R\$.*/, '').trim();
      }).filter(Boolean);
      const chave = JSON.stringify([unit, q, pix, sel, ns]); if (chave === ultimo) return; ultimo = chave;
      caixa.style.display = unit ? '' : 'none';
      html.classList.toggle('szaj-resumo', !!(unit && ns.length)); /* sem preço, a tabela original volta */
      if (!unit) return;
      const atual = ns.filter(n => q >= n.q).pop(), prox = ns.filter(n => q < n.q)[0], pct = atual ? atual.pct : 0;
      tit.style.display = fx.style.display = ns.length ? '' : 'none'; fx.textContent = '';
      ns.forEach(n => {
        const b = el('button'); b.type = 'button'; b.setAttribute('aria-pressed', String(n === atual));
        b.appendChild(el('b', '', n.pct + '% OFF')); b.appendChild(d.createTextNode(n.q + ' ou mais'));
        b.addEventListener('click', e => { e.preventDefault(); mudarQtd(n.q); env('clique_desconto_quantidade', { quantidade: n.q }); });
        fx.appendChild(b);
      });
      const sub = q * unit, tot = sub * (1 - pct / 100);
      const l = (a, v, c) => { const x = el('div', c); x.appendChild(el('span', '', a)); x.appendChild(el('span', '', v)); res.appendChild(x); };
      res.textContent = ''; res.appendChild(el('span', '', q + ' × ' + (sel.join(' · ') || 'placa')));
      l('Subtotal', brl(sub)); if (pct) l('Desconto de ' + pct + '%', '− ' + brl(sub - tot));
      l('Total', brl(tot), 't'); if (pix) l('No Pix (' + pix + '% OFF)', brl(tot * (1 - pix / 100)), 'p');
      if (prox) res.appendChild(el('span', 'd', 'Leve ' + (prox.q - q) + ' a mais e ganhe ' + prox.pct + '% OFF'));
    }
    let ag = 0; const depois = () => { clearTimeout(ag); ag = setTimeout(() => seguro(desenhar), 120); };
    ['click', 'input', 'change'].forEach(t => form.addEventListener(t, e => { if (!fx.contains(e.target)) depois(); }));
    desenhar();
    const mo = new MutationObserver(ms => {
      if (personalizada()) { mo.disconnect(); caixa.remove(); zap.remove(); html.classList.remove('szaj-wa', 'szaj-resumo'); return; }
      if (ms.some(m => !caixa.contains(m.target))) depois();
    });
    mo.observe(det, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- home: banner menor e faixa amarela só depois dele ---------- */
  function home() {
    if (location.pathname !== '/') return;
    let feito = false;
    const ligar = () => {
      const caixa = d.querySelector('[data-sz-frete]'); if (feito || !caixa || !caixa.querySelector('.sz-frete') || !window.IntersectionObserver) return;
      feito = true; html.classList.add('szaj-faixa');
      /* a loja reserva a altura do banner antigo: solta a caixa e a coluna dela */
      [caixa, caixa.parentElement].forEach(e => e && imp(e, { height: 'auto', 'min-height': '0', 'aspect-ratio': 'auto' }));
      const textos = () => { /* o bloco se redesenha a cada troca de estado */
        const br = caixa.querySelector('.sz-frete-tit br'); if (br) br.replaceWith(' ');
        const t = caixa.querySelector('.sz-frete-trocar'); if (t && t.textContent !== 'trocar') t.textContent = 'trocar';
      };
      textos(); new MutationObserver(() => seguro(textos)).observe(caixa, { childList: true, subtree: true });
      new IntersectionObserver(es => {
        const e = es[es.length - 1];
        html.classList.toggle('szaj-faixa-on', !e.isIntersecting && e.boundingClientRect.bottom <= 0);
      }).observe(caixa);
    };
    ligar(); /* se o banner não existir, a faixa fica como hoje */
    if (!feito) { const mo = new MutationObserver(() => { ligar(); if (feito) mo.disconnect(); }); mo.observe(d.body, { childList: true, subtree: true }); setTimeout(() => mo.disconnect(), 10000); }
  }

  /* ---------- busca: mede e corrige a lupa fora do centro ---------- */
  function lupa() {
    d.querySelectorAll('form[action*="/search"]').forEach(f => {
      const i = f.querySelector('input[name=q]'), b = f.querySelector('button, [type=submit]'); if (!i || !b) return;
      const ic = b.querySelector('svg') || b; b.style.transform = '';
      const a = i.getBoundingClientRect(), c = ic.getBoundingClientRect(); if (!a.height || !c.height) return;
      const dy = (a.top + a.height / 2) - (c.top + c.height / 2);
      if (Math.abs(dy) > 1 && Math.abs(dy) < 24) b.style.transform = 'translateY(' + dy.toFixed(1) + 'px)';
    });
  }

  /* só no celular; se a janela for estreitada depois, começa nessa hora */
  let feitoCel = 0;
  function celular() {
    if (feitoCel || !cel.matches) return; feitoCel = 1;
    seguro(home); seguro(lupa);
    window.addEventListener('load', () => seguro(lupa)); window.addEventListener('resize', () => seguro(lupa));
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => seguro(lupa));
    seguro(temas); seguro(descricao); seguro(produto);
  }
  function iniciar() {
    celular(); if (cel.addEventListener) cel.addEventListener('change', celular);
    seguro(menus); seguro(verTodas); seguro(cards);
    d.addEventListener('click', cliquePers, true); window.addEventListener('load', () => seguro(alinhar)); window.addEventListener('resize', () => seguro(redimensionar));
    let ag = 0; new MutationObserver(ms => {
      if (ms.some(m => [].some.call(m.addedNodes, n => n.nodeType === 1 && (n.matches('.js-item-product') || n.querySelector('.js-item-product'))))) seguro(cards); /* produtos novos: antes de aparecerem */
      if (!ag) ag = setTimeout(() => { ag = 0; seguro(cards); }, 150);
    }).observe(d.body, { childList: true, subtree: true });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
