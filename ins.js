'use strict';
// ---------- instruments and noises. Each one gives back a clip, or a pair for left and right ----------
const S=require('./syn.js'),{SR,TAU,PI,sin,cos,exp,tanh,abs,mn,mx,cl,lerp,midi,db,rng,buf,noise,brown,sine,saws,fm,modal,pluck,flt,lp,hp,bp,each,ad,asr,rise,gain,sat,crush,plus,rev,norm}=S;
const two=f=>[f(0),f(1)],at=(x,t)=>{const o=Math.round(t*SR),b=new Float32Array(x.length+o);b.set(x,o);return b};
const I={};
// ---- skins
// a big drum: the note drops as the skin settles, the higher modes die first, and a stick you can hear on a phone
I.taiko=(f=66,{d=1,slap=1,drop=.9,low=1}={})=>{const L=1.6*d,m=(r,a,t,dr=drop)=>ad(sine(L,t2=>f*r*(1+dr*exp(-t2/.02)+.1*exp(-t2/.13))),.0015,t*d*3.2,{p:1}).map(v=>v*a);
 const x=plus(m(1,.95*low,.36),m(1.594,.55,.2,.5),m(2.136,.42,.15,.4),m(2.65,.3,.12,.3),m(3.5,.2,.09,.2),ad(lp(noise(.3),t=>1500*exp(-t/.05)+220,.8),.001,.2).map(v=>v*.75),ad(bp(noise(.06),2300,1.1),.0005,.05).map(v=>v*.55*slap),ad(bp(noise(.12),540,1.1),.0008,.1).map(v=>v*1.7*slap),ad(sine(.2,t=>f*5.3*(1+.5*exp(-t/.01))),.001,.11).map(v=>v*.42),ad(sine(.16,t=>f*7.9*(1+.4*exp(-t/.008))),.001,.07).map(v=>v*.3));return norm(sat(x,2.1),1)};
