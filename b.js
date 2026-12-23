'use strict';
// ---------- version B: war drums. A big room, skins, horns, a choir, and noises as they are ----------
const M=require('./ins.js'),X=require('./mixdown.js'),{I,Desk,SR,TAU,PI,sin,cos,exp,abs,mn,mx,cl,lerp,midi,rng,buf,noise,brown,sine,saws,modal,lp,hp,bp,each,ad,asr,rise,gain,sat,plus,rev,norm,two,at}=M,T=require('./times.json');
M.seed(4242);const LEN=50.5,LIT=46,D=new Desk(LEN),fx=(t,x,o)=>D.add(t,x,{on:'fx',...o}),mu=(t,x,o)=>D.add(t,x,{on:'mu',...o}),dry=(t,x,o)=>D.add(t,x,{on:'dry',...o}),tn=(t,x,o)=>D.add(t,x,{on:'ton',...o});
const rr={},memo={},R=rng(77),A=(a,b)=>a+(b-a)*R();
// strings: short notes, three takes of each so no two neighbours are the same. High ones sit left, low ones right
const sp=(t,n,v=.5,d=.16)=>{const i=rr[n]=((rr[n]|0)+1)%3,k=n+'|'+d+'|'+i,x=memo[k]||(memo[k]=I.spic(n,{d,br:.9+.12*i}));tn(t+A(-.004,.006),x,{v:v*A(.88,1.1),pan:cl((60-n)/60,-.45,.45),hall:.22,room:.25})};
const ost=(t,L,v,d,u=.125)=>L.forEach((n,i)=>n&&sp(t+i*u,n,v*(i%8===0?1.25:i%8===3||i%8===6?1.1:.85),d));
const horn=(t,L,v=.7,o={})=>{let q=t;for(const[n,d]of L){if(n)tn(q,I.horn(n,d*1.02+.08,{r:.12,...o}),{v,pan:.18,hall:.42});q+=d}};
const kit={};const once=(k,n,f)=>{const i=rr[k]=((rr[k]|0)+1)%n,q=k+i;return kit[q]||(kit[q]=f(i))};
const TK=(t,v,f=62)=>mu(t,once('tk'+f,4,()=>I.taiko(f*A(.98,1.02),{slap:1.7})),{v:v*.56,pan:A(-.12,.12),hall:.3,room:.2}),SH=(t,v,f=310)=>mu(t,once('sh'+f,4,()=>I.shime(f*A(.97,1.03))),{v:v*.46,pan:-.38+A(-.05,.05),hall:.2,room:.3}),KA=(t,v,f=900,p=.4)=>mu(t,once('ka'+f,3,()=>I.ka(f*A(.96,1.04))),{v:v*.4,pan:p,hall:.2,room:.35}),WAR=(t,v,o={},to=mu)=>to(t,I.war(1,{slap:1.5,...o}),{v:v*.8,hall:.36,room:.12});
// the march: three, three, two
const march=(t,bars,v,{sh=1,ka=1,hard=0}={})=>{for(let b=0;b<bars;b++){const q=t+b;[0,3,6].forEach((s,i)=>TK(q+s*.125,v*(i?.72:1),i===2?74:62));if(hard)WAR(q,v*.7);for(let s=0;s<8;s++)if(sh)SH(q+s*.125,v*sh*[1,.35,.5,.85,.4,.5,.95,.6][s]);if(ka){KA(q+.25,v*ka*.7);KA(q+.75,v*ka);KA(q+.875,v*ka*.5)}}};
const roll=(t,d,v0,v1,f=78,k=2)=>{let q=0,u=.125;while(q<d-.005){const p=q/d,v=lerp(v0,v1,p**k);TK(t+q,v*A(.85,1.1),f+(Math.round(q/u)%2)*9);SH(t+q,v*.7);if(p>.5)u=.0625;q+=u}};
const crash=(t,v=.5,o={})=>mu(t,I.cym(2.6,o),{v,hall:.3}),swell=(t1,d,v=.5)=>mu(t1-d,I.rcym(d),{v,hall:.2});
const spit=(t,d,n,v,o={})=>fx(t,I.spit(d,n,{v:1,...o}),{v,hall:.12});
// ---- 0: the cold
fx(0,I.wind(6.1,{v:1,s:3}),{v:.62,hall:.1});fx(.2,I.gust(1.9,{f0:240,f1:900,f2:300}),{v:.3,pan:-.4,hall:.2});fx(1.8,I.gust(2,{f0:300,f1:1300,f2:380}),{v:.34,pan:.4,hall:.2});fx(3,I.gust(1.4,{f0:260,f1:1100,f2:420}),{v:.26,pan:-.2,hall:.2});
tn(0,I.str(38,6,{a:1.8,r:.3,br:.5}),{v:.34,hall:.5});tn(.4,I.str(45,5.6,{a:2,r:.3,br:.4,trem:9}),{v:.16,hall:.6,pan:.2});tn(1.6,I.choir([50,57],2.6,{a:1.3,r:.9,vow:'oo'}),{v:.24,hall:.8});
for(const[t,v]of[[1,.5],[1.5,.24],[3,.62],[3.5,.3]])mu(t,I.war(1,{f:60}),{v:v*.34,hall:1.1});
[[3,86,.2],[3.3,93,.13],[3.62,98,.1]].forEach(([t,n,v])=>tn(t,I.bell(midi(n),{d:2.4,soft:1}),{v,hall:.9,pan:-.35}));tn(3,I.str(81,1.1,{a:.8,r:.1,br:.6}),{v:.12,hall:.6,pan:-.3});
// ---- 4: it falls
{const d=1.9;fx(4,two(c=>{const x=plus(rise(bp(noise(d),t=>200*(4800/200)**((t/d)**1.25),.6),3.4).map(v=>v*2.6),rise(lp(brown(d),t=>120+900*(t/d)**2,.8),2.6).map(v=>v*4.2));return each(x,(v,t)=>v*(.78+.22*sin(TAU*(17+13*t)*t+c))*lerp(c?.45:1,1,cl(t/d)))}),{v:.4,hall:.12});
 fx(4,I.suck(d,{f0:160,f1:3800,k:4}),{v:.3});spit(4.2,1.7,46,.4,{p:.6});
 [50,51,53,56,57,59].forEach((n,i)=>tn(4,two(()=>rise(lp(saws(d,t=>midi(n)*2**((t/d)**1.6*(12+i*.6)/12),{n:3,det:16}),t=>500+5200*(t/d)**2,.8),3.3)),{v:.17,pan:(i/5-.5)*1.2,hall:.3}));roll(4,1.88,.16,.8,72,1.7);WAR(4,.36);WAR(5,.42);swell(5.9,1.6,.62);tn(4,I.horn(38,1.9,{a:1.7,r:.05,growl:.8,br:1.4}),{v:.36,hall:.3})}
