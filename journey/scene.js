// The space journey: lift-off, the flight, twelve places, the map and the postcards. Loaded only when the journey opens or one of its scenes is worn.
// It draws on the grid of the visits (TGS.G) with Ember as it looks right now. A place gets o: t pictures since it began, n the line Ember says, u pictures since that line, w who.
window.JRS=(()=>{
const {G,mix,pic,lay}=TGS,{sin,cos,PI,abs,min,max,floor,round,ceil,hypot,atan2,asin,sqrt}=Math,TAU=PI*2,fr=v=>v-floor(v),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=u=>{u=cl(u);return u*u*(3-2*u)},out=u=>1-(1-cl(u))**3,hx=n=>fr(abs(sin(n*12.9898)*43758.5453)),h2=(x,y)=>fr(abs(sin(x*127.1+y*311.7)*43758.5453)),B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>(B4[(y&3)*4+(x&3)]+.5)/16;
const ns=(x,y)=>{const i=floor(x),j=floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(h2(i,j),h2(i+1,j),a),lerp(h2(i,j+1),h2(i+1,j+1),a),b)},fb=(x,y)=>ns(x,y)*.55+ns(x*2.1+7,y*2.1+3)*.28+ns(x*4.3+1,y*4.3+9)*.17;
const W=156,H=100,grid=(w=W,h=H)=>new G(0,0,w,h);
// what doesn't move is worked out once and kept
const KEEP=new Map(),still=(k,g,f)=>{k+=g.w+'x'+g.h+':'+g.x0;let c=KEEP.get(k);if(!c){f(g);c=g.c.slice();if(KEEP.size>26)KEEP.delete(KEEP.keys().next().value);KEEP.set(k,c)}else g.c=c.slice();return g};
const memo=(k,f)=>{let c=KEEP.get(k);if(!c){c=f();if(KEEP.size>26)KEEP.delete(KEEP.keys().next().value);KEEP.set(k,c)}return c};
const ember=(g,w,q,x,y,flip)=>lay(g,w,pic(w,q),x,y,flip);
const shake=(g,dx,dy)=>{dx=round(dx);dy=round(dy);if(!dx&&!dy)return;const c=g.c.slice();for(let y=0,n=0;y<g.h;y++)for(let x=0;x<g.w;x++,n++)g.c[n]=c[cl(y-dy,0,g.h-1)*g.w+cl(x-dx,0,g.w-1)]};
const rumble=(g,u,n=8,p=3)=>{if(u>=0&&u<n)shake(g,(u%2?1:-1)*p*(1-u/n),((u>>1)%2?1:-1)*p*.7*(1-u/n))};
// a sky of stars in three depths. dx: how far it has moved
function stars(g,dx,n,seed){for(let i=0;i<n;i++){const d=i%3,sp=[.15,.4,1][d],x=g.x0+((hx(i*3+seed)*g.w-dx*sp)%g.w+g.w)%g.w,y=g.y0+hx(i*7+seed*5)*g.h;g.set(x,y,d===2?'#ffffff':d?'#8f9fd6':'#4a5590');if(d===2&&i%4===0)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])g.set(x+a,y+b,'#6f80c8')}}
const dusk=(g,P)=>g.all((x,y)=>{const v=(y-g.y0)/g.h+(x-g.x0)/g.w*.35+(bay(x,y)-.5)*.16;return v<.45?P[0]:v<.95?P[1]:P[2]});
function sky(g,dx=0,P=['#05060f','#090c1e','#0d1230'],n=90,seed=1){dusk(g,P);stars(g,dx,n,seed)}
// a ball with a surface. T(lon,lat,x,y) gives the colour in full light; L: where the light comes from
function ball(g,cx,cy,r,T,o={}){const L=o.L||[-.62,-.45,.64],rot=o.rot||0,dk=o.dark||'#05060f',tilt=o.tilt||0,ct=cos(tilt),st=sin(tilt);for(let y=floor(cy-r);y<=cy+r;y++)for(let x=floor(cx-r);x<=cx+r;x++){const nx=(x+.5-cx)/r,ny=(y+.5-cy)/r,q=nx*nx+ny*ny;if(q>1||g.i(x,y)<0)continue;const nz=sqrt(1-q),ax=nx*ct+ny*st,ay=-nx*st+ny*ct,k=T(atan2(ax,nz)+rot,asin(cl(ay,-1,1)),nx,ny),l=nx*L[0]+ny*L[1]+nz*L[2],v=l*1.25+(bay(x,y)-.5)*.22;g.set(x,y,v>.62?mix(k,'#ffffff',v>1.08?.22:0):v>.34?k:v>.12?mix(k,dk,.38):v>-.1?mix(k,dk,.66):mix(k,dk,.86))}
 if(o.air)for(let a=0;a<TAU;a+=.5/r){const X=cos(a),Y=sin(a),l=X*L[0]+Y*L[1];if(l>.05)for(let d=0;d<(o.airw||2);d++)if(l+.4-d*.25>bay(round(cx+X*(r+d)),round(cy+Y*(r+d))))g.mix(cx+X*(r+d),cy+Y*(r+d),o.air,.75-d*.25)}}
const glow=(g,x,y,r,k,a)=>{for(let j=floor(y-r);j<=y+r;j++)for(let i=floor(x-r);i<=x+r;i++){const d=1-hypot(i-x,j-y)/r;if(d>0){const q=d*a*4,n=floor(q)+(fr(q)>bay(i,j)?1:0);if(n)g.mix(i,j,k,min(1,n/4))}}};
const cross=(g,x,y,l,k,k2)=>{for(let d=-l;d<=l;d++){const c=abs(d)>l*.55?k2||mix(k,'#000000',.4):k;g.set(x+d,y,c);g.set(x,y+d,c)}g.set(x,y,'#ffffff')};
// a ring that runs outward: r its size, w its width, broken into dots at the end
const ring=(g,x,y,r,k,sq=1,gap=0)=>{for(let a=0;a<TAU;a+=.7/max(3,r))if(!gap||hx(floor(a*14))>gap)g.set(x+cos(a)*r,y+sin(a)*r*sq,k)};
const craters=(L,k1,k2)=>(lon,lat)=>{for(const [a,b,r] of L){let d=lon-a;d=((d+PI)%TAU+TAU)%TAU-PI;const q=hypot(d*cos(lat),lat-b)/r;if(q<1)return q>.72?k1:k2}return null};
const MOONC=craters([[-.7,-.5,.34],[.3,.2,.42],[.9,-.6,.25],[-.2,.8,.3],[1.4,.4,.3],[-1.4,.2,.36],[.1,-.9,.2],[2.2,-.2,.4],[2.9,.5,.3],[-2.3,-.4,.35]],'#e8e6e0','#8f8d96');
const TX={
 moon:(a,b)=>MOONC(a,b)||(fb(a*1.6+5,b*2)>.56?'#a5a3aa':'#c6c4c8'),
 earth:(a,b)=>abs(b)>1.22?'#ffffff':fb(a*1.5+2,b*2+4)>.55?(abs(b)<.4?'#5aa84a':'#7cb85a'):ns(a*3+9,b*5)>.72?'#ffffff':'#2a6ad0',
 mars:(a,b)=>b<-1.15||b>1.28?'#f8e8dc':abs(b-.1-sin(a*2)*.08)<.05&&abs(sin(a*.5))>.4?'#7a2a18':fb(a*1.8+3,b*2.4)>.57?'#a8452a':fb(a*3+1,b*3)>.6?'#e88a5a':'#cf6238',
 jup:(a,b)=>{let d=a-.55;d=((d+PI)%TAU+TAU)%TAU-PI;const e=hypot(d/.5,(b-.36)/.23);if(e<1)return e>.76?'#f3d9b8':e>.45?'#c8492c':'#e0693c';const w=b+sin(a*5+b*9)*.035+(fb(a*3,b*9)-.5)*.16,i=((floor((w+1.6)*6.2)%5)+5)%5;return['#e9cfa6','#b9784a','#f4e4c8','#c98f5c','#d9b088'][i]},
 sat:(a,b)=>{const w=b+(fb(a*2,b*10)-.5)*.07,i=((floor((w+1.6)*7)%4)+4)%4;return['#ead39a','#d9b873','#f5e6bd','#cfa862'][i]},
 ura:(a,b)=>fb(a*1.2,b*6)>.6?'#c9f4f0':b<-.7?'#e4fffb':'#8fdce0',
 nep:(a,b)=>{let d=a-.2;d=((d+PI)%TAU+TAU)%TAU-PI;if(hypot(d/.42,(b-.2)/.2)<1)return'#152a86';const w=fb(a*2.2+3,b*11);return w>.66?'#eaf4ff':w>.55?'#6aa0ff':b>.3?'#2a4fd0':'#3a68ea'}};
