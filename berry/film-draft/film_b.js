// ==== "Once upon a time", pages c6 to c11 ====
// colours of the book, 0 is the lightest tone: pink, lilac, peach, mint, butter, sky, night
const fbP=['#fff4f8','#ffe6ee','#ffd3e1','#ffb7cf','#ff94bb','#f26c9f','#cf4a81','#a22c62'],fbL=['#f8f3ff','#ece0ff','#d8c4ff','#bfa1f5','#a27fe6','#8360cf','#6546ad','#4d358c'],fbO=['#fff8ee','#ffecd6','#ffd9b8','#ffc094','#f3a076','#d47d58'],
 fbM=['#f0fdee','#d3f6da','#aeeac5','#84d6aa','#57b88c','#37926e'],fbY=['#fffce8','#fff3c0','#ffe38c','#ffcf58','#eda63a','#b97722'],fbS=['#f0f8ff','#d5ecff','#aed8fb','#82bdf0','#5b9bdc','#3f7bc0'],fbN=['#c9b8f2','#a894e2','#8a76d0','#7060bb','#5a4ca3','#483d8a','#3a3174'];
// ---- shapes. A mask knows its box; a pixel is on the edge when a neighbour inside the picture is not in the mask, so what runs off the page has no line there
const fbDot=(x,y,v)=>v>B4[(y&3)*4+(x&3)], // ordered dots: true for v of all pixels
 fbIn=(g,X0,Y0,X1,Y1,f)=>{const m=g.mask(),w=g.w;X0=max(0,floor(X0));Y0=max(0,floor(Y0));X1=min(w-1,Math.ceil(X1));Y1=min(g.h-1,Math.ceil(Y1));for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++)if(f(x+.5,y+.5))m[y*w+x]=1;m.b=[X0,Y0,X1,Y1];return m},
 fbOval=(g,x,y,a,b=a)=>g.disc(g.mask(),x,y,a,b),fbBlob=(g,P,n=8)=>g.poly(g.mask(),blob(P,n)),fbPoly=(g,P)=>g.poly(g.mask(),P),
 fbAdd=(m,...L)=>{for(const o of L){const b=m.b,c=o.b;for(let i=0;i<m.length;i++)if(o[i])m[i]=1;m.b=[min(b[0],c[0]),min(b[1],c[1]),max(b[2],c[2]),max(b[3],c[3])]}return m},
 fbCut=(m,o)=>{for(let i=0;i<m.length;i++)if(o[i])m[i]=0;return m},
 // a soft shadow under a piece of paper: what lies behind gets darker by ox, oy pixels to the lower right
 fbShade=(g,m,k,ox=1,oy=2,a=.3)=>{const w=g.w,h=g.h,[X0,Y0,X1,Y1]=m.b,c=g.c;for(let y=Y0;y<=min(h-1,Y1+oy);y++)for(let x=max(0,X0);x<=min(w-1,X1+ox);x++){const i=y*w+x;if(m[i]||!c[i])continue;for(let q=1;q<=oy;q++){const X=x-round(q*ox/oy),Y=y-q;if(X>=0&&Y>=0&&m[Y*w+X]){c[i]=mix(c[i],k,a);break}}}},
 // lays a piece of paper: col a tone or (x,y,i) => tone, e the line round it, lit the line where the light falls (upper left), sh the tone of its shadow
 fbLay=(g,m,col,{e,lit,sh,ox=1,oy=2,a=.3}={})=>{const w=g.w,h=g.h,[X0,Y0,X1,Y1]=m.b,c=g.c;if(sh)fbShade(g,m,sh,ox,oy,a);
  for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*w+x;if(!m[i])continue;const u=y>0&&!m[i-w],l=x>0&&!m[i-1],d=y<h-1&&!m[i+w],r=x<w-1&&!m[i+1];c[i]=lit&&(u||l)&&!(d||r)?lit:e&&(u||l||d||r)?e:typeof col==='string'?col:col(x,y,i)||c[i]}return m},
 // a band along the points [x, y, half width]: tone(q across, above 0 is the lit side, s pixels along) => colour
 fbBand=(g,P,tone,o={})=>{const w=g.w,m=g.mask(),Q=new Float32Array(m.length),S=new Float32Array(m.length),V=curve(P,14);let s=0;for(let k=0;k<V.length-1;k++){const [x0,y0,a0=1.5]=V[k],[x1,y1,a1=1.5]=V[k+1],dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||.01,nx=dy/l,ny=-dx/l,sg=nx*-.5+ny*-.86>=0?1:-1;
   for(let f=0;f<1;f+=.45/l){const a=lerp(a0,a1,f);for(let j=-a;j<=a;j+=.45){const X=floor(x0+dx*f+nx*j),Y=floor(y0+dy*f+ny*j);if(X<0||Y<0||X>=w||Y>=g.h)continue;const i=Y*w+X;m[i]=1;Q[i]=j/a*sg;S[i]=s+l*f;const b=m.b;if(X<b[0])b[0]=X;if(X>b[2])b[2]=X;if(Y<b[1])b[1]=Y;if(Y>b[3])b[3]=Y}}s+=l}
  if(m.b[2]<0)return m;return fbLay(g,m,(x,y,i)=>tone(Q[i],S[i],x,y),o)},
 // out of focus: a round spot whose edge breaks up into dots
 fbSoft=(g,x,y,r,k,s=.4,ry=r)=>{for(let j=max(0,floor(y-ry));j<min(g.h,y+ry);j++)for(let i=max(0,floor(x-r));i<min(g.w,x+r);i++){const d=Math.hypot((i+.5-x)/r,(j+.5-y)/ry);if(d<1&&fbDot(i,j,(1-d)/s))g.c[j*g.w+i]=k}};
// ---- Berry in close up: every pixel becomes four and stairs become slopes, so she has no blocks
const fbBig=b=>{const w=b.w,h=b.h,o=new G(w*2,h*2),s=b.c,d=o.c;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,p=s[i],a=y?s[i-w]:null,z=y<h-1?s[i+w]:null,l=x?s[i-1]:null,r=x<w-1?s[i+1]:null,j=y*4*w+x*2;d[j]=l===a&&l!==z&&a!==r?a:p;d[j+1]=a===r&&a!==l&&r!==z?r:p;d[j+w*2]=z===l&&z!==r&&l!==a?l:p;d[j+w*2+1]=r===z&&r!==a&&z!==l?r:p}return o},
 // a sheet with its middle at cx, cy, put down with that middle on x, y; sx below 0 turns it around
 fbPut=(g,b,x,y,sx=1,sy=1,tint=null,cx=b.w*46/84,cy=b.h*46/84)=>{const ax=abs(sx);for(let j=max(0,floor(y-cy*sy));j<=min(g.h-1,Math.ceil(y+(b.h-cy)*sy));j++)for(let i=max(0,floor(x-max(cx,b.w-cx)*ax));i<=min(g.w-1,Math.ceil(x+max(cx,b.w-cx)*ax));i++){const c=b.get(cx+(i+.5-x)/sx,cy+(j+.5-y)/sy);if(c){const k=tint?tint(c,i,j):c;if(k)g.set(i,j,k)}}},
 fbGirl=(line,f,o,big=1)=>{const b=COMET.body(line,f,o);return big?fbBig(b):b};
COMET.HIDE.fbbare=1; // a wish for her head without the bow
// ---- small things: hearts, sparkles, petals, a leaflet with teeth, a rose
const fbHR=['.h.h./hWhhh/hhhhh/.hhh./..h..','.hh.hh./hWWhhhh/hWhhhhh/hhhhhhh/.hhhhh./..hhh../...h...','..ee...ee../.ehhe.ehhe./ehWWhehhhhe/ehWhhhhhhse/ehhhhhhhhse/ehhhhhhhsse/.ehhhhhsse./..ehhhsse../...ehsse.../....ese..../.....e.....'],
 fbHeart=(g,x,y,n=1,C=[fbP[5],fbP[4],'#ffffff',fbP[6]])=>n<0?g.set(x,y,C[0]):rowsG(g,round(x-[2.5,3.5,5.5][n]),round(y-[2.5,3.5,5][n]),fbHR[n],{h:n<2?C[0]:C[1],W:C[2],s:C[0],e:C[3]}),
 fbStar=(g,x,y,v,k=fbY[2],w='#ffffff')=>{v<.34?g.set(x,y,k):v<.67?star4(g,x,y,k,1):(star4(g,x,y,k,2))}, // a sparkle that opens with v 0 to 1
 fbGlint=(t,i,p=2.2)=>{const v=(t/p+i*.37)%1;return v<.5?sin(v*2*PI):0},
 fbPetal=(g,x,y,n,C=[fbP[2],fbP[4],fbP[5]])=>rowsG(g,round(x)-2,round(y)-1,['.ppq/ppqq/pqq.','pp../ppq./.pqq/..qr','.pp./ppqq/.qr.','..pp/.ppq/ppq./qr..'][((n%4)+4)%4],{p:C[0],q:C[1],r:C[2]});
