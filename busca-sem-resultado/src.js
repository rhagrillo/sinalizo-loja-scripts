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
  const TARJA_CONTEUDO = '/produtos/tarja-e-conteudo/'; /* anúncio "Placa com Tarja e Conteúdo" */
  const BEST = '/placas-para-condominios/?sort_by=best-selling';

  const norm = s => (s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s).toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* dataLayer + GA4 (mesmo padrão das outras tags: gtag('event', ...) da ponte gtagTN) */
  const GA = { busca_sem_resultado: 'busca_sem_resultado', busca_vazia_clique: 'clique_busca_vazia' };
  const dl = o => { try { (window.dataLayer = window.dataLayer || []).push(o); } catch (e) {}
    try { if (typeof window.gtag === 'function') window.gtag('event', GA[o.event] || o.event, { termo_buscado: o.busca_termo || '', termo_corrigido: o.busca_corrigido || '', tipo: o.busca_tipo || '', destino: o.busca_destino || '' }); } catch (e) {} };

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

  /* ---------- prévia da placa: mesmo desenho da prévia do anúncio Tarja e Conteúdo (18x23 cm) ---------- */
  const PF = "'Bebas Neue', Oswald, Arial Narrow, sans-serif", CAP = 0.699;
  const cv = document.createElement('canvas').getContext('2d');
  const tw = (t, sz) => { cv.font = `400 ${sz}px ${PF}`; return cv.measureText(t).width; };
  function fit(raw, bw, bh, max) {
    const paras = (raw || '').toLocaleUpperCase('pt-BR').split('\n').map(x => x.trim()).filter(Boolean);
    if (!paras.length) return { size: max, lines: [] };
    const wrap = sz => { const out = []; let over = false;
      paras.forEach(p => { let line = ''; p.split(/\s+/).forEach(w => { const t = line ? line + ' ' + w : w; if (tw(t, sz) <= bw || !line) line = t; else { out.push(line); line = w; } if (tw(line, sz) > bw) over = true; }); out.push(line); });
      return { out, over }; };
    let lo = 2, hi = max, best = { size: 2, lines: wrap(2).out };
    for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2, r = wrap(mid); if (!r.over && r.out.length * mid * 1.08 <= bh) { best = { size: mid, lines: r.out }; lo = mid; } else hi = mid; }
    return best;
  }
  const block = (f, cx, cy, fill) => { const lh = f.size * 1.08, t0 = cy - (f.lines.length * lh) / 2 + lh / 2;
    return f.lines.map((l, i) => `<text x="${cx}" y="${(t0 + i * lh + f.size * CAP / 2).toFixed(2)}" text-anchor="middle" font-family="${PF}" font-size="${f.size.toFixed(2)}" fill="${fill}">${esc(l)}</text>`).join(''); };
  function drawPlate(svg, text, tarja) {
    const W = 230, H = 180, RED = '#d6262c';
    let s = `<rect width="${W}" height="${H}" rx="5.4" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width=".72"/>`
      + `<rect x="11.635" y="11.635" width="206.73" height="156.73" rx="6.8" fill="none" stroke="${RED}" stroke-width="3.27"/>`
      + `<text x="211.9" y="173.75" text-anchor="end" font-family="${PF}" font-size="4.26" fill="#111">SINALIZO.COM</text>`;
    const L = 19.57, R = W - L, bh = 43.19;
    s += `<rect x="${L}" y="${L}" width="${R - L}" height="${bh}" rx="5.04" fill="${RED}"/>`;
    s += block(fit(tarja || 'ATENÇÃO', (R - L) * .9, bh * .78, bh * .8), W / 2, L + bh / 2, '#fff');
    const top = L + bh + 4.41, bot = H - L, bw = R - L - 8.82;
    s += block(fit(text || 'SEU TEXTO AQUI', bw, bot - top, H * .3), W / 2, (top + bot) / 2, '#111');
    svg.innerHTML = s;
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
        <section class="szb-sm"><div class="szb-vw"><span class="szb-tag">PERSONALIZÁVEL - SINALIZO.COM</span><svg viewBox="0 0 230 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prévia da placa"></svg></div>
          <div class="szb-tx"><h2 class="szb-h2">Placa com Tarja e Conteúdo</h2>
            <p class="szb-preco" hidden></p>
            <label>Tarja<input class="szb-in" id="szb-tarja" maxlength="30" value="ATENÇÃO" autocomplete="off"></label>
            <label>Conteúdo<textarea class="szb-in" id="szb-txt" rows="2" maxlength="120">${esc(q.toLocaleUpperCase('pt-BR'))}</textarea></label>
            <div class="szb-aviso"><b>Arte para aprovação em até 2 dias úteis</b>Esta é uma prévia ilustrativa. Nossa equipe revisa o layout com o seu texto e envia para você conferir. A produção só começa depois do seu OK.</div>
            <a class="szb-cta" data-szb="sob_medida" href="${TARJA_CONTEUDO}">Personalizar esta placa</a>
            <a class="szb-cta2" data-szb="personalizaveis" href="/placas-personalizadas/">Ver todos os modelos personalizáveis</a></div></section>`;
        const svg = res.querySelector('svg'), inT = res.querySelector('#szb-tarja'), inX = res.querySelector('#szb-txt'), cta = res.querySelector('.szb-cta');
        const upd = () => { const t = inX.value.trim(), b = inT.value.trim() || 'ATENÇÃO'; drawPlate(svg, t, b);
          cta.href = TARJA_CONTEUDO + '?tarja=' + encodeURIComponent(b.toLocaleUpperCase('pt-BR')) + '&texto=' + encodeURIComponent(t.toLocaleUpperCase('pt-BR'));
          try { sessionStorage.setItem('szb_texto', JSON.stringify({ texto: t.toLocaleUpperCase('pt-BR'), tarja: b.toLocaleUpperCase('pt-BR') })); } catch (e) {} };
        inX.addEventListener('input', upd); inT.addEventListener('input', upd);
        upd(); if (document.fonts && document.fonts.load) document.fonts.load("400 20px 'Bebas Neue'").then(upd, upd);
        setTimeout(upd, 1500);
        getHTML(TARJA_CONTEUDO).then(html => { const d = new DOMParser().parseFromString(html, 'text/html'), pe = d.querySelector('.js-price-display');
          const pr = pe && pe.textContent.trim(), v = pr && parseFloat(pr.replace(/[^\d,]/g, '').replace(',', '.')); if (!v) return;
          const el = res.querySelector('.szb-preco'); el.innerHTML = `A partir de <b>${esc(pr)}</b> · <span>R$${(Math.round(Math.round(v * 100) * PIX) / 100).toFixed(2).replace('.', ',')} no Pix</span> (18x23 cm)`; el.hidden = false; }).catch(() => {});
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
