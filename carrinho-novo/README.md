# carrinho-novo

Carrinho lateral novo, no celular e no computador. Só reorganiza e estiliza o carrinho do tema Toluca; os botões
de quantidade, frete, cupom e compra continuam sendo os da Nuvemshop. Se algo não for encontrado, o carrinho
continua como era.
O valor no Pix usa o do tema; quando ele vem escondido, calcula com `PIX` (5%, fora o frete).

**No ar para todos os celulares** desde 27/12/2026. A tag "Carrinho novo (celular)" do GTM (`tag-gtm.html`) usa commit
fixo e `integrity`: a cada mudança, trocar os dois. `?carrinho=off` mostra o carrinho antigo; `?carrinho=diag`, a estrutura.

A contagem de placas do aviso de desconto ignora pedestal, crachá, cavalete e placa com estaca (`FORA`), igual à
categoria oculta "Placas". Se as faixas da promoção mudarem, ajustar `FAIXAS`.
