// Step 1 of 2: pulls the drawing code out of index.html and writes the icon flame's pixels to flame.json. Run: node scripts/icons/dump.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..'),s=fs.readFileSync(path.join(root,'index.html'),'utf8');
const a=s.indexOf('// ---------- pixel drawing ----------'),b=s.indexOf('// ---------- animation ----------');
const forms=s.match(/const FORMS=\[[\s\S]*?\];/)[0],lines=s.match(/const LINES=\{[\s\S]*?\n\};/)[0];
const out=new Function(forms+lines+s.slice(a,b)+`
  const sp=spr('sun',2),p=face(sp,'fierce','none',null,0,0);
  return{sprite:p,eye:sp.R.eye,out:sp.R.out,stage:frame(sp,{sy:1.12,sx:1.12}).map(r=>r.map(c=>c==='shadow'?null:c))}`)();
fs.writeFileSync(path.join(__dirname,'flame.json'),JSON.stringify(out));