// a small tight one
I.shime=(f=310,v=1)=>norm(plus(ad(sine(.3,t=>f*(1+.35*exp(-t/.008))),.0006,.16),ad(sine(.3,f*1.83),.0006,.1).map(x=>x*.6),ad(sine(.2,f*2.7),.0006,.06).map(x=>x*.35),ad(bp(noise(.1),3400,.9),.0004,.05).map(x=>x*.9)),v);
// the rim and wood
I.ka=(f=900)=>norm(plus(modal(.12,[[f,.8,.05],[f*1.7,.6,.035],[f*2.9,.35,.025]],{det:.02}),ad(bp(noise(.03),3800,1),.0003,.02).map(x=>x*.6)));
// four players who never hit at quite the same time
I.war=(v=1,{f=64,n=4,d=1,slap=1}={})=>{const R=rng(),L=buf(1.9*d),Rr=buf(1.9*d);for(let i=0;i<n;i++){const x=I.taiko(f*(.93+R()*.16+(i>2?.32:0)),{d:d*(.85+R()*.25),slap:slap*(.7+R()*.6)}),o=Math.round((i?R()*.016:0)*SR),p=(i/(n-1||1)*2-1)*.62,a=cos((p+1)*PI/4),b=sin((p+1)*PI/4),g=v*(i>2?.55:.8)/Math.sqrt(n)*1.55;for(let k=0;k<x.length&&k+o<L.length;k++){L[k+o]+=x[k]*a*g;Rr[k+o]+=x[k]*b*g}}return[L,Rr]};
// the hit under a film's title: a fall into the deep, all drums at once, air
I.boom=(v=1,{d=2.4,f=108,to=31,air=1,dirt=1}={})=>{const sub=ad(sat(sine(d,t=>to+(f-to)*exp(-t/.11)),1.6),.002,d*1.15).map(x=>x*.85),mid=ad(sat(sine(.7,t=>74+190*exp(-t/.05)),3.4),.001,.42).map(x=>x*.7*dirt),kn=ad(bp(noise(.3),t=>900*exp(-t/.12)+260,.9),.001,.24).map(x=>x*1.5*dirt),W=I.war(1,{f:52,n:5,d:1.25,slap:.8});return two(c=>{const a=ad(lp(noise(1.6),t=>5200*exp(-t/.16)+170,.6),.001,1.05).map(x=>x*.8*air),r=ad(lp(noise(d),t=>260+240*exp(-t/.5),.7),.01,d*.95).map(x=>x*.5);return sat(plus(sub,mid,kn,a,r,W[c].map(x=>x*.95)),1.35).map(x=>x*v*.8)})};
// ---- metal
I.cym=(d=2.2,{lo=2600,v=1,dark=0}={})=>two(()=>{const R=rng(),M=[];for(let i=0;i<34;i++){const f=lo*(1+R()*3.4)*(1+R()*.1);M.push([f,.1*(1-i/60),d*(.35+R()*.75)*(f>7000?.6:1)])}const n=noise(d);return plus(modal(d,M),ad(hp(n,dark?2400:4200,.7),.0015,d*.75).map(x=>x*.5),ad(bp(noise(.25),dark?3000:5200,.6),.0005,.18).map(x=>x*.7)).map(x=>x*v*.42)});
I.rcym=(d=1.4,o={})=>I.cym(d*1.3,o).map(x=>{const y=rev(x.slice(0,Math.round(d*SR)));const e=.012*SR;for(let i=0;i<e;i++)y[y.length-1-i]*=i/e;const a=.3*SR;for(let i=0;i<a;i++)y[i]*=i/a;return y});
I.gong=(d=5,f=62,v=1)=>two(()=>{const R=rng(),M=[[f,.7,d],[f*1.51,.5,d*.9],[f*2.03,.45,d*.8]];for(let i=0;i<26;i++)M.push([f*(2.3+R()*13),.22*exp(-i/18),d*(.25+R()*.4)]);const x=modal(d,M,{det:.01}),sh=modal(d,Array.from({length:22},()=>[900+R()*3200,.05,d*(.2+R()*.3)]));return plus(each(x,(q,t)=>q*mn(1,t/.012)),each(sh,(q,t)=>q*(1-exp(-t/.22)))).map(q=>q*v*.45)});
I.anvil=(f=1180,{d=1.1,v=1}={})=>norm(plus(modal(d,[[f,.55,d*.8],[f*1.493,.5,d*.62],[f*2.532,.42,d*.5],[f*3.51,.34,d*.36],[f*4.43,.26,d*.26],[f*5.74,.2,d*.18],[f*6.9,.14,d*.12],[f*.41,.25,.12]],{det:.006}),ad(bp(noise(.04),4600,.8),.0003,.022).map(x=>x*.9),ad(sine(.12,t=>170+260*exp(-t/.012)),.0006,.09).map(x=>x*.7)),v);
// steel leaving steel, and the note it leaves in the air
I.shing=(d=1.5,v=1)=>two(()=>{const R=rng(),a=ad(bp(noise(d),t=>2600+6200*cl(t/.2)**.7-900*cl((t-.2)/1),2.2),.05,.34,{h:.12}).map((x,i)=>x*(.75+.25*sin(TAU*(230+220*i/SR)*i/SR))*1.5),M=[];for(let i=0;i<14;i++)M.push([3050*(1+R()*2.1),.12,d*(.4+R()*.7)]);const ring=modal(d,M);return plus(a,at(each(ring,(x,t)=>x*mn(1,t/.05)*(.8+.2*sin(TAU*7.5*t))),.13)).map(x=>x*v*.55)});
I.bell=(f,{d=2.4,v=1,soft=0}={})=>norm(plus(modal(d,[[f,.8,d],[f*2.005,.42,d*.72],[f*2.98,.22-.12*soft,d*.45],[f*4.13,.16-.1*soft,d*.3],[f*5.43,.1-.07*soft,d*.2],[f*.5,.16,d*.6]],{det:.0012}),ad(bp(noise(.02),6000,1),.0004,.012).map(x=>x*.12*(1-soft))),v);
// ---- winds and strings
const body=x=>plus(x.map(v=>v*.62),bp(x,285,3).map(v=>v*.55),bp(x,470,3.4).map(v=>v*.4),bp(x,1150,2.2).map(v=>v*.3),bp(x,2700,1.6).map(v=>v*.16));
I.spic=(n,{v=1,d=.16,br=1}={})=>two(()=>{const f=midi(n),x=saws(d+.12,f,{n:4,det:9});return body(ad(lp(plus(x,bp(noise(d+.12),mn(5200,f*7),1).map((q,i)=>q*.5*exp(-i/SR/.012))),t=>mn(8200,f*(3+9*br*v*exp(-t/.06))+500),.8),.004,d*1.5)).map(q=>q*v*.62)});
I.str=(n,d,{v=1,a=.25,r=.4,br=1,vib=9,trem=0}={})=>two(()=>{const f=midi(n),x=saws(d,f,{n:6,det:13,vib,vr:5.3,vd:a,drift:5});if(trem)each(x,(q,t)=>q*(.62+.38*abs(sin(PI*trem*t))));return body(asr(lp(x,t=>mn(7000,f*4+1500*br),.7),a,r)).map(q=>q*v*.5)});
// brass opens up as it gets louder
I.horn=(n,d,{v=1,a=.045,r=.18,br=1,un=4,growl=0,vib=6}={})=>two(()=>{const f=midi(n),e=t=>cl(t/a)*(1-.25*cl((t-a)/.25))*(t>d-r?cl((d-t)/r):1),x=saws(d,t=>f*2**((-38*exp(-t/.028))/1200),{n:un,det:8,vib,vr:5,vd:.35,drift:4});if(growl)each(x,(q,t)=>q*(1-growl*.45+growl*.45*sin(TAU*27*t+sin(TAU*3.1*t))));const y=lp(lp(x,t=>mn(9000,f*(1.2+7.5*br*v*e(t))+180),.75),t=>mn(11000,f*(3+11*br*v*e(t))+500),.6);return sat(each(plus(hp(y,40,.7),bp(y,480,2.4).map(q=>q*.7),bp(y,1250,2).map(q=>q*.45)),(q,t)=>q*e(t)),1.5).map(q=>q*v*.5)});
// the low blast that every trailer has
I.braam=(ns,d=2.2,{v=1,br=1}={})=>{const P=ns.map(n=>I.horn(n,d,{v:1,a:.05,r:d*.62,br:1.25*br,un:5,growl:.7}));return two(c=>sat(plus(...P.map(p=>p[c])),1.7).map(q=>q*v*.62))};
// a choir: voices without words, then the shape of a mouth
const VOW={ah:[[640,1,90],[1080,.55,110],[2500,.26,150],[3300,.17,200],[4200,.06,260]],oh:[[440,1,80],[800,.4,95],[2450,.12,150],[3000,.1,190]],oo:[[340,1,70],[640,.2,85],[2400,.05,150],[2900,.05,190]]};
I.choir=(ns,d,{v=1,a=.35,r=.7,vow='ah',to=null,vib=17,air=.05}={})=>two(()=>{const src=plus(...ns.map(n=>saws(d,midi(n),{n:5,det:15,vib,vr:5.1,vd:.2+a*.6,drift:9})),bp(noise(d),2600,.5).map(q=>q*air*Math.sqrt(ns.length))),s2=lp(src,2300,.5);
 const mouth=V=>plus(...V.map(([f,g,w])=>bp(s2,f,f/w*.62).map(q=>q*g)));let y=mouth(VOW[vow]);if(to){const z=mouth(VOW[to]);for(let i=0;i<y.length;i++){const u=cl(i/y.length*1.5);y[i]=y[i]*(1-u)+z[i]*u}}return asr(y,a,r).map(q=>q*v*1.25/Math.sqrt(ns.length))});
