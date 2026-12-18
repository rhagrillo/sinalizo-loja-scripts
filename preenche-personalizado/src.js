/* Sinalizo - preenche o anúncio "Placa com Tarja e Conteúdo" com ?tarja=...&texto=... (vindo da busca sem resultado).
   Escreve nos campos da prévia ao vivo (#szp-txt, #szp-tarja) e, no celular, nos do estúdio (#szs-txt, #szs-tarja),
   disparando 'input' para a prévia redesenhar e salvar. Cada campo é preenchido uma única vez. */
(function () {
  'use strict';
  if (window.__szPre) return;
  window.__szPre = 1;
  const p = new URLSearchParams(location.search);
  const texto = (p.get('texto') || '').trim().slice(0, 300), tarja = (p.get('tarja') || '').trim().slice(0, 30);
  if (!texto && !tarja) return;
  const set = (el, v) => { if (!el || !v) return; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  let szp = false, szs = false, n = 0;
  const t = setInterval(() => {
    n++;
    const a = document.getElementById('szp-txt');
    if (a && !szp) { set(a, texto); set(document.getElementById('szp-tarja'), tarja); szp = true; }
    const c = document.getElementById('szs-txt');
    if (c && !szs) { set(c, texto); set(document.getElementById('szs-tarja'), tarja); szs = true; }
    if ((szp && (szs || window.innerWidth >= 768 || n > 40)) || n > 60) clearInterval(t);
  }, 250);
  try { if (typeof window.gtag === 'function') window.gtag('event', 'personalizado_preenchido', { origem: 'busca_sem_resultado' }); } catch (e) {}
})();
