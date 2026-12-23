'use strict';
// the balance of version B
const M=require('./ins.js'),X=require('./mixdown.js'),{SR,lp,cl}=M,LIT=46;
(async()=>{const D=X.load(__dirname+'/b_desk');
// ---- the mix
const t0=performance.now(),[fxS,drS,muS,dr]=await Promise.all([X.stem(D,'fx',{rh:.85}),X.stem(D,'mu',{rh:.7,hall:{rt:1.9,damp:5200}}),X.stem(D,'ton',{rh:.9,hall:{rt:2.9,damp:4300}}),X.stem(D,'dry',{hall:{rt:3.4,damp:7600}})]);
const n=D.n;{let e=0;const r=Math.exp(-1/(.11*SR));for(let i=0;i<n;i++){const a=Math.max(Math.abs(drS[0][i]),Math.abs(drS[1][i]));e=a>e?e+(a-e)*.02:e*r;const g=1-.5*Math.min(1,e/.55);muS[0][i]*=g;muS[1][i]*=g}X.eq(muS,[['low',130,-5]]);X.eq(drS,[['bell',2600,5,.6]]);X.into(muS,drS,1.15)}const cut=[[0,1],[5.885,1],[5.91,0],[6.325,0],[6.33,1],[13.93,1],[13.955,.05],[13.995,.05],[14,1],[33.985,1],[34.01,.0],[34.96,0],[35,1],[38.55,1]];X.times(muS,X.line([...cut,[39.05,.55],[39.4,1],[40.955,1],[40.975,0],[40.998,0],[41,1],[LIT+1.75,1],[LIT+2.6,0]],n));X.times(fxS,X.line([[0,1],[5.885,1],[5.91,0],[6.325,0],[6.33,1],[13.95,1],[13.965,.1],[13.995,.1],[14,1],[33.985,1],[34.01,.12],[34.96,.12],[35,1],[40.965,1],[40.98,0],[40.998,0],[41,1],[LIT+1.75,1],[LIT+2.6,0]],n));
// everything but the splash sinks under water for half a second
for(const c of[0,1]){const x=muS[c],w=lp(x.slice(25.9*SR|0,27.2*SR|0),t=>{const q=t+25.9;return q<26?18000:q<26.42?430:430*(18000/430)**cl((q-26.42)/.4)},.8);const o=25.9*SR|0;for(let i=0;i<w.length;i++){const u=cl(i/900)*cl((w.length-i)/900);x[o+i]=x[o+i]*(1-u)+w[i]*u}}
// the big hits push the music down for a moment
const dk=new Float32Array(n).fill(1);for(const[t,a,r]of[[6.33,.35,.5],[14,.5,.3],[41,.3,.6],[37.5,.35,.25],[LIT+.28,.3,.3]])for(let i=t*SR|0;i<n;i++){const u=(i/SR-t)/r;if(u>1)break;dk[i]*=1-a*(1-u)}X.times(muS,dk);
X.eq(muS,[['low',120,-7.5],['bell',420,1.8,.6],['bell',1500,3.4,.6]]);X.eq(fxS,[['low',95,-3],['bell',700,1.5,.6]]);const g={fx:1.08,mu:.8};
// how loud the music is in every scene, so the big moments have room above it
X.times(muS,X.line([[0,1],[4,.62],[5.9,.62],[6.32,1.1],[6.9,1.1],[7,.54],[9.9,.54],[10,.6],[12.9,.62],[13,.42],[13.9,.42],[14,1.15],[15.4,1],[15.5,.7],[15.95,.7],[16,.64],[17.4,.66],[17.5,.56],[17.95,.56],[18,1.05],[18.9,1],[19,.8],[21,.85],[21.9,.6],[22,.62],[23.9,.6],[24,.66],[25.9,.62],[26,.8],[27.9,.62],[28,.78],[29.9,.66],[30,.6],[33.2,.72],[33.9,.62],[34,1],[35,.64],[37.4,.62],[37.5,1.05],[39,1],[40.9,1],[41,1.12],[44,.9],[45.9,.7],[46,1.15]],n));
X.times(fxS,X.line([[0,1],[4,.66],[5.9,.66],[6.32,1.12],[7,1],[12.9,.95],[13,.52],[13.95,.52],[14,1.3],[15.4,.95],[15.45,.75],[16,.85],[17.5,.62],[17.98,.62],[18,1.12],[19,1],[21.5,.85],[22,.9],[26,.72],[28,.95],[30,.85],[31.8,.7],[33.98,.7],[35,1],[37.4,.95],[37.5,1.12],[39,1],[40.9,.9],[41,1.15],[42.5,1],[45.9,.95],[46.27,1],[46.28,1.1]],n));
const out=[new Float32Array(n),new Float32Array(n)];X.into(out,fxS,g.fx);X.into(out,muS,g.mu);X.into(out,dr,.8);
const G=X.master(out,{ex:.75,hs:1.2,gain:1,drive:.8,glueTh:.2,ratio:1.6});let lo=1;for(const v of G)lo=Math.min(lo,v);
M.wav(process.argv[2]||'b.wav',out);if(process.argv[3])for(const[k,x,v]of[['fx',fxS,g.fx],['mu',muS,g.mu]])M.wav(process.argv[3]+k+'.wav',x.map(c=>c.map(q=>q*v*.7)));console.log('mix',(performance.now()-t0).toFixed(0),'ms, limiter down to',(20*Math.log10(lo)).toFixed(1),'dB');
})();