// an open, laughing mouth for the close up b of a form with radius r (level 10: 8.6)
const fbSmile=(b,r,wind)=>{const fx=46-cos(wind)*r*.22,fy=46-sin(wind)*r*.24+.5,ex=round(fx-2.6),X2=round(fx+3.4),mx=round((ex+X2+1)/2-.6),my=round(fy-2)+3;rowsG(b,mx*2-3,my*2,'.mmmmmmmm./mrrrrrrrrm/mrrrrrrrrm/.mrttttrm./..mttttm../...mmmm...',{m:'#9c1f45',r:'#c4365f',t:'#ff94b4'});return b};
// ---- c6 "Is this bow for me?" Little berry jumps up in the garden, two birds bring a satin ribbon
const fbBird={B:['...........eeeee....','.........eehhhhhe...','........ehllhhhhhe..','........ehlhhkkhhe..','.......eehhhhkWhheo.','.e...eehhhhhhhhhbhoo','ehe.ehhhhhhhhccccco.','ehheehhhhhhccccccce.','.ehhhhhhhhhcccccce..','..eshhhhhhhcccccce..','...eesshhhhcccce....','.....eessssccee.....','.......eeeeee.......','.........o.o........'].join('/'),
 W:[['..eee....','.ellhe...','.elhhhe..','.ehhhhe..','..ehhhhe.','..eshhhe.','...eshhhe','....esshe','.....eee.'],['..eeeeee..','.ellhhhhe.','ehhhhhhhhe','.eesssshhe','...eeeeee.'],['.eeee....','elhhhee..','ehhhhhhe.','.eshhhhhe','..esshhhe','....esshe','......ee.']].map(r=>r.join('/'))},
 fbBLUE=[fbS[4],fbS[3],fbS[2],fbS[1]],fbGOLD=[fbY[4],fbY[3],fbY[2],fbY[1]],
 // a bird that looks right (d 1) or left (-1), x, y its middle, f the beat of the wings. Gives back the tip of its beak
 fbFly=(g,x,y,d,f,C)=>{x=round(x);y=round(y);const w=[0,1,2,1][f&3],p={e:C[0],s:C[1],h:C[2],l:C[3],c:'#fff6e8',b:fbP[4],k:K,W:'#ffffff',o:fbY[4]},q=[[5,-5],[3,3],[4,6]][w];spr(g,x-10,y-7,fbBird.B,p,0,d<0);const r=fbBird.W[w],W=r.indexOf('/');spr(g,d>0?x-10+q[0]:x+10-q[0]-W,y-7+q[1],r,p,0,d<0);return[x+d*9.5,y-1.5]},
 // satin: q across (above 0 is lit), s along. tw makes it turn over now and then
 fbSATIN=(q,s)=>q>.5?fbP[1]:q>.12?fbP[3]:q>-.5?fbP[4]:fbP[5],fbSATIN2=(q,s)=>q>.3?fbP[4]:q>-.4?fbP[5]:fbP[6],
 fbRibbon=(g,P,w,ph,o={e:fbP[6]})=>{const V=curve(P,10),L=[];let s=0,run=[],side=0;V.forEach(([x,y],i)=>{if(i)s+=Math.hypot(x-V[i-1][0],y-V[i-1][1]);const c=cos(s*.085+ph),k=c>=0?1:2;if(k!==side&&run.length){run.push([x,y,.9]);L.push([side,run]);run=[]}side=k;run.push([x,y,.9+w*Math.pow(abs(c),.6)])});if(run.length>1)L.push([side,run]);for(const [k,R] of L.sort((a,b)=>b[0]-a[0]))if(R.length>1)fbBand(g,R.filter((_,i)=>i%3===0||i===R.length-1),k===1?fbSATIN:fbSATIN2,o)},
 // a leaf of the strawberry plant: three leaflets with teeth; z size, a the direction it looks
 fbLEAF=['#2b7a58','#45a67a','#62c294','#8cdcae','#c8f5d3'],
 fbLeaflet=(g,x,y,a,L,H,C=fbLEAF)=>{const n=8,P=[],A=cos(a),B=sin(a),at=(u,v)=>[x+A*u-B*v,y+B*u+A*v],h=t=>H*Math.pow(max(0,sin(PI*Math.pow(t,.8))),.8);for(const s of [-1,1])for(let i=0;i<=n;i++){const t=s<0?i/n:1-i/n;P.push(at(L*t,s*h(t)));if(i<n){const u=s<0?t+.62/n:t-.38/n;P.push(at(L*(u+.025),s*(h(u)+H*.12)))}}
  const up=(B*.5-A*.86)>0?1:-1;fbLay(g,fbPoly(g,P),(X,Y)=>{const v=(Y+.5-y)*A-(X+.5-x)*B;return v*up>0?C[3]:C[2]},{e:C[0],sh:'#4d8a70',ox:1,oy:2,a:.4});
  for(const s of [-1,1])for(let i=1;i<5;i++){const u=L*(.06+.17*i),e=h((u+H*.3)/L)*.72;for(let v=1;v<e;v+=.5){const [X,Y]=at(u+v*.7,s*v);g.set(X,Y,s*up>0?C[4]:C[1])}}
  for(let u=L*.06;u<L*.9;u+=.5){const [X,Y]=at(u,0);g.set(X,Y,C[4])}},
 fbTrio=(g,x,y,a,z,C)=>{for(const [d,l] of [[-1.15,.86],[1.15,.86],[0,1]])fbLeaflet(g,x+cos(a+d)*z*.1,y+sin(a+d)*z*.1,a+d,z*l,z*.42*l,C)},
 fbFruit=(g,x,y)=>rowsG(g,round(x)-6,round(y)-7,['...D..D..D...','..DgDDgDDgD..','.DgGgGgGgGgD.','.EDDGGDGGDDE.','EPPRDDRDDRRSE','EPWPRyRRRyRSE','EPPRRRRyRRRSE','EPRyRRRRRRSSE','.ERRRRyRRRSE.','.ERRRRRRySSE.','..ERyRRRSSE..','...ERRRSSE...','....EESEE....','......E......'].join('/'),{D:'#2b7a58',G:'#5cbd8d',g:'#a9e8bd',E:'#b01f49',R:'#ee4169',P:'#ff8ba0',W:'#ffe2e6',S:'#cf2b57',y:'#ffe9a0'}),
 fbFlower=(g,x,y,r,a=0)=>{const m=g.mask();for(let i=0;i<5;i++){const b=a-1.57+i*1.2566;g.disc(m,x+cos(b)*r*.6,y+sin(b)*r*.6,r*.5)}fbLay(g,m,(X,Y)=>(X-x)+(Y-y)>r*.5?'#ffe3ec':'#ffffff',{e:'#e08bad',sh:'#5a8f78',a:.4});g.lay(g.disc(g.mask(),x,y,r*.34),fbY[4],fbY[2])};
SC.c6={len:4,shot:3.1,draw(g,t,k){
 paste(g,layer('fbc6',FW,FH,g=>{sky(g,[fbO[1],fbP[1],fbP[1],fbP[2]],0,96);sky(g,[fbP[2],'#ddf3de','#c9eed4',fbM[2]],88,150);
  // far away and out of focus: pale trees, a rose arch, a flower bed
  for(const [x,y,r,c] of [[2,78,30,'#d9f1d8'],[130,74,32,'#d9f1d8'],[30,92,18,'#e4f5e0'],[104,92,20,'#e4f5e0'],[66,96,20,'#eef8e6']])fbSoft(g,x,y,r,c,.5);
  for(const [x,y,r] of [[6,46,17],[2,74,15],[10,18,18],[30,6,16],[52,0,14],[126,44,17],[131,72,15],[122,16,18],[102,5,16],[80,0,14]])fbSoft(g,x,y,r,fbM[2],.45);
  for(const [x,y,r] of [[12,34,11],[4,60,10],[20,12,10],[42,5,9],[120,32,11],[128,58,10],[112,10,10],[90,4,9]])fbSoft(g,x,y,r,fbM[3],.6);
  for(const [x,y,r,c,d] of [[8,26,8,fbP[4],fbP[2]],[17,44,6,fbP[3],fbP[1]],[3,49,6,'#ffffff',fbP[1]],[27,14,7,fbP[3],fbP[1]],[44,8,6,fbP[4],fbP[2]],[59,5,5,'#ffffff',fbP[1]],[6,68,6,fbP[4],fbP[2]],[124,24,8,fbP[4],fbP[2]],[115,42,6,fbP[3],fbP[1]],[129,46,6,'#ffffff',fbP[1]],[105,13,7,fbP[3],fbP[1]],[88,7,6,fbP[4],fbP[2]],[74,4,5,'#ffffff',fbP[1]],[126,66,6,fbP[4],fbP[2]]]){fbSoft(g,x,y,r,c,.4);fbSoft(g,x-r*.2,y-r*.2,r*.5,d,.8)}
  for(let i=0;i<26;i++){const x=hxx(i*3.1)*132,y=104+hxx(i*7.7)*26;fbSoft(g,x,y,4+hxx(i)*4,[fbM[3],fbP[3],fbM[2],fbL[2],fbM[3],'#ffffff',fbY[1]][i%7],.6)}
  glow(g,14,8,64,'#fffbe6',.5)}));
 // she jumps out of the leaves, lands softly and stays
 const j=t<.72?lerp(214,80,eOut(seg(t,.06,.72))):t<1.02?lerp(80,99,seg(t,.72,1.02)**2):t<1.3?lerp(99,93,sin(seg(t,1.02,1.3)*PI/2)):94+sin((t-1.3)*4)*.8,sq=t<.72?1.06*(1-seg(t,.4,.72))+1*seg(t,.4,.72):t<1.02?1:1-.14*sin(seg(t,1,1.36)*PI),hop=t>2.2?-5*abs(sin(seg(t,2.2,2.72)*PI)):0,wind=1.72+.16*sin(t*3.4);
 const bow=t>=2.16,o={ph:t*7,wind,len:t<.72?1.15:1},bare=COMET.body('sun',3,{...o,wear:{wear:'fbbare'}}),b=fbBig(bare);if(t<1.5||(t>2.2&&t<2.9))fbSmile(b,8.6,wind);
 fbPut(g,b,66,j+hop,2-sq,sq);
 // the ribbon: carried in, laid on her head, pulled tight and then a bow in a puff of petals
 const inn=eOut(seg(t,.5,1.5)),pull=eIO(seg(t,1.55,2.1)),off=eIO(seg(t,2.5,3.2)),bob=s=>sin(t*5+s)*1.6,L=[lerp(-22,24,inn)-pull*5+off*2,lerp(8,46,inn)-pull*8+bob(0)-off*4],R=[lerp(154,108,inn)+pull*5-off*2,lerp(2,44,inn)-pull*8+bob(2)-off*2],fl=floor(t*13);
 const top=j+hop-27,bl=[L[0]+9.5,L[1]-1.5],br=[R[0]-9.5,R[1]-1.5];
 if(t>.5&&t<2.5){const s=eIO(seg(t,2.12,2.46)),mid=[66,lerp(lerp(24,top+7,inn),top-8,pull)],q=a=>[lerp(a[0],mid[0],.46),lerp(a[1],mid[1],.64)+(1-pull)*8],sw=([x,y])=>[x,y+sin(t*6+x*.1)*(1-pull)*1.4],ph=1.2+t*2.2;
  if(!s)fbRibbon(g,[bl,q(bl),mid,q(br),br].map(sw),3,ph);else for(const a of [bl,br])if(s<.97)fbRibbon(g,[a,q(a),mid].map(p=>[lerp(p[0],mid[0],s),lerp(p[1],mid[1],s)]),3-s*1.4,ph)}
 if(bow){const A=COMET.body('sun',3,o);for(let i=0;i<A.c.length;i++)if(A.c[i]===bare.c[i])A.c[i]=null;const s=eBack(seg(t,2.16,2.56));fbPut(g,fbBig(A),66,j+hop-32,max(.2,s),max(.2,s),null,92,60)}
 if(t>2.08&&t<2.9){const v=seg(t,2.08,2.9);for(let i=0;i<9;i++){const a=i*.7+.3,d=8+22*eOut(v),r=7*(1-v)*(1+.3*sin(i*5));if(r>.8)fbLay(g,fbOval(g,66+cos(a)*d*1.15,top-8+sin(a)*d*.8,r),i%3?'#ffffff':fbP[1],{e:fbP[3]})}}
 for(let i=0;i<10;i++){const v=seg(t,2.2+i%3*.06,3.3+i%4*.16);if(v<=0||v>=1)continue;const a=-PI*(i+.5)/10,d=14+34*eOut(v),x=66+cos(a)*d*1.15,y=top-8+sin(a)*d+v*v*20;i%2?fbHeart(g,x,y,v<.6?1:0,[fbP[i%4?5:4],0,'#ffffff']):fbStar(g,x,y,1-v)}
 fbFly(g,...L,1,fl,fbBLUE);fbFly(g,...R,-1,fl+1,fbGOLD);
 // leaves, flowers and berries in front; they shake when she jumps
 const w=round((sin(t*1.7)*.05+(t<1.3?.13*sin(t*13)*(1-seg(t,.2,1.3)):0))*50);
 paste(g,layer('fbc6l'+w,FW,FH,g=>{const v=w/50;fbTrio(g,32,147,-1.95+v,20);fbTrio(g,101,148,-1.15-v,20);fbTrio(g,66,156,-1.57+v*.6,18);fbTrio(g,5,147,-1.05+v,28);fbTrio(g,128,148,-2.15-v,28);
  fbFruit(g,18,141);fbFruit(g,112,143);fbFlower(g,42,142,6.4,.2+v);fbFlower(g,90,144,5.6,.7-v);fbFlower(g,122,128,6,.4+v);fbFlower(g,8,127,5.4,v)}));
 for(let i=0;i<7;i++){const v=(t*.11+hxx(i*5))%1,x=hxx(i*9)*150-20+v*34+sin(t*1.4+i)*4,y=-6+v*164;fbPetal(g,x,y,i+floor(t*2.4+i))}
}};
// ---- c7 the dressing room: with every turn before the mirror she is the next one
const fbGOLDR=['#fffbe0',fbY[1],fbY[2],fbY[3],fbY[4],fbY[5]],
 // a gown on its hanger, 19 wide: puffed sleeves, a sash with a bow, a skirt with folds and a hem of lace. C from light to dark
 fbDRESS=['.........G.........','........G..........','.......GGG.........','.....GGG.GGG.......','...eee.....eee.....','..ellhe...ehhhe....','.elLlhhe.ehlhhse...','.elllhhheehhhhse...','.ehhhheLlhheeese...','..eeee.ellhhe.ee...','.......elLhhe......','.......ellhhe......','.......ellhse......','......bbbbbbbb.....','......bBBbbbbb.....','......eelhhsee.....','.....elllhhhsse....','.....elLlhhshse....'],
 fbGown=(g,x,y,h,C,B)=>{const p={G:fbY[4],L:'#ffffff',l:C[0],h:C[1],s:C[2],e:C[3],b:B[1],B:B[0]};rowsG(g,x-9,y-2,fbDRESS.join('/'),p);
  const Y=y+15,m=fbIn(g,x-14,Y,x+12,Y+h,(X,q)=>{const v=(q-Y)/h,c=x-.5,b=4.4+7*Math.pow(v,.75);return abs(X-c)<b&&q<Y+h-1.4-1.3*cos((X-c)*1.35)-abs(X-c)*.12});
  fbLay(g,m,(X,q)=>{const v=(q-Y)/h,b=4.4+7*Math.pow(v,.75),u=(X+1-x)/b,f=cos(u*PI*2.3+.8)-u*.5,z=Y+h-q-abs(X+1-x)*.12;return z<5?((X+q)%3?'#ffffff':C[1]):z<6?B[1]:f>.6?C[0]:f>-.35?C[1]:C[2]},{e:C[3]});rowsG(g,x-4,y+10,'.bb.bb./bBbbBbb/.bbBbb./.b.b.b.',{b:B[1],B:B[0]})},
 // velvet: folds side by side, L [x left, x right] at a height
 fbVelvet=(g,m,fold,o)=>fbLay(g,m,(x,y,i)=>{const f=fold(x+.5,y+.5);return f>.72?fbP[3]:f>.2?fbP[4]:f>-.45?fbP[5]:f>-.85?'#e0588c':fbP[6]},{e:'#b83a70',sh:'#e2a9bd',ox:-2,oy:2,a:.35,...o}),
 fbTassel=(g,x,y,n=1)=>rowsG(g,round(x)-2,round(y),n?'.ygy./yYggo/.ooo./yYgyo/yYgyo/yYgyo/y.g.o':'.yo./yYgo/yYgo/y.go',{Y:fbY[1],y:fbY[2],g:fbY[3],o:fbY[4]});