// rings of Saturn. part: 0 behind the planet, 1 in front
function rings(g,cx,cy,r,part,o={}){const k=o.k||.24,ti=o.tilt||-.32,ct=cos(ti),st=sin(ti);for(let y=floor(cy-r*2.4);y<=cy+r*2.4;y++)for(let x=floor(cx-r*2.5);x<=cx+r*2.5;x++){const dx=x+.5-cx,dy=y+.5-cy,X=dx*ct+dy*st,Y=(-dx*st+dy*ct)/k,q=hypot(X,Y)/r;if((Y>0?1:0)!==part)continue;if(q<1.28||q>2.25)continue;if(q>1.84&&q<1.92)continue;const n=fr(sin(floor(q*26)*7.3)*431.2);if(q>2.12&&n<.4)continue;const sh=!part&&X>r*.1&&X<r*1.3&&abs(Y)<r*2?.6:0;g.set(x,y,mix(n>.66?'#fff2cc':n>.33?'#d9b873':'#a88a58','#05060f',sh))}}
const lines=(g,t,n,k,sp=1)=>{for(let i=0;i<n;i++){const y=g.y0+hx(i*5+2)*g.h,L=4+hx(i)*12*sp,x=g.x0+g.w+20-((hx(i*9)*260+t*(5+hx(i+3)*9)*sp)%(g.w+60));for(let d=0;d<L;d++)g.mix(x+d,y,k,.75*(1-d/L))}};
const rock=(g,x,y,r,s,d=0,P=['#c9b8a8','#94827a','#5f5358','#332d3c'],bg='#0c0a18')=>{for(let j=floor(-r);j<=r;j++)for(let i=floor(-r);i<=r;i++){if(g.i(x+i,y+j)<0)continue;const a=atan2(j,i),q=hypot(i,j)/(r*(.78+.3*ns(a*1.6+s*9,s)));if(q>1)continue;const l=(-i-j*1.1)/r*.62+.35+(fb((i+40)*.18+s,(j+40)*.18)-.5)*.9+(bay(x+i,y+j)-.5)*.2;g.set(x+i,y+j,mix(l>.75?P[0]:l>.42?P[1]:l>.12?P[2]:P[3],bg,d))}};
// how far x, y is from a bone that is r0 thick at one end and r1 at the other. Below 0 is inside
const bone=(x,y,x0,y0,r0,x1,y1,r1)=>{const dx=x1-x0,dy=y1-y0,u=cl(((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy||1));return hypot(x-x0-dx*u,y-y0-dy*u)-lerp(r0,r1,u)};
// a jagged line of light
const bolt=(g,x,y,s,n,k='#ffffff',k2='#bfe0ff',sd=0)=>{for(let i=0;i<n;i++){g.rect(x,y,2,2,k);g.mix(x-1,y,k2,.8);g.mix(x+2,y,k2,.8);x+=(hx(i*3+sd)-.42)*4*s;y+=1.4}};
// two colours only: the moment of a hit. dark cells become cut-outs over lines that run away from cx, cy
const hit=(g,cx,cy,bg,ln,fig,eye,w,q,x,y,flip)=>{const m=grid(g.w,g.h);if(w)lay(m,w,pic(w,{...q,plain:1}),x,y,flip);g.all((i,j)=>{const k=m.get(i,j);if(k){const n=parseInt(k.slice(1,3),16)*.3+parseInt(k.slice(3,5),16)*.59+parseInt(k.slice(5,7),16)*.11;return n<62?eye:fig}const a=atan2(j-cy,i-cx),d=hypot(i-cx,j-cy),v=(a/TAU+.5)*58;return d>24+hx(floor(v)+9)*18&&fr(v)<.24+hx(floor(v))*.3+(d-24)*.004?ln:bg})};
// ---------- what the places are built from, so a scene to wear shows the same volcano as the arrival ----------
const m9=(q,m)=>((q%m)+m)%m,cols=(g,f)=>{for(let x=g.x0;x<g.x0+g.w;x++)f(x)},toEnd=(g,x,y,f)=>{for(let j=max(g.y0,floor(y));j<g.y0+g.h;j++)f(j)};
// Mars: the volcano. z: its size
const volTop=(x,cx,sy,z)=>{const d=abs(x-cx)/z;return d<9?sy+(d<6?2*z:0):sy+35*z*(1-Math.exp(-(d-9)/25))+(d>52?5*z:0)};
const marsSky=(g,y0,y1,sx,sy)=>{const S=['#1c0c18','#3a1620','#6a2a28','#a84c30','#dc8448','#f4b878'];g.all((x,y)=>S[cl(floor(cl((y-y0)/(y1-y0))*4.99+(bay(x,y)-.5)*1.1),0,5)]);for(let i=0;i<34;i++)g.set(g.x0+hx(i*3)*g.w,y0+hx(i*7+2)*(y1-y0)*.4,'#c89a9a');glow(g,sx,sy,34,'#9ac8ff',.55);g.disc(sx,sy,3.4,'#ffffff')};
const volcano=(g,cx,sy,z)=>{cols(g,x=>toEnd(g,x,volTop(x,cx,sy,z),y=>{const e=y-volTop(x,cx,sy,z),dx=(x-cx)/z,l=.62-dx*.0088+(fb(dx*.22+(dx>0?1:-1)*(y-sy)/z*.16+9,(y-sy+39)/z*.13)-.5)*.75+(bay(x,y)-.5)*.2;g.set(x,y,e<1&&dx<16?'#f8b080':abs(dx)>52&&e<6*z?(dx<0?'#7a2c1e':'#30101a'):l>.82?'#d8703e':l>.6?'#b04c2c':l>.38?'#84321f':l>.16?'#5a1f1c':'#38121a')}));g.disc(cx,sy+1.5,8*z,(a,b)=>b<-.1?'#2a0c14':'#6a2418',2*z)};
// on: pictures since it woke. big: how high it throws
const erupt=(g,cx,sy,z,on,t,big=1)=>{const p=cl(on/12);glow(g,cx,sy-4*z,(66*p*(1+.08*sin(t*.9))+4)*z,'#ff5a1e',.75);
 for(let i=0;i<40;i++){const a=(i+fr(on*.05))/40,y=sy-3-a*46*p*z,x=cx+(a*a*30*p+(hx(i+5)-.5)*(6+a*70))*z,r=(3.5+a*12)*p*z,hot=a<.3?0:a<.62?1:2;g.disc(x,y,r,(q,v)=>v>.45&&hot<2?hot?'#a83a2a':'#ff7a2b':v>.1?['#c8452a','#6a2630','#46202e'][hot]:v>-.45?['#7a2a2c','#46202e','#331826'][hot]:['#4a1a26','#331826','#26121e'][hot],r*.82)}
 for(let i=0;i<90;i++){const v=fr(hx(i)+on*(.028+hx(i+7)*.02)),a=(hx(i+2)-.5)*1.5*big,x=cx+a*v*44*p*z,y=sy-sin(min(1,v*1.15)*PI)*(26+hx(i+4)*26)*p*z*big+v*v*16*z;if(v<p*1.4)g.rect(x,y,hx(i+9)>.7?2:1,hx(i+9)>.5?2:1,v<.25?'#ffffff':v<.5?'#ffe27a':v<.75?'#ff9a2b':'#e0401a')}
 const hi=24*p*(1+.08*sin(t*.9))*z*big;for(let y=sy-hi;y<sy+2;y++){const q=(sy-y)/hi,b=(5*(1-q*.75)+sin(y*.8+t*1.4))*p*z;for(let x=-b;x<=b;x++)g.set(cx+x,y,abs(x)<b*.45?'#fffbe4':abs(x)<b*.75?'#ffe27a':'#ff8a2b')}
 for(const [s,k,b] of [[-1,1,1.7],[1,.8,1.5],[-1,.45,1.1],[1,.35,1]]){const len=cl((on-3)/34)*46*k*z;for(let d=0;d<len;d+=.5){const e=d/z,x=cx+(s*(7+e*(k>.7?.95:.5))+sin(e*.32+k*9)*1.6)*z,y=volTop(x,cx,sy,z)+(k>.7?1:4+e*.55)*z;g.rect(x-b*z/2,y,b*z+1,2,m9(floor(e*.6-t*.8),5)===0?'#fffbe4':d>len-3?'#ffffff':hx(floor(e)+k*50)>.4?'#ffb03b':'#ff6a1e')}}};
const dunes=(g,h)=>cols(g,x=>{const y0=h+sin(x*.05+2)*3+sin(x*.16)*1.2;toEnd(g,x,y0,y=>{const v=fb(x*.06+3,y*.2)+(bay(x,y)-.5)*.16;g.set(x,y,y<y0+1?'#e88a50':v>.62?'#8a3420':v>.42?'#5f2018':'#421418')})}),MR=['#e08a58','#a84a2c','#6a2618','#38101a'];
// Jupiter: clouds that bend around the storm, and the storm that looks back
const jclouds=(g,cx,cy,rx,ry,dk)=>g.all((x,y)=>{const dx=(x-cx)/rx,dy=(y-cy)/ry,q=hypot(dx,dy),a=atan2(dy,dx),sw=q<2.4?(2.4-q)*1.9:0,X=x+cos(a+PI/2)*sw*8,Y=y+sin(a+PI/2)*sw*5+sin(x*.07+y*.1)*2,w=(Y+(fb(X*.04+9,Y*.12+9)-.5)*16)/9.5,e=fr(w)>.86,k=['#e9cfa6','#c98f5c','#f4e4c8','#b9784a','#e0bf92','#d29a66'][m9(floor(w),6)],c=e?mix(k,'#7a4a2c',.35):fb(X*.09+9,Y*.3+9)>.66?mix(k,'#ffffff',.3):k;return dk?dk(x,y,c):c});
const eye=(g,cx,cy,rx,ry,t,o)=>{const T=memo('eye',()=>{const L=[];for(let r=0;r<26;r++)for(let a=0;a<72;a++){const q=r/25,A=a/72*TAU,v=ns(q*7+3,a/9)*.5*(1-abs(a-36)/36)+ns(q*7+3,8+a/9)*.5*(abs(a-36)/36)+ns(q*15,5+cos(A)*2+sin(A)*3)*.45;L.push(q>.9?'#ffe2bc':q>.74?(v>.45?'#e8a06a':'#d8743c'):q>.48?(v>.47?'#c8492c':'#a8321e'):q>.24?(v>.45?'#7a1e18':'#8f2a1c'):'#2a0a0e')}return L}),sp=t*(o.fast||.035),z=ry/25;
 for(let y=floor(cy-ry);y<=cy+ry;y++)for(let x=floor(cx-rx);x<=cx+rx;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry,q=hypot(dx,dy);if(q>=1)continue;const a=fr((atan2(dy,dx)+sp*(1.6-q)*TAU*.4+q*2.2)/TAU);g.set(x,y,T[floor(q*25.9)*72+floor(a*72)])}
 const slit=3.4*o.open*z*(o.wide||1),ex=cx-(o.sx||0),ey=cy+(o.sy||0),H2=12*z;g.disc(ex,ey,9*z+slit,'#160508',13*z);if(slit>.3)for(let y=-ceil(H2);y<=H2;y++)for(let x=-10;x<=10;x++){const v=(abs(x)/(slit*2+.6))**1.4+(y/H2)**2;if(v<1)g.set(ex+x,ey+y,v<.3?'#fff4c0':v<.6?'#ffd23f':v<.85?'#ff9a2b':'#e0501e')}
 if(o.open>.9){for(let y=-floor(11*z);y<=11*z;y++){const b=(1-(y/11/z)**2)*2.1*z;g.rect(round(ex-b/2),ey+y,max(1,round(b)),1,'#120204')}glow(g,ex,ey,26*z,'#ff8a2b',.22+.1*sin(t*.2))}};
// Saturn: the plane of the rings, seen from just above it. cx, cy, r: the planet, hy: the horizon
const ringRoad=(g,cx,cy,r,hy)=>{ball(g,cx,cy,r,TX.sat,{air:'#fff0c0',L:[-.7,-.3,.6]});const f=60,Z0=62,h=5.2,band=q=>{const n=ns(q*1.15+3,1.5)*.65+ns(q*3.1+8,4.5)*.35;return n>.66?'#fff0c8':n>.53?'#e8cf96':n>.42?'#c8a868':n>.33?'#a08048':n>.27?'#6e5636':'#171026'};
 g.all((x,y,k)=>{const e=y-hy;if(e<0)return k;const z=h*f/(e+.8),wx=(x-cx)*z/f,q=hypot(wx,Z0-z),far=cl((z-26)/40);let c=band(q);if(far>0)c=mix(c,'#b89a64',far);const sh=Z0-z<4&&abs(wx)<20||e<5&&abs(x-cx)<r+4?.5:0;c=mix(c,'#120c24',cl(sh+far*.35));return e<1?'#fff4d4':c})};
const iceRoad=(g,hy,n,off,skip)=>{for(let i=0;i<n;i++){const v=hx(i)**1.5,e=3+v*50,s=.6+e*.075,L=g.w+40,x=g.x0+L-10-((hx(i+40)*L+off*(.25+e*.09)*1.3)%L)-14,y=hy+e;if(skip&&skip(x,y,s))continue;g.disc(x,y,s*1.15,(a,b)=>b<-.25||a<-.45?'#ffffff':b>.35?'#6f7ea8':'#c4d8f2',s*.82);for(let d=-s;d<=s;d++)g.mix(x+d,y+s*.95,'#120c24',.5)}};
// Uranus: diamonds. h: this one burns
const deep=(g,y0)=>{g.all((x,y)=>{const v=(y-y0)/100+fb(x*.03+9,y*.09+9)*.55+(bay(x,y)-.5)*.16;return v>1.12?'#bff4ee':v>.92?'#8fdce0':v>.72?'#5ab4c8':v>.5?'#2f7ea6':v>.3?'#1d5480':'#12365c'});for(let i=0;i<9;i++){const x=g.x0+hx(i)*g.w,y=y0+6+hx(i+4)*26;g.disc(x,y,15+hx(i)*12,(a,b,X,Y)=>b>.2&&bay(X,Y)>.45?null:'#123a62',4+hx(i)*3)}};
const dia=(g,x,y,s,h)=>{for(let j=-s;j<=s;j++){const b=j<-s*.35?s*.62+(j+s)*.6:(s-j)*.78;for(let i=-floor(b);i<=b;i++)g.set(x+i,y+j,h?(j<-s*.35?'#fff4d0':i<b*.1?'#ffd873':'#ff8a2b'):j<-s*.35?(i<0?'#ffffff':'#d8f6ff'):i<-b*.35?'#ffffff':i<b*.2?'#a8ecff':'#5ac8f0')}};
const diaRain=(g,t,n,skip,h)=>{for(let i=0;i<n;i++){const d=hx(i),s=d>.86?5:d>.6?3:d>.3?2:1,v=1.1+s*.75,x=g.x0+hx(i+60)*(g.w+10)-5,y=g.y0+(hx(i+30)*(g.h+24)+t*v)%(g.h+24)-14;if(skip&&skip(x,y))continue;for(let q=1;q<s*4;q++)if(q%2)g.mix(x,y-s-q,'#ffffff',.4*(1-q/(s*4)));dia(g,round(x),round(y),s,h&&hx(i+5)<h);if(s>2&&(t+i*7)%20<3)cross(g,x+s*.4,y-s*.4,2,'#ffffff','#a8ecff')}};
// Neptune: clouds that race by, the dark spot, the wind
const windy=(g,mv)=>{const T=memo('nep',()=>{const c=[],K=['#081450','#0d2270','#1434a0','#1e50cc','#3470e8','#5e9af8','#a8d0ff'],f=(x,y)=>fb(x*.021+9,y*.15+sin(x*.03+y*.04)*.35+4);for(let y=0;y<H;y++)for(let x=0;x<312;x++){const s=x/312,v=.06+y/H*.36+(f(x,y)*(1-s)+f(x-312,y)*s-.4)*1.15+(bay(x,y)-.5)*.1;c.push(K[cl(floor((v+.06)*7.4),0,6)])}return c});g.all((x,y)=>{const Y=cl(y-g.y0,0,H-1),b=1+.45*sin(floor(Y/7)*2.4);return T[Y*312+m9(floor(x+mv*b),312)]})};
const spot=(g,cx,cy,rx,ry,t)=>{const V=memo('nspot',()=>{const L=[];for(let r=0;r<20;r++)for(let a=0;a<64;a++){const q=r/19,z=abs(a-32)/32,v=ns(q*6+5,a/8)*(1-z)+ns(q*6+5,8+a/8)*z;L.push(q>.86?(v>.5?'#0d2270':'#1434a0'):q>.6?(v>.52?'#0a1c66':'#081450'):q>.3?(v>.5?'#060f42':'#0a1c66'):'#040a30')}return L});for(let y=floor(cy-ry);y<=cy+ry;y++)for(let x=floor(cx-rx);x<=cx+rx;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry,q=hypot(dx,dy);if(q<1)g.set(x,y,V[floor(q*19.9)*64+floor(fr((atan2(dy,dx)+t*.05*(1.7-q)+q*3)/TAU)*64)])}
 for(let i=0;i<9;i++){const a=1+i*.19+sin(t*.03+i)*.03,x=cx+cos(a)*rx*.97,y=cy+sin(a)*ry*1.03,l=(5+hx(i+3)*9)*rx/31;g.rect(x-l,y+hx(i)*2-1,l*2,1,'#ffffff');g.rect(x-l*.6,y+hx(i)*2-2,l*1.3,1,'#d8eaff');g.rect(x-l*.8,y+hx(i)*2,l*1.4,1,'#a8d0ff')}};
// the wind bends around the fire at X, Y when fl grows
const wind=(g,t,n,X,Y,gu,fl)=>{const K=['#ffffff','#b4d6ff','#6aa4f8'];for(let i=0;i<n;i++){const s=3.2+hx(i+3)*4+gu*5,L=(9+hx(i)*22)*(1+gu*.9),y0=g.y0+hx(i*5+2)*g.h,x0=g.x0+g.w+30-((hx(i*9)*300+t*s)%(g.w+90));for(let d=0;d<L;d++){const x=x0+d,dx=x-X,R=fl*28+9,v=(y0-Y)/R,b=dx<18&&abs(v)<1.5&&dx>-46?(fl>.2||gu<.5?(v>=0?1:-1)*R*(1-abs(v)/1.5)*cl((18-dx)/18)*cl((dx+46)/30):0):0;g.mix(x,y0+b,K[i%3],.85*(1-d/L))}}};
// The wreck: worked out in the ship's own directions, a along it (the engines are on the right), b across. z: its size, lx, ly: a warm light near it, wake: every window lights up
const SHIPK=['#05090d','#0e1820','#1a2a36','#2e4656','#54788a','#a4ccd6'],turn=sw=>.13-sw*.02,onShip=(HX,HY,z,sw)=>(a,b)=>{const c=cos(turn(sw)),s=sin(turn(sw));return[HX+(a*c+b*s)*z,HY+(-a*s+b*c)*z]};
const wreckHull=(g,HX,HY,z,sw,t,lx,ly,wake)=>{const c0=cos(turn(sw)),s0=sin(turn(sw)),S=SHIPK;
 for(let y=max(g.y0,floor(HY-46*z));y<min(g.y0+g.h,HY+50*z);y++)for(let x=max(g.x0,floor(HX-66*z));x<min(g.x0+g.w,HX+60*z);x++){const dx=(x-HX)/z,dy=(y-HY)/z,a=dx*c0-dy*s0,b=dx*s0+dy*c0,nx=floor(a),ny=floor(b);let v=-1,win=0;
  const th=a>=-31&&a<=43?a<-18?8+(a+31)*.26:a>30?11.4+(a-30)*.12:11.4:0,edge=a<-31+hx(ny*3+5)*5,tear=hypot((a+7)*.86,b-1)<8.5+hx(floor(atan2(b-1,a+7)*5)+40)*4.5;
  if(abs(b)<th&&!edge){if(tear){v=m9(nx,5)===0?3:abs(b-1)<.6?2:hypot(a+7,b)<5?-1:0}else{v=b<-th+1.3/z?5:b<-th+3?4:b<-1?3:b<5?2:1;if(m9(nx,11)===0||ny===4||ny===-7)v=max(1,v-1);if(hx(floor(a/6)*7+floor(b/5)*31)<.14)v=max(1,v-1);if((ny===-4||ny===0)&&nx>3&&nx<37&&m9(nx,4)<2){v=0;win=1}}}
  if(b<=-10&&b>-23&&a>13+(-b-10)*.22&&a<29-(-b-10)*.3){v=b<-21.4?5:a<16+(-b-10)*.22?4:3;if(ny===-19&&a>17&&a<24){v=0;win=nx===22?2:1}}if(a>19.5&&a<19.5+1.5/z&&b<=-22&&b>-34)v=4;if(b>-31&&b<-29.6&&a>17&&a<24)v=3;
  if(a>30+(-b-11)*.55&&a<43&&b<=-11&&b>-25)v=b<-23.4||a<31.6+(-b-11)*.55?5:3;if(a>22+(b-11)*.75&&a<37&&b>=11&&b<26+hx(nx+3)*5)v=a<23.6+(b-11)*.75?4:m9(ny,6)===0?1:2;
  if(a>43&&a<50)for(const q of [-7.6,0,7.6])if(abs(b-q)<3.5-(a-43)*.12+(a>48?.6:0))v=a>48?1:b<q-1.6?5:3;
  {const A=a+44-b*.16,B=b-7+a*.05;if(A>-10&&A<7-hx(ny+70)*5&&abs(B)<3+(A+10)*.36){v=B<-2-(A+10)*.3?5:B<1?3:2;if(floor(A)===-2)v=1}}
  if(v<0)continue;const warm=cl(1-(hypot(x-lx,y-ly)-24)/64)*(v>0?1:.35);let k=win&&(wake?hx(nx*3+ny)<wake:0)||win===2||win&&nx>8&&nx<11&&t%47>8?'#ffd873':win?'#03060a':S[v];if(warm>0&&!win&&b*.3+a<26&&warm>bay(x,y)*.55)k=mix(k,'#ff9a4a',warm*.5);g.set(x,y,k)}
 const at=onShip(HX,HY,z,sw),[X,Y]=at(20.5,-35);if(t%30<4){glow(g,X,Y,5+6*z,'#ff3a2a',.8);g.rect(X-1,Y-1,2,2,'#ffb0a0')}else g.rect(X-1,Y-1,2,2,'#5a1a18');
 for(const [a,b,l,s] of [[-28,-4,10,1],[-27,5,14,-.8],[-28,1,8,.4]])for(let d=0;d<l;d++){const [x,y]=at(a-d*.72,b+sin(d*.4+t*.04+s)*2*s+d*.2*s);g.set(x,y,d%6===5?'#8fb0be':'#3c5464')}};
const thread=(g,tx,ty,L,t,wob)=>{for(let y=g.y0;y<L;y++){const x=tx+sin(y*.05)*.8+(wob>0?sin(y*.5+t*2)*wob*1.4:0),run=fr((y-t*3.4)/64);g.set(x,y,run<.1?'#ffffff':run<.2?'#bff4ff':'#7af0ff');if(run<.12){g.mix(x-1,y,'#7af0ff',.7);g.mix(x+1,y,'#7af0ff',.7)}}};
const voidSky=(g,n)=>{dusk(g,['#04070c','#081018','#0c1a24']);for(let i=0;i<n;i++)g.set(g.x0+hx(i*3+61)*g.w,g.y0+hx(i*7+4)*g.h,i%5?'#3a5464':'#b8d4e0');g.all((x,y,k)=>fb(x*.02+9,y*.04+9)+(bay(x,y)-.5)*.1>.6?mix(k,'#1c3a4a',.35):k)};
// The nebula: how far each cell is from somebody, and gas that streams around that somebody
const some=()=>memo('some',()=>{const L=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let d=hypot((x-107)*1.05,(y-17.5)*.92)-6.8;for(const b of [[106,23,3.2,105,30,4],[96,33,4.6,115,33.5,4.4],[105,33,9.2,103.5,56,6.4],[95,33,4.2,87,47,3.2],[87,47,3.2,91,60,2.1],[115.5,33.5,4,122,47,3],[122,47,3,131,55,1.9],[102,56,6,111,74,4.4],[111,74,4.4,112,96,3],[103,57,6,96,75,4.2],[96,75,4.2,83,91,2.7]])d=min(d,bone(x+.5,y+.5,...b));L[y*W+x]=d}return L}),someAt=(D,x,y)=>x<0||y<0||x>=W||y>=H?30:D[floor(y)*W+floor(x)];
const gas=()=>memo('gas',()=>{const D=some(),dd=(x,y)=>someAt(D,x,y),c=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=max(0,D[y*W+x]),q=cl(1-d/26),gx=dd(x+2,y)-dd(x-2,y),gy=dd(x,y+2)-dd(x,y-2),l=hypot(gx,gy)||1,X=x-gy/l*q*13,Y=y+gx/l*q*13,a=fb(X*.03+3,Y*.045+1),b=fb(X*.055+a*2.4+8,Y*.07+a*2),v=a*.55+b*.62+(bay(x,y)-.5)*.1+q*.07-.05,cool=x/W*.5+y/H*.32+(fb(x*.02+20,y*.03)-.5)*.9;const P=cool<.42?['#0c0620','#1e0c44','#43187a','#7a2aa8','#c050c8','#ff8adc','#ffd8f4']:['#060c22','#0c2048','#123e74','#1c70a0','#3ab4c8','#9aeee0','#f0fff4'];c.push(P[cl(floor((v-.2)*10.5),0,6)])}return c});
// one cell of the hole. on: how clearly it shows
const someCell=(x,y,d,c,on,t)=>{const z=bay(x,y);if(d<=0)return on>=z?h2(x*3+1,y*5+2)>.982?'#ffffff':h2(x,y+9)>.985?'#8f9fe0':'#020108':mix(c,'#04020c',.42+(d<-2?.16:0));if(on>0&&d<1.5)return on>z?ns(x*.2+t*.06,y*.2)>.42?'#ffffff':'#ffb8f0':c;return on>.5&&d<3&&z<.45?mix(c,'#ffffff',.4):c};
// A sun: its skin boils in six pictures. b: how bright it has become, pu: its beat
const SUNK=[['#ff7a1e','#ffa02e','#ffc85a','#ffe89a','#ffffff'],['#c22a1c','#e84a26','#ff7a3a','#ffb06a','#fff0d0']];
const sunRays=(g,cx,cy,r,c,s,t,b,pu)=>{for(let i=0;i<c;i++){const a=i/c*TAU+t*.006*(s?-1:1),l=(i%2?.55:1)*(5+b*(22+hx(i+s*5)*18)+pu*8)*(r>18?1:.62);for(let d=r+1;d<r+l;d+=.6){const q=(1-(d-r)/l)*(s?1.1:1.7);for(let v=-q;v<=q;v+=.8)g.mix(cx+cos(a)*d-sin(a)*v,cy+sin(a)*d+cos(a)*v,s?'#ff9a6a':'#ffe08a',.5+b*.35)}}};
const sun=(g,cx,cy,r,s,t,b,pu)=>{const P=SUNK[s],f=floor(t/3)%6,T=memo('sun'+s+r+f,()=>{const L=[];for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=hypot(x,y)/r;L.push(d>1?null:P[cl(floor((fb(x*.13+s*9+9+sin(f/6*TAU)*.5,y*.13+9+cos(f/6*TAU)*.5)*1.1+(1-d)*.75+(bay(x+40,y+40)-.5)*.14-.12)*5),0,4)])}return L});let i=0;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++,i++)if(T[i]){const n=P.indexOf(T[i]);g.set(cx+x,cy+y,b>.5&&n>1&&bay(x+40,y+40)<(b-.5)*.9+pu*.25?P[min(4,n+1)]:T[i])}};
const arc=(g,cx,cy,r,a0,h)=>{for(let q=0;q<=1;q+=.02){const a=a0+(q-.5)*.72,d=r+sin(q*PI)*h;g.rect(cx+cos(a)*d,cy+sin(a)*d,q>.3&&q<.7?2:1,1,q>.35&&q<.65?'#ffffff':'#ffd873')}};
// The black hole. R: its size. bent: the stars behind it are pushed aside
const bent=(g,cx,cy,k=1)=>g.all((x,y)=>{const dx=x-cx,dy=y-cy,d=hypot(dx,dy),b=1+900*k/(d*d+30),X=cx+dx/b*1.6,Y=cy+dy/b*1.6,s=h2(floor(X)+99,floor(Y)+99),v=(y-g.y0)/g.h+(bay(x,y)-.5)*.2;return s>.985?'#ffffff':s>.972?'#7f8fd6':v<.5?'#05040c':'#0a0716'});
const blackHole=(g,cx,cy,R,t,hot)=>{const key=cx+','+cy+','+R+','+g.x0+','+g.w,N=memo('disc',()=>{const L=[];for(let r=0;r<40;r++)for(let a=0;a<120;a++){const v=a/120,z=min(v,1-v)*2;L.push(ns(v*14+r*.24,r*.5)*z+ns((v+1)*14+r*.24+(v<.5?14:0),r*.5)*(1-z))}return L}),run=t*.013;
 const flat=memo('dc'+key,()=>{const L=[[],[]];g.all((x,y)=>{const dx=x+.5-cx,dy=(y+.5-cy)/.2+dx*.35,q=hypot(dx,dy);if(q>=R*1.25&&q<=R*3.1)L[dy>0?1:0].push([(y-g.y0)*g.w+x-g.x0,atan2(dy,dx)/TAU+.5,min(39,floor((q-R*1.25)/(R*1.85)*40)),1-(q-R*1.25)/(R*1.85),(bay(x,y)-.5)*.2+(dx<0?.14:-.1)]);return null});return L});
 const disc=p=>{for(const [i,a,r,v,o] of flat[p]){const s=v*1.1+N[r*120+floor(fr(a-run*(1.5+v*2))*120)]*.55-.25+o+hot*.35;if(s<.1)continue;g.c[i]=s>.98?'#fffbe4':s>.74?'#ffd873':s>.5?'#ff9a3b':s>.3?'#d8501e':'#7a2418'}};
 const HA=memo('ha'+key,()=>{const m=new Map();for(let a=0;a<TAU;a+=.006)for(let d=R*1.02;d<R*1.55;d+=.6){const i=g.i(cx+cos(a)*d,cy+sin(a)*d*1.02),v=1-(d-R)/(R*.55)+(hx(floor(a*40)+floor(d))-.5)*.4+(sin(a)<0?.15:-.12);if(i>=0&&v>.15)m.set(i,v>.92?'#fffbe4':v>.66?'#ffe27a':v>.42?'#ff9a3b':'#b8381a')}return[...m]});
 disc(0);for(const [i,k] of HA)g.c[i]=k;g.disc(cx,cy,R,'#000000');disc(1)};
