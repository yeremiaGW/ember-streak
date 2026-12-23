'use strict';
// ---------- a small sound workshop: clips are plain arrays, every tool takes one and gives one back ----------
const SR=44100,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,exp=Math.exp,tanh=Math.tanh,abs=Math.abs,mn=Math.min,mx=Math.max,PI=Math.PI;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,midi=n=>440*2**((n-69)/12),fv=f=>typeof f==='function'?f:()=>f,db=v=>10**(v/20);
let SEED=12345;const rng=(s=SEED+=7919)=>{s=(s^0x9e3779b9)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}};
const buf=d=>new Float32Array(mx(1,Math.ceil(d*SR)));
// ---- sources
const noise=(d,s)=>{const b=buf(d),r=rng(s);for(let i=0;i<b.length;i++)b[i]=r()*2-1;return b};
// brown-ish noise for rumble
const brown=(d,s)=>{const b=noise(d,s);let v=0;for(let i=0;i<b.length;i++){v=v*.995+b[i]*.1;b[i]=v}return b};
const sine=(d,f,ph=0)=>{const b=buf(d),g=fv(f);let p=ph,w=0;for(let i=0;i<b.length;i++){if(!(i&15))w=TAU*g(i/SR)/SR;p+=w;b[i]=sin(p)}return b};
// several saws (or pulses) that drift a little against each other
const saws=(d,f,{n=1,det=0,vib=0,vr=5.2,vd=.25,s,pw=0,drift=0,sub=0}={})=>{const b=buf(d),g=fv(f),R=rng(s),k=1/Math.sqrt(n);for(let v=0;v<n;v++){let p=R(),dt=0;const c=n>1?((v/(n-1))*2-1)*det+(R()-.5)*det*.35:(R()-.5)*det,vp=R()*TAU,vf=vr*(.92+R()*.16),dp=R()*TAU,df=.3+R()*.5,am=.85+R()*.3;
  for(let i=0;i<b.length;i++){if(!(i&15)){const t=i/SR;dt=g(t)*2**((c+vib*cl((t-vd)/.4)*sin(TAU*vf*t+vp)+drift*sin(TAU*df*t+dp))/1200)/SR}p+=dt;if(p>=1)p-=1;
   let x=2*p-1;if(p<dt){const t=p/dt;x-=t+t-t*t-1}else if(p>1-dt){const t=(p-1)/dt;x-=t*t+t+t+1}
   if(pw){let q=p+pw;if(q>=1)q-=1;let y=2*q-1;if(q<dt){const t=q/dt;y-=t+t-t*t-1}else if(q>1-dt){const t=(q-1)/dt;y-=t*t+t+t+1}x-=y}
   b[i]+=x*k*am}}return b};
