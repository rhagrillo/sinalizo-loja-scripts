"""Gera gtm/<slug>.js a partir do backup das tags do GTM (gtm/_backup-gtm-v107.json).
Cada arquivo reproduz a tag na mesma ordem: <style> vira injeção de CSS e <script> roda no escopo global
(como no GTM). Uma proteção faz DOMContentLoaded/load registrados depois do carregamento rodarem na hora.
Uso: python3 tools/gtm-migrate.py   (imprime o integrity de cada arquivo)"""
import json, re, hashlib, base64, os
B = json.load(open('gtm/_backup-gtm-v107.json'))
MAP = {  # nome da tag (início) -> (arquivo, índices de <script> que ficam no GTM)
  'Produto - previa ao vivo': ('previa-ao-vivo', []),
  'Produto - estudio modelo B': ('estudio-modelo-b', [0]),   # 1º script = cortina (fica inline)
  'Busca - sugestoes por tema': ('busca-sugestoes-tema', []),
  'Painel de temas na lateral': ('painel-temas-lateral', []),
  'Produto - regras de condominio': ('regras-condominio', []),
  'Produto - campo CONTEUDO': ('campo-conteudo', []),
  'Produto - opcoes de frete clicaveis': ('frete-opcoes-produto', []),
  'Pagina 404': ('pagina-404', []),
}
PRE = """(function(){var d=document,w=window;if(w.__szShim)return;w.__szShim=1;var A=d.addEventListener,W=w.addEventListener;
d.addEventListener=function(t,f,o){if(t==='DOMContentLoaded'&&d.readyState!=='loading'){setTimeout(function(){try{f.call(d,new Event(t))}catch(e){console.error(e)}},0);return}return A.call(d,t,f,o)};
w.addEventListener=function(t,f,o){if(t==='load'&&d.readyState==='complete'){setTimeout(function(){try{f.call(w,new Event(t))}catch(e){console.error(e)}},0);return}return W.call(w,t,f,o)};
w.__szShimOff=function(){d.addEventListener=A;w.addEventListener=W;w.__szShim=0}})();
"""
POST = "\n;window.__szShimOff&&window.__szShimOff();\n"
out = {}
for t in B['tags']:
    for pre,(slug,keep) in MAP.items():
        if not t['name'].startswith(pre): continue
        parts = re.findall(r'<(script|style)\b([^>]*)>([\s\S]*?)</\1>', t['html'], re.I)
        js = [f"/* Migrado da tag do GTM \"{t['name']}\" (versão 107). Não editar o GTM: editar aqui. */\n", PRE]
        inline, si = [], -1
        for kind, attrs, body in parts:
            if kind.lower() == 'style':
                js.append("(function(c){var s=document.createElement('style');s.setAttribute('data-sz','%s');s.textContent=c;(document.head||document.documentElement).appendChild(s)})(%s);\n" % (slug, json.dumps(body)))
            else:
                si += 1
                if si in keep: inline.append(f'<script>{body}</script>'); continue
                js.append(body.strip().rstrip(';') + ';\n')
        js.append(POST)
        code = ''.join(js)
        open(f'gtm/{slug}.js', 'w').write(code)
        sri = 'sha384-' + base64.b64encode(hashlib.sha384(code.encode()).digest()).decode()
        out[slug] = {'tag': t['name'], 'bytes': len(code.encode()), 'integrity': sri, 'inline': inline}
json.dump(out, open('gtm/manifest.json', 'w'), ensure_ascii=False, indent=1)
for k, v in out.items(): print(k, v['bytes'], v['integrity'], 'inline:', len(v['inline']))
