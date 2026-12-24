// The scenes that Ember and Berry share: arrivals, what they do together, and the bridge. Loaded only when somebody visits.
// It needs both drawing codes: window.DUO.E and window.DUO.B, each {COMET, ART}. The app puts its own there, the other one comes from its file.
// who: one of the two as a visit describes them: {app, line, f, second, marks, L: {wear: [id, stage], spark: [id, stage, colours], ...}}
window.TGS=(()=>{
const {sin,cos,PI,abs,min,max,floor,round,hypot}=Math,TAU=PI*2,fr=v=>v-floor(v),cl=v=>v<0?0:v>1?1:v,lerp=(a,b,t)=>a+(b-a)*t,hx=n=>fr(abs(sin(n*12.9898)*43758.5453)),BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const RGB=new Map(),hex=k=>{let v=RGB.get(k);if(!v){let q=k;if(q.length===4)q='#'+q[1]+q[1]+q[2]+q[2]+q[3]+q[3];v=[parseInt(q.slice(1,3),16),parseInt(q.slice(3,5),16),parseInt(q.slice(5,7),16)];RGB.set(k,v)}return v};
// colours are mixed in 16 steps and remembered, as the same few come back thousands of times
const MIX=new Map(),mix=(a,b,u)=>{const n=round(cl(u)*16);if(!n)return a;const q=a+b+n;let v=MIX.get(q);if(v===undefined){const A=hex(a),B=hex(b);v='#'+A.map((c,i)=>round(c+(B[i]-c)*n/16).toString(16).padStart(2,'0')).join('');if(MIX.size>6e4)MIX.clear();MIX.set(q,v)}return v},lum=k=>{const [r,g,b]=hex(k);return r*.3+g*.59+b*.11};
class G{constructor(x0,y0,w,h){this.x0=x0;this.y0=y0;this.w=w;this.h=h;this.c=new Array(w*h).fill(null)}
 i(x,y){x=floor(x)-this.x0;y=floor(y)-this.y0;return x<0||y<0||x>=this.w||y>=this.h?-1:y*this.w+x}
 get(x,y){const i=this.i(x,y);return i<0?null:this.c[i]}set(x,y,k){const i=this.i(x,y);if(i>=0&&k)this.c[i]=k}
 mix(x,y,k,u){const i=this.i(x,y);if(i>=0&&this.c[i])this.c[i]=mix(this.c[i],k,u)}
 rect(x,y,w,h,k){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,k)}
 disc(x,y,r,k,ry=r){for(let j=floor(y-ry);j<=y+ry;j++)for(let i=floor(x-r);i<=x+r;i++){const a=(i+.5-x)/r,b=(j+.5-y)/ry;if(a*a+b*b<=1)this.set(i,j,typeof k==='function'?k(a,b,i,j):k)}}
 line(x0,y0,x1,y1,w,k){const n=Math.ceil(max(abs(x1-x0),abs(y1-y0)))*2||1;for(let i=0;i<=n;i++)this.rect(round(lerp(x0,x1,i/n)-w/2+.5),round(lerp(y0,y1,i/n)-w/2+.5),w,w,k)}
 poly(P,k){const ys=P.map(p=>p[1]),a=floor(min(...ys)),b=Math.ceil(max(...ys));for(let y=a;y<=b;y++){const X=[];for(let i=0;i<P.length;i++){const [x0,y0]=P[i],[x1,y1]=P[(i+1)%P.length];if((y0<=y+.5)!==(y1<=y+.5))X.push(x0+(y+.5-y0)/(y1-y0)*(x1-x0))}X.sort((p,q)=>p-q);for(let i=0;i+1<X.length;i+=2)for(let x=round(X[i]);x<round(X[i+1]);x++)this.set(x,y,typeof k==='function'?k(x,y):k)}}
 all(f){for(let y=0,n=0;y<this.h;y++)for(let x=0;x<this.w;x++,n++){const k=f(x+this.x0,y+this.y0,this.c[n]);if(k)this.c[n]=k}}
 // paints into a canvas: u pixels a cell, the middle of the picture in the middle of the canvas, the last rows and columns stretched to the edges
 paint(cv,u,ox,oy){const c=cv.getContext('2d'),W=cv.width,H=cv.height;ox=ox===undefined?round((W-this.w*u)/2):ox;oy=oy===undefined?round((H-this.h*u)/2):oy;for(let y=0;y<this.h;y++){const y0=y?oy+y*u:0,y1=y===this.h-1?H:oy+(y+1)*u;if(y1<=0||y0>=H)continue;for(let x=0;x<this.w;){const k=this.c[y*this.w+x];let e=x+1;while(e<this.w&&this.c[y*this.w+e]===k)e++;const a=x?ox+x*u:0,b=e===this.w?W:ox+e*u;if(b>0&&a<W&&b>a){c.fillStyle=k||'#000';c.fillRect(a,y0,b-a,y1-y0)}x=e}}}}
// ---- the two of them
const big=w=>w.f>9,HEAD=w=>big(w)?[28,30,12]:[34,27,(DUO[w.app].COMET.F[w.f<2?w.f:w.line+w.f]||{r:9}).r]; // where the head is on its own stage, and its radius
// One of them on a stage of its own, with everything it wears. q: {p: pose, t, heat, dx, back: carries this instead}. Without ground and scene.
function pic(w,q={}){
 const {COMET,ART}=DUO[w.app],l=w.L||{},id=k=>l[k]&&l[k][0]!=='none'?l[k][0]:'',tint=l.spark&&l.spark[2]?[].concat(l.spark[2]):null,back=q.back||id('back');
 const o={line:w.line||'sun',f:w.f,heat:q.heat===undefined?2:q.heat,t:q.t||0,second:w.f>6?w.second||'gym':'',marks:w.marks||0,stars:0,near:0,last:big(w)?w.f:0,bare:true,dx:q.dx||0,scene:false,spark:tint,wear:{wear:id('wear')?ART.wear(id('wear'),l.wear[1]||4):'',face:id('face')||'none',back:back||'none',tint}};
 if(q.p&&!big(w))o.p={y:27,...(typeof q.p[0]==='string'?COMET.ANIM[q.p[0]][q.p[1]]:q.p)};
 const b=COMET.stage(o),L=[];
 for(const k of ['wear','face','spark','aura','pet','trail'])if(id(k)&&ART.LX[k+':'+id(k)]&&!(q.plain&&k!=='wear'&&k!=='face'))L.push([k+':'+id(k),l[k][1]||4]);if(back&&ART.LX['back:'+back])L.push(['back:'+back,4]);
 for(const r of b)for(let x=0;x<r.length;x++)if(r[x]==='shadow')r[x]=null;
 ART.dress(b,L,o,o.t,-1,0,null);
 if(big(w))for(let j=0;j<b.length;j++)for(let i=0;i<b[j].length;i++){const d=hypot((i-b.mx-28)/26,(j-b.my-30)/32);if(d>1||d>.78&&bay(i,j)<(d-.78)/.22)b[j][i]=null}
 return b}
// Lays a stage picture into the scene so that the head comes to x, y. flip: it looks the other way.
function lay(g,w,b,x,y,flip,f){const [hX,hY]=HEAD(w),X0=round(flip?x+hX:x-hX),Y0=round(y-hY);for(let j=0;j<b.length;j++){const r=b[j],Y=j-b.my+Y0;if(Y<g.y0||Y>=g.y0+g.h)continue;for(let i=0;i<r.length;i++){let k=r[i];if(!k||k==='shadow')continue;const X=flip?X0-(i-b.mx):X0+i-b.mx;if(f){k=f(k,X,Y);if(!k)continue}const n=(Y-g.y0)*g.w+X-g.x0;if(X>=g.x0&&X<g.x0+g.w)g.c[n]=k}}}
// A scene of one of the apps, without anybody in it. Redrawn every few frames only.
const BGC={};
function ground(g,app,bg,t){const n=app+bg+g.w+g.x0,s=floor(t/4);let B=BGC[n];if(!B||B.s!==s){const {ART}=DUO[app],b=[];for(let y=0;y<72;y++)b.push(new Array(136).fill(null));b.mx=40;b.my=8;ART.dress(b,[['bg:'+bg,4]],{line:'sun',f:4,heat:2,t:s*4,p:null},s*4,-1,0,null);const c=new Array(g.w*g.h),q=new Map();for(const k of b[0])q.set(k,(q.get(k)||0)+1);const top=[...q].sort((a,b)=>b[1]-a[1])[0][0];for(let y=0,m=0;y<g.h;y++){const Y=y+g.y0+8,r=b[Y>71?max(0,142-Y):max(0,Y)];for(let x=0;x<g.w;x++,m++){const k=Y<0?top:r[max(0,min(135,x+g.x0+40))];c[m]=k&&k!=='shadow'?k:app==='E'?'#141312':'#fff0f5'}}for(const k in BGC)if(k!==n&&k.startsWith(app))delete BGC[k];B=BGC[n]={s,c}}g.c=B.c.slice()}
// ---- small things
const petal=(g,x,y,a,i,z=0)=>{const k=[['#ffd3e2','#ff9ec0'],['#ffb3cf','#ff7fae'],['#ffffff','#ffd9e6']][i%3],s=floor(a*2+i)&3;x=round(x);y=round(y);if(z){g.rect(x,y,2+z,1+z,k[1]);g.rect(x,y,1+z,1,k[0]);return}g.set(x,y,k[0]);if(s===0)g.set(x+1,y,k[1]);else if(s===1)g.set(x,y+1,k[1]);else if(s===2)g.set(x+1,y+1,k[1]);else{g.set(x+1,y,k[0]);g.set(x,y+1,k[1])}};
const heart=(g,x,y,k)=>['.11.11.','1111111','1111111','.11111.','..111..','...1...'].forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='1')g.set(x+i-3,y+j-3,i===1&&j===1?mix(k,'#ffffff',.7):k)})),heartS=(g,x,y,k)=>['1.1','111','.1.'].forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='1')g.set(x+i-1,y+j-1,k)}));
const star=(g,x,y,k,l=2)=>{for(let d=-l;d<=l;d++){const c=abs(d)===l?mix(k,'#000000',.25):k;g.set(x+d,y,c);g.set(x,y+d,c)}g.set(x,y,'#ffffff')};
const glow=(g,x,y,r,k,a)=>{for(let j=floor(y-r);j<=y+r;j++)for(let i=floor(x-r);i<=x+r;i++){const d=1-hypot(i-x,(j-y)*1.15)/r;if(d>0){const q=d*a*4,n=floor(q)+(fr(q)>bay(i,j)?1:0);if(n)g.mix(i,j,k,min(1,n/4))}}};
const shade=(g,x,y,rx,ry,a)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)if((i/rx)**2+(j/ry)**2<=1)g.mix(x+i,y+j,'#000000',a)};
const daisy=(g,x,y,k)=>{g.set(x-1,y,k);g.set(x+1,y,k);g.set(x,y-1,k);g.set(x,y+1,k);g.set(x,y,'#ffd23f')},flower=(g,x,y,k,h)=>{for(let i=0;i<h;i++)g.set(x,y-i,'#3f9a56');if(h>1)g.set(x+1,y-1,'#5cc070');const Y=y-h;if(h<2){g.rect(x,Y,2,1,k);return}g.rect(x-1,Y-1,3,3,k);g.set(x-1,Y-1,mix(k,'#ffffff',.6));g.set(x,Y,'#ffe27a')};
const zzz=(g,x,y,t)=>{for(let i=0;i<3;i++){const u=fr(t*.018+i/3),n=3+floor(u*3),X=round(x+u*10+sin(u*6+i)),Y=round(y-u*17),k=mix('#e4ecff','#3a3f78',u>.7?(u-.7)/.3:0);for(let q=0;q<n;q++){g.set(X+q,Y,k);g.set(X+q,Y+n-1,k);g.set(X+n-1-q,Y+q,k)}}};
// two colours only: both as cut-outs over lines that run away from cx, cy
function twoTone(g,cx,cy,bg,ln,fig,eye,L){const M=new G(g.x0,g.y0,g.w,g.h);for(const [w,b,x,y,fl,lo] of L)lay(M,w,b,x,y,fl,k=>lum(k)<lo?eye:fig);g.all((x,y)=>{const k=M.get(x,y);if(k)return k;const a=Math.atan2(y-cy,x-cx),d=hypot(x-cx,y-cy),q=(a/TAU+.5)*52,i=floor(q);return d>26+hx(i+9)*16&&fr(q)<.24+hx(i)*.3+(d-24)*.004?ln:bg})}
const VX=-14,VY=-28,VW=108,VH=104; // the window of the scenes: 108 by 104 cells, the ground at y 46. A flat stage shows less of the sky and the ground
// ---- arrivals. t in pictures, 12 a second
const HX=22,GXX=69; // where the heads of host and guest are
function crater(g,X,u,t){g.disc(X,49,22-u*3,(a,b,x,y)=>a*a+b*b>.78?((x+y)&1?'#8a6a44':'#a8845a'):a*a+b*b>.48?'#5a3c26':hx(x*7+y*131)<.3-.2*u?'#ff9a3b':hx(x*3+y*17)<.2?'#5a3a26':'#3a2418',6.5-u*1.4)}
// Ember falls out of the sky onto her meadow
function fall(B,E,t){const g=new G(VX,VY,VW,VH),X=GXX,Y=34,h=(p,y=0)=>lay(g,B,pic(B,{t:30+t,p}),HX,27+y);
 if(t>=24&&t<27){const e=pic(E,{t:12,p:{w:-1.6,l:1.5,e:'burn',s:[1.25,.8]},plain:1}),b=pic(B,{t:12,p:{e:'open'},plain:1});t%2===0?twoTone(g,X,40,'#ffffff','#120a0e','#120a0e','#ffffff',[[E,e,X,37,1,62],[B,b,HX,26,0,92]]):twoTone(g,X,40,'#ff86b2','#ffffff','#7a0f3f','#ffffff',[[E,e,X,37,1,62],[B,b,HX,26,0,92]]);return g}
 const i=t-27,q=i>=0&&i<8?round((8-i)/3)*(i%2?1:-1):0;ground(g,'B',B.bg||'none',t);if(q){const c=g.c.slice();for(let y=0,n=0;y<g.h;y++)for(let x=0;x<g.w;x++,n++)g.c[n]=c[y*g.w+max(0,min(g.w-1,x-q))]}
 if(t<24){const k=cl((t-10)/13)**2;h({e:t<12?'open':'burn'},t>12&&t%4<2?-1:0);if(t<10){if(t>3)star(g,88-t*.2,-10+t*.2,t%2?'#ffffff':'#ffe27a',t>6?3:2);return g}
  const x=lerp(112,X,k),y=lerp(-34,Y-4,k);glow(g,x,y,26+k*14,'#ff9a3b',.3+.35*k);for(let i=0;i<60;i++){const u=i/60,px=x+u*40,py=y-u*56,w=(1-u*.6)*6;for(let q=-w;q<=w;q+=.8){const v=abs(q)/w;if(hx(i*7+q*13+t)>u*.95+v*.2)g.set(px+q,py+q*.6,v<.3?'#fff4c8':v<.6?'#ffc04a':'#ff8a2b')}}lay(g,E,pic(E,{t:12+t,p:{w:-2.2,l:1.7,e:'burn',m:'roar',hot:1,s:[.92,1.14]}}),x,y,1);return g}
 const u=cl(i/18);h({e:i<14?'burn':i%40<28?'open':'closed'},i<6?-2:i<18&&i%6<3?-1:0);glow(g,X,Y,40-u*8,'#ff9a3b',.6-.3*u);crater(g,X+q,u,t);
 const P=[{y:35,s:[1.2,.84],w:-1.6,l:1.35,e:'burn',m:'grit'},{y:31,s:[.94,1.1],w:-1.9,l:1.25,e:'glare'},{y:27,w:-2.3,l:1.15,e:'glare'},{y:26,w:-2.5,l:1.08,m:'smirk'}][min(3,floor(i/3.5))];lay(g,E,pic(E,{t:12+t,p:i<16?P:null}),X+q,(i<16?P.y:27+sin(t*.35)*1)+7-min(1,i/16)*4,1);
 for(let k=0;k<44&&i<20;k++){const a=-PI*(.06+.88*hx(k)),v=24+hx(k+40)*42,w=u*1.15+.12,x=X+cos(a)*v*w*1.3,y=46+sin(a)*v*w*1.25+w*w*44;if(y>51)continue;if(k%3===0)g.rect(x,y,2,2,k%2?'#6fbf7c':'#4f9a5a');else if(k%3===1)petal(g,x,y,k+t*.4,k,k%4===1?1:0);else g.rect(x,y,2,2,'#8a6a44')}
 if(i<12)for(let k=0;k<11;k++){const a=k/11*TAU,r=16+i*3.2;g.disc(X+cos(a)*r*1.25,49+sin(a)*r*.3,max(.6,4-i*.32),(p,b)=>b<-.2?'#fff1e0':'#e6cdb4',max(.5,3-i*.25))}
 for(const [x,h,k,at] of [[46,4,'#ff8fb4',22],[50,6,'#ffffff',26],[91,5,'#ff8fb4',24],[88,3,'#c79bff',29]])if(i>at)flower(g,x,53,k,min(h,floor((i-at)/2)+1));
 if(i>26){const bx=X-1+sin(t*.2)*1.5,by=5+cos(t*.3);for(const s of [-1,1]){const w=floor(t/2)&1?2:3;g.rect(bx+(s>0?1:-w),by-2,w,2,'#8fd4ff');g.rect(bx+(s>0?1:-w+1),by,w-1,2,'#5fa8f0')}g.rect(bx,by-2,1,4,'#3a3050')}return g}