// the gown of the Rose maiden: long petals over petals, like a rose turned upside down, lace below. b her small sheet, a the way the gown hangs, w how far its hem swings
const fbRoseGown=(b,a,w=0)=>{const A=cos(a),B=sin(a),C=['#fff0f5','#ffcfdf','#ffa9c8','#f783ae','#dc5c91','#a8336a'],R=[[3,18.6,4.2,.5,9],[4,26.6,4.4,0,13],[8,31,1.7,0,20]],
  at=(X,Y)=>{const x=X+.5-46,y=Y+.5-46,v=x*A+y*B,z=cl((v-11)/21),u=x*B-y*A+w*z*z,h=6.6+13.6*Math.pow(z,.72),e=u/h;if(Math.hypot(x,y)<13.3||v<10||abs(e)>1)return 0;
   for(let k=0;k<3;k++){const [n,E0,d,o,len]=R[k],s=(e*(k?1:.98)+1)/2*n+o,i=floor(s),q=(s-i)*2-1,E=E0+d*Math.sqrt(max(0,1-q*q))-3.4*e*e*abs(e)-(k===0?1.2*abs(e):0);if(v<E)return[k,i,q,E-v,e,(v-E0+len)/len]}return 0},M=[];
  for(let y=48;y<84;y++)for(let x=18;x<78;x++){const m=at(x,y);if(m)M[y*84+x]=m}
  for(let y=48;y<84;y++)for(let x=18;x<78;x++){const m=M[y*84+x];if(!m)continue;const [k,i,q,d,e,f]=m,l=M[y*84+x-1],r=M[y*84+x+1],z=M[(y+1)*84+x],up=M[(y-1)*84+x],up2=M[(y-2)*84+x],lace=k===2;
   const out=!z||((!l||!r)&&Math.hypot(x+.5-46,y+.5-46)>14.6),low=z&&z[0]!==k,side=r&&r[0]===k&&r[1]!==i&&(f>.3||k===0),sh=(up&&up[0]<k)||(up2&&up2[0]<k);
   b.set(x,y,lace?(out?'#dd8fb1':up&&up[0]<2?'#f5c3d5':'#ffffff'):out||low?C[5]:side?C[4]:sh?C[4]:d<2.4?(q<.3?C[0]:C[1]):abs(q)<.16&&f<.8?C[3]:q<-.4&&e<.55?C[1]:q>.5||e>.6?C[3]:C[2])}
  for(const [f,L] of [[-.86,8],[-.3,6.4],[.3,6.4],[.86,8]])princessLeaf(b,46+cos(a+f)*12.6,46+sin(a+f)*12.6,a+f*.62,L,1.9,['#3f9271','#6cc79a','#c8f5d3']);
  return b};