const fm=(d,f,ratio,idx,ph=0)=>{const b=buf(d),g=fv(f),I=fv(idx);let p=ph,q=0,w=0,x=0;for(let i=0;i<b.length;i++){if(!(i&7)){w=TAU*g(i/SR)/SR;x=I(i/SR)}p+=w;q+=w*ratio;b[i]=sin(p+x*sin(q))}return b};
// a struck thing: every mode is [frequency, loudness, seconds until it is 60 dB down]
const modal=(d,M,{det=0,s}={})=>{const b=buf(d),R=rng(s);for(const[f0,a,t60]of M){const f=f0*(1+(R()-.5)*det);if(f>SR*.46)continue;const w=TAU*f/SR,r=10**(-3/(t60*SR)),c=cos(w)*r,z=sin(w)*r;let x=0,y=a;const N=mn(b.length,Math.ceil(t60*1.2*SR));for(let i=0;i<N;i++){const nx=x*c+y*z;y=y*c-x*z;x=nx;b[i]+=x}}return b};
// a plucked string
const pluck=(d,f,{bright=.6,t60=1.6,s}={})=>{const b=buf(d),L=SR/f-.5,n=Math.floor(L),fr=L-n,D=new Float32Array(n+2),R=rng(s);let lp=0;for(let i=0;i<=n;i++){lp+=(R()*2-1-lp)*bright;D[i]=lp}const g=10**(-3/(t60*f));let k=0,p=0;for(let i=0;i<b.length;i++){const a=D[k],c=D[(k+1)%(n+1)],y=a*(1-fr)+c*fr;b[i]=y;const o=(y*.5+p*.5)*g;p=y;D[k]=o;k=(k+1)%(n+1)}return b};
// ---- filters: a state variable filter whose frequency may move
const flt=(x,type,f,q=.71)=>{const F=fv(f),Q=fv(q),b=new Float32Array(x.length);let a=0,c=0,g=0,k=1,a1=0,a2=0,a3=0;const T=type==='lp'?0:type==='bp'?1:type==='hp'?2:3;for(let i=0;i<x.length;i++){if(!(i&15)){const t=i/SR;g=Math.tan(PI*cl(F(t),12,SR*.47)/SR);k=1/Q(t);a1=1/(1+g*(g+k));a2=g*a1;a3=g*a2}const v3=x[i]-c,v1=a1*a+a2*v3,v2=c+a2*a+a3*v3;a=2*v1-a;c=2*v2-c;b[i]=T===0?v2:T===1?v1*k:T===2?x[i]-k*v1-v2:x[i]-k*v1}return b};
const lp=(x,f,q)=>flt(x,'lp',f,q),hp=(x,f,q)=>flt(x,'hp',f,q),bp=(x,f,q=1)=>flt(x,'bp',f,q);
// ---- shapes
const each=(x,f)=>{for(let i=0;i<x.length;i++)x[i]=f(x[i],i/SR,i);return x};
// a: attack, d: 60 dB down after so many seconds, h: how long it holds first
const ad=(x,a,d,{h=0,p=1}={})=>{const n=a*SR,H=(a+h)*SR,k=6.91/(d*SR);for(let i=0;i<x.length;i++){let e=i<n?(p===1?.5-.5*cos(PI*i/n):(i/n)**p):i<H?1:exp(-(i-H)*k);x[i]*=e}const z=mn(x.length,220);for(let i=0;i<z;i++)x[x.length-1-i]*=i/z;return x};
// attack, a level to hold, release at the end
const asr=(x,a,r)=>{const n=a*SR,m=r*SR,N=x.length;for(let i=0;i<N;i++){const u=i<n?.5-.5*cos(PI*i/n):1,v=N-i<m?.5-.5*cos(PI*(N-i)/m):1;x[i]*=u*v}return x};
const rise=(x,k=5,end=.012)=>{const N=x.length,e=end*SR;for(let i=0;i<N;i++){const u=i/N;x[i]*=(exp(k*u)-1)/(exp(k)-1)*mn(1,(N-i)/e)}return x};
const gain=(x,g)=>{const G=fv(g);if(typeof g==='function'){for(let i=0;i<x.length;i++)x[i]*=G(i/SR)}else for(let i=0;i<x.length;i++)x[i]*=g;return x};
const sat=(x,g=2,b=0)=>{const n=1/tanh(g),o=tanh(b*g);for(let i=0;i<x.length;i++)x[i]=(tanh((x[i]+b)*g)-o)*n;return x};
const crush=(x,rate=8000,bits=6)=>{const st=SR/rate,q=2**(bits-1);let h=0,c=0;for(let i=0;i<x.length;i++){if(c<=0){h=Math.round(x[i]*q)/q;c+=st}c--;x[i]=h}return x};
const plus=(...L)=>{const n=mx(...L.map(x=>x.length)),b=new Float32Array(n);for(const x of L)for(let i=0;i<x.length;i++)b[i]+=x[i];return b};
const rev=x=>x.slice().reverse();
const peak=x=>{let m=0;for(let i=0;i<x.length;i++)m=mx(m,abs(x[i]));return m};
const norm=(x,p=1)=>gain(x,p/(peak(x)||1));
// ---- the desk
class Desk{constructor(sec){this.n=Math.ceil(sec*SR);this.b={}}
 bus(k){return this.b[k]||(this.b[k]=[new Float32Array(this.n),new Float32Array(this.n)])}
 // a clip (one array, or two for left and right) onto a track at time t. hall and room are how much of it goes into the reverbs
 add(t,x,{v=1,pan=0,on='fx',hall=0,room=0,echo=0}={}){const st=Array.isArray(x),L=st?x[0]:x,R=st?x[1]:x,a=(pan+1)*PI/4,gl=v*(st?mn(1,1-pan):cos(a)*1.414),gr=v*(st?mn(1,1+pan):sin(a)*1.414),o=Math.round(t*SR);
  const go=(k,m)=>{const[A,B]=this.bus(k);const i0=mx(0,-o),i1=mn(L.length,this.n-o);for(let i=i0;i<i1;i++){A[o+i]+=L[i]*gl*m;B[o+i]+=R[i]*gr*m}};go(on,1);if(hall)go(on+'.hall',hall);if(room)go(on+'.room',room);if(echo)go(on+'.echo',echo)}}
