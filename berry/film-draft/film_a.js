// ---- "Once upon a time", pages c0 to c5: the closed book, the evening sky, the wide land, the running shoes, "You moved.", "And with every drop, she grew."
// colours: a material is a list of tones, 0 outline, 1 line where shapes touch, 2 shade, 3 base, 4 light, 5 highlight. faE remembers which outline belongs to a tone (0: none)
const faE=new Map(),faC=(...C)=>{C.forEach((k,i)=>{if(i)faE.set(k,C[0])});return C},faAn=(o,L)=>{for(const k in L)faE.set(L[k],o[k]===undefined?o._:o[k]);return L};
const faHp=faC('#b0386f','#d2538a','#e8699d','#f985b2','#ffabca','#ffdbe8'),faPk=faC('#c44c84','#e16d9f','#f486b3','#ffa3c7','#ffc6dc','#ffecf4'),faLi=faC('#7a59c2','#9878da','#b194ee','#c8b0fb','#deccff','#f4edff'),
 faGo=faC('#b8742a','#db9934','#f4ba44','#ffd666','#ffe99e','#fffbdf'),faRe=faC('#a61e44','#cd3157','#e33f5e','#f85879','#ff8e9f','#ffcfd3'),faGn=faC('#2e8457','#44a069','#5ebe7d','#85d795','#b4eeb1','#e4fad7'),
 faWh=faC('#d38dac','#e9b5c9','#f7d9e4','#fff4f5','#fffbfa','#fffefe'),faCr=faC('#cc9d80','#e3bf9f','#f4dabe','#ffeeda','#fff7ea','#fffcf6');
// a sheet to paint on: it knows the box it has been painted in and keeps one mask for all brushes, wiped before each use
class faSheet extends G{constructor(w=FW,h=FH){super(w,h);this.b=[w,h,-1,-1];this.M=new Uint8Array(w*h);this.M.b=[w,h,-1,-1]}
 set(x,y,k){x=floor(x);y=floor(y);if(x<0||y<0||x>=this.w||y>=this.h)return;this.c[y*this.w+x]=k;const b=this.b;if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y}
 grown(m){const b=this.b,a=m.b;b[0]=min(b[0],a[0]);b[1]=min(b[1],a[1]);b[2]=max(b[2],a[2]);b[3]=max(b[3],a[3])}
 wipe(){const m=this.M,[a,b,d,e]=m.b;for(let y=b;y<=e;y++)m.fill(0,y*this.w+a,y*this.w+d+1);m.b=[this.w,this.h,-1,-1];return m}}
const faSp={},faL=(w=FW,h=FH)=>(faSp[w+'x'+h]||(faSp[w+'x'+h]=[])).pop()||new faSheet(w,h),faHy=Math.hypot;
// masks: a polygon, a soft blob through points, an ellipse. add: a mask to join
const faWp=q=>q.wipe?q.wipe():q.mask(),faPg=(q,P,m=faWp(q))=>{const n=P.length,w=q.w;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of P){x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}x0=max(0,floor(x0));y0=max(0,floor(y0));x1=min(w-1,Math.ceil(x1));y1=min(q.h-1,Math.ceil(y1));if(x1<x0||y1<y0)return m;q.grow(m,x0,y0,x1,y1);
 for(let y=y0;y<=y1;y++){const Y=y+.5,X=[];for(let i=0,j=n-1;i<n;j=i++){const A=P[i],B=P[j];if(A[1]>Y!==B[1]>Y)X.push((B[0]-A[0])*(Y-A[1])/(B[1]-A[1])+A[0])}X.sort((a,b)=>a-b);for(let k=0;k+1<X.length;k+=2)for(let x=max(x0,Math.ceil(X[k]-.5));x<=x1&&x+.5<X[k+1];x++)m[y*w+x]=1}return m};
const faM=(q,P,add,n=6)=>faPg(q,blob(P,n),add||faWp(q)),faDi=(q,x,y,a,b=a,add)=>q.disc(add||faWp(q),x,y,a,b);
// brushes: a cushion with light from the upper left (a wide light, z wide shade); a tube along [x, y, half width]; a petal or leaf from x, y towards a, L long, H half as wide, bent by b; lines
const faLn=(m,c,n,w)=>(!m[n+1]&&c[n+1])||(!m[n+w]&&c[n+w])||(!m[n-1]&&c[n-1])||(!m[n-w]&&c[n-w]);
const faS=(q,m,C,a=1,z=1,t)=>{q.grown(m);const [x0,y0,x1,y1]=m.b,c=q.c,w=q.w;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*w+i;if(!m[n])continue;const s=z&&(!m[n+1+z*w]||!m[n+z+w]),l=a&&(!m[n-1-a*w]||!m[n-a-w]);c[n]=faLn(m,c,n,w)?C[1]:t?C[t(i,j,l,s)]:s?C[2]:l?C[4]:C[3]}};
const faU=(q,P,C,t)=>{const Q=curve(P,10),n=Q.length-1,m=faWp(q),c=q.c,W1=q.w;for(const [x,y,w] of Q)q.disc(m,x,y,max(.7,w));q.grown(m);const [x0,y0,x1,y1]=m.b;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const k=j*W1+i;if(!m[k])continue;let e=1e9,h=0;for(let z=0;z<=n;z++){const g=((Q[z][0]-i-.5)**2+(Q[z][1]-j-.5)**2)/max(.5,Q[z][2]**2);if(g<e){e=g;h=z}}
 const a=Q[max(0,h-1)],b=Q[min(n,h+1)],d=faHy(b[0]-a[0],b[1]-a[1])||1,X=(a[1]-b[1])/d,Y=(b[0]-a[0])/d,v=((i+.5-Q[h][0])*X+(j+.5-Q[h][1])*Y)/max(.8,Q[h][2]),l=-v*(X+Y)*.71;c[k]=C[faLn(m,c,k,W1)?1:t?t(h/n,v,l):l>.38?4:l<-.42?2:3]}};
const faWd={round:u=>u<.55?.34+.66*sin(u/.55*PI/2):Math.sqrt(max(0,1-((u-.55)/.47)**2)),leaf:u=>sin(PI*Math.pow(u,.8))**.9,blade:u=>(1-u)**.8*(.5+.5*min(1,u*5)),heart:u=>u<.3?.4+.6*sin(u/.3*PI/2):1-((u-.3)/.7)**1.5};
const faP=(q,x,y,a,L,H,C,{f=faWd.round,b=0,t}={})=>{const A=cos(a),B=sin(a),U=[],V=[];for(let i=0;i<=14;i++){const u=i/14,w=H*f(u),s=b*L*u*u,X=x+A*L*u-B*s,Y=y+B*L*u+A*s;U.push([X-B*w,Y+A*w]);V.push([X+B*w,Y-A*w])}const m=faPg(q,U.concat(V.reverse()));q.grown(m);const [x0,y0,x1,y1]=m.b,k=(B-A)*.71,c=q.c,W1=q.w;
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*W1+i;if(!m[n])continue;const X=i+.5-x,Y=j+.5-y,u=(X*A+Y*B)/L,w=Y*A-X*B-b*L*u*u,v=w/max(.8,H*f(cl(u)))*k,e=!m[n-1]||!m[n-W1],s=!m[n+1]||!m[n+W1];c[n]=C[faLn(m,c,n,W1)?1:t?t(u,v,e,s,w):e?5:s||v<-.5?2:v>.3?4:3]}};
const faLf=(q,x,y,a,L,H,C=faGn,b=0)=>faP(q,x,y,a,L,H,C,{f:faWd.leaf,b,t:(u,v,e,s,w)=>abs(w)<.55&&u>.06&&u<.86?5:v>0?4:s?2:3});
const faN=(q,P,k)=>{const Q=curve(P,16);for(const [x,y] of Q)q.set(x,y,k)};
// a sheet merges into the picture with a soft outline around it, darker on the shadow side; x, y moves it. keep: it stays painted
const faPut=(g,q,x=0,y=0,keep)=>{x=round(x);y=round(y);const c=q.c,D=g.c,w=q.w,W1=g.w,[a,b,d,e]=q.b;if(d<0){if(!keep)faSp[w+'x'+q.h].push(q);return}
 for(let j=max(0,b-1,-y);j<=min(q.h-1,e+1,g.h-1-y);j++)for(let i=max(0,a-1,-x);i<=min(w-1,d+1,W1-1-x);i++){const n=j*w+i,k=c[n],z=(j+y)*W1+i+x;if(k){D[z]=k;continue}const p=(i>0&&c[n-1])||(j>0&&c[n-w]),l=(i<w-1&&c[n+1])||(j<q.h-1&&c[n+w]),o=faE.get(p||l);if((p||l)&&o!==0)D[z]=p?o||p:mix(o||l,l,.22)}
 if(!keep){for(let j=b;j<=e;j++)c.fill(null,j*w+a,j*w+d+1);q.b=[w,q.h,-1,-1];(faSp[w+'x'+q.h]||(faSp[w+'x'+q.h]=[])).push(q)}};
// a sprite written in digits (tones of a material) or letters; x, y is its middle, the outline is worked out once. fl turns it around
const faSC=new Map(),faJ=(g,x,y,rows,C,fl=0)=>{let M=faSC.get(C);if(!M)faSC.set(C,M=[new Map(),new Map()]);let s=M[fl?1:0].get(rows);if(!s){const R=rows.split('/'),w=max(...R.map(r=>r.length)),at=(i,j)=>{const r=R[j];return r?C[r[fl?w-1-i:i]]:undefined},O=[],I=[];for(let j=-1;j<=R.length;j++)for(let i=-1;i<=w;i++){const k=at(i,j);if(k){I.push([i,j,k]);continue}const p=at(i-1,j)||at(i,j-1),l=at(i+1,j)||at(i,j+1),o=faE.get(p||l);if((p||l)&&o!==0)O.push([i,j,p?o||p:mix(o||l,l,.22)])}s=O.concat(I);s.w=w/2;s.h=R.length/2;M[fl?1:0].set(rows,s)}
 x=round(x-s.w);y=round(y-s.h);for(const [i,j,k] of s)g.set(x+i,y+j,k)};
// turn, scale and move points
const faT=(x,y,a=0,z=1,zy=z)=>{const A=cos(a),B=sin(a);return L=>L.map(([u,v,w])=>[x+u*z*A-v*zy*B,y+u*z*B+v*zy*A,w===undefined?w:w*z])};
const faHt=blob([[0,.95],[-.6,.42],[-1,-.12],[-.95,-.6],[-.55,-.86],[-.14,-.7],[0,-.42],[.14,-.7],[.55,-.86],[.95,-.6],[1,-.12],[.6,.42]],4);
// ---- paper: a layer cut out of paper has a pale edge on the lit side and throws a soft shadow on what lies behind. ~1 to ~3 in a sheet are marks for shadow: only faPs may paste such a sheet, it darkens what is there
const faSh={'~1':.25,'~2':.15,'~3':.07},faK={k:'#8d4fa6'},faPs=(g,s,x=0,y=0,sk=faK.k)=>{x=round(x);y=round(y);for(let j=max(0,-y);j<s.h&&j+y<g.h;j++)for(let i=max(0,-x),n=j*s.w+i,z=(j+y)*g.w+i+x;i<s.w&&i+x<g.w;i++,n++,z++){const c=s.c[n];if(!c)continue;if(c[0]!=='~'){g.c[z]=c;continue}const o=g.c[z];g.c[z]=!o?c:o[0]==='~'?(o<c?o:c):mix(o,sk,faSh[c])}};
const faPa=(q,m,k,e,d=3,t)=>{const [x0,y0,x1,y1]=m.b,w=q.w,c=q.c;if(d)for(let j=max(0,y0-1);j<=min(q.h-1,y1+d);j++)for(let i=max(0,x0-1);i<=min(w-1,x1+d);i++){const n=j*w+i;if(m[n]||c[n]&&c[n][0]!=='~')if(m[n]||!c[n])continue;const a=(z)=>i-z>=0&&j-z>=0&&m[n-z-z*w],s=a(1)||(i+1<w&&m[n+1])||(j+1<q.h&&m[n+w])||(j>0&&m[n-w])||(i>0&&m[n-1])?1:d>1&&a(2)?2:d>2&&a(3)?3:0;if(!s)continue;const o=c[n];c[n]=o&&o[0]!=='~'?mix(o,faK.k,faSh['~'+s]):'~'+(o?min(s,+o[1]):s)}
 q.grown(m);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*w+i;if(m[n])c[n]=e&&((j>0&&!m[n-w])||(i>0&&!m[n-1]))?e:t?t(i,j,n):k}};
