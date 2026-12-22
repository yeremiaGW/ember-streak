// Step 1 of 2: pulls the drawing code out of index.html and writes the icon Ember's pixels to flame.json. Run: node scripts/icons/dump.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..'),s=fs.readFileSync(path.join(root,'index.html'),'utf8');
const a=s.indexOf('const COMET=(()=>{'),b=s.indexOf('// Draws a stage frame at u screen pixels');
const out=new Function(s.slice(a,b)+`
  const p=COMET.still('sun',3); // Blaze, level 10
  return{sprite:p,eye:'#170d12',out:COMET.PAL.sun.r,stage:p}`)();
fs.writeFileSync(path.join(__dirname,'flame.json'),JSON.stringify(out));
