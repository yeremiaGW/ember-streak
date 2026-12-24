'use strict';
// ---------- version C: night phonk. A cowbell that plays the tunes, long distorted bass, hard drums, tape ----------
const M=require('./ins.js'),X=require('./mixdown.js'),{I,Desk,SR,TAU,PI,sin,cos,exp,abs,mn,mx,cl,lerp,midi,rng,buf,noise,brown,sine,saws,fm,modal,lp,hp,bp,each,ad,asr,rise,gain,sat,crush,plus,rev,norm,two,at}=M,T=require('./times.json');
// node c.js: the film as in the preview, with the tap at 64 s. node c.js app: the same up to the wait, then a wait that loops (66 to 74 s) and the tap on its own (from 76 s)
// Z: how the times below are written. '': the film of version 21, before the new parts came in. 'new': the forms, the land and the way back, at 30 to 40. 'pro': the beginning, as it is
let Z='';M.seed(9917);const APP=process.argv.includes('app'),LIT=APP?58:46,BED=46,INS=30,PRO=8,ADD=18,S=t=>Z==='pro'?t:Z==='new'?t+PRO:t>=INS-1e-9?t+ADD:t+PRO,LEN=LIT+4.5+ADD,D=new Desk(LEN),on=k=>(t,x,o)=>D.add(S(t),x,{on:k,...o}),fx=on('fx'),dr=on('drm'),ba=on('bas'),be=on('bed'),dry=on('dry');
const R=rng(5),A=(a,b)=>a+(b-a)*R(),rr={},kit={},once=(k,n,f)=>{const i=rr[k]=((rr[k]|0)+1)%n,q=k+i;return kit[q]||(kit[q]=f(i))},KT=[];
const K=(t,v=1)=>{KT.push([S(t),v]);dr(t,once('k',2,()=>I.kick(1)),{v:v*.86})},C=(t,v=1,o={})=>dr(t,once('c',3,()=>I.clap(1)),{v:v*.62,room:.3,hall:.12,...o}),SN=(t,v=1,p=0)=>dr(t,once('s',3,()=>I.snare(1)),{v:v*.6,pan:p,room:.25}),
 HH=(t,v=1,p=.22)=>dr(t,once('h',4,i=>I.hat(.032+.006*i)),{v:v*.52,pan:p,room:.08}),OH=(t,v=1)=>dr(t,once('o',3,()=>I.hat(.17)),{v:v*.4,pan:-.18,room:.12});
const hats=(t,beats,v=1,{open=1,roll=[]}={})=>{for(let i=0;i<beats*4;i++){const q=t+i*.125;if(roll.includes(i))for(let j=0;j<3;j++)HH(q+j/24,v*(.5+j*.2),.3-j*.1);else HH(q,v*[.8,.36,.62,.42][i%4]*A(.9,1.08))}if(open)for(let b=0;b<beats;b++)OH(t+b*.5+.25,v*open)};
const four=(t,beats,v=1,{clap=1}={})=>{for(let b=0;b<beats;b++){K(t+b*.5,v);if(clap&&b%2)C(t+b*.5,v*clap)}};
// the tune: every note, a ghost of it on the next sixteenth, and the same an octave down on the other side
const cow=(t,L,v=1,{oct=1,gh=1,ec=.2,hl=.16,dr:dv=2.4,wow=6,f=0}={})=>{let q=t;for(const[n,d]of L){if(n){const c=(m,z,s)=>{const k=m+'|'+z.toFixed(2)+'|'+dv+f;let x=kit[k]||(kit[k]=I.cow(m,{d:z,drive:dv,wow}));if(f)x=lp(x,f,.7);return x};const z=mn(.42,d*.8+.12);be(q,c(n,z),{v:.78*v,pan:.12,echo:ec,hall:hl});if(oct)be(q,c(n-12,z),{v:.4*v*oct,pan:-.3,hall:hl});if(gh&&d>=.25)be(q+.125,c(n,.18),{v:.26*v*gh,pan:.4,echo:ec*.6});if(gh&&d>=.5)be(q+.375,c(n,.2),{v:.32*v*gh,pan:-.35,echo:ec*.6})}q+=d}};
const b8=(t,L,d,v=1,o={})=>ba(t,I.b808(L,d,o),{v:v*.6}),pad=(t,N,d,v=1,o={})=>be(t,I.pad(N,d,o),{v:v*.17,hall:.35}),crash=(t,v=.5)=>dr(t,I.cym(1.9,{lo:3200}),{v,hall:.2}),swell=(t1,d,v=.5)=>be(t1-d,I.rcym(d,{lo:3200}),{v,hall:.15});
const sroll=(t,d,v0,v1,k=1.4)=>{let q=0,u=.125;while(q<d-.005){const p=q/d;SN(t+q,lerp(v0,v1,p**k)*A(.9,1.06),sin(q*9)*.2);if(p>.45)u=.0625;if(p>.8)u=.03125;q+=u}};
const riser=(t,d,v=1,{n0=45,up=12}={})=>{be(t,two(()=>rise(lp(saws(d,q=>midi(n0)*2**(up/12*(q/d)**1.5),{n:4,det:20}),q=>400+6500*(q/d)**2,1.1),3)),{v:.42*v,hall:.15});be(t,I.suck(d,{f0:500,f1:9000,k:3.4}),{v:.3*v})};
const spit=(t,d,n,v,o={})=>fx(t,I.spit(d,n,{v:1,...o}),{v,hall:.08}),two2=(x,f)=>[f(x[0],0),f(x[1],1)];
// a low growl with a filter that talks
const wub=(t,n,d,v,rate=8,o={})=>ba(t,sat(asr(lp(saws(d,midi(n),{n:3,det:20}),q=>180+1500*(.5-.5*cos(TAU*rate*q))**1.5,2.4),.004,.05),2.6),{v:v*.34,...o});
// ---- 0: night, snow, an old tape
be(0,I.vinyl(6,1),{v:.9});fx(0,I.wind(6.1,{v:1,s:4,f:380,whistle:.7}),{v:.5,hall:.12});fx(1.6,I.gust(2.2,{f0:260,f1:1200,f2:380}),{v:.26,pan:.4,hall:.2});pad(.1,[38,45,50,53],5.7,.55,{a:1.4,r:.3,f:520,wow:22});
cow(1,[[69,.75],[72,.75],[76,1],[74,.5]],.34,{oct:0,gh:0,ec:.5,hl:.7,wow:26,f:1700});for(const[t,v]of[[1,.5],[2.5,.4],[3.5,.55]])ba(t,lp(I.kick(1,{d:.5}),260,.7),{v:.6*v});
fx(3,two(c=>ad(fm(1.2,t=>900+700*t,2.01+c*.01,t=>1.2*exp(-t)),.5,1.2)),{v:.06,hall:.8});
// ---- 4: it falls
{const d=1.88;fx(4,two(c=>{const x=plus(rise(bp(noise(d),t=>240*(5600/240)**((t/d)**1.2),.7),3.2).map(v=>v*2.4),rise(sat(lp(saws(d,t=>midi(26)*2**((t/d)**2*1.6),{n:3,det:26}),t=>260+2600*(t/d)**2,1.4),2.4),2.6).map(v=>v*.9));return each(x,(v,t)=>v*(.75+.25*sin(TAU*(16+16*t)*t+c))*lerp(c?.4:1,1,cl(t/d)))}),{v:.42,hall:.1});riser(4,d,.8,{n0:50,up:14});
 for(let i=0;i<4;i++)K(4+i*.25,.4+i*.06);for(let i=0;i<8;i++)K(5+i*.11,.5+i*.05);sroll(4.4,1.44,.12,.95,1.8);swell(5.88,1.4,.42);fx(4.02,I.zap(2600,180,1.2,{c:.5}),{v:.2,pan:-.4,echo:0,hall:.2})}