// hills: everything below y=f(x)
const faHl=(q,f)=>{const m=faWp(q);q.grow(m,0,0,q.w-1,q.h-1);for(let x=0;x<q.w;x++)for(let y=max(0,round(f(x)));y<q.h;y++)m[y*q.w+x]=1;return m};
const faB=(x,y)=>B4[(y&3)*4+(x&3)]; // the dots of the soft blends
// a paper cloud: puffs [x, y, r] on a flat bottom yb
const faCl=(q,L,yb,[k,e,s],d=3)=>{const m=faWp(q);for(const [x,y,r] of L)q.disc(m,x,y,r,r*.92);for(let j=max(0,floor(yb));j<q.h;j++)for(let i=0;i<q.w;i++)m[j*q.w+i]=0;m.b[3]=min(m.b[3],floor(yb)-1);const y0=m.b[1],y1=m.b[3];faPa(q,m,k,e,d,(i,j)=>(j-y0)/(y1-y0+1)*1.5-.55>faB(i,j)?s:k)};
const faSky=(key,cols,y1,f)=>layer(key,FW,FH,s=>{sky(s,cols,0,y1);for(let i=y1*FW;i<FW*FH;i++)s.c[i]=cols[cols.length-1];if(f)f(s)});
// little fluff that flies about; stars
const faFl=['.WwW./WwwwW/..g../..b..','..WW.WW../.WwWWWwW./WwwwWwwwW/Ww.www.wW/...pwp.../....g..../....g..../...oob.../...obb.../....b....'],faFc={...faAn({_:'#d79ac6'},{W:'#fffeff',w:'#f8def0',p:'#e2a9cb'}),...faAn({_:0},{g:'#7fae62',b:'#b97a3e',o:'#ffd07a'})};
const faSt=(g,x,y,v,k='#fff4cf')=>{if(v<=0)return;x=round(x);y=round(y);if(v<.35)g.set(x,y,k);else star4(g,x,y,k,v>.8?2:1)};
// ---- c0: the closed book on a picnic cloth. Up to 2.4 s it is a loop that waits for the tap; then the ribbon unties, the cover lifts and the light comes out
const fa0W=39,fa0H=50,fa0Z=9,fa0P=(X,Y,Z)=>{const c=.995,s=-.0998;return[66+X*c-Y*s,79+(X*s+Y*c)*.95-Z*.95]};
const fa0C=faC('#a8336a','#c94a82','#e4659a','#f783b0','#fda3c4','#ffcfe0'),fa0E=faC('#d58aa8','#efb4cb','#fbd6e3','#fff0f4','#fff8f8','#fffdfc'),fa0R=(x,y,w,h,r=4)=>{const P=[];for(const [a,b,c] of [[x+w-r,y-h+r,-PI/2],[x+w-r,y+h-r,0],[x-w+r,y+h-r,PI/2],[x-w+r,y-h+r,PI]])for(let i=0;i<=4;i++)P.push([a+cos(c+i*PI/8)*r,b+sin(c+i*PI/8)*r]);return P};
// the cover, turned up by the angle v around the spine at the left
const fa0V=(q,v)=>{const cv=cos(v),sv=sin(v),K=L=>L.map(([X,Y])=>{const u=X+fa0W;return fa0P(-fa0W+u*cv,Y,fa0Z+u*sv)}),pt=(X,Y,k,w=1,h=1)=>{const [x,y]=K([[X,Y]])[0];q.rect(x,y,w,h,k)},ln=(L,k,d=0)=>{const P=curve(K(L),110);for(const [x,y] of P)q.set(x,y+d,k)};
 if(cv<=0){faS(q,faPg(q,K(fa0R(0,0,fa0W,fa0H))),fa0E,1,2);for(let j=-4;j<5;j++)for(let i=-3;i<4;i++)pt(i*11+(j&1)*5,j*11,'#ffb9d2',2,2);return}
 faS(q,faPg(q,K(fa0R(0,0,fa0W,fa0H))),fa0C,2,2);
 for(let j=-4;j<=4;j++)for(let i=-3;i<=3;i++){const X=i*10+(j&1)*5,Y=j*10.4;if(abs(X)<34&&abs(Y)<45){const [x,y]=K([[X,Y]])[0];if(cv>.7)rowsG(q,x-1,y-1,'k.k/kkk/.k.',{k:'#fb93ba'})}}
 // the joint at the spine, a golden frame pressed into the cloth
 ln([[-32,-49],[-32,49]],'#c94a82');ln([[-31,-49],[-31,49]],'#fb93ba');
 for(const L of [[[-15,-44],[18,-44]],[[-15,44],[18,44]],[[33,-28],[33,28]],[[-26,-34],[-26,34]],[[-15,-44],[-20,-42],[-24,-39],[-26,-34]],[[-15,44],[-20,42],[-24,39],[-26,34]]]){ln(L,'#d2558b',1);ln(L,'#ffd666')}
 // corners of gold
 for(const [a,b] of [[1,-1],[1,1],[-1,-1],[-1,1]]){const c=(X,Y)=>[a*X,b*Y];faS(q,faPg(q,K([c(17,50),...curve([c(17,50),c(19,44.6),c(25,43),c(28,40),c(31,37),c(32.6,31),c(39,28)],4),c(39,46),c(37.8,48.8),c(35,50)])),faGo,1,1);const [x,y]=K([c(32.6,43.6)])[0];if(cv>.6){rowsG(q,x-2,y-2,'.k.k./kkkkk/.kkk./..k..',{k:'#db9934'});q.set(x-1,y-1,'#fffbdf')}for(const [X,Y] of [[23,47.4],[36.6,33]]){const [x1,y1]=K([c(X,Y)])[0];q.set(x1,y1,'#db9934')}}
 // the big heart: a rim of gold, a cushion of satin, a strawberry
 const H=(z,dx=0,dy=0)=>K(faHt.map(([u,w])=>[4+dx+u*z,-10+dy+w*z*.98])),[hx,hy]=K([[4,-12]])[0];q.fill(faPg(q,H(24.4,1,2)),'#e4659a');faS(q,faPg(q,H(23.4)),faGo,1,1);q.fill(faPg(q,H(20.6)),'#db9934');faS(q,faPg(q,H(19.8)),faPk,0,0,faBa(hx,hy,20*max(.2,cv),20,-.8,-.3,.62));
 const B=L=>K(L.map(([X,Y])=>[4+X,-9+Y])),[bx,by]=B([[0,2]])[0];faS(q,faPg(q,B(blob([[-8.6,-4.4],[-4,-7],[0,-6],[4,-7],[8.6,-4.4],[8.8,1],[5.4,7.6],[0,12.4],[-5.4,7.6],[-8.8,1]],5))),faRe,0,0,faBa(bx,by,9*max(.2,cv),10,-.74,-.3,.46));
 if(cv>.35){for(const [X,Y] of [[-5,-1.6],[0,-2],[5,-1.6],[-2.6,2.4],[2.8,2.4],[0,6.4],[-5.6,3],[5.8,3]])pt(X+4,Y-9,'#fff0b2',1,2);for(const [a,l] of [[-2.9,8],[-.24,8],[-2.35,7],[-.8,7],[-1.57,7.4]]){const [x,y]=B([[0,-6]])[0];faLf(q,x,y,a,l*max(.3,cv*.6+.4),2.4)}}};
const fa0B=()=>layer('fa0s',FW,FH,s=>{// the cloth: pale squares, a soft fold, light in the middle; the corners stay quiet
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const u=x*.985+y*.17,v=-x*.17+y*.985+sin(x*.045)*1.6,a=fr(u/22)<.5,b=fr(v/22)<.5,d=faHy((x-66)*.95,(y-78)*.8)/84;let c=a&&b?'#ffc5d9':a||b?'#ffdfe9':'#fff7f5';if(!(a&&b)&&(a||b)&&(x+y)%4===0&&(x-y)%4===0)c='#ffd5e3';if(1-d>faB(x,y)*.7+.12)c=mix(c,'#fffaf4',.34);s.c[y*FW+x]=c}
 // the shadow and the lower board, the pages between
 const q=new faSheet(),sh=(d,k)=>{const m=faPg(q,fa0R(0,0,fa0W,fa0H).map(([X,Y])=>{const p=fa0P(X,Y,0);return[p[0]+d,p[1]+d*.9+1]}));for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)if(m[y*FW+x]&&(k||faB(x,y)<.5))s.c[y*FW+x]=mix(s.c[y*FW+x],'#a2508f',k?.2:.16)};sh(6.4,0);sh(4,1);
 const Q=z=>fa0R(0,0,fa0W,fa0H).map(([X,Y])=>fa0P(X,Y,z));faS(q,faPg(q,Q(0)),fa0C,1,1);for(let z=1;z<2;z+=.5)faS(q,faPg(q,Q(z)),fa0C,0,0);for(let z=2;z<=8;z+=.5){const m=faPg(q,fa0R(.6,-.6,fa0W-.6,fa0H-1.6).map(([X,Y])=>fa0P(X,Y,z)));q.fill(m,floor(z)%2?'#fff3e2':'#f3d6bd')}
 q.fill(faPg(q,fa0R(.2,-.6,fa0W-1,fa0H-1.6).map(([X,Y])=>fa0P(X,Y,8))),'#fffaf0');faPut(s,q,0,0,1)});
// a teacup, a strawberry, a daisy
const fa0T=()=>layer('fa0t',FW,FH,s=>{const q=new faSheet(),x=117,y=51,sh=(X,Y,a,b)=>{const m=q.disc(faWp(q),X,Y,a,b);for(let n=0;n<m.length;n++)if(m[n])s.c[n]='~2'};sh(x+2,y+11,14,5);sh(17,114,8,6);sh(26,126,7,5);sh(121,112,8,6);
 const p=()=>{faPut(s,q,0,0,1);q.c.fill(null);q.b=[FW,FH,-1,-1]};
 faS(q,faDi(q,x,y+8,14,5.2),faWh,1,1);faS(q,faPg(q,faEl(x,y+7.4,9.4,2.8)),faPk,0,0,()=>4);for(let i=0;i<9;i++)q.set(x-12+i*3,y+8+3.6*Math.sqrt(max(0,1-((i*3-12)/13)**2)),'#ffd666');p();
 faU(q,[[x+7,y-4,1.5],[x+12.6,y-4.6,1.5],[x+12,y+2,1.5],[x+6,y+4,1.4]],faPk);faS(q,faPg(q,[...faEl(x,y-5,9.6,3,16,PI,0),...curve([[x+9.6,y-5],[x+8.6,y+2],[x+4.4,y+7.4],[x-4.4,y+7.4],[x-8.6,y+2],[x-9.6,y-5]],5)]),faPk,2,2);q.fill(faPg(q,faT(x-.5,y+1.4,0,3.6)(faHt)),'#fff6f8');faS(q,faPg(q,faEl(x,y-5.4,9.6,3)),faWh,1,0);q.fill(faPg(q,faEl(x,y-5,7.8,2)),'#d98a5c');q.grown(q.M);q.rect(x-5,y-6,5,1,'#f0b184');p();
 for(const [X,Y,a,z] of [[16,109,-.5,1],[25,121,.5,.86]]){const T=faT(X,Y,a,z);faS(q,faPg(q,T(blob([[-6.6,-3.4],[-3,-5.4],[0,-4.6],[3,-5.4],[6.6,-3.4],[6.8,1],[4.2,6],[0,9.6],[-4.2,6],[-6.8,1]],5))),faRe,0,0,faBa(X,Y+1,7.4*z,8*z,-.74,-.3,.42));for(const [u,v] of T([[-3.8,-.8],[0,-1.2],[3.8,-.8],[-2,2.4],[2.2,2.4],[0,5.4]]))q.set(u,v,'#fff0b2');const [cx,cy]=T([[0,-4.8]])[0];for(const [b,l] of [[-3,6],[-.14,6],[-2.4,5.4],[-.75,5.4],[-1.57,6]])faLf(q,cx,cy,b+a,l*z,1.9)}p();
 const X=121,Y=107;faU(q,[[X,Y+2,.9],[X-2,Y+9,.9],[X-7,Y+15,.9]],faGn);faLf(q,X-3,Y+10,-.2,8,2.2);for(let i=0;i<10;i++)faP(q,X,Y,i*tau/10+.2,8.4,2,faWh);faS(q,faDi(q,X,Y,2.7,2.5),faGo,1,1);p()});
const faBt=['.ppp...ppp./pPPPp.pPPPp/pPwPPkPPwPp/.pPPPkPPPp./..ppPkPpp../.pPPpkpPPp./.pPp.k.pPp./..p.....p..','..pp.pp../.pPPpPPp./.pwPkPwp./.pPPkPPp./..pPkPp../.pPpkpPp./..pp.pp../.........','...p.p.../..pPpPp../..pPkPp../..pPkPp../...pkp.../..pPkPp../...p.p.../.........'],faBC2={...faAn({_:'#8a63cf'},{p:'#e6d8ff',P:'#c3a8f8',w:'#fff6fd'}),...faAn({_:0},{k:'#6b4a94'})};
SC.c0={len:4,shot:1.15,draw(g,t){const a=t/2.4*tau,un=eIO(seg(t,2.4,3)),op=eIO(seg(t,2.8,3.85)),L=seg(t,2.95,3.95);
 paste(g,fa0B());const light=seg(t,2.85,3.2);
 if(light>0){const m=g.poly(g.mask(),fa0R(.2,-.6,fa0W-1,fa0H-1.6).map(([X,Y])=>fa0P(X,Y,8)));for(let n=0;n<m.length;n++)if(m[n])g.c[n]=light>faB(n%FW,n/FW|0)?'#fff0d6':'#ffe9c6'}
 // the cover: painted once while it is closed
 if(op<=0)faPut(g,LAY.fa0v||(LAY.fa0v=(()=>{const q=new faSheet();fa0V(q,0);return q})()),0,0,1);
 faPs(g,fa0T());
 // steam that turns into hearts
 for(let i=0;i<4;i++){const u=fr(t/2.4+i/4),x=117+sin(u*5+i*1.7)*2.6,y=44-u*36;if(u<.94)faJ(g,x,y,faHr[u<.24?2:u<.55?1:0],faSk)}
 // light runs once around the gold
 if(op<=0){const u=fr(t/2.4+.02),P=[[-39,-50],[39,-50],[39,50],[-39,50],[-39,-50]],D=u*356,Le=[78,100,78,100];let d=D,k=0;while(k<3&&d>Le[k])d-=Le[k++];const v=d/Le[k],[X,Y]=[lerp(P[k][0],P[k+1][0],v)*.86+3,lerp(P[k][1],P[k+1][1],v)*.89],[x,y]=fa0P(X,Y,fa0Z);for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const e=abs(i+j*.35)+abs(j)*.3,c=e<5&&g.get(x+i,y+j);if(c==='#ffd666'||c==='#f4ba44')g.set(x+i,y+j,e<2.4?'#fffbdf':'#ffe99e');else if(c==='#ffe99e'||c==='#db9934')g.set(x+i,y+j,e<2.4?'#fffbdf':'#ffd666')}star4(g,x,y,'#fffbe6',u%.25<.05||u%.25>.2?1:2);
  const h=fr(t/2.4+.45);if(h<.16){const [x1,y1]=fa0P(-11,-23,fa0Z);star4(g,x1,y1,'#ffffff',h>.04&&h<.12?2:1)}}
 // the ribbon around it, with its bow
 const z=1.62*(1-un*.97),y0=26;if(un<1){const q=faL();for(const k of [-1,1]){const x0=k*un*39,x1=k*39;if(abs(x0)<39){faS(q,faPg(q,[fa0P(x0,y0-4.4,fa0Z),fa0P(x1,y0-4.4,fa0Z),fa0P(x1,y0+4.4,fa0Z),fa0P(x0,y0+4.4,fa0Z)]),faRib,1,1);if(k>0||1){const [a0,b0]=fa0P(x1,y0-4,fa0Z);q.rect(a0-(k>0?1:0),b0,1,9,'#8f6ed8')}}}
  faPut(g,q);if(un<.94){const [x,y]=fa0P(0,y0,fa0Z+un*8);faBw(g,x,y,-.1+un*.5,z,faRib,t*2.618/2.2,2)}}
 if(un>0&&L<.8){for(const k of [-1,1]){const v=un,q=faL(),x=66+k*(8+v*46),y=108+v*16+(k>0?-8:4);faU(q,[0,1,2,3,4,5].map(i=>[x-k*(20*(1-v*.3))+k*i*8*(.4+.6*v),y-14*(1-v)+sin(i*1.4+t*5)*3.4+i*1.2,2.4]),faRib);faPut(g,q)}}
 // hearts and petals fly out of it: first from under the cover, then in front of it
 const fly=()=>{if(L>0)for(let i=0;i<26;i++){const u=(t-3.02-i*.024)/1;if(u<=0)continue;const b=-PI*(.02+fr(i*.618)*.96)+(i%5===4?PI:0),v=eOut(min(1,u))*(26+hxx(i)*62)+max(0,u-1)*4,x=66+cos(b)*v*1.05+sin(t*2+i)*2.4,y=78+sin(b)*v*.98+sin(t*1.7+i*2)*2;i%3===2?faJ(g,x,y,faPt[(i+floor(t*4))%4],i%2?faPk:faLp):faJ(g,x,y,faHr[u<.25?2:i%4===0?0:1],i%2?faRe:faPk)}};
 // the light, then the cover in front of it as it lifts
 if(L>0){const P=faPo(66,76),R=(.1+.9*L**1.7)*152*min(1,L*9);for(let j=0,n=0;j<FH;j++)for(let i=0;i<FW;i++,n++){const d=P.d[n]/R+(faB(i,j)-.5)*.16;if(d>1)continue;const r=fr((P.a[n]+1)*12+t*.3)<.5;g.c[n]=d<.45?(r?'#fffdf3':'#fffaea'):d<.72?(r?'#fffaea':'#fff4d2'):d<.88?(r?'#fff4d2':'#ffebb2'):mix(g.c[n],'#ffe9ac',.7)}}
 const early=op*2.05<1.45;if(early)fly();
 if(op>0){const q=faL();fa0V(q,op*2.05);if(L<.72)faPut(g,q);else{const v=(L-.72)/.2;const h=new G(FW,FH);faPut(h,q);for(let n=0;n<h.c.length;n++)if(h.c[n]&&faB(n%FW,n/FW|0)>v)g.c[n]=mix(h.c[n],'#fffaea',.3+v*.6)}}
 if(!early)fly();
 // a butterfly
 const b=a+.6,x=30+15*sin(b)-seg(t,2.5,3.6)*40,y=20+6*sin(b*2)-seg(t,2.5,3.6)*26;if(x>-8)faJ(g,x,y+sin(a*7)*.8,faBt[[0,1,2,1][floor(fr(t/2.4*9+.7)*4)]],faBC2)}};
