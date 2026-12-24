// Ember and Berry visit each other. A guest is drawn with the drawing code of its own app, taken out of that app's page into a file that is only loaded for visits.
// Run "node scripts/build-duo.mjs" after every change to the drawing code in index.html or berry/index.html, or to duo/scene.js. With --check it only says whether the files are up to date.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const args = process.argv.slice(2), check = args.includes('--check'), root = (args.find(a => !a.startsWith('--')) || '.') + '/';
const read = f => readFileSync(root + f, 'utf8');
// Everything from the first drawing helper to the end of ART. It needs nothing else from the page.
function art(page, key) {
  const lines = read(page).split('\n');
  const from = lines.findIndex(l => l.startsWith('function hash('));
  const mid = lines.findIndex((l, i) => i > from && l.startsWith('const ART='));
  const to = lines.findIndex((l, i) => i > mid && l.startsWith('return{dress,'));
  if (from < 0 || mid < 0 || to < 0) throw new Error('No drawing code found in ' + page);
  return `// Made by scripts/build-duo.mjs out of ${page}. Change it there.\n(window.DUO=window.DUO||{}).${key}=(()=>{\n${lines.slice(from, to + 1).join('\n')}\nreturn{COMET,ART,ST}})();\n`;
}
const out = { 'duo/berry.js': art('berry/index.html', 'B'), 'berry/duo/ember.js': art('index.html', 'E'), 'berry/duo/scene.js': read('duo/scene.js') };
let old = 0;
for (const [file, text] of Object.entries(out)) {
  if (existsSync(root + file) && read(file) === text) continue;
  old++;
  if (check) { console.log(file + ' is out of date'); continue; }
  mkdirSync(root + file.slice(0, file.lastIndexOf('/')), { recursive: true });
  writeFileSync(root + file, text);
  console.log(file, Math.round(text.length / 1024) + ' KB');
}
if (!old) console.log('Up to date');
if (check && old) process.exit(1);