// the Moon: ground, craters, and boots that were here first
const moonDust=(g,h)=>cols(g,x=>{const y0=h+sin(x*.04+2)*4+sin(x*.13);toEnd(g,x,ceil(y0),y=>{const d=y-y0,v=.42+fb(x*.05+9,y*.16)*.6-d*.004+(bay(x,y)-.5)*.14;g.set(x,y,d<1?'#f4f2ec':v>.86?'#dcdad4':v>.68?'#b8b6b8':v>.52?'#94929c':'#737180')})}),pit=(g,x,y,r)=>g.disc(x,y,r,(a,b)=>b<-.35&&a*a+b*b>.62?'#5a5866':a*a+b*b>.72?'#f0eee8':b<0?'#65636f':'#8b8992',r*.34);
const boot=(g,x,y,s,up,on)=>{const a=max(1,round(s)),p=max(1,round(s*.62)),e=max(1,round(s*.36)),d=on?'#1e1c2a':s>3?'#3a3846':'#565462';if(s<1.6){g.rect(x,y,1,1,d);if(on)g.set(x,y-1,'#ffffff');return}x=round(x-a/2);y=round(y);const y1=up?y:y+e+1,y2=up?y+p+1:y;g.rect(x,y1,a,p,d);g.rect(x+(a>3?.5:0),y2,max(1,a-1),e,d);if(s>3){g.set(x,y1+(up?0:p-1),on?'#8a7a5a':'#94929c');g.set(x+a-1,y1+(up?0:p-1),on?'#8a7a5a':'#94929c')}g.rect(x,y1+p,a,1,on?'#fff2c8':'#e8e6e0');g.rect(x,y2+e,max(1,a-1),1,on?'#ffffff':'#dcdad4')};
const beltSky=(g,n)=>{sky(g,30,['#06060e','#0c0a18','#150f24'],80,31);for(let i=0;i<n;i++)rock(g,g.x0+hx(i)*g.w,g.y0+hx(i+9)*g.h,1.5+hx(i+3)*3,i,.5)};
// ---------- the places ----------
const AT={}; // where Ember's head is, for each place
const P={
 // the ridge where it once fell
 launch(g,{t,n,u,w}){const X=66,r1=x=>62+sin(x*.05+1)*7+sin(x*.17)*2,r2=x=>78+sin(x*.07+4)*4+sin(x*.23)*1.5,go=n>0?u-9:-1,Y=go<0?70:70-out(go/9)*8-max(0,go-3)**2*.23,F=go>=0;
  still('launch',g,g=>{sky(g,0,['#07081a','#141a44','#3a2a6a'],80,3);ball(g,126,20,9,TX.moon);for(let x=0;x<W;x++)for(let y=0;y<H;y++){if(y>=r1(x))g.set(x,y,y<r1(x)+1?'#4a3a7a':'#1a1638');if(y>=r2(x))g.set(x,y,y<r2(x)+1?'#6a3a4a':fb(x*.12,y*.2)>.55?'#241420':'#1a0e18')}for(let i=0;i<9;i++){const x=14+i*5,y=r2(x)+4+(i%2)*3;g.rect(x,y,3,1,'#0c060c');g.set(x+1,y+1,'#0c060c')}});
  for(let i=0;i<9;i++)if((t+i*17)%60<6)cross(g,hx(i+80)*W,hx(i+90)*46,1,'#bcd0ff');
  if(F){const p=cl(go/8);glow(g,X,82,70,'#ff7a2b',.62*p*(1-cl((go-30)/22)*.6));glow(g,X,Y+10,40,'#ffb03b',.5);
   for(let y=max(0,floor(Y+6));y<88;y++){const v=cl((y-Y-6)/max(20,82-Y)),b=(5+v*7+sin(y*.7-t*1.7)*1.4)*(1-cl((go-26)/20)*.7);for(let x=-b-2;x<=b+2;x++){const q=abs(x)/b+(hx(y*3+floor(x)+t)-.5)*.35;if(q<1.12)g.set(X+x,y,q<.28?'#fffbe4':q<.52?'#ffe27a':q<.78?'#ffab35':q<.98?'#ff6a1e':'#b8301a')}}
   for(let i=0;i<34;i++){const s=i%2?1:-1,d=(8+hx(i)*60)*out(go/16),q=(4+hx(i+9)*6*(1-d/90))*min(1,.4+go/14);for(const [k,o] of [['#3a2436',0],['#6a4048',-1.4],['#c8704a',-2.8]])g.disc(X+s*d,84-hx(i+3)*7+o,max(1.5,q+o*.5),(a,b)=>o===-2.8&&d>30?null:k,max(1.2,(q+o*.5)*.7))}
   for(let i=0;i<40;i++){const a=-PI*hx(i),d=(10+hx(i+5)*44)*(.3+fr(hx(i+2)+go*.05));g.rect(X+cos(a)*d*1.3,84+sin(a)*d*.8,hx(i)>.6?2:1,1,i%3?'#ff8a2b':'#ffe27a')}
   for(let x=0;x<W;x++)if(abs(x-X)<30&&hx(x)>.35)g.rect(x,90+floor(hx(x+7)*8),2,1,abs(x-X)<14?'#ffb03b':'#d8501e')}
  else{glow(g,X,Y+4,30,'#ff8a2b',.4+(n>0?u*.05:0));if(n>0)for(let i=0;i<10;i++){const q=fr(hx(i)+u*.09),a=i/10*TAU+hx(i);g.set(X+cos(a)*26*(1-q),Y+sin(a)*20*(1-q),'#ffe27a')}}
  ember(g,w,{t,p:F?{w:1.62,l:1.7,e:'burn',m:'grit',hot:1,s:[.94,1.12]}:n>0?{w:-1.6,l:.9,e:'closed',s:[1.12,.86]}:{w:-2.2,l:1,e:t%46<43?'open':'closed'}},X,F?Y:Y+(n>0?2:sin(t*.3)));rumble(g,go,30,2.4)},
 // somebody was here first
 moon(g,{t,n,u,w}){const X=52,Y=68,L=t-9;
  still('moon',g,g=>{sky(g,0,['#04050c','#070912','#0a0d1c'],90,11);ball(g,122,26,17,TX.earth,{air:'#8ac4ff',rot:2});
   moonDust(g,60);for(const p of [[22,72,11],[140,78,12],[100,65,5],[8,92,9],[72,96,7]])pit(g,...p)});
  // the prints come over the hill and stop where you can see the Earth best
  const lit=n>0?cl((u-4)/9):0;
  for(let i=0;i<11;i++){const v=i/11,s=.9+v*4.4;boot(g,141-v*43+sin(v*4)*5+(i%2?1:-1)*s*.75,62+v**1.6*24,s,0,lit*12>i)}boot(g,97,88,5.4,1,lit>.9);boot(g,104.5,88,5.4,1,lit>.9);if(lit>.9)glow(g,101,90,18,'#ffe9b0',.35+.1*sin(t*.3));
  if(L>=0){g.disc(X,Y+11,min(24,8+L*3),(a,b)=>a*a+b*b>.7?'#f0eee8':b<-.2?'#4d4b58':'#6a6875',6);for(let i=0;i<70;i++){const a=hx(i)*TAU,q=out(L/26),d=(20+hx(i+4)*26)*q,z=(hx(i+8)*22)*sin(min(1,L/80)*PI*.86+.2);g.rect(X+cos(a)*d*1.25,Y+9+sin(a)*d*.3-z,hx(i)>.7?2:1,1,z>10?'#8f8d98':'#dcdad4')}}
  const f=cl(t/9),x=lerp(6,X,f),y=L<0?lerp(-22,Y,f*f):Y+sin(t*.25)*1.4;glow(g,x,y,32,'#ffb03b',.45);if(L<0)for(let d=0;d<40;d++)g.rect(x-d*.52,y-d*1.05,2,1,d<12?'#ffe27a':d<26?'#ff8a2b':'#a8381a');
  ember(g,w,{t,p:L<0?{w:-2.1,l:1.7,e:'burn',hot:1}:L<6?{w:-1.6,l:1.3,e:'closed',s:[1.24,.78]}:n>0&&u>5?{w:-2.9,l:1.1,e:'open',s:[1.02,.98]}:{w:-2.35,l:1.15,e:'glare',m:'smirk'}},x,y);rumble(g,L,7,2.6)},
 // the biggest volcano of them all has been out for millions of years. Not any more
 mars(g,{t,n,u,w}){const cx=101,SY=39,X=36,Y=62,on=n>0?u-12:-1;
  still('mars',g,g=>{marsSky(g,0,74,61,47);g.disc(60,14,2.2,(a,b)=>a+b<.2?'#d8c0b0':'#7a5a58',1.7);g.set(82,9,'#e8d8cc');g.set(83,9,'#a89890');volcano(g,cx,SY,1);dunes(g,77);for(const [x,y,r,s] of [[12,88,6,3],[128,90,8,5],[146,82,4,7],[74,93,4,9],[104,96,5,2]])rock(g,x,y,r,s,0,MR,MR[3])});
  // Ember throws a spark into it
  if(n>0&&u>2&&u<13){const q=(u-2)/10,x=lerp(X+9,cx,q),y=lerp(Y-4,SY,q)-sin(q*PI)*22;glow(g,x,y,9,'#ffd873',.7);for(let i=0;i<7;i++){const p=max(0,q-i*.035);g.rect(lerp(X+9,cx,p),lerp(Y-4,SY,p)-sin(p*PI)*22,i<2?2:1,i<2?2:1,i<2?'#ffffff':i<4?'#ffe27a':'#ff8a2b')}}
  if(on===0||on===1){hit(g,cx,SY,on?'#ff8a2b':'#ffffff',on?'#ffffff':'#1a0608',on?'#5a0f0a':'#1a0608','#ffffff',w,{t:12,p:{w:-2.6,l:1.4,e:'burn'}},X,Y);for(let x=0;x<W;x++)for(let y=ceil(volTop(x,cx,SY,1));y<H;y++)g.set(x,y,on?'#5a0f0a':'#1a0608');return}
  if(on>1)erupt(g,cx,SY,1,on-2,t);
  glow(g,X,Y,30,on>1?'#ff7a2b':'#ffb03b',.5);ember(g,w,{t,p:on>1?{w:on<16?-2.95:-2.5,l:on<16?1.6:1.15,e:on<16?'burn':'glare',m:'smirk'}:n>0?u<4?{w:-1.7,l:.8,e:'closed',s:[1.14,.86]}:{w:-2.8,l:1.4,e:'glare'}:{w:-2.4,l:1.1,e:t%50<47?'open':'closed'}},X,Y+sin(t*.3)*1.3);rumble(g,on>1?on-2:-1,26,3)},
 // rocks as big as houses. Ember doesn't fly around them
 belt(g,{t,n,u,w}){const X=84,Y=46,B=t-13;still('belt',g,g=>{beltSky(g,22);rock(g,18,86,15,1);rock(g,142,88,17,2);rock(g,148,14,11,3);rock(g,30,12,8,4,.1)});
  if(B<0){const x=lerp(-24,X-34,cl(t/12)**1.6);glow(g,x,Y,40,'#ffb03b',.5);rock(g,X+8,Y,33,12,0);lines(g,t,20,'#8fb0ff',1.4);ember(g,w,{t,p:{w:3.05,l:1.85,e:'burn',m:'grit',hot:1,s:[1.12,.92]}},x,Y);return}
  if(B<3){hit(g,X-6,Y,B===1?'#ffb03b':'#ffffff',B===1?'#ffffff':'#120a12',B===1?'#7a1a08':'#120a12','#ffffff',w,{t:12,p:{w:2.95,l:1.55,e:'burn',m:'roar'}},X-8,Y);return}
  const q=out((B-2)/16),z=cl((B-3)/22);glow(g,X,Y,50-z*14,'#ffb03b',.75-z*.35);if(z<1)for(let i=0;i<24;i++){const a=i/24*TAU+hx(i)*.2,r0=11+hx(i+2)*6+q*20,r1=r0+(20+hx(i+5)*22)*(1-z);for(let d=r0;d<r1;d+=.5){const b=(1-(d-r0)/(r1-r0))*1.8;for(let v=-b;v<=b;v+=.7)g.set(X+cos(a)*d-sin(a)*v,Y+sin(a)*d*.9+cos(a)*v,d<r0+6?'#fffbe4':d<r0+14?'#ffe27a':'#ffab35')}}
  for(let i=0;i<30;i++){const a=-1.5+hx(i)*3+(i%5===0?PI:0),d=(14+hx(i+6)*66)*q+B*.12*hx(i+3);rock(g,X+cos(a)*d*1.1,Y+sin(a)*d,1.6+hx(i+2)*5,i+50)}
  for(let i=0;i<50;i++){const a=hx(i+70)*TAU,d=(8+hx(i+90)*70)*q;g.set(X+cos(a)*d,Y+sin(a)*d,hx(i)>.5?'#94827a':'#c9b8a8')}
  ember(g,w,{t,p:B<16?{w:2.95,l:1.55,e:'burn',m:'roar',hot:1,s:[1.08,.96]}:n>0?{w:-2.6,l:1.1,e:u<26?'closed':'open',m:u<26?undefined:'smirk'}:{w:3,l:1.25,e:'glare',m:'smirk'}},X-6,Y+1+(B>16?sin(t*.3)*1.4:0));rumble(g,B-3,10,3.4)},
 // the storm that is older than anybody. It looks back
 jupiter(g,{t,n,u,w}){const cx=100,cy=48,X=32,open=n>0?1:cl((t-14)/9),see=n>0?ease(u/9):0;
  still('jupiter',g,g=>jclouds(g,cx,cy,46,25,(x,y,c)=>(56-x)/70>bay(x,y)*1.2?mix(c,'#3a1c14',.45):c));
  // it opens, and turns to Ember. It never closes again
  eye(g,cx,cy,46,25,t,{open:ease(open),sx:see*9,sy:see*2,fast:n>0?.055:.035});
  for(const [i,x0,y0,s] of [[0,24,6,1],[1,140,68,-1],[2,70,4,.8]])if((t+i*29)%64<4&&t>10)bolt(g,x0,y0,s,26,undefined,undefined,x0+floor(t/64));
  const f=out(t/12),x=lerp(-26,X,f);glow(g,x-2,56,28,'#ffd873',.5);ember(g,w,{t,p:t<12?{w:3.05,l:1.7,e:'burn'}:open>.4&&n<1?{w:2.95,l:1.4,e:'open',s:[.97,1.04]}:{w:2.95,l:1.5,e:'glare'}},x,56+sin(t*.5)*1.2);if(n<1&&t>13&&t<24)shake(g,t%2?1:-1,0)},
 // its rings are a road of ice
 saturn(g,{t,n,u,w}){const sp=n>0?1+2.2*ease((u-6)/8):1,off=n>0?t+u*1.5:t,X0=52;
  still('saturn',g,g=>{sky(g,0,['#0a0716','#120c24','#1c1436'],70,21);ringRoad(g,100,30,40,47)});
  // blocks of ice go by, the near ones faster
  iceRoad(g,47,46,off,(x,y,s)=>abs(y-68)<9&&s>2.6&&x>20&&x<84);
  const bo=n>0?ease((u-6)/8):0,X=lerp(-30,X0,out(t/12))+bo*14,Y=62+sin(t*.45)*2.4*(1-bo);
  for(let i=0;i<90+bo*70;i++){const v=fr(hx(i)+t*.05*sp),x=X-6-v*(46+bo*30),y=Y+9-sin(v*2.6)*(16+hx(i+7)*16)*(1+bo*.5)+v*6;g.rect(x,y,hx(i+2)>.6?2:1,hx(i+2)>.8?2:1,['#ffffff','#cfe8ff','#9fc8f0'][i%3])}if(bo>0)for(let i=0;i<30;i++){const v=fr(hx(i+200)+t*.045*sp),x=X-16-v*66,y=Y+7-sin(v*2.2)*22*bo-hx(i+9)*5,r=(2+v*8)*bo;g.disc(x,y,r,(a,b)=>b<-.2?'#ffffff':b<.35?'#d8e8ff':'#a8bce0',r*.8)}for(let d=0;d<54+bo*40;d++)g.rect(X-d,Y+12+d*.12,3,1,bo>.5&&d<34?(d%3?'#ffe27a':'#ffffff'):d%3?'#ffffff':'#bfe0ff');
  if(bo>0){lines(g,t,26,'#ffffff',1.8);if(u>7&&u<19){const r=(u-7)*3.4;for(let a=0;a<TAU;a+=.05)if(hx(floor(a*9)+u)>(u-7)/13)g.rect(X-2+cos(a)*r*.32,Y+sin(a)*r,2,1,'#ffffff')}}
  glow(g,X,Y,30,'#ffb03b',.45+bo*.2);ember(g,w,{t,p:bo>.3?{w:3.02,l:1.85,e:'burn',m:'roar',hot:1,s:[1.12,.92]}:n>0?{w:2.9,l:1.1,e:'glare',m:'grit',s:[1.1,.88]}:{w:2.85,l:1.55,e:'open',m:'smirk',s:[1.04,.97]}},X,Y);rumble(g,n>0?u-7:-1,10,2.2)},
 // deep inside the ice giant it rains diamonds
 uranus(g,{t,n,u,w}){const X=60,Y=58,B=n>0?u-11:-1;
  still('uranus',g,g=>deep(g,0));diaRain(g,t,46,(x,y)=>hypot(x-X,y-Y)<15&&y-Y>-9);
  // where they hit Ember they jump off. The biggest one burns
  for(let i=0;i<9;i++){const v=fr(hx(i)+t*.06),a=-PI*(.12+i*.095),d=14+v*17;g.rect(X+cos(a)*d,Y+sin(a)*d+v*v*10,2,2,v<.4?'#ffffff':'#a8ecff')}
  if(n>0&&B<0){dia(g,X+2,round(lerp(-22,Y-24,(u/11)**1.4)),11);cross(g,X-3,lerp(-22,Y-24,(u/11)**1.4)-6,4,'#ffffff')}
  if(B===0||B===1){hit(g,X,Y-16,B?'#ffe27a':'#ffffff','#1d5480','#0a2038','#ffffff',w,{t:12,p:{w:-1.6,l:1.4,e:'burn'}},X,Y);return}
  glow(g,X,Y,B>1?46:34,'#ffb03b',B>1?.75:.5);if(B>1){const q=B-2;for(let i=0;i<26;i++){const a=i/26*TAU+hx(i),d=16+out(q/18)*(26+hx(i+3)*44),y=Y-14+sin(a)*d+q*q*.012;if(q<60)dia(g,round(X+cos(a)*d*1.2),round(y),hx(i+6)>.6?2:1,1)}for(let i=0;i<40;i++){const v=fr(hx(i)+t*.05),x=X+(hx(i+3)-.5)*30*(1-v*.6),y=Y-10-v*46;g.rect(x,y,v<.4?2:1,v<.4?2:1,v<.3?'#fffbe4':v<.6?'#ffc04a':'#ff7a2b')}if(q<9)ring(g,X,Y-12,12+q*8,'#ffffff',.8,q/12)}
  ember(g,w,{t,p:B>1?B<16?{w:-1.6,l:1.75,e:'burn',m:'roar',hot:1}:{w:-1.9,l:1.45,e:'glare',m:'smirk'}:{w:-2.5,l:1.1,e:'open',s:t%9<2?[1.05,.95]:[1,1]}},X,Y+sin(t*.3)*1.2);rumble(g,B>1?B-2:-1,9,2.6)},
 // nowhere else does the wind blow this hard
 neptune(g,{t,n,u,w}){const X0=58,Y=52,gu=n>0?ease(u/7)*(1-ease((u-17)/5)):0,fl=n>0?ease((u-17)/5):0;
  windy(g,t*2.1+(n>0?u*1.6:0));spot(g,118,31,31,14,t);
  glow(g,14,10,20,'#dcecff',.5);g.rect(13,9,2,2,'#ffffff');
  const X=lerp(-26,X0,out(t/12))-gu*13+fl*3;wind(g,t,n>0?78:44,X,Y,gu,fl);
  glow(g,X,Y,28+fl*22-gu*8,'#ffb03b',.45+fl*.35-gu*.15);
  if(fl>0){if(u<30)ring(g,X,Y,(u-16)*7,'#ffffff',1,(u-16)/16);for(let i=0;i<46;i++){const v=fr(hx(i)+t*.07),a=(hx(i+4)-.5)*1.3;g.rect(X-10-v*58,Y+a*v*46+sin(v*6+i)*2,v<.4?3:2,v<.5?2:1,v<.2?'#fffbe4':v<.45?'#ffe27a':v<.7?'#ff9a2b':'#d8401a')}for(let a=-1.25;a<=1.25;a+=.03)for(let d=0;d<3;d++)g.set(X+cos(a)*(27+d-abs(a)*4),Y+sin(a)*(31+d),d===1?'#ffffff':'#ffe27a')}
  ember(g,w,{t,p:u===17&&n>0?{w:2.9,l:2,e:'burn',hot:1,s:[1.2,1.2]}:fl>0?{w:3.02,l:1.95,e:'burn',m:u<32?'roar':'smirk',hot:1,s:[1.06,1.02]}:gu>.2?{w:3.1,l:1.9-gu*.75,e:'closed',m:'grit',s:[.86+gu*.02,1.02]}:{w:3.05,l:1.6,e:t%44<41?'glare':'closed'}},X+(gu>.2?(t%2):0),Y+sin(t*.6)*1.6);rumble(g,n>0?u-17:-1,10,3);if(gu>.4)shake(g,t%2?-1:0,0)},
 // an old ship, far from everything. It doesn't drift
 wreck(g,{t,n,u,w}){const X=33,Y=66,on=n>0?u-6:-1,sw=sin(t*.045)*.5,HX=99,HY=45,at=onShip(HX,HY,1,sw),gl=on>=0?cl(on/10):0;
  still('wreck',g,g=>voidSky(g,60));glow(g,HX+6,HY,64,'#1f5a6a',.34);wreckHull(g,HX,HY,1,sw,t,X,Y);
  for(let i=0;i<14;i++){const x=48+hx(i+3)*98,y=12+hx(i+31)*78;rock(g,x+sin(t*.02+i)*2,y+cos(t*.017+i)*1.6,.8+hx(i+7)*1.6,i,0,['#8fb0be','#5c7a8a','#263844','#16222c'])}
  // the thread. It has been there all the time
  const [tx,ty]=at(5,-12);if(n>0){const L=ty*gl;thread(g,tx,ty,L,on,max(0,1-on/26));if(gl>=1){glow(g,tx,ty,14,'#7af0ff',.5+.15*sin(t*.2));for(let i=0;i<5;i++)g.set(tx-2+i,ty+(i%2),'#e8fdff')}}else if(t%80>66)for(let y=0;y<9;y++)g.set(tx+sin(y*.05),y+((t%80)-66)*2.6,y<4?'#1e4a56':'#2f7686');
  const x=lerp(-26,X,out(t/14));glow(g,x,Y,40,'#ff9a3b',.42);ember(g,w,{t,p:t<12?{w:3,l:1.4,e:'open'}:n>0?{w:-1.9,l:1,e:'open',s:[.98,1.03]}:{w:-2.6,l:1.1,e:t%52<49?'glare':'closed'}},x,Y+sin(t*.24)*1.6)},
 // where stars begin. There is a hole in it, and the hole has shoulders
 nebula(g,{t,n,u,w}){const X=36,Y=64,on=n>0?ease((u-3)/12):0;
  // gas. It streams around the hole as if somebody had just walked through
  const D=some(),dd=(x,y)=>someAt(D,x,y),C=gas();for(let i=0;i<W*H;i++)g.c[i]=C[i];
  // pillars of dust in front, with stars that are just switching on
  still('pil',grid(),p=>{for(const [x0,h,b,s] of [[16,58,9,1],[31,36,6,2],[62,26,7,4],[146,50,11,3]])for(let y=H-h;y<H;y++){const v=(y-H+h)/h,r=b*(.42+.58*sqrt(v))*(1+.25*(fb(y*.13+s*9,s)-.5)*2),c=x0+sin(y*.09+s)*3;for(let x=floor(c-r);x<=c+r;x++){const e=(x+.5-c)/r+(bay(x,y)-.5)*.3;p.set(x,y,y<H-h+2||e<-.78?'#ffb47a':e<-.45?'#8a3a5a':e<.35?'#2c1236':'#180a26')}}}).c.forEach((k,i)=>{if(k)g.c[i]=k});
  for(const [x,y,l,s] of [[17,41,4,0],[32,62,3,17],[147,49,4,31],[61,76,3,9],[72,22,3,40],[14,14,2,25],[136,18,3,12],[60,44,2,50]]){const b=(t+s*3)%70,k=b<10?l+2:l;glow(g,x,y,k*3,'#ffe9d0',b<10?.8:.45);cross(g,x,y,k,'#ffffff','#ffd8f4')}
  // the hole itself: hidden behind haze until you look at it
  for(let y=0;y<H;y++)for(let x=60;x<W-10;x++){const d=D[y*W+x];if(d<=3)g.set(x,y,someCell(x,y,d,C[y*W+x],on,t))}
  // small bits of gas still fall into the prints of its feet
  if(on>.5)for(let i=0;i<22;i++){const v=fr(hx(i)+t*.018),a=hx(i+9)*TAU,r=(1-v)*34+4,x=104+cos(a)*r*1.1,y=50+sin(a)*r*1.25;if(dd(x,y)>1)g.set(x,y,'#ffffff')}
  const x=lerp(-26,X,out(t/14));glow(g,x,Y,32,'#ffb03b',.5);ember(g,w,{t,p:t<12?{w:3,l:1.5,e:'open',m:'smirk'}:n>0&&u>8?{w:2.95,l:1.2,e:'open',s:[.96,1.05]}:{w:-2.5,l:1.1,e:t%50<47?'open':'closed'}},x,Y+sin(t*.26)*1.6)},
 // two suns that have never seen it before. Or have they
 suns(g,{t,n,u,w}){const X=48,Y=66,b=n>0?ease((u-4)/14):0,pu=n>0&&u>18?.5+.5*sin(u*.32):0,A=[106,38,25],B=[139,71,11];
  still('suns',g,g=>{dusk(g,['#12061c','#260c2c','#4a1a34']);stars(g,0,70,41);ball(g,20,20,6,(a,b)=>fb(a*2,b*3)>.5?'#7a4a6a':'#5a3458',{L:[.8,.3,.4]});ball(g,36,10,2.4,()=>'#6a4a7a',{L:[.8,.4,.3]})});
  glow(g,A[0],A[1],58+b*16+pu*6,'#ff9a3b',.42+b*.36);glow(g,B[0],B[1],34+b*10+pu*5,'#ff5a3a',.4+b*.32);
  // rays: longer and longer from the moment Ember comes
  sunRays(g,...A,24,0,t,b,pu);sunRays(g,...B,16,1,t,b,pu);
  // the bridge of gas between them
  for(let i=0;i<120;i++){const v=fr(hx(i)+t*.012),e=(hx(i+5)-.5)*(9-v*5),x=lerp(B[0]-7,A[0]+16,v)+e*.6,y=lerp(B[1]-9,A[1]+17,v)-e+sin(v*PI)*-3;g.rect(x,y,hx(i+2)>.6?2:1,1,v<.3?'#ff8a5a':v<.7?'#ffb46a':'#ffe9b0')}
  sun(g,...A,0,t,b,pu);sun(g,...B,1,t,b,pu);
  // arcs of fire that rise towards Ember, like a greeting
  arc(g,...A,2.75,b*9+pu*11);arc(g,...A,2.15,b*9+pu*11);arc(g,...B,2.95,(b*9+pu*11)*.55);
  if(n>0&&(u===6||u===7))g.all((x,y,k)=>mix(k,'#ffffff',u===6?.75:.4));
  const x=lerp(-26,X,out(t/13));glow(g,x,Y,30+b*8,'#ffd873',.5+b*.2);ember(g,w,{t,p:t<12?{w:3.02,l:1.5,e:'open'}:n<1?{w:2.95,l:1.25,e:t%50<47?'open':'closed'}:u<6?{w:2.95,l:1.2,e:'open'}:u<26?{w:3,l:1.3,e:'open',s:[.94,1.07]}:{w:-2.2,l:1.1,e:t%46<42?'open':'closed'}},x,Y+sin(t*.26)*1.6)},
 // light bends around it, and time runs slower
 hole(g,{t,n,u,w}){const cx=100,cy=44,R=19,S=n>0?u-5:-1,pull=n>0?S<0?.75:max(0,.75-S*.16):.75*ease((t-12)/22),sl=n>0&&S>=0?1:1-pull*.65;
  still('hole',g,g=>bent(g,cx,cy));blackHole(g,cx,cy,R,t,S>=0?max(0,1-S/24):0);
  const X=lerp(-26,31,out(t/12))+pull*28,Y=62-pull*8;
  // the light it pulls off Ember
  if(pull>.03)for(let d=0;d<44*pull+6;d++){const v=d/(44*pull+6),x=X+8+d*1.05,y=Y-2-v*v*9;for(let q=-2+v*2;q<=2-v*2;q+=.8)if(hx(d*3+q*9+floor(t*sl))>v*.5)g.set(x,y+q,v<.3?'#ffe27a':v<.65?'#ff9a3b':'#c23a14')}
  if(S===0||S===1){hit(g,X,Y,S?'#ffb03b':'#ffffff',S?'#ffffff':'#05040c',S?'#5a1408':'#05040c','#ffffff',w,{t:12,p:{w:2.9,l:1.5,e:'glare'}},X,Y);g.disc(cx,cy,R,S?'#5a1408':'#05040c');return}
  if(S>1&&S<20){ring(g,X,Y,S*6,'#fffbe4',1,S/20);ring(g,X,Y,S*6-3,'#ffb03b',1,S/16)}
  glow(g,X,Y,26+(S>0?12:0),'#ffb03b',.4+(S>0?.25:0));ember(g,w,{t:t*sl,p:S>1?{w:S<14?2.95:-2.7,l:S<14?1.5:1.2,e:'glare',m:S<14?undefined:'smirk',hot:S<14?1:0}:{w:2.8,l:1.3,e:pull>.3?'glare':'open',m:'grit',s:[1.1+pull*.5,.94-pull*.3]}},X,Y+sin(t*.25*sl)*1.3);rumble(g,S>1?S-2:-1,9,2.6)},
};
// ---------- the places as scenes to wear: 144 by 82 cells, Ember's head at 28, 27, the ground at 44. s: how far a strike is (-1: none), r: how hard it lands ----------
const BG={
 moon(g,t,s,r){still('w'+WID,g,g=>{sky(g,0,['#04050c','#070912','#0a0d1c'],96,11);ball(g,55,9,11,TX.earth,{air:'#8ac4ff',rot:2});moonDust(g,38);for(const p of [[-14,49,9],[84,52,10],[2,58,6],[62,60,8]])pit(g,...p);g.disc(28,49,17,(a,b)=>a*a+b*b>.76?'#f0eee8':b<-.2?'#4d4b58':'#6a6875',4.2);for(let i=0;i<9;i++){const v=i/9,q=.9+v*3;boot(g,86-v*32+sin(v*4)*4+(i%2?1:-1)*q*.75,41+v**1.5*14,q,0,0)}boot(g,50,56,3.8,1,0);boot(g,55.5,56,3.8,1,0)});
  if(s>8&&s<26){const q=(s-9)/16;for(let i=0;i<54;i++){const a=hx(i)*TAU,d=(12+hx(i+4)*34)*out(q);g.rect(28+cos(a)*d*1.2,48+sin(a)*d*.28-sin(q*PI)*hx(i+8)*16,hx(i)>.7?2:1,1,q>.6?'#a9a7b0':'#f0eee8')}}},
 mars(g,t,s,r){still('w'+WID,g,g=>{marsSky(g,-10,40,-6,8);volcano(g,58,13,.72);dunes(g,42);for(const [x,y,a,b] of [[-20,52,6,3],[82,54,7,5],[4,60,4,9],[60,62,5,2]])rock(g,x,y,a,b,0,MR,MR[3])});erupt(g,58,13,.72,60+t%4000,t,1+r*.7)},
 belt(g,t,s,r){still('w'+WID,g,g=>beltSky(g,26));for(let i=0;i<13;i++){const v=.25+hx(i+3)*.7,x=100-((hx(i)*170+t*v)%170),y=-6+hx(i+9)*70,q=1.6+hx(i+5)*5,dx=x-28,dy=y-27,d=hypot(dx,dy)||1,p=s>8?r*26:0;if(d<24&&y>6&&y<46)continue;rock(g,round(x+dx/d*p),round(y+dy/d*p),q,i+60)}rock(g,-18,58,12,1);rock(g,72,60,14,2);rock(g,66,-4,9,3)},
 jupiter(g,t,s,r){still('w'+WID,g,g=>jclouds(g,52,10,29,16));eye(g,52,10,29,16,t,{open:1,sx:4,sy:-1,wide:1+r*.8});if(t%90<4||s>8&&s<14)bolt(g,s>8?-14:-24+hx(floor(t/90))*30,-8,1,26,undefined,undefined,floor(t/90)+s);if(s>9&&s<15)bolt(g,88,-6,-1,24,undefined,undefined,s+3);glow(g,28,30,26,'#5a2a1a',.3)},
 saturn(g,t,s,r){still('w'+WID,g,g=>{sky(g,0,['#0a0716','#120c24','#1c1436'],70,21);ringRoad(g,60,2,27,34)});iceRoad(g,34,34,t*(1+r),(x,y,q)=>q>2.4&&x>8&&x<48&&y<50);if(s>8&&s<24){const q=(s-9)/14;for(let i=0;i<70;i++){const v=hx(i),d=out(q)*(10+hx(i+3)*36);g.rect(28+(i%2?1:-1)*(8+d*(.4+v*.6)),46-sin(min(1,q+v*.2)*PI)*(8+hx(i+7)*24),v>.6?2:1,v>.8?2:1,['#ffffff','#cfe8ff','#9fc8f0'][i%3])}}},
 uranus(g,t,s,r){still('w'+WID,g,g=>deep(g,-20));diaRain(g,t,38,(x,y)=>hypot(x-28,y-27)<18&&y>14,s>8?r*.8:0);if(s>9&&s<16)ring(g,28,28,(s-8)*8,'#ffffff',.8,(s-9)/8)},
 neptune(g,t,s,r){windy(g,t*1.7);spot(g,58,8,26,12,t);const f=s>8?cl(r*1.3):0;wind(g,t,46,28,27,0,f);if(f>.2)for(let a=-1.25;a<=1.25;a+=.03)for(let d=0;d<2;d++)g.set(28+cos(a)*(25+d-abs(a)*4)*f+4,27+sin(a)*(27+d)*f,d?'#ffffff':'#ffe27a')},
 wreck(g,t,s,r){still('w'+WID,g,g=>voidSky(g,60));const w=sin(t*.045)*.5;glow(g,56,8,44,'#1f5a6a',.34);wreckHull(g,56,10,.62,w,t,28,27,s>8&&s<30?cl(r*1.6):0);const [x,y]=onShip(56,10,.62,w)(5,-12);thread(g,x,y,y,t%400,0);glow(g,x,y,8,'#7af0ff',.4)},
 nebula(g,t,s,r){const D=some(),C=gas();for(let y=0,n=0;y<g.h;y++)for(let x=0;x<g.w;x++,n++)g.c[n]=C[cl(y+g.y0+12,0,H-1)*W+cl(x+g.x0+45,0,W-1)];for(let y=g.y0;y<g.y0+g.h;y++)for(let x=24;x<90;x++){const X=x+45,Y=y+12;if(Y<0||Y>=H)continue;const d=D[Y*W+X];if(d<=3)g.set(x,y,someCell(X,Y,d,C[Y*W+X],1,t))}for(const [x,y,l,q] of [[-8,2,3,0],[10,-4,2,17],[78,10,3,31],[-22,24,2,9],[90,34,2,40],[2,40,2,25]]){const b=(t+q*3)%70,k=s>8&&s<22||b<10?l+2:l;glow(g,x,y,k*3,'#ffe9d0',k>l?.8:.4);cross(g,x,y,k,'#ffffff','#ffd8f4')}},
 suns(g,t,s,r){still('w'+WID,g,g=>{dusk(g,['#12061c','#260c2c','#4a1a34']);stars(g,0,70,41);ball(g,-12,6,5,(a,b)=>fb(a*2+9,b*3+9)>.5?'#7a4a6a':'#5a3458',{L:[.8,.3,.4]})});const pu=.5+.5*sin(t*.16),b=.45+r*.55;glow(g,56,8,46+pu*4,'#ff9a3b',.5);glow(g,78,33,26,'#ff5a3a',.45);sunRays(g,56,8,17,20,0,t,b*.7,pu*.6);sunRays(g,78,33,8,14,1,t,b*.7,pu*.6);for(let i=0;i<60;i++){const v=fr(hx(i)+t*.012),e=(hx(i+5)-.5)*(7-v*4),x=lerp(73,66,v)+e*.6,y=lerp(27,19,v)-e;g.set(x,y,v<.3?'#ff8a5a':v<.7?'#ffb46a':'#ffe9b0')}sun(g,56,8,17,0,t,b,pu);sun(g,78,33,8,1,t,b,pu);arc(g,56,8,17,2.6,5+pu*5+r*8)},
 hole(g,t,s,r){still('w'+WID,g,g=>bent(g,54,9,.6));blackHole(g,54,9,13,t,s>8?r:0);if(s>9&&s<26){ring(g,54,9,14+(s-9)*5,'#fffbe4',1,(s-9)/17);ring(g,54,9,11+(s-9)*5,'#ffb03b',1,(s-9)/15)}}
};
// box: [x, y, w, h], when the phone shows more of a place than the small stage did (version 28)
const wearGrid=B=>B?new G(...B):new G(-44,-12,144,82);
let WID='';
function bg(id,t,s,r,box){WID=id+(box?box.join():'');const g=wearGrid(box);if(BG[id])BG[id](g,t,s,r||0);else sky(g,0);return g}
// ---------- on the way ----------
const ID=['moon','mars','belt','jupiter','saturn','uranus','neptune','wreck','nebula','suns','hole','end'];
// a stop from far away, r cells across. Planets keep their picture for half a second
const BALL={moon:[TX.moon],mars:[TX.mars,'#ff9a6a'],jupiter:[TX.jup,'#ffd9a8'],saturn:[TX.sat,'#ffe9b8',.7],uranus:[TX.ura,'#c9f4f0',1],neptune:[TX.nep,'#8ab4ff'],earth:[TX.earth,'#8ac4ff']};
const ship=(g,x,y,s,k)=>{const P=(a,b)=>[x+(a*.98+b*.13)*s,y+(-a*.13+b*.98)*s];g.poly([P(-1,-.1),P(-.6,-.24),P(.7,-.26),P(.8,.24),P(-.5,.22)],k[1]);g.poly([P(-1,-.1),P(-.6,-.24),P(.7,-.26),P(.72,-.12),P(-.6,-.1)],k[0]);g.poly([P(-.12,-.24),P(-.06,-.5),P(.12,-.44),P(.16,-.24)],k[0]);g.poly([P(.5,-.24),P(.62,-.42),P(.86,-.42),P(.86,-.22)],k[2]);g.poly([P(.5,.2),P(.62,.38),P(.86,.38),P(.86,.2)],k[2]);if(s>9){const [a,b]=P(-.18,0);g.disc(a,b,s*.17,'#05090d',s*.19);for(let i=0;i<9;i++){const [a,b]=P(.1+i*.07,-.04);g.set(a,b,i===2?'#ffd873':'#05090d')}}};
function far(g,id,x,y,r,t,dim){const D=k=>dim?mix(k,'#1c1f45',.82):k,B=BALL[id];
 if(B){const q=B[2]===.7?r*.7:r,rot=dim?0:floor(t/8)*.12,key='b'+id+round(q*4)+(dim?'d':floor(t/8)%52);if(B[2]===.7)rings2(g,x,y,q,0,dim);
  if(q<3.2)ball(g,x,y,q,(a,b,c,d)=>D(B[0](a,b,c,d)),{rot,air:dim?null:B[1],airw:1});else{const s=ceil(q)+3,m=memo(key,()=>{const m=new G(-s,-s,s*2,s*2);m.all(()=>'#000001');ball(m,0,0,q,(a,b,c,d)=>D(B[0](a,b,c,d)),{rot,tilt:B[2]===1?1.4:0});return m});for(let j=-s;j<s;j++)for(let i=-s;i<s;i++){const k=m.get(i,j);if(k&&k!=='#000001')g.set(x+i,y+j,k)}if(!dim&&B[1])for(let a=0;a<TAU;a+=.5/q){const X=cos(a),Y=sin(a),l=-X*.62-Y*.45;if(l>.05)for(let d=0;d<(q>20?2:1);d++)if(l+.4-d*.25>bay(round(x+X*(q+d)),round(y+Y*(q+d))))g.mix(x+X*(q+d),y+Y*(q+d),B[1],.75-d*.25)}}
  if(B[2]===.7)rings2(g,x,y,q,1,dim);return}
 if(id==='belt'){const m=round(6+r*.7);for(let i=0;i<m;i++){const a=hx(i+4)*2-1,b=hx(i+44)*2-1;rock(g,x+a*r*1.7,y+b*r*(.5+abs(a)*.5)+sin(t*.03+i),max(.8,(.5+hx(i+8)*1.6)*r*.13),i,0,['#c9b8a8','#94827a','#5f5358','#332d3c'].map(D))}return}
 if(id==='wreck'){if(r>16&&!dim)wreckHull(g,x,y,r/34,0,t,-99,0);else ship(g,x,y,r*1.25,['#8fb0be','#3c5464','#263844'].map(D));if(r<=16&&!dim&&t%30<5){glow(g,x,y-r*.66,2+r*.3,'#ff3a2a',.8);g.set(x,y-r*.66,'#ffb0a0')}return}
 if(id==='nebula'){const R=r*1.5,L=memo('n'+round(R)+(dim?1:0),()=>{const L=[];for(let j=-ceil(R);j<=R;j++)for(let i=-ceil(R*1.2);i<=R*1.2;i++){const d=1-hypot(i/(R*1.2),j/R),v=d*1.05+fb(i*3.6/R+4,j*4.4/R)*.8-.42;if(d>0&&v>bay(i+99,j+99)*.7)L.push([i,j,D(v>.86?'#ffe4f8':v>.66?'#ff8adc':v>.48?'#c050c8':v>.32?'#7a2aa8':'#43187a')])}return L});for(const [i,j,k] of L)g.set(x+i,y+j,k);if(!dim)for(let i=0;i<3;i++)cross(g,x+(hx(i+2)-.5)*R*1.2,y+(hx(i+7)-.5)*R,(t+i*9)%30<5?3:1+(r>12?1:0),'#ffffff','#ffd8f4');return}
 if(id==='suns'){const a=t*.03;for(const [s,q,k,k2] of [[1,.62,'#ffd873','#ffffff'],[-1,.42,'#ff7a3a','#ffe0b0']]){const X=x+cos(a)*r*.75*s,Y=y+sin(a)*r*.32*s;if(!dim)glow(g,X,Y,r*q*2.4,k,.55);if(r*q>7&&!dim){sun(g,round(X),round(Y),round(r*q),s>0?0:1,t,.2,0);continue}g.disc(X,Y,r*q+.6,D(mix(k,'#b8301a',.35)));g.disc(X,Y,r*q,(a,b)=>D(hypot(a+.2,b+.2)<.55?k2:k))}return}
 if(id==='hole'){if(!dim)glow(g,x,y,r*2.1,'#ff8a2b',.4);for(let j=-r*.8;j<=r*.8;j++)for(let i=-r*2;i<=r*2;i++){const q=hypot(i,(j+i*.12)/.24);if(q>r*.9&&q<r*2&&j+i*.12<0)g.set(x+i,y+j,D(q<r*1.4?'#ffe27a':'#ff8a2b'))}g.disc(x,y,r+.8,D('#ff9a3b'));g.disc(x,y,r,D('#ffe27a'));g.disc(x,y,r*.82,'#000000');for(let j=-r*.8;j<=r*.8;j++)for(let i=-r*2;i<=r*2;i++){const q=hypot(i,(j+i*.12)/.24);if(q>r*.9&&q<r*2&&j+i*.12>=0)g.set(x+i,y+j,D(q<r*1.4?'#ffe27a':'#ff8a2b'))}return}
 // the last one doesn't say what it is
 for(let i=0;i<26;i++){const a=i/26*TAU+t*.02;g.set(x+cos(a)*r*1.3,y+sin(a)*r*1.3,i%2?'#8f9fe0':'#3a4488')}glow(g,x,y,r*2,'#8f9fe0',.3+.12*sin(t*.12))}
