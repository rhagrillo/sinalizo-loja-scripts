/* Migrado da tag do GTM "Pagina 404 - busca, categorias e sugestoes + GA4" (versão 107). Não editar o GTM: editar aqui. */
(function(){var d=document,w=window;if(w.__szShim)return;w.__szShim=1;var A=d.addEventListener,W=w.addEventListener;
d.addEventListener=function(t,f,o){if(t==='DOMContentLoaded'&&d.readyState!=='loading'){setTimeout(function(){try{f.call(d,new Event(t))}catch(e){console.error(e)}},0);return}return A.call(d,t,f,o)};
w.addEventListener=function(t,f,o){if(t==='load'&&d.readyState==='complete'){setTimeout(function(){try{f.call(w,new Event(t))}catch(e){console.error(e)}},0);return}return W.call(w,t,f,o)};
w.__szShimOff=function(){d.addEventListener=A;w.addEventListener=W;w.__szShim=0}})();
(function(){
function sz404(){
  if(!document.body||!document.body.classList.contains('template-404')||document.getElementById('sz404'))return;
  document.title='Página não encontrada | Sinalizo';
  var path=location.pathname;
  var ev={pagina_404_url:path,pagina_404_origem:document.referrer||'(direto)'};var tries=0;
  (function envia(){if(typeof window.gtagTN==='function'){try{window.gtagTN('event','pagina_404',ev);}catch(e){}return;}if(++tries<20){setTimeout(envia,500);}else{(window.dataLayer=window.dataLayer||[]).push({event:'pagina_404',params:ev});}})();
  var seg=path.split('/').filter(Boolean).pop()||'';
  var stop={placa:1,placas:1,sinalizacao:1,de:1,da:1,do:1,das:1,dos:1,para:1,com:1,em:1,produtos:1,copia:1,variacao:1,modelo:1,acm:1,psai:1,ou:1,the:1};
  var terms=[];
  try{terms=decodeURIComponent(seg).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(function(w){return w.length>2&&!stop[w]&&!/^\d+$/.test(w)&&!/^(ml|st|qd|onu)\d+$/.test(w);}).slice(0,3);}catch(e){}
  var q=terms.join(' ');
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  var cats=[['Condomínios','/placas-para-condominios/'],['Placas Personalizadas','/placas-personalizadas/'],['Setores','/setores/'],['Estacionamento','/estacionamento/'],['Lixo','/lixo/'],['Trânsito','/transito/'],['Acessórios','/acessorios/']];
  var chip='display:inline-block;border:1px solid #d9d9d9;border-radius:999px;padding:6px 14px;margin:0 8px 8px 0;color:inherit;text-decoration:none;background:#fff';
  var box=document.createElement('div');
  box.id='sz404';
  box.style.cssText='margin:4px 0 28px';
  box.innerHTML='<p style="margin:0 0 12px">Essa página mudou de lugar ou não existe mais. Mas temos mais de 2.000 modelos de placas: vamos achar a sua?</p>'+
    '<form action="/search/" method="get" style="display:flex;gap:8px;max-width:560px;margin:0 0 16px">'+
      '<input type="search" name="q" class="form-control" value="'+esc(q)+'" placeholder="O que você procura? Ex.: garagem, piscina, setor" aria-label="Buscar placas" style="flex:1">'+
      '<button type="submit" class="btn btn-primary">Buscar</button></form>'+
    '<div style="margin:0 0 4px;opacity:.75">Ou navegue pelas categorias:</div>'+
    '<div>'+cats.map(function(c){return '<a href="'+c[1]+'" style="'+chip+'">'+c[0]+'</a>';}).join('')+'</div>';
  var h2=document.querySelector('h2');
  if(h2&&/não existe/.test(h2.textContent)){h2.textContent='Não encontramos esta página';h2.parentNode.insertBefore(box,h2.nextSibling);}
  else{var h1=document.querySelector('h1');(h1&&h1.parentNode?h1.parentNode:document.body).appendChild(box);}
  if(!q)return;
  var intro=[].slice.call(document.querySelectorAll('p,div,span')).filter(function(e){return /Talvez você se interesse/.test(e.textContent)&&e.children.length===0;})[0];
  var first=document.querySelector('.js-item-product');
  var grid=first&&first.parentElement;
  if(!grid)return;
  var busca=function(qq){return fetch('/search/?q='+encodeURIComponent(qq),{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){return [].slice.call(new DOMParser().parseFromString(t,'text/html').querySelectorAll('.js-item-product')).slice(0,10);});};
  var tenta=function(n){var qq=terms.slice(0,n).join(' ');return busca(qq).then(function(items){if(items.length>=4||n<=1)return {qq:qq,items:items};return tenta(n-1);});};
  tenta(Math.min(2,terms.length)).then(function(res){
    var items=res.items;q=res.qq;
    if(!items.length)return;
    [].slice.call(grid.querySelectorAll('.js-item-product')).forEach(function(e){e.remove();});
    items.forEach(function(it){var n=document.importNode(it,true);n.classList.add('is-inViewport');n.style.opacity='1';[].slice.call(n.querySelectorAll('img')).forEach(function(i){i.style.opacity='1';i.classList.add('lazyloaded');});grid.appendChild(n);});
    if(intro)intro.textContent='Talvez seja uma destas:';
    var more=document.createElement('div');
    more.style.cssText='text-align:center;margin:8px 0 24px';
    more.innerHTML='<a class="btn btn-secondary" href="/search/?q='+encodeURIComponent(q)+'">Ver mais resultados da busca</a>';
    grid.parentNode.insertBefore(more,grid.nextSibling);
  }).catch(function(){});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',sz404);}else{sz404();}
})();

;window.__szShimOff&&window.__szShimOff();
