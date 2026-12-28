# carrinho-novo

Carrinho lateral novo no celular (até 767 px). Só reorganiza e estiliza o carrinho do tema Toluca; os botões
de quantidade, frete, cupom e compra continuam sendo os da Nuvemshop. Se algo não for encontrado, o carrinho
continua como era.
O valor no Pix usa o do tema; quando ele vem escondido, calcula com `PIX` (5%, fora o frete).

**No ar para todos os celulares** desde 27/12/2026, em fase de ajustes: a tag (`tag-gtm.html`) carrega a cópia
`teste-carrinho` sem versão fixa. Depois de cada push, limpar em `purge.jsdelivr.net`. Ao terminar, juntar na `main` e
trocar a tag por commit fixo + `integrity`. `?carrinho=off` mostra o carrinho antigo; `?carrinho=diag`, a estrutura.

A contagem de placas do aviso de desconto ignora pedestal, crachá, cavalete e placa com estaca (`FORA`), igual à
categoria oculta "Placas". Se as faixas da promoção mudarem, ajustar `FAIXAS`.