const faPt=['44.43/44443/.443./..3..','.443/4443/444./.33.','..4../.443./44443/43.33','344./.4443/.444/.33.'];
// a dandelion clock: x, y is the middle of the ball
const faDc=['.....W.W.W.....','...W.WwWwW.W...','..WwW.wWw.WwW..','.W.wwW.w.Www.W.','.WWw.wwwww.wWW.','W.wWwwwwwwwWw.W','.WwwwwwdwwwwwW.','W.wWwwdddwwWw.W','.WWw.wwdww.wWW.','.W.wwW.w.Www.W.','..WwW.wWw.WwW..','...W.WwWwW.W...','.....W.W.W.....'].join('/'),faDd=['...W.W...','.WwWwWwW.','.wW.w.Ww.','WwwwwwwwW','.w.wdw.w.','WwwwwwwwW','.wW.w.Ww.','.WwWwWwW.','...W.W...'].join('/'),faNl=faC('#7a52b2','#8c63c2','#9a72ce','#a981da','#bf9ce8','#dcc4f5'),faDC={W:'#ffffff',w:'#ecd9fb',d:'#b98fdd'};
// a fir and a round tree out of paper; a tiny house with light in its window
const faFir=(q,x,y,h,k,e)=>{const m=faWp(q);for(let i=0;i<3;i++){const y0=y-h+i*h*.26,w=h*(.2+i*.09);faPg(q,[[x,y0],[x+w,y0+h*.48],[x-w,y0+h*.48]],m)}faPa(q,m,k,e,0)},faTr=(q,x,y,r,k,e,b)=>{q.rect(x-.5,y-r*.5,max(1,r*.3),r*.9,b);const m=faWp(q);for(const [a,c,z] of [[0,-1.2,.8],[-.62,-.66,.72],[.62,-.66,.72],[0,-.5,.7]])q.disc(m,x+a*r,y+c*r,z*r);faPa(q,m,k,e,2)};
const faHu=(q,x,y,w,h,[wall,roof,edge])=>{q.rect(x-w/2,y-h,w,h,wall);faPa(q,faPg(q,[[x-w/2-1.5,y-h],[x,y-h-w*.62],[x+w/2+1.5,y-h]]),roof,edge,0);q.rect(x-.5,y-h*.62,2,2,'#ffe27a');q.set(x-.5,y-h*.62,'#fff7cf')};
// a line of wind that ends in a curl; p from 0 to 1 is how far it has blown
const faWi=(g,x,y,z,p,k,fl=1)=>{const N=110;for(let i=0;i<=N;i++){const s=i/N,v=(p*1.7-s)/.7;if(v<0||v>1)continue;let X,Y;if(s<.56){const a=s/.56;X=a*44;Y=4*sin(a*PI*1.5)}else{const a=(s-.56)/.44*5.6,r=7.6-a*1.02;X=44+sin(a)*r;Y=-4-7.6+cos(a)*r}X=x+X*z;Y=y+Y*z*fl;g.set(X,Y,k);if(v>.25&&v<.8)g.set(X,Y+1,k)}};
// ---- c1: the evening sky. The wind carries a tiny seed past a huge moon
const fa1H=(key,f,k,e,more)=>layer(key,156,150,s=>{const q=new faSheet(156,150);if(more)more(q,0,f);faPa(q,faHl(q,f),k,e,3);if(more)more(q,1,f);s.c=q.c});
SC.c1={len:4.5,shot:3.5,draw(g,t){
 paste(g,faSky('fa1s',['#a08ae4','#ab95e9','#b7a1ed','#c3adf0','#cfb9f2','#dac4f1','#e5ccef','#eed3ea','#f6d8e3','#fcdcda','#ffe1d1','#ffe7ca'],118,s=>{
  const X=88,Y=56,R=37;for(let j=0;j<122;j++)for(let i=24;i<132;i++){const d=faHy(i+.5-X,j+.5-Y),n=j*132+i;if(d>=R){const v=(d-R)/7;if(v<3-faB(i,j)*.9)s.c[n]=mix(s.c[n],'#fff2dc',v<.45?.55:.34-floor(v+faB(i,j)*.9)*.1)}else{const l=faHy(i+.5-X-9,j+.5-Y-8),a=faHy(i+.5-X+11,j+.5-Y+11);s.c[n]=d>R-1.2?'#fffdf2':l>R+3?'#fffbec':a>R+6+faB(i,j)*3?'#ffe5bf':'#fff3d3'}}
  for(const [x,y,a,b] of [[106,42,7,5.4],[73,78,5.6,4],[99,77,3.6,2.8],[68,44,3,2.4],[114,64,4,3.4]]){s.fill(s.disc(s.mask(),x,y,a,b),'#ffe6c0');s.fill(s.disc(s.mask(),x+.9,y+1,a-1.2,b-1.1),'#ffefd0')}
  s.fill(faPg(s,faT(87,30,.2,5)(faHt)),'#ffe6c0');s.fill(faPg(s,faT(88,31,.2,3.8)(faHt)),'#ffefd0')}));
 const p=eIO(t/4.5),w=sin(t*1.5);
 // stars come out
 [[14,16],[34,9],[52,24],[8,38],[26,46],[42,56],[60,8],[122,12],[108,8],[18,66],[128,34],[36,32],[6,80]].forEach(([x,y],i)=>{const v=t-.35-i*.24;if(v>0)faSt(g,x,y,v<.3?v/.3:.5+.45*sin(t*3+i*2.1),i%3?'#fff6dc':'#ffe9f4')});
 faPs(g,layer('fa1c',170,80,s=>{const q=new faSheet(170,80),C=['#ffe6ee','#fffefd','#fbd3e6'];faCl(q,[[14,40,12],[30,32,15],[48,38,12],[62,46,9],[0,46,10]],70,C);faCl(q,[[122,30,8],[136,22,12],[152,28,11],[166,36,9]],66,C);s.c=q.c}),-10+p*-4,52);
 faPs(g,fa1H('fa1a',x=>104+5*sin(x*.045+1)+2*sin(x*.13),'#dcbdf0','#fcf3fe',(q,n,f)=>{if(n){for(const [x,y] of [[20,118],[60,112],[100,116],[128,110]])for(let i=0;i<4;i++)q.rect(x+i*5,y+(i%2)*3,2,1,'#e8cff6');return}
  for(const [x,h] of [[8,12],[14,15],[20,11],[92,12],[98,16],[104,13],[110,10],[148,14]])faFir(q,x,f(x)+2,h,h>13?'#cfabe8':'#d5b4ec','#f9edfd');for(const [x,w,h] of [[40,9,7],[52,11,9],[63,8,6]])faHu(q,x,f(x)+2,w,h,['#f0d9f6','#bd92dc','#fbeffd'])}),-3-p*4,0);
 // the wind, and the fluff it brings along
 for(const [x,y,z,a,fl] of [[-18,86,1,.1,1],[-10,46,.9,1,1],[-14,100,.8,2,-1]])if(t>a)faWi(g,x+t*4,y,z,(t-a)/2.4,'#f7eaff',fl);
 const u=eOut(t/3.5),X=lerp(-34,70,u),Y=lerp(98,62,sin(u*PI/2))-sin(u*PI)*8+w*2.2;
 for(let i=0;i<8;i++){const a=fr(t*.1+i*.127+.05),x=lerp(12,150,a)+sin(t+i*2)*2,y=lerp(112,[8,30,72,18,92,50,84,40][i],sin(a*PI/2)**.8)+sin(t*1.3+i*1.7)*3;faJ(g,x,y,faFl[i%2],faFc)}
 girl(g,'sun',0,X,Y,{ph:t*9,wind:-2.2+w*.12});
 faPs(g,fa1H('fa1b',x=>117+6*sin(x*.042+3.6)+1.5*sin(x*.11+1),'#c6a0e6','#f5e6fc',(q,n,f)=>{if(n){for(let i=0;i<16;i++){const x=6+i*9.7,y=f(x)+5+hxx(i+3)*9;q.rect(x,y,1,1,i%3?'#f3d3ee':'#fff0c4')}return}
  for(const [x,r] of [[70,4.4],[79,5.6],[122,6],[133,7.6],[146,6]])faTr(q,x,f(x)-3,r,r>5.8?'#b98ddd':'#c096e2','#f1dcfa','#9c6fc4')}),-6-p*8,0);
 faPs(g,fa1H('fa1d',x=>131+5*sin(x*.05+5.2)+1.2*sin(x*.17),'#aa80d6','#ecd7f8',(q,n,f)=>{if(!n){for(let i=0;i<34;i++){const x=i*4.7+hxx(i)*3,h=3+hxx(i+9)*5;for(let j=0;j<h;j++)q.set(x+(j>h*.6?(i%2?1:-1):0),f(x)-j,i%3?'#b78fe0':'#9a6fc8')}return}
  for(let i=0;i<13;i++){const x=70+i*6.4+hxx(i+1)*3,y=f(x)+4+hxx(i+4)*7;faJ(q,x,y,'.k./kmk/.k.',{k:i%2?'#f3c4ea':'#e6d0fb',m:'#ffe9a0'})}}),-10-p*14,0);
 // dandelion clocks in front, swaying
 for(const [x,y,h,b,i] of [[30,112,38,0,0],[10,124,26,1,1],[47,128,22,1,2]]){const a=x-p*16,v=sin(t*1.5-i*.7)*1.6+2;for(let j=0;j<h;j++){const e=1-j/h;g.set(a+v*2*e*e,y+j,j%7===3?'#9c74cc':'#8a62bf')}faJ(g,a+v*2+.5,y-2,b?faDd:faDc,faDC);const q=faL();faLf(q,a+1,y+h-3,-1.9-sin(t*1.5-i)*.05,14-i*2,2.6,faNl);faLf(q,a+1,y+h-3,-1.1+sin(t*1.5-i)*.05,11-i,2.2,faNl);faPut(g,q)}}};
// ---- the watering can of c4 and c5. x, y is the middle of its body, a how far it tips, z its size, sq a squash, lv how full it is (0 to 1), t the time, into(q) paints what floats inside, behind the front rim
const faEl=(x,y,a,b,n=26,s=0,e=tau)=>{const P=[];for(let i=0;i<=n;i++){const v=s+(e-s)*i/n;P.push([x+cos(v)*a,y+sin(v)*b])}return P};
const faHe=faC('#d0608f','#f0a5c2','#ffd0de','#fff0ee','#fffaf5','#fffffe'),faWa=faC('#d9709f','#f7a6c6','#ffbfd8','#ffd3e4','#ffe6f0','#fffaff');
const faCan=(g,x,y,{a=0,z=1,sq=1,lv=.5,t=0,bow=1,into}={})=>{const q=faL(),T=faT(x,y,a,z*(2-sq),z*sq),V=T,At=(u,v)=>T([[u,v]])[0].slice(0,2),ca=cos(a),sa=sin(a),In=(i,j)=>{const X=i+.5-x,Y=j+.5-y;return[(X*ca+Y*sa)/z,(Y*ca-X*sa)/z]};
 // handle, spout with its golden rose
 faU(q,V([[-17,-14,2.5],[-28,-20,2.6],[-39,-14,2.7],[-41,-1,2.7],[-34,9,2.6],[-21,12,2.4]]),faHp);
 faS(q,faPg(q,V([[15,-3],[43,-27],[50,-20],[20,16]])),faHp,1,2);faN(q,V([[21,2],[33,-10],[44,-20]]),'#ffabca');
 faU(q,V([[19,-13,1.1],[30,-12.4,1.1],[37,-12,1.1]]),faGo);
 faS(q,faPg(q,V([[42,-28],[50.6,-19.4],[60,-22],[46.4,-36.6]])),faGo,1,1);const R=faT(...At(53,-29.6),a-.72,z);faS(q,faPg(q,R(faEl(0,0,3.2,10.6))),faGo,1,1);for(const [u,v] of [[0,-6],[0,-2],[0,2],[0,6],[1.4,-4],[1.4,0],[1.4,4]]){const [X,Y]=R([[u,v]])[0];q.set(X,Y,'#db9934')}
 // the opening with what is in it, then the body in front
 faS(q,faPg(q,V([...faEl(0,-19.4,21,5.8,30,PI,tau),...faEl(0,-16.4,21,5.8,30,tau,PI)])),faGo,0,0,()=>3);faS(q,faPg(q,V(faEl(0,-17.4,19.6,5))),faHp,0,0,()=>1);if(lv>0)faS(q,faPg(q,V(faEl(0,-15.4+(1-lv)*2,17.6,3.6))),faWa,1,1);
 if(into)into(q);
 const B=V([...faEl(0,-17,20.6,5.4,14,PI,0),[22.6,2],[24.6,17],...faEl(0,17,24.6,5.4,14,0,PI),[-22.6,2]]);
 faS(q,faPg(q,B),faHp,0,0,(i,j,l,s)=>{const [u,v]=In(i,j),k=u/(20.4+(v+17)*.12);return k<-.86?3:k<-.66?4:k<-.56?5:k<-.42?4:k>.8?2:k>.5&&(k-.5)*3>faB(i,j)?2:v>17?2:3});
 for(const [v0,w] of [[14.4,24.2]]){const L=faEl(0,v0,w,5.4,30,.02,PI-.02);faS(q,faPg(q,V([...L,...faEl(0,v0+3.4,w+.4,5.4,30,PI-.02,.02)])),faGo,1,0)}
 faS(q,faPg(q,V([...faEl(0,-19.4,21,5.8,30,0,PI),...faEl(0,-16.4,21,5.8,30,PI,0)])),faGo,1,0);
 // a heart in cream, small dots
 for(const [u,v] of [[-15,2],[14.6,-3],[16.6,6],[-12.6,-6],[10,9.6],[-10,11]]){const [X,Y]=At(u,v);q.rect(X-.5,Y-.5,2,2,'#ffdbe8')}
 faS(q,faPg(q,faT(...At(0,2),a,z*10.6,z*sq*10.4)(faHt)),faHe,1,1);{const L=faT(...At(0,2),a,z*10.6);for(const [u,v] of L([[-.55,-.42],[-.4,-.52],[-.6,-.24]]))q.rect(u,v,1,1,'#fffffe')}
 faPut(g,q);
 if(bow){const [X,Y]=At(-31,-19);faBw(g,X,Y,a*.6-.2,z*.62,faLi,t)}};
// a satin bow, a its turn, z its size; it sways a little
const faBw=(g,x,y,a,z,C,t=0,tail=1)=>{const q=faL(),T=faT(x,y,a,z),w=sin(t*2.2)*1.2;if(tail>1)for(const k of [-1,1])faS(q,faPg(q,T(blob([[k*1,0],[k*6.6,4.6],[k*(12.6+w*k*.3),11],[k*(16+w*k*.4),18.6+w*.4],[k*(12.4+w*k*.4),17.4],[k*(9.4+w*k*.3),20-w*.4],[k*(7.4+w*k*.2),12],[k*3,7]]))),C,1,1);else if(tail)for(const k of [-1,1])faS(q,faPg(q,T(blob([[k*1,1],[k*4.4,6],[k*(8+w*k*.3),15+w*.4],[k*(5+w*k*.3),14.2],[k*(2.6+w*k*.3),17-w*.4],[k*.6,8]]))),C,1,1);
 for(const k of [-1,1]){faS(q,faM(q,T([[k*1,0],[k*7,-6.4],[k*13.4,-7],[k*15.4,-1],[k*13,5.4],[k*6.6,4.4]])),C,1,2);faN(q,T([[k*3,-.6],[k*6.6,-1.6],[k*9.4,-1.2]]),C[1])}
 faS(q,faM(q,T([[-3,-3],[3,-3],[3.4,3],[-3.4,3]])),C,1,1);faPut(g,q)};
