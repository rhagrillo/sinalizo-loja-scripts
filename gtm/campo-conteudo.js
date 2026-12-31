/* Migrado da tag do GTM "Produto - campo CONTEUDO das placas personalizaveis (substitui app)" (versão 107). Não editar o GTM: editar aqui. */
(function(){var d=document,w=window;if(w.__szShim)return;w.__szShim=1;var A=d.addEventListener,W=w.addEventListener;
d.addEventListener=function(t,f,o){if(t==='DOMContentLoaded'&&d.readyState!=='loading'){setTimeout(function(){try{f.call(d,new Event(t))}catch(e){console.error(e)}},0);return}return A.call(d,t,f,o)};
w.addEventListener=function(t,f,o){if(t==='load'&&d.readyState==='complete'){setTimeout(function(){try{f.call(w,new Event(t))}catch(e){console.error(e)}},0);return}return W.call(w,t,f,o)};
w.__szShimOff=function(){d.addEventListener=A;w.addEventListener=W;w.__szShim=0}})();
(function(c){var s=document.createElement('style');s.setAttribute('data-sz','campo-conteudo');s.textContent=c;(document.head||document.documentElement).appendChild(s)})("\n.sz-cp{margin:16px 0;display:block}\n.sz-cp-rotulo{display:block;font-weight:600;font-size:.9em;margin-bottom:6px}\n.sz-cp-obrig{color:#c00;margin-left:2px}\n.sz-cp-campo{width:100%;box-sizing:border-box;padding:10px 12px;font:inherit;color:inherit;background:#fff;border:1px solid #d3dae3;border-radius:6px;line-height:1.4}\n.sz-cp-campo:focus{outline:none;border-color:#0485e2;box-shadow:0 0 0 2px rgba(4,133,226,.18)}\n.sz-cp-campo[data-tocado='1']:invalid{border-color:#c00}\ntextarea.sz-cp-campo{min-height:96px;resize:vertical}\n.sz-cp-campo::placeholder{color:#a3a3a3;opacity:1}\n.sz-cp-campo:focus::placeholder{color:transparent}\n.sz-cp-rodape{display:flex;justify-content:space-between;gap:12px;margin-top:4px;font-size:.8em;opacity:.75;line-height:1.35}\n.sz-cp-conta{white-space:nowrap;font-variant-numeric:tabular-nums}\n");
/* Campos personalizados da Sinalizo - versao GTM 2.0.0
   Substitui o app "campos-personalizados" (1.0.0). Mesmo nome de campo
   (properties[CONTEUDO]), entao carrinho, checkout e pedido no admin nao mudam.
   Para editar exemplos: mude o texto em EX (por id do produto).
   Para incluir uma placa nova: adicione o id em EX (ou em END, se for de endereco). */