SC.c7={len:4.5,shot:4.1,draw(g,t,k){
 paste(g,layer('fbc7',FW,FH,g=>{const W=[fbP[1],'#ffdee8'];for(let y=0;y<126;y++)for(let x=0;x<FW;x++){const s=((x+3)/9|0)&1,u=(x+3)%18,v=(y+(x/18|0)%2*9)%18;g.set(x,y,s&&u>12&&u<16&&v>7&&v<11&&!(v===10&&u!==14)?fbP[2]:W[s])}
  for(let x=0;x<FW;x++){for(let y=100;y<122;y++)g.set(x,y,y<102?fbO[0]:y<103?fbP[3]:(x%22<2||y>118)?fbP[2]:fbP[0]);g.set(x,102,fbP[3])}
  for(let y=122;y<150;y++)for(let x=0;x<FW;x++){const z=(y-108)/14,c=(x-70)/z+400;g.set(x,y,y===122?fbP[4]:(c%11)<.9/z+.3?'#f0b9b0':((c/11|0)%2?fbO[2]:'#ffdfc6'))}
  // the rug
  fbLay(g,fbIn(g,8,127,131,150,(x,y)=>{const a=Math.atan2((y-139)*4.4,x-70),r=Math.hypot((x-70)/56,(y-139)/11.4);return r<1+.035*abs(sin(a*17))}),(x,y)=>{const r=Math.hypot((x+.5-70)/56,(y+.5-139)/11.4);return r>.9?'#ffffff':r>.84?fbP[4]:r>.6?fbP[2]:r>.54?'#ffffff':fbP[3]},{e:fbP[4],sh:'#d99c8f',ox:1,oy:2});
  // gowns wait on a golden rail
  fbBand(g,[[31,46,1.4],[32,126,1.4]],q=>q>.2?fbY[1]:q>-.4?fbY[3]:fbY[4],{e:fbY[5],sh:'#e2a9bd'});fbBand(g,[[-4,47,1.6],[34,47,1.6]],q=>q>.2?fbY[1]:q>-.4?fbY[3]:fbY[4],{e:fbY[5],sh:'#e2a9bd'});g.lay(fbOval(g,34.5,47,2.8),fbY[5],fbY[2]);
  fbGown(g,0,48,54,[fbO[1],fbO[2],fbO[3],fbO[5]],['#ffffff',fbO[4]]);fbGown(g,28,48,52,[fbS[1],fbS[2],fbS[3],fbS[4]],[fbP[2],fbP[4]]);fbGown(g,13,48,56,[fbL[1],fbL[2],fbL[3],fbL[5]],[fbY[1],fbY[3]]);
  // the mirror
  const X=76,Y=65,rx=43,ry=57,el=(x,y,d)=>((x-X)/(rx+d))**2+((y-Y)/(ry+d))**2;
  for(const s of [-1,1])fbBand(g,[[X+s*22,Y+ry-8,2.4],[X+s*27,Y+ry+3,2.2],[X+s*34,Y+ry+8,1.8],[X+s*30,Y+ry+9.6,1.2]],q=>q>.2?fbY[1]:q>-.4?fbY[3]:fbY[4],{e:fbY[5],sh:'#d99c8f'});
  fbLay(g,fbIn(g,X-rx-1,Y-ry-1,X+rx+1,Y+ry+1,(x,y)=>el(x,y,0)<1),(x,y)=>{const a=Math.atan2(y+.5-Y,x+.5-X),i=el(x+.5,y+.5,-3)<1,l=-cos(a)*.6-sin(a)*.8,b=abs(sin(a*14))>.86;return i?(l>.2?fbY[4]:l>-.4?fbY[3]:fbY[1]):b?(l>0?fbO[0]:fbY[3]):l>.45?fbY[1]:l>-.2?fbY[2]:fbY[3]},{e:fbY[5],sh:'#e2a9bd',ox:2,oy:3,a:.4});
  const G=fbIn(g,0,0,131,149,(x,y)=>el(x,y,-6)<1);fbLay(g,G,(x,y)=>{const v=(y-10)/108,s=(x+y*.8)%74;return s>18&&s<26||s>30&&s<33?'#ffffff':fbDot(x,y,v*1.2-.1)?(fbDot(x,y,v*2-1.2)?'#ffe3f1':'#ece6ff'):'#dfeeff'},{e:fbY[5]})}));
 // the turns: a the angle, f who she is
 const T=[[.3,1.25],[1.55,2.5],[2.8,3.75]],n=T.filter(([a,b])=>t>a+(b-a)*.36).length,i=T.findIndex(([a,b])=>t>=a&&t<=b),v=i<0?0:eIO(seg(t,...T[i])),th=v*2*PI,f=3+n,turn=i<0?0:sin(v*PI),sx=i<0?1:cos(th),wind=1.8+.12*sin(t*3)+turn*.45*sin(th),Yf=[91,72,73,77][n]-turn*7;
 const rose=f===5,W=rose?2.2+.09*sin(t*3)+turn*.3*sin(th):wind,o={ph:t*(6+turn*6),wind:W,len:(rose?.88:1)+turn*.2},b0=COMET.body('sun',f,o),b=fbBig(rose?fbRoseGown(b0,1.6+.08*sin(t*3)+turn*.3*sin(th),2*sin(t*3-.8)-3*turn*sin(th)):b0),r=[8.6,9.4,10,10.2][n];if(turn>.1)fbSmile(b,r,W);
 // ribbons and petals fly round her. The way of a ribbon is a spiral that passes in front only at the height of the gown and behind her higher up
 const X=74,way=(a,q)=>{const n=a/2/PI;return[X+(q?-1:1)*cos(a)*(37+5*n+2*sin(a*2+t*3)),(q?129:134)-6*n-4.6*n*n+sin(a)*5.4+6.5*cos(a)+1.4*sin(a*1.6+t*3.4),sin(a)]},
 swirl=front=>{const on=eIO(seg(t,.3,1.7));if(on>0)for(const q of [1,0]){const a1=(on*2.7+seg(t,1.7,4.5)*.7+.06*sin(t*1.7+q))*PI,a0=max(0,a1-2.1*PI),L=[],N=40;for(let j=0;j<=N;j++){const a=lerp(a0,a1,j/N);L.push([...way(a,q),(.8+2.5*Math.pow(abs(sin(a*1.1+t*1.8+q)),.7))*Math.min(1,(N-j+1)/6,(j+1)/6)])}
   const C=q?fbL:fbP,k=q?0:1;let run=[];const flush=()=>{if(run.length>1)fbBand(g,run,front?v=>v>.2?C[1+k]:v>-.5?C[2+k]:C[3+k]:()=>C[3+k],{e:C[4+k],lit:front?C[0]:C[4+k]});run=[]};
   for(const [x,y,z,w] of L){if((z>0)===front)run.push([x,y,w]);else{if(run.length)run.push([x,y,w]);flush()}}flush()}
  const on2=seg(t,.35,1);for(let j=0;j<18;j++){const a=t*(1.5+hxx(j)*.7)+j*2.4,z=sin(a);if(on2<=0||(z>0)!==front)continue;const R=(34+hxx(j*3)*22)*on2,x=X+cos(a)*R,y=28+hxx(j*7)*96+z*7;if(front&&((x-X)/24)**2+((y-Yf)/22)**2<1)continue;j%5===4?fbHeart(g,x,y,0,[fbP[5],0,'#ffffff']):fbPetal(g,x,y,j+floor(t*3),j%3===1?['#fff3f8',fbP[2],fbP[3]]:undefined)}};
 fbPut(g,b,X+15,Yf-9,sx<0?max(.14,-sx):min(-.14,-sx),1,(c,x,y)=>((x-76)/36)**2+((y-65)/50)**2<1?mix(c,(x+y*.8)%74>18&&(x+y*.8)%74<26?'#ffffff':'#e4e8ff',.74):null);
 swirl(false);
 fbPut(g,b,X,Yf,sx<0?min(-.14,sx):max(.14,sx),1+turn*.04);
 swirl(true);
 // every new gown arrives with sparks
 for(const [a,b] of T){const u=seg(t,a+(b-a)*.34,b+.35);if(u>0&&u<1)for(let j=0;j<12;j++){const q=j/12*6.283,d=22+30*eOut(u);fbStar(g,X+cos(q)*d*.95,74+sin(q)*d*1.15,(1-u)*(j%2?1:.7),j%3?fbY[2]:fbP[3])}}
 // the curtains hang in front
 paste(g,layer('fbc7v',FW,FH,g=>{const cu=(s)=>{const at=y=>y<92?lerp(26,9,Math.pow(y/92,1.6)):lerp(9,17,Math.pow((y-92)/58,.6)),m=fbIn(g,0,0,131,149,(x,y)=>(s>0?132-x:x)<at(y)*(s>0?1:.42));fbVelvet(g,m,(x,y)=>{const u=(s>0?132-x:x)/(at(y)*(s>0?1:.42));return cos(u*PI*(s>0?5:3.4)+.4)},{ox:-2*s});
   fbLay(g,fbIn(g,0,0,131,149,(x,y)=>(s>0?132-x:x)<at(92)*(s>0?1:.42)+1.6&&abs(y-92-(s>0?132-x:x)*.16)<2.6),(x,y)=>y<92?fbY[1]:fbY[3],{e:fbY[5]});fbTassel(g,s>0?121:6,95)};cu(1);cu(-1);
  for(const [x0,x1,d] of [[88,140,21],[-8,44,21],[38,94,17]]){const c=(x0+x1)/2,h=(x1-x0)/2,m=fbIn(g,x0,0,x1,30,(x,y)=>{const u=(x-c)/h;return abs(u)<1&&y<4+(d-4)*Math.sqrt(1-u*u)});fbVelvet(g,m,(x,y)=>{const u=(x-c)/h;return cos((y-(d-2)*Math.sqrt(max(0,1-u*u)))*1.05+.6)},{ox:0,oy:3});
   for(let q=-.94;q<=.94;q+=.045){const x=c+q*h,y=4+(d-4)*Math.sqrt(1-q*q);g.rect(x,y-1,1,2,fbY[3]);g.set(x,y+1,round(q*40)&1?fbY[4]:fbY[2])}}
  for(const x of [41,91])fbTassel(g,x,5)}));
 for(let j=0;j<5;j++){const s=fbGlint(t,j,2.1);if(s>0)fbStar(g,[34,50,108,113,40][j],[52,16,34,88,96][j],s)}
}};
// ---- c8 four queens of stained glass. One window after the other wakes up and lays its colours on the floor
const fbQ=[ // line, where her head is in the window, tones of the glass: two for the rays, the ring, two for the light behind her, the lead; little pictures in the lower corners
  ['sun',11,46,['#ff94b6','#ffbdd1','#ffd86f','#fff4e2','#ffe6ea','#b5406f'],0],['run',9,46,['#7fd4a2','#b9efc6','#ffb7cf','#f6fdec','#e0f9ea','#3f9271'],1],
  ['gym',8,47,['#f5b377','#ffd6a8','#ff94ae','#fff8e8','#ffeed6','#a8643c'],2],['swim',7,46,['#7fbdf2','#b9e2fb','#cdb2fb','#f5fbff','#e6efff','#5a78c8'],3]],
 fbWA=30,fbWH=65,fbWT=dx=>{const u=abs(dx);return u>=30?34:34-Math.sqrt(max(0,34.3*34.3-(u+4.3)**2))}, // the arch of a window 60 wide and 65 high
 fbGlass=(x,y)=>abs(x)<26.4&&y>fbWT(x*1.13)+4&&y<61.6,
 fbPane=(x,y)=>{const r=Math.hypot(x,(y-39)*1.02),a=Math.atan2(y-39,x)/PI/2+.5;return r<23?1+(floor(a*12+.5)%2):r<26.4?3+(floor(a*30)%2)*.5:y>53&&abs(x)>13?(x<0?8:9):10+(floor(a*22+.5)%22)+(r>32?40:0)},
 fbWindow=n=>layer('fbw'+n,66,70,g=>{const [,,,C,pic]=fbQ[n],id=(x,y)=>fbGlass(x,y)?fbPane(x,y):0;for(let j=0;j<70;j++)for(let i=0;i<66;i++){const x=i+.5-33,y=j+.5-2,t=fbWT(x),q=id(x,y);if(!(abs(x)<30&&y>t&&y<65))continue;
   if(!q){const e=abs(x)>29||y<t+1.1||y>64,k=x<-4||y<t+2.4&&x<16;g.set(i,j,e?fbL[5]:id(x-1,y)||id(x+1,y)||id(x,y+1)||id(x,y-1)?(k?fbY[2]:fbY[3]):k?'#ffffff':fbL[1]);continue}
   const l=id(x+1,y)!==q||id(x,y+1)!==q;g.set(i,j,l?C[5]:q===1?C[3]:q===2?C[4]:q<4?(q===3?C[2]:C[1]):q<10?C[4]:q&1?C[0]:C[1])}
  for(const s of [-1,1])rowsG(g,33+s*20-(s<0?3:4),58,['.rr.rr./rRlrRr./.rrrr../..rr...','..g.g../.gGgGg./..gGg../...g...','.kk.kk./kWkkkk./.kkkk../..kk...','..ppp../.pWpWp./.ppppp./..ppp..'][pic],{r:'#d9466f',R:'#ff94bb',l:'#ffe6ee',g:'#3f9271',G:'#84d6aa',k:'#8a4a30',W:'#ffffff',p:'#a27fe6'})}),
 fbQueen=(n,f)=>layer('fbq'+n+f,84,84,g=>{g.c=COMET.body(fbQ[n][0],8,{ph:2+.75*sin(f/6*2*PI)}).c.slice()});