I.harp=(n,{v=1,t60=1.9}={})=>norm(plus(lp(pluck(t60*.9,midi(n),{bright:.42,t60}),5200,.7),ad(sine(t60*.5,midi(n)),.002,t60*.6).map(q=>q*.16)),v);
I.pizz=(n,{v=1}={})=>norm(body(pluck(.5,midi(n),{bright:.3,t60:.42})),v);
// ---- weather, fire, water, stone
I.wind=(d,{v=1,f=430,q=1.6,whistle=.5,s=1,sway=1}={})=>two(c=>{const R=rng(s*31+c*7),P=[0,1,2,3,4,5].map(()=>R()*TAU),w=t=>.5+.5*(sin(TAU*.13*t+P[0])*.5+sin(TAU*.31*t+P[1])*.3+sin(TAU*.71*t+P[2])*.2),g=t=>.25+.75*w(t)**1.6*(1+.2*sin(TAU*2.7*t+P[3]));
 return plus(bp(noise(d),t=>f*(.6+1.1*w(t)*sway),q).map((x,i)=>x*g(i/SR)*1.4),bp(noise(d),t=>1250+900*w(t+.2)+60*sin(TAU*3.3*t+P[4]),16).map((x,i)=>x*g(i/SR)**2*2.6*whistle),lp(noise(d),180,.7).map((x,i)=>x*g(i/SR)*.9)).map(x=>x*v)});