// Berry floats down to his volcano. Flowers grow where her petals fall, and for a moment Ember forgets to look cool
function float(E,B,t){const g=new G(VX,VY,VW,VH),X=GXX,k=cl((t-8)/38),e=1-(1-k)**2,Y=lerp(-56,25,e)+(t>46?0:sin(t*.22)*1.6),land=t-46;ground(g,'E',E.bg&&E.bg!=='none'?E.bg:'volcano',t);
 const p=cl((t-14)/40)*.95;for(let y=VY;y<VY+VH;y++)for(let x=34;x<VX+VW;x++){const d=1-hypot((x-X-4)/(20+16*p),(y-16)/44);if(d>0){const q=d*2.6*p,n=floor(q)+(fr(q)>bay(x,y)?1:0);if(n)g.mix(x,y,'#ffb3d2',min(.62,n*.22))}}
 shade(g,HX,48,11,2,.35);const jump=land>=0&&land<6;lay(g,E,pic(E,{t:30+t,heat:2,p:t<12?null:land<0?{w:-2.55,l:1,e:'open'}:jump?{w:-2.2,l:1.5,e:'open',s:[.94,1.1]}:null}),HX,27+(jump?-3:0)+(land>=6||t<12?sin(t*.35):0),0);
 if(land>=2&&land<26&&!big(E)){const r=HEAD(E)[2];for(const s of [-.62,.34])g.rect(round(HX+s*r),round(29+r*.18),2,1,'#ff6a8a')} // caught
 const sway=t<46?sin(t*.16)*4*(1-e):0;for(const pass of [0,1]){for(let i=0;i<46;i++){const u=fr(i/46+t*.012),a=u*PI*7+i*.1,r=8+u*22,z=sin(a);if((z>0)!==!!pass||t<4||(land>14&&i%3))continue;const y=-14+u*62;if(y>Y+44)continue;petal(g,X+sway+cos(a)*r,y,a,i,z>.4&&i%3===0?1:0)}
  if(!pass){if(land>=0)shade(g,X,48,11,2,.35);lay(g,B,pic(B,{t:20+t,p:land<0?{e:'closed'}:land<4?{e:'closed',s:[1.08,.94],y:29}:t%40<9?{e:'closed'}:null,back:land<8?'laceparasol':''}),X+sway,Y+(land>=0&&land<4?2:0)+(land>=6?sin(t*.3)*.8:0),1)}}
 for(const [x,h,c,at] of [[50,5,'#ff8fb4',30],[55,3,'#ffffff',36],[60,6,'#ffb3cf',42],[78,4,'#ffffff',39],[84,6,'#ff7fae',33],[89,3,'#ffd3e2',45]])if(t>at){g.disc(x,48,min(4,(t-at)*.7),'#5cae66',1.6);flower(g,x,48,c,min(h,floor((t-at)/2)+1))}
 if(land>=0&&land<12)for(let k=0;k<16;k++){const a=k/16*TAU,r=8+land*3;petal(g,X+cos(a)*r*1.2,46+sin(a)*r*.32-land*.4,k+t,k,land<5?1:0)}
 for(let i=0;i<6;i++)if((t+i*7)%22<14&&t>10)star(g,46+hx(i)*46,-10+hx(i+5)*46,i%2?'#ffe9a6':'#ffd3e2',i%3?1:2);return g}