// hearts that fly and fall: pink ones and drops of water
const faHr=['.44.33./5544433/5444433/.44333./..433../...3...','.4.3./54433/44433/.433./..3..','4.3/443/.3.'],faAq=faC('#4f8bd0','#7fbbea','#9fd2f5','#b9e3fb','#dbf3ff','#fafeff');
// ---- c2: "It flew over deep woods, a little bakery and a silver lake." One wide land in four layers; the night turns into morning on the way
const faDg=faC('#2f6f63','#3f8a74','#4f9f82','#66b593','#8ccfaa','#cdeed2'),faTk=faC('#7b5164','#966878','#ad7f88','#c59a9c','#dcb9b2','#f2dbd0'),faFa=faC('#96603f','#b47a52','#ca9166','#dfaa7e','#f0c69c','#ffe6c8'),faRf=faC('#b2406f','#d9628f','#ee7ea9','#fb99bd','#ffb9d2','#ffe0eb'),faWl=faC('#bb8a78','#dbb39c','#f0d5bd','#fff0de','#fff8ec','#fffdf9');
// a toadstool, r is half as wide as its cap
const faTo=(q,x,y,r,C=faRe)=>{const h=r*1.15;faS(q,faM(q,[[x-r*.34,y-h],[x+r*.34,y-h],[x+r*.42,y-1],[x+r*.2,y+.6],[x-r*.2,y+.6],[x-r*.46,y-1]]),faCr,1,1);faS(q,faPg(q,[...faEl(x,y-h,r*1.04,r*.92,16,PI,tau),...faEl(x,y-h,r*1.04,r*.3,12,0,PI)]),C,1,r>7?2:1);for(const [u,v,z] of [[-.5,-.34,.17],[.06,-.62,.2],[.5,-.3,.15],[-.12,-.12,.13],[.72,-.02,.1],[-.82,-.02,.1]])q.fill(q.disc(q.wipe(),x+u*r,y-h+v*r,max(.7,z*r)),'#fff8ef')};
const faGr=(q,f,x0,x1,n,C,h0=3)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+hxx(i+x0)*.8)/n,h=h0+hxx(i*3+x1)*h0,b=hxx(i+5)>.5?1:-1;for(let j=0;j<h;j++)q.set(x+(j>h*.55?b:0),f(x)-j,C[i%C.length])}};
const fa2W=394,fa2G=x=>x<246?113+2*sin(x*.05+1):113+2*sin(246*.05+1)+(x-246)**1.55*.09;
const fa2={sky:()=>layer('fa2s',264,150,s=>{const A=['#9f92e0','#b3a6ea','#c8b8ef','#dcc8f0','#ecd3ec'],B=['#c3b6f2','#dac7f3','#efd2ec','#ffd9de','#ffe6d0'],C=['#cfe1fb','#dfe3fb','#f3e0f3','#ffe0e2','#ffeccb'];for(let y=0;y<150;y++)for(let x=0;x<264;x++){const d=faB(x,y),v=min(3.99,max(0,y/112*4)),n=min(4,floor(v+d)),u=x/263*2,q=(round((u%1||(u?1:0))*6+d-.5))/6,m=u<=1?mix(A[n],B[n],min(1,q)):mix(B[n],C[n],min(1,q));s.c[y*264+x]=m}
  }),
 far:()=>layer('fa2f',228,150,s=>{const q=new faSheet(228,150);
   // the sun comes up behind the lake
   for(let j=30;j<112;j++)for(let i=120;i<228;i++){const d=faHy(i-172,j-88);if(d<17)q.set(i,j,d<15.6?'#fff1b8':'#fffbe6');else if(d<38&&(1-(d-17)/21)*.8>faB(i,j))q.set(i,j,'#fff0cc')}
   faPa(q,faHl(q,x=>84+7*sin(x*.05+.6)+3*sin(x*.11)+(x>120?(x-120)*.1:0)),'#c9c6ec','#f2edfd',3,(i,j)=>i<70+faB(i,j)*50?'#c3c3ea':i<130+faB(i,j)*40?'#e3cdee':'#d5dcf4');
   for(const [x,h] of [[6,24],[15,30],[25,22],[34,27],[45,20],[55,23]])faFir(q,x,98,h,'#a9c8d6','#dff0ee');
   faPa(q,faHl(q,x=>99+3*sin(x*.06+2)),'#c5e4d2','#f3fdee',3,(i,j)=>i<60+faB(i,j)*40?'#a4cfc6':'#c5e7cf');for(const [x,r] of [[84,5],[94,6.4],[104,4.6],[196,4],[204,5.4],[214,6]])faTr(q,x,99,r,'#b3dfc2','#f1fcec','#cdb0a4');s.c=q.c}),
 mid:()=>layer('fa2m',306,150,s=>{const q=new faSheet(306,150);
   // paler trunks behind, leaves above
   for(const [x,w] of [[8,7],[31,6],[52,8],[77,6],[98,7]])faPa(q,faPg(q,[[x-w/2,0],[x+w/2,0],[x+w/2+1,96],[x+w/2+4,108],[x-w/2-4,108],[x-w/2-1,96]]),'#a896b8','#d9cbe0',2);
   const m=faWp(q);for(let i=0;i<14;i++)q.disc(m,i*9-4,20+8*sin(i*1.7),11,11);faPg(q,[[0,0],[118,0],[112,16],[0,16]],m);faPa(q,m,'#7fc0ab','#d3f0da',3);
   faPa(q,faHl(q,x=>x<176?106+2.4*sin(x*.05):106+2.4*sin(176*.05)+(x-176)*.02),'#a5deb0','#eefbdf',3,(i,j)=>i<96+faB(i,j)*30?'#86cba0':'#a9e0b3');
   // blossom trees behind the bakery
   for(const [x,r,k] of [[124,11,0],[143,9,1],[186,9,1],[200,11,0],[216,8,1]])faTr(q,x,103,r,k?'#ffc6da':'#ffb4cf','#fff4f8','#c59a9c');
   for(let i=0;i<26;i++)q.set(118+hxx(i)*108,88+hxx(i+40)*16,'#fff7fb');s.c=q.c}),
 main:()=>layer('fa2w',fa2W,150,s=>{const W0=fa2W,q=new faSheet(W0,150),G0=fa2G,put1=()=>{faPut(s,q,0,0,1);q.c.fill(null);q.b=[W0,150,-1,-1]};
  // the ground, darker in the wood; behind it the silver lake
  const lake=new faSheet(W0,150);{const m=faWp(lake);faPg(lake,[[240,106],[W0,106],[W0,150],[240,150]],m);for(let y=106;y<150;y++)for(let x=240;x<W0;x++){const v=(y-106)/44,d=faB(x,y);lake.set(x,y,y<107?'#fffdf6':v+d*.3<.24?'#ffe3e4':v+d*.3<.44?'#ecdff3':v+d*.3<.76?'#d3def5':'#bcd2f0')}}faPs(s,lake);
  const gr=new faSheet(W0,150),gm=faWp(gr);gr.grow(gm,0,0,W0-1,149);for(let x=0;x<W0;x++){const y0=x<246?G0(x):x>366?150-(x-366)**1.2*.55:G0(x);for(let y=max(0,round(y0));y<150;y++)gm[y*W0+x]=1}
  faPa(gr,gm,'#8fd8a0','#ecfcd9',3,(i,j)=>{const w=i+faB(i,j)*34<118,d=(j-114)/36;return w?(d+faB(i,j)*.4>.86?'#4a9f83':'#5fb48e'):d+faB(i,j)*.4>.9?'#74c78b':'#8cd69d'});faPs(s,gr);
  // the wood: big trunks with roots, a heart cut into the bark
  const tr=(x,w,b)=>{faS(q,faPg(q,curve([[x-w/2-1,-4],[x-w/2+b,40],[x-w/2,88],[x-w*.62,104],[x-w*1.05,G0(x)+2]],8).concat([[x+w*1.05,G0(x)+2]],curve([[x+w*1.05,G0(x)+2],[x+w*.6,104],[x+w/2,88],[x+w/2+b,40],[x+w/2+1,-4]],8))),faTk,2,4);for(let k=0;k<5;k++){const X=x-w*.3+k*w*.17,y=44+hxx(k+x)*36;for(let j=0;j<10+hxx(k)*12;j++)q.set(X+b*(1-abs(y+j-40)/60)+sin(j*.3)*.6,y+j,k%2?'#ad7f88':'#dcb9b2')}};
  tr(18,13,1);tr(96,15,-1);put1();tr(133,10,1.4);put1();
  q.fill(faPg(q,faT(17,74,0,4.4)(faHt)),'#966878');q.grown(q.M);q.fill(faPg(q,faT(17.4,74.4,0,3)(faHt)),'#f2dbd0');for(let y=60;y<90;y++)for(let x=8;x<28;x++){const c=q.c[y*W0+x];if(c)s.c[y*W0+x]=c}q.c.fill(null);q.b=[W0,150,-1,-1];
  // the roof of leaves
  const lv=new faSheet(W0,150);{const m=faWp(lv);for(const [x,y,r] of [[-4,28,15],[14,34,13],[34,22,13],[54,28,14],[74,34,13],[94,40,14],[112,30,14],[130,34,13],[142,20,12]])lv.disc(m,x,y,r,r*.92);faPg(lv,[[0,0],[148,0],[146,20],[134,28],[0,30]],m);faPa(lv,m,'#4f9f86','#cdeed2',3,(i,j)=>{const d=faB(i,j);return j<8+d*14?'#3f8a78':j<18+d*14?'#4a9980':'#5aad90'})}
  for(let i=0;i<30;i++){const x=hxx(i)*140,y=6+hxx(i+60)*30;faLf(lv,x,y,.6+hxx(i+7)*2,6,2,faC('#3a816f','#46937c','#52a287','#62b392','#7cc7a2','#a8dfba'))}
  for(const [x,y,h] of [[6,42,16],[44,38,22],[66,44,12],[108,43,18],[126,46,14]]){for(let j=0;j<h;j++)lv.set(x+sin(j*.35)*1.4,y+j,'#4f9f86');for(let j=3;j<h;j+=4)lv.rect(x+sin(j*.35)*1.4+(j%8===3?1:-2),y+j,2,1,'#7cc7a2');rowsG(lv,x-1+sin(h*.35)*1.4,y+h-1,'.k./kyk/.k.',{k:'#ffd3e6',y:'#ffd666'})}faPs(s,lv);
  // undergrowth and toadstools
  faGr(q,G0,0,150,70,['#6cc096','#4f9f82','#8ccfaa'],3);for(const [x,a,z] of [[38,-1.2,12],[44,-2,11],[112,-1.3,11],[118,-1.9,12]])faLf(q,x,G0(x)+2,a,z,2.6,faDg);put1();
  faTo(q,48,121,9);faTo(q,37,123,5.4,faPk);faTo(q,59,124,4.4,faRe);faTo(q,115,122,7,faPk);faTo(q,125,124,4.6);put1();
  for(const [x,y] of [[8,130],[24,136],[66,134],[84,140],[104,133]])faJ(s,x,y,'.k./kyk/.k.',{k:'#e9d6ff',y:'#ffe08a'});
  // ---- the bakery
  const B=196;
  // path to the door, bushes, fence
  for(let y=117;y<150;y++){const u=(y-117)/33,x0=lerp(B-19,B-34,u*u)-1,x1=lerp(B-9,B+2,u*u)+1;for(let x=floor(x0);x<x1;x++)s.set(x,y,x<x0+1?'#fff6e6':(x*3+y*5)%13===0?'#efc9ad':'#ffe2c8')}
  for(let i=0;i<8;i++){const x=147+i*4.4;faS(q,faPg(q,[[x-1.4,104],[x,101.6],[x+1.4,104],[x+1.4,117],[x-1.4,117]]),faWh,1,1)}for(let i=0;i<7;i++){const x=233+i*4.4;faS(q,faPg(q,[[x-1.4,104],[x,101.6],[x+1.4,104],[x+1.4,116],[x-1.4,116]]),faWh,1,1)}q.rect(145,107,20,2,'#fff4f5');q.rect(145,112,20,1,'#f7d9e4');q.rect(231,107,30,2,'#fff4f5');q.rect(231,112,30,1,'#f7d9e4');put1();
  // crooked walls with timber
  faS(q,faPg(q,[[B-29,117],[B-25,76],[B+27,73],[B+31,116]]),faWl,2,3);for(const P of [[[B-26.6,94],[B+29,92],[B+29,94.4],[B-26.6,96.4]],[[B-25,76],[B-22.4,76],[B-26,117],[B-29,117]],[[B+24.6,74],[B+27,73],[B+31,116],[B+28,116]]])faS(q,faPg(q,P),faFa,1,1);
  // shop window full of cakes, under a striped awning
  faS(q,faPg(q,[[B-2,97],[B+25,96],[B+26,113],[B-2,114]]),faFa,1,1);q.fill(faPg(q,[[B,98.6],[B+23.4,98],[B+24,111],[B,112]]),'#ffe7a6');q.grown(q.M);q.rect(B,105,24,1,'#e8b98a');
  for(const [x,y,r,C] of [[B+4,104,'.pp./pppp/.ww.','a'],[B+10,104,'..r../.ppp./ppppp/wwwww','a'],[B+17,104,'.lll./lllll/.www.','a'],[B+22,104,'.mm./mmmm/.ww.','a'],[B+5,111,'.bb.bb./bBbbBbb','a'],[B+13,111,'...r.../..www../.ppppp./.wwwww./ppppppp','a'],[B+20,111,'.bBb./bbbbb','a']]){const R=r.split('/');R.forEach((l,j)=>[...l].forEach((c,i)=>{if(c!=='.')q.set(x-l.length/2+i,y-R.length+1+j,{p:'#ff8fb8',w:'#fffaf4',l:'#c8b0fb',m:'#9fe0b4',r:'#ee4a66',b:'#d99a5c',B:'#f3c388'}[c])}))}
  for(let i=0;i<7;i++){const x=B-3+i*4.4,k=i%2?'#fff6f6':'#ff8fb8',m=faPg(q,[[x+.6,88],[x+5,88],[x+5,95],[x+.4,95]]);q.disc(m,x+2.6,95.4,2.2,2.2);q.fill(m,k);q.grown(m)}q.rect(B-3,87,32,1,'#ffd3e2');for(let i=0;i<7;i++)faE.set(i%2?'#fff6f6':'#ff8fb8','#c9507f');
  // door with a heart
  faS(q,faPg(q,[...faEl(B-15,101,7,8,12,PI,tau),[B-8,117],[B-22,117]]),faFa,1,1);faS(q,faPg(q,[...faEl(B-15,101.4,5.2,6.2,12,PI,tau),[B-9.8,117],[B-20.2,117]]),faRf,1,1);q.fill(faPg(q,faT(B-15,102,0,3)(faHt)),'#ffe7a6');q.rect(B-11.6,109,1.4,1.4,'#ffd666');q.rect(B-23,117,16,2,'#fff0de');
  put1();
  // chimney and roof
  faS(q,faPg(q,[[B+14,52],[B+13,26],[B+22,25],[B+24,56]]),faWl,1,2);for(const [x,y] of [[15,32],[19,36],[15,41],[20,44]])q.rect(B+x,y,3,1,'#f4b8b4');faS(q,faPg(q,[[B+11,23],[B+24,22],[B+24,26],[B+11,27]]),faRf,1,1);
  const R=[[B-36,81],[B-31,72],[B-23,56],[B-14,43],[B-4,33],[B+3,29.6],[B+8,33],[B+16,44],[B+25,57],[B+33,70],[B+38,78]];
  const rm=faPg(q,[...curve(R,6),[B+20,77.6],[B,79],[B-20,81]]);faS(q,rm,faRf,2,3,(i,j,l,z)=>{const J=j+(i-B)*.05,r=floor(J/5),u=fr((i+(r&1)*3.5)/7),v=fr(J/5),e=.42+.58*Math.sqrt(max(0,1-(u*2-1)**2)),dk=i>B+14+faB(i,j)*12;return l?5:v>e?2:v>e-.22?(dk?2:3):u>.18&&u<.5&&v<.5?(dk?3:4):3});
  put1();
  // icing along the eaves
  {const m=faWp(q);for(let i=0;i<=24;i++){const u=i/24,x=lerp(B-36,B+38,u),y=lerp(81,77.6,u);q.disc(m,x,y,2.6,2.4);if(i%3===1)q.disc(m,x,y+2+hxx(i)*2.6,1.8,2.4)}faS(q,m,faWh,1,1)}{const m=faWp(q);for(const [x,y] of [[-22,57],[-14,45],[-5,35],[3,31],[10,35]])q.disc(m,B+x,y,2.4,2);faS(q,m,faWh,1,1)}
  // little window in the roof, its box of flowers
  faS(q,faDi(q,B-1,60,7.6,7.6),faWh,1,1);faS(q,faDi(q,B-1,60,5.4,5.4),faC('#d9964a','#ffe7a7','#ffdf92','#ffecb4','#fff6d2'),1,2);q.rect(B-1,55,1,11,'#fff4f5');q.rect(B-6,60,11,1,'#fff4f5');faS(q,faPg(q,[[B-8,67],[B+7,66.6],[B+6,70.6],[B-7,71]]),faFa,1,1);put1();
  for(let i=0;i<7;i++)rowsG(s,B-8+i*2.2,65+(i&1),'.k./kyk/.k.',{k:['#ff8fb8','#fffafc','#ee4a66'][i%3],y:'#ffd666'});for(let i=0;i<5;i++)s.set(B-7+i*3,68,'#5ebe7d');
  // a round sign with a cupcake, bushes of roses at the walls
  q.rect(B+24,84,14,1,'#9878da');q.rect(B+36,84,1,3,'#9878da');for(let i=0;i<4;i++)q.set(B+28+i,88-i,'#b194ee');faS(q,faDi(q,B+36.5,92,5.6,5.6),faCr,1,1);put1();rowsG(s,B+33,88,'..r..../.ppp.../ppppp../.www.../.www...',{r:'#ee4a66',p:'#ff8fb8',w:'#c99065'});
  for(const [x,y,r] of [[B-32,112,6],[B-26,115,4.4],[B+34,111,6.4],[B+41,114,4.6]])faS(q,faDi(q,x,y,r,r*.86),faGn,2,2);put1();for(const [x,y,n] of [[B-34,109,0],[B-29,113,0],[B-26,115,0],[B+32,108,0],[B+38,112,0],[B+35,114,0],[B+43,113,0]])princessRose(s,x,y,n);
  // meadow flowers down to the shore, lilies on the water
  faGr(q,x=>G0(x)+1,140,160,9,['#a5e3ad','#74c78b','#6abf84'],2.4);faGr(q,x=>G0(x)+1,238,266,14,['#a5e3ad','#74c78b','#6abf84'],2.4);put1();for(let i=0;i<16;i++){const x=150+hxx(i+2)*104,y=124+hxx(i+22)*22;if(abs(x-(B-16))<16||y<G0(x)+5)continue;faJ(s,x,y,'.k./kyk/.k.',{k:['#ff9fc4','#fffafc','#d9c5ff'][i%3],y:'#ffd666'})}
  for(const [x,y,a,f] of [[290,122,7,1],[304,140,9,0],[276,136,6,1],[368,128,7,1],[352,142,9,1],[330,146,7,0]]){faS(q,faPg(q,faEl(x,y,a,a*.34,20,.5,tau+.1).concat([[x,y]])),faGn,1,1);if(f){for(const b of [-2.6,-.55,-2.1,-1.05,-1.57])faP(q,x-1,y-1,b,6,1.9,b<-1.4&&b>-1.7?faPk:faLp,{f:faWd.leaf});q.rect(x-1.5,y-2,2,1,'#ffd666')}}put1();
  // reeds at the edges of the lake
  for(const [x,y,h,b] of [[258,125,24,2],[263,129,30,-1],[268,134,22,2],[384,132,30,-2],[389,130,36,1],[379,138,24,1]]){for(let j=0;j<h;j++)q.set(x+b*(j/h)**2*2,y-j,'#5ebe7d');faS(q,faPg(q,[[x+b*2-1.2,y-h-6],[x+b*2+1.4,y-h-6],[x+b*2+1.4,y-h+1],[x+b*2-1.2,y-h+1]]),faFa,1,1);faLf(q,x,y,-1.57-b*.16,h*.7,1.8)}put1()})};