(function(){
  if(window.__szCampos)return;window.__szCampos=1;
  var VERSAO='gtm-2.0.0',P='sz-cp',MARCA='data-sz-cp2';
  var PADRAO='Digite aqui exatamente o texto que vai na placa';
  var AJUDA=''; /* o aviso de aprovacao da arte ja aparece no quadro amarelo acima */
  var AJUDA_END='Escreva o endereço completo. Para mais de uma placa com endereços diferentes, escreva todos aqui.';
  /* exemplo (placeholder) por produto */
  var EX={
    '386259898':'Ex.: ALMOXARIFADO','388853951':'Ex.: RESIDENCIAL JARDIM AURORA\n(para usar o logo, escreva LOGO e envie o arquivo pelo WhatsApp)',
    '388857636':'Ex.: PADARIA BOM PÃO',
    '388857817':'Ex.: MERCADO SÃO JOSÉ',
    '388857999':'Ex.: COLETA: SEGUNDA, QUARTA E SEXTA',
    '388858174':'Ex.: 1,40 M',
    '388854089':'Ex.: RASO: 0,80 M\nFUNDO: 1,60 M',
    '361818992':'Ex.: SEG A SEX: 8H ÀS 18H\nSÁBADO: 8H ÀS 12H\nDOMINGO E FERIADOS: FECHADO',
    '361818994':'Ex.: REDE: CONDOMINIO_VISITANTES\nSENHA: bemvindo2026',
    '361819037':'Ex.: REDE: SALAO_DE_FESTAS\nSENHA: festa2026',
    '361818996':'Ex.: HORÁRIO: 6H ÀS 22H\nUSE TOALHA NOS APARELHOS\nGUARDE OS PESOS APÓS O USO\nMENORES DE 16 ANOS SÓ ACOMPANHADOS',
    '361818998':'Ex.: ALUGA-SE\nTratar com Maria\n(11) 99999-9999',
    '361819035':'Ex.: VENDE-SE\nTratar com João\n(11) 99999-9999',
    '361819000':'Ex.: CHECK-IN: A PARTIR DAS 14H\nCHECK-OUT: ATÉ AS 12H',
    '361819003':'Ex.: TARJA: ATENÇÃO\nTEXTO: ÁREA RESTRITA A FUNCIONÁRIOS',
    '361819005':'Ex.: PADARIA BOM PÃO',
    '361819006':'Ex.: RESIDENCIAL JARDIM AURORA\n(para usar o logo, escreva LOGO e envie o arquivo pelo WhatsApp)',
    '361819008':'Ex.: PADARIA BOM PÃO\nESTACIONAMENTO EXCLUSIVO PARA CLIENTES',
    '361819009':'Ex.: HORÁRIO: 8H ÀS 22H\nBANHO OBRIGATÓRIO ANTES DE ENTRAR\nPROIBIDO OBJETOS DE VIDRO\nMENORES DE 12 ANOS SÓ ACOMPANHADOS',
    '361819010':'Ex.: HORÁRIO: 8H ÀS 20H\nIDADE: 3 A 12 ANOS\nCRIANÇAS SEMPRE ACOMPANHADAS DE UM ADULTO',
    '361819013':'Ex.: PLAYGROUND\nHORÁRIO: 8H ÀS 20H',
    '361819017':'Ex.: PROFUNDIDADE 1,40 M',
    '361819020':'Ex.: RASO 0,60 M\nFUNDO 1,50 M',
    '361819023':'Ex.: PROFUNDIDADE 1,20 M',
    '361819025':'Ex.: HORÁRIO: 8H ÀS 22H\nRESERVA NA PORTARIA\nUSO OBRIGATÓRIO DE TÊNIS\nMÁXIMO 1 HORA POR GRUPO',
    '361819027':'Ex.: 1. PROIBIDO FUMAR\n2. RECOLHA SEU LIXO\n3. SILÊNCIO APÓS AS 22H',
    '361819030':'Ex.: CAPACIDADE: 80 PESSOAS\nHORÁRIO: ATÉ AS 23H\nRESERVA COM A ADMINISTRAÇÃO\nDEVOLVER O ESPAÇO LIMPO',
    '361819032':'Ex.: ÁREA DE CARGA E DESCARGA\nPROIBIDO ESTACIONAR',
    '361817145':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '361819108':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '361819109':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126443':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126491':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126497':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126503':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126509':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126515':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '389126518':'Ex.: CONDOMÍNIO JARDIM AURORA\nBLOCO B: APTOS 101 A 1504\nVAGAS 1 A 120\nCOM LOGO (ENVIO PELO WHATSAPP)',
    '361819107':PADRAO,
    '361817170':'Ex.: RECEPÇÃO\nAGUARDE SER CHAMADO',
    '391213044':'Ex.: cole aqui o seu Pix copia e cola\n(ou CHAVE: 11 99999-9999 e NOME: Padaria Bom Pão)',
    '391213166':'Ex.: cole aqui o link de avaliação da sua empresa no Google',
    '391213238':'Ex.: @padariabompao',
    '391213307':'Ex.: PIX: cole o copia e cola\nINSTAGRAM: @padariabompao\nGOOGLE: link de avaliação',
    '391213363':'Ex.: cole aqui o link do regulamento (PDF ou página)',
    '391218270':'Ex.: REDE: Padaria Bom Pão\nSENHA: bompao2026',
    '391218283':'Ex.: cole aqui o link do seu cardápio (site ou PDF)'
  };
  /* placas de endereco (outra ajuda) */
  var END={
    '388857466':'Ex.: RUA DAS FLORES, 123 - CASA 2',
    '361817156':'Ex.: RUA DAS FLORES\nJARDIM AURORA\nQUADRA 12',
    '361817157':'Ex.: RUA DAS FLORES\nJARDIM AURORA\nQUADRA 12',
    '361817158':'Ex.: RUA DAS FLORES\nJARDIM AURORA\nQUADRA 12'
  };
  function campoDe(pid){
    if(!pid)return null;
    if(END[pid])return {titulo:'CONTEÚDO',ex:END[pid],ajuda:AJUDA_END,max:400};
    if(EX[pid])return {titulo:'CONTEÚDO',ex:EX[pid],ajuda:AJUDA,max:400};
    return null;
  }
  function idDoForm(f){var a=f.querySelector('input[name="add_to_cart"]');return a?String(a.value).trim():null;}
  function cria(tag,attrs,txt){var e=document.createElement(tag);for(var k in attrs){if(attrs[k]!==null&&attrs[k]!==undefined)e.setAttribute(k,attrs[k]);}if(txt)e.textContent=txt;return e;}
  function ancora(f){return f.querySelector('.js-addtocart')||f.querySelector('[data-store="product-buy-button"]')||f.querySelector('input[type="submit"], button[type="submit"]');}

  function monta(form,c){
    /* se o app antigo ainda estiver instalado e ja montou o campo, so ajusta o exemplo */
    var existente=form.querySelector('.'+P+'-campo');
    if(existente){existente.setAttribute('placeholder',c.ex);return true;}
    var id=P+'-0-'+Math.random().toString(36).slice(2,8);
    var bloco=cria('div',{'class':P});
    var g=cria('div',{'class':P+'-grupo'});
    var lab=cria('label',{'class':P+'-rotulo','for':id},c.titulo);
    lab.appendChild(cria('span',{'class':P+'-obrig','aria-hidden':'true'},'*'));
    g.appendChild(lab);
    var ta=cria('textarea',{id:id,name:'properties['+c.titulo+']','class':P+'-campo',placeholder:c.ex,required:'required',maxlength:c.max});
    g.appendChild(ta);
    var rod=cria('div',{'class':P+'-rodape'});
    rod.appendChild(cria('span',{'class':P+'-ajuda'},c.ajuda));
    var conta=cria('span',{'class':P+'-conta'},'0/'+c.max);rod.appendChild(conta);
    ta.addEventListener('input',function(){conta.textContent=ta.value.length+'/'+c.max;});
    ta.addEventListener('blur',function(){ta.setAttribute('data-tocado','1');});
    g.appendChild(rod);bloco.appendChild(g);
    bloco.appendChild(cria('input',{type:'hidden',name:'properties[_origem]',value:'sinalizo-campos '+VERSAO}));
    var alvo=ancora(form);
    if(alvo&&alvo.parentNode)alvo.parentNode.insertBefore(bloco,alvo);else form.appendChild(bloco);
    return true;
  }
  /* o tema envia o form por JS: barra o Comprar se o campo estiver vazio */
  function protege(form){
    form.addEventListener('click',function(ev){
      var a=ev.target;if(!a||a.type!=='submit')return;
      if(a.classList&&a.classList.contains('js-calculate-shipping'))return;
      Array.prototype.forEach.call(form.querySelectorAll('.'+P+'-campo'),function(x){x.setAttribute('data-tocado','1');});
      if(!form.reportValidity()){ev.preventDefault();ev.stopPropagation();}
    },true);
  }
  /* vitrine: troca "Comprar" por "Personalizar" (o cliente precisa preencher o texto) */
  function protegeVitrine(form){
    if(!campoDe(idDoForm(form)))return;
    var b=form.querySelector('input[type="submit"], button[type="submit"]');if(!b)return;
    var item=form.closest?form.closest('.js-item-product, .js-product-item, li, article'):null;
    var link=item&&item.querySelector('a[href*="/produtos/"]');if(!link)return;
    var novo=cria('a',{'class':b.className,href:link.getAttribute('href')},'Personalizar');
    b.parentNode.replaceChild(novo,b);
  }
  function varre(){
    var f=document.getElementById('product_form');
    if(f){
      var c=campoDe(idDoForm(f));
      if(c){
        if(!f.hasAttribute(MARCA)){f.setAttribute(MARCA,'1');protege(f);}
        monta(f,c);
      }
    }
    Array.prototype.forEach.call(document.querySelectorAll('form.js-product-form'),function(x){
      if(x.id==='product_form'||x.hasAttribute(MARCA))return;x.setAttribute(MARCA,'1');protegeVitrine(x);
    });
    return !!(f&&f.querySelector('.'+P));
  }
  function inicia(){
    var n=0;(function passo(){var ok=false;try{ok=varre();}catch(e){}if(ok||++n>=30)return;setTimeout(passo,500);})();
    if(window.MutationObserver){var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(varre,150);}).observe(document.body,{childList:true,subtree:true});}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})();

;window.__szShimOff&&window.__szShimOff();