dry(5.96,asr(sine(.4,t=>3400+20*sin(TAU*5*t)),.12,.04),{v:.022});dry(6.03,lp(I.heart(1,50),620,.7),{v:.4});
// ---- 6.33: the drop
{const t=6.33;fx(t,I.boom(1,{d:2.6,f:130,to:29}),{v:.95,hall:.22});K(t,1.15);b8(t,[[0,38],[.18,26]],2.1,1.15,{dec:1.5,gl:.35,drive:4});crash(t,.6);fx(t,two(()=>ad(crush(bp(noise(.7),t=>3600*exp(-t/.2)+200,.7),7000,5),.001,.5)),{v:.42});C(t,1);spit(t+.1,1.6,50,.4,{p:1.5});fx(t+.05,I.rubble(1.2,50),{v:.36,hall:.2});sroll(6.75,.23,.3,.6)}
// ---- 7: the name, stamped out
four(7,6,.95);hats(7,6,.9,{roll:[7,15,22]});b8(7,[[0,33]],.36,1);b8(7.375,[[0,33]],.34,.9);b8(7.75,[[0,33],[.13,36]],.42,.95);b8(8.25,[[0,33]],.22,.85);b8(8.5,[[0,33]],.23,.9);b8(8.75,[[0,36],[.14,31]],.24,.9);b8(9,[[0,29]],.36,1);b8(9.375,[[0,29]],.34,.9);b8(9.75,[[0,29],[.12,33]],.24,.95);
cow(7,[[69,.5],[72,.25],[76,.75],[74,.25],[72,.25],[72,.75],[69,.25]],1);pad(7,[57,60,64],2,.6,{a:.05,r:.1,f:1100});pad(9,[53,57,60],1,.6,{a:.05,r:.1,f:1100});crash(7,.3);
for(let n=0;n<11;n++){const t=7+(n<5?.25+n*.125:1+(n-5)*.125),p=((n<5?n/4:(n-5)/5)-.5)*1.1;fx(t,crush(plus(ad(bp(noise(.12),2300-n*70,1),.0005,.07),ad(sine(.12,q=>(150+n*9)*(1+1.4*exp(-q/.01))),.0006,.09)),11000,6),{v:.42,pan:p,room:.3});fx(t+.01,I.brand(3200,1),{v:.16,pan:p})}
[[9.045,1],[9.27,.9],[9.41,1.1]].forEach(([t,v])=>{C(t,v*.8);fx(t,crush(I.zap(420,90,.16),9000,6),{v:.4*v})});for(let i=0;i<11;i++)if('KEEP IT LIT'[i]!==' ')fx(9+(i+1)/22,I.tick(2100+i*50),{v:.09,pan:(i/10-.5)*.8});
// ---- 10: you move, I burn. Drums drop out, somebody snaps
for(let k=0;k<3;k++)dr(10.5+k,two(()=>ad(bp(noise(.1),2300,2.4),.0005,.05)),{v:.62,hall:.3,room:.4});for(const t of[10,10.75,11.25,12,12.5])ba(t,I.kick(1,{d:.28}),{v:.36});be(10,I.reese(29,1.02,{f:300}),{v:.34});be(11,I.reese(36,1.98,{f:300}),{v:.34});for(let i=0;i<20;i++)HH(10+i*.125,.4*[.8,.3,.6,.35][i%4]);
cow(10,[[65,.5],[69,.5],[67,.5],[72,.5],[76,.75],[74,.25]],.62,{f:2400,ec:.34});pad(10,[53,57,60],1,.7,{a:.1,r:.1,f:600});pad(11,[52,55,60],2,.7,{a:.1,r:.1,f:700});fx(9.95,I.gust(.4,{f0:300,f1:2400,f2:900}),{v:.26});
[[11,1100,480],[11.5,1300,560],[12.5,900,1700]].forEach(([t,a,b],i)=>{fx(t,crush(I.zap(a,b,.09,{c:.4}),14000,7),{v:.5+.06*i,room:.2,echo:.2});fx(t,I.tick(2600),{v:.3});fx(t+.28,I.fwoosh(1,{d:.5,f:1700}),{v:.22+.06*i});for(let j=0;j<3+i;j++)fx(t+.28+j*.045,crush(I.zap(500+j*240+i*160,700+j*260+i*160,.05,{c:1}),12000,6),{v:.13,pan:j*.2-.2})});C(12.5,.9,{hall:.5});
// it jumps
riser(13,.92,.9,{n0:57,up:19});fx(13.05,I.zap(180,2600,.5,{c:.9}),{v:.26,echo:.2});fx(13.05,I.fwoosh(1,{d:.7,f:2500}),{v:.4});for(const[q,n]of[[13,4],[13.25,4],[13.5,8],[13.75,6]])for(let i=0;i<n;i++)K(q+i*(q===13.75?.03:.25/n),.34+(q-13)*.45);swell(13.93,.9,.4);
// ---- 14: glass
fx(14,I.glass(1.1,{n:120,d:1.6}),{v:.72,hall:.16,room:.12});fx(14,I.boom(.9,{d:1.9,f:120,to:30}),{v:.85,hall:.16});K(14,1.15);b8(14,[[0,38],[.12,26]],1.5,1.1,{dec:1.1,gl:.3,drive:4});crash(14,.42);fx(14.02,two2(I.glass(.8,{n:40,d:.8}),x=>crush(x,9000,5)),{v:.3,echo:.5});
wub(14.4,26,.5,1,6);wub(14.95,26,.42,1.1,9);[[14.4,69],[14.525,76],[14.65,81],[14.775,88]].forEach(([t,n])=>be(t,I.cow(n,{d:.3}),{v:.26,echo:.5,hall:.3,pan:A(-.4,.4)}));[81,86,93].forEach((n,i)=>fx(15+i*.06,crush(I.bell(midi(n),{d:i>1?.9:.25}),16000,6),{v:.2,echo:.3}));
fx(15.45,I.suck(.53,{f0:300,f1:7000}),{v:.42});for(let i=0;i<8;i++)HH(15.5+i*.0625,.4+i*.09);swell(15.98,.8,.4);
// ---- 16: feed me. Four steps up, then it opens
[33,36,38,40].forEach((n,k)=>{const t=16+k*.5;K(t,1);C(t,.7+k*.1);b8(t,[[0,n],[.34,[36,38,40,45][k]]],.49,1.05,{gl:.12});pad(t,[n+24,n+31,n+36],.44,.95+k*.1,{a:.01,r:.06,f:1300+k*500});const m=[4,6,8,12][k];for(let i=0;i<m;i++)HH(t+i*.5/m,.4+.5*i/m,.3-.6*i/m);cow(t,[[n+36,.25],[n+43,.125],[n+48,.125]],.72+k*.08,{gh:0});fx(t,I.fwoosh(1,{d:.5,f:1500+k*300}),{v:.22+k*.05});fx(t+.02,I.zap(300+k*160,900+k*320,.3,{c:.8}),{v:.12+.02*k,echo:.2})});
riser(17.5,.46,.8,{n0:69,up:12});sroll(17.5,.46,.3,.9);
{const t=18;fx(t,I.boom(.7,{d:1.6,f:130,to:34}),{v:.75,hall:.16});K(t,1.15);crash(t,.62);C(t,1);b8(t,[[0,33],[.6,33],[.75,28]],1,1.1,{gl:.14});pad(t,[57,64,69,76],1,1.5,{a:.004,r:.3,f:3800});be(t,I.choir([57,64,69,76],1,{a:.02,r:.4,vow:'ah'}),{v:.34,hall:.4});[69,72,74,76,79,81,84,88].forEach((n,i)=>be(18.06+i*.0625,I.cow(n,{d:.26}),{v:.3,echo:.4,pan:-.5+i*.14,hall:.2}));fx(18.36,I.zap(500,2400,.35,{c:.9}),{v:.18,echo:.4});fx(18.02,I.fwoosh(1,{d:1}),{v:.34});K(18.5,.9);C(18.5,.9);hats(18.5,1,.8)}
// ---- 19: the heart is the kick drum
for(let k=0;k<6;k++){const t=19+k*.5,n=38+[0,1,3,5,7,8][k];fx(t,I.heart(1,56+k),{v:.95,room:.14});fx(t+.01,sine(.08,midi(81+k)).map((x,i)=>x*exp(-i/SR/.026)),{v:.1,echo:.3});for(const q of[.125,.25,.375])ba(t+q,I.reese(n,.115,{f:420+k*170,a:.004,r:.02}),{v:.34+k*.03});if(k>0)for(let i=0;i<4;i++)HH(t+i*.125,(.28+k*.09)*[1,.5,.8,.6][i]);if(k>2){K(t,.62+k*.05);OH(t+.25,.6)}if(k>3)C(t,.4);pad(t,[n+12,n+19],.48,.5+k*.12,{a:.02,r:.04,f:500+k*240})}
sroll(21.25,.72,.16,.85);riser(21,.96,.75,{n0:50,up:12});
// ---- 22: run
crash(22,.42);four(22,4,1);hats(22,4,1,{roll:[7,15]});[[0,28,.34],[.375,28,.34],[.75,31,.23],[1,28,.34],[1.375,28,.22],[1.625,33,.12],[1.75,28,.23]].forEach(([q,n,d])=>b8(22+q,[[0,n]],d,1.02));cow(22,[[76,.125],[79,.125],[83,.25],[83,.125],[81,.125],[79,.25],[78,.125],[79,.125],[76,.25],[71,.25],[76,.25]],1,{gh:.7});pad(22,[52,59,64],2,.7,{a:.02,r:.05,f:1300});
// something fast goes by
fx(21.9,two(c=>{const d=1.4,x=plus(bp(noise(d),t=>1500*2**(-1.1*cl((t-.5)/.35)),.8),lp(saws(d,t=>118*2**(-.55*cl((t-.5)/.3)),{n:3,det:24}),1600,1).map(v=>v*.6));return each(x,(v,t)=>v*exp(-(((t-.55)/.26)**2))*lerp(c?.25:1,c?1:.25,cl((t-.3)/.5))*1.5)}),{v:.5,hall:.12});for(let i=0;i<8;i++)fx(22+i*.25,ad(bp(noise(.06),1900,.9),.001,.04),{v:.14,pan:i%2?.3:-.3});
// ---- 24: lift, at half the speed and twice the weight
[[24,26],[24.5,26],[25,36],[25.5,34]].forEach(([t,n],k)=>{fx(t,I.anvil(1010+(k%2)*140,{d:.8}),{v:.42,room:.25,pan:k%2?.25:-.25});fx(t,I.boom(.42,{d:.8,air:.4}),{v:.55});K(t,1.1);if(k%2)C(t,1.15,{hall:.25});b8(t,[[0,n+12],[.1,n]],.47,1.15,{gl:.09,drive:4.5});SN(t,.3)});for(const[t,n]of[[24.25,3],[24.75,6],[25.25,3],[25.625,3],[25.75,6]])for(let i=0;i<n;i++)HH(t+i/24,.5+.1*i,.4-i*.12);cow(24,[[62,.5],[62,.25],[65,.25],[64,.5],[62,.5]],1.25,{dr:4,ec:.12});
// ---- 26: under, and up again
fx(26,I.splash(1),{v:.62,hall:.16});fx(26.04,I.bubbles(.55,34),{v:.46});fx(26.45,I.gust(1.2,{f0:400,f1:4200,f2:1000,a:.2}),{v:.5,hall:.12});fx(26.6,I.bubbles(.7,10),{v:.2,echo:.3});K(26,1);b8(26,[[0,35]],.9,1);K(27,1);b8(27,[[0,30]],.45,.95);K(27.5,1);b8(27.5,[[0,30],[.2,33]],.45,1);C(27,.6);hats(26.5,3,.7,{open:.6});cow(26,[[78,1],[83,.67],[81,.33]],.95,{wow:22,ec:.45,hl:.35});pad(26,[47,54,59,62],2,1.2,{a:.05,r:.1,f:1700,wow:20});sroll(27.6,.38,.2,.8);swell(27.97,.9,.4);
// ---- 28: all of it
const sun=[[74,.375],[74,.125],[81,.75],[77,.25],[79,.25],[81,.25]];crash(28,.62);four(28,4,1.05);hats(28,4,1.05,{roll:[3,11,15]});cow(28,sun,1.1);[[0,26,.36],[.375,26,.34],[.75,29,.23],[1,26,.34],[1.375,26,.34],[1.75,24,.23]].forEach(([q,n,d])=>b8(28+q,[[0,n]],d,1.1));pad(28,[50,57,62,65],2,1.2,{a:.01,r:.05,f:2300});fx(28,I.boom(.45,{d:1}),{v:.55});fx(28,I.fwoosh(1,{d:1.1}),{v:.28});
// ---- 30: the line of beacons
four(30,8,1);hats(30,8,1,{roll:[7,14,15,23,27,30,31]});crash(30,.34);crash(32,.4);cow(30,[[82,.75],[86,.25],[82,.5],[79,.5],[81,.75],[84,.25],[81,.5],[76,.5]],1);[[0,31,.36],[.375,31,.34],[.75,34,.23],[1,31,.34],[1.375,31,.34],[1.75,26,.23],[2,33,.36],[2.375,33,.34],[2.75,36,.23],[3,33,.34],[3.375,33,.34],[3.75,28,.23]].forEach(([q,n,d])=>b8(30+q,[[0,n]],d,1.05));pad(30,[43+12,50+12,58+12],2,.95,{a:.02,r:.05,f:1700});pad(32,[45+12,52+12,60+12],2,1.05,{a:.02,r:.05,f:2300});
[74,79,82,81,84,88,93].forEach((n,k)=>{const t=30.5+k*.5,p=[-.6,.5,-.4,.35,-.25,.15,0][k];fx(t,I.fwoosh(1,{d:.55,f:1400+k*130}),{v:.26+k*.02,hall:.12,pan:p});fx(t,ad(sat(sine(.5,q=>(70+k*5)*(1+2.2*exp(-q/.03))),2),.001,.4),{v:.36});fx(t,crush(I.bell(midi(n),{d:1.1}),15000,6),{v:.2,echo:.3,hall:.2,pan:p})});
fx(31.8,two(c=>{const x=I.wind(2.2,{v:1,f:640,s:9})[c];return each(x,(v,t)=>v*(.25+1.1*(t/2.2)**1.5))}),{v:.66});riser(32.6,1.36,.9,{n0:57,up:17});sroll(33.25,.72,.2,.95);swell(33.97,1.2,.4);
// ---- 34: ice
dry(34,I.ice(1.1,1),{v:.5,hall:.6});dry(34,I.boom(.45,{d:.7,air:.3}),{v:.5});dry(34.5,I.ice(.6,.6),{v:.3,hall:.6});dry(34.02,two(c=>asr(lp(fm(.95,t=>midi(74+c*.06),3.01,t=>.9*exp(-t*2)),5000,.7),.02,.3)),{v:.1,hall:.8});dry(34.02,two(c=>asr(fm(.95,midi(81+c*.05),2,.5),.05,.3)),{v:.07,hall:.8});dry(34.74,I.suck(.25,{f0:900,f1:8200,k:3}),{v:.32});
// ---- 35: the armoury
[0,.375,.75,1,1.375,1.75,2,2.25].forEach(q=>K(35+q,1));for(const t of[35.5,36.5])C(t,1.05);hats(35,5,.95,{roll:[5,13,15]});crash(35,.42);[[0,31,.36],[.375,31,.34],[.75,34,.23],[1,31,.34],[1.375,31,.34],[1.75,29,.23],[2,26,.24],[2.25,26,.22]].forEach(([q,n,d])=>b8(35+q,[[0,n]],d,1.08));cow(35,[[82,.75],[86,.25],[82,.25],[81,.25],[79,.5],[86,.5]],1.05);pad(35,[55,62,67],2,.9,{a:.01,r:.05,f:1800});pad(37,[50,57,65],.5,1,{a:.01,r:.05,f:2000});
[0,3,5,8,10,12,15,17,19,24].forEach((q,i)=>{const t=35+i*.25,f=midi(74+q),p=i%2?.45:-.45;fx(t,crush(modal(.6,[[f,.7,.5],[f*2.76,.4,.3],[f*5.4,.22,.16]]),18000,7),{v:.2,room:.2,pan:p});fx(t,ad(bp(noise(.07),6400,1.4),.001,.045),{v:.24,pan:p});fx(t,I.tick(1700),{v:.2,pan:p})});
fx(37.5,I.anvil(760,{d:1.5}),{v:.62,hall:.2,room:.2,echo:.24});fx(37.5,I.boom(.55,{d:1}),{v:.7});K(37.5,1.15);C(37.5,1.1);b8(37.5,[[0,38],[.1,26]],.46,1.15,{gl:.1,drive:4});spit(37.51,.4,24,.55,{lo:3200,hi:9000,p:1.8});
fx(37.96,I.shing(1.5,1),{v:.6,hall:.25,echo:.2});K(38.1,1.15);C(38.1,.9,{hall:.4});b8(38.1,[[0,26],[.35,22]],.9,1.1,{gl:.4,drive:4});cow(38.1,[[81,.375],[77,.4]],.6,{ec:.6,hl:.5});
// ---- 39: the gate. The tape runs slow
be(38.6,I.vinyl(BED-38.6,1).map(x=>APP?asr(x,.001,1.2):x),{v:.9});fx(38.8,I.wind(5.4,{v:1,f:260,whistle:.35,s:5}),{v:.34,hall:.15});pad(38.9,[38,45,50],2.05,1.1,{a:.7,r:.08,f:480,wow:26});
// four signs light up on it, each with its own sound: a star, an eye, a string, a clock
[[.12,74,-.35],[.37,77,.35],[.62,81,-.35],[.87,86,.35]].forEach(([q,n,p],i)=>{const t=39+q;ba(t,lp(I.kick(1,{d:.4}),420,.7),{v:.62+i*.06,hall:.3});fx(t,I.boom(.4,{d:.7,air:.4}),{v:.4+i*.05});fx(t,crush(I.bell(midi(n),{d:1.5}),15000,6),{v:.24,echo:.3,hall:.4,pan:p});be(t,I.cow(n,{d:.24,wow:16}),{v:.4,echo:.35,hall:.45,pan:p*.6});
 if(i===0)fx(t,I.ice(.4,.7),{v:.3,hall:.5,pan:p});else if(i===1){fx(t,I.tick(4200),{v:.3,pan:p});fx(t+.03,I.tick(5600),{v:.24,pan:p});fx(t,I.shing(.6,.5),{v:.16,hall:.3,pan:p})}else if(i===2)fx(t,I.harp(n-12,{t60:1.4}),{v:.5,hall:.4,pan:p});else{fx(t,I.anvil(640,{d:.8}),{v:.4,room:.25,pan:p});fx(t+.125,I.tick(1500),{v:.3,pan:p})}});