// ---- what they do together
const M={
 // two worlds bump into each other: half his impact frame, half hers
 bump(E,B,t){const g=new G(VX,VY,VW,VH),CX=39,CY=24,near=t<7?lerp(26,0,cl(t/5)**2):0;
  if(t<6||t>=15){const s=t<6?near:min(8,(t-14)*2);ground(g,'B','starry',t);glow(g,HX,30,34,'#ff9a3b',.4);lay(g,E,pic(E,{t,p:t<6?{w:-2.95,l:1.2,e:'glare'}:{m:'smirk',w:-2.5,e:'closed'}}),21-s,28,0);lay(g,B,pic(B,{t,p:{e:t<6?'open':'closed'}}),62+s,28,1);if(t>=15){heart(g,40,2-min(8,t-15),'#ff3f7a');for(let i=0;i<6;i++)heartS(g,40+cos(i)*(6+t-15),6+sin(i)*(6+t-15)-(t-15)*.6,i%2?'#ff9ec0':'#ffd873')}return g}
  const N=new G(VX,VY,VW,VH),q=t<10?(t%2?1:-1)*(t<8?2:1):0;lay(N,E,pic(E,{t:12,plain:1,p:{w:-2.8,l:1.3,e:'burn',m:'grit',s:[1.1,.98]}}),18+q,28,0,k=>lum(k)<62?'#120a0e':'#ffffff');lay(N,B,pic(B,{t:12,plain:1,p:{e:'closed',s:[1.06,.98]}}),64+q,28,1,k=>{const v=lum(k);return v>236?'#ffffff':v<100?'#fff0f6':'#8a1247'});
  const edge=(x,y)=>{for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=10&&N.get(x+i,y+j))return true;return false};g.all((x,y)=>{const k=N.get(x,y);if(k)return k;const left=x<CX+(((y*7)%5+5)%5-2),base=left?'#120a0e':'#ff86b2',cx=left?18:66,a=Math.atan2(y-28,x-cx),d=hypot(x-cx,y-28),v=(a/TAU+.5)*46,n=floor(v);return d>24+hx(n+9)*14&&fr(v)<.2+hx(n)*.3+(d-24)*.005&&!edge(x,y)?'#ffffff':base});
  const s=min(1,(t-5)/3);for(let i=0;i<14;i++){const a=i/14*TAU+t*.05;for(let d=0;d<(i%2?8:14)*s;d+=.5)for(let w=-(1-d/15)*2;w<=(1-d/15)*2;w+=.6)g.set(CX+cos(a)*d-sin(a)*w,CY-6+sin(a)*d+cos(a)*w,'#ffe27a')}g.disc(CX,CY-6,5*s,'#ffffff');if(s>=1)heart(g,CX,CY-5,'#ff3f7a');return g},
 // marshmallows over his flame
 marsh(E,B,t){const g=new G(VX,VY,VW,VH),c=cl(t/44);ground(g,'E','camp',t);glow(g,24,30,44,'#ff9a3b',.3+.05*sin(t*.5));lay(g,E,pic(E,{t:30+t,p:{y:33,w:-1.62+sin(t*.25)*.06,l:1.02,e:t%30<26?'open':'closed',m:'smirk'}}),24,34+sin(t*.4)*.6,0);shade(g,70,49,15,2,.45);lay(g,B,pic(B,{t:20+t,p:{e:t>34?'burn':'open'}}),69,30-(t>34&&t%6<3?1:0),1);
  const w=sin(t*.18)*1;for(const [x0,x1,y1] of [[53,31+w,3],[57,41+w,6]]){g.line(x0,46,x1,y1,1,'#8a5a34');g.line(x0+1,46,x1+1,y1,1,'#5a3820')}
  for(const [x,y,k] of [[29+w,1,0],[39+w,4,1]]){const v=cl(c*1.2-k*.3);g.rect(x-3,y-3,8,6,'#7a4a24');g.rect(x-2,y-3,6,6,mix('#fff4e4','#e8b878',v));g.rect(x-2,y-3,6,2,mix('#ffffff','#f4d8a8',v));g.rect(x-2,y+2,6,1,mix('#e8c8a0','#9a5a2a',v));if(v>.4)g.set(x+2,y+1,'#b8763a');if(v>.7){g.set(x-1,y,'#b8763a');for(let i=0;i<3;i++){const u=fr(t*.05+i/3);if(u<.8)g.set(x+sin(u*7+i)*2,y-5-u*8,'#8a8aa0')}}}
  for(let i=0;i<5;i++)if((t+i*9)%26<18)star(g,50+i*8,-11+hx(i)*8,'#ffe9a6',1);return g},
 // she made a crown of flowers. Ember wears it. Nobody laughs
 crown(E,B,t){const g=new G(VX,VY,VW,VH),on=t>16,[,,r]=HEAD(E),X=68,Y=30+sin(t*.3)*.7;ground(g,'B','garden',t);lay(g,B,pic(B,{t:30+t,p:{e:t<12?'open':'closed'}}),21,27-(t>20&&t%10<4?1:0),0);glow(g,X,34,30,'#ffb26a',.3);shade(g,X,49,13,2,.32);
  lay(g,E,pic(E,{t:20+t,p:t<16?{e:'open',w:-2.7,l:.9}:t<30?{e:'glare',w:-2.7,l:.8}:{e:t%36<30?'glare':'closed',m:'smirk',w:-2.7,l:.95}}),X,Y,1);const k=r/9.4,fly=cl(t/16),ox=on?0:lerp(-40,0,fly),oy=on?0:lerp(2,-1,fly)-sin(fly*PI)*22;
  [[-11,-4],[-8.5,-8.5],[-4.5,-11],[0,-12],[4.5,-11],[8.5,-8.5],[11,-4]].forEach(([a,b],i)=>{const x=round(X+a*k+ox),y=round(Y+b*k+3+oy),c=['#ff8fb4','#ffffff','#ffe27a','#ff5f8f','#ffe27a','#ffffff','#ff8fb4'][i];g.disc(x+.5,y+1.5,2.4,'#3f9a56');g.rect(x-1,y-1,3,3,c);g.set(x-2,y,c);g.set(x+2,y,c);g.set(x,y-2,c);g.set(x,y+2,c);g.set(x,y,c==='#ffe27a'?'#ff8a2b':'#ffd23f')});
  if(on)for(let i=0;i<4;i++){const u=fr((t-16)*.03+i/4);if(u<.85&&t>18+i*4)heartS(g,round(40+i*5+sin(u*6+i)*2),round(14-u*26),i%2?'#ff5f8f':'#ff9ec0')}return g},
 // in the evening Ember keeps the light on while she sleeps
 night(E,B,t){const g=new G(VX,VY,VW,VH);ground(g,'B','starry',t);lay(g,B,pic(B,{t:10+t*.3,p:{e:'closed'}}),24,31+sin(t*.14)*.7,0);g.all((x,y,k)=>k&&mix(k,'#12132f',.44));const X=66;glow(g,X,34,50,'#ff9a4a',.6+.1*sin(t*.2));shade(g,X,49,13,2,.4);lay(g,E,pic(E,{t:8+t*.4,p:{e:t%44<40?'open':'closed',w:-2.2,l:.62}}),X,33+sin(t*.16)*.6,1);zzz(g,34,6,t);return g}
};
const LEN={fall:72,float:76,bump:32,marsh:58,crown:56,night:56}; // in pictures
// ---- the bridge. n of 12 parts stand, one for every week in which both reached their goal. E or B may be missing. o.drop: 1 to 0, how far up the newest part still is
function bridge(n,E,B,t=0,o={}){const g=new G(0,0,156,92),done=n>=12&&!o.wait,H=58,L=50,R=106;
 let S=BGC.bridge;if(!S){g.all((x,y)=>{const u=cl((x-20+(y-40)*.25)/118),v=y/92,b=bay(x,y)*.16-.08,A=['#080a1e','#141a44','#3a2a72','#8a4a9a','#ff9ec0','#ffd3df'],c=(u*.78+v*.24+b)*5,i=max(0,min(4,floor(c)));return mix(A[i],A[i+1],floor(fr(c)*4)/4)});
  for(let i=0;i<70;i++){const x=hx(i+1)*104,y=hx(i+31)*54;if(x<96-y*.5)g.set(x,y,i%5?'#7f8fd6':'#ffffff')}for(const [x,y] of [[14,9],[46,20],[70,7]])star(g,x,y,'#c9d6ff',2);
  for(const [x,y,s] of [[126,16,9],[148,30,8],[108,28,5]])for(const [a,b,r] of [[-1,.2,.6],[0,-.2,.8],[1,.15,.65]])g.disc(x+a*s,y+b*s,s*r,'#fff4f8',s*r*.62);
  {const X=78,Y=20,Q=13;glow(g,X,Y,34,'#ffe9f2',.5);g.disc(X,Y,Q,(a,b)=>{const c=[[-.4,-.3,.2],[.3,.35,.24],[.1,-.55,.14],[-.35,.5,.13]].some(([p,q,r])=>hypot(a-p,b-q)<r);return a<0?(c?'#aeb8da':'#e8ecfb'):(c?'#f0a8c2':'#ffdbe6')})} // silver on his side, rose on hers
  g.poly([[2,H+4],[20,30],[27,30],[46,H+4]],x=>x<24?'#2a1430':'#1c0e24');g.poly([[20,30],[27,30],[25,33],[22,33]],'#ff8a2b');for(let i=0;i<16;i++)g.rect(23+sin(i*.9)*2-(i>8?i*.3:0),31+i*1.5,2,2,i%3?'#ff6a1e':'#ffb03b');for(let i=0;i<6;i++)g.disc(24-i*2.4,25-i*4,3+i*.9,['#6a2a3a','#4a2440','#3a2048'][min(2,i>>1)],2.4+i*.5);
  for(const [x,h,w] of [[122,20,7],[131,29,9],[141,18,7]]){g.rect(x,H-h,w,h,'#ffe9f1');g.rect(x+w-2,H-h,2,h,'#f0b9cf');g.poly([[x-1,H-h],[x+w/2,H-h-w*1.25],[x+w+1,H-h]],a=>a<x+w/2?'#ff9ec0':'#e0709c');g.rect(x+w/2-1,H-h+5,2,4,'#8a4a7a');g.line(x+w/2,H-h-w*1.25-5,x+w/2,H-h-w*1.25,1,'#ffe27a')}g.rect(120,H-12,32,14,'#fff4f8');for(let x=120;x<152;x+=4)g.rect(x,H-14,2,2,'#fff4f8');
  for(let y=H;y<92;y++)for(let x=L-14;x<R+14;x++){const v=(y-H)/(92-H),f=sin(x*.13+y*.4)+sin(x*.31-y*.2);if(v+f*.12+bay(x,y)*.1>.36)g.mix(x,y,mix('#4a3486','#ffc4dc',cl((x-58)/42+bay(x,y)*.3-.15)),min(.75,(v-.25)*1.2))}
  const cliff=(P,a,b,c,s)=>g.poly(P,(x,y)=>hx((x>>1)*31+(y>>2)*17+s)<.13?c:((x*2+y)%9)<1?a:b);cliff([[-1,H],[L-1,H],[L+1,H+4],[L-5,H+13],[L-3,H+22],[L-11,H+34],[-1,H+34]],'#1a1024','#2c1c34','#40284a',3);for(let x=0;x<L;x++){g.set(x,H,x%5<3?'#ff9a3b':'#ffc04a');g.set(x,H+1,'#b8401e');if(x%7<2)g.set(x,H+2,'#8a2c1a')}for(const x of [9,24,38])for(let y=0;y<26;y++)g.rect(x+sin(y*.5+x)*1.6,H+2+y,1+(y<8),1,y%4?'#e0501e':'#ffb03b');
  cliff([[157,H],[R+1,H],[R-1,H+4],[R+5,H+13],[R+3,H+22],[R+11,H+34],[157,H+34]],'#a8784e','#c99a68','#e0b987',9);for(let x=R;x<156;x++){g.rect(x,H,1,3+((x*7)%3),x%3?'#7fd08a':'#5cb870');if(x%4===0)g.set(x,H-1,'#7fd08a')}for(let x=R+3;x<154;x+=6)daisy(g,round(x+hx(x)*3),round(H+4+hx(x+2)*3),['#ffffff','#ff8fb4','#ffd3e2'][x%3]);S=BGC.bridge=g.c.slice()}else g.c=S.slice();
 for(let y=0;y<34;y++){g.rect(L-6+sin(y*.7+t*.3)*.7-(y>12?(y-12)*.16:0),H+3+y,3,1,(y-t+900)%5<2?'#ffd873':'#ff7a1e');g.rect(R+4+sin(y*.6+t*.3)*.7+(y>12?(y-12)*.16:0),H+4+y,3,1,(y-t+900)%4<2?'#ffffff':'#a8dcff')}
 const arch=x=>H-7.5*sin(cl((x-L)/(R-L))*PI),order=[0,1,2,3,4,5].flatMap(k=>[k,k+6]); // one from his side, one from hers, in turn
 for(let q=0;q<12;q++){const k=order[q],his=k<6,i=his?k:17-k,x0=round(L+i*(R-L)/12),x1=round(L+(i+1)*(R-L)/12),on=q<n,fall=q===n-1&&o.drop?-round(o.drop*o.drop*50):0;for(let x=x0;x<x1;x++){const y=round(arch(x))+(on?fall:0),j=x-x0;if(!on){if((x+y)%3===0){g.mix(x,y,'#ffffff',.55);g.mix(x,y+5,'#ffffff',.3)}continue}
   if(his){g.rect(x,y,1,6,j===0?'#120c18':'#3a3048');g.set(x,y,'#7a6a8a');g.set(x,y+1,'#54465f');g.set(x,y+5,'#1a1220');if((x+q)%4===0)g.set(x,y+3,'#ff7a1e')}else{g.rect(x,y,1,6,j===0?'#e0b4c8':'#fff0f6');g.set(x,y,'#ffffff');g.set(x,y+5,'#d79ab4');if((x+q)%4===0)g.set(x,y+3,'#ffb3cf')}}
  if(!on)continue;const y=round(arch(x0))+fall,y2=round(arch(x1))+fall,rail=x=>round(lerp(y-6,y2-6,(x-x0)/(x1-x0))+sin((x-x0)/(x1-x0)*PI)*1.6);if(his){g.rect(x0,y-7,1,7,'#5a4a66');for(let x=x0;x<=x1;x++)g.set(x,rail(x),x&1?'#9a8aa8':'#54465f');if(i%2===0){g.rect(x0,y-9,1,2,'#ffd873');g.set(x0,y-10,'#fff4c8');g.set(x0,y-11,(t>>1)%2?'#ff8a2b':'#ffd873');glow(g,x0,y-9,8,'#ff9a3b',.5)}}
  else{g.rect(x1-1,y2-7,1,7,'#ffffff');for(let x=x0;x<=x1;x++)g.set(x,rail(x),'#5cb870');const c=(x0+x1)/2;g.rect(c-1,round(arch(c))-5+fall,2,2,i%2?'#ff5f8f':'#ff9ec0');if(i%2===1){glow(g,x1-1,y2-9,8,'#ffd3e2',.5);g.rect(x1-2,y2-10,3,3,'#ffe9f1');g.set(x1-1,y2-9,'#ff8fb4')}}
  if(q===n-1&&o.hit)for(let d=0;d<10;d++){const a=d/10*TAU,r=2+o.hit*3;g.set((x0+x1)/2+cos(a)*r,round(arch(x0))+2+sin(a)*r*.7,d%2?'#ffffff':his?'#ffb03b':'#ffb3cf')}}
 const bob=(k,a)=>sin(t*.35+k)*a;
 const dark=w=>o.dim===w.app?k=>mix(k,w.app==='B'?'#7a4a8a':'#1a1436',.82):null;if(!done){if(E)lay(g,E,pic(E,{t:20+t,p:{w:-2.75,l:.95,e:t%38<34?'open':'closed',m:'smirk'}}),28,H-19+bob(0,.8),0,dark(E));if(B)lay(g,B,pic(B,{t:20+t,p:t%46<10?{e:'closed'}:{e:'open'}}),130,H-18+bob(2,.7),1,dark(B))}
 else{for(const [x,y,k,s] of [[26,22,'#ff9a3b',1],[128,14,'#ff7fae',2],[48,36,'#ffd873',3],[108,38,'#ffb3cf',4]]){const u=fr(t*.035+s*.27);for(let i=0;i<20;i++){const a=i/20*TAU,r=(6+((i+s)%3)*3.4)*min(1,u*2.2);if(u<.8)for(let d=r*.45;d<r;d+=1)g.set(x+cos(a)*d,y+sin(a)*d+(d/r)**2*1.6+u*3,d>r-1.4&&u<.5?'#ffffff':mix(k,'#2a1a4a',u>.5?(u-.5)*2:0))}}
  if(E)lay(g,E,pic(E,{t:20+t,p:{w:-2.6,l:.85,e:'closed',m:'smirk'}}),62,H-26+bob(0,.8),0);if(B)lay(g,B,pic(B,{t:20+t,p:{e:'closed'}}),95,H-25+bob(2,.7),1);heart(g,78,round(14+bob(1,1.4)),'#ff3f7a')}
 return g}