SC.c8={len:4.5,shot:4.2,draw(g,t,k){const P=[[34,3],[98,3],[34,70],[98,70]],at=[.4,1.25,2.1,2.95],lit=at.map(a=>eIO(seg(t,a,a+.8)));
 paste(g,layer('fbc8',FW,FH,g=>{for(let y=0;y<138;y++)for(let x=0;x<FW;x++){const r=y/9|0,u=(x+(r&1)*11+4)%22,v=y%9,h=hxx(r*7+((x+(r&1)*11+4)/22|0)*3);g.set(x,y,v===8||u===21?'#c7b0ec':v===0||u===0?'#eee4ff':h>.7?'#dfd1f9':h>.36?'#d9c9f7':'#d3c1f4')}
  // the ledge under the windows and a floor of polished tiles
  for(let x=0;x<FW;x++){for(let y=136;y<141;y++)g.set(x,y,y<137?'#ffffff':y<138?fbL[0]:y<139?fbL[1]:y<140?fbL[3]:'#8f74d6');for(let y=141;y<150;y++){const z=(y-134)/8,c=(x-66)/z+400;g.set(x,y,((c/13|0)+(y<144?0:y<147?1:0))%2?'#cbb7f4':'#e6d9fc')}}
  for(const [X,Y] of P)fbShade(g,fbIn(g,X-31,Y-1,X+31,Y+66,(x,y)=>abs(x-X)<30&&y-Y>fbWT(x-X)&&y<Y+65),'#8f74d0',2,3,.42)}));
 // coloured light on the floor
 for(let n=0;n<4;n++){const v=lit[n];if(v<=0)continue;const C=fbQ[n][3],x0=[2,70,32,100][n];for(let y=141;y<150;y++)for(let x=x0;x<min(FW,x0+42);x++){const q=(y-141)/9,X=(x-x0-q*9)/29;if(X<0||X>1)continue;const e=min(X,1-X)*29<1.4,l=(floor(X*4)+(q<.5?0:1))&1;if(fbDot(x,y,v*(e?.5:1.05)))g.set(x,y,mix(g.get(x,y),l?C[0]:C[1],.62))}}
 for(let n=0;n<4;n++){const [X,Y]=P[n],W=fbWindow(n),[,hx,hy,C]=fbQ[n],B=fbQueen(n,floor(t*5+n*1.25)%6),v=lit[n],R=v*56,sh=((t-at[n]-.45)/2.4%1+1)%1*150-46;
  for(let j=0;j<70;j++)for(let i=0;i<66;i++){let c=W.c[j*66+i];if(!c)continue;const x=i+.5-33,y=j+.5-2;if(fbGlass(x,y)){const q=B.get(46+x-hx+.01,46+y-hy+.01),d=Math.hypot(x,y-39),s=x+y*.7-sh;if(!q&&t>at[n]+.45&&(s>0&&s<5||s>8&&s<10))c=mix(c,'#ffffff',.55);if(q)c=q;
    if(!fbDot(i,j,(R-d)/7))c=mix(c,'#7d6bc0',.66);else if(R-d<9&&v<1)c=mix(c,'#ffffff',.45)}else if(v<1)c=mix(c,'#a996dd',.42*(1-v));g.set(X-33+i,Y-2+j,c)}}
 // roses on the ledge and a golden heart where the four windows meet
 paste(g,layer('fbc8r',FW,FH,g=>{const L=[[4,136],[33,137],[66,136],[99,137],[128,136]];for(const [x,y] of L){for(const s of [-1,1]){princessLeaf(g,x+s*2,y+1,s>0?.35:2.8,9,2.2,['#4f9f80','#84d6aa','#c8f5d3']);princessLeaf(g,x+s*5,y,s>0?-.5:3.6,6,1.8,['#4f9f80','#aeeac5','#d3f6da'])}princessRose(g,x-4,y+1,0,['#cf4a81','#ff94bb','#ffd3e1']);princessRose(g,x+4,y+1,0,['#cf4a81','#ff94bb','#ffd3e1']);princessRose(g,x,y-1,1,['#a22c62','#f26c9f','#ffb7cf'])}}));
 glow(g,66,68,10*(1+.08*sin(t*3)),'#fff6d0',.8);fbHeart(g,66.5,67.5,2,[fbY[4],fbY[3],'#ffffff',fbY[5]]);
 for(let i=0;i<18;i++){const n=i%4;if(lit[n]<.6)continue;const u=(t*.1+hxx(i*3))%1,x=P[n][0]-22+hxx(i*5)*52+u*12,y=P[n][1]+16+u*66+sin(t*1.3+i)*3,v=sin(t*2.6+i*2);if(y<148&&v>0)i%3?g.set(x,y,'#ffffff'):fbStar(g,x,y,v*.66,'#fff6d0')}
}};
// ---- c9 the quiet night. She sleeps in an open tulip, a kitten beside her, and the bookmark of the book hangs into the picture
const fbCAT=['....ee............ee..............','...elle..........elle.............','...elqle........eqlle.............','..eelqqleeeeeeeelqqlee............','..ehhhhhhaaaaaahhhhhhe............','.ehhhhhaaaaaaaaaahhhhhe...eeeee...','.ehhhhhhaaaaaaaahhhhhhe.eehhhhhee.','ehhhhhhhhhaaaahhhhhhhhheehhhhhaaae','ehhkhhhkhhhhhhhhkhhhkhhehhhhhaaaae','ehhhkkkhhhhoohhhhkkkhhhehhhhhhaaae','ehbbhhhhhhkhhkhhhhhhbbhehhhhhhhhse','ehbbhhhhhhhkkhhhhhhhbbsehhhhhhhsse','.ehhhhhhhhhhhhhhhhhhhseehhhhhhhsse','.eehhhhhhhhhhhhhhhhssehhhhhhhhssse','ettteehhhhhhhhhhhsseettthhhhhsssee','ettttttteeeeeeeeeettttttthhhsssee.','.eTttttttttttttttttttttthhsssee...','..eeTTTTTttttttttttTTTTsssseee....','....eeeeeeeeeeeeeeeeeeeeeee.......'].join('/'),
 fbDaisy=(x,y)=>{const X=abs(floor(x+.5)),Y=abs(floor(y+.5));return X+Y===0?2:X+Y>4||X>3||Y>3?0:(X===Y&&X===1)||(X===0&&Y<3)||(Y===0&&X<3)||(X===2&&Y===1)||(X===1&&Y===2)?1:(X===2&&Y===2)?3:0}, // a daisy for the quilt: 2 its middle, 1 the petals, 3 the corners between them
 fbN9='#6552b6';
