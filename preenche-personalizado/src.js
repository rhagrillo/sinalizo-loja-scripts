/* Sinalizo - preenche o anúncio "Placa com Tarja e Conteúdo" (ou o de Texto Livre) com ?tarja=...&texto=... (vindo da busca ou da home nova)
   e as cores com &fundo= &borda= &ctarja= &ttexto= &fonte= (nomes da prévia: branco, vermelho, preto, azul...).
   Escreve nos campos da prévia ao vivo (#szp-txt, #szp-tarja) e, no celular, nos do estúdio (#szs-txt, #szs-tarja),
   disparando 'input' para a prévia redesenhar e salvar. Cada campo é preenchido uma única vez. */
(function () {
  'use strict';
  if (window.__szPre) return;
  window.__szPre = 1;
  const p = new URLSearchParams(location.search);
  const texto = (p.get('texto') || '').trim().slice(0, 300), tarja = (p.get('tarja') || '').trim().slice(0, 30);
  if (!texto && !tarja) return;
  const DA_HOME = p.get('origem') === 'home';
  /* cores vindas da busca: clica na opção da prévia, sem deixar o foco rolar a página */
  const CORES = { fundo: p.get('fundo'), borda: p.get('borda'), tarja: p.get('ctarja'), ttexto: p.get('ttexto'), fonte: p.get('fonte') };
  const pinta = () => Object.keys(CORES).forEach(k => {
    const v = CORES[k]; if (!v || !/^[a-z]+$/.test(v)) return;
    const c = document.querySelector('.szp .z-cp[data-p="' + k + '"]'), li = c && c.querySelector('li[data-v="' + v + '"]'), b = c && c.querySelector('.z-cbtn');
    if (!li || !b) return;
    b.focus = () => {}; try { li.click(); } finally { delete b.focus; }
  });
  const set = (el, v) => { if (!el || !v) return; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  let szp = false, szs = false, n = 0;
  const t = setInterval(() => {
    n++;
    const a = document.getElementById('szp-txt');
    if (a && !szp) { set(a, texto); set(document.getElementById('szp-tarja'), tarja); pinta(); szp = true; }
    const c = document.getElementById('szs-txt');
    if (c && !szs) { set(c, texto); set(document.getElementById('szs-tarja'), tarja); szs = true;
      /* da home nova o texto já vem pronto: pula a abertura e a etapa do texto, e abre em Cores ("voltar" mostra o texto) */
      if (DA_HOME && c.value.trim()) ['#szs [data-a="comecar"]', '#szs-go'].forEach(q => { const b = document.querySelector(q); if (b) b.click(); }); }
    if ((szp && (szs || window.innerWidth >= 768 || /[?&]classico=1/.test(location.search) || n > 40)) || n > 60) clearInterval(t);
  }, 250);
  try { if (typeof window.gtag === 'function') window.gtag('event', 'personalizado_preenchido', { origem: DA_HOME ? 'home_nova' : p.get('origem') === 'busca' ? 'busca_placa_cores' : 'busca_sem_resultado', cor: p.get('ctarja') || '' }); } catch (e) {}
})();