// a young deer that looks up; x, y is where it stands, u how far the head has turned up
const faDr=faC('#9a5f45','#bb7d5a','#cf9068','#e3aa7c','#f1c79c','#ffe6c9'),faDb=faC('#c79a7e','#e8c4a6','#f3dac0','#fff0dd','#fff8ec','#fffdf7');
const faDeer=(g,x,y,u,t)=>{const q=faL(),b=fr(t*.29)>.95,w=sin(t*2.3);
 for(const [a,c] of [[-6.4,-5.6],[5.4,6.2]])faU(q,[[x+a+1.6,y-13,1.7],[x+c+1.8,y-6,1.2],[x+c+1.6,y-.6,1.1]],faDr,()=>2);
 faS(q,faM(q,[[x-11,y-16],[x-7,y-20.4],[x+2,y-19.6],[x+8,y-21],[x+9.6,y-15],[x+6,y-10.6],[x-4,y-10],[x-10,y-11.6]]),faDr,1,2);
 for(const [a,c] of [[-8,-8.6],[4.4,4.4]]){faU(q,[[x+a,y-13,2.2],[x+c-.4,y-6.4,1.3],[x+c,y-.8,1.2]],faDr);q.rect(x+c-1.2,y-1.4,3,2,'#966878')}
 faP(q,x-10,y-17,-2.5-w*.12,6.4,2.4,faDb,{f:faWd.leaf});
 const hx=x+13+u*.4,hy=y-28-u*1.6;faS(q,faPg(q,blob([[x+4,y-20],[hx-5,hy+1],[hx+1,hy+4],[x+10,y-14]],5)),faDr,1,1);
 faP(q,hx-3.4,hy-2,-2.6-w*.05-u*.1,9,2.7,faDr,{f:faWd.leaf});faP(q,hx-3.8,hy-2.4,-2.6-w*.05-u*.1,6.4,1.4,faPk,{f:faWd.leaf});
 faS(q,faDi(q,hx,hy,5.8,5),faDr,1,1);faP(q,hx+.4,hy-3.4,-1.15+w*.05,8.6,2.6,faDr,{f:faWd.leaf});faP(q,hx+.7,hy-3.6,-1.15+w*.05,6,1.3,faPk,{f:faWd.leaf});
 const mx=hx+5,my=hy+1.2-u*1.6;faS(q,faDi(q,mx,my,3.4,2.6),faDb,1,0);q.rect(mx+1.6,my-2,2,2,'#7b4a5c');
 for(const [a,c] of [[-6,-18.4],[-2.4,-17],[1.6,-18.2],[-7.4,-14.8],[-.8,-13.6],[4,-15.6]])q.rect(x+a,y+c,2,1,'#fff8ec');
 faPut(g,q);if(b){g.rect(hx+.4,hy-.4,2,1,'#4a1a3a')}else{g.rect(hx+.6,hy-2-u*.6,2,3,'#4a1a3a');g.set(hx+1.6,hy-2-u*.6,'#ffffff')}g.rect(hx-1.6,hy+1.4,2,1,'#ff9fae')};
// a swan; x, y where its breast meets the water, k 1 looks right and -1 left, u how far the neck bends to the other one
const faSw=(g,x,y,k,u,t,C)=>{const q=faL(),w=sin(t*1.3+k),S=L=>L.map(([a,b,...r])=>[x+a*k,y+b,...r]);
 faS(q,faM(q,S([[0,-3],[-4,-8.4],[-12,-10],[-19,-8.6],[-27,-13+w*.4],[-26,-5],[-20,1],[-9,2.4],[-1.6,1]])),faWh,2,2);
 for(const [a,b,l,h] of [[-20,-6,8.4,2.6],[-16,-8,11,3.2],[-11,-7.6,14,4]])faP(q,x+(a+8)*k,y+b,k>0?PI+.22+w*.04:-.22-w*.04,l,h,faWh,{f:faWd.leaf});
 faU(q,S([[-4,-3,3],[-8.4+u*1,-9,2.7],[-10+u*1.6,-17,2.2],[-7+u*2.4,-24,2],[-1.6+u*1.6,-25.4+u*1,2]]),faWh);
 const hx=x+(-.6+u*1.4)*k,hy=y-24.4+u*2.4;faS(q,faDi(q,hx,hy,2.9,2.7),faWh,1,1);faS(q,faPg(q,[[hx+2*k,hy-1],[hx+(5.2-u*.8)*k,hy+1.4+u*1.6],[hx+1.6*k,hy+1.8]]),faBk,0,0);faPut(g,q);g.set(hx+.6*k-(k<0?1:0),hy-1,'#4a1a3a');g.set(hx+.6*k-(k<0?1:0),hy,'#4a1a3a');
 faBw(g,x+(-9.6+u*1.6)*k,y-14,k*.3,.3,C,t,1)},faBk=faC('#c95f52','#e98a6e','#f59a7c','#ffb08e','#ffcfb2','#ffe8d8');
// the Seed, small: 11 pixels with her dandelion; two pictures for the wind
const faSm=['..WW.WW....../.WwWWWwW...../WwwwWwwW...../Ww.pwp....../...pop....../.....g......./......g....../.......ee..../......elee.../.....elqqqe../....elffffqe./....efkfkfse./....efbffbse./.....esffse../......eeee...','...WW.WW...../..WwWWWwW..../.WwwwWwwwW.../.Ww.pwp.wW.../....pop....../.....g......./......g....../.......ee..../......elee.../.....elqqqe../....elffffqe./....efkfkfse./....efbffbse./.....esffse../......eeee...'],faSmC={...faAn({_:'#d79ac6'},{W:'#fffeff',w:'#f8def0',p:'#e2a9cb'}),...faAn({_:0},{g:'#7fae62',o:'#c98a4a',e:'#b0702c',l:'#ffe8b0',q:'#ffcb74',s:'#e3a04a',f:'#fff4e4',k:'#4a1a3a',b:'#ffa58f'})};
const faSk=faC('#eba9c6','#f7cfe0','#fbdfea','#fff5f9','#fffafc','#fffeff'),faV2=(q,x,y0,y1)=>{for(let y=y0;y<y1;y++){q.set(x-.5,y,'#5ebe7d');q.set(x+.5,y,'#44a069')}};
fa2.fore=()=>layer('fa2v',540,60,s=>{const q=new faSheet(540,60),p=()=>{faPut(s,q,0,0,1);q.c.fill(null);q.b=[540,60,-1,-1]};
 for(const [x,a,z] of [[-4,-1.1,34],[0,-.7,28],[6,-1.45,30],[128,-1.9,28],[134,-1.4,30],[126,-2.3,22]])for(let i=1;i<9;i++){const u=i/9,X=x+cos(a)*z*u,Y=62+sin(a)*z*u+u*u*7;for(const k of [-1,1])faLf(q,X,Y,a+k*(1.1-u*.3)+u*.3,(1-u*.75)*11,2,faDg)}p();
 faTo(q,26,60,11);faTo(q,42,63,7,faPk);p();
 for(let i=0;i<6;i++){const x=214+i*15+hxx(i)*6,y=34+hxx(i+9)*10,C=[faRf,faLi,faPk][i%3];faLf(q,x-1,62,-2-hxx(i)*.3,22,3.2);faLf(q,x+1,62,-1.1+hxx(i)*.3,20,3);faV2(q,x,y+4,62);for(const k of [-1,1,0])faP(q,x+k*2.4,y+6,-1.57+k*.3,11,k?3.4:3.8,C,{f:faWd.leaf})}p();
 for(const [x,y,a] of [[452,52,16],[494,58,14]])faS(q,faPg(q,faEl(x,y,a,a*.32,24,.45,tau+.05).concat([[x,y]])),faGn,1,2);for(const b of [-2.7,-.45,-2.3,-.85,-1.9,-1.25,-1.57])faP(q,454,51,b,12,3,b<-1.4&&b>-2?faPk:faLp,{f:faWd.leaf});p()});
SC.c2={len:4.5,shot:2.65,draw(g,t){const S=v=>{v=cl(v);return v*v*(3-2*v)},X=118*S((t-.15)/1.85)+118*S((t-2.45)/1.75)+26*t/4.5;
 paste(g,fa2.sky(),-X*.5,0);const st=1-X/110;if(st>0)[[30,12],[60,38],[10,54],[44,24],[84,50],[112,30],[122,52]].forEach(([x,y],i)=>{const v=st*(.6+.4*sin(t*3+i*2));if(v>.2)faSt(g,x-X*.1,y,v)});
 faPs(g,fa2.far(),-X*.35,0);faPs(g,fa2.mid(),-X*.65,0);
 // light between the trees
 if(X<110)for(const [x,a] of [[40,10],[66,13],[108,9]])for(let y=40;y<112;y++){const x0=x-X*.8-(y-40)*.42;for(let i=0;i<a+(y-40)*.1;i++){const e=min(i,a+(y-40)*.1-i),k=(e>1.5||faB(floor(x0+i),y)<.5)&&g.get(x0+i,y);if(k)g.set(x0+i,y,mix(k,'#fffbe0',y>100?.12:.22))}}
 faPs(g,fa2.main(),-X,0);
 if(X<100)faDeer(g,72-X,118,.5+.5*S((t-.1)/.5),t);
 // smoke out of the chimney, made of hearts
 for(let i=0;i<5;i++){const u=fr(t*.36+i*.2),x=214-X+sin(u*5+i)*3*u+u*9,y=20-u*26;if(x>-9&&x<140&&u>.05)faJ(g,x,y,faHr[u<.25?2:u<.5?1:0],faSk)}
 // the lake: the sun lies on the water, ripples run, the swans meet
 if(X>108){for(let i=0;i<34;i++){const y=108+floor(i*1.25),v=(y-106)/44,l=2+hxx(i)*5+v*5,x=342+(hxx(i+30)-.5)*(8+v*26)+sin(t*1.6+i*1.9)*(1.5+v*3)-X;g.rect(x-l/2,y,round(l),1,i%3?'#fff3cf':'#fffdf2')}
  for(let i=0;i<18;i++){const y=110+hxx(i+3)*38,x=262+fr(hxx(i)+t*.02)*126-X,l=3+hxx(i+8)*6;if(fr(t*.4+hxx(i+5))<.7&&y<148&&x+X>268+(y-106)*.7&&x+X<382-(y-118)*.5)g.rect(x,y,l,1,'#f4faff')}
  const m=S((t-2.6)/1.6),d=lerp(30,4,m),bob=sin(t*1.7)*.6,cx=334-X,wy=124;for(const k of [1,-1]){const h=new faSheet();faSw(h,66,60,k,m,t,k>0?faHp:faLi);
   for(let j=0;j<26;j++){const jj=62-j,off=sin(j*.7+t*4)*(.5+j*.07);for(let i=20;i<112;i++){const c=h.c[jj*132+i];if(c&&(j%3||j<3)){const px=cx-k*d+i-66+off,py=wy+3+j;if(px>=0&&px<132&&py<150&&g.get(px,py))g.set(px,py,mix(g.get(px,py),c,j<12?.42:.26))}}}
   g.rect(cx-k*d-(k>0?26:2),wy+2+bob,28,1,'#f4faff');faPs(g,h,cx-k*d-66,wy-60+bob)}
  if(m>.93){const v=(t-4.05)/.5;for(let i=0;i<5;i++)if(v>i*.12)faJ(g,cx-8+i*4+sin(t*2+i)*1.5,wy-32-(i%2)*5-(v-i*.12)*5,faHr[2],i%2?faRe:faPk)}}
 // the little Seed flies ahead
 const P=v=>[86+sin(v*.9)*6-6*S((v-3.4)/1),56+sin(v*2.1)*5-14*S((v-1.2)/.7)+10*S((v-2.7)/.9)];for(let i=1;i<8;i++){const [x,y]=P(t-i*.09);if(fr(i*.37+t*2)>.35)rowsG(g,x-i*4.6,y+1,i<4?'.k./kWk/.k.':'k',{k:i%2?'#fff3cf':'#ffe3f0',W:'#ffffff'})}
 faJ(g,...P(t),faSm[sin(t*5)>0?0:1],faSmC);
 faPs(g,fa2.fore(),-X*1.5,92)}};
