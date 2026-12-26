/* Migrado da tag do GTM "Produto - opcoes de frete clicaveis + pre-selecao no carrinho" (versão 107) e refeito em 25/12/2026: bloco único de entrega. Não editar o GTM: editar aqui. */
(function(){var d=document,w=window;if(w.__szShim)return;w.__szShim=1;var A=d.addEventListener,W=w.addEventListener;
d.addEventListener=function(t,f,o){if(t==='DOMContentLoaded'&&d.readyState!=='loading'){setTimeout(function(){try{f.call(d,new Event(t))}catch(e){console.error(e)}},0);return}return A.call(d,t,f,o)};
w.addEventListener=function(t,f,o){if(t==='load'&&d.readyState==='complete'){setTimeout(function(){try{f.call(w,new Event(t))}catch(e){console.error(e)}},0);return}return W.call(w,t,f,o)};
w.__szShimOff=function(){d.addEventListener=A;w.addEventListener=W;w.__szShim=0}})();
(function(c){var s=document.createElement('style');s.setAttribute('data-sz','frete-opcoes-produto');s.textContent=c;(document.head||document.documentElement).appendChild(s)})("\n.szfx-t{margin:0 0 12px;font-size:16px;line-height:24px;font-weight:700;color:#1a1a1a}\n.szfx{box-sizing:border-box;margin:0 0 16px!important;padding:0!important;border:2px solid #8a8a8a;border-radius:8px;background:#fff;color:#1a1a1a;overflow:hidden}\n.szfx>.szfx-c{margin:14px 14px 12px!important}\n.szfx .js-shipping-calculator-change-zipcode{font-size:14px!important;font-weight:600!important;text-transform:none!important;letter-spacing:0!important;color:#1a1a1a!important}\n.szfx>.szfx-c.tem{height:24px!important;min-height:0!important;margin-bottom:10px!important}\n.szfx .js-shipping-calculator-with-zipcode{font-size:14px}\n.szfx-g{clear:both;padding:12px 14px;border-top:1px solid #dcdcdc;background:#f3f3f3;font-size:14px;line-height:20px;color:#1a1a1a}\n.szfx-g i{display:block;height:6px;margin-top:8px;border-radius:3px;background:#d6d6d6;overflow:hidden}\n.szfx-g i:before{content:\"\";display:block;width:var(--p,0%);height:100%;background:#0b7a43;border-radius:3px}\n.szfx-g.ok{background:#eaf6ee}.szfx-g.ok b{color:#0b7a43}\n.szfx-r{display:flex;flex-direction:column;float:none!important;width:100%!important;margin:0!important;padding:0!important}\n.szfx .szfx-x,.szfx .sz-fdica{display:none!important}\n.szfx ul.szfx-l{display:flex!important;flex-direction:column;margin:0!important;padding:0!important;list-style:none!important;border:0!important;box-shadow:none!important}\n.szfx .js-shipping-list-item{position:relative;box-sizing:border-box;width:100%!important;min-height:56px;margin:0!important;padding:12px 14px 12px 48px!important;border:0!important;border-top:1px solid #dcdcdc!important;border-radius:0!important;background:#fff!important;box-shadow:none!important;cursor:pointer}\n.szfx .js-shipping-list-item *{border:0!important;box-shadow:none!important;margin-top:0!important;margin-bottom:0!important;background:none!important;color:#1a1a1a!important;opacity:1!important}\n.szfx .js-shipping-list-item>*,.szfx .js-shipping-list-item .radio-button-content,.szfx .js-shipping-list-item .radio-button-item{margin:0!important;padding:0!important}\n.szfx .js-shipping-list-item .radio-button-icons-container{display:none!important}\n.szfx .js-shipping-list-item:before{content:\"\";position:absolute;left:14px;top:50%;width:20px;height:20px;margin-top:-10px;box-sizing:border-box;border:2px solid #767676;border-radius:50%;background:#fff}\n.szfx .js-shipping-list-item:hover{background:#fafafa!important}\n.szfx .js-shipping-list-item:focus-visible{outline:3px solid #1a1a1a;outline-offset:-3px}\n.szfx .js-shipping-list-item.sz-fsel{background:#fff6d6!important;box-shadow:inset 4px 0 0 #e0a800!important}\n.szfx .js-shipping-list-item.sz-fsel:before{border:6px solid #1a1a1a}\n.szfx .js-shipping-list-item .szfx-n{display:block;font-size:15px!important;line-height:20px!important;font-weight:700}\n.szfx .js-shipping-list-item :is(:has(>.szfx-n),:has(>.szfx-e)):not(.szfx-e):not(.szfx-n){font-size:0!important;line-height:0!important;min-height:0!important}\n.szfx .js-shipping-list-item .radio-button-label *{padding-top:0!important;padding-bottom:0!important}\n.szfx.com :is([class*=placeholder],[class*=spinner]):not(.szfx-c *):not(:has(.js-shipping-list-item)){display:none!important}\n.szfx.com.calc .szfx-l{opacity:.45;transition:opacity .15s}\n.szfx .js-shipping-list-item .szfx-e{display:block;color:#595959!important;font-size:13px!important;line-height:18px!important;font-weight:400}\n.szfx .js-shipping-list-item ul{margin:0!important;padding:0!important;list-style:none!important}\n.szfx .js-shipping-list-item li{margin:0!important;padding:0!important;list-style:none!important;font-size:13px!important;line-height:18px!important}\n.szfx .js-shipping-list-item li:before{display:none!important}\n.szfx .js-shipping-list-item .szfx-p{margin:0!important;font-size:15px!important;line-height:20px!important;font-weight:700!important;white-space:nowrap;text-align:right}\n.szfx .js-shipping-list-item .szfx-p.gr,.szfx .js-shipping-list-item .szfx-p.gr *{color:#0b7a43!important}\n.szfx .js-shipping-list-item .szfx-p.gr .szfx-d{display:block;margin:0!important;font-size:12px!important;font-weight:400!important;color:#595959!important;text-decoration:line-through}\n.szfx .js-shipping-list-item .szfx-p.cheio{font-size:0!important;color:#1a1a1a!important}\n.szfx .js-shipping-list-item .szfx-p.cheio *{display:none!important}\n.szfx .js-shipping-list-item .szfx-p.cheio:after{content:attr(data-p);font-size:15px}\nhtml.szfx-on .js-product-detail .sz-fp{display:none!important}\nhtml.sz3 .sz3-card.sz3-frete{padding:0!important;border:0!important;background:none!important}\nhtml.sz3 .szfx .js-shipping-calculator-change-zipcode{font-size:13px!important}\n");
(function(){
  if(window.__szFrete)return;window.__szFrete=1;
  var KEY='sz_frete_escolhido';
  function env(nome,p){try{if(window.gtag)gtag('event',nome,p);}catch(e){}}
  function ler(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Date.now()-v.t<6*3600*1000)return v;}catch(e){}return null;}
  function gravar(v){try{localStorage.setItem(KEY,JSON.stringify(v));}catch(e){}}
  function codigo(li){var d=li.getAttribute('data-store')||'';return d.replace(/^shipping-calculator-item-/,'');}
  function cepAtual(scope){var z=(scope||document).querySelector('.js-shipping-calculator-with-zipcode');var m=z&&z.textContent.match(/\d{5}-?\d{3}/);return m?m[0].replace('-',''):'';}
  function nomeOpcao(li){var n=li.querySelector('.shipping-option-name,.radio-button-label .col');var t=(n?n.innerText:li.innerText).split('\n')[0].trim();if(/^pickup/.test(codigo(li)))t='Retirada na '+t.split(' - ')[0];return t;}
  function precoOpcao(li){var m=li.innerText.match(/R\$\s?[\d.,]+|Gr[aá]tis/i);return m?m[0].replace(/\s/g,''):'';}

  function iniciar(){
  /* ---------- PÁGINA DO PRODUTO: bloco único de entrega ---------- */
  var detalhe=document.querySelector('.js-product-detail');
  var REGRAS=[['SP',99],['ES MG RJ PR SC RS',200],['AC AL AP AM BA CE DF GO MA MT MS PA PB PE PI RN RO RR SE TO',300]];
  var NOMES={AC:'Acre',AL:'Alagoas',AP:'Amapá',AM:'Amazonas',BA:'Bahia',CE:'Ceará',DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',MT:'Mato Grosso',MS:'Mato Grosso do Sul',MG:'Minas Gerais',PA:'Pará',PB:'Paraíba',PR:'Paraná',PE:'Pernambuco',PI:'Piauí',RJ:'Rio de Janeiro',RN:'Rio Grande do Norte',RS:'Rio Grande do Sul',RO:'Rondônia',RR:'Roraima',SC:'Santa Catarina',SP:'São Paulo',SE:'Sergipe',TO:'Tocantins'};
  var CEPS=[[1000,19999,'SP'],[20000,28999,'RJ'],[29000,29999,'ES'],[30000,39999,'MG'],[40000,48999,'BA'],[49000,49999,'SE'],[50000,56999,'PE'],[57000,57999,'AL'],[58000,58999,'PB'],[59000,59999,'RN'],[60000,63999,'CE'],[64000,64999,'PI'],[65000,65999,'MA'],[66000,68899,'PA'],[68900,68999,'AP'],[69000,69299,'AM'],[69300,69399,'RR'],[69400,69899,'AM'],[69900,69999,'AC'],[70000,72799,'DF'],[72800,72999,'GO'],[73000,73699,'DF'],[73700,76799,'GO'],[76800,76999,'RO'],[77000,77999,'TO'],[78000,78899,'MT'],[79000,79999,'MS'],[80000,87999,'PR'],[88000,89999,'SC'],[90000,99999,'RS']];
  function minimo(uf){for(var i=0;i<REGRAS.length;i++)if(uf&&REGRAS[i][0].indexOf(uf)>-1)return REGRAS[i][1];return 0;}
  function ufDoCep(c){c=parseInt(String(c).slice(0,5),10);for(var i=0;i<CEPS.length;i++)if(c>=CEPS[i][0]&&c<=CEPS[i][1])return CEPS[i][2];return '';}
  function num(t){return parseFloat(String(t||'').replace(/[^\d,]/g,'').replace(',','.'))||0;}
  function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
  function txt(e){return e?e.textContent:'';}
  function por(e,t){if(e&&e.textContent!==t)e.textContent=t;}
  function ufAtual(){
    var u='';try{u=localStorage.getItem('sz_frete_uf')||'';}catch(e){}
    if(!NOMES[u]){u='';var t=txt(document.querySelector('.sz-fb'));for(var k in NOMES)if(t.indexOf('para '+NOMES[k]+' acima')>-1||t.indexOf('para '+NOMES[k]+k+' acima')>-1)u=k;}
    return u;
  }
  /* o CEP digitado manda no estado: atualiza a faixa do topo, o cabeçalho e o carrinho */
  function usarUf(uf){
    try{localStorage.setItem('sz_frete_uf',uf);}catch(e){}
    var fb=document.querySelector('.sz-fb');
    if(fb){
      var P=window.HTMLSelectElement.prototype;P.focus=function(){}; /* a faixa foca o seletor: não pode rolar a página */
      try{
        var l=fb.querySelector('.sz-trocar');if(l)l.dispatchEvent(new MouseEvent('click',{bubbles:false,cancelable:true}));
        var s=fb.querySelector('select');if(s){s.value=uf;s.dispatchEvent(new Event('change',{bubbles:false}));}
      }finally{delete P.focus;}
    }
    var r=document.querySelector('.szh-regcol');
    if(r){var o=r.querySelector('select'),t=r.querySelector('.t');if(o)o.value=uf;if(t)t.innerHTML='Frete grátis para '+uf+'<b>acima de R$ '+minimo(uf)+'<i class="chev"></i></b>';}
  }
  if(detalhe){
    var ultimoCep='',calculado='',ag3=0,pendente=0;
    var assinatura=function(){return ((detalhe.querySelector('.js-quantity-input')||{}).value||1)+'|'+txt(document.querySelector('#price_display'));};
    var refeito='';
    /* quantidade e preço do último cálculo pedido. A loja faz o primeiro sozinha, com a quantidade que veio na página: se o cliente já mexeu antes deste script carregar, tem que recalcular */
    var pedido=((detalhe.querySelector('.js-quantity-input')||{}).defaultValue||1)+'|'+txt(document.querySelector('#price_display'));
    /* total desta seleção já com o desconto por quantidade: é o valor que a loja usa para liberar o frete grátis */
    var valores=function(){
      var u=num(txt(document.querySelector('#price_display'))),q=Math.max(1,parseInt((detalhe.querySelector('.js-quantity-input')||{}).value,10)||1),pct=0;
      var tr=detalhe.querySelectorAll('.js-product-promo-container tr');
      for(var i=0;i<tr.length;i++){var p=tr[i].textContent.match(/(\d+)\s*%\s*OFF/i),n=tr[i].textContent.match(/Comprando\s+(\d+)\s+unidades?\s+ou\s+mais/i);if(p&&n&&q>=+n[1])pct=Math.max(pct,+p[1]);}
      return {cheio:u*q,liquido:Math.round(u*q*(100-pct))/100,carrinho:num(txt(document.querySelector('.js-cart-subtotal')))};
    };
    /* regra da loja: um pedestal no carrinho tira o frete grátis do pedido inteiro */
    var pedestalNoCarrinho=function(){
      var as=document.querySelectorAll('#modal-cart a[href*="/produtos/"]');
      for(var i=0;i<as.length;i++)if(/pedestal/i.test((as[i].getAttribute('href')||'').split('?')[0]+' '+as[i].textContent))return true;
      return false;
    };
    var arrumarItem=function(li){
      if(li.hasAttribute('data-szfx'))return;
      li.setAttribute('data-szn',nomeOpcao(li));li.setAttribute('data-szfx','1');
      li.setAttribute('role','radio');li.setAttribute('tabindex','0');
      var retira=/^pickup/.test(codigo(li)),feito=false,w=document.createTreeWalker(li,4,null,false),n,ns=[],pr=null;
      while((n=w.nextNode()))if(n.nodeValue.trim()&&!n.parentNode.closest('.radio-button-icons-container'))ns.push(n);
      ns.forEach(function(n){
        var t=n.nodeValue.trim(),pai=n.parentNode;
        if(/^(R\$|Gr[aá]tis)/i.test(t)){
          var p=n.parentNode.closest('p,.shipping-price')||pai;
          if(!pr){pr=p;p.classList.add('szfx-p');}
          if(/^Gr/i.test(t))pr.classList.add('gr');
          else if(pr.classList.contains('gr')&&pai!==pr)pai.classList.add('szfx-d');
          return;
        }
        if(feito){if(pai.classList&&!/^(LI|UL)$/.test(pai.tagName)&&!pai.querySelector('.szfx-n'))pai.classList.add('szfx-e');return;}
        feito=true;
        var b=document.createElement('span');b.className='szfx-n';
        var m=t.match(/^(.+?)\s+-\s+(.+)$/);
        if(retira){
          b.textContent='Retirar na '+(m?m[1]:'loja');pai.insertBefore(b,n);
          var e=document.createElement('span');e.className='szfx-e';e.textContent=m?m[2]:t;pai.replaceChild(e,n);
        }else{b.textContent=t.replace(/^Manda[êe]\s*:\s*/i,'');pai.replaceChild(b,n);}
      });
    };
    /* o tema esconde o campo do CEP com opacidade, não com display */
    var campoAberto=function(caixa){
      var e=caixa.querySelector('input[name="zipcode"],.js-shipping-input');if(!e||!e.getClientRects().length)return false;
      for(;e&&e!==caixa;e=e.parentElement){var c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity<.5||c.display==='none')return false;}
      return true;
    };
    var marcar=function(){
      var calc=detalhe.querySelector('.js-calculate-shipping'),zip=detalhe.querySelector('.js-shipping-calculator-with-zipcode');
      var itens=detalhe.querySelectorAll('.js-shipping-list-item'),v=ler(),i;
      /* bloco: a caixa que tem o CEP e a lista de opções */
      var cab=detalhe.querySelector('.js-shipping-calculator-head');
      var caixa=cab?cab.parentNode:(detalhe.querySelector('.product-shipping-calculator')||detalhe.querySelector('#product-shipping-container'));
      if(!caixa||!calc||!caixa.contains(calc)||caixa.querySelector('.js-addtocart'))return;
      var topo=calc;while(topo.parentNode!==caixa)topo=topo.parentNode;
      caixa.classList.add('szfx');topo.classList.add('szfx-c');document.documentElement.classList.add('szfx-on');
      var tit=detalhe.querySelector('.szfx-t');
      if(!tit){tit=document.createElement('div');tit.className='szfx-t';tit.textContent='Entrega';}
      if(tit.nextSibling!==caixa)caixa.parentNode.insertBefore(tit,caixa);
      var linha=caixa.querySelector('.szfx-g');
      if(!linha){linha=document.createElement('div');linha.className='szfx-g';linha.setAttribute('role','status');linha.innerHTML='<b></b><span></span><i aria-hidden="true"></i>';}
      if(topo.nextSibling!==linha)caixa.insertBefore(linha,topo.nextSibling);

      var novo=false,economico=null,visivel=!!(itens.length&&itens[0].getClientRects().length),editando=campoAberto(caixa),fechado=visivel&&!editando;
      if(topo.classList.contains('tem')!==fechado)topo.classList.toggle('tem',fechado);
      if(caixa.classList.contains('com')!==visivel)caixa.classList.toggle('com',visivel);
      for(i=0;i<itens.length;i++){
        var li=itens[i];if(!li.hasAttribute('data-szfx'))novo=true;
        arrumarItem(li);
        var on=!!(v&&codigo(li)===v.code);
        if(li.classList.contains('sz-fsel')!==on)li.classList.toggle('sz-fsel',on);
        if(li.getAttribute('aria-checked')!==String(on))li.setAttribute('aria-checked',String(on));
        var ul=li.parentNode;if(!ul.classList.contains('szfx-l')){ul.classList.add('szfx-l');ul.setAttribute('role','radiogroup');ul.setAttribute('aria-label','Opções de entrega');}
        if(!/^pickup/.test(codigo(li))&&!economico&&/econ/i.test(txt(li.querySelector('.szfx-n'))))economico=li;
      }
      if(itens.length){
        var r=itens[0];while(r.parentNode!==caixa&&caixa.contains(r))r=r.parentNode;
        if(r!==topo&&r!==linha&&r.parentNode===caixa&&!r.classList.contains('szfx-r'))r.classList.add('szfx-r');
        /* subtítulos que o bloco único dispensa */
        var ls=caixa.querySelectorAll('.szfx-l');
        for(i=0;i<ls.length;i++)for(var e=ls[i].previousElementSibling;e&&e.tagName!=='UL';e=e.previousElementSibling)
          if(/^\s*(Envio a domic|Retirar em|Op[çc][õo]es de frete)/i.test(e.textContent)&&e.textContent.length<60)e.classList.add('szfx-x');
        var lb=caixa.querySelector('.js-product-shipping-label');if(lb)lb.classList.add('szfx-x');
      }

      /* estado pelo CEP */
      var cep=visivel?cepAtual(detalhe):'';
      if(cep){
        var st=zip&&zip.querySelector('strong');if(st&&/^\s*\d{8}\s*$/.test(st.textContent))st.textContent=cep.slice(0,5)+'-'+cep.slice(5);
        if(cep!==ultimoCep){ultimoCep=cep;var u=ufDoCep(cep),g='';try{g=localStorage.getItem('sz_frete_uf');}catch(e){}if(u&&(u!==ufAtual()||u!==g))usarUf(u); /* a loja pode lembrar o CEP sem o estado estar gravado */}
      }

      /* linha do frete grátis */
      var uf=(cep&&ufDoCep(cep))||ufAtual(),min=minimo(uf),x=valores(),b='',s='',pc=-1,ok=false;
      var preco=economico&&economico.querySelector('.szfx-p'),gratis=!!(preco&&preco.classList.contains('gr'));
      var antes=preco&&preco.querySelector('.szfx-d'),falso=false;
      if(/pedestal/i.test(txt(detalhe.querySelector('h1'))))s='Pedestais não participam do frete grátis.';
      else if(x.carrinho>0&&pedestalNoCarrinho()){s='Com pedestal no carrinho, o pedido não tem frete grátis.';falso=gratis&&!!antes;}
      else if(!cep){b=min?'Frete grátis para '+NOMES[uf]+' acima de R$ '+min+'.':'Frete grátis a partir de R$ 99.';s=' Digite o CEP para ver prazo e valor.';}
      else if(min&&gratis&&x.liquido>=min){ok=true;b='Frete grátis';s=' no envio Econômico para '+NOMES[uf];} /* só esta seleção já passa do mínimo: vale mesmo com itens no carrinho */
      else if(!min||!x.cheio||x.carrinho>0){b='Frete grátis para '+NOMES[uf]+' acima de R$ '+min;s=', já com os descontos.';}
      else if(x.liquido<min){
        b='Faltam '+brl(min-x.liquido);s=' para o frete grátis em '+NOMES[uf];pc=Math.max(4,Math.round(x.liquido/min*100));
        falso=gratis&&!!antes; /* a calculadora da página ignora o desconto; o carrinho cobra */
      }else{b='Frete grátis para '+NOMES[uf]+' acima de R$ '+min;s=', já com os descontos.';}
      por(linha.children[0],b);por(linha.children[1],s);
      if(linha.classList.contains('ok')!==ok)linha.classList.toggle('ok',ok);
      var bar=linha.children[2],vis=pc<0?'none':'';if(bar.style.display!==vis)bar.style.display=vis;
      if(pc>=0&&bar.getAttribute('data-p')!==String(pc)){bar.setAttribute('data-p',pc);bar.style.setProperty('--p',pc+'%');}
      if(preco&&preco.classList.contains('cheio')!==falso){if(falso)preco.setAttribute('data-p',antes.textContent.trim());preco.classList.toggle('cheio',falso);}

      /* quantidade, material ou medida mudou: refaz o cálculo com o mesmo CEP */
      var a=assinatura(),teima=false;
      if(novo){calculado=pedido;pendente=0;clearTimeout(ag3);ag3=0;} /* o resultado vale para o que foi pedido, não para o que está na tela agora */
      if(!fechado){clearTimeout(ag3);ag3=0;} /* cliente digitando o CEP: não calcula por conta própria */
      else if((a!==calculado||(teima=min&&economico&&!gratis&&x.liquido>=min&&refeito!==a&&!/pedestal/i.test(txt(detalhe.querySelector('h1')))))&&!ag3&&Date.now()>pendente)ag3=setTimeout(function(){
        /* teima: já passou do mínimo e a loja devolveu frete cobrado: confere mais uma vez, só uma */
        ag3=0;var c=detalhe.querySelector('.js-calculate-shipping');
        if(!c||!detalhe.querySelector('.js-shipping-list-item')||(assinatura()===calculado&&!teima))return;
        if(teima)refeito=assinatura();
        c.click();
      },900);
      var esp=Date.now()<pendente;if(caixa.classList.contains('calc')!==esp)caixa.classList.toggle('calc',esp);
    };
    var escolher=function(li){
      var c=codigo(li);if(!c)return;
      var nome=li.getAttribute('data-szn')||nomeOpcao(li);
      gravar({code:c,nome:nome,cep:cepAtual(detalhe),t:Date.now()});
      marcar();
      env('frete_produto_escolhido',{opcao:nome.slice(0,60)});
    };
    detalhe.addEventListener('click',function(e){
      if(!e.target||!e.target.closest||!e.target.closest('.js-calculate-shipping'))return;
      pedido=assinatura();calculado=pedido;pendente=Date.now()+8000;agendar();setTimeout(agendar,8100);
    },true);
    detalhe.addEventListener('click',function(e){
      var li=e.target&&e.target.closest?e.target.closest('.js-shipping-list-item'):null;
      if(!li||!detalhe.contains(li)||e.target.tagName==='INPUT'||e.target.closest('a,button'))return; /* INPUT: segundo clique que o label gera */
      escolher(li);
    });
    detalhe.addEventListener('keydown',function(e){
      if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('js-shipping-list-item')){e.preventDefault();escolher(e.target);}
    });
    var agendado=null;
    var agendar=function(){if(agendado)return;agendado=setTimeout(function(){agendado=null;try{marcar();}catch(e){if(window.console)console.error('[frete]',e);}},80);};
    ['input','change','click'].forEach(function(t){detalhe.addEventListener(t,function(){setTimeout(agendar,60);setTimeout(agendar,700);});});
    if(window.MutationObserver){
      new MutationObserver(agendar).observe(detalhe,{childList:true,subtree:true,characterData:true});
      var sub=document.querySelector('.js-cart-subtotal');if(sub)new MutationObserver(agendar).observe(sub,{childList:true,subtree:true,characterData:true});
      var mc=document.getElementById('modal-cart'),tinha=pedestalNoCarrinho();if(mc)new MutationObserver(function(){var t=pedestalNoCarrinho();if(t!==tinha){tinha=t;agendar();}}).observe(mc,{childList:true,subtree:true});
      var faixa=document.querySelector('.sz-fb');if(faixa)new MutationObserver(agendar).observe(faixa,{childList:true});
    }
    try{marcar();}catch(e){if(window.console)console.error('[frete]',e);}
  }

  /* ---------- CARRINHO (página e carrinho lateral) ---------- */
  var aplicado={},firme=0,tentativas=0;
  /* Comprar: a opção em destaque no produto é a que vale no carrinho, mesmo que já tenha sido usada antes */
  document.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    if(detalhe&&t.closest('.js-addtocart')&&detalhe.contains(t)){
      var li=detalhe.querySelector('.js-shipping-list-item.sz-fsel');
      if(li){gravar({code:codigo(li),nome:li.getAttribute('data-szn')||nomeOpcao(li),cep:cepAtual(detalhe),t:Date.now()});firme=Date.now()+10000;tentativas=0;}
      return;
    }
    /* cliente trocou no carrinho: vale a escolha dele, e o produto acompanha */
    if(!e.isTrusted||t.closest('.js-product-detail'))return;
    var l=t.closest('.js-shipping-list-item,label'),r=l&&l.querySelector('input[type=radio][name="option"][data-code]');
    if(!r)return;
    setTimeout(function(){
      if(!r.checked)return;
      firme=0;gravar({code:r.getAttribute('data-code'),nome:nomeOpcao(l),cep:cepAtual((r.closest('.js-shipping-calculator-response')||document).parentNode||document),t:Date.now(),usado:1});
      if(typeof agendar==='function')agendar();
    },0);
  },true);
  function preSelecionar(){
    var v=ler();if(!v||((v.usado||aplicado[v.code+v.t])&&(Date.now()>firme||tentativas>3)))return;
    var radios=document.querySelectorAll('input[type=radio][name="option"][data-code]');
    for(var i=0;i<radios.length;i++){
      var r=radios[i];
      if(r.closest('.js-product-detail'))continue;
      if(r.getAttribute('data-code')!==v.code)continue;
      var escopo=r.closest('.js-shipping-calculator-response')||document;
      var cep=cepAtual(escopo.parentNode||document);
      if(v.cep&&cep&&cep!==v.cep){aplicado[v.code+v.t]=1;return;}
      aplicado[v.code+v.t]=1;
      v.usado=1;gravar(v);
      if(!r.checked){
        tentativas++;
        var lab=r.closest('label')||r;
        lab.click();
        if(!r.checked){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));}
        env('frete_pre_selecionado_carrinho',{opcao:(v.nome||'').slice(0,60)});
      }
      return;
    }
  }
  if(window.MutationObserver){
    var ag2=null;
    new MutationObserver(function(){if(ag2)return;ag2=setTimeout(function(){ag2=null;preSelecionar();},150);})
      .observe(document.body,{childList:true,subtree:true});
  }
  setTimeout(preSelecionar,800);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);
  else iniciar();
})();

;window.__szShimOff&&window.__szShimOff();
