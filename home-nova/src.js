/* Sinalizo - home nova do celular: busca, placa personalizada e atalhos (carregado pelo GTM via jsDelivr; CSS vai junto).
   Só no celular (menos de 768 px) e só na home. Aparece para o grupo B do teste A/B (o sorteio de 50% é feito no carregador do GTM,
   cookie szn_ab) e pelo endereço de prévia ?previa=home-nova (vale 2 horas naquele navegador, fora do teste). A home normal continua na página, só escondida: "Ver site completo" mostra ela de volta.
   A busca lê /search/ da própria loja; nada é gravado nem enviado além dos eventos do GA4.
   Eventos GA4 (todos com versao_home): home_nova_vista, home_nova_busca {termo_buscado, tipo, total}, home_nova_resultado {termo_buscado, destino, posicao},
   home_nova_atalho {destino}, home_nova_ver_todos {termo_buscado}, home_nova_usar_texto {termo_buscado}, home_nova_escreveu,
   home_nova_continuar {tipo}, home_nova_outros_modelos, home_nova_faixa {destino}, home_nova_informacoes (abriu o rodapé),
   home_nova_rodape {destino} (clicou em um link de dentro). */
(function () {
  'use strict';
  const d = document, html = d.documentElement, w = window;
  if (w.__szNova) return; w.__szNova = 1;
  const tira = () => html.classList.remove('szn-espera');
  /* cookie do domínio inteiro: a loja abre em sinalizo.com e em www.sinalizo.com, e o armazenamento do navegador separa os dois */
  const lembra = k => new RegExp('(^|; )' + k + '=1').test(d.cookie);
  const guarda = (k, dias) => { d.cookie = k + '=1; path=/; max-age=' + Math.round(dias * 86400) + (/(^|\.)sinalizo\.com$/.test(location.hostname) ? '; domain=.sinalizo.com' : '') + '; SameSite=Lax; Secure'; };
  const PREVIA = /[?&]previa=home-nova(&|$)/.test(location.search);
  if (PREVIA) { guarda('szn_previa', 1 / 12); guarda('szn_completo', 0); } /* prévia: 2 horas neste navegador */
  if (location.pathname !== '/' || w.innerWidth >= 768 || lembra('szn_completo') || !(PREVIA || lembra('szn_previa') || w.__sznG === 'b')) { tira(); return; }

  const CSS = '__CSS__';
  const ICONES = [
    '<svg aria-hidden="true" width="86" height="73" viewBox="0 0 128 108" fill="none" style="display: block"><g transform="translate(8 20) rotate(-13)"><rect width="72" height="54" rx="4" fill="#ffffff" stroke="#141414" stroke-width="3"></rect><rect x="7" y="7" width="58" height="40" rx="2" fill="#1f56a5"></rect><path d="M17 21h38M23 33h26" stroke="#ffffff" stroke-width="5"></path></g><g transform="translate(48 8) rotate(11)"><rect width="72" height="54" rx="4" fill="#ffffff" stroke="#141414" stroke-width="3"></rect><rect x="7" y="7" width="58" height="40" rx="2" fill="#17733a"></rect><path d="M17 21h38M23 33h26" stroke="#ffffff" stroke-width="5"></path></g><g transform="translate(28 45) rotate(-2)"><rect width="72" height="54" rx="4" fill="#ffffff" stroke="#141414" stroke-width="3"></rect><rect x="7" y="7" width="58" height="14" rx="2" fill="#cf2027"></rect><path d="M15 31h42M22 41h28" stroke="#141414" stroke-width="5"></path></g></svg>',
    '<svg aria-hidden="true" width="86" height="73" viewBox="0 0 128 108" fill="none" style="display: block"><path d="M0 95h128" stroke="#ffffff" stroke-width="4" stroke-dasharray="16 10"></path><path d="M2 38h14M0 52h12M4 66h10" stroke="#ffc71a" stroke-width="5" stroke-linecap="round"></path><rect x="20" y="20" width="64" height="58" rx="4" fill="#ffc71a"></rect><path d="M84 38h20l16 20v20H84z" fill="#ffffff"></path><path d="M92 45h9l9 13H92z" fill="#1f56a5"></path><path d="M36 49h28M54 38l11 11-11 11" stroke="#141414" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="42" cy="81" r="11" fill="#141414"></circle><circle cx="42" cy="81" r="4" fill="#ffffff"></circle><circle cx="101" cy="81" r="11" fill="#141414"></circle><circle cx="101" cy="81" r="4" fill="#ffffff"></circle></svg>',
    '<svg aria-hidden="true" width="86" height="73" viewBox="0 0 128 108" fill="none" style="display: block"><path d="M14 8h72a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H36L18 75V60h-4a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z" fill="#ffffff"></path><path d="M22 26h54M22 41h34" stroke="#17733a" stroke-width="6" stroke-linecap="round"></path><path d="M58 50h56a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8h-2v12L97 92H58a8 8 0 0 1-8-8V58a8 8 0 0 1 8-8z" fill="#ffc71a" stroke="#17733a" stroke-width="4"></path><path d="M72 71l9 9 19-19" stroke="#141414" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    '<svg aria-hidden="true" width="86" height="73" viewBox="0 0 128 108" fill="none" style="display: block"><rect x="6" y="10" width="116" height="88" rx="7" fill="#ffffff"></rect><path d="M6 28V17a7 7 0 0 1 7-7h102a7 7 0 0 1 7 7v11z" fill="#cf2027"></path><path d="M16 19h.1M26 19h.1M36 19h.1" stroke="#ffffff" stroke-width="5" stroke-linecap="round"></path><rect x="15" y="37" width="28" height="22" rx="2" fill="#ffc71a"></rect><rect x="50" y="37" width="28" height="22" rx="2" fill="#1f56a5"></rect><rect x="85" y="37" width="28" height="22" rx="2" fill="#17733a"></rect><rect x="15" y="67" width="28" height="22" rx="2" fill="#17733a"></rect><rect x="50" y="67" width="28" height="22" rx="2" fill="#cf2027"></rect><rect x="85" y="67" width="28" height="22" rx="2" fill="#ffc71a"></rect></svg>'
  ];
  const TEXTO_LIVRE = '/produtos/placa-sinalizacao-personalizavel-texto-livre/';
  const MAX = 100, PIX = 0.95; /* 5% de desconto no Pix (igual ao tema) */
  const norm = s => (s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s).toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ga = (nome, p) => { try { if (typeof w.gtag === 'function') w.gtag('event', 'home_nova_' + nome, Object.assign({ versao_home: w.__sznG === 'b' ? 'nova' : 'nova_previa' }, p || {})); } catch (e) { /* sem medição */ } };

  /* ---------- palavras da busca ---------- */
  const lista = s => { const o = {}; s.split(' ').forEach(x => { o[x] = 1; }); return o; };
  const LIGA = lista('a e o as os de da do das dos em no na nos nas um uma ao aos com por para pra');
  const GERAL = lista('placa placas plaquinha plaquinhas sinalizacao sinalizacoes adesivo adesivos');
  const palavras = s => norm(s).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  const uteis = s => palavras(s).filter(x => !LIGA[x] && !GERAL[x]);
  const raiz = x => x.replace(/(oes|aes|ais)$/, 'a').replace(/s$/, '').replace(/[aeo]$/, '');
  const bate = (a, b) => { /* a = digitada, b = do nome do produto */
    if (a === b) return true; if (/\d/.test(a + b)) return false;
    if (a.length >= 3 && b.indexOf(a) === 0) return true;
    return a.length >= 4 && b.length >= 4 && raiz(a) === raiz(b);
  };

  /* ---------- produtos (lidos do HTML da busca da loja) ---------- */
  function leCards(txt) {
    const doc = new DOMParser().parseFromString(txt, 'text/html');
    if (/Escreva de outro jeito/i.test(doc.body ? doc.body.textContent : '')) return [];
    const vistos = {};
    return [].slice.call(doc.querySelectorAll('.js-item-product')).map(p => {
      const a = p.querySelector('a[href*="/produtos/"]'), im = p.querySelector('img'), nm = p.querySelector('.js-item-name, .item-name'), pr = p.querySelector('.js-price-display');
      let src = '';
      if (im) {
        const us = (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '').split(',').map(s => s.trim().split(' ')[0]).filter(Boolean);
        src = us.filter(u => /-320-0\./.test(u))[0] || us.filter(u => /-480-0\./.test(u))[0] || us[0] || im.getAttribute('data-src') || im.getAttribute('src') || '';
      }
      const preco = pr ? pr.textContent.trim() : '', v = parseFloat(preco.replace(/[^\d,]/g, '').replace(',', '.'));
      const url = a ? a.getAttribute('href').split('?')[0] : '';
      return { url, nome: nm ? nm.textContent.replace(/\s+/g, ' ').trim() : '', img: src, pix: v ? 'R$ ' + (Math.round(Math.round(v * 100) * PIX) / 100).toFixed(2).replace('.', ',') : '' };
    }).filter(c => c.url && c.nome && !vistos[c.url] && (vistos[c.url] = 1));
  }
  const cache = {};
  function procura(termo) {
    if (!cache[termo]) {
      cache[termo] = fetch('/search/?q=' + encodeURIComponent(termo), { credentials: 'same-origin' })
        .then(r => { if (!r.ok) throw new Error('busca ' + r.status); return r.text(); }).then(leCards);
      cache[termo].catch(() => { delete cache[termo]; });
    }
    return cache[termo];
  }

  /* ---------- página ---------- */
  const seta = '<svg class="szn-seta" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  const faixa = (cor, href, destino, t, s, i) => {
    const miolo = ICONES[i] + `<span class="szn-ft"><b>${t}</b><span>${s}</span></span>`;
    return href ? `<a class="szn-f szn-${cor}" href="${href}" data-f="${destino}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${miolo}${seta}</a>` : `<div class="szn-f szn-${cor}">${miolo}</div>`;
  };
  const LINKS = [['Quem somos', '/sobre/'], ['Contato', '/contato/'], ['Trocas e devoluções', '/trocas-e-devolucoes/'], ['Envios e retiradas', '/envios-e-retiradas/'], ['Formas de pagamento', '/formas-de-pagamento/'], ['Garantias', '/garantias/'], ['Dúvidas frequentes', '/duvidas-frequentes/'], ['Rastreamento', '/rastreamento/']];
  const PAGINA = `
<section class="szn-busca">
  <h1>Temos milhares de placas prontas</h1>
  <label for="szn-q">Busque a sua aqui:</label>
  <div class="szn-cx">
    <form action="/search/" method="get" role="search"><input id="szn-q" name="q" type="search" placeholder="Ex.: cão bravo" autocomplete="off" enterkeyhint="search"><button type="submit" aria-label="Buscar"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button></form>
    <div class="szn-res" aria-live="polite"></div>
  </div>
  <div class="szn-chips">${['Garagem', 'Piscina', 'Elevador', 'Lixo'].map(x => `<button type="button" aria-pressed="false">${x}</button>`).join('')}</div>
</section>
<section class="szn-pers">
  <h2>Personalize sua placa aqui:</h2>
  <div class="szn-parede"><div class="szn-placa"><textarea aria-label="Texto da placa" maxlength="${MAX}" placeholder="Escreva aqui" spellcheck="false" autocomplete="off"></textarea></div></div>
  <div class="szn-resta" role="status"></div>
  <a class="szn-b szn-b1" href="${TEXTO_LIVRE}">Continuar</a>
  <a class="szn-b szn-b2" href="/placas-personalizadas/">Ver outros modelos personalizáveis</a>
  <p>A partir de R$ 25,00. Você aprova a arte antes da produção.</p>
</section>
<div>${faixa('am', '', '', 'Feito na nossa fábrica', 'Postado em até 2 dias úteis.', 0)}${faixa('az', '/frete-gratis/', 'frete', 'Frete grátis', 'Desde R$ 99, conforme a região.', 1)}${faixa('ve', 'https://wa.me/5511916846036', 'whatsapp', 'Fale no WhatsApp', 'Tire sua dúvida com a gente.', 2)}${faixa('pr', '/', 'site_completo', 'Ver site completo', 'Todas as categorias e temas.', 3)}</div>
<details class="szn-pe" role="contentinfo"><summary>Informações${seta}</summary><nav aria-label="Institucional">${LINKS.map(l => `<a href="${l[1]}">${l[0]}</a>`).join('')}</nav>
<p>Pague com Pix ou cartão.<br>Sinalizo.com, CNPJ 43.984.048/0001-94<br>Rua dos Vianas, 823, Baeta Neves, São Bernardo do Campo, SP<br>vendas@sinalizo.com, (11) 91684-6036</p></details>`;

  function monta() {
    const topo = d.querySelector('header'), rodape = d.querySelector('footer');
    if (!topo || !rodape || !rodape.parentNode || d.getElementById('szn')) return false;
    const css = d.createElement('style'); css.setAttribute('data-sz', 'home-nova'); css.textContent = CSS; d.head.appendChild(css);
    if (!d.querySelector('link[data-sz="home-nova"]')) { const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Overpass:wght@400;600;700;800&display=swap'; l.setAttribute('data-sz', 'home-nova'); d.head.appendChild(l); }

    /* esconde só o miolo da home antiga; cabeçalho, menu, carrinho e aviso de cookies continuam os da loja */
    const velho = e => { while (e && e.parentNode && e.parentNode !== d.body && !e.parentNode.contains(rodape)) e = e.parentNode; if (e && e !== d.body && !e.contains(topo) && !e.contains(rodape)) e.classList.add('szn-velho'); };
    const marca = () => [].forEach.call(d.querySelectorAll('[data-sz-frete], .sz-frete, .js-item-product, .textbanner, .js-textbanner, .js-home-slider'), e => { if (!topo.contains(e) && !e.closest('#szn, .modal, [id*="modal"], .szn-velho')) velho(e); });
    marca(); rodape.classList.add('szn-velho');
    /* a busca do cabeçalho some só se estiver à vista (há outra dentro do menu, que continua) */
    [].forEach.call(topo.querySelectorAll('form[action*="/search"]'), f => {
      const r = f.getBoundingClientRect(); if (r.width < 100 || r.height < 20 || r.right <= 0 || r.left >= w.innerWidth) return;
      let e = f; while (e.parentNode !== topo && !e.parentNode.querySelector('.logo-img, a[href*="wa.me"], .js-cart-widget-amount')) e = e.parentNode;
      e.classList.add('szn-velho');
    });
    const obs = new MutationObserver(marca); obs.observe(d.body, { childList: true, subtree: true }); setTimeout(() => obs.disconnect(), 8000);

    const el = d.createElement('main'); el.id = 'szn'; el.innerHTML = PAGINA; rodape.parentNode.insertBefore(el, rodape);
    html.classList.add('szn-on');
    const $ = s => el.querySelector(s);

    /* ---- busca ---- */
    const campo = $('#szn-q'), res = $('.szn-res'), chips = [].slice.call(el.querySelectorAll('.szn-chips button'));
    let pausa = 0, vez = 0, mede = 0, pendente = null;
    const mediu = () => { clearTimeout(mede); if (pendente) { ga('busca', pendente); pendente = null; } };
    const card = (c, i) => `<a class="szn-r" href="${esc(c.url)}" data-i="${i}"><span class="szn-im">${c.img ? `<img alt="" src="${esc(c.img)}">` : ''}</span><span class="szn-rt"><b>${esc(c.nome)}</b>${c.pix ? `<span>${esc(c.pix)} no Pix</span>` : ''}</span></a>`;
    const usar = '<button type="button" class="szn-usar">Colocar esse texto na placa abaixo</button>';
    const msg = (t, extra) => { res.innerHTML = `<div class="szn-msg">${t}${extra || ''}</div>`; };
    function mostra(q, cs) {
      const us = uteis(q), tot = cs.length;
      const certos = cs.filter(c => { const n = palavras(c.nome); return us.every(a => n.some(b => bate(a, b))); });
      const todos = `<a class="szn-todos" href="/search/?q=${encodeURIComponent(us.join(' ') || q)}">Ver todos os resultados</a>`;
      let tipo;
      if (certos.length || (tot && us.length < 2)) { tipo = 'achou'; res.innerHTML = (certos.length ? certos : cs).slice(0, 4).map(card).join('') + todos; }
      else if (tot) { tipo = 'parecidas'; res.innerHTML = '<div class="szn-msg"><b>Não achamos com esse texto exato.</b>A gente faz para você.' + usar + '</div><div class="szn-sub">Parecidas:</div>' + cs.slice(0, 3).map(card).join('') + todos; }
      else if (us.length >= 2) { tipo = 'nada'; msg('<b>Não achamos essa pronta.</b>A gente faz para você.', usar); }
      else { tipo = 'nada_uma_palavra'; msg('<b>Nada com só essa palavra.</b>Escreva mais um pouco do que a placa deve dizer.'); }
      pendente = { termo_buscado: q.slice(0, 80), tipo, total: certos.length || tot }; clearTimeout(mede); mede = setTimeout(mediu, 1500); /* só conta quando a pessoa para */
    }
    function busca(ja) {
      const q = campo.value.replace(/\s+/g, ' ').trim(), n = ++vez;
      chips.forEach(c => c.setAttribute('aria-pressed', norm(c.textContent) === norm(q) ? 'true' : 'false'));
      clearTimeout(pausa); clearTimeout(mede); pendente = null;
      const us = uteis(q);
      if (norm(q).length < 3 || !us.length) { res.innerHTML = ''; return; }
      if (!res.querySelector('.szn-r')) msg('Buscando em mais de 5.000 placas…'); else res.classList.add('szn-velha');
      pausa = setTimeout(() => {
        procura(us.join(' ')).then(cs => { if (n === vez) { res.classList.remove('szn-velha'); mostra(q, cs); } })
          .catch(() => { if (n === vez) { res.classList.remove('szn-velha'); msg('Não deu para buscar agora.', `<a class="szn-todos" href="/search/?q=${encodeURIComponent(us.join(' '))}">Abrir a página de busca</a>`); } });
      }, ja ? 0 : 450);
    }
    campo.addEventListener('input', () => busca());
    $('.szn-cx form').addEventListener('submit', e => { const q = campo.value.trim(); if (!q) { e.preventDefault(); campo.focus(); return; } mediu(); ga('ver_todos', { termo_buscado: q.slice(0, 80) }); });
    chips.forEach(c => c.addEventListener('click', () => { const on = c.getAttribute('aria-pressed') === 'true'; campo.value = on ? '' : c.textContent; if (!on) ga('atalho', { destino: norm(c.textContent) }); busca(true); }));
    res.addEventListener('click', e => {
      const r = e.target.closest('.szn-r'), t = e.target.closest('.szn-todos'), q = campo.value.trim().slice(0, 80);
      if (r) { mediu(); ga('resultado', { termo_buscado: q, destino: r.getAttribute('href').replace(/^https?:\/\/[^/]+/, '').slice(0, 100), posicao: +r.getAttribute('data-i') + 1 }); }
      else if (t) { mediu(); ga('ver_todos', { termo_buscado: q }); }
      else if (e.target.closest('.szn-usar')) {
        mediu(); ga('usar_texto', { termo_buscado: q });
        placa.value = campo.value.replace(/\s+/g, ' ').trim().slice(0, MAX); campo.value = ''; busca(); ajusta(); campo.blur();
        $('.szn-pers').scrollIntoView({ behavior: w.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    });

    /* ---- placa ---- */
    const placa = $('textarea'), resta = $('.szn-resta'), ir = $('.szn-b1'), cv = d.createElement('canvas').getContext('2d');
    const FONTE = "'Bebas Neue', Impact, sans-serif", ALT = 190;
    let escreveu = false;
    function ajusta() {
      const txt = placa.value.replace(/\s+/g, ' ').trim(), t = (txt || placa.placeholder).toLocaleUpperCase('pt-BR'), larg = placa.clientWidth - 16;
      let tam = 50, linhas = 1;
      for (; tam >= 18; tam -= 2) {
        cv.font = `400 ${tam}px ${FONTE}`; linhas = 1; let linha = '', cabe = true;
        t.split(' ').forEach(p => { if (cv.measureText(p).width > larg) cabe = false; const j = linha ? linha + ' ' + p : p; if (cv.measureText(j).width <= larg || !linha) linha = j; else { linhas++; linha = p; } });
        if (cabe && linhas * tam <= ALT - 10) break;
      }
      placa.style.fontSize = tam + 'px'; placa.style.paddingTop = Math.max(2, Math.round((ALT - linhas * tam) / 2) + 3) + 'px';
      const f = MAX - placa.value.length; resta.textContent = f > 20 ? '' : f <= 0 ? `Chegou ao limite de ${MAX} letras.` : f === 1 ? 'Resta 1 letra.' : `Restam ${f} letras.`; resta.classList.toggle('szn-fim', f <= 0);
      ir.href = TEXTO_LIVRE + (txt ? '?texto=' + encodeURIComponent(txt) + '&origem=home' : '');
    }
    placa.addEventListener('input', () => { if (/\n/.test(placa.value)) placa.value = placa.value.replace(/\n/g, ' '); if (!escreveu && placa.value.trim()) { escreveu = true; ga('escreveu'); } ajusta(); });
    ir.addEventListener('click', () => ga('continuar', { tipo: placa.value.trim() ? 'com_texto' : 'vazia' }));
    $('.szn-b2').addEventListener('click', () => ga('outros_modelos'));

    /* ---- faixas e rodapé ---- */
    el.addEventListener('click', e => {
      const a = e.target.closest('.szn-f[data-f]'), l = e.target.closest('.szn-pe a');
      if (l) ga('rodape', { destino: l.getAttribute('href') });
      if (!a) return;
      ga('faixa', { destino: a.getAttribute('data-f') });
      if (a.getAttribute('data-f') !== 'site_completo') return;
      e.preventDefault(); guarda('szn_completo', 365); obs.disconnect();
      html.classList.remove('szn-on'); el.remove(); w.scrollTo(0, 0); w.dispatchEvent(new Event('resize'));
    });

    /* o rodapé fica fechado; ao abrir, rola até ele porque o conteúdo nasce abaixo da tela */
    const pe = $('.szn-pe');
    pe.addEventListener('toggle', () => { if (!pe.open) return; ga('informacoes'); pe.scrollIntoView({ block: 'nearest', behavior: w.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });

    ajusta(); if (d.fonts && d.fonts.load) d.fonts.load("400 50px 'Bebas Neue'").then(ajusta, ajusta); setTimeout(ajusta, 1500); w.addEventListener('resize', ajusta);
    ga('vista'); return true;
  }
  const inicia = () => { try { monta(); } catch (e) { html.classList.remove('szn-on'); if (w.console) w.console.warn('szn', e); } tira(); };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
