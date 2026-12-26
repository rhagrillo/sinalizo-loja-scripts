/* Guia de medidas das placas (tag do GTM "Produto - guia de medidas automatico (desktop e celular)").
   Lê os tamanhos do próprio produto (LS.variants) e desenha em escala com uma pessoa de 1,70 m.
   Computador (>=992px): .sz-guia, uma pessoa só, placas em fila e lista de medidas à direita (26/12/2026).
   Celular (<992px): .sz-guia-m. Fora: crachás e números de parede. Pedestal e estaca: pessoa inteira. */
(function () {
  if (document.querySelector('.sz-guia, .sz-guia-m')) return;
  var path = location.pathname;
  if (path.indexOf('/produtos/') !== 0) return;

  var desc = document.querySelector('[data-store^="product-description"]');
  if (!desc || !desc.parentNode) return;

  // categoria pelo breadcrumb (+ slug, por garantia)
  var crumbs = [].map.call(document.querySelectorAll('.breadcrumbs a, [class*="breadcrumb"] a'), function (a) { return a.getAttribute('href') || ''; }).join(' ') + ' ' + path;
  if (/cracha|numeros-de-casas|numero-para-casas|numeros-de-parede/i.test(crumbs)) return;
  var ehPedestal = /pedestal-com-placa/i.test(crumbs);
  var ehEstaca = /estaca-de-madeira/i.test(crumbs);

  // usos e distâncias sugeridos por tamanho (chave = "LxA" ou "dN")
  var info = {
    '23x9':  ['Portas e salas', 'Leitura até 1,5 m'],
    '30x10': ['Portas, corredores e setores', 'Leitura até 2 m'],
    '18x23': ['Porta, elevador, quadro de avisos', 'Leitura até 2 m'],
    '27x35': ['Hall, portaria, corredor', 'Leitura até 4 m'],
    '30x40': ['Corredores, galpões e áreas comuns', 'Leitura até 5 m'],
    '36x46': ['Garagem, piscina, áreas abertas', 'Leitura até 6 m'],
    '40x60': ['Fachada, entrada de veículos, muro', 'Leitura até 8 m'],
    '45x75': ['Vagas de estacionamento e garagens', 'Leitura até 10 m'],
    'd30':   ['Garagens e vias internas', 'Leitura até 5 m'],
    'd40':   ['Vias internas e estacionamentos', 'Leitura até 8 m'],
    'd50':   ['Ruas e entradas de veículos', 'Leitura até 12 m']
  };

  var itens = [];
  if (ehPedestal) {
    itens.push({ tipo: 'pedestal', rot: 'Pedestal 1,18 m', uso: 'Placa de 24,5x24,5 cm. Vagas, recepções e áreas internas', dist: 'Leitura até 4 m' });
  } else if (ehEstaca) {
    itens.push({ tipo: 'estaca', rot: 'Placa 23x18 cm', uso: 'Com estaca de 48 cm. Jardins e gramados', dist: 'Leitura até 2 m' });
  } else {
    // tamanhos do produto principal
    var vistos = {};
    var vars = (window.LS && LS.variants) || [];
    vars.forEach(function (v) {
      ['option0', 'option1', 'option2'].forEach(function (o) {
        var t = (v[o] || '').toString();
        var m = t.match(/(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)\s*cm/i), d = t.match(/(\d+(?:[.,]\d+)?)\s*cm\s*de\s*di[aâ]metro/i);
        var it = null;
        if (m) { var l = parseFloat(m[1].replace(',', '.')), a = parseFloat(m[2].replace(',', '.')); it = { tipo: 'ret', l: l, a: a, chave: l + 'x' + a, rot: l + 'x' + a + ' cm' }; }
        else if (d) { var n = parseFloat(d[1].replace(',', '.')); it = { tipo: 'red', l: n, a: n, chave: 'd' + n, rot: 'Ø ' + n + ' cm' }; }
        if (it && !vistos[it.chave]) { vistos[it.chave] = 1; itens.push(it); }
      });
    });
    itens.sort(function (x, y) { return x.l * x.a - y.l * y.a; });
    itens.forEach(function (it) { var i = info[it.chave]; if (i) { it.uso = i[0]; it.dist = i[1]; } });
  }
  if (!itens.length) return;
  var n = itens.length, noChao = ehPedestal || ehEstaca;

  var css =
    '.container.sz-guia{display:none;background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.08);margin:16px auto;padding:22px 36px 18px;color:#1A1A1A;font-family:Roboto,sans-serif}' +
    '@media (min-width:992px){.container.sz-guia{display:block}}' +
    '.sz-guia .g-cab{display:flex;align-items:center;margin-bottom:14px}' +
    '.sz-guia h2.g-tit{font-family:Roboto,sans-serif!important;font-size:26px!important;font-weight:800!important;line-height:1.15!important;margin:0 14px 0 0!important;color:#1A1A1A!important}' +
    '.sz-guia .g-tag{background:#FFB800;color:#1A1A1A;font:700 12px/1 Roboto,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:6px 10px;border-radius:4px}' +
    '.sz-guia .g-corpo{display:grid;grid-template-columns:minmax(0,52fr) minmax(0,48fr);gap:32px}' +
    '.sz-guia .g-cena{position:relative;height:200px;background:#F6F4EF;border-radius:8px;overflow:hidden}' +
    '.sz-guia .g-chao{height:216px;border-radius:8px 8px 0 0;border-bottom:5px solid #D9D3C7}' +
    '.sz-guia .g-pessoa{position:absolute;left:36px}' +
    '.sz-guia .g-pessoa svg{display:block;fill:#7D848D}' +
    '.sz-guia .g-linha{position:absolute;left:0;right:0;border-top:1.5px dashed #A4AAB1}' +
    '.sz-guia .g-linha b{position:absolute;left:10px;top:-19px;font:700 12px/1.2 Roboto,sans-serif;color:#5F656C}' +
    '.sz-guia .g-fila{position:absolute;left:146px;right:14px;top:0;bottom:0;display:flex;justify-content:space-around}' +
    '.sz-guia .g-col{position:relative;flex:none}' +
    '.sz-guia .g-col i{position:absolute;left:50%;transform:translateX(-50%);box-sizing:border-box}' +
    '.sz-guia .g-placa{background:#FFB800;border:2.5px solid #1A1A1A;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.18)}' +
    '.sz-guia .g-redonda{border-radius:50%}' +
    '.sz-guia .g-haste{background:#3A3F45;border-radius:2px}' +
    '.sz-guia .g-estaca{background:#9C6B3F;border-radius:2px}' +
    '.sz-guia .g-col span{position:absolute;left:50%;transform:translateX(-50%);font:700 14px/18px Roboto,sans-serif;white-space:nowrap}' +
    '.sz-guia .g-lista{display:flex;flex-direction:column;justify-content:center}' +
    '.sz-guia .g-item{display:flex;align-items:center;min-height:50px;box-sizing:border-box;padding:6px 0}' +
    '.sz-guia .g-item+.g-item{border-top:1px solid #E7E2D8}' +
    '.sz-guia .g-item strong{flex:none;width:92px;margin-right:12px;font:800 18px/1.2 Roboto,sans-serif}' +
    '.sz-guia .g-uso{flex:1;font:400 14px/1.35 Roboto,sans-serif;color:#33383E}' +
    '.sz-guia .g-dist{flex:none;margin-left:12px;font:700 13px/1 Roboto,sans-serif;color:#0050C3;background:#EAF1FC;border-radius:99px;padding:7px 12px;white-space:nowrap}' +
    '.sz-guia .g-rodape{margin:10px 0 0;font:400 13px/1.4 Roboto,sans-serif;color:#5F656C}' +
    /* celular */
    '.sz-guia-m{display:block;background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.08);margin:12px 12px 28px;padding:20px 16px 16px;color:#1A1A1A}' +
    '@media (min-width:992px){.sz-guia-m{display:none}}' +
    '.sz-guia-m .m-tag{display:inline-block;background:#FFB800;color:#1A1A1A;font:700 11px/1 Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:5px 8px;border-radius:4px}' +
    '.sz-guia-m h2.m-tit{font-family:Roboto,sans-serif !important;font-size:24px !important;font-weight:800 !important;line-height:1.15 !important;margin:10px 0 4px !important;color:#1A1A1A !important}' +
    '.sz-guia-m .m-sub{margin:0 0 14px;font:400 14px/1.45 Roboto,sans-serif;color:#4A4F55}' +
    '.sz-guia-m .m-cena{position:relative;height:200px;background:#F6F4EF;border-radius:8px 8px 0 0;border-bottom:5px solid #D9D3C7;overflow:hidden}' +
    '.sz-guia-m .m-cena>span{position:absolute;box-sizing:border-box}' +
    '.sz-guia-m .m-placa{background:#FFB800;border:2px solid #1A1A1A;border-radius:2px;transform:translateX(-50%)}' +
    '.sz-guia-m .m-redonda{border-radius:50%}' +
    '.sz-guia-m .m-haste{background:#3A3F45;transform:translateX(-50%)}' +
    '.sz-guia-m .m-estaca{background:#9C6B3F;transform:translateX(-50%)}' +
    '.sz-guia-m .m-pessoa svg{display:block;fill:#7D848D}' +
    '.sz-guia-m .m-linha{left:0;right:0;bottom:170px;border-top:1.5px dashed #A4AAB1}' +
    '.sz-guia-m .m-linha b{position:absolute;left:74px;top:-19px;font:700 11px Roboto,sans-serif;color:#6B7178;background:#F6F4EF;padding:1px 4px}' +
    '.sz-guia-m .m-rot{position:relative;height:26px}' +
    '.sz-guia-m .m-rot span{position:absolute;top:6px;transform:translateX(-50%);font:800 12px Roboto,sans-serif;white-space:nowrap}' +
    '.sz-guia-m .m-lista{margin-top:6px}' +
    '.sz-guia-m .m-item{display:flex;align-items:center;gap:10px;padding:11px 0;border-top:1px solid #ECEEF0}' +
    '.sz-guia-m .m-item strong{flex:none;width:78px;font:800 15px Roboto,sans-serif}' +
    '.sz-guia-m .m-uso{flex:1;font:400 13px/1.35 Roboto,sans-serif;color:#33383E}' +
    '.sz-guia-m .m-dist{flex:none;font:700 11px Roboto,sans-serif;color:#0050C3;background:#EAF1FC;border-radius:99px;padding:4px 8px;white-space:nowrap}' +
    '.sz-guia-m .m-rodape{margin:10px 0 0;font:400 12px Roboto,sans-serif;color:#6B7178}';
  var est = document.createElement('style');
  est.setAttribute('data-sz', 'guia-medidas');
  est.textContent = css;
  document.head.appendChild(est);

  var corpo =
    '<circle cx="30" cy="11" r="10"/><rect x="26" y="19" width="8" height="9"/><rect x="16" y="26" width="28" height="64" rx="8"/>' +
    '<rect x="8" y="29" width="7" height="60" rx="3.5"/><rect x="45" y="29" width="7" height="60" rx="3.5"/>' +
    '<rect x="17" y="80" width="12" height="90" rx="4"/><rect x="31" y="80" width="12" height="90" rx="4"/>';

  // ===== computador: uma pessoa, placas em fila e lista à direita =====
  var k = 1.12, corte = 0; // px por cm; cm escondidos abaixo da cena
  if (!noChao) {
    var maiorA = 0, somaL = 0;
    itens.forEach(function (it) { maiorA = Math.max(maiorA, it.a); somaL += it.l; });
    corte = Math.max(0, Math.min(68, 150 - maiorA / 2 - 20)); // pessoa cortada na altura das pernas
    // cabe na altura (200 px) e na largura da fila (240 px na tela mais estreita)
    k = Math.min(1.62, 200 / (Math.max(191, 150 + maiorA / 2 + 5) - corte), 240 / somaL);
  }
  function y(cm) { return Math.round((cm - corte) * k); }
  function peca(cls, l, a, base) {
    return '<i class="' + cls + '" style="width:' + Math.round(l * k) + 'px;height:' + Math.round(a * k) + 'px;bottom:' + y(base) + 'px"></i>';
  }
  var fila = '', linhas = '';
  itens.forEach(function (it) {
    var obj, larg;
    if (it.tipo === 'pedestal') {
      larg = 30; obj = peca('g-haste', 30, 3, 0) + peca('g-haste', 4, 90, 0) + peca('g-placa', 28, 28, 90);
    } else if (it.tipo === 'estaca') {
      larg = 23; obj = peca('g-estaca', 5, 34, 0) + peca('g-placa', 23, 18, 32);
    } else {
      larg = it.l;
      obj = peca('g-placa' + (it.tipo === 'red' ? ' g-redonda' : ''), it.l, it.a, 150 - it.a / 2) +
        '<span style="bottom:' + (y(150 - maiorA / 2) - 25) + 'px">' + it.rot.replace(' cm', '') + '</span>';
    }
    fila += '<div class="g-col" style="width:' + Math.max(48, Math.round(larg * k)) + 'px">' + obj + '</div>';
    linhas += '<div class="g-item"><strong' + (noChao ? ' style="width:auto"' : '') + '>' + it.rot + '</strong><span class="g-uso">' + (it.uso || '') + '</span>' +
      (it.dist ? '<span class="g-dist">' + it.dist + '</span>' : '') + '</div>';
  });
  var rodape = noChao ? 'Desenho em escala, ao lado de uma pessoa de 1,70 m.'
    : 'Desenho em escala, com a placa na altura dos olhos. Medidas da placa inteira.' + (n > 1 ? ' Na dúvida entre dois tamanhos, prefira o maior.' : '');
  var bloco = document.createElement('div');
  bloco.className = 'container sz-guia';
  bloco.innerHTML =
    '<div class="g-cab"><h2 class="g-tit">Guia de medidas</h2><span class="g-tag">' + (n > 1 ? 'Qual tamanho escolher?' : 'Tamanho real') + '</span></div>' +
    '<div class="g-corpo"><div class="g-cena' + (noChao ? ' g-chao' : '') + '" role="img" aria-label="Comparação em escala com uma pessoa de 1,70 m">' +
    '<div class="g-linha" style="bottom:' + y(170) + 'px"><b>1,70 m</b></div>' +
    '<div class="g-pessoa" style="bottom:' + y(0) + 'px"><svg viewBox="0 0 60 170" width="' + Math.round(60 * k) + '" height="' + Math.round(170 * k) + '">' + corpo + '</svg></div>' +
    '<div class="g-fila">' + fila + '</div></div>' +
    '<div class="g-lista">' + linhas + '</div></div>' +
    '<p class="g-rodape">' + rodape + '</p>';
  // bloco próprio, entre o bloco do produto e o bloco da descrição
  desc.parentNode.insertBefore(bloco, desc);

  // ===== celular: uma cena só, pessoa à esquerda e as placas em fila; lista embaixo =====
  var km = 1, ini = 70; // 1 px por cm
  function pxm(cm) { return Math.round(cm * km); }
  var cm = '<span class="m-pessoa" style="left:8px;bottom:0"><svg viewBox="0 0 60 170" width="60" height="170">' + corpo + '</svg></span>';
  var rotm = '', lista = '';
  function sp(cls, x, l, a, base) { return '<span class="' + cls + '" style="left:' + x + ';width:' + pxm(l) + 'px;height:' + pxm(a) + 'px;bottom:' + pxm(base) + 'px"></span>'; }
  itens.forEach(function (it, i) {
    var x = 'calc(' + ini + 'px + (100% - ' + ini + 'px) * ' + ((i + 0.5) / n).toFixed(4) + ')';
    if (it.tipo === 'pedestal') cm += sp('m-haste', x, 30, 3, 0) + sp('m-haste', x, 4, 90, 0) + sp('m-placa', x, 28, 28, 90);
    else if (it.tipo === 'estaca') cm += sp('m-estaca', x, 5, 34, 0) + sp('m-placa', x, 23, 18, 32);
    else cm += sp('m-placa' + (it.tipo === 'red' ? ' m-redonda' : ''), x, it.l, it.a, 150 - it.a / 2);
    if (n > 1) rotm += '<span style="left:' + x + '">' + it.rot.replace(' cm', '') + '</span>';
    lista += '<div class="m-item"><strong>' + it.rot + '</strong><span class="m-uso">' + (it.uso || '') + '</span>' +
      (it.dist ? '<span class="m-dist">' + it.dist.replace('Leitura ', '') + '</span>' : '') + '</div>';
  });
  cm += '<span class="m-linha"><b>1,70 m</b></span>';
  var bm = document.createElement('div');
  bm.className = 'sz-guia-m';
  bm.innerHTML =
    '<span class="m-tag">' + (n > 1 ? 'Qual tamanho escolher?' : 'Tamanho real') + '</span>' +
    '<h2 class="m-tit">Guia de medidas</h2>' +
    '<p class="m-sub">' + (noChao ? 'O produto ao lado de uma pessoa de 1,70 m. Em escala.' : (n > 1 ? 'Os tamanhos ao lado de uma pessoa de 1,70 m, na altura dos olhos. Em escala.' : 'A placa ao lado de uma pessoa de 1,70 m, na altura dos olhos. Em escala.')) + '</p>' +
    '<div class="m-cena" role="img" aria-label="Comparação em escala com uma pessoa de 1,70 m">' + cm + '</div>' +
    (n > 1 ? '<div class="m-rot">' + rotm + '</div>' : '') +
    '<div class="m-lista">' + lista + '</div>' +
    (n > 1 ? '<p class="m-rodape">Na dúvida entre dois tamanhos, prefira o maior.</p>' : '');
  desc.parentNode.insertBefore(bm, desc);
})();
