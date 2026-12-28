# carrinho-novo

Carrinho lateral novo no celular (até 767 px). Só reorganiza e estiliza o carrinho do tema Toluca; os botões
de quantidade, frete, cupom e compra continuam sendo os da Nuvemshop. Se algo não for encontrado, o carrinho
continua como era.
O valor no Pix usa o do tema; quando ele vem escondido, calcula com `PIX` (5%, fora o frete).

**Em teste:** só carrega para quem abrir a loja com `?carrinho=novo` (fica ligado no aparelho). `?carrinho=off` desliga.
`?carrinho=diag` mostra a estrutura do carrinho, para manutenção.

A contagem de placas do aviso de desconto ignora pedestal, crachá, cavalete e placa com estaca (`FORA`), igual à
categoria oculta "Placas". Se as faixas da promoção mudarem, ajustar `FAIXAS`.
