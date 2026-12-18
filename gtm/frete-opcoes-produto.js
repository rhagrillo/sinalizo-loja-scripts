/* Migrado da tag do GTM "Produto - opcoes de frete clicaveis + pre-selecao no carrinho" (versão 107). Não editar o GTM: editar aqui. */
(function(){var d=document,w=window;if(w.__szShim)return;w.__szShim=1;var A=d.addEventListener,W=w.addEventListener;
d.addEventListener=function(t,f,o){if(t==='DOMContentLoaded'&&d.readyState!=='loading'){setTimeout(function(){try{f.call(d,new Event(t))}catch(e){console.error(e)}},0);return}return A.call(d,t,f,o)};
w.addEventListener=function(t,f,o){if(t==='load'&&d.readyState==='complete'){setTimeout(function(){try{f.call(w,new Event(t))}catch(e){console.error(e)}},0);return}return W.call(w,t,f,o)};
w.__szShimOff=function(){d.addEventListener=A;w.addEventListener=W;w.__szShim=0}})();
(function(c){var s=document.createElement('style');s.setAttribute('data-sz','frete-opcoes-produto');s.textContent=c;(document.head||document.documentElement).appendChild(s)})("\n.js-product-detail .js-shipping-list-item{cursor:pointer;transition:border-color .15s,box-shadow .15s}\n.js-product-detail .js-shipping-list-item:hover{border-color:#bdbdbd!important}\n.js-product-detail .js-shipping-list-item.sz-fsel{border-color:#2e9e44!important;box-shadow:0 0 0 1px #2e9e44 inset;background:#f4fbf5!important}\n.js-product-detail .js-shipping-list-item .radio-button-icons-container{display:none!important}\n.js-product-detail .js-shipping-list-item.sz-fsel{position:relative}\n.js-product-detail .js-shipping-list-item.sz-fsel:after{content:\"\\2713  Escolhido\";position:absolute;right:14px;bottom:8px;font-size:11px;font-weight:700;color:#2e9e44}\n.sz-fmsg{margin:8px 0 14px;padding:8px 10px;border-radius:8px;background:#f4fbf5;border:1px solid #cfe8d4;color:#1a1a1a;font-size:13px;line-height:1.4}\n.sz-fmsg b{color:#2e9e44}\n.sz-fdica{margin:0 0 8px;color:#666;font-size:12px}\n");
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
  /* ---------- PÁGINA DO PRODUTO ---------- */
  var detalhe=document.querySelector('.js-product-detail');
  if(detalhe){
    var marcar=function(){
      var lb=detalhe.querySelector('.js-product-shipping-label');
      if(lb&&!/de frete:/.test(lb.textContent))lb.innerHTML='<strong>Opções de frete:</strong>';
      var v=ler();var itens=detalhe.querySelectorAll('.js-shipping-list-item');
      var achou=null;
      for(var i=0;i<itens.length;i++){
        var on=!!(v&&codigo(itens[i])===v.code);
        itens[i].classList.toggle('sz-fsel',on);
        if(on)achou=itens[i];
      }
      var lista=itens.length?itens[0].parentNode:null;
      if(lista){
        var dica=lista.parentNode.querySelector('.sz-fdica');
        if(!dica){dica=document.createElement('div');dica.className='sz-fdica';lista.parentNode.insertBefore(dica,lista);}
        dica.textContent=achou?'':'Escolha a opção de frete que preferir. Ela já vai marcada no carrinho.';
        dica.style.display=achou?'none':'';
        var msg=detalhe.querySelector('.sz-fmsg');
        if(msg){msg.parentNode.removeChild(msg);}
      }
    };
    detalhe.addEventListener('click',function(e){
      var li=e.target&&e.target.closest?e.target.closest('.js-shipping-list-item'):null;
      if(!li||!detalhe.contains(li))return;
      if(e.target.closest('a,button'))return;
      var c=codigo(li);if(!c)return;
      gravar({code:c,nome:nomeOpcao(li),cep:cepAtual(detalhe),t:Date.now()});
      marcar();
      env('frete_produto_escolhido',{opcao:nomeOpcao(li).slice(0,60)});
    });
    if(window.MutationObserver){
      var agendado=null;
      new MutationObserver(function(){if(agendado)return;agendado=setTimeout(function(){agendado=null;marcar();},80);})
        .observe(detalhe,{childList:true,subtree:true});
    }
    marcar();
  }

  /* ---------- CARRINHO (página e carrinho lateral) ---------- */
  var aplicado={};
  function preSelecionar(){
    var v=ler();if(!v||v.usado||aplicado[v.code+v.t])return;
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