SC.c9={len:4.5,shot:2.4,draw(g,t,k){const br=sin(t*1.9),up=br>.15?1:0,LX=23,LY=46;
 // how much of the night lies on a thing: less near the lantern
 const night=(x,y,a)=>floor(a*min(1,max(.2,(Math.hypot(x-LX-10,(y-LY-8)*.9)-14)/82))*14+B4[(y&3)*4+(x&3)])/14,dark=(c,x,y,a=.34)=>mix(c,fbN9,night(x,y,a));
 paste(g,layer('fbc9',FW,FH,g=>{sky(g,['#4a3f9e','#5b4cae','#7461c2','#9580d6','#c0a2e6'],0,112);for(let y=112;y<FH;y++)for(let x=0;x<FW;x++)g.set(x,y,'#7d68c6');
  // a thin moon, hills of paper
  glow(g,74,17,20,'#a996e8',.5);g.fill(fbCut(fbOval(g,74,17,8.4),fbOval(g,78.4,14.4,7.8)),'#fff3cf');
  const hill=(f,c,l)=>fbLay(g,fbIn(g,0,40,131,149,(x,y)=>y>f(x)),c,{lit:l,sh:'#4a3f9e',ox:0,oy:-2,a:.2});hill(x=>70+7*sin(x*.045+1),'#a28be0','#c4b2f2');hill(x=>82+6*sin(x*.06+3.4),'#8670cf','#ab96e6');
  glow(g,LX,LY,44,'#d982b8',.6);glow(g,LX,LY,24,'#ffc99a',.7);
  // the tulip from inside: petals behind each other
  const pet=(P,c,d,l,cx,cy)=>{const m=fbBlob(g,P,10),[X0,Y0,X1,Y1]=m.b;fbLay(g,m,(x,y)=>{const a=Math.atan2(x-cx,cy-y),v=(y-Y0)/(Y1-Y0),q=((a*17)%1+1)%1;return dark(q<.13&&v>.16?d:fbDot(x,y,.85-v*1.5)?l:c,x,y,.4)},{e:dark('#b8528c',x9(X0,X1),70,.4),lit:dark('#fff0f6',40,50,.3),sh:'#4a3f9e',ox:2,oy:3,a:.36})},x9=(a,b)=>(a+b)/2;
  pet([[42,124],[32,86],[34,54],[48,28],[60,50],[66,86],[66,124]],'#f08ab8','#de76a9','#ffb0d0',50,170);pet([[88,124],[70,86],[74,50],[88,30],[102,52],[104,86],[98,124]],'#f08ab8','#de76a9','#ffb0d0',86,170);
  pet([[34,134],[6,104],[-6,76],[0,52],[20,66],[42,94],[54,130]],'#f79ac4','#e67fb0','#ffc0da',44,170);pet([[98,134],[126,104],[138,72],[131,46],[111,62],[90,92],[78,130]],'#f79ac4','#e67fb0','#ffc0da',90,170);
  // a pillow like a cloud
  const m=g.mask();for(const [x,y,r] of [[20,102,11],[34,93,12],[54,90,13],[76,92,13],[96,94,13],[112,101,11],[66,104,20],[94,106,18],[38,106,17]])g.disc(m,x,y,r,r*.9);fbLay(g,m,(x,y)=>dark(y>102+4*sin(x*.2)?'#e8def9':fbDot(x,y,(100-y)/24)?'#ffffff':'#f6f0fd',x,y,.26),{e:'#a590de',lit:'#ffffff',sh:'#4a3f9e',ox:1,oy:3,a:.3})}));
 for(let i=0;i<24;i++){const x=hxx(i*3)*132,y=2+hxx(i*7+1)*60,v=sin(t*(1.2+hxx(i))+i*2);if((y>30&&x>24&&x<112)||Math.hypot(x-74,y-17)<13)continue;v>.75&&i%3===0?star4(g,x,y,'#cdbcff',1):v>-.5&&g.set(x,y,v>.3?'#ffffff':'#d9ccff')}
 // she and her breath
 const st=round(3*sin(t*1.3));paste(g,layer('fbc9g'+st,FW,FH,g=>fbPut(g,fbGirl('sun',5,{ph:2+st*.17,wind:-3.05,len:.86,expr:'closed'}),83,82,1,1,(c,x,y)=>dark(c,x,y,.16))),0,up?0:1);
 // the quilt rises and falls with it
 paste(g,layer('fbc9q',FW,FH,g=>{const top=x=>(x<70?lerp(121,107,eIO((x-6)/60)):lerp(107,113,Math.pow((x-70)/62,1.6)))+(x<16?(16-x)**2*.09:0),m=fbIn(g,4,100,131,149,(x,y)=>y>top(x)),K=[['#ffd3e1','#f790b8'],['#dccbff','#a27fe6'],['#fff3c0','#eda63a'],['#c9f3da','#57b88c'],['#d5ecff','#6fa8e8']];
  fbLay(g,m,(x,y)=>{const Y=y-top(x),u=x+Y*.18+40,cx=floor(u/15),cy=floor((Y-6)/13),a=((u%15)+15)%15,b=((Y-6)%13+13)%13,n=((cx*2+cy*3)%5+5)%5,[c,d]=K[n];if(Y<6)return dark(Y<1.4?'#ffffff':Y>4.8?'#e9c7dc':(x%6<1&&Y>2)?'#f3d9e8':'#fff8fb',x,y,.24);if(a<1||b<1)return dark('#fff6fa',x,y,.24);
   const h=[0,.9,1,1,1,1,.8,.5][floor(b-3)]||0,p=n===0?b>=3&&b<10&&abs(a-7.5)<[2.6,3.4,3.4,3,2.2,1.3,.6][floor(b-3)]&&!(b<4&&abs(a-7.5)<.7):n===1?(a+b|0)%5===0:n===2?((a|0)%4===2&&(b|0)%4===2):n===3?(b|0)%4===0:fbDaisy(a-7.5,b-6.5);return dark(n===4&&p===2?'#ffcf58':n===4&&p===1?'#ffffff':p?d:c,x,y,.24)},{e:'#8a5fae',lit:'#ffffff',sh:'#4a3f9e',ox:0,oy:-3,a:.3})}),0,up?-1:0);
 // the kitten
 rowsG(g,9,103-(sin(t*2.3+1)>.3?1:0),fbCAT,{e:'#8f5a86',l:'#fff0ea',q:'#ff9dbd',h:'#fff2e2',a:'#f6bd92',s:'#ecd0d4',k:'#6d3f6c',b:'#ffa9c2',o:'#ef7fa0',t:'#fff2e2',T:'#ecd0d4'});
 // petals and leaves in front hold the bed
 paste(g,layer('fbc9f',FW,FH,g=>{const pet=(P,c,d,l,cx,cy,h)=>fbLay(g,fbBlob(g,P,10),(x,y)=>{const a=Math.atan2(x-cx,cy-y),q=((a*15)%1+1)%1;return dark(q<.12?d:fbDot(x,y,(h-y)/12)?l:c,x,y,.36)},{e:dark('#b8528c',66,130,.36),lit:dark('#fff0f6',60,130,.24),sh:'#4a3f9e',ox:0,oy:-3,a:.3});
  pet([[-10,160],[-14,126],[8,126],[34,137],[58,152],[50,164]],'#ee7fb2','#dc6ca2','#ffaccd',20,190,140);pet([[142,160],[146,122],[124,123],[98,135],[74,152],[82,164]],'#ee7fb2','#dc6ca2','#ffaccd',112,190,138);pet([[26,168],[34,147],[50,138],[66,135],[82,138],[98,147],[106,168]],'#f58fbd','#e27aae','#ffbad6',66,190,146);
  for(const [x,y,a,l,h] of [[-6,150,-.7,34,8],[138,150,-2.5,34,8]]){const A=cos(a),B=sin(a);fbLay(g,fbPoly(g,princessLeafP(x,y,a,l,h,.8)),(X,Y)=>{const v=(Y-y)*A-(X-x)*B;return dark(abs(v)<.7?'#c8f5d3':v<0?'#7fd0a4':'#5db78d',X,Y,.36)},{e:'#3f7a78',sh:'#4a3f9e',ox:0,oy:-2,a:.3})}}));
 // the lantern swings a little
 {const a=sin(t*1.5)*.08,X=LX+sin(a)*24,Y=LY-24+cos(a)*24;fbBand(g,[[LX-28,8,1.5],[LX-12,11,1.4],[LX,18,1.2]],q=>q>0?'#8fd0a8':'#5da283',{e:'#3f7a78'});fbBand(g,[[LX,18,.55],[X,Y-12,.55]],()=>'#eda63a');glow(g,X,Y+2,15+sin(t*7)*.5,'#fff0c4',.9);
  rowsG(g,round(X)-8,round(Y)-13,['.......ooo.......','......o...o......','.......ooo.......','......gyyog......','....ggYYyyogg....','..ggYYyyyyyoogg..','.gYYyyyyyyyyooog.','.ggggggggggggggg.','..gcwwwwwwwwwcg..','..gwwwwfffwwwwg..','..gwwwfffffwwwg..','..gwwwffFffwwwg..','..gwwffFFFffwwg..','..gwwffFFFffwwg..','..gcwwffFffwwcg..','..gccwwfffwwccg..','.ggggggggggggggg.','.gYyyyyyyyyyyoog.','..ggggggggggggg..'].join('/'),{y:'#ffcf58',Y:'#fff3c0',o:'#eda63a',g:'#a8661f',c:'#ffdf9a',w:'#fff6d8',f:'#ffc36a',F:'#ffffff'})}
 for(let i=0;i<9;i++){const x=70+cos(t*(.5+hxx(i)*.4)+i*2.1)*(30+hxx(i*3)*32),y=62+sin(t*(.6+hxx(i*5)*.4)+i*1.7)*(20+hxx(i*9)*30),v=sin(t*2.4+i*1.9);if((x-87)**2+(y-88)**2<420)continue;if(v>-.2){glow(g,x,y,3+v*2,'#ffe9a0',.8);g.rect(x-.5,y-.5,v>.5?2:1,1,'#fffbe0')}}
 // little hearts of a dream rise beside her
 for(let i=0;i<3;i++){const u=(t/4.2+i/3+.12)%1,v=sin(u*PI);if(v>.12)fbHeart(g,111+u*9+3*sin(u*7+i),86-u*36,v<.34?-1:v<.62?0:1,['#ffe3ee',0,'#ffffff'])}
 // the bookmark of the book: satin with a stitched edge and a swallowtail
 {const mid=y=>108+sin(t*1.4-y*.045)*5*(y/56)**2+y*.03,m=fbIn(g,96,0,124,58,(x,y)=>{const u=(x-mid(y))/5.4;return abs(u)<1&&y<55-(1-abs(u))*7});fbLay(g,m,(x,y)=>{const u=(x+.5-mid(y+.5))/5.4,f=sin(y*.13+u*1.5+t*1.4);return abs(abs(u)-.64)<.1&&y%4<2?'#ffffff':f>.6?fbP[3]:u<-.1?fbP[4]:f<-.7?fbP[5]:'#fb7fab'},{e:fbP[6],lit:fbP[2],sh:'#4a3f9e',ox:3,oy:3,a:.35})}
}};
// ---- c10 the castle in the clouds. One window is lit, she stands in its light, and a golden heart is locked before it
const fbROOF=['#ffd3e1','#ff9fc0','#f47aa6','#d9578c','#a93c73'],fbWALL=['#ffffff','#fdf0fa','#f3def2','#e2c5ea','#b48fd6'],
 // a round tower: x its middle, w half as wide, from its roof at y down to b, h the height of the roof
 fbTower=(g,x,w,y,b,h,win=[])=>{const m=fbIn(g,x-w,y,x+w,b,()=>true);fbLay(g,m,(X,Y)=>{const u=(X+.5-x)/w,r=(Y-y)/5|0,q=(X+(r&1)*4)%8;return u<-.62?fbWALL[0]:u>.5?fbWALL[3]:(Y-y)%5===4&&hxx(r*3+(X/8|0))>.55||q===0&&hxx(r*5+(X/8|0)*7)>.8?fbWALL[2]:u>.16?fbWALL[2]:fbWALL[1]},{e:fbWALL[4],sh:'#a98fd8',ox:2,oy:1,a:.3});
  g.rect(x-w-1,y,w*2+2,1,fbWALL[4]);g.rect(x-w-1,y+1,w*2+2,2,fbWALL[0]);g.rect(x-w-1,y+3,w*2+2,1,fbWALL[3]);
  const R=fbIn(g,x-w-4,y-h,x+w+4,y+3,(X,Y)=>{const v=(Y-(y-h))/(h+2);return v>0&&abs(X-x)<(w+3.4)*Math.pow(v,1.18)+.4&&Y<y+2-.9*abs(sin(X*.9))});fbLay(g,R,(X,Y)=>{const v=(Y-(y-h))/(h+2),u=(X+.5-x)/((w+3.4)*Math.pow(max(.05,v),1.18)+.4),r=(Y-y+60)/4|0,q=((X+(r&1)*2)%4);return (Y-y+60)%4===3&&q!==1?fbROOF[3]:u<-.45?fbROOF[1]:u>.4?fbROOF[3]:fbROOF[2]},{e:fbROOF[4],lit:fbROOF[0],sh:'#a98fd8',ox:2,oy:1,a:.3});
  fbBand(g,[[x,y-h-4,.7],[x,y-h+2,.9]],()=>fbY[3],{e:fbY[4]});g.lay(fbOval(g,x+.5,y-h-5,2),fbY[5],fbY[2]);
  for(const [a,c] of win){g.lay(fbIn(g,x+a-2.5,c,x+a+2.5,c+8,(X,Y)=>Y>c+2.4||Math.hypot(X-x-a,Y-c-2.5)<2.5),fbY[4],fbY[1])}},
 fbCloud=(g,L,C=['#ffffff','#fff0f6','#fbd8ea','#f0b9dc'],o={})=>{const m=g.mask();for(const [x,y,r] of L)g.disc(m,x,y,r,r*.82);return fbLay(g,m,(x,y)=>{let h=1e9;for(const [X,Y,r] of L){const d=((x+.5-X)/r)**2+((y+.5-Y)/(r*.82))**2;if(d<1)h=min(h,(y+.5-Y)/(r*.82)+(x+.5-X)/r*.35)}return h>.42?C[2]:h>-.05&&fbDot(x,y,(h+.05)*2)?C[2]:h>-.5?C[1]:C[0]},{e:C[3],lit:C[0],...o})},
 fbLOCK=()=>layer('fblock',46,56,g=>{const G=['#fffce6','#fff0b4','#ffdb74','#ffc64a','#eda63a','#c07d25','#8f571c'];
  // the bow of the lock, then the heart with a raised rim, small gems and the keyhole
  fbBand(g,[[13,28,2.7],[13,13,2.7],[16.4,6,2.7],[23,3.6,2.7],[29.6,6,2.7],[33,13,2.7],[33,28,2.7]],q=>q>.5?G[0]:q>.1?G[1]:q>-.4?G[3]:G[4],{e:G[6]});
  const H=z=>blob([[23,25],[28.4,20],[36.4,19.2],[42.6,25],[41.4,34.6],[33.6,44],[23,53],[12.4,44],[4.6,34.6],[3.4,25],[9.6,19.2],[17.6,20]].map(([x,y])=>[23+(x-23)*z,35+(y-35)*z]),8);
  fbLay(g,g.poly(g.mask(),H(1)),(x,y)=>x*.6+y*.8<34?G[1]:x*.6+y*.8<47?G[2]:x*.6+y*.8<54?G[3]:G[4],{e:G[6]});fbLay(g,g.poly(g.mask(),H(.8)),(x,y)=>{const v=(x-23)*.6+(y-35)*.8;return v<-14?G[1]:v<-5?G[2]:v<8?G[3]:G[4]},{e:G[5]});
  fbBand(g,[[11,30,1],[12.4,26,1.3],[16,24.6,1]],()=>'#ffffff');for(const [x,y] of [[23,22.4],[39.6,29],[6.4,29],[33,43.6],[13,43.6]]){g.rect(x-1,y-1,2,2,'#ff94bb');g.set(x-1,y-1,'#ffffff');g.set(x,y,'#cf4a81')}}),
 fbKEY=(x,y)=>Math.hypot(x,y+2.6)<3.3||(y>-1&&y<7&&abs(x)<1.3+y*.3),
 // a wide strip of clouds that can run around the picture without a seam: it repeats after p pixels
 fbStrip=(key,p,h,r,C,n=1)=>layer('fbst'+key,p+FW,h,g=>{const L=[],k=round(p/(r*1.5));for(let i=-2;i<(p+FW)/p*k+2;i++){const j=((i%k)+k)%k;L.push([i*p/k,r+2+hxx(j*3+n)*r*.5,r*(.8+.3*hxx(j*7+n))])}fbCloud(g,L,C);const y0=floor(r*1.35);for(let y=y0;y<h;y++)for(let x=0;x<g.w;x++)if(!g.get(x,y)||y>y0+2)g.set(x,y,C[2])});
