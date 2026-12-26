# ajustes-celular

Ajustes de layout da loja. Cards, compra rápida e menus valem em qualquer largura; o resto só no celular (até 767 px). No carrinho e no checkout não faz nada.

| O que muda | Onde | Como desligar só isso |
|---|---|---|
| Trilha rola junto com a página | produto | apagar a regra 1 do `style.css` |
| WhatsApp vira botão abaixo do frete; o flutuante some | placa comum | bloco "WhatsApp" do `src.js` |
| Faixa de temas deslizável | categorias com temas | `seguro(temas)` |
| Texto da categoria vai para depois da paginação, visível | categorias com descrição | `seguro(descricao)` |
| Botões de desconto e resumo do pedido | placa comum | bloco "descontos" do `src.js` |
| Botões e seletores maiores, verde do Comprar mais escuro | todas | regra 6 |
| Opções legíveis, seleção sempre amarela | produto | regra 7 |
| Nome do card sem "Placa Sinalização" (o texto continua na página, só escondido) | vitrines e categorias, menos a busca | `seguro(cards)` |
| Nome, desconto e preço dos cards mais legíveis | vitrines e categorias | `leitura(c)` |
| Botões da mesma linha na mesma altura | vitrines e categorias | `alinhar()` |
| "Personalizar" leva à página do produto (a compra rápida não tem campo de texto) | cards com "personaliz" no nome | `personalizar(c)` e `cliquePers` |
| "Ver todas" em Placas Personalizadas | home | `seguro(verTodas)` |
| Banner de frete com cerca de metade da altura | home | regra 9 |
| Faixa amarela só depois que o banner sai da tela | home | `seguro(home)` |
| Compra rápida: preço no Pix verde e botão no mesmo verde | todas as larguras | `janela()` |
| Um só "Categorias" no menu lateral; painel do menu do computador não passa da borda | todas | `seguro(menus)` |
| Sem rolagem lateral no computador | todas, 768 px ou mais | `body{overflow-x:clip}` no bloco B |
| Lupa da busca centralizada (mede e corrige) | todas | `seguro(lupa)` |

- Os descontos são lidos da tabela "Compre mais, pague menos" da própria página: mudou lá, muda aqui.
- Os temas vêm do menu do computador, como no painel lateral.
- Placas personalizáveis e crachás ficam como estão, sem resumo nem troca do WhatsApp.
- Eventos GA4: `clique_tema_celular` (tema_nome) e `clique_desconto_quantidade` (quantidade).
- Para desfazer tudo: tirar a linha `ajustes-celular` do carregador no GTM, ou voltar à versão anterior do contêiner.
