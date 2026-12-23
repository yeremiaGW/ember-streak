'use strict';
// every sung or struck note of a score, laid over each other: which semitone clashes last longer than a passing note?
const file=process.argv[2],M=require('./ins.js'),{I,Desk,SR}=M,ev=[],tag=new WeakMap();
const hz=f=>69+12*Math.log2(f/440),N=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'],nm=m=>N[((Math.round(m)%12)+12)%12]+(Math.floor(Math.round(m)/12)-1);
const fake=n=>{const x=new Float32Array(Math.max(8,Math.round(n*SR/50)));return x};
const wrap=(k,f)=>{const o=I[k];if(!o)return;I[k]=(...a)=>{const r=[new Float32Array(16),new Float32Array(16)],one=new Float32Array(16),notes=f(...a);const out=['choir','pad','str','horn','braam','fwoosh','boom'].includes(k)?r:one;tag.set(out,{k,notes});if(Array.isArray(out))for(const c of out)tag.set(c,{k,notes});return out}};
const arr=x=>Array.isArray(x)?x:[x];
wrap('cow',(m,o={})=>[[m,0,o.d||.3]]);wrap('pad',(L,d)=>arr(L).map(m=>[m,0,d]));wrap('choir',(L,d)=>arr(L).map(m=>[m,0,d]));wrap('str',(L,d)=>arr(L).map(m=>[m,0,typeof d==='number'?d:1]));wrap('horn',(L,d)=>arr(L).map(m=>[m,0,typeof d==='number'?d:1]));wrap('braam',(L,d)=>arr(L).map(m=>[m,0,typeof d==='number'?d:1]));wrap('reese',(m,d)=>[[m,0,d]]);wrap('harp',(m,o)=>[[m,0,.4]]);wrap('pizz',(m,o)=>[[m,0,.25]]);wrap('spic',(m,o)=>[[m,0,.2]]);wrap('b808',(L,d)=>L.map(([t,m],i)=>[m,t,i+1<L.length?L[i+1][0]:d]));
for(const k of Object.keys(I))if(!['cow','pad','choir','str','horn','braam','reese','harp','pizz','spic','b808'].includes(k)){const o=I[k];if(typeof o==='function')I[k]=(...a)=>{try{return o(...a)}catch(e){return new Float32Array(16)}}}
const add=Desk.prototype.add;Desk.prototype.add=function(t,x,o){const g=x&&(tag.get(x)||(Array.isArray(x)&&tag.get(x[0])));if(g)for(const[m,a,b]of g.notes)if(typeof m==='number')ev.push({k:g.k,m,a:t+a,b:t+b,v:(o&&o.v)||1});return this};
const X=require('./mixdown.js');X.save=()=>{};
const fs=require('fs'),wr=fs.writeFileSync;fs.writeFileSync=()=>{};require(file);fs.writeFileSync=wr;
console.log(file,ev.length,'notes',[...new Set(ev.map(e=>e.k))].join(' '));
const out=new Map();for(let i=0;i<ev.length;i++)for(let j=i+1;j<ev.length;j++){const p=ev[i],q=ev[j],o=Math.min(p.b,q.b)-Math.max(p.a,q.a);if(o<.11)continue;const d=Math.abs(p.m-q.m),c=((Math.round(d)%12)+12)%12;if((c===1||c===11)&&Math.abs(d-Math.round(d))<.3&&d<30){const t=Math.max(p.a,q.a),k=t.toFixed(2)+nm(p.m)+nm(q.m);if(!out.has(k))out.set(k,`${t.toFixed(2)} for ${o.toFixed(2)}s  ${p.k} ${nm(p.m)} (${p.v.toFixed(2)}) / ${q.k} ${nm(q.m)} (${q.v.toFixed(2)})`)}}
console.log([...out.values()].sort((a,b)=>parseFloat(a)-parseFloat(b)).slice(0,60).join('\n')||'no clashes');