// ---- the Seed up close: x, y the middle of her body, about 23 pixels wide. cl: eyes closed, sx, sy squash (she stands on her feet), smile
const faSe=faC('#a9682a','#c98738','#e4a34e','#ffcd78','#ffe2a0','#fff7d8'),faBig=(g,x,y,{cl=0,sx=1,sy=1,k=0}={})=>{x=round(x);const q=faL(),Y=y+11,S=L=>L.map(([a,b])=>[x+a*sx,Y+(b-11)*sy]);
 faS(q,faM(q,S([[-4.6,-17.4],[-2,-13],[4,-9.8],[9.6,-4.6],[11.6,2],[9.6,8],[4,11.2],[-4,11.2],[-9.6,8.2],[-11.6,2],[-10.4,-4],[-7.4,-9],[-6.6,-14]])),faSe,0,0,faBa(x-.6,Y-10.4*sy,11.6*sx,12*sy,-.92,-.5,.5));
 const fx=x+k,fy=Y-8.4*sy;q.fill(faPg(q,faEl(fx+.5,fy,8*sx,6.7*sy)),'#ffe9ce');q.fill(faPg(q,faEl(fx+.5,fy+.2,7*sx,5.7*sy)),'#fff6e8');faPut(g,q);
 const ey=round(fy-2.4),ex=round(fx-3.6),X2=ex+7;for(const e of [ex,X2])if(cl){g.rect(e,ey+1,2,1,'#4a1a3a');g.set(e-1,ey+2,'#4a1a3a');g.set(e+2,ey+2,'#4a1a3a')}else{g.rect(e,ey,2,3,'#4a1a3a');g.set(e+1,ey,'#ffffff')}
 g.rect(ex-2,ey+3,2,1,'#ffa58f');g.rect(X2+2,ey+3,2,1,'#ffa58f');g.set(ex+3,ey+4,'#c0603c');g.set(ex+6,ey+4,'#c0603c');g.rect(ex+4,ey+5,2,1,'#c0603c')};
// her dandelion at the same size: a fan of puffs on fine threads. x, y is where it holds on to her, a where it points, op how wide it is open
const faFan=(g,x,y,a,t,op=1)=>{const q=faL(),w=sin(t*2.2)*.05,A=a+w,L=17,hx=x+cos(A)*L+sin(t*1.7)*.6,hy=y+sin(A)*L,R=18.4,P=[];for(let i=0;i<11;i++){const b=A+(i-5)/5*1.34*op,d=R-(i%2)*1.6;P.push([hx+cos(b)*d,hy+sin(b)*d,i%2?3.7:4.5])}for(let i=0;i<5;i++){const b=A+(i-2)/2*.92*op;P.push([hx+cos(b)*R*.64,hy+sin(b)*R*.64,3.7])}
 for(let i=0;i<=26;i++){const u=i/26,X=lerp(x,hx,u)+sin(u*PI)*sin(t*1.7)*1.2,Y=lerp(y,hy,u);g.set(X,Y,'#8fbf6a');g.set(X+1,Y,'#5f9a58')}
 const m=faWp(q);for(const [X,Y,r] of P)q.disc(m,X,Y,r);faS(q,m,faFw,1,2);for(const [X,Y,r] of P){const s1=(X-hx)*sin(A)-(Y-hy)*cos(A)<-3;q.fill(q.disc(q.wipe(),X+.7,Y+.9,r-1.9),s1?'#ffdbe8':'#fff0f6')}
 for(const [X,Y] of P)for(let u=0;u<.97;u+=.04)q.set(lerp(hx,X,u),lerp(hy,Y,u),u>.6?'#f3b9cf':'#dc95b4');for(const [X,Y] of P){q.set(X,Y,'#fffefd');q.set(X-1,Y-1,'#fffefd')}faPut(g,q);
 g.rect(hx-2,hy-1.5,4,4,'#a9682a');g.rect(hx-1,hy-.5,2,2,'#ffcd78')};
const faFw=faC('#d58fb2','#f0bcd2','#ffe3ed','#fffafc','#fffefd','#fffeff');
// ---- c3: "And of all the places in the world, it landed by your feet."
// soft round light on a shape: cx, cy its middle, rx, ry its size
const faBa=(cx,cy,rx,ry,h=-.86,l=-.42,s=.5)=>(i,j)=>{const v=(i+.5-cx)/rx*.62+(j+.5-cy)/ry*.78,d=faB(i,j)*.22-.11;return v<h?5:v<l-d?4:v>s+d?2:3};
const faMe=faC('#c44a80','#e87aa8','#f692ba','#ffb0cc','#ffcbdd','#ffeaf2'),faFo=faC('#c99ab8','#e6bfd4','#f3dcea','#fff9f8','#fffdfc','#fffffd');
const faLp=faC('#c46a96','#e59cba','#f7c9da','#fff1f3','#fff9f7','#fffefc');
const faShoe=k=>layer('fa3sh'+k,FW,FH,s=>{const Z=x=>77+(x-76.4)*.925,S=L=>L.map(([x,y,...r])=>[k>0?Z(x):132-Z(x),y,...r]),X=x=>k>0?Z(x):132-Z(x),q=new faSheet();
 // the sock comes out of the light: the higher, the paler. Its lace is folded over the shoe
 const o=new faSheet();faS(o,faPg(o,S([[94,0],[112.4,0],[112.6,30],[113,62],[93,62],[93.6,30]])),faWh,2,4);faPut(s,o,0,0,1);
 for(let y=0;y<46;y++)for(let x=0;x<FW;x++){const c=s.c[y*FW+x];if(c){const v=1.12-y/40,a=min(1,max(0,floor(v*6+faB(x,y))/6));s.c[y*FW+x]=a>=1?null:mix(c,'#fff8ee',a)}}
 // the upper and the inside of the collar
 faS(q,faM(q,S([[84,66],[93,58],[113,58],[122,66],[121,78],[85,79]])),faHp,0,0,()=>1);
 faS(q,faM(q,S([[84,64.6],[87.4,64],[92,71],[103,75],[114,71],[118.6,64],[122,64.6],[125.6,79],[130,94],[131.6,108],[125,119],[108,123],[91,120],[81,110],[80,96],[82.6,79]])),faHp,0,0,faBa(X(105),95,32,32,-1.2,-.5,.56));
 // cream panels at the sides, each with a heart
 for(const L of [[[82.4,80],[87.6,78],[92.4,90],[90,101],[85,110],[80.8,104],[80.4,93]],[[124.8,79.6],[120,78],[118,90],[122,101],[128,109],[131,104],[129,92]]])faS(q,faM(q,S(L)),faLp,1,2);
 // toe box of soft mesh with a seam, and the rubber cap in front
 faS(q,faM(q,S([[90,100],[98,94.6],[108,93],[117,94.6],[124.6,100],[128.6,108],[125,117],[108,121],[92,118],[86.4,109]])),faMe,0,0,(a,b)=>{const t=faBa(X(107),106,22,15,-.84,-.34,.62)(a,b);return t===3&&(a+(b>>1)*2)%4===0&&b%2===0?2:t});
 {const L=curve(S([[89,103],[98,97.6],[108,96],[117,97.6],[125.4,103]]),12);L.forEach(([x,y],n)=>{if(n%3)q.set(x,y,'#ffeaf2')})}
 faS(q,faM(q,S([[84.6,109],[90,114],[98,117.6],[108,118.8],[118,117.4],[126,113],[131,107],[131,114],[124,121],[108,125],[91,122],[83,115]])),faLp,1,2);
 // tongue, laces, golden eyelets
 faS(q,faPg(q,S([[95,60],[97,56.6],[109,56.6],[112,60],[115.6,92],[107,96],[98.6,93.4]])),faHp,1,3,(a,b,l,z)=>l?4:z?2:3);
 for(const x0 of [94.4,115])faS(q,faM(q,S([[x0-2.6,72],[x0+2.2,72],[x0+4.6,94],[x0,95]])),faMe,1,1);
 for(let i=0;i<5;i++){const y=66.6+i*6.4,a=94.2+i*.9,b=115.4+i*.8;faU(q,S([[a,y,1.5],[(a+b)/2,y+2,1.7],[b,y,1.5]]),faWh)}
 for(let i=0;i<5;i++)for(const x of [93.6+i*.9,116+i*.8]){const y=66+i*6.4;q.rect(X(x)-1,y,2,2,'#ffd666');q.set(X(x)-1,y,'#fffbdf')}
 for(const x of [84.4,127.6]){q.fill(faPg(q,faT(X(x),95.4,0,2.9)(faHt)),'#ff7fae');q.set(X(x)-1.4,94,'#ffc6dc')}
 // the thick foam sole: a wave, grooves, a lilac tread
 const top=[[78.6,102],[82,112],[91,120],[108,123.4],[125,119.6],[132.6,108]],bot=[[134.4,114],[134.4,122],[127,130],[108,134],[90,131],[78.6,122.6],[76,110]];
 faS(q,faM(q,S([...top,...bot])),faFo,1,2);{const L=curve(S([[79,108],[85,118.4],[94,124.6],[108,127.2],[123,124],[132.4,114]]),14);L.forEach(([x,y],n)=>{const d=sin(n*.42)*1.6;q.set(x,y+d,'#ff8fb8');q.set(x,y+1+d,'#ffb6cf')})}
 {const L=curve(S([[79,121.6],[90,130],[108,133],[127,129],[134,120.6]]),18);L.forEach(([x,y],n)=>{const g=n%8<2;q.set(x,y+1,g?'#7a59c2':'#b194ee');q.set(x,y,g?'#9878da':'#c8b0fb');q.set(x,y-1,g?'#c8b0fb':'#deccff')})}
 // lace over the edge of the shoe
 for(const [y,w,n,h] of [[44,13,6,10],[53,17.6,7,13]]){const m=faWp(q);faPg(q,S([[103-w+3,y],[103+w-3,y],[103+w,y+h-3],[103-w,y+h-3]]),m);for(let i=0;i<n;i++)q.disc(m,X(103-w+(i+.5)*w*2/n),y+h-3.4+abs((i+.5)/n-.5)*-3,w/n+.3,4);faS(q,m,faWh,1,1,(a,b,l,z)=>{const u=fr((a+.5-X(103)+w)/(w*1.85/n));return z?2:u<.14?2:l||u>.4&&u<.62?5:3});for(let i=0;i<n;i++)q.rect(X(103-w+(i+.5)*w*2/n)-.5,y+h-3+abs((i+.5)/n-.5)*-3,1,1,'#ff9fc0');const a=X(103-w+4),b=X(103+w-4);q.rect(min(a,b),y,abs(a-b),2,'#ffb3cd');q.rect(min(a,b),y,abs(a-b),1,'#ffd3e2')}
 faPut(s,q,0,0,1)});
const faRib=faC('#6f4fc0','#8f6ed8','#ab8bef','#c4a9ff','#ddcaff','#f7f2ff');
// a strawberry plant: leaves in threes, berries that hang, white flowers
const faBerry=(g,x,y,z=1)=>faJ(g,x,y,z>1?'..gG.Gg../.gGgGgGg./4rgrGrgrr/44rrrrrrr/4yrryrryr/rrrrrrrrs/ryrrryrss/.rrrrrrs./.rryrrys./..rrrss../...rss...':'.g.g.g./.gGgGg./4rrgrrr/4yrryrs/rrrrrrs/ryrrys./.rrrss./..ys...',faBC);
const faBC={...faAn({_:'#a61e44',g:'#2e8457',G:'#2e8457'},{r:'#f5506f',4:'#ff94a4',s:'#d93558',g:'#58bb76',G:'#93dd9b'}),y:'#ffeeb0'};
const faTri=(q,x,y,a,z,C=faGn)=>{for(const k of [-1.05,1.05,0])faP(q,x,y,a+k,z*(k?.86:1),z*.4,C,{f:u=>sin(PI*Math.pow(u,.7))**.7*(.9+.1*(floor(u*z*.7)%2)),t:(u,v,e,s,w)=>abs(w)<.55&&u<.84?4:s||v<-.4?2:e?4:3})};
SC.c3={len:4,shot:2.75,draw(g,t){const w=sin(t*1.4),land=2.15,GY=127;
 paste(g,layer('fa3s',FW,FH,s=>{sky(s,['#fffaf0','#fff6ea','#ffefe6','#ffe6e6','#ffdfe6','#ffe2dc','#ffead2','#fff3d4'],0,96);for(let i=96*FW;i<FW*FH;i++)s.c[i]='#fff3d4';
  const h=(f,k,e,C,m)=>{const q=new faSheet();if(m)m(q,f);faPa(q,faHl(q,f),k,e,3);faPs(s,q)};
  h(x=>84+4*sin(x*.05+1),'#dcf3d8','#fdfff4',0,(q,f)=>{for(const [x,r] of [[52,5],[60,7],[70,6],[80,4.6]])faTr(q,x,f(x)-1,r,'#cdebd0','#f8fff2','#d9bfa8')});
  h(x=>94+3*sin(x*.06+3),'#bfe9c0','#f4fee6');h(x=>104+2.4*sin(x*.07+5),'#9fdda8','#e9fbd8');
  const q=new faSheet();for(const [x,y,z] of [[54,103,7],[66,100,8],[79,104,7]])faTri(q,x,y,-1.57,z,faC('#5cb27c','#74c78f','#86d29b','#a3e0ae','#c4f0c2','#e4fbda'));for(const [x,y] of [[59,106],[73,107]])faJ(q,x,y,'.g.g./rrgrr/ryrrs/.rrs./..s..',{...faAn({_:'#cf5a78',g:'#5cb27c'},{r:'#ff8fa0',s:'#ee7088',g:'#98dba6'}),y:'#fff0c4'});for(const [x,y] of [[50,107],[82,108],[66,108]])rowsG(q,x-1,y-1,'.W./WyW/.W.',{W:'#ffffff',y:'#ffd666'});faPut(s,q,0,0,1);
  const p=new faSheet();faPa(p,faHl(p,x=>114+2*sin(x*.08)),'#82d194','#dcf8cc',3);for(let i=0;i<40;i++){const x=i*3.4+hxx(i)*2,h=3+hxx(i+7)*5,y=115+2*sin(x*.08);for(let j=0;j<h;j++)p.set(x+(j>h*.55?(i%2?1:-1):0),y-j,i%3?'#8fd99f':'#69c283')}faPs(s,p)}));
 // light that floats in the air
 for(let i=0;i<9;i++){const u=fr(t*.07+i*.113),x=[60,20,104,72,40,92,56,118,78][i]+sin(t*.8+i*2)*4;rowsG(g,x,lerp(104,4,u),i%3?'.WW./WWWW/WWWW/.WW.':'.w./www/.w.',{W:'#fffdf2',w:'#fff0f5'})}
 // rings of light run out over the grass, under the shoes
 for(const D of [0,.24,.5]){const v=(t-land-D)/1.2;if(v>0&&v<1){const r=8+eOut(v)*56;for(let a=0;a<tau;a+=.02){const x=floor(66+cos(a)*r),y=floor(GY+3+sin(a)*r*.27);if(x<0||x>=FW||y<0||y>=FH||faB(x,y)<v*1.3-.35)continue;g.c[y*FW+x]=D?'#ffe59a':'#fffbe2';if(!D&&sin(a)>0&&y+1<FH)g.c[(y+1)*FW+x]='#fff0b8'}}}
 for(const k of [-1,1])faPs(g,faShoe(k));for(const k of [-1,1])faBw(g,66+k*35.6,68,k*(.05+w*.02),1.04,faRib,t+k,2);
 // the Seed sinks between the shoes in a light of her own; when she lands the fluff lets go
 const u=cl(t/land),e=u<1?1-(1-u)**1.7:1,X=66+sin(t*1.9)*6*(1-u*u),Y=lerp(-26,GY+5,e),L=t-land,hop=L>0?sin(PI*cl(L/.34))*5*(L<.34?1:0):0,q1=L>0?.3*Math.exp(-L*5)*cos(L*17):0;
 const by=Y-11,R=27+sin(t*2.6)*1.6+(L>0?14*Math.exp(-L*2.2):0);for(let j=max(0,floor(by-R));j<min(FH,by+R);j++)for(let i=max(0,floor(X-R));i<min(FW,X+R);i++){const d=faHy(i+.5-X,j+.5-by)/R,v=(1-d)*1.7;if(v>faB(i,j)){const n=j*FW+i;g.c[n]=mix(g.c[n],'#fff4bd',d<.42?.7:d<.7?.5:.3)}}
 if(L<.3)faFan(g,X-1,Y-26-(L>0?L*9:0),-1.57+sin(t*1.9+1)*.14*(1-u*.5),t);else{const v=L-.3;faFan(g,X-1+v*6+sin(v*2)*4,Y-29-v*28-v*v*14,-1.57+.45*min(1,v*.7)+sin(t*2)*.1,t,1-min(.12,v*.1))}
 faBig(g,X,Y-11-hop,{cl:L>.2&&L<1.2,sx:1+q1*.5,sy:1-q1});
 if(L>0)for(let i=0;i<9;i++){const a=-PI*(.04+i*.115),v=L/.9;if(v<1)faSt(g,66+cos(a)*(14+eOut(v)*34),GY-6+sin(a)*(8+eOut(v)*34),v<.7?1:.3,['#fffbe0','#ffd3e4','#e2d3ff'][i%3])}
 for(let i=0;i<6;i++){const v=fr(t*.55+i*.167);faSt(g,X+[-18,17,-12,22,-24,10][i]+sin(t+i)*2,by+12-v*34,v<.15||v>.8?.3:.6,i%2?'#fffbe0':'#ffe0ec')}
 // grass and berries in front
 faPs(g,layer('fa3f',FW,FH,s=>{const q=new faSheet(),f=x=>139+2*sin(x*.07+1)-3*Math.abs(x-66)/66;faPa(q,faHl(q,f),'#5fbe7d','#d6f6c6',3);for(let i=0;i<46;i++){const x=i*2.9+hxx(i)*2,h=3+hxx(i+3)*6+Math.abs(x-66)*.05;for(let j=0;j<h;j++)q.set(x+(j>h*.5?(i%2?1:-1):0)+(j>h*.8?(i%2?1:-1):0),f(x)-j+1,i%3?'#74cb8b':'#48a86b')}faPs(s,q);
  const p=new faSheet();for(const [x,y,a,z] of [[8,146,-1.5,13],[24,150,-1.7,11],[124,147,-1.6,13],[107,151,-1.4,11]])faTri(p,x,y,a,z);faPut(s,p,0,0,1);for(const [x,y,z] of [[16,142,2],[4,150,1],[116,143,2],[129,151,1]])faBerry(s,x,y,z);for(const [x,y] of [[33,142],[98,143],[48,147],[84,147]])faJ(s,x,y,'.4.4./44544/.5g5./44544/.4.4.',{...faWh,g:'#ffc13f'})}))}};