fx(40.13,I.doors(.82,1),{v:1.45,hall:.3,room:.2});ba(40.14,asr(sat(lp(saws(.8,t=>36.7+7*t,{n:3,det:30}),t=>130+420*t,1.2),2),.1,.03),{v:.36});
fx(40.55,I.suck(.42,{f0:300,f1:4200,k:3.4}),{v:.5});be(40.3,two(c=>rev(I.pad([50,57,62,69],.67,{a:.01,r:.5,f:2600})[c])),{v:.26});
{const t=41;fx(t,I.boom(1.1,{d:3,f:120,to:27}),{v:.95,hall:.3});K(t,1.2);b8(t,[[0,38],[.16,26],[1.5,26],[1.9,24]],2.9,1.15,{dec:2.2,gl:.4,drive:4});fx(t,I.sweep(1,{d:.85}),{v:.78,hall:.2});fx(t+.02,I.gust(1.1,{f0:320,f1:2600,f2:520,a:.12}),{v:.55,hall:.15});crash(t,.55);C(t,1,{hall:.6});be(t,I.choir([38,50,57,62,69],2.8,{a:.03,r:1.8,vow:'ah',vib:22}),{v:.62,hall:.6});pad(t,[50,57,62,64],2.9,1.5,{a:.01,r:1.6,f:1500,wow:24})}
for(const[t,v]of[[41.5,.7],[43,1]]){fx(t-.36,I.sweep(1,{d:.95}),{v:.8*v,hall:.2});ba(t,lp(I.kick(1,{d:.55}),1400,.7),{v:.6*v,hall:.3});KT.push([S(t),.9*v])}for(const t of[42.25,43.72])fx(t-.3,I.sweep(1,{d:.7,low:.5}),{v:.3,hall:.2});
// the light shows who has been standing there: an eye, somebody, an hourglass, hands. One on every half beat
[[.25,89,0],[.5,86,-.5],[.75,81,.5],[1,93,0]].forEach(([q,n,p],i)=>{const t=41+q;KT.push([S(t),.7]);dr(t,once('k',2,()=>I.kick(1)),{v:.6});fx(t,crush(I.bell(midi(n),{d:1.2}),15000,6),{v:.2,echo:.3,hall:.35,pan:p});be(t,I.cow(n-12,{d:.24,drive:3}),{v:.5,echo:.2,pan:p*.7});if(i===0){fx(t,I.shing(.9,.8),{v:.3,hall:.3});fx(t+.02,I.tick(5200),{v:.24})}else if(i===1)fx(t,I.ice(.5,.9),{v:.44,hall:.5,pan:p});else if(i===2){fx(t,I.anvil(620,{d:.9}),{v:.44,room:.25,pan:p});fx(t+.12,I.tick(1500),{v:.26,pan:p})}else{C(t,.9,{hall:.4});fx(t-.02,I.brand(1500,1),{v:.4,pan:-.4});fx(t+.02,I.brand(1300,1),{v:.4,pan:.4})}});fx(43.55,I.tick(4600),{v:.2});fx(43.6,I.tick(5400),{v:.16});
cow(42.25,[[74,.375],[81,.375],[77,.375],[76,.6]],.42,{oct:.6,gh:0,ec:.6,hl:.7,wow:28,f:2000});for(let i=0;i<8;i++)if(i!==5)fx(41.6+(i+1)/16,I.tick(1900+i*60),{v:.14,pan:(i/7-.5)*.8});
// ---- 44: your turn
fx(43.7,I.wind((APP?BED:LIT+1.2)-43.7,{v:1,s:4,f:380,whistle:.6}),{v:.46,hall:.1});pad(43.7,[38,45],BED-43.5,.8,{a:.5,r:.2,f:420,wow:24});fx(44.2,I.fire(BED-44,{cr:9}),{v:.22});for(const t of[44.5,45.25])ba(t,lp(I.kick(1,{d:.5}),260,.7),{v:t===44.5?.5:.34});
// ---- the tap: a steel lighter, then everything
{const t=LIT;fx(t,plus(modal(.5,[[2950,.7,.24],[4410,.5,.18],[6230,.3,.12],[1240,.4,.05]]),ad(bp(noise(.03),5200,1),.0004,.02)),{v:.36,room:.4,pan:-.1});fx(t+.12,two(()=>ad(bp(noise(.1),q=>3800+4200*q/.1,1.2),.01,.07)),{v:.8,room:.3});spit(t+.15,.12,14,.7,{lo:3000,hi:9500,p:1.4});
 fx(t+.28,I.fwoosh(1.2,{d:1.7,low:1.2}),{v:.75,hall:.16});fx(t+.28,I.boom(.85,{d:1.8,f:130,to:30}),{v:.8,hall:.18});K(t+.28,1.1);b8(t+.28,[[0,26]],.2,1.1);[[.5,26],[.75,33],[1,38]].forEach(([d,n],i)=>{K(t+d,1.1);C(t+d,.7+.15*i);b8(t+d,[[0,n]],i<2?.23:1.2,1.1,{dec:1.4});cow(t+d,[[n+36,.25]],1,{gh:0})});crash(t+1,.62);pad(t+1,[50,57,62,69],1.5,1.7,{a:.005,r:.9,f:4200});[62,69,74,77,81,86].forEach((n,i)=>be(t+1.03+i*.0625,I.cow(n,{d:.26}),{v:.26,echo:.4,pan:-.4+i*.16}));fx(t+1.1,I.gust(1,{f0:400,f1:5600,f2:1000,a:.5}),{v:.6,hall:.1});OH(t+1.25,.8);HH(t+1.125,.7);HH(t+1.375,.7)}