SC.c10={len:4.5,shot:3,draw(g,t,k){const on=eIO(seg(t,.1,1.5)),X=66;
 paste(g,layer('fbc10',FW,FH,g=>{sky(g,['#6f5cc4','#927add','#c59ae8','#f3b0d8','#ffcfc6','#ffe6cf'],0,126);for(let y=126;y<150;y++)for(let x=0;x<FW;x++)g.set(x,y,'#fbd8ea');for(const [x,y,r] of [[6,92,13],[124,86,14],[20,104,12],[112,102,13]])fbSoft(g,x,y,r*1.5,'#f6bfdf',.5,r)}));
 // rays of the window turn slowly behind the towers
 const F=fbL10=fbL10||(()=>{const A=new Float32Array(FW*126),R=new Float32Array(FW*126);for(let y=0;y<126;y++)for(let x=0;x<FW;x++){const i=y*FW+x,dx=x-X,dy=y-60;R[i]=Math.hypot(dx,dy);A[i]=Math.atan2(dy,dx)*16/PI/2+32}return{A,R}})();
 for(let i=0;i<FW*126;i++){const r=F.R[i];if(r<36)continue;const f=(F.A[i]+t*.13)%1,v=on*(f<.44?.3:.1)*(1.15-r/118);if(v>.03)g.c[i]=mix(g.c[i],'#ffe9ef',round(v*12)/12)}
 for(let i=0;i<20;i++){const x=hxx(i*3+2)*132,y=hxx(i*7+5)*46,v=sin(t*(1.1+hxx(i))+i*2.3);v>.7&&i%3===0?star4(g,x,y,'#f0e2ff',1):v>-.6&&g.set(x,y,v>.2?'#ffffff':'#e6d3ff')}
 const puffy=(x,y,z)=>paste(g,layer('fbpuff'+z,44,22,g=>fbCloud(g,[[9,14,6.4*z],[19,10.6,8.4*z],[30,13,6.8*z],[37,15.6,4.4*z]],['#ffffff','#fdeaf8','#eccdf2','#c9a3e4'])),x,y);for(let i=0;i<3;i++)puffy((i*66+t*3.4+20)%200-54,[26,56,10][i],[1,.9,.8][i]);
 const fl=(x,y,s)=>{const L=[];for(let j=0;j<=5;j++)L.push([x+s*j*2.2,y+sin(t*4.4-j*.9+x)*.32*j,2.5-j*.32]);fbBand(g,L,q=>q>0?fbP[3]:fbP[4],{e:fbP[6]})};fl(20,13,1);fl(113,7,-1);
 // the castle
 paste(g,layer('fbc10c',FW,FH,g=>{fbTower(g,4,9,62,140,30,[[1,76]]);fbTower(g,128,9,56,140,30,[[-1,70]]);fbTower(g,19,11,44,140,26,[[0,58],[0,86]]);fbTower(g,113,11,38,140,26,[[0,52],[0,80]]);
  // the front with its great arch
  const A=(w,h,y0)=>(x,y)=>abs(x-X)<w&&y>y0+h-Math.sqrt(max(0,1-Math.pow(abs(x-X)/w,1.9)))*h;
  fbLay(g,fbIn(g,20,0,112,140,A(40,36,13)),(x,y)=>{const r=(y/6|0),q=(x+(r&1)*5)%10;return x<30?fbWALL[0]:x>100?fbWALL[3]:y%6===5||q===0?fbWALL[2]:fbWALL[1]},{e:fbWALL[4],sh:'#a98fd8',ox:2,oy:2,a:.35});
  fbLay(g,fbIn(g,20,0,112,140,A(35,34,17)),(x,y)=>x+y*.5<76?fbY[1]:x+y*.5>120?fbY[3]:fbY[2],{e:fbY[5]});fbLay(g,fbIn(g,20,0,112,140,A(32.6,32,19.6)),'#ffffff',{e:fbY[4]});
  // roses climb along the arch
  for(let i=0;i<15;i++){const a=PI*(1+i/14),x=X+cos(a)*37.6,y=51+sin(a)*36.4+(i===0||i===14?16:0);for(const s of [-1,1])princessLeaf(g,x,y,a+s*1.2,5.4,1.7,['#4f9f80','#84d6aa','#c8f5d3']);princessRose(g,x,y,i%2?0:1,i%2?['#cf4a81','#ff94bb','#ffe0ea']:['#a22c62','#f26c9f','#ffb7cf'])}
  for(const s of [-1,1])for(const [y,n] of [[81,0],[95,1],[109,0]]){princessLeaf(g,X+s*38,y+3,s>0?.6:2.5,6,1.8,['#4f9f80','#84d6aa','#c8f5d3']);princessRose(g,X+s*37.6,y,n,n?['#a22c62','#f26c9f','#ffb7cf']:['#cf4a81','#ff94bb','#ffe0ea'])}
  rowsG(g,X-9,3,['........gg........','.gg....gYyg....gg.','gYyg..gYyyog..gYyg','gyog..gyyyog..gyog','.gYyggYyyyyoggyog.','.gyyyyyyyyyyyyyog.','..gyWpyWpyWpyWog..','..gggggggggggggg..'].join('/'),{y:fbY[3],Y:fbY[1],o:fbY[4],g:fbY[5],W:'#ffffff',p:'#ff94bb'})}));
 // the light in the window and she in it, only an outline
 {const S=layer('fbc10s',FW,FH,g=>flat(g,X,70,'#9a78e0')),v=seg(t,.7,1.9)*1.1,D=fbL10.D=fbL10.D||(()=>{const o=[];for(let y=18;y<120;y++)for(let x=34;x<98;x++)if(abs(x+.5-X)<31&&y+.5>50.6-Math.sqrt(max(0,1-Math.pow(abs(x+.5-X)/31,1.9)))*30)o.push([x,y,Math.hypot(x+.5-X,(y+.5-66)*.8)/40,(x-X+40)%10===0||(y-18)%14===6]);return o})(),C=['#ffffff','#fffbe4','#fff0bc','#ffdd96','#ffc49a'],off=(1-on)*.5-.07*sin(t*2);
  for(const [x,y,d,l] of D){const s=S.c[y*FW+x];if(s&&fbDot(x,y,v)){g.set(x,y,S.c[(y-1)*FW+x]?s:'#c3a4f2');continue}const q=max(0,d+off)*3.6,n=min(3,floor(q));let c=C[n+(fbDot(x,y,q-n)?1:0)];if(l)c=mix(c,'#eda63a',.22);g.set(x,y,on<1?mix(c,'#c9a3e4',(1-on)*.6):c)}}
 // clouds carry the castle
 paste(g,fbStrip('a',96,40,9,['#fff6fb','#fbe0f0','#f1c5e6','#d3a0d8'],1),-((t*2)%96),108);
 paste(g,fbStrip('b',108,36,11,['#ffffff','#ffeef6','#f9d3e7','#e8abd2'],5),-108+((t*3)%108),119);
 paste(g,fbStrip('c',126,26,13,['#ffffff','#fff6fa','#fde4f0','#f3c0db'],9),-((t*4+30)%126),131);
 // the chain and the lock swing a little
 const sw=sin(t*2.1)*(.35+.65*Math.exp(-t*.9)),lk=fbLOCK(),x0=X-23,y0=95,kx=j=>round(sw*(j-6)*.05);for(const s of [-1,1])for(let i=8;i>=0;i--){const u=i/8,x=X+s*(10+u*27)+sw*(1-u),y=106-u*u*3+sin(u*PI)*5;i&1?fbLay(g,fbOval(g,x,y,1.4,2.2),fbY[2],{e:fbY[5]}):(fbLay(g,fbOval(g,x,y,2.9,2.1),fbY[3],{e:fbY[5]}),g.set(x-.5,y-.5,'#fff3c0'))}
 for(let q=0;q<2;q++)for(let j=0;j<56;j++)for(let i=0;i<46;i++){const c=lk.c[j*46+i];if(!c)continue;const x=x0+i+kx(j),y=y0+j;if(q)g.set(x,y,c);else{const o=g.get(x+3,y+3);if(o)g.set(x+3,y+3,mix(o,'#8f6cc0',.12))}}
 // light leaks from the keyhole
 const KX=X+kx(38),KY=y0+37,b=seg(t,.9,2.2),p=.9+.1*sin(t*3),RR=30*b*p;
 if(RR>5)for(let y=round(-RR);y<=RR;y++)for(let x=round(-RR);x<=RR;x++){const r=Math.hypot(x,y);if(r<4||r>RR)continue;const f=(Math.atan2(y,x)*9/PI/2+t*.16+18)%1;if(f<.3){const o=g.get(KX+x,KY+y),v=floor((1-r/RR)*4+1)/4*.6;if(o)g.set(KX+x,KY+y,mix(o,'#fffce0',v))}}
 for(let y=-8;y<9;y++)for(let x=-5;x<6;x++){const i=fbKEY(x,y),e=!i&&(fbKEY(x-1,y)||fbKEY(x+1,y)||fbKEY(x,y-1)||fbKEY(x,y+1));if(i)g.set(KX+x,KY+y,Math.hypot(x,y+2)<2.6?'#ffffff':'#fff6c8');else if(e)g.set(KX+x,KY+y,'#a8661f')}
 for(let i=0;i<12;i++){const u=(t*.22+hxx(i*3))%1,a=hxx(i*5)*6.28,x=KX+cos(a)*(4+u*26),y=KY-u*44*hxx(i*7+2)+sin(a)*6;b>0&&fbStar(g,x,y,sin(u*PI)*b*(i%3?.6:1),i%2?fbY[2]:fbP[3])}
 for(const [x,y,i] of [[28,34,0],[104,32,1],[57,7,2],[98,74,3],[34,68,4]]){const s=fbGlint(t,i,2.3);s>0&&fbStar(g,x,y,s)}
}};
let fbL10=null; // angles and distances for the rays, worked out once
// ---- c11 the empty page. A pencil with a bow draws a heart, and Little berry climbs out to look at it
const fbPAPER=['#fffaf0','#fff4e6','#ffe9d6','#f9d5c6'],
 // the heart, drawn in two strokes from the dip to the point: every pixel of the crayon line in the order it is drawn, and the way of the pencil
 fbSTROKE=(()=>{const side=s=>curve([[0,33],[5,24],[15,17.4],[27,19.6],[33,30],[30,42],[20,54],[9,64],[0,73]].map(([a,b])=>[66+s*a*.92,11+(b-16)*.89]),14),L=[],W=[];
  for(const s of [-1,1]){const V=side(s),M=new Map();let len=0;for(let i=0;i<V.length-1;i++){const [x0,y0]=V[i],[x1,y1]=V[i+1],l=Math.hypot(x1-x0,y1-y0);for(let f=0;f<1;f+=.4/l){const x=lerp(x0,x1,f),y=lerp(y0,y1,f);for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=floor(x)+a,Y=floor(y)+b,r=Math.hypot(X+.5-x,Y+.5-y),k=X+Y*200,o=M.get(k);if(r>2.3)continue;if(!o)M.set(k,[X,Y,r,len+l*f]);else if(r<o[2])o[2]=r}}len+=l}
   L.push([...M.values()].map(([X,Y,r,l])=>{const h=hxx(X*7.1+Y*3.7+s*5);return[X,Y,r<1.45?(h>.88?'#ff8db6':h>.76?'#f576a4':'#ee5f95'):h>.74?null:h>.34?'#f98fb6':'#ffc0d5',l]}).sort((a,b)=>a[3]-b[3]));W.push([V,len])}
  return{L,W}})(),
 fbWay=(s,v)=>{const [V,len]=fbSTROKE.W[s];let d=cl(v)*len;for(let i=0;i<V.length-1;i++){const l=Math.hypot(V[i+1][0]-V[i][0],V[i+1][1]-V[i][1]);if(d<=l||i===V.length-2)return[lerp(V[i][0],V[i+1][0],cl(d/l)),lerp(V[i][1],V[i+1][1],cl(d/l))];d-=l}},
 // the pencil: x, y its point, a the direction of its body, lift how far it is above the paper
 fbPencil=(g,x,y,a,t,lift=0)=>{const A=cos(a),B=sin(a),L=74,at=(u,v)=>[x+A*u-B*v,y+B*u+A*v],up=B*.5-A*.86>0?1:-1,inn=(u,v)=>u>0&&u<L&&abs(v)<(u<13?.5+u*.36:u>L-3?5-(u-L+3)*.5:5.1),X0=min(x,x+A*L)-7,X1=max(x,x+A*L)+7,Y0=min(y,y+B*L)-7,Y1=max(y,y+B*L)+7;
  const m=fbIn(g,X0,Y0,X1,Y1,(X,Y)=>inn((X-x)*A+(Y-y)*B,(Y-y)*A-(X-x)*B));fbShade(g,m,'#c98aa8',5+lift,6+lift,.24);
  fbLay(g,m,(X,Y)=>{const u=(X+.5-x)*A+(Y+.5-y)*B,v=((Y+.5-y)*A-(X+.5-x)*B)*up,z=13+1.4*cos(v*1.9);return u<4.4?(v>0?'#f788b0':'#d9447f'):u<z?(v>1?'#fff0dc':v>-1.6?'#ffdcb8':'#f2bd92'):u<L-15?(v>2.4?fbL[1]:v>.2?((u*.5|0)%7===3&&v<1.6?'#ffffff':fbL[2]):v>-2.4?fbL[3]:fbL[4]):u<L-8?((u|0)%3===0?fbY[4]:v>1?fbY[1]:v>-2?fbY[2]:fbY[3]):v>1.6?fbP[1]:v>-2?fbP[3]:fbP[4]},{e:'#7a4f9e'});
  // the bow
  const [bx,by]=at(L-19,0),w=sin(t*3.2);for(const s of [-1,1])fbBand(g,[[bx,by,1.4],[bx+s*4-3,by+6,2.2],[bx+s*6-5+w*1.4,by+12,2.6],[bx+s*7-6+w*2.4,by+18,1.6]],q=>q>.2?fbP[3]:fbP[4],{e:fbP[6]});
  rowsG(g,round(bx)-10,round(by)-7,['..eeee.......eeee...','.elllpee...eepllle..','elWllpppe.epppllWle.','ellllppppepppplllle.','elllppssepLpessppple','elppppssepppesspppse','.eppppppseeeseppppse','.eeppppse...eepppse.','...eeee.......eeee..'].join('/'),{e:fbP[6],l:fbP[2],W:'#ffffff',p:fbP[4],s:fbP[5],L:fbP[1]})};
 // little drawings that appear on the page when the heart is done: rows of letters, where, when
 fbDOOD=[['..rr.rr../.r..r..r./.r.....r./..r...r../...r.r.../....r....',24,85,3.3,0],['...yy.../...yy.../yyy..yyy/.y....y./..y..y../.y.yy.y./yy....yy',25,113,3.62,0],['..ll.../.l..l../.l..ll./lly.yl./l.yy..l/.ll..l./..l.ll./...l...',9,100,3.5,0],['...g.g..../..ggggg.../.rrgggrr../r..r.r..r./r.r...r.r./.r..r..r../..r...r.../...r.r..../....r.....',21,127,3.9,0],['.mm.mm./m..m..m/.m.m.m./..mmm../...m.../...m.m./..mm.../...m...',9,75,3.75,0],['y...y...y/yy.y.y.yy/y.y...y.y/y.......y/yyyyyyyyy',95,124,3.42,0],['.ll.ll./l..l..l/l.....l/.l...l./..l.l../...l...',95,108,3.7,0]];
