/* Gera dist/<pasta>.min.js a partir de src.js (+ style.css e vocabulario.txt, se existirem).
   Uso: npm i -D @babel/core @babel/preset-env terser csso  &&  node tools/build.js busca-sem-resultado */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const babel = require('@babel/core'), { minify } = require('terser'), csso = require('csso');
(async () => {
  const dir = process.argv[2]; if (!dir) throw new Error('informe a pasta');
  const rd = f => { const p = path.join(dir, f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; };
  let s = rd('src.js');
  s = s.replace('__VOC__', rd('vocabulario.txt').trim().replace(/\s+/g, ' '));
  s = s.replace("'__CSS__'", JSON.stringify(csso.minify(rd('style.css')).css));
  const es5 = babel.transformSync(s, { presets: [['@babel/preset-env', { targets: 'defaults, not dead', modules: false }]], comments: false }).code;
  const out = (await minify(es5, { compress: { passes: 2 }, mangle: true, format: { comments: false, ascii_only: true } })).code;
  const file = path.join(dir, 'dist', path.basename(dir) + '.min.js');
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, out);
  const sri = 'sha384-' + crypto.createHash('sha384').update(out).digest('base64');
  console.log(file, out.length, 'bytes', '\n' + sri);
})();
