# Busca sem resultado

Age só em `/search/` quando o tema mostra "Escreva de outro jeito e tente de novo" (esconde esse texto
e o banner `.lumen-busca` da tag "Lumen - personalizações da loja").

1. **Correção de digitação** — compara cada palavra com `vocabulario.txt` (palavras dos endereços de
   produto/categoria, por frequência; 1 letra de diferença até 9 letras, 2 acima; plural e acentos).
   Só corrige se todas as palavras tiverem correspondência. Mostra os 6 primeiros produtos do termo corrigido.
2. **Sob medida** — sem correção, mostra a prévia da placa "Tarja e Conteúdo" (mesmo desenho da prévia do anúncio:
   18x23, borda e tarja vermelhas, Bebas Neue) com o texto buscado, o preço lido do anúncio e o link para
   `/produtos/tarja-e-conteudo/?tarja=...&texto=...` (ainda não lido pela página do produto; também grava `sessionStorage.szb_texto`).
3. Sempre: nova busca, temas, mais vendidas em condomínios, vantagens e WhatsApp.

Eventos no `dataLayer`: `busca_sem_resultado` {busca_termo, busca_corrigido, busca_tipo} e
`busca_vazia_clique` {busca_termo, busca_destino}.

Testes de correção (17/12/2026): garajem→garagem, picina→piscina, estacionamneto→estacionamento,
proibdo estacionr→proibido estacionar, lixera→lixeira, extintr→extintor; achados e perdidos, banner,
desfibrilador → sob medida.

## Placa em 4 cores (22/12/2026)

- Roda também na busca **com** resultados (o carregador precisa baixar o arquivo em toda `/search/`). Se nenhum produto da página tem
  todas as palavras importantes, mostra a frase em 4 placas acima da lista ("Placas prontas parecidas" vem depois).
- Não aparece com 1 palavra só, da 2ª página em diante, acima de 60 letras ou quando há placa pronta com o texto.
- Clique: `/produtos/tarja-e-conteudo/?tarja=&texto=&fundo=&borda=&ctarja=&ttexto=&fonte=&origem=busca&classico=1` (`classico=1` pula o estúdio no celular).
- A loja tira "de", "as", "do"... antes de buscar; a frase original vem de `sessionStorage.szo_q` (gravada pelo carregador) ou do referrer quando há `szo=1`.
- GA4: `busca_placa_cores` {tipo: parecidos|correcao} e `clique_placa_cores` {destino: cor}.