// a hall out of sixteen echoes that feed each other
const verb=([IL,IR],{rt=2.4,damp=5200,size=1,pre=.018,lowcut=120,seed=5}={})=>{const n=IL.length,L=new Float32Array(n),R=new Float32Array(n),K=16,rd=rng(seed),Z=8192,Q=Z-1,D=new Float32Array(K*Z),ln=new Float64Array(K),g=new Float64Array(K),z=new Float64Array(K),v=new Float64Array(K),m0=new Float64Array(K),m1=new Float64Array(K),md=new Float64Array(K);
 for(let i=0;i<K;i++){const l=mn(Z-64,Math.round((27+i*4.7+rd()*3)*size*SR/1000));ln[i]=l;g[i]=10**(-3*l/SR/rt);m0[i]=.1+rd()*.5;m1[i]=rd()*TAU}
 const da=1-exp(-TAU*damp/SR),h_=exp(-TAU*lowcut/SR),AL=[4.7,3.6,12.7,9.3,5.1,3.9,11.9,8.8].map(m=>Math.round(m*SR/1000)),AD=AL.map(l=>new Float32Array(l)),AI=new Int32Array(8),pd=Math.round(pre*SR),ET=[.011,.017,.023,.031,.041,.053].map(t=>Math.round(t*SR)),EA=[.5,.42,.36,.3,.25,.2];let hl=0,hr=0,xl=0,xr=0;
 for(let i=0;i<n;i++){const j=i-pd;let a=j>=0?IL[j]:0,b=j>=0?IR[j]:0;hl=h_*(hl+a-xl);xl=a;hr=h_*(hr+b-xr);xr=b;a=hl;b=hr;let e1=0,e2=0;for(let k=0;k<6;k++){const m=i-ET[k];if(m<0)break;if(k&1){const x=IR[m]*EA[k];e2+=x;e1+=x*.35}else{const x=IL[m]*EA[k];e1+=x;e2+=x*.35}}
  for(let k=0;k<4;k++){const d=AD[k],q=AI[k],y=d[q],o=y-.62*a;d[q]=a+.62*o;AI[k]=q+1>=AL[k]?0:q+1;a=o}for(let k=4;k<8;k++){const d=AD[k],q=AI[k],y=d[q],o=y-.62*b;d[q]=b+.62*o;AI[k]=q+1>=AL[k]?0:q+1;b=o}
  if(!(i&31))for(let k=0;k<8;k++)md[k]=6*sin(m1[k]+TAU*m0[k]*i/SR)+8;
  for(let k=0;k<K;k++){const p=i+Z*4-ln[k]-md[k],q=Math.floor(p),f=p-q,o=k*Z,y=D[o+(q&Q)]*(1-f)+D[o+(q+1&Q)]*f;z[k]+=(y-z[k])*da;v[k]=z[k]*g[k]}
  const ol=v[0]-v[2]+v[4]-v[6]+v[8]-v[10]+v[12]-v[14],or=v[1]+v[3]-v[5]-v[7]+v[9]+v[11]-v[13]-v[15];
  for(let h=1;h<K;h<<=1)for(let x=0;x<K;x+=h<<1)for(let y=x;y<x+h;y++){const p=v[y],q=v[y+h];v[y]=p+q;v[y+h]=p-q}
  const w=i&Q;for(let k=0;k<K;k++)D[k*Z+w]=v[k]*.25+(k&1?b:a)*.35;
  L[i]=ol*.8+e1*.35;R[i]=or*.8+e2*.35}return[L,R]};