const rings2=(g,x,y,q,p,dim)=>{const m=memo('r'+round(q*4)+p,()=>{const s=ceil(q*2.5)+1,m=new G(-s,-s,s*2,s*2);m.all(()=>'#000001');rings(m,0,0,q,p);return m});for(let j=0,n=0;j<m.h;j++)for(let i=0;i<m.w;i++,n++){const k=m.c[n];if(k&&k!=='#000001')g.set(x+i+m.x0,y+j+m.y0,dim?mix(k,'#1c1f45',.82):k)}};
// the flight. o: t, id: the next stop, k: how near it is (0 to 1), run: Ember has moved today, w who
function fly(o,w=W,h=84){const {t,id,k,run,w:who}=o,g=grid(w,h),r=(2.6+k*k*34+k*4)*h/84,x=w*.8+k*6,y=h*.42+k*4;dusk(g,['#05060f','#090c1e','#0d1230']);stars(g,t*(run?2:.6),round(w*h/118),7);
 if(k<.9&&id)far(g,id,x,y,r,t);else if(id)far(g,id,x+4,y,r,t);if(run)lines(g,t,round(h/4),'#8fb0ff',1);
 const X=w*.32,Y=h*.55+sin(t*.3)*1.4;glow(g,X-6,Y,30,'#ff9a3b',run?.45:.3);ember(g,who,{t,p:run?{w:3.02,l:1.75,e:t%30<27?'open':'closed',m:'smirk'}:{w:3,l:.95,e:t%60<54?'open':'closed'}},X,Y);return g}