// ---- c4: "You moved." Three paper windows, and what every workout gives
// a small running shoe from the side, flat and with the heel up
const faSs='...fBBBBf........./..fBbBBbBf......../...cddddcVV......./..LPPPPPVvVV....../.LPPPPPPPVVl....../.PPPPPPPPPPLl...../PPPPhPhPPPPPLLl.../PPPhhhhhPPPPPPPLL./pPPPhhhPPPPPPPPPPL/ppPPPhPPPPPPPPPPPP/WWWWWWWWWWWWWWWWWW/WWsWWWsWWWsWWWsWWW/.ssssssssssssssss.',faSu='....fBBf......./...fBbBBf....../...ddddcVV...../.WLPPPPVvV...../.WPPPPPPVVl..../.sWPPPPPPPLl.../..WWPPhPhPPLl../..sWPPhhhPPPL../...WWPPhPPPPPL./....sWWPPPPPPP./.....sWWPPPPPP./.......sWWPPPp./.........sWWWW./...........ssW.',
 faSM={...faAn({_:'#b0386f'},{P:'#ff8ab7',p:'#e96d9f',L:'#ffbad2',d:'#c94f85',c:'#d9608f'}),...faAn({_:'#c98fb4'},{W:'#fffcfc',s:'#eed6e8',B:'#fffbfd',b:'#f3dde9',f:'#fff9fc'}),...faAn({_:'#7a59c2'},{V:'#cbb4fc',v:'#f1e9ff'}),h:'#fff4f8',l:'#fffafd'};
const faW1=(g,t)=>{const v=t*50;sky(g,['#d6ecff','#e9e6fb','#ffe3ec','#fff0da'],8,34);for(let i=0;i<32*8;i++)g.c[i]='#d6ecff';
 for(let i=-1;i<4;i++){const x=i*15-fr(v*.12/15)*15;g.fill(g.disc(g.mask(),x,35,9,8),'#cfeccd');g.fill(g.disc(g.mask(),x+7,36,8,6),'#b8e4bd')}
 g.rect(0,33,32,3,'#ffd9bd');for(let y=35;y<44;y++)for(let x=0;x<32;x++){const n=(x+y*3+floor(v))%23;g.set(x,y,y<36?'#fffdfd':n<5&&y%4===1?'#e6f7ff':n===9&&y%4===3?'#8ccaf0':'#aeddf8')}
 for(const k of [1,0]){const f=fr(t/.62+k*.5+.475),st=f<.44,u=st?f/.44:(f-.44)/.56,x=st?lerp(22,8,u):lerp(8,22,eIO(u)),y=32-k-(st?0:sin(u*PI)*6),up=!st&&u<.6;
  g.fill(faPg(g,[[x-4.6,y-4],[x-.4,y-4],[x*.7+4.6,8],[x*.7+.4,8]]),k?'#f3dde9':'#fffbfd');faJ(g,x+(up?0:2),y+(up?-1:0),up?faSu:faSs,faSM);
  const s=f*.62;if(s<.3)for(let i=0;i<7;i++){const a=-PI*(.1+i*.133),d=4+s*34;g.rect(x+2+cos(a)*d,38+sin(a)*d*.8+s*s*90,i%2?2:1,2,i%2?'#ffffff':'#7fc3ee')}if(st)for(let i=0;i<20;i++)g.set(x-7+i,39,'#fffdfd')}
 // blossom at the top: nobody is seen above the ankle
 for(const [r,o,k] of [[7.6,3,'#f08fb8'],[7,1.6,'#ffabcb'],[5.6,-.6,'#ffcfe0']])for(let i=-1;i<5;i++){const x=i*9.4-fr(v*.5/18.8)*18.8+(i<0?0:0)+9.4*0;for(const q of [0,1])g.fill(g.disc(g.mask(),x+q*37.6,7.4+(i&1)*2+o,r,r*.86),k)}g.rect(0,0,32,5,'#ffcfe0');for(let i=0;i<8;i++){const x=i*9.4-fr(v*.5/18.8)*18.8;rowsG(g,x-4,4+(i%2)*5,'.W.W./WWkWW/.kgk./.WkW./W...W',{W:'#fffafc',k:'#ff86b0',g:'#ffce5a'})}
 for(let i=0;i<3;i++){const u=fr(t*.5+i*.37);rowsG(g,34-u*44+i*6,16+u*18,'pp./.p',{p:'#ff9fc2'})}};
const faW2=(g,t)=>{const u=eIO(.5-.5*cos(t*3)),y=29-13*u,vy=sin(t*3);for(let j=0;j<44;j++)for(let i=0;i<32;i++){const a=fr(Math.atan2(j-22,i-16)/tau*10+t*.12),d=faHy(i-15.5,j-21.5);g.set(i,j,d<12?'#fffae4':d<14?'#fff1cf':a<.5?'#ffe7c2':'#ffd9ae')}
 g.fill(g.disc(g.mask(),16,45,17,6),'#ffa9c6');g.fill(g.disc(g.mask(),16,46,17,6),'#ffc2d8');g.fill(g.disc(g.mask(),16,39.4,8*(1-u*.4),1.4),'#f092b6');
 const q=faL(40,50),T=faT(16,y,-.16+vy*.05);faS(q,faPg(q,T([[-9,-1.7],[9,-1.7],[9,1.7],[-9,1.7]])),faWh,1,1);for(const k of [-1,1]){faS(q,faPg(q,T([[k*11,-4.6],[k*14.6,-4],[k*14.6,4],[k*11,4.6]])),faLi,1,1);faS(q,faPg(q,T(blob([[k*6.6,-7],[k*10.8,-7],[k*11.8,-5],[k*11.8,5],[k*10.8,7],[k*6.6,7],[k*5.8,5],[k*5.8,-5]],3))),faLi,1,2);const L=T([[k*7.8,-4.6],[k*7.8,-2.6],[k*7.8,-.6]]);for(const [a,b] of L)q.set(a,b,'#f4edff')}faPut(g,q);
 faBw(g,16,y,-.1,.33,faHp,t,1);
 if(abs(vy)>.35)for(const k of [-1,1])for(let i=0;i<4;i++)g.set(16+k*(8+(i>1?2:0)),y+(vy>0?11:-12)+(i&1)*2*(vy>0?1:-1),'#fffdf4');
 if(u>.86)for(const [x,Y,n] of [[5,8,1],[27,7,1],[16,4,1]])star4(g,x,Y,'#ffffff',n)};
const faW3=(g,t)=>{const w=sin(t*1.6);g.rect(0,0,32,31,'#f0e5ff');for(let y=0;y<31;y++)for(let x=0;x<32;x++)if((x+(y>>2&1)*3)%6===0&&y%4===1)g.set(x,y,'#e2d3fb');
 // morning in the window
 const S=min(1,t/3.4);const m=g.disc(g.mask(),12.5,12,9.4,9.4);faPg(g,[[3.1,12],[21.9,12],[21.9,25],[3.1,25]],m);g.lay(m,'#fffdfb','#ffe7d2',1.4);const sy=20-S*7;for(let y=3;y<24;y++)for(let x=4;x<22;x++){if(!m[y*g.w+x]||g.get(x,y)==='#fffdfb')continue;const d=faHy(x+.5-12.5,y+.5-sy);g.set(x,y,d<4?'#ffd566':d<5.2?'#fff0b0':d<8.6&&(floor(Math.atan2(y-sy,x-12)/tau*14+t*1.2)&1)?'#fff3d6':y>19?'#c7ecc8':'#ffdfe0')}
 g.rect(12,3,1,21,'#fffdfb');g.rect(4,13,17,1,'#fffdfb');g.rect(1,25,23,2,'#fff6fa');g.rect(1,27,23,1,'#dcb9d9');
 // floor, light and the mat
 g.rect(0,31,32,13,'#ffdcc6');g.rect(0,31,32,1,'#f6c3ab');for(let y=34;y<44;y+=4)g.rect(0,y,32,1,'#fbd0b8');const o=eIO(seg(t,1.9,2.9)),L=lerp(5,24,o),q=faL(40,50);faS(q,faPg(q,[[7,34],[7+L*.9,34],[3+L,42],[1,42]]),faPk,0,0,(i,j)=>((i-j+40)%6===0?4:3));faS(q,faPg(q,blob([[5+L*.93,34],[8+L*.95,33.4],[8+L,38],[6+L,43],[2+L,42.6],[3+L*.96,38]],3)),faHp,1,1);faPut(g,q);
 for(let y=35;y<42;y++)for(let x=9;x<19;x++)if(x+y>46&&x+y<55&&g.get(x,y))g.set(x,y,mix(g.get(x,y),'#fff6d0',.45));
 // the plant breathes
 const p=faL(40,50);for(const [a,l] of [[-2.5,9],[-.7,8],[-2,12],[-1.1,11],[-1.55,13]])faLf(p,26,25,a+w*.05,l*(1+w*.03),2.3);faS(p,faPg(p,[[22.4,24.6],[29.6,24.6],[28.6,31.6],[23.4,31.6]]),faHp,1,1);p.rect(22,24,8,1,'#ffdbe8');faPut(g,p)};
const faW=[[25,40,faW1],[66,34,faW2],[107,40,faW3]];
// a paper frame with scallops around a picture of 32 by 44
const faFr=()=>layer('fa4f',48,60,s=>{const q=new faSheet(48,60),m=q.mask();for(let i=0;i<7;i++){const x=9+i*5;q.disc(m,x,6.6,3,3);q.disc(m,x,53.4,3,3)}for(let i=0;i<9;i++){const y=9.8+i*5.05;q.disc(m,6.6,y,3,3);q.disc(m,41.4,y,3,3)}q.poly(m,[[6,6],[42,6],[42,54],[6,54]]);faPa(q,m,'#fff8f6','#ffffff',3);for(let i=0;i<7;i++){q.set(9+i*5,5,'#ff9fc0');q.set(9+i*5,54,'#ff9fc0')}for(let i=0;i<9;i++){q.set(5,9.8+i*5.05,'#ff9fc0');q.set(42,9.8+i*5.05,'#ff9fc0')}q.rect(7,7,34,46,'#ee9dbd');s.c=q.c});
const faZ=(g,s,x,y,sx,sy)=>{const w=s.w,h=s.h;for(let j=max(0,floor(y-h/2*sy));j<min(g.h,y+h/2*sy);j++)for(let i=max(0,floor(x-w/2*sx));i<min(g.w,x+w/2*sx);i++){const u=floor((i+.5-x)/sx+w/2),v=floor((j+.5-y)/sy+h/2);if(u<0||v<0||u>=w||v>=h)continue;const c=s.c[v*w+u];if(c){const n=j*g.w+i;g.c[n]=c[0]==='~'?mix(g.c[n],faK.k,faSh[c]):c}}};
SC.c4={len:4.5,shot:3.5,draw(g,t){const w=sin(t*1.5),CX=60,CY=113;
 paste(g,layer('fa4s',FW,FH,s=>{for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)s.c[y*FW+x]='#ffe1eb';for(let j=0;j<16;j++)for(let i=0;i<12;i++){const x=i*12+(j&1)*6-2,y=j*10+2;rowsG(s,x,y,'k.k/kkk/.k.',{k:'#ffd3e2'})}
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const d=faHy((x-62)*.8,y-96)/64;if(1-d>faB(x,y)*.9)s.c[y*FW+x]=mix(s.c[y*FW+x],'#fffaf2',d<.45?.75:.5)}
  const q=new faSheet(),m=q.mask();q.poly(m,[[0,133],[132,133],[132,150],[0,150]]);for(let i=0;i<15;i++)q.disc(m,i*9.6-1,133,5.4,4.4);faPa(q,m,'#fff3f0','#ffffff',3);for(let i=0;i<15;i++){q.set(i*9.6-1,131,'#ffc3d8');q.set(i*9.6-2,133,'#ffc3d8');q.set(i*9.6,133,'#ffc3d8')}q.rect(0,138,132,12,'#ffc0d6');q.rect(0,138,132,1,'#f29dbd');for(let i=0;i<17;i++)q.rect(i*8+3,142+(i%2)*3,2,2,'#ffd9e6');faPs(s,q)}));
 faW.forEach(([x,y,f],i)=>{const u=(t-.15-i*.62)/.5;if(u<=0)return;const s=new G(48,60);s.c=faFr().c.slice();const p=new G(32,44);f(p,t);for(let j=0;j<44;j++)for(let k=0;k<32;k++)s.c[(j+8)*48+k+8]=p.c[j*32+k];if(u>=1)faPs(g,s,x-24,y-30+round(sin(t*1.3+i*2)*.8));else faZ(g,s,x,y,eBack(u),eBack(u))});
 // hearts: up out of the windows, down into the can
 const H=[];let hit=9,n=0;faW.forEach(([x,y],i)=>{const T0=.75+i*.62;for(let j=0;j<9;j++){const b=T0+j*.46+(i*.13),u=(t-b)/1.05;if(b>3.5)continue;if(u>1){hit=min(hit,t-b-1.05);n++;continue}if(u<=0)continue;H.push([lerp(x+[-14,14,-10][j%3]*(i===1?1:.9),CX+(j%3-1)*5,eIO(u)),lerp(y+22,CY-15,u*u)-4*u*(1-u)*17,j%2,u])}});
 for(const [x,y,k,u] of H)if(u<.86)faJ(g,x,y,faHr[u<.1?2:u<.22?1:k],k?faPk:faRe);
 const lv=min(.95,.12+n*.055);
 g.fill(g.disc(g.mask(),CX,CY+22,29,4.4),'#f6a9c5');
 faCan(g,CX,CY,{t,lv,sq:1-.045*sin(PI*cl(hit/.22)),into:q=>{for(const [x,y,k,u] of H)if(u>=.86)faJ(q,x,y,faHr[k],k?faPk:faRe);if(n>3)for(let i=0;i<min(5,n-3);i++)faJ(q,CX-13+i*6.5,CY-16.6+(1-lv)*2+sin(t*3+i*1.8)*.9-(i%2),faHr[1],i%2?faPk:faRe)}});
 if(hit<.4)for(let i=0;i<6;i++){const a=-PI*(.15+i*.14),d=4+hit*30;g.set(CX+cos(a)*d*1.3,CY-20+sin(a)*d+hit*hit*60,i%2?'#ffffff':'#ff9fc4')}}};
