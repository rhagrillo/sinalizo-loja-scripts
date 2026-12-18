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
| pagina-404.js | Pagina 404 - busca, categorias e sugestoes + GA4 |
