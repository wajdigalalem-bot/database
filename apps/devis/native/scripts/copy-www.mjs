// Copie l'application web (../index.html, manifest, sw.js, icônes) dans www/ pour Capacitor.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..');        // apps/devis
const dst = join(here, '..', 'www');       // apps/devis/native/www

rmSync(dst, { recursive: true, force: true });
mkdirSync(dst, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'icons']) {
  if (!existsSync(join(src, f))) throw new Error('Fichier manquant : ' + f);
  cpSync(join(src, f), join(dst, f), { recursive: true });
}
console.log('www/ prêt :', dst);
