// Copie l'application web (../index.html, manifest, sw.js, icônes) dans app/ avant l'empaquetage.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', '..');
const dst = path.join(__dirname, '..', 'app');
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'icons']) {
  fs.cpSync(path.join(src, f), path.join(dst, f), { recursive: true });
}
console.log('app/ prêt');
