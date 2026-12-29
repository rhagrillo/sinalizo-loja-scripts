/* Perguntas frequentes acima do rodapé, só na 1ª página da categoria configurada.
   Para incluir outra categoria: novo item em FAQ (perguntas próprias, sem repetir) e o caminho no carregador do GTM. */
(function () {
  const d = document;
  const FAQ = {
    '/placas-para-condominios': {
      titulo: 'Dúvidas de quem compra para condomínio',
      itens: [
        ['Quais placas são obrigatórias em condomínio?', 'Depende das leis do seu estado e do seu município. Confirme com a administradora ou com o jurídico do condomínio.'],
        ['Qual material usar em cada área?', 'Em halls, elevadores e salões, o PSAI atende bem. Em piscina descoberta, portaria externa e garagem aberta, prefira ACM.'],
        ['Dá para colocar as regras do nosso regulamento?', 'Sim. As placas personalizáveis recebem o texto do condomínio, e você aprova a arte antes da produção.'],
        ['Que tamanho escolher?', 'Depende da distância de leitura. Para ler de perto, como dentro do elevador, 18x23 cm costuma bastar. Na garagem ou na piscina, onde a pessoa lê de longe, prefira 36x46 ou 40x60 cm.'],
        ['O condomínio pode comprar com CNPJ e pagar por boleto?', 'Sim, mediante aprovação do cadastro. Fale com a gente pelo WhatsApp. Todos os pedidos do site vão com nota fiscal.']
      ]
    }
  };
  const monta = () => {
    const faq = FAQ[location.pathname.replace(/\/+$/, '')];
    const rodape = d.querySelector('footer');
    if (!faq || !rodape || d.querySelector('.sz-faq')) return;
    const el = (tag, classe, texto) => { const e = d.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; };
    const css = d.createElement('style'); css.setAttribute('data-sz', 'faq-categoria'); css.textContent = '__CSS__'; d.head.appendChild(css);
    const sec = el('section', 'sz-faq'), caixa = el('div', 'sz-faq-c'), tit = el('h2', 'sz-faq-t', faq.titulo);
    tit.id = 'sz-faq-t'; sec.setAttribute('aria-labelledby', 'sz-faq-t'); caixa.appendChild(tit);
    faq.itens.forEach(i => {
      const q = el('details', 'sz-faq-i'); q.appendChild(el('summary', '', i[0])); q.appendChild(el('p', '', i[1]));
      q.addEventListener('toggle', () => { if (q.open) try { if (window.gtag) window.gtag('event', 'faq_categoria_abre', { pergunta: i[0] }); } catch (e) {} });
      caixa.appendChild(q);
    });
    const todas = el('a', 'sz-faq-l', 'Ver todas as dúvidas frequentes'); todas.href = '/duvidas-frequentes/';
    caixa.appendChild(todas); sec.appendChild(caixa); rodape.parentNode.insertBefore(sec, rodape);
  };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', monta); else monta();
})();