SC.c11={len:5,shot:4.55,draw(g,t,k){
 paste(g,layer('fbc11',FW,FH,g=>{for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const e=min(x*.55,(FW-1-x)*1.2,y*1.2,(FH+6-y)*1.2),h=hxx(x*3.3+y*7.9);g.set(x,y,x<2?'#e6b7b4':x<4?fbPAPER[3]:fbDot(x,y,1.1-e/9)?fbPAPER[2]:h>.985?fbPAPER[2]:fbDot(x,y,.8-e/22)?fbPAPER[1]:fbPAPER[0])}
  for(let y=14;y<FH;y+=11)for(let x=6;x<FW-3;x++)if(hxx(x*1.7+y)>.05)g.set(x,y,'#f9d6e2');for(let y=0;y<FH;y++){g.set(17,y,'#ffb7cf');g.set(19,y,'#ffd3e1')}
  // the edges of the pages below and the pink cover
  for(let y=0;y<FH;y++){g.set(FW-4,y,'#f3cdbd');g.set(FW-3,y,'#fff4e6');g.set(FW-2,y,'#f3cdbd');g.set(FW-1,y,fbP[4])}}));
 // the line grows under the pencil
 const S=[[.45,1.45],[1.8,2.75]],v=S.map(([a,b])=>eIO(seg(t,a,b))*.94+seg(t,a,b)*.06),done=seg(t,2.75,3.5),beat=t>2.75?1+.05*sin(seg(t,2.75,3.15)*PI)+.018*sin((t-3.1)*3)*(t>3.1?1:0):1;
 if(done>0){const m=layer('fbc11h',FW,FH,g=>{const V=[...fbSTROKE.W[0][0],...[...fbSTROKE.W[1][0]].reverse()];g.fill(g.poly(g.mask(),V),'#ffe1eb')});for(let y=9;y<66;y++)for(let x=30;x<103;x++)if(m.c[y*FW+x]&&fbDot(x,y,(done*62-Math.hypot(x-66,y-34)*1.1)/10))g.set(x,y,(x+y)%9===0&&x+y*.6<88?'#ffffff':x*.7+y>85?'#ffcfde':'#ffe1eb')}
 fbSTROKE.L.forEach((P,s)=>{const d=v[s]*fbSTROKE.W[s][1];if(d>0)for(const [x,y,c,l] of P){if(l>d)break;if(c)g.set(x,y,c)}});
 for(const [r,x,y,a] of fbDOOD){const v=seg(t,a,a+.35);if(v>0){const R=r.split('/'),n=v*R.length;rowsG(g,x,y-round(2*sin(v*PI)),R.slice(0,Math.ceil(n)).join('/'),{r:'#ffa3c0',y:'#f6c56a',l:'#c5a8f3',m:'#8fd6ae',g:'#8fd6ae'})}}
 // she climbs out from below, looks up, jumps for joy
 const up=seg(t,2.95,3.6),y0=t<3.6?lerp(210,115,eOut(up))+5*abs(sin(up*2.5*PI))*(1-up):115+3*sin(seg(t,3.6,3.76)*PI),hop=seg(t,3.75,4.2),y=y0-15*sin(hop*PI)+(t>4.2?1.5*sin(seg(t,4.2,4.45)*PI):0)+(t>4.4?.7*sin((t-4.4)*4):0),sq=t>4.18&&t<4.5?1-.07*sin(seg(t,4.18,4.5)*PI):t>3.75&&t<4?1+.05*sin(seg(t,3.75,4)*PI):1;
 if(t>2.95){const wind=1.57+.14*sin(t*3),b=fbGirl('sun',3,{ph:t*6,wind,len:1+.15*sin(hop*PI)});if(t>3.7&&t<4.55)fbSmile(b,8.6,wind);fbPut(g,b,66+(t<3.6?2*sin(up*9):0),y,2-sq,sq)}
 for(let i=0;i<14;i++){const u=seg(t,3.8+i%5*.07,4.75+i%4*.1);if(u<=0||u>=1)continue;const a=-PI*(i+.5)/14,d=26+30*eOut(u);i%3===2?fbStar(g,66+cos(a)*d*1.2,y-24+sin(a)*d*.9+u*u*14,1-u):fbHeart(g,66+cos(a)*d*1.2,y-24+sin(a)*d*.9+u*u*14,u<.55?1:0,[fbP[i%2?5:4],0,'#ffffff'])}
 for(let i=0;i<10;i++){const u=seg(t,2.72+i*.02,3.35+i%3*.1);if(u>0&&u<1){const [x,yy]=fbWay(i&1,.08+(i>>1)*.21);fbStar(g,x+(x-66)*.25*u,yy+(yy-38)*.25*u,sin(u*PI),i%3?fbY[2]:fbP[3])}}
 // the lower edge of the book in front of her: the ends of the pages, the pink cover with a golden corner
 paste(g,layer('fbc11e',FW,FH,g=>{const T=['#e2a9a6','#fff8ec','#f3cdbd','#fff8ec',fbP[6],fbP[2],fbP[4],fbP[4],fbP[4]];for(let y=141;y<FH;y++)for(let x=0;x<FW;x++)g.set(x,y,y===143&&hxx(x*.31|0)>.6?'#fff8ec':T[y-141]);for(let x=2;x<FW;x+=8)g.rect(x,148,3,1,fbP[2]);
  // the corner
  fbLay(g,fbIn(g,108,128,131,149,(x,y)=>x-112>(149-y)*1.05+2&&y>141),(x,y)=>x+y<267?fbY[1]:x+y<273?fbY[2]:fbY[3],{e:fbY[5]});fbHeart(g,127.5,146.5,0,[fbP[5],0,'#ffffff'])}));
 // the pencil comes, draws, goes to the second stroke, and rests at her side
 {const go=eIO(seg(t,2.8,3.75)),at=t<.45?[lerp(150,66,eOut(seg(t,0,.45))),lerp(-20,26.1,eOut(seg(t,0,.45)))]:t<1.45?fbWay(0,v[0]):t<1.8?[66+sin(seg(t,1.45,1.8)*PI)*6,lerp(61.7,26.1,eIO(seg(t,1.45,1.8)))]:t<2.75?fbWay(1,v[1]):[lerp(66,107.5,go)+4*sin(go*PI),lerp(61.7,132,go)-10*sin(go*PI)],lift=t<.45?(1-seg(t,.2,.45))*5:t<1.45?0:t<1.8?4*sin(seg(t,1.45,1.8)*PI):t<2.75?0:4*sin(go*PI)+(t>3.8&&t<4.25?3*sin(seg(t,3.8,4.25)*PI):0);
  fbPencil(g,at[0],at[1]-lift*.6,-.86-.56*go+.05*sin(t*9)*(t>.45&&t<2.75?1:0)+.02*sin(t*2.2)*go,t,lift)}
}};
