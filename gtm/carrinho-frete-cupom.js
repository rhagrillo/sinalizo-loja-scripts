/* Migrado da tag do GTM "Carrinho - frete gratis e cupom em destaque" em 25/12/2026. Não editar o GTM: editar aqui. */
(function(c){var s=document.createElement('style');s.setAttribute('data-sz','carrinho-frete-cupom');s.textContent=c;(document.head||document.documentElement).appendChild(s)})("\n/* frete gratis no carrinho */\n.sz-cf{margin:12px 0 0;padding:10px 12px;background:#fffbea;border:1px solid #f3dc8a;border-left:4px solid #f5b800;border-radius:8px;font-size:14px;line-height:1.35;color:#1a1a1a}\n.sz-cf strong{font-weight:700}\n.sz-cf a{color:#1a1a1a;text-decoration:underline}\n.sz-cf-bar{height:6px;margin-top:8px;background:#efe3b5;border-radius:3px;overflow:hidden}\n.sz-cf-bar span{display:block;height:100%;background:#1e8a3a;border-radius:3px;transition:width .3s}\n.sz-cf.ok{background:#eef8f0;border-color:#bfe3c7;border-left-color:#1e8a3a}\n/* cupom em destaque */\n#modal-cart .js-accordion-private-container.sz-cup{padding:10px 12px;border:1px dashed #1a1a1a;border-radius:8px;background:#fff}\n#modal-cart .sz-cup .js-accordion-private-toggle .font-small{font-size:14px!important;font-weight:700;color:#1a1a1a}\n");
/* Carrinho lateral: quanto falta para o frete gratis + campo de cupom aberto e em destaque */
(function(){
  if(window.__szCarrinho)return;window.__szCarrinho=1;
  var REGRAS=[{ufs:['SP'],min:99},{ufs:['ES','MG','RJ','PR','SC','RS'],min:200},{ufs:['AC','AL','AP','AM','BA','CE','DF','GO','MA','MT','MS','PA','PB','PE','PI','RN','RO','RR','SE','TO'],min:300}];
  var NOMES={AC:'Acre',AL:'Alagoas',AP:'Amapá',AM:'Amazonas',BA:'Bahia',CE:'Ceará',DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',MT:'Mato Grosso',MS:'Mato Grosso do Sul',MG:'Minas Gerais',PA:'Pará',PB:'Paraíba',PR:'Paraná',PE:'Pernambuco',PI:'Piauí',RJ:'Rio de Janeiro',RN:'Rio Grande do Norte',RS:'Rio Grande do Sul',RO:'Rondônia',RR:'Roraima',SC:'Santa Catarina',SP:'São Paulo',SE:'Sergipe',TO:'Tocantins'};
  function regra(uf){for(var i=0;i<REGRAS.length;i++){if(REGRAS[i].ufs.indexOf(uf)>-1)return REGRAS[i];}return null;}
  function num(t){t=String(t||'').replace(/[^\d,]/g,'').replace(',','.');var v=parseFloat(t);return isNaN(v)?0:v;}
  function brl(v){return 'R$ '+v.toFixed(2).replace('.',',');}
  var CEPS=[[1000,19999,'SP'],[20000,28999,'RJ'],[29000,29999,'ES'],[30000,39999,'MG'],[40000,48999,'BA'],[49000,49999,'SE'],[50000,56999,'PE'],[57000,57999,'AL'],[58000,58999,'PB'],[59000,59999,'RN'],[60000,63999,'CE'],[64000,64999,'PI'],[65000,65999,'MA'],[66000,68899,'PA'],[68900,68999,'AP'],[69000,69299,'AM'],[69300,69399,'RR'],[69400,69899,'AM'],[69900,69999,'AC'],[70000,72799,'DF'],[72800,72999,'GO'],[73000,73699,'DF'],[73700,76799,'GO'],[76800,76999,'RO'],[77000,77999,'TO'],[78000,78899,'MT'],[79000,79999,'MS'],[80000,87999,'PR'],[88000,89999,'SC'],[90000,99999,'RS']];
  function ufDoCep(c){c=parseInt(String(c).slice(0,5),10);for(var i=0;i<CEPS.length;i++)if(c>=CEPS[i][0]&&c<=CEPS[i][1])return CEPS[i][2];return '';}
  /* o CEP calculado no carrinho manda no estado; sem CEP, vale o estado escolhido no site */
  function uf(m){
    var z=m.querySelector('.js-shipping-calculator-with-zipcode'),c=z&&z.textContent.match(/\d{5}-?\d{3}/),u=c?ufDoCep(c[0]):'';
    if(u)return u;try{return localStorage.getItem('sz_frete_uf');}catch(e){return null;}
  }
  function visivel(e,m){for(;e&&e!==m;e=e.parentElement)if(getComputedStyle(e).display==='none')return false;return true;}
  /* descontos do carrinho (quantidade, cupom): as linhas "-R$17,10". A loja libera o frete grátis pelo valor já descontado */
  function descontos(m){
    var t=0,es=m.querySelectorAll('span,div,strong,b,p');
    for(var i=0;i<es.length;i++){var e=es[i];if(!e.children.length&&/^\s*[-\u2212\u2013]\s*R\$\s*[\d.,]+\s*$/.test(e.textContent)&&visivel(e,m))t+=num(e.textContent);}
    return t;
  }
  /* o que a loja está cobrando agora: true = tem envio grátis, false = todos pagos, null = ainda não calculou */
  function envioGratis(m){
    var rs=m.querySelectorAll('input[name="option"][data-code]'),achou=null;
    for(var i=0;i<rs.length;i++){
      if(/^pickup/.test(rs[i].getAttribute('data-code')||''))continue;
      var li=rs[i].closest('.js-shipping-list-item,li,label');if(!li||!visivel(li,m))continue;
      if(/Gr[a\u00e1]tis/i.test(li.textContent))return true;
      achou=false;
    }
    return achou;
  }

  /* regra da loja: um pedestal no carrinho tira o frete grátis do pedido inteiro */
  function temPedestal(m){
    var as=m.querySelectorAll('a[href*="/produtos/"]');
    for(var i=0;i<as.length;i++)if(/pedestal/i.test((as[i].getAttribute('href')||'').split('?')[0]+' '+as[i].textContent))return true;
    return false;
  }

  function frete(m){
    var alvo=m.querySelector('.js-fulfillment-info');alvo=alvo&&alvo.closest('.cart-row');
    if(!alvo){alvo=m.querySelector('.cart-totals-container');}
    if(!alvo)return;
    var box=m.querySelector('.sz-cf');
    if(!box){box=document.createElement('div');box.className='sz-cf';box.setAttribute('role','status');alvo.parentNode.insertBefore(box,alvo);}
    var c=num((m.querySelector('.js-cart-subtotal')||{}).textContent);
    if(c>0)c=Math.max(0.01,Math.round((c-descontos(m))*100)/100);
    var u=uf(m),r=u?regra(u):null,h;
    if(c<=0){box.style.display='none';return;}
    box.style.display='';
    var g=envioGratis(m);
    if(g!==true&&temPedestal(m)){pinta(box,'sz-cf','<strong>Pedestais não participam do frete grátis.</strong> Com pedestal no carrinho, o frete é cobrado no pedido inteiro.');return;}
    if(!r){pinta(box,'sz-cf','<strong>Frete grátis a partir de R$ 99.</strong> <a href="/frete-gratis/">Veja o valor para o seu estado</a>');return;}
    var falta=r.min-c,pct=Math.max(4,Math.min(100,Math.round(c/r.min*100)));
    var cls='sz-cf';
    if(g===true||(falta<=0&&g===null)){
      cls='sz-cf ok';
      h='Seu carrinho tem <strong>frete grátis no Econômico</strong> para '+NOMES[u]+'.';
    }else if(falta>0){
      h='Faltam <strong>'+brl(falta)+'</strong> para o <strong>frete grátis</strong> para '+NOMES[u]+'.'+'<div class="sz-cf-bar" aria-hidden="true"><span style="width:'+pct+'%"></span></div>';
    }else{
      /* passou do valor, mas a loja está cobrando (outra restrição da loja): não prometer */
      h='<strong>Frete grátis</strong> para '+NOMES[u]+' acima de R$ '+r.min+'. <a href="/frete-gratis/">Veja as condições</a>';
    }
    pinta(box,cls,h);
  }
  function pinta(box,cls,h){if(box.getAttribute('data-h')===cls+h)return;box.setAttribute('data-h',cls+h);box.className=cls;box.innerHTML=h;}

  function cupom(m){
    var cont=m.querySelector('.js-accordion-private-container');if(!cont)return;
    var tg=cont.querySelector('.js-accordion-private-toggle');
    var label=tg&&tg.querySelector('.font-small');
    if(!cont.classList.contains('sz-cup')){
      cont.classList.add('sz-cup');
      if(label)label.textContent='Tem um cupom de desconto? Digite aqui';
    }
    /* abre o campo uma vez, se nenhum cupom estiver aplicado */
    var body=cont.querySelector('.js-coupon-body'),aplicado=cont.querySelector('.js-coupon-applied');
    var temCupom=aplicado&&aplicado.offsetParent;
    if(!cont.getAttribute('data-sz-aberto')&&body&&!body.offsetParent&&!temCupom&&tg){
      cont.setAttribute('data-sz-aberto','1');tg.click();
    }
  }

  function roda(){var m=document.getElementById('modal-cart');if(!m)return;try{frete(m);}catch(e){}try{if(m.offsetParent||m.getBoundingClientRect().width)cupom(m);}catch(e){}}

  function inicia(){
    var m=document.getElementById('modal-cart');if(!m)return;
    roda();
    if(window.MutationObserver){
      /* a linha do desconto e o frete mudam depois do subtotal: olhar o carrinho todo */
      var ag=null;
      new MutationObserver(function(){if(ag)return;ag=setTimeout(function(){ag=null;try{frete(m);}catch(e){}},80);}).observe(m,{childList:true,characterData:true,subtree:true});
      new MutationObserver(function(){setTimeout(roda,50);}).observe(m,{attributes:true,attributeFilter:['class','style']});
    }
    /* troca de estado em outra parte do site */
    window.addEventListener('storage',function(){frete(m);});
    document.addEventListener('change',function(e){if(e.target&&e.target.tagName==='SELECT')setTimeout(function(){frete(m);},200);},true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})();