// ---- c5: "And with every drop, she grew." It begins at dawn. With every step a wave of light runs out from her and wakes the garden
const faPo=(X,Y)=>LAY['fapo'+X+'_'+Y]||(LAY['fapo'+X+'_'+Y]=(()=>{const a=new Float32Array(FW*FH),d=new Float32Array(FW*FH);for(let j=0;j<FH;j++)for(let i=0;i<FW;i++){const x=i+.5-X,y=j+.5-Y;a[j*FW+i]=Math.atan2(y,x)/tau;d[j*FW+i]=faHy(x,y)}return{a,d}})());
// the garden asleep (b 0) and awake (b 1); front: what stands before her
const fa5C=faC('#835049','#a0695b','#b67c69','#ca917a','#deac92','#f3cfb5'),fa5G=(b,front)=>layer('fa5'+b+front,FW,FH,s=>{const tint=q=>{if(!b)for(let n=0;n<q.c.length;n++){const c=q.c[n];if(c&&c[0]!=='~')q.c[n]=mix(c,'#7f70c9',.42)}return q},h=f=>{const q=new faSheet();f(q);faPs(s,tint(q))},f1=x=>95+5*sin(x*.05+2.4),f2=x=>108+4*sin(x*.052+4.6),f3=x=>124+3*sin(x*.06+1),f4=x=>140+2.2*sin(x*.09)-(x<30||x>112?3:0);
 const flo=(q,x,y,i)=>b?faJ(q,x,y,'.4.4./44544/.5g5./44544/.4.4.',[faFl1,faFl2,faFl3][i%3]):faJ(q,x,y,'.3./344/.3.',[faFl1,faFl2,faFl3][i%3]);
 if(!front){sky(s,b?['#bcd3fb','#d0d9fb','#e4dafa','#f6d9f0','#ffdce4','#ffe5da','#fff0d2']:['#8f80d6','#9d8ddd','#ac9ce3','#bcabe7','#ccb9e9','#dbc6e8','#e7d1e4'],0,106);for(let i=106*FW;i<FW*FH;i++)s.c[i]=b?'#fff0d2':'#e7d1e4';
  h(q=>{faCl(q,[[106,24,7],[117,18,10],[130,23,9]],30,b?['#fff3f6','#fffefe','#fbdbe9']:['#e6d6f2','#f3e9fa','#d3bfe9'])});h(q=>faCl(q,[[2,80,9],[15,74,11],[28,81,8]],88,b?['#fff3f6','#fffefe','#fbdbe9']:['#e6d6f2','#f3e9fa','#d3bfe9']));
  h(q=>{for(const [x,r] of [[7,5.6],[17,7.4],[27,5.4],[114,5.4],[123,7],[131,5]])faTr(q,x,f1(x)-1,r,'#c0e9ca','#f6fff0','#d6b8a4');faPa(q,faHl(q,f1),'#d2f0d2','#fbfff4',3)});
  h(q=>{faPa(q,faHl(q,f2),'#aee3b4','#f2fde6',3);for(let i=0;i<14;i++){const x=hxx(i+2)*130,y=f2(x)+4+hxx(i+30)*9;if(b)rowsG(q,x,y,'.k./kyk/.k.',{k:['#ffb0cf','#fffdfb','#dcc8ff'][i%3],y:'#ffd666'});else q.set(x+1,y+1,'#ffd0e2')}});
  h(q=>{faPa(q,faHl(q,f3),'#8fd89e','#e9fcd9',3);faGr(q,f3,0,FW,34,['#a6e4ae','#74c88b'],2.4)});
  const m=new faSheet();faS(m,faM(m,[[26,146],[34,131],[50,122.6],[74,119.6],[98,122.6],[114,131],[122,146],[74,156]]),fa5C,2,3);faS(m,faPg(m,faEl(74,126.4,18,4)),faC('#6a3e43','#784951','#88555a'),0,0,(x,y)=>y<125?1:2);faPut(s,tint(m),0,0,1)}
 else{// the mound again, but only before the hole; stones, grass and flowers
  const B=fa5G(b,0),m=B.c;for(let j=126;j<150;j++)for(let i=20;i<128;i++){const e=((i+.5-74)/18)**2+((j+.5-126.4)/4)**2;if(e>1)s.c[j*FW+i]=m[j*FW+i]}
  h(q=>{for(const [x,y,r] of [[42,134,2.2],[54,140,1.7],[92,137,2.4],[106,134,1.7],[70,139,1.8]])faS(q,faDi(q,x,y,r,r*.8),faSn,1,0)});
  h(q=>{faGr(q,f4,0,FW,40,['#7bd092','#58b577','#97dda2'],3);faPa(q,faHl(q,f4),'#6bc687','#dff8d0',3)});
  const q=new faSheet();[[8,134],[20,140],[33,143],[47,146],[62,144],[88,146],[101,144],[114,140],[126,135]].forEach(([x,y],i)=>{for(let j=0;j<6;j++)q.set(x,y+j,'#4fae70');flo(q,x,y-(b?1:-1),i)});for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const c=q.c[y*FW+x];if(c)s.c[y*FW+x]=b?c:mix(c,'#7f70c9',.36)}}});
const faFl1={...faC('#d67fa6','#ffb7d0','#ffd3e2','#ffe3ec','#fff3f7','#fffcfd'),g:'#ffc13f'},faFl2={...faC('#c9437c','#ff86b2','#ff9cc0','#ffaccb','#ffc4da','#ffe2ed'),g:'#ffd766'},faFl3={...faC('#7f61c6','#b79cf0','#c7b0f8','#d3c0fb','#e2d5ff','#f3edff'),g:'#ffd766'},faSn=faC('#94604f','#b37c68','#c48e78','#e4bca0','#f3d6bc','#fff0de');
// two pictures, B inside a circle of light and A outside; the rim of the circle glitters
const faWv=(g,A,B,d,R,rim)=>{for(let j=0,n=0;j<FH;j++)for(let i=0;i<FW;i++,n++){const v=d[n]-R+(faB(i,j)-.5)*4,c=v<0?B[n]:A[n];if(c)g.c[n]=c[0]==='~'?mix(g.c[n],faK.k,faSh[c]):rim&&v<0&&v>-rim?mix(c,'#fffbe2',v>-rim*.45?.85:.45):c}};
// Berry at double size without coarse steps: every pixel becomes four, and corners are rounded where two neighbours agree
const faG2=(g,line,f,x,y,{sx=1,sy=1,...o})=>{const b=COMET.body(line,f,{ph:2,...o}),w=b.w,h=b.h,q=layer('fag2',w*2,h*2,()=>{}),c=b.c.slice(),e=q.c;e.fill(null);
 const E=[],M=[];for(let j=34;j<58;j++)for(let i=30;i<62;i++){const k=c[j*w+i];if(k==='#4a1a3a')E.push([i,j]);else if(k===o.mc)M.push([i,j])}const mid=E.reduce((a,p)=>a+p[0],0)/(E.length||1),Ls=E.filter(p=>p[0]<mid),Rs=E.filter(p=>p[0]>mid);
 // happy eyes keep both their corners, the blush moves out a little
 if(o.expr==='closed')for(const [L,d] of [[Ls,-1],[Rs,1]])if(L.length){const [x0,y0]=L.reduce((a,p)=>p[1]<a[1]?p:a),n=(y0+1)*w+x0+d,k=c[n];if(k!=='#4a1a3a'){c[n]='#4a1a3a';c[n+d]=k}}
for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const n=j*w+i,p=c[n],A=c[n-w],B=c[n+1],C=c[n-1],D=c[n+w];if(!p&&!A&&!B&&!C&&!D)continue;const m=j*2*w*2+i*2;e[m]=C===A&&C!==D&&A!==B?A:p;e[m+1]=A===B&&A!==C&&B!==D?B:p;e[m+w*2]=D===C&&D!==B&&C!==A?C:p;e[m+w*2+1]=B===D&&B!==A&&D!==C?D:p}
 // a glint in open eyes, and a smile
 const W2=w*2;if(o.expr!=='closed')for(const L of [Ls,Rs])if(L.length){const x1=max(...L.map(p=>p[0]))*2+1,y0=min(...L.map(p=>p[1]))*2;e[y0*W2+x1]='#ffffff'}
 if(M.length){const x0=min(...M.map(p=>p[0]))*2,x1=max(...M.map(p=>p[0]))*2+1,y0=min(...M.map(p=>p[1]))*2,k=e[(y0-1)*W2+x0];for(let i=x0;i<=x1;i++)e[y0*W2+i]=k;e[y0*W2+x0-1]=e[y0*W2+x1+1]=o.mc}
 const X=BC0*2;for(let j=max(0,floor(y-X*sy));j<=min(g.h-1,y+(h*2-X)*sy);j++){const v=floor(X+(j+.5-y)/sy);if(v<0||v>=h*2)continue;for(let i=max(0,floor(x-X*sx));i<=min(g.w-1,x+(w*2-X)*sx);i++){const u=floor(X+(i+.5-x)/sx);if(u<0||u>=w*2)continue;const k=e[v*w*2+u];if(k)g.c[j*g.w+i]=k}}};
// rays that turn slowly, butter and pink in turn; p how far they reach (0 to 1), k their strength
const faRy=(g,P,t,p,R,y1=FH,N=14)=>{if(p<=0)return;for(let j=0,n=0;j<y1;j++)for(let i=0;i<FW;i++,n++){const d=P.d[n]/R;if(d>p)continue;const u=(P.a[n]+1)*N+t*.35,z=fr(u),b=faB(i,j),v=1-d/p;if(d<.2+b*.05){g.c[n]=mix(g.c[n],'#fffbe4',.72);continue}if(z<.5&&v*2.4>b&&(j<90||!(floor(u)&1)))g.c[n]=mix(g.c[n],floor(u)&1?'#ffe9f1':'#fff5c0',v>.4?.62:.42);else if(d<.34+b*.08)g.c[n]=mix(g.c[n],'#fff8d6',.4)}};
const faJl=(u,z=1)=>{const e=Math.exp(-5.2*u);return[z*(1-e*cos(13*u)*.72-e*.0),1+.22*e*sin(15*u),1-.18*e*sin(15*u)]}; // springs up like jelly: size, stretch, width
let faRn;const faBow=(g,P,R)=>{if(!faRn){faRn=[];for(let j=0;j<106;j++)for(let i=0;i<FW;i++){const d=faHy(i+.5-74,j+.5-112),k=floor((d-66)/2.7);if(k>=0&&k<6&&(j<86||faB(i,j)>(j-86)/20))faRn.push([j*FW+i,['#d5b5ff','#a6d2ff','#a9eec6','#fff2a6','#ffd2a4','#ffa6c8'][k]])}}for(const [n,k] of faRn)if(P.d[n]<R)g.c[n]=mix(g.c[n],k,.6)};
SC.c5={len:4.5,shot:3.7,draw(g,t){const w=sin(t*1.5),T1=1.3,T2=2.65,X=74,Y0=129,P=faPo(74,108);
 const R=t<T1?0:t<T2?50*eOut((t-T1)/.7)+sin(t*3)*1.2:50+130*eIO((t-T2)/1.15),rim=t>T2?7:4;
 faWv(g,fa5G(0,0).c,fa5G(1,0).c,P.d,R,rim);
 const r1=t>=T1&&t<T2?seg(t,T1,T1+.5):0;if(r1>0)faRy(g,P,t,eOut(r1),46,124,12);if(t>=T2){faRy(g,P,t,.4+.6*eOut((t-T2)/.9),46+eOut((t-T2)/.9)*62,124);faBow(g,P,R-4)}
 // crumbs, stars, petals: every step is a small feast
 for(const [T,n,L] of [[T1,9,.7],[T2,15,1]]){const u=(t-T)/L;if(u<=0||u>=1)continue;for(let i=0;i<n;i++){const a=-PI*(i+.5)/n*1.16+.25,d=(n>9?26:16)+eOut(u)*(n>9?56:34);faSt(g,X+cos(a)*d,104+sin(a)*d*.86,u<.75?1:.3,['#fffbe0','#ffc6dc','#dccaff'][i%3])}
  for(let i=0;i<8;i++){const a=-PI*(.1+i*.114),d=u*L*46;g.rect(X+cos(a)*d*1.2+(i-4)*2,125+sin(a)*d+u*u*L*L*62,2,2-(i&1),i%2?'#b67c69':'#8a5650')}}
 if(t>T2)for(let i=0;i<16;i++){const u=t-T2-.02*i,a=-PI*(.06+i*.0587),v=74+hxx(i)*34,x=X+cos(a)*v*(1-Math.exp(-u*2.2))*.95+sin(t*1.6+i)*3,y=102+sin(a)*v*(1-Math.exp(-u*2.4))+u*u*(5+hxx(i+4)*5);if(u>0&&y<142)i%4===3?faJ(g,x,y,faHr[1],faPk):faJ(g,x,y,faFl4[(i+floor(t*2.2))%4],i%2?faPk:faFl2)}
 // she grows
 if(t<T1){const q=seg(t,T1-.22,T1),nod=t>.75&&q<=0?abs(sin(t*11))*1.4:0;faBig(g,X,Y0-11+nod*.4,{cl:t<.8||q>0,sy:1-.3*q-nod*.03,sx:1+.2*q})}
 else{const f=t<T2?1:2,u=t-(f<2?T1:T2),[z,sy,sx]=faJl(u,2),q=f<2?seg(t,T2-.24,T2):0,Z=max(.5,z),hh=f<2?12.4:19,yy=sy*(1-.26*q),xx=sx*(1+.16*q);
  faG2(g,'sun',f,X-1+(q>0?sin(t*60)*.8:0),Y0-hh*(Z/2)*yy,{wind:1.57+w*.05,len:f<2?.62:.5,sx:Z/2*xx,sy:Z/2*yy,mc:EVO[f<2?'p2':'p5'].pal.m,ph:t*7,expr:(f<2?u>.55&&q<=0&&u<1.1:u>.7&&u<1.5)?'closed':'open'})}
 faWv(g,fa5G(0,1).c,fa5G(1,1).c,P.d,R,0);
 // drops: hearts of water
 const top=t<T1?101:t<T2?72:64;for(let i=0;i<6;i++){const u=fr(t*1.25+i/6),born=t-u/1.25;if(born<.48||born>T2+.05)continue;const n=i%3,y=lerp(47,top,u**1.6);faJ(g,lerp(79,X,u)+[-1,3,1][n]*(1.5+u)+hxx(i)*2-1,y,faHr[i%2],i%3===1?faPk:faAq)}
 for(let i=0;i<6;i++){const u=fr(t*1.9+i*.167);if(t>.95&&t<T2+.4){const a=-PI*(.12+.76*hxx(i+2));g.rect(X+cos(a)*u*17+(i-2.5)*3,top+5+sin(a)*u*10+u*u*10,1+(i&1),1,i%2?'#dbf3ff':'#ffd0de')}}
 // the can pours, then it straightens up and makes room for her
 const A=.68*(eIO(seg(t,.1,.55))-eIO(seg(t,T2+.05,T2+.75))),up=eIO(seg(t,T2+.1,T2+1.1));faCan(g,36-up*1,32-up*3+sin(t*2)*.8,{a:A-up*.06*sin(t*2.6),z:.74,t,lv:.9})}};
const faFl4=['44.43/44443/.443./..3..','.443/4443/444./.33.','..4../.443./44443/43.33','344./.4443/.444/.33.'];
