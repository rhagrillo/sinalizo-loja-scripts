/* Sinalizo - busca sem resultado (carregado pelo GTM via jsDelivr; o CSS vai junto, injetado em <style id="szb-css">)
   Age só em /search/ quando o tema mostra "Escreva de outro jeito e tente de novo".
   1) tenta corrigir a digitação com o vocabulário do catálogo (VOC) e mostra os produtos do termo corrigido;
   2) se não der, mostra a prévia "a gente faz sob medida" com o texto buscado (link para Texto Livre ?texto=);
   3) sempre: nova busca, temas, mais vendidas em condomínios, vantagens e WhatsApp.
   Eventos no dataLayer: busca_sem_resultado {busca_termo, busca_corrigido, busca_tipo}
                         busca_vazia_clique {busca_termo, busca_destino}
   Vocabulário: palavras dos endereços de produto/categoria (sitemap 17/12/2026) com 2+ ocorrências, por frequência. */
(function () {
  'use strict';
  if (window.__szBusca) return;
  window.__szBusca = 1;
  if (!/^\/search\/?/.test(location.pathname)) return;

  const VOC = '__VOC__'.split(' ');
  const CSS = '__CSS__';
  const STOP = {}; 'placa placas de da do das dos e em no na nos nas para com por ao aos a o as os um uma sinalizacao sinalizacoes adesivo'.split(' ').forEach(w => { STOP[w] = 1; });
  const WA = '5511916846036';
  const PIX = 0.95; /* 5% de desconto no Pix (igual ao tema) */
  const TEXTO_LIVRE = '/produtos/placa-sinalizacao-personalizavel-texto-livre/';
  const BEST = '/placas-para-condominios/?sort_by=best-selling';

  const norm = s => (s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s).toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dl = o => { try { (window.dataLayer = window.dataLayer || []).push(o); } catch (e) {} };

  /* ---------- correção ---------- */
  const RANK = {}; VOC.forEach((w, i) => { if (!(w in RANK)) RANK[w] = i; });
  function dist(a, b, max) {
    const n = a.length, m = b.length; if (Math.abs(n - m) > max) return max + 1;
    let pp = null, p = [], c; for (let j = 0; j <= m; j++) p[j] = j;
    for (let i = 1; i <= n; i++) {
      c = [i]; let best = i;
      for (let j = 1; j <= m; j++) {
        let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1);
        c[j] = v; if (v < best) best = v;
      }
      if (best > max) return max + 1;
      pp = p; p = c;
    }
    return p[m];
  }
  const known = w => w in RANK ? w : (w.length > 4 && /s$/.test(w) ? (w.slice(0, -1) in RANK ? w.slice(0, -1) : w.slice(0, -2) in RANK ? w.slice(0, -2) : null) : null);
  function fixWord(w) {
    const k = known(w); if (k) return k;
    const max = w.length <= 3 ? 0 : w.length <= 9 ? 1 : 2; if (!max) return null;
    let best = null, bd = max + 1, br = 1e9;
    for (let k = 0; k < VOC.length; k++) { const v = VOC[k];
      if (v.length < 4 || Math.abs(v.length - w.length) > max) continue;
      const d = dist(w, v, max);
      if (d < bd || (d === bd && RANK[v] < br)) { best = v; bd = d; br = RANK[v]; }
    }
    return bd <= max ? best : null;
  }
  function correct(q) {
    const toks = norm(q).split(/[^a-z0-9]+/).filter(t => t && !STOP[t]);
    if (!toks.length) return null;
    const out = [];
    for (let k = 0; k < toks.length; k++) { const t = toks[k]; if (/\d/.test(t)) { out.push(t); continue; } const f = fixWord(t); if (!f) return null; out.push(f); }
    const r = out.join(' ');
    return r && r !== q.toLowerCase().replace(/\s+/g, ' ').trim() ? r : null;
  }

  /* ---------- produtos (lidos do HTML do próprio tema) ---------- */
  function parseCards(html, n) {
    const d = new DOMParser().parseFromString(html, 'text/html');
    if (/Escreva de outro jeito/i.test(d.body ? d.body.textContent : '')) return [];
    return Array.prototype.slice.call(d.querySelectorAll('.js-item-product'), 0, n).map(p => {
      const a = p.querySelector('a[href*="/produtos/"]'); const im = p.querySelector('img');
      let src = ''; if (im) { const set = im.getAttribute('data-srcset') || im.getAttribute('srcset') || ''; const urls = set.split(',').map(s => s.trim().split(' ')[0]).filter(Boolean);
        src = urls.find(u => /-320-0\./.test(u)) || urls.find(u => /-480-0\./.test(u)) || urls[0] || im.getAttribute('data-src') || im.getAttribute('src') || ''; }
      const nm = p.querySelector('.js-item-name, .item-name'); const pr = p.querySelector('.js-price-display');
      const pix = (p.textContent.replace(/\s+/g, ' ').match(/(R\$\s?[\d.,]+)\s*(?:no\s*)?Pix/i) || [])[1];
      const price = pr ? pr.textContent.trim() : '';
      let px = pix || '';
      if (!px && price) { const v = parseFloat(price.replace(/[^\d,]/g, '').replace(',', '.')); if (v) px = 'R$' + (Math.round(Math.round(v * 100) * PIX) / 100).toFixed(2).replace('.', ','); }
      return { url: a ? a.getAttribute('href').split('?')[0] : '', name: nm ? nm.textContent.trim() : '', img: src, price, pix: px };
    }).filter(c => c.url && c.name);
  }
  const card = (c, tag) => `<a class="szb-pc" href="${esc(c.url)}" data-szb="${tag}">
    <span class="szb-im">${c.img ? `<img loading="lazy" src="${esc(c.img)}" alt="${esc(c.name)}">` : ''}</span>
    <span class="szb-bd"><span class="szb-nm">${esc(c.name)}</span>${c.price ? `<span class="szb-pr">${esc(c.price)}</span>` : ''}${c.pix ? `<span class="szb-px">${esc(c.pix.replace(/R\$\s?/, 'R$ '))} no Pix</span>` : ''}<span class="szb-bt">COMPRAR</span></span></a>`;
  const getHTML = url => fetch(url, { credentials: 'same-origin' }).then(r => r.text());

  /* ---------- prévia da placa ---------- */
  function wrapTxt(t, max) { const L = []; let c = ''; t.split(/\s+/).filter(Boolean).forEach(x => { if ((c + ' ' + x).trim().length > max && c) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); }); if (c) L.push(c); return L; }
  function drawPlate(svg, text, band) {
    const W = 460, H = 300, top = band ? 78 : 20, bot = H - 20;
    const lines = wrapTxt((text || 'SEU TEXTO AQUI').toLocaleUpperCase('pt-BR'), 14).slice(0, 4);
    const F = "'Bebas Neue',Oswald,'Arial Narrow',Impact,sans-serif";
    let size = Math.min(band ? 84 : 96, (bot - top) / (lines.length * 1.02));
    const place = s => { const y0 = (top + bot) / 2 - (lines.length - 1) * s * 1.02 / 2; return lines.map((l, i) => `<text x="${W / 2}" y="${(y0 + i * s * 1.02 + s * .36).toFixed(1)}" text-anchor="middle" font-family="${F}" font-size="${s.toFixed(1)}" fill="#111">${esc(l)}</text>`).join(''); };
    let s = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="14" fill="#fff" stroke="#111" stroke-width="6"/>`;
    if (band) s += `<path d="M14 14h${W - 28}v52H14z" fill="#ffc21a"/><text x="${W / 2}" y="54" text-anchor="middle" font-family="${F}" font-size="42" letter-spacing="2" fill="#111">${esc(band)}</text>`;
    svg.innerHTML = s + place(size);
    let mw = 0; Array.prototype.slice.call(svg.querySelectorAll('text'), band ? 1 : 0).forEach(e => { try { mw = Math.max(mw, e.getComputedTextLength()); } catch (er) {} });
    if (mw > W - 56) { size *= (W - 56) / mw; svg.innerHTML = s + place(size); }
  }

  /* ---------- montagem ---------- */
  const ICO = {
    cond: '<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2"/>',
    est: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
    pers: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
    ace: '<path d="M6 21V4h12v17"/><path d="M3 21h18M14 12h.01"/>',
    ani: '<circle cx="7" cy="9" r="1.8"/><circle cx="17" cy="9" r="1.8"/><circle cx="10" cy="5.5" r="1.8"/><circle cx="14" cy="5.5" r="1.8"/><path d="M12 12c-3 0-5 3.5-5 5.5S9 20 12 19s5 1.5 5-1.5S15 12 12 12z"/>',
    lixo: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    cam: '<path d="M3 8l13-3 2 6-13 3z"/><path d="M7 13l-1 4H3M18 8l3-1"/>',
    ban: '<circle cx="7" cy="4.5" r="1.6"/><circle cx="17" cy="4.5" r="1.6"/><path d="M5 9h4v6H8v6H6v-6H5zM17 8l3 8h-6zM16 16v5M18 16v5M12 3v18"/>',
    avi: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    tra: '<circle cx="12" cy="10" r="7"/><path d="M12 17v5M8 10h8"/>'
  };
  const TEMAS = [['cond', 'Condomínios', '/placas-para-condominios/'], ['est', 'Estacionamento', '/estacionamento/'], ['pers', 'Personalizadas', '/placas-personalizadas/'], ['ace', 'Acesso e portão', '/acesso/'], ['ani', 'Animais', '/animais/'], ['lixo', 'Lixo e reciclagem', '/lixo/'], ['cam', 'Câmeras e segurança', '/seguranca-e-monitoramento/'], ['ban', 'Banheiro', '/banheiro/'], ['avi', 'Avisos e cuidado', '/avisos-diversos/'], ['tra', 'Trânsito', '/transito/']];
  const CHIPS = [['Garagem', 'garagem'], ['Piscina', 'piscina'], ['Proibido estacionar', 'proibido estacionar'], ['Cão bravo', 'cuidado cao bravo'], ['Elevador', 'elevador'], ['Lixo', 'lixo']];
  const LUPA = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';

  function run() {
    const h5 = Array.prototype.find.call(document.querySelectorAll('h5'), e => /Escreva de outro jeito/i.test(e.textContent));
    if (!h5 || document.querySelector('.szb')) return;
    const q = (new URLSearchParams(location.search).get('q') || '').trim().slice(0, 80);
    document.documentElement.classList.add('szb-on');
    if (!document.getElementById('szb-css')) { const st = document.createElement('style'); st.id = 'szb-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!document.querySelector('link[href*="Bebas+Neue"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap'; document.head.appendChild(l); }

    const root = document.createElement('div'); root.className = 'szb';
    const fix = q ? correct(q) : null;
    const qh = esc(q);
    root.innerHTML = `
      <div class="szb-top" id="szb-top">${q ? `<h1 class="szb-h1">Não encontramos nada para <span class="szb-q">${qh}</span></h1>` : '<h1 class="szb-h1">Digite o que você procura</h1>'}
        ${fix ? '<p class="szb-sub">Procurando o termo mais parecido…</p>' : ''}</div>
      <div id="szb-res"></div>
      <section class="szb-sec szb-nb"><h2 class="szb-h2s">Tente outra busca</h2>
        <form class="szb-f" action="/search/" method="get"><input name="q" value="${qh}" aria-label="Buscar placas" autocomplete="off"><button type="submit" data-szb="nova_busca">${LUPA}<span>Buscar</span></button></form>
        <div class="szb-chips"><span>Buscas comuns:</span>${CHIPS.map(c => `<a href="/search/?q=${encodeURIComponent(c[1])}" data-szb="chip">${c[0]}</a>`).join('')}</div></section>
      <section class="szb-sec"><h2 class="szb-h2">Procure por tema</h2><p class="szb-sub">As placas mais usadas em condomínios e empresas</p>
        <div class="szb-temas">${TEMAS.map(t => `<a class="szb-tm" href="${t[2]}" data-szb="tema"><span class="szb-ic"><svg viewBox="0 0 24 24">${ICO[t[0]]}</svg></span>${t[1]}</a>`).join('')}</div></section>
      <section class="szb-sec" id="szb-best" hidden><div class="szb-rowh"><div><h2 class="szb-h2">Mais vendidas em condomínios</h2><p class="szb-sub">Escolhidas por síndicos todo mês</p></div><a class="szb-lk" href="${BEST}" data-szb="mais_vendidas_todas">Ver todas →</a></div><div class="szb-scroll"></div></section>
      <section class="szb-sec szb-vt"><div><b>Até 20% off</b>comprando em quantidade, sem cupom</div><div><b>5% off no Pix</b>desconto aplicado na hora</div><div><b>Frete grátis</b>a partir de R$ 99</div></section>
      <section class="szb-sec"><div class="szb-wa"><span class="szb-wai"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3z"/></svg></span>
        <div><h2 class="szb-h2">Não achou o que precisa?</h2><p>Conta pra gente no WhatsApp. A gente acha ou faz sob medida.</p></div>
        <a class="szb-wab" target="_blank" rel="noopener" data-szb="whatsapp" href="https://wa.me/${WA}?text=${encodeURIComponent(q ? 'Olá! Procurei "' + q + '" no site e não encontrei.' : 'Olá! Não encontrei o que procurava no site.')}">Falar no WhatsApp</a></div></section>`;

    const box = h5.parentNode; h5.style.display = 'none'; box.appendChild(root);
    const res = root.querySelector('#szb-res'), top = root.querySelector('#szb-top');

    root.addEventListener('click', e => { const a = e.target.closest('[data-szb]'); if (a) dl({ event: 'busca_vazia_clique', busca_termo: q, busca_destino: a.getAttribute('data-szb') }); });

    const sobMedida = () => {
      const show = q && /[a-zà-ú]{3}/i.test(q);
      if (show) {
        res.innerHTML = `<p class="szb-sub szb-lead">Ainda não temos essa placa pronta, mas a gente faz do seu jeito. Veja como ficaria:</p>
        <section class="szb-sm"><div class="szb-vw"><span class="szb-tag">PRÉVIA</span><svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg"></svg></div>
          <div class="szb-tx"><h2 class="szb-h2">Placa personalizada com o seu texto</h2>
            <label>Texto da placa<input class="szb-in" maxlength="60" value="${esc(q.toLocaleUpperCase('pt-BR'))}"></label>
            <div><span class="szb-lb">Faixa no topo</span><div class="szb-bands"><button type="button" data-b="">Sem faixa</button><button type="button" data-b="ATENÇÃO" class="on">Atenção</button><button type="button" data-b="AVISO">Aviso</button><button type="button" data-b="INFORMAÇÃO">Informação</button></div></div>
            <ol class="szb-passos"><li><b>1</b>Você escreve o texto e escolhe medida e material</li><li><b>2</b>Nossa equipe monta a arte</li><li><b>3</b>Você aprova antes de produzir</li></ol>
            <a class="szb-cta" data-szb="sob_medida" href="${TEXTO_LIVRE}">Personalizar esta placa</a>
            <a class="szb-cta2" data-szb="personalizaveis" href="/placas-personalizadas/">Ver todos os modelos personalizáveis</a></div></section>`;
        const svg = res.querySelector('svg'), inp = res.querySelector('.szb-in'), cta = res.querySelector('.szb-cta'); let band = 'ATENÇÃO';
        const upd = () => { const t = inp.value.trim(); drawPlate(svg, t, band); cta.href = TEXTO_LIVRE + '?texto=' + encodeURIComponent(t.toLocaleUpperCase('pt-BR')) + (band ? '&tarja=' + encodeURIComponent(band) : '');
          try { sessionStorage.setItem('szb_texto', JSON.stringify({ texto: t.toLocaleUpperCase('pt-BR'), tarja: band })); } catch (e) {} };
        inp.addEventListener('input', upd);
        res.querySelector('.szb-bands').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; band = b.getAttribute('data-b'); Array.prototype.forEach.call(b.parentNode.children, x => x.classList.toggle('on', x === b)); upd(); });
        upd(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(upd);
        setTimeout(upd, 1200);
      }
      dl({ event: 'busca_sem_resultado', busca_termo: q, busca_corrigido: '', busca_tipo: show ? 'sob_medida' : 'vazia' });
    };

    if (fix) {
      getHTML('/search/?q=' + encodeURIComponent(fix)).then(html => {
        const cs = parseCards(html, 6);
        if (!cs.length) { top.querySelector('.szb-sub') && top.querySelector('.szb-sub').remove(); sobMedida(); return; }
        const fh = esc(fix);
        top.innerHTML = `<div class="szb-corr"><span class="szb-ci">${LUPA}</span><div><p class="szb-ct">Mostrando resultados para <a href="/search/?q=${encodeURIComponent(fix)}" data-szb="corrigido_titulo">${fh}</a></p><p>Não encontramos nada para <span class="szb-q">${qh}</span>, então buscamos o termo mais parecido.</p></div></div>`;
        res.innerHTML = `<section class="szb-sec"><div class="szb-grid">${cs.map(c => card(c, 'produto_corrigido')).join('')}</div>
          <div class="szb-mais"><a href="/search/?q=${encodeURIComponent(fix)}" data-szb="corrigido_todos">Ver todos os resultados para "${fh}"</a></div></section>`;
        dl({ event: 'busca_sem_resultado', busca_termo: q, busca_corrigido: fix, busca_tipo: 'correcao' });
      }).catch(() => sobMedida());
    } else sobMedida();

    getHTML(BEST).then(html => { const cs = parseCards(html, 8); if (!cs.length) return; const s = root.querySelector('#szb-best'); s.querySelector('.szb-scroll').innerHTML = cs.map(c => card(c, 'mais_vendida')).join(''); s.hidden = false; }).catch(() => {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