// the last seconds before a stop: it comes closer until it fills the picture
function near(o){if(HOW[o.id]&&HOW[o.id].near)return HOW[o.id].near(o);const {t,id,w}=o,g=grid(),q=ease(t/11);sky(g,t*5,undefined,110,7);far(g,id,lerp(126,96,q),lerp(40,48,q),lerp(22,{wreck:40,suns:42,belt:46,end:30}[id]||64,q),t);lines(g,t,34,'#bcd0ff',1.8);const X=46+q*12;glow(g,X-6,54,36,'#ff9a3b',.5);ember(g,w,{t,p:{w:3.04,l:1.9,e:'burn',m:'grit',hot:1,s:[1.08,.95]}},X,54+(t%2?1:0));return g}
// ---------- the map: 107 by 170, from the Earth at the bottom to the last stop on top ----------
const MAPAT=[['earth',15,152,7],['moon',39,146,4],['mars',65,152,5],['belt',92,138,5.5],['jupiter',74,115,9],['saturn',38,117,9],['uranus',14,97,6],['neptune',43,86,6],['wreck',83,87,7],['nebula',93,59,7],['suns',62,49,6],['hole',23,51,5],['end',52,16,6]];
const way=u=>{const P=MAPAT,i=min(P.length-2,floor(u)),f=u-i,a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)],q=k=>.5*((2*b[k])+(-a[k]+c[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(-a[k]+3*b[k]-3*c[k]+d[k])*f*f*f);return[q(1),q(2)]};
function map(o){const {t,have,k}=o,g=grid(107,170),now=min(12,have+k);
 still('map'+have,g,g=>{sky(g,0,['#05060f','#0a0d22','#150f30'],165,51);for(let i=0;i<5;i++)glow(g,20+hx(i)*70,16+i*34,28,['#3a2a7a','#1f4a8a','#6a2a5a','#2a5a6a','#5a3a2a'][i],.3)});
 for(let u=0;u<12;u+=.012){const [x,y]=way(u);if(u<now){for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])g.set(x+a,y+b,fr(u*11-t*.03)<.33?'#ffe27a':'#ff8a2b')}else if(floor(u*26)%3===0)g.set(x,y,'#5a64a8')}
 MAPAT.forEach(([id,x,y,r],i)=>{far(g,id,x,y,r,0,i>have&&id!=='end');if(i&&i<=have)for(const [a,b] of [[-r-2,0],[r+2,0],[0,-r-2],[0,r+2]])g.set(x+a,y+b,'#ffe27a')});
 {const [x,y]=way(now),z=1+.15*sin(t*.3);glow(g,x,y,13*z,'#ffb03b',.7);['..r.....','.r..r...','.rr.rr..','..roor..','.rooloor','.olllllo','.olkllko','.olllllo','..olllo.'].forEach((q,j)=>{for(let i=0;i<8;i++){const c=q[i];if(c!=='.')g.set(x-4+i,y-6+j+(t%8<4?0:-.6),c==='k'?t%40<37?'#2a1206':'#ffd9b3':{r:'#c9283a',o:'#ff7a2b',l:'#ffd9b3'}[c])}})}return g}