// ---- 6: a white picture, no sound but the blood in the ears. Then the ground breaks
dry(5.96,asr(sine(.4,t=>3960+14*sin(TAU*6*t)),.12,.05),{v:.022});dry(6.02,lp(I.heart(1,52),900,.7),{v:.34});
{const t=6.33;fx(t,I.boom(1.05,{d:2.8}),{v:1,hall:.34});WAR(t,1.05,{n:5},fx);WAR(t+.5,.4,{f:58});fx(t+.06,I.rubble(1.7,95,{v:.9}),{v:.6,hall:.28});fx(t,I.fwoosh(1,{d:1.9,low:1.2}),{v:.62,hall:.2});spit(t+.1,2.1,70,.5,{p:1.5});tn(t,I.braam([26,38,45,50],2.7),{v:.92,hall:.42});tn(t,I.gong(4.5,55),{v:.36,hall:.3});crash(t,.5,{dark:1})}
// ---- 7: the name, branded in, letter by letter
march(7,3,.82,{hard:1});ost(7,[45,45,48,45,52,45,48,45,45,45,48,45,52,48,50,48],.46);ost(9,[41,41,45,41,48,41,45,41,41,45,48,45,53,48,45,43],.5);
horn(7,[[57,.5],[60,.25],[64,.75],[62,.25],[60,.25],[60,.75],[57,.25],[53,.5],[57,.5]],.72);horn(7,[[45,.5],[48,.25],[52,.75],[50,.25],[48,.25],[48,.75],[45,.25],[41,.5],[45,.5]],.46,{br:1.15});
tn(8,I.choir([45,52,57,60],1.05,{a:.5,r:.35,vow:'oh'}),{v:.34,hall:.6});tn(9,I.choir([41,48,53,57],1.1,{a:.1,r:.4,vow:'ah'}),{v:.36,hall:.6});crash(9,.34);
for(let n=0;n<11;n++){const t=7+(n<5?.25+n*.125:1+(n-5)*.125),p=((n<5?n/4:(n-5)/5)-.5)*1.1;fx(t,I.brand(2900-n*70),{v:.4,pan:p,hall:.16,room:.2});spit(t+.03,.3,7,.3)}
[[9.04,.6],[9.27,.62],[9.41,.8]].forEach(([t,v],i)=>{WAR(t,v,{f:66+i*5});KA(t,.8,700)});for(let i=0;i<11;i++)if('KEEP IT LIT'[i]!==' ')fx(9+(i+1)/22,I.tick(1500+i*30),{v:.1,pan:(i/10-.5)*.8,room:.3});
// ---- 10: you move, I burn. The room holds its breath
fx(9.94,I.gust(.42,{f0:300,f1:1900,f2:700}),{v:.3});for(let k=0;k<6;k++){TK(10+k*.5,.36,58);if(k<5)TK(10.375+k*.5,.18,84)}for(let k=0;k<24;k++)mu(10+k*.125,I.tick(k%4?2300:1750),{v:k%4?.035:.075,pan:.3,room:.35});
[[10,53,.5],[10.5,57,.5],[11,55,.5],[11.5,60,.5],[12,64,.75],[12.75,62,.25]].forEach(([t,n])=>{tn(t,I.pizz(n),{v:.34,hall:.3,pan:.1});tn(t,I.harp(n+12),{v:.2,hall:.45,pan:-.2})});ost(10,[41,0,48,0,41,0,48,0,48,0,55,0,48,0,55,0,48,0,55,0,48,55,60,55],.34);tn(10,I.str(53,1.1,{a:.2,br:.3}),{v:.13,hall:.4});tn(11,I.str(55,2,{a:.3,br:.4}),{v:.14,hall:.4});
[[11,740,104,.5],[11.5,860,112,.56],[12.5,620,86,.78]].forEach(([t,k,f,v],i)=>{fx(t,I.ka(k),{v:.36+i*.05,room:.4});fx(t,I.taiko(f,{d:.6}),{v:v*.62,room:.25,hall:.12});fx(t+.28,I.fwoosh(1,{d:.6,f:1500}),{v:.26+i*.07,hall:.16});if(i===2){fx(t,I.bell(midi(81),{d:1.4}),{v:.16,hall:.5});fx(t+.06,I.bell(midi(88),{d:1.4}),{v:.12,hall:.5})}});
// it jumps
fx(13.05,I.fwoosh(1.1,{d:.8,f:2300}),{v:.6,hall:.16});horn(13.02,[[50,.2],[57,.68]],.62,{br:1.5,growl:.4});roll(13.02,.9,.4,1.1,80,1.2);fx(13.22,two(c=>rise(bp(noise(.7),t=>260+7200*(t/.7)**1.6,.8),3).map((v,i)=>v*2*lerp(c?1.2:.5,1,i/SR/.7))),{v:.42});swell(13.94,.9,.5);
// ---- 14: glass
fx(14,I.glass(1.1,{n:120,d:1.7}),{v:.72,hall:.2,room:.15});fx(14,I.boom(.95,{d:2.1,f:96}),{v:.9,hall:.26});WAR(14,.95,{n:5},fx);tn(14,I.gong(3,49),{v:.22,hall:.3});fx(14.06,I.rubble(.8,26,{lo:500,hi:2400}),{v:.22});
[[14.35,.5],[14.95,.62]].forEach(([t,v])=>{tn(t,I.braam([26,38],1,{br:.7}),{v:v*.72,hall:.3});TK(t,.5,50)});[69,76,81,88].forEach((n,i)=>tn(14.4+i*.05,I.bell(midi(n),{d:1.8}),{v:.24,hall:.5,pan:-.3+i*.2}));[81,86,93].forEach((n,i)=>fx(15+i*.06,I.bell(midi(n),{d:i>1?1.5:.5}),{v:.2,hall:.4,pan:.2}));
fx(15.45,I.suck(.53,{f0:260,f1:5200}),{v:.42});swell(15.98,1.1,.6);roll(15.5,.46,.3,.85,82,1);
// ---- 16: feed me. Four steps up, then the light
[[45,48],[48,55],[50,57],[52,59]].forEach(([n,h],k)=>{const t=16+k*.5;WAR(t,.86+k*.06,{f:60+k*4});tn(t,I.horn(n,.44,{br:1.2+k*.12,r:.1}),{v:.6,hall:.36,pan:.15});tn(t,I.horn(n+7,.44,{br:1.2+k*.12,r:.1}),{v:.46,hall:.36});tn(t,I.horn(n+12,.44,{br:1.3+k*.12,r:.1}),{v:.42,hall:.36,pan:-.15});tn(t,I.braam([n-12],.5,{br:.9}),{v:.4});for(let i=0;i<4;i++){sp(t+i*.125,69+[0,3,7,10][i]+[0,3,5,7][k],.34+k*.05);sp(t+i*.125,57+[0,3,7,10][i]+[0,3,5,7][k],.3)}TK(t+.25,.4,86);SH(t+.375,.7);fx(t,I.fwoosh(1,{d:.55,f:1300+k*250}),{v:.24+k*.05,hall:.12})});
fx(17.5,I.suck(.47,{f0:300,f1:6400}),{v:.36});swell(17.98,.9,.6);roll(17.5,.47,.45,1,84,1);
{const t=18;fx(t,I.boom(.7,{d:1.7,f:120,to:36}),{v:.8,hall:.24});WAR(t,1,{n:5});crash(t,.62);tn(t,I.choir([57,61,64,69,73],1.04,{a:.03,r:.4,vow:'ah'}),{v:.62,hall:.6});[[45,.5],[52,.42],[57,.46],[61,.36],[64,.34]].forEach(([n,v],i)=>tn(t,I.horn(n,1.03,{a:.03,r:.42,br:1.35}),{v,hall:.45,pan:i*.14-.28}));tn(t,I.str(81,1.3,{a:.03,r:.6,br:1.2,trem:11}),{v:.2,hall:.4,pan:-.4});
 [57,61,64,69,73,76,81,85,88,93].forEach((n,i)=>tn(18.06+i*.036,I.harp(n,{t60:1.4}),{v:.26,hall:.45,pan:-.5+i*.1}));[81,85,88,93].forEach((n,i)=>fx(18.36+i*.07,I.bell(midi(n),{d:1.7}),{v:.2,hall:.5,pan:-.2+i*.15}));fx(18.02,I.fwoosh(1,{d:1.1}),{v:.42,hall:.2})}