// ---- the guest on the Today stage, laid into the finished picture of the host. Cells of the guest are marked in own, for the night
function guest(buf,w,t,o={}){const hop=o.hop>0?sin(min(1,o.hop)*PI)*5:0,z=(t+23)%74,p=o.zz?{e:'closed',y:29}:o.hop>0?{e:'closed'}:z<4?{e:'closed'}:z>40&&z<54?{e:'open',m:w.app==='E'?'smirk':undefined}:null,[hX,hY]=HEAD(w),b=pic(w,{t:o.zz?t*.4:t+7,heat:o.zz?0:2,p}),X0=round((o.x||59)+hX),Y0=round((o.y||30)+(p?sin(t*.4)*1.2:0)-hop-(p&&p.y?p.y-27:0)-hY),pink=w.app==='B';
 for(let j=0;j<buf.length;j++)for(let i=0;i<buf[j].length;i++){const x=i-buf.mx,y=j-buf.my,d=1-hypot((x-(o.x||59)-3)/30,(y-26)/36);if(d>0&&buf[j][i]){const q=d*(pink?2.2:1.6),n=floor(q)+(fr(q)>bay(x,y)?1:0);if(n)buf[j][i]=buf[j][i]==='shadow'?'shadow':mix(buf[j][i],pink?'#ffb3d2':'#ffb26a',min(.5,n*(pink?.19:.16)))}}
 const at=(x,y)=>{const r=buf[y+buf.my];return r&&x+buf.mx>=0&&x+buf.mx<r.length?r:null};if(pink)for(const [x,h,k] of [[43,4,'#ff8fb4'],[74,5,'#ffb3cf'],[70,3,'#ffffff']])for(let q=0;q<=h+1;q++){const r=at(x,48-q);if(r)r[x+buf.mx]=q<h?'#3f9a56':k;if(q>=h&&r){r[x+buf.mx-1]=k;r[x+buf.mx+1]=k}}
 for(let i=-11;i<=11;i++)for(let j=0;j<4;j++)if((i/11)**2+((j-1.5)/2)**2<=1){const X=round((o.x||59)+i),r=at(X,46+j);if(r&&r[X+buf.mx]&&r[X+buf.mx]!=='shadow')r[X+buf.mx]=mix(r[X+buf.mx],'#000000',.3)}
 for(let j=0;j<b.length;j++)for(let i=0;i<b[j].length;i++){const k=b[j][i];if(!k||k==='shadow')continue;const X=X0-(i-b.mx),Y=j-b.my+Y0,r=at(X,Y);if(!r)continue;r[X+buf.mx]=k;if(o.own)o.own[Y+buf.my][X+buf.mx]=1}}