// Ember talks low, through an old radio
{const V=['ah','oh','ah','oo','oh'],P=[0,-2,3,0,5,-3,2];for(const[t,a,b,ln]of T.say)for(let k=a,i=0;k<b;k+=3,i++)fx(t+(k-a)/T.cps,crush(I.mum((ln==='start'&&t<1?38:43)+P[i%7]*.8,V[i%5],1,.07),9000,6),{v:.2,room:.1,echo:.06})}
// ---- 30 to 40, ten seconds that came in with version 29: the forms, the land, the way back
{Z='new';
// the forms: a hit for each, the way a fighting game does it, and every path has its own metal
crash(30,.52);four(30,4,1.1);hats(30,4,1.1,{roll:[3,7,11,13,15]});pad(30,[50,57,62,65],2,1.15,{a:.01,r:.05,f:2100});
const KIND=['run','gym','swim','sun','run','gym','swim','sun'];[62,65,69,72,74,77,81,86].forEach((n,k)=>{const t=30+k*.25,p=k%2?.34:-.34,q=KIND[k];b8(t,[[0,[26,26,29,29,31,31,33,36][k]]],.22,1.05);be(t,I.cow(n,{d:.22,drive:3}),{v:.72,echo:.16,pan:p*.5});be(t+.125,I.cow(n-12,{d:.14,drive:3}),{v:.3,pan:-p});fx(t,I.boom(.34,{d:.5,air:.5}),{v:.46});fx(t,crush(I.bell(midi(n+12),{d:.5}),14000,6),{v:.13,pan:p,echo:.2});
 if(q==='gym')fx(t,I.anvil(980+k*40,{d:.6}),{v:.36,room:.25,pan:p});else if(q==='swim')fx(t,I.splash(.7),{v:.34,pan:p});else if(q==='run')fx(t-.06,I.gust(.36,{f0:500,f1:5200,f2:1400,a:.3}),{v:.4,pan:p});else fx(t,I.fwoosh(1,{d:.5,f:2300}),{v:.34,pan:p});fx(t,I.tick(2300),{v:.22})});sroll(31.5,.46,.18,.7);swell(31.98,.8,.42);
// the land: half as fast and four times as wide. The camera drops back on every second
[[32,26,[50,57,62,65],900],[33,22,[46,53,58,62],1400],[34,24,[48,55,60,64],2200],[35,21,[45,52,57,61],3300]].forEach(([t,n,N,f],k)=>{K(t,1.12);if(k)K(t+.25,.55);C(t+.5,1,{hall:.4});b8(t,[[0,n+12],[.09,n]],.92,1.15,{gl:.1,drive:3.8,dec:1.4});fx(t,I.boom(.6,{d:1.2,air:.4}),{v:.6,hall:.16});pad(t,N,1.02,1.45,{a:.03,r:.12,f});crash(t,k?.3:.46);
 if(k){fx(t-.02,I.zap(1900-k*200,170,.34,{c:.5}),{v:.2,hall:.25,echo:.2});fx(t,I.sweep(1,{d:.6}),{v:.55,hall:.2});swell(t-.02,.5,.3)}[0,7,12,16].forEach((a,i)=>fx(t+.12+i*.1,crush(I.bell(midi(N[0]+24+a),{d:1}),15000,6),{v:.11,echo:.35,hall:.35,pan:-.5+i*.32}));for(let i=0;i<4;i++)HH(t+i*.25,.5*[.9,.35,.7,.45][i])});
cow(32,[[74,.75],[77,.25],[77,.5],[74,.5],[79,.75],[76,.25],[76,.5],[73,.5]],.95,{gh:.5,ec:.45,hl:.5,wow:12});be(34,I.choir([48,55,60,64],1.02,{a:.12,r:.1,vow:'ah'}),{v:.3,hall:.5});be(35,I.choir([45,52,57,61],1.02,{a:.03,r:.12,vow:'ah'}),{v:.4,hall:.5});fx(32,I.wind(4.1,{v:1,s:5,f:420,whistle:.5}),{v:.3,hall:.15});sroll(35.5,.46,.16,.85);riser(35.1,.86,.6,{n0:57,up:12});
// the way out: full speed, and something large goes by on every beat
crash(36,.6);four(36,8,1.06);hats(36,8,1.08,{roll:[7,14,15,23,27,30,31]});[[0,26,.36],[.375,26,.34],[.75,29,.23],[1,26,.34],[1.375,31,.34],[1.75,33,.23],[2,29,.36],[2.375,29,.34],[2.75,31,.23],[3,33,.34],[3.375,33,.3],[3.75,36,.23]].forEach(([q,n,d])=>b8(36+q,[[0,n]],d,1.08));cow(36,[[86,.375],[81,.125],[82,.25],[84,.25],[86,.5],[89,.25],[88,.25],[84,.375],[86,.125],[88,.25],[89,.25],[91,.25],[93,.25],[94,.5]],.92,{oct:.9,gh:.6,ec:.3});pad(36,[50,57,62],2,1.05,{a:.01,r:.05,f:1900});pad(38,[53,60,65],1,1.1,{a:.02,r:.05,f:2400});pad(39,[57,64,69],1,1.15,{a:.02,r:.05,f:2900});
for(let i=0;i<6;i++){const t=36+i*.5,s=i%2?1:-1;fx(t-.2,two(c=>{const d=.9,x=plus(bp(noise(d),q=>1250*2**(-1.2*cl((q-.3)/.25)),.8),lp(saws(d,q=>(72+i*5)*2**(-.6*cl((q-.28)/.24)),{n:3,det:22}),900,1).map(v=>v*.8));return each(x,(v,q)=>v*exp(-(((q-.32)/.17)**2))*lerp(c===(s>0?1:0)?.25:1,c===(s>0?1:0)?1:.25,cl((q-.16)/.32))*1.6)}),{v:.44,hall:.16});fx(t,crush(I.bell(midi([74,77,81,84,86,89][i]),{d:1.1}),15000,6),{v:.15,echo:.35,hall:.3,pan:-s*.35});fx(t,ad(sat(sine(.4,q=>(58+i*4)*(1+1.8*exp(-q/.03))),2),.001,.32),{v:.3})}
fx(36,I.wind(4,{v:1,s:8,f:900,whistle:.2}),{v:.26});riser(38.3,1.66,.95,{n0:50,up:19});sroll(39,.96,.18,.95);swell(39.98,1.5,.42);
for(const[t,b,ln]of[[30.12,27,'sun'],[32.25,49,'sun'],[36.2,50,'run']])for(let k=0,i=0;k<b;k+=3,i++)fx(t+k/T.cps,crush(I.mum((ln==='run'?45:43)+[0,-2,3,0,5,-3,2][i%7]*.8,['ah','oh','ah','oo','oh'][i%5],1,.07),9000,6),{v:.2,room:.1,echo:.06});Z=''}
// ---- before everything, eight seconds: one light, an eye, a thread that breaks
{Z='pro';const low=(t,v,d=.5)=>ba(t,lp(I.kick(1,{d}),260,.7),{v}),star=(t,n,v,p,d=1.6)=>fx(t,crush(I.bell(midi(n),{d,soft:1}),15000,6),{v,echo:.35,hall:.6,pan:p});
be(0,I.vinyl(8.3,1),{v:.6});pad(0,[26,38,45],4,.95,{a:1.1,r:.12,f:330,wow:24});fx(0,I.wind(4.2,{v:1,s:3,f:240,whistle:.12}),{v:.26,hall:.3});
// somebody lights it. A heart that is very slow
fx(.12,I.fwoosh(.7,{d:.9,f:1200,low:.6}),{v:.26,hall:.3});star(.15,86,.2,0,3);star(.19,93,.09,.2,3);for(const[t,v]of[[.15,.62],[1.55,.58],[2.95,.66]]){low(t,v,.6);low(t+.26,v*.55,.5)}
cow(.8,[[81,.75],[77,.75],[74,1.4]],.3,{oct:0,gh:0,ec:.55,hl:.8,wow:30,f:1350});
// the sky comes out from behind it: every galaxy is a bell, every thread a string
be(1.45,I.choir([50,57,62],2.54,{a:1.5,r:.1,vow:'oo',vib:24}),{v:.34,hall:.7});fx(1.5,I.gust(2.4,{f0:200,f1:1500,f2:2600,a:.8}),{v:.2,hall:.4});[86,81,89,93,84,91,98,96,101,105].forEach((n,i)=>{const t=1.6+i*.2+(i%3)*.03;star(t,n,.075+i*.007,[-.5,.55,-.2,.35,-.65,.6,0,-.4,.45,-.1][i],1.3);if(i%2)fx(t+.05,I.harp(n-12,{t60:1.1}),{v:.13,hall:.5,pan:[.4,-.5,.2,-.3,.6][i>>1]})});swell(3.98,1.7,.5);be(3.2,I.suck(.78,{f0:200,f1:5200,k:3}),{v:.24});
// 4: an eye, much too close. It goes back until it fits, like a lens that finds its distance
{const t=4;fx(t,I.boom(.95,{d:2,f:112,to:26}),{v:.8,hall:.3});K(t,1.15);b8(t,[[0,38],[.14,26]],1.5,1.05,{dec:1.3,gl:.35,drive:4});crash(t,.4);be(t,I.choir([38,50,57,65],1.62,{a:.02,r:.1,vow:'ah',vib:20}),{v:.5,hall:.5});pad(t,[50,57,65],1.6,1.1,{a:.01,r:.05,f:1300,wow:22});fx(t,I.gust(1.25,{f0:4200,f1:900,f2:240,a:.5}),{v:.46,hall:.2});
 let q=0,k=0;while(q<1.12){fx(t+.08+q,I.tick(3300-k*70),{v:.2,pan:k%2?.16:-.16,room:.2});q+=.045+.075*(q/1.12);k++}fx(t+1.2,I.tick(5200),{v:.24,echo:.3});fx(t+1.2,two(c=>asr(fm(.42,midi(98+c*.06),2.01,.5),.03,.1)),{v:.07,hall:.4});for(let i=0;i<5;i++)fx(t+1.24+i*.07,crush(I.zap(1500+i%2*900,1100+i%3*700,.03,{c:1}),9000,5),{v:.1,pan:i%2?.3:-.3});K(t+1,.55);
 // and it shuts
 fx(5.6,I.gust(.4,{f0:3400,f1:900,f2:160,a:.4}),{v:.6});fx(5.95,I.boom(1,{d:1.6,f:84,to:25,air:.2}),{v:1,hall:.5});dr(5.95,lp(I.kick(1,{d:.6}),900,.7),{v:.9,hall:.4});fx(5.95,lp(I.anvil(210,{d:.8}),1300,.7),{v:.4,hall:.4})}
// 6: nothing. Only the thread, and it can't hold any longer
dry(6.03,two(c=>asr(fm(.46,t=>midi(86+c*.07)*2**(t*.42),3.01,t=>.3+2.4*t),.08,.004)),{v:.07,hall:.4});for(const[t,v]of[[6.12,.1],[6.24,.13],[6.32,.15],[6.38,.18],[6.42,.2],[6.455,.24],[6.48,.28]])dry(t,plus(I.tick(2700+t*200),ad(bp(noise(.03),3600,2),.0004,.012)),{v,pan:sin(t*40)*.3,room:.2});
{const t=6.5;C(t,1.15,{hall:.5});K(t,1.15);fx(t,I.boom(.8,{d:1.7,f:140,to:28}),{v:.75,hall:.25});fx(t,I.anvil(1640,{d:.8}),{v:.34,room:.2});b8(t,[[0,38],[.1,24]],1.1,1.05,{dec:1,gl:.3,drive:4});crash(t,.4);spit(t,.35,26,.5,{lo:2600,hi:9000,p:1.7});
 // both ends of it, left and right
 for(const[s,n]of[[-.6,50],[.6,57]])fx(t+.004,sat(ad(lp(saws(1,q=>midi(n)*(1+1.6*exp(-q/.05)+.03*sin(TAU*23*q)*exp(-q/.3)),{n:3,det:14}),q=>700+5200*exp(-q/.09),2),.0008,.5),2.2),{v:.24,pan:s,echo:.2,hall:.25});
 // hands
 fx(6.66,I.sweep(1,{d:.34}),{v:.5});[[6.8,-.5],[6.88,.5]].forEach(([q,p])=>{fx(q,lp(I.brand(1500,1),2600,.7),{v:.42,pan:p,room:.3});dr(q,once('h',4,i=>I.hat(.032+.006*i)),{v:.4,pan:p});low(q,.45,.3)});
 // the light falls, and you hear it for a long time
 fx(6.62,two(c=>{const d=1.3,x=plus(sine(d,q=>2100*2**(-3.3*(q/d)**.9)+16*sin(TAU*7*q)),bp(noise(d),q=>2300*2**(-3*(q/d)**.9),6).map(v=>v*1.1));return each(asr(x,.12,.7),(v,q)=>v*(1-.6*q/d)*lerp(c?.8:1,1,q))}),{v:.17,hall:.6,echo:.2});be(6.56,I.choir([50,53,57],1.35,{a:.08,r:1,vow:'oh',vib:26}),{v:.3,hall:.6});pad(6.6,[38,45],1.45,.9,{a:.1,r:.5,f:520,wow:26});fx(7.25,I.gust(1.2,{f0:240,f1:760,f2:360}),{v:.3,hall:.15})}
// whoever tells it, from far down
{const V=['oh','oo','ah','oo'],P=[0,-2,1,-3,0,3,-1];for(const[t,b]of[[.55,49],[4.2,25],[6.52,25]])for(let k=0,i=0;k<b;k+=3.4,i++)fx(t+k/T.cps,crush(I.mum(33+P[i%7]*.7,V[i%4],1,.1),8000,6),{v:.22,hall:.45,room:.1})}
Z=''}
// the wait in the app: the same night, eight seconds long, without an end. Each bed is one clip laid over its own tail
if(APP){const P=8,x=1.2,m=x*SR|0,tile=(c,k,o)=>{for(const q of c)for(let i=0,n=q.length;i<m;i++){const g=sin(i/m*PI/2);q[i]*=g;q[n-1-i]*=g}for(const j of[0,1])D.add(S(BED-x+j*P),c,{on:k,...o})};
 tile(I.wind(P+x,{v:1,s:11,f:380,whistle:.6}),'fx',{v:.46,hall:.1});tile(I.fire(P+x,{cr:9}),'fx',{v:.22});tile(I.vinyl(P+x,1),'bed',{v:.9});tile(I.pad([38,45],P+x,{a:.01,r:.01,f:420,wow:24}),'bed',{v:.8*.17,hall:.35});
 const th=lp(I.kick(1,{d:.5}),260,.7);for(let t=46.5;t<56.6;t+=2){ba(t,th,{v:.5});ba(t+.75,th,{v:.34})}cow(50,[[74,.75],[77,.75],[76,1.2]],.2,{oct:0,gh:0,ec:.5,hl:.75,wow:28,f:1500})}
require('fs').writeFileSync(__dirname+'/c_kicks.json',JSON.stringify(KT));X.save(D,__dirname+'/c_desk');