// the last stop has its own ways. SHOT: the moment on the postcard, CARD: what it says, HOW: its own approach
const HOW={},SHOT={moon:[80,1,34],mars:[78,1,44],belt:[21,0,21],jupiter:[60,1,30],saturn:[40,1,16],uranus:[60,1,26],neptune:[80,1,40],wreck:[91,1,46],nebula:[60,1,30],suns:[60,1,24],hole:[60,1,13]},CARD={};
// ---------- what Ember says at each place, one line after the other ----------
const SAY={
 launch:['I fell from somewhere up there.','Let’s find out where.'],
 moon:['One small step? I don’t have feet.','And somebody was already here.'],
 mars:['Asleep for millions of years.','Good morning.'],
 belt:['I don’t go around.','Not in there either.'],
 jupiter:['It looked at me.','It didn’t blink. It’s always watching.'],
 saturn:['Best road I ever had.','Watch this.'],
 uranus:['It rains diamonds.','I still prefer fire.'],
 neptune:['The fastest wind of all the planets.','Try to blow me out.'],
 wreck:['An old ship, stuck between the stars.','It isn’t drifting. So what holds it up?'],
 nebula:['Stars are born in here.','And nobody walked right through it.'],
 suns:['I’ve never been here before.','So why did they just get brighter?'],
 hole:['It wanted my light.','It got a look.']
};
// ---------- sounds, made with the synth of the app (K). They go into its table when this file is loaded ----------
const NT=n=>440*2**((n-69)/12),sbell=(K,t,n,v=.2,d=.35)=>{K.tone(t,NT(n),{v,d,e:.7});K.tone(t,NT(n+12),{v:v*.4,d:d*.6,type:'sine'})},ping=(K,t,n,v=.14,d=.9)=>{K.tone(t,NT(n),{type:'sine',v,d,e:.8});K.tone(t,NT(n)*3.01,{type:'sine',v:v*.2,d:d*.25,e:.5})},pad=(K,t,ns,v,a,d,cut=1100)=>ns.forEach((n,i)=>[-1,1].forEach(q=>K.tone(t,NT(n)*(1+q*.003),{type:i%2?'triangle':'sawtooth',cut,v,a,d,e:.8,vib:1.4}))),
 bang=(K,t,p=1)=>{K.tone(t,420,{to:85,d:.2*p,v:.4,type:'square',cut:900,k:.6});K.tone(t,190,{to:34,d:.55*p,v:.95,type:'sine',k:.5});K.hiss(t,5200,{to:180,d:.36*p,v:.62,type:'lowpass',crush:1});K.hiss(t,3800,{d:.03,v:.45,type:'highpass'})},rubble=(K,t,n,T,s=1)=>{for(let i=0;i<n;i++){const u=t+hx(i*3+s)*T;K.tone(u,150-hx(i+s)*70,{to:44,d:.1,v:.24*(1-hx(i+9)*.6)});K.hiss(u,1700-hx(i+s*7)*1100,{to:240,d:.08,v:.24*(1-hx(i+4)*.5),type:'lowpass',crush:1})}};
const snd={
 jr_ignite:(K,t)=>{K.tone(t,70,{to:240,a:.6,d:.12,v:.34,type:'sawtooth',cut:700,vib:9});K.hiss(t,300,{to:4200,a:.62,d:.1,v:.4,q:.7});[60,67,72].forEach((n,i)=>K.tone(t+.1+i*.16,NT(n),{to:NT(n+12),a:.2,d:.12,v:.07,type:'square',cut:2200}))},
 jr_launch:(K,t)=>{bang(K,t,1.7);K.hiss(t+.04,900,{to:260,a:.05,d:2.6,v:.6,type:'lowpass',crush:1});K.hiss(t+.1,2600,{to:700,a:.2,d:2.2,v:.24,q:.5});K.tone(t+.05,48,{to:92,a:.1,d:2.3,v:.5,type:'sawtooth',cut:300,vib:7});K.tone(t+.2,180,{to:900,a:.5,d:1.5,v:.1,type:'sine'});[60,67,72,75,79].forEach((n,i)=>K.tone(t+.7+i*.12,NT(n),{type:'square',cut:2200,v:.07,d:1.1-i*.1,e:.7}))},
 jr_near:(K,t)=>{K.hiss(t,300,{to:6800,a:.85,d:.12,v:.5,q:.6});K.tone(t,110,{to:760,a:.8,d:.1,v:.2,type:'sawtooth',cut:1800});K.tone(t,55,{to:150,a:.8,d:.12,v:.4,type:'sine'})},
 jr_hit:(K,t)=>{bang(K,t,1.3);K.hiss(t,8200,{to:2600,d:.7,v:.2,type:'highpass'});K.tone(t+.02,58,{to:26,d:.8,v:.7})},
 jr_land:(K,t)=>{K.tone(t,130,{to:38,d:.42,v:.85});K.hiss(t,700,{to:160,d:.5,v:.4,type:'lowpass',crush:1});ping(K,t+.5,79,.06,1.4);ping(K,t+.8,86,.05,1.6)},
 // somebody has been here: the same three notes at every sign, each time a little lower
 jr_sign:(K,t,o)=>{const s=[0,-2,-3,-5][(o&&o.i||0)%4];pad(K,t,[48+s,55+s,58+s],.05,.5,1.5,700);[[0,79],[.36,78],[.72,72]].forEach(([d,n])=>ping(K,t+.15+d,n+s,.15,1.5));K.hiss(t,500,{to:1300,a:.7,d:1.1,v:.07,q:2})},
 jr_toss:(K,t)=>{K.hiss(t,900,{to:4200,a:.2,d:.5,v:.2,q:1.2});K.tone(t,700,{to:1500,a:.25,d:.45,v:.08,type:'sine',vib:14})},
 jr_volc:(K,t)=>{bang(K,t,1.9);bang(K,t+.12,1);K.tone(t,44,{to:26,d:2.6,v:.8,vib:4});K.hiss(t+.1,1100,{to:180,a:.05,d:3,v:.6,type:'lowpass',crush:1});rubble(K,t+.4,16,2.6);[48,55,60,63].forEach(n=>K.tone(t+.12,NT(n),{type:'sawtooth',cut:1500,v:.075,a:.02,d:1.9,e:.6}))},
 jr_rush:(K,t)=>{K.hiss(t,500,{to:5200,a:.75,d:.24,v:.42,q:.7});K.tone(t,90,{to:420,a:.8,d:.2,v:.22,type:'sawtooth',cut:1300})},
 jr_rock:(K,t)=>{bang(K,t,1.5);rubble(K,t+.1,20,1.4,3);K.hiss(t+.02,3000,{to:500,d:.8,v:.4,crush:1,q:.6});K.tone(t+.03,64,{to:28,d:.9,v:.7})},
 jr_look:(K,t)=>{K.tone(t,58,{to:41,a:.4,d:1.4,v:.55,type:'sawtooth',cut:420,vib:3});K.tone(t,87,{to:61,a:.45,d:1.3,v:.25,type:'sawtooth',cut:700,vib:4});K.hiss(t,240,{to:700,a:.6,d:.9,v:.3,type:'lowpass'});ping(K,t+.62,70,.12,1.6);ping(K,t+.64,76,.1,1.6)},
 jr_stare:(K,t)=>{[0,.18,.86,1.04,1.72,1.9].forEach((d,i)=>K.tone(t+d,i%2?70:82,{to:34,d:.18,v:i%2?.5:.75}));pad(K,t,[46,52,58],.045,.8,1.6,600);ping(K,t+.3,76,.1,1.8);ping(K,t+.32,70,.09,1.8)},
 jr_ride:(K,t)=>{K.hiss(t,2600,{to:5200,a:.4,d:1.5,v:.2,q:.9});K.hiss(t,700,{to:1500,a:.3,d:1.5,v:.18,q:.6});[67,72,75,79,82].forEach((n,i)=>ping(K,t+.2+i*.14,n,.1,.9))},
 jr_boost:(K,t)=>{bang(K,t,1.2);K.hiss(t+.03,900,{to:8200,a:.06,d:1.1,v:.45,q:.5});K.tone(t+.02,160,{to:1300,a:.04,d:.7,v:.18,type:'sawtooth',cut:2600});for(let i=0;i<10;i++)ping(K,t+.2+i*.07,84+[0,3,7,10,12][i%5],.07,.6)},
 jr_rain:(K,t)=>{for(let i=0;i<24;i++)ping(K,t+i*.13+hx(i)*.06,79+[0,3,5,7,10,12,15,17][floor(hx(i+5)*8)],.05+.05*hx(i+9),.9);K.hiss(t,3000,{to:4200,a:.6,d:2.4,v:.05,q:.5})},
 jr_fall:(K,t)=>K.tone(t,2300,{to:520,a:.1,d:.8,v:.14,type:'sine',vib:9,k:1}),
 jr_burn:(K,t)=>{bang(K,t,1);for(let i=0;i<12;i++)ping(K,t+.03+i*.04,96-i*2+hx(i)*5,.1,.5);K.hiss(t+.05,600,{to:3600,a:.12,d:1.2,v:.4,crush:1,q:.6});K.tone(t+.05,110,{to:220,a:.1,d:.9,v:.2,type:'sawtooth',cut:900})},
 jr_wind:(K,t)=>{K.hiss(t,600,{to:1500,a:.7,d:1.8,v:.42,q:1.4});K.hiss(t+.3,1400,{to:800,a:.6,d:1.6,v:.22,q:2.4});K.tone(t+.2,520,{to:640,a:.6,d:1.4,v:.035,type:'sine',vib:16,e:.8})},
 jr_gust:(K,t)=>{K.hiss(t,500,{to:3400,a:.6,d:.8,v:.65,q:1});K.hiss(t+.1,1800,{to:3000,a:.5,d:.7,v:.3,q:3});K.tone(t,60,{to:96,a:.6,d:.6,v:.4,type:'sawtooth',cut:260,vib:8})},
 jr_flare:(K,t)=>{bang(K,t,1.5);K.hiss(t+.03,700,{to:5200,a:.05,d:1.2,v:.45,crush:1,q:.5});[48,55,60,63,67].forEach((n,i)=>K.tone(t+.03,NT(n),{type:i%2?'square':'sawtooth',cut:2400,v:.085,a:.01,d:1.5,e:.6}));K.tone(t+.1,NT(79),{type:'square',cut:3200,v:.08,d:1.1,e:.8,vib:5})},
 jr_creak:(K,t)=>{K.tone(t,64,{to:58,a:.6,d:2.2,v:.32,type:'sawtooth',cut:240});[.4,1.3,1.9].forEach((d,i)=>{K.tone(t+d,210+i*40,{to:150+i*22,a:.1,d:.45,v:.12,type:'sawtooth',cut:900,vib:22,e:.9});K.hiss(t+d,1100,{to:700,a:.1,d:.4,v:.1,q:7,e:.9})});[0,1.2,2.4].forEach(d=>K.tone(t+d,NT(81),{type:'sine',v:.07,d:.09,e:1}))},
 jr_thread:(K,t,o)=>{[[0,31],[.01,38],[.02,43]].forEach(([d,n],i)=>K.tone(t+d,NT(n),{type:'triangle',v:.34-i*.07,d:2.6,e:.8,vib:1.2}));K.tone(t,NT(43),{to:NT(43)*1.004,type:'sawtooth',cut:1700,v:.1,d:1.5,e:.8});for(let i=0;i<9;i++)ping(K,t+.05+i*.075,67+[0,7,12,16,19,24,28,31,36][i],.09-i*.006,1.2);K.hiss(t,5200,{to:900,d:.5,v:.12,q:2})},
 jr_gas:(K,t)=>{pad(K,t,[51,58,62,65],.04,.9,2,1300);[82,86,89,94,91].forEach((n,i)=>ping(K,t+.3+i*.42,n,.08,1.6))},
 jr_some:(K,t)=>{K.hiss(t,300,{to:900,a:.9,d:.9,v:.26,q:.8});pad(K,t,[44,51,56],.05,.9,1.4,650);[[0,77],[.36,76],[.72,70]].forEach(([d,n])=>ping(K,t+.4+d,n,.15,1.7))},
 jr_warm:(K,t)=>pad(K,t,[44,51,60,63],.045,.8,2,900),
 jr_know:(K,t)=>{K.hiss(t,400,{to:5200,a:.45,d:.5,v:.22,q:.6});[56,63,68,72,75,80].forEach((n,i)=>K.tone(t+i*.05,NT(n),{type:i%2?'triangle':'square',cut:2600,v:.1,a:.12,d:2,e:.8,vib:3}));[84,87,92,96].forEach((n,i)=>sbell(K,t+.42+i*.11,n,.1,1.1));K.tone(t+.38,NT(32),{v:.5,a:.02,d:1.4,type:'sine'})},
 jr_pull:(K,t)=>{K.tone(t,240,{to:32,a:.2,d:2.6,v:.45,type:'sawtooth',cut:600,k:1,vib:3});K.tone(t,980,{to:90,a:.2,d:2.5,v:.1,type:'sine',k:1});K.hiss(t,2600,{to:180,a:.5,d:2.3,v:.32,type:'lowpass'})},
 jr_snap:(K,t)=>{bang(K,t,1.6);K.tone(t,40,{to:620,a:.03,d:.3,v:.3,type:'sawtooth',cut:2200});K.hiss(t+.02,300,{to:7000,a:.08,d:.7,v:.35,q:.5});[48,55,62,67].forEach(n=>K.tone(t+.06,NT(n),{type:'square',cut:1900,v:.08,d:1.4,e:.8}));ping(K,t+.3,91,.1,1.8)},
 // the window and the cards
 jr_open:(K,t)=>{K.hiss(t,500,{to:3600,a:.12,d:.35,v:.2,q:.8});[63,70,75,82].forEach((n,i)=>ping(K,t+i*.06,n,.12,.8))},
 jr_card:(K,t)=>{K.hiss(t,2600,{to:900,a:.03,d:.2,v:.32,q:.8});K.hiss(t+.16,4200,{d:.03,v:.16,q:2})},
 jr_stamp:(K,t)=>{K.tone(t,170,{to:48,d:.16,v:.9});K.hiss(t,1400,{to:240,d:.1,v:.6,type:'lowpass',crush:1});K.tone(t+.02,NT(40),{type:'square',cut:500,v:.12,d:.1})},
 jr_come:(K,t)=>{[[0,63],[.11,67],[.22,70],[.36,75]].forEach(([d,n],i)=>{K.tone(t+d,NT(n),{type:'square',cut:2600,v:.12,d:i===3?.8:.11,e:.6});K.tone(t+d,NT(n-12),{type:'triangle',v:.14,d:i===3?.8:.11})});sbell(K,t+.44,87,.14,.9);K.hiss(t+.34,5200,{to:2600,d:.5,v:.1,type:'highpass'})}
};
// how much louder or softer each one plays, measured next to the sounds of the app
const LV={jr_ignite:1.16,jr_launch:0.78,jr_near:0.68,jr_hit:0.77,jr_land:0.97,jr_sign:1.53,jr_toss:3.42,jr_volc:0.67,jr_rush:1.38,jr_rock:0.74,jr_look:0.93,jr_stare:1.61,jr_ride:1.94,jr_boost:0.85,jr_rain:2.55,jr_fall:2.06,jr_burn:0.91,jr_wind:3.61,jr_gust:1.33,jr_flare:0.78,jr_creak:1.07,jr_thread:0.96,jr_gas:2.06,jr_some:2.25,jr_warm:2.65,jr_know:1.15,jr_pull:0.71,jr_snap:0.8,jr_open:1.78,jr_card:5.42,jr_stamp:1.55,jr_come:2.33};
// which sound starts when: [line, picture, sound, its number]. For the first line the picture counts from the moment the place shows
const CUE={launch:[[1,1,'jr_ignite'],[1,9,'jr_launch']],moon:[[0,9,'jr_land'],[1,4,'jr_sign',0]],mars:[[0,2,'jr_warm'],[1,3,'jr_toss'],[1,12,'jr_volc']],belt:[[0,1,'jr_rush'],[0,13,'jr_rock']],jupiter:[[0,2,'jr_wind'],[0,14,'jr_look'],[1,1,'jr_stare']],saturn:[[0,2,'jr_ride'],[1,7,'jr_boost']],uranus:[[0,1,'jr_rain'],[1,1,'jr_fall'],[1,11,'jr_burn']],neptune:[[0,1,'jr_wind'],[1,0,'jr_gust'],[1,17,'jr_flare']],wreck:[[0,2,'jr_creak'],[1,6,'jr_thread']],nebula:[[0,2,'jr_gas'],[1,3,'jr_some']],suns:[[0,2,'jr_warm'],[1,4,'jr_know']],hole:[[0,8,'jr_pull'],[1,5,'jr_snap']]};
// ---------- on the canvas ----------
// one cell is one pixel of the canvas; the page makes it larger
const HEXN=new Map(),num=k=>{let v=HEXN.get(k);if(v===undefined){let q=k||'#000000';if(q.length===4)q='#'+q[1]+q[1]+q[2]+q[2]+q[3]+q[3];v=(255<<24|parseInt(q.slice(5,7),16)<<16|parseInt(q.slice(3,5),16)<<8|parseInt(q.slice(1,3),16))>>>0;if(HEXN.size>4e4)HEXN.clear();HEXN.set(k,v)}return v};
function put(cv,g){const x=cv.getContext('2d');if(cv.width!==g.w||cv.height!==g.h){cv.width=g.w;cv.height=g.h}const im=x.createImageData(g.w,g.h),D=new Uint32Array(im.data.buffer);for(let i=0;i<D.length;i++)D[i]=num(g.c[i]);x.putImageData(im,0,0)}
// a tile of far stars, for the black around a scene
let DUST='';const dust=()=>{if(!DUST){const c=document.createElement('canvas'),g=grid(84,84);g.all(()=>'#030409');for(let i=0;i<26;i++){const x=floor(hx(i*3+5)*84),y=floor(hx(i*7+8)*84);g.set(x,y,['#39406a','#23284a','#23284a','#8f9fd6'][i%4])}put(c,g);const q=document.createElement('canvas');q.width=q.height=252;const x=q.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,252,252);DUST=q.toDataURL()}return DUST};
// the moment of arriving, in the colours of the place
const FLK={moon:['#ffffff','#10101a','#8ac4ff'],mars:['#ffe0c0','#3a0d0a','#ff7a3a'],belt:['#ffffff','#120a12','#c9b8a8'],jupiter:['#fff2dc','#3a120c','#e0693c'],saturn:['#fff4d4','#1c1436','#e8cf96'],uranus:['#ffffff','#0a2038','#8fdce0'],neptune:['#ffffff','#081450','#5e9af8'],wreck:['#bff4ff','#04070c','#3c5464'],nebula:['#ffd8f4','#1e0c44','#c050c8'],suns:['#ffffff','#4a1a10','#ffc85a'],hole:['#fffbe4','#05040c','#ff9a3b']};
const flash=(id,t,w)=>{const g=grid(),[a,b,c]=FLK[id]||['#ffffff','#0b0b14','#8f9fe0'];hit(g,88,50,t===1?c:a,t===1?a:b,b,t===1?a:'#ffffff',w,{t:12,p:{w:3.04,l:1.9,e:'burn',m:'grit',s:[1.1,.94]}},62,54);return g};
// the row on Today, 118 by 56: the flight, or what is waiting. due: the lift-off, or the stop Ember has reached
function strip(o){const {t,w,due}=o,g=grid(118,56);
 if(due==='launch'){const s=place('launch',{t,n:0,u:t,w});g.all((x,y)=>s.get(x+14,y+38));return g}
 if(due){sky(g,t*.4,undefined,70,7);far(g,due,84,27,due==='wreck'?17:due==='end'?13:due==='suns'?15:19,t);const y=30+sin(t*.3);glow(g,30,y,24,'#ff9a3b',.4);ember(g,w,{t,p:{w:2.9,l:1.1,e:t%50<46?'open':'closed',m:'smirk'}},32,y);return g}
 return fly(o,118,56)}