// a stage that is taller than its picture: plain sky on top, and the ground once more, mirrored
function tall(buf,rows){if(rows<=buf.length)return;const q=new Map(),m=buf.length,n=Math.ceil((rows-m)/2)+1;for(const k of buf[0])q.set(k,(q.get(k)||0)+1);const top=[...q].sort((a,b)=>b[1]-a[1])[0][0]||null;for(let i=0;i<n;i++)buf.push(buf[max(0,m-2-i)].map(k=>k==='shadow'?null:k));for(let i=0;i<n;i++)buf.unshift(new Array(buf[0].length).fill(top));buf.my+=n}
// ---- a visit names each look by a number made from its id. Here the number finds its look again; one this version doesn't know is left out
const h16=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return((h>>>16)^h)&0xffff},CATS=['wear','face','back','aura','pet','trail','spark'],IDS={};
function who(app,v){let I=IDS[app];if(!I){I=IDS[app]={};for(const c of CATS)I[c]=new Map();const {COMET,ART}=DUO[app],add=(c,id)=>I[c].set(h16(id)||1,id);for(const [c,T] of [['wear',COMET.WEAR],['face',COMET.FACE],['back',COMET.BACK]])for(const k in T)add(c,k);for(const k in ART.LX){const [c,id]=k.split(':');if(I[c])add(c,id)}}
 const L={};CATS.forEach((c,i)=>{const [h,g]=v.L[i]||[0,0],id=h&&I[c].get(h);L[c]=[id||(c==='spark'&&v.sk?'x':'none'),g||4]});if(v.sk)L.spark[2]=v.sk;return{app,line:v.line,f:v.f,second:v.second,marks:v.marks,L}}