const echo=([IL,IR],{t=.375,fb=.42,f=2600}={})=>{const n=IL.length,L=new Float32Array(n),R=new Float32Array(n),d=Math.round(t*SR),a=1-exp(-TAU*f/SR);let zl=0,zr=0;for(let i=0;i<n;i++){const pl=i>=d?R[i-d]:0,pr=i>=d?L[i-d]:0,il=i>=d?IL[i-d]:0,ir=i>=d?IR[i-d]:0;zl+=(pl*fb+il-zl)*a;zr+=(pr*fb+ir*.6-zr)*a;L[i]=zl;R[i]=zr}return[L,R]};
// ---- the end of the chain
const peaks=(L,R,win)=>{const n=L.length,w=Math.round(win*SR),E=new Float32Array(n),q=new Int32Array(n);let h=0,t=0;const v=i=>mx(abs(L[i]),abs(R[i]));for(let i=0;i<n+w;i++){if(i<n){const x=v(i);while(t>h&&v(q[t-1])<=x)t--;q[t++]=i}const c=i-w;if(c>=0){while(q[h]<c-w)h++;E[c]=v(q[h])}}return E};
const smooth=(x,w)=>{const n=x.length,o=new Float32Array(n),k=Math.round(w*SR);let s=0;for(let i=-k;i<n;i++){if(i+k<n)s+=x[i+k];if(i-k-1>=0)s-=x[i-k-1];if(i>=0)o[i]=s/(mn(n-1,i+k)-mx(0,i-k)+1)}return o};
const limit=([L,R],th=.89)=>{const E=peaks(L,R,.004);for(let i=0;i<E.length;i++)E[i]=E[i]>th?th/E[i]:1;// let go slowly, grab at once
 let g=1;const rl=1-exp(-1/(.09*SR));for(let i=0;i<E.length;i++){g=E[i]<g?E[i]:g+(E[i]-g)*rl;E[i]=g}const G=smooth(E,.0035);for(let i=0;i<G.length;i++){L[i]*=G[i];R[i]*=G[i]}return G};
// a gentle hand on the whole mix
const glue=([L,R],{th=.25,ratio=2,at=.012,rel=.16,mk=1}={})=>{let e=0;const a=1-exp(-1/(at*SR)),r=1-exp(-1/(rel*SR));let G=1;for(let i=0;i<L.length;i++){const x=(L[i]*L[i]+R[i]*R[i])*.5;e+=(x-e)*(x>e?a:r);if(!(i&7)){const q=Math.sqrt(e);G=q>th?(th/q)**(1-1/ratio):1}L[i]*=G*mk;R[i]*=G*mk}};
const wav=(file,[L,R])=>{const n=L.length,b=Buffer.alloc(44+n*4);b.write('RIFF');b.writeUInt32LE(36+n*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*4,40);for(let i=0;i<n;i++){b.writeInt16LE(Math.round(cl(L[i],-1,1)*32767),44+i*4);b.writeInt16LE(Math.round(cl(R[i],-1,1)*32767),46+i*4)}require('fs').writeFileSync(file,b)};
module.exports={SR,TAU,PI,sin,cos,exp,tanh,abs,mn,mx,cl,lerp,midi,fv,db,rng,buf,noise,brown,sine,saws,fm,modal,pluck,flt,lp,hp,bp,each,ad,asr,rise,gain,sat,crush,plus,rev,peak,norm,Desk,verb,echo,limit,glue,smooth,wav,seed:s=>{SEED=s}};