// one tile of the collection: the place, or its shadow while Ember is still on the way
function tile(id,on,w){if(on){const [t,n,u]=SHOT[id]||[60,1,30];return place(id,{t,n,u,w})}const g=grid();sky(g,0,['#06070f','#090b18','#0c0f20'],40,ID.indexOf(id)*7+3);far(g,id,78,50,id==='wreck'?26:id==='suns'?22:id==='belt'?24:id==='hole'?20:id==='saturn'?26:24,0,1);return g}
SHOT.launch=[60,1,24];
// The postcard, 1160 by 924: the place as Ember looks today, the greeting, the date and the stamp. o: id, w, title, sub, km, date, stamp (0 to 1: how far it has landed)
function card(cv,o){const {id,w}=o,x=cv.getContext('2d'),u=7,M=34,P=[W*u,H*u];cv.width=P[0]+M*2;cv.height=P[1]+M+190;const CW=cv.width,CH=cv.height,by=M+P[1];x.fillStyle='#f6ead2';x.fillRect(0,0,CW,CH);
 for(let i=0;i<300;i++){x.fillStyle=hx(i)>.5?'#efdfc0':'#fcf4e2';x.fillRect(floor(hx(i*3+1)*CW/7)*7,floor(hx(i*7+2)*CH/7)*7,7,7)}
 const [t,n,s]=SHOT[id]||[60,1,30],q=document.createElement('canvas');put(q,place(id,{t,n,u:s,w}));x.imageSmoothingEnabled=false;x.drawImage(q,M,M,P[0],P[1]);x.fillStyle='#f6ead2';for(const [a,b] of [[M,M],[M+P[0]-u,M],[M,by-u],[M+P[0]-u,by-u]])x.fillRect(a,b,u,u);
 const fit=(tx,font,z,m)=>{do{x.font=font.replace('$',z);z-=2}while(x.measureText(tx).width>m&&z>20)};x.textAlign='left';x.fillStyle='#2a1a14';fit(o.title,'900 $px Archivo',62,P[0]-352);x.fillText(o.title,M+4,by+82);x.fillStyle='#8a5a3c';fit(o.sub,'600 $px Archivo',33,P[0]-352);x.fillText(o.sub,M+6,by+132);
 if(!o.stamp)return;
 // the stamp, and the postmark across its edge
 x.save();x.globalAlpha=min(1,o.stamp*2);x.translate(CW-140,by+34);x.rotate(.07);const z=1+(1-o.stamp)*1.4;x.scale(z,z);x.fillStyle='rgba(60,30,10,.22)';x.fillRect(-91,-105,196,232);x.fillStyle='#fffaf0';x.fillRect(-98,-112,196,224);x.fillStyle='#f6ead2';for(let i=0;i<8;i++){for(const y of [-112,112]){x.beginPath();x.arc(-98+14+i*24,y,6.5,0,7);x.fill()}}for(let i=0;i<9;i++)for(const a of [-98,98]){x.beginPath();x.arc(a,-112+16+i*24,6.5,0,7);x.fill()}
 const K=FLK[id]||['#ffffff','#0b0b14','#8f9fe0'];x.fillStyle=K[1];x.fillRect(-79,-93,158,186);const m=new G(0,0,42,40);m.all((a,b)=>hypot(a-25,b-24)<17+bay(a,b)*5?K[2]:mix(K[2],K[1],.45));lay(m,w,pic(w,{t:20,p:{w:-2.35,l:.9,e:'open',m:'smirk'}}),26,24,0);const c=document.createElement('canvas');put(c,m);x.drawImage(c,-74,-88,148,141);x.fillStyle='#fffaf0';x.font='900 22px Archivo';x.textAlign='center';x.fillText('EMBER POST',0,80);x.restore();
 x.save();x.globalAlpha=.62*max(0,o.stamp*2-1);x.strokeStyle=x.fillStyle='#2a1a14';x.lineWidth=6;x.translate(CW-272,by+38);x.rotate(-.12);for(const r of [66,52]){x.beginPath();x.arc(0,0,r,0,7);x.stroke()}for(let i=0;i<4;i++){x.beginPath();for(let a=0;a<=130;a+=4)x.lineTo(70+a,-27+i*18+sin(a*.09)*5);x.stroke()}x.textAlign='center';x.font='900 '+(o.km.length>4?25:30)+'px Archivo';x.fillText(o.km,0,2);x.font='900 20px Archivo';x.fillText('KM',0,25);x.restore()}
// when the words of each line begin, in pictures after the line
const WAIT={launch:[9,0],moon:[15,5],mars:[11,0],belt:[1,12],jupiter:[17,6],saturn:[11,0],uranus:[13,15],neptune:[12,0],wreck:[15,10],nebula:[14,13],suns:[14,12],hole:[15,9]};
// which line stands on the postcard, where it isn’t the first
const QUOTE={mars:1,uranus:1,neptune:1,wreck:1,nebula:1,suns:1,hole:1,end:3};
// sounds that shake the phone
const BIG={jr_launch:[120,30,80],jr_volc:[140,40,90,40,60],jr_rock:[90,30,50],jr_boost:[70,20,40],jr_burn:[60],jr_flare:[100,30,60],jr_snap:[110,30,50],jr_know:[40,40,40,40,90],jr_land:[50]};
// ---------- the last stop ----------
{
// the words are kept in ROT13
const rd=s=>s.replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt(0)+(c.toLowerCase()<'n'?13:-13)));
const EA=720,ER=150,EPAL=[['#8fa0e4','#6474c0','#414f94','#2a3568','#1b2348','#121833'],['#ffffff','#d4e0ff','#93a9f0','#5a6fc0','#34417f','#1c244c'],['#ffffff','#b8fbff','#62d6e8','#2f8cac','#1f5676','#132e4a'],['#ffffff','#ffd4f0','#ea8cda','#9c4ca2','#582d6e','#2e1b46'],['#ffffff','#fff0b8','#ffcf6a','#c88a3c','#704628','#38241e']],EGOLD=['#ffffff','#fffbe4','#ffe27a','#ffb03b','#e8701e','#8a2f18'],ELIT=['#4a1812','#8a2f18','#c8501c','#f08028','#ffb03b','#ffd45a','#fff0a8','#fffdf0'];
// a table, worked out once: for every ring and step of a turn, which one comes next and how far away it is
const endSky=()=>memo('endsky',()=>{const D=new Uint16Array(ER*EA).fill(9999),S=new Uint16Array(ER*EA),L=[],C=[],P=[],N=[];for(let k=0;k<ER;k++){N.push((ns(k*.9+3,2.5)-.5)*.55);const b=ns(k*.23+3,1.5)*.6+ns(k*.8+9,4.5)*.4;if(b<.36||hx(k*5+1)<.12)continue;const m=1+floor(hx(k*3+2)*3.2);for(let j=0;j<m;j++){const id=L.length,a0=floor(hx(k*7+j*31+5)*EA),q=hx(k*13+j*19+7);L.push(.55+hx(k*11+j*17)*.9);C.push(q<.5?0:q<.8?1:q<.87?2:q<.93?3:4);P.push([k+.5,a0/EA*TAU]);for(let s=0;s<EA;s++){const i=k*EA+(a0-s+EA)%EA;if(s<D[i]){D[i]=s;S[i]=id}}}}return{D,S,L,C,P,N}});
// paints that table around cx, cy, turned by rot steps. z: scale, len: length of a trail in steps, hole: radius of the middle, X Y R: warm colours around this point, lr: radius of the second set of colours, wave: its edge, key: opens the lower part (0 to 1), dim: steps darker, out: outer edge, mask and mir: cells that keep the first set, and whether left and right are swapped
const wheel=(g,cx,cy,z,rot,o)=>{const {D,S,L,C,N}=endSky(),c=g.c,R=floor(rot)%EA,hole=o.hole*z,XX=o.X||0,YY=o.Y||0,R2=o.R||0,M=o.mask,mir=o.mir,lr=o.lr||0,wv=o.wave||0,key=o.key||0,dim=o.dim||0,end=o.out||999;
 for(let y=0,n=0;y<g.h;y++){const Y=y+g.y0,dy=Y+.5-cy;for(let x=0;x<g.w;x++,n++){const X=x+g.x0,dx=X+.5-cx,d=sqrt(dx*dx+dy*dy),b=(B4[(Y&3)*4+(X&3)]+.5)/16,dark=M&&M[mir?n+g.w-1-2*x:n],k=(d/z|0)%ER;if(d>end*(.72+b*.28))continue;
  if(wv&&abs(d-wv)<1.8){c[n]='#ffffff';continue}
  const hol=d<hole||key&&dy>0&&abs(dx)<(4+dy*.13)*key;let s=9999,id=0,u=9;if(!hol){let a=((atan2(dy,dx)/TAU+1)*EA-R)%EA;if(a<0)a+=EA;const i=k*EA+(a|0);s=D[i];if(s<9000){id=S[i];u=s/(o.len*L[id])}}
  if(lr&&!dark&&(!wv||d<wv)){const v=d<hole?1.24-d/lr*.7+(b-.5)*.2:1.1-d/lr+N[k]+(u<1?.16:0)+(b-.5)*.16;if(v>.05){c[n]=ELIT[max(0,min(7,floor(v*7.2)))];continue}}
  if(hol){c[n]=d<hole-9-b*9||key?'#030208':'#05040d';continue}
  c[n]=dark?'#05040d':key>b?(d<hole+16+b*40?'#0b0f2a':'#111740'):d<hole+30+b*40?'#070716':'#0a0b20';if(u>=1||dark===1&&lr)continue;
  const q=min(5,(s<2?0:1+(u*4.6+b*.9|0))+dim+(dark&&lr?1:0));c[n]=(R2&&!(dark&&lr)&&hypot(X-XX,Y-YY)<R2*(.74+b*.26)?EGOLD:EPAL[dark&&C[id]>3?1:C[id]])[q]}}};
// masks. Every part is a test for a cell: x, y from the middle
const cast=(f,A,r,l,ox=0,oy=0)=>{const c=cos(A*PI/180),s=sin(A*PI/180);return(x,y)=>{x-=ox;y-=oy;const v=(x*c+y*s-r)/l;return v>=0&&v<=1.03&&f(abs(-x*s+y*c)/l/(.62+.8*v),v)}},
 pa=(a,v)=>v<.47?abs(a-.044-.034*(1-v/.47))<.039:v<.8?a<.078+.05*cl((v-.47)/.27)-.075*cl((v-.755)/.045)**2||bone(a,v,.118,.75,.032,.19,.4,.021)<0:v<.86?a<.036:hypot(a/.074,(v-.93)/.08)<1,
 pb=(a,v)=>a<.03+.23*abs(v*2-1)**1.2,
 pc=(ox,oy,w,h,ix=0,iy=0)=>(x,y)=>{x-=ox;y-=oy;const b=h*(1-(x/w)**2);return abs(x)<=w&&abs(y)<b&&!(abs(y)<b-2.6&&hypot(x-ix,y-iy)>h*.55)},
 pd=(...P)=>(x,y)=>{for(let i=0;i<P.length-1;i++)if(bone(x,y,...P[i],...P[i+1])<0)return true;return false},
 endMask=(g,cx,cy,F)=>{const M=new Uint8Array(g.w*g.h);for(let y=0,n=0;y<g.h;y++)for(let x=0;x<g.w;x++,n++)if(F.some(f=>f(x+g.x0+.5-cx,y+g.y0+.5-cy)))M[n]=1;const w=g.w,at=i=>i<0||i>=M.length||M[i];return M.map((v,i)=>v&&at(i-1)&&at(i+1)&&at(i-w)&&at(i+w)?2:v)};
const endM=g=>memo('endm',()=>endMask(g,78,70,[cast(pa,-149,21,62),cast(pb,-31,21,76),pc(0,-59,20,9,0,2.2),pd([-1,-30,3.3],[-6,-30,1.8],[-26,-35,2.4],[-44,-76,4.4]),pd([1,-38,3.3],[6,-38,1.8],[28,-42,2.4],[45,-76,4.4])])),
 endW=g=>memo('endw',()=>[[cast(pa,-76,0,54,15,29)],[pc(15,20,21,9.5,-4,-1.6)],[pd([-1,-18,2.8],[-6,-18,1.7],[-28,-22,2.4],[-74,50,7.6]),pd([1,-25,2.8],[6,-25,1.7],[29,-27,2.4],[74,51,8])],[cast(pb,-90,0,50,24,27)]].map(F=>endMask(g,28,27,F)));
// a dashed ring, r: its size. k: how much of it is there
const slot=(g,x,y,r,k,t,q)=>{const m=round(r*1.1);glow(g,x,y,r+6,'#8f9fe0',(.32+.12*sin(t*.16))*k);for(let i=0;i<m*k;i++)for(let j=0;j<3;j++){const a=-PI/2+(i+j/r*2.6-.19+t*.029%1)/m*TAU;g.set(x+cos(a)*r,y+sin(a)*r,(i+floor(t/5))%5<q?'#ffffff':'#9fb0f0')}},tip=(g,x,y,t)=>{y=floor(y);g.set(x,y-2,'#5a98a8');g.set(x,y-1,'#4a4450');g.set(x-1,y,'#3a2c30');g.set(x+1,y-1,'#3a2c30');g.set(x,y,t%70<6?'#d8601e':'#6a2c20')},
 room=w=>(w.f>9?12:(DUO[w.app].COMET.F[w.f<2?w.f:w.line+w.f]||{r:9}).r)+3.6;
