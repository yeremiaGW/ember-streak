'use strict';
// the balance of version C. node c_mix.js c.wav: one track. node c_mix.js app <folder>: music.wav and effects.wav for the app, after node c.js app
const M=require('./ins.js'),X=require('./mixdown.js'),{SR,lp,hp,cl,exp,sat}=M,APP=process.argv[2]==='app',LIT=APP?58:46,KT=require('./c_kicks.json');
(async()=>{const D=X.load(__dirname+'/c_desk');const t0=performance.now(),n=D.n,ec={ech:{t:.1875,fb:.44,f:3200}},[fxS,dm,bs,bd,dy]=await Promise.all([X.stem(D,'fx',{rh:.8,...ec}),X.stem(D,'drm',{rh:.7,rr:.8}),X.stem(D,'bas',{rh:.8}),X.stem(D,'bed',{rh:.85,hall:{rt:2.7,damp:3900},...ec}),X.stem(D,'dry',{hall:{rt:3.2,damp:7600}})]);
// the kick makes room for itself: everything soft ducks under it
const pm=new Float32Array(n).fill(1),pb=new Float32Array(n).fill(1);for(const[t,v]of KT)for(let i=Math.max(0,t*SR|0);i<n;i++){const u=i/SR-t;if(u>.34)break;const e=exp(-u/.085)*cl(u/.004+.3);pm[i]*=1-.62*Math.min(1,v)*e;pb[i]*=1-.45*Math.min(1,v)*exp(-u/.05)}X.times(bd,pm);X.times(bs,pb);
const mus=[new Float32Array(n),new Float32Array(n)];X.into(mus,dm,1.02);X.into(mus,bs,.8);X.into(mus,bd,1.75);
// tape: it slows down and stops. [from, how long]
const stop=(P,t,d)=>{for(const x of P){const o=t*SR|0,N=d*SR|0,s=x.slice(o,o+N*2);let p=0;for(let i=0;i<N;i++){const r=(1-i/N)**1.3,k=Math.floor(p),f=p-k;x[o+i]=(s[k]*(1-f)+s[k+1]*f)*Math.min(1,(1-i/N)*5);p+=r}}};
stop(mus,5.62,.27);stop(fxS,5.66,.23);stop(mus,33.78,.24);
const cut=[[0,1],[5.88,1],[5.895,0],[6.325,0],[6.33,1],[13.93,1],[13.955,0],[13.995,0],[14,1],[34.0,1],[34.02,0],[34.97,0],[35,1],[40.965,1],[40.98,0],[40.998,0],[41,1],...(APP?[[56.25,1],[56.7,0],[57.9,0],[57.95,1]]:[]),[LIT+1.75,1],[LIT+2.6,0]];X.times(mus,X.line(cut,n));X.times(fxS,X.line(cut.map(([t,v])=>[t,t>33&&t<34.98&&!v?.1:v]),n));
// drums out: the room gets smaller (10 to 12.5), and under water (26 to 26.4)
const dull=(P,a,b,F)=>{for(const x of P){const o=a*SR|0,w=lp(x.slice(o,b*SR|0),t=>F(t+a),1);for(let i=0;i<w.length;i++){const u=cl(i/600)*cl((w.length-i)/600);x[o+i]=x[o+i]*(1-u)+w[i]*u}}};
dull(mus,9.98,13.1,t=>t<12.4?1500:1500*12**cl((t-12.4)/.6));dull(mus,25.99,27.1,t=>t<26.42?380:380*(18000/380)**cl((t-26.42)/.42));dull(mus,38.55,41,t=>t<39?6000*(1500/6000)**cl((t-38.6)/.4):1500);
const dk=new Float32Array(n).fill(1);for(const[t,a,r]of[[6.33,.25,.4],[14,.35,.25],[41,.2,.5]])for(let i=t*SR|0;i<n;i++){const u=(i/SR-t)/r;if(u>1)break;dk[i]*=1-a*(1-u)}X.times(mus,dk);
X.eq(mus,[['low',85,-5],['bell',1700,2,.6],['high',6500,2.5]]);X.eq(fxS,[['low',90,-4],['bell',700,1.5,.6]]);
X.times(mus,X.line([[0,1],[4,.7],[5.9,.7],[6.32,1.1],[6.9,1.05],[7,.72],[9.9,.72],[10,.7],[12.9,.76],[13,.6],[13.95,.6],[14,1.1],[15.9,.9],[16,.76],[17.5,.64],[17.98,.64],[18,1.08],[19,.95],[21,.9],[21.9,.66],[22,.74],[24,.8],[26,.95],[27.4,.8],[27.97,.62],[28,.86],[30,.74],[33.2,.8],[33.9,.62],[35,.78],[37.4,.76],[37.5,1.08],[39,1.2],[40.9,1.2],[41,1.1],[44,1.1],[46,1.05]],n));
X.times(fxS,X.line([[0,1],[4,.66],[5.9,.66],[6.32,1.12],[7,1],[13,.62],[13.95,.62],[14,1.15],[15.4,.95],[15.45,.7],[16,.9],[17.98,.7],[18,1.1],[19,1],[26,.8],[28,.95],[30,.9],[31.8,.7],[33.98,.7],[35,1],[37.5,1.1],[39,1],[40.9,.85],[41,1.12],[46.27,1],[LIT+.27,1],[LIT+.28,1.1]],n));
const E=[new Float32Array(n),new Float32Array(n)],U=[new Float32Array(n),new Float32Array(n)];X.into(E,fxS,1.05);X.into(E,dy,.8);X.into(U,mus,.72);const set={ex:.6,hs:.8,gain:1,drive:1,glueTh:.2,ratio:1.7};
if(APP){const G=X.masterSplit([E,U],set);let lo=1;for(const v of G)lo=Math.min(lo,v);const o=process.argv[3]||'.';M.wav(o+'/effects.wav',E);M.wav(o+'/music.wav',U);console.log('two tracks, limiter down to',(20*Math.log10(lo)).toFixed(1),'dB');return}
const out=E;X.into(out,U);
const G=X.master(out,set);let lo=1;for(const v of G)lo=Math.min(lo,v);
M.wav(process.argv[2]||'c.wav',out);console.log('mix',(performance.now()-t0).toFixed(0),'ms, limiter down to',(20*Math.log10(lo)).toFixed(1),'dB')})();
