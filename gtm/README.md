# gtm/ — tags migradas do Google Tag Manager

Cada arquivo é uma tag que antes ficava inteira no GTM (contêiner `GTM-PZN7K35Q`). Na tag do GTM ficou só um
carregador de uma linha (mesmo nome e mesmos acionadores/exceções de antes), que busca o arquivo daqui pelo jsDelivr
com commit fixo e `integrity`. Os carregadores usam `async=false`, então os arquivos rodam na ordem das tags.

- Gerados por `tools/gtm-migrate.py` a partir de `_backup-gtm-v107.json` (cópia das 28 tags como estavam na versão 107).
- `<style>` vira injeção de CSS (`style[data-sz=...]`); `<script>` roda no escopo global, como no GTM.
- Proteção: `DOMContentLoaded`/`load` registrados depois que a página carregou rodam na hora.
- `manifest.json`: tamanho e integrity de cada arquivo.
- Daqui pra frente, edite o `.js` daqui (não o GTM), gere o novo integrity e troque commit + integrity no carregador.

| Arquivo | Tag do GTM |
|---|---|
| previa-ao-vivo.js | Produto - previa ao vivo das placas personalizaveis |
| estudio-modelo-b.js | Produto - estudio modelo B (celular) — o 1º script (cortina) continua no GTM |
| busca-sugestoes-tema.js | Busca - sugestoes por tema (lateral e celular) |
| painel-temas-lateral.js | Painel de temas na lateral (categorias) |
| regras-condominio.js | Produto - regras de condominio (Piscina) |
| campo-conteudo.js | Produto - campo CONTEUDO das placas personalizaveis |
| frete-opcoes-produto.js | Produto - opcoes de frete clicaveis + pre-selecao no carrinho |
| guia-medidas.js | Produto - guia de medidas automatico (desktop e celular) |
| pagina-404.js | Pagina 404 - busca, categorias e sugestoes + GA4 |

## Guardas de rota (GTM versão "Carregadores so nas paginas certas", 18/12/2026)

Cada carregador no GTM só insere o script nas páginas onde ele é usado:

| Arquivo | Carrega em |
|---|---|
| estudio-modelo-b.js | só /produtos/placa-sinalizacao-personalizavel-texto-livre/ e /produtos/tarja-e-conteudo/ |
| previa-ao-vivo.js, campo-conteudo.js, regras-condominio.js | só /produtos/... |
| busca-sugestoes-tema.js | só /search |
| painel-temas-lateral.js | fora de /produtos/ e /search/ |
| pagina-404.js | fora de /search (404 não dá para saber pela URL) |
| frete-opcoes-produto.js | todas (também pré-seleciona no carrinho) |

O véu branco do estúdio (script inline no GTM) tem segurança de 10 s (era 6 s); some antes, assim que o estúdio monta.
Ao trocar o commit de um arquivo, edite só a URL e o integrity no carregador e mantenha o `if(...)return;` do início.

## Relevância da busca (18/12/2026, commit 1bd8e93 do busca-sugestoes-tema.js)

- **Palavras genéricas fora:** "placa", "de", "sinalização", "adesivo" etc. batem com o catálogo inteiro. A tag "GitHub - carregador de scripts" tira essas palavras quando o formulário de busca é enviado. Se alguém chega por um link com elas, o busca-sugestoes-tema.js redireciona uma vez para a busca limpa (`&szo=1` evita repetir). Assim "placa xyzqw" vira "xyzqw" e cai na página de "fazemos sob medida".
- **Resultados separados:** quando a busca tem 2 ou mais palavras, os produtos que têm todas as palavras importantes no nome vêm primeiro. Depois vêm "Também relacionados" (parte das palavras) e "Outros resultados" (nenhuma). Nada é escondido. Palavras fracas (aviso, cuidado, proibido, atenção...) não contam como relação. Evento GA4: `busca_reordenada`.
- **Pesquisas sugeridas:** usam só as palavras importantes e escolhem o tema pela palavra-chave mais longa (assim "portaria" não cai em "porta"). Palavras-chave curtas precisam ser a palavra inteira. Até 4 sugestões saem dos nomes dos próprios resultados (ex.: "elevador quebrado" → Elevador desligado, Elevador parado). Sem tema, o título vira "Buscas populares".

## Carregador de scripts

`carregador-scripts.html` é a cópia do que está na tag "GitHub - carregador de scripts" (GTM versão 116, 22/12/2026). Ao mudar a tag, atualize aqui também.

## Bloco único de entrega (frete-opcoes-produto.js, 25/12/2026)

- Celular e computador: CEP, frete grátis e opções (com a retirada) numa caixa só, com bolinha de seleção.
- **O CEP manda no estado:** ao calcular, corrige a faixa do topo, o seletor do cabeçalho e o carrinho (`sz_frete_uf`).
- **Frete grátis:** a loja conta o total já com o desconto por quantidade. A calculadora da página ignora o desconto; quando ela mostra "Grátis" antes da hora, o bloco mostra o preço que o carrinho cobra.
- Mudou quantidade, material ou medida: recalcula sozinho com o mesmo CEP.
- Este arquivo não sai mais de `tools/gtm-migrate.py` (rodar o migrador sobrescreve o bloco).
- Os mínimos por estado estão em `REGRAS`; mudou a regra, mudar aqui e nas tags de frete do GTM.

## Guia de medidas (guia-medidas.js, 26/12/2026)

- Computador: uma pessoa só, placas em fila e lista à direita (cerca de 310 px de altura; antes, 600). Celular: igual ao de antes.
- Pedestal e estaca: pessoa inteira. Placas na parede: pessoa cortada na altura das pernas, para as placas ficarem maiores.
- A tag do GTM mantém o acionador de DOM pronto nas páginas de produto. Para desfazer, republicar a versão 135 (código inteiro na tag).

## Pedestal e frete grátis (26/12/2026)

Regra da loja (confirmada pelo Rafael): um pedestal no carrinho tira o frete grátis do pedido inteiro. Quem cobra é a Nuvemshop;
os scripts só mostram o aviso certo. `carrinho-frete-cupom.js` troca o "Faltam R$..." pelo aviso do pedestal, e
`frete-opcoes-produto.js` avisa na página das outras placas quando já há pedestal no carrinho. Detecção: link do item com "pedestal".