// ---- sounds, made with the synth of the app (K). They go into its table when this file is loaded
const N=n=>440*2**((n-69)/12),bell=(K,t,n,v=.2,d=.35)=>{K.tone(t,N(n),{v,d,e:.6});K.tone(t,N(n+12),{v:v*.4,d:d*.6,type:'sine'})},pling=(K,t,n,v=.16,d=.8)=>{K.tone(t,N(n),{type:'sine',v,d,e:.7});K.tone(t,N(n)*3.01,{type:'sine',v:v*.2,d:d*.25,e:.5});K.hiss(t,5400,{d:.012,v:v*.4,type:'highpass'})},pluck=(K,t,n,v=.18,d=.4)=>{K.tone(t,N(n),{type:'triangle',v,d,e:.35});K.tone(t,N(n+12),{type:'square',cut:1800,v:v*.16,d:d*.3})},
 boom=(K,t,p=1)=>{K.tone(t,420,{to:85,d:.2*p,v:.4,type:'square',cut:900,k:.6});K.tone(t,190,{to:34,d:.55*p,v:.95,type:'sine',k:.5});K.hiss(t,5200,{to:180,d:.36*p,v:.62,type:'lowpass',crush:1});K.hiss(t,3800,{d:.03,v:.45,type:'highpass'})},crack=(K,t,T,n,s=1)=>{for(let i=0;i<n;i++){const u=t+hx(i*3+s)*T;K.hiss(u,1400+hx(i+s*7)*3200,{d:.012+hx(i)*.02,v:.1+hx(i+5)*.16,q:2.5,crush:1})}};
