# faq-categoria

Bloco de perguntas frequentes acima do rodapé, na 1ª página de todas as categorias (não entra em `/page/2/` em diante).

- As respostas vêm fechadas e abrem com um toque.
- Perguntas ficam em `FAQ`, no `src.js`, com o caminho da categoria como chave. Subcategoria sem perguntas próprias usa as da categoria principal.
- Categoria principal nova: incluir em `FAQ` e na lista do carregador do GTM.
- Sem promoções, percentuais de desconto nem frete grátis no texto (29/12/2026): as ofertas estão em teste e mudam.
- Leis citadas (conferidas em 29/12/2026): Lei SP 9.502/1997 (elevador), Lei federal 9.294/1996 com a 12.546/2011 (fumo), reserva de vagas de 2% PCD e 5% idosos.
- Evento GA4: `faq_categoria_abre` (pergunta).
- Para desfazer: tirar a linha `faq-categoria` do carregador no GTM.
