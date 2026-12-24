// Copies the web app (served from the repo root by GitHub Pages) into www/ for the Android build.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
const files = ['index.html', 'manifest.webmanifest', 'sw.js', 'fonts', 'icons', 'film', 'duo', 'journey', 'four'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) cpSync(f, 'www/' + f, { recursive: true });
console.log('www/ ready');