const snd={
 tg_knock:(K,t)=>[0,.18,.36].forEach(d=>{K.tone(t+d,230,{to:118,d:.075,v:.55,type:'sine'});K.hiss(t+d,1100,{to:300,d:.045,v:.4,crush:1})}),
 tg_send:(K,t)=>{K.hiss(t,480,{to:6400,a:.14,d:.32,v:.36,q:.8});K.tone(t,300,{to:1320,a:.12,d:.28,v:.14});[84,91,96].forEach((n,i)=>bell(K,t+.36+i*.07,n,.1,.5))},
 // Ember comes down
 tg_far:(K,t)=>{K.tone(t,2500,{to:430,a:.35,d:1.0,v:.17,type:'sine',vib:8,k:1});K.hiss(t+.1,600,{to:5600,a:1.0,d:.24,v:.44,q:.6});K.tone(t+.3,60,{to:170,a:.85,d:.18,v:.38,type:'sawtooth',cut:420})},
 tg_crash:(K,t)=>{boom(K,t,1.7);boom(K,t+.09,.8);K.tone(t+.02,56,{to:24,d:1.1,v:.8,type:'sine'});[.22,.31,.43,.52,.66,.8].forEach((d,i)=>{K.tone(t+d,150-i*14,{to:50,d:.1,v:.26-i*.03});K.hiss(t+d,1500-i*160,{to:300,d:.09,v:.22-i*.02,type:'lowpass',crush:1})});K.hiss(t+.35,2600,{to:900,a:.2,d:1.4,v:.13,q:.7});[79,84,88].forEach((n,i)=>bell(K,t+1.05+i*.09,n,.09,.7))},
 // Berry comes down
 tg_float:(K,t)=>{[96,93,91,88,86,84,81,79,76,79,81,84,86,88,91,88].forEach((n,i)=>pling(K,t+i*.19,n,.13-.03*(i%2),1.1));[[60,64,67,71],[57,60,64,67]].forEach((c,j)=>c.forEach((n,i)=>K.tone(t+j*1.5,N(n),{type:'triangle',v:.05,a:.5,d:1.2,e:.8,vib:1.5+i*.2})));K.hiss(t,900,{to:2600,a:1.4,d:1.7,v:.09,q:.5})},
 tg_land:(K,t)=>{K.hiss(t,900,{to:260,d:.12,v:.3,type:'lowpass'});K.tone(t,300,{to:180,d:.1,v:.25});[84,88,91,96].forEach((n,i)=>pling(K,t+.06+i*.06,n,.14,.9));K.tone(t+.42,N(72),{to:N(79),d:.1,v:.13});K.tone(t+.55,N(79),{to:N(84),d:.16,v:.13})},
 // together
 tg_bump:(K,t)=>{boom(K,t,.8);[60,64,67,72,76].forEach((n,i)=>K.tone(t+.02+i*.01,N(n),{type:i%2?'triangle':'square',cut:2400,v:.12,d:.6,e:.6}));[84,88,91,96].forEach((n,i)=>pling(K,t+.12+i*.05,n,.13,.9))},
 tg_heart:(K,t)=>{K.tone(t,N(76),{to:N(83),d:.1,v:.16});K.tone(t+.13,N(83),{to:N(88),d:.18,v:.16});[91,95].forEach((n,i)=>pling(K,t+.3+i*.09,n,.1,.8))},
 tg_marsh:(K,t)=>{crack(K,t,4.4,42);K.hiss(t,220,{to:260,a:.6,d:4,v:.16,type:'lowpass'});[[0,55],[.3,62],[.6,67],[.9,71],[1.2,60],[1.5,64],[1.8,67],[2.1,72],[2.4,62],[2.7,66],[3,69],[3.3,74],[3.6,55],[3.6,62],[3.6,67],[3.6,71]].forEach(([d,n])=>pluck(K,t+d,n,.16,.55))},
 tg_pop:(K,t)=>{K.tone(t,420,{to:980,d:.05,v:.3,type:'sine'});K.hiss(t,2400,{d:.02,v:.2});bell(K,t+.09,88,.12,.4)},
 tg_crown:(K,t)=>{[67,69,71,74,76,79,81,83].forEach((n,i)=>pluck(K,t+i*.13,n,.13,.3));K.hiss(t+.2,800,{to:3600,a:.6,d:.35,v:.12});K.tone(t+1.18,180,{to:420,d:.06,v:.3});K.tone(t+1.25,420,{to:300,d:.1,v:.18,vib:20});[[1.5,72],[1.66,76],[1.82,79],[2.02,84]].forEach(([d,n],i)=>{K.tone(t+d,N(n),{type:'square',cut:2400,v:.1,d:i===3?.6:.12,e:.5});K.tone(t+d,N(n-12),{type:'triangle',v:.12,d:i===3?.6:.12})})},
 tg_night:(K,t)=>{[[0,79],[.42,76],[.84,72],[1.26,74],[1.68,79],[2.1,74],[2.52,72],[2.94,69],[3.36,67],[3.78,72]].forEach(([d,n],i)=>pling(K,t+d,n,.15,i===9?2:1.2));[[0,48],[1.26,43],[2.52,41],[3.78,48]].forEach(([d,n])=>[0,7,16].forEach((o,i)=>K.tone(t+d,N(n+o),{type:'sine',v:.08,a:.2,d:1.4,e:.5})));crack(K,t,4.6,14,3)},
 // a part of the bridge lands: his is heavy, hers rings
 tg_stone:(K,t,o)=>{K.tone(t,170,{to:52,d:.2,v:.7,type:'sine'});K.hiss(t,1700,{to:240,d:.16,v:.5,type:'lowpass',crush:1});[.1,.17,.26].forEach((d,i)=>K.hiss(t+d,900-i*160,{to:260,d:.05,v:.2-i*.04,crush:1}));const n=60+[0,2,4,7,9,12,14,16,19,21,24,26][(o&&o.i||0)%12];if((o&&o.i||0)%2)[0,.08].forEach((d,i)=>pling(K,t+.05+d,n+12+i*7,.14,1));else{K.tone(t+.04,N(n),{type:'square',cut:1500,v:.13,d:.5,e:.5});K.tone(t+.04,N(n-12),{type:'triangle',v:.2,d:.5,e:.4})}},
 tg_fire:(K,t)=>{[[0,900,72],[.5,1100,79],[.95,1000,76],[1.5,1250,84]].forEach(([d,f,n],i)=>{K.tone(t+d,f*.5,{to:f*1.7,a:.1,d:.3,v:.09,type:'sine',vib:12});K.tone(t+d+.42,150,{to:42,d:.32,v:.55,type:'sine'});K.hiss(t+d+.42,4600,{to:500,d:.4,v:.32,crush:1});crack(K,t+d+.5,.7,12,i+2);[0,4,7,12].forEach((o,j)=>pling(K,t+d+.44+j*.05,n+o,.1,1))})},
 tg_talkB:(K,t,o)=>K.tone(t,N(84+[0,4,2,7,5][(o&&o.i||0)%5]),{to:N(86+[0,4,2,7,5][(o&&o.i||0)%5]),type:'sine',v:.13,d:.045,e:.2}),
 tg_talkE:(K,t,o)=>K.tone(t,N(50+[0,3,5,2,7][(o&&o.i||0)%5]),{to:N(48+[0,3,5,2,7][(o&&o.i||0)%5]),type:'sawtooth',cut:900,v:.17,d:.05})
};
// how much louder or softer each one plays, measured next to the sounds of the apps
const LV={tg_knock:1.6,tg_send:2.4,tg_far:1.15,tg_crash:.9,tg_float:1.9,tg_land:1.5,tg_bump:.95,tg_heart:2.4,tg_marsh:1.35,tg_pop:2.3,tg_crown:2.1,tg_night:1.45,tg_stone:1.1,tg_fire:1.15,tg_talkB:1.3,tg_talkE:1.7};
// which picture of a scene starts which sound
const CUE={fall:{9:'tg_far',24:'tg_crash'},float:{6:'tg_float',46:'tg_land'},bump:{6:'tg_bump',16:'tg_heart'},marsh:{0:'tg_marsh',34:'tg_pop'},crown:{2:'tg_crown'},night:{1:'tg_night'}};
return{G,mix,pic,lay,fall,float,M,LEN,CUE,snd,LV,who,h16,bridge,guest,tall,HEAD,clear(){for(const k in BGC)delete BGC[k];MIX.clear()}}})();