// ---- 19: the heart is the drum
for(let k=0;k<6;k++){const t=19+k*.5,n=38+[0,1,3,5,7,8][k];fx(t,I.heart(1,56+k),{v:.92,hall:.1,room:.16});fx(t+.01,sine(.09,midi(81+k)).map((x,i)=>x*exp(-i/SR/.03)),{v:.085,hall:.4});tn(t,I.str(n,.52,{a:.03,r:.06,br:.6+k*.12,trem:12}),{v:.3+k*.035,hall:.2});tn(t,I.str(n+12,.52,{a:.03,r:.06,br:.5+k*.12,trem:12}),{v:.16+k*.03,hall:.2,pan:.2});if(k>1)for(let i=0;i<4;i++)mu(t+i*.125,I.tick(2100),{v:.05+k*.012,pan:.35,room:.3});if(k>2)tn(t,I.choir([n+12,n+19],.56,{a:.06,r:.1,vow:'oh'}),{v:.16+k*.045,hall:.4});if(k>3)WAR(t,.5+k*.04)}
roll(21,.97,.18,1,80,1.6);swell(21.98,1.2,.62);fx(21.5,I.suck(.48,{f0:300,f1:5000}),{v:.26});
// ---- 22: run
crash(22,.42);for(let b=0;b<4;b++){const t=22+b*.5;TK(t,1,60);TK(t+1/3,.66,72);TK(t+5/12,.5,84);WAR(t,.5);for(let i=0;i<6;i++)SH(t+i/12,[1,.3,.55,.3,.85,.6][i]*.8);sp(t,40,.62);sp(t+1/6,40,.42);sp(t+1/3,47,.5);for(const q of[0,.25])fx(t+q,plus(I.taiko(150,{d:.3,slap:1.6}).map(x=>x*.6),bp(noise(.07),2900,.8).map((x,i)=>x*exp(-i/SR/.014)*.6)),{v:.26,pan:q?.22:-.22,room:.3})}
[76,79,83,83,81,79,78,79,76,71,76,76].forEach((n,i)=>{if(i!==3&&i!==11){sp(22+i/6,n,.55);sp(22+i/6,n-12,.5)}});tn(22,I.horn(52,1.95,{a:.03,r:.2,br:1.1}),{v:.4,hall:.35});tn(22,I.horn(59,1.95,{a:.03,r:.2}),{v:.32,hall:.35,pan:-.2});horn(22,[[64,1/3],[67,1/3],[71,1/3],[69,1/3],[66,1/3],[64,1/3]],.4);fx(22,I.gust(2,{f0:500,f1:2400,f2:1200,a:.3}),{v:.4});
// ---- 24: lift
[0,1,2,3].forEach(k=>{const t=24+k*.5;fx(t,I.anvil(1080+(k%2)*130,{d:1.1}),{v:.42,hall:.26,room:.15,pan:k%2?.25:-.25});WAR(t,1.02,{f:55,n:5});fx(t,I.boom(.5,{d:1,air:.5}),{v:.62});tn(t,I.choir([38,45,50],.3,{a:.015,r:.14,vow:'oh',air:.5}),{v:.72,hall:.3});TK(t+.375,.42,80);SH(t+.25,.8);SH(t+.375,.5)});
[[24,50,.5],[24.5,50,.25],[24.75,53,.25],[25,52,.5],[25.5,50,.45]].forEach(([t,n,d])=>{tn(t,I.horn(n,d+.05,{br:1.5,growl:.35,r:.08}),{v:.62,hall:.3,pan:.12});tn(t,I.horn(n-12,d+.05,{br:1.7,growl:.6,r:.08}),{v:.56,hall:.25})});
// ---- 26: under, and up again
fx(26,I.splash(1),{v:.62,hall:.22});fx(26.04,I.bubbles(.55,34),{v:.46,hall:.1});fx(26.45,I.gust(1.3,{f0:380,f1:3600,f2:900,a:.22}),{v:.62,hall:.2});fx(26.5,I.splash(.8),{v:.42,hall:.2});fx(26.6,I.bubbles(.8,12),{v:.2,hall:.2});
[62,66,71,66,62,66,71,74,71,66,62,66].forEach((n,i)=>tn(26+i/6,I.harp(n),{v:.34,hall:.4,pan:-.4+(i%4)*.2}));tn(26,I.str(47,2,{a:.1,r:.3,br:.8}),{v:.3,hall:.4});tn(26,I.str(54,2,{a:.1,r:.3,br:.8}),{v:.2,hall:.4,pan:.3});[[26,78,1],[27,83,.67],[27.667,81,.36]].forEach(([t,n,d])=>{tn(t,I.str(n,d+.1,{a:.09,r:.14,br:1}),{v:.3,hall:.45,pan:-.25});tn(t,I.horn(n-12,d+.05,{a:.08,br:.7}),{v:.42,hall:.5})});TK(26,.9,54);TK(27,.6,54);WAR(27.5,.4);roll(27.66,.33,.3,.8,80,1);swell(27.98,1,.5);
// ---- 28: all of it at once
const tutti=(t,L,oc,v)=>{let q=t;for(const[n,d]of L){tn(q,I.horn(n,d+.06,{br:1.35,r:.1}),{v:.62*v,hall:.4,pan:.2});tn(q,I.horn(n-12,d+.06,{br:1.4,r:.1}),{v:.44*v,hall:.35,pan:.05});tn(q,I.horn(n+oc,d+.04,{br:1.15,un:3,r:.08}),{v:.3*v,hall:.4,pan:-.25});tn(q,I.str(n+12,d+.06,{a:.03,r:.08,br:1.2}),{v:.2*v,hall:.4,pan:-.45});q+=d}};
crash(28,.6);march(28,2,1,{hard:1});tutti(28,[[62,.375],[62,.125],[69,.75],[66,.25],[67,.25],[69,.25]],12,1);ost(28,[38,38,45,38,50,38,45,38,38,45,50,45,55,50,45,43],.56);ost(28,[62,66,69,66,74,69,66,62,62,66,69,74,79,74,71,67],.34);tn(28,I.choir([50,57,62,66],1.54,{a:.06,r:.08,vow:'ah'}),{v:.44,hall:.5});tn(29.5,I.choir([50,55,59,62],.56,{a:.04,r:.12,vow:'ah'}),{v:.44,hall:.55});fx(28,I.boom(.42,{d:1.1}),{v:.6});fx(28,I.fwoosh(1,{d:1.2}),{v:.32,hall:.2});
// ---- 30: the line of beacons
march(30,4,.92,{hard:1,ka:1});tutti(30,[[59,.75],[62,.25],[59,.5],[55,.5],[57,.75],[61,.25],[57,.5],[52,.5]],12,.92);ost(30,[43,43,50,43,55,43,50,43,43,50,55,50,59,55,50,47],.54);ost(32,[45,45,52,45,57,45,52,45,45,52,57,52,61,57,52,49],.58);ost(30,[67,71,74,71,79,74,71,67,67,71,74,79,83,79,74,71],.3);ost(32,[69,73,76,73,81,76,73,69,69,73,76,81,85,81,76,73],.34);
tn(30,I.choir([43,50,55,59],2.05,{a:.15,r:.2,vow:'oh',to:'ah'}),{v:.34,hall:.55});tn(32,I.choir([45,52,57,61,64],2.02,{a:.1,r:.06,vow:'ah'}),{v:.46,hall:.55});crash(30,.4);crash(32,.44);
[74,76,78,79,81,83,86].forEach((n,k)=>{const t=30.5+k*.5,p=[-.6,.5,-.4,.35,-.25,.15,0][k];fx(t,I.taiko(58+k*3),{v:.6+k*.03,hall:.36,pan:p*.4});fx(t,I.fwoosh(1,{d:.6,f:1300+k*110}),{v:.27+k*.025,hall:.2,pan:p});fx(t,I.bell(midi(n),{d:1.8}),{v:.2,hall:.6,pan:p})});
fx(31.8,two(c=>{const x=I.wind(2.24,{v:1,f:620,s:9})[c];return each(x,(v,t)=>v*(.25+1.1*(t/2.2)**1.5))}),{v:.8});fx(32.6,I.gust(1.4,{f0:500,f1:2600,f2:3200,a:.9}),{v:.4});swell(33.98,1.4,.62);roll(33.25,.74,.3,1.1,82,1.4);
// ---- 34: ice
dry(34,I.ice(1.1,1),{v:.5,hall:.75});dry(34,I.boom(.5,{d:.8,air:.3}),{v:.5});dry(34.5,I.ice(.6,.6),{v:.3,hall:.75});dry(34,I.choir([74,78,81,86],1,{a:.02,r:.4,vow:'oo',vib:6}),{v:.3,hall:.9});[86,90,93,98].forEach((n,i)=>dry(34.02+i*.07,I.bell(midi(n),{d:1.6,soft:1}),{v:.12,hall:.9,pan:-.3+i*.2}));dry(34.74,I.suck(.25,{f0:900,f1:7200,k:3}),{v:.3});
// ---- 35: the armoury, steel on every eighth
march(35,3,.86,{hard:1,sh:1.1});TK(38,1,56);tutti(35,[[59,.75],[62,.25],[59,.25],[57,.25],[55,.5],[62,1]],12,.9);horn(38,[[57,.5],[54,.5]],.42);ost(35,[43,43,50,43,55,43,50,43,43,50,55,50,59,55,50,43],.52);ost(37,[38,38,45,38,50,38,45,38],.5);ost(35,[67,0,74,71,0,74,79,0,67,0,74,71,79,74,71,67,74,0,69,66,0,69,74,0],.32);tn(35,I.choir([43,50,55,59],1.95,{a:.05,r:.1,vow:'ah'}),{v:.3,hall:.5});tn(37,I.choir([38,50,57,62],.95,{a:.05,r:.1,vow:'ah'}),{v:.32,hall:.5});crash(35,.42);
[0,2,4,7,9,12,14,16,19,21].forEach((q,i)=>{const t=35+i*.25,f=midi(74+q);fx(t,modal(.9,[[f,.7,.7],[f*2.76,.4,.42],[f*5.4,.22,.2],[f*8.9,.1,.1]]),{v:.2,hall:.34,pan:i%2?.45:-.45});fx(t,ad(bp(noise(.09),6200,1.4),.001,.06),{v:.2,pan:i%2?.45:-.45});fx(t,I.ka(1250),{v:.12,room:.3})});
fx(37.5,I.anvil(790,{d:1.7}),{v:.66,hall:.34,room:.2});fx(37.5,I.boom(.6,{d:1.1}),{v:.75});WAR(37.5,1.05,{n:5});spit(37.51,.5,26,.6,{lo:3200,hi:9000,p:1.8});
fx(37.96,I.shing(1.7,1),{v:.6,hall:.4});fx(38.06,I.gust(.3,{f0:900,f1:5200,f2:2600}),{v:.34});WAR(38.1,1.12,{f:58,n:5},fx);fx(38.1,I.boom(.6,{d:.9,air:.6}),{v:.82});SH(38.1,1);
// ---- 39: the gate
fx(38.8,I.wind(5.4,{v:1,f:270,whistle:.3,s:5}),{v:.4,hall:.2});tn(39,I.str(38,2.1,{a:.7,r:.15,br:.45}),{v:.34,hall:.5});tn(39,I.str(45,2.1,{a:.9,r:.15,br:.35}),{v:.17,hall:.6,pan:.2});tn(39.05,I.gong(4,49),{v:.13,hall:.5});
fx(39.34,I.doors(1.28,1),{v:1.45,hall:.4,room:.2});fx(39.5,I.rubble(1.1,30),{v:.16,hall:.3});fx(40.6,I.taiko(43,{d:1.6}),{v:.6,hall:.6});tn(39.8,I.choir([50,57],1.18,{a:1,r:.03,vow:'oo',to:'oh'}),{v:.34,hall:.5});
fx(40.55,I.suck(.42,{f0:300,f1:3600,k:3.4}),{v:.5});tn(40.3,two(c=>rev(I.choir([57,62,69],.67,{a:.02,r:.6,vow:'ah'})[c])),{v:.3});
{const t=41;fx(t,I.boom(1.1,{d:3.2,f:92,to:27}),{v:1,hall:.42});WAR(t,1.05,{f:50,n:5,d:1.4},fx);fx(t,I.sweep(1,{d:.85}),{v:.78,hall:.3});fx(t+.02,I.gust(1.2,{f0:300,f1:2100,f2:500,a:.14}),{v:.62,hall:.25});tn(t,I.gong(5,55),{v:.42,hall:.4});crash(t,.4,{dark:1});tn(t,I.braam([26,38,45],2.9),{v:.7,hall:.45});tn(t,I.choir([38,45,50,57,64,69],2.9,{a:.05,r:1.9,vow:'ah'}),{v:.82,hall:.75});tn(t+.02,I.choir([76,81],2.6,{a:.3,r:1.9,vow:'oo',vib:12}),{v:.2,hall:.9})}
for(const[t,v]of[[41.5,.7],[43,1]]){fx(t-.36,I.sweep(1,{d:.95}),{v:.8*v,hall:.32});fx(t,I.taiko(46,{d:1.4}),{v:.46*v,hall:.45})}for(const t of[42.25,43.72])fx(t-.3,I.sweep(1,{d:.7,low:.5}),{v:.3,hall:.3});
horn(42.25,[[62,.7],[69,1.05]],.36,{a:.12,r:.5,br:.7});tn(42.4,I.str(50,1.7,{a:.6,r:.6,br:.5}),{v:.2,hall:.6});for(let i=0;i<8;i++)if(i!==5)fx(41.6+(i+1)/16,I.tick(1300+i*40),{v:.12,room:.3,pan:(i/7-.5)*.8});
// ---- 44: your turn. It waits
fx(43.7,I.wind(LIT+1.2-43.7,{v:1,s:3}),{v:.52,hall:.12});fx(44.2,I.fire(LIT-44,{cr:9}),{v:.24});tn(43.8,I.str(38,LIT-43.6,{a:.8,r:.2,br:.4}),{v:.24,hall:.5});for(const t of[44.5,45.25])mu(t,I.war(1,{f:56}),{v:t===44.5?.17:.1,hall:.9});
// ---- the tap: a flint, a breath, a fire
{const t=LIT;for(const[d,v]of[[0,.7],[.13,1]]){fx(t+d,ad(bp(noise(.09),t=>4200+3000*t/.09,1.2),.008,.07),{v:.62*v,room:.3});spit(t+d+.03,.14,12,.6*v,{lo:3000,hi:9000,p:1.4})}
 fx(t+.28,I.fwoosh(1.2,{d:2,low:1.3}),{v:.85,hall:.24});fx(t+.28,I.boom(.9,{d:1.9}),{v:.85,hall:.26});spit(t+.35,1.7,60,.5,{p:1.3});[[.5,38,.85],[.75,45,.95],[1,50,1.1]].forEach(([d,n,v])=>{WAR(t+d,v,{f:58+n*.2});tn(t+d,I.horn(n,.3,{br:1.4,r:.1}),{v:.6*v,hall:.35});tn(t+d,I.horn(n+12,.3,{br:1.3,r:.1}),{v:.42*v,hall:.35})});
 [50,57,62,66,69].forEach((n,i)=>tn(t+1,I.horn(n,1.5,{a:.03,r:.9,br:1.3}),{v:.42,hall:.45,pan:i*.12-.24}));tn(t+1,I.choir([50,57,62,66,69],1.7,{a:.04,r:1,vow:'ah'}),{v:.6,hall:.6});crash(t+1,.5);[62,66,69,74,78].forEach((n,i)=>tn(t+1+i*.03,I.bell(midi(n+12),{d:1.8}),{v:.12,hall:.6}));fx(t+1.1,I.gust(1,{f0:400,f1:4800,f2:900,a:.5}),{v:.62,hall:.15})}
// Ember talks low, in half words
{const V=['oh','ah','oo','ah','oh'],P=[0,3,-2,5,2,0,-3];for(const[t,a,b,ln]of T.say)for(let k=a,i=0;k<b;k+=3,i++)fx(t+(k-a)/T.cps,I.mum((ln==='start'&&t<1?41:46)+P[i%7]*.8,V[i%5]),{v:.2,room:.2,hall:.06})}
X.save(D,'/tmp/claude-0/s/557088338576/scratchpad/snd/b_desk');
