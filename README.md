# sinalizo-loja-scripts

Scripts da loja **sinalizo.com** (Nuvemshop). Cada pasta é uma funcionalidade.
O Google Tag Manager (contêiner `GTM-PZN7K35Q`) guarda só um carregador pequeno (tag "GitHub - carregador de scripts") que busca
o arquivo pronto (`dist/*.min.js`) pelo jsDelivr, sempre numa **versão fixa** (commit) e com
**assinatura SRI** — se o arquivo for alterado, o navegador não roda.

Por que fora do GTM: o contêiner tem limite de ~200 KB e já estava cheio; além disso cada página
passa a baixar só o que usa.

## Pastas

| Pasta | O que faz | Onde roda |
|---|---|---|
| `ajustes-celular/` | Cards, compra rápida e menus em qualquer largura; no celular: faixa de temas, resumo do pedido, trilha solta, WhatsApp abaixo do frete, botões maiores | todas, menos carrinho e checkout |
| `busca-sem-resultado/` | Página de busca vazia: correção de digitação, prévia "fazemos sob medida", temas, mais vendidas, WhatsApp | `/search/` sem resultado |
| `faq-categoria/` | Perguntas frequentes acima do rodapé | `/placas-para-condominios/` |
| `gtm/` | 9 tags migradas do GTM (prévia ao vivo, estúdio, sugestões, painel de temas, regras, CONTEÚDO, frete, carrinho, 404) | ver `gtm/README.md` |
| `preenche-personalizado/` | Preenche tarja e conteúdo no anúncio a partir do link da busca | `/produtos/tarja-e-conteudo/?tarja=&texto=` |
| `home-nova/` | Home nova do celular | `/` só com `?previa=home-nova` |

## Como publicar uma mudança

1. Editar `src.js` / `style.css` da pasta.
2. `npm i --no-save @babel/core @babel/preset-env terser csso` e `node tools/build.js <pasta>` — gera `dist/<pasta>.min.js` e imprime o hash SRI.
3. Commit e push.
4. No GTM, trocar no carregador o commit e o `integrity` pelos novos e publicar.

Endereço do arquivo: `https://cdn.jsdelivr.net/gh/rhagrillo/sinalizo-loja-scripts@<commit>/<pasta>/dist/<pasta>.min.js`

## Regras

- Nada de chave, token ou senha aqui: o repositório é público.
- Nada roda no checkout.
- Partes que precisam rodar antes da página aparecer (ex.: cortina do estúdio) ficam direto no GTM.