I.gust=(d,{v=1,f0=300,f1=1500,f2=420,q=.9,a=.4}={})=>two(()=>{const x=bp(noise(d),t=>{const u=t/d;return u<a?f0*(f1/f0)**(u/a):f1*(f2/f1)**((u-a)/(1-a))},q);return each(x,(y,t)=>{const u=t/d;return y*(u<a?sin(u/a*PI/2)**2:cos((u-a)/(1-a)*PI/2)**2)*v*1.5})});
const SPIT=(d,n,{lo=1200,hi=6800,v=1,p=1,s}={})=>two(()=>{const b=buf(d+.05),R=rng(s);for(let i=0;i<n;i++){const o=Math.floor(R()**p*d*SR),f=lo*(hi/lo)**R(),a=(R()**3*.9+.1)*v,t=.002+R()*.008,w=TAU*f/SR;for(let k=0;k<t*5*SR&&o+k<b.length;k++)b[o+k]+=sin(w*k)*exp(-k/SR/t)*a}return b});
I.spit=SPIT;
I.fire=(d,{v=1,cr=14,s}={})=>{const C=SPIT(d,Math.round(cr*d),{v:.55,s});return two(c=>{const R=rng(),p=R()*9;return plus(asr(lp(noise(d),t=>420+160*sin(TAU*1.7*t+p),.8),.05,.2).map((x,i)=>x*(.5+.25*sin(TAU*5.1*i/SR+p)+.2*sin(TAU*11.3*i/SR))*.55),C[c].map(x=>x*.5)).map(x=>x*v)})};
// something catches fire
I.fwoosh=(v=1,{d=.9,f=1900,low=1}={})=>{const C=SPIT(d,16,{v:.5,p:1.5});return two(c=>plus(each(bp(noise(d),t=>260+f*sin(cl(t/.34)*PI)**.8*(t<.17?1:.75)+240*exp(-t/.3),.75),(x,t)=>x*cl(t/.05)**1.3*exp(-t/(d*.3))*1.9),each(lp(noise(d),210,.8),(x,t)=>x*cl(t/.03)*exp(-t/(d*.34))*(.8+.2*sin(TAU*19*t))*2.1*low),C[c].map(x=>x*.55)).map(x=>x*v))};
// a brand pressed into the dark
I.brand=(f=2600,v=1)=>plus(ad(bp(noise(.32),t=>f*(1-.55*cl(t/.25)),.9),.002,.26).map(x=>x*.9),ad(sine(.14,t=>95+150*exp(-t/.02)),.001,.12).map(x=>x*.95),ad(bp(noise(.04),900,1.2),.0005,.03).map(x=>x*.8)).map(x=>x*v);
I.glass=(v=1,{n=90,d=1.5}={})=>two(c=>{const b=buf(d+.4),R=rng();for(let i=0;i<n;i++){const o=(i<14?R()*.018:.02+R()**2.1*d)*SR|0,f=1900+R()**1.3*7600,a=(i<14?.5:.34*(1-o/SR/d*.6))*(.25+R()*.75),M=modal(.3,[[f,a,.05+R()*.24],[f*1.52,a*.6,.04+R()*.14],[f*2.31,a*.3,.03+R()*.08]]);for(let k=0;k<M.length&&k+o<b.length;k++)b[k+o]+=M[k]}return plus(b.map(x=>x*.36),ad(hp(noise(.35),2600,.7),.0006,.2).map(x=>x*.95),ad(bp(noise(.09),1300,.9),.0005,.06).map(x=>x*.9)).map(x=>x*v)});
// stones that come down
I.rubble=(d,n,{v=1,lo=140,hi=900}={})=>two(()=>{const b=buf(d+.3),R=rng();for(let i=0;i<n;i++){const o=R()**1.5*d*SR|0,f=lo*(hi/lo)**R(),a=(1-o/SR/d*.75)*(.2+R()*.8),x=modal(.16,[[f,a,.09],[f*1.7,a*.6,.06],[f*2.6,a*.35,.04]]);for(let k=0;k<x.length&&k+o<b.length;k++)b[k+o]+=x[k]+(k<300?(R()*2-1)*a*.4*(1-k/300):0)}return lp(b,2600,.7).map(x=>x*v*.6)});
// stone doors: it sticks, it slips, it groans
I.doors=(d,v=1)=>two(c=>{const R=rng(91+c),x=buf(d),T=[];let t=.02;while(t<d-.05){T.push(t);t+=(.03+R()*.055)*(1-.35*sin(t/d*PI))}for(const q of T){const o=q*SR|0,a=(.35+R()*.65)*sin(cl(q/d*1.05)*PI)**.4;for(let k=0;k<260&&o+k<x.length;k++)x[o+k]+=(R()*2-1)*a*exp(-k/90)}const r=plus(bp(x,88,5).map(y=>y*5),bp(x,146,6).map(y=>y*4),bp(x,232,7).map(y=>y*3),bp(x,415,6).map(y=>y*2.2),bp(x,980,2).map(y=>y*.9)),n=asr(lp(noise(d),t=>150+60*sin(TAU*1.4*t),.8),.12,.25).map((y,i)=>y*(.7+.3*sin(TAU*17*i/SR+2*sin(TAU*2.3*i/SR)))*1.5),g=asr(bp(fm(d,t=>118-26*t/d+6*sin(TAU*2.1*t),1.41,t=>2.2+1.4*sin(TAU*3.7*t)),520,1.3),.15,.3).map(y=>y*.34);return plus(r,n,g).map(y=>y*v*.62)});
// a sweep as big as a sail
I.sweep=(v=1,{d=.75,low=1}={})=>two(()=>plus(each(bp(noise(d),t=>90+330*sin(cl(t/d*1.15)*PI)**1.3,.85),(x,t)=>x*sin(cl(t/d)*PI)**1.7*2.6),each(sine(d,t=>58-20*t/d),(x,t)=>x*sin(cl(t/d*1.1)*PI)**1.6*.75*low),each(bp(noise(d),1700,.9),(x,t)=>x*sin(cl(t/d)*PI)**3*(.55+.45*sin(TAU*23*t))*.22)).map(x=>x*v));
// ice: it cracks, and the cracks run away across it
I.ice=(d=1.2,v=1)=>two(c=>{const R=rng(333+c),b=buf(d+.3);for(let i=0;i<60;i++){const o=R()**.8*d*.8*SR|0,f=2300+R()*5600,a=(.15+R()**3*.85)*(.5+.5*o/SR/d),x=modal(.12,[[f,a,.03+R()*.08],[f*1.63,a*.5,.03]]);for(let k=0;k<x.length&&k+o<b.length;k++)b[k+o]+=x[k]*.5}const pew=(t0,f0,f1,L,a)=>{const o=t0*SR|0;let p=0;for(let k=0;k<L*SR&&k+o<b.length;k++){const t=k/SR;p+=TAU*(f1+(f0-f1)*exp(-t/(L*.13)))/SR;b[k+o]+=sin(p)*a*exp(-t/(L*.33))*mn(1,k/40)}};pew(.0,7400,420,.4,.5);pew(.17,6200,300,.42,.34);pew(.36,8200,520,.36,.3);pew(.62,5200,260,.5,.22);return plus(b,ad(hp(noise(.2),5200,.8),.001,.13).map(x=>x*.7)).map(x=>x*v)});
I.splash=(v=1)=>two(()=>plus(ad(bp(noise(1.3),t=>700+2600*exp(-t/.22),.6),.004,.85).map(x=>x*1.3),ad(lp(noise(.5),t=>160+500*exp(-t/.05),.8),.002,.4).map(x=>x*1.6),ad(sine(.4,t=>52+90*exp(-t/.05)),.002,.32).map(x=>x*.8)).map(x=>x*v));
I.bubbles=(d,n,v=1)=>two(()=>{const b=buf(d+.15),R=rng();for(let i=0;i<n;i++){const o=R()*d*SR|0,f=260+R()**1.4*900,L=.025+R()*.06,a=.15+R()*.5;let p=0;for(let k=0;k<L*3*SR&&k+o<b.length;k++){const t=k/SR;p+=TAU*f*(1+t/L*.38)/SR;b[k+o]+=sin(p)*a*exp(-t/L)*mn(1,k/60)}}return b.map(x=>x*v*.5)});
I.heart=(v=1,f=58)=>{const th=(f0,a,d)=>ad(sat(plus(sine(.4,t=>f0*(1+.75*exp(-t/.02))),sine(.4,t=>f0*2.5*(1+.3*exp(-t/.02))).map((x,i)=>x*.42*exp(-i/SR/.05)),lp(noise(.4),620,.8).map((x,i)=>x*2.4*exp(-i/SR/.028)),sine(.4,t=>f0*6.2*(1+.4*exp(-t/.02))).map((x,i)=>x*.3*exp(-i/SR/.035))),2.1),.003,d).map(x=>x*a);return plus(th(f,1,.24),at(th(f*.86,.62,.2),.165)).map(x=>x*v)};
// air pulled in: everything turned round
I.suck=(d,{v=1,f0=240,f1=5200,q=.8,k=5}={})=>two(()=>rise(bp(noise(d),t=>f0*(f1/f0)**((t/d)**1.4),q),k).map(x=>x*v*2.2));
I.mum=(n,vow='ah',v=1,d=.075)=>{const x=lp(saws(d,t=>midi(n)*(1+.06*exp(-t/.02)),{n:2,det:10}),3000,.6);return norm(asr(plus(...VOW[vow].map(([f,g,w])=>bp(x,f,f/w*.4).map(q=>q*g))),.006,.03),v)};
I.tick=(f=1400,v=1)=>modal(.05,[[f,.7,.03],[f*2.42,.4,.018],[f*3.9,.2,.01]]).map(x=>x*v);
// ---- the street
I.kick=(v=1,{f=49,drive=2.6,d=.34}={})=>sat(plus(ad(sine(d+.1,t=>f+210*exp(-t/.013)+48*exp(-t/.06)),.0008,d*1.6),ad(hp(noise(.02),2200,.8),.0003,.01).map(x=>x*.7),ad(bp(noise(.07),760,1),.0004,.05).map(x=>x*.9),ad(sine(.12,t=>f*5.2*(1+.8*exp(-t/.01))),.0005,.07).map(x=>x*.35)),drive).map(x=>x*v*.9);
// the long bass that slides from note to note: L is [[seconds, note], …]
I.b808=(L,d,{v=1,drive=3.2,dec=1.6,gl=.05,a=.003}={})=>{const F=t=>{let f=midi(L[0][1]);for(let i=1;i<L.length;i++)if(t>L[i][0])f=lerp(f,midi(L[i][1]),cl((t-L[i][0])/gl));return f},x=sine(d,t=>F(t)*(1+.9*exp(-t/.018)));const y=sat(ad(x,a,dec*2),drive,.12),gr=bp(sat(x.map((q,i)=>q*exp(-i/SR/dec)),9,.2),t=>F(t)*7,.7);return hp(asr(plus(lp(y,2600,.6),gr.map(q=>q*.42),x.map((q,i)=>q*.35*exp(-i/SR/dec))),.001,.03),24,.7).map(q=>q*v*.72)};
I.clap=(v=1,{d=.22,f=1500}={})=>two(()=>{const n=noise(d+.1),x=bp(n,f,.9),y=buf(d+.1);const T=[0,.011,.021,.03];for(let i=0;i<y.length;i++){const t=i/SR;let e=0;for(let k=0;k<4;k++)if(t>=T[k])e=mx(e*(k<3?1:0),exp(-(t-T[k])/(k<3?.0045:d*.3))*(k<3?.8:1));y[i]=x[i]*e*2.6}return sat(plus(y,ad(hp(noise(d),4800,.8),.001,d*.7).map(q=>q*.28)),1.5).map(q=>q*v*.8)});
I.snare=(v=1)=>sat(plus(ad(sine(.25,t=>186+130*exp(-t/.012)),.0006,.16).map(x=>x*.8),ad(sine(.25,t=>331+90*exp(-t/.01)),.0006,.1).map(x=>x*.45),ad(bp(noise(.3),t=>3600-900*cl(t/.1),.6),.0006,.24).map(x=>x*1.3)),1.8).map(x=>x*v*.75);
const HAT=[205.3,304.4,369.6,522.7,540,800];
I.hat=(d=.045,v=1,o=1)=>{const L=d*2.2+.02,x=buf(L);for(const f of HAT){const w=f*o*4.1/SR;let p=(f*7.13)%1;for(let i=0;i<x.length;i++){p+=w;if(p>=1)p-=1;x[i]+=p<.5?1:-1}}return ad(hp(hp(plus(x.map(q=>q*.13),noise(L).map(q=>q*.4)),7200,.8),5200,.7),.0008,d*2).map(q=>q*v*.95)};
// the cowbell that plays the tune
I.cow=(n,{v=1,d=.34,drive=2.4,wow=0,r=1.4983}={})=>{const f=midi(n),w=t=>f*2**(wow*sin(TAU*.9*t+n)/1200),L=d+.12,a=saws(L,w,{pw:.5}),b=saws(L,t=>w(t)*r,{pw:.5}),c=ad(bp(noise(.02),f*4,1),.0003,.01);const x=plus(a.map(q=>q*.5),b.map(q=>q*.42),c.map(q=>q*.6)),y=plus(bp(x,mn(5200,f*2.15),1.05),x.map(q=>q*.16));const w2=lp(sat(norm(y),drive),8200,.6),k2=ad(bp(noise(.03),mn(7000,f*5.2),.9),.0003,.016);for(let i=0;i<w2.length;i++){const t=i/SR;w2[i]=(w2[i]*mn(1,t/.0008)*(1.15*exp(-t/.013)+.62*exp(-t/(d*.33))+.05*exp(-t/(d*.9)))+(i<k2.length?k2[i]*.9:0))}const z=mn(300,w2.length);for(let i=0;i<z;i++)w2[w2.length-1-i]*=i/z;return w2.map(q=>q*v*.5)};
// a dark chord under it all
I.pad=(ns,d,{v=1,a=.4,r=.6,f=900,wow=14}={})=>two(()=>{const x=plus(...ns.map(n=>saws(d,t=>midi(n)*2**(wow*sin(TAU*.43*t+n)/1200),{n:4,det:17,pw:.5})));return asr(lp(x,t=>f*(.8+.2*sin(TAU*.21*t)),.8),a,r).map(q=>q*v*.42/Math.sqrt(ns.length))});
I.reese=(n,d,{v=1,f=420,q=1.1,a=.02,r=.08}={})=>sat(asr(lp(saws(d,midi(n),{n:3,det:22}),f,q),a,r),2.2).map(x=>x*v*.55);
I.zap=(f0,f1,d,{v=1,cr=0,c=.25}={})=>{let x=sine(d,t=>f1+(f0-f1)*exp(-t/(d*c)));x=ad(plus(x,sine(d,t=>(f1+(f0-f1)*exp(-t/(d*c)))*2.01).map(q=>q*.4)),.002,d*1.2);if(cr)x=crush(x,cr,5);return sat(x,1.8).map(q=>q*v*.6)};
I.vinyl=(d,v=1)=>two(c=>{const R=rng(77+c),b=noise(d).map(x=>x*.012);const N=d*9|0;for(let i=0;i<N;i++){const o=R()*d*SR|0,a=R()**5*.6+.05;for(let k=0;k<30&&o+k<b.length;k++)b[o+k]+=(R()*2-1)*a*exp(-k/7)}return hp(lp(b,6800,.7),260,.7).map(x=>x*v)});
module.exports={...S,I,two,at};
