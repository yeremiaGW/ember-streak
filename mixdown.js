'use strict';
// from the desk to a finished stereo track
const M=require('./ins.js'),{SR,TAU,PI,exp,abs,mn,mx,cl,sin,tanh,verb,echo,limit,glue,smooth,lp,hp,bp,plus,db}=M;
// a volume line: [[seconds, volume], …], straight between the points
const line=(P,n)=>{const g=new Float32Array(n);let k=0;for(let i=0;i<n;i++){const t=i/SR;while(k<P.length-1&&t>=P[k+1][0])k++;const a=P[k],b=P[k+1];g[i]=!b||t<a[0]?a[1]:a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])}return g};
const times=(X,g)=>{for(const x of X)for(let i=0;i<x.length;i++)x[i]*=g[i]};
const into=(A,B,v=1)=>{for(const c of[0,1]){const a=A[c],b=B[c];for(let i=0;i<a.length;i++)a[i]+=b[i]*v}return A};
// bass that a phone speaker can't play is told by its overtones
const harm=([L,R],v=.5)=>{const n=L.length,m=new Float32Array(n);for(let i=0;i<n;i++)m[i]=(L[i]+R[i])*.5;const lo=lp(m,130,.7),h=new Float32Array(n);for(let i=0;i<n;i++){const x=lo[i];h[i]=tanh(x*5)*.55+abs(tanh(x*3.2))*.75}const y=lp(hp(hp(h,240,.7),240,.7),1500,.7);for(let i=0;i<n;i++){L[i]+=y[i]*v;R[i]+=y[i]*v}};
const shelf=([L,R],f,gdb)=>{const g=db(gdb)-1;for(const x of[L,R]){const h=hp(x,f,.6);for(let i=0;i<x.length;i++)x[i]+=h[i]*g}};
// a bell or a shelf: [kind, frequency, dB, width]
const eq=(X,L)=>{for(const[k,f,g,q=.7]of L)for(let c=0;c<2;c++){const x=X[c],y=k==='low'?lp(x,f,q):k==='high'?hp(x,f,q):bp(x,f,q),a=db(g)-1;for(let i=0;i<x.length;i++)x[i]+=y[i]*a}return X};
const mono=([L,R],f)=>{const s=new Float32Array(L.length);for(let i=0;i<s.length;i++)s[i]=(L[i]-R[i])*.5;const h=hp(s,f,.7);for(let i=0;i<s.length;i++){const m=(L[i]+R[i])*.5;L[i]=m+h[i];R[i]=m-h[i]}};
// the reverbs run next to each other, one thread each
const {Worker,isMainThread,parentPort,workerData}=require('worker_threads');
if(!isMainThread&&workerData&&workerData.verb){const r=M.verb(workerData.verb,workerData.o);parentPort.postMessage(r,[r[0].buffer,r[1].buffer])}
const far=(x,o)=>new Promise((ok,no)=>{const w=new Worker(__filename,{workerData:{verb:x,o}});w.once('message',ok);w.once('error',no)});
// one track with its reverbs
exports.stem=async(D,k,{hall={},room={},ech={},rh=1,rr=1,re=1}={})=>{const o=D.bus(k),out=[o[0].slice(),o[1].slice()];if(D.b[k+'.echo']){const e=echo(D.bus(k+'.echo'),ech);into(out,e,re);if(D.b[k+'.hall'])into(D.bus(k+'.hall'),e,.25)}
 const[h,r]=await Promise.all([D.b[k+'.hall']?far(D.bus(k+'.hall'),{rt:2.6,damp:4800,size:1.25,pre:.024,...hall}):null,D.b[k+'.room']?far(D.bus(k+'.room'),{rt:.7,damp:6500,size:.55,pre:.006,seed:9,...room}):null]);if(h)into(out,h,rh);if(r)into(out,r,rr);return out};
exports.master=(X,{hs=0,ls=0,drive=1,ex=.5,glueTh=.22,ratio=1.8,top=.89,gain=1}={})=>{for(const c of[0,1])X[c]=hp(X[c],27,.7);if(ex)harm(X,ex);mono(X,130);if(hs)shelf(X,3800,hs);glue(X,{th:glueTh,ratio});for(const x of X)for(let i=0;i<x.length;i++)x[i]=tanh(x[i]*gain*drive)/drive;return limit(X,top)};
// the same for tracks that are played side by side: every step is worked out on their sum and shared between them, so together they are exactly what master() makes of the sum
exports.masterSplit=(S,{hs=0,drive=1,ex=.5,glueTh=.22,ratio=1.8,top=.89,gain=1}={})=>{const n=S[0][0].length,sum=()=>{const o=[new Float32Array(n),new Float32Array(n)];for(const s of S)into(o,s);return o};
 for(const s of S)for(const c of[0,1])s[c]=hp(s[c],27,.7);
 if(ex){const a=sum(),b=a.map(x=>x.slice());harm(b,ex);const a_=1-exp(-1/(.03*SR)),E=S.map(s=>{const m=new Float32Array(n);for(let i=0;i<n;i++)m[i]=(s[0][i]+s[1][i])*.5;const l=lp(m,130,.7);let e=0;for(let i=0;i<n;i++){e+=(l[i]*l[i]-e)*a_;l[i]=e}return l});
  S.forEach((s,k)=>{for(let i=0;i<n;i++){let t=1e-12;for(const e of E)t+=e[i];const w=(E[k][i]+1e-12/S.length)/t;for(const c of[0,1])s[c][i]+=(b[c][i]-a[c][i])*w}})}
 for(const s of S){mono(s,130);if(hs)shelf(s,3800,hs)}
 const a=sum(),b=a.map(x=>x.slice());glue(b,{th:glueTh,ratio});for(const x of b)for(let i=0;i<n;i++)x[i]=tanh(x[i]*gain*drive)/drive;const G=limit(b,top);
 for(const s of S)for(const c of[0,1])for(let i=0;i<n;i++)s[c][i]*=abs(a[c][i])>1e-6?b[c][i]/a[c][i]:G[i]*gain;return G};
Object.assign(exports,{line,times,into,harm,shelf,eq});
// keep the unmixed tracks on disk, so the balance can be changed without playing everything again
const fs=require('fs');
exports.save=(D,f)=>{const K=Object.keys(D.b);fs.writeFileSync(f+'.json',JSON.stringify({n:D.n,K}));const h=fs.openSync(f+'.raw','w');for(const k of K)for(const c of D.b[k])fs.writeSync(h,Buffer.from(c.buffer,c.byteOffset,c.byteLength));fs.closeSync(h)};
exports.load=f=>{const{n,K}=JSON.parse(fs.readFileSync(f+'.json')),b=fs.readFileSync(f+'.raw'),D=new M.Desk(n/SR);D.n=n;let o=0;for(const k of K){D.b[k]=[0,1].map(()=>{const x=new Float32Array(n);Buffer.from(x.buffer).set(b.subarray(o,o+n*4));o+=n*4;return x})}return D};