// full pictures in three colours, i: which one, q: pictures since it began
const endSign=(g,i,q)=>{const K=[['#dcdad4','#ffffff','#1e1c2a'],['#e0501e','#ff9a2b','#2a0a0e'],['#123644','#2f7686','#04070c'],['#c050c8','#ff8adc','#020108']][i],[bg,ln,ink]=K,e=q*1.5;g.all((x,y)=>{const a=(atan2(y-50,x-78)/TAU+.5)*46,d=hypot(x-78,y-50);return d>34+hx(floor(a)+9)*16&&fr(a)<.3+hx(floor(a))*.3?ln:bg});
 if(i===0)for(const [x,y] of [[55,58],[101,44]]){g.disc(x,y-10,12+e,ink,22+e);g.disc(x,y+23,10+e,ink,9+e);g.rect(x-16,y+10,32,3,bg);for(let j=0;j<4;j++)g.rect(x-7,y-22+j*7,15,2,bg)}
 if(i===1){g.disc(78,50,62+e,ink,31+e);g.disc(78,50,13+e,(a,b)=>abs(a)<(1-b*b)**1.1?abs(a)<.16*(1-b*b)?ink:abs(a)<.62*(1-b*b)?'#fff4c0':'#ffb03b':null,27+e)}
 if(i===2){g.rect(77,0,3,47,'#ffffff');for(let y=0;y<47;y++){g.mix(76,y,'#7af0ff',.8);g.mix(80,y,'#7af0ff',.8)}ship(g,82,60,52+e,[ink,ink,ink])}
 if(i===3){const D=some();for(let y=0;y<H;y++)for(let x=20;x<140;x++){const d=someAt(D,x+28,y);if(d<=0)g.set(x,y,ink);else if(d<2+q)g.set(x,y,'#ffffff')}}};
P.end=(g,{t,n,u,w})=>{const EY=t%50<47?'open':'closed',r=room(w);
 // first line
 if(n<1){const q=ease(t/16),X=lerp(58,70,q),p=t<44?0:(t-44)%104,f=p>36&&p<82,e=p>32&&p<40||p>78&&p<86;wheel(g,lerp(92,82,q),lerp(48,50,q),lerp(1.3,2.7,q),t*2,{len:120,hole:24,X,Y:56,R:30});glow(g,X,56,34,'#ff9a3b',.4);ember(g,w,{t,p:{w:e?-1.75:lerp(3.04,3.93,q),l:lerp(1.8,1.1,q),e:e?'closed':EY}},X,56+sin(t*.26)*1.4,f);return}
 // second line
 if(n<2){const q=ease(u/20),X=lerp(70,32,q),Y=lerp(56,68,q);wheel(g,lerp(82,98,q),lerp(50,46,q),lerp(2.7,1,q),t*2,{len:120+q*70+sin(t*.03)*20,hole:24,X,Y,R:34});glow(g,X,Y,32,'#ff9a3b',.45);ember(g,w,{t,p:{w:lerp(3.93,2.7,q),l:1.1,e:EY}},X,Y+sin(t*.26)*1.4);return}
 // third line, and the first pictures of the fourth
 if(n<3||n<4&&u<9){const q=n<3?ease(u/16):1,f=n<3?0:u<3?-.05*u:ease((u-2)/7),cx=lerp(98,102,q),cy=lerp(46,48,q),X=lerp(lerp(32,40,q),cx,f),Y=lerp(lerp(68,66,q),cy,f)-sin(f*PI)*8;if(n<3&&u===20)endM(g);if(n<3&&u===23)some();wheel(g,cx,cy,lerp(1,1.45,q),t*2,{len:190,hole:24,X,Y,R:34,dim:q>.5?1:0});thread(g,cx,cy-r,(cy-r)*(n<3?cl(u/10):1),t,0);if(n<3&&u<14){const y=(cy-r)*cl(u/10);glow(g,cx,y,9,'#bff4ff',.8);cross(g,cx,y,u<10?2:5-(u-10),'#ffffff','#7af0ff')}slot(g,cx,cy,r,n<3?cl((u-10)/12):1,t,n<3?1:4);if(n>2||u>9)tip(g,cx,cy-r,t);glow(g,X,Y,32,'#ff9a3b',.45);ember(g,w,{t,p:n<3?{w:2.8,l:1.1,e:EY,m:u>24?'smirk':undefined}:u<3?{w:2.9,l:.8,e:'glare',s:[1.12,.88]}:{w:2.9,l:1.6,e:'open',s:[1.06,.96]}},X,Y+(n<3?sin(t*.26)*1.4:0));return}
 if(n<4){const cx=78,cy=70,S=u-22,B=[10,14,17,19];if(S<0){if(u===9||u===21)hit(g,cx,cy,u<10?'#ffffff':'#ffd45a',u<10?'#05040d':'#ffffff',u<10?'#05040d':'#4a1812','#ffffff',w,{t:12,p:{w:-1.6,l:1.4,e:'closed'}},cx,cy);else{const i=B.filter(q=>q<=u).length-1;endSign(g,i,u-B[i])}return}
  // 112 pictures a round
  const p=S%112,on=p<56?1:p<68?1-ease((p-56)/12):ease((p-98)/14),k=S<56?1:on;wheel(g,cx,cy,1,t*2,{len:200,hole:19,lr:lerp(25,102+3*sin(t*.4),k),wave:S<11?16+S*9:0,mir:((S+14)/112|0)%2,mask:endM(g)});thread(g,cx,cy-r,cy-r,-t,0);
  ember(g,w,{t,p:k>.5?{w:-1.75,l:1.1,e:'closed',m:'smirk',s:S<4?[1.1,1.1]:[1,1]}:{w:-2.2,l:1.05,e:EY,m:'smirk'}},cx,cy+sin(t*.2));rumble(g,S,12,3);return}
 // fifth line
 {const q=ease(u/18),cx=78,cy=lerp(70,34,q),{P:Q,C}=endSky(),r0=floor((t-u)*2+18)/EA*TAU,ey=lerp(140,90,q),path=(x,y)=>hypot(x-cx,y-cy)<23||y>cy&&abs(x-cx)<5+(y-cy)*.13,v=(u-48)%64,rw=u<44?0:(u<96?u-44:v>51?v-52:v+12)*4.5;wheel(g,cx,cy,1,(t-u)*2+(u<18?2*(u-u*u/36):18),{len:lerp(200,.5,cl(u/18)),hole:22,key:q,lr:u<8?lerp(60,0,u/8):0});
  if(u>12){for(let i=0;i<170;i++){const x=hx(i*3+5)*W,y=hx(i*7+8)*H;if(!path(x,y))g.set(x,y,i%3?'#414f94':'#6474c0')}Q.forEach(([d,a],i)=>{const x=cx+cos(a+r0)*d,y=cy+sin(a+r0)*d,b=(t+i*37)%90<5||rw>0&&abs(hypot(x-cx,y-ey)-rw)<5;if(path(x,y))return;if(C[i]&&hx(i)>.45||b)cross(g,x,y,b?2:1,'#ffffff',EPAL[C[i]][3]);else g.set(x,y,EPAL[C[i]][C[i]?0:1])})}
  thread(g,cx,cy-r,cy-r,-t,0);{const e=rw>54&&rw<100;glow(g,cx,cy,e?34:22,'#ff9a3b',e?.62:.42)}
  // the lower part, 64 pictures a round
  const a=u<20?0:u<48?u<44?1:1.5:v<34?1:v<38?1-(v-34)/4:v<52?0:v<56?1.5:1,s=(u-18)/24;if(a>0)glow(g,cx,ey,9+a*4,'#ffb03b',.5*a);ball(g,cx,ey,4.6,TX.earth,{air:'#8ac4ff',airw:1,rot:2+floor(t/10)*.1});if(a>0){const l=a>1?4:a>.6?2:1;cross(g,cx+1,ey-1,l,'#ffe27a','#ff9a3b');if(a>1)ring(g,cx+1,ey-1,5+rw*.6,'#ffd873')}
  if(s>=0&&s<=1)for(let i=0;i<18;i++){const b=max(0,s-i*.02);g.rect(cx,lerp(cy+11,ey-4,b*b),i<4&&s<.7?2:1,1,i<3?'#ffffff':i<8?'#ffe27a':i<13?'#ff8a2b':'#a8381a')}
  ember(g,w,{t,p:{w:-1.57,l:1.05,e:EY}},cx,cy+sin(t*.2)*.8)}
};
SAY.end=['Abobql’f ubzr.','Ohg gur jubyr fxl gheaf nebhaq guvf fcbg. Nyjnlf unf.','Orgjrra nyy gur fgnef, bar tnc. Zl fvmr.','Nyernql srryf yvxr ubzr.','Fb jul qvq V snyy?'].map(rd);
HOW.end={quiet:1,near:({t,w})=>{const g=grid(),q=t/11,z=.24*(1.3/.24)**ease(q),cx=lerp(116,92,ease(q)),cy=lerp(40,48,ease(q)),X=46+ease(q)*12;if(t<9){still('endn',g,g=>dusk(g,['#05060f','#090c1e','#0d1230']));stars(g,t*5,110,7);lines(g,t,34,'#bcd0ff',1.8)}wheel(g,cx,cy,z,t*3-33,{len:90,hole:24,X,Y:54,R:26,out:ER*z});if(t<10)for(let i=0;i<26;i++){const a=i/26*TAU+t*.05;g.set(cx+cos(a)*23*z,cy+sin(a)*23*z,i%2?'#ffffff':'#8f9fe0')}glow(g,X-6,54,36,'#ff9a3b',.5);ember(g,w,{t,p:{w:3.04,l:1.9,e:'burn',m:'grit',hot:1,s:[1.08,.95]}},X,54+(t%2?1:0));return g}};
// ---------- sounds. 1 to 3: lines one to three, 4 to 6: line four, 7 to 9: line five
Object.assign(snd,{
 jr_end1:(K,t)=>{K.hiss(t,5200,{to:140,a:.02,d:1.5,v:.34,type:'lowpass'});K.tone(t,150,{to:33,a:.03,d:1.7,v:.42,type:'sine',k:.7});[33,40].forEach((n,i)=>[-1,1].forEach(q=>K.tone(t+.5,NT(n)*(1+q*.004),{type:'triangle',v:.12-i*.03,a:.9,d:2.2,e:.8})));K.hiss(t+.5,300,{to:420,a:1,d:2.2,v:.1,type:'bandpass',q:1.2,e:.6});[45,52,57].forEach((n,i)=>K.tone(t+.6,NT(n)*(1+i*.002),{type:'triangle',v:.055-i*.01,a:1,d:2.1,e:.8,vib:.8}));ping(K,t+1.15,79,.05,2);ping(K,t+1.75,79,.028,1.8)},
 jr_end2:(K,t)=>{K.hiss(t,260,{to:4200,a:1.1,d:1.3,v:.2,q:.6});pad(K,t+.1,[36,43,50,55,62],.05,1.1,2.2,1200);for(let i=0;i<20;i++)ping(K,t+.25+i*.13,[72,74,79,81,86,88,91,86,81,79][i%10]+(i>9?12:0),(.03+.05*sin(i/19*PI))*(i%5?1:1.5),1.1);K.tone(t+.1,NT(24),{to:NT(36),a:1.1,d:1.6,v:.34,type:'sine'})},
 jr_end3:(K,t)=>{K.tone(t,2600,{to:420,a:.6,d:.2,v:.09,type:'sine',k:1,e:.5});K.hiss(t,5200,{to:1200,a:.55,d:.2,v:.05,q:2});[[.8,43],[.81,50],[.82,55],[.83,67],[.84,74]].forEach(([d,n],i)=>K.tone(t+d,NT(n),{type:'triangle',v:[.24,.2,.17,.12,.07][i],d:2,e:.8,vib:1.2}));for(let i=0;i<15;i++)K.tone(t+.84+i*.066,NT(79)*2**(i/30),{type:'sine',v:.035,d:.05,e:.7});ping(K,t+1.9,84,.1,1.8);ping(K,t+2.05,91,.07,1.7)},
 jr_end4:(K,t)=>{K.hiss(t,500,{to:6400,a:.5,d:.1,v:.36,q:.7});K.tone(t,130,{to:880,a:.5,d:.08,v:.16,type:'sawtooth',cut:1900})},
 jr_end5:(K,t,o)=>{const i=(o&&o.i||0)%4,n=[79,77,76,74][i];K.tone(t,210-i*12,{to:44,d:.3,v:.8,type:'sine',k:.5});K.hiss(t,2600,{to:300,d:.12,v:.4,type:'lowpass',crush:1});K.hiss(t,5200,{d:.03,v:.22,type:'highpass'});[0,-12,-24].forEach((q,j)=>K.tone(t,NT(n+q),{type:j?'sawtooth':'square',cut:1800,v:[.12,.12,.16][j],d:.34,e:.8}))},
 jr_end6:(K,t)=>{bang(K,t,2);bang(K,t+.1,.9);K.tone(t,65.4,{to:32.7,d:2.4,v:.45,type:'sine'});K.hiss(t+.04,900,{to:6800,a:.12,d:2,v:.34,q:.5});[36,48,55,60,64,67,72,74].forEach((n,i)=>[-1,1].forEach(q=>K.tone(t+.03,NT(n)*(1+q*.003),{type:i%2?'square':'sawtooth',cut:2300,v:i?.095:.06,a:.03,d:3.6,e:.8,vib:2})));[84,88,91,96,98,103].forEach((n,i)=>sbell(K,t+.2+i*.1,n,.11,1.6));
  [[1.5,33],[1.52,40],[1.54,45]].forEach(([d,n],i)=>K.tone(t+d,NT(n),{type:'sawtooth',cut:260+i*90,v:.17-i*.03,a:.7,d:1.9,vib:2.4}));[[1.7,79],[2.06,78],[2.42,72]].forEach(([d,n])=>ping(K,t+d,n,.09,1.8))},
 jr_end7:(K,t)=>{K.hiss(t,3800,{to:160,a:.03,d:1.4,v:.2,type:'lowpass'});[48,55,60,64].forEach((n,i)=>K.tone(t,NT(n),{to:NT(n-12),type:'triangle',v:.09,a:.02,d:1.5,e:.7,k:1}));K.tone(t,NT(36),{to:NT(24),v:.3,a:.02,d:1.6,type:'sine'})},
 jr_end8:(K,t)=>{K.tone(t,1560,{to:196,a:.05,d:1.95,v:.09,type:'sine',k:1,e:.5});K.tone(t,1560,{to:196,a:1.55,d:.45,v:.07,type:'sine',k:1,e:.5});K.hiss(t,2400,{to:500,a:.2,d:1.7,v:.03,q:3});ping(K,t+2,84,.1,1.6);ping(K,t+2.12,88,.08,1.9);K.tone(t+2,NT(48),{type:'triangle',v:.12,a:.05,d:1.4,e:.6})},
 jr_end9:(K,t)=>{ping(K,t,84,.09,1.6);ping(K,t+.12,88,.08,1.9);K.tone(t,NT(48),{type:'triangle',v:.12,a:.05,d:1.4,e:.6})}
});
Object.assign(LV,{jr_end1:.72,jr_end2:.85,jr_end3:.88,jr_end4:2.3,jr_end5:1.15,jr_end6:.6,jr_end7:.82,jr_end8:1.45,jr_end9:1.5});
CUE.end=[[0,0,'jr_end1'],[1,0,'jr_end2'],[2,0,'jr_end3'],[3,2,'jr_end4'],[3,9,'jr_end5',0],[3,14,'jr_end5',1],[3,17,'jr_end5',2],[3,19,'jr_end5',3],[3,21,'jr_end6'],[4,0,'jr_end7'],[4,18,'jr_end8'],[4,99,'jr_end9']];
if(typeof WAIT==='object')WAIT.end=[16,20,22,36,26];if(typeof BIG==='object')Object.assign(BIG,{jr_end5:[35],jr_end6:[140,40,100,40,60]});if(typeof FLK==='object')FLK.end=['#fff0a8','#05040d','#ffb03b'];
SHOT.end=[60,3,66];CARD.end=rd('Terrgvatf sebz zl byq cynpr');
BG.end=(g,t,s,r)=>{const F=endW(g),q=(t+170)%340,e=max(s>8&&s<27?r*(s<12?(s-8)/4:1-ease((s-13)/14)):0,q<44?.36*sin(q/44*PI):0),on=e>.04;wheel(g,28,27,1,t*1.4,{len:170,hole:20,X:28,Y:27,R:36,lr:on?16+e*56:0,mask:on&&F[floor((s>8?t-s:t+170)/(s>8?7:340))%4]});thread(g,28,13,13,t,0);if(!on)glow(g,28,27,30,'#ff9a3b',.3)};
}
const place=(id,o)=>{const g=grid();(P[id]||P.none)(g,o);return g};
P.none=(g,{t})=>{sky(g,0);far(g,'end',100,46,12,t)};
return{G,grid,place,HOW,SHOT,CARD,QUOTE,WAIT,BIG,put,dust,flash,strip,tile,card,SAY,snd,LV,CUE,bg,BG,fly,near,map,far,MAPAT,ID,TX,ball,glow,mix,still,memo,fb,ns,h2,hx,bay,P}})();
